/* packaging in 3D, drawn like the logo: flat colours and a purple outline */
(()=>{const box=$('#three'),cv=$('canvas',box);let want={o:0,f:['grenade'],m:'motif_routes'},api;
 const O=['Gobelet','Bouteille','Canette','Sac'],MO=[{k:'motif_routes',n:'Les routes'},{k:'motif_fruits',n:'La récolte'},{k:'',n:'Uni'}];
 const bg=k=>({grenade:C.k,orange:C.o,fraise:'#FF9CC4',figue:'#8A3FC0',hendi:C.t,datte:C.m}[k]);
 chips($('#obj'),O.map(n=>({n})),(x,i)=>{want.o=i;api&&api.make()});
 chips($('#fla'),FR.map(f=>({h:`<img alt="" src="${uri(A[f.k])}">`,l:f.n,k:f.k})),x=>{want.f=[x.k];api&&api.make()});
 chips($('#pm'),MO,x=>{want.m=x.k;api&&api.make()});
 window.dress=l=>{want.f=l;want.o=0;press($('#obj'),0);press($('#fla'),l.length===1?FR.findIndex(f=>f.k===l[0]):-1);api&&api.make()};
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();start().catch(()=>{$('.wait',box).textContent='La 3D ne s’affiche pas sur cet appareil'})}},{rootMargin:'900px'}).observe(box);
 const img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=uri(s)}),cache={},pic=k=>cache[k]??=img(A[k]);
 async function start(){const X=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js');await Promise.all([document.fonts.load("700 80px 'Baloo Bhaijaan 2'"),document.fonts.load("700 80px 'Baloo Bhaijaan 2'",'رمان')]);
  const R=new X.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));const sc=new X.Scene,cam=new X.PerspectiveCamera(26,1,.1,60),G=new X.Group;sc.add(G);cam.position.set(0,.55,11.4);cam.lookAt(0,.05,0);
  sc.add(new X.AmbientLight('#fff',1.9));const L=new X.DirectionalLight('#fff',1.5);L.position.set(-4,5,7);sc.add(L);
  const gm=new X.DataTexture(new Uint8Array([165,225,255]),3,1,X.RedFormat);gm.needsUpdate=true;gm.minFilter=gm.magFilter=X.NearestFilter;
  const toon=(c,o={})=>new X.MeshToonMaterial({color:c,gradientMap:gm,...o}),ink=new X.MeshBasicMaterial({color:C.p,side:X.BackSide});
  const add=(g,m,line=.045)=>{const a=new X.Mesh(g,m),h=new X.Group;h.add(a);if(line){const o=g.clone(),p=o.attributes.position,n=o.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*line,p.getY(i)+n.getY(i)*line,p.getZ(i)+n.getZ(i)*line);h.add(new X.Mesh(o,ink))}G.add(h);return h};
  const lathe=(p,s=72)=>new X.LatheGeometry(p.map(q=>new X.Vector2(...q)),s),ring=(r,y,w=.028)=>{const m=new X.Mesh(new X.TorusGeometry(r,w,10,72),new X.MeshBasicMaterial({color:C.p}));m.rotation.x=Math.PI/2;m.position.y=y;G.add(m)};
  /* wrap: pattern all around + label in front and at the back */
  async function wrap(w,h,rep,lab=1){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),f=want.f.map(fru),m=want.m,col=bg(f[0].k);x.fillStyle=col;x.fillRect(0,0,w,h);
   if(m){let s=A[m];if(m==='motif_fruits')s=s.replace(`fill="${C.m}"/>`,`fill="${col}"/>`);else if(f.length>1||f[0].k!=='grenade'){const cs=[0,1,2,3].map(i=>f.length>1?[...f.map(q=>bg(q.k)),C.l][i%(f.length+1)]:[col,C.l,C.m===col?C.o:C.m,col===C.k?C.t:C.k][i]);[C.t,C.m,C.o,C.k].forEach((q,i)=>s=s.replaceAll(`fill="${q}" stroke`,`fill="@${i}" stroke`));cs.forEach((q,i)=>s=s.replaceAll('@'+i,q))}
    const i=await img(s.replace(/viewBox="0 0 (\d+) (\d+)"/,'viewBox="0 0 $1 $2" width="$1" height="$2"')),tw=w/rep,th=tw*i.height/i.width;for(let a=0;a<w;a+=tw)for(let b=0;b<h;b+=th)x.drawImage(i,a,b,tw+1,th+1)}
   if(lab){const lw=w*.25*lab,lh=h*.8;for(const cx of[w*.5,w]){for(const X0 of cx===w?[0,w]:[cx]){x.save();x.translate(X0,h/2);x.beginPath();x.roundRect(-lw/2,-lh/2,lw,lh,lw*.22);x.fillStyle='#fff';x.fill();x.lineWidth=w*.0065;x.strokeStyle=C.p;x.stroke();
     if(cx!==w){const v=await pic('vert'),hh=lh*.6,ww=hh*v.width/v.height,z=Math.min(1,lw*.8/ww);x.drawImage(v,-ww*z/2,-lh*.46,ww*z,hh*z);x.textAlign='center';x.direction='rtl';x.fillStyle=C.p;x.font=`700 ${lh*.15}px 'Baloo Bhaijaan 2'`;{const s=nom(want.f)[1],q=x.measureText(s).width;if(q>lw*.86)x.font=`700 ${lh*.15*lw*.86/q}px 'Baloo Bhaijaan 2'`;x.fillText(s,0,lh*.29)};x.fillStyle='#D9005F';let t=f.length===1?`من ${f[0].v}`:`من ${f[0].v} ${f[f.length-1].la}`,fs=lh*.085;x.font=`700 ${fs}px 'Baloo Bhaijaan 2'`;const tw=x.measureText(t).width;if(tw>lw*.86){fs*=lw*.86/tw;x.font=`700 ${fs}px 'Baloo Bhaijaan 2'`}x.fillText(t,0,lh*.42)}
     else{const n=f.length,s=Math.min(lw*.7,lh*.8/n);for(let i=0;i<n;i++)x.drawImage(await pic(f[i].k),-s/2,-s*n/2+i*s,s,s)}x.restore()}}}
   const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;t.anisotropy=8;return t}
  const tube=(p,r,m)=>add(new X.TubeGeometry(new X.CatmullRomCurve3(p.map(q=>new X.Vector3(...q)),false,'catmullrom',.08),60,r,18),m,.04);
  const make=[
   async()=>{const t=await wrap(2600,1130,4),r1=1.06,r0=.76,h=2.5;add(new X.CylinderGeometry(r1,r0,h,72,1,true),new X.MeshToonMaterial({map:t,gradientMap:gm})).children[0].rotation.y=Math.PI;add(new X.CylinderGeometry(r0,r0,.06,72),toon('#fff')).position.y=-h/2;
    const c=bg(want.f[want.f.length-1]);const sm=add(new X.SphereGeometry(.98,48,24,0,7,0,Math.PI/2),toon(c),0);sm.position.y=1.28;sm.scale.y=.55;
    add(lathe([[0,1.21],[1.17,1.21],[1.2,1.25],[1.2,1.4],[1.16,1.44],[1.06,1.44]]),toon('#fff'),.04);
    const d=new X.Mesh(new X.SphereGeometry(1.05,48,24,0,7,0,Math.PI/2),new X.MeshToonMaterial({color:'#fff',transparent:true,opacity:.34,gradientMap:gm,depthWrite:false}));d.position.y=1.43;d.scale.y=.82;G.add(d);const q=new X.Mesh(new X.SphereGeometry(1.055,48,24,0,7,0,Math.PI/2),new X.MeshBasicMaterial({color:'#FFE3EE',side:X.BackSide}));q.position.y=1.43;q.scale.y=.82;G.add(q);const e=new X.Mesh(new X.SphereGeometry(1.1,48,24,0,7,0,Math.PI/2),ink);e.position.y=1.43;e.scale.y=.83;G.add(e);
    tube([[-.12,.9,0],[.12,2.45,0],[.17,2.72,0],[.34,2.86,0],[.86,3.02,0]],.105,toon('#fff'));return -.72},
   async()=>{const c=bg(want.f[0]),p=[[0,-1.75],[.7,-1.75],[.84,-1.6],[.84,.55],[.74,.95],[.42,1.35],[.36,1.6],[.36,1.95]];add(lathe(p),toon(c));const sh=new X.Mesh(lathe([[.852,-1.55],[.852,.5]],72),new X.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.0}));G.add(sh);
    const t=await wrap(2600,870,4,1.04);const l=new X.Mesh(new X.CylinderGeometry(.862,.862,1.62,72,1,true),new X.MeshToonMaterial({map:t,gradientMap:gm}));l.rotation.y=Math.PI;l.position.y=-.55;G.add(l);ring(.87,.26);ring(.87,-1.36);
    add(new X.CylinderGeometry(.45,.45,.42,48),toon('#fff')).position.y=2.06;ring(.46,1.98);return -.1},
   async()=>{const t=await wrap(2600,1240,4);add(new X.CylinderGeometry(.88,.88,2.65,72,1,true),new X.MeshToonMaterial({map:t,gradientMap:gm})).children[0].rotation.y=Math.PI;add(lathe([[.88,1.325],[.74,1.56],[.74,1.64],[.68,1.64],[.66,1.56],[0,1.56]]),toon('#EDE6F6'));add(lathe([[0,-1.5],[.62,-1.5],[.7,-1.56],[.88,-1.325]]),toon('#EDE6F6'));ring(.885,1.325);ring(.885,-1.325);
    const k=add(new X.CylinderGeometry(.2,.2,.05,32),toon(bg(want.f[0])),.03);k.scale.x=1.5;k.position.set(0,1.64,.16);return 0},
   async()=>{const W=2.3,H=2.6,Dp=1.05,f=await wrap(1840,2080,1.6,0);const c=f.image,x=c.getContext('2d');const lw=1010,lh=1500,X0=920,Y0=1040;x.beginPath();x.roundRect(X0-lw/2,Y0-lh/2,lw,lh,180);x.fillStyle='#fff';x.fill();x.lineWidth=22;x.strokeStyle=C.p;x.stroke();const v=await pic('vert'),hh=1240,ww=hh*v.width/v.height;x.drawImage(v,X0-ww/2,Y0-hh/2,ww,hh);f.needsUpdate=true;
    const s=await wrap(840,2080,.8,0),m=q=>new X.MeshToonMaterial({map:q,gradientMap:gm}),pl=toon(bg(want.f[0]));add(new X.BoxGeometry(W,H,Dp),[m(s),m(s),toon(C.p),pl,m(f),m(f)],0);const e=new X.Mesh(new X.BoxGeometry(W+.09,H+.09,Dp+.09),ink);G.add(e);
    const E=[];for(const a of[-1,1])for(const b of[-1,1]){const g=new X.Mesh(new X.CylinderGeometry(.03,.03,H,10),new X.MeshBasicMaterial({color:C.p}));g.position.set(a*W/2,0,b*Dp/2);G.add(g)}
    for(const z of[-.36,.36])tube([[-.5,1.2,z],[-.5,1.75,z],[-.28,2.05,z],[.28,2.05,z],[.5,1.75,z],[.5,1.2,z]],.055,toon('#fff'));return -.35}];
  let ry=0,vy=.006,rx=.06,drag,busy=0,again=0,pop=1,touched=0;
  async function build(){if(busy){again=1;return}busy=1;const old=G.children.slice();const keep=old.length;const y=await(async()=>{const tmp=[];const a=G.children.length;const r=await make[want.o]();return r})();old.forEach(o=>{G.remove(o);o.traverse(m=>{m.geometry?.dispose();[].concat(m.material||[]).forEach(q=>{if(q!==ink){q.map?.dispose();q.dispose()}})})});G.position.y=y;pop=0;if(!keep)ry=0;else ry=Math.round(ry/6.283)*6.283;touched=0;sw=0;vy=0;busy=0;box.classList.add('ready');if(again){again=0;build()}}
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<.8?12.2:10.6;cam.updateProjectionMatrix()};new ResizeObserver(size).observe(box);size();
  cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];touched=1;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!drag)return;vy=(e.clientX-drag[0])*.009;ry+=vy;rx=clamp(rx+(e.pointerType==='mouse'?(e.clientY-drag[1])*.005:0),-.35,.6);drag=[e.clientX,e.clientY]};cv.onpointerup=cv.onpointercancel=()=>drag=0;
  let vis=0,lt=0,sw=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)requestAnimationFrame(loop)}).observe(box);
  function loop(t){if(!vis)return;const dt=Math.min(3,(t-lt)/16.7||1);lt=t;if(!drag){if(touched){vy*=Math.pow(.95,dt);ry+=vy*dt}else if(!calm){sw+=dt*.018;ry=Math.sin(sw)*.75}}pop=Math.min(1,pop+.045*dt);const s=calm?1:.82+.18*back(pop);G.scale.set(s,s,s);G.rotation.set(rx,ry,0);R.render(sc,cam);requestAnimationFrame(loop)}
  api={make:build,set:(y,x)=>{ry=y;rx=x??rx;vy=0;touched=1;calmStop=1}};let calmStop;window.pack=api;await build()}
})();
