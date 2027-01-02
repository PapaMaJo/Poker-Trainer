// V7.12.0 group password. The database checks it on every request (passwortschutz.sql); this page only asks for it.
// Only a hash is stored on the device (MaJo's device also keeps the readable word for WhatsApp). As long as no password is set in the database, the page stays open.
(() => {
  'use strict';
  const cfg=window.LE_POKER_ONLINE||{}, KEY='lePokerstarsZugangV7120', NAME_KEY='lePokerstarsNameV761', $=s=>document.querySelector(s);
  const configured=!/YOUR-(PROJECT|PUBLISHABLE)/.test(`${cfg.supabaseUrl} ${cfg.supabaseKey}`)&&/^https:\/\/.+\.supabase\.co$/.test(cfg.supabaseUrl||'');
  const read=()=>{try{const v=localStorage.getItem(KEY)||'';return /^[0-9a-f]{64}$/.test(v)?v:'';}catch(e){return '';}};
  const write=v=>{try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY);}catch(e){}};
  let pass=read(), open=!configured||!!pass, checking=null;
  const gate=$('#gate'), input=$('#gatePass'), nameInput=$('#gateName'), msg=$('#gateMsg'), button=$('#gateOpen');
  const clean=t=>String(t||'').replace(/\s+/g,' ').trim().slice(0,24), savedName=()=>{try{return clean(localStorage.getItem(NAME_KEY));}catch(e){return '';}};
  const others=()=>[...document.body.children].filter(e=>e!==gate&&!['SCRIPT','STYLE'].includes(e.tagName));
  // Only MaJo's device keeps the readable password, so it can be added to the WhatsApp message.
  const PLAIN_KEY='lePokerstarsGruppenwortV7120', isMaJo=n=>clean(n).toLocaleLowerCase('de-DE')==='majo';
  const plain=()=>{try{return localStorage.getItem(PLAIN_KEY)||'';}catch(e){return '';}}, savePlain=t=>{try{t?localStorage.setItem(PLAIN_KEY,t):localStorage.removeItem(PLAIN_KEY);}catch(e){}};
  let needPass=false, needName=!savedName();
  // Shows the entry form with exactly the fields that are missing, or closes it.
  function draw(text){
    const closed=open&&!needName;gate.hidden=closed;document.documentElement.classList.toggle('gated',!closed);others().forEach(e=>{e.inert=!closed;});
    $('#gateForm').hidden=!open&&!needPass;$('#gatePassRow').hidden=!needPass;
    $('#gateIntro').textContent=needPass?'Das Passwort steht in der WhatsApp-Gruppe. Dein Gerät merkt sich beides.':'Unter diesem Namen sagst du bei den Terminen zu. Dein Gerät merkt ihn sich.';
    if(text!==undefined)msg.textContent=text;
  }
  function unlock(){const was=open;open=true;needPass=false;draw('');if(!was)window.dispatchEvent(new Event('poker-open'));}
  // The name goes straight into the planning page, which saves it and uses it for every "Ich kann".
  function useName(name){needName=false;try{localStorage.setItem(NAME_KEY,name);}catch(e){}const f=$('#p5Name');f.value=name;f.dispatchEvent(new Event('input',{bubbles:true}));}
  async function hash(text){const plain=text.normalize('NFC').replace(/\s+/g,' ').trim().toLowerCase(),b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('le-pokerstars:'+plain));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
  // Returns {gesperrt,erlaubt}; null if the database does not know the password check or cannot be reached.
  async function ask(p){const stop=new AbortController(),t=setTimeout(()=>stop.abort(),8000);try{const r=await fetch(`${cfg.supabaseUrl}/rest/v1/rpc/poker_zugang`,{cache:'no-store',signal:stop.signal,headers:{apikey:cfg.supabaseKey,Authorization:`Bearer ${cfg.supabaseKey}`,...(p?{'x-poker-pass':p}:{})}});if(r.status===404)return{gesperrt:false,erlaubt:true};if(!r.ok)return null;const v=await r.json();return typeof v?.erlaubt==='boolean'?v:{gesperrt:false,erlaubt:true};}catch(e){return null;}finally{clearTimeout(t);}}
  function check(){return checking||=(async()=>{const mine=pass,v=await ask(mine);if(mine!==pass)return;
    if(v?.erlaubt){if(!v.gesperrt){pass='';write('');savePlain('');}return unlock();}
    if(v){pass='';write('');savePlain('');open=false;if(!needPass){needPass=true;draw(mine?'Das Passwort wurde geändert. Das neue steht in der WhatsApp-Gruppe.':'');}return;}
    // No answer: a device that already had access keeps working offline; the data itself stays protected in the database.
    if(!mine&&!open&&!needPass){draw('Keine Verbindung zur Datenbank. Bitte Internet prüfen, es wird gleich noch einmal versucht.');setTimeout(check,6000);}
  })().finally(()=>{checking=null;});}
  $('#gateForm').addEventListener('submit',async e=>{e.preventDefault();const name=clean(nameInput.value);
    if(!name){msg.textContent='Bitte deinen Namen eingeben.';nameInput.focus();return;}
    if(!needPass){useName(name);draw('');return;}
    if(!input.value.trim()){msg.textContent='Bitte das Passwort eingeben.';input.focus();return;}
    button.disabled=true;msg.textContent='Wird geprüft …';
    try{const p=await hash(input.value),v=await ask(p);if(v?.erlaubt){pass=p;write(p);savePlain(v.gesperrt&&isMaJo(name)?input.value.replace(/\s+/g,' ').trim():'');input.value='';useName(name);unlock();}else{msg.textContent=v?'Das Passwort stimmt nicht. Groß- und Kleinschreibung ist egal, die Leerzeichen zwischen den Wörtern zählen.':'Keine Verbindung zur Datenbank. Bitte gleich noch einmal versuchen.';input.select();}}
    catch(err){msg.textContent='Prüfung nicht möglich: '+err.message;}finally{button.disabled=false;}});
  $('#gateShow').addEventListener('change',()=>{input.type=$('#gateShow').checked?'text':'password';});
  window.LE_POKER_GATE={
    groupPassword(){return pass?plain():'';},
    headers(){if(!open)throw new Error('Bitte zuerst das Gruppenpasswort eingeben.');return pass?{'x-poker-pass':pass}:{};},
    // Called by app.js and point5-simple.js when the database refuses a request.
    refused(status){if(status===401||status===403)check();}
  };
  nameInput.value=savedName();draw(open?'':'Einen Moment …');
  if(configured){check();document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});}
})();
