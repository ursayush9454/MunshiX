const ROOT=new URL('../',document.currentScript.src).href; // site jis folder me ho
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

addEventListener('scroll',()=>$('#nav').classList.toggle('stuck',scrollY>10));
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('#nav nav').classList.toggle('open'));
$$('#nav nav a').forEach(a=>{if(a.pathname===location.pathname)a.setAttribute('aria-current','page')});
$$('nav a').forEach(a=>a.onclick=()=>$('#nav nav').classList.remove('open'));

// dynamic features (data.js se)
const card=f=>`<a class="card reveal" href="${ROOT}feature/?id=${f[0]}"><i>${f[1]}</i><h3>${f[3]}</h3><p>${f[4]}</p></a>`;
const list=$('#list');let cat='All';
function draw(){const q=($('#q')?.value||'').toLowerCase();
  const r=FEATURES.filter(f=>(cat==='All'||f[2]===cat)&&f.join(' ').toLowerCase().includes(q)).slice(0,+list.dataset.limit||99);
  list.innerHTML=r.map(card).join('')||'<p>No feature found. Try another word.</p>';}
if(list){draw();if($('#q')){$('#q').oninput=()=>{draw();list.querySelectorAll('.reveal').forEach(e=>e.classList.add('show'))};
  $('#cats').innerHTML=['All',...new Set(FEATURES.map(f=>f[2]))].map(c=>`<button>${c}</button>`).join('');
  $$('#cats button').forEach(b=>b.onclick=()=>{cat=b.textContent;$('#q').oninput()});}}
if($('#detail')){const f=FEATURES.find(x=>x[0]===new URLSearchParams(location.search).get('id'))||FEATURES[0];
  document.title=f[3]+' | MunshiX';
  $('#detail').innerHTML=`<section class="band"><h1>${f[1]} ${f[3]}</h1><p>${f[4]}</p></section><section><h2 class="reveal">How it helps your work</h2><p class="intro">${MORE[f[0]]}</p><h2 class="reveal">What this feature includes</h2><div class="grid">${f[5].split('|').map(p=>`<article class="card reveal"><h3>✔ ${p}</h3></article>`).join('')}</div><h2 class="rel">More features</h2><div class="grid">${FEATURES.filter(x=>x[2]===f[2]&&x!==f).map(card).join('')}</div></section>`;}

// poori site par scan effect
$$('main h2,.steps li,.plan,.faq details,.box,blockquote,.trust,tr').forEach(e=>e.classList.add('reveal'));

// scroll reveal
const io=new IntersectionObserver(list=>list.forEach(x=>{
  if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}
}),{threshold:.15});
$$('.reveal').forEach(el=>io.observe(el));

// number counters
if(!calm)$$('[data-count]').forEach(el=>{
  const end=+el.dataset.count,start=performance.now();
  const tick=t=>{const p=Math.min(Math.max((t-start)/1600,0),1);el.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
});

// 3D tilt on dashboard
const stage=$('.stage'),dash=$('#dash');
if(!calm&&stage){
  stage.onmousemove=e=>{const r=stage.getBoundingClientRect();
    dash.style.transform=`rotateY(${-6+((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*7}deg)`};
  stage.onmouseleave=()=>dash.style.transform='';
}

// workflow steps light up one by one
const steps=$$('.steps li');let n=0;
if(!calm)setInterval(()=>{steps.forEach((s,i)=>s.classList.toggle('active',i===n));n=(n+1)%steps.length},1400);

// plan duration
$$('.switch button').forEach(b=>b.onclick=()=>{
  $$('.switch button').forEach(x=>x.classList.toggle('on',x===b));
  $$('[data-m1]').forEach(el=>el.textContent=el.dataset[b.dataset.p]);
});

// FAQ search
if($('#faqq'))$('#faqq').oninput=e=>$$('.faq details').forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(e.target.value.toLowerCase()));

// forms (demo only: password save nahi hota; asli login ke liye backend chahiye)
$$('form[data-kind]').forEach(f=>f.onsubmit=e=>{e.preventDefault();
  const d=Object.fromEntries(new FormData(f));delete d.password;
  if(f.dataset.kind==='contact'){open('https://wa.me/918750200899?text='+encodeURIComponent(`MunshiX enquiry\nName: ${d.name}\nFirm: ${d.firm}\n${d.msg}`),'_blank','noopener');
    f.querySelector('output').textContent='WhatsApp is opening. Press Send there.';return}
  if(f.dataset.kind==='signup')try{localStorage.setItem('mx-user',d.email)}catch{}
  f.querySelector('output').textContent={contact:'Demo: your message has not been sent.',signup:'Demo account created. A backend is needed for real signup.',login:'Demo: real login is not connected yet.'}[f.dataset.kind];
});

// hero: typing, bill pipeline, particles
if($('#type')&&!calm){
  const W=['reads your bills','finds the GSTIN','catches duplicates','updates your books'];let i=0,c=0,del=false;
  (function type(){const w=W[i];c+=del?-1:1;$('#type').textContent=w.slice(0,c);let t=del?35:70;
    if(c===w.length){del=true;t=1300}else if(!c){del=false;i=(i+1)%W.length}setTimeout(type,t)})();
  const P=['📄 Bill received','🔍 AI reading invoice','🛡️ GSTIN and tax check','📗 Posted to books'];let k=0;
  setInterval(()=>$('#stage').textContent=P[++k%P.length],2000);
  const cv=$('#net'),x=cv.getContext('2d');let dots=[];
  const size=()=>{cv.width=cv.parentElement.parentElement.clientWidth;cv.height=cv.parentElement.parentElement.clientHeight;
    dots=Array.from({length:Math.min(60,cv.width/20)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,a:Math.random()-.5,b:Math.random()-.5}))};
  size();addEventListener('resize',size);
  (function loop(){x.clearRect(0,0,cv.width,cv.height);x.fillStyle=x.strokeStyle='#089a36';
    dots.forEach((p,n)=>{p.x+=p.a*.6;p.y+=p.b*.6;if(p.x<0||p.x>cv.width)p.a*=-1;if(p.y<0||p.y>cv.height)p.b*=-1;
      x.globalAlpha=.5;x.fillRect(p.x,p.y,3,3);
      dots.slice(n+1).forEach(q=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){x.globalAlpha=(1-d/110)*.3;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}})});
    requestAnimationFrame(loop)})();
}

// feature cards: cursor spotlight
addEventListener('pointermove',e=>{const c=e.target.closest?.('a.card');if(!c)return;
  const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});

// scale the dashboard to fit its space (phones get the simple layout from CSS)
if($('#dash')){const side=matchMedia('(min-width:1101px) and (orientation:landscape)');
  const fit=()=>{let z=1;if(innerWidth>600){z=Math.min(1,$('.stage').clientWidth/896);
    if(side.matches)z=Math.min(.94,z,Math.max(.5,(innerHeight-130)/640));}
    $('#dash').style.zoom=z};
  fit();addEventListener('resize',fit);}
