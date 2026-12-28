const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C={p:'#5B1391',k:'#FF1F7D',m:'#FFB800',o:'#FF7A00',t:'#00BFC8',l:'#FFF1F6',tc:'#8FEAEE',w:'#FFFFFF'};
const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s), clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), seg=(t,a,b)=>clamp((t-a)/(b-a));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FR=[
 {k:'grenade',n:'Grenade',c:C.k,ar:'رمّان قابس',v:'قابس',la:'لقابس',de:'de Gabès',a:'à Gabès',par:'par Gabès',t:'Gabès'},
 {k:'orange',n:'Orange',c:C.o,ar:'برتقال الوطن القبلي',v:'الوطن القبلي',la:'للوطن القبلي',de:'du Cap Bon',a:'au Cap Bon',par:'par le Cap Bon',t:'Cap Bon'},
 {k:'fraise',n:'Fraise',c:'#FF7FB2',ar:'فراولو قربة',v:'قربة',la:'لقربة',de:'de Korba',a:'à Korba',par:'par Korba',t:'Korba'},
 {k:'figue',n:'Figue',c:'#8A3FC0',ar:'كرموس جبّة',v:'جبّة',la:'لجبّة',de:'de Djebba',a:'à Djebba',par:'par Djebba',t:'Djebba'},
 {k:'hendi',n:'Figue de Barbarie',c:C.t,ar:'هندي زلفان',v:'زلفان',la:'لزلفان',de:'de Zelfen',a:'à Zelfen',par:'par Zelfen',t:'Zelfen'},
 {k:'datte',n:'Datte',c:C.m,ar:'دقلة توزر',v:'توزر',la:'لتوزر',de:'de Tozeur',a:'à Tozeur',par:'par Tozeur',t:'Tozeur'}];
const fru=k=>FR.find(f=>f.k===k);
/* every smoothie has its name: one word of the road for each of the 41 mixes */
const NM={"g":["Waha","واحة"],"o":["Zhar","زهر"],"r":["Rbii","ربيع"],"f":["Jnen","جنان"],"h":["Chouka","شوكة"],"d":["Nour","نور"],"go":["Ghroub","غروب"],"gr":["Hamra","حمرة"],"gf":["Khrif","خريف"],"gh":["Jamra","جمرة"],"gd":["Gafla","قافلة"],"or":["Sbah","صباح"],"of":["Dhell","ظلّ"],"oh":["Gayla","قايلة"],"od":["Chams","شمس"],"rf":["Bchayer","بشاير"],"rh":["Sayfia","صيفيّة"],"rd":["Helwa","حلوة"],"fh":["Jbal","جبل"],"fd":["Asel","عسل"],"hd":["Sahra","صحرا"],"gor":["Farha","فرحة"],"gof":["Lamma","لمّة"],"goh":["Kandil","قنديل"],"god":["Safra","سفرة"],"grf":["Yakout","ياقوت"],"grh":["Ors","عرس"],"grd":["Sahria","سهريّة"],"gfh":["Hsad","حصاد"],"gfd":["Souk","سوق"],"ghd":["Jnoub","جنوب"],"orf":["Bostan","بستان"],"orh":["Morjan","مرجان"],"ord":["Dhahka","ضحكة"],"ofh":["Mechwar","مشوار"],"ofd":["Sania","سانية"],"ohd":["Dheb","ذهب"],"rfh":["Dawra","دورة"],"rfd":["Hkeya","حكاية"],"rhd":["Srab","سراب"],"fhd":["Nejma","نجمة"]},nom=l=>NM[FR.map((f,i)=>l.includes(f.k)?'gorfhd'[i]:'').join('')];
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),1900)}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('C’est à vous')}
async function copy(s,msg){try{await navigator.clipboard.writeText(s)}catch(e){const i=document.createElement('textarea');i.value=s;document.body.append(i);i.select();document.execCommand('copy');i.remove()}toast(msg)}
function chips(el,list,cb,on=0){el.innerHTML='';list.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=x.h??x.n??'';if(x.c)b.style.background=x.c;if(x.l)b.setAttribute('aria-label',x.l);b.setAttribute('aria-pressed',i===on);b.onclick=()=>{press(el,i);cb(x,i)};el.append(b)})}
const press=(el,i)=>[...el.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
const fill=r=>r.style.setProperty('--v',(r.value-r.min)/(r.max-r.min)*100+'%');
document.addEventListener('input',e=>{if(e.target.type==='range')fill(e.target)});$$('input[type=range]').forEach(fill);

/* ---- the logo that writes itself: p goes from 0 to 1 ---- */
function prep(svg){$$('.dr',svg).forEach(p=>{const L=p.getTotalLength();p._L=L;p.style.strokeDasharray=L+' '+(L+60)});$$('.dot',svg).forEach(d=>{d.style.transformBox='fill-box';d.style.transformOrigin='center'})}
const back=t=>{const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function write(svg,p){const ar=!$('.w1',svg)||svg.classList.contains('ar'),d=(s,a,b)=>$$(s,svg).forEach(e=>{const q=seg(p,a,b);e.style.strokeDashoffset=e._L*(1-q);e.style.visibility=q>0?'':'hidden'});
 d('.f',0,.24);d('.w1',.24,ar?.7:.76);d('.w2',ar?.8:.76,.93);d('.bar',.4,.46);
 const ds=$$('.dot',svg);ds.forEach((e,i)=>{const a=ar?(i<3?.22+i*.03:.62+i*.035):.93;e.style.transform=`scale(${Math.max(0,back(seg(p,a,a+.07)))})`;e.style.visibility=p>a?'':'hidden'})}
function white(svg){$$('.c',svg).forEach(e=>e.setAttribute('stroke','#fff'));$$('stop',svg).forEach((s,i,a)=>s.setAttribute('stop-color',i===a.length-1&&!svg.classList.contains('ar')?'#fff':C.m));$$('.dot',svg).forEach(e=>{if(e.getAttribute('fill')===C.k)e.setAttribute('fill','#fff')})}
function run(ms,fn,done){if(calm){fn(1);done&&done();return()=>{}}let s,stop=0;const f=t=>{if(stop)return;s??=t;const p=clamp((t-s)/ms);fn(p);p<1?requestAnimationFrame(f):done&&done()};requestAnimationFrame(f);return()=>stop=1}

/* ---- loader ---- */
(()=>{const j=$('#loadjar');j.innerHTML=A.bocal;const inn=$('.j-in',j);inn.style.clipPath='inset(100% 0 0 0)';
 const ready=Promise.race([Promise.all([document.fonts.ready,new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r))]),new Promise(r=>setTimeout(r,3500))]);
 let ok=0;ready.then(()=>ok=1);let p=0,l0=performance.now();const tick=n=>{p=Math.min(ok?1:.9,p+(calm?1:clamp((n-l0)/1300,0,.2)));l0=n;inn.style.clipPath=`inset(${(1-p)*100}% 0 0 0)`;$('#pct').textContent=Math.round(p*100);p<1?requestAnimationFrame(tick):setTimeout(open,180)};requestAnimationFrame(tick);
 function open(){$('#load').classList.add('out');document.body.classList.remove('lock');scrollTo(0,0);hero(0);$('#nav').classList.add('up');lay();setTimeout(()=>$('#load').remove(),900)}})();

/* ---- 1 hero ---- */
/* the name is a dotted route, the visitor completes it by touching the jar */
let hs,hstop,hn=0,hst='';const hint=t=>$('#depart .hint').textContent=t;
function ghost(svg){$$('.dr,.dot',svg).forEach(e=>{const g=e.cloneNode();g.setAttribute('class','gh');if(e.tagName==='circle'){const r=+e.getAttribute('r');g.setAttribute('r',r*.72);g.setAttribute('fill','none');g.setAttribute('stroke','#fff');g.setAttribute('stroke-width',r*.24)}else{const w=+e.getAttribute('stroke-width');g.setAttribute('stroke','#fff');g.setAttribute('stroke-width',w*.3);g.setAttribute('stroke-dasharray',`.1 ${w*.85}`)}e.parentNode.insertBefore(g,e)})}
function hero(i){const h=$('#hero');hstop&&hstop();h.innerHTML=i%2?A.anim_ar:A.anim;hs=$('svg',h);hs.classList.toggle('ar',!!(i%2));white(hs);ghost(hs);prep(hs);write(hs,.07);hst='wait';h.className='plain idle';hint(i%2?'Touchez le bocal, le jus l’écrit en arabe':'Touchez le bocal, le jus écrit le nom')}
function pour(){const h=$('#hero');hst='run';h.className='plain shake pour';hstop=run(2600,p=>write(hs,Math.max(.07,p)),()=>{hst='done';h.className='plain';hint(hn%2?'Suivez la route, elle descend':'Touchez encore pour l’arabe, ou suivez la route')})}
$('#hero').onclick=()=>hst==='wait'?pour():hst==='done'&&hero(++hn);addEventListener('scroll',()=>{if(hst==='wait'&&scrollY>innerHeight*.1)pour()},{passive:true});

/* ---- 2 build ---- */
(()=>{const a=$('#ideart');a.innerHTML=A.anim.replace(/#jx|"jx"/g,m=>m.replace('jx','jy')).replace(/ih"|ih\)/g,m=>m.replace('ih','ii')).replace(/rh"|rh\)/g,m=>m.replace('rh','ri'));const s=$('svg',a);prep(s);
 const g=c=>$(c,s),r=$('#build'),li=$$('#steps li');let touched=0,auto;
 const set=v=>{const t=v/1000;['.j-glass','.j-lid'].forEach(c=>{const q=seg(t,0,.16);g(c).style.opacity=.25+.75*q;});const q=io(seg(t,.18,.48));g('.j-in').style.clipPath=`inset(${(1-q)*100}% -10% 0 -10%)`;const u=back(seg(t,.5,.68));g('.j-straw').style.transform=`translateY(${(1-u)*240}px)`;g('.j-straw').style.visibility=t>.5?'':'hidden';write(s,seg(t,.7,1));
  li.forEach((l,i)=>l.classList.toggle('on',i===(t<.18?0:t<.5?1:t<.7?2:3)));r.value=v;fill(r)};
 r.oninput=()=>{touched=1;auto&&auto();set(+r.value)};li.forEach((l,i)=>{l.style.cursor='pointer';l.onclick=()=>{touched=1;auto&&auto();const a=+r.value,b=[170,490,690,1000][i];auto=run(700,p=>set(a+(b-a)*io(p)))}});set(0);
 r.classList.add('call');['pointerdown','keydown'].forEach(e=>r.addEventListener(e,()=>r.classList.remove('call')));li.forEach(l=>l.addEventListener('click',()=>r.classList.remove('call')))})();
function see(el,fn,th=.35){new IntersectionObserver((e,o)=>e.forEach(x=>{if(x.isIntersecting){fn();o.disconnect()}}),{threshold:th}).observe(el)}

/* ---- 3 logo ---- */
(()=>{const V=[{k:'mix',n:'Principale'},{k:'ar',n:'Arabe'},{k:'vert',n:'Verticale'},{k:'ligne',n:'Ligne'},{k:'bocal',n:'Bocal'}],B=[[C.w,''],[C.l,''],[C.k,'_w'],[C.p,'_w'],[C.m,'_p'],[C.t,'_p']].map(([c,s])=>({c,s,h:'',l:'Fond '+c}));let v=V[0],b=B[0];
 const key=()=>v.k==='bocal'?'bocal':v.k+b.s,st=$('#stage'),im=$('img',st),draw=()=>{im.src=uri(A[key()]);st.style.background=b.c;st.classList.add('sw');requestAnimationFrame(()=>requestAnimationFrame(()=>st.classList.remove('sw')))};
 chips($('#ver'),V,x=>{v=x;draw()});chips($('#bgs'),B,x=>{b=x;draw()});draw();
 $('#svgb').onclick=()=>save(new Blob([A[key()]],{type:'image/svg+xml'}),'thneya_'+key()+'.svg');
 $('#pngb').onclick=()=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas'),k=2000/Math.max(i.width,i.height);c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.toBlob(x=>save(x,'thneya_'+key()+'.png'))};i.src=uri(A[key()])}})();

/* ---- 4 rules ---- */
(()=>{const c=$('#crash'),im=$('img',c);im.src=uri(A.mix);const v={sq:0,ro:0,hu:0},M={sq:'Écrasé, le bocal ne tient plus rien',ro:'Penché, le jus se renverse',hu:'Sans ses couleurs, ce n’est plus Thneya'};
 const draw=()=>{im.style.transform=`rotate(${v.ro*.32}deg) scale(${1-Math.max(0,-v.sq)*.006},${1-Math.max(0,v.sq)*.007})`;im.style.filter=v.hu?`hue-rotate(${v.hu*1.7}deg)`:''};
 $$('.sl input').forEach(r=>{const k=r.dataset.k;r.addEventListener('input',()=>{c.classList.remove('back');v[k]=+r.value;const bad=Math.abs(v[k])>18;c.classList.toggle('bad',bad);$('#say').textContent=bad?M[k]:'Encore un peu';draw()});
  const end=()=>{if(!v[k])return;c.classList.add('back');v[k]=0;draw();const a=+r.value;run(500,p=>{r.value=a*(1-io(p));fill(r)});c.classList.remove('bad');$('#say').textContent='Voilà, la route est revenue'};r.addEventListener('change',end)});
 const s=$('#siz'),fi=$('#fit img');const size=()=>{const w=+s.value,[k,n,min]=w>=250?['mix','Principale','40 mm ou 160 px au minimum']:w>=110?['ligne','Ligne','25 mm ou 100 px au minimum']:['bocal','Bocal','8 mm ou 32 px au minimum'];if(fi.dataset.k!==k){fi.dataset.k=k;fi.src=uri(A[k])}fi.style.width=(k==='mix'?Math.min(100,w/6.4)+'%':k==='ligne'?w+'px':Math.max(19,w*.85)+'px');$('#fitn').textContent=n;$('#fitp').textContent=w>630?'Le logo change de version tout seul quand la place manque':min};s.oninput=size;size()})();

/* ---- 5 colours ---- */
[['Méditerranée',C.t,'0 191 200','100 4 0 22','15',C.p],['Soleil',C.m,'255 184 0','0 28 100 0','20',C.p],['Orange du Cap Bon',C.o,'255 122 0','0 52 100 0','10',C.p],['Grenade',C.k,'255 31 125','0 88 51 0','25','#fff'],['Figue',C.p,'91 19 145','37 87 0 43','10','#fff'],['Lait',C.l,'255 241 246','0 5 4 0','20',C.p]].forEach(([n,h,r,c,q,f],i)=>{const b=document.createElement('button');b.className='ly';b.type='button';b.style.cssText=`--c:${h};--f:${f}`;b.setAttribute('aria-expanded',i===3);
 let d='M0 20';for(let x=0;x<8;x++)d+=` q 100 ${x%2?-34:34} 200 0`;b.innerHTML=`<svg viewBox="0 0 1600 40" preserveAspectRatio="none" aria-hidden="true"><path d="${d} V44 H0Z" fill="${h}"/><path d="${d}" fill="none" stroke="${C.p}" stroke-width="7" vector-effect="non-scaling-stroke"/></svg><span class="n"><b>${n}</b><span>${h}</span></span><span class="d"><span><span>RVB ${r}</span><span>CMJN ${c}</span><span>${q} % de la marque</span><span>Texte en ${f==='#fff'?'blanc':'Figue'}</span></span></span>`;
 b.onclick=()=>{$$('.ly').forEach(x=>x.setAttribute('aria-expanded',x===b));copy(h,h+' copié')};$('#layers').append(b)});

/* ---- 6 letters ---- */
(()=>{const E=[{n:'Un goût',a:'Grenade de Gabès',b:'Grenade, fraise et un peu d’orange, servi bien frais'},{n:'بالعربي',a:'رمّان قابس',b:'رمّان، فراولو وشويّة برتقال، بارد كيما يلزم'},{n:'Un prix',a:'Le grand, 9 DT',b:'Trois fruits au choix, sans sucre ajouté'},{n:'Une affiche',a:'Goûtez le chemin',b:'De Tozeur au Cap Bon, une route dans chaque bocal'}],B=$('#big'),S=$('#small');
 let stop=()=>{};const put=e=>{stop();B.style.minHeight=S.style.minHeight='';B.textContent=e.a;S.textContent=e.b;dir();[B,S].forEach(x=>x.style.minHeight=x.offsetHeight+'px');const c=[...e.a];stop=run(c.length*70,p=>{B.textContent=c.slice(0,Math.round(c.length*p)).join('')},()=>{B.style.minHeight=S.style.minHeight=''})};chips($('#ex'),E,put);see($('.write'),()=>put(E[0]),.6);
 $('#mine').onclick=()=>{stop();B.textContent=S.textContent='';B.focus()};const dir=()=>[B,S].forEach(x=>{if(x.textContent)x.dir=/[\u0600-\u06FF]/.test(x.textContent.slice(0,6))?'rtl':'ltr'});
 [B,S].forEach(x=>{x.onfocus=()=>stop();x.oninput=dir;x.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};x.onpaste=e=>{e.preventDefault();document.execCommand('insertText',0,(e.clipboardData.getData('text')||'').replace(/\s+/g,' ').slice(0,80))}})})();

/* ---- 7 fruits ---- */
const mixd=[];(()=>{const pot=$('#pot'),svg=$('svg',pot);const doc=new DOMParser().parseFromString(A.bocal,'image/svg+xml').documentElement;[...doc.childNodes].forEach(n=>svg.append(document.importNode(n,true)));
 const inn=$('.j-in',svg);inn.innerHTML='<defs><clipPath id="potc"><path d="M360 440V787A42 42 0 0 0 402 829H631A42 42 0 0 0 673 787V440Z"/></clipPath></defs><g clip-path="url(#potc)" class="lvs"></g><path class="pr e" fill="none" stroke="#5B1391" stroke-width="54"/><path class="pr" fill="none" stroke="#fff" stroke-width="32"/><g class="fs"></g><path d="M360 482V787A42 42 0 0 0 402 829H631A42 42 0 0 0 673 787V482" fill="none" stroke="#5B1391" stroke-width="13" stroke-linecap="round"/>';
 const P=[[440,752],[592,640],[446,522]],R=['','M600 829 C600 790 520 790 440 752','M600 829 C600 790 520 790 440 752 S500 690 592 640','M600 829 C600 790 520 790 440 752 S500 690 592 640 S470 590 446 522 S520 470 535 384'];
 function draw(add){const n=mixd.length;const w=(y,c,i)=>`<g class="lv" style="transform:translateY(${add&&i===n-1?200:0}px)"><path d="M340 ${y} Q430 ${y-34} 516 ${y} T700 ${y} V900 H340Z" fill="${c}" stroke="${C.p}" stroke-width="13"/></g>`;
  $('.lvs',svg).innerHTML=mixd.map((k,i)=>({k,i})).reverse().map(({k,i})=>w(706-i*112,fru(k).c,i)).join('');
  $$('.pr',svg).forEach(p=>p.setAttribute('d',R[n]||'M0 0'));$$('.pr',svg).forEach(p=>{if(n){const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=add?L*(1/n):0;p.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.transition='stroke-dashoffset .9s';p.style.strokeDashoffset=0}))}});
  $('.fs',svg).innerHTML=mixd.map((k,i)=>`<image href="${uri(A[k])}" x="${P[i][0]-56}" y="${P[i][1]-56}" width="112" height="112"/>`).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.lv',svg).forEach(g=>g.style.transform='')));
  $$('.fru').forEach(b=>b.classList.toggle('used',mixd.includes(b.dataset.k)));
  const f=mixd.map(fru);$('#rt').textContent=!n?'Le bocal est vide':n===1?`${f[0].n} ${f[0].de}, ajoutez une étape`:`${f.map((x,i)=>i?x.n[0].toLowerCase()+x.n.slice(1):x.n).join(n===3?', ':' et ').replace(/, ([^,]*)$/,' et $1')}, ${f[0].de} ${f[n-1].a}${n===3?' en passant '+f[1].par:''}`;
  const o=n&&nom(mixd);$('#rn').innerHTML=o?`${o[0]} <span lang="ar" dir="rtl">${o[1]}</span>`:'Sans nom';$('#ra').textContent=!n?'':n===1?f[0].ar:`من ${f[0].v} ${f[n-1].la}`}
 function add(k){if(mixd.includes(k)){mixd.splice(mixd.indexOf(k),1);draw();return}if(mixd.length>2){toast('Le bocal est plein');return}mixd.push(k);draw(1);pot.classList.add('hot');setTimeout(()=>pot.classList.remove('hot'),260)}
 FR.forEach(f=>{const b=document.createElement('button');b.type='button';b.className='fru';b.dataset.k=f.k;b.innerHTML=`<img alt="" src="${uri(A[f.k])}"><b>${f.n}</b>${f.t}`;$('#basket').append(b);
  let g,x0,y0,moved;b.onpointerdown=e=>{if(mixd.includes(f.k))return;x0=e.clientX;y0=e.clientY;moved=0;b.setPointerCapture(e.pointerId);g=1};
  b.onpointermove=e=>{if(!g)return;if(!moved&&Math.hypot(e.clientX-x0,e.clientY-y0)<8)return;if(!moved){moved=1;g=new Image;g.src=uri(A[f.k]);g.className='ghost';document.body.append(g)}g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';const r=pot.getBoundingClientRect();pot.classList.toggle('hot',e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)};
  const up=()=>{if(moved){const h=pot.classList.contains('hot');pot.classList.remove('hot');g.remove();if(h)add(f.k);b._d=1;setTimeout(()=>b._d=0,50)}g=0;moved=0};b.onpointerup=up;b.onpointercancel=up;b.onclick=()=>{if(!b._d)add(f.k)}});
 $('#empty').onclick=()=>{mixd.length=0;draw()};$('#wear').onclick=()=>{if(!mixd.length){toast('Choisissez au moins un fruit');return}window.dress&&dress(mixd.slice());$('#emballages').scrollIntoView({behavior:calm?'auto':'smooth'})};draw()})();

/* ---- 8 patterns ---- */
(()=>{const el=$('#pat'),K=[{k:'motif_routes',n:'Les routes'},{k:'motif_fruits',n:'La récolte'}],B={motif_routes:[C.w,C.m,C.l],motif_fruits:[C.m,C.tc,C.l,'#FF9CC4']},R={motif_routes:[600,640],motif_fruits:[720,720]};let k=K[0].k,c=B[k][0],x=0,y=0,s=+$('#ps').value;
 const svg=()=>k==='motif_fruits'?A[k].replace(`fill="${C.m}"/>`,`fill="${c}"/>`):A[k].replaceAll('stroke="#FFFFFF"',`stroke="${c}"`);
 const draw=()=>el.style.backgroundImage=`url("${uri(svg())}")`,pos=()=>{el.style.backgroundSize=`${s}px ${s*R[k][1]/R[k][0]}px`;el.style.backgroundPosition=`${x}px ${y}px`};
 const dots=()=>{c=B[k][0];chips($('#pb'),B[k].map(c=>({c,h:'',l:'Couleur '+c})),o=>{c=o.c;draw()})};
 chips($('#pk'),K,o=>{k=o.k;dots();draw();pos()});dots();draw();pos();$('#ps').oninput=e=>{s=+e.target.value;pos()};
 let d;el.onpointerdown=e=>{d=[e.clientX-x,e.clientY-y];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(d){x=e.clientX-d[0];if(e.pointerType==='mouse')y=e.clientY-d[1];pos()}};el.onpointerup=el.onpointercancel=()=>d=0;
 let ph=0,on=0;new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!calm)requestAnimationFrame(mv)}).observe(el);function mv(){if(!on)return;if(!d){x+=.25;y+=.12;pos()}requestAnimationFrame(mv)}
 $('#pd').onclick=()=>save(new Blob([svg()],{type:'image/svg+xml'}),'thneya_'+k+'.svg')})();

/* ---- 10 site ---- */
(()=>{const P=['9 DT','8 DT','8 DT','10 DT','9 DT','8 DT'],s=$('#scr');s.innerHTML=`<div class="mh"><img alt="Thneya" src="${uri(A.ligne)}"><span>Panier <b id="cart">0</b></span></div><div class="mb"><img alt="" src="${uri(A.bocal)}"><h4>Goûtez<br>le chemin</h4></div><div class="mp"><h4>D’où vient votre fruit ?</h4><p>Touchez-le sur la route</p><div class="mpm" id="mpm"></div><div class="mpt" id="mpt"></div></div><div class="mg">${FR.map((f,i)=>`<div class="mi"><img alt="" src="${uri(A[f.k])}"><div><h4>${nom([f.k])[0]}</h4><p>${f.n}, ${f.t}<br>${P[i].replace(' ','\u00a0')}</p></div><button aria-label="Ajouter ${f.n}">+</button></div>`).join('')}</div><div class="mo"><h4>Prêt en 5 minutes</h4><button>Commander</button></div>`;
 {const m=$('#mpm'),t=$('#mpt'),at={grenade:'Gabès',orange:'Nabeul',fraise:'Nabeul',figue:'Béja',hendi:'Kasserine',datte:'Tozeur'};m.innerHTML=`<svg viewBox="-30 -70 830 1520" aria-hidden="true">${CARTE.base.replace('id="tnc"','id="tmc"').replace('#tnc)','#tmc)')}<path d="${CARTE.road}" fill="none" stroke="${C.p}" stroke-width="36" stroke-linejoin="round"/><path d="${CARTE.road}" fill="none" stroke="#fff" stroke-width="20" stroke-linejoin="round"/></svg>`;
 const pick=k=>{$$('button',m).forEach((b,i)=>b.setAttribute('aria-pressed',i===k));const f=FR[k];t.innerHTML=`${nom([f.k])[0]}, ${f.n[0].toLowerCase()+f.n.slice(1)} ${f.de}<small></small>`;t.firstElementChild.textContent=['Une oasis au bord de la mer','Le pays des orangers','Au printemps, en face de la mer','Sur les hauteurs de Béja','La capitale du hendi','La datte de lumière'][k]};
 FR.forEach((f,i)=>{const s=CARTE.stops.find(s=>s.w===at[f.k]),b=document.createElement('button');b.type='button';b.setAttribute('aria-label',f.n+', '+f.t);b.innerHTML=`<img alt="" src="${uri(A[f.k])}">`;const d=f.k==='fraise'?[70,190]:f.k==='orange'?[60,-20]:[0,0];b.style.left=(s.x+d[0]+30)/8.3+'%';b.style.top=(s.y+d[1]+70)/15.2+'%';b.onclick=()=>pick(i);m.append(b)});pick(0)}
 let n=0;$$('.mi button',s).forEach(b=>b.onclick=()=>{$('#cart').textContent=++n;b.animate&&b.animate([{transform:'scale(.8)'},{transform:'scale(1.2)'},{transform:'none'}],{duration:300});});$('.mo button',s).onclick=()=>{toast(n?'Commande envoyée, enfin presque':'Le panier est vide');if(n){n=0;$('#cart').textContent=0}};
 $$('#dev button').forEach((b,i)=>b.onclick=()=>{press($('#dev'),i);$('#device').className=b.dataset.d;s.scrollTop=0})})();

/* ---- 12 table ---- */
(()=>{const D=$('#desk'),im=(k,s='width:80%')=>`<img alt="" src="${uri(A[k])}" style="${s};object-fit:contain">`,pt=k=>`background-image:url('${uri(A[k])}');background-size:180px`;
 const I=[ // html, w, ratio, x,y desktop, x,y phone, rot
 [`<div class="f" style="background:var(--tc)">${im('carte','width:92%;height:94%')}</div>`,240,1.42,6,4,2,0,-7,'Affiche'],
 [`<div><div class="f" style="background:var(--k)">${im('ligne_w')}</div><div class="f" style="align-content:center"><b style="font-size:1.35em;line-height:1.1">Votre prénom</b><span style="font-size:.8em">Au bar à smoothies</span></div></div>`,290,.6,33,6,42,2,5,'Carte de visite','fl'],
 [`<div class="f" style="background:var(--tc);border-radius:50%">${im('bocal','width:42%;height:auto')}</div>`,150,1,62,2,60,40,-10,'Sticker'],
 [`<div class="f" style="background:var(--m);border-radius:30px;align-content:center;gap:4%">${im('grenade','width:56%')}<b style="font-size:1.7em;line-height:1">رمّان قابس</b></div>`,230,1,76,16,4,44,8,'Publication'],
 [`<div class="f" style="background:#fff;align-content:center;padding:8%;justify-items:stretch;gap:8px"><b style="font-size:1.5em;line-height:1">La carte</b>${FR.map(f=>`<span style="display:flex;justify-content:space-between;font-size:.72em;border-bottom:3px solid var(--l)"><span>${f.n}</span><b>${nom([f.k])[0]}</b></span>`).join('')}</div>`,250,1.3,27,42,40,58,-4,'Menu'],
 [`<div class="f" style="${pt('motif_routes')};border-radius:50%"><span style="background:#fff;border:4px solid var(--p);border-radius:50%;width:62%;height:62%;display:grid;place-items:center">${im('ligne','width:84%')}</span></div>`,190,1,54,60,62,20,0,'Dessous de verre'],
 [`<div class="f" style="background:var(--p);color:#fff;align-content:center;gap:10px"><b style="font-size:1.1em;line-height:1.1">Dix étapes, un bocal offert</b><span style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:84%">${Array.from({length:10},(_,i)=>`<i style="aspect-ratio:1;border-radius:50%;background:${i<4?'var(--k)':'#fff3'};border:3px solid #fff"></i>`).join('')}</span></div>`,280,.58,72,66,4,80,-6,'Carte de fidélité'],
 [`<div class="f" style="background:var(--k);border-radius:50%">${im('orange','width:74%')}</div>`,120,1,6,70,76,84,12,'Sticker orange']];
 let z=5;I.forEach(([h,w,r,x,y,mx,my,ro,l,c])=>{const m=innerWidth<820,k=m?.56:Math.min(1,innerWidth/1500+.12),e=document.createElement('div');e.className='it '+(c||'');e.setAttribute('aria-label',l);e.innerHTML=h;e.style.cssText=`width:${w*k}px;height:${w*k*r}px;left:${m?mx:x}%;top:${m?my:y}%;font-size:${m?11.5:19*k}px`;if(c)e.tabIndex=0;D.append(e);
  let px=0,py=0,d,mv;const t=(s=1)=>e.style.transform=`translate(${px}px,${py}px) rotate(${ro}deg) scale(${s})`;t();
  e.onpointerdown=v=>{d=[v.clientX-px,v.clientY-py];mv=0;e.style.zIndex=++z;e.setPointerCapture(v.pointerId);t(1.05)};e.onpointermove=v=>{if(d){px=v.clientX-d[0];py=v.clientY-d[1];mv+=Math.abs(v.movementX)+Math.abs(v.movementY);t(1.05)}};e.onpointerup=e.onpointercancel=()=>{if(d&&mv<8&&c)e.classList.toggle('on');d=0;t()};e.onkeydown=v=>{if(c&&(v.key==='Enter'||v.key===' ')){v.preventDefault();e.classList.toggle('on')}}})})();

(()=>{const a=$('#again');a.innerHTML=A.anim.replace(/jx/g,'jz').replace(/ih("|\))/g,'iz$1').replace(/rh("|\))/g,'rz$1');const s=$('svg',a);prep(s);write(s,0);see(a,()=>run(2600,p=>write(s,p)),.5)})();
$('#share').onclick=()=>copy(location.href.split('#')[0],'Lien copié');

/* ---- waves, road, nav ---- */
const S=$$('.s');S.slice(1).forEach(s=>s.insertAdjacentHTML('afterbegin','<svg class="wv" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 26 C200 -8 420 -2 700 24 S1240 52 1450 18 V60 H-10Z" style="fill:var(--bg)"/><path d="M-10 26 C200 -8 420 -2 700 24 S1240 52 1450 18" fill="none" stroke="#5B1391" stroke-width="5" vector-effect="non-scaling-stroke"/></svg>'));
const road=$('#road'),[re,rw,rj]=$$('path',road),roll=$('#roller');roll.innerHTML=A.bocal.replace(/<svg[^>]*>/,'<g>').replace('</svg>','</g>').replace(/iz("|\))/g,'izr$1').replace(/rz("|\))/g,'rzr$1');let L=0,T=[],rad=30;
function lay(){const W=document.documentElement.clientWidth,H=$('main').offsetHeight,rd=parseFloat(getComputedStyle(rw).strokeWidth);road.setAttribute('viewBox',`0 0 ${W} ${H}`);road.style.height=H+'px';const e=W<820?W*.032:Math.max(rd*.8,W*.036);const X={L:e,R:W-e,C:W/2};const pts=[];
 S.forEach((s,i)=>{const x=X[{4:'L',96:'R',50:'C'}[s.dataset.road.split(/[, ]/)[0]]],cs=getComputedStyle(s),a=parseFloat(cs.paddingTop),b=parseFloat(cs.paddingBottom),y=s.offsetTop,h=s.offsetHeight;if(i===0)pts.push([x,y+h-b*.62]);else if(i===S.length-1)pts.push([x,y+a*.62]);else if(s.id==='couleurs'){pts.push([X.L,y+a*.95],[X.L,y+$('#layers').offsetTop-10],[W*.5,y+h*.62])}else pts.push([x,y+a*.95],[x,y+h-b*.95])});
 let d=`M${pts[0]}`;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,f]=pts[i],k=(f-b)*.52;d+=` C${a} ${b+k} ${c} ${f-k} ${c} ${f}`}[re,rw,rj].forEach(p=>p.setAttribute('d',d));L=rj.getTotalLength();T=[];const n=700;for(let i=0;i<=n;i++){const p=rj.getPointAtLength(L*i/n);T.push([p.x,p.y])}rj.style.strokeDasharray=L;rad=Math.max(17,rd*.72);
 $('#track').querySelectorAll('a').forEach(a=>a.remove());const max=H-innerHeight;S.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;a.style.left=S.indexOf(s)/(S.length-1)*100+'%';a.innerHTML=`<span>${s.dataset.n}</span>`;a.setAttribute('aria-label',s.dataset.n);a.onclick=e=>{e.preventDefault();s.scrollIntoView({behavior:calm?'auto':'smooth'})};$('#track').append(a)});tick()}
/* every stop has the same width on the small road, even the long map */
const part=y=>{let i=S.length-1;while(i>0&&S[i].offsetTop>y+1)i--;const a=S[i].offsetTop,b=S[i+1]?.offsetTop??a+1;return clamp((i+clamp((y-a)/(b-a)))/(S.length-1))};
let cur='';function tick(){const y=scrollY,H=innerHeight,max=$('main').offsetHeight-H;$('#fill').style.width=(y>=max-2?1:part(y))*100+'%';if(T.length){const q=y+H*(.62+.2*clamp(y/max));let a=0,b=T.length-1;while(b-a>1){const m=a+b>>1;T[m][1]<q?a=m:b=m}const f=clamp((q-T[a][1])/((T[b][1]-T[a][1])||1)),l=(a+f)/(T.length-1)*L,p=rj.getPointAtLength(l);rj.style.strokeDashoffset=L-l;const hw=rad*1.05+5,W=road.clientWidth;roll.setAttribute('transform',`translate(${Math.max(hw,Math.min(W-hw,p.x))} ${p.y}) rotate(${Math.sin(l/70)*7}) scale(${rad*3.5/703}) translate(-516 -560)`)}
 let c=S[0];S.forEach(s=>{if(s.offsetTop<y+H*.5)c=s});if(c.dataset.n!==cur){cur=c.dataset.n;$('#here').textContent=cur}}
let rq;addEventListener('scroll',()=>{rq??=requestAnimationFrame(()=>{rq=null;tick()})},{passive:true});let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(lay,120)}).observe($('main'));
