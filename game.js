const IC={"phone":"<rect x='7' y='2' width='10' height='20' rx='2.5'/><path d='M11 18h2'/>","hanger":"<path d='M12 7a2 2 0 10-2-2M12 7v2l8 5a1.5 1.5 0 01-.8 2.8H4.8A1.5 1.5 0 014 14l8-5'/>","rocket":"<path d='M12 2c3 2 5 6 5 10l-2 3H9l-2-3c0-4 2-8 5-10zM9 15l-3 4 3-1M15 15l3 4-3-1M12 9h.01'/>","home":"<path d='M3 11l9-8 9 8M5 10v10h14V10'/>","brush":"<path d='M4 20c0-3 2-4 4-4l1 1c0 2-2 4-5 3zM9 16L19 6a2 2 0 00-3-3L6 13'/>","gun": "<path d=\"M2 8h13l2 2h5v4h-7l-1 4H8l1-4H2z\"/>", "bomb": "<circle cx=\"11\" cy=\"14\" r=\"6\"/><path d=\"M15 9l3-3M17 4l1 3M20 7l-3 1\"/>", "cannon": "<rect x=\"3\" y=\"9\" width=\"14\" height=\"6\" rx=\"2\"/><path d=\"M17 11h4v2h-4M6 15v3M12 15v3\"/>", "car": "<path d=\"M3 16l1.8-6h14.4L21 16v3h-3v-2H6v2H3z\"/><circle cx=\"7.5\" cy=\"14.5\" r=\"1\"/><circle cx=\"16.5\" cy=\"14.5\" r=\"1\"/>", "jump": "<path d=\"M12 19V6M6 12l6-6 6 6\"/>", "run": "<path d=\"M13 3L6 13h5l-1 8 8-11h-5z\"/>", "swap": "<path d=\"M5 9h13l-3-3M19 15H6l3 3\"/>", "door": "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"1.5\"/><circle cx=\"15\" cy=\"12\" r=\".8\"/>", "cart": "<path d=\"M3 5h3l2 10h10l2-7H7\"/><circle cx=\"9\" cy=\"19\" r=\"1.3\"/><circle cx=\"17\" cy=\"19\" r=\"1.3\"/>", "hand": "<path d=\"M8 12V6.5a1.5 1.5 0 013 0V11M11 11V4.5a1.5 1.5 0 013 0V11M14 10V6.5a1.5 1.5 0 013 0V14c0 4-2 7-6 7s-5-2.5-6-5l-1-3a1.5 1.5 0 013-1z\"/>", "fuel": "<rect x=\"5\" y=\"4\" width=\"9\" height=\"16\" rx=\"1.5\"/><path d=\"M14 9h3l2 2v7a1.5 1.5 0 01-3 0v-4M8 8h3\"/>", "heli": "<path d=\"M3 6h18M12 6v3M6 14a6 5 0 0112-1v3H6zM18 14l4 2M10 19h6\"/>", "plane": "<path d=\"M21 14l-8-3V5a1.5 1.5 0 00-3 0v6l-8 3v2l8-1.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 1.5z\"/>", "boat": "<path d=\"M3 15h18l-2.5 5h-13zM12 3v10M12 4l6 7h-6\"/>", "up": "<path d=\"M6 15l6-6 6 6\"/>", "down": "<path d=\"M6 9l6 6 6-6\"/>", "pause": "<path d=\"M8 5v14M16 5v14\"/>", "play": "<path d=\"M7 4l13 8-13 8z\"/>", "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2\"/>", "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9a2.5 2.5 0 114 2c-1 .8-1.5 1.2-1.5 2.5M12 17h.01\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "minus": "<path d=\"M5 12h14\"/>", "cube": "<path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "close": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "eye": "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 018 0v3\"/>", "wifi": "<path d=\"M2 9a15 15 0 0120 0M5 13a10 10 0 0114 0M8.5 16.5a5 5 0 017 0M12 20h.01\"/>", "back": "<path d=\"M11 6l-6 6 6 6M5 12h14\"/>", "star": "<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z\" fill=\"currentColor\" stroke=\"none\"/>", "refresh": "<path d=\"M20 11a8 8 0 10-2 6M20 4v7h-7\"/>", "dot": "<circle cx=\"12\" cy=\"12\" r=\"3\"/>"};
function icon(k){return'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(IC[k]||IC.dot)+'</svg>'}
const $=id=>document.getElementById(id),TAU=Math.PI*2,P=76,B=4*P,CHS=4*P;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const ad=(a,b)=>{let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return d};
let S={q:1,sens:1,ui:1,mini:1,zoom:1};try{Object.assign(S,JSON.parse(localStorage.lsl))}catch(e){}
let FAR=150,NP=22,NT=12,state='menu';
const scene=new THREE.Scene();scene.background=new THREE.Color(0xcfe3ff);scene.fog=new THREE.Fog(0xcfe3ff,50,150);
const cam=new THREE.PerspectiveCamera(62,1,.5,260);scene.add(cam);
const R=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});document.body.prepend(R.domElement);
function resize(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gfxResize()}addEventListener('resize',resize);
const HEMI=new THREE.HemisphereLight(0xcfe6ff,0x6b5a45,.8);scene.add(HEMI);
let SUNSPR=null,MOONSPR=null,STARP=null,FOGB=300;const CLOUDS=[],SD=[.5,.8,.3];
const sun=new THREE.DirectionalLight(0xffe4b8,1.05);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);{const c=sun.shadow.camera;c.left=c.bottom=-55;c.right=c.top=55;c.near=10;c.far=400}sun.shadow.bias=-.0008;scene.add(sun,sun.target);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;

// ---------- terrain height (city is flat, hills/mountains outside, ocean to the west) ----------
const nz=(x,z,f,sd)=>(Math.sin(x*f+sd)*Math.cos(z*f*1.17+sd*1.7)+.6*Math.sin((x*.8+z*1.1)*f*1.3+sd*2.3)+.4*Math.cos((x*1.2-z*.9)*f*.7+sd*.5))/2;
const uval=(x,z)=>nz(x,z,.0011,3.1)+1.5*Math.exp(-(x*x+z*z)/4840000),isUrb=(x,z)=>uval(x,z)>.45;
let AIRP=[];const A51=[];let FLAT=[];
function ghBase(x,z){const u=ss(.15,.35,uval(x,z));if(u>=1)return 0;
  const e=nz(x,z,.0035,7.3),mt=nz(x,z,.0016,11.9),oc=nz(x,z,.0012,19.1);let h=6+e*14;
  const mm=ss(.05,.4,mt),r=Math.max(0,1-Math.abs(nz(x,z,.006,5.5)*1.8));h+=mm*(40+120*r*r);
  const w=ss(-.12,-.4,oc);h=h*(1-w)+w*-12;return h*(1-u)}
function gh(x,z){if(PLANET)return planetH(x,z);let h=ghBase(x,z);for(const a of FLAT){const dx=Math.abs(x-a.x),dz=Math.abs(z-a.z);if(dx<a.hw+70&&dz<a.hd+70){const w=(1-ss(a.hw,a.hw+70,dx))*(1-ss(a.hd,a.hd+70,dz));h=h*(1-w)+a.h0*w}}return h}


// ---------- helpers ----------
// ---------- PBR helpers (materials are patched for triplanar normal detail + SSR mask) ----------
const GU={ssr:{value:0},det:{value:1},night:{value:0}};var GFX=null;
const GLSL_DETAIL=`if(uDet>.5){vec3 wn=normalize((vec4(normal,0.0)*viewMatrix).xyz);vec3 bw=pow(abs(wn),vec3(5.0));bw/=(bw.x+bw.y+bw.z);
float fd=dStr*(1.0-smoothstep(30.0,100.0,length(vViewPosition)));
vec3 tx=texture2D(dMap,vWP.zy*dScale).xyz*2.0-1.0,ty=texture2D(dMap,vWP.xz*dScale).xyz*2.0-1.0,tz=texture2D(dMap,vWP.xy*dScale).xyz*2.0-1.0;
tx=vec3(tx.xy*fd+wn.zy,abs(tx.z)*wn.x);ty=vec3(ty.xy*fd+wn.xz,abs(ty.z)*wn.y);tz=vec3(tz.xy*fd+wn.xy,abs(tz.z)*wn.z);
vec3 nw=normalize(tx.zyx*bw.x+ty.xzy*bw.y+tz.xyz*bw.z);normal=normalize((viewMatrix*vec4(nw,0.0)).xyz);}`;
function gfxPatch(m){const tr=!!m.transparent;m.customProgramCacheKey=()=>'gfx'+(tr?'t':'o')+(m.userData.dtex?'d':'')+(m.userData.atex?'a':'');
  m.onBeforeCompile=function(sh){sh.uniforms.uSSR=GU.ssr;sh.uniforms.uDet=GU.det;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.0)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');
    let f=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWN;uniform float uSSR,uDet;');
    if(!tr)f=f.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','gl_FragColor = vec4( outgoingLight, uSSR>0.5 ? clamp(pow(1.0-roughnessFactor,2.0)*(0.9+0.6*metalnessFactor),0.0,1.0) : diffuseColor.a );');
    const d=m.userData;if(d.dtex){sh.uniforms.dMap={value:d.dtex};sh.uniforms.dScale={value:d.dsc};sh.uniforms.dStr={value:d.dstr};
      f=f.replace('#include <common>','#include <common>\nuniform sampler2D dMap;uniform float dScale,dStr;').replace('#include <normal_fragment_maps>',GLSL_DETAIL)}
    if(d.atex){sh.uniforms.aMap={value:d.atex};sh.uniforms.aScale={value:d.asc};sh.uniforms.aStr={value:d.astr};
      f=f.replace('#include <common>','#include <common>\nuniform sampler2D aMap;uniform float aScale,aStr;').replace('#include <color_fragment>','#include <color_fragment>\n{vec3 bw=pow(abs(vWN),vec3(4.0));bw/=(bw.x+bw.y+bw.z);vec3 d1=texture2D(aMap,vWP.zy*aScale).rgb*bw.x+texture2D(aMap,vWP.xz*aScale).rgb*bw.y+texture2D(aMap,vWP.xy*aScale).rgb*bw.z;vec3 d2=texture2D(aMap,vWP.xz*aScale*0.083+0.37).rgb;diffuseColor.rgb*=mix(vec3(1.0),d1*(0.6+0.8*d2.g)*2.0,aStr*uDet);}')}
    sh.fragmentShader=f}}
const PBL=(o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.86,metalness:0},o));gfxPatch(m);return m};
const PBM=(o={})=>{const q=Object.assign({},o),sh=q.shininess!==undefined?q.shininess:30,rf=q.reflectivity||0;delete q.shininess;delete q.specular;delete q.reflectivity;delete q.envMap;
  q.roughness=clamp(1-Math.sqrt(sh/170),.1,.92);q.metalness=clamp(rf*.9+(sh>=90?.3:.05),0,.9);const m=new THREE.MeshStandardMaterial(q);gfxPatch(m);return m};
function gfxAlbedo(m,tex,sc,st){m.userData.atex=tex;m.userData.asc=sc;m.userData.astr=st;m.needsUpdate=true}
function gfxDetail(m,tex,sc,st){m.userData.dtex=tex;m.userData.dsc=sc;m.userData.dstr=st;m.needsUpdate=true}
// ---------- imported models (CC BY 4.0, credits in README / settings) ----------
const GLBD=(typeof window!=='undefined'&&window.GLB)||null,GLBC={geo:{},tex:{},mat:{}};
function glbGeo(k,q){let g=GLBC.geo[k];if(g)return g;const a=atob(q.b),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);const nv=q.nv;let o=0;
  const pos=new Float32Array(u.buffer,o,nv*3);o+=nv*12;const uv=new Float32Array(u.buffer,o,nv*2);o+=nv*8;const nr=new Int8Array(u.buffer,o,nv*3);o+=(nv*3+3)&~3;const ix=new Uint16Array(u.buffer,o,q.ni);o+=(q.ni*2+3)&~3;
  g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('normal',new THREE.BufferAttribute(nr,3,true));g.setIndex(new THREE.BufferAttribute(ix,1));
  if(q.sk){g.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint8Array(u.buffer,o,nv*4),4));o+=nv*4;g.setAttribute('skinWeight',new THREE.BufferAttribute(new Uint8Array(u.buffer,o,nv*4),4,true))}
  g.computeBoundingSphere();return GLBC.geo[k]=g}
function glbTex(kind,i){const k=kind+i;let t=GLBC.tex[k];if(t)return t;t=new THREE.Texture();t.flipY=false;t.anisotropy=4;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=GLBD[kind][i];return GLBC.tex[k]=t}
const GLBV={sedan:['lexus','cubara'],suv:['terra'],sports:['liga'],police:['police'],ambu:['ambu'],bus:['bus','schoolbus','garbage'],van:['van'],pickup:['service']};
function glbCar(t){const l=GLBD&&GLBV[t];if(!l)return null;const id=pick(l),d=GLBD.veh[id],mt=GLBC.mat['v'+id]||(GLBC.mat['v'+id]=PBL({map:glbTex('vt',d.t),roughness:.5,metalness:.25}));
  const m=new THREE.Mesh(glbGeo('v'+id,d),mt),sc=VT[t].L/d.L,wT={sedan:1.85,suv:2.0,sports:1.95,police:1.9,ambu:2.1,bus:2.55,van:2.05,pickup:2.0}[t]||2,sx=Math.max(.7,Math.min(1.08,wT/(d.W*sc)));m.scale.set(sx*sc,sc,sc);m.userData.top=d.H*sc;return m}
const NPCSET={civ:[0,1,2,3,4,5,6,7,8,9,11,13],cop:[17,18,19],gang:[10,12,14,16],soldier:[15]};
// ---------- realistic ground, foliage and grass ----------
function vnoise2(x,y,fx,fy,sd){const X=x*fx,Y=y*fy,ix=Math.floor(X),iy=Math.floor(Y),tx=X-ix,ty=Y-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty);
  const h=(i,j)=>{i=((i%fx)+fx)%fx;j=((j%fy)+fy)%fy;let n=(Math.imul(i+sd*131,374761393)+Math.imul(j+sd*71,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
  const a=h(ix,iy),b=h(ix+1,iy),c=h(ix,iy+1),d=h(ix+1,iy+1);return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}
function grassAlbedo(){const sz=512,c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d'),im=g.createImageData(sz,sz);
  for(let y=0;y<sz;y++)for(let x=0;x<sz;x++){const u=x/sz,v=y/sz;
    const L=.5+.2*(vnoise2(u,v,4,4,21)-.5)+.16*(vnoise2(u,v,16,16,22)-.5)+.14*(vnoise2(u,v,64,64,23)-.5)+.22*(vnoise2(u,v,256,32,24)-.5)+.12*(vnoise2(u,v,128,128,25)-.5);
    const hue=vnoise2(u,v,8,8,26)-.5,o=(y*sz+x)*4;im.data[o]=Math.max(0,Math.min(255,255*L*(1+.22*hue)));im.data[o+1]=Math.max(0,Math.min(255,255*L*(1+.06*hue)));im.data[o+2]=Math.max(0,Math.min(255,255*L*(.86-.12*hue)));im.data[o+3]=255}
  g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const FOLU={time:{value:0}};
function leafAtlas(){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),R_=(a,b)=>a+Math.random()*(b-a);
  const pal=['#1f4d1c','#2d6a27','#3d8a31','#55a53c','#7cc04a','#a3d65e'];
  // broadleaf cluster (left half)
  g.save();g.translate(128,128);g.strokeStyle='#4a3524';g.lineWidth=3;for(let i=0;i<9;i++){const a=R_(0,6.28),l=R_(55,105);g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.stroke()}
  for(let i=0;i<360;i++){const a=R_(0,6.28),r=Math.sqrt(Math.random())*112,x=Math.cos(a)*r,y=Math.sin(a)*r,k=Math.min(5,Math.floor(Math.pow(Math.random(),1.3)*6*(1-r/220)+(y<0?1.2:0)));
    g.save();g.translate(x,y);g.rotate(R_(0,6.28));g.fillStyle=pal[Math.max(0,Math.min(5,k))];g.beginPath();g.ellipse(0,0,R_(10,16),R_(5,8),0,0,6.28);g.fill();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.beginPath();g.moveTo(-9,0);g.lineTo(9,0);g.stroke();g.restore()}g.restore();
  // conifer (right half): tiered drooping branches
  g.save();g.translate(384,128);g.fillStyle='#3a2a1c';g.fillRect(-3,-125,6,250);
  for(let t=0;t<9;t++){const y=-118+t*26,w=22+t*10;for(let side=-1;side<=1;side+=2){for(let n=0;n<26;n++){const f=n/26,x=side*f*w,yy=y+f*20+R_(-3,3);g.strokeStyle=pal[1+(Math.random()*3|0)];g.lineWidth=2.4;g.beginPath();g.moveTo(x,yy);g.lineTo(x+side*R_(2,6),yy+R_(8,15));g.stroke()}}
    g.fillStyle=pal[1];g.beginPath();g.moveTo(-w,y+22);g.lineTo(0,y-6);g.lineTo(w,y+22);g.closePath();g.globalAlpha=.55;g.fill();g.globalAlpha=1}
  g.restore();const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const FOLM=new THREE.MeshStandardMaterial({vertexColors:true,alphaTest:.45,roughness:.9,metalness:0,side:THREE.FrontSide});
FOLM.onBeforeCompile=sh=>{sh.uniforms.uTime=FOLU.time;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(uTime*1.4+position.x*.35+position.z*.3)*.05*max(0.0,position.y-1.5)*.12;')};
let FOL=[];
const crown=(x,y,z,s,col)=>FOL.push([0,x,y,z,s,col]),pine=(x,y,z,s,col)=>FOL.push([1,x,y,z,s,col]);
function folGeo(L){if(!FOLM.map){FOLM.map=leafAtlas();FOLM.needsUpdate=true}
  const P_=[],N_=[],U_=[],C_=[],I_=[],cc=new THREE.Color();let vo=0;
  const card=(cx,cy,cz,px,py,pz,rx,ry,rz,ux,uy,uz,w,h,u0,u1,nrm,c)=>{// center px.. ; right r*, up u*
    const vs=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let side=0;side<2;side++){vs.forEach((v,i)=>{const X=px+rx*w*v[0]*.5+ux*h*v[1]*.5,Y=py+ry*w*v[0]*.5+uy*h*v[1]*.5,Z=pz+rz*w*v[0]*.5+uz*h*v[1]*.5;P_.push(X,Y,Z);
        let nx=X-cx,ny=(Y-cy)*.6+.35,nz2=Z-cz;const l=Math.hypot(nx,ny,nz2)||1;nx/=l;ny/=l;nz2/=l;N_.push(nx,ny,nz2);U_.push(u0+(v[0]>0?u1-u0:0),v[1]>0?1:0);C_.push(c.r,c.g,c.b)});
      if(!side)I_.push(vo,vo+1,vo+2,vo,vo+2,vo+3);else I_.push(vo,vo+2,vo+1,vo,vo+3,vo+2);vo+=4}};
  for(const[k,x,y,z,s,col]of L){cc.set(col);
    if(k===0){const R=2.5*s,n=8;for(let i=0;i<n;i++){const a=Math.random()*6.283,rr=Math.sqrt(Math.random())*R*.55,px=x+Math.cos(a)*rr,pz=z+Math.sin(a)*rr,py=y+(Math.random()-.4)*R*.8,th=Math.random()*3.1416,ph=(Math.random()-.5)*1.1,rx=Math.cos(th),rz=-Math.sin(th),ux=Math.sin(ph)*Math.sin(th),uy=Math.cos(ph),uz=Math.sin(ph)*Math.cos(th),v=.8+Math.random()*.35,c=new THREE.Color(cc.r*v,cc.g*v,cc.b*v);card(x,y,z,px,py,pz,rx,0,rz,ux,uy,uz,R*1.95,R*1.95,0,.5,0,c)}}
    else{const H=7.5*s,W=4.6*s;for(let i=0;i<3;i++){const th=i*1.0472+Math.random()*.2,v=.85+Math.random()*.25,c=new THREE.Color(cc.r*v,cc.g*v,cc.b*v);card(x,y,z,x,y,z,Math.cos(th),0,-Math.sin(th),0,1,0,W,H,.5,1,0,c)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));g.setIndex(I_);return g}
// grass tufts (instanced, wind-animated) around the player
const GRQ=[null,{r:20,k:3,max:900},{r:28,k:3,max:1800},{r:36,k:4,max:3200}];
let GRS=null;
function grassTex(){const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
  for(let i=0;i<34;i++){const x=6+Math.random()*116,h=50+Math.random()*72,w=2+Math.random()*3.2,bend=(Math.random()-.5)*34,k=Math.random(),col=k<.3?'#4f8a2b':k<.7?'#6aa63a':'#8cbf4d';
    g.fillStyle=col;g.beginPath();g.moveTo(x-w,128);g.quadraticCurveTo(x+bend*.4,128-h*.55,x+bend,128-h);g.quadraticCurveTo(x+bend*.5+w*.3,128-h*.55,x+w,128);g.closePath();g.fill()}
  const t=new THREE.CanvasTexture(c);t.anisotropy=2;return t}
function grassInit(){const q1=new THREE.PlaneGeometry(1.1,.8);q1.translate(0,.4,0);const q2=q1.clone().rotateY(Math.PI/2),q3=q1.clone().rotateY(Math.PI/4),g=new THREE.BufferGeometry();
  const gs=[q1,q2,q3];let P_=[],N_=[],U_=[],I_=[],vo=0;for(const q of gs){const pa=q.attributes.position,ua=q.attributes.uv;for(let i=0;i<pa.count;i++){P_.push(pa.getX(i),pa.getY(i),pa.getZ(i));N_.push(0,1,0);U_.push(ua.getX(i),ua.getY(i))}for(const k of q.index.array)I_.push(k+vo);vo+=pa.count}
  g.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.setIndex(I_);
  const m=new THREE.MeshStandardMaterial({map:grassTex(),alphaTest:.5,roughness:.95,metalness:0,side:THREE.DoubleSide,color:0xa9cf86});
  m.onBeforeCompile=sh=>{sh.uniforms.uTime=FOLU.time;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(uTime*2.0+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5)*.12*position.y;transformed.z+=cos(uTime*1.7+instanceMatrix[3].z*.6)*.08*position.y;')};
  m.onBeforeCompile=(f=>sh=>{f(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz);')})(m.onBeforeCompile);
  const im=new THREE.InstancedMesh(g,m,GRQ[3].max);im.frustumCulled=false;im.count=0;im.renderOrder=1;scene.add(im);GRS={im,cx:1e9,cz:1e9,dummy:new THREE.Object3D()}}
function grassStep(){const Q=GRQ[S.q];if(!Q||PLANET||INT||(drv&&drv.t==='plane')){if(GRS)GRS.im.visible=false;return}
  if(!GRS)grassInit();const G=GRS;G.im.visible=true;if(Math.hypot(p.x-G.cx,p.z-G.cz)<2&&G.q===S.q)return;G.cx=p.x;G.cz=p.z;G.q=S.q;
  const CELL=2.6,R=Q.r,n0=Math.ceil(R/CELL),cx=Math.floor(p.x/CELL),cz=Math.floor(p.z/CELL),D=G.dummy;let n=0;
  for(let i=-n0;i<=n0&&n<Q.max;i++)for(let j=-n0;j<=n0&&n<Q.max;j++){const gx=cx+i,gz=cz+j;let hs=hash2(gx,gz)||1;
    for(let k=0;k<Q.k&&n<Q.max;k++){hs=(Math.imul(hs,1103515245)+12345)>>>0;const fx=(hs&1023)/1024;hs=(Math.imul(hs,1103515245)+12345)>>>0;const fz=(hs&1023)/1024;hs=(Math.imul(hs,1103515245)+12345)>>>0;const fr=(hs&1023)/1024;
      const x=(gx+fx)*CELL,z=(gz+fz)*CELL,d=Math.hypot(x-p.x,z-p.z);if(d>R)continue;
      if(uval(x,z)>.3||inAirport(x,z))continue;const mo=nz(x,z,.002,2.2);if(mo>.12)continue;const h=gh(x,z);if(h<2.2||h>45)continue;if(Math.abs(gh(x+2,z)-h)>1||Math.abs(gh(x,z+2)-h)>1)continue;
      const sc=(.7+fr*.9)*(1-ss(R*.65,R,d));D.position.set(x,h-.02,z);D.rotation.set(0,fr*6.283,0);D.scale.set(sc*1.2,sc,sc*1.2);D.updateMatrix();G.im.setMatrixAt(n++,D.matrix)}}
  G.im.count=n;G.im.instanceMatrix.needsUpdate=true}
// ---------- city prefabs: tiered silhouettes with facade tiles baked from the reference city models ----------
const CITYD=(typeof window!=='undefined'&&window.CITY)||null;let PF=[],PFM_=null;
function pfOK(){return !!CITYD}
function pfMat(){if(PFM_)return PFM_;const t=new THREE.Texture();t.flipY=false;t.anisotropy=4;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=CITYD.atlas;
  const m=PBL({map:t,vertexColors:true,roughness:.74,metalness:.04}),base=m.onBeforeCompile;m.customProgramCacheKey=()=>'pf';
  m.onBeforeCompile=function(sh,r){base.call(this,sh,r);const g2=r&&r.capabilities&&r.capabilities.isWebGL2;sh.uniforms.uNight=GU.night;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aTi;attribute vec4 aTr;varying float vTi;varying vec4 vTr;varying vec2 vUvP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTi=aTi;vTr=aTr;vUvP=uv;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNight;varying float vTi;varying vec4 vTr;varying vec2 vUvP;')
      .replace('#include <map_fragment>','float lg=step(127.5,vTi);int ti=int(vTi-128.0*lg+0.5);vec4 tr=vTr;vec2 fu=fract(vUvP);vec2 at=tr.xy+fu*tr.zw;vec4 texelColor='+(g2?'textureGrad(map,at,dFdx(vUvP)*tr.zw,dFdy(vUvP)*tr.zw)':'texture2D(map,at,-0.6)')+';diffuseColor*=texelColor;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float lumT=dot(texelColor.rgb,vec3(0.299,0.587,0.114));vec3 wn=normalize(vWN);float wall=1.0-smoothstep(0.2,0.5,abs(wn.y));vec2 cell=floor(vec2((vWP.x*wn.z-vWP.z*wn.x)/3.2,vWP.y/3.4));float rn=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);float glass=mix(smoothstep(0.38,0.12,lumT),smoothstep(0.7,0.84,lumT)*step(texelColor.r+0.02,texelColor.g),lg);float lit=step(0.58,rn)*wall*glass*step(0.5,float(ti));totalEmissiveRadiance+=vec3(1.0,0.82,0.52)*lit*uNight*1.3;}')};
  return PFM_=m}
function pbld(x,z,w,d,hWant){const cls=hWant<18?0:hWant<40?1:2;let pool=CITYD.pf.filter(q=>q.c===cls);if(pool.length<3)pool=CITYD.pf;const p=pick(pool),rot=Math.random()<.5,mx=Math.random()<.5?-1:1,mz=Math.random()<.5?-1:1;
  const pw=rot?p.d:p.w,pd=rot?p.w:p.d;let s=Math.min((w-.6)/pw,(d-.6)/pd);s=Math.max(.3,Math.min(1.5,s));const sy=Math.max(.7,Math.min(1.6,hWant/(p.h*s))),tint=[rnd(.9,1.08),rnd(.9,1.08),rnd(.9,1.08)],ou=Math.random(),ov=Math.random();
  const tiers=p.T.map(t=>{const[cx,cz,tw,td,y0,th]=t;const a=rot?cz:cx,b=rot?cx:cz,ww=rot?td:tw,dd=rot?tw:td;return{x:x+a*s*mx,z:z+b*s*mz,hx:ww*s/2,hz:dd*s/2,y0:y0*s*sy,y1:(y0+th)*s*sy}});
  PF.push({p,tiers,s,tint,ou,ov});const T0=tiers[0],TT=tiers[tiers.length-1];
  for(const t of tiers)CK.boxes.push({x0:t.x-t.hx,x1:t.x+t.hx,z0:t.z-t.hz,z1:t.z+t.hz,h:t.y1});
  if(tiers.length>1||TT.y1>0){bldDetail(TT.x,TT.z,TT.hx*2,TT.hz*2,TT.y1-TT.y0,0xd8d4cc,2,tiers.length>1?TT.y0:undefined,'top')}
  bldDetail(T0.x,T0.z,T0.hx*2,T0.hz*2,T0.y1-T0.y0,0xd8d4cc,2,undefined,'sign');
  return{x0:T0.x-T0.hx,x1:T0.x+T0.hx,z0:T0.z-T0.hz,z1:T0.z+T0.hz,h:TT.y1}}
function pfGeo(L){const P_=[],N_=[],U_=[],C_=[],T_=[],TR_=[],I_=[];let vo=0;
  const quad=(v,n,uv,c,ti)=>{const tr=CITYD.tiles[ti&127];for(let i=0;i<4;i++){P_.push(v[i][0],v[i][1],v[i][2]);N_.push(n[0],n[1],n[2]);U_.push(uv[i][0],uv[i][1]);C_.push(c[0],c[1],c[2]);T_.push(ti);TR_.push(tr[0],tr[1],tr[2],tr[3])}I_.push(vo,vo+1,vo+2,vo,vo+2,vo+3);vo+=4};
  for(const it of L){if(it.poly){const{p,poly,h,tint,ou,ov}=it,TW=Math.max(2,p.tw),TH=Math.max(2,p.th),tm=p.t+(p.s==='n'?128:0),n=poly.length,mxc=it.mc[0],mzc=it.mc[1];let run=0;
      for(let i=0;i<n;i++){let a=poly[i],b=poly[(i+1)%n];const ex=b[0]-a[0],ez=b[1]-a[1],L_=Math.hypot(ex,ez);if(L_<.3)continue;let nx=-ez/L_,nz=ex/L_;if(((a[0]+b[0])/2-mxc)*nx+((a[1]+b[1])/2-mzc)*nz<0){const t=a;a=b;b=t;nx=-nx;nz=-nz}
        const tr=CITYD.tiles[tm&127],u0=run/TW+ou,u1=(run+L_)/TW+ou;run+=L_;const vv=y=>-y/TH+ov;
        const vs=[[a[0],0,a[1]],[b[0],0,b[1]],[b[0],h,b[1]],[a[0],h,a[1]]],uvs=[[u0,vv(0)],[u1,vv(0)],[u1,vv(h)],[u0,vv(h)]];
        for(let q=0;q<4;q++){P_.push(vs[q][0],vs[q][1],vs[q][2]);N_.push(nx,0,nz);U_.push(uvs[q][0],uvs[q][1]);C_.push(tint[0],tint[1],tint[2]);T_.push(tm);TR_.push(tr[0],tr[1],tr[2],tr[3])}I_.push(vo,vo+1,vo+2,vo,vo+2,vo+3);vo+=4}
      // roof
      const c2=poly.map(q=>new THREE.Vector2(q[0],q[1])),fs_=THREE.ShapeUtils.triangulateShape(c2,[]),rc=[p.r[0]*tint[0],p.r[1]*tint[1],p.r[2]*tint[2]],tr0=CITYD.tiles[0];
      for(let q=0;q<n;q++){P_.push(poly[q][0],h,poly[q][1]);N_.push(0,1,0);U_.push(0,0);C_.push(rc[0],rc[1],rc[2]);T_.push(0);TR_.push(tr0[0],tr0[1],tr0[2],tr0[3])}
      for(const f of fs_){const A=poly[f[0]],B_=poly[f[1]],C2=poly[f[2]],cr=(B_[1]-A[1])*(C2[0]-A[0])-(B_[0]-A[0])*(C2[1]-A[1]);if(cr>=0)I_.push(vo+f[0],vo+f[1],vo+f[2]);else I_.push(vo+f[0],vo+f[2],vo+f[1])}vo+=n;continue}
    const{p,tiers,s,tint,ou,ov}=it,TW=Math.max(1,p.tw*s),TH=Math.max(1,p.th*s),ti=p.t,wc=[tint[0],tint[1],tint[2]];
    for(const t of tiers){const X=t.x,Z=t.z,hx=t.hx,hz=t.hz,y0=t.y0,y1=t.y1,vA=y=>-y/TH+ov;
      const tm=ti+(p.s==='n'?128:0);quad([[X-hx,y0,Z+hz],[X+hx,y0,Z+hz],[X+hx,y1,Z+hz],[X-hx,y1,Z+hz]],[0,0,1],[[-hx/TW+ou,vA(y0)],[hx/TW+ou,vA(y0)],[hx/TW+ou,vA(y1)],[-hx/TW+ou,vA(y1)]],wc,tm);
      quad([[X+hx,y0,Z-hz],[X-hx,y0,Z-hz],[X-hx,y1,Z-hz],[X+hx,y1,Z-hz]],[0,0,-1],[[hx/TW+ou,vA(y0)],[-hx/TW+ou,vA(y0)],[-hx/TW+ou,vA(y1)],[hx/TW+ou,vA(y1)]],wc,tm);
      quad([[X+hx,y0,Z+hz],[X+hx,y0,Z-hz],[X+hx,y1,Z-hz],[X+hx,y1,Z+hz]],[1,0,0],[[hz/TW+ov,vA(y0)],[-hz/TW+ov,vA(y0)],[-hz/TW+ov,vA(y1)],[hz/TW+ov,vA(y1)]],wc,tm);
      quad([[X-hx,y0,Z-hz],[X-hx,y0,Z+hz],[X-hx,y1,Z+hz],[X-hx,y1,Z-hz]],[-1,0,0],[[-hz/TW+ov,vA(y0)],[hz/TW+ov,vA(y0)],[hz/TW+ov,vA(y1)],[-hz/TW+ov,vA(y1)]],wc,tm);
      const rc=[p.r[0]*tint[0],p.r[1]*tint[1],p.r[2]*tint[2]];quad([[X-hx,y1,Z+hz],[X+hx,y1,Z+hz],[X+hx,y1,Z-hz],[X-hx,y1,Z-hz]],[0,1,0],[[0,0],[0,0],[0,0],[0,0]],rc,0)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));g.setAttribute('aTi',new THREE.Float32BufferAttribute(T_,1));g.setAttribute('aTr',new THREE.Float32BufferAttribute(TR_,4));g.setIndex(I_);return g}
const GC={},MC={},mat=c=>MC[c]||(MC[c]=PBL({color:c}));
const box=(w,h,d,c,x=0,y=0,z=0)=>{const k=w+','+h+','+d,m=new THREE.Mesh(GC[k]||(GC[k]=new THREE.BoxGeometry(w,h,d)),mat(c));m.position.set(x,y,z);return m};
const EMPTY=[],CHK=new Map(),cbx=new Map();
const ckey=(i,j)=>i+','+j,boxAt=(x,z)=>cbx.get(ckey(Math.floor(x/CHS),Math.floor(z/CHS)))||EMPTY;
function push(p,r,alt,swim,boat){let hit=false;
  for(const b of boxAt(p.x,p.z)){if(p.x<b.x0-r||p.x>b.x1+r||p.z<b.z0-r||p.z>b.z1+r)continue;if(alt!==undefined&&b.h<alt-1)continue;
    const cx=clamp(p.x,b.x0,b.x1),cz=clamp(p.z,b.z0,b.z1);let dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);
    if(d<r){if(d<1e-4){dx=1;dz=0;d=1}p.x+=dx/d*(r-d);p.z+=dz/d*(r-d);hit=true}}
  if(boat){let n=0;while(n++<14&&gh(p.x,p.z)>-1.0){const gx=gh(p.x+3,p.z)-gh(p.x-3,p.z),gz=gh(p.x,p.z+3)-gh(p.x,p.z-3),l=Math.hypot(gx,gz)||1;p.x-=gx/l*3;p.z-=gz/l*3}}
  else if(!swim&&alt===undefined){let n=0;while(n++<14&&gh(p.x,p.z)<-1.4){const gx=gh(p.x+3,p.z)-gh(p.x-3,p.z),gz=gh(p.x,p.z+3)-gh(p.x,p.z-3),l=Math.hypot(gx,gz)||1;p.x+=gx/l*3;p.z+=gz/l*3}}
  return hit}
const CSYL=[['Val','Kor','Mar','Zen','Ar','Tal','Bel','Dra','Nor','Sol','Ira','Kha','Lum','Ves','Oro','Fen'],['do','ra','mi','ka','ne','vo','li','sa','tu','be','ga','ro'],['nia','land','stan','ria','dor','gard','sia','mark','via','shan','ova','tor']];
const cname=id=>CSYL[0][id%16]+CSYL[1][(id>>>4)%12]+CSYL[2][(id>>>8)%12];
function countryAt(x,z){const cs=6000,gx=Math.floor(x/cs),gz=Math.floor(z/cs);let best=1e18,bid=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const cx=gx+a,cz=gz+b,h=hash2(cx,cz),px=(cx+.2+.6*(h&255)/255)*cs,pz=(cz+.2+.6*((h>>8)&255)/255)*cs,d=(x-px)*(x-px)+(z-pz)*(z-pz);if(d<best){best=d;bid=h}}return bid}
function fy(x,z){if(PLANET)return planetH(x,z);const lx=((x%P)+P)%P,lz=((z%P)+P)%P;if(lx>7&&lx<69&&lz>7&&lz<69&&isUrb(x,z))return .4;return gh(x,z)}
function roadSpot(){for(let n=0;n<8;n++){const a=rnd(0,TAU),d=rnd(20,120),x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;if(!isUrb(x,z))continue;const rx=Math.round(x/P)*P,rz=Math.round(z/P)*P;return Math.random()<.5?{x:rx,z}:{x,z:rz}}return{x:p.x+60,z:p.z}}
const colors=[0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0x8e44ad,0xecf0f1,0x2c3e50,0xe67e22],SK=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac];

// ---------- geometry kit ----------
const VCM=PBL({vertexColors:true}),CPM=PBL({vertexColors:true,roughness:.3,metalness:.55});
const BG=new THREE.BoxGeometry(1,1,1),CY=(a,b,h,s=10)=>new THREE.CylinderGeometry(a,b,h,s),SPH=(r,w=10,h=8)=>new THREE.SphereGeometry(r,w,h);
const TIRE=CY(.42,.42,.3,12).rotateZ(Math.PI/2),RIM=CY(.27,.27,.32,8).rotateZ(Math.PI/2),TRK=CY(.35,.45,3,6),POLE=CY(.1,.12,7,6),ICO=new THREE.IcosahedronGeometry(2.3,1);
const bx=(w,h,d,c,x,y,z)=>[BG,c,x,y,z,w,h,d];
function merge(parts){let nv=0,ni=0;for(const q of parts){const g=q[0];nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
  const P_=new Float32Array(nv*3),N_=new Float32Array(nv*3),C_=new Float32Array(nv*3),I_=nv<65535?new Uint16Array(ni):new Uint32Array(ni);let vo=0,io=0;const cc=new THREE.Color();
  for(const[g0,c,x,y,z,sx=1,sy=1,sz=1]of parts){const pa=g0.attributes.position.array,na=g0.attributes.normal.array,n=g0.attributes.position.count,ix=g0.index?g0.index.array:null;cc.set(c);
    for(let i=0;i<n;i++){const k=i*3,o=(vo+i)*3;P_[o]=pa[k]*sx+x;P_[o+1]=pa[k+1]*sy+y;P_[o+2]=pa[k+2]*sz+z;const a=na[k]/sx,b=na[k+1]/sy,d=na[k+2]/sz,l=1/(Math.hypot(a,b,d)||1);N_[o]=a*l;N_[o+1]=b*l;N_[o+2]=d*l;C_[o]=cc.r;C_[o+1]=cc.g;C_[o+2]=cc.b}
    if(ix)for(let i=0;i<ix.length;i++)I_[io++]=ix[i]+vo;else for(let i=0;i<n;i++)I_[io++]=i+vo;vo+=n}
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P_,3));m.setAttribute('normal',new THREE.BufferAttribute(N_,3));m.setAttribute('color',new THREE.BufferAttribute(C_,3));m.setIndex(new THREE.BufferAttribute(I_,1));return m}
function joinG(L){const P_=[],N_=[],U_=[],C_=[],I_=[];let o=0;
  for(const g of L){const a=g.attributes;for(let i=0;i<a.position.count;i++){P_.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));N_.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));U_.push(a.uv.getX(i),a.uv.getY(i));C_.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i))}
    for(let i=0;i<g.index.count;i++)I_.push(g.index.getX(i)+o);o+=a.position.count}
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));m.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));m.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));m.setIndex(I_);return m}
const ctex=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=2;if(rep)t.repeat.set(rep[0],rep[1]);return t};
const tnoise=(g,w,h,n,a)=>{for(let i=0;i<n;i++){const v=Math.random()*255|0;g.fillStyle=`rgba(${v},${v},${v},${a})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}};

// ---------- vehicles ----------
const VT={sedan:{r:2,vm:42,ac:26,L:4.5,rw:1.1,ro:1.1},sports:{r:2,vm:56,ac:36,L:4.5,rw:1.1,ro:1.1},suv:{r:2.2,vm:38,ac:22,L:4.9,rw:1.2,ro:1.25},taxi:{r:2,vm:42,ac:26,L:4.5,rw:1.1,ro:1.1},
  bus:{r:3.6,vm:28,ac:13,L:9,rw:1.4,ro:3.1},police:{r:2,vm:44,ac:28,L:4.5,rw:1.1,ro:1.1},ambu:{r:2.6,vm:40,ac:22,L:5,rw:1.2,ro:1.3},
  bike:{r:1,vm:15,ac:9,L:1.8,rw:.6,ro:.45,tr:2.8},heli:{r:3,vm:38,ac:16,L:6,rw:1.6,ro:0},tank:{r:3.2,vm:20,ac:9,L:6,rw:1.6,ro:1.8,tr:1},boat:{r:2.5,vm:26,ac:14,L:5.6,rw:1.2,ro:1.5,tr:1.5},plane:{r:4,vm:75,ac:12,L:8,rw:2.2,ro:2.5,tr:.9},moto:{r:1,vm:48,ac:30,L:2.1,rw:.6,ro:.5,tr:2.6},pickup:{r:2.3,vm:38,ac:22,L:5,rw:1.15,ro:1.3},van:{r:2.4,vm:36,ac:20,L:5.2,rw:1.15,ro:1.4},muscle:{r:2,vm:52,ac:34,L:4.7,rw:1.1,ro:1.2}};
const FUELT=new Set(['sedan','sports','suv','taxi','bus','police','ambu','pickup','van','muscle','moto']);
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
  if(t==='boat')return CG[k]=merge([bx(2.2,.7,4.6,col,0,.35,0),[CY(0,1.55,2.4,4).rotateX(Math.PI/2),col,0,.45,3.3,.72,.42,1],bx(1.5,.85,1.6,0xeeeeee,0,1.1,-.5),bx(1.45,.45,.05,0x14202e,0,1.25,.32),bx(.45,.7,.4,0x222222,0,.5,-2.5),bx(2.3,.12,4.7,0xdddddd,0,.72,0)]);
  if(t==='plane')return CG[k]=merge([[CZ(.7,6,10),col,0,1.2,0],[CY(0,.7,1.4,10).rotateX(Math.PI/2),col,0,1.2,3.7],[CY(.7,.15,2.4,10).rotateX(Math.PI/2),col,0,1.25,-4.2],bx(10,.12,1.6,0xeeeeee,0,1.05,.3),bx(3.4,.1,.9,0xeeeeee,0,1.4,-5),bx(.1,1.5,1.1,col,0,2.1,-4.8),[SPH(1,10,8),0x14202e,0,1.75,1,.55,.45,1],bx(.1,.8,.1,0x222222,.9,.7,.7),bx(.1,.8,.1,0x222222,-.9,.7,.7),bx(.1,.5,.1,0x222222,0,.8,3),[TIRE,0x111111,.9,.35,.7,.8,.7,.7],[TIRE,0x111111,-.9,.35,.7,.8,.7,.7],[TIRE,0x111111,0,.3,3,.6,.55,.55]]);
  if(t==='tank')return CG[k]=merge([bx(2.6,.9,5.2,col,0,.95,0),bx(.7,.9,5.6,0x2a2a2a,1.55,.55,0),bx(.7,.9,5.6,0x2a2a2a,-1.55,.55,0),bx(2.2,.3,1.8,col,0,1.55,-1.6),bx(1.6,.5,1,col,0,1.4,2.4)]);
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
function carMesh(t,col){const g=new THREE.Group();g.rotation.order='YXZ';const gm=glbCar(t);{const cm=gm||new THREE.Mesh(carGeo(t,col),CPM);cm.castShadow=cm.receiveShadow=true;g.add(cm)}
  if(t==='police'||t==='ambu'){const y=gm?gm.userData.top-.02:t==='ambu'?2.5:1.75;g.rb=[box(.6,.2,.4,0xff2222,-.45,y,-.2),box(.6,.2,.4,0x2222ff,.45,y,-.2)];g.add(...g.rb)}
  if(t==='tank'){g.tur=new THREE.Mesh(merge([bx(1.9,.7,2.3,col,0,0,0),[CZ(.13,3.4),0x333333,0,.05,2.7],bx(.6,.3,.6,col,.4,.5,-.3),bx(.5,.25,1,0x2a2a2a,0,.1,-1.3)]),VCM);g.tur.position.set(0,1.9,-.2);g.tur.castShadow=true;g.add(g.tur)}
  if(t==='plane'){g.prop=new THREE.Mesh(merge([bx(.16,2.6,.08,0x222222,0,0,0),bx(2.6,.16,.08,0x222222,0,0,0)]),VCM);g.prop.position.set(0,1.2,4.45);g.add(g.prop)}
  if(t==='heli'){g.rot=new THREE.Mesh(merge([bx(7.5,.04,.28,0x222222,0,0,0),bx(.28,.04,7.5,0x222222,0,0,0)]),VCM);g.rot.position.y=2.78;g.add(g.rot);
    g.trot=new THREE.Mesh(merge([bx(.04,1.3,.12,0x222222,0,0,0),bx(.04,.12,1.3,0x222222,0,0,0)]),VCM);g.trot.position.set(.15,2,-5);g.add(g.trot)}
  g.drv=new THREE.Object3D();g.add(g.drv);return g}

// ---------- people ----------
const CZ=(r,h,sg=8)=>CY(r,r,h,sg).rotateX(Math.PI/2),GM=PBM({vertexColors:true,shininess:90,specular:0x999999});
const mt=0x33363b,dk=0x1c1c1f,wd=0x7a5230;
const GUNG={pistol:merge([bx(.032,.036,.2,mt,0,.03,.09),bx(.028,.1,.045,dk,0,-.04,.01),bx(.02,.006,.06,dk,0,-.01,.07),[CZ(.011,.05),0x222226,0,.03,.2],bx(.006,.01,.008,0xffffff,0,.055,.18),bx(.006,.01,.008,0xffffff,0,.055,0)]),
  smg:merge([bx(.05,.07,.32,mt,0,.02,.12),[CZ(.012,.14),dk,0,.03,.3],bx(.03,.14,.045,dk,0,-.09,.08),bx(.03,.07,.035,dk,0,-.06,.2),bx(.03,.04,.16,dk,0,.02,-.12),bx(.012,.02,.02,0xffffff,0,.065,.25)]),
  shotgun:merge([[CZ(.017,.62),mt,0,.025,.4],[CZ(.014,.5),mt,0,-.012,.34],bx(.045,.07,.22,dk,0,.01,.02),bx(.05,.04,.16,wd,0,-.02,.33),bx(.04,.09,.26,wd,0,0,-.2)]),
  bat:merge([[CY(.045,.018,.85,10).rotateX(Math.PI/2),0xc9a45c,0,0,.3],[CY(.021,.021,.16,8).rotateX(Math.PI/2),0x222222,0,0,-.05]])};
GUNG.rpg=merge([[CZ(.06,1.1,10),0x4a5a3a,0,.05,.35],[CY(0,.11,.35,10).rotateX(Math.PI/2),0x8a3b2a,0,.05,1.05],bx(.05,.18,.05,0x222222,0,-.08,.1),bx(.04,.06,.2,0x222222,0,.14,.2),[CZ(.075,.15,10),0x333333,0,.05,-.25]]);
GUNG.rift=merge([[CZ(.055,.34,12),0x2b2f38,0,.02,.12],[CZ(.04,.3,10),0x2b2f38,0,.02,.4],[CY(.075,.075,.05,6).rotateX(Math.PI/2),0x7a4aff,0,.02,.62],[CY(.06,.06,.035,6).rotateX(Math.PI/2),0x23e0c0,0,.02,.66],[CY(.07,.07,.025,6).rotateX(Math.PI/2),0x7a4aff,0,.02,.3],bx(.06,.11,.07,0x1d2026,0,-.07,.04),bx(.05,.025,.12,0x23e0c0,0,.075,.18),[SPH(.035,8,6),0xb48aff,0,.02,.68]]);
function holdW(m,k){m.gun.visible=!!k;if(k)m.gun.geometry=GUNG[k]}
const FMT={};
function faceMat(sk,v,gl){const k=sk+'_'+v+'_'+gl;if(FMT[k])return FMT[k];
  const t=ctex(256,128,(g,w,h)=>{g.fillStyle='#'+new THREE.Color(sk).getHexString();g.fillRect(0,0,w,h);tnoise(g,w,h,200,.05);const cx=64,ey=58;
    for(const q of[-1,1]){g.fillStyle='#f4f1ee';g.beginPath();g.ellipse(cx+q*13,ey,6.5,3.6,0,0,TAU);g.fill();g.fillStyle=['#3b2a1a','#2f5d7a','#3a6b45'][v%3];g.beginPath();g.arc(cx+q*13,ey,2.8,0,TAU);g.fill();g.fillStyle='#000';g.beginPath();g.arc(cx+q*13,ey,1.2,0,TAU);g.fill();
      g.strokeStyle='rgba(30,20,10,.85)';g.lineWidth=2;g.beginPath();g.moveTo(cx+q*7,ey-8);g.lineTo(cx+q*19,ey-9);g.stroke()}
    g.strokeStyle='rgba(120,50,50,.9)';g.lineWidth=2;g.beginPath();g.moveTo(cx-7,76);g.quadraticCurveTo(cx,v==1?81:78,cx+7,76);g.stroke();
    if(v==2){g.fillStyle='rgba(30,20,10,.18)';g.fillRect(cx-16,72,32,12)}
    if(gl){g.fillStyle='#0b0b0d';for(const q of[-1,1])g.fillRect(cx+q*13-9,ey-5,18,10);g.fillRect(cx-4,ey-3,8,2)}});
  return FMT[k]=PBL({map:t})}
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
const SKM=[];
const glbPersonIdx=i=>{if(!GLBD||!GLBD.npc[i])return null;const d=GLBD.npc[i],mt=GLBC.mat['n'+i]||(GLBC.mat['n'+i]=PBL({map:glbTex('nt',d.t),roughness:.85,side:THREE.DoubleSide,skinning:true}));
  const g=new THREE.Group(),B=[],mkB=(par,x,y,z)=>{const b=new THREE.Bone();b.position.set(x,y,z);(par||g).add(b);B.push(b);return b},aY=d.armY-1.24;
  const hips=mkB(null,0,.92,0),sp=mkB(hips,0,.12,0),ch=mkB(sp,0,.2,0),nk=mkB(ch,0,.23,0),hd=mkB(nk,0,.11,0);
  const tL=mkB(hips,-.1,0,0),sL=mkB(tL,0,-.46,0),fL=mkB(sL,0,-.37,0),tR=mkB(hips,.1,0,0),sR=mkB(tR,0,-.46,0),fR=mkB(sR,0,-.37,0);
  const uL=mkB(ch,-.23,aY,0),eL=mkB(uL,0,-.3,0),hL=mkB(eL,0,-.3,0),uR=mkB(ch,.23,aY,0),eR=mkB(uR,0,-.3,0),hR=mkB(eR,0,-.3,0);
  const mesh=new THREE.SkinnedMesh(glbGeo('n'+i,d),mt);mesh.castShadow=true;g.add(mesh);g.updateMatrixWorld(true);mesh.bind(new THREE.Skeleton(B));
  g.l=tL;g.l.sh=sL;sL.ft=fL;g.r=tR;g.r.sh=sR;sR.ft=fR;g.al=uL;uL.el=eL;uL.hd=hL;g.ar=uR;uR.el=eR;uR.hd=hR;g.bn={hips,sp,ch,nk,hd};
  const gun=new THREE.Mesh(GUNG.pistol,GM);gun.rotation.x=Math.PI/2;gun.position.set(0,-.03,.03);gun.visible=false;hR.add(gun);g.gun=gun;SKM.push(g);return g};
// ---------- locomotion: steps are locked to distance travelled (no foot sliding), legs use two-bone IK ----------
const L1_=.46,L2_=.37,ANK_=.09,LEGMAX_=L1_+L2_-.004;
const _ik={phi:0,b:0};
function ik2(fz,fy){let D=Math.hypot(fz,fy);if(D>LEGMAX_){const k=LEGMAX_/D;fz*=k;fy*=k;D=LEGMAX_}if(D<.25)D=.25;
  const al=Math.atan2(fz,-fy),be=Math.acos(Math.max(-1,Math.min(1,(L1_*L1_+D*D-L2_*L2_)/(2*L1_*D)))),K=Math.acos(Math.max(-1,Math.min(1,(L1_*L1_+L2_*L2_-D*D)/(2*L1_*L2_))));_ik.phi=al+be;_ik.b=Math.PI-K}
const sm_=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},mixn_=(a,b,t)=>a+(b-a)*t;
function gaitReset(m){const b=m.bn;b.hips.position.set(0,.92,0);b.hips.rotation.set(0,0,0);b.sp.rotation.set(0,0,0);b.ch.rotation.set(0,0,0);b.nk.rotation.set(0,0,0);b.hd.rotation.set(0,0,0);m.l.sh.ft.rotation.x=0;m.r.sh.ft.rotation.x=0;m.userData.gOn=0}
function gaitStep(m,dt){const b=m.bn,u=m.userData;let g=u.g;if(!g){g=u.g={x:m.position.x,z:m.position.z,v:0,c:Math.random(),t:0,air:0}}
  const dx=m.position.x-g.x,dz=m.position.z-g.z;g.x=m.position.x;g.z=m.position.z;const yaw=m.rotation.y,dist=dx*Math.sin(yaw)+dz*Math.cos(yaw),sp=Math.hypot(dx,dz)/dt;
  if(sp>30){return}// teleport
  g.v+=(Math.abs(dist)/dt-g.v)*Math.min(1,dt*9);const v=g.v,hs=(m.scale.y||1),mv=sm_(.12,.9,v),r=sm_(1.9,4.6,v);
  const S=Math.max(.5,Math.min(1.9,.66+.21*(v-1.4)))*hs,D=Math.min(1.1*S,.72*hs)*mv,ds=Math.max(.12,Math.min(.7,D/(2*S)+.0001));
  g.c=(g.c+dist/(2*S)+1)%1;g.t+=dt;const air=sm_(.08,.4,m.position.y-fy(m.position.x,m.position.z)),ground=1-air;
  const cl=mixn_(.07,.2,r)*mv,toe=.35,clr=(c)=>{// per leg foot offset (z fwd), lift, pitch for cycle fraction c
    if(c<ds){const t=c/ds;return{z:D/2-D*t,y:0,pd:t>.7?toe*sm_(.7,1,t):-.05*(1-t)*mv,st:1}}
    const uu=(c-ds)/(1-ds),e=uu*uu*(3-2*uu),lift=cl*Math.pow(Math.sin(Math.PI*Math.pow(uu,mixn_(1,.75,r))),.9);return{z:-D/2+D*e,y:lift,pd:uu>.75?-.3*sm_(.75,1,uu):.25*(1-uu)*mv,st:0}};
  const cL=g.c,cR=(g.c+.5)%1,fl=clr(cL),fr=clr(cR),sw=Math.PI*2;u.gd=[cL,cR,ds,D,S];
  // pelvis height from planted feet (inverted pendulum) or flight arc
  const need=f=>ANK_+Math.sqrt(LEGMAX_*LEGMAX_*.985-f.z*f.z);let hy=mixn_(.92,.92,0);const st=[];if(fl.st)st.push(need(fl));if(fr.st)st.push(need(fr));
  if(st.length)hy=Math.min(...st);else{const fu=Math.min(cL>ds?(cL-ds)/(1-ds):0,cR>ds?(cR-ds)/(1-ds):0),fsp=Math.max(cL>ds?(cL-ds)/(1-ds):0,cR>ds?(cR-ds)/(1-ds):0);hy=ANK_+Math.sqrt(LEGMAX_*LEGMAX_*.985-(D/2)*(D/2))+.05*r*Math.sin(Math.PI*Math.min(1,Math.max(fu,1-fsp)))}
  hy=mixn_(.92-.001+ (.0),hy,mv);hy+=Math.sin(g.t*1.6)*.002*(1-mv);
  // idle breathing / weight shift
  const br=Math.sin(g.t*1.7)*.008*(1-mv);
  b.hips.position.set(Math.sin(sw*(cL))*.014*mv+Math.sin(g.t*.6)*.006*(1-mv),hy-(air*.04),0);
  const yawA=mixn_(.13,.2,r)*mv;b.hips.rotation.y=Math.cos(sw*cL)*yawA;b.hips.rotation.z=Math.sin(sw*cL)*.04*mv*(1-r*.3);
  b.sp.rotation.y=-Math.cos(sw*cL)*yawA*1.3;b.ch.rotation.y=-Math.cos(sw*cL)*yawA*.6;b.sp.rotation.x=.02+br+mixn_(.03,.17,r)*mv;b.ch.rotation.x=.01+mixn_(.02,.06,r)*mv;
  b.sp.rotation.z=-b.hips.rotation.z*.8;b.nk.rotation.x=-.03-.04*r*mv;b.hd.rotation.y=(Math.cos(sw*cL)*yawA*.7);b.hd.rotation.x=-.03-mixn_(.02,.1,r)*mv-br*.5;
  // legs via IK
  const leg=(bone,f,foot)=>{const fy=(ANK_+f.y*ground+air*.16)-b.hips.position.y,fz=f.z*ground+air*.05;ik2(fz,fy);bone.rotation.x=-_ik.phi;bone.sh.rotation.x=_ik.b;foot.rotation.x=f.pd*ground+_ik.phi-_ik.b;bone.rotation.z=0};
  leg(m.l,fl,m.l.sh.ft);leg(m.r,fr,m.r.sh.ft);
  // arms (unless a weapon pose is driving them)
  if(m.gun&&m.gun.visible&&u.low&&!W[cur].me){// weapon lowered while moving: relaxed low-ready
    const rs=Math.cos(sw*cL)*.05*mv;m.ar.rotation.x=-.5+rs;m.ar.rotation.z=-.08;m.ar.el.rotation.x=-1.05;m.ar.hd.rotation.x=.25;const lw=-Math.cos(sw*cR)*mixn_(.38,.9,r)*mv;m.al.rotation.x=lw+.02;m.al.rotation.z=.07;m.al.el.rotation.x=-(.2+Math.max(0,-lw)*.8+r*.4*mv);m.al.hd.rotation.x=-.1;m.gun.rotation.x=Math.PI/2+(-1.55-(m.ar.rotation.x+m.ar.el.rotation.x+m.ar.hd.rotation.x))}
  else if(m.gun&&m.gun.visible){m.gun.rotation.x=Math.PI/2}
  else if(!(m.gun&&m.gun.visible)){const aa=mixn_(.38,.95,r)*mv,el=mixn_(.2,.3,mv),swL=-Math.cos(sw*cR)*aa,swR=-Math.cos(sw*cL)*aa;
    m.al.rotation.x=swL+.02;m.ar.rotation.x=swR+.02;m.al.rotation.z=.07;m.ar.rotation.z=-.07;
    const eb=(x)=>-(el+Math.max(0,-x)*mixn_(.6,1.1,r)+r*.5*mv);m.al.el.rotation.x=eb(swL);m.ar.el.rotation.x=eb(swR);m.al.hd.rotation.x=-.1;m.ar.hd.rotation.x=-.1}
  u.gOn=1}
let GAIT_T=0;
function gaitAll(){const dt=Math.max(.001,Math.min(.1,T-GAIT_T));GAIT_T=T;
  for(let i=SKM.length-1;i>=0;i--){const m=SKM[i];if(!m.parent){SKM.splice(i,1);continue}
    const skip=!m.visible||Math.abs(m.rotation.x)>.3||(m===pm&&(drv||PASS||state==='wardrobe'&&false))||m.userData.noGait;
    if(skip){if(m.userData.gOn)gaitReset(m);m.userData.g=null;continue}gaitStep(m,dt)}}
function flexAll(){gaitAll()}
const glbPerson=role=>{const set=NPCSET[role];if(!GLBD||!set)return null;const g=glbPersonIdx(pick(set));if(g)g.scale.setScalar(rnd(.96,1.05));return g};
const NPCN=['Cap & jeans','Grey hoodie','Green vest','Black jacket','Tan blazer','Jacket (F)','Blue tee (F)','Pink top (F)','Light suit','Big white tee','Tank top','Navy tee','Grey vest','Blonde (F)','Black beanie','Camo vest','Ripped vest','Officer A','Officer B','Officer C'];
const playerModel=L=>(L.npc>=0&&GLBD&&glbPersonIdx(L.npc|0))||person(lookOpts(L));
const personNPC=(role,lk)=>glbPerson(role)||person(lk());
const HAIRC=[0x111111,0x2b1b0e,0x5a3a1e,0xc9a45c,0x777777],HS=['short','long','bald','pony'];
const LK={civ:()=>({top:pick(colors),pants:pick([0x223355,0x3b3b3b,0x6b5a3a,0x1a1a2a,0x4a5568]),skin:pick(SK),hair:pick(HAIRC),hs:pick(HS),s:rnd(.94,1.06),bag:Math.random()<.25?pick(colors):0,short:Math.random()<.5,face:pick([0,1,2])}),
  cop:()=>({top:0x1f3a7a,pants:0x14141f,skin:pick(SK),cap:0x101830,belt:1,badge:1,hs:'short',hair:0x2b1b0e,face:0}),
  gang:()=>({top:pick([0xaa1122,0x6a1b9a,0x111111]),pants:0x111111,skin:pick(SK),cap:0x222222,hs:'short',hair:0x111111,face:2,jacket:1}),
  staff:()=>({top:pick([0xc8b28a,0x8fb996,0xeeeeee]),pants:0x445566,skin:pick(SK),hs:pick(HS),hair:pick(HAIRC),face:1}),
  doc:()=>({top:0xffffff,pants:0x2e8b6a,skin:pick(SK),coat:1,hs:pick(HS),hair:pick(HAIRC),face:1}),
  shop:()=>({top:0x2e7d32,pants:0x333333,skin:pick(SK),cap:0x2e7d32,hs:'short',hair:0x777777,face:2})};
LK.soldier=()=>({top:0x5a6b3a,pants:0x4a5a2c,skin:pick(SK),cap:0x3a4a24,hs:'short',hair:0x111111,face:0,belt:1});
// arm poses: two-handed SMG/shotgun, one-handed pistol, bat swing, punches
function pose(m,key,sw,atk,hand){const armed=m.gun.visible&&!!key,two=key==='smg'||key==='shotgun'||key==='rpg'||key==='rift';
  m.al.rotation.z=0;m.ar.rotation.z=0;
  if(armed&&key!=='bat'){m.ar.rotation.x=-1.45;m.ar.rotation.z=-.1;if(two){m.al.rotation.x=-1.35;m.al.rotation.z=.6}else m.al.rotation.x=-sw}
  else if(armed){m.ar.rotation.x=atk>=0?-2.3+2.9*atk:-1.1;m.al.rotation.x=-.9;m.al.rotation.z=.4}
  else if(atk>=0){const k=Math.sin(Math.PI*atk),a=hand?m.ar:m.al,b=hand?m.al:m.ar;a.rotation.x=-1.55*k;a.rotation.z=hand?-.1:.1;b.rotation.x=-.9;b.rotation.z=hand?.5:-.5}
  else{m.al.rotation.x=-sw;m.ar.rotation.x=sw}}

// ---------- weapons ----------
const W={fist:{n:'Fists',rt:.45,d:1,rg:2.2,me:1},bat:{n:'Bat',rt:.5,d:2,rg:2.8,me:1,c:0xc9a45c},pistol:{n:'Pistol',rt:.22,d:1,rg:50,sp:.02,c:0x999999,a:24},
  smg:{n:'SMG',rt:.09,d:.6,rg:45,sp:.07,c:0xe67e22,a:60},shotgun:{n:'Shotgun',rt:.8,d:1,rg:24,sp:.16,pl:6,c:0x8d5524,a:12},rpg:{n:'RPG',rt:1.5,d:0,rg:0,c:0x4a5a3a,a:3,rpg:1},rift:{n:'Rift Gun',rt:.5,d:0,rg:0,c:0x7a4aff,a:10,rift:1}};
const ORD=['fist','bat','pistol','smg','shotgun','rpg','rift'],inv={fist:1,pistol:1},ammo={pistol:30};let cur='pistol';
const HOUSES=new Map();let SAVE={};try{SAVE=JSON.parse(localStorage.getItem('gta888.save'))||{}}catch(e){}
if(!SAVE.pid)SAVE.pid=(Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,14);
if(!SAVE.vault)SAVE.vault=String(1000+Math.floor(Math.random()*9000));
const PID=SAVE.pid;if(SAVE.inv)Object.assign(inv,SAVE.inv);if(SAVE.ammo)Object.assign(ammo,SAVE.ammo);if(SAVE.houses)for(const[k,v]of SAVE.houses)HOUSES.set(k,v);

// ---------- state ----------
const cars=[],peds=[],cash=[],pks=[],fxs=[],LM=[],DOORS=[],noise={t:-9,x:0,z:0};
let PLANET=null,LAUNCH=null,EARTH=null,VLOCK=0,EARTHSPR=null,saveT=5,curCountry=-1,CK=null,INT=null,swim=false,seen=0,money=0,hp=100,wanted=0,heat=0,lw=-1,crimeCD=0,T=0,dead=false,deadT=0,drv=null,camYaw=0,shootT=0,dmgF=0,spawnT=0,trafT=0,toastT=0,HOSP={x:0,z:36},shake=0,air=false,hudT=0,miniT=0;
const THR=[45,130,260,430,650];
money=SAVE.money||0;
const p={x:8.5,z:8.5,h:0,ph:0,y:0,vy:0,amp:0,atk:0,hand:0,mv:false,hitT:0};
let LOOK=Object.assign({npc:0,skin:0xe3b894,hair:0x14100c,hs:'short',outfit:'suit',top:0xf4f4f2,layer:0x8c8c8a,pants:0x2a2d36,glasses:0,cap:0,face:2},SAVE.look||{});
function lookOpts(L){const o={top:L.top,pants:L.pants,skin:L.skin,hair:L.hair,hs:L.hs,face:L.face,glasses:L.glasses?1:0};if(L.outfit==='suit'){o.suit=1;o.jacketC=L.layer}else if(L.outfit==='jacket'){o.jacket=1;o.top=L.layer}else o.short=1;if(L.cap)o.cap=L.layer;return o}
let pm=playerModel(LOOK);scene.add(pm);
pm.rotation.order='YXZ';
function rebuildPlayer(){try{vmLook()}catch(e){}const old=pm,n=playerModel(LOOK);n.rotation.order='YXZ';n.position.copy(old.position);n.rotation.copy(old.rotation);n.visible=old.visible;scene.remove(old);scene.add(n);pm=n}
function sync(c){const m=c.m,g=c.t==='boat'?-.7+waveH(c.x,c.z,T)*.85:Math.max(fy(c.x,c.z),-.7);c.gy=g;m.position.set(c.x,g+c.alt-(c.sink||0),c.z);m.rotation.y=c.h;
  if(c.t==='heli'||c.t==='plane'){m.rotation.x=c.px;m.rotation.z=c.rz}
  else if(c.t==='boat'){const sl=waveSlope(c.x,c.z,T),sn=Math.sin(c.h),cs=Math.cos(c.h);m.rotation.x=-Math.atan(sl[0]*sn+sl[1]*cs)*.8;m.rotation.z=c.rz-Math.atan(sl[0]*cs-sl[1]*sn)*.6}
  else if(!isUrb(c.x,c.z)){const sn=Math.sin(c.h),cs=Math.cos(c.h),h2=c.L/2;m.rotation.x=c.sink?.15:Math.atan2(gh(c.x-sn*h2,c.z-cs*h2)-gh(c.x+sn*h2,c.z+cs*h2),c.L)}else m.rotation.x=0}
function mkCar(kind,t,x,z,h,col){const m=carMesh(t,col),v=VT[t];scene.add(m);
  const c={kind,t:t==='moto'?'bike':t,m,x,z,h,v:0,r:v.r,vm:v.vm,ac:v.ac,L:v.L,rw:v.rw,ro:v.ro,tr:v.tr||1.9,hp:100,alt:0,vy:0,px:0,rz:0,burn:0,bt:0,pe:0,wt:0,by:0,dd:0,gy:0,mdl:t,col,ck:CK,ft:2,fuel:FUELT.has(t)?rnd(55,100):undefined,thr:0,arm:({tank:.08,plane:.35,heli:.35,bus:.3,ambu:.3,suv:.35,pickup:.35,van:.3}[t]||.4)};
  if(kind==='own')m.drv.visible=false;cars.push(c);sync(c);return c}
const rm=c=>{scene.remove(c.m);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1)};
function nextT(c){const a=c.ax?c.z:c.x;c.tgt=c.s>0?(Math.floor(a/P+1e-6)+1)*P:(Math.ceil(a/P-1e-6)-1)*P;if(c.s*(c.tgt-a)<10)c.tgt+=c.s*P}
function mkPed(role,x,z,home,lk){const m=personNPC(lk||role,LK[lk||role]);scene.add(m);
  const e={m,role,x,z,h:rnd(0,TAU),r:.7,hp:role==='cop'?3:2,wp:null,st:'walk',t:0,turn:1,ph:rnd(0,6),home,vx:0,vz:0,vy:0,y:0,dead:0,fly:0,lod:true,ck:CK};
  if(role==='cop')e.wp='pistol';else if(role==='gang')e.wp=pick(['pistol','pistol','smg','shotgun']);else if(Math.random()<.07)e.wp=pick(['pistol','bat']);
  e.wp0=e.wp;holdW(m,e.wp);if(!CK&&!home&&(role==='civ'||role==='gang'))e.rel=1;peds.push(e);return e}
function mkPk(k,x,z,perm){if(pks.length>40){const o=pks.find(q=>!q.perm);if(o){scene.remove(o.m);pks.splice(pks.indexOf(o),1)}}
  const m=new THREE.Mesh(GUNG[k],GM);m.scale.setScalar(2.6);m.position.set(x,1.2,z);const rg=new THREE.Mesh(new THREE.RingGeometry(.3,.38,16),new THREE.MeshBasicMaterial({color:0x44ddff,side:2}));rg.rotation.x=-Math.PI/2;rg.position.y=-.42;m.add(rg);scene.add(m);
  const q={k,m,x,z,perm,ck:CK};pks.push(q);return q}
function sidewalk(){const i=(Math.random()*8|0)-4,j=(Math.random()*8|0)-4,cx=(i+.5)*P,cz=(j+.5)*P,t=rnd(-28,28),s=Math.random()<.5?29.5:-29.5;return Math.random()<.5?{x:cx+t,z:cz+s}:{x:cx+s,z:cz+t}}
function resetPed(e){e.dead=0;e.fly=0;e.y=0;e.hp=e.role==='cop'?3:2;e.m.rotation.x=0;e.st='walk';e.hostile=0;e.wp=e.wp0;holdW(e.m,e.wp);
  if(e.home){e.x=e.home.x+rnd(-3,3);e.z=e.home.z+rnd(-3,3)}else if(!relocPed(e)){const s=sidewalk();e.x=s.x;e.z=s.z}}

// ---------- sky, textures ----------
const SKYG=new THREE.SphereGeometry(150,16,12);
{const pa=SKYG.attributes.position,col=[],top=new THREE.Color(0x2f6fcf),hor=new THREE.Color(0xcfe6ff),c=new THREE.Color();for(let i=0;i<pa.count;i++){const t=clamp(pa.getY(i)/150,0,1);c.copy(hor).lerp(top,Math.pow(t,.6));col.push(c.r,c.g,c.b)}SKYG.setAttribute('color',new THREE.Float32BufferAttribute(col,3))}
const sky=new THREE.Mesh(SKYG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-1;scene.add(sky);
{const cT=ctex(128,64,(g,w,h)=>{for(let i=0;i<14;i++){const x=rnd(30,98),y=rnd(20,44),r=rnd(10,22),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}},[1,1]);
  for(let i=0;i<8;i++){const a=rnd(0,TAU),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cT,fog:false,transparent:true,opacity:.85,depthWrite:false}));sp.position.set(Math.cos(a)*115,rnd(30,85),Math.sin(a)*115);sp.scale.set(70,28,1);sky.add(sp);CLOUDS.push(sp)}
  const sT=ctex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(.2,'rgba(255,230,160,.8)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)},[1,1]);
  const ss_=new THREE.Sprite(new THREE.SpriteMaterial({map:sT,fog:false,transparent:true,depthWrite:false}));ss_.position.set(60,110,34);ss_.scale.set(40,40,1);sky.add(ss_);SUNSPR=ss_;
  const mT=ctex(64,64,g=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(235,242,255,1)');gr.addColorStop(.35,'rgba(200,220,255,.9)');gr.addColorStop(.4,'rgba(160,190,255,.25)');gr.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)},[1,1]);
  MOONSPR=new THREE.Sprite(new THREE.SpriteMaterial({map:mT,fog:false,transparent:true,depthWrite:false}));MOONSPR.scale.set(26,26,1);sky.add(MOONSPR);
  const eT=ctex(128,128,g=>{const gr=g.createRadialGradient(54,54,6,64,64,60);gr.addColorStop(0,'#a8d8ff');gr.addColorStop(.5,'#2a6fd0');gr.addColorStop(.85,'#103a7a');gr.addColorStop(1,'rgba(10,30,80,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);g.fillStyle='rgba(60,170,80,.8)';g.beginPath();g.ellipse(50,60,16,10,.4,0,TAU);g.ellipse(82,78,12,16,-.3,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(70,44,22,5,.1,0,TAU);g.ellipse(46,86,18,4,-.2,0,TAU);g.fill()},[1,1]);
  EARTHSPR=new THREE.Sprite(new THREE.SpriteMaterial({map:eT,fog:false,transparent:true,depthWrite:false}));EARTHSPR.scale.set(24,24,1);EARTHSPR.position.set(-62,58,40);EARTHSPR.visible=false;sky.add(EARTHSPR);
  const sg=new THREE.BufferGeometry(),sp_=[];for(let i=0;i<260;i++){const a=rnd(0,TAU),e=rnd(.08,1.4),r=140;sp_.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r)}sg.setAttribute('position',new THREE.Float32BufferAttribute(sp_,3));
  STARP=new THREE.Points(sg,new THREE.PointsMaterial({size:1.7,color:0xffffff,transparent:true,opacity:0,fog:false,depthWrite:false,sizeAttenuation:false}));sky.add(STARP)}
// ---------- ocean: displaced Gerstner-style waves (shader + matching JS for boats) ----------
const WVD=[[1,.3,34,.34,1.5],[-.6,1,19,.21,1.9],[.2,-1,9.5,.11,2.6],[.9,.8,5,.055,3.4]];
function waveH(x,z,t){let h=0;for(const w of WVD){const l=Math.hypot(w[0],w[1]),k=6.2832/w[2];h+=w[3]*Math.sin(k*((w[0]*x+w[1]*z)/l)+w[4]*t*k*3)}return h}
function waveSlope(x,z,t,e){e=e||1.5;return[(waveH(x+e,z,t)-waveH(x-e,z,t))/(2*e),(waveH(x,z+e,t)-waveH(x,z-e,t))/(2*e)]}
const WGL=`uniform float uTime,uAmp;varying float vWH;
vec4 wv(vec2 p){float h=0.0,dx=0.0,dz=0.0;
  ${WVD.map(w=>{const l=Math.hypot(w[0],w[1]),k=6.2832/w[2];return `{vec2 d=vec2(${(w[0]/l).toFixed(4)},${(w[1]/l).toFixed(4)});float k=${k.toFixed(5)};float ph=k*dot(d,p)+${(w[4]*k*3).toFixed(5)}*uTime;float s=sin(ph),c=cos(ph);h+=${w[3]}*s;dx+=${w[3]}*k*d.x*c;dz+=${w[3]}*k*d.y*c;}`}).join('\n  ')}
  return vec4(h,dx,dz,0.0);}`;
function waterMat(amp){const m=new THREE.MeshStandardMaterial({color:0x0d4f7e,transparent:true,opacity:.93,roughness:.12,metalness:.1,envMapIntensity:.8});m.customProgramCacheKey=()=>'water';
  m.onBeforeCompile=sh=>{sh.uniforms.uTime=FOLU.time;sh.uniforms.uAmp={value:amp};sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+WGL).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 wpos_=(modelMatrix*vec4(position,1.0)).xyz;vec4 wvv=wv(wpos_.xz)*uAmp;objectNormal=normalize(vec3(-wvv.y,wvv.z,1.0));vWH=wvv.x;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z+=vWH;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vWH;').replace('#include <color_fragment>','#include <color_fragment>\n{float crest=smoothstep(0.42,0.68,vWH);diffuseColor.rgb=mix(diffuseColor.rgb*(0.7+0.6*smoothstep(-0.5,0.5,vWH)),vec3(0.92,0.96,1.0),crest*0.7);diffuseColor.a=mix(diffuseColor.a,1.0,crest*0.5);}')};return m}
const water=new THREE.Mesh(new THREE.PlaneGeometry(640,640,160,160),waterMat(1)),waterFar=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000,1,1),waterMat(0));
water.rotation.x=waterFar.rotation.x=-Math.PI/2;water.position.y=-.7;waterFar.position.y=-.74;water.frustumCulled=false;scene.add(water,waterFar);

const asphalt=ctex(256,256,(g,w,h)=>{g.fillStyle='#3a3c41';g.fillRect(0,0,w,h);tnoise(g,w,h,2000,.18);g.strokeStyle='#2a2b2f';g.lineWidth=1.5;for(let i=0;i<6;i++){g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);for(let j=0;j<5;j++){x+=rnd(-30,30);y+=rnd(-30,30);g.lineTo(x,y)}g.stroke()}},[1,1]);
const SKYCUBE=(()=>{const mk=(top,bot)=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,32);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,32,32);return c};
  const side=mk('#5f93d8','#dbeaff'),up=mk('#3a76cf','#3a76cf'),dn=mk('#6b5a45','#6b5a45');const t=new THREE.CubeTexture([side,side,up,dn,side,side]);t.needsUpdate=true;return t})();
CPM.envMapIntensity=.9;
const ASM=PBM({map:asphalt,vertexColors:true,specular:0x1a1a1a,shininess:8,envMap:SKYCUBE,reflectivity:.04,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const LAMPM=new THREE.MeshBasicMaterial({color:0x888880});
const tile=ctex(128,128,(g,w,h)=>{g.fillStyle='#9a9a98';g.fillRect(0,0,w,h);tnoise(g,w,h,700,.12);g.strokeStyle='#6f6f6d';g.lineWidth=2;g.strokeRect(1,1,w-2,h-2);g.lineWidth=1;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()});
const PADM=PBM({map:tile,vertexColors:true,specular:0x151515,shininess:6,envMap:SKYCUBE,reflectivity:.03}),TERM=PBL({vertexColors:true});
if(CITYD&&CITYD.road){const sw=(t,src)=>{const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=src};sw(asphalt,CITYD.road);sw(tile,CITYD.walk)}
const FT=[
 ctex(128,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#3d6f8f');gr.addColorStop(1,'#1d3e5c');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(10,128);g.lineTo(70,0);g.lineTo(95,0);g.lineTo(35,128);g.fill();g.strokeStyle='#10161d';g.lineWidth=6;g.strokeRect(0,0,w,h);g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();tnoise(g,w,h,400,.06)}),
 ctex(128,128,(g,w,h)=>{g.fillStyle='#a3523a';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=(y/8%2)*8;x<w;x+=16){g.fillStyle=`rgb(${150+Math.random()*30|0},${70+Math.random()*25|0},${50+Math.random()*20|0})`;g.fillRect(x+1,y+1,14,6)}g.fillStyle='#262c36';g.fillRect(30,24,68,72);g.fillStyle='#46607a';g.fillRect(34,28,60,64);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(34,28,60,14);g.fillStyle='#d8d2c4';g.fillRect(26,96,76,6);g.fillStyle='#262c36';g.fillRect(63,28,3,64)}),
 ctex(128,128,(g,w,h)=>{g.fillStyle='#b9b7b0';g.fillRect(0,0,w,h);tnoise(g,w,h,1000,.12);g.fillStyle='#8f8d87';g.fillRect(0,0,w,6);g.fillRect(0,0,6,h);for(let i=0;i<2;i++){const lit=Math.random()<.35;g.fillStyle='#303842';g.fillRect(14+i*56,28,40,60);g.fillStyle=lit?'#f3d98b':'#5d7a96';g.fillRect(17+i*56,31,34,54);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(17+i*56,31,34,12)}})];
const FE=[0,1,2].map(st=>{const t=ctex(512,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let by=0;by<4;by++)for(let bx_=0;bx_<4;bx_++){if(Math.random()>.5)continue;const ox=bx_*128,oy=by*128;g.fillStyle=Math.random()<.5?'#ffd98a':'#ffeec2';
    if(st===0){g.fillRect(ox+6,oy+6,56,116);if(Math.random()<.6)g.fillRect(ox+68,oy+6,54,116)}else if(st===1)g.fillRect(ox+34,oy+28,60,64);else{g.fillRect(ox+17,oy+31,34,54);if(Math.random()<.5)g.fillRect(ox+73,oy+31,34,54)}}},[.25,.25]);return t});
const FM=FT.map((t,i)=>PBL({map:t,vertexColors:true,emissive:new THREE.Color(0xffe0a0),emissiveMap:FE[i],emissiveIntensity:0}));
const ICO0=new THREE.IcosahedronGeometry(2.3,0),CONE=CY(0,1.7,5,6),ROOF=CY(0,5.6,2.6,4).rotateY(Math.PI/4);

// ---------- endless world: chunks of 4x4 blocks generated on demand ----------
let LP=[],PR=[],PRT=[],PADS=[],GRD=[],FB=[[],[],[]],SG=[],RAD=1,lastCI=NaN,lastCJ=NaN,ckQ=[];
const hash2=(i,j)=>(Math.imul(i,73856093)^Math.imul(j,19349663))>>>0;
function seeded(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const add=(...o)=>{for(const m of o){scene.add(m);CK.objs.push(m)}};
const orig=()=>CK.ci>=-1&&CK.ci<=0&&CK.cj>=-1&&CK.cj<=0,lm=(n,x,z,c)=>{CK.pois.push({n,x,z});if(orig())LM.push({n,x,z,c})};
function addPad(cx,cz){const g=new THREE.BoxGeometry(62,.4,62),uv=g.attributes.uv,a=[];for(let i=0;i<24;i++){a.push(1,1,1);const f=i>>2;if(f===2||f===3)uv.setXY(i,uv.getX(i)*10,uv.getY(i)*10);else uv.setXY(i,.03,.03)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(a,3));g.translate(cx,.2,cz);PADS.push(g);
  const q=new THREE.PlaneGeometry(P,P);q.rotateX(-Math.PI/2);const u2=q.attributes.uv,b=[];for(let i=0;i<4;i++){u2.setXY(i,u2.getX(i)*9.5,u2.getY(i)*9.5);b.push(1,1,1)}q.setAttribute('color',new THREE.Float32BufferAttribute(b,3));q.translate(cx,.02,cz);GRD.push(q)}
function addBld(x,z,w,d,h,st,tint,y0){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv;if(st==null)st=Math.random()<.3?0:Math.random()<.55?1:2;
  for(let f=0;f<6;f++){const cols=Math.max(1,Math.round((f<2?d:w)/4)),rows=Math.max(1,Math.round(h/4));for(let i=f*4;i<f*4+4;i++)if(f===2||f===3)uv.setXY(i,.03,.03);else uv.setXY(i,uv.getX(i)*cols,uv.getY(i)*rows)}
  const tc=tint!=null?new THREE.Color(tint).lerp(new THREE.Color(1,1,1),.45):new THREE.Color(pick(st===0?[0xffffff,0xcfe8ff,0xe0f4ff]:st===1?[0xffffff,0xf0d8c8,0xd9b8a0]:[0xffffff,0xeeeeee,0xf2e8d5])),a=[];
  for(let i=0;i<24;i++)a.push(tc.r,tc.g,tc.b);g.setAttribute('color',new THREE.Float32BufferAttribute(a,3));g.translate(x,(y0||0)+h/2+.4,z);FB[st].push(g)}
// ---- Tokyo-inspired building detail (own geometry): plinth, cornice, parapet, rooftop units, corner piers, bands, neon signs ----
const SIGNS=['SORA','KINO','UME','AOI','NEO','MIRAI','RAMEN','CAFE','HOTEL','BAR 88','GAME','MART','KARAOKE','SUSHI','PACHI','BOOKS'];
const SGM=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,color:0xdddddd});
function signAtlas(){if(SGM.map)return;const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),cols=['#d81b3c','#1a9d8f','#f08a1c','#2a5bd7','#8e2bd1','#e6c200','#111827','#1f8a4c'];
  for(let i=0;i<16;i++){const x=(i%4)*256,y=(i>>2)*128;g.fillStyle=cols[i%8];g.fillRect(x,y,256,128);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,y,256,10);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(x+6,y+6,244,116);g.fillStyle=i%8===5?'#111':'#fff';g.font='bold 54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(SIGNS[i],x+128,y+70)}
  const t=new THREE.CanvasTexture(c);t.anisotropy=2;SGM.map=t;SGM.needsUpdate=true}
function sgGeo(L){const n=L.length,P_=new Float32Array(n*12),N_=new Float32Array(n*12),U_=new Float32Array(n*8),I_=new Uint16Array(n*6);
  L.forEach((q,k)=>{const[x,y,z,w,h,ry,cell]=q,c=Math.cos(ry),s=Math.sin(ry),u0=(cell%4)/4,v0=1-((cell>>2)+1)/4;
    [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach((v,i)=>{const o=(k*4+i)*3;P_[o]=x+v[0]*c;P_[o+1]=y+v[1];P_[o+2]=z-v[0]*s;N_[o]=s;N_[o+1]=0;N_[o+2]=c;U_[(k*4+i)*2]=u0+(i===1||i===2?.25:0);U_[(k*4+i)*2+1]=v0+(i>=2?.25:0)});
    I_.set([k*4,k*4+1,k*4+2,k*4,k*4+2,k*4+3],k*6)});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P_,3));g.setAttribute('normal',new THREE.BufferAttribute(N_,3));g.setAttribute('uv',new THREE.BufferAttribute(U_,2));g.setIndex(new THREE.BufferAttribute(I_,1));return g}
const _bc=new THREE.Color();
function bldSigns(x,z,w,d,h,y0){const y1=(y0||0)+.4;  if(h>=12&&Math.random()<.7){signAtlas();const cell=Math.random()*16|0,f=Math.random()*4|0,sy=y1+rnd(4.4,Math.min(h*.7,16));
    if(f<2)SG.push([x+rnd(-w*.25,w*.25),sy,z+(f?1:-1)*(d/2+.45),Math.min(w*.6,9),3.4,f?0:Math.PI,cell]);else SG.push([x+(f===2?1:-1)*(w/2+.45),sy,z+rnd(-d*.25,d*.25),Math.min(d*.6,9),3.4,f===2?Math.PI/2:-Math.PI/2,cell]);
    if(Math.random()<.4){const sg=Math.random()<.5?1:-1;SG.push([x+sg*w/2,y1+rnd(7,Math.min(h*.8,24)),z+(Math.random()<.5?1:-1)*d/2,5.2,2.6,Math.PI/2,Math.random()*16|0])}}}
function bldDetail(x,z,w,d,h,c,st,y0,mode){if(mode==='sign'){bldSigns(x,z,w,d,h,y0);return}const y1=(y0||0)+.4,top=y1+h,base=_bc.set(c!=null?c:pick([0xd8d4cc,0xcfd6dc,0xe0d6c4,0xbfc7cf])).clone(),
    dark=base.clone().multiplyScalar(.55).getHex(),mid=base.clone().multiplyScalar(.82).getHex(),lite=base.clone().lerp(new THREE.Color(1,1,1),.55).getHex();
  PR.push(bx(w+.8,.4,d+.8,lite,x,top-.2,z));
  if(y0){PR.push(bx(w*.26,2.6,d*.24,0xb9b4a8,x+rnd(-w*.2,w*.2),top+1.3,z+rnd(-d*.2,d*.2)));return}
  PR.push(bx(w+.2,.9,.35,mid,x,top+.45,z+d/2-.17),bx(w+.2,.9,.35,mid,x,top+.45,z-d/2+.17));
  if(h>=10&&!mode)PR.push(bx(w+.6,1.2,d+.6,0x4a4d55,x,y1+.6,z));
  if(!mode&&h>=16&&Math.random()<.5){const sx=Math.random()<.5?-1:1;PR.push(bx(.8,h,.8,st===0?0x2b3340:dark,x+sx*w/2,y1+h/2,z+d/2),bx(.8,h,.8,st===0?0x2b3340:dark,x-sx*w/2,y1+h/2,z-d/2))}
  if(!mode&&h>24)PR.push(bx(w+.3,.6,d+.3,lite,x,y1+h*.5,z));
  PR.push(bx(w*.26,2.6,d*.24,0xb9b4a8,x+rnd(-w*.2,w*.2),top+1.3,z+rnd(-d*.2,d*.2)),bx(rnd(1.6,2.8),rnd(.9,1.4),rnd(1.4,2.2),pick([0x9aa1a8,0xc8ccd0,0x7d858c]),x+rnd(-w*.36,w*.36),top+.7,z+rnd(-d*.36,d*.36)));
  if(Math.random()<.3)PR.push(bx(rnd(1.6,2.8),rnd(.9,1.4),rnd(1.4,2.2),0xc8ccd0,x+rnd(-w*.36,w*.36),top+.7,z+rnd(-d*.36,d*.36)));
  if(Math.random()<.25)PR.push([CY(1.1,1.1,2.4,8),0x6b5a48,x+rnd(-w*.3,w*.3),top+1.3,z+rnd(-d*.3,d*.3)]);
  if(h>34&&Math.random()<.4)PR.push([CY(.08,.14,7,4),0x555a60,x+rnd(-w*.2,w*.2),top+4.5,z+rnd(-d*.2,d*.2)]);
  if(!mode)bldSigns(x,z,w,d,h,y0)}
function bld(x,z,w,d,h,c,st,y0){addBld(x,z,w,d,h,st==null?2:st,c,y0);CK.boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h:(y0||0)+h});if(w>=10&&d>=10&&h>=8)bldDetail(x,z,w,d,h,c,st==null?2:st,y0)}
function label(t,x,y,z,col){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,256,64);g.fillStyle='#fff';g.font='bold 38px sans-serif';g.textAlign='center';g.fillText(t,128,46);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(14,3.5,1);s.position.set(x,y,z);add(s)}
const tree=(x,z)=>{PR.push([TRK,0x6b4a2b,x,1.9,z]);crown(x,5.4,z,1.05,pick([0x8fbf6a,0xa4cc78,0x7fb560]))};
function mkDoor(x,z,sgn,type,y0){y0=y0||0;const dz=z+sgn*.25;PR.push(bx(2.4,3.3,.3,0x3a2a1a,x,y0+1.85,dz),bx(3.2,.2,1.4,pick([0xc0392b,0x2980b9,0x27ae60,0x7f8c8d]),x,y0+3.7,dz+sgn*.6),bx(.2,3.4,.2,0xeeeeee,x-1.3,y0+1.85,dz),bx(.2,3.4,.2,0xeeeeee,x+1.3,y0+1.85,dz));CK.doors.push({x,z:z+sgn*1.8,type,sgn,pool:[],ck:CK,y0})}
const SP={
'0,0':(cx,cz)=>{bld(cx,cz-14,40,22,12,0x2f4f8f);add(box(44,.5,26,0x2a2d35,cx,.3,cz+16));label('POLICE',cx,15.5,cz-14,'#1f3a7a');mkDoor(cx,cz-3,1,'police');lm('Police Station',cx,cz+36,'#3b6fff');
  [-18,-6,6,18].forEach(o=>mkCar('own','police',cx+o,cz+12,0,0));mkPk('smg',cx-4,cz+24,1);mkPk('shotgun',cx+4,cz+24,1);for(let i=0;i<3;i++)mkPed('cop',cx+rnd(-12,12),cz+rnd(18,26),{x:cx,z:cz+22,r:12})},
'-2,0':(cx,cz)=>{bld(cx,cz-20,40,14,10,0xc9704a);bld(cx-22,cz-2,12,28,10,0xc9704a);add(box(28,.5,24,0x3f8f4a,cx+10,.3,cz+14),box(28,.55,.4,0xffffff,cx+10,.32,cz+2),box(28,.55,.4,0xffffff,cx+10,.32,cz+26));
  label('SCHOOL',cx,13,cz-20,'#b8860b');mkDoor(cx,cz-13,1,'school');lm('School',cx,cz+36,'#e67e22');mkCar('own','bus',cx+25,cz-18,0,0xf1c40f);mkCar('own','bus',cx+25,cz-6,0,0xf1c40f);mkCar('own','bike',cx+8,cz+4,1,0x2980b9);
  for(let i=0;i<4;i++)mkPed('staff',cx+rnd(-6,14),cz+rnd(5,25),{x:cx+5,z:cz+14,r:16})},
'2,-1':(cx,cz)=>{bld(cx,cz-12,36,24,18,0xf2f2f2);add(box(1.6,6,.3,0xdd3322,cx,9,cz+.2),box(6,1.6,.3,0xdd3322,cx,9,cz+.2));label('HOSPITAL',cx,21,cz-12,'#c0392b');mkDoor(cx,cz,1,'hospital');
  lm('Hospital',cx,cz+36,'#ff5577');if(orig())HOSP={x:cx,z:cz+36};mkCar('own','ambu',cx-10,cz+14,0,0);mkCar('own','ambu',cx+10,cz+14,0,0);for(let i=0;i<3;i++)mkPed('doc',cx+rnd(-10,10),cz+rnd(8,22),{x:cx,z:cz+16,r:14})},
'-1,1':(cx,cz)=>{bld(cx,cz-10,22,14,7,0x7a2a2a);label('GUN SHOP',cx,10,cz-10,'#7a2a2a');mkDoor(cx,cz-3,1,'gun');lm('Gun Shop',cx,cz+36,'#aaa');mkPed('shop',cx,cz+2,{x:cx,z:cz+3,r:4})},
'-1,-1':(cx,cz)=>{bld(cx,cz-14,34,22,9,0xd9822b);PR.push(bx(34,.4,4,0xc0392b,cx,4.4,cz-1),bx(.3,4.2,.3,0x555555,cx-16,2.2,cz+.8),bx(.3,4.2,.3,0x555555,cx+16,2.2,cz+.8));
  for(let i=0;i<4;i++){const tx=cx-12+i*8;PR.push([CY(.7,.7,.08,10),0xeeeeee,tx,1.1,cz+8],[CY(.08,.08,1.1,6),0x444444,tx,.55,cz+8],bx(.5,.5,.5,0x8b5a2b,tx-1.1,.6,cz+8),bx(.5,.5,.5,0x8b5a2b,tx+1.1,.6,cz+8))}
  label('RESTAURANT',cx,12.5,cz-14,'#a0301f');mkDoor(cx,cz-3,1,'restaurant');lm('Restaurant',cx,cz+36,'#3f3');mkCar('own','bike',cx+22,cz+10,.5,0xc0392b);for(let i=0;i<4;i++)mkPed('civ',cx+rnd(-12,12),cz+rnd(5,12),{x:cx,z:cz+8,r:12})},
'1,1':(cx,cz)=>{add(box(58,.4,58,0x3f8f4a,cx,.25,cz),box(18,.1,12,0x3a7bd5,cx,.5,cz-8));lm('City Park',cx,cz+36,'#4c4');
  for(let i=0;i<12;i++)tree(cx+rnd(-27,27),cz-12+rnd(-14,14));
  PR.push(bx(14,.15,14,0x555555,cx,.52,cz+14),bx(1,.05,6,0xffffff,cx-2.5,.62,cz+14),bx(1,.05,6,0xffffff,cx+2.5,.62,cz+14),bx(5,.05,1,0xffffff,cx,.62,cz+14));
  mkCar('own','heli',cx,cz+14,0,0x2a5d9f);mkCar('own','bike',cx+10,cz+6,.8,0x27ae60);lm('Helipad',cx,cz+36,'#6cf')},
'-3,-3':(cx,cz)=>{add(box(62,.15,62,0x6b7560,cx,.45,cz));for(const[fx,fz,fw,fd]of[[0,-30,60,.5],[0,30,60,.5],[-30,0,.5,60],[30,0,.5,60]])add(box(fw,3,fd,0x444444,cx+fx,1.9,cz+fz));
  bld(cx-15,cz-18,24,12,6,0x5a6b4a);label('MILITARY',cx-15,9,cz-18,'#3a4a2a');lm('Military Base',cx,cz+36,'#8a8');mkDoor(cx-15,cz-12,1,'barracks');for(let i=0;i<7;i++){const e=mkPed('gang',cx+rnd(-26,26),cz+rnd(-8,26),{x:cx,z:cz+6,r:30},'soldier');e.hostile=1}mkPk('rpg',cx,cz+18,1);mkCar('own','tank',cx+10,cz+6,0,0x4b5a32);mkCar('own','tank',cx-10,cz+10,0,0x4b5a32);mkCar('own','heli',cx+18,cz-16,0,0x4b5a32)}};
SP['-1,0']=(cx,cz)=>{add(box(62,.12,62,0x4a4d55,cx,.46,cz));PR.push(bx(34,.6,18,0xdd2222,cx,5.5,cz+8),bx(.6,5,.6,0xcccccc,cx-14,2.9,cz+2),bx(.6,5,.6,0xcccccc,cx+14,2.9,cz+2),bx(.6,5,.6,0xcccccc,cx-14,2.9,cz+14),bx(.6,5,.6,0xcccccc,cx+14,2.9,cz+14));
  bld(cx,cz-18,24,12,5,0xe0d8c0,2);label('GAS',cx,8,cz-18,'#c0392b');mkDoor(cx,cz-12,1,'store');lm('Gas Station',cx,cz+36,'#fa0');
  for(let i=0;i<4;i++){const px=cx-9+i*6;PR.push(bx(.9,1.4,.7,0x2a6fd0,px,1.15,cz+8));CK.kiosks.push({x:px,z:cz+8,r:5.5,veh:1,label:'FUEL',need:()=>drv&&drv.fuel!==undefined&&drv.fuel<99,fn:refuel})}
  mkCar('own','sedan',cx-9,cz+15,Math.PI/2,pick(colors))};
SP['3,-3']=(cx,cz)=>{add(box(62,.1,62,0x3a3c41,cx,.45,cz));bld(cx,cz-8,54,34,13,0xd8d0e8,1);label('MALL',cx,16,cz-8,'#6a3fa0');mkDoor(cx,cz+9,1,'mall');lm('Shopping Mall',cx,cz+36,'#e0f');
  for(let i=0;i<8;i++)mkCar('own',pick(['sedan','suv','sports','muscle']),cx-24+i*7,cz+22,0,pick(colors));for(let i=0;i<4;i++)mkPed('civ',cx+rnd(-14,14),cz+rnd(12,18),{x:cx,z:cz+14,r:14})};
const SPT={gas:SP['-1,0'],mall:SP['3,-3'],police:SP['0,0'],school:SP['-2,0'],hospital:SP['2,-1'],gun:SP['-1,1'],restaurant:SP['-1,-1'],park:SP['1,1'],military:SP['-3,-3']};
function procSpecial(i,j){const r=seeded((hash2(i,j)^0x9e3779b9)>>>0)();return r<.015?SPT.police:r<.03?SPT.hospital:r<.06?SPT.school:r<.11?SPT.restaurant:r<.13?SPT.gun:r<.19?SPT.park:r<.21?SPT.military:r<.27?SPT.gas:r<.29?SPT.mall:null}
// Tokyo block layouts (real building footprints from the Tokyo map model, extruded with baked facades)
function tkBlock(cx,cz){if(Math.random()<.09){add(box(60,.5,60,0x3f8f4a,cx,.3,cz));for(let t=0;t<10;t++)tree(cx+rnd(-25,25),cz+rnd(-25,25));return}
  const P=pick(CITYD.tk),rot=Math.random()*4|0,mx=Math.random()<.5?-1:1,ux=uval(cx,cz),k=1+Math.max(0,ux-.5),list=[];
  for(const poly of P){const pts=poly.map(q=>{let x=q[0]*mx,z=q[1];for(let r=0;r<rot;r++){const t=x;x=-z;z=t}return[cx+x,cz+z]});
    let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,ar=0,mxc=0,mzc=0;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];ar+=a[0]*b[1]-b[0]*a[1];x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[1]);z1=Math.max(z1,a[1]);mxc+=a[0];mzc+=a[1]}
    ar=Math.abs(ar)/2;mxc/=pts.length;mzc/=pts.length;let h=(rnd(9,22)+Math.sqrt(ar)*rnd(.3,1.3))*k*(1+Math.max(0,ux-1)*1.2);if(Math.random()<.07*k)h=rnd(55,118);h=Math.min(h,125);
    const cls=h<18?0:h<40?1:2;let pool=CITYD.pf.filter(q=>q.c===cls);if(pool.length<3)pool=CITYD.pf;const p=pick(pool);
    PF.push({poly:pts,mc:[mxc,mzc],h,p,tint:[rnd(.9,1.08),rnd(.9,1.08),rnd(.9,1.08)],ou:Math.random(),ov:Math.random(),tiers:[{x:mxc,z:mzc}]});
    CK.boxes.push({x0,x1,z0,z1,h});list.push({x0,x1,z0,z1,h,mxc,mzc})}
  list.sort((a,b)=>b.z1-a.z1);const fr=list[0],bk=list[list.length-1],big=list.slice().sort((a,b)=>(b.x1-b.x0)*(b.z1-b.z0)-(a.x1-a.x0)*(a.z1-a.z0));
  if(fr&&Math.random()<.7)mkDoor(fr.mxc,fr.z1,1,fr.h>35?'office':pick(['store','office','store']));if(bk&&bk!==fr&&Math.random()<.7)mkDoor(bk.mxc,bk.z0,-1,bk.h>35?'office':pick(['store','office','store']));
  for(let i=0;i<Math.min(3,big.length);i++){const b=big[i];if(b.h>=12&&Math.random()<.8)bldSigns(b.mxc,b.mzc,b.x1-b.x0,b.z1-b.z0,b.h,0)}
  for(let i=0;i<3;i++){const sd=Math.random()<.5?-1:1;tree(Math.random()<.5?cx+sd*29.5:cx+rnd(-25,25),Math.random()<.5?cz+sd*29.5:cz+rnd(-25,25))}}
function downtown(cx,cz){if(pfOK()&&CITYD.tk){tkBlock(cx,cz);return}for(const ox of[-15,15])for(const oz of[-15,15]){const x=cx+ox,z=cz+oz;
  if(Math.random()<.15){add(box(26,.5,26,0x3f8f4a,x,.3,z));for(let t=0;t<3;t++)tree(x+rnd(-9,9),z+rnd(-9,9));continue}
  const w=rnd(18,26),d=rnd(18,26),k=1+Math.max(0,uval(cx,cz)-.5),h=rnd(14,45)*k*(1+Math.max(0,uval(cx,cz)-1)*1.5);let pb=null;if(pfOK())pb=pbld(x,z,w,d,h*1.05);else{if(h>42){const h1=h*rnd(.5,.66);bld(x,z,w,d,h1);bld(x+rnd(-1.5,1.5),z+rnd(-1.5,1.5),w*rnd(.62,.8),d*rnd(.62,.8),h-h1,undefined,undefined,h1)}else bld(x,z,w,d,h);
  if(h>30)PR.push([BG,0x888888,x+rnd(-5,5),h+1.2,z+rnd(-5,5),3,1.5,3]);if(h>38)PR.push([BG,0x666b75,x,h+.4+h*.125,z,w*.6,h*.25,d*.6])}
  if(Math.random()<.6){const sg=oz>0?1:-1;mkDoor(x,pb?(sg>0?pb.z1:pb.z0):z+sg*d/2,sg,(pb?pb.h:h)>35?'office':pick(['store','office','store']))}}
     for(let i=0;i<3;i++){const sd=Math.random()<.5?-1:1;tree(Math.random()<.5?cx+sd*29.5:cx+rnd(-25,25),Math.random()<.5?cz+sd*29.5:cz+rnd(-25,25))}}
function suburb(cx,cz){for(const ox of[-19,0,19])for(const oz of[-15,15]){const x=cx+ox,z=cz+oz,w=13,d=11,h=rnd(5,7),sg=oz>0?1:-1;
  PR.push(bx(17,.12,25,0x5aa04a,x,.46,z));if(pfOK()){const pb=pbld(x,z,w+3,d+3,rnd(9,17));mkDoor(x,sg>0?pb.z1:pb.z0,sg,'home')}else{bld(x,z,w,d,h,pick([0xe8d8c0,0xcfe0d0,0xd8d0e8,0xf0e0c8]),pick([1,2]));
  PR.push([ROOF,pick([0x8a3b2a,0x555a66,0x6b4a2b]),x,h+.4+1.7,z,w/7.92,1.3,d/7.92]);mkDoor(x,z+sg*d/2,sg,'home')}if(Math.random()<.6)tree(x+rnd(-6,6),z-sg*9)}}
function genBlock(i,j,cx,cz){addPad(cx,cz);const sp=SP[i+','+j]||(i>=-4&&i<4&&j>=-4&&j<4?null:procSpecial(i,j));if(sp){sp(cx,cz);return}if(uval(cx,cz)<1)suburb(cx,cz);else downtown(cx,cz)}
const FG=(()=>{const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);return g})();
   function genRoads(ci,cj){for(let a=0;a<4;a++)for(let b=0;b<4;b++){const x=(ci*4+a)*P,z=(cj*4+b)*P,h2=P/2;
  if(!(isUrb(x+h2,z+h2)||isUrb(x-h2,z+h2)||isUrb(x+h2,z-h2)||isUrb(x-h2,z-h2)))continue;
  for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])for(let k=-3;k<=3;k++){const t=k*1.9;PR.push(dx?[FG,0xe8e8e8,x+dx*9.5,.09,z+t,2.4,1,.9]:[FG,0xe8e8e8,x+t,.09,z+dz*9.5,.9,1,2.4])}
  for(const[sx,sz]of[[1,-1],[-1,1]]){const px=x+sx*8,pz=z+sz*8;LP.push([BG,0xffffff,px-sx*2,7.15,pz,.7,.15,.35]);PR.push([POLE,0x555555,px,3.9,pz],[BG,0x555555,px-sx,7.3,pz,2,.12,.12],[BG,0x1b1b1b,px-sx*2,6.2,pz,.3,.9,.3],[BG,0xff3030,px-sx*2,6.5,pz+.16,.12,.12,.04],[BG,0xffc030,px-sx*2,6.2,pz+.16,.12,.12,.04],[BG,0x30ff60,px-sx*2,5.9,pz+.16,.12,.12,.04],[CY(.25,.25,.7,8),0x2f4f3f,px+sx*.8,.75,pz])}
  const ex=isUrb(x+h2,z+h2)||isUrb(x+h2,z-h2),ez=isUrb(x+h2,z+h2)||isUrb(x-h2,z+h2);
  for(let d=10;d<P-10;d+=9){if(ex)PR.push([FG,0xe8c53a,x+d+2,.07,z,4,1,.35]);if(ez)PR.push([FG,0xe8c53a,x,.07,z+d+2,.35,1,4])}}}
function terrainChunk(ci,cj){const x0=ci*CHS,z0=cj*CHS,g=new THREE.PlaneGeometry(CHS,CHS,38,38);g.rotateX(-Math.PI/2);g.translate(x0+CHS/2,0,z0+CHS/2);
  const pa=g.attributes.position,n=pa.count,nr=new Float32Array(n*3),col=new Float32Array(n*3),c=new THREE.Color(),c2=new THREE.Color();
  const HG=new Float32Array(41*41),ST=CHS/38;for(let b=0;b<41;b++)for(let a=0;a<41;a++)HG[b*41+a]=gh(x0+(a-1)*ST,z0+(b-1)*ST);
  for(let i=0;i<n;i++){const x=pa.getX(i),z=pa.getZ(i),ia=Math.round((x-x0)/ST)+1,ib=Math.round((z-z0)/ST)+1,h=HG[ib*41+ia];pa.setY(i,h);
    const dx=(HG[ib*41+ia+1]-HG[ib*41+ia-1])/(2*ST),dz=(HG[(ib+1)*41+ia]-HG[(ib-1)*41+ia])/(2*ST),il=1/Math.hypot(dx,1,dz);nr[i*3]=-dx*il;nr[i*3+1]=il;nr[i*3+2]=-dz*il;
    const us=ss(.15,.35,uval(x,z)),mo=nz(x,z,.002,2.2),n1=Math.sin(x*.11)*Math.cos(z*.13)*.5+.5;
    if(h<-.6)c.setHex(0x8a7a55);else if(h<1.6&&us<.95)c.setHex(0xd9c48f);else if(il<.8)c.setHex(0x77736d).lerp(c2.setHex(0x5e5a55),n1);else if(h>85)c.setHex(0xeef1f5);else if(h>50)c.setHex(0x77736d).lerp(c2.setHex(0x8a857e),n1);
    else if(mo>.15&&us<.95)c.setHex(0xc9a56a).lerp(c2.setHex(0xb88a52),n1);else if(h<22){const fm=nz(x,z,.0025,4.4);if(fm>.1)c.setHex(0x3a7233).lerp(c2.setHex(0x4a8a3c),n1);else if(fm<-.25&&h<12&&us<.9)c.setHex(((x/34|0)+(z/34|0))%2?0xb8a64a:0x7aa53a).lerp(c2.setHex(0x6a9a35),n1*.3);else c.setHex(0x4f8f3f).lerp(c2.setHex(0x6aa84f),n1)}else c.setHex(0x5f7a40).lerp(c2.setHex(0x7d7048),n1);
    const v=.92+Math.random()*.16;col[i*3]=c.r*v;col[i*3+1]=c.g*v;col[i*3+2]=c.b*v}
  g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const m=new THREE.Mesh(g,TERM);m.receiveShadow=true;m.userData.own=1;add(m);
  const fmc=nz(x0+CHS/2,z0+CHS/2,.0025,4.4),NA=fmc>.1?340:100;let tcnt=0;
  for(let t=0;t<NA&&tcnt<170;t++){const x=x0+Math.random()*CHS,z=z0+Math.random()*CHS;if(uval(x,z)>.3||inAirport(x,z))continue;const h=gh(x,z);if(h<2||h>75||gh(x+4,z)-h>3||gh(x,z+4)-h>3)continue;const mo=nz(x,z,.002,2.2),fm=nz(x,z,.0025,4.4),q=rnd(.8,1.8);tcnt++;
    if(mo>.15&&h<50){if(Math.random()<.55)PRT.push([CY(.25,.3,2.4*q,6),0x3a7a3a,x,h+1.2*q,z],bx(.18,.7,.18,0x3a7a3a,x+.4,h+1.5*q,z));else PRT.push([ICO0,0x8a7a6a,x,h+.4,z,rnd(.8,2.2),rnd(.5,1.2),rnd(.8,2.2)])}
    else if(h>32){PRT.push([TRK,0x5a3f27,x,h+1.5*q,z,q*.8,q,q*.8]);pine(x,h+4*q,z,q*1.05,0xa8c898)}
    else if(fm>.1){const r=Math.random();
      if(r<.25){PRT.push([TRK,0xe8e4d8,x,h+2*q,z,q*.7,q*1.1,q*.7]);crown(x,h+5.5*q,z,q*.85,0xc8e08a)}
      else if(r<.5){PRT.push([TRK,0x5a3f27,x,h+1.6*q,z,q*.8,q,q*.8]);pine(x,h+4*q,z,q*1.05,0xa0c490)}
      else if(r<.8){PRT.push([TRK,0x6b4a2b,x,h+2.2*q,z,q*1.1,q*1.2,q*1.1]);crown(x,h+6*q,z,q*1.15,pick([0x8fbf6a,0x9ccb74,0x80b562]))}
      else PRT.push([ICO0,0x3f7a2f,x,h+.5,z,rnd(.8,1.4),rnd(.5,.9),rnd(.8,1.4)])}
    else{PRT.push([TRK,0x6b4a2b,x,h+1.9*q,z,q,q,q]);crown(x,h+5.4*q,z,q*1.05,pick([0x8fbf6a,0x9ccb74,0x7fb560]))}
    if(Math.random()<.15)PRT.push(bx(.25,.25,.25,pick([0xe74c3c,0xf1c40f,0xffffff,0x9b59b6]),x+rnd(-2,2),h+.15,z+rnd(-2,2)))}
  if(fmc>.1&&Math.random()<.4){const cx=x0+rnd(30,CHS-30),cz=z0+rnd(30,CHS-30),ch=gh(cx,cz);if(uval(cx,cz)<.2&&ch>2&&ch<30)PRT.push([ROOF,0xe67e22,cx,ch+1.2,cz,.5,.8,.5],[ROOF,0x27ae60,cx+4,ch+1.2,cz+1,.5,.8,.5],[CY(.5,.6,.3,6),0x444444,cx+2,ch+.15,cz-3],bx(.15,.5,.15,0x5a3f27,cx+2,ch+.4,cz-3))}
  if(Math.random()<.12){const x=x0+rnd(40,CHS-40),z=z0+rnd(40,CHS-40),h=gh(x,z);if(uval(x,z)<.2&&h>3&&h<30&&Math.abs(gh(x+8,z)-h)<1.5&&Math.abs(gh(x,z+8)-h)<1.5){PRT.push(bx(8,3.2,6,0xc9a97a,x,h+1.6,z),[ROOF,0x8a3b2a,x,h+4.4,z,1,1,.8]);CK.boxes.push({x0:x-4,x1:x+4,z0:z-3,z1:z+3,h:h+5})}}}
function refuel(){const c=drv;if(!c||c.fuel===undefined)return;const need=100-c.fuel,cost=Math.ceil(need*.5);if(need<1){toast('Tank is full',1);return}if(money<cost){toast('You need $'+cost,1.5);return}money-=cost;c.fuel=100;toast('Refueled (-$'+cost+')',2)}
const fmtD=d=>d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km';
function findPOIs(q){if(PLANET)return[];const src=INT?INT.ret:p,out=[],nm=new Map([[SPT.police,'Police Station'],[SPT.hospital,'Hospital'],[SPT.school,'School'],[SPT.restaurant,'Restaurant'],[SPT.gun,'Gun Shop'],[SPT.park,'City Park'],[SPT.military,'Military Base'],[SPT.gas,'Gas Station'],[SPT.mall,'Shopping Mall']]),ci=Math.floor(src.x/P),cj=Math.floor(src.z/P),R_=34;
  for(let i=ci-R_;i<=ci+R_;i++)for(let j=cj-R_;j<=cj+R_;j++){const cx=(i+.5)*P,cz=(j+.5)*P;if(uval(cx,cz)<=.45)continue;const sp=SP[i+','+j]||(i>=-4&&i<4&&j>=-4&&j<4?null:procSpecial(i,j));if(sp&&nm.has(sp))out.push({n:nm.get(sp),x:cx,z:cz+30})}
  for(const a of AIRP)out.push({n:'Airport',x:a.x-90,z:a.z+100});for(const t_ of PORTS)out.push({n:'Port',x:t_.x,z:t_.z});for(const a of A51)out.push({n:'Area 51',x:a.x,z:a.z});
  for(const[k,h]of HOUSES)if(h.o===PID){const a=k.split(',');out.push({n:'My house',x:+a[0],z:+a[1]})}
  q=(q||'').toLowerCase().trim();const res=out.filter(o=>!q||o.n.toLowerCase().includes(q)).map(o=>(o.d=Math.hypot(o.x-src.x,o.z-src.z),o)).sort((a,b)=>a.d-b.d);
  if(q)return res.slice(0,8);const seen={},keep=[];for(const o of res){seen[o.n]=(seen[o.n]||0)+1;if(seen[o.n]<=2)keep.push(o)}return keep.slice(0,12)}
function phoneRender(){const el=$('phList');el.innerHTML='';const res=findPOIs($('phQ').value);if(!res.length)el.innerHTML='<p>Nothing found nearby.</p>';
  for(const o of res){const b=document.createElement('button');b.innerHTML='<b>'+o.n+'</b><span>'+fmtD(o.d)+'</span>';b.onclick=()=>{WP={x:o.x,z:o.z};toast('GPS set: '+o.n+' — '+fmtD(o.d),2.5);closePhone()};el.appendChild(b)}
  $('phNote').textContent=SAVE.codeKnown?'Notes: vault code '+SAVE.vault:'';{const h=Math.floor(ENV.t),m=Math.floor((ENV.t-h)*60);$('phTime').textContent=(h<10?'0':'')+h+':'+(m<10?'0':'')+m}}
function openPhone(){if(state!=='play')return;state='phone';$('phQ').value='';show('phone');phoneRender()}
function closePhone(){hide();state='play'}
function nearKiosk(veh){const ck=CHK.get(ckey(Math.floor(p.x/CHS),Math.floor(p.z/CHS)));if(ck)for(const k of ck.kiosks)if(!!k.veh===!!veh&&Math.hypot(k.x-p.x,k.z-p.z)<k.r)return k;return null}
const ROCKETS=[],UFOS=[],PORTS=[];
function makeUFO(){const g=new THREE.Group(),m1=PBM({color:0x9aa3ad,shininess:120,specular:0xffffff,envMap:SKYCUBE,reflectivity:.6});
  const disc=new THREE.Mesh(SPH(1,24,12),m1);disc.scale.set(7,1.2,7);g.add(disc);const dome=new THREE.Mesh(SPH(1,16,10),PBM({color:0x66ffe0,transparent:true,opacity:.6,shininess:150}));dome.scale.set(2.6,1.8,2.6);dome.position.y=.9;g.add(dome);
  for(let i=0;i<10;i++){const a=i/10*TAU,l=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:i%2?0xffee66:0x66ffcc}));l.scale.set(.4,.2,.4);l.position.set(Math.cos(a)*6.4,-.3,Math.sin(a)*6.4);g.add(l)}
  const beam=new THREE.Mesh(CY(.4,3.2,8,16),new THREE.MeshBasicMaterial({color:0x88ffcc,transparent:true,opacity:.18,depthWrite:false,blending:THREE.AdditiveBlending}));beam.position.y=-4.3;g.add(beam);return g}
function makeRocket(){const g=new THREE.Group(),w=PBM({color:0xf2f2f2,shininess:60}),r=PBM({color:0xcc2a2a,shininess:60}),k=PBL({color:0x333333});
  const body=new THREE.Mesh(CY(2,2,20,20),w);body.position.y=11.5;g.add(body);const band=new THREE.Mesh(CY(2.03,2.03,3,20),r);band.position.y=8;g.add(band);const nose=new THREE.Mesh(CY(0,2,6,20),r);nose.position.y=24.5;g.add(nose);
  for(let i=0;i<4;i++){const a=i*Math.PI/2,f=new THREE.Mesh(BG,r);f.scale.set(.3,6,3);f.position.set(Math.cos(a)*2.6,4.2,Math.sin(a)*2.6);f.rotation.y=-a;g.add(f)}
  const noz=new THREE.Mesh(CY(1.1,1.7,2,14),k);noz.position.y=.5;g.add(noz);const win=new THREE.Mesh(SPH(.7,12,8),PBM({color:0x66b8ff,shininess:140}));win.position.set(0,16,1.85);g.add(win);return g}
function genA51(){for(const a of A51){if(Math.abs(a.x-(CK.ci+.5)*CHS)>CHS*1.3||Math.abs(a.z-(CK.cj+.5)*CHS)>CHS*1.3)continue;const y=a.h0,R_=250;
  for(let sx=-240;sx<240;sx+=40)for(let sz=-240;sz<240;sz+=40){const cx=a.x+sx+20,cz=a.z+sz+20;if(inCk(cx,cz))gq(cx,cz,40,40,y+.05)}
  for(let k=-R_;k<R_;k+=20){const c=k+10;
    for(const[fx,fz,hor]of[[a.x+c,a.z-R_,1],[a.x+c,a.z+R_,1],[a.x-R_,a.z+c,0],[a.x+R_,a.z+c,0]]){if(hor&&fz>a.z&&Math.abs(c)<14)continue;if(!inCk(fx,fz))continue;PR.push(hor?bx(20,3,.4,0x6a6f75,fx,y+1.5,fz):bx(.4,3,20,0x6a6f75,fx,y+1.5,fz),hor?bx(20,.15,.7,0x333333,fx,y+3.1,fz):bx(.7,.15,20,0x333333,fx,y+3.1,fz));
      CK.boxes.push(hor?{x0:fx-10,x1:fx+10,z0:fz-.4,z1:fz+.4,h:y+3}:{x0:fx-.4,x1:fx+.4,z0:fz-10,z1:fz+10,h:y+3})}}
  if(inCk(a.x,a.z+R_))label('AREA 51 — RESTRICTED',a.x,y+9,a.z+R_,'#b01010');
  if(inCk(a.x-20,a.z+R_-8))bld(a.x-20,a.z+R_-8,7,7,4,0x6b7280,2,y);if(inCk(a.x+20,a.z+R_-8))bld(a.x+20,a.z+R_-8,7,7,4,0x6b7280,2,y);
  if(inCk(a.x-120,a.z-60)){const u=makeUFO();u.position.set(a.x-120,y+9,a.z-60);add(u);UFOS.push({m:u,y0:y+9,ck:CK});PR.push(bx(72,1.2,52,0x8b95a1,a.x-120,y+19,a.z-60),bx(1.4,19,1.4,0x777f89,a.x-154,y+9.5,a.z-82),bx(1.4,19,1.4,0x777f89,a.x-86,y+9.5,a.z-82),bx(1.4,19,1.4,0x777f89,a.x-154,y+9.5,a.z-38),bx(1.4,19,1.4,0x777f89,a.x-86,y+9.5,a.z-38));label('HANGAR 18',a.x-120,y+22,a.z-34,'#33414f')}
  if(inCk(a.x+100,a.z-120)){bld(a.x+100,a.z-120,40,30,10,0xdfe6ec,2,y);mkDoor(a.x+100,a.z-105,1,'lab',y);label('RESEARCH',a.x+100,y+13,a.z-120,'#1f5f9f')}
  if(inCk(a.x-120,a.z+90))bld(a.x-120,a.z+90,50,24,6,0x5a6b4a,2,y);
  if(inCk(a.x+110,a.z+40)){PR.push(bx(1.2,14,1.2,0x999999,a.x+110,y+7,a.z+40),[CY(7,.6,2.4,16),0xcccccc,a.x+110,y+15,a.z+40],bx(.5,5,.5,0x999999,a.x+110,y+18,a.z+40))}
  const px=a.x+120,pz=a.z+120;if(inCk(px,pz)){PR.push([CY(20,20,.5,28),0x77797d,px,y+.3,pz]);for(const[dx,dz]of[[7,7],[7,-7],[-7,7],[-7,-7]])PR.push(bx(.9,34,.9,0x886644,px+dx*1.3,y+17,pz+dz*1.3));for(let k=0;k<5;k++)PR.push(bx(14,.5,.5,0x886644,px,y+4+k*7,pz+9),bx(14,.5,.5,0x886644,px,y+4+k*7,pz-9));
    const r=makeRocket();r.position.set(px,y+.5,pz);add(r);ROCKETS.push({m:r,y0:y+.5,x:px,z:pz,ck:CK});label('LAUNCH COMPLEX',px,y+40,pz-22,'#6a3fa0');CK.kiosks.push({x:px-15,z:pz,r:9,veh:0,label:'ROCKET',fn:openLaunch})}
  if(inCk(a.x+50,a.z+150))mkCar('own','heli',a.x+50,a.z+150,0,0x4b5a32);if(inCk(a.x-60,a.z+150)){mkCar('own','suv',a.x-60,a.z+150,Math.PI/2,0x4b5a32);mkCar('own','suv',a.x-60,a.z+160,Math.PI/2,0x4b5a32)}
  for(let i=0;i<9;i++){const gx=a.x+rnd(-200,200),gz=a.z+rnd(-200,200);if(inCk(gx,gz)){const e=mkPed('gang',gx,gz,{x:gx,z:gz,r:35},'soldier');e.hostile=1}}}}

const inAirport=(x,z)=>{for(const a of FLAT)if(Math.abs(x-a.x)<a.hw+30&&Math.abs(z-a.z)<a.hd+30)return true;return false};
function findSites(){const cand=[];
  for(let x=-12000;x<=12000;x+=600)for(let z=-12000;z<=12000;z+=600){if(uval(x,z)>-.05||Math.hypot(x,z)<1200)continue;const h=ghBase(x,z);if(h<2||h>22)continue;let mn=1e9,mx=-1e9,uc=-9;
    for(const[dx,dz]of[[-230,-140],[230,-140],[-230,140],[230,140],[0,0]]){const q=ghBase(x+dx,z+dz);mn=Math.min(mn,q);mx=Math.max(mx,q);uc=Math.max(uc,uval(x+dx,z+dz))}if(mx-mn<18&&mn>1&&uc<.25)cand.push({x,z,h0:h,d:Math.hypot(x,z)})}
  cand.sort((a,b)=>a.d-b.d);for(const c of cand){if(AIRP.length>=8)break;if(AIRP.every(a=>Math.hypot(a.x-c.x,a.z-c.z)>2500))AIRP.push({x:c.x,z:c.z,h0:c.h0,hw:230,hd:140})}
  const pc=[];for(let x=-12000;x<=12000;x+=300)for(let z=-12000;z<=12000;z+=300){const h=ghBase(x,z);if(h<.6||h>2.6||uval(x,z)>0)continue;for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){if(ghBase(x+dx*70,z+dz*70)<-3&&ghBase(x+dx*12,z+dz*12)>-.9){pc.push({x,z,dx,dz,d:Math.hypot(x,z)});break}}}
  pc.sort((a,b)=>a.d-b.d);for(const c of pc){if(PORTS.length>=6)break;if(PORTS.every(a=>Math.hypot(a.x-c.x,a.z-c.z)>2500)&&!AIRP.some(a=>Math.hypot(a.x-c.x,a.z-c.z)<700))PORTS.push(c)}}
function findA51(){for(const needDesert of[true,false]){const cand=[];
  for(let x=-14000;x<=14000;x+=700)for(let z=-14000;z<=14000;z+=700){if(uval(x,z)>-.1||Math.hypot(x,z)<2500)continue;const h=ghBase(x,z);if(h<3||h>18)continue;if(needDesert&&nz(x,z,.002,2.2)<=.15)continue;
    let mn=1e9,mx=-1e9,uc=-9;for(const[dx,dz]of[[-270,-270],[270,-270],[-270,270],[270,270],[0,0]]){const q=ghBase(x+dx,z+dz);mn=Math.min(mn,q);mx=Math.max(mx,q);uc=Math.max(uc,uval(x+dx,z+dz))}
    if(mx-mn<22&&mn>1&&uc<.2&&AIRP.every(a=>Math.hypot(a.x-x,a.z-z)>900))cand.push({x,z,h0:h,d:Math.hypot(x,z)})}
  cand.sort((a,b)=>a.d-b.d);if(cand[0]){A51.push({x:cand[0].x,z:cand[0].z,h0:cand[0].h0,hw:270,hd:270,kind:'a51'});return}}}
findSites();findA51();FLAT=[...AIRP,...A51];
if(AIRP[0])LM.push({n:'Airport',x:AIRP[0].x-60,z:AIRP[0].z+60,c:'#9cf'});if(PORTS[0])LM.push({n:'Port',x:PORTS[0].x,z:PORTS[0].z,c:'#39f'});
const inCk=(x,z)=>Math.floor(x/CHS)===CK.ci&&Math.floor(z/CHS)===CK.cj;
function gq(cx,cz,w,d,y){const q=new THREE.PlaneGeometry(w,d);q.rotateX(-Math.PI/2);const u2=q.attributes.uv,b=[];for(let i=0;i<4;i++){u2.setXY(i,u2.getX(i)*w/8,u2.getY(i)*d/8);b.push(1,1,1)}q.setAttribute('color',new THREE.Float32BufferAttribute(b,3));q.translate(cx,y,cz);GRD.push(q)}
function buyBoat(pt){pay(1500,'Bought a boat — it is at the dock',()=>{mkCar('own','boat',pt.x+pt.dx*28-pt.dz*7,pt.z+pt.dz*28+pt.dx*7,Math.atan2(pt.dx,pt.dz),pick(colors))})}
function buyPlane(a){pay(8000,'Bought a plane — it is on the runway',()=>{mkCar('own','plane',a.x-170,a.z,Math.PI/2,pick([0xe74c3c,0x2980b9,0xf1c40f,0xecf0f1]))})}
function genSites(){genA51();
  for(const a of AIRP){if(Math.abs(a.x-(CK.ci+.5)*CHS)>CHS*1.2||Math.abs(a.z-(CK.cj+.5)*CHS)>CHS*1.2)continue;const y=a.h0;
    for(let sx=-200;sx<200;sx+=40){const cx=a.x+sx+20;if(inCk(cx,a.z)){gq(cx,a.z,40,32,y+.05);PR.push(bx(14,.05,1,0xffffff,cx,y+.1,a.z))}if(inCk(cx,a.z+60))gq(cx,a.z+60,40,88,y+.05)}
    if(inCk(a.x-90,a.z+118)){bld(a.x-90,a.z+118,70,26,11,0xdfe6ee,2,y);mkDoor(a.x-90,a.z+105,-1,'airport',y);label('AIRPORT',a.x-90,y+14,a.z+118,'#1f5f9f')}
    if(inCk(a.x+90,a.z+118))bld(a.x+90,a.z+118,12,12,30,0xcfcfcf,2,y);
    if(inCk(a.x+40,a.z+118))bld(a.x+40,a.z+118,40,26,12,0x9aa6b4,2,y);
    if(inCk(a.x-170,a.z))mkCar('own','plane',a.x-170,a.z,Math.PI/2,0xe74c3c);
    if(inCk(a.x-30,a.z+50))mkCar('own','plane',a.x-30,a.z+50,Math.PI/2,0xecf0f1);
    if(inCk(a.x+60,a.z+50))mkCar('own','heli',a.x+60,a.z+50,0,0xecf0f1);
    if(inCk(a.x-60,a.z+75))CK.kiosks.push({x:a.x-60,z:a.z+75,r:6,veh:0,label:'PLANE $8000',fn:()=>buyPlane(a)})}
  for(const pt of PORTS){if(Math.abs(pt.x-(CK.ci+.5)*CHS)>CHS*1.2||Math.abs(pt.z-(CK.cj+.5)*CHS)>CHS*1.2)continue;
    for(let k=0;k<7;k++){const px=pt.x+pt.dx*(k*10+5),pz=pt.z+pt.dz*(k*10+5);if(inCk(px,pz))PR.push(pt.dx?bx(10,.5,8,0x8a6a45,px,0,pz):bx(8,.5,10,0x8a6a45,px,0,pz))}
    const wx=pt.x-pt.dx*30,wz=pt.z-pt.dz*30;if(inCk(wx,wz)){bld(wx,wz,22,16,8,0x8a8a92,2,Math.max(0,gh(wx,wz)));label('PORT',wx,12+Math.max(0,gh(wx,wz)),wz,'#1f6f9f')}
    for(let k=0;k<3;k++){const bxp=pt.x+pt.dx*(35+k*15)-pt.dz*7.5*(k%2?1:-1),bzp=pt.z+pt.dz*(35+k*15)+pt.dx*7.5*(k%2?1:-1);if(inCk(bxp,bzp))mkCar('own','boat',bxp,bzp,Math.atan2(pt.dx,pt.dz),pick(colors))}
    if(inCk(pt.x+pt.dx*6,pt.z+pt.dz*6))CK.kiosks.push({x:pt.x+pt.dx*6,z:pt.z+pt.dz*6,r:5,veh:0,label:'BOAT $1500',fn:()=>buyBoat(pt)})}}
const PLANETS={
 moon:{n:'Moon',g:3.3,price:500,ground:[0x9a9a9e,0x6e6e74],amp:5,crater:.55,sky:[0x000000,0x05060a],sun:0xffffff,si:1.5,rock:0x777777},
 mars:{n:'Mars',g:7.5,price:900,ground:[0xb4552e,0x8a3c20],amp:14,crater:.3,sky:[0x3a1a12,0xd08060],sun:0xffd2b0,si:1.1,rock:0x7a3a24},
 venus:{n:'Venus',g:17,price:1200,ground:[0xd6a14a,0xa8742a],amp:10,crater:.12,sky:[0x8a5a1a,0xf0c070],sun:0xffe0a0,si:.8,rock:0x8a6a30,haze:1},
 cryo:{n:'Cryo',g:9,price:1500,ground:[0xe8f2ff,0xaac8e8],amp:20,crater:.2,sky:[0x1a3a6a,0xb8d8ff],sun:0xe0f0ff,si:1,rock:0xbcd4ee,crystal:0x8fd8ff},
 xeno:{n:'Xeno',g:8,price:2500,ground:[0x4a2a6a,0x2a8a6a],amp:18,crater:.15,sky:[0x1a0a3a,0x8a3aaa],sun:0xffa8ff,si:1,rock:0x6a3a8a,crystal:0x58ffb0}};
function planetH(x,z){const P_=PLANET,fl=ss(40,75,Math.hypot(x-10,z-10));let h=(nz(x,z,.006,1.3)*.6+nz(x,z,.017,4.1)*.25+nz(x,z,.04,8.8)*.1)*P_.amp;
  const cs=90,gx=Math.floor(x/cs),gz=Math.floor(z/cs);
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const hh=hash2(gx+a,gz+b);if((hh&255)/255>P_.crater)continue;const cx=(gx+a+.2+.6*((hh>>>8)&255)/255)*cs,cz=(gz+b+.2+.6*((hh>>>16)&255)/255)*cs,r=16+((hh>>>24)&31),d=Math.hypot(x-cx,z-cz)/r;if(d<1)h-=(1-d*d)*r*.26;else if(d<1.4)h+=Math.exp(-Math.pow((d-1.05)*5,2))*r*.07}
  return h*fl}
function planetChunk(ci,cj){const x0=ci*CHS,z0=cj*CHS,P_=PLANET,g=new THREE.PlaneGeometry(CHS,CHS,38,38);g.rotateX(-Math.PI/2);g.translate(x0+CHS/2,0,z0+CHS/2);
  const pa=g.attributes.position,n=pa.count,nr=new Float32Array(n*3),col=new Float32Array(n*3),c1=new THREE.Color(P_.ground[0]),c2=new THREE.Color(P_.ground[1]),c=new THREE.Color();
  for(let i=0;i<n;i++){const x=pa.getX(i),z=pa.getZ(i),h=planetH(x,z);pa.setY(i,h);const dx=(planetH(x+2,z)-planetH(x-2,z))/4,dz=(planetH(x,z+2)-planetH(x,z-2))/4,il=1/Math.hypot(dx,1,dz);nr[i*3]=-dx*il;nr[i*3+1]=il;nr[i*3+2]=-dz*il;
    const k=clamp(.5+nz(x,z,.03,6.1)*.6+(h<-1?.25:0),0,1);c.copy(c1).lerp(c2,k);const v=(.85+il*.15)*(.93+Math.random()*.14);col[i*3]=c.r*v;col[i*3+1]=c.g*v;col[i*3+2]=c.b*v}
  g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(g,TERM);m.receiveShadow=true;m.userData.own=1;add(m);
  for(let t=0;t<70;t++){const x=x0+Math.random()*CHS,z=z0+Math.random()*CHS;if(Math.hypot(x-10,z-10)<30)continue;const h=planetH(x,z),q=rnd(.6,2.2);
    if(P_.crystal&&Math.random()<.4)PRT.push([CONE,P_.crystal,x,h+2.4*q,z,q*.5,q*1.4,q*.5]);else PRT.push([ICO0,P_.rock,x,h+.4,z,q,rnd(.4,1.3),q])}
  if(ci===0&&cj===0){const g2=new THREE.Group(),hm=PBM({color:0xcfd2d6,shininess:70}),lm_=PBL({color:0x555a60});
    const body=new THREE.Mesh(CY(2.2,3.2,3,12),hm);body.position.y=3.2;g2.add(body);const top=new THREE.Mesh(CY(0,2.2,2,12),hm);top.position.y=5.7;g2.add(top);
    for(let i=0;i<4;i++){const a=i*Math.PI/2+.8,l=new THREE.Mesh(BG,lm_);l.scale.set(.3,2.4,.3);l.position.set(Math.cos(a)*3.4,1.2,Math.sin(a)*3.4);l.rotation.z=Math.cos(a)*.5;l.rotation.x=-Math.sin(a)*.5;g2.add(l)}
    g2.position.set(12,planetH(12,12),12);add(g2);label('RETURN SHIP',12,9,12,'#1f5f9f');CK.kiosks.push({x:12,z:12,r:9,veh:0,label:'EARTH',fn:()=>withFade(()=>leavePlanet())})}}
function planetEnv(){const P_=PLANET,l=Math.hypot(.6,.55,.3);sun.color.setHex(P_.sun);sun.intensity=P_.si;SD[0]=.6/l;SD[1]=.55/l;SD[2]=.3/l;HEMI.color.setHex(0x3a4a6a);HEMI.groundColor.setHex(0x221818);HEMI.intensity=.25+(P_.haze?.3:0);
  _col.setHex(P_.sky[0]);_c2.setHex(P_.sky[1]);if(skyT<0||T-skyT>.6){skyT=T;skyPaint(_col,_c2)}scene.fog.color.copy(_c2);scene.background.copy(_c2);scene.fog.far=P_.haze?180:2200;scene.fog.near=P_.haze?30:1000;
  if(STARP)STARP.material.opacity=P_.haze?0:1;if(SUNSPR){SUNSPR.visible=true;SUNSPR.position.set(SD[0]*105,SD[1]*105,SD[2]*105);SUNSPR.material.color.setHex(P_.sun);SUNSPR.material.opacity=.9}
  if(MOONSPR)MOONSPR.visible=false;for(const c of CLOUDS)c.visible=false;rainL.visible=false;for(const m of PUD)m.visible=false;HL.intensity=0;R.toneMappingExposure=1.25;for(const m of FM)m.emissiveIntensity=0}
function hideEarth(v){for(const c of cars)c.m.visible=v;for(const e of peds)if(!e.hidden)e.m.visible=v;for(const q of pks)q.m.visible=v;for(const c of cash)c.m.visible=v;water.visible=v;waterFar.visible=v;for(const r of NET.remote.values()){r.m.visible=v;r.tag.visible=v;if(r.car)r.car.visible=v}for(const m of PUD)m.visible=false}
function goPlanet(id){clearPortals();PLANET=Object.assign({id},PLANETS[id]);abandonGen();for(const ck of[...CHK.values()])dropChunk(ck);hideEarth(false);lastCI=NaN;ckQ=[];p.x=6;p.z=6;p.y=0;p.vy=0;p.h=camYaw=0;
  if(EARTHSPR)EARTHSPR.visible=id==='moon'||id==='mars';skyT=-9;$('visor').style.display='block';for(let n=0;n<60;n++){streamStep(p.x,p.z,1);if(!ckQ.length&&!gen)break}toast('Welcome to '+PLANET.n+' — gravity is different here',4)}
function leavePlanet(silent){if(!PLANET)return;clearPortals();PLANET=null;abandonGen();for(const ck of[...CHK.values()])dropChunk(ck);lastCI=NaN;ckQ=[];hideEarth(true);for(const c of CLOUDS)c.visible=true;if(EARTHSPR)EARTHSPR.visible=false;scene.fog.near=FOGB*.25;skyT=-9;$('visor').style.display='none';
  if(EARTH&&!silent){p.x=EARTH.x;p.z=EARTH.z}p.y=0;p.vy=0;if(!silent){for(let n=0;n<60;n++){streamStep(p.x,p.z,1);if(!ckQ.length&&!gen)break}toast('Back on Earth',3)}}
function openLaunch(){if(PLANET)return;const el=$('launchList');el.innerHTML='';for(const[id,d]of Object.entries(PLANETS)){const b=document.createElement('button');b.textContent=d.n+' — $'+d.price+' — gravity '+Math.round(d.g/9.8*100)+'%';b.onclick=()=>startLaunch(id);el.appendChild(b)}state='launchmenu';show('launch')}
function closeLaunch(){hide();state='play'}
function startLaunch(id){const pr=PLANETS[id];if(money<pr.price){toast('You need $'+pr.price,1.5);return}let r=null,bd=90;for(const q of ROCKETS){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd){bd=d;r=q}}if(!r){toast('Stand next to the rocket',2);return}
  money-=pr.price;hide();LAUNCH={t:0,id,r};state='launch';EARTH={x:p.x,z:p.z};toast('Launch sequence started',2)}
function launchStep(dt){const L=LAUNCH,m=L.r.m;L.t+=dt;
  if(L.t<4){shake=Math.max(shake,.25+L.t*.12);if(Math.random()<dt*30)emit(1,L.r.x+rnd(-1,1),L.r.y0+.8,L.r.z+rnd(-1,1),rnd(3,5));if(Math.random()<dt*20)emit(0,L.r.x+rnd(-3,3),L.r.y0+1.2,L.r.z+rnd(-3,3),rnd(4,6))}
  else{const k=L.t-4;m.position.y=L.r.y0+k*k*5;shake=.6;if(Math.random()<dt*50)emit(1,L.r.x+rnd(-.8,.8),m.position.y,L.r.z+rnd(-.8,.8),rnd(3,6));if(Math.random()<dt*40)emit(0,L.r.x,m.position.y-2,L.r.z,rnd(4,7))}
  $('countdown').textContent=L.t<4?String(Math.ceil(4-L.t)):'LIFT OFF';
  if(L.t>9){$('countdown').textContent='';const id=L.id;LAUNCH=null;withFade(()=>goPlanet(id))}}
let gen=null,genCk=null;
function* genChunkG(ci,cj){const ck={key:ckey(ci,cj),ci,cj,objs:[],boxes:[],doors:[],kiosks:[],pois:[],alive:true};genCk=ck;LP=[];PR=[];PRT=[];PADS=[];GRD=[];FB=[[],[],[]];SG=[];FOL=[];PF=[];
  const R0=Math.random,rs=seeded(hash2(ci,cj)||1),enter=()=>{CK=ck;Math.random=rs},leave=()=>{Math.random=R0;CK=null};enter();
  try{if(PLANET)planetChunk(ci,cj);else{terrainChunk(ci,cj);leave();yield;enter();
      for(let a=0;a<4;a++)for(let b=0;b<4;b++){const i=ci*4+a,j=cj*4+b,cx=(i+.5)*P,cz=(j+.5)*P;if(uval(cx,cz)>.45){genBlock(i,j,cx,cz);leave();yield;enter()}}
      genRoads(ci,cj);leave();yield;enter();genSites();leave();yield;enter()}
    const mk=(g,mt,cast,rec)=>{const m=new THREE.Mesh(g,mt);m.castShadow=!!cast;m.receiveShadow=!!rec;m.userData.own=1;add(m)};
        const jobs=[],CELL=152,cell=(x,z)=>Math.floor(x/CELL)+','+Math.floor(z/CELL),gctr=g=>{if(!g.boundingSphere)g.computeBoundingSphere();const c=g.boundingSphere.center;return[c.x,c.z]};
    const split=(L,pos,make)=>{if(!L.length)return;const m=new Map();for(const it of L){const[x,z]=pos(it),k=cell(x,z);let a=m.get(k);if(!a)m.set(k,a=[]);a.push(it)}for(const a of m.values())jobs.push(()=>make(a))};
    split(PADS,gctr,a=>mk(joinG(a),PADM,0,1));split(GRD,gctr,a=>mk(joinG(a),ASM,0,1));FB.forEach((L,k)=>split(L,gctr,a=>mk(joinG(a),FM[k],1,1)));
    split(PR,it=>[it[2],it[4]],a=>mk(merge(a),VCM,0,1));split(PRT,it=>[it[2],it[4]],a=>mk(merge(a),VCM,0,0));split(LP,it=>[it[2],it[4]],a=>mk(merge(a),LAMPM,0,0));
    split(SG,it=>[it[0],it[2]],a=>mk(sgGeo(a),SGM,0,0));split(FOL,it=>[it[1],it[3]],a=>mk(folGeo(a),FOLM,0,0));split(PF,it=>[it.tiers[0].x,it.tiers[0].z],a=>mk(pfGeo(a),pfMat(),1,1));
    for(const j of jobs){j();leave();yield;enter()}}
  finally{leave()}
  CHK.set(ck.key,ck);cbx.set(ck.key,ck.boxes);genCk=null}
function genChunk(ci,cj){const g=genChunkG(ci,cj);while(!g.next().done);}
function abandonGen(){if(!gen)return;gen.return();gen=null;if(genCk){dropChunk(genCk);genCk=null}}
function dropChunk(ck){ck.alive=false;for(const arr of[ROCKETS,UFOS])for(let i=arr.length-1;i>=0;i--)if(arr[i].ck===ck)arr.splice(i,1);for(const m of ck.objs){scene.remove(m);if(m.userData.own)m.geometry.dispose()}
  for(let i=cars.length-1;i>=0;i--)if(cars[i].ck===ck&&cars[i].kind!=='me')rm(cars[i]);
  for(let i=peds.length-1;i>=0;i--)if(peds[i].ck===ck){scene.remove(peds[i].m);peds.splice(i,1)}
  for(let i=pks.length-1;i>=0;i--)if(pks[i].ck===ck){scene.remove(pks[i].m);pks.splice(i,1)}
  CHK.delete(ck.key);cbx.delete(ck.key)}
let GBUD=5;function streamStep(fx,fz,sync){const ci=Math.floor(fx/CHS),cj=Math.floor(fz/CHS);
  if(ci!==lastCI||cj!==lastCJ){lastCI=ci;lastCJ=cj;ckQ=[];for(let a=-RAD;a<=RAD;a++)for(let b=-RAD;b<=RAD;b++)if(!CHK.has(ckey(ci+a,cj+b)))ckQ.push([ci+a,cj+b,Math.abs(a)+Math.abs(b)]);ckQ.sort((u,v)=>u[2]-v[2]);
    for(const ck of[...CHK.values()])if(Math.abs(ck.ci-ci)>RAD+1||Math.abs(ck.cj-cj)>RAD+1)dropChunk(ck)}
  if(!gen){while(ckQ.length){const q=ckQ.shift();if(!CHK.has(ckey(q[0],q[1]))){gen=genChunkG(q[0],q[1]);break}}}
  if(gen){const bud=(sync||!CHK.has(ckey(ci,cj)))?1e9:GBUD,t0=performance.now();let r;do{r=gen.next()}while(!r.done&&performance.now()-t0<bud);if(r.done){gen=null;if(HOUSES.size)refreshHouseTags()}}}
function relocPed(e){for(let n=0;n<6;n++){const a=rnd(0,TAU),d=rnd(50,FAR*.9),x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;if(!isUrb(x,z))continue;const cx=(Math.floor(x/P)+.5)*P,cz=(Math.floor(z/P)+.5)*P,t=rnd(-28,28),sd=Math.random()<.5?29.5:-29.5;
  if(Math.random()<.5){e.x=cx+t;e.z=cz+sd}else{e.x=cx+sd;e.z=cz+t}e.st='walk';return true}return false}
function nearDoor(){const ck=CHK.get(ckey(Math.floor(p.x/CHS),Math.floor(p.z/CHS)));if(ck)for(const d of ck.doors)if(Math.hypot(d.x-p.x,d.z-p.z)<3.6)return d;return null}
for(let n=0;n<60;n++){streamStep(0,0,1);if(!ckQ.length&&!gen)break}

// ---------- spawn ----------
mkCar('own','sports',3,16,0,0xe74c3c);mkCar('own','suv',-3,-14,Math.PI,0x3498db);mkCar('own','sedan',20,-3,-Math.PI/2,0xf1c40f);mkCar('own','bike',6,22,.3,0xe67e22);mkCar('own','moto',-6,24,.2,0x222222);mkCar('own','pickup',30,-3,-Math.PI/2,0x27ae60);mkCar('own','muscle',-20,3,Math.PI/2,0x8e44ad);mkCar('own','van',3,-30,0,0xecf0f1);
function spawnTraf(){for(let n=0;n<8;n++){const ax=Math.random()<.5?0:1,s=Math.random()<.5?1:-1,R_=FAR*1.1,a=(ax?p.z:p.x)+rnd(-R_,R_),cr=Math.round(((ax?p.x:p.z)+rnd(-R_*.7,R_*.7))/P)*P+(ax?-s:s)*4,x=ax?cr:a,z=ax?a:cr;
    if(!isUrb(x,z)||Math.hypot(x-p.x,z-p.z)<55)continue;const t=pick(['sedan','sedan','sedan','suv','suv','sports','taxi','bus','pickup','van','muscle']),
    c=mkCar('traf',t,x,z,Math.atan2(ax?0:s,ax?s:0),t==='bus'?0xdddddd:pick(colors));c.ax=ax;c.s=s;c.v=8;nextT(c);return c}return null}
for(let i=0;i<12;i++)spawnTraf();
for(let i=0;i<40;i++){const s=sidewalk(),e=mkPed('civ',s.x,s.z);e.ci=i}
for(let i=0;i<5;i++){const s=sidewalk();mkPed('gang',s.x,s.z)}
function cashNew(c){const s=roadSpot();c.x=s.x;c.z=s.z;c.m.position.set(c.x,1.3,c.z)}
for(let i=0;i<20;i++){const m=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0xffd200}));m.scale.set(.9,.9,.9);scene.add(m);const c={m};cashNew(c);cash.push(c)}
const tr=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xffee88}));tr.frustumCulled=false;tr.visible=false;scene.add(tr);let trT=0;

// ---------- fire / smoke / explosions ----------
const fireT=ctex(64,64,g=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,150,1)');gr.addColorStop(.4,'rgba(255,120,20,.8)');gr.addColorStop(1,'rgba(200,40,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)},[1,1]);
const smokeT=ctex(64,64,g=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)},[1,1]);
const PL=[];for(let i=0;i<60;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:fireT,transparent:true,depthWrite:false}));s.visible=false;scene.add(s);PL.push({s,t:0,T:1,vx:0,vy:0,vz:0,sz:1,f:1})}
let pli=0;
function emit(f,x,y,z,sz){const q=PL[pli=(pli+1)%PL.length],m=q.s.material;q.f=f;m.map=f===1?fireT:smokeT;m.blending=f===1?THREE.AdditiveBlending:THREE.NormalBlending;m.color.setHex(f===1?0xffffff:f===2?0xdff0ff:0x444444);
  q.s.position.set(x,y,z);q.vx=rnd(-.6,.6);q.vz=rnd(-.6,.6);q.vy=f===1?rnd(2,4):f===2?rnd(1.5,2.5):rnd(1.5,3);q.T=q.t=f===1?rnd(.4,.8):f===2?rnd(.4,.7):rnd(1.2,2.2);q.sz=sz||(f===1?rnd(1.2,2):f===2?rnd(.6,1):rnd(1.6,2.8));q.s.visible=true}
function partsStep(dt){for(const q of PL){if(q.t<=0)continue;q.t-=dt;if(q.t<=0){q.s.visible=false;continue}const k=q.t/q.T,s=q.s;s.position.x+=q.vx*dt;s.position.y+=q.vy*dt;s.position.z+=q.vz*dt;s.material.opacity=q.f===1?k:q.f===2?k*.8:k*.55;const sc=q.sz*(q.f===1?.6+.6*k:1.5-k*.8);s.scale.set(sc,sc,1)}}
const fireball=new THREE.MeshBasicMaterial({color:0xff9a20,transparent:true,opacity:.9});
function boom(x,y,z,sz){const m=new THREE.Mesh(SPH(1.5,10,8),fireball);m.position.set(x,y+1.2,z);scene.add(m);fxs.push({m,t:.5});for(let i=0;i<10;i++)emit(1,x+rnd(-1.5,1.5),y+rnd(.5,2),z+rnd(-1.5,1.5),rnd(3,5));for(let i=0;i<6;i++)emit(0,x+rnd(-1.5,1.5),y+rnd(1,3),z+rnd(-1.5,1.5),rnd(4,6))}

// ---------- shells, bombs, blasts ----------
const shots=[],SHM=new THREE.MeshBasicMaterial({color:0xffcc55}),SHG=SPH(.35,8,6);
function mkShot(x,y,z,vx,vy,vz,g,by,R,src,dm){const m=new THREE.Mesh(SHG,SHM);m.position.set(x,y,z);scene.add(m);shots.push({m,x,y,z,vx,vy,vz,g,by,R,src,dm:dm||85,t:3});if(NET.on&&by===1)netShot(x,y,z,vx,vy,vz,g,R,dm||85)}
function blast(x,y,z,R,by,dm=85){boom(x,y-1.2,z);shake=Math.max(shake,clamp(1-Math.hypot(x-p.x,z-p.z)/60,0,1));if(by)crime(1);
  for(const e of peds){if(e.dead||e.off||e.hidden)continue;const d=Math.hypot(e.x-x,e.z-z);if(d<R){const k=d||1;e.fly=1;e.vx=(e.x-x)/k*10;e.vz=(e.z-z)/k*10;e.vy=7;if(by)kill(e);else{e.dead=1;e.t=6;e.m.rotation.x=-1.5}}}
  for(const o of cars){if(o.kind==='wreck')continue;const d=Math.hypot(o.x-x,o.z-z),rr=R+o.rw;if(d<rr)damageCar(o,dm*(1-d/rr),by)}
  if(!dead&&!INT&&(!drv||drv.t==='bike')){const d=Math.hypot(p.x-x,p.z-z);if(d<R){hp-=Math.round(90*(1-d/R));dmgF=1}}}
function shotStep(dt){for(let i=shots.length-1;i>=0;i--){const q=shots[i];q.t-=dt;q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.m.position.set(q.x,q.y,q.z);if(q.g===0){q.te=(q.te||0)-dt;if(q.te<=0){q.te=.05;emit(0,q.x,q.y,q.z,1.1)}}
  let hit=q.t<=0||q.y<=fy(q.x,q.z)+.2;
  if(!hit)for(const b of boxAt(q.x,q.z))if(q.x>b.x0&&q.x<b.x1&&q.z>b.z0&&q.z<b.z1&&q.y<b.h){hit=true;break}
  if(!hit)for(const c of cars){if(c===q.src||c.kind==='wreck')continue;if(Math.abs(c.x-q.x)<c.rw+.8&&Math.abs(c.z-q.z)<c.L*.5+.8&&q.y<c.gy+c.alt+3&&q.y>c.gy+c.alt-1){hit=true;break}}
  if(hit){blast(q.x,q.y,q.z,q.R,q.by,q.dm);scene.remove(q.m);shots.splice(i,1)}}}
function vehFire(c){if(c.t==='tank'){const sn=Math.sin(camYaw),cs=Math.cos(camYaw);mkShot(c.x+sn*3.6,c.gy+1.9,c.z+cs*3.6,sn*90,0,cs*90,0,1,7,c,110);shake=Math.max(shake,.4)}
  else if(c.t==='heli'){const sn=Math.sin(c.h),cs=Math.cos(c.h);mkShot(c.x,c.gy+c.alt-.6,c.z,sn*c.v*.8,-2,cs*c.v*.8,22,1,9,c,140)}}
// ---------- interiors ----------
const IX=60000,INTD={restaurant:[16,12,0x8a6a45,0xd8c7a0],hospital:[18,12,0xe8eef0,0xdfe9ec],police:[20,12,0x6b6f78,0x9aa5b8],gun:[12,9,0x5a5048,0x6e4a3a],store:[12,9,0xb8b0a0,0xe8e0c8],office:[14,10,0x6a7080,0xcfd6e0],lab:[20,14,0xcfd6dc,0xdfe6ec],barracks:[18,12,0x5a5f58,0x6f7468],mall:[26,18,0xd9d2e8,0xefe8f8],airport:[24,14,0xcfd8e4,0xe6edf5],school:[18,12,0xc9b48a,0xe8dcc0],home:[12,9,0x9a7a55,0xe8d8c0]};
function pay(c,msg,fn){if(money<c){toast('You need $'+c,1.5);return}money-=c;fn();toast(msg+(c?' (-$'+c+')':''),2)}
function buy(k,c){pay(c,'Bought '+W[k].n,()=>{inv[k]=1;ammo[k]=(ammo[k]|0)+(W[k].a||0)})}
let doorCD=0;function withFade(fn){fn();doorCD=1.1}
function nearAct(){if(!INT)return null;let b=null,bd=1e9;for(const a of INT.acts){const d=Math.hypot(a.x-p.x,a.z-p.z);if(d<a.r&&d<bd){bd=d;b=a}}return b}
function shade(c,k){const r=Math.min(255,(c>>16&255)*k)|0,g=Math.min(255,(c>>8&255)*k)|0,b=Math.min(255,(c&255)*k)|0;return(r<<16)|(g<<8)|b}
const ITX={},css=c=>'#'+c.toString(16).padStart(6,'0');
function itex(key,w,h,draw){return ITX[key]||(ITX[key]=ctex(w,h,draw))}
const FLOORK={restaurant:'wood',hospital:'tile',police:'carpet',gun:'wood2',store:'tile',office:'carpet',school:'wood',home:'wood',mall:'tile',airport:'tile',lab:'tile',barracks:'conc'};
function floorTex(kind){return itex('f'+kind,128,128,(g,w,h)=>{
  if(kind==='tile'){for(let j=0;j<4;j++)for(let i=0;i<4;i++){g.fillStyle=(i+j)%2?'#c9d1d8':'#eef1f4';g.fillRect(i*32,j*32,32,32)}g.strokeStyle='#9aa4ad';g.lineWidth=1.5;for(let k=0;k<=4;k++){g.beginPath();g.moveTo(k*32,0);g.lineTo(k*32,h);g.moveTo(0,k*32);g.lineTo(w,k*32);g.stroke()}}
  else if(kind==='conc'){g.fillStyle='#6a6d70';g.fillRect(0,0,w,h);tnoise(g,w,h,1800,.2)}
  else if(kind==='carpet'){g.fillStyle='#53607a';g.fillRect(0,0,w,h);tnoise(g,w,h,2200,.22)}
  else{const base=kind==='wood2'?[90,58,36]:[150,98,58];for(let j=0;j<6;j++){const v=rnd(-14,14);g.fillStyle='rgb('+(base[0]+v)+','+(base[1]+v)+','+(base[2]+v)+')';g.fillRect(0,j*21,w,21);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,j*21,w,1.5);g.fillRect((j*37)%w,j*21,1.5,21)}tnoise(g,w,h,500,.08)}})}
function wallTex(c){return itex('w'+c,128,128,(g,w,h)=>{g.fillStyle=css(c);g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.07)';for(let x=0;x<w;x+=16)g.fillRect(x,0,8,h*.65);
  g.fillStyle=css(shade(c,.78));g.fillRect(0,h*.66,w,h*.34);g.strokeStyle=css(shade(c,1.15));g.lineWidth=2;g.strokeRect(6,h*.7,w/2-9,h*.22);g.strokeRect(w/2+3,h*.7,w/2-9,h*.22);
  g.fillStyle=css(shade(c,1.2));g.fillRect(0,h*.65,w,3);g.fillStyle=css(shade(c,.45));g.fillRect(0,h-8,w,8)})}
function enterInterior(type,ret,door){clearPortals();const[w,d,fc,wc0]=INTD[type]||INTD.office,dec=type==='home'&&door&&HOUSES.get(hkey(door))&&HOUSES.get(hkey(door)).dec||{},wc=dec.w!=null&&WALLC[dec.w]!=null?WALLC[dec.w]:wc0,h=4,x=IX,z=IX,X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2,pt=[],bxs=[],acts=[],objs=[];
  const F_=(ww,hh,dd,c,px,pz)=>{pt.push(bx(ww,hh,dd,c,px,hh/2,pz),bx(ww+.08,.07,dd+.08,shade(c,1.3),px,hh+.035,pz),bx(Math.max(.1,ww-.06),.1,Math.max(.1,dd-.06),0x1b1b1b,px,.05,pz));bxs.push({x0:px-ww/2,x1:px+ww/2,z0:pz-dd/2,z1:pz+dd/2,h:hh})};
  const npc=(role,px,pz,ry)=>{const m=personNPC(role,LK[role]);m.position.set(px,0,pz);m.rotation.y=ry||0;scene.add(m);objs.push(m)};
  const act=(px,pz,label,fn)=>acts.push({x:px,z:pz,label,fn,r:2.2});
  pt.push(bx(w,.3,d,fc,x,-.15,z),bx(w,.3,d,0xe6e6e0,x,h+.15,z),bx(w+.6,h,.3,wc,x,h/2,Z0-.15),bx(w+.6,h,.3,wc,x,h/2,Z1+.15),bx(.3,h,d,wc,X0-.15,h/2,z),bx(.3,h,d,wc,X1+.15,h/2,z),
    bx(1.6,.08,.6,0xfffbe0,x-w/4,h-.04,z),bx(1.6,.08,.6,0xfffbe0,x+w/4,h-.04,z),bx(2.4,3,.1,0x3a2a1a,x,1.5,Z1-.05),bx(2.6,.15,.2,0xeeeeee,x,3.05,Z1-.05));
  bxs.push({x0:X0-.6,x1:X1+.6,z0:Z0-.6,z1:Z0,h:99},{x0:X0-.6,x1:X1+.6,z0:Z1,z1:Z1+.6,h:99},{x0:X0-.6,x1:X0,z0:Z0,z1:Z1,h:99},{x0:X1,x1:X1+.6,z0:Z0,z1:Z1,h:99});
  const I={type,ret,boxes:bxs,acts,objs,x0:X0,x1:X1,z0:Z0,z1:Z1,key:ckey(Math.floor(IX/CHS),Math.floor(IX/CHS)),safe:1,arm:0,door,npcs:[]};INT=I;
  if(type==='restaurant'){F_(8,1.1,1.2,0x5a3a22,x,Z0+1.6);npc('shop',x-1,Z0+.7,Math.PI);for(let i=0;i<6;i++){const tx=X0+3+(i%3)*5,tz=z+(i<3?-.5:3);F_(1.6,.9,1.6,0xeeeeee,tx,tz);F_(.5,.5,.5,0x8b5a2b,tx-1.3,tz);F_(.5,.5,.5,0x8b5a2b,tx+1.3,tz)}act(x,Z0+3.4,'ORDER',()=>pay(25,'Had a hot meal',()=>{hp=100}))}
  else if(type==='hospital'){F_(5,1.1,1.2,0xdddddd,x-5,Z0+1.8);npc('doc',x-5,Z0+.7,Math.PI);for(let k=0;k<4;k++)F_(2,.6,1,0x88aadd,X0+3+k*4,z+1.5);act(x-5,Z0+3.4,'TREAT',()=>pay(50,'Treated — health full',()=>{hp=100}))}
  else if(type==='police'){F_(6,1.1,1.2,0x333a44,x-4,Z0+1.8);npc('cop',x-4,Z0+.7,Math.PI);for(let k=0;k<3;k++)F_(.2,3,3.2,0x222222,X1-4,Z0+3+k*3.4);F_(1,2,4,0x444444,X0+1,z);
    act(X0+2.6,z,'ARMORY',()=>{if(I.arm){toast('Armory is empty',1.5);return}I.arm=1;inv.smg=1;ammo.smg=(ammo.smg|0)+60;inv.shotgun=1;ammo.shotgun=(ammo.shotgun|0)+12;toast('Took an SMG and a shotgun',2)})}
  else if(type==='gun'){F_(8,1.1,1,0x3a2a1a,x,Z0+1.6);npc('shop',x,Z0+.6,Math.PI);F_(.4,2,6,0x555555,X0+.4,z);F_(.4,2,6,0x555555,X1-.4,z);
    [['PISTOL','pistol',150],['SMG','smg',400],['SHOTGUN','shotgun',350],['RPG','rpg',900],['BAT','bat',50]].forEach(([l,k,c],i)=>act(x-4.8+i*2.4,Z0+3.2,l,()=>buy(k,c)))}
  else if(type==='store'){for(let i=0;i<3;i++)F_(1,1.6,6,0x8a6a45,X0+3+i*3,z+1);F_(5,1.1,1,0x5a3a22,x+3,Z0+1.5);npc('shop',x+3,Z0+.6,Math.PI);act(x+3,Z0+3,'SNACK',()=>pay(10,'Ate a snack',()=>{hp=Math.min(100,hp+25)}))}
  else if(type==='school'){for(let i=0;i<8;i++)F_(1.4,.8,.8,0xb89a6a,X0+3+(i%4)*4,z-1+Math.floor(i/4)*3);pt.push(bx(8,1.6,.1,0x1f3a2a,x,2,Z0+.1));npc('staff',x,Z0+2,0)}
  else if(type==='home'){const sc=dec.sofa==null?0:dec.sofa,bc=dec.bed==null?0:dec.bed,hh=door&&HOUSES.get(hkey(door)),own=hh&&hh.o===PID;
    if(sc>=0){F_(3,.8,1,FURC[sc],x-3,Z0+1.5);pt.push(bx(.9,.35,.3,shade(FURC[sc],1.4),x-3.8,1,Z0+1.3),bx(.9,.35,.3,shade(FURC[sc],1.4),x-2.2,1,Z0+1.3),bx(3,.5,.18,shade(FURC[sc],.85),x-3,1.05,Z0+.95))}
    if(bc>=0){F_(2,.6,2.2,FURC[bc],X1-2,Z0+1.8);pt.push(bx(1.6,.14,.5,0xffffff,X1-2,.72,Z0+.9),bx(2.05,.12,1.2,shade(FURC[bc],1.5),X1-2,.68,Z0+2.4))}
    if(dec.tv!==0)F_(2,1,.3,0x111111,x-3,Z0+.3);F_(1,1.2,1,0x333333,X0+1.2,Z0+1.2);F_(2,.5,1,0x5a3a22,x+3,Z0+4.5);
    act(X1-4,Z0+3.4,'REST',()=>{hp=Math.min(100,hp+40);toast('Rested +40 HP',1.5)});
    if(own){act(X0+3,Z0+3,'SAFE',()=>openSafe(I.door));act(X0+3,Z0+6,'DOOR CODE',()=>openKeypad(I.door,'doorset'));act(x,Z0+5.6,'DECORATE',()=>openDeco());act(X1-2.5,Z0+5.6,'WARDROBE',()=>openWard());act(X1-2.5,Z0+7.6,'RECHARGE',()=>{if(inv.rift){ammo.rift=10;toast('Rift Gun recharged — 10 portals ready',2.5)}else toast('You do not have a Rift Gun',2)})}}
  else if(type==='mall'){for(const[cx_,c_]of[[X0+5,0x7a4a9a],[x,0xa04a4a],[X1-5,0x4a7aa0]]){F_(6,1.1,1.2,c_,cx_,Z0+1.5);npc('shop',cx_,Z0+.6,Math.PI)}F_(3.4,.6,3.4,0x3a7bd5,x,z);F_(3,.5,.8,0x8a6a45,x-7,z+.5);F_(3,.5,.8,0x8a6a45,x+7,z+.5);F_(.7,1.4,.7,0x2e7d32,X0+1,z);F_(.7,1.4,.7,0x2e7d32,X1-1,z);
    act(X0+5,Z0+3.2,'FOOD',()=>pay(20,'Ate at the food court',()=>{hp=100}));act(x,Z0+3.2,'AMMO',()=>pay(40,'+24 pistol ammo',()=>{inv.pistol=1;ammo.pistol=(ammo.pistol|0)+24}));act(X0+4,z+3,'CLOTHES',()=>openWard());act(X1-5,Z0+3.2,'ARCADE',()=>pay(10,'Arcade game',()=>{const w=Math.floor(Math.random()*45);money+=w;toast(w?'You won $'+w:'You lost',1.5)}))}
  else if(type==='lab'){for(let i=0;i<3;i++){F_(3,1,1,0x33414f,X0+3+i*5,Z0+1.5);pt.push(bx(2.4,.7,.06,0x4aa8ff,X0+3+i*5,1.5,Z0+1.1))}F_(2,2.4,2,0x2a3a3a,X1-3,z);pt.push(bx(1.7,2.1,1.7,0x6affc0,X1-3,1.25,z),bx(2.2,.15,2.2,0x222222,X1-3,2.55,z));F_(4,.9,1.4,0x8a8f95,x,z+1);pt.push(bx(.8,.03,.55,0xffffff,x-.8,1.0,z+.9),bx(.8,.03,.55,0xf7f2c8,x+.6,1.0,z+1.1));
    act(x,z+3,'DOCUMENTS',()=>{SAVE.codeKnown=1;saveGame();toast('Classified file — vault code '+SAVE.vault,8)})}
  else if(type==='barracks'){for(let i=0;i<3;i++){F_(2,.6,1,0x4a5a3a,X0+2.5+i*3.4,z+2.5);pt.push(bx(1.9,.14,.5,0xe8e8e0,X0+2.5+i*3.4,.7,z+2.2))}for(let i=0;i<4;i++)F_(.6,2,.6,0x6a7078,X1-1,Z0+2+i*2);F_(3,.8,1.6,0x6a5a3a,x+2,z);
    pt.push(bx(3,3,.25,0x7a7f84,x,1.6,Z0+.25),bx(.8,.8,.12,0x555a60,x,1.7,Z0+.45),bx(.15,.15,.15,0xff3030,x+1.1,2.5,Z0+.45));act(x,Z0+3,'VAULT',()=>openKeypad(null,'vault'))}
  else if(type==='airport'){F_(6,1.1,1.2,0x335577,x-6,Z0+1.6);F_(6,1.1,1.2,0x335577,x+6,Z0+1.6);npc('staff',x-6,Z0+.7,Math.PI);npc('staff',x+6,Z0+.7,Math.PI);for(let i=0;i<3;i++)F_(3,.5,.8,0x555555,X0+4+i*7,z+1.5);
    act(x,Z0+3.3,'TICKET',()=>openTickets())}
  else{for(let i=0;i<3;i++)F_(2.4,.9,1.2,0x6b5a3a,X0+3+i*4,z-1);F_(1,1.2,1,0x333333,X1-1.2,Z0+1.2);F_(.6,1.2,.6,0x2e7d32,X0+1,Z0+1);
    act(X1-2.6,Z0+2,'SAFE',()=>{if(I.safe){I.safe=0;const m=100+Math.floor(Math.random()*300);money+=m;toast('Opened the safe +$'+m,2)}else toast('The safe is empty',1.2)})}
  {const win=(sd,pos)=>{const X=sd==='W'?X0:X1,sg=sd==='W'?1:-1;pt.push(bx(.08,1.7,2.4,0xeeeeee,X+sg*.07,2.1,pos),bx(.09,1.5,2.2,0xbfe0ff,X+sg*.08,2.1,pos),bx(.1,1.5,.08,0xeeeeee,X+sg*.09,2.1,pos),bx(.12,.08,2.2,0xeeeeee,X+sg*.1,2.1,pos))};
    const pic=(sd,pos,y,wd,ht,c)=>{if(sd==='N')pt.push(bx(wd,ht,.06,0x3a2a1a,pos,y,Z0+.08),bx(wd-.18,ht-.18,.07,c,pos,y,Z0+.09));else{const X=sd==='W'?X0+.08:X1-.08;pt.push(bx(.06,ht,wd,0x3a2a1a,X,y,pos),bx(.07,ht-.18,wd-.18,c,X+(sd==='W'?.01:-.01),y,pos))}};
    const plant=(px,pz)=>pt.push(bx(.5,.5,.5,0x8a4a2a,px,.25,pz),[ICO0,0x2e7d32,px,1.05,pz,.32,.3,.32]);
    pt.push(bx(1.6,.08,.6,0xffffff,x-w/4,h-.04,z-d/4),bx(1.6,.08,.6,0xffffff,x+w/4,h-.04,z-d/4),bx(1.6,.08,.6,0xffffff,x-w/4,h-.04,z+d/4),bx(1.6,.08,.6,0xffffff,x+w/4,h-.04,z+d/4),bx(w,.14,.14,0xdddddd,x,h-.07,Z0+.07),bx(w,.14,.14,0xdddddd,x,h-.07,Z1-.07));
    for(const k of[-1,0,1]){win('W',z+k*d/3.1);win('E',z+k*d/3.1)}
    for(const k of[-1,1])pic('N',x+k*w/3.2,2.3,1.3,.95,pick([0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0x8e44ad]));
    if(!(type==='home'&&dec.plant===0)){plant(X0+.8,Z0+.8);plant(X1-.8,Z0+.8);plant(X1-.8,Z1-2.2);plant(X0+.8,Z1-2.2)}
    const sg=nameTag({restaurant:'MENU',hospital:'HOSPITAL',police:'POLICE',gun:'GUN SHOP',store:'MARKET',office:'OFFICE',school:'CLASSROOM',home:'HOME',mall:'MALL',airport:'DEPARTURES',lab:'RESEARCH',barracks:'BARRACKS'}[type]||'');sg.scale.set(5,1.25,1);sg.position.set(x,3.15,Z0+.4);scene.add(sg);objs.push(sg);
    if(type==='restaurant'){pt.push(bx(w-3,.03,d*.55,0x7a2a2a,x,.02,z+1));for(const k of[0,1,2]){const px=X0+3+k*5;pt.push([CY(.02,.02,1.1,6),0x333333,px,3.45,z-.5],[CY(.12,.4,.35,10),0xffd98a,px,2.8,z-.5])}}
    else if(type==='hospital'){pt.push(bx(.2,1.2,.05,0xdd3322,X1-.1,2.6,z),bx(1.2,.2,.05,0xdd3322,X1-.1,2.6,z));for(let k=0;k<3;k++)pt.push(bx(.06,1.8,2,0xa8d8e8,X0+5+k*4,1.9,z+1.5));pt.push(bx(w-4,.02,2.2,0x9fd0e0,x,.02,z+1.5))}
    else if(type==='police'){pt.push(bx(.06,1.2,1.8,0x6a3a1a,X1-.08,2.2,Z0+3),bx(2,1.2,.06,0x7a8a9a,x+4,2.2,Z0+.1),bx(.9,.6,.05,0xcc2222,x-7,3.1,Z0+.1),bx(.9,.6,.05,0xffffff,x-7,2.5,Z0+.1),bx(.9,.6,.05,0x2244aa,x-7,1.9,Z0+.1))}
    else if(type==='gun'){for(let k=0;k<6;k++)pt.push([GUNG[['pistol','smg','shotgun','pistol','smg','shotgun'][k]],0x33363b,X0+.35,1.9+(k%2)*.6,z-3.3+k*1.3,1,1,1],bx(.05,.06,1.1,0x6a4a2a,X0+.2,1.9+(k%2)*.6-.08,z-3.3+k*1.3));pt.push(bx(w-4,.02,2.5,0x3a1a1a,x,.02,z+1))}
    else if(type==='store'){for(let i=0;i<3;i++)for(let r=0;r<3;r++)for(let c=0;c<5;c++)pt.push(bx(.28,.3,.28,pick([0xe74c3c,0xf1c40f,0x2ecc71,0x3498db,0xecf0f1]),X0+2.75+i*3+(r%2?.3:-.3),.55+r*.4,z-1.4+c*1.0))}
    else if(type==='mall'){for(const px of[X0+5,X1-5])for(const pz of[z-1,z+4])pt.push([CY(.35,.35,h,10),0xe8e0f0,px,h/2,pz]);pt.push(bx(8,.05,5,0xcfe8ff,x,h-.06,z),bx(3.2,.1,3.2,0x66c0ff,x,.62,z));for(const[cx_,c_]of[[X0+5,0x7a4a9a],[x,0xa04a4a],[X1-5,0x4a7aa0]])pt.push(bx(5,.8,.1,c_,cx_,3.3,Z0+.12))}
    else if(type==='airport'){pt.push(bx(7,1.4,.1,0x101820,x,3.05,Z0+.14));for(let k=0;k<5;k++)pt.push(bx(5.6,.08,.05,k%2?0xffd24a:0x6cf08a,x,3.5-k*.22,Z0+.2));for(let k=0;k<4;k++)pt.push(bx(.7,.5,.4,pick([0x8a2a2a,0x2a4a8a,0x333333]),X0+3+k*1.4,.3,Z1-3.5))}
    else if(type==='home'){if(dec.rug!=null&&dec.rug>=0)pt.push(bx(4,.03,3,RUGC[dec.rug],x,.02,z));if(dec.tv!==0)pt.push(bx(1.8,.75,.06,0x18304a,x-3,.95,Z0+.43));if(dec.lamp!==0)pt.push([CY(.05,.05,1.3,6),0x333333,X1-1,.65,Z0+.8],[CY(.3,.18,.4,10),0xfff0c0,X1-1,1.4,Z0+.8])}
    else if(type==='office'){for(let i=0;i<3;i++)pt.push(bx(.8,.5,.08,0x111111,X0+3+i*4,1.2,z-1.4),bx(.7,.4,.09,0x66aaff,X0+3+i*4,1.22,z-1.38),bx(.5,.5,.5,0x333333,X0+3+i*4,.4,z+.2));pt.push(bx(.5,1.3,.5,0x3a7bd5,X1-.7,.65,Z1-4))}
    else if(type==='school'){for(let k=0;k<3;k++)pt.push(bx(.5,1.8,2.4,0x6a4a2a,X1-.3,.9,z-3+k*3));pt.push(bx(8,.12,.25,0xeeeeee,x,1.08,Z0+.2))}}
  act(x,Z1-1.6,'EXIT',()=>exitInterior());
  {const cnt={mall:6,airport:5,restaurant:4,store:2,school:3,office:2,hospital:3,police:2,lab:3}[type]||0,spot=()=>{for(let k=0;k<12;k++){const px=rnd(X0+1.5,X1-1.5),pz=rnd(Z0+3.2,Z1-2.6);if(!bxs.some(b=>px>b.x0-.7&&px<b.x1+.7&&pz>b.z0-.7&&pz<b.z1+.7))return[px,pz]}return[x,z+1]};
    const addN=ped=>{const m=personNPC('civ',LK.civ),sp_=spot();m.position.set(sp_[0],0,sp_[1]);scene.add(m);objs.push(m);I.npcs.push({m,x:sp_[0],z:sp_[1],h:rnd(0,TAU),tx:sp_[0],tz:sp_[1],t:rnd(0,3),ph:rnd(0,6),ped,leave:T+rnd(15,45),go:null})};
    const pool=(door&&door.pool)||[];for(const e of pool.slice(0,5))addN(e);for(let i=Math.min(pool.length,5);i<cnt;i++)addN(null)}
  const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.3,20),new THREE.MeshBasicMaterial({color:0x40ff80,side:2}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.08,Z1-1.6);scene.add(ring);objs.push(ring);
  const m=new THREE.Mesh(merge(pt),VCM);scene.add(m);objs.push(m);cbx.set(I.key,bxs);
  {const ft=floorTex(type==='home'&&dec.f?dec.f:(FLOORK[type]||'wood')).clone();ft.needsUpdate=true;ft.repeat.set(w/3,d/3);const fl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),PBL({map:ft}));fl.rotation.x=-Math.PI/2;fl.position.set(x,.012,z);scene.add(fl);objs.push(fl);
    const wmat=(len)=>{const t=wallTex(wc).clone();t.needsUpdate=true;t.repeat.set(len/6,1);return PBL({map:t})};
    const pn=(len,px,py,pz,ry)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(len,h),wmat(len));q.position.set(px,py,pz);q.rotation.y=ry;scene.add(q);objs.push(q)};
    pn(w,x,h/2,Z0+.03,0);pn(w,x,h/2,Z1-.13,Math.PI);pn(d,X0+.03,h/2,z,Math.PI/2);pn(d,X1-.03,h/2,z,-Math.PI/2)}
  p.x=x;p.z=Z1-3;p.h=Math.PI;camYaw=Math.PI;p.y=0;p.vy=0}
function openTickets(){const I=INT;if(!I)return;const here=I.ret,el=$('tixList'),opts=[];el.innerHTML='';
  for(const a of AIRP){const d=Math.hypot(a.x-here.x,a.z-here.z);if(d<600)continue;opts.push({n:'Airport · '+cname(countryAt(a.x,a.z)),price:Math.min(2500,300+Math.round(d/25)),x:a.x-90,z:a.z+103.2,cy:Math.PI})}
  for(const[k,h]of HOUSES)if(h.o===PID){const q=k.split(',');opts.push({n:'My house',price:150,x:+q[0],z:+q[1],cy:0})}
  if(!opts.length)el.innerHTML='<p>No destinations yet. Other airports appear as you explore — or buy a house to fly home.</p>';
  for(const o of opts){const b=document.createElement('button');b.textContent=o.n+' — $'+o.price;b.onclick=()=>pay(o.price,'Ticket bought — have a good flight',()=>{closeTix();I.ret={x:o.x,z:o.z,cy:o.cy};exitInterior()});el.appendChild(b)}
  state='tix';show('tix')}
function closeTix(){hide();state='play'}
function intNpcStep(dt){const I=INT;if(!I)return;const ex=(I.x0+I.x1)/2,ez=I.z1-1.6;
  for(let i=I.npcs.length-1;i>=0;i--){const n=I.npcs[i];n.t-=dt;if(!n.go&&T>n.leave)n.go='exit';
    if(n.go==='exit'){n.tx=ex;n.tz=ez}else if(n.t<=0){n.t=rnd(3,8);n.tx=rnd(I.x0+1.5,I.x1-1.5);n.tz=rnd(I.z0+3.2,I.z1-2.6)}
    const dx=n.tx-n.x,dz=n.tz-n.z,d=Math.hypot(dx,dz);let sp=0;if(d>.4){n.h=Math.atan2(dx,dz);sp=1.6;n.x+=dx/d*sp*dt;n.z+=dz/d*sp*dt;push(n,.35)}
    n.ph+=dt*sp*3;const sw=Math.sin(n.ph)*.6*(sp?1:0),m=n.m;m.l.rotation.x=sw;m.r.rotation.x=-sw;m.l.sh.rotation.x=Math.max(0,-sw)*1.4;m.r.sh.rotation.x=Math.max(0,sw)*1.4;m.al.rotation.x=-sw;m.ar.rotation.x=sw;m.position.set(n.x,0,n.z);m.rotation.y=n.h;
    if(n.go==='exit'&&Math.hypot(n.x-ex,n.z-ez)<1.3){scene.remove(m);const k=I.objs.indexOf(m);if(k>=0)I.objs.splice(k,1);I.npcs.splice(i,1);if(n.ped)exitDoor(n.ped);else if(I.door)pedAtDoor(I.door)}}}
function exitInterior(){if(!INT)return;withFade(()=>{if(!INT)return;for(const m of INT.objs)scene.remove(m);cbx.delete(INT.key);const r=INT.ret;INT=null;p.x=r.x;p.z=r.z;camYaw=r.cy;p.h=r.cy})}
const hkey=d=>Math.round(d.x)+','+Math.round(d.z),HPRICE=3000;let reqId=0;const pend={};
function doorLabel(d){if(d.type!=='home')return'ENTER';const h=HOUSES.get(hkey(d));return h?(h.o===PID?'ENTER':h.dc?'DOOR CODE':'LOCKED'):'BUY $'+HPRICE}
function enterDoor(d){if(d.type==='home'){const h=HOUSES.get(hkey(d));if(!h){buyHouse(d);return}if(h.o!==PID){if(h.dc){openKeypad(d,'visit');return}toast('Locked — '+h.n+"'s house",2);return}}
  withFade(()=>enterInterior(d.type,{x:d.x,z:d.z,cy:d.sgn>0?0:Math.PI},d))}
function hsAuth(op,d,pid,name){const h=HOUSES.get(d.key);
  if(op==='buy'){if(h)return{ok:false,msg:'Already owned'};HOUSES.set(d.key,{o:pid,n:name,m:0,c:'',dc:''});return{ok:true,pub:true}}
  if(op==='unlock'){if(!h||!h.dc)return{ok:false,msg:'This house has no door code'};return h.dc===d.code?{ok:true}:{ok:false,msg:'Wrong code'}}
  if(!h||h.o!==pid)return{ok:false,msg:'This is not your house'};
  if(op==='deco'){const c={};for(const k of['w','f','sofa','bed','rug','tv','plant','art','lamp'])if(d.dec&&d.dec[k]!==undefined)c[k]=typeof d.dec[k]==='string'?d.dec[k].slice(0,8):(+d.dec[k]|0);h.dec=c;return{ok:true,pub:true}}
  if(op==='setdoor'){if(d.code&&!/^\d{4}$/.test(d.code))return{ok:false,msg:'Use 4 digits'};h.dc=d.code||'';return{ok:true,pub:true}}
  if(op==='setcode'){if(!/^\d{4}$/.test(d.code||''))return{ok:false,msg:'Use 4 digits'};h.c=d.code;return{ok:true}}
  if(h.c&&h.c!==d.code)return{ok:false,msg:'Wrong passcode',need:1};
  if(op==='open')return{ok:true,m:h.m,nocode:!h.c};
  if(op==='dep'){h.m+=d.amt;return{ok:true,m:h.m}}
  if(op==='wd'){if(h.m<d.amt)return{ok:false,msg:'Not enough in the safe',m:h.m};h.m-=d.amt;return{ok:true,m:h.m}}
  return{ok:false,msg:'?'}}
function persistHouses(){try{if(NET.on&&NET.host)localStorage.setItem('gta888.room.'+NET.code,JSON.stringify([...HOUSES]));else if(!NET.on)saveGame()}catch(e){}}
function saveGame(){try{SAVE.money=money;SAVE.inv=inv;SAVE.ammo=ammo;SAVE.name=NET.name;if(!NET.on)SAVE.houses=[...HOUSES];localStorage.setItem('gta888.save',JSON.stringify(SAVE))}catch(e){}}
addEventListener('pagehide',saveGame);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveGame()});
function houseReq(op,d,cb){if(NET.on&&!NET.host){if(NET.conn&&NET.conn.open){const id=++reqId;pend[id]=cb;NET.conn.send({t:'hreq',id,op,d,pid:PID,name:NET.name})}else cb({ok:false,msg:'Not connected'});return}
  const r=hsAuth(op,d,PID,NET.name);persistHouses();if(r.pub&&NET.on){const hh=HOUSES.get(d.key);netSend({t:'hs',k:d.key,o:PID,n:NET.name,dc:!!(hh&&hh.dc),dec:hh&&hh.dec})}cb(r);if(r.pub)refreshHouseTags()}
function buyHouse(d){const key=hkey(d);if(money<HPRICE){toast('This house costs $'+HPRICE,2);return}houseReq('buy',{key},r=>{if(r.ok){money-=HPRICE;toast('You bought this house! Go in and use the safe.',3.5);refreshHouseTags();saveGame()}else toast(r.msg||'Cannot buy',2)})}
function refreshHouseTags(){for(const ck of CHK.values())for(const d of ck.doors){if(d.type!=='home')continue;const h=HOUSES.get(hkey(d)),tk=h?h.o+h.n:'';if(d.tagKey===tk)continue;if(d.tag){scene.remove(d.tag);d.tag=null}d.tagKey=tk;
  if(h){d.tag=nameTag((h.o===PID?'★ ':'')+h.n+"'s house");d.tag.position.set(d.x,5.8+d.y0,d.z);scene.add(d.tag);ck.objs.push(d.tag)}}}
function exitDoor(e){const dr=e.door;if(dr){const i=dr.pool.indexOf(e);if(i>=0)dr.pool.splice(i,1)}e.hidden=false;e.go=null;e.door=null;if(dr){e.x=dr.x;e.z=dr.z;e.h=dr.sgn>0?0:Math.PI}e.m.visible=true;e.st='walk'}
function pedAtDoor(dr){let best=null,bd=0;for(const e of peds)if(e.role==='civ'&&e.rel&&!e.dead&&!e.hidden&&!e.off&&!e.fly){const d=Math.hypot(e.x-dr.x,e.z-dr.z);if(d>bd){bd=d;best=e}}if(best){best.x=dr.x;best.z=dr.z;best.h=dr.sgn>0?0:Math.PI;best.st='walk'}}
// the safe: keypad + passcode
const SAFE={d:null,code:'',buf:'',mode:'',bal:0};
function safeUI(msg){const open=SAFE.mode==='open';$('sDisp').textContent=open?'$'+SAFE.bal:'●'.repeat(SAFE.buf.length)+'○'.repeat(4-SAFE.buf.length);$('sMsg').textContent=msg||({vault:'Enter the 4-digit vault code',set:'Choose a 4-digit passcode',enter:'Enter passcode',visit:'Enter the door code',doorset:'Set a 4-digit door code (0000 removes it)'}[SAFE.mode]||'Safe balance · wallet $'+money);
  $('sKeys').style.display=open?'none':'grid';$('sAct').style.display=open?'flex':'none'}
function openSafe(d){SAFE.d=d;SAFE.code='';SAFE.buf='';houseReq('open',{key:hkey(d),code:''},r=>{if(r.ok){if(r.nocode)SAFE.mode='set';else{SAFE.mode='open';SAFE.bal=r.m}}else if(r.need)SAFE.mode='enter';else{toast(r.msg||'Cannot open the safe',2);return}state='safe';show('safe');safeUI('')})}
function openKeypad(d,mode){SAFE.d=d;SAFE.code='';SAFE.buf='';SAFE.mode=mode;state='safe';show('safe');safeUI('')}
function vaultTry(){if(T<VLOCK){safeUI('Alarm lockdown — wait a minute');SAFE.buf='';return}
  if(SAFE.buf===SAVE.vault){closeSafe();if(inv.rift){toast('The vault is empty',2);return}inv.rift=1;ammo.rift=10;saveGame();toast('You got the Rift Gun! 10 portals — recharge it at your house',6);return}
  SAVE.vf=(SAVE.vf||0)+1;SAFE.buf='';if(SAVE.vf>=3){SAVE.vf=0;VLOCK=T+60;heat=Math.max(heat,300);toast('ALARM! The vault is locked and soldiers are coming',3.5);closeSafe()}else safeUI('Wrong code — '+(3-SAVE.vf)+' tries left')}
function safeOK(){const key=SAFE.d?hkey(SAFE.d):'';if(SAFE.buf.length!==4){safeUI('Use 4 digits');return}
  if(SAFE.mode==='vault'){vaultTry();return}
  if(SAFE.mode==='visit'){const d=SAFE.d;houseReq('unlock',{key,code:SAFE.buf},r=>{if(r.ok){closeSafe();withFade(()=>enterInterior(d.type,{x:d.x,z:d.z,cy:d.sgn>0?0:Math.PI},d))}else{SAFE.buf='';safeUI(r.msg)}});return}
  if(SAFE.mode==='doorset'){houseReq('setdoor',{key,code:SAFE.buf==='0000'?'':SAFE.buf},r=>{if(r.ok){toast(SAFE.buf==='0000'?'Door code removed — only you can enter':'Door code set — friends with the code can enter',3);closeSafe();refreshHouseTags()}else{SAFE.buf='';safeUI(r.msg)}});return}
  if(SAFE.mode==='set')houseReq('setcode',{key,code:SAFE.buf},r=>{if(r.ok){SAFE.code=SAFE.buf;houseReq('open',{key,code:SAFE.code},rr=>{SAFE.bal=rr.m||0;SAFE.mode='open';safeUI('Passcode set — your safe is locked with it')})}else{SAFE.buf='';safeUI(r.msg)}});
  else houseReq('open',{key,code:SAFE.buf},r=>{if(r.ok){SAFE.code=SAFE.buf;SAFE.bal=r.m;SAFE.mode='open';safeUI('Unlocked')}else{SAFE.buf='';safeUI(r.msg)}})}
function safeMove(kind,amt){const key=hkey(SAFE.d);if(amt==='all')amt=kind==='dep'?money:SAFE.bal;amt=Math.floor(amt);if(amt<=0){safeUI('Nothing to move');return}if(kind==='dep'&&money<amt){safeUI('Not enough cash on you');return}
  houseReq(kind,{key,code:SAFE.code,amt},r=>{if(r.ok){money+=kind==='dep'?-amt:amt;SAFE.bal=r.m;saveGame();safeUI((kind==='dep'?'Deposited $':'Withdrew $')+amt)}else safeUI(r.msg)})}
function closeSafe(){SAFE.code='';SAFE.buf='';hide();state='play'}
document.querySelectorAll('#sKeys button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='C')SAFE.buf='';else if(k==='OK'){safeOK();return}else if(SAFE.buf.length<4)SAFE.buf+=k;safeUI('')});
document.querySelectorAll('#sAct button[data-a]').forEach(b=>b.onclick=()=>{const[kind,amt]=b.dataset.a.split(':');safeMove(kind,amt==='all'?'all':+amt)});
$('tixClose').onclick=closeTix;$('launchClose').onclick=closeLaunch;$('phbtn').onclick=openPhone;$('phClose').onclick=closePhone;$('phQ').oninput=phoneRender;$('phClear').onclick=()=>{WP=null;toast('GPS cleared',1.5);closePhone()};document.querySelectorAll('#phChips button').forEach(b=>b.onclick=()=>{$('phQ').value=b.dataset.q;phoneRender()});$('wardClose').onclick=closeWard;$('decoClose').onclick=closeDeco;$('bWard').onclick=()=>{hide();state='play';openWard()};$('sLock').onclick=closeSafe;$('sClose').onclick=closeSafe;

// ---------- gameplay actions ----------
function toast(s,t=2){const m=$('msg');m.textContent=s;m.style.opacity=1;toastT=t}
function crime(n){if(!n||crimeCD>0)return;crimeCD=.4;seen=0;let w=false;
  for(const c of cars)if(c.kind==='cop'&&Math.hypot(c.x-p.x,c.z-p.z)<80){w=true;break}
  if(!w)for(const e of peds)if(!e.dead&&!e.off&&Math.hypot(e.x-p.x,e.z-p.z)<(e.role==='cop'?80:e.role==='gang'?0:22)){w=true;break}
  heat=Math.min(900,heat+n*(w?28:7))}
function hurt(a){if(drv&&drv.t!=='bike')return;hp-=a;dmgF=.5}
function kill(e){if(e.dead)return;e.dead=1;e.t=6;e.m.rotation.x=-1.5;money+=Math.round(rnd(20,80));if(e.role==='cop')crime(2);else if(e.role!=='gang')crime(1);
  if(e.wp)mkPk(e.wp,e.x,e.z);e.wp=null;e.m.gun.visible=false}
function eject(c){c.m.drv.visible=false;let b=null,bd=-1;
  for(const e of peds)if(e.role==='civ'&&!e.off&&!e.dead&&!e.temp&&!e.hidden){const d=Math.hypot(e.x-p.x,e.z-p.z);if(d>bd){bd=d;b=e}}
  if(!b)return;const sx=Math.cos(c.h),sz=-Math.sin(c.h);b.x=c.x+sx*2.6;b.z=c.z+sz*2.6;b.y=.5;b.fly=1;b.vx=sx*6;b.vz=sz*6;b.vy=4;b.st='down';b.t=1.5;b.hp=2}
function damageCar(c,amt,by){if(c.t==='bike'||c.kind==='wreck'||amt<=0)return;c.hp-=amt*(c.arm||1);if(by)c.by=1;
  if(c.hp<=0&&!c.burn){c.hp=0;c.burn=1;c.bt=rnd(5,7);if(c===drv)toast('CAR ON FIRE — GET OUT!',3);else if(c.kind==='traf')eject(c)}}
function dmg(t,d){if(t.tag){netHit(t,d);return}if(t.kind){damageCar(t,d*10,1);if(t.kind==='cop')crime(1);return}
  t.hp-=d;if(t.hp<=0)kill(t);else{if(t.role==='gang'||t.role==='cop'){t.hostile=1;crime(t.role==='cop'?1:0)}else{t.st='flee';t.t=7}}}
function explode(c){const wasCop=c.kind==='cop',R2=10;boom(c.x,c.gy+c.alt,c.z);shake=Math.max(shake,clamp(1-c.dd/50,0,1)*1.2);
  for(const e of peds){if(e.dead||e.off||e.hidden)continue;const d=Math.hypot(e.x-c.x,e.z-c.z);if(d<R2){const k=d||1;e.fly=1;e.vx=(e.x-c.x)/k*12;e.vz=(e.z-c.z)/k*12;e.vy=8;if(c.by)kill(e);else{e.dead=1;e.t=6;e.m.rotation.x=-1.5}}}
  for(const o of cars){if(o===c||o.kind==='wreck')continue;const d=Math.hypot(o.x-c.x,o.z-c.z);if(d<R2)damageCar(o,70*(1-d/R2),c.by)}
  if(!dead){const d=Math.hypot(p.x-c.x,p.z-c.z);if(d<R2&&(!drv||drv===c||drv.t==='bike')){hp-=Math.round(90*(1-d/R2)*(drv===c?.35:1));dmgF=1}}
  if(drv===c){drv=null;pm.visible=true;p.x=c.x+Math.cos(c.h)*(c.r+1);p.z=c.z-Math.sin(c.h)*(c.r+1);p.y=0;p.vy=0}
  if(wasCop&&c.by){money+=150;crime(1);toast('Cop car destroyed +$150',1.5)}else if(c.by)crime(2);
  if(c.armored){for(let i=0;i<10;i++)spawnCashAt(c.x+rnd(-3,3),c.z+rnd(-3,3));toast('Armored truck destroyed — grab the cash!',3)}
  c.kind='wreck';c.burn=0;c.v=0;c.wt=40;c.hp=0;c.m.children[0].material=PBL({color:0x151515});if(c.m.rb)c.m.rb.forEach(r=>r.visible=false)}
function attack(){if(drv&&(drv.t==='tank'||drv.t==='heli')){vehFire(drv);return}const w=W[cur];if(drv&&w.me)return;if(!w.me){if((ammo[cur]|0)<=0){toast('No ammo',.8);return}ammo[cur]--;if(w.rpg){fireRPG();return}if(w.rift){fireRift();return}}else{p.atk=.28;p.hand^=1}
  noise.t=T;noise.x=p.x;noise.z=p.z;const sp=w.sp||0,gy=(drv?drv.gy:fy(p.x,p.z))+p.y;
  for(let n=0;n<(w.pl||1);n++){const a=p.h+rnd(-sp,sp),dx=Math.sin(a),dz=Math.cos(a);let best=null,bd=w.rg;
    const tryT=(t,rad)=>{if(t.dead||t.off||t.hidden||t.fly||t===drv||t.kind==='wreck')return;const rx=t.x-p.x,rz=t.z-p.z,al=rx*dx+rz*dz,pp=Math.abs(rx*dz-rz*dx);if(al>.3&&al<bd&&pp<rad){bd=al;best=t}};
    if(!w.me)for(const c of cars){if(c.t==='bike'||c===drv)continue;if(c.t==='heli'&&c.alt>2){tryT(c,c.rw+.3);continue}const sn2=Math.sin(c.h),cs2=Math.cos(c.h);
      for(let k=-1;k<=1;k++){if(!c.ro&&k)continue;const rx=c.x+sn2*c.ro*k-p.x,rz=c.z+cs2*c.ro*k-p.z,al=rx*dx+rz*dz,pp=Math.abs(rx*dz-rz*dx);if(al>.3&&al<bd&&pp<c.rw+.1){bd=al;best=c}}}
    for(const e of peds)tryT(e,.7);if(NET.on)for(const r of NET.remote.values())if(r.s&&!r.s.it&&(!r.s.v||r.s.v.t==='bike'))tryT(r,.65);
    if(!w.me&&!n){tr.geometry.setFromPoints([new THREE.Vector3(p.x+dx*.6,gy+1.3,p.z+dz*.6),new THREE.Vector3(p.x+dx*bd,gy+1.3,p.z+dz*bd)]);tr.visible=true;trT=.06;if(NET.on)netFire(p.x+dx*.6,gy+1.3,p.z+dz*.6,p.x+dx*bd,gy+1.3,p.z+dz*bd)}
    if(best)dmg(best,w.d)}}
let lastBlk=null;
function losBlocked(x0,z0,x1,z1,ign){lastBlk=null;const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L;
  for(const c of cars){if(c===ign||c.t==='bike'||(c.t==='heli'&&c.alt>2)||Math.abs(c.x-x0)>L+6||Math.abs(c.z-z0)>L+6)continue;const sn=Math.sin(c.h),cs=Math.cos(c.h);
    for(let k=-1;k<=1;k++){if(!c.ro&&k)continue;const cx=c.x+sn*c.ro*k,cz=c.z+cs*c.ro*k,t=clamp((cx-x0)*ux+(cz-z0)*uz,0,L);if(t<1||t>L-.3)continue;if(Math.hypot(cx-(x0+ux*t),cz-(z0+uz*t))<c.rw+.1){lastBlk=c;return t}}}
  for(let t=1.5;t<L;t+=1.5){const x=x0+ux*t,z=z0+uz*t;for(const b of boxAt(x,z))if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&b.h>1.5)return t}
  return -1}
const NTR=[];for(let i=0;i<6;i++){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xffe9a0}));l.frustumCulled=false;l.visible=false;scene.add(l);NTR.push({l,t:0})}
let ntri=0;function addTracer(x0,y0,z0,x1,y1,z1){const q=NTR[ntri=(ntri+1)%6];q.l.geometry.setFromPoints([new THREE.Vector3(x0,y0,z0),new THREE.Vector3(x1,y1,z1)]);q.l.visible=true;q.t=.07}
function npcShot(e,d){noise.t=T;noise.x=e.x;noise.z=e.z;const gy=fy(e.x,e.z),py=(INT?0:drv?drv.gy:fy(p.x,p.z))+p.y,L=Math.hypot(p.x-e.x,p.z-e.z)||1,bl=losBlocked(e.x,e.z,p.x,p.z,drv),t=bl>=0?bl:L;
  const dm=e.wp==='smg'?3.5:e.wp==='shotgun'?(L<14?14:0):6;addTracer(e.x,gy+1.3,e.z,e.x+(p.x-e.x)/L*t,py+1.1,e.z+(p.z-e.z)/L*t);
  if(bl>=0){if(lastBlk)damageCar(lastBlk,dm*2.5,0)}else if(Math.random()<clamp(.75-L*.02,.25,.7)){if(drv&&drv.t!=='bike')damageCar(drv,dm*2.5,0);else hurt(dm)}}
function pushCars(e,r){let hit=false;for(const c of cars){if(c===drv||(c.t==='heli'&&c.alt>1.5))continue;const dx=e.x-c.x,dz=e.z-c.z,lim=c.L*.5+r+.5;if(dx>lim||dx<-lim||dz>lim||dz<-lim)continue;const sn=Math.sin(c.h),cs=Math.cos(c.h);
    for(let k=-1;k<=1;k++){if(!c.ro&&k)continue;const cx=c.x+sn*c.ro*k,cz=c.z+cs*c.ro*k;let ex=e.x-cx,ez=e.z-cz,d=Math.hypot(ex,ez);const m=c.rw+r;
      if(d<m){if(d<1e-3){ex=1;ez=0;d=1}e.x+=ex/d*(m-d);e.z+=ez/d*(m-d);hit=true;if(e===p&&Math.abs(c.v)>5&&p.hitT<=0){p.hitT=.6;hurt(Math.abs(c.v)*1.3)}}}}return hit}
const PORTALS=[null,null];let portN=0,portCD=0;
const swirl=(c1,c2)=>ctex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.35,c1);gr.addColorStop(.8,c2);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=3;for(let k=0;k<3;k++){g.beginPath();for(let a=0;a<6;a+=.2){const r=6+a*9+k*3,t=a+k*2.1;g.lineTo(64+Math.cos(t)*r,64+Math.sin(t)*r)}g.stroke()}},[1,1]);
const PTEX=[swirl('rgba(150,90,255,.9)','rgba(80,30,200,.7)'),swirl('rgba(40,230,200,.9)','rgba(10,140,150,.7)')],PCOL=[0x9a5aff,0x23e0c0];
function clearPortals(){for(let i=0;i<2;i++)if(PORTALS[i]){scene.remove(PORTALS[i].m);PORTALS[i]=null}}
function placePortal(slot,h){if(PORTALS[slot])scene.remove(PORTALS[slot].m);const g=new THREE.Group(),disc=new THREE.Mesh(new THREE.CircleGeometry(.9,28),new THREE.MeshBasicMaterial({map:PTEX[slot],transparent:true,depthWrite:false,side:2})),ring=new THREE.Mesh(new THREE.TorusGeometry(.92,.08,8,28),new THREE.MeshBasicMaterial({color:PCOL[slot]}));g.add(disc,ring);
  if(h.ny<.5)g.scale.set(1,1.5,1);g.position.set(h.x,h.y+(h.ny>.5?.05:0),h.z);g.lookAt(h.x+h.nx,h.y+h.ny,h.z+h.nz);g.userData.disc=disc;scene.add(g);PORTALS[slot]={x:h.x,y:h.y,z:h.z,nx:h.nx,ny:h.ny,nz:h.nz,m:g,slot}}
function fireRift(){if(INT){ammo.rift++;toast('The Rift Gun does not work indoors',1.5);return}
  const sn=Math.sin(p.h),cs=Math.cos(p.h),eye=(drv?drv.gy:fy(p.x,p.z))+p.y+1.55,dy=S.fp?Math.sin(camPitch):-.05,cp=S.fp?Math.cos(camPitch):1;let hit=null;
  for(let t=1;t<=80&&!hit;t+=.5){const x=p.x+sn*cp*t,z=p.z+cs*cp*t,y=eye+dy*t,gnd=fy(x,z);if(y<=gnd+.05){hit={x,y:gnd+.04,z,nx:0,ny:1,nz:0};break}
    for(const b of boxAt(x,z)){if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y<b.h){const a=x-b.x0,c=b.x1-x,d=z-b.z0,e=b.z1-z,m=Math.min(a,c,d,e);let nx=0,nz=0,px=x,pz=z;if(m===a){nx=-1;px=b.x0}else if(m===c){nx=1;px=b.x1}else if(m===d){nz=-1;pz=b.z0}else{nz=1;pz=b.z1}
      const g0=fy(px,pz);hit={x:px+nx*.03,y:clamp(y,g0+1.2,Math.max(g0+1.2,b.h-1.2)),z:pz+nz*.03,nx,ny:0,nz};break}}}
  if(!hit){ammo.rift++;toast('No surface in range',1);return}
  const slot=portN%2;portN++;placePortal(slot,hit);shake=Math.max(shake,.15);toast('Rift '+(slot?'B':'A')+' opened — '+(ammo.rift|0)+' left',1.2)}
function exitPortal(o){if(o.ny>.5){p.x=o.x;p.z=o.z;p.y=.3;p.vy=5.5}else{p.x=o.x+o.nx*1.3;p.z=o.z+o.nz*1.3;p.y=Math.max(0,o.y-1.1-fy(p.x,p.z));p.vy=0;camYaw=Math.atan2(o.nx,o.nz);p.h=camYaw}push(p,.5,undefined,true)}
function portalStep(dt){portCD-=dt;for(const po of PORTALS)if(po)po.m.userData.disc.rotation.z+=dt*(po.slot?-2:2);
  const A=PORTALS[0],B=PORTALS[1];if(!A||!B||drv||PASS||portCD>0||INT||PLANET&&0)return;const feet=fy(p.x,p.z)+p.y;
  for(let i=0;i<2;i++){const po=PORTALS[i],ot=PORTALS[1-i],rx=p.x-po.x,rz=p.z-po.z;let enter=false;
    if(po.ny>.5)enter=Math.hypot(rx,rz)<1.1&&feet<=po.y+.35;else{const side=rx*po.nx+rz*po.nz,lat=Math.abs(rx*po.nz-rz*po.nx);enter=side<.8&&side>-.2&&lat<1&&Math.abs(feet+1-po.y)<1.7}
    if(enter){exitPortal(ot);portCD=.8;break}}}
function fireRPG(){const sn=Math.sin(p.h),cs=Math.cos(p.h),gy=(drv?drv.gy:fy(p.x,p.z))+p.y;let vy=0,best=null,bd=170;
  for(const c of cars){if(c===drv||c.kind==='wreck')continue;const rx=c.x-p.x,rz=c.z-p.z,al=rx*sn+rz*cs;if(al<8||al>bd)continue;if(Math.abs(rx*cs-rz*sn)<al*.3){bd=al;best=c}}
  if(best)vy=(best.gy+best.alt+1.2-(gy+1.5))/(bd/60);
  mkShot(p.x+sn*1.2,gy+1.5,p.z+cs*1.2,sn*60,vy,cs*60,0,1,9,null,130);shake=Math.max(shake,.3);noise.t=T;noise.x=p.x;noise.z=p.z;crime(1)}
function swap(){let i=ORD.indexOf(cur);do{i=(i+1)%ORD.length}while(!inv[ORD[i]]);cur=ORD[i]}
function jump(){if(!drv&&!dead&&!swim&&state==='play'&&p.y===0)p.vy=6.5}
function action(){if(dead||state!=='play')return;
  if(PASS){leavePass();return}
  if(INT){const a=nearAct();if(a)a.fn();return}
  if(drv){{const k=nearKiosk(1);if(k&&k.need&&k.need()){k.fn();return}}if((drv.t==='heli'||drv.t==='plane')&&drv.alt>3){toast('Land before exiting',1.2);return}if(drv.t==='plane'&&drv.v>12){toast('Slow down first',1.2);return}const c=drv;p.x=c.x+Math.cos(c.h)*(c.r+1);p.z=c.z-Math.sin(c.h)*(c.r+1);push(p,.5);c.kind=c.burn?'own':'own';c.m.drv.visible=false;drv=null;pm.visible=true;p.y=0;p.vy=0;return}
  {const k=nearKiosk(0);if(k){k.fn();return}}
  {const dr=nearDoor();if(dr){enterDoor(dr);return}}
  let b=null,bd=3;for(const c of cars){if(c.kind==='wreck'||c.burn||c.drown)continue;const d=Math.hypot(c.x-p.x,c.z-p.z)-c.r;if(d<bd){bd=d;b=c}}
  let g=null,gd=2.6;for(const e of peds){if(e.dead||e.fly||e.off||e.hidden||!e.wp)continue;const d=Math.hypot(e.x-p.x,e.z-p.z);if(d<gd){gd=d;g=e}}
  if(g&&(!b||gd<bd+2)){inv[g.wp]=1;ammo[g.wp]=(ammo[g.wp]|0)+(W[g.wp].a||0);toast('Stole '+W[g.wp].n,1.2);g.wp=null;g.m.gun.visible=false;crime(1);
    if(g.role==='gang'||g.role==='cop')g.hostile=1;else{g.st='flee';g.t=8}return}
  if(b){if(b.kind==='traf'||b.kind==='cop'){eject(b);toast('Carjacked!',1.2);crime(b.kind==='cop'||b.t==='police'?2:1)}else if(b.t==='police')crime(1);
    b.kind='me';b.ck=null;drv=b;pm.visible=b.t==='bike';b.m.drv.visible=false}else if(NET.on)boardRemote()}
function respawn(){if(PLANET)leavePlanet(true);if(INT){for(const m of INT.objs)scene.remove(m);cbx.delete(INT.key);INT=null}dead=false;hp=100;money-=Math.min(money,250);wanted=0;heat=0;if(drv){drv.kind='own';drv=null}pm.visible=true;p.y=0;p.vy=0;
  for(let i=cars.length-1;i>=0;i--)if(cars[i].kind==='cop')rm(cars[i]);for(let i=peds.length-1;i>=0;i--)if(peds[i].temp){scene.remove(peds[i].m);peds.splice(i,1)}
  p.x=HOSP.x;p.z=HOSP.z;$('msg').style.opacity=0}

// ---------- vehicle physics ----------
const _q={x:0,z:0};
function carPush(c,alt,dt){const sn=Math.sin(c.h),cs=Math.cos(c.h);let dx=0,dz=0,n=0;
  for(let k=-1;k<=1;k++){if(!c.ro&&k)continue;_q.x=c.x+sn*c.ro*k;_q.z=c.z+cs*c.ro*k;const ox=_q.x,oz=_q.z;if(push(_q,c.rw,alt,c.t!=='boat',c.t==='boat')){dx+=_q.x-ox;dz+=_q.z-oz;n++}}
  if(!n)return false;dx/=n;dz/=n;c.x+=dx;c.z+=dz;const f=clamp(Math.hypot(dx,dz)/(Math.abs(c.v)*dt+.001),0,1),spd=Math.abs(c.v);
  if(spd>10&&f>.4)damageCar(c,(spd-10)*2.2*f,c===drv);c.v*=1-f*.5;return true}
function traf(c,dt){const ax=c.ax,dxs=ax?0:c.s,dzs=ax?c.s:0;let go=c.burn?0:1;
  if(go)for(const o of cars){if(o===c)continue;const rx=o.x-c.x,rz=o.z-c.z,al=rx*dxs+rz*dzs,pp=Math.abs(rx*dzs-rz*dxs);if(al>0&&al<9+c.r&&pp<3.2){go=0;break}}
  {const rx=p.x-c.x,rz=p.z-c.z,al=rx*dxs+rz*dzs,pp=Math.abs(rx*dzs-rz*dxs);if(!drv&&al>0&&al<8&&pp<2.5)go=0}
  c.v+=((go?11:0)-c.v)*Math.min(1,3*dt);if(ax)c.z+=c.s*c.v*dt;else c.x+=c.s*c.v*dt;
  const al=ax?c.z:c.x,cr=ax?c.x:c.z,lane=Math.round(cr/P)*P+(ax?-c.s:c.s)*4,nc=cr+(lane-cr)*Math.min(1,3*dt);if(ax)c.x=nc;else c.z=nc;
  c.h+=ad(Math.atan2(dxs,dzs),c.h)*Math.min(1,6*dt);
  if(c.s*(al-c.tgt)>=0){const Xc=ax?Math.round(cr/P)*P:c.tgt,Zc=ax?c.tgt:Math.round(cr/P)*P,opts=[];
    for(const o of[[ax,c.s,3],[1-ax,1,1],[1-ax,-1,1]]){if(isUrb(Xc+(o[0]?0:o[1])*40,Zc+(o[0]?o[1]:0)*40))opts.push(o)}
    let pk=[ax,-c.s,1];if(opts.length){let tw=0;for(const o of opts)tw+=o[2];let r=Math.random()*tw;pk=opts[0];for(const o of opts){r-=o[2];if(r<=0){pk=o;break}}}
    c.ax=pk[0];c.s=pk[1];nextT(c)}}
function cop(c,dt){const tx=p.x-c.x,tz=p.z-c.z,d=Math.hypot(tx,tz);
  if(c.t==='heli'){if(wanted>0&&!dead&&!c.burn&&d<260){c.h+=clamp(ad(Math.atan2(tx,tz),c.h),-1,1)*1.8*dt;c.v+=((d>25?30:d>8?8:0)-c.v)*Math.min(1,1.2*dt);c.alt+=(40-c.alt)*Math.min(1,.8*dt);if(d<55)hurt(dt*(2+wanted))}
    else{c.v+=(25-c.v)*dt;c.alt+=(60-c.alt)*dt;c.life=(c.life||0)+dt}
    if(c.burn){c.alt=Math.max(0,c.alt-dt*14);c.v*=1-dt;if(c.alt<=.1)c.bt=Math.min(c.bt,.2)}
    c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;c.px+=((c.v>5?.15:0)-c.px)*Math.min(1,3*dt);c.m.rot.rotation.y+=dt*30;c.m.trot.rotation.x+=dt*40;return}
  if(wanted>0&&!dead&&!c.burn&&d<170){if(c.rev>0){c.rev-=dt;c.v=-7;c.h+=dt*1.6}else{c.h+=clamp(ad(Math.atan2(tx,tz),c.h),-1,1)*2.6*dt;c.v+=((d>10?(c.t==='tank'?9:18+wanted*3):0)-c.v)*Math.min(1,2*dt)}
    if(d<(drv?9:16)&&!air)hurt(dt*(3+wanted*1.5))}else{c.v+=((c.burn?0:14)-c.v)*dt;c.life=(c.life||0)+dt}
  if(c.t==='tank'){c.m.tur.rotation.y=ad(Math.atan2(tx,tz),c.h);if(wanted>0&&!dead&&!c.burn&&d<85){c.ft-=dt;if(c.ft<=0){c.ft=3.2;const l=d||1;mkShot(c.x+tx/l*3.6,c.gy+1.9,c.z+tz/l*3.6,tx/l*70,.5,tz/l*70,0,0,7,c,110)}}}
  c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;if(carPush(c,undefined,dt)&&wanted>0&&d>10)c.rev=.6}
function flash(c){if(c.m.rb&&!c.burn){const a=(T*8|0)%2==0;c.m.rb[0].visible=a;c.m.rb[1].visible=!a}}
function drownCheck(c,dt){if(c.t==='heli'||c.t==='plane'||c.t==='boat'||c.kind==='wreck'||c.alt>0)return false;if(!c.drown&&gh(c.x,c.z)>-1.2)return false;
  if(!c.drown)c.drown=.01;if(c===drv){drv=null;c.kind='own';pm.visible=true;p.y=0;p.vy=0;toast('Your vehicle sank!',2.5)}
  c.drown+=dt;c.sink=Math.min(3.5,c.drown*.8);c.v*=1-dt*2;if(Math.random()<dt*6)emit(2,c.x+rnd(-1,1),-.5,c.z+rnd(-1,1));if(c.drown>6){rm(c);return true}return false}
function hazard(c,dt){if(c.t==='bike')return;
  if(c.kind==='wreck'){c.wt-=dt;if(c.wt<=0){rm(c);return}}
  else if(c.burn){c.bt-=dt;if(c.bt<=0){explode(c);return}}
  if(c.dd>90)return;const sn=Math.sin(c.h),cs=Math.cos(c.h),ex=c.x+sn*c.L*.3,ez=c.z+cs*c.L*.3,ey=c.gy+c.alt+1;c.pe-=dt;if(c.pe>0)return;
  if(c.kind==='wreck'){c.pe=.2;emit(0,c.x,ey,c.z);if(c.burnFx)emit(1,c.x+rnd(-.5,.5),ey-.3,c.z+rnd(-.5,.5))}else if(c.burn){c.pe=.07;emit(1,ex+rnd(-.4,.4),ey,ez+rnd(-.4,.4));if(Math.random()<.4)emit(0,ex,ey+.5,ez)}else if(c.hp<40){c.pe=.22;emit(0,ex,ey,ez)}}
function planeStep(c,ix,iy,brk,dt){const up=F.up||K.Space,grounded=c.alt<=.05;
  if(grounded){const tt=clamp(Math.max(iy,0)+(up?1:0),0,1);c.thr+=(tt-c.thr)*Math.min(1,2.5*dt);if(brk){c.thr=0;c.v*=Math.max(0,1-1.6*dt)}}
  else c.thr=clamp(c.thr+(up?.4:brk?-.4:0)*dt,.2,1);
  c.v+=(c.thr*c.vm-c.v)*Math.min(1,(grounded?.3:.4)*dt);if(grounded&&c.thr<.05)c.v*=Math.max(0,1-.9*dt);c.v=clamp(c.v,0,c.vm);
  if(grounded){c.h-=ix*dt*.9*Math.min(1,c.v/12);if(c.v>34&&iy>.2){c.vy=6;c.alt=.3}else c.vy=0}
  else{const lift=c.v>26,tv=lift?(Math.abs(iy)>.1?iy*c.v*.3:0):-16;c.vy+=(tv-c.vy)*Math.min(1,2.5*dt);c.alt=clamp(c.alt+c.vy*dt,0,400);c.h-=ix*dt*.75*Math.min(1,c.v/30);
    if(c.alt<=0){c.alt=0;if(c.vy<-11)damageCar(c,(-c.vy-11)*5,c===drv);c.vy=0}}
  c.px+=((c.alt>0?-c.vy*.02:0)-c.px)*Math.min(1,4*dt);c.rz+=((c.alt>0?ix*.5:0)-c.rz)*Math.min(1,4*dt);
  c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,c.alt,dt);p.y=c.alt;c.m.prop.rotation.z+=dt*(10+c.thr*60)}
function boatStep(c,ix,iy,brk,dt){c.v+=(iy>0?iy*c.ac*(1-Math.max(0,c.v)/c.vm):iy*10)*dt;c.v-=c.v*(iy?.35:.9)*dt;if(brk)c.v*=Math.max(0,1-3*dt);c.v=clamp(c.v,-6,c.vm);
  c.h-=ix*c.tr*dt*Math.min(1,Math.abs(c.v)/4)*Math.sign(c.v||1);c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,undefined,dt);
  c.rz+=(-ix*.15*Math.min(1,Math.abs(c.v)/10)-c.rz)*Math.min(1,3*dt);if(Math.abs(c.v)>3&&Math.random()<dt*20)emit(2,c.x-Math.sin(c.h)*2.6,-.5,c.z-Math.cos(c.h)*2.6);p.y=0}
function driveStep(c,ix,iy,brk,dt){
  if(c.t==='plane')planeStep(c,ix,iy,brk,dt);
  else if(c.t==='boat')boatStep(c,ix,iy,brk,dt);
  else if(c.t==='heli'){const up=F.up||K.Space,dn=brk;const tv=c.burn?-6:up?7:dn?-7:0;c.vy+=(tv-c.vy)*Math.min(1,3*dt);c.alt=clamp(c.alt+c.vy*dt,0,170);if(c.alt===0&&c.vy<0)c.vy=0;
    const lift=c.alt>.4;c.v+=((lift?iy*c.vm:0)-c.v)*Math.min(1,1.5*dt);if(lift)c.h-=ix*1.2*dt;c.px+=((lift?iy*.18:0)-c.px)*Math.min(1,4*dt);c.rz+=((lift?ix*.3:0)-c.rz)*Math.min(1,4*dt);
    c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,c.alt,dt);p.y=c.alt}
  else{if(c.fuel!==undefined&&c.fuel>0){c.fuel=Math.max(0,c.fuel-dt*(.05+.12*Math.abs(c.v)/c.vm));if(c.fuel===0)toast('Out of fuel! Find a gas station',3)}
    c.v+=(iy>0?iy*(c.fuel===undefined||c.fuel>0?c.ac:0)*(1-Math.max(0,c.v)/c.vm):iy*(c.v>0?40:14))*dt;c.v-=c.v*(iy?.3:.9)*dt;{const sn=Math.sin(c.h),cs=Math.cos(c.h),sl=(gh(c.x+sn*2,c.z+cs*2)-gh(c.x-sn*2,c.z-cs*2))/4;c.v-=clamp(sl,-1,1)*14*dt}
    if(brk)c.v*=Math.max(0,1-5*dt);c.v=clamp(c.v,-12,c.vm);
    c.h-=ix*c.tr*dt*Math.min(1,Math.abs(c.v)/6)*Math.sign(c.v);c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,undefined,dt);p.y=0}
  if(c.t==='tank')c.m.tur.rotation.y=ad(camYaw,c.h);
  c.steer=(c.steer||0)+(ix-(c.steer||0))*Math.min(1,8*dt);p.x=c.x;p.z=c.z;p.h=c.h}

// ---------- NPC behaviour ----------
function place(e,dx,dz){const vis=!e.off&&dx*dx+dz*dz<FAR*FAR;e.m.visible=vis;if(!vis)return;
  e.m.position.set(e.x,(e.dead&&!e.fly?.3:e.y)+fy(e.x,e.z),e.z);e.m.rotation.y=e.h;const near=dx*dx+dz*dz<1600;
  if(e.lod!==near){e.lod=near;e.m.l.visible=e.m.r.visible=e.m.al.visible=e.m.ar.visible=near}}
function pedUpdate(e,dt){if(e.off)return;
  if(e.hidden){const dr=e.door;if(!dr||!dr.ck.alive){e.hidden=false;e.door=null;relocPed(e);e.m.visible=true;return}if(T>e.inside)exitDoor(e);return}const dx=p.x-e.x,dz=p.z-e.z,d=Math.hypot(dx,dz);
  if(e.fly){e.y+=e.vy*dt;e.vy-=18*dt;e.x+=e.vx*dt;e.z+=e.vz*dt;e.vx*=1-1.2*dt;e.vz*=1-1.2*dt;e.m.rotation.x=-1.5;if(e.y<=0){e.y=0;e.fly=0}push(e,.4);return place(e,dx,dz)}
  if(e.dead){e.t-=dt;if(e.t<=0){if(e.temp){scene.remove(e.m);peds.splice(peds.indexOf(e),1);return}resetPed(e)}return place(e,dx,dz)}
  if(e.st==='down'){e.t-=dt;e.m.rotation.x=-1.5;if(e.t<=0){e.m.rotation.x=0;e.st='flee';e.t=6}return place(e,dx,dz)}
  if(e.temp&&wanted===0&&d>60){scene.remove(e.m);peds.splice(peds.indexOf(e),1);return}
  if(e.rel&&d>150){relocPed(e);return}
  if(d>130){e.m.visible=false;return}
  let sp=1.7;
  if(e.st==='flee'){sp=4.5;e.t-=dt;if(e.t<=0)e.st='walk';e.h=Math.atan2(-dx,-dz)+Math.sin(T*3+e.ph)*.8}
  else{if(e.role!=='cop'&&e.role!=='gang'&&T-noise.t<.4&&Math.hypot(e.x-noise.x,e.z-noise.z)<30){e.st='flee';e.t=6}
    const host=!dead&&!air&&((e.role==='cop'&&wanted>0&&d<90)||(e.role==='gang'&&d<26&&(e.hostile||d<12))||(e.hostile&&d<30));
    if(host&&e.wp!==null){e.h=Math.atan2(dx,dz);sp=d>8?5:0;if(d<(e.wp==='shotgun'?14:30)){e.ft=(e.ft||0)-dt;if(e.ft<=0){e.ft=e.wp==='smg'?.18:e.wp==='shotgun'?1:.55;npcShot(e,d)}}}
    else{e.turn-=dt;if(e.turn<=0){e.turn=rnd(1.5,4);e.h+=rnd(-1.2,1.2)}
      if(e.home){const hx=e.home.x-e.x,hz=e.home.z-e.z;if(Math.hypot(hx,hz)>e.home.r)e.h=Math.atan2(hx,hz)}
      if(e.role==='civ'&&e.rel&&!e.go&&Math.random()<dt*.05){const ck=CHK.get(ckey(Math.floor(e.x/CHS),Math.floor(e.z/CHS)));if(ck)for(const dr of ck.doors)if(dr.pool.length<5&&Math.hypot(dr.x-e.x,dr.z-e.z)<18){e.go=dr;break}}
      if(e.go){const gx=e.go.x-e.x,gz=e.go.z-e.z;e.h=Math.atan2(gx,gz);if(Math.hypot(gx,gz)<1.4){const dr=e.go;e.go=null;if(dr.pool.length<5){dr.pool.push(e);e.hidden=true;e.door=dr;e.inside=T+rnd(25,60);e.m.visible=false;return}}}}}
  e.x+=Math.sin(e.h)*sp*dt;e.z+=Math.cos(e.h)*sp*dt;if(push(e,.4)|pushCars(e,.4))e.h+=2.2;
  if(e.lod){e.ph+=dt*sp*3;const sw=Math.sin(e.ph)*.6*(sp>0?1:0);e.m.l.rotation.x=sw;e.m.r.rotation.x=-sw;e.m.l.sh.rotation.x=Math.max(0,-sw)*1.4;e.m.r.sh.rotation.x=Math.max(0,sw)*1.4;pose(e.m,e.wp,sw,-1,0)}
  if(drv&&drv.t!=='heli'&&Math.abs(drv.v)>4&&Math.hypot(e.x-drv.x,e.z-drv.z)<drv.r+.5){const v=Math.abs(drv.v),s=Math.sign(drv.v);
    e.fly=1;e.vx=Math.sin(drv.h)*v*s*.8;e.vz=Math.cos(drv.h)*v*s*.8;e.vy=4+v*.15;e.hp-=v>9?9:1;if(e.hp<=0)kill(e);else{crime(e.role==='gang'?0:1);e.st='down';e.t=2.5}}
  place(e,dx,dz)}

// ---------- camera (over-the-shoulder, zooms with speed and when aiming) ----------
let cD=6,cH=2,cS=0,cF=62;

// ---------- time of day, weather, rain, reflections ----------
const ENV={t:9,wx:'clear',cloud:.1,rain:0,wet:0,fog:0,flash:0,next:90,tc:.1,tr:0,tf:0,lt:6,night:0};
const _col=new THREE.Color(),_c2=new THREE.Color(),cTopD=new THREE.Color(0x2f6fcf),cHorD=new THREE.Color(0xcfe6ff),cTopN=new THREE.Color(0x0b1430),cHorN=new THREE.Color(0x24396a),cTopS=new THREE.Color(0x3b4a8f),cHorS=new THREE.Color(0xff9a55),cGrayD=new THREE.Color(0x7c8794),cGrayN=new THREE.Color(0x181d27);
const cSkyD=new THREE.Color(0xcfe6ff),cSkyN=new THREE.Color(0x4a62a0),cGrD=new THREE.Color(0x6b5a45),cGrN=new THREE.Color(0x232838),lampDay=new THREE.Color(0x777770),lampNight=new THREE.Color(0xffe6a8);
let skyT=-9;
const skyPos=SKYG.attributes.position,skyCol=SKYG.attributes.color;
function skyPaint(top,hor){if(GFX){GFX.top.copy(top);GFX.hor.copy(hor)}for(let i=0;i<skyPos.count;i++){const t=clamp(skyPos.getY(i)/150,0,1),k=Math.pow(t,.6);skyCol.setXYZ(i,hor.r+(top.r-hor.r)*k,hor.g+(top.g-hor.g)*k,hor.b+(top.b-hor.b)*k)}skyCol.needsUpdate=true}
const HL=new THREE.SpotLight(0xfff2cc,0,80,.55,.6,1);scene.add(HL,HL.target);
function weatherStep(dt){const E=ENV;E.next-=dt;
  if(E.next<=0){E.next=rnd(110,260);const r=Math.random();E.wx=r<.45?'clear':r<.65?'cloudy':r<.87?'rain':r<.95?'storm':'fog';
    const T_={clear:[.1,0,0],cloudy:[.7,0,0],rain:[.85,.7,.1],storm:[1,1,.2],fog:[.5,0,.85]}[E.wx];E.tc=T_[0];E.tr=T_[1];E.tf=T_[2];if(E.wx==='rain'||E.wx==='storm')toast(E.wx==='storm'?'A storm is rolling in':'It starts to rain',2.5)}
  E.cloud+=(E.tc-E.cloud)*Math.min(1,dt*.12);E.rain+=(E.tr-E.rain)*Math.min(1,dt*.15);E.fog+=(E.tf-E.fog)*Math.min(1,dt*.1);E.wet+=((E.rain>.1?1:0)-E.wet)*Math.min(1,dt*(E.rain>.1?.12:.015));
  if(E.wx==='storm'){E.lt-=dt;if(E.lt<=0){E.lt=rnd(4,12);E.flash=1}}E.flash=Math.max(0,E.flash-dt*3.5)}
function envStep(dt){const E=ENV;if(PLANET){planetEnv();return}E.t=(E.t+dt*24/720)%24;weatherStep(dt);
  const a=(E.t-6)/12*Math.PI,e=Math.sin(a),dayF=clamp((e+.12)/.45,0,1),nightF=1-dayF,warm=Math.exp(-Math.pow((e-.04)/.2,2)),gc=Math.max(E.cloud*.8,E.rain),wet=E.wet;E.night=nightF;
  let dx,dy,dz;if(e>-.08){dx=Math.cos(a)*.8;dy=Math.max(.14,e);dz=.4}else{dx=-Math.cos(a)*.8;dy=Math.max(.16,-e);dz=-.4}const l=Math.hypot(dx,dy,dz);SD[0]=dx/l;SD[1]=dy/l;SD[2]=dz/l;
  if(e>-.08){sun.color.setRGB(1,.6+.36*(1-warm),.3+.55*(1-warm));sun.intensity=(1.2*clamp(e*3,0,1)+.06)*(1-.6*gc)*(1-.2*E.flash)}else{sun.color.setHex(0xa9c0ff);sun.intensity=.7*(1-.5*gc)}
  HEMI.color.copy(cSkyN).lerp(cSkyD,dayF);HEMI.groundColor.copy(cGrN).lerp(cGrD,dayF);HEMI.intensity=(.8+.2*dayF)*(1-.15*gc)+E.flash*1.1;
  if(INT){HEMI.intensity=1.15;HEMI.color.setHex(0xfff3e0);HEMI.groundColor.setHex(0x8a7a66);sun.intensity=.25;scene.fog.far=3000}
  else scene.fog.far=FOGB*(1-.72*E.fog-.3*E.rain);
  if(GFX&&scene.environment&&!INT)HEMI.intensity*=.6;
     if(skyT<0||T-skyT>.4){skyT=T;_col.copy(cTopN).lerp(cTopD,dayF).lerp(cTopS,warm*.55);_c2.copy(cHorN).lerp(cHorD,dayF).lerp(cHorS,warm*.8);
    const gr=_col.clone().copy(cGrayN).lerp(cGrayD,dayF);_col.lerp(gr,gc*.7);_c2.lerp(gr,gc*.75);if(E.flash>0){_col.lerp(cSkyD,E.flash*.6);_c2.lerp(cSkyD,E.flash*.7)}
    skyPaint(_col,_c2);scene.fog.color.copy(_c2);scene.background.copy(_c2);
    for(const c of CLOUDS){c.material.color.setScalar(1-.55*gc*(.4+.6*dayF)-.4*nightF);c.material.opacity=clamp(.5+.5*E.cloud,.3,1)}
    if(SUNSPR){SUNSPR.visible=e>-.05;SUNSPR.position.set(Math.cos(a)*105,Math.max(e,-.1)*105,45);SUNSPR.material.color.setRGB(1,.7+.3*(1-warm),.45+.55*(1-warm));SUNSPR.material.opacity=1-.85*gc}
    if(MOONSPR){MOONSPR.visible=e<.15;MOONSPR.position.set(-Math.cos(a)*105,Math.max(-e,-.1)*105,-45);MOONSPR.material.opacity=clamp(nightF*1.3,0,1)*(1-.8*gc)}
    if(STARP)STARP.material.opacity=nightF*(1-gc);
    for(const m of FM)m.emissiveIntensity=nightF*.95+(gc>.6?.12*dayF:0);LAMPM.color.copy(lampDay).lerp(lampNight,clamp(nightF*1.4,0,1));
    CPM.envMapIntensity=.6+.5*dayF+.3*wet;ASM.roughness=.93-.64*wet;ASM.envMapIntensity=.3+1.1*wet*(.3+.7*dayF);ASM.color.setScalar((CITYD?.6:1)*(1-.38*wet));PADM.roughness=.9-.55*wet;PADM.envMapIntensity=.25+1.0*wet*(.3+.7*dayF);PADM.color.setScalar(1-.3*wet)}
  R.toneMappingExposure=INT?1.1:1.12+.12*dayF-.1*gc+.3*nightF*(1-.5*gc);
  const night=nightF>.35&&drv&&drv.t!=='bike'&&drv.t!=='plane'&&drv.t!=='heli'&&drv.t!=='boat'&&!INT;
  if(night){const sn=Math.sin(drv.h),cs=Math.cos(drv.h);HL.intensity=1.5*nightF;HL.position.set(drv.x+sn*1.8,drv.gy+1.1,drv.z+cs*1.8);HL.target.position.set(drv.x+sn*24,drv.gy,drv.z+cs*24);HL.target.updateMatrixWorld()}else HL.intensity=0;
  rainStep(dt);puddleStep(dt)}
const RN=900,rainPos=new Float32Array(RN*6),rainOff=new Float32Array(RN*3),rainG=new THREE.BufferGeometry();
for(let i=0;i<RN;i++){rainOff[i*3]=rnd(-45,45);rainOff[i*3+1]=rnd(0,50);rainOff[i*3+2]=rnd(-45,45)}
rainG.setAttribute('position',new THREE.BufferAttribute(rainPos,3));
const rainL=new THREE.LineSegments(rainG,new THREE.LineBasicMaterial({color:0xaec6e8,transparent:true,opacity:.4,fog:false}));rainL.frustumCulled=false;rainL.visible=false;scene.add(rainL);
function rainStep(dt){const r=ENV.rain;if(r<.04||INT){rainL.visible=false;return}rainL.visible=true;rainL.material.opacity=.12+.4*r;const n=Math.floor(RN*clamp(r,.2,1)),cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,w=ENV.wx==='storm'?3:1;
  for(let i=0;i<RN;i++){let y=rainOff[i*3+1]-dt*(34+r*10);if(y<-6)y=50;rainOff[i*3+1]=y;const k=i*6,x=cx+rainOff[i*3],z=cz+rainOff[i*3+2],yy=i<n?cy-6+y:-999;
    rainPos[k]=x;rainPos[k+1]=yy;rainPos[k+2]=z;rainPos[k+3]=x-.06*w;rainPos[k+4]=yy-1.4;rainPos[k+5]=z-.03*w}
  rainG.attributes.position.needsUpdate=true}
const PUD=[],pudM=PBM({color:0x232b36,specular:0xaabbdd,shininess:160,envMap:SKYCUBE,reflectivity:.9,transparent:true,opacity:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(1,14),pudM);m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);PUD.push(m)}
let pudT=0;
function puddleStep(dt){pudM.opacity=clamp(ENV.wet*.85,0,.85);if(ENV.wet<.12||INT){for(const m of PUD)m.visible=false;return}pudT-=dt;if(pudT>0)return;pudT=.8;
  for(const m of PUD){if(!m.visible||Math.hypot(m.position.x-p.x,m.position.z-p.z)>130){const q=roadSpot();if(isUrb(q.x,q.z)){m.position.set(q.x+rnd(-4,4),.045,q.z+rnd(-4,4));m.scale.set(rnd(1.2,3),rnd(1,2.2),1);m.rotation.z=rnd(0,TAU);m.visible=true}}}}
// ---------- random events ----------
const EV={t:70,act:null,mk:null};
function spawnCashAt(x,z){const m=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0xffd200}));m.scale.set(.9,.9,.9);m.position.set(x,1.3,z);scene.add(m);cash.push({m,x,z,tmp:1})}
function evSpot(minD,maxD){for(let n=0;n<10;n++){const a=rnd(0,TAU),d=rnd(minD,maxD),x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;if(gh(x,z)>-.5)return{x,z}}return{x:p.x+60,z:p.z}}
function startEvent(){const r=Math.random(),E=EV;
  if(r<.34){const q=evSpot(90,150),m=new THREE.Group();m.add(box(1.3,1.1,1.3,0xd9822b,0,.55,0),box(1.35,.2,1.35,0xffffff,0,.7,0));const ch=new THREE.Mesh(CY(0,2.4,1.6,10),PBL({color:0xffffff,side:2}));ch.position.y=3.2;m.add(ch);m.position.set(q.x,fy(q.x,q.z)+90,q.z);scene.add(m);
    E.act={type:'drop',m,x:q.x,z:q.z,t:150,landed:false,te:0};E.mk={x:q.x,z:q.z,label:'SUPPLY DROP'};toast('Supply drop incoming! Check the map',3.5)}
  else if(r<.58){const c=spawnTraf();if(!c){return}c.armored=1;c.arm=.14;c.m.children[0].material=PBM({color:0x4b5058,shininess:60});E.act={type:'truck',c,t:170};E.mk={x:c.x,z:c.z,label:'ARMORED TRUCK'};toast('Armored truck spotted — destroy it for cash!',3.5)}
  else if(r<.8){const q=evSpot(70,120),a=mkCar('own','sedan',q.x,q.z,rnd(0,TAU),pick(colors)),b=mkCar('own','suv',q.x+2.5,q.z+3,rnd(0,TAU),pick(colors));
    for(const c of[a,b]){c.kind='wreck';c.hp=0;c.wt=75;c.burnFx=1;c.m.children[0].material=PBL({color:0x1a1a1a})}E.act={type:'crash',t:75};E.mk={x:q.x,z:q.z,label:'ACCIDENT'};toast('Car accident nearby',3)}
  else{const q=evSpot(30,50),gs=[];for(let i=0;i<3;i++){const e=mkPed('gang',q.x+rnd(-4,4),q.z+rnd(-4,4));e.hostile=1;gs.push(e)}E.act={type:'gang',gs,t:120};E.mk={x:q.x,z:q.z,label:'GANG AMBUSH'};toast('Gang ambush!',3)}}
function eventStep(dt){const E=EV;if(INT||PLANET||state!=='play'&&state!=='pause'){return}
  if(!E.act){E.t-=dt;if(E.t<=0&&!dead){E.t=rnd(90,180);startEvent()}return}
  const a=E.act;a.t-=dt;let done=a.t<=0;
  if(a.type==='drop'){if(!a.landed){const g=fy(a.x,a.z);a.m.position.y-=dt*7;if(a.m.position.y<=g+.65){a.m.position.y=g+.65;a.landed=true;a.m.children[2].visible=false}}
    else{a.te-=dt;if(a.te<=0){a.te=.14;emit(1,a.x,a.m.position.y+.8,a.z,2);emit(0,a.x,a.m.position.y+1.6,a.z,2.4)}if(Math.hypot(p.x-a.x,p.z-a.z)<3.2&&!drv){const m=Math.round(rnd(400,1200));money+=m;hp=100;for(const k of['pistol','smg','shotgun'])if(inv[k])ammo[k]=(ammo[k]|0)+W[k].a;toast('Supply crate: +$'+m+', health and ammo',3.5);done=true}}}
  else if(a.type==='truck'){const c=a.c;if(!cars.includes(c)||c.kind==='wreck'){done=true}else E.mk={x:c.x,z:c.z,label:'ARMORED TRUCK'};if(c.dd>260)done=true}
  if(done){if(a.type==='drop')scene.remove(a.m);if(a.type==='truck'&&a.c){a.c.armored=0}E.act=null;E.mk=null}}
// ---------- first person ----------
let camPitch=0;
// ---------- first person: hands, held weapons, cockpits, passengers ----------
let PASS=null,vmKick=0,cpkCur=null;
const VM=new THREE.Group();cam.add(VM);VM.visible=false;
const vmSkin=PBL({color:0xe3b894,depthTest:false}),vmSleeve=PBL({color:0x8c8c8a,depthTest:false}),vmCuff=PBL({color:0xf4f4f2,depthTest:false}),vmGM=PBM({vertexColors:true,shininess:90,specular:0x999999,depthTest:false});
const vmGun=new THREE.Mesh(GUNG.pistol,vmGM);vmGun.rotation.y=Math.PI;
function vmHand(){const g=new THREE.Group(),arm=new THREE.Mesh(BG,vmSleeve),cuff=new THREE.Mesh(BG,vmCuff),hd=new THREE.Mesh(BG,vmSkin);arm.scale.set(.1,.1,.55);arm.position.z=.42;cuff.scale.set(.105,.105,.04);cuff.position.z=.15;hd.scale.set(.085,.095,.16);g.add(arm,cuff,hd);return g}
function vmLook(){const d=LOOK.npc>=0&&GLBD&&GLBD.npc[LOOK.npc|0];vmSkin.color.setHex(d?d.skin:LOOK.skin);vmSleeve.color.setHex(d?d.sleeve:(LOOK.outfit==='tee'?LOOK.top:LOOK.layer));vmCuff.color.setHex(d?d.sleeve:LOOK.top)}
vmLook();
const vmR=vmHand(),vmL=vmHand();VM.add(vmGun,vmR,vmL);
const vmFlash=new THREE.Sprite(new THREE.SpriteMaterial({map:fireT,transparent:true,depthTest:false,blending:THREE.AdditiveBlending}));vmFlash.scale.set(.35,.35,1);vmFlash.visible=false;VM.add(vmFlash);
VM.traverse(o=>{o.renderOrder=20;o.frustumCulled=false});
function vmUpdate(dt){const on=S.fp&&!drv&&!PASS&&!dead&&!swim&&state!=='wardrobe'&&!LAUNCH;VM.visible=on;if(!on){vmFlash.visible=false;return}
  const k=cur,mel=!!W[k].me,armed=k!=='fist',two=k==='smg'||k==='shotgun'||k==='rpg'||k==='rift',atk=p.atk>0?1-p.atk/.28:-1;
  vmKick=Math.max(0,vmKick-dt*7);const bob=p.mv?Math.sin(T*9)*.012:0,bob2=p.mv?Math.abs(Math.cos(T*9))*.01:0;
  vmGun.visible=armed;if(armed&&vmGun.geometry!==(GUNG[k]||GUNG.pistol))vmGun.geometry=GUNG[k]||GUNG.pistol;
  let gx=.17,gy=-.2,gz=-.42;if(two){gx=.15;gy=-.19;gz=-.46}if(k==='bat'){gx=.22;gy=-.12;gz=-.5}
  if(armed){vmGun.scale.setScalar(k==='pistol'||k==='smg'?1.5:k==='rpg'?1:1.2);vmGun.position.set(gx+bob,gy+bob2+vmKick*.02,gz+vmKick*.07);vmGun.rotation.set(vmKick*.18,Math.PI,0);
    if(k==='bat')vmGun.rotation.set(.5-(atk>=0?1.8*Math.sin(Math.PI*atk):0),Math.PI,.35)}
  if(armed){vmR.position.set(gx+bob,gy-.07+bob2,gz+.14);vmR.rotation.set(.12,-.12,0);
    if(two){vmL.position.set(gx-.15,gy-.03+bob2,gz-(k==='shotgun'?.3:k==='rpg'?.25:.2));vmL.rotation.set(.1,.2,0)}else{vmL.position.set(gx-.05,gy-.1+bob2,gz+.12);vmL.rotation.set(.1,.25,0)}}
  else{vmR.position.set(.2,-.22,-.45);vmL.position.set(-.2,-.22,-.45);vmR.rotation.set(.1,-.1,0);vmL.rotation.set(.1,.1,0);
    if(atk>=0){const sk=Math.sin(Math.PI*atk),h_=p.hand?vmR:vmL;h_.position.z-=sk*.4;h_.position.y+=sk*.05;h_.position.x+=(p.hand?-1:1)*sk*.08}}
  if(vmKick>.75&&armed&&!mel){vmFlash.visible=true;vmFlash.position.set(gx,gy+.03,gz-(k==='shotgun'?.7:k==='rpg'?.9:.42))}else vmFlash.visible=false}
const CPK={},SEAT={car:[.42,1.38,.15],bike:[0,1.48,-.15],boat:[.4,1.5,-.3],air:[0,1.65,.5],tank:[0,2.9,.5]},CAMY={sports:1.12,muscle:1.28,suv:1.62,pickup:1.62,van:1.9,bus:2.3,ambu:2.05};
const catOf=c=>c.t==='bike'?'bike':c.t==='boat'?'boat':(c.t==='plane'||c.t==='heli')?'air':c.t==='tank'?'tank':'car';
function cm(g,w,h,d,c,x,y,z){const m=new THREE.Mesh(BG,PBL({color:c}));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m}
function buildCockpit(cat){const g=new THREE.Group();g.rotation.order='YXZ';const dk=0x1a1a1f;
  if(cat==='car'||cat==='boat'){
    cm(g,1.78,.28,.5,dk,0,.84,.85);cm(g,1.7,.07,.5,0x24242a,0,1.0,.82);cm(g,.6,.12,.24,0x111114,.42,1.09,.86);
    const gg=new THREE.Mesh(new THREE.CircleGeometry(.1,20),new THREE.MeshBasicMaterial({color:0x0a0f16}));gg.position.set(.42,1.04,.73);gg.rotation.y=Math.PI;g.add(gg);
    const ring=new THREE.Mesh(new THREE.RingGeometry(.085,.1,24),new THREE.MeshBasicMaterial({color:0x66ccff,side:2}));ring.position.set(.42,1.04,.725);ring.rotation.y=Math.PI;g.add(ring);
    const nv=new THREE.Group();nv.position.set(.42,1.04,.72);const nm=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0xff5a3c}));nm.scale.set(.01,.08,.004);nm.position.y=.04;nv.add(nm);g.add(nv);g.needle=nv;
    const Wg=new THREE.Group();Wg.position.set(.42,1.02,.52);Wg.rotation.order='YXZ';Wg.rotation.y=Math.PI;Wg.rotation.x=-.75;const spin=new THREE.Group();Wg.add(spin);
    spin.add(new THREE.Mesh(new THREE.TorusGeometry(.19,.024,8,22),PBL({color:0x151515})));cm(spin,.36,.03,.03,0x151515,0,0,0);cm(spin,.03,.18,.03,0x151515,0,-.09,0);cm(spin,.1,.1,.05,0x2a2a2a,0,0,0);
    for(const sx of[-1,1]){cm(spin,.07,.1,.1,0xe3b894,sx*.165,.085,.02);cm(spin,.09,.04,.1,0xf4f4f2,sx*.16,.08,.08)}
    g.add(Wg);g.wheel=spin;
    for(const sx of[-1,1]){const a=cm(g,.085,.085,.5,0x8c8c8a,.42+sx*.14,.93,.35);a.rotation.x=-.2}
    cm(g,.3,.09,.05,0x222222,0,1.52,.33);cm(g,.26,.06,.03,0x9ab8d0,0,1.52,.31);
    if(cat==='car'){for(const sx of[-1,1]){cm(g,.07,.62,.09,dk,sx*.8,1.3,.5).rotation.x=.45;cm(g,.07,.07,1.3,dk,sx*.86,1.55,-.05);cm(g,.06,.5,1.5,0x232326,sx*.9,.88,0)}cm(g,1.7,.05,.1,dk,0,1.6,.4);cm(g,1.76,.04,1.5,0xcfcabb,0,1.64,-.35)}
    else{cm(g,1.7,.05,.1,dk,0,1.6,.4);for(const sx of[-1,1])cm(g,.06,.6,.06,dk,sx*.8,1.3,.5)}
    cm(g,.55,.12,.5,0x2a2a30,.42,.8,-.1);cm(g,.5,.7,.1,0x2a2a30,.42,1.1,-.38);cm(g,.55,.12,.5,0x2a2a30,-.42,.8,-.1);cm(g,.5,.6,.1,0x2a2a30,-.42,1.05,-.38);cm(g,.3,.12,.26,dk,0,.88,.22)}
  else if(cat==='bike'){cm(g,.7,.04,.04,0x222222,0,1.12,.55);cm(g,.05,.5,.05,0x333333,.14,.86,.62);cm(g,.05,.5,.05,0x333333,-.14,.86,.62);cm(g,.2,.2,.08,0xfff6c0,0,1.05,.95);cm(g,.16,.1,.05,0x111111,0,1.2,.6);
    for(const sx of[-1,1]){cm(g,.1,.04,.04,0x111111,sx*.33,1.12,.55);cm(g,.08,.09,.12,0xe3b894,sx*.33,1.14,.5);cm(g,.08,.08,.5,0x8c8c8a,sx*.3,1.1,.25);cm(g,.02,.2,.02,0x333333,sx*.3,1.22,.55);cm(g,.14,.08,.03,0x9ab8d0,sx*.3,1.33,.55)}}
  else if(cat==='air'){cm(g,1.4,.3,.5,0x202428,0,.95,.9);cm(g,1.5,.08,.35,0x15181b,0,1.12,.8);cm(g,.5,.25,.05,0x0a2a4a,.3,1.05,.64);cm(g,.5,.25,.05,0x0a2a4a,-.3,1.05,.64);cm(g,.06,.4,.06,0x222222,0,.85,.55);cm(g,.5,.05,.05,0x222222,0,1.05,.5);
    for(const sx of[-1,1]){cm(g,.06,.12,.06,0x111111,sx*.25,1.07,.5);cm(g,.08,.09,.1,0xe3b894,sx*.25,1.1,.46);cm(g,.08,.08,.45,0x8c8c8a,sx*.22,1.05,.2);cm(g,.08,.9,.08,0x1a1a1a,sx*.75,1.5,.9)}cm(g,1.6,.08,.08,0x1a1a1a,0,1.95,.9)}
  else{for(const[w,h,d,x,y]of[[2.6,.9,.3,0,3.55],[2.6,.7,.3,0,2.2],[.9,1.4,.3,-1.0,2.9],[.9,1.4,.3,1.0,2.9]])cm(g,w,h,d,0x0a0a0a,x,y,.9)}
  return g}
const cockpitFor=c=>{const cat=catOf(c);return CPK[cat]||(CPK[cat]=buildCockpit(cat))};
function cockpitSet(c){const want=(S.fp&&c&&!INT&&state!=='wardrobe'&&!LAUNCH)?cockpitFor(c):null;
  if(want!==cpkCur||(want&&want.parent!==c.m)){if(cpkCur&&cpkCur.parent)cpkCur.parent.remove(cpkCur);cpkCur=want;if(want){c.m.add(want);const ct=catOf(c);want.position.y=(ct==='car'||ct==='boat')?(CAMY[c.mdl]||1.38)-1.38:0}}
  if(want){if(want.wheel)want.wheel.rotation.z=-(c.steer||0)*1.4;if(want.needle)want.needle.rotation.z=.9-clamp(Math.abs(c.v)/(c.vm||40),0,1)*1.8}}
function fpCam(dt){let hx,hy,hz,cat=null,pit=camPitch;
  if(drv){const c=drv;cat=catOf(c);const sd=SEAT[cat],ly=cat==='car'?(CAMY[c.mdl]||1.38):sd[1],sn=Math.sin(c.h),cs=Math.cos(c.h);hx=c.x+sd[0]*cs+sd[2]*sn;hz=c.z-sd[0]*sn+sd[2]*cs;hy=c.gy+c.alt+ly;if(cat==='air')pit-=c.px||0}
  else if(PASS&&NET.remote.get(PASS.id)){const r=NET.remote.get(PASS.id),sn=Math.sin(r.h),cs=Math.cos(r.h),ly=CAMY[r.s&&r.s.v&&r.s.v.m]||1.38;hx=r.x-.42*cs+.15*sn;hz=r.z+.42*sn+.15*cs;hy=r.y+((r.s&&r.s.v&&r.s.v.al)||0)+ly}
  else{const gy=(INT?0:fy(p.x,p.z))+(swim?-.85:p.y);hx=p.x+Math.sin(camYaw)*.22;hz=p.z+Math.cos(camYaw)*.22;hy=gy+(swim?.6:1.66)}
  cockpitSet(drv);const k=Math.min(1,10*dt);cF+=(72-cF)*k;cam.position.set(hx+(Math.random()-.5)*shake,hy+(Math.random()-.5)*shake,hz);cam.fov=cF;cam.updateProjectionMatrix();
  const cp=Math.cos(pit);cam.up.set(0,1,0);cam.lookAt(hx+Math.sin(camYaw)*cp,hy+Math.sin(pit),hz+Math.cos(camYaw)*cp);if(cat==='air')cam.rotateZ(-(drv.rz||0))}
function boardRemote(){for(const r of NET.remote.values()){const s=r.s;if(!s||!s.v||s.v.t==='bike'||s.v.t==='tank')continue;if(Math.hypot(r.x-p.x,r.z-p.z)<5.5){PASS={id:r.id,name:r.name};toast('Riding with '+r.name+' — press EXIT to get out',3);return true}}return false}
function leavePass(){if(!PASS)return;const r=NET.remote.get(PASS.id);if(r){const sn=Math.sin(r.h),cs=Math.cos(r.h);p.x=r.x-cs*3.2;p.z=r.z+sn*3.2}PASS=null;p.y=0;p.vy=0}
function passStep(dt){const r=NET.remote.get(PASS.id);if(!r||!r.s||!r.s.v){leavePass();return}const sn=Math.sin(r.h),cs=Math.cos(r.h);p.x=r.x-.42*cs+.15*sn;p.z=r.z+.42*sn+.15*cs;p.h=r.h;p.y=(r.s.v.al||0)+(r.y-fy(p.x,p.z));camYaw+=ad(r.h,camYaw)*Math.min(1,2.5*dt)}
function camStep(dt){{const nn=(S.fp&&state!=='wardrobe'&&!LAUNCH)?.07:.5;if(cam.near!==nn){cam.near=nn;cam.updateProjectionMatrix()}}if(LAUNCH){const r=LAUNCH.r,m=r.m;cam.position.set(r.x+34,r.y0+10+Math.max(0,m.position.y-r.y0)*.35,r.z+30);cam.fov=55;cam.updateProjectionMatrix();cam.lookAt(r.x,m.position.y+8,r.z);pm.visible=true;return}if(S.fp&&state!=='wardrobe'&&!LAUNCH){fpCam(dt);pm.visible=false;return}cockpitSet(null);pm.visible=(!drv||drv.t==='bike')&&!PASS||state==='wardrobe';
  if(state==='wardrobe'){const gy=INT?0:fy(p.x,p.z),h=p.h;cam.position.set(p.x+Math.sin(h)*2.7,gy+1.55,p.z+Math.cos(h)*2.7);cam.fov=45;cam.updateProjectionMatrix();cam.lookAt(p.x,gy+1.15,p.z);return}
  const sp=drv?Math.abs(drv.v):0,aim=!drv&&!INT&&state==='play'&&!dead&&!swim&&(F.fire||K.KeyF)&&!W[cur].me;let D,H,Sh,Fv;
  if(INT){D=4;H=2.6;Sh=.3;Fv=72}else if(drv&&drv.t==='heli'){D=18;H=5.5;Sh=0;Fv=70}else if(drv&&drv.t==='plane'){D=24;H=7;Sh=0;Fv=72}else if(drv&&drv.t==='boat'){D=11;H=4.2;Sh=0;Fv=66}else if(drv&&drv.t==='tank'){D=12;H=5;Sh=0;Fv=64}else if(drv&&drv.t==='bike'){D=4.6;H=2.1;Sh=.35;Fv=64}
  else if(drv){D=6.2+drv.r*.75+sp*.06;H=2.5+drv.r*.3;Sh=0;Fv=60+sp*.35}else{D=aim?2.7:4.1;H=aim?1.8:2.3;Sh=aim?.7:.55;Fv=aim?50:60}
  if(!INT)D*=S.zoom;const k=Math.min(1,6*dt);cD+=(D-cD)*k;cH+=(H-cH)*k;cS+=(Sh-cS)*k;cF+=(Fv-cF)*k;
  const gy=(INT?0:drv?drv.gy:fy(p.x,p.z))+(swim?-.85:p.y),fx=Math.sin(camYaw),fz=Math.cos(camYaw),rx=-Math.cos(camYaw),rz=Math.sin(camYaw);let d=cD;
  if(!INT){const bl=boxAt(p.x,p.z);for(let i=0;i<5;i++){const cx=p.x-fx*d+rx*cS,cz=p.z-fz*d+rz*cS;let hit=false;for(const b of bl)if(cx>b.x0-.6&&cx<b.x1+.6&&cz>b.z0-.6&&cz<b.z1+.6&&b.h>gy+cH-1){hit=true;break}if(!hit)break;d*=.7}}
  let cx=p.x-fx*d+rx*cS,cy=gy+cH,cz=p.z-fz*d+rz*cS;
  if(INT){cx=clamp(cx,INT.x0+.7,INT.x1-.7);cz=clamp(cz,INT.z0+.7,INT.z1-.7);cy=Math.min(cy,3.4)}
  cam.position.set(cx+(Math.random()-.5)*shake,cy+(Math.random()-.5)*shake,cz);cam.fov=cF;cam.updateProjectionMatrix();cam.lookAt(p.x+rx*cS*.9,gy+(drv&&drv.t==='heli'?1.5:1.6),p.z+rz*cS*.9)}

// ---------- main update ----------
const J={x:0,y:0},F={fire:0,brk:0,up:0},K={};
function update(dt){T+=dt;crimeCD-=dt;if(LAUNCH)launchStep(dt);dmgF=Math.max(0,dmgF-dt*2);shake=Math.max(0,shake-dt*1.5);
  if(dead){deadT-=dt;if(deadT<=0)respawn()}
  air=!!(drv&&drv.t==='heli'&&drv.alt>6);swim=!drv&&!INT&&!PLANET&&gh(p.x,p.z)<-1.0;
  const act=state==='play'&&!dead&&!PASS,ix=act?clamp(J.x+(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),-1,1):0,iy=act?clamp(J.y+(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0),-1,1):0;
  const fire=act&&!swim&&!INT&&(F.fire||K.KeyF),brk=act&&(F.brk||K.ShiftLeft);
  if(drv&&drv.kind!=='me')drv=null;
  if(PASS)passStep(dt);
  doorCD-=dt;if(doorCD<=0&&act&&!drv&&!PASS&&Math.hypot(ix,iy)>.3){if(!INT){const dr=nearDoor();if(dr&&Math.hypot(dr.x-p.x,dr.z-p.z)<1.5){const hh=dr.type==='home'?HOUSES.get(hkey(dr)):null;if(dr.type!=='home'||(hh&&hh.o===PID)){doorCD=1.1;enterDoor(dr)}}}else if(p.z>INT.z1-1.15&&Math.abs(p.x-(INT.x0+INT.x1)/2)<1.4){doorCD=1.1;exitInterior()}}
  if(drv){driveStep(drv,ix,iy,brk,dt);if(drv.t==='heli')drv.m.rot.rotation.y+=dt*30,drv.m.trot.rotation.x+=dt*40}
  else if(act){const sp=swim?(brk?3.8:2.4):(brk?8:4.5),fx=Math.sin(camYaw),fz=Math.cos(camYaw),rx=-Math.cos(camYaw),rz=Math.sin(camYaw);
    let mx=fx*iy+rx*ix,mz=fz*iy+rz*ix;const l=Math.hypot(mx,mz);p.mv=l>.05;
    if(l>.05){if(l>1){mx/=l;mz/=l}p.x+=mx*sp*dt;p.z+=mz*sp*dt;p.h+=ad(Math.atan2(mx,mz),p.h)*Math.min(1,12*dt);p.ph+=dt*sp*2}
    if(fire)p.h=camYaw;push(p,.5,undefined,true);pushCars(p,.5);p.hitT-=dt;if(swim&&p.mv&&Math.random()<dt*10)emit(2,p.x,-.55,p.z)}
  if(p.y>0||p.vy>0){if(!drv&&!PASS){p.y+=p.vy*dt;p.vy-=(typeof PLANET!=='undefined'&&PLANET?PLANET.g:20)*dt;if(p.y<=0){p.y=0;p.vy=0}}}
  // player model
  const pgy=INT?0:drv?drv.gy:fy(p.x,p.z);
  if(drv&&drv.t==='bike'){pm.position.set(drv.x,pgy+.15,drv.z);pm.rotation.y=drv.h;const s=Math.sin(T*10*Math.min(1,Math.abs(drv.v)/6))*.7*Math.min(1,Math.abs(drv.v)/2);pm.l.rotation.x=s;pm.r.rotation.x=-s;pm.l.sh.rotation.x=Math.max(0,-s)*1.4;pm.r.sh.rotation.x=Math.max(0,s)*1.4;pm.gun.visible=false;pm.al.rotation.set(-1.0,0,.2);pm.ar.rotation.set(-1.0,0,-.2)}
  else if(swim){pm.rotation.y=p.h;pm.rotation.x+=(1.45-pm.rotation.x)*Math.min(1,8*dt);pm.position.set(p.x,-.85,p.z);p.amp+=((p.mv?1:0)-p.amp)*Math.min(1,10*dt);if(!p.mv)p.ph+=dt*3;
    const a=Math.sin(p.ph*.6)*(.4+.6*p.amp);pm.gun.visible=false;pm.al.rotation.set(-1.6+a*1.6,0,.15);pm.ar.rotation.set(-1.6-a*1.6,0,-.15);pm.l.rotation.x=Math.sin(p.ph*1.8)*.35;pm.r.rotation.x=-pm.l.rotation.x;pm.l.sh.rotation.x=.2;pm.r.sh.rotation.x=.2}
  else{pm.rotation.x+=(0-pm.rotation.x)*Math.min(1,8*dt);pm.position.set(p.x,pgy+p.y,p.z);pm.rotation.y=p.h;p.amp+=(((p.mv&&!drv)?1:0)-p.amp)*Math.min(1,12*dt);const sw=Math.sin(p.ph)*.7*p.amp;
    pm.gun.visible=cur!=='fist'&&!drv;if(pm.gl!==cur){pm.gl=cur;pm.gun.geometry=GUNG[cur]||GUNG.pistol}
    if(p.y>0){pm.l.rotation.x=-.7;pm.r.rotation.x=.2;pm.l.sh.rotation.x=1;pm.r.sh.rotation.x=.3}else{pm.l.rotation.x=sw;pm.r.rotation.x=-sw;pm.l.sh.rotation.x=Math.max(0,-sw)*1.4;pm.r.sh.rotation.x=Math.max(0,sw)*1.4}
    if(p.atk>0)p.atk-=dt;pose(pm,cur==='fist'?null:cur,sw,p.atk>0?1-p.atk/.28:-1,p.hand);if(F.fire||K.KeyF)pm.userData.fireT=T;pm.userData.low=!(p.atk>0||T-(pm.userData.fireT||-9)<.9)}
  shootT-=dt;if(fire&&shootT<=0){shootT=drv&&drv.t==='tank'?1.2:drv&&drv.t==='heli'?.5:W[cur].rt;vmKick=1;attack()}
  if(trT>0){trT-=dt;if(trT<=0)tr.visible=false}
  if(INT)intNpcStep(dt);
  if(!INT){streamStep(p.x,p.z);water.position.x=Math.round(p.x/4)*4;water.position.z=Math.round(p.z/4)*4;waterFar.position.x=p.x;waterFar.position.z=p.z;shotStep(dt);for(const q of NTR)if(q.t>0){q.t-=dt;if(q.t<=0)q.l.visible=false}
  if(!PLANET){for(const u of UFOS){u.m.rotation.y+=dt*.5;u.m.position.y=u.y0+Math.sin(T*1.1)*.5}
  for(let i=cars.length-1;i>=0;i--){const c=cars[i];c.dd=Math.hypot(c.x-p.x,c.z-p.z);
    if(c.kind==='traf')traf(c,dt);else if(c.kind==='cop'){cop(c,dt);flash(c)}
    else if(c.kind!=='me'){c.v*=1-1.2*dt;if(c.t==='heli'&&c.alt>0)c.alt=Math.max(0,c.alt-dt*5);c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;carPush(c,c.t==='heli'?c.alt:undefined,dt)}
    else flash(c);
    if(c.kind==='cop'&&(wanted===0&&(c.life>6||c.dd>140)||c.dd>300)){rm(c);continue}
    if(c.kind==='traf'&&c.dd>FAR*1.9){rm(c);continue}
    if(c.t==='boat'&&c.kind!=='wreck'&&!c.burn&&gh(c.x,c.z)>-.25){damageCar(c,999,0);c.bt=Math.min(c.bt,.7);if(c===drv)toast('Your boat crashed on land!',2.5)}
    if(drownCheck(c,dt))continue;
    hazard(c,dt)}
  for(let i=0;i<cars.length;i++){const a=cars[i];if(a.t==='heli'&&a.alt>2)continue;
    for(let j=i+1;j<cars.length;j++){const b=cars[j];if(b.t==='heli'&&b.alt>2)continue;const dx=b.x-a.x,dz=b.z-a.z,lim=(a.L+b.L)*.5+.5;if(dx>lim||dx<-lim||dz>lim||dz<-lim)continue;
      const asn=Math.sin(a.h),acs=Math.cos(a.h),bsn=Math.sin(b.h),bcs=Math.cos(b.h);let bd=1e9,nx=0,nz=0;
      for(const s1 of[-1,1])for(const s2 of[-1,1]){const ex=b.x+bsn*b.ro*s2-(a.x+asn*a.ro*s1),ez=b.z+bcs*b.ro*s2-(a.z+acs*a.ro*s1),d=Math.hypot(ex,ez);if(d<bd){bd=d;nx=ex;nz=ez}}
      const m=a.rw+b.rw;if(bd>=m||bd<.001)continue;nx/=bd;nz/=bd;const o=(m-bd)/2;a.x-=nx*o;a.z-=nz*o;b.x+=nx*o;b.z+=nz*o;
      const vr=Math.hypot(asn*a.v-bsn*b.v,acs*a.v-bcs*b.v);if(vr>7){const dd=(vr-7)*2;damageCar(a,dd*(b.t==='tank'&&a.t!=='tank'?3:1),b===drv);damageCar(b,dd*(a.t==='tank'&&b.t!=='tank'?3:1),a===drv)}
      if(a===drv||b===drv){const q=a===drv?b:a;drv.v*=.75;if(q.kind==='traf')q.v*=.3}else{a.v*=.7;b.v*=.7}}}
  for(const c of cars)sync(c);
  for(let i=peds.length-1;i>=0;i--)pedUpdate(peds[i],dt);
  for(let i=cash.length-1;i>=0;i--){const c=cash[i];c.m.rotation.y+=dt*2;if(!c.tmp&&(Math.abs(c.x-p.x)>150||Math.abs(c.z-p.z)>150))cashNew(c);if(Math.abs(c.x-p.x)<3&&Math.abs(c.z-p.z)<3&&!drv||Math.hypot(c.x-p.x,c.z-p.z)<3.5&&drv&&drv.t!=='heli'){money+=c.tmp?150:100;if(c.tmp){scene.remove(c.m);cash.splice(i,1)}else cashNew(c);toast('+$'+(c.tmp?150:100),.8)}}
  for(let i=pks.length-1;i>=0;i--){const q=pks[i];q.m.rotation.y+=dt*2;if(!drv&&Math.hypot(q.x-p.x,q.z-p.z)<2.2){inv[q.k]=1;ammo[q.k]=(ammo[q.k]|0)+(W[q.k].a||0);toast('Picked up '+W[q.k].n,1);scene.remove(q.m);pks.splice(i,1);if(q.perm)setTimeout(()=>{if(q.ck&&!q.ck.alive)return;const o=CK;CK=q.ck;mkPk(q.k,q.x,q.z,1);CK=o},40000)}}
  // wanted level
  {let near=false;for(const c of cars)if(c.kind==='cop'&&c.dd<(c.t==='heli'?200:90)){near=true;break}if(!near)for(const e of peds)if(e.role==='cop'&&!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<40){near=true;break}
   if(near)seen=0;else seen+=dt;if(seen>20)heat=Math.max(0,heat-2.5*dt);const pw=wanted;wanted=0;for(const t of THR)if(heat>=t)wanted++;if(pw===0&&wanted>0)seen=0}
  if(wanted>0){spawnT-=dt;if(spawnT<=0&&!dead&&seen<10){spawnT=1.5;const a=rnd(0,TAU),d=rnd(90,120);let n=0,fc=0,hc=0,tk=0;for(const c of cars)if(c.kind==='cop'){if(c.t==='heli')hc++;else if(c.t==='tank')tk++;else n++}for(const e of peds)if(e.temp)fc++;
    if(wanted>=3&&hc<1){const hh=mkCar('cop','heli',p.x+Math.sin(a)*d,p.z+Math.cos(a)*d,a+Math.PI,0xeeeeee);hh.alt=40}
    else if(wanted>=5&&tk<1)mkCar('cop','tank',p.x+Math.sin(a)*d,p.z+Math.cos(a)*d,a+Math.PI,0x3b4a5a);
    else if(n<Math.min(8,wanted*2))mkCar('cop','police',p.x+Math.sin(a)*d,p.z+Math.cos(a)*d,a+Math.PI,0);
    else if(wanted>=2&&fc<(wanted-1)*2){const e=mkPed('cop',p.x+Math.sin(a)*d*.7,p.z+Math.cos(a)*d*.7);e.temp=1;e.wp0=e.wp}}}
  trafT-=dt;if(trafT<=0){trafT=1;let n=0;for(const c of cars)if(c.kind==='traf')n++;if(n<NT)spawnTraf()}
  }}
  if(!dead){hp=Math.min(100,hp+.8*dt);if(hp<=0){dead=true;deadT=2.5;toast('WASTED',2.5);wanted=0;heat=0;netDied()}}
  for(let i=fxs.length-1;i>=0;i--){const f=fxs[i];f.t-=dt;f.m.scale.multiplyScalar(1+dt*7);f.m.material.opacity=Math.max(0,f.t*1.8);if(f.t<=0){scene.remove(f.m);fxs.splice(i,1)}}
  partsStep(dt);
  if(toastT>0){toastT-=dt;if(toastT<=0&&!dead)$('msg').style.opacity=0}
  camStep(dt);vmUpdate(dt);envStep(dt);sunFollow();sun.target.updateMatrixWorld();
  saveT-=dt;if(saveT<=0){saveT=5;saveGame()}
  eventStep(dt);portalStep(dt);
  if(NET.on)netTick(dt);
  $('flash').style.opacity=dmgF*.35+(dead?.4:0);
  hudT-=dt;if(hudT<=0){hudT=.1;hud()}
  miniT-=dt;if(S.mini&&!INT&&miniT<=0){miniT=.1;mini()}}

// ---------- HUD ----------
const labs={};function lab(id,ik,txt){const k=ik+txt;if(labs[id]===k)return;labs[id]=k;$(id).innerHTML=icon(ik)+'<span>'+txt+'</span>'}
function hud(){$('money').textContent='$'+money;{const src=INT?INT.ret:p;if(WP){const d=Math.hypot(WP.x-src.x,WP.z-src.z);$('gps').textContent='GPS · '+fmtD(d);if(d<25&&!INT){WP=null;toast('You have arrived',2)}}else $('gps').textContent=''}{const h=Math.floor(ENV.t),m=Math.floor((ENV.t-h)*60);$('clock').textContent=(h<10?'0':'')+h+':'+(m<10?'0':'')+m+' · '+(ENV.rain>.3?(ENV.wx==='storm'?'Storm':'Rain'):ENV.fog>.4?'Fog':ENV.cloud>.5?'Cloudy':ENV.night>.5?'Night':'Clear');$('xh').style.display=(S.fp||(!drv&&(F.fire||K.KeyF)&&!W[cur].me))&&!INT&&state==='play'?'block':'none'}$('room').textContent=NET.on?'ROOM '+NET.code+' · '+(NET.remote.size+1)+' online':'';lab('bFire',drv&&drv.t==='heli'?'bomb':drv&&drv.t==='tank'?'cannon':'gun',drv&&drv.t==='heli'?'BOMB':drv&&drv.t==='tank'?'CANNON':'FIRE');
  if(wanted!==lw){lw=wanted;const st=$('stars');st.innerHTML=[0,1,2,3,4].map(i=>'<b class="'+(i<wanted?'on':'')+'">'+icon('star')+'</b>').join('');st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')}
  $('hp').style.width=Math.max(0,hp)+'%';$('wpn').textContent=W[cur].n+(W[cur].me?'':' · '+(ammo[cur]|0));
  const hv=drv&&drv.t!=='bike';$('chw').style.display=hv?'block':'none';{const fl=drv&&drv.fuel!==undefined;$('fuelw').style.display=fl?'block':'none';if(fl)$('fuel').style.width=drv.fuel+'%'}
  {const src=INT?INT.ret:p,cid=countryAt(src.x,src.z);if(cid!==curCountry){curCountry=cid;$('country').textContent=cname(cid);if(state==='play'&&!INT&&!PLANET)toast('Entering '+cname(cid),2)}if(PLANET)$('country').textContent=PLANET.n}
  if(hv){$('ch').style.width=drv.hp+'%';$('ch').style.background='hsl('+(drv.hp*1.2)+',80%,48%)';$('spd').textContent=(drv.t==='heli'||drv.t==='plane'?'ALT '+Math.round(drv.alt)+' m · '+Math.round(drv.v*3.6)+' km/h':Math.round(Math.abs(drv.v)*3.6)+' km/h')+(drv.burn?' · ON FIRE':'')}
  else $('spd').textContent=drv?Math.round(Math.abs(drv.v)*3.6)+' km/h':'';
  if(drv){{const kk=nearKiosk(1);if(kk&&kk.need&&kk.need())lab('bAct','fuel','FUEL');else lab('bAct',drv.t==='heli'?'heli':drv.t==='plane'?'plane':drv.t==='boat'?'boat':'car','EXIT')}if(drv.t==='heli'||drv.t==='plane'){lab('bJump','up',drv.t==='plane'?'THRUST':'UP');lab('bBrk','down',drv.t==='plane'?'SLOW':'DOWN')}else{lab('bJump','jump','JUMP');lab('bBrk','run','BRAKE')}}
  else{const nd=INT?null:nearDoor(),na=INT?nearAct():null,nk=INT?null:nearKiosk(0);lab('bAct',INT?(na&&na.label!=='EXIT'?'hand':'door'):nk?'cart':nd?'door':'car',INT?(na?na.label:'EXIT'):nk?nk.label:nd?doorLabel(nd):'USE');lab('bJump','jump','JUMP');lab('bBrk','run','RUN')}}
const _c=[0,0,0];
function mapCol(x,z,h,u,coarse){let r,g,b;if(PLANET){const c0=PLANET.ground[h<0?1:0],k=.75+clamp(h*.02,-.2,.35);_c[0]=(c0>>16&255)*k;_c[1]=(c0>>8&255)*k;_c[2]=(c0&255)*k;return _c}
  if(h<-.7){const d=clamp(-h/12,0,1);r=50-d*25;g=120-d*45;b=180-d*55}
  else if(u>.45){if(coarse){r=135;g=135;b=145}else{const lx=((x%P)+P)%P,lz=((z%P)+P)%P;if(lx<7||lx>69||lz<7||lz>69){r=70;g=72;b=78}else{r=120;g=122;b=128}}}
  else if(h<1.6){r=217;g=196;b=143}else if(h>85){r=238;g=241;b=245}else if(h>50){r=119;g=115;b=109}
  else{const mo=nz(x,z,.002,2.2),fm=nz(x,z,.0025,4.4);if(mo>.15){r=201;g=165;b=106}else if(fm>.1){r=58;g=114;b=51}else{r=79;g=143;b=63}}
  _c[0]=r;_c[1]=g;_c[2]=b;return _c}
const mmOff=document.createElement('canvas');mmOff.width=mmOff.height=50;const mmg=mmOff.getContext('2d');let mmImg=null,mmLast=-1;
function miniTerrain(g){if(!mmImg)mmImg=mmg.createImageData(50,50);
  if(T-mmLast>.2||mmLast<0){mmLast=T;const N=50,sn=Math.sin(camYaw),cs=Math.cos(camYaw),sc=100/MS/N,src=INT?INT.ret:p;
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=(i+.5-N/2)*sc,v=(N/2-j-.5)*sc,x=src.x-u*cs+v*sn,z=src.z+u*sn+v*cs,c=mapCol(x,z,gh(x,z),uval(x,z),false),k=(j*N+i)*4;mmImg.data[k]=c[0];mmImg.data[k+1]=c[1];mmImg.data[k+2]=c[2];mmImg.data[k+3]=255}
    mmg.putImageData(mmImg,0,0)}
  g.imageSmoothingEnabled=true;g.drawImage(mmOff,0,0,100,100)}
let MS=.4;const mg=$('mini').getContext('2d');
function mp(x,z){const dx=x-p.x,dz=z-p.z,h=camYaw;return[50+(-dx*Math.cos(h)+dz*Math.sin(h))*MS,50-(dx*Math.sin(h)+dz*Math.cos(h))*MS]}
function mini(){MS=drv&&drv.t!=='bike'?.28:.4;const g=mg;g.clearRect(0,0,100,100);g.save();g.beginPath();g.arc(50,50,50,0,TAU);g.clip();miniTerrain(g);
  const dot=(x,z,c,s=4)=>{const q=mp(x,z);g.fillStyle=c;g.fillRect(q[0]-s/2,q[1]-s/2,s,s)};
  for(const c of cash)dot(c.x,c.z,'#ffd200',3);for(const l of LM)dot(l.x,l.z,l.c,8);for(const c of cars)if(c.kind==='cop')dot(c.x,c.z,(T*4|0)%2?'#f33':'#36f');if(NET.on)for(const r of NET.remote.values())dot(r.x,r.z,'#4cf',5);
  for(const c of cars)if((c.t==='plane'||c.t==='boat'||c.t==='heli')&&c.kind!=='cop'&&c.kind!=='wreck')dot(c.x,c.z,'#fff',4);for(const[k,h]of HOUSES){const q=k.split(',');dot(+q[0],+q[1],h.o===PID?'#4f4':'#fa4',4)}for(const a of AIRP)dot(a.x,a.z,'#9cf',8);for(const a of A51)dot(a.x,a.z,'#7f7',8);for(const t_ of PORTS)dot(t_.x,t_.z,'#39f',6);
  if(EV.mk){const q=mp(EV.mk.x,EV.mk.z);let dx=q[0]-50,dy=q[1]-50;const dl=Math.hypot(dx,dy);if(dl>44){dx*=44/dl;dy*=44/dl}g.fillStyle='#ff5a3c';g.beginPath();g.arc(50+dx,50+dy,4,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(50+dx-.7,50+dy-2.4,1.4,3.2);g.fillRect(50+dx-.7,50+dy+1.3,1.4,1.2)}
  if(WP){const q=mp(WP.x,WP.z);let dx=q[0]-50,dy=q[1]-50;const dl=Math.hypot(dx,dy);if(dl>44){dx*=44/dl;dy*=44/dl}g.fillStyle='#ffd200';g.save();g.translate(50+dx,50+dy);g.rotate(Math.PI/4);g.fillRect(-4,-4,8,8);g.restore()}
  g.fillStyle='#fff';g.beginPath();g.moveTo(50,43);g.lineTo(55,55);g.lineTo(45,55);g.fill();g.restore()}

// ---------- performance governor (dynamic resolution) ----------
const PRQ=[.8,1.3,1.7,2.1],prBase=()=>Math.min(window.devicePixelRatio||1,PRQ[S.q]),GOV={s:1,t:0,lo:0,hi:0,f:60};
function govern(raw){if(state!=='play'){GOV.lo=GOV.hi=0;return}GOV.f+=(1/Math.max(.001,raw)-GOV.f)*.08;
  if(GOV.f<27){GOV.lo+=raw;GOV.hi=0}else if(GOV.f>52){GOV.hi+=raw;GOV.lo=0}else{GOV.lo=GOV.hi=0}
  if(GOV.lo>2.4&&GOV.s>.72){GOV.s=Math.max(.72,GOV.s-.14);GOV.lo=0;R.setPixelRatio(prBase()*GOV.s);resize()}
  else if(GOV.hi>4&&GOV.s<1){GOV.s=Math.min(1,GOV.s+.14);GOV.hi=0;R.setPixelRatio(prBase()*GOV.s);resize()}}
// ---------- graphics module: tiers, reflections (PMREM), normal maps, volumetric clouds, shadows, post FX ----------
const QD=[{sh:0,shk:3,sx:50,soft:0,env:0,det:0,cl:0,post:0},{sh:1024,shk:3,sx:50,soft:0,env:1,det:1,cl:5,post:0},{sh:2048,shk:2,sx:60,soft:1,env:1,det:1,cl:8,post:1},{sh:2048,shk:1,sx:75,soft:1,env:1,det:1,cl:12,post:2}];
function vnoise(x,y,f,sd){const fx=x*f,fy=y*f,ix=Math.floor(fx),iy=Math.floor(fy),tx=fx-ix,ty=fy-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty);
  const h=(i,j)=>{i=((i%f)+f)%f;j=((j%f)+f)%f;let n=(Math.imul(i+sd*131,374761393)+Math.imul(j+sd*71,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
  const a=h(ix,iy),b=h(ix+1,iy),c=h(ix,iy+1),d=h(ix+1,iy+1);return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy}
function nmTex(sz,hf,str){const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d'),im=g.createImageData(sz,sz),H=new Float32Array(sz*sz);
  for(let y=0;y<sz;y++)for(let x=0;x<sz;x++)H[y*sz+x]=hf(x/sz,y/sz);
  for(let y=0;y<sz;y++)for(let x=0;x<sz;x++){const dx=(H[y*sz+(x+1)%sz]-H[y*sz+(x-1+sz)%sz])*str,dy=(H[((y+1)%sz)*sz+x]-H[((y-1+sz)%sz)*sz+x])*str,il=1/Math.hypot(dx,dy,1),o=(y*sz+x)*4;
    im.data[o]=(-dx*il*.5+.5)*255;im.data[o+1]=(dy*il*.5+.5)*255;im.data[o+2]=(il*.5+.5)*255;im.data[o+3]=255}
  g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const NMF={
  ground:(u,v)=>.5*vnoise(u,v,4,1)+.27*vnoise(u,v,8,2)+.15*vnoise(u,v,16,3)+.1*vnoise(u,v,32,4)+.07*vnoise(u,v,64,5),
  asph:(u,v)=>.35*vnoise(u,v,64,6)+.3*vnoise(u,v,128,7)+.35*vnoise(u,v,256,8),
  brick:(u,v)=>{const R=8,C=4,row=Math.floor(v*R),bu=((u*C+(row%2)*.5)%1+1)%1,bv=(v*R)%1,e=Math.min(bu,1-bu,bv,1-bv),m=e<.07?0:.55+.4*Math.min(1,(e-.07)/.1);return m+.12*vnoise(u,v,32,9)+.08*vnoise(u,v,128,10)},
  panel:(u,v)=>{const gu=Math.abs(((u*2)%1)-.5),gv=Math.abs(((v*2)%1)-.5),g=Math.min(1,Math.min(.5-gu,.5-gv)*40);return .7+.3*g*0+(-.22*(1-g))+.12*vnoise(u,v,64,11)+.08*vnoise(u,v,16,12)}};
const NM={};function nmGet(k){return NM[k]||(NM[k]=nmTex(256,NMF[k],k==='asph'?3.2:k==='ground'?5:k==='brick'?6:4))}
GFX={post:null,postOn:false,envOn:false,envRT:null,envT:-99,top:new THREE.Color(0x2f6fcf),hor:new THREE.Color(0xcfe6ff),detDone:false,cloudOn:false,shT:'',sf:0,w:0,h:0};
// ----- environment reflections -----
{const sc=new THREE.Scene(),g=new THREE.SphereGeometry(60,24,16),n=g.attributes.position.count;g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));
  sc.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,toneMapped:false,depthWrite:false})));GFX.envS=sc;GFX.envG=g;
  const si=new THREE.Scene(),gi=new THREE.SphereGeometry(60,8,6);{const k=gi.attributes.position.count,a=new Float32Array(k*3);for(let i=0;i<k;i++){a[i*3]=.62;a[i*3+1]=.6;a[i*3+2]=.57}gi.setAttribute('color',new THREE.BufferAttribute(a,3))}
  si.add(new THREE.Mesh(gi,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,toneMapped:false})));GFX.envI=si}
const _ec=new THREE.Color(),_eg=new THREE.Color(),_es=new THREE.Color();
function envPaint(){const g=GFX.envG,pa=g.attributes.position,ca=g.attributes.color,E=ENV,dayF=1-E.night,sd=SD;_es.copy(sun.color).multiplyScalar(Math.min(1.4,sun.intensity)*(E.night>.5?1.2:3.2)*(1-.7*Math.max(E.cloud*.8,E.rain)));
  _eg.copy(cGrD).lerp(cGrN,E.night).multiplyScalar(.9);
  for(let i=0;i<pa.count;i++){const x=pa.getX(i)/60,y=pa.getY(i)/60,z=pa.getZ(i)/60;
    if(y>=0)_ec.copy(GFX.hor).lerp(GFX.top,Math.pow(y,.55));else _ec.copy(GFX.hor).lerp(_eg,Math.min(1,-y*4)).multiplyScalar(.85);
    const d=Math.max(0,x*sd[0]+y*sd[1]+z*sd[2]),gl=Math.pow(d,90)*1.2+Math.pow(d,10)*.12;
    ca.setXYZ(i,_ec.r+_es.r*gl,_ec.g+_es.g*gl,_ec.b+_es.b*gl)}ca.needsUpdate=true}
function envUpdate(force){const Q=QD[S.q];if(!Q.env)return;if(!force&&T-GFX.envT<(S.q>=2?5:8))return;GFX.envT=T;
  try{if(!GFX.pm)GFX.pm=new THREE.PMREMGenerator(R);envPaint();const old=GFX.envRT;GFX.envRT=GFX.pm.fromScene(GFX.envS,0,1,200);if(!GFX.envInt)GFX.envInt=GFX.pm.fromScene(GFX.envI,0,1,200);if(old)old.dispose()}
  catch(e){console.warn('env map unavailable',e);for(const q of QD)q.env=0;GFX.envRT=null;scene.environment=null}}
function envPick(){const Q=QD[S.q];if(!Q.env||!GFX.envRT){if(scene.environment)scene.environment=null;return}const want=(INT||PLANET)?GFX.envInt.texture:GFX.envRT.texture;if(scene.environment!==want)scene.environment=want}
// ----- volumetric clouds (raymarched slab, sun-lit with self shadowing) -----
const CLV=`varying vec3 vDir;void main(){vDir=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_Position=p.xyww;}`;
const CLF=`precision highp float;uniform sampler2D uNoise;uniform vec3 uSunDir,uSunCol,uAmbT,uAmbB,uCam,uFog;uniform float uTime,uCover,uDark,uSteps;varying vec3 vDir;
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);vec2 uv=(i.xy+vec2(37.0,17.0)*i.z)+f.xy;vec2 rg=texture2D(uNoise,(uv+0.5)/256.0).yx;return mix(rg.x,rg.y,f.z);}
float fbm(vec3 p){float f=0.5*n3(p);p*=2.02;f+=0.25*n3(p);p*=2.03;f+=0.125*n3(p);p*=2.01;f+=0.0625*n3(p);return f;}
const float BASE=1500.0,TOP=2500.0;
float dens(vec3 p){float h=clamp((p.y-BASE)/(TOP-BASE),0.0,1.0);float prof=smoothstep(0.0,0.14,h)*smoothstep(1.0,0.5,h);
  float s=fbm(p*0.00042+vec3(uTime*0.0045,0.0,uTime*0.0021));return smoothstep(1.0-uCover,1.0-uCover+0.3,s)*prof;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715))));}
void main(){vec3 rd=normalize(vDir);if(rd.y<0.01){gl_FragColor=vec4(0.0);return;}
  float t0=max((BASE-uCam.y)/rd.y,0.0),t1=min((TOP-uCam.y)/rd.y,30000.0);float dt=max(t1-t0,0.0)/uSteps;vec3 p=uCam+rd*(t0+dt*ign(gl_FragCoord.xy));
  float T=1.0;vec3 col=vec3(0.0);float sd=dot(rd,uSunDir);float ph=0.55+0.9*pow(max(sd,0.0),6.0)+0.35*pow(max(sd,0.0),40.0);
  for(int i=0;i<16;i++){if(float(i)>=uSteps||T<0.03)break;float d=dens(p);
    if(d>0.004){float dl=dens(p+uSunDir*220.0)+0.6*dens(p+uSunDir*520.0);float li=exp(-dl*2.4);float h=clamp((p.y-BASE)/(TOP-BASE),0.0,1.0);
      vec3 lit=mix(uAmbB,uAmbT,h)*(1.0-0.45*uDark)+uSunCol*li*ph*(1.0-0.75*uDark);float a=1.0-exp(-d*dt*0.0042);col+=T*a*lit;T*=1.0-a;}
    p+=rd*dt;}
  float hf=smoothstep(0.01,0.16,rd.y),fg=1.0-smoothstep(0.0,0.3,rd.y);float al=(1.0-T)*hf;col=col*hf;col=mix(col,uFog*al,fg*0.55);gl_FragColor=vec4(col,al);
  #include <tonemapping_fragment>
}`;
function cloudInit(){const sz=256,d=new Uint8Array(sz*sz*4);for(let i=0;i<sz*sz;i++)d[i*4]=Math.random()*255|0;
  for(let y=0;y<sz;y++)for(let x=0;x<sz;x++){const o=(y*sz+x)*4,s=(((y+17)%sz)*sz+((x+37)%sz))*4;d[o+1]=d[s];d[o+2]=d[o];d[o+3]=255}
  const nt=new THREE.DataTexture(d,sz,sz,THREE.RGBAFormat);nt.wrapS=nt.wrapT=THREE.RepeatWrapping;nt.minFilter=nt.magFilter=THREE.LinearFilter;nt.generateMipmaps=false;nt.needsUpdate=true;
  const U={uNoise:{value:nt},uSunDir:{value:new THREE.Vector3(0,1,0)},uSunCol:{value:new THREE.Color(1,1,1)},uAmbT:{value:new THREE.Color(.5,.6,.8)},uAmbB:{value:new THREE.Color(.6,.65,.7)},uCam:{value:new THREE.Vector3()},uFog:{value:new THREE.Color(.8,.85,.9)},uTime:{value:0},uCover:{value:.4},uDark:{value:0},uSteps:{value:8}};
  const m=new THREE.ShaderMaterial({uniforms:U,vertexShader:CLV,fragmentShader:CLF,transparent:true,depthWrite:false,depthTest:true,side:THREE.BackSide,fog:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(500,24,12),m);mesh.renderOrder=5;mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);GFX.cl=mesh;GFX.clU=U}
const _cc=new THREE.Color();
function cloudStep(){const Q=QD[S.q],on=Q.cl>0&&!PLANET&&!INT;if(!GFX.cl)cloudInit();GFX.cl.visible=on;for(const c of CLOUDS)c.visible=!on&&!PLANET;if(!on)return;
  const U=GFX.clU,E=ENV,gc=Math.max(E.cloud*.8,E.rain);GFX.cl.position.copy(cam.position);U.uCam.value.copy(cam.position);U.uTime.value=T;U.uSteps.value=Q.cl;
  U.uSunDir.value.set(SD[0],SD[1],SD[2]).normalize();U.uSunCol.value.copy(sun.color).multiplyScalar(clamp(sun.intensity,0,1.3)*(E.night>.5?.9:1.5)*(1-.35*gc));
  U.uAmbT.value.copy(GFX.top).multiplyScalar(1.05);U.uAmbB.value.copy(GFX.hor).multiplyScalar(.95);U.uFog.value.copy(GFX.hor);
  U.uCover.value=.3+.6*E.cloud;U.uDark.value=clamp(E.rain*.75+E.cloud*.25+(E.flash||0)*0,0,1)}
// ----- normal-map detail on shared materials -----
function gfxDetails(){if(GFX.detDone)return;GFX.detDone=true;gfxDetail(ASM,nmGet('asph'),.55,.9);gfxDetail(PADM,nmGet('brick'),.5,.85);gfxDetail(TERM,nmGet('ground'),.16,1.1);if(!GFX.alb)GFX.alb=grassAlbedo();gfxAlbedo(TERM,GFX.alb,.34,1);gfxDetail(VCM,nmGet('panel'),.3,.7);for(const m of FM)gfxDetail(m,nmGet('panel'),.4,.6)}
// ----- shadows -----
function sunFollow(){const q=QD[S.q];let tx=p.x,tz=p.z;
  if(q.sh){const ts=2*q.sx/q.sh,dx=SD[0],dz=SD[2],l=Math.hypot(dx,dz)||1,rx=-dz/l,rz=dx/l,a=tx*rx+tz*rz,fa=a-Math.round(a/ts)*ts;tx-=fa*rx;tz-=fa*rz;
    const b=(tx*dx+tz*dz)/l,tb=ts/Math.max(.25,SD[1]),fb=b-Math.round(b/tb)*tb;tx-=fb*dx/l;tz-=fb*dz/l}
  sun.position.set(tx+SD[0]*150,Math.max(25,SD[1]*150),tz+SD[2]*150);sun.target.position.set(tx,0,tz)}
function shadowTick(){if(!sun.castShadow)return;if(++GFX.sf>=QD[S.q].shk){GFX.sf=0;R.shadowMap.needsUpdate=true}}
// ----- post processing: FXAA + screen-space AO/GI + screen-space reflections -----
const PSV=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}`;
const PSF=`precision highp float;uniform sampler2D tColor,tDepth;uniform vec2 uRes;uniform mat4 uProj,uInvProj,uInvView;uniform float uTime,uAOs,uGIs,uSSRs,uFX,uAOr,uMaxD,uWater;uniform int uAOn,uSteps;varying vec2 vUv;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715))));}
#ifdef DEPTH_PACKED
#include <packing>
float rawD(vec2 uv){return unpackRGBAToDepth(texture2D(tDepth,uv));}
#else
float rawD(vec2 uv){return texture2D(tDepth,uv).r;}
#endif
vec3 vpos(vec2 uv,float d){vec4 p=uInvProj*vec4(uv*2.0-1.0,d*2.0-1.0,1.0);return p.xyz/p.w;}
float lum(vec3 c){return dot(c,vec3(0.299,0.587,0.114));}
vec3 T(vec2 uv){return texture2D(tColor,uv).rgb;}
vec3 fxaa(vec2 uv){vec2 px=1.0/uRes;vec3 m=T(uv);float lM=lum(m),lNW=lum(T(uv+vec2(-1.0,-1.0)*px)),lNE=lum(T(uv+vec2(1.0,-1.0)*px)),lSW=lum(T(uv+vec2(-1.0,1.0)*px)),lSE=lum(T(uv+vec2(1.0,1.0)*px));
  float lmin=min(lM,min(min(lNW,lNE),min(lSW,lSE))),lmax=max(lM,max(max(lNW,lNE),max(lSW,lSE)));if(lmax-lmin<max(0.04,lmax*0.125))return m;
  vec2 dir=vec2(-((lNW+lNE)-(lSW+lSE)),((lNW+lSW)-(lNE+lSE)));float dr=max((lNW+lNE+lSW+lSE)*0.03125,0.0078125),rc=1.0/(min(abs(dir.x),abs(dir.y))+dr);dir=clamp(dir*rc,-8.0,8.0)*px;
  vec3 a=0.5*(T(uv+dir*(1.0/3.0-0.5))+T(uv+dir*(2.0/3.0-0.5)));vec3 b=a*0.5+0.25*(T(uv+dir*-0.5)+T(uv+dir*0.5));float lb=lum(b);return(lb<lmin||lb>lmax)?a:b;}
vec3 nrm(vec2 uv,vec3 P){vec2 px=1.0/uRes;vec2 a=uv+vec2(px.x,0.0),b=uv-vec2(px.x,0.0),c=uv+vec2(0.0,px.y),d=uv-vec2(0.0,px.y);
  vec3 pr=vpos(a,rawD(a)),pl=vpos(b,rawD(b)),pu=vpos(c,rawD(c)),pd=vpos(d,rawD(d));
  vec3 dx=abs(pr.z-P.z)<abs(pl.z-P.z)?pr-P:P-pl;vec3 dy=abs(pu.z-P.z)<abs(pd.z-P.z)?pu-P:P-pd;return normalize(cross(dx,dy));}
void main(){vec2 uv=vUv;float d0=rawD(uv);vec4 c4=texture2D(tColor,uv);vec3 col=uFX>0.5?fxaa(uv):c4.rgb;
  if(d0>=0.99999){gl_FragColor=vec4(col,1.0);return;}
  vec3 P=vpos(uv,d0);vec3 N=nrm(uv,P);if(dot(N,-P)<0.0)N=-N;vec3 V=normalize(P);float refl=c4.a;
  float wy=(uInvView*vec4(P,1.0)).y;if(uWater>0.5&&abs(wy+0.7)<0.12&&N.y>0.0){vec4 wp=uInvView*vec4(N,0.0);if(wp.y>0.85)refl=max(refl,0.62);}
  // --- AO + one-bounce GI from neighbouring screen pixels ---
  float occ=0.0;vec3 bounce=vec3(0.0);float rad=uAOr;float rpx=clamp(rad*uProj[1][1]*0.5*uRes.y/max(-P.z,0.1),3.0,70.0);float a0=ign(gl_FragCoord.xy+17.0)*6.2831;
  for(int i=0;i<14;i++){if(i>=uAOn)break;float fi=(float(i)+0.5)/float(uAOn);float a=a0+float(i)*2.39996;vec2 su=uv+vec2(cos(a),sin(a))*rpx*sqrt(fi)/uRes;
    float sd=rawD(su);if(sd>=0.99999)continue;vec3 Q=vpos(su,sd);vec3 v=Q-P;float dd=dot(v,v);float nd=dot(N,v)*inversesqrt(dd+0.0001);float w=1.0/(1.0+dd/(rad*rad)*0.5);
    occ+=max(nd-0.1,0.0)*w;bounce+=T(su)*max(nd,0.0)*w*step(dd,rad*rad*12.0);}
  float ao=1.0-clamp(occ/float(uAOn)*uAOs,0.0,0.8);vec3 gi=bounce/float(uAOn)*uGIs;float bright=smoothstep(0.75,1.0,lum(col));
  col=col*mix(ao,1.0,bright)+col*gi*0.55;
  // --- screen-space reflections ---
  if(uSSRs>0.0&&refl>0.03){vec3 R=reflect(V,N);if(R.z<0.7){float jit=ign(gl_FragCoord.xy);vec3 qa=P,hit=vec3(0.0);float conf=0.0;vec2 huv=uv;bool ok=false;float ns=float(uSteps);
      for(int i=0;i<28;i++){if(i>=uSteps)break;float f=(float(i)+jit)/ns;vec3 q=P+N*0.05+R*f*f*uMaxD;vec4 cp=uProj*vec4(q,1.0);if(cp.w<=0.0)break;vec2 su=cp.xy/cp.w*0.5+0.5;if(su.x<0.0||su.x>1.0||su.y<0.0||su.y>1.0)break;
        float sd=rawD(su);if(sd<0.99999){vec3 sp=vpos(su,sd);float dz=q.z-sp.z;if(dz<0.0&&dz>-(0.6+f*f*uMaxD*0.06)){
            vec3 lo=qa,hi=q;for(int k=0;k<3;k++){vec3 mid=0.5*(lo+hi);vec4 mp=uProj*vec4(mid,1.0);vec2 mu=mp.xy/mp.w*0.5+0.5;float md=rawD(mu);vec3 ms=vpos(mu,md);if(mid.z<ms.z)hi=mid;else lo=mid;}
            vec4 hp=uProj*vec4(hi,1.0);huv=hp.xy/hp.w*0.5+0.5;ok=true;conf=(1.0-f)*smoothstep(0.0,0.1,min(min(huv.x,1.0-huv.x),min(huv.y,1.0-huv.y)));break;}}
        qa=q;}
      if(ok){float fr=0.1+0.9*pow(1.0-max(dot(N,-V),0.0),4.0);col=mix(col,T(huv),clamp(refl*fr*conf*uSSRs*2.2,0.0,0.92));}}}
  gl_FragColor=vec4(col,1.0);}`;
function postSupported(){try{return !!(R.capabilities.isWebGL2||R.extensions.has('WEBGL_depth_texture'))}catch(e){return false}}
function postInit(){const dt=new THREE.DepthTexture(4,4);dt.type=THREE.UnsignedIntType;dt.format=THREE.DepthFormat;
  const rt=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false,depthTexture:dt});
  const U={tColor:{value:rt.texture},tDepth:{value:dt},uRes:{value:new THREE.Vector2(4,4)},uProj:{value:new THREE.Matrix4()},uInvProj:{value:new THREE.Matrix4()},uInvView:{value:new THREE.Matrix4()},uTime:{value:0},uAOs:{value:1.1},uGIs:{value:.7},uSSRs:{value:1},uFX:{value:1},uAOr:{value:1.3},uMaxD:{value:55},uWater:{value:1},uAOn:{value:8},uSteps:{value:14}};
  const m=new THREE.ShaderMaterial({uniforms:U,vertexShader:PSV,fragmentShader:PSF,depthTest:false,depthWrite:false,toneMapped:false}),ps=new THREE.Scene();ps.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));
  GFX.post={rt,dt,U,m,ps,pc:new THREE.OrthographicCamera(-1,1,1,-1,0,1)}}
function gfxResize(){if(!GFX||!GFX.post)return;const v=R.getDrawingBufferSize(new THREE.Vector2());if(v.x!==GFX.w||v.y!==GFX.h){GFX.w=v.x;GFX.h=v.y;GFX.post.rt.setSize(v.x,v.y);GFX.post.U.uRes.value.set(v.x,v.y)}}
function gfxApply(){const Q=QD[S.q];
  sun.castShadow=!!Q.sh;if(Q.sh){if(sun.shadow.mapSize.x!==Q.sh){sun.shadow.mapSize.set(Q.sh,Q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
    const c=sun.shadow.camera;c.left=c.bottom=-Q.sx;c.right=c.top=Q.sx;c.updateProjectionMatrix();sun.shadow.bias=-.0004;sun.shadow.normalBias=.3;
    const tp=Q.soft?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;if(R.shadowMap.type!==tp){R.shadowMap.type=tp;scene.traverse(o=>{if(o.material){const a=Array.isArray(o.material)?o.material:[o.material];for(const mm of a)mm.needsUpdate=true}})}}
  R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;GFX.sf=0;
  GU.det.value=Q.det?1:0;if(Q.det)gfxDetails();
  if(Q.env)envUpdate(true);else scene.environment=null;
  GFX.postOn=false;if(Q.post&&postSupported()){if(!GFX.post)postInit();GFX.postOn=true;gfxResize();const U=GFX.post.U;U.uAOn.value=Q.post>=2?12:8;U.uSteps.value=Q.post>=2?24:14;U.uMaxD.value=Q.post>=2?70:50;U.uSSRs.value=1;U.uFX.value=1;U.uAOs.value=Q.post>=2?1.2:1}
  GU.ssr.value=GFX.postOn?1:0}
function renderFrame(){const Q=QD[S.q];flexAll();GU.night.value=INT?0:ENV.night;FOLU.time.value=T;grassStep();sunFollow();shadowTick();cloudStep();if(Q.env){envUpdate(false);envPick()}
  if(GFX.postOn){gfxResize();const P_=GFX.post,U=P_.U;cam.updateMatrixWorld();U.uProj.value.copy(cam.projectionMatrix);U.uInvProj.value.copy(cam.projectionMatrixInverse);U.uInvView.value.copy(cam.matrixWorld);U.uTime.value=T;
    R.setRenderTarget(P_.rt);R.clear();R.render(scene,cam);R.setRenderTarget(null);R.render(P_.ps,P_.pc)}
  else R.render(scene,cam)}
// ---------- settings / menus ----------
function applyS(){S.q=clamp(+S.q||0,0,3);GOV.s=1;GOV.t=0;R.setPixelRatio(prBase());resize();FAR=[100,150,220,260][S.q];FOGB=FAR*2;scene.fog.far=FAR*2;scene.fog.near=FAR*.5;cam.far=Math.max(FOGB+140,560);cam.updateProjectionMatrix();sun.castShadow=S.q>=1;
  if(!S.fp){VM.visible=false;vmFlash.visible=false;cockpitSet(null)}gfxApply();
  RAD=S.q>=2?2:1;lastCI=NaN;NP=[12,22,34,40][S.q];NT=[8,12,16,18][S.q];for(const e of peds)if(e.role==='civ'&&!e.temp&&e.ci!==undefined){e.off=e.ci>=NP;if(e.off)e.m.visible=false}
  document.documentElement.style.setProperty('--ui',S.ui);$('mini').style.display=S.mini?'block':'none';
  $('sFP').checked=!!S.fp;$('sQ').value=S.q;$('sSens').value=S.sens;$('sUi').value=S.ui;$('sZoom').value=S.zoom;$('sMini').checked=!!S.mini;try{localStorage.lsl=JSON.stringify(S)}catch(e){}}
$('sQ').onchange=e=>{S.q=+e.target.value;applyS()};$('sSens').oninput=e=>{S.sens=+e.target.value;applyS()};$('sUi').oninput=e=>{S.ui=+e.target.value;applyS()};$('sZoom').oninput=e=>{S.zoom=+e.target.value;applyS()};$('sFP').onchange=e=>{S.fp=e.target.checked?1:0;applyS()};$('vbtn').onclick=()=>{S.fp=S.fp?0:1;applyS()};$('sMini').onchange=e=>{S.mini=e.target.checked?1:0;applyS()};
const show=id=>{for(const o of document.querySelectorAll('.ov'))o.classList.toggle('on',o.id===id)},hide=()=>show('');
let back='menu';
$('bPlay').onclick=()=>{hide();state='play';try{document.documentElement.requestFullscreen();screen.orientation.lock('landscape')}catch(e){}};
$('bSet').onclick=()=>{back='menu';show('set')};$('bSet2').onclick=()=>{back='pm';show('set')};$('bBack').onclick=()=>show(back);
$('bHow').onclick=()=>show('how');$('bBack2').onclick=()=>show('menu');
$('pause').onclick=()=>{if(state==='play'){state='pause';show('pm');renderScore()}};$('bRes').onclick=()=>{hide();state='play'};$('bQuit').onclick=()=>location.reload();
function travel(l){const t=drv||p;t.x=l.x;t.z=l.z;if(drv)drv.v=0;hide();state='play'}
let WP=null;const MAP={x:0,z:0,ms:10,dirty:false,lt:0,globe:false,rot:0},bm=$('bigmap'),bg=bm.getContext('2d'),offc=document.createElement('canvas');offc.width=180;offc.height=100;const og=offc.getContext('2d');
const STARS=[];for(let i=0;i<70;i++)STARS.push([Math.random()*360|0,Math.random()*200|0,Math.random()<.2?2:1]);
const gcan=document.createElement('canvas');gcan.width=gcan.height=110;const gcx=gcan.getContext('2d');const GR=18000;
function globeToWorld(nx,ny){const r2=nx*nx+ny*ny;if(r2>1)return null;const nzz=Math.sqrt(1-r2),sr=Math.sin(MAP.rot),cr=Math.cos(MAP.rot),x1=nx*cr+nzz*sr,z1=-nx*sr+nzz*cr;return[Math.atan2(x1,z1)/Math.PI*GR,Math.asin(ny)/(Math.PI/2)*GR*.5]}
function drawGlobe(){const N=110,img=gcx.createImageData(N,N),sr=Math.sin(MAP.rot),cr=Math.cos(MAP.rot);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const nx=(i+.5-N/2)/(N/2-1),ny=(N/2-j-.5)/(N/2-1),r2=nx*nx+ny*ny,k=(j*N+i)*4;if(r2>1){img.data[k+3]=0;continue}
    const nzz=Math.sqrt(1-r2),x1=nx*cr+nzz*sr,z1=-nx*sr+nzz*cr,wx=Math.atan2(x1,z1)/Math.PI*GR,wz=Math.asin(ny)/(Math.PI/2)*GR*.5;
    const c=mapCol(wx,wz,gh(wx,wz),uval(wx,wz),true);let r=c[0],g=c[1],b=c[2];
    if(countryAt(wx,wz)!==countryAt(wx+420,wz+260)){r=r*.4+153;g=g*.4+153;b=b*.4+153}
    const sh=.35+.75*Math.max(0,-nx*.35+ny*.35+nzz*.87),rim=Math.pow(r2,6);img.data[k]=r*sh*(1-rim)+110*rim;img.data[k+1]=g*sh*(1-rim)+170*rim;img.data[k+2]=b*sh*(1-rim)+255*rim;img.data[k+3]=255}
  gcx.putImageData(img,0,0);bg.fillStyle='#02040a';bg.fillRect(0,0,360,200);bg.fillStyle='#fff';for(const q of STARS)bg.fillRect(q[0],q[1],q[2],q[2]);
  const gr=bg.createRadialGradient(180,100,86,180,100,112);gr.addColorStop(0,'rgba(90,160,255,.5)');gr.addColorStop(1,'rgba(90,160,255,0)');bg.fillStyle=gr;bg.fillRect(0,0,360,200);
  bg.imageSmoothingEnabled=true;bg.drawImage(gcan,90,10,180,180);
  const proj=(wx,wz)=>{const lon=wx/GR*Math.PI,lat=wz/(GR*.5)*Math.PI/2;if(Math.abs(lat)>Math.PI/2)return null;const cl=Math.cos(lat),X=cl*Math.sin(lon),Y=Math.sin(lat),Z=cl*Math.cos(lon),x2=X*cr-Z*sr,z2=X*sr+Z*cr;if(z2<0)return null;return[180+x2*89,100-Y*89]};
  bg.font='bold 9px sans-serif';bg.textAlign='center';
  const mark=(wx,wz,ch,col,label)=>{const q=proj(wx,wz);if(!q)return;bg.fillStyle=col;bg.fillText(ch,q[0],q[1]+3);if(label){bg.lineWidth=2;bg.strokeStyle='#000';bg.strokeText(label,q[0],q[1]-4);bg.fillStyle='#fff';bg.fillText(label,q[0],q[1]-4)}};
  for(const a of AIRP)mark(a.x,a.z,'✈','#9cf');for(const t_ of PORTS)mark(t_.x,t_.z,'⚓','#39f');for(const a of A51)mark(a.x,a.z,'■','#7f7','A51');
  for(const[k,h]of HOUSES){const q=k.split(',');mark(+q[0],+q[1],'■',h.o===PID?'#4f4':'#fa4')}
  if(NET.on)for(const r of NET.remote.values())mark(r.x,r.z,'●','#4cf',r.name);
  const src=INT?INT.ret:p;mark(src.x,src.z,'▲','#fff','YOU');
  const cw=globeToWorld(0,0);bg.font='bold 12px sans-serif';bg.fillStyle='#fff';bg.lineWidth=3;bg.strokeStyle='#000';if(cw){const nm=cname(countryAt(cw[0],cw[1]));bg.strokeText(nm,180,196);bg.fillText(nm,180,196)}}
function mapRender(){if(MAP.globe){drawGlobe();return}
  const W=180,H=100,ms=MAP.ms,hs=new Float32Array((W+2)*(H+2)),ids=new Int32Array(W*H),img=og.createImageData(W,H);
  for(let j=0;j<H+2;j++)for(let i=0;i<W+2;i++)hs[j*(W+2)+i]=gh(MAP.x+(i-1-W/2)*ms,MAP.z+(j-1-H/2)*ms);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++)ids[j*W+i]=countryAt(MAP.x+(i-W/2)*ms,MAP.z+(j-H/2)*ms);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=MAP.x+(i-W/2)*ms,z=MAP.z+(j-H/2)*ms,h=hs[(j+1)*(W+2)+i+1],sh=clamp(1+(hs[(j+1)*(W+2)+i]-hs[(j+1)*(W+2)+i+2]+hs[j*(W+2)+i+1]-hs[(j+2)*(W+2)+i+1])*.025,.6,1.4),c=mapCol(x,z,h,uval(x,z),ms>14);
    let r=c[0]*sh,g=c[1]*sh,b=c[2]*sh;const id=ids[j*W+i];if((i<W-1&&ids[j*W+i+1]!==id)||(j<H-1&&ids[(j+1)*W+i]!==id)){r=r*.35+165;g=g*.35+165;b=b*.35+165}
    const k=(j*W+i)*4;img.data[k]=r;img.data[k+1]=g;img.data[k+2]=b;img.data[k+3]=255}
  og.putImageData(img,0,0);bg.imageSmoothingEnabled=true;bg.drawImage(offc,0,0,360,200);
  const mk=(x,z)=>[(x-MAP.x)/ms*2+180,(z-MAP.z)/ms*2+100],inV=q=>q[0]>-20&&q[0]<380&&q[1]>-10&&q[1]<210;
  const txt=(t,q,dy,col)=>{bg.lineWidth=3;bg.strokeStyle='#000';bg.strokeText(t,q[0],q[1]+dy);bg.fillStyle=col||'#fff';bg.fillText(t,q[0],q[1]+dy)};
  bg.font='bold 10px sans-serif';bg.textAlign='center';
  if(ms>=14){const cs=6000,x0=MAP.x-90*ms,x1=MAP.x+90*ms,z0=MAP.z-50*ms,z1=MAP.z+50*ms;bg.font='bold 12px sans-serif';
    for(let gx=Math.floor(x0/cs)-1;gx<=Math.floor(x1/cs)+1;gx++)for(let gz=Math.floor(z0/cs)-1;gz<=Math.floor(z1/cs)+1;gz++){const h=hash2(gx,gz),q=mk((gx+.2+.6*(h&255)/255)*cs,(gz+.2+.6*((h>>8)&255)/255)*cs);if(inV(q))txt(cname(h).toUpperCase(),q,0,'#ffe9a0')}bg.font='bold 10px sans-serif'}
  for(const l of LM){const q=mk(l.x,l.z);if(!inV(q))continue;bg.fillStyle=l.c;bg.fillRect(q[0]-3,q[1]-3,6,6);if(ms<40)txt(l.n,q,-6)}
  for(const a of AIRP){const q=mk(a.x,a.z);if(inV(q)){bg.fillStyle='#9cf';bg.fillText('✈',q[0],q[1]+4);txt('AIRPORT',q,-8)}}
  for(const t_ of PORTS){const q=mk(t_.x,t_.z);if(inV(q)){bg.fillStyle='#39f';bg.fillText('⚓',q[0],q[1]+4);txt('PORT',q,-8)}}
  for(const a of A51){const q=mk(a.x,a.z);if(inV(q)){bg.fillStyle='#7f7';bg.fillRect(q[0]-4,q[1]-4,8,8);txt('AREA 51',q,-9,'#9fffa0')}}
  if(ms<22)for(const[k,h]of HOUSES){const a=k.split(','),q=mk(+a[0],+a[1]);if(!inV(q))continue;bg.fillStyle=h.o===PID?'#4f4':'#fa4';bg.fillRect(q[0]-3,q[1]-3,6,6);if(ms<9)txt((h.o===PID?'★ ':'')+h.n,q,-6,bg.fillStyle)}
  if(ms<30)for(const c of cars){if(c.kind==='wreck'||c.kind==='cop')continue;const ic=c.t==='plane'?'✈':c.t==='boat'?'⛵':c.t==='heli'?'✚':null;if(!ic&&!(ms<10&&c.kind!=='traf'))continue;const q=mk(c.x,c.z);if(!inV(q))continue;bg.fillStyle=ic?'#fff':'#bbb';if(ic){bg.fillText(ic,q[0],q[1]+4);if(ms<12)txt(c.t.toUpperCase(),q,-7)}else bg.fillRect(q[0]-1.5,q[1]-1.5,3,3)}
  for(const c of cars)if(c.kind==='cop'){const q=mk(c.x,c.z);bg.fillStyle=(T*4|0)%2?'#f33':'#36f';bg.fillRect(q[0]-2,q[1]-2,4,4)}
  if(NET.on)for(const r of NET.remote.values()){const q=mk(r.x,r.z);bg.fillStyle='#4cf';bg.fillRect(q[0]-3,q[1]-3,6,6);txt(r.name,q,-6)}
  if(EV.mk){const q=mk(EV.mk.x,EV.mk.z);bg.fillStyle='#ff5a3c';bg.beginPath();bg.arc(q[0],q[1],5,0,TAU);bg.fill();txt('! '+EV.mk.label,q,-9,'#ffb09c')}
  if(WP){const q=mk(WP.x,WP.z);bg.fillStyle='#ffd200';bg.save();bg.translate(q[0],q[1]);bg.rotate(Math.PI/4);bg.fillRect(-4,-4,8,8);bg.restore()}
  {const src=INT?INT.ret:p,q=mk(src.x,src.z);bg.save();bg.translate(q[0],q[1]);bg.rotate(Math.PI-p.h);bg.fillStyle='#fff';bg.strokeStyle='#000';bg.lineWidth=2;bg.beginPath();bg.moveTo(0,-7);bg.lineTo(5,6);bg.lineTo(0,3);bg.lineTo(-5,6);bg.closePath();bg.stroke();bg.fill();bg.restore()}
  const cn=cname(countryAt(MAP.x,MAP.z));bg.textAlign='left';bg.font='bold 11px sans-serif';txt(cn+'  ·  '+(ms<12?'street':ms<30?'region':'continent')+' view',[8,0],14,'#fff')}
function openMap(){if(state!=='play')return;const s0=INT?INT.ret:p;MAP.x=s0.x;MAP.z=s0.z;state='map';show('mapov');MAP.dirty=false;mapRender()}
function closeMap(){hide();state='play';MAP.globe=false}
$('mini').addEventListener('pointerdown',openMap);$('mX').onclick=closeMap;
function mapGlobe(on){if(on){MAP.globe=true;MAP.rot=clamp(MAP.x/GR*Math.PI,-Math.PI,Math.PI)}else{if(MAP.globe){const c0=globeToWorld(0,0);if(c0){MAP.x=c0[0];MAP.z=c0[1]}MAP.ms=60}MAP.globe=false}MAP.dirty=true}
function mapZoom(f){if(MAP.globe){if(f<1)mapGlobe(false);return}const n=MAP.ms*f;if(n>90)mapGlobe(true);else MAP.ms=clamp(n,2,90);MAP.dirty=true}
$('mZi').onclick=()=>mapZoom(.7);$('mZo').onclick=()=>mapZoom(1.4);$('mGl').onclick=()=>mapGlobe(!MAP.globe);
$('m3d').onclick=()=>$('mapwrap').classList.toggle('t3');$('mCtr').onclick=()=>{const s0=INT?INT.ret:p;MAP.x=s0.x;MAP.z=s0.z;MAP.dirty=true};
{const ptrs=new Map();let pinch0=0,mv=0,tdown=0;
  bm.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});bm.setPointerCapture(e.pointerId);mv=0;tdown=performance.now();if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y)}});
  bm.addEventListener('pointermove',e=>{const q=ptrs.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;mv+=Math.abs(dx)+Math.abs(dy);const r=bm.getBoundingClientRect(),wpp=MAP.ms/2*(360/r.width);
    if(ptrs.size===1){if(MAP.globe)MAP.rot-=dx*.012;else{MAP.x-=dx*wpp;MAP.z-=dy*wpp}MAP.dirty=true}else if(ptrs.size===2){const[a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0>0&&Math.abs(pinch0/d-1)>.02)mapZoom(pinch0/d);pinch0=d}});
  const mend=e=>{const q=ptrs.get(e.pointerId);ptrs.delete(e.pointerId);if(q&&mv<8&&performance.now()-tdown<350&&ptrs.size===0&&MAP.globe){const r=bm.getBoundingClientRect(),cx=(e.clientX-r.left)/r.width*360,cy=(e.clientY-r.top)/r.height*200,w=globeToWorld((cx-180)/89,(100-cy)/89);if(w){MAP.globe=false;MAP.x=w[0];MAP.z=w[1];MAP.ms=60;MAP.dirty=true}return}
  if(q&&mv<8&&performance.now()-tdown<350&&ptrs.size===0){const r=bm.getBoundingClientRect(),wpp=MAP.ms/2*(360/r.width);WP={x:MAP.x+(e.clientX-r.left-r.width/2)*wpp,z:MAP.z+(e.clientY-r.top-r.height/2)*wpp};MAP.dirty=true;toast('Waypoint set',1)}};
  bm.addEventListener('pointerup',mend);bm.addEventListener('pointercancel',mend);bm.addEventListener('wheel',e=>mapZoom(e.deltaY>0?1.15:.87))}

// ---------- input ----------
const joy=$('joy'),knob=$('knob');let jid=null;
function jm(e){const r=joy.getBoundingClientRect();let dx=(e.clientX-r.left-r.width/2)/(r.width/2),dy=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}J.x=dx;J.y=-dy;knob.style.transform=`translate(calc(-50% + ${dx*45}px),calc(-50% + ${dy*45}px))`}
joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);jm(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;J.x=J.y=0;knob.style.transform='translate(-50%,-50%)'}};joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
const hold=(id,k)=>{const b=$(id);b.addEventListener('pointerdown',e=>{F[k]=1;b.setPointerCapture(e.pointerId)});['pointerup','pointercancel'].forEach(t=>b.addEventListener(t,()=>F[k]=0))};
hold('bFire','fire');hold('bBrk','brk');hold('bJump','up');$('bAct').addEventListener('pointerdown',action);$('bSwap').addEventListener('pointerdown',swap);$('bJump').addEventListener('pointerdown',jump);
let did=null,dx0=0,dy0=0;const cv=R.domElement;
cv.addEventListener('pointerdown',e=>{did=e.pointerId;dx0=e.clientX;dy0=e.clientY});cv.addEventListener('pointermove',e=>{if(e.pointerId===did){camYaw-=(e.clientX-dx0)*.006*S.sens;dx0=e.clientX;if(S.fp){camPitch=clamp(camPitch-(e.clientY-dy0)*.004*S.sens,-.9,.9)}dy0=e.clientY}});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{if(e.pointerId===did)did=null}));
cv.addEventListener('wheel',e=>{S.zoom=clamp(S.zoom+e.deltaY*.001,.6,1.6);applyS()});
addEventListener('keydown',e=>{K[e.code]=1;if(e.code==='Space')jump();if(e.code==='KeyE')action();if(e.code==='KeyQ')swap()});addEventListener('keyup',e=>K[e.code]=0);


// ---------- online multiplayer: WebRTC rooms via PeerJS (the host relays everyone) ----------
const PeerC=window.Peer||(window.peerjs&&window.peerjs.Peer);
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'},{urls:'turn:openrelay.metered.ca:80',username:'openrelayproject',credential:'openrelayproject'},{urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'},{urls:'turn:openrelay.metered.ca:443?transport=tcp',username:'openrelayproject',credential:'openrelayproject'}]};
const NET={on:false,host:false,id:0,code:'',name:S.name||SAVE.name||('Player'+(10+Math.random()*89|0)),peer:null,conn:null,conns:new Map(),players:new Map(),remote:new Map(),nid:1,acc:0,sc:[],scT:0};
let lastHitBy=-1;
const setStat=t=>{$('oStat').textContent=t};
const q2=v=>Math.round(v*100)/100;
function netSend(o){if(!NET.on)return;if(NET.host){for(const c of NET.conns.values())if(c.open)c.send(o)}else if(NET.conn&&NET.conn.open)NET.conn.send(o)}
function netRelay(o,except){for(const[id,c]of NET.conns)if(id!==except&&c.open)c.send(o)}
function localState(){const it=INT?1:0,src=INT?INT.ret:p,s={x:q2(src.x),z:q2(src.z),y:q2(INT?0:pm.position.y),h:q2(p.h),dd:dead?1:0,it,w:cur,a:p.atk>0?q2(1-p.atk/.28):-1,hd:p.hand,am:q2(p.amp),ph:q2(p.ph),sw:swim?1:0};
  if(PASS)s.ps=PASS.id;
  if(drv&&!INT){s.x=q2(drv.x);s.z=q2(drv.z);s.v={t:drv.t,m:drv.mdl,c:drv.col,h:q2(drv.h),al:q2(drv.alt),y:q2(drv.gy),tu:drv.m.tur?q2(drv.m.tur.rotation.y):0,sp:q2(Math.abs(drv.v))}}return s}
function netCreate(fresh){netLeave();if(!PeerC){setStat('Online play is not available (PeerJS missing)');return}
  const code=(!fresh&&SAVE.room)?SAVE.room:Math.random().toString(36).slice(2,6).toUpperCase().replace(/[^A-Z0-9]/g,'X').padEnd(4,'X');NET.code=code;SAVE.room=code;saveGame();HOUSES.clear();try{const raw=localStorage.getItem('gta888.room.'+code);if(raw)for(const[k,v]of JSON.parse(raw))HOUSES.set(k,v)}catch(e){}refreshHouseTags();NET.host=true;NET.id=0;NET.nid=1;NET.players.set(0,{id:0,name:NET.name,k:0,d:0,s:null});setStat('Creating room…');
  const peer=new PeerC('lsl-'+code,{config:ICE});NET.peer=peer;
  peer.on('open',()=>{NET.on=true;setStat('Room code: '+code+'\nShare it — friends can join now.');$('bStartHost').style.display='block'});
  peer.on('connection',conn=>{conn.on('data',d=>hostRecv(conn,d));conn.on('close',()=>hostDrop(conn));conn.on('error',()=>hostDrop(conn))});
  peer.on('error',e=>{if(e.type==='unavailable-id'){netCreate(true);return}setStat('Network error: '+e.type)})}
function netJoin(code){netLeave();code=(code||'').trim().toUpperCase();if(code.length<4){setStat('Enter the 4-letter room code');return}if(!PeerC){setStat('Online play is not available (PeerJS missing)');return}
  setStat('Joining '+code+'…');const peer=new PeerC(undefined,{config:ICE});NET.peer=peer;NET.host=false;
  peer.on('open',()=>{const conn=peer.connect('lsl-'+code,{reliable:true});NET.conn=conn;let ok=false;const to=setTimeout(()=>{if(!ok){setStat('Could not reach room '+code+' (is the host online?)');netLeave()}},15000);
    conn.on('open',()=>{ok=true;clearTimeout(to);conn.send({t:'hello',name:NET.name})});conn.on('data',d=>clientRecv(d));
    conn.on('close',()=>{if(NET.on){toast('Room closed',2.5);netLeave()}});conn.on('error',()=>{})});
  peer.on('error',e=>setStat(e.type==='peer-unavailable'?'Room '+code+' was not found':'Network error: '+e.type))}
function netLeave(){const was=NET.on,wasHost=NET.host;if(was&&wasHost)persistHouses();if(NET.peer){try{NET.peer.destroy()}catch(e){}}NET.peer=null;NET.conn=null;NET.conns.clear();NET.players.clear();
  for(const r of NET.remote.values()){scene.remove(r.m);scene.remove(r.tag);if(r.car)scene.remove(r.car)}NET.remote.clear();NET.on=false;NET.host=false;NET.sc=[];$('bStartHost').style.display='none';lastHitBy=-1;if(was){HOUSES.clear();if(SAVE.houses)for(const[k,v]of SAVE.houses)HOUSES.set(k,v);refreshHouseTags()}}
function hostRecv(conn,d){const id=conn.pid;
  if(d.t==='hello'){if(id!=null)return;if(NET.players.size>=8){conn.send({t:'full'});return}const nid=NET.nid++;conn.pid=nid;NET.conns.set(nid,conn);const nm=String(d.name||'Player').slice(0,12);NET.players.set(nid,{id:nid,name:nm,k:0,d:0,s:null});
    conn.send({t:'welcome',id:nid,code:NET.code,hx:p.x,hz:p.z,houses:[...HOUSES].map(([k,h])=>[k,{o:h.o,n:h.n,dc:!!h.dc,dec:h.dec}]),players:[...NET.players.values()].map(q=>({id:q.id,name:q.name}))});netRelay({t:'join',id:nid,name:nm},nid);toast(nm+' joined the room',2);return}
  if(id==null)return;
  if(d.t==='st'){const q=NET.players.get(id);if(q)q.s=d.s}
  else if(d.t==='fire'||d.t==='shot'){d.id=id;netRelay(d,id);netRecvFx(d)}
  else if(d.t==='hit'){if(d.to===0)applyHit(d.dmg,id);else{const c=NET.conns.get(d.to);if(c&&c.open)c.send({t:'hit',dmg:d.dmg,by:id})}}
  else if(d.t==='died')hostKill(typeof d.by==='number'?d.by:-1,id)
  else if(d.t==='hreq'){const r=hsAuth(d.op,d.d,d.pid,d.name);persistHouses();conn.send({t:'hres',id:d.id,r});if(r.pub){const hh=HOUSES.get(d.d.key);netSend({t:'hs',k:d.d.key,o:d.pid,n:d.name,dc:!!(hh&&hh.dc),dec:hh&&hh.dec});refreshHouseTags()}}}
function hostDrop(conn){const id=conn.pid;if(id==null||!NET.players.has(id))return;const nm=NET.players.get(id).name;NET.players.delete(id);NET.conns.delete(id);const r=NET.remote.get(id);if(r){scene.remove(r.m);scene.remove(r.tag);if(r.car)scene.remove(r.car);NET.remote.delete(id)}netSend({t:'leave',id,name:nm});toast(nm+' left',2)}
function clientRecv(d){
  if(d.t==='welcome'){NET.on=true;NET.id=d.id;NET.code=d.code;HOUSES.clear();for(const[k,v]of(d.houses||[]))HOUSES.set(k,v);refreshHouseTags();for(const q of d.players)NET.players.set(q.id,{id:q.id,name:q.name,k:0,d:0});hide();state='play';p.x=d.hx+4;p.z=d.hz;toast('Joined room '+d.code,2.5);setStat('')}
  else if(d.t==='full'){setStat('That room is full');netLeave()}
  else if(d.t==='world'){applyWorld(d.s);if(d.sc)NET.sc=d.sc}
  else if(d.t==='fire'||d.t==='shot')netRecvFx(d)
  else if(d.t==='hit')applyHit(d.dmg,d.by)
  else if(d.t==='kill')netKillFeed(d)
  else if(d.t==='hres'){const cb=pend[d.id];delete pend[d.id];if(cb)cb(d.r)}
  else if(d.t==='hs'){HOUSES.set(d.k,{o:d.o,n:d.n,dc:d.dc,dec:d.dec});refreshHouseTags()}
  else if(d.t==='join'){NET.players.set(d.id,{id:d.id,name:d.name,k:0,d:0});toast(d.name+' joined the room',2)}
  else if(d.t==='leave'){NET.players.delete(d.id);const r=NET.remote.get(d.id);if(r){scene.remove(r.m);scene.remove(r.tag);if(r.car)scene.remove(r.car);NET.remote.delete(d.id)}toast(d.name+' left',2)}}
function applyHit(dmg,by){if(dead||INT)return;lastHitBy=by;dmgF=.6;if(drv&&drv.t!=='bike')damageCar(drv,dmg*2,0);else hp-=dmg}
function netHit(r,d){const dmg=Math.round(d*12),o={t:'hit',to:r.id,dmg};if(NET.host){const c=NET.conns.get(r.id);if(c&&c.open)c.send({t:'hit',dmg,by:0})}else if(NET.conn&&NET.conn.open)NET.conn.send(o)}
function netFire(a,b,c,d,e,f){netSend({t:'fire',a:q2(a),b:q2(b),c:q2(c),d:q2(d),e:q2(e),f:q2(f)})}
function netShot(x,y,z,vx,vy,vz,g,R,dm){netSend({t:'shot',x:q2(x),y:q2(y),z:q2(z),vx:q2(vx),vy:q2(vy),vz:q2(vz),g,R,dm})}
function netRecvFx(d){if(d.t==='fire')addTracer(d.a,d.b,d.c,d.d,d.e,d.f);else if(d.t==='shot')mkShot(d.x,d.y,d.z,d.vx,d.vy,d.vz,d.g,0,d.R,null,d.dm)}
function netDied(){if(!NET.on)return;const by=lastHitBy;lastHitBy=-1;if(NET.host)hostKill(by,0);else if(NET.conn&&NET.conn.open)NET.conn.send({t:'died',by})}
function hostKill(by,to){const v=NET.players.get(to),k=NET.players.get(by);if(!v)return;v.d++;if(k&&by!==to)k.k++;const m={t:'kill',by,to,bn:k&&by!==to?k.name:'',tn:v.name};netSend(m);netKillFeed(m)}
function netKillFeed(m){toast(m.bn?m.bn+' ▸ '+m.tn:m.tn+' died',2.5)}
const SKINS=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac],HAIRS=[0x111111,0x2b1b0e,0x5a3a1e,0xc9a45c,0x777777,0xb03a2e,0x2a4a8a],CLOTH=[0xf4f4f2,0x111111,0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0x8e44ad,0xe67e22],LAYER=[0x8c8c8a,0x111111,0x2c3e50,0x6b4a2b,0x8a1c1c,0x1f6f4a,0x4a4a6a],PANTS=[0x2a2d36,0x111111,0x3b4a63,0x6b5a3a,0x4a5568,0xaaaaaa];
function uiRow(el,label,items,cur,pick){const r=document.createElement('div');r.className='urow';const l=document.createElement('span');l.textContent=label;r.appendChild(l);
  for(const it of items){const b=document.createElement('button');b.className='sw'+(it.v===cur?' on':'');if(it.css)b.style.background=it.css;else b.textContent=it.l;b.onclick=()=>pick(it.v);r.appendChild(b)}el.appendChild(r)}
const hx=c=>'#'+c.toString(16).padStart(6,'0');
function wardRender(){const el=$('wardBody');el.innerHTML='';const set=(k,v)=>{LOOK[k]=v;rebuildPlayer();SAVE.look=LOOK;saveGame();wardRender()};
  uiRow(el,'Character',[{v:-1,l:'Classic'}].concat(GLBD?NPCN.map((n,i)=>({v:i,l:n})):[]),LOOK.npc>=0&&GLBD?LOOK.npc:-1,v=>set('npc',v));if(LOOK.npc>=0&&GLBD)return;
  uiRow(el,'Skin',SKINS.map(v=>({v,css:hx(v)})),LOOK.skin,v=>set('skin',v));uiRow(el,'Hair',[['short','Short'],['long','Long'],['pony','Pony'],['bald','Bald']].map(a=>({v:a[0],l:a[1]})),LOOK.hs,v=>set('hs',v));
  uiRow(el,'Hair color',HAIRS.map(v=>({v,css:hx(v)})),LOOK.hair,v=>set('hair',v));uiRow(el,'Outfit',[['tee','T-shirt'],['jacket','Jacket'],['suit','Suit']].map(a=>({v:a[0],l:a[1]})),LOOK.outfit,v=>set('outfit',v));
  uiRow(el,'Shirt',CLOTH.map(v=>({v,css:hx(v)})),LOOK.top,v=>set('top',v));uiRow(el,'Jacket / cap',LAYER.map(v=>({v,css:hx(v)})),LOOK.layer,v=>set('layer',v));
  uiRow(el,'Pants',PANTS.map(v=>({v,css:hx(v)})),LOOK.pants,v=>set('pants',v));uiRow(el,'Glasses',[{v:0,l:'Off'},{v:1,l:'On'}],LOOK.glasses|0,v=>set('glasses',v));uiRow(el,'Cap',[{v:0,l:'Off'},{v:1,l:'On'}],LOOK.cap|0,v=>set('cap',v))}
function openWard(){if(state!=='play'&&state!=='pause')return;state='wardrobe';p.h=camYaw;wardRender();show('ward')}
function closeWard(){hide();state='play'}
// ---------- house decoration ----------
const WALLC=[0xe8d8c0,0xcfe0d0,0xd8d0e8,0xf0e0c8,0xc9d6e8,0xe8c8c8],FURC=[0x6a4a8a,0x2a6a8a,0x8a3a3a,0x3a7a4a,0x444444],RUGC=[0x8a4a6a,0x3a5a8a,0x8a7a3a,0x4a4a4a];
function decoRender(){const I=INT;if(!I||!I.door)return;const el=$('decoBody');el.innerHTML='';const key=hkey(I.door),hh=HOUSES.get(key),D=Object.assign({},hh&&hh.dec||{});
  const set=(k,v)=>{if(D[k]===v)return;if(money<100){toast('Each change costs $100',1.5);return}D[k]=v;houseReq('deco',{key,dec:D},r=>{if(r.ok){money-=100;saveGame();rebuildInterior();decoRender()}else toast(r.msg||'Cannot decorate',2)})};
  const none={v:-1,l:'None'},nm=(arr)=>[none].concat(arr.map((c,i)=>({v:i,css:hx(c)})));
  uiRow(el,'Walls',WALLC.map((c,i)=>({v:i,css:hx(c)})),D.w==null?-9:D.w,v=>set('w',v));uiRow(el,'Floor',[['wood','Wood'],['tile','Tile'],['carpet','Carpet']].map(a=>({v:a[0],l:a[1]})),D.f||'wood',v=>set('f',v));
  uiRow(el,'Sofa',nm(FURC),D.sofa==null?0:D.sofa,v=>set('sofa',v));uiRow(el,'Bed',nm(FURC),D.bed==null?0:D.bed,v=>set('bed',v));uiRow(el,'Rug',nm(RUGC),D.rug==null?-1:D.rug,v=>set('rug',v));
  uiRow(el,'TV',[{v:0,l:'Off'},{v:1,l:'On'}],D.tv===0?0:1,v=>set('tv',v));uiRow(el,'Plants',[{v:0,l:'Off'},{v:1,l:'On'}],D.plant===0?0:1,v=>set('plant',v));uiRow(el,'Lamp',[{v:0,l:'Off'},{v:1,l:'On'}],D.lamp===0?0:1,v=>set('lamp',v))}
function openDeco(){if(!INT||!INT.door)return;state='deco';show('deco');decoRender()}
function closeDeco(){hide();state='play'}
function rebuildInterior(){const I=INT;if(!I)return;const door=I.door,ret=I.ret,x=p.x,z=p.z,h=p.h;for(const m of I.objs)scene.remove(m);cbx.delete(I.key);INT=null;enterInterior(I.type,ret,door);p.x=x;p.z=z;p.h=h}
function renderScore(){const el=$('scoreboard'),rows=NET.host?[...NET.players.values()].map(q=>[q.id,q.name,q.k,q.d]):NET.sc;$('bLeave').style.display=NET.on?'block':'none';
  if(!NET.on){el.style.display='none';return}el.style.display='block';el.innerHTML='<b>ROOM '+NET.code+'</b><br>'+rows.slice().sort((a,b)=>b[2]-a[2]).map(r=>(r[0]===NET.id?'▶ ':'')+r[1]+' — '+r[2]+' kills / '+r[3]+' deaths').join('<br>')}
function nameTag(name){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.font='bold 34px sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#000';g.strokeText(name,128,44);g.fillStyle='#fff';g.fillText(name,128,44);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));sp.scale.set(2.6,.65,1);sp.renderOrder=10;return sp}
function mkRemote(id,name){const m=person({top:[0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0x8e44ad,0xe67e22,0x16a085,0xd35400][id%8],pants:0x2a2d36,skin:SK[id%5],hair:HAIRC[id%5],hs:HS[id%4],face:id%3,short:id%2===0});m.rotation.order='YXZ';scene.add(m);
  const tag=nameTag(name);scene.add(tag);return{id,name,m,tag,car:null,ckey:'',x:0,z:0,y:0,h:0,tx:0,tz:0,ty:0,th:0,s:null,wk:undefined,dead:false,ph2:0}}
function applyWorld(list){const seen=new Set();for(const s of list){if(s.i===NET.id)continue;seen.add(s.i);let r=NET.remote.get(s.i);if(!r){r=mkRemote(s.i,s.n);NET.remote.set(s.i,r);r.x=s.x;r.z=s.z;r.y=s.y||0;r.h=s.h}
    if(s.lk){const j=JSON.stringify(s.lk);if(r.lkj!==j){r.lkj=j;const nm=playerModel(Object.assign({},LOOK,s.lk));nm.rotation.order='YXZ';nm.position.copy(r.m.position);scene.remove(r.m);scene.add(nm);r.m=nm;r.wk=undefined}}
    r.s=s;r.tx=s.x;r.tz=s.z;r.ty=s.v?s.v.y:s.y;r.th=s.v?s.v.h:s.h;r.dead=!!s.dd;if(Math.hypot(r.tx-r.x,r.tz-r.z)>40){r.x=r.tx;r.z=r.tz;r.y=r.ty}}
  if(!NET.host)for(const[id,r]of[...NET.remote]){if(!seen.has(id)){scene.remove(r.m);scene.remove(r.tag);if(r.car)scene.remove(r.car);NET.remote.delete(id)}}}
function remoteStep(dt){const k=Math.min(1,12*dt);
  for(const r of NET.remote.values()){const s=r.s;if(!s)continue;r.x+=(r.tx-r.x)*k;r.z+=(r.tz-r.z)*k;r.y+=(r.ty-r.y)*k;r.h+=ad(r.th,r.h)*k;
    const vis=!INT&&!s.it&&Math.hypot(r.x-p.x,r.z-p.z)<FAR*1.6,v=s.v,bike=v&&v.t==='bike';r.m.visible=vis&&(!v||bike);r.tag.visible=vis;if(r.car)r.car.visible=vis&&!!v;if(!vis)continue;
    if(v){const key=v.m+'_'+v.c;if(r.ckey!==key){if(r.car)scene.remove(r.car);r.car=carMesh(v.m||v.t,v.c||0xcccccc);scene.add(r.car);r.ckey=key}
      r.car.visible=true;r.car.position.set(r.x,r.y+(v.al||0),r.z);r.car.rotation.y=r.h;if(r.car.rot){r.car.rot.rotation.y+=dt*30;r.car.trot.rotation.x+=dt*40}if(r.car.tur)r.car.tur.rotation.y=v.tu||0;
      r.tag.position.set(r.x,r.y+(v.al||0)+(v.t==='heli'?4.5:v.t==='tank'?4.2:3.3),r.z)}
    else r.tag.position.set(r.x,r.y+2.5,r.z);
    if(s.ps!==undefined&&!v){r.m.position.set(r.x,r.y-.35,r.z);r.m.rotation.set(0,r.h,0);r.m.l.rotation.x=-1.4;r.m.r.rotation.x=-1.4;r.m.l.sh.rotation.x=1.4;r.m.r.sh.rotation.x=1.4;r.m.al.rotation.x=-.9;r.m.ar.rotation.x=-.9;holdW(r.m,null);r.wk=undefined;r.tag.position.set(r.x,r.y+2.6,r.z);continue}
    if(bike){r.ph2+=dt*10*Math.min(1,(v.sp||0)/6);const sw=Math.sin(r.ph2)*.7*Math.min(1,(v.sp||0)/2);r.m.position.set(r.x,r.y+.15,r.z);r.m.rotation.set(0,r.h,0);r.m.l.rotation.x=sw;r.m.r.rotation.x=-sw;r.m.l.sh.rotation.x=Math.max(0,-sw)*1.4;r.m.r.sh.rotation.x=Math.max(0,sw)*1.4;holdW(r.m,null);r.m.al.rotation.set(-1,0,.2);r.m.ar.rotation.set(-1,0,-.2);continue}
    if(v)continue;
    const wk=s.w&&s.w!=='fist'?s.w:null;if(r.wk!==wk){r.wk=wk;holdW(r.m,wk)}
    r.m.rotation.y=r.h;
    if(r.dead){r.m.rotation.x=-1.5;r.m.position.set(r.x,r.y+.3,r.z);continue}
    r.m.rotation.x+=((s.sw?1.45:0)-r.m.rotation.x)*Math.min(1,8*dt);
    if(s.sw){r.m.position.set(r.x,-.85,r.z);const a=Math.sin(s.ph*.6)*(.4+.6*s.am);r.m.al.rotation.set(-1.6+a*1.6,0,.15);r.m.ar.rotation.set(-1.6-a*1.6,0,-.15);r.m.l.rotation.x=Math.sin(s.ph*1.8)*.35;r.m.r.rotation.x=-r.m.l.rotation.x;r.tag.position.y=r.y+1.2}
    else{r.m.position.set(r.x,r.y,r.z);const sw=Math.sin(s.ph)*.7*s.am;r.m.l.rotation.x=sw;r.m.r.rotation.x=-sw;r.m.l.sh.rotation.x=Math.max(0,-sw)*1.4;r.m.r.sh.rotation.x=Math.max(0,sw)*1.4;pose(r.m,wk,sw,s.a,s.hd)}}}
function netTick(dt){remoteStep(dt);NET.acc+=dt;if(NET.acc<1/12)return;NET.acc=0;const me=localState();NET.lkC=(NET.lkC||0)+1;if(NET.lkC%24===1)me.lk=LOOK;
  if(NET.host){const me0=NET.players.get(0);if(me0)me0.name=NET.name;const list=[Object.assign({i:0,n:NET.name},me)];for(const q of NET.players.values())if(q.id!==0&&q.s)list.push(Object.assign({i:q.id,n:q.name},q.s));
    const msg={t:'world',s:list};if(++NET.scT%12===0){msg.sc=[...NET.players.values()].map(q=>[q.id,q.name,q.k,q.d]);NET.sc=msg.sc}netSend(msg);applyWorld(list)}
  else if(NET.conn&&NET.conn.open)NET.conn.send({t:'st',s:me})}
// ---------- online menu ----------
$('oName').value=NET.name;
$('bOnline').onclick=()=>{$('oName').value=NET.name;setStat('');show('online')};
$('bBackO').onclick=()=>show(state==='pause'?'pm':'menu');
$('bCreate').onclick=()=>{NET.name=($('oName').value||'Player').slice(0,12);S.name=NET.name;applyS();netCreate()};
$('bJoin').onclick=()=>{NET.name=($('oName').value||'Player').slice(0,12);S.name=NET.name;applyS();netJoin($('oCode').value)};
$('bNewRoom').onclick=()=>{NET.name=($('oName').value||'Player').slice(0,12);netCreate(true)};
$('bStartHost').onclick=()=>{hide();state='play'};
$('bLeave').onclick=()=>{netLeave();renderScore();toast('Left the room',1.5)};
$('bOnline2').onclick=()=>{$('oName').value=NET.name;setStat(NET.on?'Room code: '+NET.code:'');show('online')};

applyS();toast('Steal a car · hop on a bike · fly the helicopter in the park',3.5);
let last=performance.now();
(function loop(t){const raw=(t-last)/1000,dt=Math.min(.05,raw);last=t;if(raw>0&&raw<.5)govern(raw);
  if((state!=='pause'&&state!=='map')||NET.on)update(dt);if(state==='map'&&MAP.dirty&&t-MAP.lt>100){MAP.lt=t;MAP.dirty=false;mapRender()}else if(state==='map'&&MAP.globe&&t-MAP.lt>180){MAP.lt=t;MAP.rot+=.03;mapRender()}
  if(state==='menu'){const a=T*.1;cam.position.set(Math.sin(a)*90,45,Math.cos(a)*90);cam.lookAt(0,5,0)}
  sky.position.copy(cam.position);renderFrame();requestAnimationFrame(loop)})(last);
