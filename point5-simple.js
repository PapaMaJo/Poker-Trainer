(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const cfg = window.LE_POKER_ONLINE || {};
  const state = { votes: [], events: [] };
  let writes = 0, seq = 0, queue = Promise.resolve(), eventsPending = false;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  function Fridays() { const d=new Date(); d.setHours(12,0,0,0); const add=(5-d.getDay()+7)%7||7; d.setDate(d.getDate()+add); return Array.from({length:8},(_,i)=>{const x=new Date(d);x.setDate(d.getDate()+i*7);return iso(x)}); }
  const label = d => new Date(d+'T12:00:00').toLocaleDateString('de-DE',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});
  const todayIso = () => iso(new Date());
  // On the event day itself the running event stays in the voting list, so people can still join or cancel.
  const openToday = () => state.events.some(e=>e.status!=='finished'&&e.date===todayIso());
  const NAME_KEY = 'lePokerstarsNameV761';
  const rememberName = () => { try { const n=$('#p5Name').value.trim(); n?localStorage.setItem(NAME_KEY,n):localStorage.removeItem(NAME_KEY); } catch(e) {} };
  // The next evening first; an older one without a result only if nothing new is planned.
  const activeEvent = () => { const open=state.events.filter(e=>e.status!=='finished').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)); return open.find(e=>e.date>=todayIso()) || open.at(-1) || null; };
  const daysUntil = d => Math.max(0,Math.ceil((new Date(d+'T12:00:00')-new Date(todayIso()+'T12:00:00'))/86400000));
  const connected = () => !/YOUR-(PROJECT|PUBLISHABLE)/.test(`${cfg.supabaseUrl} ${cfg.supabaseKey}`) && /^https:\/\/.+\.supabase\.co$/.test(cfg.supabaseUrl||'') && String(cfg.supabaseKey||'').length>20 && String(cfg.roomId||'').length>7;
  async function req(path, opt={}) { const access=window.LE_POKER_GATE.headers(), r=await fetch(`${cfg.supabaseUrl}/rest/v1/${path}`,{...opt,cache:'no-store',headers:{apikey:cfg.supabaseKey,Authorization:`Bearer ${cfg.supabaseKey}`,'Content-Type':'application/json',Prefer:'return=representation',...access,...(opt.headers||{})}}); window.LE_POKER_GATE.refused(r.status); if(!r.ok) throw new Error(`${r.status} ${await r.text()}`); const t=await r.text(); return t?JSON.parse(t):null; }
  const roomQuery = () => `le_poker_state?room_id=eq.${encodeURIComponent(cfg.roomId)}`;
  const list = v => Array.isArray(v) ? v : [];
  const voterNames = (votes, date) => [...new Map(votes.filter(v=>v.date===date).map(v=>[v.key||v.name.toLocaleLowerCase('de-DE'),v.name])).values()];
  // Participants follow the votes up to the event day; afterwards the last saved list is kept.
  function syncNames(s) { s.events.filter(e=>e.status!=='finished'&&e.date>=todayIso()).forEach(e=>{e.names=voterNames(s.votes,e.date)}); }
  function setHtml(el, html) { if(el.p5Html===html) return false; el.p5Html=html; el.innerHTML=html; return true; }
  async function fetchRow() {
    const q=`${roomQuery()}&select=room_id,votes,events,updated_at`;
    let rows=await req(q);
    if(!rows.length){await req('le_poker_state',{method:'POST',headers:{Prefer:'resolution=ignore-duplicates,return=representation'},body:JSON.stringify({room_id:cfg.roomId,votes:[],events:[]})});rows=await req(q);}
    if(!rows.length) throw new Error('Gemeinsamer Raum nicht gefunden');
    return {votes:list(rows[0].votes),events:list(rows[0].events),updated_at:rows[0].updated_at};
  }
  async function load() {
    const st=$('#p5Status');
    if(!connected()){render();st.innerHTML='<b>Onlinespeicher nicht eingerichtet.</b> Bitte online-config.js prüfen.';return;}
    if(writes) return;
    const started=seq;
    try {
      const row=await fetchRow();
      if(started!==seq) return; // A newer change was saved meanwhile; ignore this older answer.
      state.votes=row.votes;state.events=row.events;
      st.innerHTML='<b>Onlinespeicher verbunden.</b> Änderungen sind für alle Geräte sichtbar.';render();
      if(state.votes.some(v=>v.date<todayIso())) await change(s=>{s.votes=s.votes.filter(v=>v.date>=todayIso());});
    } catch(e){st.innerHTML=`<b>Online-Verbindung fehlgeschlagen.</b> Bitte Internet prüfen. Klappt es bei niemandem, ist die Datenbank vielleicht pausiert: MaJo kann sie im Supabase-Dashboard mit „Resume project“ wieder starten. <small>${esc(e.message)}</small>`;}
  }
  // Applies a change to the newest online data and saves only if nobody else saved in between; otherwise it retries.
  // fn(data) edits the data and may return a message to refuse the change. Resolves to '' on success, else to the message.
  function change(fn) {
    const before={votes:state.votes,events:state.events}, copy=v=>JSON.parse(JSON.stringify(v));
    const local=copy(before), refused=fn(local);
    if(refused) return Promise.resolve(refused);
    syncNames(local);state.votes=local.votes;state.events=local.events;render(true);
    if(!connected()) return Promise.resolve('');
    writes++;seq++;
    const job=queue.then(async()=>{
      const st=$('#p5Status');
      try {
        for(let i=0;i<8;i++){
          const row=await fetchRow(), next=copy({votes:row.votes,events:row.events}), no=fn(next);
          if(no){state.votes=row.votes;state.events=row.events;return no;}
          syncNames(next);
          const body={updated_at:new Date().toISOString()};
          for(const f of ['votes','events']) if(JSON.stringify(next[f])!==JSON.stringify(row[f])) body[f]=next[f];
          const done=await req(`${roomQuery()}&updated_at=eq.${encodeURIComponent(row.updated_at)}`,{method:'PATCH',body:JSON.stringify(body)});
          if(done?.length){if(writes===1){state.votes=next.votes;state.events=next.events;}st.innerHTML='<b>Gespeichert.</b> Für alle Geräte sichtbar.';return '';}
          await new Promise(r=>setTimeout(r,60+Math.random()*200));
        }
        throw new Error('Zu viele gleichzeitige Änderungen. Bitte erneut versuchen.');
      } catch(e){state.votes=before.votes;state.events=before.events;st.innerHTML=`<b>Speichern fehlgeschlagen:</b> ${esc(e.message)}`;return 'Speichern fehlgeschlagen: '+e.message;}
      finally{writes--;seq++;render(true);}
    });
    queue=job.catch(()=>{});
    return job;
  }
  function render(force=false) {
    const name=($('#p5Name')?.value||'').trim(), key=name.toLocaleLowerCase('de-DE'), dates=Fridays(), fixed=activeEvent();
    const counts=Object.fromEntries(dates.map(d=>[d,state.votes.filter(v=>v.date===d).length])), max=Math.max(0,...Object.values(counts));
    const hasName=!!name,isAdmin=key==='majo';$('#p5Hint').textContent=hasName?'Tippe bei allen passenden Freitagen auf „Ich kann“. „✓ Dabei“ noch einmal antippen nimmt es zurück.':'Bitte zuerst deinen Namen eingeben.';const admin=$('#p5AdminPanel');if(admin){admin.hidden=!isAdmin;const may=window.LE_POKER_GATE.canSet();$('#p5GroupPass').hidden=!may;$('#p5GroupPassHint').hidden=may;const set=!!fixed&&fixed.date>todayIso();$('#p5NewEvent').hidden=set;$('#p5AdminHint').textContent=set?`Der Termin am ${label(fixed.date)} steht. Ändern oder absagen kannst du ihn direkt hier drunter. Ein neuer Termin ist ab dem Spieltag möglich.`:'Endgültigen Termin aus der Abstimmung festlegen.';}const best=$('#p5Best'),leaders=dates.filter(d=>max>0&&counts[d]===max);if(best){best.hidden=!leaders.length;best.innerHTML=leaders.length?`<b>⭐ ${leaders.length>1?'Beste Termine aktuell':'Bester Termin aktuell'}</b><span>${leaders.map(d=>`${label(d)} · ${counts[d]} ${counts[d]===1?'Stimme':'Stimmen'}`).join('<br>')}</span>`:'';}
    setHtml($('#p5Dates'),[...(openToday()?[todayIso()]:[]),...dates].map(d=>{const today=d===todayIso();const list=state.votes.filter(v=>v.date===d), mine=!!key&&list.some(v=>v.key===key),fav=!today&&max>0&&list.length===max;return `<article class="p5Friday ${mine?'selected':''} ${fav?'favorite':''}"><div class="p5Day"><strong>${today?'Heute · ':''}${label(d).replace(/\.\d{4}$/,'.')}</strong>${today?'<b class="p5Favorite">🎲 Heute ist Pokerabend</b>':''}<small>${fav?'<b class="p5Favorite">⭐ Bester Termin</b> · ':''}${list.length} ${list.length===1?'Stimme':'Stimmen'}</small></div><button type="button" data-p5-vote="${d}" aria-pressed="${mine}" aria-label="${label(d)}: ${mine?'eingetragen, zum Entfernen tippen':'Ich kann'}" ${!hasName?'disabled':''}>${mine?'✓ Dabei':'Ich kann'}</button>${list.length?`<div class="p5Names">${list.map(v=>`<span>${esc(v.name)}</span>`).join('')}</div>`:''}</article>`}).join(''));
    const sel=$('#p5Date'); const cur=sel.value; setHtml(sel,dates.map(d=>`<option value="${d}">${label(d)} · ${counts[d]} ${counts[d]===1?'Stimme':'Stimmen'}</option>`).join('')); if(cur&&dates.includes(cur))sel.value=cur;
    renderEvents(force); updateHome(); window.renderRosterImport?.();
  }
  // Keeps half-typed results: no redraw while a field is in use, and unsaved input survives every redraw.
  const fieldKey = el => { const a=[...el.attributes].find(x=>x.name.startsWith('data-p5-')); return a?`[${a.name}="${CSS.escape(a.value)}"]`:''; };
  function drawEvents(html,force) {
    const box=$('#p5Events'), active=document.activeElement, typing=box.contains(active)&&active.matches('input');
    if(typing&&!force&&box.p5Html!==html){eventsPending=true;return;}
    eventsPending=false;
    const typed=[...box.querySelectorAll('input')].filter(x=>x.value!==x.defaultValue).map(x=>[fieldKey(x),x.value]);
    const open=[...box.querySelectorAll('details[open]')].map(fieldKey);
    if(!setHtml(box,html)) return;
    typed.forEach(([k,v])=>{const x=k&&box.querySelector(k);if(x)x.value=v;});
    open.forEach(k=>{const x=k&&box.querySelector(k);if(x)x.open=true;});
  }
  const isAdmin = () => ($('#p5Name')?.value||'').trim().toLocaleLowerCase('de-DE')==='majo';
  // MaJo decides for each message whether the group password is included.
  let waPassword=true;
  const waPasswordBox = () => window.LE_POKER_GATE.groupPassword()?`<label class="pinShow"><input type="checkbox" data-p5-wa-pass="1" ${waPassword?'checked':''}> 🔑 Passwort mitschicken</label>`:'';
  function renderEvents(force){syncNames(state);const up=state.events.filter(e=>e.status!=='finished').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));const hist=state.events.filter(e=>e.status==='finished').sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).slice(0,3);drawEvents(up.map(e=>`<article class="p5Event"><div><strong>${esc(e.title)} · ${label(e.date)} · ${esc(e.time)}</strong><small>${e.status==='table'?'🟢 Tisch bestellt':'🟡 In Planung'} · ${(e.names||[]).length}/${e.capacity||8} dabei</small></div>${isAdmin()?`<div class="p5AdminEventEdit"><label class="p5StatusControl">Status<select data-p5-status="${esc(e.id)}"><option value="planning" ${e.status==='planning'?'selected':''}>🟡 In Planung</option><option value="table" ${e.status==='table'?'selected':''}>🟢 Tisch bestellt</option><option value="finished">🏆 Abgeschlossen</option></select></label><label>Tischplätze / Personenzahl<input type="number" min="1" max="15" value="${e.tableSeats||e.capacity||8}" data-p5-seats="${esc(e.id)}"></label><button type="button" class="secondary" data-p5-seats-save="${esc(e.id)}">Personenzahl speichern</button></div>`:''}${((($('#p5Name')?.value)||'').trim().toLocaleLowerCase('de-DE')==='majo'?`<div class="p5WhatsApp">${waPasswordBox()}<button type="button" data-p5-wa="${esc(e.id)}">📲 Status über WhatsApp teilen</button><small>Öffnet WhatsApp mit einer fertigen Statusmeldung. Du wählst dort die Pokergruppe und sendest selbst.</small></div>`:'')}${e.date>=todayIso()?'<p class="p5ParticipationHelp">Zu- oder absagen: oben deinen Namen eingeben und bei diesem Freitag auf den Knopf tippen.</p>':'<p class="p5ParticipationHelp">Dieser Abend ist vorbei. Bitte noch das Ergebnis eintragen.</p>'}<div class="p5Names">${(e.names||[]).map(n=>`<span>${esc(n)}</span>`).join('')||'<span>Noch keine feste Zusage</span>'}</div>${(($('#p5Name')?.value||'').trim().toLocaleLowerCase('de-DE')==='majo')?`<button type="button" class="danger p5Cancel" data-p5-cancel="${esc(e.id)}">Termin absagen</button>`:''}${e.date<=todayIso()?`<details class="p5ResultEntry" data-p5-details="${esc(e.id)}"><summary>Ergebnis / Plätze eintragen</summary><div class="grid three"><label>🥇 1. Platz<input data-p5-result-first="${esc(e.id)}" value="${esc(e.first||'')}"></label><label>🥈 2. Platz<input data-p5-result-second="${esc(e.id)}" value="${esc(e.second||'')}"></label><label>🥉 3. Platz<input data-p5-result-third="${esc(e.id)}" value="${esc(e.third||'')}"></label></div><button type="button" data-p5-result-save="${esc(e.id)}">Ergebnis speichern & abschließen</button></details>`:'<p class="help">Das Ergebnis kann ab dem Spieltag eingetragen werden.</p>'}</article>`).join('')||'<p class="help">Noch kein Termin gespeichert.</p>',force);setHtml($('#p5History'),hist.map(e=>`<article class="p5History"><strong>${esc(e.title)} · ${label(e.date)}</strong><span>🥇 ${esc(e.first||'–')} · 🥈 ${esc(e.second||'–')}${e.third?' · 🥉 '+esc(e.third):''}</span>${e.first?`<button type="button" class="secondary p5Share" data-p5-share="${esc(e.id)}">📲 Über WhatsApp teilen</button>`:''}${isAdmin()?`<button type="button" class="danger p5Share" data-p5-remove="${esc(e.id)}">Ergebnis löschen</button>`:''}</article>`).join('')||'<p class="help">Noch keine Ergebnisse.</p>');}
  function updateHome(){
    const e=activeEvent(),box=$('#nextEventHome'),txt=$('#nextEventText'),st=$('#nextEventStatus');if(!box||!txt||!st)return;
    const dates=Fridays(),counts=dates.map(d=>({d,n:state.votes.filter(v=>v.date===d).length})),max=Math.max(0,...counts.map(x=>x.n)),leaders=counts.filter(x=>x.n===max&&max>0);
    // Fixed card instead of a ticker: status, date and the key facts are readable at once.
    const show=(status,main,info)=>{box.hidden=false;st.textContent=status;txt.textContent=main;$('#nextEventInfo').textContent=info;};
    if(e){const names=e.names||[],n=daysUntil(e.date),when=e.date<todayIso()?'Ergebnis fehlt noch':n===0?'Heute':n===1?'Morgen':`In ${n} Tagen`,seats=e.status==='table'?` · Tisch für ${e.tableSeats||e.capacity||8}`:'';show(e.status==='table'?'🟢 Tisch bestellt':'🟡 In Planung',`${label(e.date)} · ${e.time} Uhr`,`${when}${seats} · ${names.length} dabei${names.length?`: ${names.join(', ')}`:''}`);return;}
    if(leaders.length){show(leaders.length>1?'⭐ Abstimmungsfavoriten':'⭐ Abstimmungsfavorit',leaders.slice(0,2).map(x=>label(x.d)).join(' oder '),`${max} ${max===1?'Stimme':'Stimmen'}${leaders.length>2?` · ${leaders.length} Termine gleichauf`:''} · noch nicht festgelegt`);return;}
    const last=state.events.filter(x=>x.status==='finished').sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time))[0];if(last&&(last.first||last.second)){show('🏆 Letztes Ergebnis',`Sieger: ${last.first||'–'}`,`🥈 ${last.second||'–'}${last.third?' · 🥉 '+last.third:''} · ${label(last.date)}`);return;}
    box.hidden=true;
  }
  async function vote(date){const input=$('#p5Name'),name=input.value.trim();if(!name){$('#p5Hint').textContent='Bitte zuerst deinen Namen eingeben.';input.focus();return;}rememberName();const key=name.toLocaleLowerCase('de-DE'),remove=state.votes.some(v=>v.date===date&&v.key===key);await change(s=>{s.votes=s.votes.filter(v=>!(v.date===date&&v.key===key));if(!remove)s.votes.push({date,name,key});});}
  async function addEvent(){const date=$('#p5Date').value,time=$('#p5Time').value||'17:00',status=$('#p5EventStatus').value,capacity=Math.max(1,Math.min(15,+$('#p5Capacity').value||8)),d=new Date(date+'T12:00:00'),id=Date.now().toString(36);$('#p5EventError').textContent=await change(s=>{const open=s.events.filter(e=>e.status!=='finished');if(open.some(e=>e.date===date))return 'Für diesen Freitag ist bereits ein Termin vorhanden.';if(open.some(e=>e.date>todayIso()))return 'Bis zum Turniertag ist bereits ein Termin festgelegt.';s.events.push({id,date,time,title:`${d.getMonth()+1}/${String(d.getFullYear()).slice(-2)}`,capacity,status,names:voterNames(s.votes,date),first:'',second:'',third:'',tableSeats:status==='table'?capacity:0});});}
  // Changes one event; refuses if it was removed or finished on another device.
  async function changeEvent(id,fn){const msg=await change(s=>{const ev=s.events.find(x=>x.id===id&&x.status!=='finished');if(!ev)return 'Dieser Termin wurde inzwischen auf einem anderen Gerät geändert.';fn(ev,s);});if(msg)alert(msg);return !msg;}
  function bind(){const root=$('#dates');root.addEventListener('click',async e=>{const gone=e.target.closest('[data-p5-remove]');if(gone){const ev=state.events.find(x=>x.id===gone.dataset.p5Remove);if(!ev||!isAdmin()||!confirm(`Ergebnis vom ${label(ev.date)} (${ev.first||'–'}) wirklich löschen? Das gilt für alle Geräte.`))return;await change(s=>{s.events=s.events.filter(x=>x.id!==ev.id);});return;}const share=e.target.closest('[data-p5-share]');if(share){const ev=state.events.find(x=>x.id===share.dataset.p5Share);if(ev)shareResult([ev.first,ev.second,ev.third],ev);return;}const v=e.target.closest('[data-p5-vote]');if(v){await vote(v.dataset.p5Vote);return;}const wa=e.target.closest('[data-p5-wa]');if(wa){if(($('#p5Name').value||'').trim().toLocaleLowerCase('de-DE')!=='majo')return;const ev=state.events.find(x=>x.id===wa.dataset.p5Wa);if(!ev)return;const names=ev.names||[],status=ev.status==='table'?'🟢 Tisch bestellt':'🟡 In Planung',lines=['♠ LE Pokerstars',status,`📅 ${label(ev.date)}`,`🕔 ${ev.time} Uhr`,ev.status==='table'?`👥 Tisch für ${ev.tableSeats||ev.capacity||8} Personen`:`👥 Geplant für bis zu ${ev.capacity||8} Personen`,names.length?`✅ Dabei (${names.length}): ${names.join(', ')}`:'✅ Noch keine Zusagen',`🔗 ${location.origin+location.pathname}`],word=window.LE_POKER_GATE.groupPassword();if(word&&waPassword)lines.push(`🔑 Passwort: ${word}`);window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener');return;}const seats=e.target.closest('[data-p5-seats-save]');if(seats){if(($('#p5Name').value||'').trim().toLocaleLowerCase('de-DE')!=='majo')return;const ev=state.events.find(x=>x.id===seats.dataset.p5SeatsSave),inp=$(`[data-p5-seats="${ev.id}"]`),n=Math.max(1,Math.min(15,+inp.value||1));await changeEvent(ev.id,x=>{x.capacity=n;x.tableSeats=n;});return;}const cancel=e.target.closest('[data-p5-cancel]');if(cancel){const admin=($('#p5Name').value||'').trim().toLocaleLowerCase('de-DE');if(admin!=='majo')return;const ev=state.events.find(x=>x.id===cancel.dataset.p5Cancel);if(!ev||!['planning','table'].includes(ev.status))return;if(!confirm(`Termin ${label(ev.date)} wirklich absagen? Er verschwindet bei allen Geräten.`))return;await changeEvent(ev.id,(x,s)=>{s.events=s.events.filter(y=>y.id!==x.id);});return;}const rs=e.target.closest('[data-p5-result-save]');if(rs){const ev=state.events.find(x=>x.id===rs.dataset.p5ResultSave);const val=p=>$(`[data-p5-result-${p}="${ev.id}"]`).value.trim(),first=val('first'),second=val('second'),third=val('third');if(!first||!second){alert('Bitte mindestens 1. und 2. Platz eintragen.');return}await changeEvent(ev.id,x=>{Object.assign(x,{first,second,third,status:'finished'});});return;}});root.addEventListener('change',async e=>{if(e.target.matches('[data-p5-wa-pass]')){waPassword=e.target.checked;return;}if(e.target.matches('[data-p5-status]')){if(($('#p5Name').value||'').trim().toLocaleLowerCase('de-DE')!=='majo')return;const status=e.target.value;if(status==='finished'&&!confirm('Termin ohne Platzierungen abschließen? Mit Platzierungen geht es am Spieltag über „Ergebnis / Plätze eintragen“.')){e.target.value=state.events.find(x=>x.id===e.target.dataset.p5Status)?.status||'planning';return;}await changeEvent(e.target.dataset.p5Status,x=>{x.status=status;if(status==='table'&&!x.tableSeats)x.tableSeats=x.capacity||8;});}});$('#p5Name').addEventListener('input',()=>{$('#p5Hint').textContent=$('#p5Name').value.trim()?'Deine vorhandenen Stimmen werden erkannt. Tippe auf einen Freitag, um zu- oder abzusagen.':'Gib deinen Namen ein, um deine Termine zu bearbeiten.';render();});$('#p5Name').addEventListener('change',rememberName);$('#p5SaveEvent').addEventListener('click',addEvent);$('#p5RetroSave').addEventListener('click',async()=>{const date=$('#p5RetroDate').value,first=$('#p5RetroFirst').value.trim(),second=$('#p5RetroSecond').value.trim(),third=$('#p5RetroThird').value.trim();if(!date||!first||!second){$('#p5RetroError').textContent='Bitte Datum sowie 1. und 2. Platz eintragen.';return}if(date>todayIso()){$('#p5RetroError').textContent='Das Datum liegt in der Zukunft.';return}const d=new Date(date+'T12:00:00'),title=$('#p5RetroTitle').value.trim()||`${d.getMonth()+1}/${String(d.getFullYear()).slice(-2)}`;const id=Date.now().toString(36),msg=await change(s=>{s.events.push({id,date,time:'17:00',title,capacity:8,status:'finished',names:[],first,second,third,tableSeats:0});});$('#p5RetroError').textContent=msg;if(!msg)['Date','Title','First','Second','Third'].forEach(f=>{$('#p5Retro'+f).value='';});});$('#p5Events').addEventListener('focusout',()=>setTimeout(()=>{if(eventsPending)render();},0));}
  // Opens WhatsApp with the finished result message; choosing the group and sending stays with the user.
  function shareResult(names,event) {
    const places=names.filter(Boolean),lines=['♠ LE Pokerstars',event?`🏆 Ergebnis vom Pokerabend ${event.title}`:'🏆 Ergebnis vom Pokerabend',`📅 ${label(event?event.date:todayIso())}`,'',...places.map((n,i)=>`${['🥇','🥈','🥉'][i]||`${i+1}.`} ${n}`),'',`Glückwunsch, ${places[0]}! 🎉`,`🔗 ${location.origin+location.pathname}`];
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener');
  }
  // ----- V7.11.0 backup -----
  const BACKUP_KIND='LE Pokerstars Sicherung', BACKUP_KEY='lePokerstarsBackupV7110', UNDO_KEY='lePokerstarsUndoV7110';
  const stored = k => { try { return JSON.parse(localStorage.getItem(k)||'null'); } catch(e) { return null; } };
  const store = (k,v) => { try { v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v)); return true; } catch(e) { return false; } };
  const say = t => { $('#p5BackupMsg').textContent=t; };
  function showBackup(){const at=stored(BACKUP_KEY);$('#p5BackupLast').textContent=at?`Letzte Sicherung auf diesem Gerät: ${new Date(at).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})}`:'Auf diesem Gerät wurde noch nie gesichert.';$('#p5BackupUndo').hidden=!stored(UNDO_KEY);}
  // Always reads the newest online data first, so a backup never contains an outdated state.
  async function snapshot(){if(connected()){await queue;const q=await req(`${roomQuery()}&select=votes,events,timer`);if(!q.length)throw new Error('Gemeinsamer Raum nicht gefunden');return{votes:list(q[0].votes),events:list(q[0].events),chips:q[0].timer?.chips||null};}return{votes:state.votes,events:state.events,chips:window.LE_POKER_CASE?.get()||null};}
  async function saveBackup(){
    say('Sicherung wird erstellt …');
    try{
      const d=new Date(),data={art:BACKUP_KIND,fassung:1,gespeichert:d.toISOString(),...await snapshot()},name=`LE-Pokerstars-Sicherung-${iso(d)}.json`,file=new File([JSON.stringify(data,null,1)],name,{type:'application/json'});
      readBackup(JSON.stringify(data)); // A backup that could not be restored would be worthless.
      let shared=false;
      // Phones: the share sheet offers "In Dateien sichern"; computers get a normal download.
      if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});shared=true;}catch(e){if(e.name==='AbortError'){say('Abgebrochen, es wurde nichts gesichert.');return;}}}
      if(!shared){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);}
      store(BACKUP_KEY,d.toISOString());showBackup();say(`${shared?'Sicherung weitergegeben':'Sicherung heruntergeladen'}: ${countText(data)}.`);
    }catch(e){say('Sicherung fehlgeschlagen: '+e.message);}
  }
  const countText = s => {const done=s.events.filter(e=>e.status==='finished').length,open=s.events.length-done;return `${done} ${done===1?'Ergebnis':'Ergebnisse'}, ${open} ${open===1?'offener Termin':'offene Termine'}, ${s.votes.length} ${s.votes.length===1?'Stimme':'Stimmen'}`;};
  // Only known fields with plausible values are taken over from a file.
  function readBackup(raw){
    let d;try{d=JSON.parse(raw);}catch(e){throw new Error('Das ist keine lesbare Sicherungsdatei.');}
    if(d?.art!==BACKUP_KIND||d.fassung!==1||!Array.isArray(d.votes)||!Array.isArray(d.events))throw new Error('Das ist keine Sicherung vom Pokerabend Manager.');
    const bad=()=>{throw new Error('Die Sicherung ist beschädigt. Es wurde nichts geändert.');};
    const text=v=>v===undefined||v===null?'':typeof v==='string'&&v.length<=80?v:bad(), day=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))?v:bad(), num=(v,min)=>Math.max(min,Math.min(15,Math.floor(+v)||min));
    if(d.votes.length>2000||d.events.length>2000)bad();
    const votes=new Map(), ids=new Set();
    d.votes.forEach(v=>{const name=text(v?.name).trim(),date=day(v?.date),key=name.toLocaleLowerCase('de-DE');if(!name)bad();if(date>=todayIso())votes.set(date+key,{date,name,key});});
    const events=d.events.map(e=>{let id=String(e?.id??'');if(!e||!['planning','table','finished'].includes(e.status))bad();if(!/^[\w-]{1,40}$/.test(id)||ids.has(id))id=`s${Date.now().toString(36)}${ids.size}`;ids.add(id);return{id,date:day(e.date),time:/^\d{2}:\d{2}$/.test(e.time)?e.time:'17:00',title:text(e.title),capacity:num(e.capacity||8,1),status:e.status,names:list(e.names).map(text).filter(Boolean),first:text(e.first),second:text(e.second),third:text(e.third),tableSeats:num(e.tableSeats||0,0)};});
    const chips=d.chips??null;if(window.LE_POKER_CASE&&!window.LE_POKER_CASE.valid(chips))bad();
    return{votes:[...votes.values()],events,chips,at:d.gespeichert};
  }
  async function replaceAll(s){const msg=await change(x=>{x.votes=s.votes;x.events=s.events;});if(msg)return msg;const ok=!window.LE_POKER_CASE||await window.LE_POKER_CASE.set(s.chips);return ok?'':'chips';}
  async function restore(s,question,done,undo){
    if(!isAdmin())return;
    try{
      const now=await snapshot();
      if(!confirm(question(now)))return say('Abgebrochen, es wurde nichts geändert.');
      if(undo&&!store(UNDO_KEY,now))return say('Dieses Gerät kann den jetzigen Stand nicht zwischenspeichern. Es wurde nichts geändert.');
      const r=await replaceAll(s);
      if(r&&r!=='chips'){if(undo)store(UNDO_KEY,null);say(r);}
      else{if(!undo)store(UNDO_KEY,null);say(done+(r?' Nur der Chipbestand blieb, wie er war: Das geht erst nach dem Ende des Timers.':''));}
    }catch(e){say('Nicht möglich: '+e.message);}finally{showBackup();}
  }
  async function pickBackup(){const input=$('#p5BackupFile'),file=input.files[0];if(!file)return;try{if(file.size>3e6)throw new Error('Die Datei ist zu groß für eine Sicherung.');const s=readBackup(await file.text()),at=new Date(s.at);await restore(s,now=>`Sicherung${Number.isNaN(+at)?'':` vom ${at.toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})}`} zurückholen?\n\nIn der Datei: ${countText(s)}\nJetzt online: ${countText(now)}\n\nDer jetzige Stand wird bei allen Geräten ersetzt.`,'Sicherung zurückgeholt.',true);}catch(e){say(e.message);}finally{input.value='';}}
  function bindBackup(){$('#p5GroupPass').addEventListener('click',()=>window.LE_POKER_GATE.openSet());$('#p5BackupSave').addEventListener('click',saveBackup);$('#p5BackupFile').addEventListener('change',pickBackup);$('#p5BackupUndo').addEventListener('click',()=>{const u=stored(UNDO_KEY);if(u)restore(u,now=>`Den Stand von vor dem Zurückholen wiederherstellen?\n\nDavor: ${countText(u)}\nJetzt online: ${countText(now)}`,'Der vorherige Stand ist wieder da.',false);});showBackup();}
  const eventUpToToday = () => state.events.filter(x=>x.status!=='finished'&&x.date<=todayIso()).sort((a,b)=>b.date.localeCompare(a.date))[0];
  // Interface for app.js: confirmed names of the next event, and the podium from the player list.
  window.LE_POKER_PLANNING={
    nextPlayers(){const e=state.events.filter(x=>x.status!=='finished'&&x.date>=todayIso()).sort((a,b)=>a.date.localeCompare(b.date))[0];return e?{date:new Date(e.date+'T12:00:00').toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'}),names:e.names||[]}:null;},
    shareResult(names){shareResult(names,eventUpToToday()||state.events.find(x=>x.status==='finished'&&x.first===names[0]&&daysUntil(x.date)===0&&x.date>=todayIso()));},
    // Only fills in the form; saving stays a deliberate tap. Without an event up to today the form for past results is used.
    fillResult([first,second,third]){
      const e=eventUpToToday();
      render(true);let box;
      if(e){[['first',first],['second',second],['third',third]].forEach(([k,v])=>{$(`[data-p5-result-${k}="${CSS.escape(e.id)}"]`).value=v;});box=$(`[data-p5-details="${CSS.escape(e.id)}"]`);}
      else{$('#p5RetroDate').value=todayIso();$('#p5RetroFirst').value=first;$('#p5RetroSecond').value=second;$('#p5RetroThird').value=third;box=$('.p5Retro');}
      box.open=true;setTimeout(()=>box.scrollIntoView({behavior:'smooth',block:'center'}),350);
    }
  };
  function init(){if(!$('#p5Dates'))return;try{$('#p5Name').value=localStorage.getItem(NAME_KEY)||''}catch(e){}render();bind();bindBackup();load();setInterval(load,10000);window.addEventListener('poker-open',load);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
