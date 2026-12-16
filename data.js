/* Reflecteren · inhoud van de formulieren.
   Dezelfde vragen als de papieren formulieren in de Reflectiekast (kamieljacobs.github.io/coaching).
   Blokken: intro, tip, start, open, check, scale, table, two, words, stairs, continuum, venn, next, lines, draw, kompas, vorig */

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
const ARMICON=['nieuwsgierigheid','eigenkoers','groei','verbinding','energie','lef'];
const iconSVG=n=>ICON[n]?`<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`:'';
const iconen=s=>s.replace(/\[i:([a-z]+)\]\s?/g,(_,n)=>iconSVG(n));
const zonderIconen=s=>String(s??'').replace(/\[i:[a-z]+\]\s?/g,'');

const NIV=['','Start','Verdieping','Expert'];
const NIVKIES=['','je kort en overzichtelijk wilt werken: kiezen, cijfers geven en zinnen afmaken.','je graag wat schrijft en je antwoorden met voorbeelden uitlegt.','je graag dieper nadenkt en zelf verbanden zoekt.'];
const NIVKORT=['','Kiezen, cijfers geven en zinnen afmaken.','Cijfers met een voorbeeld en open vragen met hulpvragen.','Dieper nadenken, verbanden leggen en een eigen plan maken.'];

const ARMEN=[['Nieuwsgierigheid','Ik werk aan dingen die ik echt wil weten.'],['Eigen koers','Ik kies zelf en sta achter wat ik doe.'],['Groei','Ik merk dat ik beter word.'],['Verbinding','Ik hoor erbij en doe ertoe in de groep.'],['Energie','Ik heb zin in school.'],['Lef','Ik durf iets nieuws te proberen.']];
const SCH='1 = helemaal niet · 5 = helemaal wel';
const WOOP=['*Wens:* waar wil ik heen?','*Uitkomst:* wat levert het op?','*Obstakel:* wat in mij kan het tegenhouden?','*Plan:* als … dan doe ik …'];
const KOMPASHINT='Geef elke arm een cijfer van 1 (bijna niet) tot 5 (helemaal).';
const KOMPASUITLEG='Het kompas laat zien hoe het nu met je gaat, op zes punten. Geef elk punt een cijfer van 1 (bijna niet) tot 5 (helemaal). Hoe verder een stip naar buiten staat, hoe sterker dat punt nu voor je is. Samen maken de stippen jouw vorm. Die vorm verandert door het jaar: zo zie je waar je groeit en waar je nog aandacht aan wilt geven.';

/* ---------- vaste kern: mijn kompas ---------- */
const KERN={
 1:[{t:'intro',x:'Dit deel vul je *elke keer* in. Zo zie je hoe jij verandert door het jaar.'},
  {t:'start',id:'titel',s:['[i:terugblik] *Terugblik:* als deze periode een titel had, dan was het…'],n:1},
  {t:'gevoel',q:'[i:gevoel] Hoe voelde ik me deze periode?',why:'Dat kwam doordat…'},
  {t:'start',s:['[i:challenge] *Challenges:* hier werkte ik aan…','[i:trots] *Trots:* hier ben ik trots op…','[i:motivatie] *Motivatie:* dit gaf me energie…','[i:leren] *Leren:* dit heb ik geleerd…','[i:samen] *Samen:* iemand die mij hielp, of die ik hielp…'],n:1},
  {t:'kompas',id:'kompas',q:'Mijn kompas',hint:KOMPASHINT},
  {t:'vorig'},
  {t:'start',s:['[i:koers] *Koers:* waar ik vorige keer heen wilde, en waar ik nu ben…'],n:1},
  {t:'start',goal:1,s:['Hier wil ik nu heen…'],n:1},
  {t:'start',s:['Mijn eerste stap…'],n:1},
  {t:'open',q:'[i:coach] Wat wil ik dat mijn coach weet?',n:1}],
 2:[{t:'intro',x:'Dit deel vul je *elke keer* in. Zo zie je hoe jij verandert door het jaar.'},
  {t:'open',id:'titel',q:'*Terugblik:* mijn periode in één zin',hint:'Als het een titel had…',n:1},
  {t:'open',q:'*Challenges:* waar werkte ik aan, en welke deed er het meest toe?',n:2},
  {t:'two',c:[{t:'open',q:'*Trots:* waar ben ik trots op, en wat deed ik zelf waardoor het lukte?',n:2},{t:'open',q:'*Motivatie:* wat gaf me energie, en wat kostte energie?',n:2}]},
  {t:'two',c:[{t:'open',q:'*Leren:* wat heb ik geleerd, en welke manier van leren werkte?',n:2},{t:'open',q:'*Samen:* voor wie deed ik ertoe, en wie voor mij?',n:2}]},
  {t:'kompas',id:'kompas',q:'Mijn kompas',hint:KOMPASHINT},
  {t:'vorig'},
  {t:'open',q:'*Koers:* waar wilde ik vorige keer heen, waar ben ik uitgekomen, en hoe kwam dat?',n:2},
  {t:'two',c:[{t:'open',goal:1,q:'Hier wil ik nu heen',hint:'En hoe weet ik dat ik er ben?',n:2},{t:'open',q:'Wat of wie heb ik nodig?',n:2}]},
  {t:'open',q:'Wat wil ik dat mijn coach weet?',n:1}],
 3:[{t:'intro',x:'Dit deel vul je *elke keer* in. Het kompas is je anker; leg je vorm daarna naast die van de vorige keer.'},
  {t:'open',id:'titel',q:'*Terugblik:* mijn periode in één zin',n:1},
  {t:'open',q:'*Challenges:* welke deed er het meest toe, en wat zegt dat over wat ik belangrijk vind?',n:2},
  {t:'two',c:[{t:'open',q:'*Trots:* wat maakte dat mogelijk: ik zelf, anderen of de omstandigheden?',n:2},{t:'open',q:'*Motivatie:* wanneer deed ik iets omdat ik het wilde, en wanneer omdat het moest?',n:2}]},
  {t:'two',c:[{t:'open',q:'*Leren:* welke aanpak werkte, en hoe weet ik dat?',n:2},{t:'open',q:'*Samen:* waar liep het goed, waar schuurde het, en wat was mijn aandeel?',n:2}]},
  {t:'kompas',id:'kompas',q:'Mijn kompas',hint:KOMPASHINT},
  {t:'open',q:'Vergelijk je vorm met de vorige keer. Wat is veranderd, en wat zegt dat over jou?',n:2},
  {t:'vorig'},
  {t:'open',q:'*Koers:* waar ben ik uitgekomen ten opzichte van vorige keer? Wat leerde ik over hoe ik werk?',n:2},
  {t:'two',c:[{t:'open',goal:1,q:'Hier wil ik nu heen, en mijn eerste stap',n:2},{t:'open',q:'Wat kan me tegenhouden, en wat doe ik dan?',hint:'Als … dan …',n:2}]},
  {t:'open',q:'Wat wil ik dat mijn coach weet?',n:1}]
};

/* ---------- thema’s ---------- */
const WAAROM=['Het moet van een ander','Anders voel ik me schuldig','Ik vind het belangrijk','Het past bij wie ik ben','Ik vind het gewoon leuk'];
const LEER=['Ik maak een planning en houd me eraan.','Ik begin op tijd.','Ik weet welke manier van leren bij een taak past.','Ik vraag hulp als ik vastloop.','Ik controleer mijn werk voordat ik het inlever.'];
const SAMEN=['Ik luister naar de ideeën van anderen.','Ik doe mijn deel van het werk.','Ik geef eerlijke en vriendelijke feedback.','Ik kan feedback aannemen.','Anderen kunnen op mij rekenen.'];

const BLENDS=[
{id:'trots',n:'Terugblik en trots',k:'#e4572e',kiesals:'wat je deze periode bereikt hebt en waar je trots op kunt zijn.',niv:{
1:[{t:'start',s:['Deze periode werkte ik aan deze challenges:'],n:2},
 {t:'check',q:'Waar ben ik trots op?',hint:'Kies wat past.',o:['iets wat af is','iets wat ik voor het eerst durfde','dat ik doorzette','iets wat ik voor een ander deed','iets nieuws wat ik kan','iets wat ik gemaakt heb'],other:1},
 {t:'start',s:['Ik ben het meest trots op…','Dit was lastig:','Toen deed ik…'],n:2},
 {t:'gevoel',q:'[i:gevoel] Hoe voelde het om dit te bereiken?',why:'Dat komt doordat…'},
 {t:'next',x:'Dit neem ik mee naar de volgende periode'}],
2:[{t:'table',q:'Mijn challenges van deze periode',h:['Challenge','Wat leverde het op?','Tevreden (1–5)'],r:3},
 {t:'open',q:'Mijn hoogtepunt, en waarom juist dit?',hint:'Wat deed ik zelf waardoor het lukte?',n:3},
 {t:'two',c:[{t:'open',q:'Wat was lastig?',n:3},{t:'open',q:'Wat deed ik toen, en werkte dat?',n:3}]},
 {t:'open',q:'Wat heb ik deze periode over mezelf geleerd?',n:2},
 {t:'next',x:'Dit neem ik mee naar de volgende periode'}],
3:[{t:'table',q:'Mijn challenges van deze periode',h:['Challenge','Mijn leerdoel','Wat bereikte ik?','Tevreden (1–5)'],r:3},
 {t:'open',q:'Mijn hoogtepunt: wat maakte dit mogelijk? Ik zelf, anderen of de omstandigheden?',n:3},
 {t:'open',q:'Een lastig moment: wat gebeurde er, wat dacht ik en wat deed ik? Wat zou ik nu anders doen?',n:4},
 {t:'open',q:'Welk patroon zie ik terug in hoe ik werk, ook bij eerdere challenges?',n:2},
 {t:'next',x:'Dit neem ik mee naar de volgende periode'}]}},
{id:'doelen',n:'Doelen en groei',k:'#5a9a3a',kiesals:'hoe je een doel haalbaar maakt en stap voor stap bereikt.',niv:{
1:[{t:'start',s:['Ik wil beter worden in…']},
 {t:'stairs',q:'Mijn trap naar het doel',hint:'Schrijf op elke trede een kleine stap.'},
 {t:'start',s:['Wat mij kan tegenhouden:','Als dat gebeurt, dan doe ik…']},
{t:'gevoel',q:'[i:gevoel] Hoe voel ik me bij mijn doel?',why:'Dat komt doordat…'},
 {t:'scale',q:'Hoe zeker ben ik dat het lukt?',hint:SCH,i:['Ik denk dat mijn doel lukt.']},
 {t:'next',x:'Mijn eerste stap, en wanneer ik die zet'}],
2:[{t:'table',q:'Mijn doel (WOOP)',h:['','Ingevuld'],rows:WOOP},
 {t:'stairs',q:'Mijn trap naar het doel',hint:'Schrijf op elke trede een kleine stap.'},
 {t:'open',q:'Hoe weet ik dat het gelukt is?',n:2},
 {t:'next',x:'Mijn eerste stap, en wanneer en waar ik die zet'}],
3:[{t:'open',q:'Welk doel is nu het belangrijkst, en waarom juist nu?',n:2},
 {t:'table',q:'Mijn doel (WOOP)',h:['','Ingevuld'],rows:WOOP},
 {t:'table',q:'Meer als-dan-plannen',h:['Als dit gebeurt…','…dan doe ik dit'],r:3},
 {t:'scale',q:'Hoe sta ik ertegenover?',hint:SCH,i:['Dit doel is belangrijk voor mij.','Ik denk dat het lukt.'],why:'Waarom dit cijfer?'},
 {t:'open',q:'Wanneer kijk ik tussendoor of ik op koers lig, en met wie?',n:2},
 {t:'next',x:'Mijn eerste stap, en wanneer en waar ik die zet'}]}},
{id:'motivatie',n:'Motivatie en energie',k:'#2f6db5',kiesals:'wat je energie geeft en wat jou drijft.',niv:{
1:[{t:'two',c:[{t:'open',q:'Dit geeft mij energie',hint:'Mensen, plekken, vakken, dingen die ik doe.',n:4},{t:'open',q:'Dit kost mij energie',n:4}]},
 {t:'check',q:'Waarom doe ik mijn schoolwerk meestal?',hint:'Kies wat past.',o:['omdat het moet','om gedoe te voorkomen','omdat ik het belangrijk vind','omdat ik het leuk vind']},
{t:'gevoel',q:'[i:gevoel] Hoe voel ik me meestal op school?',why:'Dat komt doordat…'},
 {t:'start',s:['Ik vergat de tijd toen ik…'],n:2},
 {t:'next',x:'Iets kleins dat mij meer energie kan geven'}],
2:[{t:'table',h:['Dit geeft mij energie','Dit kost mij energie'],r:4},
 {t:'continuum',q:'Waarom werk ik aan mijn challenge?',hint:'Kies de plek die het best past.',s:WAAROM,a:'moeten',b:'willen'},
 {t:'open',q:'Wanneer vergat ik de tijd? Wat deed ik, waar en met wie?',n:3},
 {t:'open',q:'Wat zegt dat over wat mij motiveert?',n:2},
 {t:'next',x:'Iets kleins dat mij meer energie kan geven'}],
3:[{t:'table',q:'Energie deze periode',hint:'+ of − bij energie, en welke behoefte speelt mee?',h:['Wat ik deed','Energie (+ / −)','Achter staan, beter worden of ertoe doen?'],r:4},
 {t:'continuum',q:'Waarom doe ik wat ik doe?',hint:'Kies een plek voor je challenge én voor een vak dat je lastig vindt.',s:WAAROM,a:'moeten',b:'willen',m:['Mijn challenge','Een lastig vak']},
 {t:'open',q:'Welke van de drie (achter staan, beter worden, ertoe doen) staat nu het laagst? Wat zou helpen?',n:3},
 {t:'next',x:'Wat ik ga veranderen, en hoe ik merk of het werkt'}]}},
{id:'leren',n:'Hoe ik leer',k:'#17a398',kiesals:'hoe jij plant en leert, en wat daarvan echt werkt.',niv:{
1:[{t:'check',q:'Zo plande ik mijn werk',hint:'Kies wat past.',o:['in LEO','in een agenda of app','op papier','in mijn hoofd','samen met mijn coach','niet echt']},
 {t:'check',q:'Dit hielp mij om te leren',o:['samenvatten','het aan iemand uitleggen','oefenen en vragen maken','een schema of tekening','filmpjes','mezelf overhoren'],other:1},
 {t:'scale',q:'Hoe ging het?',hint:SCH,i:LEER},
 {t:'gevoel',q:'[i:gevoel] Hoe voel ik me bij leren en plannen?',why:'Dat komt doordat…'},
 {t:'start',s:['Ik vroeg hulp toen…','Volgende keer probeer ik…']},
 {t:'next',x:'Dit ga ik deze periode anders doen'}],
2:[{t:'scale',q:'Hoe ging het?',hint:SCH,i:LEER,why:'Voorbeeld'},
 {t:'open',q:'Welke manier van leren werkte deze periode het best? Waarom?',n:3},
 {t:'open',q:'Waar stelde ik iets uit, en wat zat daarachter?',n:3},
 {t:'next',x:'Dit ga ik deze periode anders doen'}],
3:[{t:'scale',q:'Hoe ging het?',hint:SCH,i:LEER,why:'Verschil met vorige keer en waarom'},
 {t:'table',q:'Een paar taken van deze periode',h:['Taak','Hoe pakte ik het aan?','Werkte het? Bewijs?'],r:3},
 {t:'open',q:'Waar stelde ik uit, en wat zat daarachter? Zie ik een patroon?',n:3},
 {t:'next',x:'Welke aanpak probeer ik bewust uit, en hoe meet ik of het werkt?'}]}},
{id:'samen',n:'Samen',k:'#d6457e',kiesals:'hoe je samenwerkt en wat je voor anderen betekent, en zij voor jou.',niv:{
1:[{t:'start',s:['Ik werkte samen met … aan …']},
 {t:'check',q:'Mijn rol in de groep was vaak',o:['bedenker','uitvoerder','planner','leider','controleur','verbinder'],other:1},
 {t:'scale',q:'Hoe ging het?',hint:SCH,i:SAMEN},
 {t:'gevoel',q:'[i:gevoel] Hoe voelde het samenwerken?',why:'Dat komt doordat…'},
 {t:'start',s:['Feedback die ik kreeg:','Iemand die ik deze periode hielp:']},
 {t:'next',x:'Dit wil ik in samenwerken beter doen'}],
2:[{t:'scale',q:'Hoe ging het?',hint:SCH,i:SAMEN,why:'Voorbeeld'},
 {t:'table',q:'Feedback die ik kreeg',h:['Feedback','Van wie?','Wat deed ik ermee?'],r:2},
 {t:'open',q:'Voor wie deed ik ertoe deze periode? En wie deed ertoe voor mij?',n:3},
 {t:'next',x:'Dit wil ik in samenwerken beter doen'}],
3:[{t:'scale',q:'Hoe ging het?',hint:SCH,i:SAMEN,why:'Verschil met vorige keer en waarom'},
 {t:'open',q:'Een moment waarop samenwerken schuurde: wat gebeurde er, en wat was mijn eigen aandeel?',n:3},
 {t:'table',q:'Feedback die ik kreeg en gaf',h:['Feedback','Wat deed ik ermee?','Wat was het effect?'],r:2},
 {t:'open',q:'Voor wie deed ik ertoe deze periode? En wie deed ertoe voor mij?',n:2},
 {t:'next',x:'Dit wil ik in samenwerken beter doen'}]}},
{id:'richting',n:'Richting',k:'#8c5fb8',kiesals:'waar je nieuwsgierig naar bent en wat je later wilt.',niv:{
1:[{t:'words',q:'Waar word ik nieuwsgierig van?',hint:'Kies er een paar, of schrijf er zelf bij.',w:['dieren en natuur','het lichaam','techniek','computers en AI','bouwen en maken','geschiedenis','talen','kunst en ontwerp','muziek','sport en bewegen','mensen helpen','geld en ondernemen','het heelal','wat mensen denken','eten en koken','de wereld en reizen','recht en eerlijkheid','verhalen en schrijven']},
 {t:'start',s:['Een vak of onderwerp dat mij trekt:','Volgend jaar wil ik…']},
{t:'gevoel',q:'[i:gevoel] Hoe voel ik me als ik aan later denk?',why:'Dat komt doordat…'},
 {t:'check',q:'Wat wil ik nog uitzoeken?',o:['mijn profiel','een stage','een beroep','een opleiding','een hobby'],other:1},
 {t:'next',x:'Hoe zoek ik dit uit? Bijvoorbeeld iemand vragen, een open dag of meelopen.'}],
2:[{t:'venn',q:'Wat valt in de overlap?',l:['Wat ik leuk vind','Waar ik goed in ben','Wat ik belangrijk vind']},
 {t:'table',h:['Wat trekt mij?','Waarom?','Hoe kom ik er meer over te weten?'],r:3},
 {t:'next',x:'Welke stap zet ik deze periode?'}],
3:[{t:'open',q:'Waar dacht ik deze periode het meest over na, ook buiten school?',n:2},
 {t:'table',q:'Mogelijke richtingen',h:['Richting','Wat trekt mij aan?','Waar twijfel ik over?','Hoe verken ik het?'],r:3},
 {t:'open',q:'Wat zeggen mijn challenges van dit jaar over wat ik belangrijk vind?',n:3},
 {t:'next',x:'Welke stap zet ik deze periode?'}]}},
{id:'vrij',n:'Vrije vorm',k:'#f2b134',kiesals:'hoe je periode voelde, op je eigen manier: met een tekening, tijdlijn of brief.',niv:{
1:[{t:'intro',x:'Maak een *weerbericht* van je afgelopen periode. Teken het weer: zon, wolken, regen, storm of een regenboog. Je mag ook meerdere soorten weer tekenen.'},
 {t:'draw',weer:1},
 {t:'start',s:['Het weer was zo, omdat…','Voor de komende periode voorspel ik…']}],
2:[{t:'check',q:'Kies een vorm',o:['een tijdlijn met hoogte- en dieptepunten','mijn periode als een reis of landschap','een stripje van een belangrijk moment','mijn periode als een liedje, film of spel'],other:1,one:1},
 {t:'draw'},
 {t:'open',q:'Leg uit wat je gemaakt hebt',hint:'Liever schrijven dan tekenen? Dat mag ook hier.',n:4},
 {t:'open',q:'Wat wil ik dat iemand anders hieraan ziet?',n:2},
 {t:'next',x:'Wat neem ik mee naar de volgende periode?'}],
3:[{t:'intro',x:'Schrijf een *brief aan jezelf* die je over een jaar terugleest. Wat gebeurde er deze periode, wat heb je geleerd, en wat hoop je dat er dan anders is?'},
 {t:'lines',n:14},
 {t:'open',q:'Welke vraag moet ik mezelf over een jaar stellen?',n:2}]}}
];

/* ---------- halfjaarreflectie en oudergesprek ---------- */
const HALF1=[
 {t:'intro',x:'Neem hier echt de tijd voor. Je hebt een halfjaar vol ervaringen achter de rug. Het gaat niet om snelle of perfecte antwoorden, maar om eerlijk terugkijken. Denk aan concrete momenten en leg uit waarom iets voor jou belangrijk is.'},
 {t:'kop',x:'1 · Eerst: alle feedback verzamelen'},
 {t:'table',q:'Pak alle feedbackformulieren van je marktkraam erbij.',hint:'Schrijf *alle* tops, tips en kwaliteiten over. Noteer bij elke kwaliteit wanneer de bezoeker die zag. Meer feedback? Ga verder op een apart blad.',h:['Tops: wat ging goed?','Tips: probeer dit eens','Kwaliteit, en wanneer gezien?'],r:5,rh:11,add:1},
 {t:'open',q:'1. Wat valt je op als je alle feedback naast elkaar ziet?',hint:'Zie je iets dat vaker terugkomt, je verrast of dat je niet herkent?',n:2},
 {t:'kop',x:'2 · Terugkijken op mijn afgelopen halfjaar'},
 {t:'open',q:'2. Waar heb je aan gewerkt en wat was voor jou het belangrijkst?',hint:'Noem een challenge of ervaring en vertel waarom die belangrijk was.',n:2},
 {t:'open',q:'3. Waar ben je trots op en wat heb je daardoor geleerd?',hint:'Beschrijf iets concreets dat je nu beter kunt, weet of durft.',n:2},
 {t:'open',q:'4. Wat was moeilijk? Hoe heb je dat aangepakt en wat zou je nu anders doen?',n:2}];
const HALF2=[
 {t:'kop',x:'3 · Mijn tussenpresentatie en de feedback'},
 {t:'open',q:'5. Welk gesprek of welke vraag bij je marktkraam is je bijgebleven? Waarom?',n:2},
 {t:'open',q:'6. Welke top of tip raakt jou het meest?',hint:'Schrijf op waarom en wat je ermee wilt doen.',n:2},
 {t:'open',q:'7. Welke kwaliteit zag iemand bij jou? Herken je die bij jezelf?',hint:'Noem ook een ander moment waarop je die kwaliteit liet zien.',n:2},
 {t:'kop',x:'4 · Wat zegt dit over mijn ontwikkeling?'},
 {t:'start',q:'8. Wat heb je het afgelopen halfjaar over jezelf ontdekt?',s:['Hoe ik leer:','Hoe ik samenwerk:','Hoe ik met tegenslagen omga:'],n:1},
 {t:'open',q:'9. Wat wil je vasthouden en wat wil je juist veranderen?',hint:'Gebruik daarbij je ervaringen én de feedback.',n:2},
 {t:'kop',x:'5 · Vooruitkijken en voorbereiden op mijn coachgesprek'},
 {t:'open',q:'10. Wat wil je het komende halfjaar ontdekken, maken of beter leren? Waarom?',n:2},
 {t:'open',q:'11. Wat wordt je eerste concrete stap, wanneer zet je die en wie kan helpen?',n:2},
 {t:'tip',x:'*Neem je reflectie én alle feedback mee naar je coachgesprek.* Bespreek samen: waar ben ik in gegroeid? Wat heb ik over mezelf ontdekt? Welke stap ga ik nu zetten?'}];
const OUDER=[
 {t:'intro',x:'Met dit formulier bereid je het gesprek met je ouders en je coach voor. Neem het mee naar het gesprek.'},
 {t:'kop',x:'1 · Dit wil ik laten zien'},
 {t:'table',q:'Drie dingen waar ik trots op ben',hint:'Bijvoorbeeld in LEO, een product, een foto of een presentatie.',h:['Waar ben ik trots op?','Waar is het te zien?'],r:3,rh:10},
 {t:'kop',x:'2 · Hoe gaat het met mij?'},
 {t:'laatstekompas',q:'Mijn kompas',hint:'Neem je laatste kompas mee, of zet nu op elke arm een stip en verbind ze.'},
 {t:'two',c:[{t:'open',q:'Dit gaat goed',n:2},{t:'open',q:'Hier loop ik tegenaan',n:2}]},
 {t:'kop',x:'3 · Vooruitkijken'},
 {t:'open',q:'Waar wil ik de komende tijd in groeien, en wat is mijn plan?',n:2},
 {t:'two',c:[{t:'open',q:'Hier kunnen mijn ouders mij bij helpen',n:2},{t:'open',q:'Hier kan mijn coach mij bij helpen',n:2}]},
 {t:'open',q:'Dit wil ik zelf vragen of bespreken',n:1},
 {t:'kop',x:'4 · Afspraken (tijdens het gesprek)'},
 {t:'table',h:['Wie?','Wat?','Wanneer?'],w:[30,null,34],r:3,rh:9}];
const OUDERS=[
 {t:'intro',x:'Fijn dat u meedenkt. Met dit formulier kunt u het gesprek met uw kind en de coach voorbereiden. Neem het mee naar het gesprek; u hoeft niet alles in te vullen.'},
 {t:'open',q:'Waar bent u trots op bij uw kind?',n:3},
 {t:'open',q:'Wat ziet u thuis: waar heeft uw kind plezier in, en waar loopt het tegenaan?',n:3},
 {t:'open',q:'Hoe praat uw kind thuis over school en over de challenges?',n:3},
 {t:'open',q:'Welke vragen of zorgen wilt u bespreken?',n:3},
 {t:'open',q:'Hoe kunt u uw kind thuis helpen, en wat heeft u daarvoor nodig?',n:3},
 {t:'kop',x:'Afspraken (tijdens het gesprek)'},
 {t:'table',h:['Wie?','Wat?','Wanneer?'],w:[30,null,34],r:3,rh:9}];
const FORMS=[
 {id:'half',n:'Halfjaarreflectie',k:'#0e7490',sub:'Na je tussenpresentatie: alle feedback van je marktkraam verzamelen, terugkijken op je halfjaar en vooruitkijken naar je coachgesprek.',keren:['Eerste halfjaar','Tweede halfjaar'],b:HALF1.concat(HALF2)},
 {id:'ouder',n:'Oudergesprek voorbereiden',k:'#a0522d',sub:'Bereid het gesprek met je ouders en je coach voor: waar ben je trots op, hoe gaat het en waar wil je heen?',keren:['Gesprek 1','Gesprek 2'],b:OUDER},
 {id:'ouders',n:'Voor ouders',k:'#7c5b3a',sub:'Een kort formulier voor je ouders, om het oudergesprek samen voor te bereiden.',keren:['Gesprek 1','Gesprek 2'],b:OUDERS}
];
