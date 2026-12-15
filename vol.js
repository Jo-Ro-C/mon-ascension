/* L'envol en parapente, d'un sommet au pied de la montagne suivante.
   envol({hero, scr, homme, de, vers, k, ici, change, fin}) : hero, la fenêtre ; homme, le dessin du grimpeur assis ; toile, le numéro de sa voile ; scr, ce qui défile ; de et vers, deux entrées de Route.M ;
   k(), la taille d'une unité du dessin ; ici(), la place du grimpeur dans hero ; change() passe à la nouvelle montagne ; fin() à l'arrivée. */
window.vVol='4.7';
const envol=(()=>{
  const{P,C,L,G,E,S,mix}=Route.outils,lim=x=>Math.max(0,Math.min(1,x)),part=(t,a,b)=>lim((t-a)/(b-a)),doux=x=>x*x*(3-2*x),sort=x=>1-(1-x)**3,va=(a,b,k)=>a+(b-a)*k;
  /* les voiles de la boutique : 0 rouge, 1 arc-en-ciel, 2 étoilée, 3 en flammes, 4 montgolfière, 5 dorée ; 9 : la fusée, pour aller dans l'espace */
  const BANDES=[['#cf3519','#ffc52e','#ffffff','#cf3519','#ffffff','#ffc52e','#cf3519'],['#e0324a','#ff8a1f','#ffd92e','#2fb36a','#2fb3d8','#2f6fe0','#8b55d6'],['#1b2560','#232f78','#2b3a90','#3346a6','#2b3a90','#232f78','#1b2560'],['#2a1230','#34163a','#3e1a42','#471e49','#3e1a42','#34163a','#2a1230'],null,['#c98a0a','#ffc52e','#ffe36a','#fff6c9','#ffe36a','#ffc52e','#c98a0a']];
  const ETOILE='M0,-8L2.3,-2.6L8,-2.3L3.5,1.4L5.1,7L0,3.7L-5.1,7L-3.5,1.4L-8,-2.3L-2.3,-2.6Z';
  const ballon=()=>{const b='M-11,-62C-30,-84 -62,-100 -62,-134C-62,-168 -32,-188 0,-188C32,-188 62,-168 62,-134C62,-100 30,-84 11,-62Z';
    return L('M-11,-62L-17,-20M11,-62L21,-20M-5,-62L-6,-20M5,-62L10,-20','#2a1230',1.3,'opacity=".7"')+`<clipPath id="vv"><path d="${b}"/></clipPath><g clip-path="url(#vv)">${P('M-70,-190H70V-60H-70Z','#e2452c')+P('M-44,-190C-54,-150 -50,-110 -12,-60H-4C-22,-110 -24,-150 -18,-190ZM44,-190C54,-150 50,-110 12,-60H4C22,-110 24,-150 18,-190Z','#ffe9c9')+P('M-70,-146H70V-124H-70Z','#2f8fe0')+[-46,-23,0,23,46].map(x=>G(x,-135,.95,P(ETOILE,'#ffe36a'))).join('')+P('M24,-190H80V-60H8C40,-100 46,-150 24,-190Z','#2a1230','opacity=".15"')}</g>`+P('M-12,-64H12V-59H-12Z','#8a2413')+P('M-3,-58C-5,-51 0,-50 0,-45C4,-49 5,-53 3,-58Z','#ffc52e')};
  const nacelle=()=>P('M-19,-21H23L20,4H-16Z','#b0763f')+L('M-18,-14H22M-17.500,-8H21.500M-17,-2H21','#7c4a2a',1.2)+L('M-11,-20L-9.500,3M-3,-20L-2.500,3M5,-20V3M13,-20L12,3','#7c4a2a',1)+P('M-21,-24H25V-19H-21Z','#8a4f26');
  const fusee=()=>G(0,-8,2.4,S.fusee())+P('M-9,-4C-12,14 -4,30 0,44C4,30 12,14 9,-4Z','#ff8a1f')+P('M-5,-4C-7,8 -2,20 0,30C2,20 7,8 5,-4Z','#ffd23f');
  const voile=(n=0)=>{if(n===9)return fusee();if(n===4)return ballon();const b='M-92,-118C-84,-170 84,-170 92,-118C70,-137 -70,-137 -92,-118Z';
    const deco=n===5?[[-60,-140,.7],[0,-150,.9],[60,-140,.7]].map(([x,y,s])=>G(x,y,s,P(ETOILE,'#ffffff'))).join(''):n===2?[[-72,-134,.8],[-52,-149,.6],[-33,-142,1],[-9,-151,.7],[10,-139,.6],[30,-149,1.05],[53,-141,.65],[72,-134,.85]].map(([x,y,s])=>G(x,y,s,P(ETOILE,'#ffe36a'))).join(''):n===3?P('M-96,-112C-90,-128 -86,-134 -82,-146C-76,-138 -72,-138 -66,-152C-58,-142 -52,-144 -44,-160C-36,-146 -28,-148 -20,-162C-12,-148 -4,-150 4,-163C12,-149 20,-148 28,-160C36,-146 44,-144 52,-156C58,-142 66,-142 72,-150C78,-138 84,-134 96,-112Z','#e2452c')+P('M-96,-112C-88,-124 -82,-126 -78,-135C-70,-130 -64,-132 -58,-142C-50,-134 -42,-136 -34,-147C-26,-138 -16,-138 -8,-149C0,-139 10,-138 18,-148C26,-137 36,-136 42,-145C50,-134 58,-134 64,-140C72,-130 82,-126 96,-112Z','#ff8a1f')+P('M-96,-112C-80,-122 -74,-124 -68,-128C-56,-128 -50,-132 -44,-134C-32,-132 -22,-134 -14,-139C0,-133 8,-134 18,-138C28,-132 40,-132 48,-135C58,-128 74,-124 96,-112Z','#ffd92e'):'';
    return L('M-88,-120L-5,-33M-56,-129L-5,-33M-22,-132L-5,-33M88,-120L7,-33M56,-129L7,-33M22,-132L7,-33','#2a1230',1.1,'opacity=".6"')
    +`<clipPath id="vv"><path d="${b}"/></clipPath><g clip-path="url(#vv)">${BANDES[n].map((c,i)=>{const x=-92+i*26.3;return P(`M${x},-110Q${x*.8},-150 ${x*.72},-176H${(x+26.4)*.72}Q${(x+26.4)*.8},-150 ${x+26.4},-110Z`,c)}).join('')}${deco}${P('M-92,-118C-70,-137 70,-137 92,-118C70,-129 -70,-129 -92,-118Z','#2a1230','opacity=".28"')}${P('M30,-176H100V-110H52C56,-140 46,-160 30,-176Z','#2a1230','opacity=".13"')}</g>`};
  const MONT='M-146,118C-110,88 -94,58 -68,30C-56,16 -48,20 -38,4C-24,-20 -16,-38 -2,-40C12,-38 20,-16 34,2C44,16 56,14 66,30C90,60 112,90 146,118Z';
  let jeton=0,hasard=1;const al=()=>{hasard=(hasard*16807)%2147483647;return hasard/2147483647};
  const rang=(w,h,n,s,c)=>{let o='';for(let i=0;i<n;i++)o+=G((i/n*w+al()*w/n*.5).toFixed(0),(h+al()*s*14).toFixed(0),(s*(.85+al()*.4)).toFixed(2),S.nuage(c[0],c[1+i%3]));return o};
  const envol=function({hero,scr,homme,toile=0,de,vers,k,ici,change,fin}){
    const moi=++jeton,W=hero.clientWidth,H=hero.clientHeight,A=de.som,B=vers.som,e=document.createElement('div');hasard=4711;
    const titre=`<div class="v-titre"><span>${vers.titre||'Nouvelle montagne'}</span><strong>${vers.nom}</strong></div>`;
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
      <g data-n="vol"><g data-n="toile">${voile(toile)}</g><g data-n="homme">${toile===9?'':homme}${toile===4?nacelle():''}</g></g>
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
  /* le même dessin, immobile, pour la boutique ; l'identifiant change pour ne pas gêner les autres */
  let nb=0;envol.image=(n,homme='')=>(voile(n)+homme+(n===4&&homme?nacelle():'')).replaceAll('vv',`vb${++nb}`);
  return envol;
})();
