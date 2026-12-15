'use strict';
window.vAmbiance='4.7';
/* L'ambiance sonore de la route, fabriquée par le navigateur, sans aucun fichier son :
   le vent, la pluie, le grondement du volcan, les oiseaux, les grillons la nuit et le feu de camp.
   Ambiance.activer(oui) doit suivre un appui (le navigateur l'exige).
   Ambiance.regler({vent, pluie, grondement, oiseaux, tropical, grillons, feu}) : chaque valeur va de 0 à 1 ; null pour le silence. */
window.Ambiance=(()=>{
  let ac=null,M=null,L=null,voulu=false,sc={},h=0,rafale=0;const quand={o:0,g:0,f:0},R=Math.random;
  const vers=(p,v,t)=>p.setTargetAtTime(v,ac.currentTime,t);
  function monter(){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
    try{ac=new C()}catch{return false}
    M=ac.createGain();M.gain.value=0;const k=ac.createDynamicsCompressor();M.connect(k).connect(ac.destination);
    /* un bruit blanc et un bruit « brun », plus sourd, de 4 secondes chacun, joués en boucle */
    const n=ac.sampleRate*4,B=ac.createBuffer(1,n,ac.sampleRate),Br=ac.createBuffer(1,n,ac.sampleRate),b=B.getChannelData(0),r=Br.getChannelData(0);let x=0;
    for(let i=0;i<n;i++){b[i]=R()*2-1;x=(x+.02*(R()*2-1))/1.02;r[i]=x*3.5}
    const boucle=(buf,type,f,q)=>{const s=ac.createBufferSource(),fi=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;s.loop=true;fi.type=type;fi.frequency.value=f;fi.Q.value=q;g.gain.value=0;s.connect(fi).connect(g).connect(M);s.start(0,R()*3);return{g,fi}};
    L={vent:boucle(B,'bandpass',450,.6),souffle:boucle(Br,'lowpass',320,.5),pluie:boucle(B,'highpass',3200,.4),grond:boucle(Br,'lowpass',85,.7),braise:boucle(Br,'lowpass',520,.6),B};
    return true;
  }
  /* un son court : une note qui glisse de f0 à f1, placée à gauche ou à droite */
  function note(t,f0,f1,d,v,pan){
    const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.25);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);
    if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p).connect(M)}else g.connect(M);o.start(t);o.stop(t+d+.03);
  }
  function chant(t,tropical){
    const pan=R()*1.6-.8,v=.05+R()*.04;
    if(tropical&&R()<.45){const f=650+R()*500,n=2+(R()*3|0);for(let i=0;i<n;i++)note(t+i*.3,f,f*1.55,.24,v*1.2,pan);return}
    const f=2500+R()*2300,n=2+(R()*5|0),d=.06+R()*.07;for(let i=0;i<n;i++){const a=f*(.88+R()*.26);note(t+i*d*1.35,a,a*(R()<.5?1.35:.72),d,v,pan)}
  }
  function grillon(t){const f=4200+R()*400,pan=R()*1.4-.7;for(let i=0;i<3;i++)note(t+i*.05,f,f*1.02,.035,.014,pan)}
  function crepite(t){
    const s=ac.createBufferSource(),fi=ac.createBiquadFilter(),g=ac.createGain(),d=.006+R()*.025;s.buffer=L.B;fi.type='highpass';fi.frequency.value=1200+R()*2600;
    g.gain.setValueAtTime(.03+R()*.08,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(fi).connect(g).connect(M);s.start(t,R()*3,d+.01);
  }
  function battre(){
    if(!ac||ac.state!=='running')return;const t=ac.currentTime,v=sc.vent||0;
    if(t>rafale){rafale=t+1.5+R()*2.5;const k=.5+R()*.7;vers(L.vent.g.gain,v*.18*k,.9);vers(L.souffle.g.gain,v*.25*k,1.2);vers(L.vent.fi.frequency,280+R()*450+v*350,1.3)}
    vers(L.pluie.g.gain,(sc.pluie||0)*.16,.8);vers(L.grond.g.gain,(sc.grondement||0)*.55,1);vers(L.braise.g.gain,(sc.feu||0)*.06,.5);
    if(sc.oiseaux>0&&t>quand.o){quand.o=t+(1.2+R()*5)/sc.oiseaux;chant(t+R()*.2,sc.tropical)}
    if(sc.grillons>0&&t>quand.g){quand.g=t+.5+R()*.6;grillon(t+.05)}
    if(sc.feu>0&&t>quand.f){quand.f=t+.03+R()*R()*.5;crepite(t+.05)}
  }
  function activer(on){
    voulu=on;
    if(on){if(!ac&&!monter())return;ac.resume().catch(()=>{});vers(M.gain,.9,.6);if(!h)h=setInterval(battre,200)}
    else if(ac){vers(M.gain,0,.2);clearInterval(h);h=0;setTimeout(()=>{if(!voulu)ac.suspend().catch(()=>{})},900)}
  }
  document.addEventListener('visibilitychange',()=>{if(ac&&voulu)(document.hidden?ac.suspend():ac.resume()).catch(()=>{})});
  return{activer,regler:s=>{sc=s||{}},etat:()=>({voulu,ctx:ac?.state||'',sc})};
})();
