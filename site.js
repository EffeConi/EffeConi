{
const CAT=[
 {id:'swinging',href:'swinging.html',img:'img/o_swinging.jpg',n:'Swinging Stick',d:'Scultura cinetica a doppio pendolo',l:"Due aste in equilibrio che oscillano, si rovesciano e non ripetono mai lo stesso movimento. Una scultura che vive sulla scrivania o su una mensola."},
 {id:'tensegrity',href:'tensegrity.html',img:'img/o_tensegrity.jpg',n:'Tensegrity Table',d:'Il piano che galleggia nel vuoto',l:"Un tavolino in legno e plexiglas dove il piano sembra galleggiare a mezz'aria. Lo reggono solo corde sottili, tese al punto giusto."},
 {id:'hyperx',href:'hyperx.html',img:'img/o_hyperx.jpg',n:'Hyper-X Table',d:'Tavolino con piani in plexiglas',l:"Quattro gambe in legno si incrociano a X e si riaprono. Due dischi in plexiglas: quello in alto per esporre, quello in basso per dare stabilità."},
 {id:'trimaterica',href:'trimaterica.html',img:'img/o_trimaterica.jpg',n:'Scultura trimaterica',d:'Tre cornici, tre legni',l:"Tre cornici quadrate in tre legni diversi, una dentro l'altra e ruotate nello spazio. Dal chiaro allo scuro, dal grande al piccolo."},
 {id:'chiggio',href:'concentrica.html',img:'img/o_chiggio.jpg',n:'Struttura concentrica',d:'Omaggio a Ennio Chiggio',l:"Cornici quadrate in legno, una dentro l'altra, che portano lo sguardo fino al piccolo cubo al centro. Un omaggio all'arte ottica di Ennio Chiggio."},
 {id:'quadrati',href:'quadrati-spaziali.html',img:'img/o_quadrati.jpg',n:'Quadrati spaziali',d:'Omaggio a Ennio Chiggio',l:"Sette cornici di faggio che ruotano a spirale verso il centro, su una lastra trasparente staccata dal fondo scuro. Un quadro da parete che gioca con le ombre."},
 {id:'cubo',href:'cubo-infinito.html',img:'img/o_cubo.jpg',n:'Cubo infinito',d:'Linee che non finiscono mai',l:"Un cubo fatto solo di spigoli: seguendo un lato, la linea gira su se stessa e non finisce mai. Da ogni lato disegna una figura diversa."},
 {id:'quadro',href:'quadro-cinetico.html',img:'img/o_quadro.jpg',n:'Quadro cinetico',d:'Otto lancette in movimento',l:"Otto lancette nere a forma di T girano su un pannello effetto marmo: quattro in un senso e quattro nell'altro. Le muove un solo motorino, con le cinghie nascoste dietro il quadro."},
 {id:'respiro',href:'respiro-geometrico.html',img:'img/o_respiro.jpg',n:'Respiro Geometrico',d:'Sei triangoli che respirano',l:"Sei triangoli su un esagono effetto marmo si aprono e si richiudono piano, come un respiro. Tre girano in un senso e tre nell'altro."},
 {id:'iperboloide',href:'iperboloide.html',img:'img/o_iperboloide.jpg',n:'Iperboloide geometrico',d:'Listelli a torsione',l:"Listelli di legno tutti dritti che, inclinati con precisione, disegnano una curva. Sembra girare su se stesso anche quando è fermo."}
];
const media=window.MEDIA||[];
const th=document.getElementById('thumbs'),st=document.getElementById('stage');
let cur=0;
const home=document.getElementById('home');
if(home){home.innerHTML=CAT.map(o=>`<article class="hcard"><a class="pic" href="${o.href||'#contatti'}"><img src="${o.img}" alt="${o.n}" loading="lazy"></a><h3>${o.n}</h3><p>${o.l}</p>${o.href?`<a class="more" href="${o.href}">Più informazioni ›</a>`:'<span class="soon">Scheda in preparazione</span>'}</article>`).join('')}
if(th){
th.innerHTML=media.map((m,i)=>`<button aria-label="${m.alt}" aria-pressed="false" class="${m.t==='vid'?'play':''}" data-i="${i}"><img src="${m.th}" alt=""></button>`).join('');
function show(i){
  cur=(i+media.length)%media.length;const m=media[cur];
  const old=st.querySelector('img,video');if(old)old.remove();
  let el;
  if(m.t==='img'){el=document.createElement('img');el.src=m.src;el.alt=m.alt}
  else{el=document.createElement('video');el.src=m.src;el.muted=true;el.loop=true;el.playsInline=true;el.controls=true;el.autoplay=true;el.setAttribute('aria-label',m.alt)}
  st.prepend(el);
  th.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===cur));
}
th.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});
document.getElementById('prev').onclick=()=>show(cur-1);
document.getElementById('next').onclick=()=>show(cur+1);
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
if(media.length)show(0);
}
const ot=document.getElementById('others');
if(ot)ot.innerHTML=CAT.filter(o=>o.id!==window.PAGE).map(o=>`<a class="card" href="${o.href||'#altre'}"><img src="${o.img}" alt="${o.n}" loading="lazy"><h3>${o.n}</h3><p>${o.href?o.d:o.d+' · scheda in preparazione'}</p></a>`).join('');
const dg=document.getElementById('dgrid');
if(dg&&window.DET){dg.innerHTML=window.DET.map((d,i)=>`<figure><a href="#realizzazione" data-big="${d[1]}"><img src="${d[0]}" alt="${d[2]}" loading="lazy"></a><figcaption><b>${d[2]}</b>${d[3]}</figcaption></figure>`).join('');
 dg.addEventListener('click',e=>{const a=e.target.closest('a[data-big]');if(!a)return;const i=media.findIndex(m=>m.src===a.dataset.big);if(i>=0){show(i)}})}
const msg=document.getElementById('msg');
const ak=document.getElementById('ask');if(ak)ak.onclick=()=>{location.href='mailto:xpr240@gmail.com?subject='+encodeURIComponent('Informazioni: '+((document.querySelector('h1')||{}).textContent||'')).trim()};
const v=document.getElementById('vid');
if(v&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(x=>{x.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.4});io.observe(v)}
}
