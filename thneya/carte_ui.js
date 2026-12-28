/* the road across Tunisia: the page scroll drives the orange, the camera follows */
(()=>{const M=CARTE,N=M.stops.length,sec=$('#carte'),svg=$('#tn'),card=$('#stop');
 const rd=(c,w,x='')=>`<path class="mr" ${x} d="${M.road}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 svg.innerHTML=M.base+`<path d="${M.road}" fill="none" stroke="${C.p}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 15"/>`+rd(C.p,26)+rd('#fff',16)+rd(C.k,5)+M.stops.map(s=>`<circle cx="${s.x}" cy="${s.y}" r="8" fill="#fff" stroke="${C.p}" stroke-width="5"/>`).join('')+M.icons.map((h,i)=>`<g class="fr" data-i="${i}">${h}</g>`).join('')+`<g class="ro">${A.orange.replace(/<svg[^>]*>/,'').replace('</svg>','')}</g>`;
 const R=$$('.mr',svg),L=R[0].getTotalLength(),ro=$('.ro',svg),fr=$$('.fr',svg);R.forEach(p=>p.style.strokeDasharray=L);
 /* length of the road at each stop, always moving forward */
 const at=[];{const n=1400,P=Array.from({length:n+1},(_,i)=>R[0].getPointAtLength(L*i/n));let k=0;M.stops.forEach(s=>{let b=k,m=1e9;for(let i=k;i<=Math.min(n,k+260);i++){const d=Math.hypot(P[i].x-s.x,P[i].y-s.y);if(d<m-.01){m=d;b=i}if(m<4&&d>m+30)break}at.push(b/n);k=b})}
 const A0=.045,A1=.94,ease=t=>t*t*(3-2*t);let cur=-2,W=0,H=0,box;
 const size=()=>{W=svg.clientWidth;H=svg.clientHeight;const m=innerWidth<=820;box=m?{x:0,w:W,y:$('.ct h2').getBoundingClientRect().height+46,b:H-card.offsetHeight-78}:(x=>({x,w:W-x,y:14,b:H-74}))($('.ct').offsetLeft+$('.ct').offsetWidth+44);box.h=box.b-box.y};
 const go=i=>scrollTo({top:sec.offsetTop+(sec.offsetHeight-innerHeight)*(i<0?0:i>=N?1:A0+(A1-A0)*i/(N-1)),behavior:calm?'auto':'smooth'});
 const show=i=>{if(i===cur)return;cur=i;const s=M.stops[Math.max(0,Math.min(N-1,i))],e=i>=N;
  card.innerHTML=e?`<img alt="" src="${uri(A.bocal)}"><h3>Tout tient dans un bocal</h3><p class="w">Vingt-quatre wilayas</p><p class="a" lang="ar" dir="rtl">بلادنا الكلّ في بوكال</p><p class="t">Touchez un fruit pour retrouver sa région</p><div class="n"><b>24 / 24</b><span><a class="b" href="#fruits">Faire ma recette</a></span></div>`
  :i<0?`<img alt="" src="${uri(A.bocal)}"><h3>Le chemin des fruits</h3><p class="w">Vingt-quatre wilayas</p><p class="a" lang="ar" dir="rtl">ثنيّة تلمّ غلّة بلادنا</p><p class="t">Continuez à descendre, l’orange prend la route</p><div class="n"><b>0 / 24</b><span><button class="b" data-d="1">Partir</button></span></div>`
  :`<img alt="" src="${uri(A[s.k])}"><h3>${s.n}</h3><p class="w">${s.p===s.w?`Wilaya ${/^Le /.test(s.w)?'du '+s.w.slice(3):/^La /.test(s.w)?'de '+s.w:'de '+s.w}`:s.p+', '+s.w}</p><p class="a" lang="ar" dir="rtl">${s.na}، ${s.wa}</p><p class="t">${s.t}</p><div class="n"><b>${i+1} / ${N}</b><span><button class="b alt" data-d="-1" aria-label="Étape précédente">‹</button><button class="b" data-d="1" aria-label="Étape suivante">›</button></span></div>`;
  sec.classList.toggle('go',i>=0&&!e);card.classList.remove('in');void card.offsetWidth;card.classList.add('in');fr.forEach((g,j)=>{g.classList.toggle('on',e||j<=i);g.classList.toggle('cur',!e&&j===i)})};
 card.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)go(cur+ +b.dataset.d)});fr.forEach(g=>g.addEventListener('click',()=>go(+g.dataset.i)));
 function draw(){const p=clamp((scrollY-sec.offsetTop)/(sec.offsetHeight-innerHeight)),v=clamp((p-A0)/(A1-A0))*(N-1),i=Math.min(N-2,Math.floor(v)),f=ease(clamp((v-i-.18)/.64)),l=L*(at[i]+(at[i+1]-at[i])*f);
  show(p<A0*.55?-1:p>A1+.02?N:Math.round(i+f));
  const q=R[0].getPointAtLength(l),z=ease(clamp(p/A0))*(1-ease(clamp((p-A1-.005)/(1-A1-.02)))),s0=Math.min(box.h/1640,box.w/900),s1=Math.min(box.h/500,box.w/520),s=s0*Math.pow(s1/s0,z),cx=375+(q.x-375)*z,cy=690+(q.y-690)*z;
  svg.setAttribute('viewBox',`${cx-(box.x+box.w/2)/s} ${cy-(box.y+box.h/2)/s} ${W/s} ${H/s}`);R.forEach(e=>e.style.strokeDashoffset=L-l);
  ro.setAttribute('transform',`translate(${q.x} ${q.y}) rotate(${l/24*57.3}) scale(.27) translate(-100 -100)`)}
 let vis=0,lp=-1;const loop=()=>{if(!vis)return;if(scrollY!==lp){lp=scrollY;draw()}requestAnimationFrame(loop)};
 show(-1);size();draw();addEventListener('resize',()=>{size();draw()});document.fonts?.ready.then(()=>{size();draw()});
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){lp=-1;requestAnimationFrame(loop)}}).observe(sec);window.carte={go,draw}})();
