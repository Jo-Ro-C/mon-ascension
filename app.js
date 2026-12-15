'use strict';
window.vApp='4.8';
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const CAT={corps:['Sport','#cf3519','<path d="M3 9v6M6.5 6.5v11M17.5 6.5v11M21 9v6M6.5 12h11"/>'],projet:['Travail','#2462c7','<path d="M4 20h16M6 16V9M11 16V4M16 16v-9"/>'],esprit:['Esprit','#7a3fb8','<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1c3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'],vie:['Quotidien','#15795a','<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'],addict:['Addiction','#b04a12','<path d="M10 14.500l-2.500 2.500a3.500 3.500 0 0 1-5-5l3-3M14 9.500l2.500-2.500a3.500 3.500 0 0 1 5 5l-3 3M8 3.500v2.500M3.500 8h2.500M16 20.500v-2.500M20.500 16h-2.500"/>']};
const XP=[[10,'Facile'],[20,'Moyen'],[40,'Difficile'],[80,'Épique']],WK=['L','M','M','J','V','S','D'],WN=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],ALL=[0,1,2,3,4,5,6];
const PRE=[['Faire ma séance de sport','corps',40],['Faire 100 pompes','corps',20,100,'pompes',10],['Travailler 1 h sur mon projet','projet',40],['Marcher 10 000 pas','corps',20],['Étirements 10 minutes','corps',10],['Finir ma tâche la plus importante','projet',40],['Lire 30 minutes','esprit',20],['Méditer 10 minutes','esprit',10],['Ranger 20 minutes','vie',10],['Me coucher avant 23 h','vie',20],["Boire 2 L d'eau",'vie',10]];
/* Les addictions marchent à l'envers : chaque jour terminé est validé tout seul, sauf si on a noté « J'ai craqué ».
   Un objectif d'addiction a un id en « add- », son palier de bonus dans goal, et une journée craquée vaut count = 1 ce jour-là. */
/* Une envie passée (« J'ai envie de craquer ») ajoute 1 à count[env-…] ce jour-là. Elle rapporte des pièces, ENV_MAX fois par jour au plus. */
const ENV_MAX=3,env=q=>'env-'+q.id.slice(4);
const BONUS={3:30,7:80,14:180,30:450},TENU=20,add_=q=>q.cat==='addict';
/* Une addiction peut avoir un coût par jour, en euros (cout) : chaque jour tenu l'économise. */
const euros=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:n<100&&n%1?2:0,maximumFractionDigits:n<100?2:0});
const OFFRIR=[[20,'un ciné'],[50,'un bon resto'],[120,'une paire de baskets'],[300,'un week-end'],[700,'un vélo'],[1500,'une semaine de vacances'],[4000,'un beau voyage']],offrir=n=>OFFRIR.filter(([s])=>n>=s).at(-1)?.[1];
/* Le mode vacances : cfg.vac = [{from, to}], dates comprises. Ces jours-là, on ne redescend jamais, mais on peut monter.
   VAC_MAX jours par année civile, posés au plus tôt pour le lendemain. */
const VAC_MAX=15;
/* Pourquoi une journée a été ratée : days[jour].w vaut un de ces codes, ou « x » si la question a été passée. */
const POURQUOI=[['fatigue','La fatigue'],['oubli',"J'ai oublié"],['trop',"Trop d'objectifs"],['imprevu','Un imprévu'],['envie','Pas envie']],WHY=new Set(['x',...POURQUOI.map(x=>x[0])]);
const CONSEIL={fatigue:"Les soirs de fatigue, commence par ton plus petit objectif : c'est souvent assez pour lancer le reste. Tu peux aussi placer tes jours de repos sur tes jours les plus chargés.",oubli:"Choisis un moment fixe pour ouvrir le jeu, par exemple juste après le dîner, et coche au fur et à mesure.",trop:"Ton programme est peut-être trop chargé. Allège l'objectif que tu rates le plus, ou retire-le.",imprevu:"Ça arrive. Garde un joker pour ces jours-là, et pose des vacances quand tu sais à l'avance que tu seras absent.",envie:"Rappelle-toi pourquoi tu as commencé, et ne vise que cinq minutes : le plus dur, c'est de démarrer."};
/* Le chrono : un objectif à cocher peut avoir une durée, en minutes, dans temps (0 : pas de chrono).
   Sans temps enregistré, la durée est devinée dans le nom (« Lire 30 minutes », « Travailler 1 h »), sauf une heure de la journée (« avant 23 h », « 7 h ») : au-delà de 4 h, ce n'est plus une durée. */
const devine=n=>{n=String(n||'');if(/(?:^|\s)(avant|après|apres|vers|jusqu'à|à|a|dès|depuis)\s+\d{1,2}\s*h/i.test(n))return null;
  let x=n.match(/(\d+)\s*h(?:eures?)?\s*(\d{1,2})?(?![a-z])/i);if(x&&+x[1]<=4){const m=+x[1]*60+(+x[2]||0);if(m>0)return{m,s:x[0]}}
  x=n.match(/(\d+)\s*(?:minutes?|min|mn)\b/i);return x&&+x[1]>0&&+x[1]<=600?{m:+x[1],s:x[0]}:null};
const duree=q=>!q||add_(q)||q.goal?0:Number.isInteger(q.temps)?q.temps:devine(q.name)?.m||0;
const fmtD=(m,long)=>m>=60?(m%60?`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`:`${m/60} h`):`${m} ${long?'minutes':'min'}`;
const p2=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)},add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)},wd=s=>(dt(s).getDay()+6)%7,fmt=(s,o)=>dt(s).toLocaleDateString('fr-FR',o);
const tot=n=>100*n+25*n*(n-1)/2,lev=x=>{let n=0;while(tot(n+1)<=x)n++;return n},nf=n=>n.toLocaleString('fr-FR'),pl=(n,w)=>`${n} ${w}${n>1?'s':''}`;
const pick=(l,d)=>{let r=l[0];for(const e of l)if(e.from<=d)r=e;return r};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

let today=iso(new Date()),view='jour',cur=today,month=today.slice(0,7),cfg=null,quests=[],days={},live=false,R=null,draft={min:2,jok:2,rest:[]},picking='',etape=0,tenue=Grimpeur.lire(); /* etape : 0 accueil, 1 grimpeur, 2 objectifs, 3 rythme ; tenue : celle qu'on est en train de choisir */

/* ---- moteur ---- */
const active=(q,d)=>q.from<=d&&(!q.end||d<q.end),sch=(q,d)=>pick(q.sched,d);
const vacance=d=>cfg?.vac?.find(v=>v.from<=d&&d<=v.to);
const planned=(q,d)=>!add_(q)&&active(q,d)&&d>=(q.plan||q.from)&&!sch(q,d).once&&sch(q,d).days.includes(wd(d));
function compute(){ /* pos : jour atteint sur la route. Une journée validée fait monter d'une étape, une journée ratée ramène au dernier camp */
  let xp=0,run=0,rec=0,valid=0,pos=0,haut=0,av=0,envies=0,envP=0;const log={},par={},A=quests.filter(add_),T=Object.fromEntries(A.map(q=>[q.id,{s:0,rec:0,xp:0,jours:0,bonus:0,releve:0,chute:false}]));
  for(let d=cfg.start,n=0;d<=today&&n<9000;d=add(d,1),n++){
    const D=days[d]||{},dn=Object.values(D.done||{}),r=pick(cfg.rules,d),gain=dn.reduce((a,e)=>a+e.xp,0);
    const need=Math.min(r.min,quests.filter(q=>planned(q,d)).length),miss=Math.max(0,need-dn.length),rest=r.rest.includes(wd(d)),vac=!!vacance(d),doux=!!cfg.doux?.includes(d),free=rest||vac||doux||!!D.off||d===cfg.start;
    let bon=0;for(const q of A){if(!active(q,d))continue;const e=T[q.id];if(D.count?.[q.id]){e.s=0;e.chute=true}else if(d<today){e.s++;e.jours++;e.rec=Math.max(e.rec,e.s);if(e.chute&&e.s===7){e.releve++;e.chute=false}if(e.s%q.goal===0)e.bonus++;const x=q.xp+(e.s%q.goal?0:BONUS[q.goal]);e.xp+=x;bon+=x}}
    let en=0;for(const i in D.count||{})if(i.startsWith('env-'))en+=D.count[i];envies+=en;envP+=Math.min(en,ENV_MAX);
    xp+=gain+bon;av=pos;const camp=pos-pos%10;
    if(!miss&&dn.length){pos++;run++;valid++;rec=Math.max(rec,run);haut=Math.max(haut,pos);par[pos]=d}
    else if(d<today&&miss&&!free){pos=camp;run=0}
    log[d]={gain,bon,need,n:dn.length,miss,rest,vac,doux,off:!!D.off,free,r,av,pos,camp,st:miss?(d===today||free?'free':'miss'):dn.length?'ok':'free'};
  }
  const l=lev(xp),g=log[today],but=g.pos>g.av||!g.need?g.pos:g.av+Math.min(1,g.n/g.need);
  return{xp,l,base:tot(l),size:100+25*l,run,rec,valid,pos,haut,par,but,log,tenir:T,envies,envP,f:(xp-tot(l))/(100+25*l)};
}
const quand=(d,w)=>fmt(d,{...(w?{weekday:'long'}:{}),day:'numeric',month:'long',...(d.slice(0,4)!==today.slice(0,4)?{year:'numeric'}:{})});
/* quand arrivera-t-on au prochain sommet ? Au rythme réel (montées moins descentes) des 28 derniers jours, ou depuis le début s'il y en a moins.
   Renvoie null avant 7 jours de jeu, {lent} si on n'avance presque pas, sinon {d : date, W : jours observés}. */
function arrivee(){
  const W=Math.min(28,Math.round((dt(today)-dt(cfg.start))/864e5)),fin=(Math.floor(R.pos/FIN)+1)*FIN;if(W<7)return null;
  const v=(R.log[add(today,-1)].pos-(R.log[add(today,-W-1)]?.pos??0))/W,n=Math.ceil((fin-R.pos)/v)-(R.log[today].st==='ok'?0:1);
  return v<.1||n>730?{lent:true,W}:{d:add(today,Math.max(0,n)),W};
}
/* ce qui emmène au sommet suivant : le parapente, la montgolfière au jour 600, puis la fusée */
const engin=(p,phrase)=>{const e=p===5*FIN?'ta montgolfière':p>=6*FIN?'ta fusée':'ton parapente';return phrase?`${e[0].toUpperCase()+e.slice(1)} est prête`.replace('parapente est prête','parapente est prêt'):e};
/* dans l'espace, le grimpeur passe en tenue d'astronaute, sauf s'il porte déjà un habit de la boutique */
const tenueIci=m=>{const o=porte(cfg?.look);return m>=6&&!o.o?{...o,o:5}:o};
const camp=n=>!n?'au départ':n%Route.FIN?`au camp ${n}`:R.haut>n?"au point d'atterrissage":'au sommet';

/* ---- sauvegarde sur l'appareil, dans localStorage ----
   Chaque objectif, chaque case de chaque jour et les réglages portent leur heure de modification (t ou k) :
   c'est ce qui permet de fusionner deux appareils sans rien perdre. */
const KEY='ascension.v1';
const note=t=>{$('note').hidden=!t;$('note').textContent=t||''};
const ok=()=>true;
const tri=o=>Array.isArray(o)?o.map(tri):o&&typeof o==='object'?Object.fromEntries(Object.keys(o).sort().map(k=>[k,tri(o[k])])):o,canon=o=>JSON.stringify(tri(o));
const etat=()=>({v:1,cfg,quests,days}),sans=({t,...o})=>canon(o),casse=(D,i)=>i==='*'?String(!!D?.off):i==='?'?String(D?.w||''):canon([D?.done?.[i]||null,D?.count?.[i]||0]);
let ref={c:null,q:{},d:{},gen:0},haut=0;
/* raz : la partie vient d'être remise à zéro sur ce compte et attend sa configuration */
const joue=()=>!!cfg&&!cfg.raz&&!picking;
function repere(){ /* mémorise l'état enregistré, pour savoir ensuite ce qui a changé */
  for(const x of[cfg||{},...quests])haut=Math.max(haut,x.t||0);for(const d in days)for(const i in days[d].k||{})haut=Math.max(haut,days[d].k[i]);
  ref={c:cfg&&sans(cfg),q:Object.fromEntries(quests.map(q=>[q.id,sans(q)])),d:JSON.parse(JSON.stringify(days)),gen:cfg?.gen||0};
}
function dater(){
  if(!cfg)return;if(cfg.gen!==ref.gen)ref={c:null,q:{},d:{},gen:cfg.gen};
  const t=Math.max(Date.now(),haut+1);if(sans(cfg)!==ref.c)cfg={...cfg,t};quests=quests.map(q=>sans(q)===ref.q[q.id]?q:{...q,t});
  for(const d of new Set([...Object.keys(ref.d),...Object.keys(days)])){
    const A=ref.d[d]||{},B=days[d]||{},k={...A.k};for(const i in B.k||{})k[i]=Math.max(k[i]||0,B.k[i]);
    for(const i of new Set(['*','?',...Object.keys({...A.done,...A.count,...B.done,...B.count})]))if(casse(A,i)!==casse(B,i))k[i]=t;
    days[d]={done:B.done||{},count:B.count||{},...(B.off?{off:true}:{}),...(B.w?{w:B.w}:{}),k};
  }
}
function ecrire(){
  repere();
  try{localStorage.setItem(KEY,JSON.stringify(etat()));note('')}
  catch{note("Ton navigateur refuse d'enregistrer la partie. Quitte la navigation privée ou libère de la place.")}
}
function save(){dater();ecrire();planifier()}
const neuf=(x,y)=>!x?y:!y?x:(x.t||0)!==(y.t||0)?((x.t||0)>(y.t||0)?x:y):canon(x)>canon(y)?x:y;
function jourFusion(a,b){
  if(!a||!b)return a||b;const o={done:{},count:{},k:{}};
  for(const i of new Set(['*','?',...Object.keys({...a.done,...a.count,...a.k,...b.done,...b.count,...b.k})])){
    const ta=a.k?.[i]||0,tb=b.k?.[i]||0,S=ta!==tb?(ta>tb?a:b):casse(a,i)>=casse(b,i)?a:b;
    if(i==='*'){if(S.off)o.off=true}else if(i==='?'){if(S.w)o.w=S.w}else{if(S.done?.[i])o.done[i]=S.done[i];if(S.count?.[i])o.count[i]=S.count[i]}
    if(ta||tb)o.k[i]=Math.max(ta,tb);
  }
  return o;
}
function fusion(a,b){ /* même résultat dans les deux sens ; « gen » augmente quand on restaure ou qu'on repart de zéro */
  if(a.cfg.gen!==b.cfg.gen)return a.cfg.gen>b.cfg.gen?a:b;
  const q=new Map(),d={};for(const x of[...a.quests,...b.quests])q.set(x.id,neuf(q.get(x.id),x));
  for(const k of new Set([...Object.keys(a.days),...Object.keys(b.days)]))d[k]=jourFusion(a.days[k],b.days[k]);
  const ac=union(a.cfg.achats,b.cfg.achats);return{cfg:neuf({...a.cfg,...ac},{...b.cfg,...ac}),quests:[...q.values()].sort((x,y)=>x.ts-y.ts||(x.id<y.id?-1:1)),days:d};
}
const union=(x,y)=>{const o={...x};for(const i in y||{})o[i]=Math.max(o[i]||0,y[i]);return Object.keys(o).length?{achats:o}:{}};
const heure=t=>Number.isSafeInteger(t)&&t>0?{t}:{};
const isDay=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&iso(dt(d))===d,int=(v,lo,hi,def)=>{v=Math.round(Number(v));return v>=lo&&v<=hi?v:def},txt=(v,n)=>String(v??'').slice(0,n),cat=c=>Object.hasOwn(CAT,c)?c:'vie';
const vacs=l=>{const v=(Array.isArray(l)?l:[]).filter(x=>x&&isDay(x.from)&&isDay(x.to)&&x.from<=x.to&&dt(x.to)-dt(x.from)<62*864e5).map(x=>({from:x.from,to:x.to})).sort((a,b)=>a.from<b.from?-1:1);return v.length?{vac:v.slice(-60)}:{}};
function clean(o){ /* relit une sauvegarde en ne gardant que ce qui est valide ; renvoie null si elle est inutilisable */
  if(!o||typeof o!=='object'||!o.cfg||!isDay(o.cfg.start)||!Array.isArray(o.cfg.rules)||!Array.isArray(o.quests))return null;
  const wk=a=>[...new Set((Array.isArray(a)?a:[]).filter(x=>Number.isInteger(x)&&x>=0&&x<7))].sort(),by=(a,b)=>a.from<b.from?-1:1;
  const rules=o.cfg.rules.filter(x=>x&&isDay(x.from)).map(x=>({from:x.from,min:int(x.min,1,15,2),pen:int(x.pen,0,100,20),rest:wk(x.rest),jok:int(x.jok,0,10,2)})).sort(by);if(!rules.length)return null;
  const quests=o.quests.filter(q=>q&&q.id&&isDay(q.from)&&Array.isArray(q.sched)&&q.name).map(q=>{
    const sched=q.sched.filter(x=>x&&isDay(x.from)).map(x=>({from:x.from,days:wk(x.days),...(x.once?{once:true}:{})})).sort(by),goal=int(q.goal,1,100000,0);
    return{id:txt(q.id,40),name:txt(q.name,80),cat:String(q.id).startsWith('add-')?'addict':cat(q.cat)==='addict'?'vie':cat(q.cat),xp:int(q.xp,1,1000,20),...(String(q.id).startsWith('add-')?{goal:BONUS[goal]?goal:7,unit:'jours',step:1}:goal?{goal,unit:txt(q.unit,20),step:int(q.step,1,100000,1)}:{}),...(String(q.id).startsWith('add-')&&+q.cout>0&&+q.cout<=1000?{cout:Math.round(q.cout*100)/100}:{}),...(!String(q.id).startsWith('add-')&&!goal&&q.temps!==undefined&&Number.isFinite(+q.temps)?{temps:int(q.temps,0,600,0)}:{}),from:q.from,plan:isDay(q.plan)?q.plan:q.from,...(isDay(q.end)?{end:q.end}:{}),sched:sched.length?sched:[{from:q.from,days:ALL}],ts:Number(q.ts)||0,...heure(q.t)}});
  const days={};for(const[d,D]of Object.entries(o.days||{})){if(!isDay(d)||!D)continue;const done={},count={};
    for(const[i,e]of Object.entries(D.done||{}))if(e)done[i]={xp:int(e.xp,0,1000,0),n:txt(e.n,80),c:cat(e.c)};
    for(const[i,n]of Object.entries(D.count||{}))if(Number(n)>0)count[i]=int(n,1,1e6,1);
    const k={};for(const[i,t]of Object.entries(D.k||{}))if(heure(t).t)k[i]=t;
    days[d]={done,count,...(D.off?{off:true}:{}),...(WHY.has(D.w)?{w:D.w}:{}),k}}
  return{cfg:{start:o.cfg.start>today?today:o.cfg.start,rules,gid:txt(o.cfg.gid,40),gen:int(o.cfg.gen,0,1e9,0),...(o.cfg.raz?{raz:true}:{}),...(o.cfg.look?{look:Grimpeur.lire(o.cfg.look)}:{}),...vacs(o.cfg.vac),...(Array.isArray(o.cfg.doux)&&o.cfg.doux.some(isDay)?{doux:[...new Set(o.cfg.doux.filter(isDay))].sort().slice(-30)}:{}),...union(Object.fromEntries(Object.entries(o.cfg.achats||{}).filter(([i,p])=>/^[a-z]\d{1,3}$/.test(i)&&int(p,0,1e5,-1)>=0).map(([i,p])=>[i,int(p,0,1e5,0)]))),...heure(o.cfg.t)},quests,days};
}
const use=o=>{cfg=o.cfg;quests=o.quests;days=o.days;repere()};
function boot(){
  live=true;let raw=null;try{raw=localStorage.getItem(KEY)}catch{note("Ton navigateur bloque l'enregistrement : ta partie ne sera pas gardée.")}
  if(raw){let o=null;try{o=clean(JSON.parse(raw))}catch{}if(o){use(o);if(!cfg.gid){cfg={...cfg,gid:uid()};ecrire()}}else{try{localStorage.setItem(KEY+'.illisible',raw)}catch{}note('Ta partie enregistrée est illisible. Restaure une sauvegarde depuis « Règles » ou recommence.')}}
  navigator.storage?.persist?.().catch(()=>{});draw();veille();retour();
  if(lireCpt())charger().catch(()=>{souci='Hors ligne : tes changements partiront au retour de la connexion.';majCompte()});
}
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue&&!picking){try{const o=clean(JSON.parse(e.newValue));if(o){use(o);draw()}}catch{}}});

/* ---- la route : à l'accueil on voit l'étape du jour, dépliée on voit tout ---- */
const calm=matchMedia('(prefers-reduced-motion:reduce)'),{PAS,ZH,HT,FIN,NZ,M,chemin}=Route,zones=new Map(),temps=Meteo($('temps'));
$('pile').innerHTML=Route.marcheur;const hik=$('hiker');
let mt=0,pos=0,raf=0,vuL=null,vuP=0,vaste=null,taille=0,vol=false,prevu=0; /* mt : montagne affichée ; pos : jour sur cette montagne, de 0 à FIN */
const large=()=>$('pile').clientWidth/400,grand=()=>$('hero').classList.contains('max');
/* où dessiner le jour p : au sommet tant que le jour suivant n'a pas été atteint, sinon au pied de la montagne d'après */
function lieu(p,haut){let m=Math.floor(p/FIN),j=p-m*FIN;if(m&&haut<=m*FIN){m--;j=FIN}return{m,j:Math.min(j,FIN)}}
const effacerZones=()=>{for(const e of zones.values())e.remove();zones.clear()};
function voir(){ /* ne garde dans la page que les décors proches de ce qu'on regarde */
  const k=large();if(!k)return;
  const H=HT*k,s=$('scr'),bas=(H-s.scrollTop-s.clientHeight)/k,ht=(H-s.scrollTop)/k,a=Math.max(0,Math.floor((bas-250)/ZH)),b=Math.min(NZ-1,Math.floor((ht+250)/ZH)),v=s.clientWidth>k*400+20,[type,force]=Route.mont(mt).meteo;
  if(v!==vaste){vaste=v;effacerZones()}
  for(const[i,e]of zones)if(i<a-1||i>b+1){e.remove();zones.delete(i)}
  for(let i=a;i<=b;i++)if(!zones.has(i)){const e=document.createElement('div');e.className='zone';e.style.cssText=Route.caler(i,k);e.innerHTML=Route.zone(i,v,mt);$('pile').insertBefore(e,hik);zones.set(i,e);marquer(e)}
  if(!prevu&&self.requestIdleCallback)prevu=requestIdleCallback(()=>{prevu=0;for(const i of[b+1,a-1])if(i>=0&&i<NZ)Route.zone(i,v,mt)},{timeout:4000});
  temps.regler(type,calm.matches?0:force(((bas+ht)/2-60)/PAS));
}
function marquer(e){const f=e.querySelectorAll('.fait');f.forEach(x=>{x.style.strokeDasharray=`${Math.max(0,Route.long(pos)-Route.long(+x.dataset.j))} 99999`;x.style.visibility=pos>+x.dataset.j?'':'hidden'});e.querySelectorAll('.et,.sg').forEach(x=>x.classList.toggle('ok',+x.dataset.j<=pos+.02))}
/* près du sommet, on regarde un peu plus haut pour voir ce qui dépasse des nuages */
function cadrer(){const k=large(),s=$('scr'),h=Math.max(0,pos-FIN+1)*.42;s.scrollTop=HT*k-(60+(pos+.35+h)*PAS)*k-s.clientHeight*(innerWidth<900&&!grand()?.46:.5)}
function place(p){
  pos=p;const k=large();if(!k)return;const q=chemin(p),n=chemin(p+.02),H=Route.hauteur(k);if(k!==taille){taille=k;effacerZones()}$('pile').style.height=H+'px';
  hik.style.width=100*k+'px';hik.style.transform=`translate(${(q.x-50)*k}px,${H-(q.a+75)*k}px)`;hik.firstChild.setAttribute('transform',`scale(${n.x<q.x-.1?-1.2:1.2} 1.2)`);
  if(!grand())cadrer();voir();for(const e of zones.values())marquer(e);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)voir()});
/* l'envol, en plein écran, du sommet au pied de la montagne suivante */
function senvoler(){
  const h=$('hero');vol=true;cancelAnimationFrame(raf);if(!grand())h.classList.add('max');document.body.style.overflow='hidden';document.querySelector('main').inert=true;$('dep').hidden=true;place(FIN);cadrer();
  envol({hero:h,scr:$('scr'),homme:Grimpeur.vol(tenueIci(mt+1)),toile:mt===4?4:mt>4?9:porte(cfg?.look).w,de:Route.mont(mt),vers:Route.mont(mt+1),k:large,
    ici:()=>{const a=h.getBoundingClientRect(),b=$('pile').getBoundingClientRect(),k=large(),q=chemin(pos);return{x:b.left-a.left+q.x*k,y:b.bottom-a.top-q.a*k}},
    change:()=>{mt++;effacerZones();place(0);const k=large(),s=$('scr');s.scrollTop=HT*k-60*k-s.clientHeight*.62;voir()},
    fin:()=>{vol=false;h.classList.remove('max');document.body.style.overflow='';document.querySelector('main').inert=false;effacerZones();place(0);scene()}});
}
function aller(to){
  cancelAnimationFrame(raf);if(calm.matches||document.hidden||Math.abs(to-pos)<.004)return place(to);
  const a=pos,t0=performance.now(),ms=Math.min(2800,500+900*Math.abs(to-a)),g=t=>{const u=Math.min(1,Math.max(0,(t-t0)/ms));place(a+(to-a)*(u<.5?2*u*u:1-(2-2*u)**2/2));if(u<1)raf=requestAnimationFrame(g)};raf=requestAnimationFrame(g);
}
function party(){$('lvl').classList.remove('pop');void $('lvl').offsetWidth;$('lvl').classList.add('pop');if(calm.matches)return;for(let i=0;i<26;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${Math.random()*100}%;background:${['#ffc52e','#cf3519','#ffffff','#2a1230'][i%4]};animation-delay:${Math.random()*.5}s`;$('hero').append(c);setTimeout(()=>c.remove(),2400)}}
function scene(){
  const l=cfg?R.l:0,p=cfg?R.pos:0,f=cfg?R.f:0,{m,j}=cfg?lieu(R.but,R.haut):{m:0,j:0};
  if(!vol&&large()){
    if(vuL!==null&&(l>vuL||(p>vuP&&p%10===0)))party();
    if(vuL===null||(m!==mt&&!(m===mt+1&&pos>FIN-1.2))){if(m!==mt){mt=m;effacerZones()}place(j)}
    else if(m===mt)aller(j);
    else senvoler();
    vuL=l;vuP=p;
  }
  $('lvlN').textContent=l;if(cfg&&R){const gi=Grades.grade(l);$('lvlG').innerHTML=Grades.insigne(gi,'b');$('lvl').setAttribute('aria-label',`Niveau ${l}, ${Grades.G[gi].nom} : voir mon niveau`)}$('zone').textContent=pos>=FIN||j>=FIN?'Sommet':Route.nom(Math.floor(j),m);$('dep').hidden=!cfg||vol;$('bourse').hidden=$('camp').hidden=$('son').hidden=!cfg||vol;ambiance();
  $('xpL').textContent=cfg?`${nf(R.xp-R.base)} / ${nf(R.size)} XP`:'0 / 100 XP';$('xpR').textContent=`Niveau ${l+1} dans ${nf(cfg?R.base+R.size-R.xp:100)} XP`;$('xpB').style.width=f*100+'%';
}
function deplier(on){$('hero').classList.toggle('max',on);document.querySelector('main').inert=on;$('dep').textContent=on?'Replier':'Toute la route';document.body.style.overflow=on?'hidden':'';effacerZones();place(pos);cadrer();voir()}
$('dep').onclick=()=>deplier(!grand());$('scr').onscroll=voir;addEventListener('resize',()=>{if(!vol)place(pos)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&grand()&&!vol){deplier(false);$('dep').focus()}});
$('pile').onclick=e=>{if(cfg&&!vol&&e.target.closest?.('.tt'))return camper();const g=e.target.closest?.('.et.ok'),d=g&&cfg&&R.par[+g.dataset.j+mt*FIN];if(grand()&&d&&!vol){deplier(false);cur=d;view='jour';draw()}};

/* ---- affichage ---- */
const icon=(c,done)=>`<span class="ic" style="--c:${CAT[c][1]}"><svg viewBox="0 0 24 24">${done?'<path d="M5 12.5l5 5L19.5 7" stroke-width="3.4"/>':CAT[c][2]}</svg></span>`;
const rows=new Map();let tabJ='';
/* met le grimpeur de la route à la tenue enregistrée */
let mise='';
function habiller(){const o=tenueIci(cfg&&R?lieu(R.pos,R.haut).m:0),x=JSON.stringify(o);if(x===mise)return;mise=x;hik.querySelector('.b').innerHTML=Grimpeur.marche(o);if(Route.style(o.t,o.w,Camp.petit(o))){effacerZones();if(vuL!==null)voir()}}
let enRaz=false;
function draw(){
  if(!live&&!cfg)return;
  if(cfg)R=compute();habiller();if(!cfg?.raz)enRaz=false;else if(!enRaz){enRaz=true;vuL=null;chooser('')}const pk=!joue();document.body.classList.toggle('config',pk);scene();
  $('start').hidden=!pk;if(pk)config();$('nav').hidden=pk;for(const v of['jour','journal','succes','boutique','regles','niveau'])$('v-'+v).hidden=pk||v!==view;
  document.querySelectorAll('#nav button').forEach(b=>b.dataset.v===view?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(joue()&&cfg.rules.at(-1).rest.length>REPOS)return setRule({rest:cfg.rules.at(-1).rest.slice(0,REPOS)});
  steps();drawRest();offer();abri();$('bil').hidden=pk||view!=='jour'||!aLire();$('deja').hidden=!!cfg||!!moi;drawWhy();drawCarn();if(pk)return;if(!vol&&!enGr){enGr=1;setTimeout(()=>{enGr=0;promo()},700)}if(R.haut>=4*FIN&&!toitVu()&&!vol&&!enToit){enToit=1;setTimeout(()=>{enToit=0;if(!toitVu()&&!document.querySelector('dialog[open]'))toit()},900)}
  if(view==='jour')drawDay();if(view==='journal')drawLog();if(view==='succes')drawSuc();if(view==='boutique')drawBou();if($('dCa').open)drawCamp();$('boN').textContent=nf(solde());$('bourse').setAttribute('aria-label',`${pl(solde(),'pièce')}, ouvrir la boutique`);if(view==='niveau')drawNiv();if(view==='regles'){$('rMin').textContent=rule().min;$('rJok').textContent=rule().jok;drawVac()}pastille();
}
function drawDay(){
  if(cur>today)cur=today;if(cur<cfg.start)cur=cfg.start;
  const D=days[cur]||{},done=D.done||{},g=R.log[cur],isT=cur===today,y=R.log[add(today,-1)];
  $('date').textContent=isT?fmt(cur,{weekday:'long',day:'numeric',month:'long'}):cur===add(today,-1)?'Hier':fmt(cur,{weekday:'short',day:'numeric',month:'long'});
  $('prev').disabled=cur<=cfg.start;$('next').disabled=isT;
  const pass=!g.miss&&(g.need>0||g.n>0);$('gate').className=pass?'ok':'';
  $('pips').innerHTML=Array.from({length:Math.max(g.need,1)},(_,i)=>`<i class="${i<g.n?'on':''}"></i>`).join('');
  let t,s;
  if(pass){const so=isT&&g.pos%FIN===0&&g.pos;const pi=` et +${Boutique.GAINS.jour} pièces`;t=so?'Sommet atteint !':isT?`Jour ${g.pos} atteint`:'Journée validée';s=`${pl(g.n,'objectif')} ${g.n>1?'faits':'fait'}, +${g.gain} XP${g.st==='ok'?pi:''}.${isT?" Les objectifs en plus rapportent toujours de l'XP.":''}`;if(so)s=`${pl(g.n,'objectif')} ${g.n>1?'faits':'fait'}, +${g.gain} XP${pi}. ${engin(so,1)} : valide ta prochaine journée pour partir.`;else if(isT&&g.st==='ok'){const p=arrivee();if(p?.d)s+=` À ce rythme, tu arrives au sommet vers le ${quand(p.d)}.`}}
  else if(!g.need){t='Rien à valider';s='Aucun objectif prévu : tu restes où tu es.'}
  else if(isT){t=`Encore ${pl(g.miss,'objectif')} pour atteindre le jour\u00a0${g.av+1}`;s=g.off?'Joker posé : tu ne redescendras pas ce soir.':g.vac?`En vacances jusqu'au ${quand(vacance(cur).to,1)} : tu ne redescends pas. Si tu fais tes objectifs, tu montes quand même.`:g.doux?'Journée de reprise : tu ne redescendras pas ce soir. Fais ce que tu peux, en commençant par le plus facile.':g.rest?"Jour de repos : tu ne redescendras pas si tu t'arrêtes là.":g.free?'Premier jour : rien à perdre ce soir, prends tes marques.':g.av&&g.av%FIN===0&&R.haut===g.av?`Tu es au sommet. ${engin(g.av,1)} : valide ta journée pour partir.`:g.av>g.camp?`Sinon tu redescends ${camp(g.camp)} à minuit.`:`Tu es ${camp(g.camp)} : tu ne peux pas descendre plus bas.`}
  else{t=`${g.n} sur ${g.need} ${g.need>1?'objectifs':'objectif'}`;s=g.off?'Joker posé : tu es resté où tu étais.':g.vac?'En vacances : tu es resté où tu étais.':g.doux?'Journée de reprise : tu es resté où tu étais.':g.rest?'Jour de repos : tu es resté où tu étais.':g.free?'Premier jour : rien de perdu.':`${g.av>g.pos?`Tu es redescendu ${camp(g.pos)}.`:`Tu es resté ${camp(g.pos)}.`}`}
  if(!isT)s+=' Une journée passée ne se modifie plus.';
  if(isT&&y&&y.st==='miss'&&y.av>y.pos)s+=` Hier : ${y.n} sur ${y.need}, retour ${camp(y.pos)}.`;
  $('gT').textContent=t;$('gS').textContent=s;
  const doneOn={};for(const d in days)for(const q in days[d].done||{})doneOn[q]=d;
  const tous=quests.filter(q=>!add_(q)&&(done[q.id]||(active(q,cur)&&(sch(q,cur).once?(!doneOn[q.id]||doneOn[q.id]<cfg.start):sch(q,cur).days.includes(wd(cur))))));
  const mes=quests.filter(q=>add_(q)&&active(q,cur));
  const list=tous.filter(q=>!tabJ||q.cat===tabJ),foyer=document.activeElement?.closest?.('#tabs button')?.dataset.c;
  $('tabs').innerHTML=['',...Object.keys(CAT)].map(c=>{const l=tous.filter(q=>!c||q.cat===c);return onglet(c,c?CAT[c][0]:'Tout',c==='addict'?mes.length||'–':l.length?`${l.filter(q=>done[q.id]).length}/${l.length}`:'–',c===tabJ)}).join('');if(foyer!==undefined)$('tabs').querySelector(`[data-c="${foyer}"]`).focus();
  $('none').textContent=tabJ?`Aucun objectif « ${CAT[tabJ][0]} » ce jour-là. Crée le tien avec le bouton ci-dessous.`:"Aucun objectif prévu ce jour-là. Ajoutes-en un pour gagner de l'XP.";
  $('add').textContent=tabJ==='addict'?'Ajouter une addiction':'Ajouter un objectif';drawAdd(tabJ&&tabJ!=='addict'?[]:mes);
  $('none').hidden=!!list.length||tabJ==='addict';const ail=tabJ?[]:quests.filter(q=>!add_(q)&&active(q,cur)&&!sch(q,cur).once&&!planned(q,cur)&&!done[q.id]);$('ail').hidden=!ail.length;$('ail').textContent=ail.length>1?`${ail.length} autres objectifs sont prévus d'autres jours.`:"1 autre objectif est prévu un autre jour.";const keep=new Set(list.map(q=>q.id));
  for(const[id,r]of rows)if(!keep.has(id)){r.remove();rows.delete(id)}
  list.forEach((q,i)=>{
    let r=rows.get(q.id);
    if(!r){r=document.createElement('li');r.dataset.id=q.id;r.innerHTML=`<button class="ck"><span class="w"></span><span style="flex:1"><b></b><span class="sub mute"></span><span class="m" style="display:block"><i></i></span></span></button><button class="plus"></button><button class="chr"></button><button class="more"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg></button>`;rows.set(q.id,r)}
    const dn=done[q.id],c=(D.count||{})[q.id]||0,k=r.querySelector.bind(r);
    const sig=q.cat+!!dn;if(r.dataset.s!==sig){r.dataset.s=sig;k('.w').innerHTML=icon(q.cat,dn)}
    r.className=(dn?'done':'')+(isT?'':' passe');k('.ck').setAttribute('aria-disabled',!isT);k('.ck').id='ck-'+q.id;k('.ck').setAttribute('aria-pressed',!!dn);k('b').textContent=q.name;
    k('.sub').innerHTML=`<span class="xpv">+${Number(dn?dn.xp:q.xp)} XP</span>${q.goal?` · ${dn?q.goal:c} / ${Number(q.goal)} ${esc(q.unit||'')}`:duree(q)?` · ${fmtD(duree(q))}`:''}${!q.goal&&sch(q,cur).once?' · une seule fois':''}`;
    k('.m').hidden=!q.goal||!!dn;k('.m i').style.width=q.goal?Math.min(100,c/q.goal*100)+'%':0;
    k('.plus').hidden=!q.goal||!!dn||!isT;k('.plus').textContent='+'+(q.step||1);k('.plus').setAttribute('aria-label',`Ajouter ${q.step||1} à ${q.name}`);k('.more').setAttribute('aria-label','Modifier '+q.name);ligneC(r,q,dn);
    if($('list').children[i]!==r)$('list').insertBefore(r,$('list').children[i]||null);
  });
  const used=Object.keys(days).filter(d=>d>=cfg.start&&d.slice(0,7)===cur.slice(0,7)&&days[d].off).length,left=Math.max(0,g.r.jok-used);
  $('joker').hidden=!isT||!g.off&&(pass||g.free||!g.need);$('joker').disabled=!g.off&&!left;$('joker').textContent=g.off?'Retirer le joker':left?`Poser un joker (reste ${left})`:'Plus de joker ce mois-ci';
}
function drawAdd(l){ /* une carte par addiction, avec son compteur à elle */
  const isT=cur===today;$('adds').hidden=!l.length&&tabJ!=='addict';
  $('addL').innerHTML=l.map(q=>{
    const e=R.tenir[q.id],k=!!days[cur]?.count?.[q.id],reste=q.goal-e.s%q.goal,b=`+${BONUS[q.goal]} XP`;
    const p=!isT?(k?'Tu as craqué ce jour-là.':`Journée tenue, +${q.xp} XP.`):k?'Tu as craqué aujourd\'hui. Nouveau départ dès demain.':!e.s?'Journée en cours : elle se valide toute seule à minuit.':reste===q.goal?`Bonus de ${b} gagné ! Le prochain dans ${pl(reste,'jour')}.`:`Encore ${pl(reste,'jour')} avant ton bonus de ${b}.`;
    return`<li class="${k?'non':''}">${icon('addict')}<div><b>${esc(q.name)}</b>${isT?`<p class="cpt"><strong class="num">${nf(e.s)}</strong> ${e.s>1?'jours tenus':'jour tenu'}${e.rec>e.s?`<span class="mute"> · record ${nf(e.rec)}</span>`:''}</p>${q.cout?`<p class="eco"><b class="num">${euros(e.jours*q.cout)}</b> économisés${offrir(e.jours*q.cout)?`, de quoi t'offrir ${offrir(e.jours*q.cout)}`:''}</p>`:''}<span class="m" aria-hidden="true"><i style="width:${k?0:e.s&&reste===q.goal?100:(e.s%q.goal)/q.goal*100}%"></i></span>`:''}<p class="mute">${p}</p>${isT&&!k?`<button class="go" data-n="${q.id}">${enCours()?.id===q.id?'Reprendre ma pause':"J'ai envie de craquer"}</button>`:''}${k&&!isT?'':`<button class="alt" data-k="${q.id}">${k?"Annuler, j'ai tenu":isT?"J'ai craqué":"J'ai craqué ce jour-là"}</button>`}</div><button class="more" data-e="${q.id}" aria-label="Modifier ${esc(q.name)}"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg></button></li>`}).join('');
  $('addV').hidden=!!l.length;
}
let craque=null;
function craquer(q,d,oui){const D={...days[d],count:{...days[d]?.count}};if(oui)D.count[q.id]=1;else delete D.count[q.id];setDay(d,D)}
$('addL').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=quests.find(x=>x.id===(b.dataset.k||b.dataset.e||b.dataset.n));if(b.dataset.n)return tenir(q);if(b.dataset.e)return edit(q);
  if(days[cur]?.count?.[q.id]){if(cur<today)return;craquer(q,cur,false);return toast('Compteur rétabli')}
  craque=[q,cur];$('crP').textContent=`Ça arrive, et le noter est déjà un bon réflexe. Le compteur « ${q.name} » repart à 0${cur===today?'':' à partir de ce jour-là'}. ${cur===today?'Tu gardes ton XP, ton record et ta place sur la route.':"L'XP gagnée ce jour-là et le bonus lié sont recalculés. Ta place sur la route ne bouge pas."}`;$('dCr').showModal()};
$('crN').onclick=()=>$('dCr').close();$('crO').onclick=()=>{$('dCr').close();const[q,d]=craque;craquer(q,d,true);toast('Compteur remis à 0',()=>craquer(q,d,false))};
/* ---- « J'ai envie de craquer » : dix minutes à laisser passer. L'heure de départ est gardée sur l'appareil, pour que la pause continue même téléphone verrouillé ---- */
const ENV='ascension.envie',PAUSE=10*60,ASSEZ=3*60,enCours=()=>{try{const x=JSON.parse(localStorage.getItem(ENV));return x&&Date.now()-x.t<12*36e5&&x.t<=Date.now()?x:null}catch{return null}},noterEnv=x=>{try{x?localStorage.setItem(ENV,JSON.stringify(x)):localStorage.removeItem(ENV)}catch{}};
const IDEES=["Une envie monte, atteint un sommet, puis redescend. Laisse-la passer.","Bois un grand verre d'eau, lentement.","Change de pièce, ou sors prendre l'air deux minutes.","Pose ton téléphone juste après, loin de toi.","Pense à comment tu te sentiras demain matin si tu tiens.","Appelle ou écris à quelqu'un, même pour parler d'autre chose.","Occupe tes mains : range, dessine, fais la vaisselle.","Fais dix pompes ou dix squats, doucement.","Rappelle-toi pourquoi tu as commencé.","Tu n'as pas à tenir toute la vie. Juste ces quelques minutes."];
let envQ=null,envT=0,envH=0;
function tenir(q){
  if(!q||!ok())return;const x=enCours();envQ=q;envT=x?.id===q.id?x.t:Date.now();if(x?.id!==q.id)noterEnv({id:q.id,t:envT});
  $('enD').open=false;$('dEn').className='';$('enC').style.animationDelay=`-${(Date.now()-envT)/1000%10}s`;const e=R.tenir[q.id],r=q.goal-e.s%q.goal;
  $('enP').textContent=e.s?`${q.name} : tu tiens depuis ${pl(e.s,'jour')}. Encore ${pl(r,'jour')} avant ton bonus de +${BONUS[q.goal]} XP.`:`${q.name} : c'est ta première journée. Tiens jusqu'à minuit et elle est gagnée.`;
  if(q.cout&&e.jours)$('enP').textContent+=` Tu as déjà économisé ${euros(e.jours*q.cout)}.`;
  $('dEn').showModal();$('dEn').scrollTop=0;clearInterval(envH);envH=setInterval(battre,250);battre();drawDay();
}
function battre(){
  const s=(Date.now()-envT)/1000,reste=Math.max(0,Math.ceil(PAUSE-s));if(s>=PAUSE)return gagner();
  $('enB').textContent=s%10<4?'Inspire':'Expire';$('enT').textContent=`${Math.floor(reste/60)}:${p2(reste%60)}`;$('enA').style.strokeDashoffset=100*s/PAUSE;
  const i=IDEES[Math.floor(s/30)%IDEES.length];if($('enI').textContent!==i)$('enI').textContent=i;
}
function gagner(){
  clearInterval(envH);if(!envQ)return;const q=envQ,d=iso(new Date(envT))>=cfg.start&&iso(new Date(envT))<=today?iso(new Date(envT)):today,av=solde(),D={...days[d],count:{...days[d]?.count}};envQ=null;noterEnv(null);
  D.count[env(q)]=(D.count[env(q)]||0)+1;setDay(d,D);const g=solde()-av;navigator.vibrate?.(200);
  $('dEn').className='fini';$('enT').textContent='Tu as tenu !';$('enB').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l5 5L19.500 7"/></svg>';$('enA').style.strokeDashoffset=0;
  $('enI').textContent=`${R.envies>1?`C'est la ${R.envies}e envie que tu laisses passer.`:'Ta première envie laissée passer.'}${g?` +${g} pièces.`:''}`;$('enO').textContent='Fermer';$('enO').focus();
}
$('enO').onclick=()=>{if(!envQ)return $('dEn').close();if((Date.now()-envT)/1000>=ASSEZ)return gagner();envQ=null;noterEnv(null);$('dEn').close();toast('Tant mieux. Reviens quand tu veux.')};
$('enK').onclick=()=>{const q=envQ;envQ=null;noterEnv(null);$('dEn').close();cur=today;draw();$('addL').querySelector(`[data-k="${q.id}"]`)?.click()};
$('dEn').onclose=()=>{clearInterval(envH);$('enO').textContent='Ça va mieux';if(view==='jour')drawDay()};

/* ---- le bilan de la semaine, du lundi au dimanche : proposé du dimanche soir au mercredi, et toujours accessible depuis le journal ---- */
const BIL='ascension.bilan',lundi=d=>add(d,-wd(d)),joues=l=>[0,1,2,3,4,5,6].map(i=>add(l,i)).filter(d=>R.log[d]);
function aLire(){const l=wd(today)===6&&new Date().getHours()>=17?lundi(today):wd(today)<3?add(lundi(today),-7):'';let v='';try{v=localStorage.getItem(BIL)||''}catch{}return l&&l>v&&joues(l).length>=3?l:''}
let semL='';
/* les raisons données pour les journées ratées entre deux dates, de la plus fréquente à la moins fréquente */
const causes=(a,b)=>{const n={};for(let d=a;d<=b;d=add(d,1)){const w=days[d]?.w;if(w&&w!=='x'&&R.log[d]?.st==='miss')n[w]=(n[w]||0)+1}return Object.entries(n).sort((x,y)=>y[1]-x[1])};
function semaine(l){
  const j=joues(l),S={j,ok:0,xp:0,cat:{},obj:[],env:0,add:[],why:causes(l,add(l,6))};
  for(const d of j){const g=R.log[d],D=days[d]||{};if(g.st==='ok')S.ok++;S.xp+=g.gain+g.bon;for(const e of Object.values(D.done||{}))S.cat[e.c]=(S.cat[e.c]||0)+1;for(const i in D.count||{})if(i.startsWith('env-'))S.env+=D.count[i]}
  for(const q of quests){
    if(add_(q)){const a=j.filter(d=>active(q,d)&&d<today);if(a.length)S.add.push({q,n:a.length,k:a.filter(d=>days[d]?.count?.[q.id]).length});continue}
    const f=d=>!!days[d]?.done?.[q.id],p=j.filter(d=>f(d)||planned(q,d)&&d<today&&!R.log[d].rest&&!R.log[d].off&&!R.log[d].vac);if(p.length)S.obj.push({q,p:p.length,f:p.filter(f).length})}
  return S;
}
/* ce qu'on peut proposer pour un objectif souvent raté : baisser la quantité, ou enlever le jour où il ne passe jamais */
function alleger(q){
  const m=duree(q);if(m>=10){const n=Math.max(5,Math.round(m*.7/5)*5),g=devine(q.name);if(n<m)return{t:`Passer à ${fmtD(n,1)}`,q:{...q,name:g&&g.m===m?q.name.replace(g.s,fmtD(n,1)):q.name,temps:n}}}
  if(q.goal>1){const x=q.goal*.7,n=Math.max(1,x>=50?Math.round(x/10)*10:x>=10?Math.round(x/5)*5:Math.floor(x));if(n<q.goal)return{t:`Passer à ${nf(n)} ${q.unit||''}`.trim(),q:{...q,goal:n,step:Math.min(q.step||1,n)}}}
  const s=sch(q,today);if(s.once||s.days.length<2)return null;
  const c=s.days.map(i=>{let n=0,r=0;for(let k=1;k<=28;k++){const d=add(today,-k);if(wd(d)===i&&R.log[d]&&planned(q,d)&&!R.log[d].rest&&!R.log[d].off&&!R.log[d].vac){n++;if(!days[d]?.done?.[q.id])r++}}return{i,n,r}}).filter(x=>x.n>=2&&x.r/x.n>=.75).sort((a,b)=>b.r-a.r);
  for(const{i}of c){const n={...q,sched:[...q.sched.filter(x=>x.from<today),{from:today,days:s.days.filter(x=>x!==i)}]};if(!sousMin(quests,quests.map(x=>x.id===q.id?n:x)))return{t:`Ne plus le prévoir le ${WN[i]}`,q:n}}
  return null;
}
let prop=null;
function drawBil(fait=''){
  const l=semL,S=semaine(l),P=joues(add(l,-7)).length>2?semaine(add(l,-7)):null,fin=add(l,6),J=o=>fmt(o,{day:'numeric',month:'long'}),a=R.log[S.j[0]],z=R.log[S.j.at(-1)],enC=S.j.includes(today)&&z.st!=='ok';
  $('biD').textContent=`Du ${l.slice(0,7)===fin.slice(0,7)?+l.slice(8):J(l)} au ${J(fin)}`;$('biA').disabled=l<=lundi(cfg.start);$('biZ').disabled=l>=lundi(today);
  $('biT').textContent=S.ok>=7?'Semaine parfaite !':S.ok>=5?'Belle semaine !':S.ok>=3?'Tu avances bien':S.ok?`${pl(S.ok,'jour')} ${S.ok>1?'réussis':'réussi'}, c'est déjà ça`:enC&&S.j.length<3?'La semaine commence':'Semaine difficile, on repart';
  $('biJ').innerHTML=WK.map((w,i)=>{const d=add(l,i),g=R.log[d],s=!g?'':g.st==='ok'?'ok':d===today?'now':g.st==='miss'?'miss':'free';return`<li class="${s}" aria-label="${WN[i]} : ${{ok:'réussi',miss:'raté',free:g?.off?'joker':g?.vac?'vacances':g?.doux?'reprise':g?.rest?'repos':'sans risque',now:'en cours'}[s]||'non joué'}"><span>${w}</span><i>${s==='ok'?'<svg viewBox="0 0 24 24"><path d="M5 12.500l5 5L19.500 7"/></svg>':s==='miss'?'<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>':''}</i></li>`}).join('');
  const dx=P?S.xp-P.xp:0;
  $('biS').innerHTML=[[`${S.ok} / ${S.j.length}`,S.j.length>1?'jours réussis':'jour réussi'],[nf(S.xp),`XP${P&&!enC?`, ${dx>=0?`${nf(dx)} de plus`:`${nf(-dx)} de moins`} que la semaine d'avant`:''}`],[`${a.av} → ${z.pos}`,'ta place sur la route, en jours']].map(([n,t])=>`<div><b class="num">${n}</b><span class="mute">${t}</span></div>`).join('');
  const vit=S.obj.filter(o=>quests.some(q=>q.id===o.q.id&&active(q,today))),top=Object.entries(S.cat).sort((x,y)=>y[1]-x[1])[0],best=S.obj.filter(o=>o.p>1&&o.f===o.p).sort((x,y)=>y.p-x.p)[0],pire=vit.filter(o=>o.p-o.f>=2&&o.f/o.p<=.75).sort((x,y)=>x.f/x.p-y.f/y.p||y.p-x.p)[0];
  const li=(c,t,s)=>`<li>${icon(c)}<div><b>${t}</b><p class="mute">${s}</p></div></li>`;let h='';
  if(top)h+=li(top[0],`Ton domaine fort : ${CAT[top[0]][0].toLowerCase()}`,`${pl(top[1],'objectif')} ${top[1]>1?'faits':'fait'} dans la semaine.`);
  if(best)h+=li(best.q.cat,`${esc(best.q.name)}`,`Jamais raté : ${best.f} fois sur ${best.p}.`);
  for(const x of S.add)h+=li('addict',esc(x.q.name),(x.k?`${pl(x.n-x.k,'jour')} ${x.n-x.k>1?'tenus':'tenu'} sur ${x.n}. Le compteur est reparti, c'est ce qui compte.`:`${pl(x.n,'jour')} ${x.n>1?'tenus':'tenu'} sur ${x.n}.`)+(x.q.cout&&x.n>x.k?` ${euros((x.n-x.k)*x.q.cout)} économisés.`:''));
  if(S.env)h+=li('addict',`${pl(S.env,'envie')} ${S.env>1?'passées':'passée'}`,'Chaque envie que tu laisses passer rend la suivante plus facile.');
  if(S.why.length){const[w,n]=S.why[0],m=causes(add(l,-21),add(l,6)).find(x=>x[0]===w)[1];
    h+=`<li><span class="ic" style="--c:#6d5170"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.500 9.300a2.600 2.600 0 1 1 3.600 2.400c-.8.400-1.100.900-1.100 1.800M12 16.800v.2"/></svg></span><div><b>Ce qui a coincé : ${POURQUOI.find(x=>x[0]===w)[1].toLowerCase()}</b><p class="mute">${n} fois cette semaine${m>n?`, ${m} fois en 4 semaines`:''}. ${CONSEIL[w]}</p></div></li>`}
  $('biL').innerHTML=h;prop=null;$('biR').hidden=!pire&&!fait;
  if(fait)$('biR').innerHTML=`<h3>C'est noté</h3><p>${fait}</p>`;
  else if(pire){prop=alleger(pire.q);$('biR').innerHTML=`<h3>À revoir : ${esc(pire.q.name)}</h3><p>Fait ${pire.f} fois sur ${pire.p}. ${pire.f/pire.p>=.5?"Tu y es presque. S'il y a un jour où ça coince, autant l'enlever.":"Mieux vaut un objectif plus léger que tu tiens qu'un gros que tu rates."}</p><div class="acts">${prop?`<button class="go" data-o="1">${esc(prop.t)}</button>`:''}<button class="alt" data-m="${pire.q.id}">Le modifier</button></div>`}
  const r=10-R.pos%10,cp=R.pos+r,pv=arrivee();$('biF').textContent=l<lundi(today)&&wd(today)>2?'':`La suite : encore ${pl(r,'jour')} ${r>1?'réussis':'réussi'} avant ${cp%FIN?`le camp ${cp}`:'le sommet'}.${pv?.d?` À ce rythme, tu arrives au sommet vers le ${quand(pv.d)}.`:''}`;
}
function bilan(l){if(!joue())return;semL=l||(wd(today)||!joues(add(lundi(today),-7)).length?lundi(today):add(lundi(today),-7));if(l)try{localStorage.setItem(BIL,l)}catch{}$('dBi').showModal();$('dBi').scrollTop=0;drawBil();$('bil').hidden=true;abri()}
$('biA').onclick=()=>{semL=add(semL,-7);drawBil()};$('biZ').onclick=()=>{semL=add(semL,7);drawBil()};$('biX').onclick=()=>$('dBi').close();$('biO').onclick=()=>bilan(aLire());$('biV').onclick=()=>bilan();
$('biR').onclick=e=>{const b=e.target.closest('button');if(!b||!ok())return;if(b.dataset.m){$('dBi').close();return edit(quests.find(q=>q.id===b.dataset.m))}
  const{q,t}=prop;quests=quests.map(x=>x.id===q.id?q:x);save();draw();drawBil(`${esc(q.name)} : ${esc(t[0].toLowerCase()+t.slice(1))}, à partir d'aujourd'hui.`)};
/* ---- le chrono : l'heure de départ est gardée sur l'appareil, il continue donc téléphone verrouillé ou jeu fermé.
   ascension.chrono = {id, d : jour, fin : durée en ms, acc : temps déjà fait avant la dernière reprise, t0 : heure de la reprise, 0 en pause} ---- */
const CHR='ascension.chrono',lireC=()=>{try{const x=JSON.parse(localStorage.getItem(CHR));return x&&x.id&&isDay(x.d)&&x.fin>0?x:null}catch{return null}},ecrireC=x=>{try{x?localStorage.setItem(CHR,JSON.stringify(x)):localStorage.removeItem(CHR)}catch{}};
const fait=C=>Math.max(0,C.acc+(C.t0?Date.now()-C.t0:0)),reste=C=>Math.max(0,C.fin-fait(C)),mmss=ms=>{const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return`${h?h+':'+p2(m):m}:${p2(s%60)}`};
const LECT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600l10.800-6.800z"/></svg>',PAUSEI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.400v14H7zM13.600 5H17v14h-3.400z"/></svg>';
let chH=0,ac=null,wl=null;
/* le son de fin n'est permis qu'après un appui : on prépare donc le son au lancement */
const son=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}};
const ding=()=>{if(!ac||document.hidden)return;try{const t=ac.currentTime;[[784,0],[988,.16],[1319,.32]].forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.22,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.7);o.connect(g).connect(ac.destination);o.start(t+d);o.stop(t+d+.75)})}catch{}};
/* l'écran reste allumé tant que le chrono est ouvert et tourne */
const eveil=on=>{if(on&&!wl&&navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').then(x=>{wl=x;x.onrelease=()=>{wl=null}},()=>{});if(!on&&wl){wl.release().catch(()=>{});wl=null}};
function ligneC(r,q,dn){
  const C=lireC(),on=!!C&&C.id===q.id,m=duree(q),b=r.querySelector('.chr'),k=r.querySelector.bind(r);
  b.hidden=!m||!!dn||(on?cur!==C.d:cur!==today);if(b.hidden)return;
  if(on){const x=reste(C);b.className='chr on';b.innerHTML=(C.t0?'':PAUSEI)+`<span class="num">${mmss(x)}</span>`;b.setAttribute('aria-label',`Chrono ${C.t0?'en cours':'en pause'}, ${mmss(x)} restantes : ${q.name}`);k('.m').hidden=false;k('.m i').style.width=(1-x/C.fin)*100+'%'}
  else{b.className='chr';b.innerHTML=LECT;b.setAttribute('aria-label',`Lancer le chrono de ${fmtD(m)} : ${q.name}`)}
}
function veille(){clearInterval(chH);chH=0;const C=lireC();if(C&&C.t0)chH=setInterval(battreC,500);battreC()}
function battreC(){
  const C=lireC(),q=C&&quests.find(x=>x.id===C.id);
  if(C&&(!cfg||!q||!duree(q)||days[C.d]?.done?.[q.id])){ecrireC(null);clearInterval(chH);chH=0;if($('dCh').open&&!$('dCh').classList.contains('fini'))$('dCh').close();return}
  if(!C)return;if(!reste(C))return terminer(C,q);
  const r=rows.get(q.id);if(r&&view==='jour')ligneC(r,q,days[cur]?.done?.[q.id]);
  if($('dCh').open){const x=reste(C);$('dCh').className=C.t0?'':'pause';$('chN').textContent=q.name;$('chC').textContent=CAT[q.cat][0];$('chT').textContent=mmss(x);$('chS').textContent=`sur ${fmtD(duree(q))}`;$('chA').style.strokeDashoffset=100*x/C.fin;
    $('chP').textContent=C.t0?'Pause':'Reprendre';$('chI').textContent=C.t0?'Tu peux verrouiller ton téléphone : le chrono continue.':'En pause.'}
}
function terminer(C,q){
  ecrireC(null);clearInterval(chH);chH=0;eveil(false);const ouvert=$('dCh').open;
  if(C.d>=cfg.start&&C.d<=today&&!days[C.d]?.done?.[q.id])mark(q,undefined,C.d);
  ding();navigator.vibrate?.([200,100,200]);
  if(ouvert){$('dCh').className='fini';$('chT').textContent='Terminé !';$('chS').textContent=fmtD(C.fin/6e4);$('chA').style.strokeDashoffset=0;$('chI').textContent=`« ${q.name} » est validé : +${q.xp} XP.`;$('chP').textContent='Fermer';$('chX').hidden=$('chZ').hidden=true;$('chP').focus()}
  else toast(`Chrono fini : « ${q.name} » est validé`);
}
function chrono(q){
  if(!ok())return;son();let C=lireC();
  if(C&&C.id!==q.id){const o=quests.find(x=>x.id===C.id);if(o){toast(`Un chrono tourne déjà : « ${o.name} »`);return ouvrirC()}C=null}
  if(!C)ecrireC({id:q.id,d:today,fin:duree(q)*6e4,acc:0,t0:Date.now()});ouvrirC();
}
function ouvrirC(){$('dCh').className='';$('chX').hidden=$('chZ').hidden=false;$('dCh').showModal();veille();eveil(!!lireC()?.t0)}
$('chP').onclick=()=>{const C=lireC();if(!C)return $('dCh').close();son();ecrireC(C.t0?{...C,acc:fait(C),t0:0}:{...C,t0:Date.now()});eveil(!C.t0);veille()};
$('chX').onclick=()=>$('dCh').close();
$('chZ').onclick=()=>{const C=lireC();ecrireC(null);$('dCh').close();veille();drawDay();if(C)toast('Chrono arrêté',()=>{ecrireC({...C,acc:fait(C),t0:C.t0?Date.now():0});veille();drawDay()})};
$('dCh').onclose=()=>{eveil(false);if(view==='jour')drawDay()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){battreC();if($('dCh').open&&lireC()?.t0)eveil(true)}});
/* ---- le petit tour, juste après la configuration (nouvelle partie ou remise à zéro), et depuis les règles.
   Mettre ascension.tuto à « non » empêche seulement le tour automatique (utile pour les tests). ---- */
const autoTour=()=>{try{return localStorage.getItem('ascension.tuto')!=='non'}catch{return true}};
const TOUR=[
 ['#hero','Ta route',()=>"Chaque journée réussie te fait monter d'une étape. Un camp t'attend tous les 10 jours : si tu rates une journée, tu y redescends."],
 ['#gate','Ta journée',()=>"Ici, ce qu'il te reste à faire pour avancer aujourd'hui. Le premier jour, tu ne risques rien."],
 ['#list li','Tes objectifs',()=>`Touche un objectif pour le cocher et gagner de l'XP.${document.querySelector('#list .chr:not([hidden])')?' Le bouton ▶ lance un chrono.':''} Les trois points servent à le modifier.`],
 ['#adds','Ce que tu arrêtes',()=>"Le compteur avance tout seul chaque jour où tu tiens. Si l'envie monte, touche « J'ai envie de craquer »."],
 ['#bourse','Tes pièces',()=>'Tu en gagnes en jouant. Dépense-les dans la boutique pour habiller ton grimpeur.'],
 ['#camp','Ton camp',()=>"Installe ton abri et décore-le : il t'attend à chaque camp de la route."],
 ['#nav','Le menu',()=>'Journal : ton calendrier et ton bilan de la semaine. Succès : tes médailles. Règles : ton grimpeur, tes jours de repos et ta sauvegarde. Ce petit tour se revoit dans Règles.']];
let tour=[],tN=0;
const vu_=e=>!!e&&e.getClientRects().length>0&&!e.closest('[hidden]');
function tuto(){
  if(!joue()||document.querySelector('dialog[open]'))return;
  if(grand())deplier(false);view='jour';cur=today;tabJ='';draw();
  tour=TOUR.filter(([s])=>vu_(document.querySelector(s)));tN=0;if(!tour.length)return;
  $('dTu').showModal();etapeTu();
}
function etapeTu(){
  const[s,t,p]=tour[tN],e=document.querySelector(s);
  $('tuN').innerHTML=tour.map((_,i)=>`<i class="${i===tN?'on':''}"></i>`).join('');$('tuN').setAttribute('aria-label',`Étape ${tN+1} sur ${tour.length}`);
  $('tuT').textContent=t;$('tuP').textContent=p();$('tuS').textContent=tN===tour.length-1?"C'est parti !":'Suivant';$('tuX').hidden=tN===tour.length-1;
  if(e.closest('#hero'))scrollTo({top:0});else if(!e.closest('nav')||innerWidth>=900)e.scrollIntoView({block:'center'});
  requestAnimationFrame(()=>requestAnimationFrame(placerTu));$('tuS').focus({preventScroll:true});
}
/* la zone éclairée suit la cible, la bulle se met dessous, dessus ou à côté, là où il y a la place */
function placerTu(){
  if(!$('dTu').open)return;const e=document.querySelector(tour[tN][0]);if(!e)return;
  const r=e.getBoundingClientRect(),W=innerWidth,H=innerHeight,m=6,x=Math.max(4,r.left-m),y=Math.max(4,r.top-m),x2=Math.min(W-4,r.right+m),y2=Math.min(H-4,r.bottom+m),f=$('tuF'),b=$('tuB');
  f.style.cssText=`left:${x}px;top:${y}px;width:${x2-x}px;height:${y2-y}px;border-radius:${Math.min(18,(y2-y)/2)}px`;
  const bw=b.offsetWidth,bh=b.offsetHeight,g=14,mil=(a,v,c)=>Math.max(a,Math.min(c,v));let L=mil(12,(x+x2)/2-bw/2,W-bw-12),T;
  if(H-y2>=bh+g+8)T=y2+g;else if(y>=bh+g+8)T=y-g-bh;
  else if(W-x2>=bw+g+8){L=x2+g;T=mil(12,(y+y2)/2-bh/2,H-bh-12)}else if(x>=bw+g+8){L=x-g-bw;T=mil(12,(y+y2)/2-bh/2,H-bh-12)}
  else T=mil(12,y2-bh-16,H-bh-12);
  b.style.left=L+'px';b.style.top=T+'px';
}
$('tuS').onclick=()=>{if(++tN>=tour.length)return $('dTu').close();etapeTu()};$('tuX').onclick=()=>$('dTu').close();
$('dTu').onkeydown=e=>{if(e.key==='ArrowRight')$('tuS').click();if(e.key==='ArrowLeft'&&tN){tN--;etapeTu()}};
$('dTu').onclose=()=>{scrollTo({top:0});document.querySelector('main').scrollTop=0};
addEventListener('resize',()=>{if($('dTu').open)placerTu()});
$('tuR').onclick=()=>tuto();
function drawLog(){
  $('stats').innerHTML=[[R.run,R.run>1?"jours d'affilée":"jour d'affilée"],[R.rec,'record de série'],[R.valid,R.valid>1?'jours validés':'jour validé'],[R.haut,'jour le plus haut']].map(([n,t])=>`<div><b class="num">${nf(n)}</b><span class="mute">${t}</span></div>`).join('');
  $('toV').hidden=R.haut<4*FIN;const p=arrivee(),fin=(Math.floor(R.pos/FIN)+1)*FIN,rs=fin-R.pos;$('pv').hidden=false;
  $('pv').innerHTML=p?.d?`<b>Sommet prévu vers le ${quand(p.d)}</b><p class="mute">Encore ${pl(rs,'journée')} ${rs>1?'réussies':'réussie'}. C'est ton rythme ${p.W>=28?'des 4 dernières semaines':'depuis le début'}, descentes comprises.</p>`:`<b>Ton arrivée au sommet</b><p class="mute">${p?'Valide quelques journées de suite et tu verras ici quand tu arriveras au sommet.':'Après une semaine de jeu, tu verras ici quand tu arriveras au sommet.'}</p>`;
  if(month<cfg.start.slice(0,7))month=cfg.start.slice(0,7);
  $('mT').textContent=fmt(month+'-01',{month:'long',year:'numeric'});$('mP').disabled=month<=cfg.start.slice(0,7);$('mN').disabled=month>=today.slice(0,7);
  let h=WK.map((w,i)=>`<span aria-label="${WN[i]}">${w}</span>`).join('');const a=month+'-01';for(let i=0;i<wd(a);i++)h+='<i></i>';
  const sum={};
  for(let d=a;d.slice(0,7)===month;d=add(d,1)){const g=R.log[d],v=g?g.gain+g.bon:0,txt=!g?'':g.off?'joker':v?'+'+v:g.vac?'pause':g.doux?'reprise':g.rest?'repos':'0';
    const va=!g&&d>today&&vacance(d);h+=`<button ${g?'':'disabled'} data-d="${d}" class="num ${g?g.st:''} ${d===today?'now':''} ${va?'vac':''}" aria-label="${fmt(d,{day:'numeric',month:'long'})}${g?`, ${g.n} sur ${g.need}, ${v} XP`:va?', en vacances':''}">${+d.slice(8)}<small>${txt||(va?'pause':'&nbsp;')}</small></button>`;
    if(g)for(const e of Object.values((days[d]||{}).done||{}))sum[e.c]=(sum[e.c]||0)+e.xp;if(g&&g.bon)sum.addict=(sum.addict||0)+g.bon}
  $('cal').innerHTML=h;const mx=Math.max(1,...Object.values(sum));
  $('cats').innerHTML=Object.keys(CAT).filter(c=>c!=='addict'||quests.some(add_)).map(c=>`<div style="--c:${CAT[c][1]}"><span>${CAT[c][0]}</span><i style="width:${(sum[c]||0)/mx*100}%"></i><span class="num">${nf(sum[c]||0)} XP</span></div>`).join('');
}
/* ---- succès : tout est recalculé à partir du journal, rien n'est enregistré à part ----
   Un succès a un ou plusieurs niveaux (paliers). Pour en ajouter un, ajouter une ligne dans succes(). */
const METAL=[['Bronze','#b8713a'],['Argent','#a9b6c6'],['Or','#f5b916'],['Émeraude','#1fa971'],['Saphir','#2f72e0'],['Rubis','#d8324a'],['Améthyste','#8b55d6'],['Diamant','#45c4dd']];
function succes(){
  const n={corps:0,projet:0,esprit:0,vie:0},S={tous:0,best:0,charge:0,quatre:0,plein:0,retour:0,epique:0,week:0,sem:0};let r=0,rate=false;const sem={};
  for(const d in R.log){const g=R.log[d],D=(days[d]||{}).done||{},c=new Set();let nb=0;for(const i in D){n[D[i].c]=(n[D[i].c]||0)+1;S.tous++;nb++;c.add(D[i].c);if(D[i].xp>=80)S.epique++}
    S.best=Math.max(S.best,g.gain);S.charge=Math.max(S.charge,nb);if(c.size>=4)S.quatre++;const p=quests.filter(q=>planned(q,d));if(p.length>=3&&p.every(q=>D[q.id]))S.plein++;
    if(g.st==='ok'){if(++r===3&&rate){S.retour++;rate=false}if(wd(d)>4)S.week++;const k=add(d,-wd(d));if((sem[k]=(sem[k]||0)+1)===7)S.sem++}else if(g.st==='miss'){r=0;rate=true}}
  const h=R.haut,decors=Math.min(Math.ceil((h+1)/30),4*Math.max(1,Math.ceil(h/FIN))),T=Object.values(R.tenir),som=k=>T.reduce((a,e)=>a+e[k],0);
  /* m : plusieurs paliers ; u : un seul. quoi(n) dit ce qu'il faut faire pour le palier n */
  const b=(id,nom,quoi,a,pal,img,fond,x={})=>{const niv=pal.filter(p=>a>=p).length,max=niv===pal.length;return{id,nom,quoi,a,pal,niv,max,but:pal[Math.min(niv,pal.length-1)],img,fond,ok:niv>0,...x}};
  const u=(id,nom,quoi,a,but,img,fond)=>b(id,nom,()=>quoi,a,[but],img,fond,{seul:true});
  /* ces succès restent secrets tant qu'on n'a pas atteint le sommet d'avant (premier envol), puis la montagne dont ils parlent */
  const c=(k,id,nom,quoi,but,img,fond)=>{const cache=k===1?h<FIN:h<=(k-1)*FIN;return{...u(id,cache?'Succès secret':nom,cache?'À découvrir plus haut':quoi,h,but,cache?'mystere':img,fond),cache}};
  const fois=(x,n)=>n>1?`${x}, ${n} fois`:x,OBJ=[10,25,50,100,250,500,1000];
  return[
   ['La route',[
    b('jour','Grimpeur',n=>`Atteindre le jour ${n}`,h,[1,10,25,50,75,100,120,150,200,250,300,400,480,600,720,840,1000],'pitonN','#8fb9e0',{flou:FIN}),
    b('camp','Campeur',n=>n>1?`Atteindre ${n} camps`:'Atteindre ton premier camp',Math.floor(h/10),[1,3,6,9,12,20,30,48],'tente','#5fae7a',{flou:12}),
    b('decor','Explorateur',n=>`Découvrir ${n} décors`,decors,[2,3,4,6,8,12,16],'cerf','#a9d8a0',{flou:4}),
    u('r120','Au sommet','Atteindre le sommet, au jour 120',h,120,'sommet','#5a9ade'),
    c(1,'r121','Premier envol',"S'envoler vers une nouvelle montagne",121,'voile','#8fc4ee'),c(2,'r240','Roi de la jungle','Atteindre le sommet de la jungle',240,'temple','#7cc9a5'),c(3,'r360','Maître du désert','Atteindre le sommet du désert',360,'pyramide','#f0926a'),c(4,'r480','Le Toit du monde','Gravir les 4 montagnes, jusqu\'au sommet du volcan',480,'cone','#f2b08c'),
    c(5,'r600','Au-dessus des nuages','Atteindre la cité céleste, au jour 600',600,'chateau','#e6dcf5'),c(6,'r720','Dans les étoiles',"Atteindre le bord de l'espace, au jour 720",720,'fusee','#3f4596'),c(7,'r840','Nouvelle galaxie','Passer le premier portail, au jour 840',840,'portailE','#2a1660')]],
   ['La régularité',[
    b('serie','Inarrêtable',n=>`${n} jours validés d'affilée`,R.rec,[3,7,14,30,60,100,200,365],'feu','#4a3570'),
    b('valid','Assidu',n=>`${n} jours validés en tout`,R.valid,[5,15,30,60,100,200,365,500],'maison','#a8d4ea'),
    b('sem','Semaine parfaite',n=>n>1?`${n} semaines validées du lundi au dimanche`:'Valider une semaine, du lundi au dimanche',S.sem,[1,4,10,20,35,52],'moulin','#f8d3c4'),
    b('week','Même le week-end',n=>`${n} samedis ou dimanches validés`,S.week,[2,10,25,50,100],'igloo','#8fb9e0'),
    b('retour','Retour en force',n=>fois('Valider 3 jours après une journée ratée',n),S.retour,[1,3,5,10,20],'renard','#9fd6b8')]],
   ['Les niveaux',[
    b('niv','Expert',n=>`Atteindre le niveau ${n}`,R.l,[3,5,10,15,25,35,50,75],'aigle','#bfe0f5'),
    b('xp',"Chasseur d'XP",n=>`Gagner ${nf(n)} XP en tout`,R.xp,[250,1000,3000,7500,15000,30000,60000,100000],'cristaux','#3f78b0'),
    b('gros','Grosse journée',n=>`Gagner ${n} XP en un jour`,S.best,[50,100,150,200,300],'bouquetin','#f0c877')]],
   ['Les objectifs',[
    b('sport','Athlète',n=>`${nf(n)} objectifs sport`,n.corps,OBJ,'@corps'),b('travail','Bosseur',n=>`${nf(n)} objectifs travail`,n.projet,OBJ,'@projet'),b('esprit','Esprit vif',n=>`${nf(n)} objectifs esprit`,n.esprit,OBJ,'@esprit'),b('vie','Vie bien rangée',n=>`${nf(n)} objectifs quotidien`,n.vie,OBJ,'@vie'),
    b('cent','Infatigable',n=>`${nf(n)} objectifs faits en tout`,S.tous,[10,50,100,250,500,1000,2500,5000],'hibou','#f3c9a4'),
    b('charge','Journée chargée',n=>`${n} objectifs faits le même jour`,S.charge,[3,5,7,10],'cabane','#b5d99c'),
    b('quatre','Touche-à-tout',n=>fois('Faire les 4 catégories le même jour',n),S.quatre,[1,5,20,50,100],'fanions','#a9c9f7'),
    b('plein','Sans faute',n=>fois('Tout faire un jour, avec au moins 3 objectifs prévus',n),S.plein,[1,7,30,75,150],'cairn','#f8d3c4'),
    b('epique','Épique',n=>n>1?`${n} objectifs épiques faits`:'Faire un objectif épique, à 80 XP',S.epique,[1,10,30,75,150],'refuge','#ffd98a'),
    u('style','Sur mesure','Personnaliser ton grimpeur',cfg.look&&canon(Grimpeur.lire(cfg.look))!==canon(Grimpeur.DEFAUT)?1:0,1,'#moi','#bfe6f5')]],
   ...(T.length?[['Les addictions',[
    b('libre','Libre',n=>`Tenir ${n} jours d'affilée`,Math.max(0,...T.map(e=>e.rec)),[3,7,14,30,60,100,180,365],'@addict'),
    b('tenus','Jour après jour',n=>`${nf(n)} jours tenus en tout`,som('jours'),[5,20,50,100,250,500,1000],'arbre','#bfe3c8'),
    b('bonus','Chasseur de bonus',n=>n>1?`Gagner ${n} bonus`:'Gagner ton premier bonus',som('bonus'),[1,5,10,25,50],'fleurs','#bfe0a0'),
    b('envie','Roseau',n=>n>1?`Laisser passer ${n} envies de craquer`:'Laisser passer une envie de craquer',R.envies,[1,5,15,30,60],'bambou','#cfeaa8'),
    b('releve','Relevé',n=>fois('Tenir 7 jours après avoir craqué',n),som('releve'),[1,3,5],'champi','#ffd98a')]]]:[])];
}
/* les niveaux déjà obtenus, sous la forme « id:niveau » */
let obR=null,obL=[];const obtenus=()=>{if(!cfg||!R)return[];if(obR!==R){obL=calculer();obR=R}return obL},calculer=()=>cfg&&R?succes().flatMap(g=>g[1]).flatMap(b=>Array.from({length:b.niv},(_,i)=>({id:`${b.id}:${i+1}`,nom:b.nom,niv:i+1,seul:b.seul,de:b.id}))):[],SUC='ascension.succes',vus=()=>{try{return JSON.parse(localStorage.getItem(SUC))||[]}catch{return[]}};
function pastille(){const v=vus(),n=new Set(obtenus().filter(b=>!v.includes(b.id)).map(b=>b.de)).size;$('sN').hidden=!n;$('sN').textContent=n;$('sN').setAttribute('aria-label',n>1?`${n} nouveaux`:'1 nouveau')}
const metal=b=>b.seul?METAL[2]:METAL[Math.min(Math.max(b.niv,1),METAL.length)-1];
function medaille(b){const c=b.img[0]==='@'&&CAT[b.img.slice(1)],d=b.img==='#moi'?Grimpeur.marche({...porte(cfg.look),c:0}):c?'':Route.dessin(b.img);
  return`<span class="med${b.ok?'':' non'}" style="--f:${c?c[1]:b.fond};--m:${metal(b)[1]}"><span>${c?`<svg viewBox="-6 -6 36 36" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${c[2]}</svg>`:`<svg class="de"><g>${d}</g></svg>`}</span>${b.ok&&!b.seul?`<i class="num">${b.niv}</i>`:''}</span>`}
const cadres=ou=>ou.querySelectorAll('.de').forEach(x=>{const r=x.firstChild.getBBox(),c=Math.max(r.width,r.height)*1.42;x.setAttribute('viewBox',`${r.x+r.width/2-c/2} ${r.y+r.height/2-c/2} ${c} ${c}`)});
/* au-delà de « flou », un palier parle d'une montagne pas encore découverte */
const total=b=>b.flou&&b.a<b.flou?b.pal.filter(p=>p<=b.flou).length:b.pal.length;
function drawSuc(){
  const g=succes(),t=g.flatMap(x=>x[1]),o=obtenus(),v=vus(),p=t.filter(b=>!b.max&&!b.cache).sort((a,b)=>b.a/b.but-a.a/a.but||a.but-b.but)[0];
  $('suT').textContent=o.length?`${pl(o.length,'médaille')} ${o.length>1?'gagnées':'gagnée'}`:'Pas encore de médaille';$('suP').textContent=p?`La plus proche : ${p.nom}${p.seul?'':`, niveau ${p.niv+1}`}. ${p.quoi(p.but)}${p.but>1?`, tu en es à ${nf(p.a)}`:''}.`:'Tu les as toutes !';
  $('suL').innerHTML=g.map(([n,l])=>`<h3>${n}</h3><ul class="badges">${l.map(b=>{const neuf=o.some(x=>x.de===b.id&&!v.includes(x.id));
    return`<li class="${b.ok?'ok':''}"><button type="button" data-s="${b.id}" ${b.cache?'disabled':''}>${medaille(b)}<b>${b.nom}</b>${neuf?'<em>Nouveau</em>':''}${b.cache||b.seul?'':`<span class="nv">${b.ok?`Niveau ${b.niv} sur ${total(b)}`:`${total(b)} niveaux`}</span>`}<span class="mute">${b.max&&!b.seul?'Tous les niveaux obtenus':b.quoi(b.but)}</span>${b.cache?'':b.max?'<span class="eu">Obtenu</span>':`<span class="jg" aria-hidden="true"><i style="width:${Math.min(100,b.a/b.but*100)}%"></i></span><span class="num">${nf(b.a)} / ${nf(b.but)}</span>`}</button></li>`}).join('')}</ul>`).join('');
  cadres($('suL'));
  try{localStorage.setItem(SUC,JSON.stringify([...new Set([...v.filter(x=>x.includes(':')),...o.map(b=>b.id)])]))}catch{}
}
/* la fiche d'un succès : tous ses niveaux */
$('suL').onclick=e=>{const k=e.target.closest('button')?.dataset.s,b=k&&succes().flatMap(g=>g[1]).find(x=>x.id===k);if(!b)return;
  $('suF').innerHTML=`${medaille(b)}<h2 id="suN" tabindex="-1" autofocus>${b.nom}</h2><p class="mute">${b.seul?(b.ok?'Succès obtenu':'Pas encore obtenu'):b.ok?`Médaille ${/^[AÉEIOU]/.test(metal(b)[0])?"d'":'de '}${metal(b)[0].toLowerCase()}`:'Pas encore de médaille'}${b.but>1?` · tu en es à ${nf(b.a)}`:''}</p><ol>${b.pal.slice(0,total(b)).map((p,i)=>`<li class="${i<b.niv?'ok':''}"><i style="--m:${b.seul?METAL[2][1]:METAL[Math.min(i,METAL.length-1)][1]}">${i<b.niv?'<svg viewBox="0 0 24 24"><path d="M5 12.5l5 5L19.5 7"/></svg>':b.seul?'':i+1}</i><span>${b.quoi(p)}</span></li>`).join('')}</ol>`;
  $('dSc').showModal();$('dSc').scrollTop=0;cadres($('suF'))};
$('suX').onclick=()=>$('dSc').close();
/* ---- la boutique : les pièces sont recalculées depuis le journal, seuls les achats sont enregistrés (cfg.achats) ---- */
const PIECE=$('bourse').querySelector('svg').outerHTML,gagne=()=>{const g=Boutique.GAINS;return R.valid*g.jour+Math.floor(R.haut/10)*g.camp+Math.floor(R.haut/FIN)*g.sommet+(R.haut>=4*FIN?g.toit:0)+obtenus().length*g.medaille+R.envP*g.envie+R.l*g.niveau+Grades.pieces(R.l)};
const solde=()=>cfg&&R?Math.max(0,gagne()-Object.values(cfg.achats||{}).reduce((a,p)=>a+p,0)):0;
function possede(a){return!a||a.prix===0||joue()&&!!R&&(a.prix?!!cfg.achats&&a.id in cfg.achats:a.grade!==undefined?Grades.grade(R.l)>=a.grade:obtenus().some(b=>b.id===a.med))}
/* la tenue, sans ce qui n'appartient pas au joueur */
function porte(o){const t=Grimpeur.lire(o);for(const k in t)if(!possede(Boutique.article(k,t[k])))t[k]=0;return t}
const secret=a=>!possede(a)&&(a.grade!==undefined?Grades.grade(R.l)<a.grade-1:R.haut<a.des),met=(a,o)=>({...o,[a.k]:a.v});
function vitrine(a,o){ /* l'article seul pour la liste (sans o), ou essayé sur le grimpeur */
  const t=met(a,o||{...porte(cfg.look),c:0});
  if(a.k==='c'&&!o)return`<svg class="de"><g>${Grimpeur.ami(a.v)}</g></svg>`;
  if(a.k==='t'){const b=Route.bout(a.v,o?134:118);return`<svg viewBox="${o?'0 -22 150 88':'0 8 118 60'}" preserveAspectRatio="xMidYMid slice">${b.dessin}${o?`<g transform="translate(${b.fin.x} ${b.fin.y+2}) scale(.95)">${Grimpeur.marche(t)}</g>`:''}</svg>`}
  if(a.k==='w')return`<svg viewBox="${a.v===4?'-105 -194 210 206':o?'-105 -176 210 190':'-100 -172 200 120'}">${envol.image(a.v,o?Grimpeur.vol(t):'')}</svg>`;
  if(chez(a))return o?Camp.scene({...lieu(R.pos,R.haut),look:t,nuit:a.k==='l',cadre:'xMidYMid meet',vue:'0 176 400 330'}):Camp.vignette(a.k,a.v);
  if(a.k==='k'&&!o)return`<svg viewBox="-17 -56 36 32">${Grimpeur.tete(t)}</svg>`;
  return pantin(t);
}
function drawBou(){
  const s=solde(),g=Boutique.GAINS,ici=porte(cfg.look);$('boT').innerHTML=`${PIECE}<b class="num">${nf(s)}</b> ${s>1?'pièces':'pièce'}`;
  $('boG').innerHTML=[['Journée réussie',g.jour],['Nouveau niveau',g.niveau],['Nouveau grade, et 100 de plus à chaque grade',100],['Nouveau camp',g.camp],['Nouvelle médaille',g.medaille],['Sommet',g.sommet],['Le Toit du monde, au jour 480',g.toit],...(quests.some(add_)?[['Envie passée',g.envie]]:[])].map(([n,p])=>`<li><b class="num">+${p}</b> ${n}</li>`).join('');
  $('boL').innerHTML=Boutique.RAYONS.map(r=>`<h3>${r.nom}</h3>${r.quoi?`<p class="mute">${r.quoi}</p>`:''}${r.nom==='Campement'?'<button type="button" class="alt plein" data-camp>Voir mon camp</button>':''}${cartes(r.l,ici)}`).join('');
  cadres($('boL'));
}
const chez=a=>'eflnd'.includes(a.k),cartes=(l,ici)=>`<ul class="rayon">${l.map(a=>{const x=secret(a),o=possede(a),m=o&&ici[a.k]===a.v;
  return`<li><button type="button" data-a="${a.id}" class="${m?'mis':''}" ${x?'disabled':''}><span class="vi vi-${a.k}">${x?'<i>?</i>':vitrine(a)}</span><b>${x?'Objet secret':a.nom}</b><span class="px${o?' eu':''}">${x?'À découvrir plus haut':m?chez(a)?'Installé':'Équipé':o?'À toi':a.prix?`${PIECE}<span class="num">${nf(a.prix)}</span>`:'À gagner'}</span></button></li>`}).join('')}</ul>`;
/* ---- Mon camp : le campement en grand, là où se trouve le grimpeur ---- */
let soir=null;const ciel=Meteo($('caM'));
function drawCamp(){
  const{m,j}=lieu(R.pos,R.haut),ici=porte(cfg.look),[type,force]=Route.mont(m).meteo,n=R.pos-R.pos%10,s=solde(),l=Boutique.RAYONS.find(r=>r.nom==='Campement').l;
  $('caS').innerHTML=Camp.scene({m,j,look:tenueIci(m),nuit:soir});ciel.regler(type,calm.matches?0:force(j));$('caV').classList.toggle('nuit',soir);
  $('caP').textContent=j>=FIN?`Au sommet · jour ${R.pos}`:`${Route.nom(Math.floor(j),m)} · ${!R.pos?'départ':j&&R.pos===n?`camp ${n}`:`jour ${R.pos}`}`;
  $('caN').textContent=soir?'Voir le jour':'Voir la nuit';$('caI').innerHTML=`${PIECE}<b class="num">${nf(s)}</b> <span>${s>1?'pièces':'pièce'}</span>`;
  $('caL').innerHTML=`<h3>Ton abri</h3>${cartes(l.filter(a=>a.k==='e'),ici)}<h3>La déco</h3>${cartes(l.filter(a=>a.k!=='e'),ici)}`;ambiance();
}
/* ---- l'ambiance sonore : coupée au départ ; le choix est gardé sur l'appareil ---- */
const SON='ascension.son',sonOn=()=>{try{return localStorage.getItem(SON)==='1'}catch{return false}};
const NIDS=[[1,.8,.3,0],[1,1,.8,.5],[.5,.25,.1,0],[.4,.15,0,0],[.6,.5,.4,.3],[.15,0,0,0],[0,0,0,0]]; /* oiseaux, par montagne et par décor */
function ambiance(){
  if(!sonOn()||!joue()||!R)return Ambiance.regler(null);if(vol)return Ambiance.regler({vent:.9});
  const{m,j}=lieu(R.pos,R.haut),k=Math.min(3,Math.floor(j/30)),[type,force]=Route.mont(m).meteo,f=Math.max(0,Math.min(1,force(j)||0)),haut=j>=FIN;
  const ni=NIDS[Math.min(m,6)];if(m>=6)return Ambiance.regler({vent:.05,grondement:.08,feu:$('dCa').open&&porte(cfg.look).f?1:0});
  if($('dCa').open)return Ambiance.regler({vent:haut?.5:.12,oiseaux:soir||haut?0:ni[k]*.6,tropical:m===1,grillons:soir&&!haut?1:0,feu:porte(cfg.look).f?1:0});
  Ambiance.regler({vent:(haut?.75:.25+.25*k/3)+(type==='neige'||type==='sable'?.5*f:0),pluie:type==='pluie'?.15+.6*f:0,grondement:type==='braises'?.15+.7*f:0,oiseaux:haut?0:ni[k],tropical:m===1});
}
const HP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500h3.500L12 5.500v13L7.500 14.500H4z"/>';
function sonBtn(){const on=sonOn();$('son').setAttribute('aria-pressed',on);$('son').setAttribute('aria-label',on?'Couper le son de la route':'Activer le son de la route');$('son').innerHTML=HP+(on?'<path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/></svg>')}
$('son').onclick=()=>{const on=!sonOn();try{on?localStorage.setItem(SON,'1'):localStorage.removeItem(SON)}catch{}Ambiance.activer(on);ambiance();sonBtn();toast(on?'Son de la route activé':'Son coupé')};
/* le navigateur n'accepte le son qu'après un appui : s'il était activé, il reprend au premier toucher */
addEventListener('pointerdown',()=>{if(sonOn())Ambiance.activer(true)},{once:true,capture:true});sonBtn();
function camper(){if(!joue())return;soir=Camp.nuit();$('dCa').showModal();$('dCa').scrollTop=0;drawCamp()}
$('camp').onclick=camper;$('caX').onclick=()=>$('dCa').close();$('caN').onclick=()=>{soir=!soir;drawCamp()};$('dCa').onclose=()=>{ciel.regler('',0);$('caS').innerHTML='';ambiance()};
/* dans « Mon camp », ce qui est déjà à toi se met et s'enlève d'un toucher */
$('caL').onclick=e=>{const i=e.target.closest('button')?.dataset.a,a=i&&Boutique.TOUT.find(x=>x.id===i);if(!a||!ok())return;
  if(!possede(a)){fiche(a);$('dBo').showModal();$('dBo').scrollTop=0;return}
  const t=porte(cfg.look);cfg={...cfg,look:{...t,[a.k]:t[a.k]===a.v&&a.k!=='e'?0:a.v}};save();draw();$('caL').querySelector(`[data-a=${i}]`).focus({preventScroll:true})};
let rayon=null;
function fiche(a){
  const o=possede(a),s=solde(),m=o&&porte(cfg.look)[a.k]===a.v,y=$('bqY');rayon=a;
  $('bqV').className='vi-'+a.k;$('bqV').innerHTML=vitrine(a,porte(cfg.look));$('bqN').textContent=a.nom;$('bqT').textContent=a.texte;
  $('bqP').innerHTML=o?(m?`${chez(a)?'Installé':'Équipé'} en ce moment.`:'Déjà à toi.'):a.prix?`${PIECE}<b class="num">${nf(a.prix)}</b> ${s<a.prix?`<span>Il te manque ${pl(a.prix-s,'pièce')}.</span>`:`<span>Il t'en restera ${nf(s-a.prix)}.</span>`}`:`Ne s'achète pas. ${a.quoi} pour l'obtenir.`;
  y.textContent=m?'Retirer':o?chez(a)?'Installer':'Équiper':'Acheter';y.className=m?'alt':'go';y.hidden=!o&&!a.prix||m&&!a.v;y.disabled=!o&&s<a.prix;
}
$('boL').onclick=e=>{if(e.target.closest('[data-camp]'))return camper();const i=e.target.closest('button')?.dataset.a,a=i&&Boutique.TOUT.find(x=>x.id===i);if(a){fiche(a);$('dBo').showModal();$('dBo').scrollTop=0}};
$('bqX').onclick=()=>$('dBo').close();
$('bqY').onclick=()=>{
  const a=rayon,o=possede(a),t=porte(cfg.look),m=o&&t[a.k]===a.v;if(!ok()||!o&&(!a.prix||solde()<a.prix))return $('dBo').close();
  cfg={...cfg,look:m?{...t,[a.k]:0}:met(a,t),...(o?{}:{achats:{...cfg.achats,[a.id]:a.prix}})};$('dBo').close();save();draw();($('dCa').open?$('caL'):$('boL')).querySelector(`[data-a=${a.id}]`)?.focus({preventScroll:true});toast(`${a.nom} : ${m?'retiré':o?chez(a)?'installé':'équipé':"c'est à toi !"}`);
};
$('bourse').onclick=()=>{$('nav').querySelector('[data-v=boutique]').click()};
{const g=Boutique.GAINS;$('reP').textContent=`Une journée réussie rapporte ${g.jour} pièces, un nouveau camp ${g.camp}, une nouvelle médaille ${g.medaille} et un sommet ${g.sommet}. Elles servent dans la boutique, qui change seulement l'apparence. Elles ne s'achètent pas.`}
const LIM={min:[1,15,1],jok:[0,10,1]},rule=()=>joue()?pick(cfg.rules,today):draft;
function steps(){document.querySelectorAll('.step').forEach(e=>{const k=e.dataset.k;if(!e.firstChild){const n={min:'minimum par jour',jok:'jokers'}[k];e.innerHTML=`<button type="button" data-n="-1" aria-label="Diminuer : ${n}">−</button><output class="num"></output><button type="button" data-n="1" aria-label="Augmenter : ${n}">+</button>`}e.querySelector('output').textContent=rule()[k]??''})}
function drawRest(){const r=repos();$('rNote').hidden=!(joue()&&cfg.rules.at(-1).from>today);document.querySelectorAll('.repos').forEach(e=>{if(!e.firstChild)e.innerHTML=WK.map((w,i)=>`<button type="button" data-i="${i}" aria-label="${WN[i]}">${w}</button>`).join('');[...e.children].forEach((b,i)=>b.setAttribute('aria-pressed',r.includes(i)))})}
function setRule(o){if(joue()){if(!('rest'in o))return;o={rest:o.rest}} /* le minimum et les jokers sont bloqués pendant la partie */
  else{Object.assign(draft,o);steps();return drawRest()}if(!ok())return;
  /* les jours de repos changent le lundi suivant : sinon on pourrait se reposer juste après avoir raté sa journée */
  const de=cfg.start===today?today:add(today,7-wd(today)),l=cfg.rules.filter(x=>x.from<de),n={...rule(),...o,from:de};if(!l.length||n.rest.join()!==l.at(-1).rest.join())l.push(n);cfg={...cfg,rules:l};save();draw()}
const REPOS=2,repos=()=>joue()?cfg.rules.at(-1).rest:draft.rest;

/* ---- le mode vacances ---- */
const vacJours=(l,an)=>l.reduce((a,v)=>{let n=0;for(let d=v.from;d<=v.to;d=add(d,1))if(!an||d.slice(0,4)===an)n++;return a+n},0),court=d=>fmt(d,{day:'numeric',month:'long'});
function drawVac(){
  const l=(cfg.vac||[]).filter(v=>v.to>=today),an=today.slice(0,4),r=Math.max(0,VAC_MAX-vacJours(cfg.vac||[],an));
  $('vaL').innerHTML=l.map(v=>{const en=v.from<=today,b=en?(v.to>today?'Revenir plus tôt':''):'Annuler';return`<li><div><b>${en?`En vacances jusqu'au ${court(v.to)}`:`Du ${court(v.from)} au ${court(v.to)}`}</b><span class="mute">${pl(vacJours([v]),'jour')}</span></div>${b?`<button type="button" class="alt" data-v="${v.from}">${b}</button>`:''}</li>`}).join('');
  $('vaR').textContent=r?`Il te reste ${pl(r,'jour')} de vacances pour ${an}.`:`Tu as utilisé tes ${VAC_MAX} jours de vacances de ${an}.`;
}
/* renvoie [message d'erreur] ou ['', nombre de jours] */
function vacOk(a,b){
  if(!isDay(a)||!isDay(b))return['Choisis tes deux dates.'];if(a<=today)return['Tes vacances peuvent commencer demain au plus tôt.'];
  if(a>add(today,365))return["Pose tes vacances moins d'un an à l'avance."];if(b<a)return['La date de fin est avant celle du début.'];
  const l=cfg.vac||[],v={from:a,to:b};if(l.some(x=>x.from<=b&&a<=x.to))return['Ces dates touchent des vacances déjà posées.'];
  for(const an of new Set([a.slice(0,4),b.slice(0,4)])){const r=Math.max(0,VAC_MAX-vacJours(l,an));if(vacJours([v],an)>r)return[r?`Il te reste ${pl(r,'jour')} de vacances pour ${an}.`:`Tu as déjà utilisé tes ${VAC_MAX} jours de vacances de ${an}.`]}
  return['',vacJours([v])];
}
function infoVac(){const[e,n]=vacOk($('vaD').value,$('vaF').value),an=$('vaD').value.slice(0,4);$('vaE').hidden=true;$('vaI').classList.toggle('pb',!!e);$('vaI').textContent=e||`${pl(n,'jour')} de pause. Il t'en restera ${pl(VAC_MAX-vacJours(cfg.vac||[],an)-vacJours([{from:$('vaD').value,to:$('vaF').value}],an),'jour')} pour ${an}.`}
$('vaA').onclick=()=>{if(!ok())return;$('vaD').min=$('vaF').min=add(today,1);let a=add(today,1);for(const v of cfg.vac||[])if(v.from<=a&&a<=v.to)a=add(v.to,1);const r=VAC_MAX-vacJours(cfg.vac||[],a.slice(0,4));$('vaD').value=a;$('vaF').value=add(a,Math.max(0,Math.min(6,r-1)));infoVac();$('vaE').hidden=true;$('dVa').showModal()};
$('vaD').oninput=()=>{if($('vaF').value<$('vaD').value)$('vaF').value=$('vaD').value;infoVac()};$('vaF').oninput=infoVac;$('vaN').onclick=()=>$('dVa').close();
$('vaX').onsubmit=e=>{e.preventDefault();const a=$('vaD').value,b=$('vaF').value,[err]=vacOk(a,b);if(err){$('vaE').hidden=false;$('vaE').textContent=err;return}if(!ok())return;
  cfg={...cfg,vac:[...(cfg.vac||[]),{from:a,to:b}].sort((x,y)=>x.from<y.from?-1:1)};save();$('dVa').close();draw();toast(`Vacances posées du ${court(a)} au ${court(b)}`)};
$('vaL').onclick=e=>{const b=e.target.closest('button');if(!b||!ok())return;const avant=cfg.vac,v=avant.find(x=>x.from===b.dataset.v);if(!v)return;
  cfg={...cfg,vac:v.from<=today?avant.map(x=>x===v?{...x,to:today}:x):avant.filter(x=>x!==v)};save();draw();
  toast(v.from<=today?'Tes vacances se terminent ce soir':'Vacances annulées',()=>{cfg={...cfg,vac:avant};save();draw()})};

/* ---- la cérémonie du Toit du monde, au jour 480 : une fois par partie (ascension.toit), puis depuis le journal ---- */
let enToit=0,toR=0,enGr=0;const TOIT='ascension.toit',toitVu=()=>{try{const v=localStorage.getItem(TOIT);return v===idCar()||v==='non'}catch{return true}}; /* « non » : jamais en automatique (tests) */
function duree_(a,b){const n=Math.round((dt(b)-dt(a))/864e5),mo=Math.round(n/30.4);return n<60?pl(n,'jour'):mo<12?`${mo} mois`:`${Math.floor(mo/12)} an${mo>=24?'s':''}${mo%12?` et ${mo%12} mois`:''}`}
function toit(){
  if(!joue()||R.haut<4*FIN)return;try{localStorage.setItem(TOIT,idCar())}catch{}
  const A=quests.filter(add_),eco=A.reduce((a,q)=>a+(q.cout?R.tenir[q.id].jours*q.cout:0),0),faits=Object.values(days).reduce((a,D)=>a+Object.keys(D.done||{}).length,0),fin=R.par[4*FIN]||today;
  $('toC').innerHTML=[[duree_(cfg.start,fin),`de route, commencée le ${quand(cfg.start)}`],[nf(R.valid),'journées réussies'],[pl(R.rec,'jour'),'ta plus longue série'],[`Niveau ${R.l}`,`${nf(R.xp)} XP gagnés`],
    ...(R.envies?[[nf(R.envies),R.envies>1?'envies laissées passer':'envie laissée passer']]:[]),...(eco?[[euros(eco),'économisés']]:[]),[nf(faits),'objectifs cochés'],[nf(obtenus().length),'médailles']]
    .map(([b,t])=>`<div><b class="num">${esc(b)}</b><span>${esc(t)}</span></div>`).join('');
  const x=lireCar(),l=Object.keys(x.e).map(Number).filter(c=>c<=4*FIN).sort((a,b)=>a-b);
  $('toN').textContent=l.length?'Tu relis tes phrases, du premier camp au sommet du volcan.':'Ton carnet est vide pour l\'instant : il continue au prochain camp, au-dessus des nuages.';
  $('toL').innerHTML=l.map(c=>`<li><b>${nomCamp(c)}</b><p></p></li>`).join('');l.forEach((c,i)=>{$('toL').children[i].querySelector('p').textContent=x.e[c].t||'(une photo)'});
  $('toGo').textContent=R.pos===4*FIN?'Continuer':'Fermer';$('toS').hidden=R.pos!==4*FIN;
  etapeTo(0);$('dTo').showModal();
}
function etapeTo(n){document.querySelectorAll('#dTo .toE').forEach((e,i)=>e.classList.toggle('on',i===n));document.querySelectorAll('#toP i').forEach((e,i)=>e.classList.toggle('on',i===n));$('dTo').scrollTop=0;if(n===0)feux();document.querySelector('#dTo .toE.on h2').focus()}
function feux(){
  cancelAnimationFrame(toR);const c=$('toF'),d=devicePixelRatio||1;c.width=c.clientWidth*d;c.height=c.clientHeight*d;const g=c.getContext('2d'),P=[],CO=['#ffc52e','#ff8466','#ffffff','#45c4dd','#c48bff'];let n=0;
  const boum=()=>{const x=(.15+Math.random()*.7)*c.width,y=(.1+Math.random()*.35)*c.height,col=CO[Math.random()*CO.length|0];for(let i=0;i<46;i++){const a=i/46*Math.PI*2,v=(1.4+Math.random()*1.6)*d;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,col})}};
  if(calm.matches)return;
  const tour=()=>{if(!$('dTo').open)return;if(n++%40===0&&n<400)boum();g.clearRect(0,0,c.width,c.height);
    for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.025*d;p.vx*=.985;p.l-=.012;if(p.l<=0){P.splice(i,1);continue}g.globalAlpha=p.l;g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,2.2*d,0,7);g.fill()}
    g.globalAlpha=1;toR=requestAnimationFrame(tour)};tour();
}
$('dTo').onclick=e=>{const b=e.target.closest('[data-o]');if(b)etapeTo(+b.dataset.o)};$('toGo').onclick=()=>$('dTo').close();$('dTo').onclose=()=>cancelAnimationFrame(toR);$('toV').onclick=toit;

/* ---- mon niveau et les grades (grades.js) ---- */
const xpJour=()=>{const W=Math.max(1,Math.min(28,Math.round((dt(today)-dt(cfg.start))/864e5)));let s=0;for(let i=1;i<=W;i++)s+=R.log[add(today,-i)]?.gain||0;return s/W};
const OBJ_G={3:'o7',6:'g3',9:'x1',10:'k11',11:'t5'}; /* l'objet qui vient avec le premier grade de chaque couleur */
const recompense=i=>[`+${nf(Grades.gain(i))} pièces`,...(OBJ_G[i]?[Boutique.TOUT.find(a=>a.id===OBJ_G[i]).nom]:[])].join(' et ');
function drawNiv(){
  const l=R.l,i=Grades.grade(l),g=Grades.G[i],c=Grades.T[g.t],s=Grades.G[i+1],o=porte(cfg.look),av=R.xp-tot(l),pas=tot(l+1)-tot(l);
  $('nvS').style.setProperty('--g1',c.g1);$('nvS').style.setProperty('--g2',c.g2);
  $('nvR').innerHTML=`${Grades.insigne(i,'h')}<div><small>Grade ${c.n} · ${i+1} sur ${Grades.G.length}</small><b>${g.nom}</b></div>`;
  $('nvM').setAttribute('viewBox',o.c?'-58 -60 104 68':'-30 -60 76 68');$('nvM').innerHTML=Grimpeur.marche(o);$('nvO').innerHTML=Grades.socle(g.t);
  $('nvN').textContent=`Niveau ${l}`;$('nvX').textContent=`${nf(av)} / ${nf(pas)} XP vers le niveau ${l+1}`;$('nvB').style.width=Math.round(av/pas*100)+'%';
  if(s){const xr=tot(s.niv)-R.xp,v=xpJour(),j=v>=1?Math.ceil(xr/v):0,p=Math.max(0,Math.min(1,(R.xp-tot(g.niv))/(tot(s.niv)-tot(g.niv))));
    $('nvP').innerHTML=`${Grades.insigne(i+1,'p')}<div><h3>Prochain grade : ${s.nom}</h3><p>Au niveau <b>${s.niv}</b> : encore ${nf(xr)} XP${j?`, environ ${pl(j,'jour')} à ton rythme`:''}. Récompense : <b>${recompense(i+1)}</b>.</p><div class="mini"><i style="width:${Math.round(p*100)}%"></i></div></div>`}
  else $('nvP').innerHTML=`${Grades.insigne(i,'p')}<div><h3>Tu as atteint le dernier grade</h3><p>Tes niveaux continuent de monter, sans fin, comme ta route.</p></div>`;
  $('nvC').innerHTML=Grades.G.map((x,k)=>`<li class="${k<=i?'ok':'non'}${k===i?' ici':''}">${Grades.insigne(k,'c')}<div><b>${k>i+1?'Grade secret':x.nom}</b><span>Niveau ${x.niv}${k<=i+1?' · '+x.d:''}</span>${k&&k<=i+1?`<span class="re">${k<=i?'Gagné : ':''}${recompense(k)}</span>`:''}</div></li>`).join('');
}
const GR='ascension.grade';
/* un nouveau grade : l'animation, une seule fois par grade. La première fois, présente les grades si on en a déjà un. */
function promo(){
  if(!joue()||!R)return;let v=null;try{v=localStorage.getItem(GR)}catch{return}if(v==='non')return;
  const i=Grades.grade(R.l),[id,n]=(v||'').split('#'),vu=id===idCar()?+n:null;if(vu!==null&&i<=vu)return;
  try{localStorage.setItem(GR,`${idCar()}#${i}`)}catch{}if(vu===null&&!i)return;if(document.querySelector('dialog[open]'))return;
  const g=Grades.G[i];$('grE').innerHTML=Grades.insigne(i,'m');$('grK').textContent=vu===null?'Nouveau : les grades':'Nouveau grade';$('grT').textContent=g.nom;$('grD').textContent=g.d;
  $('grR').textContent=vu===null?`Tu montes de grade avec ton niveau. Les ${pl(i,'grade')} déjà gagnés t'ont rapporté ${nf(Grades.pieces(R.l))} pièces.`:`Récompense : ${recompense(i)}, un nouvel insigne et un socle ${Grades.T[g.t].n}.`;
  $('dGr').showModal();
}
$('grX').onclick=()=>$('dGr').close();$('grV').onclick=()=>{$('dGr').close();ouvreNiv()};
const ouvreNiv=()=>{if(!joue())return;view='niveau';draw();scrollTo({top:innerWidth<900?$('hero').offsetHeight:0})};
$('lvl').onclick=ouvreNiv;$('nvQ').onclick=()=>{view='jour';cur=today;draw()};

/* ---- le bon retour : après plusieurs jours sans ouvrir le jeu (et sans rien cocher ailleurs), un accueil bienveillant.
   Le jour du retour est une « journée de reprise » (cfg.doux) : on ne peut pas redescendre ce soir-là. Une fois tous les 14 jours au plus. ---- */
const OUV='ascension.ouvert';
function retour(){
  if(!joue()||!R)return;let l='';try{l=localStorage.getItem(OUV)||'';localStorage.setItem(OUV,today)}catch{return}
  if(!isDay(l)||l>=today)return;const n=Math.round((dt(today)-dt(l))/864e5);if(n<3)return;
  for(let d=add(l,1);d<today;d=add(d,1))if(Object.keys(days[d]?.done||{}).length||vacance(d))return;
  const doux=cfg.start<today&&!(cfg.doux||[]).some(x=>x>add(today,-14));if(doux&&ok()){cfg={...cfg,doux:[...(cfg.doux||[]),today]};save();draw()}
  const A=quests.filter(q=>add_(q)&&active(q,today));
  $('reI').innerHTML=pantin(porte(cfg.look));$('reX').textContent=`Ça fait ${pl(n,'jour')}. Ce n'est pas grave : tout le monde décroche un jour. Ce qui compte, c'est de revenir.`;
  $('reL').innerHTML=[`Tu es ${camp(R.pos)}${R.haut>R.pos?`, ton record reste le jour ${R.haut}`:''}. Ton XP, tes pièces et tes médailles sont intacts.`,
    doux?"Aujourd'hui est une journée de reprise : tu ne peux pas redescendre ce soir.":'',
    'Recommence par ton objectif le plus facile. Si ton programme te paraît trop lourd, allège-le.',
    A.length?`Tes compteurs d'addiction ont continué. Si tu as craqué pendant ce temps, note-le sur la journée concernée.`:''].filter(Boolean).map(t=>`<li>${esc(t)}</li>`).join('');
  if(!document.querySelector('dialog[open]'))$('dRe').showModal();
}
$('reGo').onclick=()=>$('dRe').close();$('reA').onclick=()=>{$('dRe').close();if(!ok())return;view='regles';chooser('keep');draw();up()};

/* ---- pourquoi j'ai raté : la question vient sur l'accueil, la réponse sert au bilan ---- */
function rates(){const l=[];if(!joue()||!R)return l;for(let i=1;i<=7;i++){const d=add(today,-i);if(d<cfg.start)break;if(R.log[d]?.st==='miss'&&!days[d]?.w)l.push(d)}return l}
function drawWhy(){
  const l=view==='jour'?rates():[];$('why').hidden=!l.length;if(!l.length)return;
  $('whT').textContent=l.length>1?`${pl(l.length,'journée')} ratées cette semaine`:l[0]===add(today,-1)?"Hier, ta journée n'est pas passée":`Ta journée de ${fmt(l[0],{weekday:'long'})} n'est pas passée`;
  if(!$('whL').firstChild)$('whL').innerHTML=POURQUOI.map(([k,t])=>`<button type="button" data-w="${k}">${t}</button>`).join('');
}
$('why').onclick=e=>{const b=e.target.closest('button');if(!b||!ok())return;const w=b.dataset.w||'x';for(const d of rates())days[d]={done:{},count:{},...days[d],w};save();draw();if(w!=='x')toast('Noté. Ton bilan du dimanche en tiendra compte.')};

/* ---- le carnet de route : une phrase (et une photo) par camp, gardée sur cet appareil seulement.
   ascension.carnet = {id : partie, e : {camp : {t : texte, d : jour, ph : photo ?}}, vu : camps déjà proposés}. Les photos sont dans IndexedDB. ---- */
const CAR='ascension.carnet',idCar=()=>cfg?`${cfg.gid}|${cfg.start}`:'';
const lireCar=()=>{try{const x=JSON.parse(localStorage.getItem(CAR));if(x&&x.id===idCar()&&x.e&&typeof x.e==='object')return{vu:[],...x}}catch{}return{id:idCar(),e:{},vu:[]}};
const ecrireCar=x=>{try{localStorage.setItem(CAR,JSON.stringify(x));return true}catch{toast("Plus de place sur cet appareil pour ton carnet.");return false}};
let bdd=null;
const base=()=>bdd||(bdd=new Promise((ok_,ko)=>{const r=indexedDB.open('ascension',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>ok_(r.result);r.onerror=()=>{bdd=null;ko(r.error)}}));
const photos=(mode,k,v)=>base().then(db=>new Promise((ok_,ko)=>{const t=db.transaction('photos',mode==='get'?'readonly':'readwrite'),s=t.objectStore('photos'),r=mode==='get'?s.get(k):mode==='put'?s.put(v,k):mode==='clear'?s.clear():s.delete(k);r.onsuccess=()=>ok_(r.result);r.onerror=()=>ko(r.error)}));
const clePh=c=>`${idCar()}|${c}`;
/* la photo est réduite à 1280 px et en JPEG avant d'être gardée */
const reduire=f=>new Promise((ok_,ko)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);const k=Math.min(1,1280/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.toBlob(b=>b?ok_(b):ko(),'image/jpeg',.82)};i.onerror=()=>{URL.revokeObjectURL(u);ko()};i.src=u});
const dernierCamp=()=>R?R.haut-R.haut%10:0,nomCamp=c=>c%FIN?`Camp ${c}`:`Sommet : ${Route.mont(c/FIN-1).nom.toLowerCase()}`;
function drawCarn(){
  const c=dernierCamp(),x=joue()&&view==='jour'&&c>0?lireCar():null,on=!!x&&!x.e[c]&&!x.vu.includes(c);$('carn').hidden=!on;if(!on)return;
  const so=c%FIN===0;$('knT').textContent=so?'Sommet atteint !':`Camp ${c} : une phrase pour ton carnet`;
  $('knQ').textContent=so?`Écris ce que tu ressens là-haut, puis relis tout ton carnet de route.`:`Qu'est-ce qui a changé depuis ${c>10?`le camp ${c-10}`:'le départ'} ? Tu reliras ton carnet au sommet.`;
}
let cnC=0,cnPh=null,cnU=[];
function carnet(c){ /* c : camp à écrire, ou 0 pour seulement relire */
  if(!joue())return;cnC=c;cnPh=undefined;const x=lireCar();$('cnF').hidden=!c;
  if(c){$('cnQ').textContent=nomCamp(c);$('cnX').value=x.e[c]?.t||'';$('cnX').placeholder=c%FIN?'Ex. : je me couche plus tôt et je suis moins fatigué le matin.':'Ex. : je ne pensais pas tenir aussi longtemps.';montrerPh(x.e[c]?.ph?photos('get',clePh(c)):null)}
  drawCn();$('dCn').showModal();$('dCn').scrollTop=0;if(c&&!x.e[c])$('cnX').focus();
}
const urlPh=b=>{const u=URL.createObjectURL(b);cnU.push(u);return u};
function montrerPh(p){$('cnPh').innerHTML='';$('cnP').textContent='Ajouter une photo';if(!p)return;Promise.resolve(p).then(b=>{if(!b)return;$('cnPh').innerHTML=`<img alt="Ta photo" src="${urlPh(b)}"><button type="button" class="alt" id="cnD">Retirer la photo</button>`;$('cnP').textContent='Changer la photo'}).catch(()=>{})}
function drawCn(){
  const x=lireCar(),l=Object.keys(x.e).map(Number).filter(c=>c>0&&c<=dernierCamp()&&c!==cnC).sort((a,b)=>a-b),c=dernierCamp(),manque=c>0&&!x.e[c]&&cnC!==c;
  $('cnI').textContent=l.length||cnC?'Une phrase à chaque camp. Ton carnet reste sur cet appareil.':c?'Ton carnet est vide pour l\'instant.':'Ton carnet commence au camp 10 : une phrase à chaque camp, que tu reliras au sommet.';
  $('cnW').hidden=!manque;$('cnW').textContent=`Écrire pour le ${c%FIN?`camp ${c}`:'sommet'}`;
  $('cnL').innerHTML=l.map(k=>`<li><p class="cnH"><b>${nomCamp(k)}</b><span class="mute"> · ${court(x.e[k].d)}</span></p>${x.e[k].t?`<p class="cnT"></p>`:''}${x.e[k].ph?`<img alt="Photo du ${k%FIN?`camp ${k}`:'sommet'}" data-c="${k}">`:''}<button type="button" class="alt nu" data-m="${k}">Modifier</button></li>`).join('');
  l.forEach((k,i)=>{const p=$('cnL').children[i].querySelector('.cnT');if(p)p.textContent=x.e[k].t});
  $('cnL').querySelectorAll('img[data-c]').forEach(im=>photos('get',clePh(+im.dataset.c)).then(b=>{if(b)im.src=urlPh(b);else im.remove()},()=>im.remove()));
}
$('cnP').onclick=()=>$('cnFile').click();
$('cnFile').onchange=async()=>{const f=$('cnFile').files[0];$('cnFile').value='';if(!f)return;try{cnPh=await reduire(f);montrerPh(cnPh)}catch{toast("Cette photo n'a pas pu être lue.")}};
$('cnPh').onclick=e=>{if(e.target.id==='cnD'){cnPh=null;montrerPh(null)}};
$('cnF').onsubmit=async e=>{
  e.preventDefault();const x=lireCar(),c=cnC,t=$('cnX').value.trim().slice(0,300),av=x.e[c];if(!c)return;
  let ph=!!av?.ph;try{if(cnPh){await photos('put',clePh(c),cnPh);ph=true}else if(cnPh===null&&ph){await photos('del',clePh(c));ph=false}}catch{toast("La photo n'a pas pu être gardée sur cet appareil.")}
  if(!t&&!ph){delete x.e[c]}else x.e[c]={t,d:av?.d||today,ph};if(!x.vu.includes(c))x.vu.push(c);if(!ecrireCar(x))return;
  cnC=0;$('cnF').hidden=true;drawCn();drawCarn();toast(c%FIN?'Ajouté à ton carnet':'Ton carnet de route est complet jusqu\'au sommet');
};
$('cnL').onclick=e=>{const b=e.target.closest('[data-m]');if(b)carnet(+b.dataset.m)};$('cnW').onclick=()=>carnet(dernierCamp());
$('cnZ').onclick=()=>$('dCn').close();$('dCn').onclose=()=>{for(const u of cnU)URL.revokeObjectURL(u);cnU=[];$('cnPh').innerHTML=$('cnL').innerHTML=''};
$('knW').onclick=()=>carnet(dernierCamp());$('knZ').onclick=()=>{const x=lireCar(),c=dernierCamp();x.vu.push(c);ecrireCar(x);drawCarn()};
$('cnO').onclick=$('caC').onclick=()=>{const c=dernierCamp(),x=lireCar();carnet(c&&!x.e[c]?c:0)};

let tt=0;
function toast(t,undo){const e=$('toast'),b=e.lastElementChild;e.firstElementChild.textContent=t;b.hidden=!undo;b.onclick=()=>{e.classList.remove('on');undo()};e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),undo?5000:2600)}
function setDay(d,v){const clean=v&&(v.off||v.w||Object.keys(v.done||{}).length||Object.keys(v.count||{}).length)?v:null;if(clean)days[d]=clean;else delete days[d];save();draw()}
function mark(q,n,jour){ /* n : nouvelle quantité, ou undefined pour cocher / décocher ; jour : par défaut celui affiché */
  if(!ok())return;const d=jour||cur;if(!jour&&d!==today)return toast('Une journée passée ne se modifie plus.');const old=days[d],D={...old,done:{...old?.done},count:{...old?.count}},was=!!D.done[q.id],l=R.l,p=R.pos,va=R.valid,eus=obtenus().map(b=>b.id);
  if(n===undefined&&was){delete D.done[q.id];delete D.count[q.id]}
  else{if(n!==undefined)D.count[q.id]=n;if(n===undefined||n>=q.goal){D.done[q.id]={xp:q.xp,n:q.name,c:q.cat};if(q.goal)D.count[q.id]=Math.max(q.goal,n||0)}}
  setDay(d,D);const now=!!D.done[q.id],back=()=>setDay(d,old);{const C=lireC();if(now&&C&&C.id===q.id&&C.d===d){ecrireC(null);veille()}}
  const neufs=now&&!was?obtenus().filter(b=>!eus.includes(b.id)):[];
  if(now&&!was)toast(neufs.length>1?`${neufs.length} médailles gagnées !`:neufs.length?`Médaille : ${neufs.at(-1).nom}${neufs.at(-1).seul?'':`, niveau ${neufs.at(-1).niv}`}`:R.pos>p&&R.pos%FIN===0?'Sommet atteint !':R.pos>p&&R.pos%10===0?`Camp ${R.pos} atteint !`:R.l>l?`Niveau ${R.l} atteint !`:R.valid>va?`Journée réussie : +${Boutique.GAINS.jour} pièces`:`+${q.xp} XP`,back);else if(was&&!now)toast(`Décoché, −${q.xp} XP`,back);
}
$('list').onclick=e=>{const b=e.target.closest('button'),q=b&&quests.find(x=>x.id===b.closest('li').dataset.id);if(!q)return;if(b.className==='ck')mark(q);else if(b.classList.contains('chr'))chrono(q);else if(b.className==='plus')mark(q,((days[cur]?.count||{})[q.id]||0)+(q.step||1));else edit(q)};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tabJ=b.dataset.c;b.focus();draw()}};
$('prev').onclick=()=>{cur=add(cur,-1);draw()};$('next').onclick=()=>{cur=add(cur,1);draw()};
$('joker').onclick=()=>{if(!ok())return;const D={...days[cur]};if(D.off)delete D.off;else D.off=true;setDay(cur,D)};
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.v;if(view==='jour')cur=today;if(view==='journal')month=today.slice(0,7);draw();const m=document.querySelector('main');m.scrollTop=0;if(view!=='jour'&&innerWidth<900)scrollTo({top:$('hero').offsetHeight});else scrollTo({top:0})};
$('mP').onclick=()=>{month=add(month+'-01',-1).slice(0,7);draw()};$('mN').onclick=()=>{month=add(month+'-28',5).slice(0,7);draw()};
$('cal').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){cur=b.dataset.d;view='jour';draw()}};
document.addEventListener('click',e=>{const b=e.target.closest('.step button');if(!b)return;const k=b.parentNode.dataset.k,[lo,hi,s]=LIM[k];const v=Math.min(hi,Math.max(lo,rule()[k]+s*b.dataset.n));if(v!==rule()[k])setRule({[k]:v})});
document.querySelectorAll('.repos').forEach(x=>x.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,r=repos();if(!r.includes(i)&&r.length>=REPOS)return toast(`${REPOS} jours de repos par semaine au maximum`);setRule({rest:r.includes(i)?r.filter(x=>x!==i):[...r,i].sort()})});

/* ---- départ ---- */
let pool=[],chosen=new Set();
const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
let tabC='corps';
const onglet=(c,t,sous,on)=>`<button type="button" data-c="${c}" aria-pressed="${on}">${t}<small class="num">${sous}</small></button>`;
function compter(){
  $('preT').innerHTML=Object.keys(CAT).map(c=>{const n=pool.filter((p,i)=>p.cat===c&&chosen.has(i)).length;return onglet(c,CAT[c][0],!n?(c==='addict'?'aucune':'aucun'):c==='addict'?pl(n,'ajoutée'):pl(n,'choisi'),c===tabC)}).join('');
  const a=faits().length,z=chosen.size-a;$('preN').textContent=!chosen.size?"Aucun objectif choisi pour l'instant":`${a?`${pl(a,'objectif')} ${a>1?'choisis':'choisi'}`:'Aucun objectif choisi'}${z?` et ${pl(z,'addiction')}`:''} en tout`;
}
const faits=()=>pool.filter((p,i)=>chosen.has(i)&&p.cat!=='addict');
const reglage=p=>p.n||p.q||p.s,frequence=q=>{const x=sch(q,today);return x.once?'Une seule fois':x.days.length===7?'Tous les jours':x.days.map(i=>WN[i].slice(0,3)).join(', ')};
function panneau(){
  $('pre').innerHTML=pool.map((p,i)=>p.cat!==tabC?'':`<li><button type="button" id="pre${i}" data-i="${i}" aria-pressed="${chosen.has(i)}">${icon(p.cat)}<span><b>${esc(reglage(p).name)}</b><span class="mute">${p.cat==='addict'?`+${TENU} XP par jour, +${BONUS[reglage(p).goal]} XP tous les ${reglage(p).goal} jours`:`+${Number(reglage(p).xp)} XP${duree(reglage(p))?' · chrono '+fmtD(duree(reglage(p))):''}${chosen.has(i)?' · '+frequence(reglage(p)):''}`}</span></span></button></li>`).join('');
  $('preX').hidden=tabC!=='addict';$('preA').textContent=tabC==='addict'?'Ajouter une addiction':`Créer mon objectif ${{corps:'sport',projet:'travail',esprit:'esprit',vie:'quotidien'}[tabC]}`;compter();
}
$('preT').onclick=e=>{const b=e.target.closest('button');if(!b)return;tabC=b.dataset.c;panneau();$('preT').querySelector(`[data-c=${tabC}]`).focus()};
$('preA').onclick=()=>edit(null,tabC,-1);
/* Un changement ne peut pas faire passer un jour sous ce qui est demandé aujourd'hui : sinon il suffirait d'enlever des objectifs pour ne plus jamais redescendre.
   Renvoie le message d'erreur, ou '' si c'est permis. Le premier jour, tout est permis. */
function sousMin(avant,apres){
  if(cfg.start===today)return'';const n=(l,d)=>Math.min(pick(cfg.rules,d).min,l.filter(q=>planned(q,d)).length),j=new Set();
  for(let i=0;i<8;i++){const d=add(today,i);if(!pick(cfg.rules,d).rest.includes(wd(d))&&n(apres,d)<n(avant,d))j.add(wd(d))}
  if(!j.size)return'';const l=[...j].sort().map(i=>WN[i]),m=rule().min;
  return`Ton minimum est de ${pl(m,'objectif')} par jour, et il en manquerait ${l.length>6?'chaque jour':l.length>4?'presque tous les jours':`le ${l.length>1?l.slice(0,-1).join(', le ')+' et le ':''}${l.at(-1)}`}. Ajoute d'abord un autre objectif.`;
}
function chooser(mode){ /* '' : nouvelle partie, 'keep' : refaire ses objectifs sans toucher au reste */
  picking=mode;
  const mine=mode?quests.filter(q=>active(q,today)&&!(sch(q,today).once&&Object.keys(days).some(d=>d>=cfg.start&&days[d].done?.[q.id]))):[];
  /* q : objectif existant, s : proposition, n : réglages choisis ici, appliqués à la validation */
  const prop=([name,c,xp,goal,unit,step])=>({name,cat:c,xp,...(goal?{goal,unit,step}:{}),from:today,sched:[{from:today,days:ALL}]});
  pool=mine.map(q=>({q,name:q.name,cat:q.cat})).concat(PRE.filter(p=>!mine.some(q=>same(q.name,p[0]))).map(p=>({s:prop(p),name:p[0],cat:p[1]})));
  chosen=new Set(mine.map((_,i)=>i));
  const d=mode?pick(cfg.rules,today):{min:2,jok:2,rest:[]};draft={min:d.min,jok:d.jok,rest:[...d.rest]};etape=mode?2:0;if(!mode)tenue=Grimpeur.lire();
  $('sT').textContent='Choisis tes objectifs';$('sS').textContent='Touche un objectif pour le choisir et régler sa fréquence. Tu peux aussi créer les tiens. Dans l\'onglet Addiction, ajoute ce que tu veux arrêter.';
  if(mode){$('sT').textContent='Rechoisis tes objectifs';$('sS').textContent=mine.length?'Tes objectifs actuels sont déjà choisis. Touche un objectif pour régler sa fréquence, le retirer ou en ajouter un.':'Touche un objectif pour le choisir et régler sa fréquence.'}
  tabC=Object.keys(CAT)[0];panneau();
}
/* la page de configuration : une étape à la fois, sans la route */
function config(){
  const debut=picking?2:0,n=picking?1:4,i=etape-debut;$('cH').hidden=n===1;
  document.querySelectorAll('#start .pas').forEach((e,k)=>e.hidden=k!==etape);
  $('cB').innerHTML=Array.from({length:n},(_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('');$('cT').textContent=`Étape ${i+1} sur ${n}`;
  $('back').textContent=etape===debut?'Annuler':'Retour';$('back').hidden=etape===debut&&!picking;
  $('begin').textContent=etape===0?"C'est parti":picking?'Valider':etape<3?'Continuer':'Commencer';
  if(etape===1)garderobe($('lkC'));
  const l=pool.filter((_,k)=>chosen.has(k)).map(p=>reglage(p).name);$('cR').innerHTML=l.map(x=>`<li>${esc(x)}</li>`).join('');
}
/* ---- la garde-robe : la même pour la configuration et pour les règles ---- */
const ONG=[['Tête',[['k','Sur la tête',1],['kc','Couleur']]],['Cheveux',[['h','Coiffure',1],['hc','Couleur']]],['Visage',[['p','Peau'],['a','Détail',1]]],['Tenue',[['v','Veste'],['b','Pantalon'],['s','Sac'],['o','Habit',2],['g','Sac spécial',2],['r','Bâton',2]]]];
let ongl=0;
const pantin=o=>`<svg viewBox="${o.c?'-56 -55 96 61':'-27 -55 68 61'}" aria-hidden="true">${Grimpeur.marche(o)}</svg>`;
function garderobe(ou){if($('look').parentNode!==ou)ou.append($('look'));dessiner()}
function dessiner(){
  $('lkP').innerHTML=pantin(tenue);$('lkO').innerHTML=ONG.map(([n],i)=>`<button type="button" data-i="${i}" aria-pressed="${i===ongl}">${n}</button>`).join('');
  $('lkL').innerHTML=ONG[ongl][1].map(([k,titre,dessin])=>{
    const teint=tenue.k>0&&tenue.k<Grimpeur.LIBRE.k;if(k==='kc'&&!teint&&tenue.a!==3||k==='hc'&&!tenue.h&&tenue.a!==2)return'';
    const l=Grimpeur.LISTES[k].map((x,i)=>[x,i]).filter(([,i])=>possede(Boutique.article(k,i)));if(dessin===2&&l.length<2)return'';
    return`<h3>${k==='kc'&&!teint?"Couleur de l'écharpe":k==='hc'&&!tenue.h?'Couleur de la barbe':titre}</h3><div class="${dessin?'mod'+(l.length===4||l.length===2?' deux':''):'cou'}" role="group" aria-label="${titre}">${l.map(([x,i])=>dessin?`<button type="button" data-k="${k}" data-v="${i}" aria-pressed="${tenue[k]===i}">${dessin===2?pantin({...tenue,c:0,[k]:i}):`<svg viewBox="-15 -54 32 29" aria-hidden="true">${Grimpeur.tete({...tenue,...(k==='h'?{k:0}:{}),[k]:i})}</svg>`}${x}</button>`:`<button type="button" data-k="${k}" data-v="${i}" aria-pressed="${tenue[k]===i}" aria-label="${x[0]}" title="${x[0]}" style="--c:${x[1]}"></button>`).join('')}</div>`}).join('');
}
$('lkO').onclick=e=>{const b=e.target.closest('button');if(b){ongl=+b.dataset.i;dessiner();$('lkO').children[ongl].focus()}};
$('lkL').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{k,v}=b.dataset;tenue={...tenue,[k]:+v};dessiner();$('lkL').querySelector(`[data-k="${k}"][data-v="${v}"]`).focus({preventScroll:true})};
$('lkH').onclick=()=>{tenue={...tenue,...Grimpeur.hasard()};dessiner()};
$('mien').onclick=()=>{if(!ok())return;tenue=porte(cfg.look);garderobe($('lkD'));$('dLk').showModal();$('dLk').scrollTop=0};
$('lkN').onclick=()=>$('dLk').close();$('lkY').onclick=()=>{$('dLk').close();if(!ok())return;cfg={...cfg,look:tenue};save();draw();toast('Grimpeur mis à jour')};
{const{G,E,S}=Route.outils,h=G(0,0,1.9,Grimpeur.marche());
$('cI').innerHTML=`<svg viewBox="-170 -152 340 176" preserveAspectRatio="xMidYMax meet">${E(0,16,330,34,'#f0a92e')+G(-104,0,1.5,E(4,1,32,6,'#2a1230','opacity=".16"')+S.tente())+G(100,0,1.7,E(8,0,14,3.4,'#2a1230','opacity=".16"')+S.drapeau())+h}</svg>`}
const passer=k=>{etape=k;draw();up();$('start').querySelector('.pas:not([hidden]) h2').focus({preventScroll:true})};
chooser('');
$('pre').onclick=e=>{const b=e.target.closest('button');if(b)edit(null,tabC,+b.dataset.i)};
$('begin').onclick=()=>{
  if(etape<2)return passer(etape+1);if(!faits().length)return toast(chosen.size?"Ajoute aussi un objectif à faire : c'est lui qui te fait avancer sur la route.":'Choisis au moins un objectif, ou crée le tien.');if(etape===2&&!picking)return passer(3);
  if(!ok())return;const mode=picking,regle={...draft},avant=quests;let t=Date.now();
  pool.forEach((p,i)=>{const on=chosen.has(i);
    if(p.q&&!on){const live=quests.find(q=>q.id===p.q.id);if(!live)return;const n={...live,end:today};quests=quests.map(q=>q.id===n.id?n:q)}
    if(p.q&&on&&p.n)quests=quests.map(q=>q.id===p.q.id?p.n:q);
    if(!p.q&&on)quests=[...quests,{...p.n,from:today,plan:today,sched:[{...p.n.sched[0],from:today}],ts:t++}]});
  if(mode==='keep'){const m=sousMin(avant,quests);if(m){quests=avant;return toast(m)}}
  picking='';
  if(mode==='keep')save();
  else{cfg={gid:cfg?.gid||uid(),gen:cfg?cfg.gen+1:0,start:today,look:tenue,rules:[{pen:20,...regle,from:today}]};save()}
  view='jour';cur=today;draw();up();if(mode)toast('Objectifs mis à jour');else if(autoTour())setTimeout(tuto,700);
};
$('back').onclick=()=>{if(etape>(picking?2:0))return passer(etape-1);picking='';draw();up()};
const up=()=>{document.querySelector('main').scrollTop=0;scrollTo({top:0})};

/* ---- éditeur ---- */
let E=null;
const opts=(id,l,k)=>{$(id).innerHTML=l.map(([v,t,s])=>`<button type="button" data-v="${v}" aria-pressed="${String(E[k])===String(v)}">${t}${s?`<small>${s}</small>`:''}</button>`).join('')};
function form(){
  const a=E.cat==='addict',bloc=!!E.q;
  opts('fC',Object.entries(CAT).filter(([k])=>!bloc||k!=='addict').map(([k,c])=>[k,c[0]]),'cat');opts('fX',XP.map(([x,n])=>[x,n,`+${x} XP`]),'xp');opts('fW',[['all','Tous les jours'],['some','Certains jours'],['once','Une seule fois']],'when');opts('fT',[['tick','À cocher'],['count','Avec un compteur'],['chrono','Avec un chrono']],'type');
  opts('fB',Object.entries(BONUS).map(([n,x])=>[n,`${n} jours`,`+${x} XP`]),'bonus');
  $('fD').hidden=E.when!=='some';$('fD').innerHTML=WK.map((w,i)=>`<button type="button" data-i="${i}" aria-label="${WN[i]}" aria-pressed="${E.days.includes(i)}">${w}</button>`).join('');$('fQ').hidden=E.type!=='count';$('fMz').hidden=E.type!=='chrono';
  for(const x of['fWz','fTz','fXz'])$(x).hidden=a;$('fBz').hidden=!a||bloc;$('fH').hidden=!a;$('fPz').hidden=!a;$('fCz').hidden=E.libre||a&&bloc;
  $('dT').textContent=a?(E.neuf?'Ce que tu veux arrêter':"Modifier l'addiction"):E.neuf?'Nouvel objectif':E.pris||!E.libre?"Modifier l'objectif":'Règle ton objectif';
  $('fNl').textContent=a?'Nom':"Nom de l'objectif";$('fN').placeholder=a?'Ex. : les écrans au lit':'Ex. : avancer 1 h sur mon projet';
  $('fOk').textContent=E.libre&&!E.pris?(a?'Ajouter':'Choisir'):'Enregistrer';
}
function edit(q,cat_,pi){ /* pi : place dans la liste à choisir (-1 pour une création), sinon objectif en cours de partie */
  if(!ok())return;const libre=pi!==undefined,p=pi>=0?pool[pi]:null,src=p?reglage(p):q,s=src&&sch(src,today),pris=p&&chosen.has(pi);
  E={q:p?p.q:q,libre,pi,neuf:!src,pris,bonus:src&&add_(src)?src.goal:7,...(src?{cat:src.cat,xp:src.xp,when:s.once?'once':s.days.length===7?'all':'some',days:s.days.length===7||!s.days.length?[0,1,2,3,4]:[...s.days],type:src.goal?'count':duree(src)?'chrono':'tick'}:{cat:cat_||'corps',xp:20,when:'all',days:[0,1,2,3,4],type:'tick'})};
  $('fN').value=src?.name||'';$('fG').value=src?.goal||50;$('fU').value=src?.unit||'';$('fS').value=src?.step||10;$('fM').value=duree(src)||devine(src?.name)?.m||20;$('fP').value=src?.cout?String(src.cout):'';E.mt=false;$('fE').hidden=true;$('fDel').hidden=libre?!pris:!q;$('fDel').textContent=libre?'Retirer':'Supprimer';form();$('dlg').showModal();$('dlg').scrollTop=0;if(!src)$('fN').focus();
}
const refocus=(e,fn)=>{const b=e.target.closest('button');if(!b)return;const p=b.parentNode.id,i=[...b.parentNode.children].indexOf(b);fn(b);form();$(p).children[i]?.focus()};
for(const[id,k]of[['fC','cat'],['fX','xp'],['fW','when'],['fT','type'],['fB','bonus']])$(id).onclick=e=>refocus(e,b=>{E[k]=k==='xp'||k==='bonus'?+b.dataset.v:b.dataset.v;if(k==='type'&&E.type==='chrono'&&!E.mt){const g=devine($('fN').value);if(g)$('fM').value=g.m}});
$('fM').oninput=()=>{E.mt=true};
$('fD').onclick=e=>refocus(e,b=>{const i=+b.dataset.i;E.days=E.days.includes(i)?E.days.filter(x=>x!==i):[...E.days,i].sort()});
$('fX0').onclick=()=>$('dlg').close();$('add').onclick=()=>edit(null,tabJ);
$('f').onsubmit=e=>{
  e.preventDefault();const mn=Math.floor(+$('fM').value),name=$('fN').value.trim(),goal=Math.floor(+$('fG').value),step=Math.floor(+$('fS').value),a=E.cat==='addict',cout=$('fP').value===''?0:+$('fP').value,err=!name?(a?'Donne-lui un nom.':'Donne un nom à ton objectif.'):a?(!(cout>=0&&cout<=1000)?'Indique un montant entre 0 et 1 000 €, ou laisse vide.':''):E.when==='some'&&!E.days.length?'Choisis au moins un jour.':E.type==='count'&&!(goal>=1&&step>=1)?'Indique une quantité et un pas supérieurs à 0.':E.type==='chrono'&&!(mn>=1&&mn<=600)?'Indique une durée entre 1 et 600 minutes.':'';
  $('fE').hidden=!err;$('fE').textContent=err;if(err)return;if(!ok())return;
  if(a){E.when='all';E.type='tick';E.xp=TENU}
  const old=E.q,s={from:today,days:E.when==='some'?E.days:ALL,...(E.when==='once'?{once:true}:{})},q={id:old?.id||(a?'add-':'')+uid(),name,cat:E.cat,xp:a?old?.xp||TENU:E.xp,...(a?{goal:old?.goal||E.bonus,unit:'jours',step:1,...(cout>0?{cout:Math.round(cout*100)/100}:{})}:E.type==='count'?{goal,unit:$('fU').value.trim(),step}:E.type==='chrono'?{temps:mn}:devine(name)?{temps:0}:{}),from:old?.from||today,plan:old?(old.plan||old.from):today,ts:old?.ts||Date.now()};
  if(!old)s.from=q.from;const h=(old?.sched||[]).filter(x=>x.from!==s.from),last=h.at(-1);
  q.sched=last&&!!last.once===!!s.once&&last.days.join()===s.days.join()?h:[...h,s];
  if(E.libre){let i=E.pi;if(i<0)i=pool.push({cat:q.cat})-1;Object.assign(pool[i],{n:q,name});chosen.add(i);panneau();$('dlg').close();$('pre'+i)?.focus();return}
  const apres=quests.filter(x=>x.id!==q.id).concat(q).sort((a,b)=>a.ts-b.ts),trop=old&&!a?sousMin(quests,apres):'';if(trop){$('fE').hidden=false;$('fE').textContent=trop;$('fE').scrollIntoView({block:'nearest'});return}
  if(!old&&tabJ)tabJ=q.cat;quests=apres;save();$('dlg').close();draw();if(!old)toast(a?'Ajoutée. Le compteur démarre !':'Objectif ajouté');
};
$('fDel').onclick=()=>{const b=$('fDel');if(E.libre){chosen.delete(E.pi);panneau();$('dlg').close();return}const trop=add_(E.q)?'':sousMin(quests,quests.map(x=>x.id===E.q.id?{...x,end:today}:x));if(trop){$('fE').hidden=false;$('fE').textContent=trop;$('fE').scrollIntoView({block:'nearest'});return}if(b.textContent==='Supprimer'){b.textContent='Confirmer la suppression';return}if(!ok())return;const q=E.q,n={...q,end:today},set=v=>{quests=quests.map(x=>x.id===q.id?v:x);save();draw()};set(n);$('dlg').close();toast(add_(q)?'Addiction retirée':'Objectif supprimé',()=>set(q))};
$('refaire').onclick=()=>{if(!ok())return;chooser('keep');draw();up()};
/* tout recommencer : avec un compte, la remise à zéro part aussi en ligne et sur les autres appareils */
$('raz').onclick=()=>{if(!ok())return;$('aC').hidden=!moi&&!lireCpt();$('ask').showModal()};$('aN').onclick=()=>$('ask').close();$('aE').onclick=()=>$('exp').click();
$('aY').onclick=()=>{
  $('ask').close();if(!ok())return;try{localStorage.removeItem(SUC);localStorage.removeItem(CAR)}catch{}photos('clear').catch(()=>{});vuL=null;
  if(!moi&&!lireCpt()){vider();return up()}
  quests=[];days={};cfg={gid:cfg.gid,gen:cfg.gen+1,start:today,rules:[{from:today,min:2,pen:20,rest:[],jok:2}],raz:true};enRaz=false;picking='';view='jour';cur=today;save();draw();up();
};

/* ---- sauvegarder et restaurer ---- */
$('exp').onclick=async()=>{
  const name=`mon-ascension-${today}.json`,blob=new Blob([JSON.stringify({app:'mon-ascension',v:1,cfg,quests,days,carnet:lireCar().e},null,1)],{type:'application/json'}),file=new File([blob],name,{type:'application/json'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(x){if(x.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Copie téléchargée');
};
document.querySelectorAll('.imp').forEach(b=>b.onclick=()=>$('file').click());
$('file').onchange=async()=>{
  const f=$('file').files[0];$('file').value='';if(!f)return;let o=null,brut=null;try{brut=JSON.parse(await f.text());o=clean(brut)}catch{}
  if(!o)return toast("Ce fichier n'est pas une sauvegarde de Mon ascension.");
  const old=cfg&&!cfg.raz&&{cfg,quests,days};o.cfg=cfg?{...o.cfg,gid:cfg.gid,gen:cfg.gen+1}:{...o.cfg,gid:o.cfg.gid||uid()};use(o);
  /* le carnet du fichier (ses textes, sans les photos) complète celui de l'appareil */
  if(brut?.carnet&&typeof brut.carnet==='object'){const x=lireCar();for(const[c,v]of Object.entries(brut.carnet))if(+c>0&&+c%10===0&&v&&typeof v.t==='string'&&v.t.trim()&&!x.e[c])x.e[c]={t:v.t.slice(0,300),d:isDay(v.d)?v.d:today,ph:false};ecrireCar(x)}picking='';view='jour';cur=today;save();draw();up();toast('Partie restaurée',old?()=>{use({...old,cfg:{...old.cfg,gen:cfg.gen+1}});save();draw()}:undefined);
};

/* ---- compte Google et sauvegarde en ligne (le module est dans src/nuage.js) ---- */
const CPT='ascension.compte',DEJA='ascension.enligne', /* DEJA : ce compte a déjà eu une partie en ligne, donc son absence veut dire qu'elle a été supprimée */
  lireCpt=()=>{try{return localStorage.getItem(CPT)||''}catch{return''}},ecrireCpt=v=>{try{v?localStorage.setItem(CPT,v):[CPT,DEJA].forEach(k=>localStorage.removeItem(k))}catch{}};
let N=null,module_=null,moi=null,occupe=false,encore=false,tempo=0,vu=0,souci='',choix=null;
const charger=()=>module_||(module_=import('./vendor/nuage.js').then(m=>{N=m;m.suivre(quiSuisJe);return m},e=>{module_=null;throw e}));
const planifier=()=>{if(moi){clearTimeout(tempo);tempo=setTimeout(sync,1200)}majCompte()};
function quiSuisJe(u){const avant=moi?.uid;moi=u;if(u&&u.uid!==avant)sync();if(!u&&lireCpt())souci='Ta connexion a expiré. Reconnecte-toi pour reprendre la sauvegarde en ligne.';majCompte();draw()}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const norm=o=>clean(JSON.parse(JSON.stringify(o)));
function decider(s,u,force){ /* que faire de la partie d'ici et de celle en ligne ? */
  const ici=cfg?norm(etat()):null,autre=!!lireCpt()&&lireCpt()!==u;let la=null;
  if(s!==null){try{const o=JSON.parse(s);la=o.v>1?null:clean(o)}catch{}if(!la)throw{code:'illisible'}}
  if(!la&&!force){let d='';try{d=localStorage.getItem(DEJA)}catch{}if(d===u)return{ecrire:null,efface:true}}
  if(force==='ici')return{ecrire:JSON.stringify({v:1,...ici})};
  if(force==='la')return{ecrire:null,garder:la,net:true};
  if(!ici)return{ecrire:null,garder:la};
  if(!la)return autre?{ecrire:null,choix:true,ici,la}:{ecrire:JSON.stringify({v:1,...ici})};
  if(autre||ici.cfg.gid!==la.cfg.gid)return{ecrire:null,choix:true,ici,la};
  const m=fusion(ici,la);return{ecrire:canon(m)===canon(la)?null:JSON.stringify({v:1,...m}),garder:m};
}
async function sync(force){
  if(!moi||(choix&&!force))return;if(occupe){encore=true;return}
  occupe=true;encore=false;clearTimeout(tempo);tempo=0;majCompte();const u=moi.uid;let r=null;
  try{
    if(navigator.onLine===false)throw{code:'unavailable'};
    await Promise.race([N.echanger(u,s=>(r=decider(s,u,force)).ecrire),pause(25000).then(()=>{throw{code:'unavailable'}})]);
    if(moi?.uid===u){
      if(r.choix){choix=r;demander()}
      else if(r.efface){moi=null;ecrireCpt('');souci='';N.deconnecter();draw();toast('Ce compte a été supprimé depuis un autre appareil. Ta partie reste ici.')}
      else{
        choix=null;ecrireCpt(u);vu=Date.now();souci='';if(r.ecrire||r.garder)try{localStorage.setItem(DEJA,u)}catch{}
        if(r.net&&!r.garder)vider();
        else if(r.garder){ /* la partie a pu changer pendant l'échange : on refusionne avant d'adopter */
          const cur=cfg&&!r.net?norm(etat()):null,n=cur&&cur.cfg.gid===r.garder.cfg.gid?fusion(cur,r.garder):cur||r.garder;
          if(!cur||canon(n)!==canon(cur)){use(n);ecrire();if(!cur){picking='';view='jour';cur_();if(!cfg.raz)toast('Partie retrouvée')}draw()}
          if(canon(n)!==canon(r.garder))encore=true;
        }else if(!cfg)toast('Connecté. Aucune partie en ligne : commence la tienne.');
      }
    }
  }catch(e){const c=e?.code||'';souci=c==='illisible'?'La partie en ligne vient d\'une version plus récente du jeu. Ferme le jeu puis rouvre-le.':c==='permission-denied'?'La sauvegarde en ligne a été refusée. Déconnecte-toi puis reconnecte-toi.':c==='resource-exhausted'?"Le service en ligne est saturé pour aujourd'hui. Nouvel essai plus tard.":'Hors ligne : tes changements partiront au retour de la connexion.';if(!/^(illisible|permission|resource|unavailable|unknown)/.test(c))console.warn(e)}
  finally{occupe=false;majCompte();if(encore&&moi&&!choix)tempo=setTimeout(sync,300)}
}
const cur_=()=>{cur=today;up()};
function vider(){cfg=null;quests=[];days={};R=null;picking='';view='jour';repere();try{localStorage.removeItem(KEY)}catch{}chooser('');draw()}
function majCompte(){
  const on=!!moi;$('cOn').hidden=!on;$('cOff').hidden=on;$('cMail').textContent=moi?.mail||'';
  $('cEtat').textContent=souci||(choix?'Choisis quelle partie garder pour terminer.':occupe||tempo?'Enregistrement en ligne…':vu?`Enregistrée en ligne à ${new Date(vu).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}.`:'Connexion à ta partie en ligne…');
  $('cPb').hidden=on||!souci;$('cPb').textContent=souci;
}
const ERR={'auth/popup-blocked':'Ton navigateur a bloqué la fenêtre Google. Autorise les fenêtres pop-up pour ce site, puis réessaie.','auth/network-request-failed':"Pas de connexion internet. Réessaie dans un instant.",'auth/operation-not-supported-in-this-environment':'La connexion ne marche pas dans ce navigateur. Ouvre le jeu dans Safari ou Chrome.','auth/web-storage-unsupported':'La connexion ne marche pas en navigation privée.','auth/unauthorized-domain':"Cette adresse du jeu n'est pas autorisée pour la connexion Google."};
const erreur=(e,el)=>{const c=e?.code||'';if(/popup-closed|cancelled-popup|user-cancelled/.test(c))return;el.hidden=false;el.textContent=ERR[c]||`Ça n'a pas marché. Réessaie dans un instant.${c?` (${c})`:''}`};
/* connexion : la fenêtre d'explication laisse le temps de charger le module, car le navigateur n'accepte la fenêtre Google que juste après un appui */
document.querySelectorAll('.cx').forEach(b=>b.onclick=()=>{
  $('coE').hidden=true;$('coGo').disabled=!N;$('dCo').showModal();
  charger().then(()=>{$('coGo').disabled=false},()=>{$('coE').hidden=false;$('coE').textContent='Pas de connexion internet. Réessaie dans un instant.'});
});
$('coNo').onclick=()=>$('dCo').close();
$('coGo').onclick=()=>{$('coE').hidden=true;const p=N.connecter();$('coGo').disabled=true;p.then(()=>{souci='';$('dCo').close()},e=>erreur(e,$('coE'))).finally(()=>{$('coGo').disabled=false})};
/* deux parties différentes : c'est au joueur de choisir */
function resume(o){const s=[cfg,quests,days];cfg=o.cfg;quests=o.quests;days=o.days;const x=compute();[cfg,quests,days]=s;return`Niveau ${x.l}, jour ${x.pos} de la route, commencée le ${fmt(o.cfg.start,{day:'numeric',month:'long'})}`}
function demander(){
  const{ici,la}=choix;$('cfT').textContent=la?'Quelle partie veux-tu garder ?':"Cet appareil contient la partie d'un autre compte";
  $('cfP').textContent=la?"Il y a une partie sur ton compte et une autre sur cet appareil. Celle que tu ne gardes pas sera effacée.":'Tu peux commencer une nouvelle partie ou reprendre celle-ci avec ton compte.';
  $('cfLa').innerHTML=la?'Garder celle de mon compte<small></small>':"Commencer une nouvelle partie<small>Celle de cet appareil sera effacée d'ici</small>";if(la)$('cfLa').lastElementChild.textContent=resume(la);
  $('cfIci').innerHTML='Garder celle de cet appareil<small></small>';$('cfIci').lastElementChild.textContent=resume(ici);
  if(!$('dCf').open)$('dCf').showModal();
}
$('cfLa').onclick=()=>{$('dCf').close();sync('la')};$('cfIci').onclick=()=>{$('dCf').close();sync('ici')};
const renoncer=()=>{$('dCf').close();choix=null;moi=null;N.deconnecter();majCompte();draw()};$('cfNo').onclick=renoncer;$('dCf').oncancel=e=>{e.preventDefault();renoncer()};
/* quitter : la partie doit être en ligne avant d'être retirée de l'appareil */
$('cOut').onclick=()=>{$('quE').hidden=true;$('dQu').showModal()};$('quNo').onclick=()=>$('dQu').close();
$('quGo').onclick=async()=>{
  $('quGo').disabled=true;let n=0;while(occupe&&n++<100)await pause(100);await sync();n=0;while((occupe||encore)&&n++<100){await pause(100);if(!occupe&&encore)await sync()}
  $('quGo').disabled=false;if(occupe||encore||souci||choix){$('quE').hidden=false;$('quE').textContent="Ta partie n'a pas pu être enregistrée en ligne. Vérifie ta connexion, puis réessaie.";return}
  moi=null;ecrireCpt('');await N.deconnecter();$('dQu').close();vider();majCompte();toast('Tu es déconnecté');
};
$('cDel').onclick=()=>{$('suE').hidden=true;$('dSu').showModal()};$('suNo').onclick=()=>$('dSu').close();
$('suGo').onclick=()=>{
  $('suE').hidden=true;$('suGo').disabled=true;const u=moi,p=N.supprimer();moi=null;clearTimeout(tempo);
  p.then(()=>{ecrireCpt('');souci='';vu=0;$('dSu').close();toast('Compte supprimé')},e=>{moi=u;erreur(e,$('suE'))}).finally(()=>{$('suGo').disabled=false;majCompte();draw()});
};
addEventListener('online',()=>{if(lireCpt()&&!N)charger().catch(()=>{});sync()});
document.addEventListener('visibilitychange',()=>{if(document.hidden?tempo:Date.now()-vu>15000)sync()});
setInterval(()=>{if(!document.hidden)sync()},120000);
/* proposer la sauvegarde en ligne après la première journée validée */
const PLUS='ascension.abri';
function abri(){let d=0;try{d=+localStorage.getItem(PLUS)||0}catch{}$('abri').hidden=!(joue()&&!aLire()&&!moi&&!lireCpt()&&R?.valid&&view==='jour'&&Date.now()-d>14*864e5)}
$('abN').onclick=()=>{try{localStorage.setItem(PLUS,Date.now())}catch{}$('abri').hidden=true};

/* ---- installation sur l'écran d'accueil ---- */
const alone=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let ask=null;
function offer(){
  let no=false;try{no=localStorage.getItem('ascension.install')==='non'}catch{}
  const on=!alone&&!no&&(ask||(ios&&!cfg))&&!(document.body.classList.contains('config')&&etape);$('inst').hidden=!on;if(!on)return;
  $('iT').textContent=ask?"Installe le jeu sur ton téléphone ou ton ordinateur : il s'ouvre comme une appli, même sans internet.":"Dans Safari, touche le bouton de partage puis « Sur l'écran d'accueil ». Ouvre ensuite le jeu depuis son icône avant de commencer, car une partie commencée ici n'y apparaîtrait pas.";$('iY').hidden=!ask;
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;offer()});addEventListener('appinstalled',()=>{ask=null;offer()});
$('iY').onclick=async()=>{const a=ask;ask=null;await a.prompt();offer()};$('iN').onclick=()=>{try{localStorage.setItem('ascension.install','non')}catch{}$('inst').hidden=true};
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---- minuit ---- */
const tick=()=>{const n=iso(new Date());if(n!==today){const t=cur===today;today=n;if(t)cur=n;draw();retour()}};setInterval(tick,20000);document.addEventListener('visibilitychange',tick);
boot();
}
