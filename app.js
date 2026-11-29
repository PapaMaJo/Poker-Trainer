
const $=s=>document.querySelector(s);
const ranks=['A','K','Q','J','T','9','8','7','6','5','4','3','2'];
const suits=[['s','♠'],['h','♥'],['d','♦'],['c','♣']];
let db;

function fillCards(){
  for(const id of ['#card1','#card2']){
    const el=$(id); el.innerHTML='<option value="">Karte wählen</option>';
    for(const r of ranks) for(const [s,sym] of suits){
      const o=document.createElement('option'); o.value=r+s; o.textContent=r+sym; el.appendChild(o);
    }
  }
}
function fillPlayers(){
  const p=$('#players'); for(let n=2;n<=10;n++) p.add(new Option(n,n)); p.value=8; refreshSeats();
}
function refreshSeats(){
  const n=+$('#players').value;
  for(const id of ['#dealer','#heroSeat']){
    const e=$(id), old=+e.value||1; e.innerHTML='';
    for(let i=1;i<=n;i++) e.add(new Option('Platz '+i,i)); e.value=Math.min(old,n);
  }
  if(+$('#dealer').value===+$('#heroSeat').value && n>1) $('#heroSeat').value=2;
  updatePosition();
}
const preflopNames={
  2:['BTN/SB','BB'],
  3:['BTN','SB','BB'],
  4:['BTN','SB','BB','CO'],
  5:['BTN','SB','BB','UTG','CO'],
  6:['BTN','SB','BB','UTG','HJ','CO'],
  7:['BTN','SB','BB','UTG','MP','HJ','CO'],
  8:['BTN','SB','BB','UTG','UTG+1','MP','HJ','CO'],
  9:['BTN','SB','BB','UTG','UTG+1','MP','LJ','HJ','CO'],
  10:['BTN','SB','BB','UTG','UTG+1','UTG+2','MP','LJ','HJ','CO']
};
function position(){
  const n=+$('#players').value,d=+$('#dealer').value,h=+$('#heroSeat').value;
  const offset=(h-d+n)%n; return preflopNames[n][offset];
}
function updatePosition(){ $('#position').textContent='Position: '+position(); }
function groupFor(pos){
  if(['UTG','UTG+1','UTG+2'].includes(pos)) return 'early';
  if(['MP','LJ'].includes(pos)) return 'middle';
  if(pos==='HJ') return 'hijack'; if(pos==='CO') return 'cutoff';
  if(pos.includes('BTN')) return 'button'; if(pos==='SB') return 'smallBlind'; return 'bigBlind';
}
function handClass(a,b){
  const ra=a[0],rb=b[0]; if(ra===rb) return ra+rb;
  const ia=ranks.indexOf(ra),ib=ranks.indexOf(rb); const hi=ia<ib?ra:rb, lo=ia<ib?rb:ra;
  return hi+lo+(a[1]===b[1]?'s':'o');
}
function expand(token){
  token=token.trim(); const out=new Set(); if(!token) return out;
  const plus=token.endsWith('+'); if(plus) token=token.slice(0,-1);
  if(token.length===2 && token[0]===token[1]){
    let i=ranks.indexOf(token[0]); for(let x=i;x>=0;x--) out.add(ranks[x]+ranks[x]); return out;
  }
  const a=token[0],b=token[1],type=token[2]; out.add(token);
  if(plus){
    const ia=ranks.indexOf(a), ib=ranks.indexOf(b);
    for(let j=ib;j>ia;j--) out.add(a+ranks[j]+type);
  }
  return out;
}
function inRange(hand,notation){ const set=new Set(); notation.split(',').forEach(t=>expand(t).forEach(x=>set.add(x))); return set.has(hand); }
function bucket(stack){ return db.buckets.find(x=>stack>=x.min); }
function sizing(stack,act){
  if(stack<10) return 'All-in als vereinfachte Shortstack-Linie';
  if(act==='limpers') return 'ca. 3 BB + 1 BB je Limper';
  return stack<20?'ca. 2–2,2 BB':'ca. 2,2–2,5 BB';
}
function render(kind,title,hand,pos,stack,b,detail,tip){
  const r=$('#result'); r.hidden=false; r.className='card result '+kind;
  r.innerHTML=`<h2>${title}</h2><p><span class="badge">${hand}</span><span class="badge">${pos}</span><span class="badge">${stack} BB</span><span class="badge">${b.name}</span></p><p class="reason">${detail}</p><p class="warning"><b>Lernhinweis:</b> ${tip}</p>`;
  r.scrollIntoView({behavior:'smooth',block:'start'});
}
function analyse(){
  const a=$('#card1').value,bcard=$('#card2').value,err=$('#cardError'); err.textContent='';
  if(!a||!bcard){err.textContent='Bitte beide Karten auswählen.';return}
  if(a===bcard){err.textContent='Dieselbe Karte kann nicht zweimal gewählt werden.';return}
  const hand=handClass(a,bcard),pos=position(),group=groupFor(pos),stack=Math.max(1,Math.min(500,Number($('#stack').value)||1));
  const buck=bucket(stack),act=$('#action').value,vill=$('#villain').value;
  if(group==='bigBlind'&&act==='firstIn'){render('mixed','KEINE AKTION NÖTIG',hand,pos,stack,buck,'Wenn alle anderen gefoldet haben, gehört der Pot bereits dem Big Blind.','Prüfe, ob die ausgewählte Action wirklich zur Position passt.');return}
  if(act==='firstIn'){
    const ok=inRange(hand,buck.opens[group]||'');
    if(ok) render('raise',stack<10?'ALL-IN / RAISE':'RAISE',hand,pos,stack,buck,`Die Hand liegt in der vereinfachten First-in-Range. Empfohlenes Sizing: ${sizing(stack,act)}.`,'First-in bedeutet: Vor dir hat niemand gelimpt oder geraist.');
    else render('fold','FOLD',hand,pos,stack,buck,'Die Hand liegt außerhalb der konservativen Opening-Range für diese Position und Stackgruppe.','Nicht aus Langeweile eröffnen. Dieselbe Hand kann am Button spielbar und UTG ein Fold sein.');
    return;
  }
  if(act==='limpers'){
    const iso=inRange(hand,buck.opens[group]||'') && (inRange(hand,db.response.strong)||['button','cutoff','hijack'].includes(group));
    if(iso) render('raise','ISOLATION-RAISE',hand,pos,stack,buck,`Die Hand eignet sich in dieser vereinfachten Logik zum Isolieren. Sizing: ${sizing(stack,act)}.`,'Je mehr Limper, desto größer raisen und mit schwächeren Händen vorsichtiger werden.');
    else render('fold','MEIST FOLD',hand,pos,stack,buck,'Ohne genauere Informationen ist ein Overlimp mit dieser Hand häufig ein vermeidbarer Anfängerfehler.','Suited oder verbunden bedeutet nicht automatisch profitabel.');
    return;
  }
  if(act==='raise'||act==='raiseCall'||act==='allIn'){
    const value=inRange(hand,db.response.threeBetValue), call=inRange(hand,db.response.callVsRaise);
    if(value) render('raise',act==='allIn'?'CALL / RE-RAISE':'3-BET FOR VALUE',hand,pos,stack,buck,'Premiumbereich der vereinfachten Antwort-Range. Gegen sehr enge Spieler und große effektive Stacks trotzdem die genaue Action beachten.','Vor einem All-in immer effektiven Stack und Position des Raisers prüfen.');
    else if(call && act!=='allIn' && act!=='raiseCall') render('call','CALL / SITUATIONSABHÄNGIG',hand,pos,stack,buck,`Die Hand kann gegen ein normales Raise weiterspielen. Gegnertyp: ${vill}.`,'Gegen frühe oder sehr tighte Raises enger verteidigen.');
    else render('fold','FOLD',hand,pos,stack,buck,'Die konservative Standardlinie gegen diese Stärke von Action ist Fold.','Nicht mit dominierten Assen oder Königen „mal schauen“ wollen.');
    return;
  }
  if(act==='threeBet'){
    if(inRange(hand,db.response.continueVsThreeBet)) render('raise','WEITERSPIELEN',hand,pos,stack,buck,'Die Hand gehört zum starken Continue-Bereich gegen eine 3-Bet. Je nach Stack und Gegner kommen Call oder 4-Bet infrage.','Keine automatische 4-Bet: Sizing, Position und effektiver Stack bleiben entscheidend.');
    else render('fold','MEIST FOLD',hand,pos,stack,buck,'Die vereinfachte konservative Linie gegen eine 3-Bet ist Fold.','Ein ursprünglicher Raise verpflichtet dich nicht, weiteres Geld zu investieren.');
  }
}
async function start(){
  try{db=await fetch('ranges.json').then(r=>{if(!r.ok)throw Error();return r.json()})}catch(e){alert('ranges.json konnte nicht geladen werden. Prüfe, ob alle Dateien im gleichen Ordner liegen.');return}
  fillCards();fillPlayers();
  $('#players').addEventListener('change',refreshSeats); $('#dealer').addEventListener('change',updatePosition); $('#heroSeat').addEventListener('change',updatePosition); $('#analyse').addEventListener('click',analyse);
}
start();
