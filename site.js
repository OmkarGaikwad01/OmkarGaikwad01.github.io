{
// Colour scale at the top fills as you scroll the page.
const top_=document.querySelector('.top');
const prog=()=>{const h=document.documentElement,m=h.scrollHeight-innerHeight;top_.style.setProperty('--p',m>40?Math.min(1,scrollY/m):1)};
addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();

// Potential flow around a cylinder: u = U(1 - a²(x²-y²)/r⁴), v = -2U a² x y / r⁴.
// Line colour is local speed, from 0 (blue) to twice the free stream (red), the exact maximum for this flow.
const box=document.querySelector('.flow');
if(box){
const c=box.querySelector('canvas'),g=c.getContext('2d'),d=box.querySelector('.disc'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stops=[[90,120,255],[34,195,230],[79,209,122],[255,212,38],[255,72,40]];
const pal=Array.from({length:33},(_,i)=>{const t=i/32*4,k=Math.min(3,Math.floor(t)),f=t-k,a=stops[k],b=stops[k+1];return `rgb(${a.map((v,j)=>Math.round(v+(b[j]-v)*f)).join()})`});
let W=0,H=0,R=100,cx=0,cy=0,P=[],seen=true,held=null;
const vel=(x,y)=>{const X=x-cx,Y=y-cy,q=Math.max(X*X+Y*Y,R*R),s=R*R/(q*q);return[1-s*(X*X-Y*Y),-2*s*X*Y]};
const put=()=>{d.style.transform=`translate(${cx-R}px,${cy-R}px)`};
const born=p=>{p.x=-20-Math.random()*60;p.y=Math.random()*H;return p};
const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||(w===W&&h===H))return;W=w;H=h;const r=Math.min(2,devicePixelRatio||1);c.width=W*r;c.height=H*r;g.setTransform(r,0,0,r,0,0);R=d.offsetWidth/2;
 const m=W<=820;cx=m?W*.5:W*.77;cy=m?H*.77:H*.47;P=Array.from({length:Math.round(Math.min(900,W*H/1100))},()=>({x:Math.random()*W,y:Math.random()*H}));put();g.fillStyle='#2438e0';g.fillRect(0,0,W,H);if(still)lines()};
const seg=(x,y,n)=>{const[u,v]=vel(x,y),s=Math.hypot(u,v);g.strokeStyle=pal[Math.min(32,Math.round(s*16))];g.beginPath();g.moveTo(x,y);g.lineTo(x+u*n,y+v*n);g.stroke();return[x+u*n,y+v*n]};
const lines=()=>{g.fillStyle='#2438e0';g.fillRect(0,0,W,H);g.lineWidth=2;for(let y=8;y<H;y+=15){let q=[0,y];for(let i=0;i<W/4+200&&q[0]<W;i++)q=seg(q[0],q[1],4)}};
let last=0;const step=t=>{requestAnimationFrame(step);if(!seen||!box.offsetParent||document.hidden){last=t;return}size();const n=Math.min(2.5,(t-last)/16.7)*2.6;last=t;
 g.fillStyle='rgba(36,56,224,.055)';g.fillRect(0,0,W,H);g.lineWidth=1.8;g.lineCap='round';
 for(const p of P){const q=seg(p.x,p.y,n);p.x=q[0];p.y=q[1];const X=p.x-cx,Y=p.y-cy;if(p.x>W+10||X*X+Y*Y<R*R*.98)born(p)}};
const move=(x,y)=>{cx=Math.max(R,Math.min(W-R,x));cy=Math.max(R,Math.min(H-R,y));put();if(still)lines()};
d.addEventListener('pointerdown',e=>{const b=box.getBoundingClientRect();held=[e.clientX-b.left-cx,e.clientY-b.top-cy];d.setPointerCapture(e.pointerId);e.preventDefault()});
d.addEventListener('pointermove',e=>{if(held){const b=box.getBoundingClientRect();move(e.clientX-b.left-held[0],e.clientY-b.top-held[1])}});
for(const n of['pointerup','pointercancel'])d.addEventListener(n,()=>held=null);
d.addEventListener('keydown',e=>{const k={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(k){move(cx+k[0],cy+k[1]);e.preventDefault()}});
const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe(box);const ro=new ResizeObserver(size);ro.observe(box);size();if(!still)requestAnimationFrame(step);
}}
