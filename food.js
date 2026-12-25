'use strict';
/* Kalorien-Tracker. Standardwerte: Name|Suchwörter|kcal/100g|Eiweiß/100g|Gramm pro Stück/Portion (Richtwerte) */
const FOODS = `Ei|ei,eier,spiegelei,rührei,gekochtes ei|145|12.5|60|0.7|10
Hähnchenbrust (gegart)|hähnchen,hähnchenbrust,hühnchen,hühnerbrust,hähnchenbrustfilet,chicken|150|31|150|0|3
Putenbrust|pute,putenbrust,putenschnitzel|140|30|150|0|2
Rinderhack|hackfleisch,rinderhack,rinderhackfleisch|230|20|150|0|17
Rindersteak|steak,rindersteak,rindfleisch,rind|190|28|200|0|8
Schweinefleisch|schweinefleisch,schwein,schweineschnitzel|200|27|150|0|10
Wiener Schnitzel paniert|paniertes schnitzel,schnitzel|260|18|180|14|15
Lachs|lachs,lachsfilet|200|20|150|0|13
Thunfisch (Dose, Saft)|thunfisch|110|25|140|0|1
Fischstäbchen|fischstäbchen|200|13|30|18|9
Kochschinken|schinken,kochschinken|110|19|20|1|3
Salami|salami|380|20|8|1|33
Bratwurst|bratwurst,wurst,würstchen|300|13|100|1|27
Döner|döner,döner kebab,kebab|215|13|400|20|9
Pizza|pizza,pizza margherita|250|11|350|30|9
Burger|burger,hamburger,cheeseburger|260|14|220|27|12
Pommes|pommes,pommes frites|290|3.5|150|36|14
Reis (gekocht)|reis,gekochter reis|130|2.7|200|28|0.3
Reis (roh)|reis roh,roher reis|350|7|80|78|0.6
Nudeln (gekocht)|nudeln,pasta,spaghetti,gekochte nudeln|150|5|250|30|1
Nudeln (roh)|nudeln roh,rohe nudeln,spaghetti roh|355|12|100|71|1.5
Kartoffeln (gekocht)|kartoffel,kartoffeln,salzkartoffeln|75|2|80|16|0.1
Süßkartoffel|süßkartoffel,süßkartoffeln|90|1.6|200|20|0.1
Haferflocken|haferflocken,hafer,oats|370|13|50|59|7
Porridge|porridge,haferbrei|90|3.5|300|13|2.5
Müsli|müsli,müesli|380|10|60|62|8
Cornflakes|cornflakes|375|7|40|84|0.9
Vollkornbrot|vollkornbrot|210|8|50|39|1.5
Brot|brot,graubrot,mischbrot,schwarzbrot|240|8|45|47|1.5
Toast|toast,toastbrot|265|9|25|49|4
Brötchen|brötchen,semmel|270|9|60|52|2
Croissant|croissant|410|8|60|45|21
Brezel|brezel,breze|270|8|85|53|3
Wrap|wrap,tortilla|300|8|60|50|7
Reiswaffel|reiswaffel,reiswaffeln|385|8|8|80|3
Milch 1,5 %|milch|47|3.4|250|4.9|1.5
Hafermilch|hafermilch,haferdrink|45|1|250|7|1.5
Magerquark|magerquark,quark|67|12|250|4|0.3
Skyr|skyr|63|11|150|4|0.2
Joghurt natur|joghurt,naturjoghurt|65|4|150|4.5|3.5
Griechischer Joghurt|griechischer joghurt,griechischen joghurt|120|6|150|4|10
Käse (Gouda)|käse,gouda,emmentaler|355|25|20|0|28
Mozzarella|mozzarella|250|18|125|1|19
Feta|feta,schafskäse|265|16|50|1|21
Frischkäse|frischkäse|240|6|30|3|23
Hüttenkäse|hüttenkäse,körniger frischkäse|100|13|200|3|4
Butter|butter|740|0.7|10|0.6|82
Margarine|margarine|710|0.2|10|0.5|80
Olivenöl|öl,olivenöl,rapsöl|884|0|10|0|100
Sahne|sahne,schlagsahne|290|2.4|30|3|30
Whey-Proteinpulver|whey,protein,proteinpulver,eiweißpulver|390|76|30|8|6
Proteinshake (fertig)|proteinshake,eiweißshake,shake|60|10|330|4|1
Proteinriegel|proteinriegel,eiweißriegel|370|33|60|35|12
Banane|banane|90|1.1|120|20|0.2
Apfel|apfel,äpfel|52|0.3|180|12|0.2
Orange|orange,apfelsine|47|0.9|150|9|0.2
Birne|birne|55|0.4|160|12|0.2
Erdbeeren|erdbeere,erdbeeren|32|0.7|150|6|0.4
Heidelbeeren|heidelbeeren,blaubeeren|57|0.7|100|12|0.5
Trauben|trauben,weintrauben|70|0.7|150|16|0.2
Avocado|avocado|160|2|170|2|15
Tomate|tomate,tomaten|18|0.9|100|3|0.2
Gurke|gurke,salatgurke|12|0.6|300|2|0.1
Paprika|paprika|30|1|150|5|0.3
Karotte|karotte,karotten,möhre,möhren|40|0.9|80|8|0.2
Brokkoli|brokkoli,broccoli|34|2.8|200|4|0.4
Zwiebel|zwiebel|40|1.1|80|8|0.1
Salat (ohne Dressing)|salat,blattsalat|17|1.3|150|2|0.2
Gemüse gemischt|gemüse|40|2|200|6|0.3
Linsen (gekocht)|linsen|115|9|200|20|0.4
Kidneybohnen|bohnen,kidneybohnen|110|8|150|15|0.6
Kichererbsen|kichererbsen|140|8|150|20|2.5
Tofu|tofu|140|15|150|2|9
Nüsse gemischt|nüsse,nussmix|620|18|30|12|54
Mandeln|mandeln|610|21|30|9|52
Cashews|cashews,cashewkerne|580|18|30|30|46
Erdnüsse|erdnüsse|590|26|30|12|49
Erdnussbutter|erdnussbutter,erdnussmus|610|25|15|14|50
Honig|honig|305|0.3|20|76|0
Marmelade|marmelade,konfitüre|250|0.4|20|60|0.1
Nutella|nutella,nussnougatcreme|540|6|15|57|31
Zucker|zucker|400|0|5|100|0
Schokolade|schokolade|540|7|20|55|31
Chips|chips|540|6|50|50|34
Gummibärchen|gummibärchen|340|7|50|77|0
Kekse|keks,kekse|480|6|10|65|22
Kuchen|kuchen|370|5|100|50|17
Eis|eis,eiscreme|200|3.5|60|24|11
Ketchup|ketchup|100|1.2|20|23|0.2
Mayonnaise|mayonnaise,mayo|690|1|20|3|75
Cola|cola|42|0|330|10.6|0
Cola Zero|cola zero,cola light|0|0|330|0|0
Apfelsaft|apfelsaft,saft,orangensaft,o saft|46|0.3|250|11|0.1
Apfelschorle|apfelschorle,schorle|24|0|500|6|0
Bier|bier|43|0.5|500|3|0
Kaffee (schwarz)|kaffee,espresso|2|0.1|200|0.3|0
Tee (ungesüßt)|tee|1|0|250|0|0
Wasser|wasser,mineralwasser|0|0|250|0|0
Energydrink|energy,energydrink,red bull|45|0|250|11|0`.split('\n').map(l => { const [name,al,kcal,p,piece,c,f]=l.split('|'); return {name, aliases:al.split(','), kcal:+kcal, p:+p, c:+c, f:+f, piece:+piece}; });

const WORDS = {ein:1,eine:1,einen:1,einem:1,einer:1,eins:1,zwei:2,drei:3,vier:4,fünf:5,sechs:6,sieben:7,acht:8,neun:9,zehn:10,elf:11,zwölf:12,halb:.5,halbe:.5,halben:.5,halber:.5,halbes:.5,anderthalb:1.5,eineinhalb:1.5,paar:2,hundert:100,zweihundert:200,dreihundert:300,fünfhundert:500};
// Einheit → Gramm; 0 = Stück-/Portionsgewicht des Lebensmittels
const UNITS = {g:1,gr:1,gramm:1,kg:1000,kilo:1000,ml:1,cl:10,l:1000,liter:1000,glas:250,gläser:250,tasse:200,tassen:200,becher:0,scheibe:0,scheiben:0,el:15,esslöffel:15,tl:5,teelöffel:5,handvoll:30,portion:0,portionen:0,teller:350,schüssel:300,schale:300,dose:0,dosen:0,flasche:500,flaschen:500,scoop:30,scoops:30,messlöffel:30,stück:0,stk:0,riegel:0};
const FILLER = /(^|\s)(ich|habe|hab|heute|gestern|eben|gerade|gegessen|getrunken|gehabt|zum|zu|beim|frühstück|mittag|mittagessen|abend|abendessen|snack|noch|ungefähr|etwa|circa|ca\.?|so|auch|mir|mal|große[nrs]?|kleine[nrs]?|gebraten(?:e[nrs]?)?|gegrillt(?:e[nrs]?)?|frisch(?:e[nrs]?)?)(?=\s|[.!?]|$)/g;

const splitMeal = text => text.toLowerCase().replace(/½/g,' 0,5 ').replace(/\b(ein|eine|einen) halbe[nrs]?\b/g,'halbe').replace(/\bhalbe[rn]? liter\b/g,'0,5 l')
  .split(/\n|;|\+|&|,(?!\d)|(?<!\d),|\.(?!\d)|(?<![a-zäöüß])(?:und|sowie|dazu|mit|dann|plus)(?![a-zäöüß])/)
  .map(s => s.replace(FILLER,' ').replace(/[!?]/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean);

let BIG=[];
fetch('foods.json').then(r=>r.json()).then(d=>{ BIG=d.map(([name,kcal,p,c,f,piece])=>({name,aliases:[],kcal,p,c,f,piece:piece||100,words:name.toLowerCase().replace(/\(.*?\)/g,' ').split(/[^a-zäöüß0-9]+/).filter(Boolean)})); }).catch(()=>{});
function bigFind(term, mode){
  const tw=term.split(/[^a-zäöüß0-9]+/).filter(Boolean); if(!tw.length||!BIG.length) return null;
  let best=null, score=0;
  for (const f of BIG){
    const ok = mode==='brand' ? f.words.length>=3 && f.words.every(w=>tw.includes(w)) : tw.every(w=>f.words.some(x=>x.startsWith(w)));
    if (!ok) continue;
    const sc = mode==='brand' ? f.words.length : 100-f.words.length;
    if (sc>score){ best=f; score=sc; }
  }
  return best && {food:best, exact:false};
}
function findFood(term){
  const b=bigFind(term,'brand'); if (b) return {food:b.food, exact:true};
  const variants = [term, term.replace(/n$/,''), term.replace(/e$/,''), term.replace(/en$/,''), term.replace(/s$/,'')];
  for (const v of variants){ const f=FOODS.find(f=>f.aliases.includes(v)); if (f) return {food:f, exact:true}; }
  const padded=` ${term} `; let best=null, len=0;
  for (const f of FOODS) for (const a of f.aliases) if (a.length>len && padded.includes(` ${a} `)){ best=f; len=a.length; }
  return best ? {food:best, exact:false} : bigFind(term,'all');
}
function parsePart(part){
  let rest=part.replace(/(\d)\s*(?=[a-zäöü])/g,'$1 '), count=null, unit=null;
  const m=rest.match(/^(\d+)\s*\/\s*(\d+)\s*/) || rest.match(/^(\d+(?:[.,]\d+)?)\s*(?:x\s+|mal\s+)?/);
  if (m){ count=m[2] && m[0].includes('/') ? m[1]/m[2] : +m[1].replace(',','.'); rest=rest.slice(m[0].length); }
  else { const w=rest.split(' ')[0]; if (Object.hasOwn(WORDS,w)){ count=WORDS[w]; rest=rest.slice(w.length).trim(); } }
  const u=rest.split(' ')[0];
  if (Object.hasOwn(UNITS,u) && rest.length>u.length){ unit=u; rest=rest.slice(u.length).trim(); }
  const term=rest.trim(), hit=findFood(term);
  const piece = hit ? hit.food.piece : 100;
  const per = unit===null ? piece : (UNITS[unit] || piece);
  // Zahl ohne Einheit ab 20 ist fast immer eine Grammangabe ("200 reis")
  const grams = unit===null && count>=20 ? count : (count ?? 1) * per;
  return {term, grams:Math.round(grams), name: hit ? hit.food.name : term, kcal100: hit ? hit.food.kcal : null, p100: hit ? hit.food.p : 0, c100: hit ? hit.food.c : 0, f100: hit ? hit.food.f : 0,
    src: hit ? (hit.exact ? 'Standardwert' : 'Standardwert, bitte prüfen') : 'nicht gefunden', options:[], guess: !hit && !(unit && UNITS[unit]) && !(count>=20)};
}
function parseMeal(text){
  const items=splitMeal(text).map(parsePart).filter(i => i.term);
  // Milch ohne Menge im Kaffee oder Tee ist nur ein Schuss
  if (/(kaffee|tee|espresso) mit milch/i.test(text)) items.forEach(i => { if (i.term==='milch') i.grams=30; });
  return items;
}

/* Internet-Quellen nacheinander: 1) Open Food Facts (neue Suche), 2) Open Food Facts (klassisch, de/world), 3) USDA FoodData Central */
async function foodSources(q){
  const clean = b => [].concat(b||[]).join(', ').replace(/xx:/g,'');
  const off = (x,src) => ({name:[x.product_name,clean(x.brands)].filter(Boolean).join(' · ').slice(0,80), title:String(x.product_name||'').toLowerCase(), kcal:Math.round(+x.nutriments?.['energy-kcal_100g']),
    p:+x.nutriments?.proteins_100g||0, c:+x.nutriments?.carbohydrates_100g||0, f:+x.nutriments?.fat_100g||0, src});
  const get = async u => { const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),8000); try { const r=await fetch(u,{signal:ctl.signal}); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(t); } };
  const ok = l => l.filter(p => p.title && p.kcal>0 && p.kcal<=900);
  const e = encodeURIComponent(q), cgi = h => `https://${h}.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=24&lc=de&fields=product_name,brands,nutriments&search_terms=${e}`;
  const nut = (x,id) => +(x.foodNutrients||[]).find(n => n.nutrientId===id)?.value || 0;
  const tries = [
    async () => ok(((await get(`https://search.openfoodfacts.org/search?q=${e}&page_size=24&langs=de,en&fields=product_name,brands,nutriments`)).hits||[]).map(x => off(x,'Open Food Facts'))),
    async () => ok(((await get(cgi('de'))).products||[]).map(x => off(x,'Open Food Facts'))),
    async () => ok(((await get(cgi('world'))).products||[]).map(x => off(x,'Open Food Facts'))),
    async () => ok(((await get(`https://api.nal.usda.gov/fdc/v1/foods/search?query=${e}&api_key=DEMO_KEY&pageSize=15&dataType=Foundation,SR%20Legacy,Branded`)).foods||[]).map(x => ({name:[x.description,x.brandName].filter(Boolean).join(' · ').slice(0,80), title:String(x.description||'').toLowerCase(), kcal:Math.round(nut(x,1008)), p:nut(x,1003), c:nut(x,1005), f:nut(x,1004), src:'USDA'})))
  ];
  let answered=false;
  for (const t of tries){ try { const l=await t(); answered=true; if (l.length) return l; } catch {} }
  return answered ? [] : null; // null = keine Quelle erreichbar
}
async function searchOnline(term){
  const list=await foodSources(term); if (list===null) return null;
  const words=term.split(' ');
  return list.sort((a,b) => words.filter(w=>b.title.includes(w)).length - words.filter(w=>a.title.includes(w)).length).slice(0,8);
}
// Treffer mit dem mittleren Kalorienwert, damit Ausreißer nicht gewinnen
const typical = list => [...list.slice(0,5)].sort((a,b)=>a.kcal-b.kcal)[Math.floor(Math.min(5,list.length)/2)];
function useOption(item, o){ Object.assign(item,{name:o.name, kcal100:o.kcal, p100:o.p, c100:o.c, f100:o.f, src:'Internet ('+(o.src||'Open Food Facts')+')'}); }

/* Oberfläche */
// Feld im Eintrag, Feld in den Einstellungen, Name, Einheit, Farbe
const MACROS = [['kcal','kcalGoal','Kalorien','kcal','#FF3B30'],['p','pGoal','Protein','g','#FF5722'],['c','cGoal','Kohlenhydrate','g','#FF9F0A'],['f','fGoal','Fett','g','#FAFAFA']];
let editGoals=false;
let meal = {text:'', items:null, busy:false}, listening=null;
const itemKcal = i => i.kcal100==null ? null : Math.round(i.kcal100*i.grams/100);
const grams = (i,k) => Math.round(i[k]*i.grams/10)/10;
const todaysFood = () => S.food.filter(f => f.date===dayKey());
function renderFood(){
  const list=todaysFood(), sum=k=>Math.round(list.reduce((a,f)=>a+(f[k]||0),0));
  const Speech = window.SpeechRecognition||window.webkitSpeechRecognition;
  const review = !meal.items ? '' : card(`<div class="font-bold text-lg mb-1">Passt das so?</div>${meal.items.map((i,n)=>`<div class="py-3 border-b border-line">
      <div class="flex justify-between gap-2"><b class="break-words min-w-0">${esc(i.name)}</b><b class="num whitespace-nowrap">${itemKcal(i)==null?'?':itemKcal(i)+' kcal'}</b></div>
      <div class="text-xs ${i.kcal100==null||i.src.includes('prüfen')?'text-ember':'text-mute'}">${esc(i.src)}</div>
      ${i.guess?'<div class="text-xs text-ember">Menge nur geschätzt (100 g je Stück), bitte anpassen</div>':''}
      <div class="flex items-center gap-2 mt-2"><input inputmode="decimal" aria-label="Menge in Gramm" data-meal="grams:${n}" value="${i.grams}" class="num w-20 h-12 bg-bg rounded-lg text-center"><span class="text-mute">g/ml</span>
        <input inputmode="decimal" aria-label="Kalorien pro 100 Gramm" data-meal="kcal100:${n}" value="${i.kcal100??''}" placeholder="?" class="num w-20 h-12 bg-bg rounded-lg text-center"><span class="text-mute text-xs">kcal/100</span>
        <button data-act="mealRemove" data-arg="${n}" aria-label="Entfernen" class="ml-auto w-12 h-12 flex items-center justify-center text-red">${icon('x')}</button></div>
      <div class="grid grid-cols-3 gap-2 mt-2">${[['p100','Protein'],['c100','Kohlenh.'],['f100','Fett']].map(([k,l])=>`<label class="text-xs text-mute">${l} /100<input inputmode="decimal" data-meal="${k}:${n}" value="${i[k]}" class="num w-full h-11 bg-bg rounded-lg text-center text-ink text-base"></label>`).join('')}</div>
      <div class="text-xs text-mute mt-1">Ergibt: ${grams(i,'p100')} g Protein · ${grams(i,'c100')} g Kohlenh. · ${grams(i,'f100')} g Fett</div>
      <button data-act="mealSearch" data-arg="${n}" class="min-h-[44px] text-sm text-ember font-semibold">Im Internet suchen</button>
      ${i.options.map((o,k)=>`<button data-act="mealPick" data-arg="${n}:${k}" class="w-full text-left bg-line rounded-lg p-3 mb-1 text-sm flex justify-between gap-2"><span class="min-w-0 break-words">${esc(o.name)}</span><span class="num whitespace-nowrap">${o.kcal} kcal/100</span></button>`).join('')}</div>`).join('')}
    <div class="mt-3">${btn('Speichern · '+meal.items.reduce((a,i)=>a+(itemKcal(i)||0),0)+' kcal','mealSave','bg-red text-white glow')}</div>`);
  return `<h1 class="text-2xl font-black uppercase mb-3">Kalorien</h1>` +
    card(`<div class="font-bold mb-2">Deine Werte heute</div><div class="grid grid-cols-2 gap-2">${MACROS.map(([key,goalKey,label,unit,color])=>{
      const v=sum(key), goal=S.settings[goalKey];
      return `<div class="bg-bg rounded-xl p-3"><div class="text-xs text-mute uppercase">${label}</div>
        <div><span class="num text-3xl font-black">${v}</span> <span class="text-mute text-sm">${goal?'/ '+goal+' ':''}${unit}</span></div>
        <div class="h-1.5 bg-line rounded-full mt-2 overflow-hidden"><div class="h-full" style="width:${goal?Math.min(100,v/goal*100):0}%;background:${color}"></div></div></div>`;}).join('')}</div>
      ${editGoals?`<div class="grid grid-cols-2 gap-2 mt-3">${MACROS.map(([,goalKey,label,unit])=>`<label class="text-xs text-mute">${label} (${unit})<input inputmode="numeric" data-goal="${goalKey}" value="${S.settings[goalKey]||''}" placeholder="offen" class="num w-full h-12 mt-1 bg-bg rounded-lg text-center text-ink"></label>`).join('')}</div><div class="mt-2">${btn('Ziele speichern','goalSave')}</div>`
        :'<button data-act="goalEdit" class="min-h-[44px] text-sm text-mute underline">Ziele eintragen oder ändern</button>'}`) +
    card(`<label for="meal" class="font-bold">Was hast du gegessen?</label>
      <textarea id="meal" rows="3" placeholder="z. B. 200 g Hähnchen, 150 g Reis und eine Banane" class="w-full mt-2 bg-bg rounded-xl p-3 outline-none focus:ring-2 ring-red" style="font-size:16px">${esc(meal.text)}</textarea>
      <p class="text-xs text-mute mb-2">Zum Sprechen geht auch das Mikrofon auf deiner Tastatur.</p>
      ${Speech?btn(icon('mic')+(listening?'Ich höre zu … (stoppen)':'Einsprechen'),'mealMic',listening?'bg-ember text-white mb-2':'bg-line mb-2'):''}
      ${btn(meal.busy?'Suche läuft …':icon('search')+'Kalorien berechnen','mealCalc')}`) +
    review +
    card(`<div class="font-bold">Heute gegessen</div>${list.map(f=>`<div class="flex items-center gap-2 border-b border-line min-h-[52px]"><span class="flex-1 min-w-0 break-words">${esc(f.name)} <span class="text-mute text-sm">${f.g} g</span></span><span class="num text-right">${f.kcal} kcal<br><span class="text-xs text-mute">P ${Math.round(f.p||0)} · K ${Math.round(f.c||0)} · F ${Math.round(f.f||0)}</span></span><button data-act="foodDel" data-arg="${esc(f.id)}" aria-label="Löschen" class="w-11 h-11 flex items-center justify-center text-red">${icon('trash-2','w-4 h-4')}</button></div>`).join('')||'<p class="text-mute">Noch nichts eingetragen.</p>'}
      <p class="text-xs text-mute mt-2">Alle Werte sind Schätzungen.</p>`);
}
const redraw = () => { if (view==='food') render(); };
async function fillOnline(item){
  const list=await searchOnline(item.term);
  if (!list) item.src='nicht gefunden – keine Verbindung, Wert selbst eintragen';
  else if (!list.length) item.src='nicht gefunden – Wert selbst eintragen';
  else { item.options=list.slice(0,4); useOption(item, typical(list)); }
  return list;
}
const FOOD_ACTIONS = {
  mealCalc: async () => {
    if (meal.busy) return;
    const items=parseMeal(meal.text); if (!items.length) return toast('Schreib zuerst, was du gegessen hast');
    meal.items=items; meal.busy=true; redraw();
    for (const i of items) if (i.kcal100==null) await fillOnline(i);
    meal.busy=false; redraw();
  },
  mealSearch: async n => { const i=meal.items[n]; toast('Suche im Internet …'); if (!(await searchOnline(i.term).then(l => { if (l && l.length) i.options=l.slice(0,5); return l && l.length; }))) toast('Nichts gefunden'); redraw(); },
  mealPick: a => { const [n,k]=a.split(':'), i=meal.items[n]; useOption(i, i.options[k]); i.options=[]; redraw(); },
  mealRemove: n => { meal.items.splice(+n,1); if (!meal.items.length) meal.items=null; redraw(); },
  mealSave: () => {
    if (meal.items.some(i => i.kcal100==null)) return toast('Bitte fehlende Werte eintragen oder entfernen');
    meal.items.forEach(i => S.food.push({id:uid(), date:dayKey(), name:i.name, g:i.grams, kcal:itemKcal(i), p:grams(i,'p100'), c:grams(i,'c100'), f:grams(i,'f100')}));
    meal={text:'', items:null, busy:false}; save(); redraw(); toast('Gespeichert');
  },
  mealMic: () => {
    if (listening) return listening.stop();
    const R=window.SpeechRecognition||window.webkitSpeechRecognition, r=new R();
    r.lang='de-DE'; r.interimResults=false;
    r.onresult = e => { meal.text=(meal.text+' '+[...e.results].map(x=>x[0].transcript).join(' ')).trim(); };
    r.onerror = () => toast('Nutze das Mikrofon auf der Tastatur');
    r.onend = () => { listening=null; redraw(); };
    try { r.start(); listening=r; redraw(); } catch { toast('Nutze das Mikrofon auf der Tastatur'); }
  },
  foodDel: id => { S.food=S.food.filter(f=>f.id!==id); save(); redraw(); },
  goalEdit: () => { editGoals=true; redraw(); },
  goalSave: () => {
    document.querySelectorAll('[data-goal]').forEach(el => S.settings[el.dataset.goal]=Math.round(num(el.value.trim().replace(',','.'))));
    editGoals=false; save(); redraw(); toast('Ziele gespeichert');
  }
};
document.addEventListener('input', e => { if (e.target.id==='meal') meal.text=e.target.value; });
document.addEventListener('change', e => {
  const k=e.target.dataset.meal; if (!k) return;
  const [key,n]=k.split(':'), raw=e.target.value.trim().replace(',','.'), i=meal.items[n];
  if (key==='grams'){ i.grams=Math.round(num(raw)); i.guess=false; }
  else { i[key] = key==='kcal100' && raw==='' ? null : num(raw); i.src='selbst eingetragen'; }
  setTimeout(redraw, 150); // erst nach einem eventuellen Tipp auf „Speichern“ neu zeichnen
});
