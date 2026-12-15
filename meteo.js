/* La météo au-dessus de la route : neige, pluie, sable ou braises. regler(type, force de 0 à 1) */
window.vMeteo='4.2';
const Meteo=toile=>{
  const ctx=toile.getContext('2d'),g=[];let type='',force=0,anim=0,tps=0;
  const R=Math.random,NB={neige:[170,2100],pluie:[190,1700],sable:[120,2900],braises:[110,3000]};
  const naitre=(w,h)=>({x:R()*w,y:R()*h,r:1.2+R()**2*3.2,f:R()*7});
  function passe(c,tr,f){ctx.beginPath();for(const p of g)f(p);if(tr){ctx.lineWidth=tr;ctx.strokeStyle=c;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}}
  const rond=(d,k=1)=>p=>{const r=p.r*k;ctx.moveTo(p.x+r+d,p.y+d);ctx.arc(p.x+d,p.y+d,r,0,7)};
  const PEINT={
    neige:()=>{passe('rgba(70,105,150,.35)',0,rond(1));passe('#fff',0,rond(0))},
    pluie:()=>{const f=d=>p=>{const l=9+p.r*4;ctx.moveTo(p.x+d,p.y);ctx.lineTo(p.x-l*.28+d,p.y+l)};ctx.lineCap='round';passe('rgba(16,66,66,.28)',1.6,f(1.4));passe('rgba(240,255,252,.85)',1.5,f(0))},
    sable:()=>{const f=d=>p=>{const l=14+p.r*11;ctx.moveTo(p.x,p.y+d);ctx.quadraticCurveTo(p.x+l*.5,p.y+d-3*Math.sin(p.f),p.x+l,p.y+d)};ctx.lineCap='round';passe('rgba(140,78,26,.3)',1.8,f(1.6));passe('rgba(255,244,214,.85)',1.6,f(0))},
    braises:()=>{passe('rgba(255,120,30,.28)',0,rond(0,2.3));passe('#ffc24a',0,rond(0,.85))}};
  const BOUGE={
    neige:(p,d,t)=>{p.y+=(26+p.r*17)*d;p.x+=(14+Math.sin(t/900+p.f)*16)*d},
    pluie:(p,d)=>{p.y+=(430+p.r*70)*d;p.x-=(120+p.r*20)*d},
    sable:(p,d,t)=>{p.x+=(210+p.r*90)*d;p.y+=Math.sin(t/500+p.f)*22*d},
    braises:(p,d,t)=>{p.y-=(24+p.r*15)*d;p.x+=Math.sin(t/600+p.f)*24*d}};
  function pas(t){
    const w=toile.clientWidth,h=toile.clientHeight,r=Math.min(1.5,devicePixelRatio||1),d=Math.min(.05,tps?(t-tps)/1000:0);tps=t;
    if(toile.width!==Math.round(w*r)||toile.height!==Math.round(h*r)){toile.width=Math.round(w*r);toile.height=Math.round(h*r)}
    ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h);
    const n=type?Math.round(force*Math.min(NB[type][0],w*h/NB[type][1])):0;
    if(!n||document.hidden){anim=0;g.length=0;return}
    while(g.length<n)g.push(naitre(w,h));g.length=n;
    PEINT[type]();
    for(const p of g){BOUGE[type](p,d,t);if(p.y>h+8){p.y=-8;p.x=R()*w*1.2}if(p.y<-12){p.y=h+6;p.x=R()*w}if(p.x>w+50)p.x=type==='sable'?-50:-6;if(p.x<-60)p.x=w+6}
    anim=requestAnimationFrame(pas);
  }
  return{regler(t,f){if(t!==type){type=t;g.length=0}force=Math.max(0,Math.min(1,f));if(force&&!anim){tps=0;anim=requestAnimationFrame(pas)}}};
};
