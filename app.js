/* Reflecteren · alles blijft in de browser (localStorage). Geen server, geen tracking. */
(()=>{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md=s=>iconen(esc(s).replace(/\*(.+?)\*/g,'<b>$1</b>'));
const plain=s=>zonderIconen(s).replace(/\*(.+?)\*/g,'$1');
const dots=n=>`<span class="dots" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
const app=$('#app');
const blend=id=>BLENDS.find(b=>b.id===id);
const MOM=[1,2,3,4];

/* ---------- opslag ---------- */
const KEY='reflecteren-v1';
const schooljaar=(d=new Date())=>{const y=d.getFullYear();return d.getMonth()>=7?`${y}-${y+1}`:`${y-1}-${y}`};
let S;
function load(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
 if(!S||typeof S!=='object')S={};S.naam=S.naam||'';S.jaar=S.jaar||schooljaar();S.momenten=S.momenten||{};S.thema=S.thema||{};S.extra=S.extra||{}}
let saveT=null,opslagOk=true;
function save(now){clearTimeout(saveT);const f=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));opslagOk=true}catch(e){opslagOk=false}const b=$('#bewaard');if(b)b.textContent=opslagOk?'Bewaard op dit apparaat':'Bewaren lukt niet in deze browser. Download je werk voordat je stopt.'};now?f():saveT=setTimeout(f,400)}
load();
const vandaag=()=>new Date().toISOString().slice(0,10);
function mom(n){if(!S.momenten[n])S.momenten[n]={datum:vandaag(),kernNiv:1,blend:null,blendNiv:1,a:{}};return S.momenten[n]}
const heeft=n=>{const m=S.momenten[n];return m&&Object.values(m.a||{}).some(filled)};
function filled(v){if(v==null)return false;if(typeof v==='string')return v.trim()!=='';if(typeof v==='number')return true;if(Array.isArray(v))return v.some(filled);if(typeof v==='object')return Object.values(v).some(filled);return false}
const datumNL=d=>{if(!d)return '';const [y,m,dd]=d.split('-');return `${+dd}-${+m}-${y}`};

/* ---------- toast ---------- */
let tT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('aan');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('aan'),2600)}

/* ---------- invoerblokken ---------- */
/* ctx: {m: moment, key: prefix, prev: vorig moment of null} */
let uid=0;const nid=()=>'f'+(++uid);
function get(ctx,k){return ctx.m.a[k]}
function set(ctx,k,v){ctx.m.a[k]=v;save()}
function ta(ctx,k,rows,ph,label){const id=nid();const el=document.createElement('textarea');el.id=id;el.rows=Math.max(1,Math.round(rows||2));if(ph)el.placeholder=ph;if(label)el.setAttribute('aria-label',label);el.value=get(ctx,k)||'';el.addEventListener('input',()=>set(ctx,k,el.value));return el}
function qhtml(b){return b.q?`<span class="q">${md(b.q)}${b.hint?` <span class="hint">${md(b.hint)}</span>`:''}</span>`:(b.hint?`<span class="q"><span class="hint">${md(b.hint)}</span></span>`:'')}
function wrap(html){const d=document.createElement('div');d.innerHTML=html;return d}
const goalKey=(blocks,pre)=>{for(let i=0;i<blocks.length;i++){const b=blocks[i];if(b.goal)return [b.id||pre+i,b];if(b.t==='two')for(let j=0;j<b.c.length;j++)if(b.c[j].goal)return [b.c[j].id||pre+i+'.'+j,b.c[j]]}return [null,null]};
function goalOf(m){if(!m)return '';const [k,b]=goalKey(KERNNIV[m.kernNiv||1],'k'+(m.kernNiv||1)+'.');if(!k)return '';const v=m.a[k];
 if(b.t==='start')return (v&&v[(b.goal||1)-1])||'';if(b.t==='table')return (v&&v[0]&&v[0][1])||'';return v||''}
const vorigMoment=n=>{for(let i=n-1;i>=1;i--)if(heeft(i))return [i,S.momenten[i]];return [0,null]};

const R={
 gevoel:(b,ctx,k)=>{const v=get(ctx,k)||{sel:[],other:'',why:''};const d=wrap(`<fieldset style="border:0;padding:0;margin:0"><legend class="q" style="padding:0">${md(b.q)} <span class="hint">Kies er één of meer.</span></legend><div class="gevoelen">${GEVOELENS.map(([id,w],i)=>`<label class="gv"><input type="checkbox" value="${i}" ${v.sel.includes(i)?'checked':''}><span>${faceSVG(id)}<b>${esc(w)}</b></span></label>`).join('')}</div></fieldset>`).firstChild;
   d.addEventListener('change',()=>set(ctx,k,{...(get(ctx,k)||{}),sel:[...d.querySelectorAll('.gevoelen input:checked')].map(x=>+x.value)}));
   const o=document.createElement('input');o.type='text';o.className='anders';o.placeholder='Een ander woord voor mijn gevoel…';o.setAttribute('aria-label','Een ander woord voor mijn gevoel');o.value=v.other||'';o.oninput=()=>set(ctx,k,{...(get(ctx,k)||{sel:[]}),other:o.value});d.append(o);
   if(b.why){const l=document.createElement('label');l.style.cssText='display:flex;flex-direction:column;gap:6px;margin-top:12px';l.innerHTML=`<span style="font-weight:600">${md(b.why)}</span>`;const t=document.createElement('textarea');t.rows=1;t.value=v.why||'';t.oninput=()=>set(ctx,k,{...(get(ctx,k)||{sel:[]}),why:t.value});l.append(t);d.append(l)}return d},
 kop:(b)=>wrap(`<h2 class="sectie">${md(b.x)}</h2>`).firstChild,
 laatstekompas:(b,ctx,k)=>{const [n,m]=laatsteKompas();const el=R.kompas(b,{...ctx,prev:null},k);if(m){const bt=document.createElement('button');bt.type='button';bt.className='btn klein';bt.style.marginTop='10px';bt.textContent=`Neem mijn kompas van moment ${n} over`;bt.onclick=()=>{set(ctx,k,(m.a.kompas||[]).slice());save(1);const nw=R.laatstekompas(b,ctx,k);el.replaceWith(nw);toast('Je kompas is overgenomen')};el.append(bt)}return el},
 intro:(b)=>wrap(`<p class="intro">${md(b.x)}</p>`).firstChild,
 tip:(b)=>wrap(`<p class="info">${md(b.x)}</p>`).firstChild,
 vorig:(b,ctx)=>{const g=goalOf(ctx.prev);if(!ctx.prev)return wrap(`<p class="info">Dit is je eerste reflectiemoment van dit jaar, of je eerdere momenten staan niet op dit apparaat.<span>Bij "vorige keer" kun je dan overslaan of opschrijven wat je nog weet.</span></p>`).firstChild;
   return wrap(`<p class="info"><b>Vorige keer (moment ${ctx.prevNr}) wilde je hierheen:</b> ${g?esc(g):'<i>je hebt toen geen koers ingevuld</i>'}</p>`).firstChild},
 start:(b,ctx,k)=>{const d=document.createElement('div');d.className='start';const v=get(ctx,k)||[];if(b.q)d.innerHTML=qhtml(b);
   b.s.forEach((s,j)=>{const l=document.createElement('label');l.innerHTML=`<span>${md(s)}</span>`;const t=document.createElement('textarea');t.rows=Math.max(1,Math.round(b.n||2));t.value=v[j]||'';t.oninput=()=>{const a=(get(ctx,k)||[]).slice();a[j]=t.value;set(ctx,k,a)};l.append(t);d.append(l)});return d},
 open:(b,ctx,k)=>{const d=wrap(`<label>${qhtml(b)}</label>`);d.firstChild.append(ta(ctx,k,b.box?8:(b.n||3),'',plain(b.q||'')));return d},
 next:(b,ctx,k)=>{const d=wrap(`<div class="next"><label><span class="q">${md(b.x)}</span></label></div>`);d.querySelector('label').append(ta(ctx,k,b.n||2,'',plain(b.x)));return d.firstChild},
 lines:(b,ctx,k)=>{const d=document.createElement('div');d.append(ta(ctx,k,b.n||12,'Lieve ik van over een jaar,','Brief aan mezelf'));return d},
 check:(b,ctx,k)=>{const v=get(ctx,k)||{sel:[],other:''};const nm=nid();const type=b.one?'radio':'checkbox';
   const d=wrap(`<fieldset style="border:0;padding:0;margin:0"><legend class="q" style="padding:0">${md(b.q||'')}${b.hint?` <span class="hint">${md(b.hint)}</span>`:''}</legend><div class="opts">${b.o.map((o,i)=>`<label class="opt"><input type="${type}" name="${nm}" value="${i}" ${v.sel.includes(i)?'checked':''}><span>${md(o)}</span></label>`).join('')}</div></fieldset>`);
   const fs=d.firstChild;fs.addEventListener('change',()=>{const sel=[...fs.querySelectorAll('input:checked')].map(x=>+x.value);set(ctx,k,{...(get(ctx,k)||{other:''}),sel})});
   if(b.other){const w=document.createElement('label');w.className='anders';const i=document.createElement('input');i.type='text';i.placeholder='Iets anders…';i.setAttribute('aria-label','Iets anders');i.value=v.other||'';i.oninput=()=>set(ctx,k,{...(get(ctx,k)||{sel:[]}),other:i.value});w.append(i);fs.append(w)}
   return fs},
 scale:(b,ctx,k)=>{const wl=typeof b.why==='string'?b.why:(b.why?b.whyhead:'');const v=get(ctx,k)||{v:[],why:[]};const d=wrap(`<div>${qhtml(b)}<div class="schaal">${b.i.map((it,r)=>{const nm=nid();return `<div class="sr" role="radiogroup" aria-label="${esc(it)}"><span class="lab">${md(it)}</span><span class="cijfers">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="${nm}" value="${n}" data-r="${r}" ${v.v[r]===n?'checked':''} aria-label="${n}"><span>${n}</span></label>`).join('')}</span>${wl?`<input type="text" class="why" data-r="${r}" placeholder="${esc(wl)}" aria-label="${esc(wl)}: ${esc(it)}" value="${esc(v.why[r]||'')}">`:''}</div>`}).join('')}</div></div>`).firstChild;
   d.addEventListener('change',e=>{if(e.target.type!=='radio')return;const c=structuredClone(get(ctx,k)||{v:[],why:[]});c.v[+e.target.dataset.r]=+e.target.value;set(ctx,k,c)});
   d.addEventListener('input',e=>{if(!e.target.classList.contains('why'))return;const c=structuredClone(get(ctx,k)||{v:[],why:[]});c.why[+e.target.dataset.r]=e.target.value;set(ctx,k,c)});return d},
 kompas:(b,ctx,k)=>{const v=get(ctx,k)||[];const d=wrap(`<div>${qhtml(b)}<details class="uitleg"><summary>Hoe werkt het kompas?</summary><p>${esc(KOMPASUITLEG)}</p><p><b>Voorbeeld:</b> zit je vol vragen over je challenge, maar durf je nog weinig nieuws te proberen? Dan geef je Nieuwsgierigheid een 5 en Lef een 2. Je vorm steekt dan ver uit bij Nieuwsgierigheid en blijft klein bij Lef.</p></details><div class="kompas"><div class="kpic" aria-hidden="true"></div><div class="schaal">${ARMEN.map((a,r)=>{const nm=nid();return `<div class="sr" role="radiogroup" aria-label="${esc(a[0])}"><span class="lab"><b>${iconSVG(ARMICON[r])}${esc(a[0])}</b><br><span class="hint">${esc(a[1])}</span></span><span class="cijfers">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="${nm}" value="${n}" data-r="${r}" ${v[r]===n?'checked':''} aria-label="${n}"><span>${n}</span></label>`).join('')}</span></div>`}).join('')}</div></div></div>`).firstChild;
   const pic=d.querySelector('.kpic');const draw=()=>{const prev=ctx.prev&&ctx.prev.a.kompas;pic.innerHTML=kompasSVG([{v:get(ctx,k)||[],c:'var(--ac)'}].concat(prev&&filled(prev)?[{v:prev,c:'#9aa1aa',dash:1}]:[]),true)+(prev&&filled(prev)?`<p class="hint" style="text-align:center;margin:4px 0 0">Grijze stippellijn: moment ${ctx.prevNr}</p>`:'')};draw();
   d.addEventListener('change',e=>{if(e.target.type!=='radio')return;const c=(get(ctx,k)||[]).slice();c[+e.target.dataset.r]=+e.target.value;set(ctx,k,c);draw()});return d},
 table:(b,ctx,k)=>{const v=get(ctx,k)||[];const rows=b.rows||Array.from({length:Math.max(b.r||3,b.add?v.length:0)},()=>'');const lab=!!b.rows;const cols=b.h.length-(lab?1:0);
   const d=document.createElement('div');d.innerHTML=qhtml(b);const g=document.createElement('div');g.className='tabel';g.style.gridTemplateColumns=(lab?'minmax(120px,.7fr) ':'')+`repeat(${cols},minmax(0,1fr))`;
   b.h.forEach(h=>{const e=document.createElement('div');e.className='th';e.innerHTML=md(h);g.append(e)});
   rows.forEach((r,ri)=>{if(lab){const e=document.createElement('div');e.className='rl';e.innerHTML=md(r);g.append(e)}
     for(let c=0;c<cols;c++){const t=document.createElement('textarea');t.rows=lab?2:2;const hc=b.h[c+(lab?1:0)];t.placeholder=lab?'':plain(hc);t.setAttribute('aria-label',plain(lab?r:hc)+(lab?'':` (rij ${ri+1})`));t.value=(v[ri]&&v[ri][c+(lab?1:0)])||'';
       t.oninput=()=>{const a=structuredClone(get(ctx,k)||[]);a[ri]=a[ri]||[];if(lab)a[ri][0]=plain(r);a[ri][c+(lab?1:0)]=t.value;set(ctx,k,a)};g.append(t)}});
   d.append(g);if(b.add){const bt=document.createElement('button');bt.type='button';bt.className='btn klein';bt.style.marginTop='8px';bt.textContent='+ Rij erbij';bt.onclick=()=>{const a=structuredClone(get(ctx,k)||[]);while(a.length<rows.length)a.push([]);a.push([]);set(ctx,k,a);const nw=R.table(b,ctx,k);d.replaceWith(nw);nw.querySelectorAll('textarea')[rows.length*cols]?.focus()};d.append(bt)}return d},
 two:(b,ctx,k)=>{const d=document.createElement('div');d.className='two';b.c.forEach((c,j)=>d.append(R[c.t](c,ctx,c.id||k+'.'+j)));return d},
 svg:(b,ctx,k)=>R[b.f]({...b},ctx,k),
 words:(b,ctx,k)=>{const v=get(ctx,k)||{sel:[],extra:''};const d=wrap(`<fieldset style="border:0;padding:0;margin:0"><legend class="q" style="padding:0">${md(b.q)} <span class="hint">${md(b.hint||'')}</span></legend><div class="opts">${b.w.map((w,i)=>`<label class="opt"><input type="checkbox" value="${i}" ${v.sel.includes(i)?'checked':''}><span>${esc(w)}</span></label>`).join('')}</div></fieldset>`).firstChild;
   d.addEventListener('change',()=>set(ctx,k,{...(get(ctx,k)||{extra:''}),sel:[...d.querySelectorAll('input:checked')].map(x=>+x.value)}));
   const i=document.createElement('input');i.type='text';i.className='anders';i.placeholder='Zelf iets toevoegen…';i.setAttribute('aria-label','Zelf iets toevoegen');i.value=v.extra||'';i.oninput=()=>set(ctx,k,{...(get(ctx,k)||{sel:[]}),extra:i.value});d.append(i);return d},
 stairs:(b,ctx,k)=>{const v=get(ctx,k)||[];const d=wrap(`<div>${qhtml(b)}<div class="trap"></div></div>`).firstChild;const tr=d.querySelector('.trap');
   ['Stap 1','Stap 2','Stap 3','Stap 4','Mijn doel'].forEach((l,i)=>{const lab=document.createElement('label');if(i===4)lab.className='doel';lab.style.marginBottom=(i*14)+'px';lab.textContent=l;const t=document.createElement('textarea');t.rows=3;t.value=v[i]||'';t.oninput=()=>{const a=(get(ctx,k)||[]).slice();a[i]=t.value;set(ctx,k,a)};lab.append(t);tr.append(lab)});return d},
 continuum:(b,ctx,k)=>{const ms=b.m||[''];const v=get(ctx,k)||[];const d=wrap(`<div>${qhtml(b)}${ms.map((mn,mi)=>{const nm=nid();return `${mn?`<p class="contm">${esc(mn)}</p>`:''}<div class="cont" role="radiogroup" aria-label="${esc(mn||b.q)}">${b.s.map((s,i)=>`<label><input type="radio" name="${nm}" data-m="${mi}" value="${i}" ${v[mi]===i?'checked':''}><span>${esc(s)}</span></label>`).join('')}</div><div class="contas"><span>← ${esc(b.a)}</span><span>${esc(b.b)} →</span></div>`}).join('')}</div>`).firstChild;
   d.addEventListener('change',e=>{const a=(get(ctx,k)||[]).slice();a[+e.target.dataset.m]=+e.target.value;set(ctx,k,a)});return d},
 venn:(b,ctx,k)=>{const v=get(ctx,k)||[];const d=wrap(`<div>${qhtml(b)}<svg class="vennpic" viewBox="0 0 120 96" aria-hidden="true">${[[46,38],[74,38],[60,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="26" fill="var(--ac)" fill-opacity=".12" stroke="var(--ac)"/>`).join('')}<text x="60" y="48" font-size="7" text-anchor="middle" fill="currentColor">overlap</text></svg><div class="venn"></div></div>`).firstChild;
   const g=d.querySelector('.venn');b.l.concat(['In de overlap: dit past bij mij']).forEach((l,i)=>{const lab=document.createElement('label');if(i===3)lab.className='ov';lab.innerHTML=`<span class="q">${esc(l)}</span>`;const t=document.createElement('textarea');t.rows=3;t.value=v[i]||'';t.oninput=()=>{const a=(get(ctx,k)||[]).slice();a[i]=t.value;set(ctx,k,a)};lab.append(t);g.append(lab)});return d},
 draw:(b,ctx,k)=>tekenvel(b,ctx,k)
};

/* ---------- kompas tekenen (SVG) ---------- */
function kompasSVG(shapes,labels){const W=360,H=260,cx=180,cy=128,R=88;const pt=(i,r)=>{const a=(-90+60*i)*Math.PI/180;return [cx+Math.cos(a)*R*r/5,cy+Math.sin(a)*R*r/5]};
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Kompas" style="width:100%;max-width:380px;display:block;margin:0 auto;font-family:Lexend,sans-serif">`;
 for(let r=1;r<=5;r++)s+=`<polygon points="${[0,1,2,3,4,5].map(i=>pt(i,r).join(',')).join(' ')}" fill="none" stroke="var(--line)" stroke-width="${r===5?1.4:.8}"/>`;
 for(let i=0;i<6;i++){const [x,y]=pt(i,5);s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/>`}
 if(labels)ARMEN.forEach((a,i)=>{const [x,y]=pt(i,6.15);const anc=Math.abs(x-cx)<5?'middle':x>cx?'start':'end';s+=`<text x="${x}" y="${y+4}" font-size="12" font-weight="600" text-anchor="${anc}" fill="currentColor">${esc(a[0])}</text>`});
 shapes.forEach(sh=>{const v=sh.v||[];const ok=v.filter(Boolean).length;if(!ok)return;const pts=[0,1,2,3,4,5].map(i=>pt(i,v[i]||0));
  if(ok===6)s+=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${sh.c}" fill-opacity="${sh.dash?0:.18}" stroke="${sh.c}" stroke-width="2.2" ${sh.dash?'stroke-dasharray="5 4"':''}/>`;
  pts.forEach((p,i)=>{if(v[i])s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${sh.dash?3:4.5}" fill="${sh.c}"/>`})});
 return s+'</svg>'}

/* ---------- tekenvel ---------- */
function tekenvel(b,ctx,k){const d=document.createElement('div');d.className='teken';
 const KL=['#1d2025','#e4572e','#f2b134','#5a9a3a','#2f6db5','#8c5fb8'];const ST=b.weer?['☀️','🌤️','☁️','🌧️','⛈️','🌈','❄️','🌪️']:['⭐','❤️','⚡','🏁','❓','💡'];
 d.innerHTML=`<span class="q">${b.weer?'Teken je weerbericht':'Teken of maak hier je vorm'} <span class="hint">Met je vinger, pen of muis. Plaatjes zet je neer door erop te tikken en dan op het vel.</span></span>
 <div class="tools" role="toolbar" aria-label="Tekengereedschap">${KL.map((c,i)=>`<button type="button" data-kl="${c}" aria-label="Kleur ${i+1}" aria-pressed="${i===0}"><i class="kl" style="background:${c}"></i></button>`).join('')}<span class="sep"></span>${ST.map(e=>`<button type="button" data-st="${e}" aria-label="Plaatje ${e}" aria-pressed="false">${e}</button>`).join('')}<span class="sep"></span><button type="button" data-gum aria-pressed="false" class="txt">Gum</button><button type="button" data-terug class="txt">Terug</button><button type="button" data-wis class="txt">Wis alles</button></div>
 <canvas class="vel" width="1200" height="750" aria-label="Tekenvel"></canvas>`;
 const cv=d.querySelector('canvas'),g=cv.getContext('2d');let kleur=KL[0],stempel=null,gum=false,hist=[];
 const wit=()=>{g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height)};wit();
 const v=get(ctx,k);if(v){const im=new Image();im.onload=()=>g.drawImage(im,0,0,cv.width,cv.height);im.src=v}
 const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
 const bewaar=()=>set(ctx,k,cv.toDataURL('image/jpeg',.82));
 const snap=()=>{hist.push(g.getImageData(0,0,cv.width,cv.height));if(hist.length>15)hist.shift()};
 let tek=false,last=null;
 cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);snap();const p=pos(e);
  if(stempel){g.font='110px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(stempel,p[0],p[1]);bewaar();return}
  tek=true;last=p;g.beginPath();g.arc(p[0],p[1],(gum?28:5)/2,0,7);g.fillStyle=gum?'#fff':kleur;g.fill()});
 cv.addEventListener('pointermove',e=>{if(!tek)return;const p=pos(e);g.strokeStyle=gum?'#fff':kleur;g.lineWidth=gum?28:5;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(last[0],last[1]);g.lineTo(p[0],p[1]);g.stroke();last=p});
 const stop=()=>{if(tek){tek=false;bewaar()}};cv.addEventListener('pointerup',stop);cv.addEventListener('pointercancel',stop);
 const tools=d.querySelector('.tools');const press=btn=>{tools.querySelectorAll('[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed','false'));if(btn)btn.setAttribute('aria-pressed','true')};
 tools.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.kl){kleur=t.dataset.kl;stempel=null;gum=false;press(t)}
  else if(t.dataset.st){stempel=t.dataset.st;gum=false;press(t)}
  else if('gum' in t.dataset){gum=true;stempel=null;press(t)}
  else if('terug' in t.dataset){const h=hist.pop();if(h){g.putImageData(h,0,0);bewaar()}}
  else if('wis' in t.dataset){snap();wit();set(ctx,k,null)}});
 return d}

/* ---------- formulier opbouwen ---------- */
function form(blocks,ctx,pre,kleur){const f=document.createElement('div');f.className='form';f.style.setProperty('--ac',kleur);
 blocks.forEach((b,i)=>{const k=b.id||pre+i;f.append(R[b.t](b,ctx,k))});return f}

/* ---------- export: blokken naar items ---------- */
function items(blocks,m,pre){const out=[];
 const one=(b,k)=>{const v=m.a[k];switch(b.t){
  case 'intro':case 'tip':case 'vorig':return;
  case 'kop':out.push({t:'kop',q:plain(b.x)});return;
  case 'gevoel':{const x=v||{sel:[]};const l=(x.sel||[]).map(i=>GEVOELENS[i][1]);if(x.other)l.push(x.other);out.push({t:'list',q:plain(b.q),v:l});if(b.why)out.push({t:'text',q:plain(b.why),v:x.why||''});return}
  case 'laatstekompas':out.push({t:'kompas',q:plain(b.q),v:v||[]});return;
  case 'start':if(b.q)out.push({t:'kop2',q:plain(b.q)});b.s.forEach((s,j)=>out.push({t:'text',q:plain(s),v:(v||[])[j]||''}));return;
  case 'open':out.push({t:'text',q:plain(b.q),v:v||''});return;
  case 'next':out.push({t:'text',q:plain(b.x),v:v||''});return;
  case 'lines':out.push({t:'text',q:'Brief aan mezelf',v:v||''});return;
  case 'check':{const x=v||{sel:[],other:''};const l=(x.sel||[]).map(i=>b.o[i]);if(x.other)l.push(x.other);out.push({t:'list',q:plain(b.q),v:l});return}
  case 'words':{const x=v||{sel:[],extra:''};const l=(x.sel||[]).map(i=>b.w[i]);if(x.extra)l.push(x.extra);out.push({t:'list',q:plain(b.q),v:l});return}
  case 'scale':{const x=v||{v:[],why:[]};out.push({t:'scale',q:plain(b.q||''),rows:b.i.map((it,r)=>[plain(it),x.v[r]||0,(x.why||[])[r]||''])});return}
  case 'kompas':out.push({t:'kompas',q:plain(b.q),v:v||[]});return;
  case 'table':{const rows=b.rows||Array.from({length:Math.max(b.r||3,b.add&&v?v.length:0)},()=>'');const lab=!!b.rows;out.push({t:'table',q:plain(b.q||''),h:b.h.map(plain),rows:rows.map((r,ri)=>b.h.map((_,c)=>c===0&&lab?plain(r):((v||[])[ri]||[])[c]||''))});return}
  case 'stairs':{const x=v||[];out.push({t:'list',q:plain(b.q),v:['Stap 1','Stap 2','Stap 3','Stap 4','Mijn doel'].map((l,i)=>`${l}: ${x[i]||'…'}`),num:1});return}
  case 'continuum':{const x=v||[];(b.m||['']).forEach((mn,mi)=>out.push({t:'text',q:plain(b.q)+(mn?` (${mn})`:''),v:x[mi]!=null?`${b.s[x[mi]]} (op een lijn van ${b.a} naar ${b.b})`:''}));return}
  case 'venn':{const x=v||[];b.l.concat(['In de overlap']).forEach((l,i)=>out.push({t:'text',q:l,v:x[i]||''}));return}
  case 'draw':out.push({t:'image',q:b.weer?'Mijn weerbericht':'Mijn tekening',v:v||null});return;
  case 'two':b.c.forEach((c,j)=>one(c,c.id||k+'.'+j));return
  case 'svg':one({...b,t:b.f},k);return}};
 blocks.forEach((b,i)=>one(b,b.id||pre+i));return out}
function momentItems(n){const m=S.momenten[n];const secs=[{titel:`Mijn kompas · niveau ${NIV[m.kernNiv]}`,items:items(KERNNIV[m.kernNiv],m,'k'+m.kernNiv+'.')}];
 const bl=blend(m.blend);if(bl)secs.push({titel:`${bl.n} · niveau ${NIV[m.blendNiv]}`,kleur:bl.k,items:items(bl.niv[m.blendNiv],m,'b.'+bl.id+'.'+m.blendNiv+'.')});return secs}

/* ---------- tekst voor LEO ---------- */
function alsTekst(n){const m=S.momenten[n];return tekstVan(`REFLECTIEMOMENT ${n}`+(S.naam?` · ${S.naam}`:'')+` · ${datumNL(m.datum)}`,momentItems(n))}
function tekstVan(kop,secs){const L=[kop,''];
 secs.forEach(sec=>{L.push(sec.titel.toUpperCase());L.push('');sec.items.forEach(it=>{
  if(it.t==='kop'){L.push('— '+it.q.toUpperCase()+' —');L.push('');return}
  if(it.t==='kop2'){L.push(it.q);return}
  if(it.t==='text'){L.push(it.q);L.push(it.v.trim()?it.v.trim():'-');L.push('')}
  else if(it.t==='list'){L.push(it.q);L.push(it.v.length?it.v.map(x=>'- '+x).join('\n'):'-');L.push('')}
  else if(it.t==='scale'){if(it.q)L.push(it.q+' (1 tot 5)');it.rows.forEach(r=>L.push(`- ${r[0]} ${r[1]||'-'}${r[2]?` (${r[2]})`:''}`));L.push('')}
  else if(it.t==='kompas'){L.push(it.q+' (1 tot 5)');ARMEN.forEach((a,i)=>L.push(`- ${a[0]}: ${it.v[i]||'-'}`));L.push('')}
  else if(it.t==='table'){if(it.q)L.push(it.q);it.rows.forEach(r=>{const cells=r.map((c,i)=>it.h[i]?`${it.h[i]}: ${c||'-'}`:c).filter(Boolean);if(r.some(Boolean))L.push('- '+cells.join(' | '))});L.push('')}
  else if(it.t==='image'){L.push(it.q+': '+(it.v?'zie de PDF':'-'));L.push('')}})});
 return L.join('\n').replace(/\n{3,}/g,'\n\n').trim()}

/* ---------- PDF ---------- */
const pdfTxt=s=>String(s??'').replace(/[−–]/g,'-').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/→/g,'->').replace(/←/g,'<-').replace(/[^\x00-\xFF€…·•—]/gu,'');
function hex(c){const m=/^#?([0-9a-f]{6})$/i.exec(c||'');return m?[parseInt(m[1].slice(0,2),16),parseInt(m[1].slice(2,4),16),parseInt(m[1].slice(4),16)]:[107,114,128]}
function maakPDF(titel,secs,naamBestand,extra){const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});
 const W=210,M=18,CW=W-2*M,BOT=284;let y=M;
 const page=need=>{if(y+need>BOT){doc.addPage();y=M}};
 const wr=(t,size,style,w)=>{doc.setFont('helvetica',style||'normal');doc.setFontSize(size);return doc.splitTextToSize(pdfTxt(t),w||CW)};
 const write=(lines,size,style,color,lh)=>{doc.setFont('helvetica',style||'normal');doc.setFontSize(size);doc.setTextColor(...(color||[29,32,37]));const h=lh||size*0.42;lines.forEach(l=>{page(h);doc.text(l,M,y+h*0.8);y+=h})};
 doc.setFillColor(29,32,37);doc.rect(0,0,W,4,'F');y=M;
 write(wr(titel,20,'bold'),20,'bold',null,8.5);
 write(wr(extra,10.5),10.5,'normal',[93,99,108]);y+=3;
 secs.forEach(sec=>{page(20);y+=2;const c=hex(sec.kleur);doc.setFillColor(...c);doc.rect(M,y,CW,1.2,'F');y+=4;write(wr(sec.titel,14,'bold'),14,'bold',null,6.2);y+=2;
  sec.items.forEach(it=>{
   if(it.t==='kop'){page(16);y+=2;write(wr(it.q,12.5,'bold'),12.5,'bold',c,5.6);doc.setDrawColor(...c);doc.setLineWidth(.3);doc.line(M,y,M+CW,y);y+=3;return}
   if(it.t==='kop2'){write(wr(it.q,11,'bold'),11,'bold',null,4.8);y+=1;return}
   if(it.t==='kompas'){const uit=wr(KOMPASUITLEG,9.5,'normal');page(86+uit.length*4.2);write(wr(it.q,11,'bold'),11,'bold');write(uit,9.5,'normal',[93,99,108],4.2);y+=2;const cx=M+40,cy=y+38,R=27;const pt=(i,r)=>{const a=(-90+60*i)*Math.PI/180;return [cx+Math.cos(a)*R*r/5,cy+Math.sin(a)*R*r/5]};
     doc.setDrawColor(200,203,208);doc.setLineWidth(.25);for(let r=1;r<=5;r++){for(let i=0;i<6;i++){const a=pt(i,r),b=pt((i+1)%6,r);doc.line(a[0],a[1],b[0],b[1])}}for(let i=0;i<6;i++){const a=pt(i,5);doc.line(cx,cy,a[0],a[1])}
     doc.setFontSize(6.5);doc.setTextColor(150,155,160);doc.setFont('helvetica','normal');for(let r=1;r<=5;r++){const p=pt(0,r);doc.text(String(r),p[0]+1.2,p[1]+.8)}
     doc.setFontSize(8.5);doc.setFont('helvetica','bold');doc.setTextColor(29,32,37);ARMEN.forEach((a,i)=>{const p=pt(i,6.4);const al=Math.abs(p[0]-cx)<2?'center':p[0]>cx?'left':'right';doc.text(pdfTxt(a[0]),p[0],p[1]+1.2,{align:al})});
     const v=it.v||[];const ps=[0,1,2,3,4,5].map(i=>pt(i,v[i]||0));doc.setDrawColor(...c);doc.setLineWidth(.8);if(v.filter(Boolean).length===6)for(let i=0;i<6;i++){const a=ps[i],b=ps[(i+1)%6];doc.line(a[0],a[1],b[0],b[1])}
     doc.setFillColor(...c);ps.forEach((p,i)=>{if(v[i])doc.circle(p[0],p[1],1.2,'F')});
     let ty=y+5;const X=M+92;ARMEN.forEach((a,i)=>{doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(29,32,37);doc.text(pdfTxt(a[0]),X,ty);
       for(let n=1;n<=5;n++){const x=X+56+(n-1)*5.2;if(v[i]&&n<=v[i]){doc.setFillColor(...c);doc.circle(x,ty-1.2,1.7,'F')}else{doc.setDrawColor(170,175,182);doc.setLineWidth(.3);doc.circle(x,ty-1.2,1.7,'S')}}
       doc.setFont('helvetica','normal');doc.setFontSize(8.8);doc.setTextColor(93,99,108);doc.text(pdfTxt(a[1]),X,ty+4);ty+=12.5});
     y+=Math.max(80,ty-y)+2;return}
   if(it.t==='image'){write(wr(it.q,11,'bold'),11,'bold');y+=1;if(it.v){const h=CW*750/1200;page(h+2);doc.addImage(it.v,'JPEG',M,y,CW,h);doc.setDrawColor(200,203,208);doc.rect(M,y,CW,h);y+=h+4}else{write(['(niet ingevuld)'],10.5,'italic',[140,145,152]);y+=3}return}
   if(it.q){const ql=wr(it.q,11,'bold');page(ql.length*4.8+6);write(ql,11,'bold',null,4.8)}y+=0.8;
   if(it.t==='text'){const t=it.v.trim();write(t?wr(t,10.5):['(niet ingevuld)'],10.5,t?'normal':'italic',t?null:[140,145,152],4.9);y+=3.2}
   else if(it.t==='list'){if(!it.v.length){write(['(niet ingevuld)'],10.5,'italic',[140,145,152])}else it.v.forEach(x=>write(wr('•  '+x,10.5,'normal',CW-4),10.5,'normal',null,4.9));y+=3.2}
   else if(it.t==='scale'){it.rows.forEach(r=>{const lab=wr(r[0],10.5,'normal',CW-42);const why=r[2]?wr(r[2],9.5,'italic',CW-42):[];const h=Math.max(lab.length,1)*4.9+why.length*4.4+1.5;page(h);const y0=y;
      doc.setFont('helvetica','normal');doc.setFontSize(10.5);doc.setTextColor(29,32,37);lab.forEach((l,i)=>doc.text(l,M,y0+4+i*4.9));
      for(let n=1;n<=5;n++){const x=M+CW-36+(n-1)*7.4;if(n<=r[1]){doc.setFillColor(...c);doc.circle(x,y0+2.8,2.3,'F')}else{doc.setDrawColor(170,175,182);doc.setLineWidth(.3);doc.circle(x,y0+2.8,2.3,'S')}}
      doc.setFont('helvetica','italic');doc.setFontSize(9.5);doc.setTextColor(93,99,108);why.forEach((l,i)=>doc.text(l,M+3,y0+4+lab.length*4.9+i*4.4));y=y0+h});y+=3}
   else if(it.t==='table'){const n=it.h.length;const cw=CW/n;const head=it.h.map(h=>wr(h,9.5,'bold',cw-3));const hh=Math.max(...head.map(x=>x.length))*4.2+3;page(hh+8);
      doc.setFillColor(238,238,234);doc.rect(M,y,CW,hh,'F');doc.setFont('helvetica','bold');doc.setFontSize(9.5);doc.setTextColor(29,32,37);head.forEach((ls,i)=>ls.forEach((l,j)=>doc.text(l,M+i*cw+1.5,y+4.2+j*4.2)));y+=hh;
      it.rows.forEach(r=>{const cells=r.map((x,i)=>wr(x||'',10,i===0&&it.h[0]===''?'bold':'normal',cw-3));const rh=Math.max(6,...cells.map(x=>x.length*4.5+3));page(rh);doc.setDrawColor(200,203,208);doc.setLineWidth(.25);doc.rect(M,y,CW,rh);for(let i=1;i<n;i++)doc.line(M+i*cw,y,M+i*cw,y+rh);
        cells.forEach((ls,i)=>{doc.setFont('helvetica',i===0&&it.h[0]===''?'bold':'normal');doc.setFontSize(10);doc.setTextColor(29,32,37);ls.forEach((l,j)=>doc.text(l,M+i*cw+1.5,y+4.5+j*4.5))});y+=rh});y+=4}})});
 const np=doc.getNumberOfPages();for(let p=1;p<=np;p++){doc.setPage(p);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(140,145,152);doc.text(pdfTxt(titel),M,292);doc.text(`${p} / ${np}`,W-M,292,{align:'right'})}
 doc.save(naamBestand);return doc}
function momentPDF(n){const m=S.momenten[n];const bl=blend(m.blend);
 const naam=`reflectie-moment${n}-${bl?bl.id:'kompas'}-${m.datum}.pdf`;
 return maakPDF(`Reflectiemoment ${n}`,momentItems(n),naam,[S.naam,datumNL(m.datum),S.jaar].filter(Boolean).join(' · '))}

/* ---------- schermen ---------- */
function setMenu(r){document.querySelectorAll('.menu a').forEach(a=>{if(a.dataset.r===r)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
function status(n){const m=S.momenten[n];if(!heeft(n))return ['leeg','Nog niet begonnen'];if(m.klaar)return ['klaar','Klaar'];return ['bezig','Bezig']}

function home(){setMenu('home');document.documentElement.style.setProperty('--ac','#6b7280');
 const begonnen=MOM.filter(heeft);const laatst=begonnen.length?begonnen[begonnen.length-1]:0;const volgend=MOM.find(n=>!(S.momenten[n]&&S.momenten[n].klaar))||4;
 app.innerHTML=`<section class="held"><h1>Reflecteren</h1><p>Drie of vier keer per jaar sta je even stil: waar sta je, hoe ging het, en waar wil je heen? Je vult het hier in, op je eigen apparaat, en zet het daarna in LEO.</p></section>
 <nav class="stappen3" aria-label="Snel naar"><a href="#/m/${volgend}/kern"><i>1</i><b>Mijn kompas</b><span>Elke keer hetzelfde, zodat je ziet hoe je verandert.</span><em>Naar moment ${volgend} →</em></a><a href="#/themas"><i>2</i><b>Een thema naar keuze</b><span>Kies waar je inzicht in wilt krijgen, op jouw niveau.</span><em>Naar de thema’s →</em></a><a href="${laatst?`#/m/${laatst}/klaar`:'#/papier'}"><i>3</i><b>Downloaden</b><span>Als PDF of als tekst om in LEO te zetten.</span><em>${laatst?`Moment ${laatst} downloaden →`:'Of print op papier →'}</em></a></nav>
 <div class="naam"><label for="naam">Je naam</label><input type="text" id="naam" value="${esc(S.naam)}" placeholder="Komt alleen bovenaan je PDF" autocomplete="name"></div>
 <h2 class="kop">Kies je reflectiemoment</h2><div class="momenten">${MOM.map(n=>{const [c,t]=status(n);const m=S.momenten[n];return `<button class="mom ${c}" data-m="${n}"><span class="st">Moment</span><span class="nr">${n}</span><span class="tag">${t}</span>${m&&heeft(n)?`<span class="st">${datumNL(m.datum)}${m.blend&&blend(m.blend)?' · '+esc(blend(m.blend).n):''}</span>`:''}</button>`}).join('')}</div>
 <h2 class="kop">Of werk los aan een thema</h2>${themaKaarten(id=>'#/t/'+id)}
 <h2 class="kop">Halfjaarreflectie en oudergesprek</h2>${formKaarten()}
 <p class="leeg" style="font-size:15px;margin-top:22px">Werk je op een ander apparaat of op een gedeelde laptop? Download aan het eind je PDF, en bewaar je jaar via <a href="#/bewaren">Bewaren</a>.</p>`;
 $('#naam').oninput=e=>{S.naam=e.target.value;save()};
 app.querySelectorAll('.mom').forEach(b=>b.onclick=()=>{const n=+b.dataset.m;const m=mom(n);save(1);location.hash=`#/m/${n}/${m.klaar?'klaar':m.blend?'thema':'kern'}`})}

function balk(n,stap){const m=S.momenten[n];const st=[['kern','Mijn kompas'],['kies','Kies een thema'],['thema','Je thema'],['klaar','Downloaden']];const i=st.findIndex(s=>s[0]===stap);
 return `<nav class="balk" aria-label="Stappen">${st.map((s,j)=>{const ok=j<=i||(j===2&&m.blend)||(j===3&&m.blend);return ok?`<a href="#/m/${n}/${s[0]}" class="${j===i?'nu':j<i?'af':''}" ${j===i?'aria-current="step"':''}>${j+1}. ${s[1]}</a>`:`<span>${j+1}. ${s[1]}</span>`}).join('')}</nav>`}
function nivKnoppen(cur){return `<div class="niv" role="group" aria-label="Niveau">${[1,2,3].map(n=>`<button data-n="${n}" aria-pressed="${n===cur}">${dots(n)} ${NIV[n]}</button>`).join('')}</div>`}
function ctxFor(n){const [pn,pm]=vorigMoment(n);return {m:S.momenten[n],prev:pm,prevNr:pn}}

function kern(n){const m=mom(n);document.documentElement.style.setProperty('--ac','#4b5563');setMenu('');
 app.innerHTML=`${balk(n,'kern')}<div class="paginakop"><div><h1>Mijn kompas</h1><p class="sub">Reflectiemoment ${n} · <label>datum <input type="date" id="datum" value="${esc(m.datum)}" style="width:auto;padding:4px 8px"></label></p></div>${nivKnoppen(m.kernNiv)}</div><p class="nivuitleg">${esc(NIVKORT[m.kernNiv])} Kies het niveau dat bij je past.</p><div id="f"></div>
 <div class="onder"><a class="btn" href="#/">← Terug</a><span class="bewaard" id="bewaard"></span><a class="btn hoofd" href="#/m/${n}/kies">Verder: kies een thema →</a></div>`;
 $('#f').append(form(KERNNIV[m.kernNiv],ctxFor(n),'k'+m.kernNiv+'.','#4b5563'));
 wisKnop($('#f'),'Maak mijn kompas leeg','Alles wat je bij Mijn kompas van dit moment invulde, wordt gewist.',()=>{for(const k of Object.keys(m.a))if(!k.startsWith('b.'))delete m.a[k];m.klaar=false});
 $('#datum').onchange=e=>{m.datum=e.target.value;save()};
 app.querySelector('.niv').onclick=e=>{const b=e.target.closest('button');if(!b)return;m.kernNiv=+b.dataset.n;save(1);kern(n)}}

function kies(n){const m=mom(n);setMenu('');document.documentElement.style.setProperty('--ac',m.blend?blend(m.blend).k:'#4b5563');
 const eerder=id=>MOM.filter(i=>i!==n&&S.momenten[i]&&S.momenten[i].blend===id);
 app.innerHTML=`${balk(n,'kies')}<div class="paginakop"><div><h1>Kies een thema</h1><p class="sub">Kies deze als je inzicht wilt krijgen in…</p></div></div>
 <div class="blends">${BLENDS.map(b=>{const e=eerder(b.id);return `<button class="bl" style="--c:${b.k}" data-b="${b.id}" aria-pressed="${m.blend===b.id}"><b>${esc(b.n)}</b><span>${esc(b.kiesals)}</span>${e.length?`<span class="gedaan">Gekozen bij moment ${e.join(' en ')}</span>`:''}</button>`}).join('')}</div>
 <h2 class="kop">Kies je niveau</h2><div class="nivkeus">${[1,2,3].map(v=>`<button class="nk" data-n="${v}" aria-pressed="${m.blendNiv===v}"><b>${dots(v)} ${NIV[v]}</b><span>Kies dit als ${esc(NIVKIES[v])}</span></button>`).join('')}</div>
 <p class="leeg" style="font-size:15px">Tip: probeer dit jaar verschillende thema’s. Is een niveau te makkelijk? Kies de volgende keer een hoger niveau.</p>
 <div class="onder"><a class="btn" href="#/m/${n}/kern">← Mijn kompas</a><button class="btn hoofd" id="door" ${m.blend?'':'disabled'}>Verder →</button></div>`;
 app.querySelector('.blends').onclick=e=>{const b=e.target.closest('.bl');if(!b)return;m.blend=b.dataset.b;save(1);kies(n);$('#door').focus()};
 app.querySelector('.nivkeus').onclick=e=>{const b=e.target.closest('.nk');if(!b)return;m.blendNiv=+b.dataset.n;save(1);kies(n)};
 $('#door').onclick=()=>location.hash=`#/m/${n}/thema`}

function blendScherm(n){const m=mom(n);const bl=blend(m.blend);if(!bl){location.hash=`#/m/${n}/kies`;return}setMenu('');document.documentElement.style.setProperty('--ac',bl.k);
 app.innerHTML=`${balk(n,'blend')}<div class="paginakop"><div><h1>${esc(bl.n)}</h1><p class="sub">Reflectiemoment ${n} · inzicht in ${esc(bl.kiesals.replace(/\.$/,''))}</p></div>${nivKnoppen(m.blendNiv)}</div><p class="nivuitleg">${esc(NIVKORT[m.blendNiv])}</p><div id="f"></div>
 <div class="onder"><a class="btn" href="#/m/${n}/kies">← Ander thema</a><span class="bewaard" id="bewaard"></span><a class="btn hoofd" href="#/m/${n}/klaar" id="klaarbtn">Klaar: downloaden →</a></div>`;
 $('#f').append(form(bl.niv[m.blendNiv],ctxFor(n),'b.'+bl.id+'.'+m.blendNiv+'.',bl.k));
 wisKnop($('#f'),'Maak dit thema leeg','Alles wat je bij dit thema invulde, wordt gewist.',()=>{for(const k of Object.keys(m.a))if(k.startsWith('b.'+bl.id+'.'))delete m.a[k];m.klaar=false});
 app.querySelector('.niv').onclick=e=>{const b=e.target.closest('button');if(!b)return;m.blendNiv=+b.dataset.n;save(1);blendScherm(n)}}

function klaar(n){const m=mom(n);const bl=blend(m.blend);m.klaar=true;save(1);setMenu('');document.documentElement.style.setProperty('--ac',bl?bl.k:'#4b5563');
 const k=m.a.kompas||[];
 app.innerHTML=`${balk(n,'klaar')}<div class="paginakop"><div><h1>Goed gedaan!</h1><p class="sub">Reflectiemoment ${n} staat op dit apparaat. Zet het nu in LEO.</p></div></div>
 <div class="klaarblok"><div class="rij"><button class="btn hoofd" id="pdf">Download als PDF</button><button class="btn" id="kopieer">Kopieer als tekst</button></div>
 <ol><li><b>PDF:</b> download het bestand en voeg het toe in LEO.</li><li><b>Tekst:</b> kopieer je antwoorden en plak ze in een tekstveld in LEO.</li></ol>
 ${filled(k)?`<div><h2>Jouw kompas</h2>${kompasSVG([{v:k,c:'var(--ac)'}],true)}</div>`:''}
 <p class="leeg" style="font-size:15px;margin:0">Werk je op een gedeelde laptop? Download dan ook je jaar via <a href="#/bewaren">Bewaren</a>, zodat je het de volgende keer terug kunt zetten.</p></div>
 <div class="onder"><a class="btn" href="#/m/${n}/thema">← Terug naar je thema</a><a class="btn" href="#/jaar">Bekijk mijn jaar →</a></div><div id="wisrij" style="margin-top:22px"></div>`;
 wisKnop($('#wisrij'),'Wis dit moment','Moment '+n+' wordt helemaal gewist. Heb je je PDF al gedownload?',()=>{delete S.momenten[n];location.hash='#/'});
 $('#pdf').onclick=()=>{try{momentPDF(n);toast('Je PDF wordt gedownload')}catch(e){console.error(e);toast('Downloaden lukte niet. Probeer "Kopieer als tekst".')}};
 $('#kopieer').onclick=()=>kopieer(alsTekst(n))}
function wisKnop(waar,label,vraag,doe){const w=document.createElement('span');w.className='wis';const b=document.createElement('button');b.type='button';b.className='btn klein gevaar';b.textContent=label;w.append(b);
 b.onclick=()=>{w.innerHTML=`<span>${esc(vraag)}</span> <button type="button" class="btn klein gevaar" data-ja>Ja, maak leeg</button> <button type="button" class="btn klein" data-nee>Nee</button>`;w.querySelector('[data-nee]').onclick=()=>{w.replaceWith(wisKnop(waar,label,vraag,doe))};w.querySelector('[data-ja]').onclick=()=>{doe();save(1);toast('Leeggemaakt');route()};w.querySelector('[data-ja]').focus()};
 if(waar)waar.append(w);return w}
function kopieer(t){const ok=()=>toast('Gekopieerd. Plak het in LEO.');
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,()=>fallback());else fallback();
 function fallback(){const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;left:-9999px';document.body.append(x);x.select();try{document.execCommand('copy');ok()}catch(e){toast('Kopiëren lukte niet')}x.remove()}}

const themaKaarten=href=>`<div class="blends">${BLENDS.map(b=>{const t=S.thema[b.id];const bezig=t&&filled(t.a);return `<a class="bl" style="--c:${b.k};text-decoration:none" href="${href(b.id)}"><b>${esc(b.n)}</b><span>${esc(b.kiesals)}</span>${bezig?'<span class="gedaan">Je bent hier al mee bezig</span>':''}</a>`}).join('')}</div>`;
function themas(){setMenu('themas');document.documentElement.style.setProperty('--ac','#4b5563');
 app.innerHTML=`<div class="paginakop"><div><h1>Thema’s</h1><p class="sub">Werk los aan een thema, wanneer je wilt. Kies het thema waar je inzicht in wilt krijgen.</p></div></div>${themaKaarten(id=>'#/t/'+id)}
 <p class="leeg" style="font-size:15px;margin-top:18px">Bij een reflectiemoment vul je eerst je kompas in en kies je daarna een thema. Dat begin je op de <a href="#/">startpagina</a>.</p>`}
function themaLos(id){const bl=blend(id);if(!bl){location.hash='#/themas';return}setMenu('themas');document.documentElement.style.setProperty('--ac',bl.k);
 if(!S.thema[id])S.thema[id]={datum:vandaag(),blend:id,blendNiv:1,a:{}};const m=S.thema[id];
 app.innerHTML=`<p style="margin:6px 0 14px"><a href="#/themas">← Alle thema’s</a></p><div class="paginakop"><div><h1>${esc(bl.n)}</h1><p class="sub">Inzicht in ${esc(bl.kiesals.replace(/\.$/,''))} · <label>datum <input type="date" id="datum" value="${esc(m.datum)}" style="width:auto;padding:4px 8px"></label></p></div>${nivKnoppen(m.blendNiv)}</div><p class="nivuitleg">${esc(NIVKORT[m.blendNiv])}</p><div id="f"></div>
 <div class="onder"><span class="bewaard" id="bewaard"></span><div class="rij"><button class="btn" id="kopieer">Kopieer als tekst</button><button class="btn hoofd" id="pdf">Download als PDF</button></div></div>`;
 $('#f').append(form(bl.niv[m.blendNiv],{m,prev:null,prevNr:0},'b.'+bl.id+'.'+m.blendNiv+'.',bl.k));
 wisKnop($('#f'),'Maak leeg','Alles wat je bij dit thema invulde, wordt gewist.',()=>{delete S.thema[id]});
 $('#datum').onchange=e=>{m.datum=e.target.value;save()};
 app.querySelector('.niv').onclick=e=>{const b=e.target.closest('button');if(!b)return;m.blendNiv=+b.dataset.n;save(1);themaLos(id)};
 const secs=()=>[{titel:`${bl.n} · niveau ${NIV[m.blendNiv]}`,kleur:bl.k,items:items(bl.niv[m.blendNiv],m,'b.'+bl.id+'.'+m.blendNiv+'.')}];
 $('#pdf').onclick=()=>{try{maakPDF(bl.n,secs(),`reflectie-${bl.id}-${m.datum}.pdf`,[S.naam,datumNL(m.datum)].filter(Boolean).join(' · '));toast('Je PDF wordt gedownload')}catch(e){console.error(e);toast('Downloaden lukte niet. Probeer "Kopieer als tekst".')}};
 $('#kopieer').onclick=()=>kopieer(tekstVan(bl.n.toUpperCase()+(S.naam?` · ${S.naam}`:'')+` · ${datumNL(m.datum)}`,secs()))}

function laatsteKompas(){for(let i=4;i>=1;i--){const m=S.momenten[i];if(m&&filled(m.a.kompas))return [i,m]}return [0,null]}
const formKaarten=()=>`<div class="blends">${FORMS.map(f=>`<a class="bl" style="--c:${f.k};text-decoration:none" href="#/x/${f.id}/1"><b>${esc(f.n)}</b><span>${esc(f.sub)}</span></a>`).join('')}</div>`;
function extraScherm(id,kn){const f=FORMS.find(x=>x.id===id);if(!f){location.hash='#/';return}kn=Math.min(Math.max(kn||1,1),f.keren.length);setMenu('');document.documentElement.style.setProperty('--ac',f.k);
 const key=id+'.'+kn;if(!S.extra[key])S.extra[key]={datum:vandaag(),a:{}};const m=S.extra[key];
 app.innerHTML=`<p style="margin:6px 0 14px"><a href="#/">← Start</a></p><div class="paginakop"><div><h1>${esc(f.n)}</h1><p class="sub">${esc(f.sub)} · <label>datum <input type="date" id="datum" value="${esc(m.datum)}" style="width:auto;padding:4px 8px"></label></p></div><div class="niv" role="group" aria-label="Welke keer">${f.keren.map((k,i)=>`<button data-k="${i+1}" aria-pressed="${i+1===kn}">${esc(k)}</button>`).join('')}</div></div><div id="f" style="margin-top:14px"></div>
 <div class="onder"><span class="bewaard" id="bewaard"></span><div class="rij"><button class="btn" id="kopieer">Kopieer als tekst</button><button class="btn hoofd" id="pdf">Download als PDF</button></div></div>`;
 $('#f').append(form(f.b,{m,prev:null,prevNr:0},'x.'+id+'.',f.k));
 wisKnop($('#f'),'Maak leeg','Alles wat je hier invulde, wordt gewist.',()=>{delete S.extra[key]});
 $('#datum').onchange=e=>{m.datum=e.target.value;save()};
 app.querySelector('.niv').onclick=e=>{const b=e.target.closest('button');if(!b)return;location.hash=`#/x/${id}/${b.dataset.k}`};
 const titel=`${f.n} · ${f.keren[kn-1]}`;const secs=()=>[{titel,kleur:f.k,items:items(f.b,m,'x.'+id+'.')}];
 $('#pdf').onclick=()=>{try{maakPDF(f.n,secs(),`${id}-${kn}-${m.datum}.pdf`,[id==='ouders'&&S.naam?'Voor de ouders van '+S.naam:S.naam,datumNL(m.datum)].filter(Boolean).join(' · '));toast('Je PDF wordt gedownload')}catch(e){console.error(e);toast('Downloaden lukte niet. Probeer "Kopieer als tekst".')}};
 $('#kopieer').onclick=()=>kopieer(tekstVan(titel.toUpperCase()+(S.naam?` · ${S.naam}`:'')+` · ${datumNL(m.datum)}`,secs()))}

function jaar(){setMenu('jaar');document.documentElement.style.setProperty('--ac','#4b5563');
 const KL=['#e4572e','#f2b134','#17a398','#2f6db5'];const ms=MOM.filter(heeft);
 const shapes=ms.map(n=>({v:S.momenten[n].a.kompas||[],c:KL[n-1]}));
 const cel=v=>v?`<td style="background:color-mix(in srgb,#17a398 ${v*18}%,var(--card))">${v}</td>`:'<td class="leeg">–</td>';
 app.innerHTML=`<div class="paginakop"><div><h1>Mijn jaar</h1><p class="sub">Schooljaar ${esc(S.jaar)}${S.naam?' · '+esc(S.naam):''}</p></div>${ms.length?'<button class="btn" id="jpdf">Download mijn jaar als PDF</button>':''}</div>
 ${ms.length?`<div class="kaart"><h2 style="font-size:20px">Mijn kompassen over elkaar</h2>${kompasSVG(shapes,true)}<div class="rij" style="justify-content:center;font-size:15px">${ms.map(n=>`<span><i style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${KL[n-1]};vertical-align:-2px"></i> Moment ${n}</span>`).join('')}</div></div>
 <h2 class="kop">Per arm</h2><div class="kaart" style="overflow-x:auto"><table class="heat"><thead><tr><th>Arm</th>${MOM.map(n=>`<th>${n}</th>`).join('')}</tr></thead><tbody>${ARMEN.map((a,i)=>`<tr><td>${esc(a[0])}</td>${MOM.map(n=>cel(S.momenten[n]&&(S.momenten[n].a.kompas||[])[i])).join('')}</tr>`).join('')}</tbody></table></div>
 <h2 class="kop">Mijn titels en koersen</h2><ul class="doelen">${ms.map(n=>{const m=S.momenten[n];const t=m.a.titel;const tt=Array.isArray(t)?t[0]:t;return `<li><b>Moment ${n} · ${datumNL(m.datum)}${m.blend&&blend(m.blend)?' · '+esc(blend(m.blend).n):''}</b>${tt?`<i>"${esc(tt)}"</i><br>`:''}Koers: ${esc(goalOf(m))||'<span class="leeg">niet ingevuld</span>'}</li>`}).join('')}</ul>`
 :`<div class="kaart"><p>Je hebt op dit apparaat nog geen reflectiemoment ingevuld.</p><p><a class="btn hoofd" href="#/">Begin met moment 1</a> <a class="btn" href="#/bewaren">Of zet je bestand terug</a></p></div>`}`;
 const jp=$('#jpdf');if(jp)jp.onclick=()=>{const secs=[{titel:'Mijn kompas per moment',items:ms.map(n=>({t:'kompas',q:`Moment ${n} · ${datumNL(S.momenten[n].datum)}`,v:S.momenten[n].a.kompas||[]}))},{titel:'Mijn titels en koersen',items:ms.map(n=>{const m=S.momenten[n];const t=m.a.titel;return {t:'text',q:`Moment ${n}`+(m.blend&&blend(m.blend)?` · ${blend(m.blend).n}`:''),v:[Array.isArray(t)?t[0]:t,goalOf(m)&&'Koers: '+goalOf(m)].filter(Boolean).join('\n')}})}];
  try{maakPDF('Mijn jaar '+S.jaar,secs,`mijn-jaar-${S.jaar}.pdf`,S.naam||'');toast('Je PDF wordt gedownload')}catch(e){console.error(e);toast('Downloaden lukte niet')}}}

/* De papieren formulieren worden op de coachsite gemaakt uit dezelfde reflecties.js. */
const PAPIER='https://kamieljacobs.github.io/coaching/reflectiekast/papier/';
function papier(){setMenu('papier');document.documentElement.style.setProperty('--ac','#4b5563');
 const li=([id,n,k])=>`<li><a href="${PAPIER}reflecteren-${id}.pdf" target="_blank" rel="noopener" style="--c:${k}">${esc(n)}<small>PDF</small></a></li>`;
 app.innerHTML=`<div class="paginakop"><div><h1>Op papier</h1><p class="sub">Liever met pen? Print hier de formulieren. Het zijn dezelfde vragen als op de site.</p></div></div>
 <h2 class="kop">Reflectiemomenten</h2><ul class="lijst">${li(['kern','Mijn kompas, keuzekaart en jaaroverzicht','#6b7280'])}</ul>
 <h2 class="kop">Thema’s</h2><ul class="lijst">${BLENDS.map(b=>li([b.id,b.n,b.k])).join('')}</ul>
 <h2 class="kop">Halfjaarreflectie en oudergesprek</h2><ul class="lijst">${li(['halfjaar','Halfjaarreflectie',HALFJAAR.k])}${li(['oudergesprek','Oudergesprek: voor jou en voor je ouders',OUDERGESPREK.k])}</ul>
 <p style="margin-top:18px"><a class="btn" href="${PAPIER}reflecteren-alles.pdf" target="_blank" rel="noopener">Alles in één PDF</a></p>`}

function bewaren(){setMenu('bewaren');document.documentElement.style.setProperty('--ac','#4b5563');
 const ms=MOM.filter(heeft);
 app.innerHTML=`<div class="paginakop"><div><h1>Bewaren</h1><p class="sub">Je antwoorden staan alleen in deze browser, op dit apparaat.</p></div></div>
 <div class="kaart"><h2 style="font-size:20px">Download je jaar</h2><p>Krijg je een andere laptop, of wordt je browser leeggemaakt? Download dan je jaar als bestand. Bewaar het bijvoorbeeld in je OneDrive. Zo zet je het later terug.</p><p><button class="btn hoofd" id="exp" ${ms.length?'':'disabled'}>Download mijn jaar (bestand)</button></p></div>
 <div class="kaart" style="margin-top:12px"><h2 style="font-size:20px">Zet je jaar terug</h2><p>Kies het bestand dat je eerder hebt gedownload. Wat nu op dit apparaat staat, wordt dan vervangen.</p><p><label class="btn" for="imp">Kies een bestand</label><input type="file" id="imp" accept=".json,application/json" hidden></p></div>
 <div class="kaart" style="margin-top:12px"><h2 style="font-size:20px">Alles wissen</h2><p>Werk je op een gedeelde laptop? Wis dan alles als je klaar bent. Download eerst je PDF's en je jaar.</p><p id="wisrij"><button class="btn gevaar" id="wis">Wis alles op dit apparaat</button></p></div>`;
 $('#exp').onclick=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`mijn-reflecties-${S.jaar}.json`;document.body.append(a);a.click();a.remove();toast('Je bestand wordt gedownload')};
 $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d.momenten!=='object')throw 0;S=d;load2();save(1);toast('Je jaar staat weer terug');location.hash='#/jaar'}catch(x){toast('Dit bestand kan ik niet lezen')}};r.readAsText(f)};
 $('#wis').onclick=()=>{$('#wisrij').innerHTML='<span>Zeker weten? Dit kun je niet terugdraaien.</span> <button class="btn gevaar" id="ja">Ja, wis alles</button> <button class="btn" id="nee">Nee</button>';$('#ja').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}load();toast('Alles is gewist');location.hash='#/'};$('#nee').onclick=bewaren}}
function load2(){S.naam=S.naam||'';S.jaar=S.jaar||schooljaar();S.momenten=S.momenten||{};S.thema=S.thema||{};S.extra=S.extra||{}}

/* ---------- router ---------- */
function route(){const h=location.hash.replace(/^#\/?/,'').split('/');
 if(h[0]==='m'&&MOM.includes(+h[1])){const n=+h[1];({kern,kies,thema:blendScherm,klaar}[h[2]]||kern)(n)}
 else if(h[0]==='x'&&h[1])extraScherm(h[1],+h[2]||1);else if(h[0]==='t'&&h[1])themaLos(h[1]);else if(h[0]==='themas')themas();else if(h[0]==='jaar')jaar();else if(h[0]==='papier')papier();else if(h[0]==='bewaren')bewaren();else home();
 const b=$('#bewaard');if(b)b.textContent='Wordt vanzelf bewaard op dit apparaat';window.scrollTo(0,0);app.focus({preventScroll:true})}
addEventListener('hashchange',route);route();
window.__R={S:()=>S,alsTekst,momentItems};
})();
