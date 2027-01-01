{
document.querySelectorAll('.pan').forEach(p=>{const q=s=>p.querySelector(s),rows=[...p.querySelectorAll('li')],y=q('.y'),n=q('.n'),a=q('.a'),m=q('.gate p'),first=m.cloneNode(true);
const say=s=>{const [h,t]=s.split('|'),b=document.createElement('b');b.textContent=h;m.replaceChildren(b,t)};
const done=s=>{say(s);y.hidden=n.hidden=true;a.hidden=false;a.focus({preventScroll:true})};
y.onclick=()=>done(p.dataset.yes);n.onclick=()=>done(p.dataset.no);
a.onclick=()=>{a.hidden=true;y.hidden=n.hidden=false;y.disabled=n.disabled=true;rows.forEach(r=>r.classList.add('w'));say(p.dataset.run);
rows.forEach((r,i)=>setTimeout(()=>{r.classList.remove('w');if(i===rows.length-1){m.replaceChildren(...first.cloneNode(true).childNodes);y.disabled=n.disabled=false}},700*(i+1)))}});
document.querySelectorAll('form[data-to]').forEach(f=>{const K='pt-form',els=[...f.querySelectorAll('input,select,textarea')],box=f.querySelector('.ready');
try{const o=JSON.parse(sessionStorage.getItem(K)||'{}');els.forEach(e=>{if(e.tagName!=='SELECT'&&o[e.name])e.value=o[e.name]})}catch{}
const E=f.elements,kq=new URLSearchParams(location.search).get('konu'),ko=kq&&[...E.hizmet.options].find(o=>o.dataset.k===kq);if(ko)E.hizmet.value=ko.value;const ta=E.mesaj,ct=f.querySelector('.say'),count=()=>{ct.textContent=ta.value.length+' / '+ta.maxLength;ct.classList.toggle('dolu',ta.value.length>=ta.maxLength)};count();
const grp=(d,p)=>[d.slice(0,3),d.slice(3,6),d.slice(6,8),d.slice(8,10)].filter(Boolean).join(' ');
const tel=v=>{v=v.trim();let d=v.replace(/[^0-9]/g,'');if(!d)return v[0]==='+'?'+':'';let plus=v[0]==='+';if(!plus&&d.startsWith('00')){plus=true;d=d.slice(2);if(!d)return '+'}
if(!plus){d=d.replace(/^0/,'');if(!d)return '0';if(d.startsWith('90'))plus=true;else return '0'+grp(d.slice(0,10))}
if(d.startsWith('90'))return ('+90 '+grp(d.slice(2).replace(/^0/,'').slice(0,10))).trim();return '+'+d.slice(0,15)};
const mask=e=>{const n=x=>x.replace(/[^0-9]/g,'').length,raw=e.value,left=n(raw.slice(0,e.selectionStart)),end=e.selectionStart===raw.length,out=tel(raw);if(out===raw)return;e.value=out;if(end)return;let k=left+(out[0]==='0'&&raw.trim()[0]!=='0'?1:0),p=0;while(k>0&&p<out.length)if(/[0-9]/.test(out[p++]))k--;e.setSelectionRange(p,p)};
const rule={ad:v=>/^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u.test(v)&&(v.match(/\p{L}/gu)||[]).length>1,sirket:v=>v.length>1&&/[\p{L}0-9]/u.test(v)&&!/[<>{}]/.test(v),eposta:v=>/^[a-z0-9_%+-]+([.][a-z0-9_%+-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?[.])+[a-z]{2,}$/i.test(v),telefon:v=>{const d=v.replace(/[^0-9]/g,'');return v[0]==='+'&&!d.startsWith('90')?/^[1-9][0-9]{7,14}$/.test(d):/^[2-58][0-9]{9}$/.test(d.replace(/^(90|0)/,''))},mesaj:v=>v.length>9};
const chk=e=>{const v=e.value.trim(),d=e.dataset,m=!v?(e.required?d.req:''):d.at&&!v.includes('@')?d.at:rule[e.name](v)?'':d.bad,o=document.getElementById(e.id+'-er');o.textContent=m;o.hidden=!m;e.setAttribute('aria-invalid',!!m);return !m};
const chks=els.filter(e=>rule[e.name]);chks.forEach(e=>e.addEventListener('blur',()=>{if(e.value.trim()||e.getAttribute('aria-invalid')==='true')chk(e)}));if(E.telefon.value)mask(E.telefon);
f.oninput=ev=>{const g=ev.target;if(g===E.telefon)mask(g);if(g===ta)count();if(g.getAttribute('aria-invalid')==='true')chk(g);box.hidden=true;try{sessionStorage.setItem(K,JSON.stringify(Object.fromEntries(els.map(e=>[e.name,e.value]))))}catch{}};
const say=(ok,pre)=>{const [h,t]=(pre?box.dataset.pre:ok?box.dataset.ok:box.dataset.err).split('|'),p=document.createElement('p'),b=document.createElement('b');b.textContent=h;p.append(b,' '+t+' ');if(!ok&&!pre){const a=document.createElement('a');a.href='mailto:'+f.dataset.to;a.textContent=f.dataset.to;p.append(a)}box.replaceChildren(p);box.classList.toggle('ok',ok);box.hidden=false;box.scrollIntoView({block:'nearest'})};
f.onsubmit=async e=>{e.preventDefault();const bad=chks.filter(x=>!chk(x));if(bad.length){bad[0].focus();return}if(!/(^|[.])parlakteknoloji[.]com$|^localhost$/.test(location.hostname)){say(false,true);return}const btn=f.querySelector('button'),old=btn.textContent,data={_subject:'Parlak Teknoloji: '+f.dataset.sub,_template:'table',_honey:f.elements._honey.value};
els.forEach(x=>{if(x.name[0]!=='_'&&x.value.trim())data[x.name==='eposta'?'email':x.labels[0].firstChild.textContent.replace(/[(].*/,'').trim()]=x.value.trim()});
btn.disabled=true;btn.textContent=btn.dataset.busy;let ok=false;
try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),20000),res=await fetch('https://formsubmit.co/ajax/'+f.dataset.to,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});clearTimeout(tm);const j=await res.json();ok=res.ok&&String(j.success)==='true';if(!ok)console.warn('form:',res.status,j.message)}catch(x){console.warn('form:',String(x))}
btn.disabled=false;btn.textContent=old;if(ok){f.reset();count();try{sessionStorage.removeItem(K)}catch{}}say(ok)}});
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
document.querySelectorAll('.alt').forEach(a=>{a.addEventListener('click',()=>document.activeElement.blur());a.addEventListener('keydown',e=>{if(e.key==='Escape')document.activeElement.blur()})});
document.addEventListener('click',e=>document.querySelectorAll('.menu[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false}));
}