{
document.querySelectorAll('.pan').forEach(p=>{const q=s=>p.querySelector(s),rows=[...p.querySelectorAll('li')],y=q('.y'),n=q('.n'),a=q('.a'),m=q('.gate p'),first=m.cloneNode(true);
const say=s=>{const [h,t]=s.split('|'),b=document.createElement('b');b.textContent=h;m.replaceChildren(b,t)};
const done=s=>{say(s);y.hidden=n.hidden=true;a.hidden=false;a.focus({preventScroll:true})};
y.onclick=()=>done(p.dataset.yes);n.onclick=()=>done(p.dataset.no);
a.onclick=()=>{a.hidden=true;y.hidden=n.hidden=false;y.disabled=n.disabled=true;rows.forEach(r=>r.classList.add('w'));say(p.dataset.run);
rows.forEach((r,i)=>setTimeout(()=>{r.classList.remove('w');if(i===rows.length-1){m.replaceChildren(...first.cloneNode(true).childNodes);y.disabled=n.disabled=false}},700*(i+1)))}});
document.querySelectorAll('form[data-to]').forEach(f=>{const K='pt-form',els=[...f.querySelectorAll('input,select,textarea')],box=f.querySelector('.ready'),cp=f.querySelector('.c');
try{const o=JSON.parse(sessionStorage.getItem(K)||'{}');els.forEach(e=>{if(e.tagName!=='SELECT'&&o[e.name])e.value=o[e.name]})}catch{}
f.oninput=()=>{box.hidden=true;try{sessionStorage.setItem(K,JSON.stringify(Object.fromEntries(els.map(e=>[e.name,e.value]))))}catch{}};
f.onsubmit=e=>{e.preventDefault();const txt=els.filter(x=>x.value).map(x=>x.labels[0].firstChild.textContent.trim()+': '+x.value).join('\n');
f.querySelector('.ready a').href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('Parlak Teknoloji: '+f.dataset.sub)+'&body='+encodeURIComponent(txt);box.hidden=false;cp.onclick=()=>navigator.clipboard?.writeText(txt).then(()=>cp.textContent=cp.dataset.ok,()=>{});box.scrollIntoView({block:'nearest'})}});
document.querySelectorAll('.acc').forEach(a=>{const ss=[...a.children];ss.forEach(x=>x.firstElementChild.onclick=()=>ss.forEach(y=>{y.classList.toggle('on',y===x);y.firstElementChild.setAttribute('aria-expanded',y===x)}))});
document.querySelectorAll('.arr').forEach(a=>{const u=a.closest('.in').querySelector('.sto'),go=d=>u.scrollBy({left:d*(u.firstElementChild.offsetWidth+18),behavior:'smooth'});a.children[0].onclick=()=>go(-1);a.children[1].onclick=()=>go(1)});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.hero canvas').forEach(c=>{const x=c.getContext('2d'),N=15;let W=0,H=0,on=false,vis=true;
const y=(i,u,t)=>{const k=Math.max(0,Math.min(1,(u-.38)/.3)),e=k*k*(3-2*k),mess=H*(.42+.34*Math.sin(i*2.4+u*5.2+t*.35)*Math.cos(i*1.3-u*3.1+t*.22)),line=H*(.14+.6*i/(N-1));return mess*(1-e)+line*e};
const draw=ms=>{const t=ms/1000;x.clearRect(0,0,W,H);const nar=W<760;for(let i=0;i<N;i++){x.beginPath();for(let u=0;u<=1.001;u+=.0125){const px=u*W,py=y(i,u,t);u?x.lineTo(px,py):x.moveTo(px,py)}
const g=x.createLinearGradient(0,0,W,0),a=nar?.5:1;g.addColorStop(0,'rgba(108,146,205,'+.1*a+')');g.addColorStop(.5,'rgba(108,146,205,'+.32*a+')');g.addColorStop(.7,'rgba(141,184,234,'+.85*a+')');g.addColorStop(1,'rgba(141,184,234,'+.35*a+')');x.strokeStyle=g;x.lineWidth=1.6;x.stroke();
const u=((t*.055+i*.137)%1),px=u*W;x.beginPath();x.arc(px,y(i,u,t),u>.68?4.500:3,0,7);x.fillStyle=u>.68?'rgba(255,255,255,'+(nar?.6:1)+')':'rgba(141,184,234,.55)';x.fill()}};
const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;if(!W)return;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);draw(9000)};
const loop=ms=>{if(!on)return;if(W)draw(ms+9000);requestAnimationFrame(loop)};
new ResizeObserver(size).observe(c);size();
if(!still)new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(loop)}else if(!v)on=false}).observe(c)});
document.addEventListener('click',e=>document.querySelectorAll('.menu[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false}));
}