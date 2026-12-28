/* the brand film: one function of time, so it plays, scrubs and fits every format */
(()=>{const D=13,F=[{n:'16:9',w:1920,h:1080},{n:'9:16',w:1080,h:1920},{n:'1:1',w:1080,h:1080}],svg=$('#mv');let f=F[innerWidth<820?1:0],G,road,rl,t=0,on=true,vis=false,last;
 const strip=s=>s.replace(/<svg[^>]*>/,'').replace('</svg>','');
 const jar=A.anim.replace(/jx/g,'jf').replace(/ih("|\))/g,'if$1').replace(/rh("|\))/g,'rf$1');
 function build(){const{w,h}=f,v=h>w;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.style.setProperty('--r',w/h);const P=v?[[270,300],[800,520],[300,800],[790,1070],[290,1340],[760,1600]]:w>h?[[260,330],[590,730],[900,330],[1210,730],[1500,330],[1700,760]]:[[220,230],[720,270],[840,520],[330,560],[250,840],[800,850]];
  let d=v?`M540 -80 C540 120 ${P[0]}`:`M-80 ${P[0][1]-120} C100 ${P[0][1]-160} 160 ${P[0][1]-60} ${P[0]}`;if(v)d=`M540 -80 C540 60 270 120 270 300`;for(let i=1;i<6;i++){const[a,b]=P[i-1],[c,e]=P[i];d+=v?` C${a} ${(b+e)/2} ${c} ${(b+e)/2} ${c} ${e}`:` C${(a+c)/2} ${b} ${(a+c)/2} ${e} ${c} ${e}`}d+=v?` C760 1780 540 1800 540 2040`:` C${P[5][0]+130} ${P[5][1]} ${w} ${h-140} ${w+120} ${h-100}`;
  const k=w>h?.86:.5,lw=1802*k;
  svg.innerHTML=`<rect class="b0" width="${w}" height="${h}" fill="${C.m}"/><g class="s1"><path class="rd" d="${d}" stroke="${C.p}" stroke-width="104"/><path class="rd" d="${d}" stroke="#fff" stroke-width="78"/>${FR.map((r,i)=>`<g class="fr" data-x="${P[i][0]}" data-y="${P[i][1]}"><g transform="translate(-105 -105) scale(1.05)">${strip(A[r.k])}</g><text y="${165}" text-anchor="middle" style="paint-order:stroke" class="tn">${r.t}</text></g>`).join('')}<g class="or">${strip(A.orange)}</g></g>
  <circle class="wipe" cx="${w/2}" cy="${h/2}" r="0" fill="${C.tc}"/><g class="s2">${FR.map(r=>`<g class="fa"><g transform="translate(-85 -85) scale(.85)">${strip(A[r.k])}</g></g>`).join('')}</g><circle class="wipe2" cx="${w/2}" cy="${h/2}" r="0" fill="${C.l}"/>
  <g class="lg">${strip(jar)}</g><text class="tag" x="${w/2}" y="${v?h*.5+400*k*1.1+120:h/2+400*k+30}" text-anchor="middle">Goûtez le chemin</text>`;
  $$('.rd',svg).forEach(p=>{p.setAttribute('fill','none');p._L=p.getTotalLength();p.style.strokeDasharray=p._L});$$('text',svg).forEach(e=>e.setAttribute('style',`font:700 ${e.classList.contains('tag')?(v||w===h?84:92):44}px 'Baloo Bhaijaan 2';fill:${C.p};${e.classList.contains('tn')?`stroke:${C.m};stroke-width:16px;paint-order:stroke;stroke-linejoin:round`:''}`));prep($('.lg',svg));
  G={w,h,k,lw,P,v,R:$$('.rd',svg)[1],L0:null};const n=400,L=G.R._L;G.at=P.map(p=>{let b=0,m=1e9;for(let i=0;i<=n;i++){const q=G.R.getPointAtLength(L*i/n),e=Math.hypot(q.x-p[0],q.y-p[1]);if(e<m){m=e;b=i/n}}return b});draw(t)}
 const q=c=>$(c,svg);
 function draw(t){const{w,h,k,P,R,at}=G,L=R._L;
  const p=io(seg(t,.2,4.2));$$('.rd',svg).forEach(e=>e.style.strokeDashoffset=L*(1-p));const o=R.getPointAtLength(L*p);q('.or').setAttribute('transform',`translate(${o.x} ${o.y}) rotate(${L*p/62*57.3}) scale(.62) translate(-100 -100)`);
  $$('.fr',svg).forEach((e,i)=>{const s=Math.max(0,back(clamp((p-at[i])/.05)));e.setAttribute('transform',`translate(${P[i]}) scale(${p>=at[i]?s:0})`)});q('.s1').style.display=t<5.1?'':'none';
  const M=Math.hypot(w,h)/2+20;q('.wipe').setAttribute('r',M*io(seg(t,4.4,5.1)));
  /* jar centred, then slides to its place in the logo */
  const jx=518,jy=560,sl=io(seg(t,8.5,9.3)),big=k*(G.v?1.55:1.05),K=big+(k-big)*sl,cx=w/2,cy=h/2;const lx=cx-(318+901)*k,ly=cy-(150+360)*k-(G.v?40:46);const ax=cx-jx*big,ay=cy-jy*big+20;const pop=back(seg(t,4.9,5.5)),sq=t>5&&t<8.6?1+.03*Math.sin(t*16)*seg(t,5.6,5.8)*(1-seg(t,7.7,8.1)):1;
  const X=ax+(lx-ax)*sl,Y=ay+(ly-ay)*sl;q('.lg').setAttribute('transform',`translate(${X+(jx*K)*(1-pop)} ${Y+(860*K)*(1-pop*sq)}) scale(${K*pop} ${K*pop*sq})`);q('.lg').style.display=t>4.9?'':'none';
  q('.j-in').style.clipPath=`inset(${(1-seg(t,5.7,7.6))*100}% -10% 0 -10%)`;const ld=seg(t,7.6,7.95);q('.j-lid').style.transform=`translateY(${-(1-ld*ld)*900}px)`;q('.j-lid').style.visibility=t>7.6?'':'hidden';const st=back(seg(t,8,8.4));q('.j-straw').style.transform=`translateY(${(1-st)*240}px)`;q('.j-straw').style.visibility=t>8?'':'hidden';
  $$('.fa',svg).forEach((e,i)=>{const a=5.5+i*.32,u=seg(t,a,a+.55),x=cx+(i%2?1:-1)*(170-140*u)*(big),y=ay+390*big-(1-u*u)*(h*.75),s=u<.86?1:1-(u-.86)/.14;e.setAttribute('transform',`translate(${x} ${y}) rotate(${(i%2?-1:1)*200*u}) scale(${u>0&&u<1?s*big*1.05:0})`)});
  q('.wipe2').setAttribute('r',M*io(seg(t,8.5,9.3)));write(q('.lg'),seg(t,9.3,11.4));$('.lat',svg).style.display=t>9.3?'':'none';const g=q('.tag'),u=back(seg(t,11.4,11.9));g.style.opacity=seg(t,11.4,11.6);g.style.transform=`translateY(${(1-u)*50}px)`}
 const s=$('#scrub'),b=$('#play');const set=v=>{on=v;b.textContent=v?'Pause':'Lecture'};
 function loop(n){if(!vis)return;if(on){t+=Math.min(.05,(n-(last||n))/1000);if(t>D+1.2)t=0;s.value=t/D*1000;fill(s);draw(Math.min(t,D))}last=n;requestAnimationFrame(loop)}
 s.oninput=()=>{set(false);t=s.value/1000*D;draw(t)};b.onclick=()=>{if(!on&&t>=D)t=0;set(!on)};chips($('#fmt'),F.map(x=>({n:x.n})),(x,i)=>{f=F[i];build()},F.indexOf(f));build();if(calm){set(false);t=D;draw(t);s.value=1000;fill(s)}
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;last=0;requestAnimationFrame(loop)}vis=v},{threshold:.15}).observe(svg);window.film={draw,build:i=>{f=F[i];build()},D}})();
