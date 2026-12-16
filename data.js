/* Reflecteren · de vragen zelf staan op de coachsite (kamieljacobs/coaching, reflectiekast/reflecties.js) en worden van daar geladen.
   Dit bestand bevat de beeldtaal en zet de gedeelde formulieren klaar voor de site. */
/* ---------- beeldtaal: gevoelsgezichtjes en icoontjes ---------- */
const GEVOELENS=[['blij','Blij'],['trots','Trots'],['rustig','Rustig'],['nieuwsgierig','Nieuwsgierig'],['oke','Oké'],['moe','Moe'],['verveeld','Verveeld'],['zenuwachtig','Zenuwachtig'],['gefrustreerd','Gefrustreerd'],['verdrietig','Verdrietig']];
function faceSVG(id){const K='#1d2025';const pos={blij:1,trots:1,rustig:1,nieuwsgierig:1};const neu={oke:1};const low={moe:1,verveeld:1};
 const fill=pos[id]?'#fde68a':neu[id]?'#e5e7eb':low[id]?'#c7d2fe':'#fecaca';
 const st=`fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
 const eye=(x)=>`<circle cx="${x}" cy="17" r="2" fill="${K}"/>`;const eyes=eye(14)+eye(26);
 const closed=`<path d="M11 17 q3 -3 6 0 M23 17 q3 -3 6 0" ${st}/>`;const half=`<path d="M11 17 h6 M23 17 h6" ${st}/><path d="M11.5 15.5 q2.5 -1 5 0 M23.5 15.5 q2.5 -1 5 0" ${st} stroke-width="1.2"/>`;
 const m={
  blij:eyes+`<path d="M12 24 q8 8 16 0" ${st}/>`,
  trots:closed+`<path d="M12 24 q8 7 16 0" ${st}/><path d="M33 4 l1.3 2.7 2.9 .4 -2.1 2 .5 2.9 -2.6 -1.4 -2.6 1.4 .5 -2.9 -2.1 -2 2.9 -.4z" fill="#f59e0b"/>`,
  rustig:`<path d="M11 16 q3 3 6 0 M23 16 q3 3 6 0" ${st}/><path d="M15 25 q5 3 10 0" ${st}/>`,
  nieuwsgierig:eyes+`<path d="M10 12 q4 -3 7 -1" ${st}/><circle cx="20" cy="26" r="2.6" ${st}/><path d="M32 6 q3 -3 5 0 q1 2 -2 3.5 v1.5" ${st} stroke-width="1.6"/><circle cx="35" cy="13.8" r=".9" fill="${K}"/>`,
  oke:eyes+`<path d="M13 26 h14" ${st}/>`,
  moe:half+`<path d="M15 27 q5 -2 10 0" ${st}/><text x="29" y="10" font-size="8" font-weight="700" fill="${K}" font-family="sans-serif">z</text><text x="34" y="5" font-size="6" font-weight="700" fill="${K}" font-family="sans-serif">z</text>`,
  verveeld:`<path d="M11 17 h6 M23 17 h6" ${st}/><path d="M14 27 l12 -2" ${st}/>`,
  zenuwachtig:eyes+`<path d="M12 26 q2 -2 4 0 q2 2 4 0 q2 -2 4 0 q2 2 4 0" ${st}/><path d="M32 9 q2 3 0 5 q-2 -2 0 -5z" fill="#60a5fa"/>`,
  gefrustreerd:eyes+`<path d="M10 12 l6 3 M30 12 l-6 3" ${st}/><path d="M13 28 q7 -6 14 0" ${st}/>`,
  verdrietig:eyes+`<path d="M13 28 q7 -6 14 0" ${st}/><path d="M27 20 q2 3 0 5 q-2 -2 0 -5z" fill="#60a5fa"/>`};
 return `<svg viewBox="0 0 40 40" aria-hidden="true" class="face"><circle cx="20" cy="20" r="17" fill="${fill}" stroke="${K}" stroke-width="1.6"/>${m[id]||eyes}</svg>`}
const ICON={
 terugblik:'<path d="M5 12a7 7 0 1 0 2-5" /><path d="M5 4v4h4"/><path d="M12 8v4l3 2"/>',
 challenge:'<path d="M6 21V4"/><path d="M6 4h11l-2 4 2 4H6"/>',
 trots:'<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>',
 motivatie:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
 leren:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 samen:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2.5-5.5 5-5.5s5 2.5 5 5.5M11 20c0-3 2.5-5.5 5-5.5s5 2.5 5 5.5"/>',
 koers:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 coach:'<path d="M4 5h16v10H9l-5 4z"/>',
 gevoel:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5q3.5 3 7 0"/><path d="M9 10h.01M15 10h.01"/>',
 nieuwsgierigheid:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
 eigenkoers:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 groei:'<path d="M12 21v-9"/><path d="M12 12c0-4 3-7 7-7 0 4-3 7-7 7z"/><path d="M12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"/>',
 verbinding:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 energie:'<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 11v2"/><path d="M6 10v4M9.5 10v4M13 10v4"/>',
 lef:'<path d="M12 3c3 2 5 6 4 11l-4 3-4-3c-1-5 1-9 4-11z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M8 14l-3 3 4 1M16 14l3 3-4 1"/>'};
const iconSVG=n=>ICON[n]?`<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`:'';
const iconen=s=>s.replace(/\[i:([a-z]+)\]\s?/g,(_,n)=>iconSVG(n));
const zonderIconen=s=>String(s??'').replace(/\[i:[a-z]+\]\s?/g,'');


/* ---------- gedeelde formulieren klaarzetten voor de site ---------- */
const zonder=(bl,weg)=>bl.filter(b=>b.alleen!==weg).map(b=>b.t==='two'?{...b,c:zonder(b.c,weg)}:b);
const W=bl=>zonder(bl,'papier');
const KERNNIV={1:W(KERN.niv[1]),2:W(KERN.niv[2]),3:W(KERN.niv[3])};
const BLENDS=THEMAS.map(t=>({...t,niv:{1:W(t.niv[1]),2:W(t.niv[2]),3:W(t.niv[3])}}));
const FORMS=[
 {id:'half',n:HALFJAAR.web.n,k:HALFJAAR.k,sub:HALFJAAR.web.sub,keren:HALFJAAR.keren,b:W(HALFJAAR.paginas.flatMap(p=>p.b))},
 {id:'ouder',n:OUDERGESPREK.web.n,k:OUDERGESPREK.k,sub:OUDERGESPREK.web.sub,keren:OUDERGESPREK.keren,b:W(OUDERGESPREK.paginas.flatMap(p=>p.b))},
 {id:'ouders',n:OUDERGESPREK.ouders.web.n,k:OUDERGESPREK.ouders.web.k,sub:OUDERGESPREK.ouders.web.sub,keren:OUDERGESPREK.keren,b:W(OUDERGESPREK.ouders.b)}];
