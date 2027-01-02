// Sets for the shadow story: every set has one shadow wall (z = 0) and a ground (y = 0).
import {THREE,srand,R,rr,lerp,clamp,tex,speck,shade,M,mesh,B,Char,mergeGeometries,nonIdx} from './lib.js';
import {Lights,cloud} from './world.js';
const C3=c=>new THREE.Color(c);
export const PX={
 stucco:tex(512,512,(x,w,h)=>{x.fillStyle='#f4f1ec';x.fillRect(0,0,w,h);speck(x,w,h,900,['#fff','#e6e0d6','#ece7de'],10,46,.35);speck(x,w,h,900,['#fff','#d9d2c6'],2,5,.35)}),
 cob:tex(512,512,(x,w,h)=>{x.fillStyle='#b9ab9a';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=-1;c<9;c++){x.fillStyle=shade('#e6d8c5',rr(-.06,.05));x.beginPath();x.roundRect(c*64+(r%2)*32+4+rr(-2,2),r*64+4,56,56,16);x.fill()}speck(x,w,h,700,['#fff','#a89a88'],3,8,.18)}),
 tile:tex(256,256,(x,w,h)=>{x.fillStyle='#9a9a9a';x.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.fillStyle=(r+c)%2?'#ffffff':'#dcdcdc';x.fillRect(c*64+2,r*64+2,60,60)}}),
 paper:tex(256,256,(x,w,h)=>{x.fillStyle='#f6ead8';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){x.fillStyle=i%2?'#f2e2cb':'#f8efdf';x.fillRect(i*64,0,64,h)}x.fillStyle='#e9cfae';for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(i*64+32,j*64+(i%2)*32+16,6,0,7);x.fill()}}),
 wood:tex(512,512,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=shade('#b98557',rr(-.05,.05));x.fillRect(0,i*64,w,64);x.fillStyle='#7c5230';x.fillRect(0,i*64,w,3)}}),
};
export const mp=(t,c='#fff',o={})=>M(c,{map:t,...o});
const ms={white:M('#fffaf0'),blue:M('#2f78d0',{roughness:.5}),dark:M('#33323c'),gold:M('#f5b82e',{roughness:.35,metalness:.2}),green:M('#5aa552',{roughness:.9}),pink:M('#ff5fa2',{roughness:.9}),pot:M('#d4713f'),wood:mp(PX.wood),glass:new THREE.MeshStandardMaterial({color:'#8ec7e8',roughness:.2,emissive:'#ffb040',emissiveIntensity:0}),bulb:new THREE.MeshBasicMaterial({color:'#fff0b8',toneMapped:false})};
export {ms};
// ---- puppet shadows
const smat=()=>new THREE.MeshBasicMaterial({color:'#2a1450',transparent:true,opacity:.66,depthWrite:false,side:THREE.DoubleSide,stencilWrite:true,stencilRef:1,stencilFunc:THREE.NotEqualStencilFunc,stencilZPass:THREE.ReplaceStencilOp,toneMapped:false,fog:false});
export const SG=smat(),SW=smat();
export const setLight=(D,o={})=>{const {zw=0,H=100,x0=-500,x1=500}=o;const pl=(a,b,c,d)=>new THREE.Plane(new THREE.Vector3(a,b,c),d);SG.clippingPlanes=[pl(0,0,1,-zw)];SW.clippingPlanes=[pl(0,1,0,0),pl(0,-1,0,H),pl(1,0,0,-x0),pl(-1,0,0,x1)];const lx=-D[0],ly=-D[1],lz=-D[2];Puppet.mg.set(1,-lx/ly,0,0, 0,0,0,.045, 0,-lz/ly,1,0, 0,0,0,1);Puppet.mw.set(1,0,-lx/lz,lx*zw/lz, 0,1,-ly/lz,ly*zw/lz, 0,0,0,zw+.05, 0,0,0,1)};
export class Puppet{constructor(o){this.c=[SG,SW].map(m=>{const c=new Char(o);c.g.traverse(q=>{if(q.isMesh){q.material=m;q.castShadow=q.receiveShadow=false;q.frustumCulled=false;q.renderOrder=3}});c.fm=null;c.G=new THREE.Group();c.G.matrixAutoUpdate=false;c.G.add(c.g);c.mat=m;return c});this.s=o.s||1}
 at(scene,x,z,ry=0,k=1,y=0){this.c.forEach((c,i)=>{scene.add(c.G);c.G.matrix.copy(i?Puppet.mw:Puppet.mg);c.G.matrixWorldNeedsUpdate=true;c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.y=ry;c.g.scale.setScalar(this.s*k)});return this}
 upd(){this.c.forEach((c,i)=>{c.G.matrix.copy(i?Puppet.mw:Puppet.mg);c.G.matrixWorldNeedsUpdate=true})}
 each(f){this.c.forEach(f);return this}
 prop(w,mk){this.c.forEach(c=>{const g=mk();g.traverse(q=>{if(q.isMesh){q.material=c.mat;q.castShadow=q.receiveShadow=false;q.frustumCulled=false;q.renderOrder=3}});(w=='g'?c.g:c[w].hand).add(g);(c.xtra=c.xtra||[]).push(g)});return this}
 reset(){this.c.forEach(c=>{c.reset();c.g.scale.setScalar(this.s);for(const g of c.xtra||[])g.removeFromParent();c.xtra=[];c.G.removeFromParent()})}}
Puppet.mg=new THREE.Matrix4();Puppet.mw=new THREE.Matrix4();
// ---- sky
function sky(s){const u={top:{value:C3('#1f7be0')},mid:{value:C3('#7cc4f5')},hor:{value:C3('#e6f5ff')},sun:{value:new THREE.Vector3(0,1,0)},sc:{value:C3('#fff4cf')},dc:{value:C3('#fffbe2')},gl:{value:.3},sz:{value:.9994}};
 const m=new THREE.Mesh(new THREE.SphereGeometry(2400,32,20),new THREE.ShaderMaterial({uniforms:u,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform vec3 top,mid,hor,sun,sc,dc;uniform float gl,sz;void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.22,h));c=mix(c,top,smoothstep(.15,.75,h));float a=max(dot(d,normalize(sun)),0.);c=mix(c,sc,gl*pow(a,18.));c=mix(c,dc,smoothstep(sz-.0006,sz,a));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));m.renderOrder=-10;m.u=u;s.add(m);return m}
export const MOOD={
 morning:{top:'#2c86e0',mid:'#8fd0f2',hor:'#fdf3dc',sc:'#fff6d8',gl:.35,sun:'#ffeccb',si:3.0,he:'#dcecff',hg:'#c9ab86',hi:1.45,fog:'#e9f1ee',d:[-.75,.62,.8]},
 noon:{top:'#0f6fe0',mid:'#55b2f5',hor:'#dff3ff',sc:'#ffffff',gl:.35,sun:'#fffaf0',si:3.3,he:'#d6ecff',hg:'#d9c6a4',hi:1.6,fog:'#d5ecfa',d:[.03,1,.05]},
 after:{top:'#2f7fd6',mid:'#a8cfe6',hor:'#ffe9bf',sc:'#fff0b5',gl:.6,sun:'#ffdf9e',si:3.1,he:'#e6e6ff',hg:'#d9b48c',hi:1.35,fog:'#f3e2c8',d:[.55,.6,.7]},
 sunset:{top:'#5a4fa8',mid:'#ff8f7a',hor:'#ffd07a',sc:'#fff0a8',gl:.95,sun:'#ffb877',si:3.1,he:'#ffd6dc',hg:'#d59a86',hi:1.65,fog:'#ffb98f',d:[.62,.34,.9]},
 dusk:{top:'#1d1d5e',mid:'#6b3f9a',hor:'#ff8aa0',sc:'#ffc0a0',gl:.4,sun:'#ffcf8c',si:2.7,he:'#b9a4ff',hg:'#7a4f86',hi:1.3,fog:'#8f5a9e',d:[-.55,.42,.85]}};
const mixM=(a,b,k)=>{const o={};for(const q in a){const x=a[q],y=b[q];o[q]=typeof x=='string'?'#'+C3(x).lerp(C3(y),k).getHexString():Array.isArray(x)?x.map((v,i)=>lerp(v,y[i],k)):lerp(x,y,k)}return o};
function outdoor(){const s=new THREE.Scene();s.fog=new THREE.Fog('#fff',140,900);const k=sky(s),L=new Lights(s);const S={s,L,sky:k};
 S.mood=(a,b,q=0,d)=>{const m=b?mixM(MOOD[a],MOOD[b],q):MOOD[a];S.m=m;const D=d||m.d;S.D=D;const u=k.u;u.top.value.set(m.top);u.mid.value.set(m.mid);u.hor.value.set(m.hor);u.sc.value.set(m.sc);u.gl.value=m.gl;u.sun.value.set(...(S.sd||D));s.fog.color.set(m.fog);L.h.color.set(m.he);L.h.groundColor.set(m.hg);L.h.intensity=m.hi;L.d.color.set(m.sun);L.d.intensity=m.si;L.f.intensity=.35;L.f.color.set('#fff2e6');return S};
 S.aim=(p,size)=>L.aim(new THREE.Vector3(...p),size,S.LD||S.D);return S}
export function signT(w,h,bg,fg,lines,o={}){return tex(w,h,(x)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=o.bd||fg;x.lineWidth=w*.03;x.strokeRect(w*.035,w*.035,w-w*.07,h-w*.07);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const n=lines.length;lines.forEach((l,i)=>{let f=h/(n+.9);x.font=`900 ${f}px Poppins,sans-serif`;const mw=x.measureText(l).width;if(mw>w*.84){f*=w*.84/mw;x.font=`900 ${f}px Poppins,sans-serif`}x.fillText(l,w/2,h*(i+.85)/(n+.7)+f*.04)})},false)}
export function board(p,t,w,h,x,y,z,o={}){const g=new THREE.Group();B(g,o.fr||ms.wood,w+.25,h+.25,.22,0,0,0,0,.05);const f=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.7,emissive:'#fff',emissiveMap:t,emissiveIntensity:o.e??.12}),0,0,.13,g);f.castShadow=false;g.position.set(x,y,z);g.f=f;p.add(g);return g}
function win(p,x,y,z,ry=0,sh=ms.blue,w=2.2,h=3,box=true){const g=new THREE.Group();B(g,ms.white,w+.6,h+.6,.3,0,0,0,0,.06);B(g,ms.glass,w,h,.34,0,0,.02);B(g,ms.white,.16,h,.4,0,0,.02);B(g,ms.white,w,.16,.4,0,.2,.02);for(const a of[-1,1])B(g,sh,w*.5,h+.3,.2,a*(w*.78+.15),0,.1,0,.05);
 if(box){B(g,ms.pot,w+.8,.6,.8,0,-h/2-.5,.4,0,.08);srand(Math.round(x*7+y*3)+50);const L=[],P=[];for(let i=0;i<7;i++){L.push(nonIdx(new THREE.SphereGeometry(rr(.3,.45),7,5)).translate(rr(-w/2,w/2),-h/2-.05,rr(.2,.7)));P.push(nonIdx(new THREE.SphereGeometry(rr(.18,.27),6,5)).translate(rr(-w/2-.2,w/2+.2),-h/2+rr(0,.35),rr(.3,.85)))}mesh(mergeGeometries(L),ms.green,0,0,0,g);mesh(mergeGeometries(P),ms.pink,0,0,0,g)}
 g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g}
function door(p,x,z,ry,c,y=0){const g=new THREE.Group();B(g,ms.white,4.2,6.6,.3,0,3.3,0,0,.05);mesh(new THREE.CylinderGeometry(2.1,2.1,.3,24,1).rotateX(Math.PI/2),ms.white,0,6.6,0,g);B(g,c,3.2,6.3,.4,0,3.15,.05,0,.05);mesh(new THREE.CylinderGeometry(1.6,1.6,.4,24,1).rotateX(Math.PI/2),c,0,6.3,.05,g);B(g,ms.gold,.25,.25,.3,1,3,.3,0,.08);B(g,ms.white,.1,6.3,.05,0,3.2,.27);g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g}
const cols=['#fdf8ef','#ffe3c9','#fff1c9','#ffd6cf','#e2f1ee','#fdf8ef'];
function house(p,x,z,ry,w,h,d,i,o={}){const g=new THREE.Group();const m=mp(PX.stucco,cols[i%6]);B(g,m,w,h,d,0,h/2,0,10,.3);B(g,ms.white,w+.5,.6,d+.5,0,h,0,0,.1);const sh=[ms.blue,M('#1d9a95'),M('#e8743b')][i%3];
 if(i%2==0){mesh(new THREE.SphereGeometry(w*.34,26,14,0,7,0,1.6),ms.blue,0,h+.2,0,g);mesh(new THREE.SphereGeometry(.35,10,8),ms.gold,0,h+w*.34+.5,0,g)}else B(g,m,w*.45,3,d*.5,w*.15,h+1.6,-d*.1,10,.2);
 if(!o.plain){door(g,-w*.18,d/2+.1,0,sh);win(g,w*.27,4.6,d/2+.1,0,sh,1.8,2.6)}for(let y=10;y<h-2;y+=6)for(const a of[-.25,.25])win(g,a*w,y,d/2+.1,0,sh);g.position.set(x,o.y||0,z);g.rotation.y=ry;p.add(g);return g}
export function pot(p,x,z,s=1,k=0){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(1.1,.75,1.8,18),ms.pot,0,.9,0,g);mesh(new THREE.TorusGeometry(1.1,.16,8,20).rotateX(Math.PI/2),ms.pot,0,1.75,0,g);srand(k*13+5);if(k%2==0){mesh(new THREE.CylinderGeometry(.16,.2,3,8),ms.wood,0,3,0,g);const L=[];for(let i=0;i<7;i++)L.push(nonIdx(new THREE.IcosahedronGeometry(rr(.9,1.25),2)).translate(rr(-.8,.8),5+rr(-.6,.9),rr(-.8,.8)));mesh(mergeGeometries(L),ms.green,0,0,0,g);for(let i=0;i<9;i++){const a=rr(0,6.3);mesh(new THREE.SphereGeometry(.24,8,6),ms.gold,Math.cos(a)*1.7,rr(4.2,6),Math.sin(a)*1.7,g)}}else{const L=[],P=[];for(let i=0;i<9;i++){L.push(nonIdx(new THREE.SphereGeometry(rr(.5,.7),8,6)).translate(rr(-.8,.8),2.2+rr(0,.7),rr(-.8,.8)));P.push(nonIdx(new THREE.SphereGeometry(rr(.25,.36),7,5)).translate(rr(-1.2,1.2),2.5+rr(0,1),rr(-1.1,1.1)))}mesh(mergeGeometries(L),ms.green,0,0,0,g);mesh(mergeGeometries(P),ms.pink,0,0,0,g)}g.position.set(x,0,z);g.scale.setScalar(s);p.add(g);return g}
function bush(p,x,y,z,w,h,sd){srand(sd);const L=[],P=[];for(let i=0;i<26;i++){const a=rr(-1,1),b=R();const X=a*w*(1-b*.55),Y=-b*h;L.push(nonIdx(new THREE.SphereGeometry(rr(.5,.9),7,5)).translate(X,Y,rr(-.2,.5)));P.push(nonIdx(new THREE.SphereGeometry(rr(.4,.75),7,5)).translate(X+rr(-.5,.5),Y+rr(-.3,.5),rr(.3,.9)))}const g=new THREE.Group();mesh(mergeGeometries(L),ms.green,0,0,0,g);mesh(mergeGeometries(P),ms.pink,0,0,0,g);g.position.set(x,y,z);p.add(g);return g}
function ground(s,c='#fff',t=PX.cob,tile=9,w=500,d=500,z=0){const q=t.clone();q.repeat.set(w/tile,d/tile);q.needsUpdate=true;const g=mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),M(c,{map:q,roughness:.95}),0,0,z,s);g.castShadow=false;return g}
// ================= STREET
export function street(){const S=outdoor(),s=S.s;ground(s);const W=mp(PX.stucco,'#fff6ea');B(s,W,150,12,2,0,6,-1,12);B(s,ms.blue,150,.9,2.6,0,12.3,-1);B(s,M('#f2c9a6'),150,.5,.3,0,.25,.1);
 for(let i=0;i<9;i++){house(s,-58+i*14.5,-14-(i%3)*3,0,11+(i%3)*1.5,18+((i*7)%4)*4.5,9,i);house(s,-52+i*15,-36,0,13,30+((i*5)%4)*5,10,i+1,{plain:1})}
 [-41,-13,24,50].forEach((x,i)=>bush(s,x,13,.6,5,4.5,i+3));
 for(let i=0;i<4;i++)cloud(s,-90+i*70,95+i*12,-230,3.4,i+2);return S}
// ================= CAFE
export function cafe(){const S=outdoor(),s=S.s;ground(s,'#ffe9dc',PX.tile,7);B(s,mp(PX.stucco,'#aee3cf'),60,26,2,0,13,-1,12);B(s,ms.white,60,1,2.5,0,.5,-1);
 const aw=tex(256,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff':'#ff7a59';x.fillRect(i*32,0,32,h)}});const a=B(s,mp(aw),40,.25,5,0,14.6,2.2,9);a.rotation.x=.42;const v=B(s,mp(aw),40,1,.15,0,13.1,4.55,9);
 win(s,-10.5,8,.1,0,ms.white,3.6,4.6);win(s,10.5,8,.1,0,ms.white,3.6,4.6);
 board(s,signT(512,256,'#2f4a46','#fff6df',['SOUP CAFE']),9,3.4,0,18.5,.2);
 const tb=new THREE.Group();mesh(new THREE.CylinderGeometry(1.9,1.9,.25,28),ms.white,0,2.9,0,tb);mesh(new THREE.CylinderGeometry(.18,.18,2.8,10),ms.dark,0,1.45,0,tb);mesh(new THREE.CylinderGeometry(1,1.1,.15,20),ms.dark,0,.08,0,tb);s.add(tb);S.tb=tb;
 const ch=new THREE.Group();B(ch,ms.blue,2,.28,2,0,1.45,0,0,.06);for(const a of[-1,1])for(const b of[-1,1])B(ch,ms.blue,.22,1.4,.22,a*.8,.7,b*.8);B(ch,ms.blue,.25,2.4,2,-.9,2.8,0,0,.08);s.add(ch);S.ch=ch;
 pot(s,-7.4,2.2,.85,1);pot(s,9.5,2.5,.9,0);return S}
export function bowl(){const g=new THREE.Group();mesh(new THREE.SphereGeometry(.75,22,10,0,7,Math.PI/2,Math.PI/2).scale(1,.72,1),M('#3f7fd8',{roughness:.3,side:THREE.DoubleSide}),0,.5,0,g);mesh(new THREE.CylinderGeometry(.7,.7,.05,22),M('#ff8b3d',{roughness:.3}),0,.43,0,g);for(const [a,b] of[[.2,.2],[-.3,.1],[.05,-.3]])mesh(new THREE.SphereGeometry(.1,8,6),ms.green,a,.47,b,g);return g}
// ================= GATE
export function gate(){const S=outdoor(),s=S.s;ground(s,'#f3e0b8');const W=mp(PX.stucco,'#ffe07a');B(s,W,80,20,2,0,10,-1,12);B(s,ms.white,80,1.1,2.8,0,20.2,-1);for(let i=-9;i<10;i++)B(s,W,2,1.8,2,i*4,21.4,-1,12);B(s,ms.white,80,1.4,2.4,0,.7,-1);
 const t=tex(128,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#d8433b';x.lineWidth=26;x.strokeStyle='#d8433b';for(let i=-2;i<4;i++){x.beginPath();x.moveTo(-10,i*64+70);x.lineTo(w+10,i*64-10);x.stroke()}});const b=new THREE.Group();const m=mp(t);B(b,m,.3,8,3.4,-2,4,0,3);B(b,m,.3,8,3.4,2,4,0,3);B(b,m,4,8,.3,0,4,-1.6,3);B(b,ms.dark,3.6,7.6,.1,0,4,-1.4);const r=mesh(new THREE.ConeGeometry(3.6,2.6,4).rotateY(Math.PI/4),M('#d8433b'),0,9.2,0,b);mesh(new THREE.SphereGeometry(.35,10,8),ms.gold,0,10.7,0,b);b.position.set(8.6,0,2.3);b.traverse(q=>{q.castShadow=false});s.add(b);S.box=b;
 for(const x of[-13,-25,20])win(s,x,13,.1,0,ms.white,2.6,4,false);pot(s,-7.5,2.4,1,2);for(let i=0;i<3;i++)cloud(s,-60+i*60,75,-180,3,i+5);return S}
// ================= indoor helper
function indoor(wc,fc,wt,ft,o={}){const s=new THREE.Scene();s.background=C3(o.bg||'#2a1a30');const L=new Lights(s);const S={s,L,D:o.d||[-.7,.45,.8]};L.h.color.set(o.he||'#ffe8cf');L.h.groundColor.set(o.hg||'#a07a5c');L.h.intensity=o.hi||1.5;L.d.color.set(o.sun||'#ffe0b0');L.d.intensity=o.si||2.4;L.f.intensity=.4;
 const q=ft.clone();q.repeat.set(10,10);q.needsUpdate=true;mesh(new THREE.PlaneGeometry(80,80).rotateX(-Math.PI/2),M(fc,{map:q}),0,0,0,s).castShadow=false;B(s,mp(wt,wc),80,26,2,0,13,-1,8);S.aim=(p,z)=>L.aim(new THREE.Vector3(...p),z,S.D);S.mood=()=>S;return S}
// ================= LIVING ROOM
export function living(){const S=indoor('#ffb3a0','#d9a071',PX.paper,PX.wood,{d:[-.8,.5,.95],hi:1.35,he:'#ffe3d0'}),s=S.s;B(s,ms.white,80,1,.5,0,.5,.1);
 const a=new THREE.Group(),m=M('#2f8f86');B(a,m,4.6,1.7,4,0,1,0,0,.3);B(a,m,1.1,5.6,4,-2.1,3.4,0,0,.35);for(const q of[-1,1])B(a,m,4.4,2.2,.9,0,1.55,q*2,0,.3);a.traverse(q=>{q.castShadow=false});s.add(a);S.arm=a;
 const l=new THREE.Group();mesh(new THREE.CylinderGeometry(.12,.12,8,8),ms.gold,0,4,0,l);mesh(new THREE.CylinderGeometry(1,1.2,.3,20),ms.gold,0,.15,0,l);mesh(new THREE.CylinderGeometry(.8,1.7,1.8,24,1,true),new THREE.MeshStandardMaterial({color:'#ffdf8f',emissive:'#ffc24d',emissiveIntensity:.9,side:THREE.DoubleSide}),0,8.4,0,l);l.traverse(q=>{q.castShadow=false});s.add(l);S.lamp=l;l.position.set(-7.6,0,2);
 const rug=mesh(new THREE.CylinderGeometry(8,8,.06,48),M('#f4e3c4'),0,.03,7,s);mesh(new THREE.CylinderGeometry(7,7,.08,48),M('#c94f6d'),0,.03,7,s);
 const fr=(x,y,w,h,c)=>{B(s,ms.gold,w+.5,h+.5,.25,x,y,.1,0,.06);B(s,M(c),w,h,.3,x,y,.12)};fr(-4.5,16.5,3.4,4,'#8fd0c8');fr(11,16,4,3,'#ffd98a');return S}
// ================= SCHOOL
export function school(){const S=indoor('#7fd3e0','#f5ead2',PX.stucco,PX.tile,{d:[.75,.45,.8],hi:1.6,he:'#f2f4ff',hg:'#cbb79a',sun:'#fff0cc',si:2.5}),s=S.s;B(s,M('#ff9a5c'),80,.8,.4,0,.4,.1);
 S.nod=board(s,signT(512,600,'#fff6e6','#d92f3c',['NO','DANCING']),4.6,5.4,-9.6,8.2,.15);
 // desks
 S.desks=new THREE.Group();s.add(S.desks);for(const [x,z] of[[-8,11],[8,12],[-7.5,18],[8,19]]){const g=new THREE.Group();B(g,M('#ffcf5a'),4,.3,2.6,0,2.7,0,0,.06);for(const a of[-1,1])for(const b of[-1,1])B(g,ms.dark,.2,2.6,.2,a*1.7,1.3,b*1);g.position.set(x,0,z);S.desks.add(g)}
 // tally board
 S.tc=document.createElement('canvas');S.tc.width=640;S.tc.height=640;S.tt=new THREE.CanvasTexture(S.tc);S.tt.colorSpace=THREE.SRGBColorSpace;S.tb=board(s,S.tt,8.8,8.8,24,11,.15,{e:.25});S.tn=-1;
 S.tally=n=>{if(S.tn===n)return;S.tn=n;const x=S.tc.getContext('2d');x.fillStyle='#24504a';x.fillRect(0,0,640,640);x.fillStyle='#fff';x.textAlign='center';x.font='900 84px Poppins,sans-serif';x.fillText('ZIGGY',320,96);x.strokeStyle='#ffe08a';x.lineCap='round';x.lineWidth=9;for(let i=0;i<Math.min(41,Math.floor(n));i++){const g=Math.floor(i/5),c=g%3,r=Math.floor(g/3),X=78+c*180,Y=136+r*84,j=i%5;x.beginPath();if(j<4){x.moveTo(X+j*28,Y);x.lineTo(X+j*28+3,Y+58)}else{x.moveTo(X-16,Y+48);x.lineTo(X+102,Y+8)}x.stroke()}x.fillStyle='#ff8f8f';x.font='900 150px Poppins,sans-serif';x.fillText(Math.floor(n),320,612);S.tt.needsUpdate=true};S.tally(41);return S}
// ================= RULES LANE
export function rules(){const S=outdoor(),s=S.s;ground(s,'#f0dccb');const W=mp(PX.stucco,'#ff9d7e');B(s,W,140,34,2,0,17,-1,12);B(s,ms.white,140,1.1,2.8,0,34.4,-1);
 const TX=['NO RUNNING','NO SINGING','NO JUMPING','NO KITES','NO NOISE','NO GIGGLES','NO PUDDLES','NO NAPS','NO FUN','NO BIKES','NO HUMMING','NO SNACKS','NO SPLASHING','NO WHISTLING'];const bg=['#fff6e6','#fff6e6','#ffe58a','#dff3ff'];const t=TX.map((q,i)=>signT(384,256,bg[i%4],i%3?'#d92f3c':'#2b3a67',q.split(' ')));srand(44);S.signs=new THREE.Group();s.add(S.signs);const fg=new THREE.PlaneGeometry(4,2.7),fm=t.map(q=>new THREE.MeshStandardMaterial({map:q,roughness:.7}));let k=0;
 for(let r=0;r<9;r++)for(let c=-9;c<10;c++){if(r<4&&Math.abs(c)<1)continue;const g=new THREE.Group();const i=(c*3+r*5+140)%14;B(g,ms.wood,4.25,2.95,.2,0,0,0);const f=mesh(fg,fm[i],0,0,.12,g);f.castShadow=false;g.position.set(c*4.7+rr(-.2,.2),2.8+r*3.4+rr(-.2,.2),.12);g.rotation.z=rr(-.06,.06);S.signs.add(g);k++}
 S.nod=board(s,signT(512,384,'#ffffff','#d92f3c',['NO','DANCING']),5.6,4.2,0,10.2,.3);
 S.one=board(s,signT(640,480,'#fff6c9','#e0367e',['RULE 1:','DANCE!'],{bd:'#f5a623'}),9,6.8,0,10.6,.3,{e:.25});S.one.visible=false;pot(s,-9,4,1,3);pot(s,9,4,1,0);return S}
// ================= PLAZA
export function plaza(){const S=outdoor(),s=S.s;ground(s,'#fff',PX.cob,9,130,62,16);const W=mp(PX.stucco,'#fffaf2');
 S.wall=B(s,W,50,20,14,0,10,-7,12);B(s,ms.blue,51,1,15,0,20.4,-7);
 // tower + clock
 B(s,W,11,48,10,6,24,-10,12);B(s,ms.blue,12.4,1,11.4,6,48,-10);mesh(new THREE.SphereGeometry(5,28,16,0,7,0,1.6),ms.blue,6,48.3,-10,s);mesh(new THREE.SphereGeometry(.7,12,8),ms.gold,6,54,-10,s);
 const ck=new THREE.Group();mesh(new THREE.CylinderGeometry(4.9,4.9,.5,40).rotateX(Math.PI/2),ms.gold,0,0,0,ck);const ct=tex(512,512,(x)=>{x.fillStyle='#fffdf5';x.fillRect(0,0,512,512);x.fillStyle='#2b3a67';x.textAlign='center';x.textBaseline='middle';x.font='900 66px Poppins,sans-serif';for(let i=1;i<=12;i++){const a=i*Math.PI/6;x.fillText(i,256+Math.sin(a)*195,262-Math.cos(a)*195)}},false);mesh(new THREE.CircleGeometry(4.4,40),new THREE.MeshStandardMaterial({map:ct,emissive:'#fff',emissiveMap:ct,emissiveIntensity:.25}),0,0,.27,ck);
 S.hh=new THREE.Group();B(S.hh,M('#2b3a67'),.5,2.5,.15,0,1,.45,0,.05);S.mh=new THREE.Group();B(S.mh,M('#e0367e'),.32,3.6,.15,0,1.5,.6,0,.05);ck.add(S.hh,S.mh);mesh(new THREE.CylinderGeometry(.4,.4,.5,16).rotateX(Math.PI/2),ms.gold,0,0,.6,ck);ck.position.set(6,34,-4.7);s.add(ck);S.clock=h=>{S.hh.rotation.z=-h/12*Math.PI*2;S.mh.rotation.z=-h*Math.PI*2};
 // hall door, sign
 door(s,-17,.15,0,M('#e0367e'));S.hall=board(s,signT(768,220,'#e0367e','#fff3c4',['DANCE HALL'],{bd:'#ffd35a'}),11,3.1,-17,11.6,.3,{e:.3});S.bd=new THREE.Group();for(const [y,r] of[[2.4,.3],[4.4,-.25],[6.2,.15]]){const q=B(S.bd,ms.wood,5.6,.8,.25,-17,y,.75,6);q.rotation.z=r}board(S.bd,signT(384,200,'#fff6e6','#d92f3c',['CLOSED']),3.4,1.7,-17,4.6,1.1);s.add(S.bd);
 bush(s,20,20.5,.6,5.5,7,9);bush(s,-5,20.8,.4,4,2.4,12);
 for(let i=0;i<4;i++){house(s,-34,4+i*13,Math.PI/2,11,17+((i*7)%3)*5,10,i+1);house(s,34,4+i*13,-Math.PI/2,11,19+((i*5)%3)*5,10,i+2).traverse(q=>{q.castShadow=false})}
 for(let i=0;i<7;i++){house(s,-66+i*22,-32-(i%2)*8,0,15,26+((i*5)%4)*6,12,i,{plain:1})}
 // balustrade + sea
 const L=[];for(let x=-28;x<=28;x+=1.6)L.push(nonIdx(new THREE.CylinderGeometry(.28,.38,2.4,8)).translate(x,1.2,44));mesh(mergeGeometries(L),ms.white,0,0,0,s);B(s,ms.white,60,.5,1.2,0,2.6,44);B(s,ms.white,60,.4,1.2,0,.2,44);
 S.seaM=new THREE.MeshStandardMaterial({color:'#2aa5d8',roughness:.25,metalness:.1,map:tex(512,512,(x,w,h)=>{x.fillStyle='#dfeef5';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.strokeStyle=i%3?'rgba(255,255,255,.55)':'rgba(120,160,190,.35)';x.lineWidth=rr(1,3);const a=R()*w,b=R()*h;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+20,b-5,a+rr(30,60),b);x.stroke()}})});S.seaM.map.repeat.set(60,60);
 const sea=mesh(new THREE.PlaneGeometry(4000,2200).rotateX(-Math.PI/2),S.seaM,0,-8,1146,s);sea.castShadow=false;
 const ip=mesh(new THREE.PlaneGeometry(4000,1200).rotateX(-Math.PI/2),M('#d8c9a0'),0,-.6,-580,s);ip.castShadow=false;
 const hl=M('#7fae8a');for(const [x,z,r,h] of[[-260,620,150,.35],[330,760,200,.3]]){const q=mesh(new THREE.SphereGeometry(r,26,12),hl,x,-10,z,s);q.scale.y=h;q.castShadow=false}
 S.boat=new THREE.Group();B(S.boat,M('#e8743b'),3,1.6,9,0,0,0,0,.5);mesh(new THREE.CylinderGeometry(.12,.12,10,6),ms.white,0,5,0,S.boat);const sl=new THREE.Shape([new THREE.Vector2(0,1),new THREE.Vector2(5,1),new THREE.Vector2(0,10)]);mesh(new THREE.ShapeGeometry(sl),M('#fff',{side:THREE.DoubleSide}),.2,0,0,S.boat);S.boat.position.set(-26,-7.5,150);s.add(S.boat);
 pot(s,-25,3,1.1,1);pot(s,24,3,1.2,0);S.pf=[pot(s,-15,42,1.1,0),pot(s,15,42,1.1,3)];
 // string lights
 S.str=new THREE.Group();const BL=[];const bg=new THREE.SphereGeometry(.2,8,6);for(let k=0;k<5;k++){const x0=-24+k*12,x1=x0*.55+(k%2?6:-6);for(let i=0;i<=12;i++){const q=i/12;BL.push(nonIdx(bg).translate(lerp(x0,x1,q),lerp(19.5,17,q)-Math.sin(q*Math.PI)*3.4,lerp(.6,32,q)))}}const bm=mesh(mergeGeometries(BL),ms.bulb,0,0,0,S.str);bm.castShadow=false;s.add(S.str);S.str.visible=false;
 const cl=[];for(let i=0;i<5;i++)cl.push(cloud(s,-150+i*75,120+((i*3)%3)*25,-320,4.2,i+1));for(let i=0;i<4;i++)cl.push(cloud(s,-210+i*140,70+i*16,560,5,i+7));S.cl=cl;S.clock(12);return S}
