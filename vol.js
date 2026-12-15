/* L'envol en parapente, d'un sommet au pied de la montagne suivante.
   envol({hero, scr, de, vers, k, ici, change, fin}) : hero, la fenêtre ; scr, ce qui défile ; de et vers, deux entrées de Route.M ;
   k(), la taille d'une unité du dessin ; ici(), la place du grimpeur dans hero ; change() passe à la nouvelle montagne ; fin() à l'arrivée. */
window.vVol='3.0';
const envol=(()=>{
  const{P,C,L,G,E,S,mix}=Route.outils,lim=x=>Math.max(0,Math.min(1,x)),part=(t,a,b)=>lim((t-a)/(b-a)),doux=x=>x*x*(3-2*x),sort=x=>1-(1-x)**3,va=(a,b,k)=>a+(b-a)*k;
  const voile=()=>{const b='M-92,-118C-84,-170 84,-170 92,-118C70,-137 -70,-137 -92,-118Z';
    return L('M-88,-120L-5,-33M-56,-129L-5,-33M-22,-132L-5,-33M88,-120L7,-33M56,-129L7,-33M22,-132L7,-33','#2a1230',1.1,'opacity=".6"')
    +`<clipPath id="vv"><path d="${b}"/></clipPath><g clip-path="url(#vv)">${['#cf3519','#ffc52e','#ffffff','#cf3519','#ffffff','#ffc52e','#cf3519'].map((c,i)=>{const x=-92+i*26.3;return P(`M${x},-110Q${x*.8},-150 ${x*.72},-176H${(x+26.4)*.72}Q${(x+26.4)*.8},-150 ${x+26.4},-110Z`,c)}).join('')}${P('M-92,-118C-70,-137 70,-137 92,-118C70,-129 -70,-129 -92,-118Z','#2a1230','opacity=".28"')}${P('M30,-176H100V-110H52C56,-140 46,-160 30,-176Z','#2a1230','opacity=".13"')}</g>`};
  const homme=`<g class="jambes"><path d="M-2,-13L9,-8M3,-13L14,-6" stroke="#2b3a67" stroke-width="5" stroke-linecap="round"/><path d="M8,-7l5,2M13,-5l5,2" stroke="#1b1024" stroke-width="3.6" stroke-linecap="round"/></g><rect x="-14" y="-30" width="10" height="17" rx="4" fill="#1f8f6a"/><rect x="-14" y="-33" width="10" height="5" rx="2.500" fill="#ffe9c9"/><path d="M-6,-28C-6,-33 7,-33 7,-28L6,-11H-6Z" fill="#f0482d"/><path d="M2,-32C7,-32 7,-29 7,-28L6,-11H2Z" fill="#b92f17"/><path d="M-4,-27L-8,-42M5,-27L11,-42" stroke="#f0482d" stroke-width="4.200" stroke-linecap="round"/><circle cx="1.500" cy="-38" r="6.600" fill="#f4bf95"/><path d="M-5.600,-39C-6,-48 8,-48 8.400,-39Z" fill="#ffc52e"/><circle cx="1.400" cy="-47" r="2.400" fill="#fff"/><circle cx="5" cy="-37" r="1" fill="#2a1230"/>`;
  const MONT='M-146,118C-110,88 -94,58 -68,30C-56,16 -48,20 -38,4C-24,-20 -16,-38 -2,-40C12,-38 20,-16 34,2C44,16 56,14 66,30C90,60 112,90 146,118Z';
  let jeton=0,hasard=1;const al=()=>{hasard=(hasard*16807)%2147483647;return hasard/2147483647};
  const rang=(w,h,n,s,c)=>{let o='';for(let i=0;i<n;i++)o+=G((i/n*w+al()*w/n*.5).toFixed(0),(h+al()*s*14).toFixed(0),(s*(.85+al()*.4)).toFixed(2),S.nuage(c[0],c[1+i%3]));return o};
  return function envol({hero,scr,de,vers,k,ici,change,fin}){
    const moi=++jeton,W=hero.clientWidth,H=hero.clientHeight,A=de.som,B=vers.som,e=document.createElement('div');hasard=4711;
    const titre=`<div class="v-titre"><span>Nouvelle montagne</span><strong>${vers.nom}</strong></div>`;
    const finir=()=>{if(moi!==jeton)return;jeton++;if(!passe)change();passe=1;hero.classList.remove('en-vol','pose');e.remove();fin()};let passe=0;
    e.className='vol';
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){change();passe=1;e.innerHTML=titre;hero.append(e);e.firstChild.style.opacity=1;setTimeout(finir,2200);return}
    const ech=Math.min(1.2*k(),H/265),HZ=H*.6,r=W/390,q=Math.max(1,W/620),grand=2*W+400;
    const ciel=s=>`linear-gradient(${s.ciel[0]},${s.ciel[1]} 62%)`;
    e.innerHTML=`<div class="v-ciel" style="background:${ciel(A)}"></div><div class="v-ciel" style="background:${ciel(B)}"></div>
     <svg class="v-scene" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      <g data-n="astreA">${C(0,0,34,A.sol[1],'opacity=".5"')+C(0,0,24,A.sol[0])}</g><g data-n="astreB">${C(0,0,34,B.sol[1],'opacity=".5"')+C(0,0,24,B.sol[0])}</g>
      <g data-n="loinA">${P(MONT,A.are[1])+P('M-38,4C-24,-20 -16,-38 -2,-40C12,-38 20,-16 34,2L22,14L10,4L-2,18L-14,6L-26,16Z',de.B[3].s[3])}</g>
      <g data-n="loinB">${P(MONT,mix(B.are[1],B.ciel[1],.35))}<g data-n="quoi">${C(0,42,21,'#ffc52e','stroke="#2a1230" stroke-width="3"')}<text y="51.500" font-family="Lilita One,Impact,sans-serif" font-size="27" text-anchor="middle" fill="#2a1230">?</text></g></g>
      ${[0,1].map(v=>`<g data-n="mer${v}">${P(`M0,${HZ+26}H${W}V${H+9}H0Z`,[A,B][v].mer)}${[0,1,2].map(n=>`<g data-n="r${v}${n}">${rang(grand,HZ+[14,H*.12,H*.3][n],Math.ceil(grand/([88,120,190][n]*q)),[.8,1.25,2.1][n]*q,[A,B][v].nu)}</g>`).join('')}</g>`).join('')}
     </svg>
     <div class="v-voileblanc" style="background:${B.nu[0]}"></div>
     <svg class="v-scene" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      <g data-n="ombre">${E(0,0,34,11,'#16262c')+E(0,-2,12,5,'#16262c')}</g>
      <g data-n="vol"><g data-n="toile">${voile()}</g><g data-n="homme">${homme}</g></g>
      ${[...Array(20)].map((_,i)=>`<g data-n="b${i}">${S.nuage(B.nu[0],B.nu[1+i%3])}</g>`).join('')}
     </svg>${titre}<button type="button" class="v-passer">Passer</button>`;
    const n={},$=s=>e.querySelector(s);e.querySelectorAll('[data-n]').forEach(x=>n[x.dataset.n]=x);const[cA,cB]=e.querySelectorAll('.v-ciel'),blanc=$('.v-voileblanc'),ti=$('.v-titre'),sc=$('.v-scene');
    const tr=(x,s)=>x.setAttribute('transform',s),op=(x,o)=>{x.style.opacity=o;x.style.visibility=o>.004?'':'hidden'};
    $('.v-passer').onclick=finir;hero.append(e);hero.classList.add('en-vol');
    const d=ici(),s0=scr.scrollTop;let cible=null,t0=0;
    const FIN=10.9;
    function image(now){
      if(moi!==jeton)return;if(!t0)t0=now;const t=(now-t0)/1000;if(t>=FIN)return finir();
      /* ciel et mer de nuages */
      const dedans=doux(part(t,1.5,2.3)),cx=t-1.5,jour=doux(part(t,3.2,4.7));
      op(cA,passe?0:dedans);op(cB,passe?0:dedans*jour);op(sc,passe?0:dedans);op(n.astreA,1-jour);op(n.astreB,jour);op(n.mer1,jour);
      tr(n.astreA,`translate(${W*.8} ${H*.16+jour*60}) scale(${r>1?1.3:1})`);tr(n.astreB,`translate(${W*.8} ${H*.16+(1-jour)*40}) scale(${r>1?1.3:1})`);
      const u=part(t,1.5,5.6);tr(n.loinA,`translate(${va(W*.3,-W*.45,sort(u))} ${HZ-60*va(1.5,.6,u)*q}) scale(${va(1.5,.6,u)*q})`);
      const m=doux(part(t,1.9,5.6)),mz=va(.6,1.6,m**1.3)*q;tr(n.loinB,`translate(${va(W*1.2,W*.68,sort(m))} ${HZ-78*mz}) scale(${mz})`);tr(n.quoi,`translate(0 42) scale(${1+.07*Math.sin(t*7)}) translate(0 -42)`);
      for(const v of[0,1])[.07,.2,.52].forEach((s,i)=>tr(n[`r${v}${i}`],`translate(${-((cx*s*W*.8)%(W+200))-60} ${Math.sin(t*1.3+i)*3})`));
      /* on entre dans un grand nuage, puis il s'ouvre sur la nouvelle montagne */
      const ferme=doux(part(t,4.6,5.55)),ouvre=doux(part(t,5.85,7.4));
      op(blanc,t<5.75?part(t,5.15,5.6):1-part(t,5.9,6.7));
      for(let i=0;i<20;i++){const c=i%4,l=Math.floor(i/4),g=c<2?-1:1,x=W*(c+.5+(l%2?.28:-.22))/4,y=H*(l+.45+[.1,-.28,.3,-.08][(c+l)%4])/4.4;
        tr(n[`b${i}`],`translate(${x+g*(1-ferme)*W*.2+g*ouvre*W*(.75+.12*l)} ${y+(1-ferme)*H*1.15+ouvre*H*.07*(l-2)}) scale(${va(1.4,3.2+[0,.7,-.3,.4][(i*7+l)%4],ferme)*Math.max(r*.95,H/520)*(1+ouvre*.35)})`);op(n[`b${i}`],t<4.6?0:1-part(t,6.8,7.5))}
      if(!passe&&t>=5.7){passe=1;change();cible=ici()}
      /* le parapente */
      let x,y,a=0,sx=1,sy=1,z=ech,oo=0;
      if(t<5.7){const g=sort(part(t,.1,.75)),c=part(t,.65,1.1),h=doux(part(t,1,2.4));sx=va(.5,1,g);sy=va(.12,1,g)+Math.sin(g*Math.PI)*.06;
        scr.scrollTop=s0-h*110;
        x=d.x+c*26*ech;y=d.y+h*70-Math.abs(Math.sin(t*15))*3*(c>0&&h<.02?1:0);
        const bx=W*.4+Math.sin(t*1.1)*W*.03,by=H*.66+Math.sin(t*1.9)*H*.02;x=va(x,bx,h);y=va(y,by,h)-Math.sin(h*Math.PI)*H*.07;a=-9*Math.sin(h*Math.PI)+3.5*Math.sin(t*1.7)*h;
        z=ech*va(1,1.08,h)}
      else{const g=part(t,5.75,8.3),h=(1-g)**1.6,c=cible||d;x=c.x-h*W*.3+Math.sin(g*8.5)*W*.13*h;y=c.y-h*H*.46;a=Math.cos(g*8.5)*11*h;z=ech*va(1,1.12,h);
        oo=.3*(1-h*.55);tr(n.ombre,`translate(${x+h*70*ech} ${c.y-h*H*.16}) scale(${ech*va(1,1.500,h)})`);
        const f=doux(part(t,8.3,8.85));sx=1-f*.35;sy=1-f*.9;op(n.toile,1-part(t,8.75,9.1));const deb=t>8.7;hero.classList.toggle('pose',deb);op(n.homme,deb?0:1);if(deb)a=0}
      op(n.ombre,oo*(1-part(t,8.5,9)));tr(n.vol,`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(2)} 0 -80) scale(${z.toFixed(3)})`);
      tr(n.toile,`translate(0 -33) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(0 33)`);
      const p=part(t,8.35,8.85);ti.style.opacity=p*(1-part(t,10.4,10.85));ti.style.transform=`translate(-50%,${(1-sort(p))*30}px) scale(${.8+.2*sort(p)+Math.sin(p*Math.PI)*.06})`;
      requestAnimationFrame(image);
    }
    requestAnimationFrame(image);
  };
})();
