const $=id=>document.getElementById(id),TAU=Math.PI*2,P=76,B=4*P,CITY=B+30,WB=700;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const ad=(a,b)=>{let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return d};
let S={q:1,sens:1,ui:1,mini:1,zoom:1};try{Object.assign(S,JSON.parse(localStorage.lsl))}catch(e){}
let FAR=150,NP=22,NT=12,state='menu';
const scene=new THREE.Scene();scene.background=new THREE.Color(0xcfe3ff);scene.fog=new THREE.Fog(0xcfe3ff,50,150);
const cam=new THREE.PerspectiveCamera(62,1,.5,260);
const R=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});document.body.prepend(R.domElement);
function resize(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',resize);
scene.add(new THREE.HemisphereLight(0xcfe6ff,0x6b5a45,.8));
const sun=new THREE.DirectionalLight(0xffe4b8,1.05);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);{const c=sun.shadow.camera;c.left=c.bottom=-55;c.right=c.top=55;c.near=10;c.far=400}sun.shadow.bias=-.0008;scene.add(sun,sun.target);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;

// ---------- terrain height (city is flat, hills/mountains outside, ocean to the west) ----------
function gh(x,z){const d=Math.max(Math.abs(x),Math.abs(z))-CITY;if(d<=0)return 0;
  const t=ss(0,80,d),f=Math.sin(x*.012)*Math.cos(z*.010)*.5+Math.sin(x*.027+z*.019)*.3+Math.sin(z*.035-x*.011)*.2;
  const r=Math.max(0,1-Math.abs(Math.sin(x*.0085+1.3)*Math.cos(z*.0075)+Math.sin(x*.018-z*.014)*.5)),m=ss(60,320,d)*(55+95*r*r);
  let h=t*(6+14*f)+m;const w=ss(0,70,-x-(CITY+40)),l=ss(110,50,Math.hypot(x-480,z-320));h=h*(1-l)+l*-6;return h*(1-w)+w*-10}

// ---------- helpers ----------
const GC={},MC={},mat=c=>MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c}));
const box=(w,h,d,c,x=0,y=0,z=0)=>{const k=w+','+h+','+d,m=new THREE.Mesh(GC[k]||(GC[k]=new THREE.BoxGeometry(w,h,d)),mat(c));m.position.set(x,y,z);return m};
const boxes=[];
function push(p,r,alt){let hit=false;
  for(const b of boxes){if(p.x<b.x0-r||p.x>b.x1+r||p.z<b.z0-r||p.z>b.z1+r)continue;if(alt!==undefined&&b.h<alt-1)continue;
    const cx=clamp(p.x,b.x0,b.x1),cz=clamp(p.z,b.z0,b.z1);let dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);
    if(d<r){if(d<1e-4){dx=1;dz=0;d=1}p.x+=dx/d*(r-d);p.z+=dz/d*(r-d);hit=true}}
  if(Math.abs(p.x)>CITY-30||Math.abs(p.z)>CITY-30){let n=0;while(n++<14&&gh(p.x,p.z)<-1.4){const d=Math.hypot(p.x,p.z)||1;p.x-=p.x/d*3;p.z-=p.z/d*3}}
  p.x=clamp(p.x,-WB,WB);p.z=clamp(p.z,-WB,WB);return hit}
const roadSpot=()=>{const k=(Math.random()*7|0)-3,a=rnd(-B+15,B-15);return Math.random()<.5?{x:a,z:k*P}:{x:k*P,z:a}};
const colors=[0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0x8e44ad,0xecf0f1,0x2c3e50,0xe67e22],SK=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac];

// ---------- geometry kit ----------
const VCM=new THREE.MeshLambertMaterial({vertexColors:true}),CPM=new THREE.MeshPhongMaterial({vertexColors:true,shininess:70,specular:0x444444});
const BG=new THREE.BoxGeometry(1,1,1),CY=(a,b,h,s=10)=>new THREE.CylinderGeometry(a,b,h,s),SPH=(r,w=10,h=8)=>new THREE.SphereGeometry(r,w,h);
const TIRE=CY(.42,.42,.3,12).rotateZ(Math.PI/2),RIM=CY(.27,.27,.32,8).rotateZ(Math.PI/2),TRK=CY(.35,.45,3,6),POLE=CY(.1,.12,7,6),ICO=new THREE.IcosahedronGeometry(2.3,1);
const bx=(w,h,d,c,x,y,z)=>[BG,c,x,y,z,w,h,d];
function merge(parts){const Pp=[],Nn=[],Cc=[],Ii=[],cc=new THREE.Color();let o=0;
  for(const[g0,c,x,y,z,sx=1,sy=1,sz=1]of parts){const g=g0.clone().scale(sx,sy,sz).translate(x,y,z),a=g.attributes.position,n=g.attributes.normal;cc.set(c);
    for(let i=0;i<a.count;i++){Pp.push(a.getX(i),a.getY(i),a.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));Cc.push(cc.r,cc.g,cc.b)}
    if(g.index)for(let i=0;i<g.index.count;i++)Ii.push(g.index.getX(i)+o);else for(let i=0;i<a.count;i++)Ii.push(i+o);o+=a.count}
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(Pp,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));m.setAttribute('color',new THREE.Float32BufferAttribute(Cc,3));m.setIndex(Ii);return m}
function joinG(L){const P_=[],N_=[],U_=[],C_=[],I_=[];let o=0;
  for(const g of L){const a=g.attributes;for(let i=0;i<a.position.count;i++){P_.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));N_.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));U_.push(a.uv.getX(i),a.uv.getY(i));C_.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i))}
    for(let i=0;i<g.index.count;i++)I_.push(g.index.getX(i)+o);o+=a.position.count}
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));m.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));m.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));m.setIndex(I_);return m}
const ctex=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=2;if(rep)t.repeat.set(rep[0],rep[1]);return t};
const tnoise=(g,w,h,n,a)=>{for(let i=0;i<n;i++){const v=Math.random()*255|0;g.fillStyle=`rgba(${v},${v},${v},${a})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}};

// ---------- vehicles ----------
const VT={sedan:{r:2,vm:42,ac:26,L:4.5,rw:1.1,ro:1.1},sports:{r:2,vm:56,ac:36,L:4.5,rw:1.1,ro:1.1},suv:{r:2.2,vm:38,ac:22,L:4.9,rw:1.2,ro:1.25},taxi:{r:2,vm:42,ac:26,L:4.5,rw:1.1,ro:1.1},
  bus:{r:3.6,vm:28,ac:13,L:9,rw:1.4,ro:3.1},police:{r:2,vm:44,ac:28,L:4.5,rw:1.1,ro:1.1},ambu:{r:2.6,vm:40,ac:22,L:5,rw:1.2,ro:1.3},
  bike:{r:1,vm:15,ac:9,L:1.8,rw:.6,ro:.45,tr:2.8},heli:{r:3,vm:38,ac:16,L:6,rw:1.6,ro:0},moto:{r:1,vm:48,ac:30,L:2.1,rw:.6,ro:.5,tr:2.6},pickup:{r:2.3,vm:38,ac:22,L:5,rw:1.15,ro:1.3},van:{r:2.4,vm:36,ac:20,L:5.2,rw:1.15,ro:1.4},muscle:{r:2,vm:52,ac:34,L:4.7,rw:1.1,ro:1.2}};
const PROF={sedan:{b:[[-2.1,.5],[2.1,.5],[2.15,.85],[1.8,1],[.85,1.05],[.35,1.55],[-.8,1.55],[-1.45,1.1],[-2.15,1.05],[-2.15,.7]],g:[[.8,1.07],[.37,1.52],[-.78,1.52],[-1.4,1.12]]},
  sports:{b:[[-2.1,.45],[2.1,.45],[2.15,.7],[1.5,.85],[.6,.9],[.1,1.2],[-.7,1.25],[-1.4,.95],[-2.15,.95],[-2.15,.65]],g:[[.55,.92],[.12,1.17],[-.65,1.2],[-1.3,.97]]},
  suv:{b:[[-2.3,.55],[2.3,.55],[2.35,.95],[2,1.1],[1,1.15],[.5,1.85],[-2.2,1.85],[-2.35,1.2]],g:[[.95,1.17],[.55,1.8],[-2.1,1.8],[-2.28,1.2]]}};
PROF.pickup={b:[[-2.4,.55],[2.4,.55],[2.45,.95],[2.1,1.05],[1.2,1.1],[.8,1.7],[-.2,1.7],[-.4,1.15],[-2.4,1.15]],g:[[1.15,1.12],[.8,1.65],[-.15,1.65],[-.35,1.2]]};
PROF.muscle={b:[[-2.2,.5],[2.3,.5],[2.35,.8],[2,.95],[.9,1],[.4,1.45],[-.7,1.45],[-1.3,1.05],[-2.25,1],[-2.25,.65]],g:[[.85,1.02],[.42,1.42],[-.68,1.42],[-1.25,1.07]]};
function extr(pts,W,bt){const sh=new THREE.Shape();pts.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));
  const d=W-2*bt,g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:bt,bevelSize:bt,bevelSegments:2,curveSegments:1});g.translate(0,0,-d/2);g.rotateY(-Math.PI/2);return g}
const CG={};
function carGeo(t,col){const k=t+col;if(CG[k])return CG[k];
  if(t==='bike'){const pt=[bx(.05,.05,1.05,col,0,.62,0),bx(.05,.5,.05,col,0,.5,-.3),bx(.05,.04,.8,col,0,.42,.1),bx(.12,.04,.22,0x111111,0,.8,-.3),bx(.55,.04,.04,0x222222,0,.98,.5),bx(.04,.62,.04,0x222222,0,.65,.55),bx(.05,.05,.35,0x222222,0,.3,-.35)];
    for(const z of[-.6,.6])pt.push([TIRE,0x111111,0,.34,z,.5,.8,.8],[RIM,0xaaaaaa,0,.34,z,.4,.6,.6]);return CG[k]=merge(pt)}
  if(t==='moto'){const pt=[bx(.18,.34,.7,col,0,.78,.05),bx(.16,.1,.55,0x111111,0,.74,-.45),bx(.6,.04,.04,0x222222,0,1,.55),bx(.05,.6,.05,0x333333,.1,.6,.6),bx(.05,.6,.05,0x333333,-.1,.6,.6),bx(.3,.35,.35,0x555555,0,.45,0),bx(.08,.08,.6,0x999999,.22,.35,-.3),bx(.2,.3,.1,col,0,.95,.62)];
    for(const z of[-.65,.65])pt.push([TIRE,0x111111,0,.36,z,.7,.85,.85],[RIM,0xaaaaaa,0,.36,z,.6,.65,.65]);return CG[k]=merge(pt)}
  if(t==='heli')return CG[k]=merge([[SPH(1,16,12),col,0,1.35,0,1.05,.95,1.9],[SPH(1,12,8),0x14202e,0,1.6,.95,.9,.7,.95],[CY(.26,.11,3.6,8).rotateX(Math.PI/2),col,0,1.55,-3.4],bx(.08,1,.8,col,0,2,-5),
    bx(.08,.08,3.2,0x222222,.95,.15,0),bx(.08,.08,3.2,0x222222,-.95,.15,0),bx(.07,.75,.07,0x222222,.9,.55,.7),bx(.07,.75,.07,0x222222,-.9,.55,.7),bx(.07,.75,.07,0x222222,.9,.55,-.7),bx(.07,.75,.07,0x222222,-.9,.55,-.7),[CY(.12,.12,.5,8),0x222222,0,2.5,0]]);
  const big=t==='bus'||t==='ambu'||t==='van',W=t==='bus'?2.6:t==='ambu'?2.3:2.1,L={sedan:4.5,sports:4.5,suv:4.9,taxi:4.5,police:4.5,bus:9,ambu:5,pickup:5,van:5.2,muscle:4.7}[t],gl=0x14202e,pb=t==='police'?0x151515:col,pt=[];
  if(t==='bus')pt.push(bx(W,2.4,L,col,0,1.7,0),bx(W+.02,.2,L,0x111111,0,.75,0),bx(W+.03,.12,L,0x111111,0,1.55,0),bx(W+.04,.7,L-.8,gl,0,2.25,0),bx(W-.2,.9,.05,gl,0,2.1,L/2+.02),bx(1.4,.25,2,0xcccccc,0,2.95,-1));
  else if(t==='ambu')pt.push(bx(W,1.9,L,0xf5f5f5,0,1.4,0),bx(W+.03,.25,L,0xdd3333,0,1.1,0),bx(W-.3,.6,.05,gl,0,1.9,L/2+.02),bx(.03,.8,.25,0xdd3333,W/2+.02,1.8,-.5),bx(.03,.8,.25,0xdd3333,-W/2-.02,1.8,-.5),bx(.03,.25,.8,0xdd3333,W/2+.02,1.8,-.5),bx(.03,.25,.8,0xdd3333,-W/2-.02,1.8,-.5));
  else if(t==='van')pt.push(bx(W,1.9,L,col,0,1.4,0),bx(W-.2,.55,.05,gl,0,1.9,L/2+.02),bx(.03,.5,1.6,gl,W/2+.02,1.9,.9),bx(.03,.5,1.6,gl,-W/2-.02,1.9,.9));
  else{const pr=PROF[t==='sports'||t==='suv'||t==='pickup'||t==='muscle'?t:'sedan'];pt.push([extr(pr.b,W,.1),pb,0,0,0],[extr(pr.g,W+.05,.02),gl,0,0,0]);
    if(t==='police')pt.push(bx(W+.02,.35,2,0xeeeeee,0,.8,.1));if(t==='taxi')pt.push(bx(.7,.2,.35,0xffffaa,0,1.7,-.1));if(t==='pickup')pt.push(bx(.06,.3,1.9,col,W/2-.03,1.3,-1.4),bx(.06,.3,1.9,col,-W/2+.03,1.3,-1.4),bx(W,.3,.06,col,0,1.3,-2.45))}
  const yh=t==='sports'?.58:t==='suv'?.85:.75;
  pt.push(bx(W,.22,.3,0x222222,0,.5,L/2+.05),bx(W,.22,.3,0x222222,0,.5,-L/2-.05),bx(.45,.16,.1,0xfff6c0,.7,yh,L/2+.1),bx(.45,.16,.1,0xfff6c0,-.7,yh,L/2+.1),bx(.45,.16,.1,0xcc1111,.7,yh,-L/2-.1),bx(.45,.16,.1,0xcc1111,-.7,yh,-L/2-.1),bx(.8,.2,.05,0x111111,0,yh-.05,L/2+.12),bx(.5,.18,.03,0xffffff,0,.58,-L/2-.17));
  if(!big)pt.push(bx(.12,.12,.22,pb,W/2+.1,1.12,.5),bx(.12,.12,.22,pb,-W/2-.1,1.12,.5));
  for(const x of[-1,1])for(const z of[-.3,.3])pt.push([TIRE,0x111111,x*(W/2-.05),.42,z*L],[RIM,0xbbbbbb,x*(W/2-.02),.42,z*L]);
  return CG[k]=merge(pt)}
function carMesh(t,col){const g=new THREE.Group();g.rotation.order='YXZ';{const cm=new THREE.Mesh(carGeo(t,col),CPM);cm.castShadow=cm.receiveShadow=true;g.add(cm)}
  if(t==='police'||t==='ambu'){const y=t==='ambu'?2.5:1.75;g.rb=[box(.6,.2,.4,0xff2222,-.45,y,-.2),box(.6,.2,.4,0x2222ff,.45,y,-.2)];g.add(...g.rb)}
  if(t==='heli'){g.rot=new THREE.Mesh(merge([bx(7.5,.04,.28,0x222222,0,0,0),bx(.28,.04,7.5,0x222222,0,0,0)]),VCM);g.rot.position.y=2.78;g.add(g.rot);
    g.trot=new THREE.Mesh(merge([bx(.04,1.3,.12,0x222222,0,0,0),bx(.04,.12,1.3,0x222222,0,0,0)]),VCM);g.trot.position.set(.15,2,-5);g.add(g.trot)}
  g.drv=new THREE.Object3D();g.add(g.drv);return g}

// ---------- people ----------
const CZ=(r,h,sg=8)=>CY(r,r,h,sg).rotateX(Math.PI/2),GM=new THREE.MeshPhongMaterial({vertexColors:true,shininess:90,specular:0x999999});
const mt=0x33363b,dk=0x1c1c1f,wd=0x7a5230;
const GUNG={pistol:merge([bx(.032,.036,.2,mt,0,.03,.09),bx(.028,.1,.045,dk,0,-.04,.01),bx(.02,.006,.06,dk,0,-.01,.07),[CZ(.011,.05),0x222226,0,.03,.2],bx(.006,.01,.008,0xffffff,0,.055,.18),bx(.006,.01,.008,0xffffff,0,.055,0)]),
  smg:merge([bx(.05,.07,.32,mt,0,.02,.12),[CZ(.012,.14),dk,0,.03,.3],bx(.03,.14,.045,dk,0,-.09,.08),bx(.03,.07,.035,dk,0,-.06,.2),bx(.03,.04,.16,dk,0,.02,-.12),bx(.012,.02,.02,0xffffff,0,.065,.25)]),
  shotgun:merge([[CZ(.017,.62),mt,0,.025,.4],[CZ(.014,.5),mt,0,-.012,.34],bx(.045,.07,.22,dk,0,.01,.02),bx(.05,.04,.16,wd,0,-.02,.33),bx(.04,.09,.26,wd,0,0,-.2)]),
  bat:merge([[CY(.045,.018,.85,10).rotateX(Math.PI/2),0xc9a45c,0,0,.3],[CY(.021,.021,.16,8).rotateX(Math.PI/2),0x222222,0,0,-.05]])};
function holdW(m,k){m.gun.visible=!!k;if(k)m.gun.geometry=GUNG[k]}
const FMT={};
function faceMat(sk,v,gl){const k=sk+'_'+v+'_'+gl;if(FMT[k])return FMT[k];
  const t=ctex(256,128,(g,w,h)=>{g.fillStyle='#'+new THREE.Color(sk).getHexString();g.fillRect(0,0,w,h);tnoise(g,w,h,200,.05);const cx=64,ey=58;
    for(const q of[-1,1]){g.fillStyle='#f4f1ee';g.beginPath();g.ellipse(cx+q*13,ey,6.5,3.6,0,0,TAU);g.fill();g.fillStyle=['#3b2a1a','#2f5d7a','#3a6b45'][v%3];g.beginPath();g.arc(cx+q*13,ey,2.8,0,TAU);g.fill();g.fillStyle='#000';g.beginPath();g.arc(cx+q*13,ey,1.2,0,TAU);g.fill();
      g.strokeStyle='rgba(30,20,10,.85)';g.lineWidth=2;g.beginPath();g.moveTo(cx+q*7,ey-8);g.lineTo(cx+q*19,ey-9);g.stroke()}
    g.strokeStyle='rgba(120,50,50,.9)';g.lineWidth=2;g.beginPath();g.moveTo(cx-7,76);g.quadraticCurveTo(cx,v==1?81:78,cx+7,76);g.stroke();
    if(v==2){g.fillStyle='rgba(30,20,10,.18)';g.fillRect(cx-16,72,32,12)}
    if(gl){g.fillStyle='#0b0b0d';for(const q of[-1,1])g.fillRect(cx+q*13-9,ey-5,18,10);g.fillRect(cx-4,ey-3,8,2)}});
  return FMT[k]=new THREE.MeshLambertMaterial({map:t})}
const HG=new THREE.SphereGeometry(.105,16,12),HAIRG=new THREE.SphereGeometry(.113,12,8,0,TAU,0,Math.PI*.58);
function person(o){const g=new THREE.Group(),sk=o.skin,hr=o.hair||0x2b1b0e,top=o.top,pn=o.pants,hs=o.hs||'short',jk=o.coat||o.jacket;
  const t=[[CY(.2,.17,.3,12),pn,0,1.02,0,1,1,.68],[CY(.24,.2,.36,12),top,0,1.32,0,1,1,.7],[CY(.215,.21,.08,12),o.belt?0x222222:pn,0,.9,0,1,1,.7],[SPH(.095,8,6),top,-.285,1.46,0],[SPH(.095,8,6),top,.285,1.46,0],
    [CY(.055,.065,.1,8),sk,0,1.55,0],[SPH(.024,6,6),sk,.108,1.72,0,.6,1,1],[SPH(.024,6,6),sk,-.108,1.72,0,.6,1,1],[SPH(.02,6,6),sk,0,1.69,.112,1,1,1.3]];
  if(jk)t.push(bx(.52,.05,.32,top,0,1.12,0),bx(.12,.05,.05,top,.07,1.52,.1),bx(.12,.05,.05,top,-.07,1.52,.1));
  if(o.coat)t.push([CY(.255,.28,.55,12),top,0,.85,0,1,1,.72]);
  if(o.badge)t.push(bx(.07,.09,.02,0xd4af37,.12,1.4,.18),bx(.05,.12,.07,0x111111,.2,.92,.02),bx(.04,.07,.03,0x222222,-.18,1.4,.15));
  if(o.bag)t.push(bx(.4,.5,.2,o.bag,0,1.3,-.27));
  if(o.suit){const jc=o.jacketC;t.push([CY(.27,.23,.4,12),jc,0,1.3,0,1,1,.76],[CY(.225,.22,.28,12),jc,0,1.02,0,1,1,.74],bx(.1,.32,.02,0xf4f4f2,0,1.36,.215),bx(.06,.34,.03,jc,.1,1.36,.22),bx(.06,.34,.03,jc,-.1,1.36,.22),bx(.11,.04,.07,0xffffff,.06,1.54,.13),bx(.11,.04,.07,0xffffff,-.06,1.54,.13))}
  if(hs!=='bald')t.push([HAIRG,hr,0,1.735,-.01,1,1.1,1.05]);
  if(hs==='long')t.push(bx(.21,.32,.07,hr,0,1.6,-.1),bx(.03,.22,.09,hr,.105,1.66,-.03),bx(.03,.22,.09,hr,-.105,1.66,-.03));
  if(hs==='pony')t.push([SPH(.05,8,6),hr,0,1.73,-.13],[CY(.02,.03,.2,6),hr,0,1.6,-.15]);
  if(o.cap)t.push([CY(.118,.118,.05,12),o.cap,0,1.83,0],bx(.2,.012,.1,o.cap,0,1.82,.14));
  g.add(new THREE.Mesh(merge(t),VCM));
  const head=new THREE.Mesh(HG,faceMat(sk,o.face||0,o.glasses?1:0));head.position.y=1.72;head.scale.set(1,1.18,1.06);g.add(head);
  const leg=x=>{const gr=new THREE.Group();gr.position.set(x,.92,0);gr.add(new THREE.Mesh(merge([[CY(.088,.066,.46,8),pn,0,-.23,0]]),VCM));
    const sh=new THREE.Group();sh.position.y=-.46;sh.add(new THREE.Mesh(merge([[CY(.064,.046,.42,8),pn,0,-.21,0],bx(.095,.07,.24,0x1a1a1a,0,-.395,.05),bx(.1,.02,.255,0x2a2a2a,0,-.435,.05)]),VCM));gr.add(sh);gr.sh=sh;g.add(gr);return gr};
  const arm=x=>{const gr=new THREE.Group();gr.position.set(x,1.45,0);gr.add(new THREE.Mesh(merge([[CY(.052,.043,.3,8),o.jacketC||top,0,-.15,0],[CY(.042,.033,.27,8),o.short?sk:o.jacketC||top,0,-.435,0],[SPH(.04,6,6),sk,0,-.6,0]]),VCM));g.add(gr);return gr};
  g.l=leg(-.095);g.r=leg(.095);g.al=arm(-.31);g.ar=arm(.31);
  const gun=new THREE.Mesh(GUNG.pistol,GM);gun.rotation.x=Math.PI/2;gun.position.set(0,-.6,.02);gun.visible=false;g.ar.add(gun);g.gun=gun;
  g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.scale.setScalar(o.s||1);return g}
const HAIRC=[0x111111,0x2b1b0e,0x5a3a1e,0xc9a45c,0x777777],HS=['short','long','bald','pony'];
const LK={civ:()=>({top:pick(colors),pants:pick([0x223355,0x3b3b3b,0x6b5a3a,0x1a1a2a,0x4a5568]),skin:pick(SK),hair:pick(HAIRC),hs:pick(HS),s:rnd(.94,1.06),bag:Math.random()<.25?pick(colors):0,short:Math.random()<.5,face:pick([0,1,2])}),
  cop:()=>({top:0x1f3a7a,pants:0x14141f,skin:pick(SK),cap:0x101830,belt:1,badge:1,hs:'short',hair:0x2b1b0e,face:0}),
  gang:()=>({top:pick([0xaa1122,0x6a1b9a,0x111111]),pants:0x111111,skin:pick(SK),cap:0x222222,hs:'short',hair:0x111111,face:2,jacket:1}),
  staff:()=>({top:pick([0xc8b28a,0x8fb996,0xeeeeee]),pants:0x445566,skin:pick(SK),hs:pick(HS),hair:pick(HAIRC),face:1}),
  doc:()=>({top:0xffffff,pants:0x2e8b6a,skin:pick(SK),coat:1,hs:pick(HS),hair:pick(HAIRC),face:1}),
  shop:()=>({top:0x2e7d32,pants:0x333333,skin:pick(SK),cap:0x2e7d32,hs:'short',hair:0x777777,face:2})};
// arm poses: two-handed SMG/shotgun, one-handed pistol, bat swing, punches
function pose(m,key,sw,atk,hand){const armed=m.gun.visible&&!!key,two=key==='smg'||key==='shotgun';
  m.al.rotation.z=0;m.ar.rotation.z=0;
  if(armed&&key!=='bat'){m.ar.rotation.x=-1.45;m.ar.rotation.z=-.1;if(two){m.al.rotation.x=-1.35;m.al.rotation.z=.6}else m.al.rotation.x=-sw}
  else if(armed){m.ar.rotation.x=atk>=0?-2.3+2.9*atk:-1.1;m.al.rotation.x=-.9;m.al.rotation.z=.4}
  else if(atk>=0){const k=Math.sin(Math.PI*atk),a=hand?m.ar:m.al,b=hand?m.al:m.ar;a.rotation.x=-1.55*k;a.rotation.z=hand?-.1:.1;b.rotation.x=-.9;b.rotation.z=hand?.5:-.5}
  else{m.al.rotation.x=-sw;m.ar.rotation.x=sw}}

// ---------- weapons ----------
const W={fist:{n:'Fists',rt:.45,d:1,rg:2.2,me:1},bat:{n:'Bat',rt:.5,d:2,rg:2.8,me:1,c:0xc9a45c},pistol:{n:'Pistol',rt:.22,d:1,rg:50,sp:.02,c:0x999999,a:24},
  smg:{n:'SMG',rt:.09,d:.6,rg:45,sp:.07,c:0xe67e22,a:60},shotgun:{n:'Shotgun',rt:.8,d:1,rg:24,sp:.16,pl:6,c:0x8d5524,a:12}};
const ORD=['fist','bat','pistol','smg','shotgun'],inv={fist:1,pistol:1},ammo={pistol:30};let cur='pistol';

// ---------- state ----------
const cars=[],peds=[],cash=[],pks=[],fxs=[],LM=[],DOORS=[],noise={t:-9,x:0,z:0};
let money=0,hp=100,wanted=0,heat=0,lw=-1,crimeCD=0,T=0,dead=false,deadT=0,drv=null,camYaw=0,shootT=0,dmgF=0,spawnT=0,trafT=0,toastT=0,HOSP={x:0,z:36},shake=0,air=false,hudT=0,miniT=0;
const THR=[45,130,260,430,650];
const p={x:8.5,z:8.5,h:0,ph:0,y:0,vy:0,amp:0,atk:0,hand:0,mv:false},pm=person({top:0xf4f4f2,jacketC:0x8c8c8a,suit:1,pants:0x2a2d36,skin:0xe3b894,hair:0x14100c,hs:'short',face:2});scene.add(pm);
function sync(c){const g=gh(c.x,c.z),m=c.m;c.gy=g;m.position.set(c.x,g+c.alt,c.z);m.rotation.y=c.h;
  if(c.t==='heli'){m.rotation.x=c.px;m.rotation.z=c.rz}
  else if(Math.abs(c.x)>CITY-8||Math.abs(c.z)>CITY-8){const sn=Math.sin(c.h),cs=Math.cos(c.h),h2=c.L/2;m.rotation.x=Math.atan2(gh(c.x-sn*h2,c.z-cs*h2)-gh(c.x+sn*h2,c.z+cs*h2),c.L)}else m.rotation.x=0}
function mkCar(kind,t,x,z,h,col){const m=carMesh(t,col),v=VT[t];scene.add(m);
  const c={kind,t:t==='moto'?'bike':t,m,x,z,h,v:0,r:v.r,vm:v.vm,ac:v.ac,L:v.L,rw:v.rw,ro:v.ro,tr:v.tr||1.9,hp:100,alt:0,vy:0,px:0,rz:0,burn:0,bt:0,pe:0,wt:0,by:0,dd:0,gy:0};
  if(kind==='own')m.drv.visible=false;cars.push(c);sync(c);return c}
const rm=c=>{scene.remove(c.m);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1)};
function nextT(c){const a=c.ax?c.z:c.x;c.tgt=c.s>0?(Math.floor(a/P+1e-6)+1)*P:(Math.ceil(a/P-1e-6)-1)*P;if(c.s*(c.tgt-a)<10)c.tgt+=c.s*P}
function spawnTraf(){const ax=Math.random()<.5?0:1,s=Math.random()<.5?1:-1,k=(Math.random()*7|0)-3,a=rnd(-B+30,B-30),cr=k*P+(ax?-s:s)*4;
  const t=pick(['sedan','sedan','sedan','suv','suv','sports','taxi','bus','pickup','van','muscle']),c=mkCar('traf',t,ax?cr:a,ax?a:cr,Math.atan2(ax?0:s,ax?s:0),t==='bus'?0xdddddd:pick(colors));
  c.ax=ax;c.s=s;c.v=8;nextT(c);if(Math.hypot(c.x-p.x,c.z-p.z)<50){if(ax)c.z-=c.s*70;else c.x-=c.s*70;c.x=clamp(c.x,-B+10,B-10);c.z=clamp(c.z,-B+10,B-10);nextT(c)}return c}
function mkPed(role,x,z,home){const m=person(LK[role]());scene.add(m);
  const e={m,role,x,z,h:rnd(0,TAU),r:.7,hp:role==='cop'?3:2,wp:null,st:'walk',t:0,turn:1,ph:rnd(0,6),home,vx:0,vz:0,vy:0,y:0,dead:0,fly:0,lod:true};
  if(role==='cop')e.wp='pistol';else if(role==='gang')e.wp=pick(['pistol','pistol','smg','shotgun']);else if(Math.random()<.07)e.wp=pick(['pistol','bat']);
  e.wp0=e.wp;holdW(m,e.wp);peds.push(e);return e}
function mkPk(k,x,z,perm){if(pks.length>40){const o=pks.find(q=>!q.perm);if(o){scene.remove(o.m);pks.splice(pks.indexOf(o),1)}}
  const m=new THREE.Mesh(GUNG[k],GM);m.scale.setScalar(2.6);m.position.set(x,1.2,z);const rg=new THREE.Mesh(new THREE.RingGeometry(.3,.38,16),new THREE.MeshBasicMaterial({color:0x44ddff,side:2}));rg.rotation.x=-Math.PI/2;rg.position.y=-.42;m.add(rg);scene.add(m);
  const q={k,m,x,z,perm};pks.push(q);return q}
function sidewalk(){const i=(Math.random()*8|0)-4,j=(Math.random()*8|0)-4,cx=(i+.5)*P,cz=(j+.5)*P,t=rnd(-28,28),s=Math.random()<.5?29.5:-29.5;return Math.random()<.5?{x:cx+t,z:cz+s}:{x:cx+s,z:cz+t}}
function resetPed(e){e.dead=0;e.fly=0;e.y=0;e.hp=e.role==='cop'?3:2;e.m.rotation.x=0;e.st='walk';e.hostile=0;e.wp=e.wp0;holdW(e.m,e.wp);
  if(e.home){e.x=e.home.x+rnd(-3,3);e.z=e.home.z+rnd(-3,3)}else{const s=sidewalk();e.x=s.x;e.z=s.z}}

// ---------- sky, terrain, textures ----------
const SKYG=new THREE.SphereGeometry(150,16,12);
{const pa=SKYG.attributes.position,col=[],top=new THREE.Color(0x2f6fcf),hor=new THREE.Color(0xcfe6ff),c=new THREE.Color();for(let i=0;i<pa.count;i++){const t=clamp(pa.getY(i)/150,0,1);c.copy(hor).lerp(top,Math.pow(t,.6));col.push(c.r,c.g,c.b)}SKYG.setAttribute('color',new THREE.Float32BufferAttribute(col,3))}
const sky=new THREE.Mesh(SKYG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-1;scene.add(sky);
{const cT=ctex(128,64,(g,w,h)=>{for(let i=0;i<14;i++){const x=rnd(30,98),y=rnd(20,44),r=rnd(10,22),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}},[1,1]);
  for(let i=0;i<8;i++){const a=rnd(0,TAU),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cT,fog:false,transparent:true,opacity:.85,depthWrite:false}));sp.position.set(Math.cos(a)*115,rnd(30,85),Math.sin(a)*115);sp.scale.set(70,28,1);sky.add(sp)}
  const sT=ctex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(.2,'rgba(255,230,160,.8)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)},[1,1]);
  const ss_=new THREE.Sprite(new THREE.SpriteMaterial({map:sT,fog:false,transparent:true,depthWrite:false}));ss_.position.set(60,110,34);ss_.scale.set(40,40,1);sky.add(ss_)}
{const g=new THREE.PlaneGeometry(2*WB+40,2*WB+40,170,170);g.rotateX(-Math.PI/2);const pa=g.attributes.position;
  for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i);pa.setY(i,Math.max(Math.abs(x),Math.abs(z))<CITY?-.35:gh(x,z))}
  g.computeVertexNormals();const na=g.attributes.normal,col=[],c=new THREE.Color(),c2=new THREE.Color();
  for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),h=pa.getY(i),inside=Math.max(Math.abs(x),Math.abs(z))<CITY,n=Math.sin(x*.11)*Math.cos(z*.13)*.5+.5,ny=na.getY(i);
    if(inside)c.setHex(0x3a3c41);else if(h<-.6)c.setHex(0x8a7a55);else if(h<1.6)c.setHex(0xd9c48f);
    else if(ny<.72)c.setHex(0x77736d).lerp(c2.setHex(0x5e5a55),n);
    else if(h<22)c.setHex(0x4f8f3f).lerp(c2.setHex(0x6aa84f),n);else if(h<50)c.setHex(0x5f7a40).lerp(c2.setHex(0x7d7048),n);else if(h<85)c.setHex(0x77736d).lerp(c2.setHex(0x8a857e),n);else c.setHex(0xeef1f5);
    const v=.92+Math.random()*.16;col.push(c.r*v,c.g*v,c.b*v)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const tm=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));tm.receiveShadow=true;scene.add(tm);
  const wm=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),new THREE.MeshLambertMaterial({color:0x2a6fa8,transparent:true,opacity:.82}));wm.rotation.x=-Math.PI/2;wm.position.y=-.7;scene.add(wm)}
function ribbon(x0,z0,x1,z1,w){const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/8),dx=x1-x0,dz=z1-z0,nx=-dz/L*w/2,nz=dx/L*w/2,pos=[],idx=[];
  for(let i=0;i<=n;i++){const t=i/n,x=x0+dx*t,z=z0+dz*t;pos.push(x+nx,gh(x+nx,z+nz)+.4,z+nz,x-nx,gh(x-nx,z-nz)+.4,z-nz);if(i)idx.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0x3a3c41,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));scene.add(m)}
ribbon(CITY-6,0,CITY+320,0,12);ribbon(-CITY+6,0,-CITY-45,0,12);ribbon(0,CITY-6,0,CITY+320,12);ribbon(0,-CITY+6,0,-CITY-320,12);
const asphalt=ctex(256,256,(g,w,h)=>{g.fillStyle='#3a3c41';g.fillRect(0,0,w,h);tnoise(g,w,h,2000,.18);g.strokeStyle='#2a2b2f';g.lineWidth=1.5;for(let i=0;i<6;i++){g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);for(let j=0;j<5;j++){x+=rnd(-30,30);y+=rnd(-30,30);g.lineTo(x,y)}g.stroke()}},[89,89]);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(2*CITY,2*CITY),new THREE.MeshLambertMaterial({map:asphalt}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const PR=[],PRT=[];
for(let k=-4;k<=4;k++)for(let d=-B+4;d<B;d+=9){const m=((d%P)+P)%P;if(m<10||m>P-10)continue;PR.push([BG,0xe8c53a,k*P,.05,d,.35,.03,4],[BG,0xe8c53a,d,.05,k*P,4,.03,.35])}
const tile=ctex(128,128,(g,w,h)=>{g.fillStyle='#9a9a98';g.fillRect(0,0,w,h);tnoise(g,w,h,700,.12);g.strokeStyle='#6f6f6d';g.lineWidth=2;g.strokeRect(1,1,w-2,h-2);g.lineWidth=1;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()});
const PADS=[];
function addPad(cx,cz){const g=new THREE.BoxGeometry(62,.4,62),uv=g.attributes.uv,a=[];for(let i=0;i<24;i++){a.push(1,1,1);const f=i>>2;if(f===2||f===3)uv.setXY(i,uv.getX(i)*10,uv.getY(i)*10);else uv.setXY(i,.03,.03)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(a,3));g.translate(cx,.2,cz);PADS.push(g)}
const FT=[
 ctex(128,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#3d6f8f');gr.addColorStop(1,'#1d3e5c');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(10,128);g.lineTo(70,0);g.lineTo(95,0);g.lineTo(35,128);g.fill();g.strokeStyle='#10161d';g.lineWidth=6;g.strokeRect(0,0,w,h);g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();tnoise(g,w,h,400,.06)}),
 ctex(128,128,(g,w,h)=>{g.fillStyle='#a3523a';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=(y/8%2)*8;x<w;x+=16){g.fillStyle=`rgb(${150+Math.random()*30|0},${70+Math.random()*25|0},${50+Math.random()*20|0})`;g.fillRect(x+1,y+1,14,6)}g.fillStyle='#262c36';g.fillRect(30,24,68,72);g.fillStyle='#46607a';g.fillRect(34,28,60,64);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(34,28,60,14);g.fillStyle='#d8d2c4';g.fillRect(26,96,76,6);g.fillStyle='#262c36';g.fillRect(63,28,3,64)}),
 ctex(128,128,(g,w,h)=>{g.fillStyle='#b9b7b0';g.fillRect(0,0,w,h);tnoise(g,w,h,1000,.12);g.fillStyle='#8f8d87';g.fillRect(0,0,w,6);g.fillRect(0,0,6,h);for(let i=0;i<2;i++){const lit=Math.random()<.35;g.fillStyle='#303842';g.fillRect(14+i*56,28,40,60);g.fillStyle=lit?'#f3d98b':'#5d7a96';g.fillRect(17+i*56,31,34,54);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(17+i*56,31,34,12)}})];
const FM=FT.map(t=>new THREE.MeshLambertMaterial({map:t,vertexColors:true})),FB=[[],[],[]];
function addBld(x,z,w,d,h,st,tint){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv;if(st==null)st=Math.random()<.3?0:Math.random()<.55?1:2;
  for(let f=0;f<6;f++){const cols=Math.max(1,Math.round((f<2?d:w)/4)),rows=Math.max(1,Math.round(h/4));for(let i=f*4;i<f*4+4;i++)if(f===2||f===3)uv.setXY(i,.03,.03);else uv.setXY(i,uv.getX(i)*cols,uv.getY(i)*rows)}
  const tc=tint!=null?new THREE.Color(tint).lerp(new THREE.Color(1,1,1),.45):new THREE.Color(pick(st===0?[0xffffff,0xcfe8ff,0xe0f4ff]:st===1?[0xffffff,0xf0d8c8,0xd9b8a0]:[0xffffff,0xeeeeee,0xf2e8d5])),a=[];
  for(let i=0;i<24;i++)a.push(tc.r,tc.g,tc.b);g.setAttribute('color',new THREE.Float32BufferAttribute(a,3));g.translate(x,h/2+.4,z);FB[st].push(g)}
function bld(x,z,w,d,h,c){addBld(x,z,w,d,h,2,c);boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h})}
function label(t,x,y,z,col){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,256,64);g.fillStyle='#fff';g.font='bold 38px sans-serif';g.textAlign='center';g.fillText(t,128,46);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(14,3.5,1);s.position.set(x,y,z);scene.add(s)}
const tree=(x,z)=>PR.push([TRK,0x6b4a2b,x,1.9,z],[ICO,0x2e7d32,x,5.2,z,1,.9,1]);
function doorMark(x,z){const m=new THREE.Mesh(new THREE.RingGeometry(.9,1.3,20),new THREE.MeshBasicMaterial({color:0x40ff80,side:2}));m.rotation.x=-Math.PI/2;m.position.set(x,.12,z);scene.add(m)}
const SP={
'0,0':(cx,cz)=>{bld(cx,cz-14,40,22,12,0x2f4f8f);scene.add(box(44,.5,26,0x2a2d35,cx,.3,cz+16));label('POLICE',cx,15.5,cz-14,'#1f3a7a');
  LM.push({n:'Police Station',x:cx,z:cz+36,c:'#3b6fff'});[-18,-6,6,18].forEach(o=>mkCar('own','police',cx+o,cz+12,0,0));
  mkPk('smg',cx-4,cz+24,1);mkPk('shotgun',cx+4,cz+24,1);for(let i=0;i<3;i++)mkPed('cop',cx+rnd(-12,12),cz+rnd(18,26),{x:cx,z:cz+22,r:12})},
'-2,0':(cx,cz)=>{bld(cx,cz-20,40,14,10,0xc9704a);bld(cx-22,cz-2,12,28,10,0xc9704a);scene.add(box(28,.5,24,0x3f8f4a,cx+10,.3,cz+14),box(28,.55,.4,0xffffff,cx+10,.32,cz+2),box(28,.55,.4,0xffffff,cx+10,.32,cz+26));
  label('SCHOOL',cx,13,cz-20,'#b8860b');LM.push({n:'School',x:cx,z:cz+36,c:'#e67e22'});mkCar('own','bus',cx+25,cz-18,0,0xf1c40f);mkCar('own','bus',cx+25,cz-6,0,0xf1c40f);mkCar('own','bike',cx+8,cz+4,1,0x2980b9);
  for(let i=0;i<4;i++)mkPed('staff',cx+rnd(-6,14),cz+rnd(5,25),{x:cx+5,z:cz+14,r:16})},
'2,-1':(cx,cz)=>{bld(cx,cz-12,36,24,18,0xf2f2f2);scene.add(box(1.6,6,.3,0xdd3322,cx,9,cz+.2),box(6,1.6,.3,0xdd3322,cx,9,cz+.2));label('HOSPITAL',cx,21,cz-12,'#c0392b');
  LM.push({n:'Hospital',x:cx,z:cz+36,c:'#ff5577'});HOSP={x:cx,z:cz+36};mkCar('own','ambu',cx-10,cz+14,0,0);mkCar('own','ambu',cx+10,cz+14,0,0);
  DOORS.push({x:cx,z:cz+3,n:'Hospital',cost:50,msg:'Treated at the hospital'});doorMark(cx,cz+3);for(let i=0;i<3;i++)mkPed('doc',cx+rnd(-10,10),cz+rnd(8,22),{x:cx,z:cz+16,r:14})},
'-1,1':(cx,cz)=>{bld(cx,cz-10,22,14,7,0x7a2a2a);label('GUN SHOP',cx,10,cz-10,'#7a2a2a');LM.push({n:'Gun Shop',x:cx,z:cz+36,c:'#aaa'});
  ['pistol','smg','shotgun','bat'].forEach((k,i)=>mkPk(k,cx-6+i*4,cz+6,1));mkPed('shop',cx,cz+2,{x:cx,z:cz+3,r:4})},
'-1,-1':(cx,cz)=>{bld(cx,cz-14,34,22,9,0xd9822b);PR.push(bx(34,.4,4,0xc0392b,cx,4.4,cz-1),bx(.3,4.2,.3,0x555555,cx-16,2.2,cz+.8),bx(.3,4.2,.3,0x555555,cx+16,2.2,cz+.8));
  for(let i=0;i<4;i++){const tx=cx-12+i*8;PR.push([CY(.7,.7,.08,10),0xeeeeee,tx,1.1,cz+8],[CY(.08,.08,1.1,6),0x444444,tx,.55,cz+8],bx(.5,.5,.5,0x8b5a2b,tx-1.1,.6,cz+8),bx(.5,.5,.5,0x8b5a2b,tx+1.1,.6,cz+8))}
  label('RESTAURANT',cx,12.5,cz-14,'#a0301f');LM.push({n:'Restaurant',x:cx,z:cz+36,c:'#3f3'});DOORS.push({x:cx,z:cz+1,n:'Restaurant',cost:25,msg:'Had a hot meal'});doorMark(cx,cz+1);mkCar('own','bike',cx+22,cz+10,.5,0xc0392b);
  for(let i=0;i<4;i++)mkPed('civ',cx+rnd(-12,12),cz+rnd(5,12),{x:cx,z:cz+8,r:12})},
'1,1':(cx,cz)=>{scene.add(box(58,.4,58,0x3f8f4a,cx,.25,cz),box(18,.1,12,0x3a7bd5,cx,.5,cz-8));LM.push({n:'City Park',x:cx,z:cz+36,c:'#4c4'});
  for(let i=0;i<12;i++)tree(cx+rnd(-27,27),cz-12+rnd(-14,14));
  PR.push(bx(14,.15,14,0x555555,cx,.52,cz+14),bx(1,.05,6,0xffffff,cx-2.5,.62,cz+14),bx(1,.05,6,0xffffff,cx+2.5,.62,cz+14),bx(5,.05,1,0xffffff,cx,.62,cz+14));
  mkCar('own','heli',cx,cz+14,0,0x2a5d9f);mkCar('own','bike',cx+10,cz+6,.8,0x27ae60);LM.push({n:'Helipad',x:cx,z:cz+36,c:'#6cf'})}};
for(let i=-4;i<4;i++)for(let j=-4;j<4;j++){
  const cx=(i+.5)*P,cz=(j+.5)*P;addPad(cx,cz);
  const sp=SP[i+','+j];if(sp){sp(cx,cz);continue}
  for(const ox of[-15,15])for(const oz of[-15,15]){const x=cx+ox,z=cz+oz;
    if(Math.random()<.15){scene.add(box(26,.5,26,0x3f8f4a,x,.3,z));for(let t=0;t<3;t++)tree(x+rnd(-9,9),z+rnd(-9,9));continue}
    const w=rnd(18,26),d=rnd(18,26),h=rnd(14,45)*(1+2*Math.max(0,1-Math.hypot(cx,cz)/B));addBld(x,z,w,d,h);boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h});
    if(h>30)PR.push([BG,0x888888,x+rnd(-5,5),h+1.2,z+rnd(-5,5),3,1.5,3]);if(h>38)PR.push([BG,0x666b75,x,h+.4+h*.125,z,w*.6,h*.25,d*.6])}}
for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const x=a*P,z=b*P;
  for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])for(let k=-3;k<=3;k++){const t=k*1.9;PR.push(dx?[BG,0xe8e8e8,x+dx*9.5,.07,z+t,2.4,.04,.9]:[BG,0xe8e8e8,x+t,.07,z+dz*9.5,.9,.04,2.4])}
  for(const[sx,sz]of[[1,-1],[-1,1]]){const px=x+sx*8,pz=z+sz*8;PR.push([POLE,0x555555,px,3.9,pz],[BG,0x555555,px-sx,7.3,pz,2,.12,.12],[BG,0xfff1b0,px-sx*2,7.15,pz,.7,.15,.35],[BG,0x1b1b1b,px-sx*2,6.2,pz,.3,.9,.3],[BG,0xff3030,px-sx*2,6.5,pz+.16,.12,.12,.04],[BG,0xffc030,px-sx*2,6.2,pz+.16,.12,.12,.04],[BG,0x30ff60,px-sx*2,5.9,pz+.16,.12,.12,.04],[CY(.25,.25,.7,8),0x2f4f3f,px+sx*.8,.75,pz])}}
const ICO0=new THREE.IcosahedronGeometry(2.3,0),CONE=CY(0,1.7,5,6),ROOF=CY(0,5.6,2.6,4).rotateY(Math.PI/4);
for(let i=0,n=0;i<4000&&n<520;i++){const x=rnd(-WB,WB),z=rnd(-WB,WB),h=gh(x,z);if(h<2||h>75||Math.max(Math.abs(x),Math.abs(z))<CITY+8||gh(x+4,z)-h>3||gh(x,z+4)-h>3)continue;n++;const q=rnd(.8,1.8);
  if(h>32)PRT.push([TRK,0x5a3f27,x,h+1.5*q,z,q*.8,q,q*.8],[CONE,0x244f30,x,h+5*q,z,q,q*1.3,q]);else PRT.push([TRK,0x6b4a2b,x,h+1.9*q,z,q,q,q],[ICO0,pick([0x3a7f3a,0x2f7a3a,0x4a8a3a]),x,h+5.2*q,z,q,.9*q,q])}
for(let i=0;i<150;i++){const x=rnd(-WB,WB),z=rnd(-WB,WB),h=gh(x,z);if(h<1||Math.max(Math.abs(x),Math.abs(z))<CITY+8)continue;PRT.push([ICO0,0x7d7a75,x,h+.4,z,rnd(.8,2.6),rnd(.5,1.4),rnd(.8,2.6)])}
for(let i=0,n=0;i<1500&&n<14;i++){const x=rnd(-WB,WB),z=rnd(-WB,WB),h=gh(x,z);if(h<3||h>30||Math.max(Math.abs(x),Math.abs(z))<CITY+30||Math.abs(gh(x+8,z)-h)>1.5||Math.abs(gh(x,z+8)-h)>1.5)continue;n++;
  PRT.push(bx(8,3.2,6,0xc9a97a,x,h+1.6,z),[ROOF,0x8a3b2a,x,h+4.4,z,1,1,.8]);boxes.push({x0:x-4,x1:x+4,z0:z-3,z1:z+3,h:h+5})}
{const m=new THREE.Mesh(joinG(PADS),new THREE.MeshLambertMaterial({map:tile,vertexColors:true}));m.receiveShadow=true;scene.add(m)}
FB.forEach((L,i)=>{if(!L.length)return;const m=new THREE.Mesh(joinG(L),FM[i]);m.castShadow=m.receiveShadow=true;scene.add(m)});
{const m=new THREE.Mesh(merge(PR),VCM);m.receiveShadow=true;scene.add(m);scene.add(new THREE.Mesh(merge(PRT),VCM))}

// ---------- spawn ----------
mkCar('own','sports',3,16,0,0xe74c3c);mkCar('own','suv',-3,-14,Math.PI,0x3498db);mkCar('own','sedan',20,-3,-Math.PI/2,0xf1c40f);mkCar('own','bike',6,22,.3,0xe67e22);mkCar('own','moto',-6,24,.2,0x222222);mkCar('own','pickup',30,-3,-Math.PI/2,0x27ae60);mkCar('own','muscle',-20,3,Math.PI/2,0x8e44ad);mkCar('own','van',3,-30,0,0xecf0f1);
for(let i=0;i<14;i++)spawnTraf();
for(let i=0;i<40;i++){const s=sidewalk(),e=mkPed('civ',s.x,s.z);e.ci=i}
for(let i=0;i<5;i++){const s=sidewalk();mkPed('gang',s.x,s.z)}
function cashNew(c){const s=roadSpot();c.x=s.x;c.z=s.z;c.m.position.set(c.x,1.3,c.z)}
for(let i=0;i<20;i++){const m=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0xffd200}));m.scale.set(.9,.9,.9);scene.add(m);const c={m};cashNew(c);cash.push(c)}
for(let i=0;i<8;i++){const s=roadSpot();mkPk(pick(['pistol','smg','shotgun','bat']),s.x,s.z,1)}
const tr=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xffee88}));tr.frustumCulled=false;tr.visible=false;scene.add(tr);let trT=0;

// ---------- fire / smoke / explosions ----------
const fireT=ctex(64,64,g=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,150,1)');gr.addColorStop(.4,'rgba(255,120,20,.8)');gr.addColorStop(1,'rgba(200,40,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)},[1,1]);
const smokeT=ctex(64,64,g=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)},[1,1]);
const PL=[];for(let i=0;i<60;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:fireT,transparent:true,depthWrite:false}));s.visible=false;scene.add(s);PL.push({s,t:0,T:1,vx:0,vy:0,vz:0,sz:1,f:1})}
let pli=0;
function emit(f,x,y,z,sz){const q=PL[pli=(pli+1)%PL.length],m=q.s.material;q.f=f;m.map=f?fireT:smokeT;m.blending=f?THREE.AdditiveBlending:THREE.NormalBlending;m.color.setHex(f?0xffffff:0x444444);
  q.s.position.set(x,y,z);q.vx=rnd(-.6,.6);q.vz=rnd(-.6,.6);q.vy=f?rnd(2,4):rnd(1.5,3);q.T=q.t=f?rnd(.4,.8):rnd(1.2,2.2);q.sz=sz||(f?rnd(1.2,2):rnd(1.6,2.8));q.s.visible=true}
function partsStep(dt){for(const q of PL){if(q.t<=0)continue;q.t-=dt;if(q.t<=0){q.s.visible=false;continue}const k=q.t/q.T,s=q.s;s.position.x+=q.vx*dt;s.position.y+=q.vy*dt;s.position.z+=q.vz*dt;s.material.opacity=q.f?k:k*.55;const sc=q.sz*(q.f?.6+.6*k:1.5-k*.8);s.scale.set(sc,sc,1)}}
const fireball=new THREE.MeshBasicMaterial({color:0xff9a20,transparent:true,opacity:.9});
function boom(x,y,z,sz){const m=new THREE.Mesh(SPH(1.5,10,8),fireball);m.position.set(x,y+1.2,z);scene.add(m);fxs.push({m,t:.5});for(let i=0;i<10;i++)emit(1,x+rnd(-1.5,1.5),y+rnd(.5,2),z+rnd(-1.5,1.5),rnd(3,5));for(let i=0;i<6;i++)emit(0,x+rnd(-1.5,1.5),y+rnd(1,3),z+rnd(-1.5,1.5),rnd(4,6))}

// ---------- gameplay actions ----------
function toast(s,t=2){const m=$('msg');m.textContent=s;m.style.opacity=1;toastT=t}
function crime(n){if(!n||crimeCD>0)return;crimeCD=.4;let w=false;
  for(const c of cars)if(c.kind==='cop'&&Math.hypot(c.x-p.x,c.z-p.z)<80){w=true;break}
  if(!w)for(const e of peds)if(!e.dead&&!e.off&&Math.hypot(e.x-p.x,e.z-p.z)<(e.role==='cop'?80:e.role==='gang'?0:22)){w=true;break}
  heat=Math.min(900,heat+n*(w?28:7))}
function hurt(a){if(drv&&drv.t!=='bike')return;hp-=a;dmgF=.5}
function kill(e){if(e.dead)return;e.dead=1;e.t=6;e.m.rotation.x=-1.5;money+=Math.round(rnd(20,80));if(e.role==='cop')crime(2);else if(e.role!=='gang')crime(1);
  if(e.wp)mkPk(e.wp,e.x,e.z);e.wp=null;e.m.gun.visible=false}
function eject(c){c.m.drv.visible=false;let b=null,bd=-1;
  for(const e of peds)if(e.role==='civ'&&!e.off&&!e.dead&&!e.temp){const d=Math.hypot(e.x-p.x,e.z-p.z);if(d>bd){bd=d;b=e}}
  if(!b)return;const sx=Math.cos(c.h),sz=-Math.sin(c.h);b.x=c.x+sx*2.6;b.z=c.z+sz*2.6;b.y=.5;b.fly=1;b.vx=sx*6;b.vz=sz*6;b.vy=4;b.st='down';b.t=1.5;b.hp=2}
function damageCar(c,amt,by){if(c.t==='bike'||c.kind==='wreck'||amt<=0)return;c.hp-=amt;if(by)c.by=1;
  if(c.hp<=0&&!c.burn){c.hp=0;c.burn=1;c.bt=rnd(5,7);if(c===drv)toast('CAR ON FIRE — GET OUT!',3);else if(c.kind==='traf')eject(c)}}
function dmg(t,d){if(t.kind){damageCar(t,d*10,1);if(t.kind==='cop')crime(1);return}
  t.hp-=d;if(t.hp<=0)kill(t);else{if(t.role==='gang'||t.role==='cop'){t.hostile=1;crime(t.role==='cop'?1:0)}else{t.st='flee';t.t=7}}}
function explode(c){const wasCop=c.kind==='cop',R2=10;boom(c.x,c.gy+c.alt,c.z);shake=Math.max(shake,clamp(1-c.dd/50,0,1)*1.2);
  for(const e of peds){if(e.dead||e.off)continue;const d=Math.hypot(e.x-c.x,e.z-c.z);if(d<R2){const k=d||1;e.fly=1;e.vx=(e.x-c.x)/k*12;e.vz=(e.z-c.z)/k*12;e.vy=8;if(c.by)kill(e);else{e.dead=1;e.t=6;e.m.rotation.x=-1.5}}}
  for(const o of cars){if(o===c||o.kind==='wreck')continue;const d=Math.hypot(o.x-c.x,o.z-c.z);if(d<R2)damageCar(o,70*(1-d/R2),c.by)}
  if(!dead){const d=Math.hypot(p.x-c.x,p.z-c.z);if(d<R2&&(!drv||drv===c||drv.t==='bike')){hp-=Math.round(90*(1-d/R2)*(drv===c?.35:1));dmgF=1}}
  if(drv===c){drv=null;pm.visible=true;p.x=c.x+Math.cos(c.h)*(c.r+1);p.z=c.z-Math.sin(c.h)*(c.r+1);p.y=0;p.vy=0}
  if(wasCop&&c.by){money+=150;crime(1);toast('Cop car destroyed +$150',1.5)}else if(c.by)crime(2);
  c.kind='wreck';c.burn=0;c.v=0;c.wt=40;c.hp=0;c.m.children[0].material=new THREE.MeshLambertMaterial({color:0x151515});if(c.m.rb)c.m.rb.forEach(r=>r.visible=false)}
function attack(){const w=W[cur];if(drv&&w.me)return;if(!w.me){if((ammo[cur]|0)<=0){toast('No ammo',.8);return}ammo[cur]--}else{p.atk=.28;p.hand^=1}
  noise.t=T;noise.x=p.x;noise.z=p.z;const sp=w.sp||0,gy=(drv?drv.gy:gh(p.x,p.z))+p.y;
  for(let n=0;n<(w.pl||1);n++){const a=p.h+rnd(-sp,sp),dx=Math.sin(a),dz=Math.cos(a);let best=null,bd=w.rg;
    const tryT=(t,rad)=>{if(t.dead||t.off||t.fly||t===drv||t.kind==='wreck')return;const rx=t.x-p.x,rz=t.z-p.z,al=rx*dx+rz*dz,pp=Math.abs(rx*dz-rz*dx);if(al>.3&&al<bd&&pp<rad){bd=al;best=t}};
    for(const c of cars)if(!w.me&&c.t!=='bike')tryT(c,c.rw+.3);for(const e of peds)tryT(e,.7);
    if(!w.me&&!n){tr.geometry.setFromPoints([new THREE.Vector3(p.x+dx*.6,gy+1.3,p.z+dz*.6),new THREE.Vector3(p.x+dx*bd,gy+1.3,p.z+dz*bd)]);tr.visible=true;trT=.06}
    if(best)dmg(best,w.d)}}
function swap(){let i=ORD.indexOf(cur);do{i=(i+1)%ORD.length}while(!inv[ORD[i]]);cur=ORD[i]}
function jump(){if(!drv&&!dead&&state==='play'&&p.y===0)p.vy=6.5}
function enterDoor(d){if(hp>=100){toast('Health is already full',1.2);return}if(money<d.cost){toast('You need $'+d.cost,1.5);return}money-=d.cost;state='fade';const f=$('fade');f.classList.add('on');
  setTimeout(()=>{hp=100;f.classList.remove('on');state='play';toast(d.msg+(d.cost?' (-$'+d.cost+')':'')+' — health full',2.5)},900)}
function action(){if(dead||state!=='play')return;
  if(drv){if(drv.t==='heli'&&drv.alt>3){toast('Land before exiting',1.2);return}const c=drv;p.x=c.x+Math.cos(c.h)*(c.r+1);p.z=c.z-Math.sin(c.h)*(c.r+1);push(p,.5);c.kind=c.burn?'own':'own';c.m.drv.visible=false;drv=null;pm.visible=true;p.y=0;p.vy=0;return}
  for(const d of DOORS)if(Math.hypot(d.x-p.x,d.z-p.z)<4){enterDoor(d);return}
  let b=null,bd=3;for(const c of cars){if(c.kind==='wreck'||c.burn)continue;const d=Math.hypot(c.x-p.x,c.z-p.z)-c.r;if(d<bd){bd=d;b=c}}
  let g=null,gd=2.6;for(const e of peds){if(e.dead||e.fly||e.off||!e.wp)continue;const d=Math.hypot(e.x-p.x,e.z-p.z);if(d<gd){gd=d;g=e}}
  if(g&&(!b||gd<bd+2)){inv[g.wp]=1;ammo[g.wp]=(ammo[g.wp]|0)+(W[g.wp].a||0);toast('Stole '+W[g.wp].n,1.2);g.wp=null;g.m.gun.visible=false;crime(1);
    if(g.role==='gang'||g.role==='cop')g.hostile=1;else{g.st='flee';g.t=8}return}
  if(b){if(b.kind==='traf'||b.kind==='cop'){eject(b);toast('Carjacked!',1.2);crime(b.kind==='cop'||b.t==='police'?2:1)}else if(b.t==='police')crime(1);
    b.kind='me';drv=b;pm.visible=b.t==='bike';b.m.drv.visible=false}}
function respawn(){dead=false;hp=100;money-=Math.min(money,250);wanted=0;heat=0;if(drv){drv.kind='own';drv=null}pm.visible=true;p.y=0;p.vy=0;
  for(let i=cars.length-1;i>=0;i--)if(cars[i].kind==='cop')rm(cars[i]);for(let i=peds.length-1;i>=0;i--)if(peds[i].temp){scene.remove(peds[i].m);peds.splice(i,1)}
  p.x=HOSP.x;p.z=HOSP.z;$('msg').style.opacity=0}

// ---------- vehicle physics ----------
const _q={x:0,z:0};
function carPush(c,alt,dt){const sn=Math.sin(c.h),cs=Math.cos(c.h);let dx=0,dz=0,n=0;
  for(let k=-1;k<=1;k++){if(!c.ro&&k)continue;_q.x=c.x+sn*c.ro*k;_q.z=c.z+cs*c.ro*k;const ox=_q.x,oz=_q.z;if(push(_q,c.rw,alt)){dx+=_q.x-ox;dz+=_q.z-oz;n++}}
  if(!n)return false;dx/=n;dz/=n;c.x+=dx;c.z+=dz;const f=clamp(Math.hypot(dx,dz)/(Math.abs(c.v)*dt+.001),0,1),spd=Math.abs(c.v);
  if(spd>8&&f>.35)damageCar(c,(spd-8)*2.4*f,c===drv);c.v*=1-f*.5;return true}
function traf(c,dt){const ax=c.ax,dxs=ax?0:c.s,dzs=ax?c.s:0;let go=c.burn?0:1;
  if(go)for(const o of cars){if(o===c)continue;const rx=o.x-c.x,rz=o.z-c.z,al=rx*dxs+rz*dzs,pp=Math.abs(rx*dzs-rz*dxs);if(al>0&&al<9+c.r&&pp<3.2){go=0;break}}
  {const rx=p.x-c.x,rz=p.z-c.z,al=rx*dxs+rz*dzs,pp=Math.abs(rx*dzs-rz*dxs);if(!drv&&al>0&&al<8&&pp<2.5)go=0}
  c.v+=((go?11:0)-c.v)*Math.min(1,3*dt);if(ax)c.z+=c.s*c.v*dt;else c.x+=c.s*c.v*dt;
  const al=ax?c.z:c.x,cr=ax?c.x:c.z,lane=Math.round(cr/P)*P+(ax?-c.s:c.s)*4,nc=cr+(lane-cr)*Math.min(1,3*dt);if(ax)c.x=nc;else c.z=nc;
  c.h+=ad(Math.atan2(dxs,dzs),c.h)*Math.min(1,6*dt);
  if(c.s*(al-c.tgt)>=0){const must=c.s*c.tgt>=B;if(must||Math.random()<.35){const Z=Math.round(cr/P)*P;c.ax=1-ax;c.s=Math.abs(Z)>=B-1?-Math.sign(Z):(Math.random()<.5?1:-1)}nextT(c)}}
function cop(c,dt){const tx=p.x-c.x,tz=p.z-c.z,d=Math.hypot(tx,tz);
  if(c.t==='heli'){if(wanted>0&&!dead&&!c.burn){c.h+=clamp(ad(Math.atan2(tx,tz),c.h),-1,1)*1.8*dt;c.v+=((d>25?30:d>8?8:0)-c.v)*Math.min(1,1.2*dt);c.alt+=(40-c.alt)*Math.min(1,.8*dt);if(d<55)hurt(dt*(2+wanted))}
    else{c.v+=(25-c.v)*dt;c.alt+=(60-c.alt)*dt;c.life=(c.life||0)+dt}
    if(c.burn){c.alt=Math.max(0,c.alt-dt*14);c.v*=1-dt;if(c.alt<=.1)c.bt=Math.min(c.bt,.2)}
    c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;c.px+=((c.v>5?.15:0)-c.px)*Math.min(1,3*dt);c.m.rot.rotation.y+=dt*30;c.m.trot.rotation.x+=dt*40;return}
  if(wanted>0&&!dead&&!c.burn){if(c.rev>0){c.rev-=dt;c.v=-7;c.h+=dt*1.6}else{c.h+=clamp(ad(Math.atan2(tx,tz),c.h),-1,1)*2.6*dt;c.v+=((d>10?18+wanted*3:0)-c.v)*Math.min(1,2*dt)}
    if(d<(drv?9:16)&&!air)hurt(dt*(3+wanted*1.5))}else{c.v+=((c.burn?0:14)-c.v)*dt;c.life=(c.life||0)+dt}
  c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;if(carPush(c,undefined,dt)&&wanted>0&&d>10)c.rev=.6}
function flash(c){if(c.m.rb&&!c.burn){const a=(T*8|0)%2==0;c.m.rb[0].visible=a;c.m.rb[1].visible=!a}}
function hazard(c,dt){if(c.t==='bike')return;
  if(c.kind==='wreck'){c.wt-=dt;if(c.wt<=0){rm(c);return}}
  else if(c.burn){c.bt-=dt;if(c.bt<=0){explode(c);return}}
  if(c.dd>90)return;const sn=Math.sin(c.h),cs=Math.cos(c.h),ex=c.x+sn*c.L*.3,ez=c.z+cs*c.L*.3,ey=c.gy+c.alt+1;c.pe-=dt;if(c.pe>0)return;
  if(c.kind==='wreck'){c.pe=.2;emit(0,c.x,ey,c.z)}else if(c.burn){c.pe=.07;emit(1,ex+rnd(-.4,.4),ey,ez+rnd(-.4,.4));if(Math.random()<.4)emit(0,ex,ey+.5,ez)}else if(c.hp<40){c.pe=.22;emit(0,ex,ey,ez)}}
function driveStep(c,ix,iy,brk,dt){
  if(c.t==='heli'){const up=F.up||K.Space,dn=brk;const tv=c.burn?-6:up?7:dn?-7:0;c.vy+=(tv-c.vy)*Math.min(1,3*dt);c.alt=clamp(c.alt+c.vy*dt,0,170);if(c.alt===0&&c.vy<0)c.vy=0;
    const lift=c.alt>.4;c.v+=((lift?iy*c.vm:0)-c.v)*Math.min(1,1.5*dt);if(lift)c.h-=ix*1.2*dt;c.px+=((lift?iy*.18:0)-c.px)*Math.min(1,4*dt);c.rz+=((lift?ix*.3:0)-c.rz)*Math.min(1,4*dt);
    c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,c.alt,dt);p.y=c.alt}
  else{c.v+=(iy>0?iy*c.ac*(1-Math.max(0,c.v)/c.vm):iy*(c.v>0?40:14))*dt;c.v-=c.v*(iy?.3:.9)*dt;if(Math.abs(c.x)>CITY-10||Math.abs(c.z)>CITY-10){const sn=Math.sin(c.h),cs=Math.cos(c.h),sl=(gh(c.x+sn*2,c.z+cs*2)-gh(c.x-sn*2,c.z-cs*2))/4;c.v-=clamp(sl,-1,1)*14*dt}
    if(brk)c.v*=Math.max(0,1-5*dt);c.v=clamp(c.v,-12,c.vm);
    c.h-=ix*c.tr*dt*Math.min(1,Math.abs(c.v)/6)*Math.sign(c.v);c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,undefined,dt);p.y=0}
  p.x=c.x;p.z=c.z;p.h=c.h}

// ---------- NPC behaviour ----------
function place(e,dx,dz){const vis=!e.off&&dx*dx+dz*dz<FAR*FAR;e.m.visible=vis;if(!vis)return;
  e.m.position.set(e.x,(e.dead&&!e.fly?.3:e.y)+gh(e.x,e.z),e.z);e.m.rotation.y=e.h;const near=dx*dx+dz*dz<1600;
  if(e.lod!==near){e.lod=near;e.m.l.visible=e.m.r.visible=e.m.al.visible=e.m.ar.visible=near}}
function pedUpdate(e,dt){if(e.off)return;const dx=p.x-e.x,dz=p.z-e.z,d=Math.hypot(dx,dz);
  if(e.fly){e.y+=e.vy*dt;e.vy-=18*dt;e.x+=e.vx*dt;e.z+=e.vz*dt;e.vx*=1-1.2*dt;e.vz*=1-1.2*dt;e.m.rotation.x=-1.5;if(e.y<=0){e.y=0;e.fly=0}push(e,.4);return place(e,dx,dz)}
  if(e.dead){e.t-=dt;if(e.t<=0){if(e.temp){scene.remove(e.m);peds.splice(peds.indexOf(e),1);return}resetPed(e)}return place(e,dx,dz)}
  if(e.st==='down'){e.t-=dt;e.m.rotation.x=-1.5;if(e.t<=0){e.m.rotation.x=0;e.st='flee';e.t=6}return place(e,dx,dz)}
  if(e.temp&&wanted===0&&d>60){scene.remove(e.m);peds.splice(peds.indexOf(e),1);return}
  if(d>130){e.m.visible=false;return}
  let sp=1.7;
  if(e.st==='flee'){sp=4.5;e.t-=dt;if(e.t<=0)e.st='walk';e.h=Math.atan2(-dx,-dz)+Math.sin(T*3+e.ph)*.8}
  else{if(e.role!=='cop'&&e.role!=='gang'&&T-noise.t<.4&&Math.hypot(e.x-noise.x,e.z-noise.z)<30){e.st='flee';e.t=6}
    const host=!dead&&!air&&((e.role==='cop'&&wanted>0&&d<90)||(e.role==='gang'&&d<14&&(e.hostile||d<10))||(e.hostile&&d<30));
    if(host&&e.wp!==null){e.h=Math.atan2(dx,dz);sp=d>8?5:0;if(d<18)hurt(dt*(e.role==='cop'?2+wanted:3.5))}
    else{e.turn-=dt;if(e.turn<=0){e.turn=rnd(1.5,4);e.h+=rnd(-1.2,1.2)}
      if(e.home){const hx=e.home.x-e.x,hz=e.home.z-e.z;if(Math.hypot(hx,hz)>e.home.r)e.h=Math.atan2(hx,hz)}}}
  e.x+=Math.sin(e.h)*sp*dt;e.z+=Math.cos(e.h)*sp*dt;if(push(e,.4))e.h+=2.2;
  if(e.lod){e.ph+=dt*sp*3;const sw=Math.sin(e.ph)*.6*(sp>0?1:0);e.m.l.rotation.x=sw;e.m.r.rotation.x=-sw;e.m.l.sh.rotation.x=Math.max(0,-sw)*1.4;e.m.r.sh.rotation.x=Math.max(0,sw)*1.4;pose(e.m,e.wp,sw,-1,0)}
  if(drv&&drv.t!=='heli'&&Math.abs(drv.v)>4&&Math.hypot(e.x-drv.x,e.z-drv.z)<drv.r+.5){const v=Math.abs(drv.v),s=Math.sign(drv.v);
    e.fly=1;e.vx=Math.sin(drv.h)*v*s*.8;e.vz=Math.cos(drv.h)*v*s*.8;e.vy=4+v*.15;e.hp-=v>9?9:1;if(e.hp<=0)kill(e);else{crime(e.role==='gang'?0:1);e.st='down';e.t=2.5}}
  place(e,dx,dz)}

// ---------- camera (over-the-shoulder, zooms with speed and when aiming) ----------
let cD=6,cH=2,cS=0,cF=62;
function camStep(dt){const sp=drv?Math.abs(drv.v):0,aim=!drv&&state==='play'&&!dead&&(F.fire||K.KeyF)&&!W[cur].me;let D,H,Sh,Fv;
  if(drv&&drv.t==='heli'){D=18;H=5.5;Sh=0;Fv=70}else if(drv&&drv.t==='bike'){D=6.5;H=2.8;Sh=.4;Fv=68}else if(drv){D=8.5+drv.r*1+sp*.08;H=3.2+drv.r*.35;Sh=0;Fv=62+sp*.4}else{D=aim?4.2:6.6;H=aim?2.2:3.1;Sh=aim?.9:.7;Fv=aim?54:66}
  D*=S.zoom;const k=Math.min(1,6*dt);cD+=(D-cD)*k;cH+=(H-cH)*k;cS+=(Sh-cS)*k;cF+=(Fv-cF)*k;
  const gy=(drv?drv.gy:gh(p.x,p.z))+p.y,fx=Math.sin(camYaw),fz=Math.cos(camYaw),rx=-Math.cos(camYaw),rz=Math.sin(camYaw);let d=cD;
  for(let i=0;i<5;i++){const cx=p.x-fx*d+rx*cS,cz=p.z-fz*d+rz*cS;let hit=false;for(const b of boxes)if(cx>b.x0-.6&&cx<b.x1+.6&&cz>b.z0-.6&&cz<b.z1+.6&&b.h>gy+cH-1){hit=true;break}if(!hit)break;d*=.7}
  cam.position.set(p.x-fx*d+rx*cS+(Math.random()-.5)*shake,gy+cH+(Math.random()-.5)*shake,p.z-fz*d+rz*cS);cam.fov=cF;cam.updateProjectionMatrix();cam.lookAt(p.x+rx*cS*.9,gy+(drv&&drv.t==='heli'?1.5:1.6),p.z+rz*cS*.9)}

// ---------- main update ----------
const J={x:0,y:0},F={fire:0,brk:0,up:0},K={};
function update(dt){T+=dt;crimeCD-=dt;dmgF=Math.max(0,dmgF-dt*2);shake=Math.max(0,shake-dt*1.5);
  if(dead){deadT-=dt;if(deadT<=0)respawn()}
  air=!!(drv&&drv.t==='heli'&&drv.alt>6);
  const act=state==='play'&&!dead,ix=act?clamp(J.x+(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),-1,1):0,iy=act?clamp(J.y+(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0),-1,1):0;
  const fire=act&&(F.fire||K.KeyF),brk=act&&(F.brk||K.ShiftLeft);
  if(drv&&drv.kind!=='me')drv=null;
  if(drv){driveStep(drv,ix,iy,brk,dt);if(drv.t==='heli')drv.m.rot.rotation.y+=dt*30,drv.m.trot.rotation.x+=dt*40}
  else if(act){const sp=brk?8:4.5,fx=Math.sin(camYaw),fz=Math.cos(camYaw),rx=-Math.cos(camYaw),rz=Math.sin(camYaw);
    let mx=fx*iy+rx*ix,mz=fz*iy+rz*ix;const l=Math.hypot(mx,mz);p.mv=l>.05;
    if(l>.05){if(l>1){mx/=l;mz/=l}p.x+=mx*sp*dt;p.z+=mz*sp*dt;p.h+=ad(Math.atan2(mx,mz),p.h)*Math.min(1,12*dt);p.ph+=dt*sp*2}
    if(fire)p.h=camYaw;push(p,.5)}
  if(p.y>0||p.vy>0){if(!drv){p.y+=p.vy*dt;p.vy-=20*dt;if(p.y<=0){p.y=0;p.vy=0}}}
  // player model
  const pgy=drv?drv.gy:gh(p.x,p.z);
  if(drv&&drv.t==='bike'){pm.position.set(drv.x,pgy+.15,drv.z);pm.rotation.y=drv.h;const s=Math.sin(T*10*Math.min(1,Math.abs(drv.v)/6))*.7*Math.min(1,Math.abs(drv.v)/2);pm.l.rotation.x=s;pm.r.rotation.x=-s;pm.l.sh.rotation.x=Math.max(0,-s)*1.4;pm.r.sh.rotation.x=Math.max(0,s)*1.4;pm.gun.visible=false;pm.al.rotation.set(-1.0,0,.2);pm.ar.rotation.set(-1.0,0,-.2)}
  else{pm.position.set(p.x,pgy+p.y,p.z);pm.rotation.y=p.h;p.amp+=(((p.mv&&!drv)?1:0)-p.amp)*Math.min(1,12*dt);const sw=Math.sin(p.ph)*.7*p.amp;
    pm.gun.visible=cur!=='fist'&&!drv;if(pm.gl!==cur){pm.gl=cur;pm.gun.geometry=GUNG[cur]||GUNG.pistol}
    if(p.y>0){pm.l.rotation.x=-.7;pm.r.rotation.x=.2;pm.l.sh.rotation.x=1;pm.r.sh.rotation.x=.3}else{pm.l.rotation.x=sw;pm.r.rotation.x=-sw;pm.l.sh.rotation.x=Math.max(0,-sw)*1.4;pm.r.sh.rotation.x=Math.max(0,sw)*1.4}
    if(p.atk>0)p.atk-=dt;pose(pm,cur==='fist'?null:cur,sw,p.atk>0?1-p.atk/.28:-1,p.hand)}
  shootT-=dt;if(fire&&shootT<=0){shootT=W[cur].rt;attack()}
  if(trT>0){trT-=dt;if(trT<=0)tr.visible=false}
  // vehicles
  for(let i=cars.length-1;i>=0;i--){const c=cars[i];c.dd=Math.hypot(c.x-p.x,c.z-p.z);
    if(c.kind==='traf')traf(c,dt);else if(c.kind==='cop'){cop(c,dt);flash(c)}
    else if(c.kind!=='me'){c.v*=1-1.2*dt;if(c.t==='heli'&&c.alt>0)c.alt=Math.max(0,c.alt-dt*5);c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,c.t==='heli'?c.alt:undefined,dt)}
    else flash(c);
    if(c.kind==='cop'&&wanted===0&&(c.life>6||c.dd>140)){rm(c);continue}
    hazard(c,dt)}
  for(let i=0;i<cars.length;i++){const a=cars[i];if(a.t==='heli'&&a.alt>2)continue;
    for(let j=i+1;j<cars.length;j++){const b=cars[j];if(b.t==='heli'&&b.alt>2)continue;const dx=b.x-a.x,dz=b.z-a.z,lim=(a.L+b.L)*.5+.5;if(dx>lim||dx<-lim||dz>lim||dz<-lim)continue;
      const asn=Math.sin(a.h),acs=Math.cos(a.h),bsn=Math.sin(b.h),bcs=Math.cos(b.h);let bd=1e9,nx=0,nz=0;
      for(const s1 of[-1,1])for(const s2 of[-1,1]){const ex=b.x+bsn*b.ro*s2-(a.x+asn*a.ro*s1),ez=b.z+bcs*b.ro*s2-(a.z+acs*a.ro*s1),d=Math.hypot(ex,ez);if(d<bd){bd=d;nx=ex;nz=ez}}
      const m=a.rw+b.rw;if(bd>=m||bd<.001)continue;nx/=bd;nz/=bd;const o=(m-bd)/2;a.x-=nx*o;a.z-=nz*o;b.x+=nx*o;b.z+=nz*o;
      const vr=Math.hypot(asn*a.v-bsn*b.v,acs*a.v-bcs*b.v);if(vr>5){const dd=(vr-5)*2.2;damageCar(a,dd,b===drv);damageCar(b,dd,a===drv)}
      if(a===drv||b===drv){const q=a===drv?b:a;drv.v*=.75;if(q.kind==='traf')q.v*=.3}else{a.v*=.7;b.v*=.7}}}
  for(const c of cars)sync(c);
  for(let i=peds.length-1;i>=0;i--)pedUpdate(peds[i],dt);
  for(const c of cash){c.m.rotation.y+=dt*2;if(Math.abs(c.x-p.x)<3&&Math.abs(c.z-p.z)<3&&!drv||Math.hypot(c.x-p.x,c.z-p.z)<3.5&&drv&&drv.t!=='heli'){money+=100;cashNew(c);toast('+$100',.8)}}
  for(let i=pks.length-1;i>=0;i--){const q=pks[i];q.m.rotation.y+=dt*2;if(!drv&&Math.hypot(q.x-p.x,q.z-p.z)<2.2){inv[q.k]=1;ammo[q.k]=(ammo[q.k]|0)+(W[q.k].a||0);toast('Picked up '+W[q.k].n,1);scene.remove(q.m);pks.splice(i,1);if(q.perm)setTimeout(()=>mkPk(q.k,q.x,q.z,1),40000)}}
  // wanted level
  {let near=false;for(const c of cars)if(c.kind==='cop'&&c.dd<50){near=true;break}if(!near)for(const e of peds)if(e.role==='cop'&&!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<40){near=true;break}
   if(!near)heat=Math.max(0,heat-5*dt);wanted=0;for(const t of THR)if(heat>=t)wanted++}
  if(wanted>0){spawnT-=dt;if(spawnT<=0&&!dead){spawnT=1.5;const a=rnd(0,TAU),d=rnd(90,120);let n=0,fc=0,hc=0;for(const c of cars)if(c.kind==='cop'){if(c.t==='heli')hc++;else n++}for(const e of peds)if(e.temp)fc++;
    if(wanted>=3&&hc<1){const hh=mkCar('cop','heli',clamp(p.x+Math.sin(a)*d,-WB,WB),clamp(p.z+Math.cos(a)*d,-WB,WB),a+Math.PI,0xeeeeee);hh.alt=40}
    else if(n<Math.min(8,wanted*2))mkCar('cop','police',clamp(p.x+Math.sin(a)*d,-WB,WB),clamp(p.z+Math.cos(a)*d,-WB,WB),a+Math.PI,0);
    else if(wanted>=2&&fc<(wanted-1)*2){const e=mkPed('cop',p.x+Math.sin(a)*d*.7,p.z+Math.cos(a)*d*.7);e.temp=1;e.wp0=e.wp}}}
  trafT-=dt;if(trafT<=0){trafT=1;let n=0;for(const c of cars)if(c.kind==='traf')n++;if(n<NT)spawnTraf()}
  if(!dead){hp=Math.min(100,hp+.8*dt);if(hp<=0){dead=true;deadT=2.5;toast('WASTED',2.5);wanted=0;heat=0}}
  for(let i=fxs.length-1;i>=0;i--){const f=fxs[i];f.t-=dt;f.m.scale.multiplyScalar(1+dt*7);f.m.material.opacity=Math.max(0,f.t*1.8);if(f.t<=0){scene.remove(f.m);fxs.splice(i,1)}}
  partsStep(dt);
  if(toastT>0){toastT-=dt;if(toastT<=0&&!dead)$('msg').style.opacity=0}
  camStep(dt);sun.position.set(p.x+70,130,p.z+40);sun.target.position.set(p.x,0,p.z);sun.target.updateMatrixWorld();
  $('flash').style.opacity=dmgF*.35+(dead?.4:0);
  hudT-=dt;if(hudT<=0){hudT=.1;hud()}
  miniT-=dt;if(S.mini&&miniT<=0){miniT=.1;mini()}}

// ---------- HUD ----------
const labs={};function lab(id,icon,txt){const k=icon+txt;if(labs[id]===k)return;labs[id]=k;const b=$(id);b.innerHTML='<i>'+icon+'</i>'+txt}
function hud(){$('money').textContent='$'+money;
  if(wanted!==lw){lw=wanted;const st=$('stars');st.innerHTML=[0,1,2,3,4].map(i=>'<b class="'+(i<wanted?'on':'')+'">★</b>').join('');st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')}
  $('hp').style.width=Math.max(0,hp)+'%';$('wpn').textContent=W[cur].n+(W[cur].me?'':' · '+(ammo[cur]|0));
  const hv=drv&&drv.t!=='bike';$('chw').style.display=hv?'block':'none';
  if(hv){$('ch').style.width=drv.hp+'%';$('ch').style.background='hsl('+(drv.hp*1.2)+',80%,48%)';$('spd').textContent=(drv.t==='heli'?'ALT '+Math.round(drv.alt)+' m':Math.round(Math.abs(drv.v)*3.6)+' km/h')+(drv.burn?' 🔥':'')}
  else $('spd').textContent=drv?Math.round(Math.abs(drv.v)*3.6)+' km/h':'';
  if(drv){lab('bAct',drv.t==='heli'?'🚁':'🚗','EXIT');if(drv.t==='heli'){lab('bJump','⇧','UP');lab('bBrk','⇩','DOWN')}else{lab('bJump','⤒','JUMP');lab('bBrk','⚡','BRAKE')}}
  else{let door=false;for(const d of DOORS)if(Math.hypot(d.x-p.x,d.z-p.z)<4)door=true;lab('bAct',door?'🍔':'🚗',door?'ENTER':'USE');lab('bJump','⤒','JUMP');lab('bBrk','⚡','RUN')}}
const mg=$('mini').getContext('2d'),MS=.4;
function mp(x,z){const dx=x-p.x,dz=z-p.z,h=camYaw;return[50+(-dx*Math.cos(h)+dz*Math.sin(h))*MS,50-(dx*Math.sin(h)+dz*Math.cos(h))*MS]}
function mini(){const g=mg;g.clearRect(0,0,100,100);g.save();g.beginPath();g.arc(50,50,50,0,TAU);g.clip();g.fillStyle='#1d2a1f';g.fillRect(0,0,100,100);
  g.strokeStyle='#777';g.lineWidth=5;g.beginPath();for(let k=-4;k<=4;k++){let a=mp(k*P,-B),b=mp(k*P,B);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);a=mp(-B,k*P);b=mp(B,k*P);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}g.stroke();
  const dot=(x,z,c,s=4)=>{const q=mp(x,z);g.fillStyle=c;g.fillRect(q[0]-s/2,q[1]-s/2,s,s)};
  for(const c of cash)dot(c.x,c.z,'#ffd200',3);for(const l of LM)dot(l.x,l.z,l.c,8);for(const c of cars)if(c.kind==='cop')dot(c.x,c.z,(T*4|0)%2?'#f33':'#36f');
  g.fillStyle='#fff';g.beginPath();g.moveTo(50,43);g.lineTo(55,55);g.lineTo(45,55);g.fill();g.restore()}

// ---------- settings / menus ----------
function applyS(){R.setPixelRatio([.6,.85,1.25][S.q]);resize();FAR=[100,150,220][S.q];scene.fog.far=FAR*2;scene.fog.near=FAR*.5;cam.far=1000;cam.updateProjectionMatrix();sun.castShadow=S.q>=2;
  NP=[12,22,34][S.q];NT=[8,12,16][S.q];for(const e of peds)if(e.role==='civ'&&!e.temp&&e.ci!==undefined){e.off=e.ci>=NP;if(e.off)e.m.visible=false}
  document.documentElement.style.setProperty('--ui',S.ui);$('mini').style.display=S.mini?'block':'none';
  $('sQ').value=S.q;$('sSens').value=S.sens;$('sUi').value=S.ui;$('sZoom').value=S.zoom;$('sMini').checked=!!S.mini;try{localStorage.lsl=JSON.stringify(S)}catch(e){}}
$('sQ').onchange=e=>{S.q=+e.target.value;applyS()};$('sSens').oninput=e=>{S.sens=+e.target.value;applyS()};$('sUi').oninput=e=>{S.ui=+e.target.value;applyS()};$('sZoom').oninput=e=>{S.zoom=+e.target.value;applyS()};$('sMini').onchange=e=>{S.mini=e.target.checked?1:0;applyS()};
const show=id=>{for(const o of document.querySelectorAll('.ov'))o.classList.toggle('on',o.id===id)},hide=()=>show('');
let back='menu';
$('bPlay').onclick=()=>{hide();state='play';try{document.documentElement.requestFullscreen();screen.orientation.lock('landscape')}catch(e){}};
$('bSet').onclick=()=>{back='menu';show('set')};$('bSet2').onclick=()=>{back='pm';show('set')};$('bBack').onclick=()=>show(back);
$('bHow').onclick=()=>show('how');$('bBack2').onclick=()=>show('menu');
$('pause').onclick=()=>{if(state==='play'){state='pause';show('pm')}};$('bRes').onclick=()=>{hide();state='play'};$('bQuit').onclick=()=>location.reload();
function travel(l){const t=drv||p;t.x=l.x;t.z=l.z;if(drv)drv.v=0;hide();state='play'}
for(const l of LM){const b=document.createElement('button');b.textContent='→ '+l.n;b.onclick=()=>travel(l);$('trav').appendChild(b)}

// ---------- input ----------
const joy=$('joy'),knob=$('knob');let jid=null;
function jm(e){const r=joy.getBoundingClientRect();let dx=(e.clientX-r.left-r.width/2)/(r.width/2),dy=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}J.x=dx;J.y=-dy;knob.style.transform=`translate(calc(-50% + ${dx*45}px),calc(-50% + ${dy*45}px))`}
joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);jm(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;J.x=J.y=0;knob.style.transform='translate(-50%,-50%)'}};joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
const hold=(id,k)=>{const b=$(id);b.addEventListener('pointerdown',e=>{F[k]=1;b.setPointerCapture(e.pointerId)});['pointerup','pointercancel'].forEach(t=>b.addEventListener(t,()=>F[k]=0))};
hold('bFire','fire');hold('bBrk','brk');hold('bJump','up');$('bAct').addEventListener('pointerdown',action);$('bSwap').addEventListener('pointerdown',swap);$('bJump').addEventListener('pointerdown',jump);
let did=null,dx0=0;const cv=R.domElement;
cv.addEventListener('pointerdown',e=>{did=e.pointerId;dx0=e.clientX});cv.addEventListener('pointermove',e=>{if(e.pointerId===did){camYaw-=(e.clientX-dx0)*.006*S.sens;dx0=e.clientX}});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{if(e.pointerId===did)did=null}));
cv.addEventListener('wheel',e=>{S.zoom=clamp(S.zoom+e.deltaY*.001,.6,1.6);applyS()});
addEventListener('keydown',e=>{K[e.code]=1;if(e.code==='Space')jump();if(e.code==='KeyE')action();if(e.code==='KeyQ')swap()});addEventListener('keyup',e=>K[e.code]=0);

applyS();toast('Steal a car · hop on a bike · fly the helicopter in the park',3.5);
let last=performance.now();
(function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;
  if(state!=='pause')update(dt);
  if(state==='menu'){const a=T*.1;cam.position.set(Math.sin(a)*90,45,Math.cos(a)*90);cam.lookAt(0,5,0)}
  sky.position.copy(cam.position);R.render(scene,cam);requestAnimationFrame(loop)})(last);
