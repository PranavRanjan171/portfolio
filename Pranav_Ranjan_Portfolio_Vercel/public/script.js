const menu=document.getElementById('menu');
const nav=document.getElementById('nav-links');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
const copy=document.getElementById('copy-email');
const status=document.getElementById('copy-status');
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('pranavranjan9647@gmail.com');copy.textContent='Copied';status.textContent='Email address copied.';setTimeout(()=>copy.textContent='Copy',2200)}catch(e){status.textContent='Copy failed. Select the email address to copy it manually.';copy.textContent='Select email'}});
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>{const current=link.hash==='#'+entry.target.id;link.classList.toggle('active',current);if(current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}})},{rootMargin:'-20% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s))}

/* Live 3D scene: vertices and faces are rotated in 3D, projected with perspective,
   sorted by depth, and drawn in the canvas. Pointer motion controls the camera. */
(() => {
 const canvas=document.getElementById('hero-3d');
 if(!canvas)return;
 const ctx=canvas.getContext('2d');
 const graphic=canvas.parentElement, hero=graphic.closest('.hero-card');
 const toggle=document.getElementById('motion-toggle');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduce.matches, visible=true, raf=0, w=1,h=1,dpr=1, time=0,last=0;
 let mouseX=0,mouseY=0,camX=0,camY=0;
 const targets=[hero,...document.querySelectorAll('.project')];
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const phi=(1+Math.sqrt(5))/2;
 const base=[[-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],[0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],[phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]];
 const faces=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
 const normalize=v=>{const m=Math.hypot(...v);return v.map(n=>n/m)};
 const vertices=base.map(normalize);
 const triangles=[];
 const midpoint=(a,b)=>normalize(a.map((v,i)=>(v+b[i])/2));
 for(const face of faces){let [a,b,c]=face.map(i=>vertices[i]);let ab=midpoint(a,b),bc=midpoint(b,c),ca=midpoint(c,a);triangles.push([a,ab,ca],[b,bc,ab],[c,ca,bc],[ab,bc,ca])}
 function rotate(v,ax,ay,az){let [x,y,z]=v;let c=Math.cos(ax),s=Math.sin(ax);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(ay);s=Math.sin(ay);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(az);s=Math.sin(az);return [x*c-y*s,x*s+y*c,z]}
 function render(){
  if(!ctx)return;
  ctx.clearRect(0,0,w,h);
  const cx=w*.5,cy=h*.50,scale=Math.min(w*.32,h*.38),distance=4.6;
  const project=v=>{let p=distance/(distance-v[2]);return [cx+v[0]*scale*p,cy+v[1]*scale*p,v[2]]};
  const rot=v=>rotate(v,.38+camY,time*.33+camX,.12);
  const glow=ctx.createRadialGradient(cx,cy,scale*.15,cx,cy,scale*1.52);
  glow.addColorStop(0,'rgba(78,157,249,.08)');glow.addColorStop(.65,'rgba(45,119,222,.11)');glow.addColorStop(1,'rgba(45,119,222,0)');
  ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  const tris=triangles.map(t=>{const v=t.map(rot);return {v,z:v.reduce((s,p)=>s+p[2],0)/3}}).sort((a,b)=>a.z-b.z);
  for(const tr of tris){const p=tr.v.map(project);ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);ctx.lineTo(p[1][0],p[1][1]);ctx.lineTo(p[2][0],p[2][1]);ctx.closePath();
   const depth=clamp((tr.z+1)/2,0,1);
   ctx.fillStyle='rgba(45,120,215,'+(0.016+depth*.042)+')';ctx.fill();
   ctx.strokeStyle='rgba(126,192,255,'+(.04+depth*.38)+')';ctx.lineWidth=.75+depth*.28;ctx.stroke();
  }
  // Three orbital tracks surround the rotating mesh, and their nodes move in actual 3D.
  const orbitColors=['111,182,255','133,209,255','185,211,255'];
  for(let j=0;j<3;j++){
   const orbit=t=>rotate([1.23*Math.cos(t),1.23*Math.sin(t),0],.85+j*.66,.65+j*.8+camX*.8,.25+j*.5+camY*.6);
   let pts=[];for(let k=0;k<=100;k++){pts.push(orbit(k/100*Math.PI*2))}
   for(let k=0;k<100;k++){const a=project(pts[k]),b=project(pts[k+1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle='rgba('+orbitColors[j]+','+(.09+clamp((a[2]+1.3)/2.6,0,1)*.35)+')';ctx.lineWidth=.75;ctx.stroke()}
   const q=project(orbit(time*(.65+j*.15)+j*2.1));const depth=clamp((q[2]+1.3)/2.6,0,1);
   ctx.save();ctx.shadowBlur=14;ctx.shadowColor='#7fccff';ctx.fillStyle='rgba(170,220,255,'+(.5+depth*.5)+')';ctx.beginPath();ctx.arc(q[0],q[1],2.3+depth*1.8,0,Math.PI*2);ctx.fill();ctx.restore()
  }
 }
 function resize(){const r=graphic.getBoundingClientRect();w=Math.max(1,graphic.clientWidth||r.width);h=Math.max(1,graphic.clientHeight||r.height);dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);render()}
 function tick(now){raf=0;if(paused||!visible||document.hidden){last=0;return}let dt=last?Math.min((now-last)/1000,.05):0;last=now;time+=dt;camX+=(mouseX-camX)*.045;camY+=(mouseY-camY)*.045;render();raf=requestAnimationFrame(tick)}
 function start(){if(!raf&&!paused&&visible&&!document.hidden&&ctx)raf=requestAnimationFrame(tick)}
 function update(){document.body.classList.toggle('motion-paused',paused);toggle.textContent=paused?'Play motion':'Pause motion';toggle.setAttribute('aria-pressed',String(paused));if(paused){if(raf)cancelAnimationFrame(raf);raf=0;last=0;targets.forEach(reset);render()}else start()}
 function reset(el){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');el.style.setProperty('--text-rx','0deg');el.style.setProperty('--text-ry','0deg')}
 toggle.addEventListener('click',()=>{paused=!paused;update()});
 reduce.addEventListener('change',e=>{paused=e.matches;update()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0}else start()});
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(graphic);else window.addEventListener('resize',resize);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()},{rootMargin:'120px'}).observe(graphic);
 const fine=window.matchMedia('(pointer: fine)');
 targets.forEach(el=>{
  el.addEventListener('pointermove',e=>{if(paused||!fine.matches||e.pointerType==='touch')return;const r=el.getBoundingClientRect();const x=clamp((e.clientX-r.left)/r.width*2-1,-1,1),y=clamp((e.clientY-r.top)/r.height*2-1,-1,1);
   const max=el===hero?6:2.8;el.style.setProperty('--rx',(-y*max)+'deg');el.style.setProperty('--ry',(x*max)+'deg');el.style.setProperty('--mx',((x+1)*50)+'%');el.style.setProperty('--my',((y+1)*50)+'%');
   if(el===hero){mouseX=x*.5;mouseY=y*.4;el.style.setProperty('--text-rx',(-y*8)+'deg');el.style.setProperty('--text-ry',(x*8)+'deg')}
  });
  el.addEventListener('pointerleave',()=>{reset(el);if(el===hero){mouseX=mouseY=0}});
 });
 if('IntersectionObserver' in window&&!reduce.matches){
  const reveals=[...document.querySelectorAll('.project,.education,.skill,.section-head')];
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal-visible');observer.unobserve(entry.target)}}),{threshold:.075});
  reveals.forEach(el=>{if(el.getBoundingClientRect().top>innerHeight*.8)el.classList.add('reveal-pending');observer.observe(el)});
 }
 resize();update();
})();
