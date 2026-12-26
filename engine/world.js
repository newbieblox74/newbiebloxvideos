import {THREE,RoundedBoxGeometry,mergeGeometries,srand,R,rr,lerp,clamp,ss,back,cv,tex,speck,shade,M,boxG,mesh,B,nonIdx,T,face,hair,Char} from './lib.js';
export const H=8;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const mk=(c,t,o={})=>M(c,{map:t,...o});
export const mats={trim:M('#fbf7ee'),glass:new THREE.MeshStandardMaterial({color:'#8fd0f2',roughness:.15,metalness:.1,emissive:'#2a6a92',emissiveIntensity:.25}),dark:M('#2b2d33'),metal:M('#aeb6c2',{roughness:.35,metalness:.3}),glow:new THREE.MeshStandardMaterial({color:'#fff2c4',emissive:'#ffd98a',emissiveIntensity:.3}),wood:mk('#fff',T.wood),puff:new THREE.MeshStandardMaterial({color:'#fff',roughness:1,emissive:'#fff',emissiveIntensity:.15})};
const at=(g,x,y,z,ry=0)=>{g=nonIdx(g);if(ry)g.rotateY(ry);g.translate(x,y,z);return g};
const strip=g=>{for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);return g};
const MG=a=>mergeGeometries(a.map(g=>strip(nonIdx(g))));
function windowParts(w,h){return {frame:[[w+.5,.3,.35,0,h/2+.1,.1],[w+.7,.35,.6,0,-h/2-.12,.18],[.3,h+.2,.35,-w/2-.05,0,.1],[.3,h+.2,.35,w/2+.05,0,.1],[.16,h,.22,0,0,.12],[w,.16,.22,0,0,.12]],glass:[[w,h,.1,0,0,.04]]}}
function addWin(F,G,w,h,x,y,z,ry){const P=windowParts(w,h);const c=Math.cos(ry),s=Math.sin(ry);for(const [k,L] of [['frame',F],['glass',G]])for(const [a,b,d,px,py,pz] of P[k]){const g=nonIdx(boxG(a,b,d));g.translate(px,py,pz);g.rotateY(ry);g.translate(x,y,z);L.push(g)}}
export class House{
 constructor(scene,o){const {x=0,z=0,ry=0,w=14,d=12,floors=2,max=floors+2,col='#e9c46a',roof='#b5423a',door='#3b6ea5',shut='#3b6ea5',tower=false,sky=false,tx=T.siding}=o;Object.assign(this,{w,d,max,tower,floors,sky});
  const g=this.g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
  const fr=[],gl=[],sh=[];
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])fr.push(at(boxG(.7,H,.7),a*(w/2-.1),H/2,b*(d/2-.1)));
  fr.push(at(boxG(w+.7,.55,d+.7),0,H-.27,0));
  const FG=[],FF=[...fr];
  if(sky){for(let i=-1;i<=1;i++){addWin(fr,gl,w/3.7,H*.72,i*w/3.2,H*.48,d/2,0);}for(const s of[-1,1])for(let i=-1;i<=1;i++)addWin(fr,gl,d/3.7,H*.72,s*w/2,H*.48,i*d/3.2,s*Math.PI/2)}
  else{for(const s of[-1,1]){addWin(fr,gl,2.9,3.7,s*w*.24,H*.5,d/2,0);for(const q of[-1,1])sh.push(at(boxG(.95,3.9,.2),s*w*.24+q*2.2,H*.5,d/2+.12));addWin(fr,gl,2.9,3.7,s*w/2,H*.5,0,s*Math.PI/2)}}
  const body=boxG(w,H,d,8);body.translate(0,H/2,0);
  const sideM=this.sideM=mk('#ffffff',tx),shM=M(shut);this.sideM=sideM;
  const inst=(geo,m)=>{const I=new THREE.InstancedMesh(geo,m,max);I.castShadow=I.receiveShadow=true;I.frustumCulled=false;g.add(I);return I};
  this.I=[inst(strip(nonIdx(body)),sideM),inst(MG(fr),mats.trim),inst(MG(gl),mats.glass)];if(sh.length)this.I.push(inst(MG(sh),shM));
  const pal=o.pal||[col];for(let i=0;i<max;i++)this.I[0].setColorAt(i,new THREE.Color(pal[(i*7+(i>>2))%pal.length]));
  // ground floor
  const gb=mesh(body,mk(pal[0],tx),0,0,0,g);
  const G2=[];addWin(FF,G2,2.4,3.4,-w*.32,4.2,d/2,0);addWin(FF,G2,2.4,3.4,w*.32,4.2,d/2,0);for(const s of[-1,1])addWin(FF,G2,2.9,3.7,s*w/2,4,0,s*Math.PI/2);
  FF.push(at(boxG(.45,6,.5),-1.9,3,d/2+.1),at(boxG(.45,6,.5),1.9,3,d/2+.1),at(boxG(4.6,.5,.7),0,6.1,d/2+.15));
  mesh(MG(FF),mats.trim,0,0,0,g);mesh(MG(G2),mats.glass,0,0,0,g);
  this.door=B(g,M(door),3.4,5.9,.3,0,2.95,d/2+.08,0,.05);for(const [a,b] of[[-.75,4.3],[.75,4.3],[-.75,1.8],[.75,1.8]])B(g,M(shade(door,-.08)),1.1,1.9,.12,a,b,d/2+.24,0,.04);mesh(new THREE.SphereGeometry(.17,10,8),M('#ffd35a',{metalness:.5,roughness:.3}),1.25,2.9,d/2+.36,g);
  B(g,mk('#fff',T.concrete),5,.5,2.6,0,.25,d/2+1.3,6);
  // number plate
  this.pc=document.createElement('canvas');this.pc.width=512;this.pc.height=256;this.pt=new THREE.CanvasTexture(this.pc);this.pt.colorSpace=THREE.SRGBColorSpace;
  this.plate=new THREE.Group();this.plate.position.set(0,7.75,d/2+.55);g.add(this.plate);B(this.plate,M('#22304a'),5.4,2.9,.35,0,0,-.05,0,.12);const pf=this.pf=mesh(new THREE.PlaneGeometry(5.05,2.55),new THREE.MeshStandardMaterial({map:this.pt,roughness:.5,emissive:'#fff',emissiveMap:this.pt,emissiveIntensity:.28}),0,0,.14,this.plate);pf.castShadow=false;
  // roof
  const r=this.roof=new THREE.Group();g.add(r);
  if(sky){B(r,mats.trim,w+1,1.2,d+1,0,.6,0);B(r,mats.metal,.4,14,.4,0,7,0);B(r,M('#e63946'),4.5,2.6,.15,2.3,12.4,0)}
  else{const rh=o.rh||5.2,ov=1.3,L=Math.hypot(w/2+ov,rh*(1+ov/(w/2))),an=Math.atan2(rh,w/2),rm=mk(roof,T.roof);
   for(const s of[-1,1]){const q=B(r,rm,L,.5,d+2.4,s*(w/4+ov/2-.0),rh/2-ov*rh/w+.22,0,5);q.rotation.z=-s*an}
   const tri=new THREE.Shape([new THREE.Vector2(-w/2,0),new THREE.Vector2(w/2,0),new THREE.Vector2(0,rh)]);const tg=new THREE.ExtrudeGeometry(tri,{depth:d-.2,bevelEnabled:false});tg.translate(0,0,-(d-.2)/2);{const u=tg.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/8,u.getY(i)/8)}mesh(tg,mk(pal[0],tx),0,0,0,r);
   mesh(new THREE.CylinderGeometry(.95,.95,.3,20).rotateX(Math.PI/2),mats.trim,0,rh*.42,d/2,r);mesh(new THREE.CylinderGeometry(.72,.72,.34,20).rotateX(Math.PI/2),mats.glass,0,rh*.42,d/2+.03,r);
   B(r,mk('#b06a52',T.brick),1.8,4.2,1.8,w*.27,rh*.72,-d*.2,4);B(r,mats.trim,2.2,.4,2.2,w*.27,rh*.72+2.2,-d*.2)}
  this.set(floors)}
 jx(i){return this.tower?Math.sin(i*1.7)*.55+Math.sin(i*.21)*2.2-Math.sin(.21)*0:0}
 jr(i){return this.tower?Math.sin(i*2.3)*.05:0}
 set(n,add=0,num=n){const o=new THREE.Object3D();const c=Math.min(this.max,n+(add>0?1:0));for(let i=0;i<this.max;i++){o.position.set(i?this.jx(i):0,i*H,this.tower&&i?Math.cos(i*1.3)*.4:0);o.rotation.set(0,this.jr(i),0);const s=i<1?0:i<n?1:(i==n&&add>0?add:0);const w=i==n&&add>0?1+(1-Math.min(1,add))*.12:1;o.scale.set(s?w:0,s,s?w:0);o.updateMatrix();for(const I of this.I)I.setMatrixAt(i,o.matrix)}for(const I of this.I){I.count=Math.max(1,c);I.instanceMatrix.needsUpdate=true}
  this.top=(n+add)*H;this.roof.position.set(n+add>1.01?this.jx(n+(add>0?0:-1)):0,this.top,0);this.num(num);return this}
 num(n){if(this._n===n)return;this._n=n;const x=this.pc.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,512,256);x.strokeStyle='#d7263d';x.lineWidth=14;x.strokeRect(13,13,486,230);x.fillStyle='#d7263d';x.textAlign='center';x.textBaseline='middle';x.font='900 168px "Poppins","Liberation Sans"';x.fillText(n,256,112);x.fillStyle='#22304a';x.font='800 42px "Poppins","Liberation Sans"';x.fillText(n==1?'FLOOR':'FLOORS',256,212);this.pt.needsUpdate=true}
}
// foliage
function blob(r,s){srand(s);const g=new THREE.IcosahedronGeometry(r,3);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=1+.1*Math.sin(x*2.1/r*2+s)*Math.sin(y*2.3/r*2+s*2)+.07*Math.sin(z*5/r+s);p.setXYZ(i,x*k,y*k*.88,z*k)}g.computeVertexNormals();return g}
const leafM=[['#6cc244'],['#58ad3a'],['#86cf4f'],['#f29bb4']].map(c=>mk(c[0],T.leaf,{roughness:.9})),bark=mk('#8a5a38',T.wood);
const trees=[1,2,3].map(s=>{srand(s*31);const L=[];const n=5;for(let i=0;i<n;i++){const a=i/n*6.28;L.push(blob(rr(2.6,3.5),s*9+i).toNonIndexed().translate(Math.cos(a)*2.4,9+rr(-1,1.4),Math.sin(a)*2.4))}L.push(blob(3.4,s*5).toNonIndexed().translate(0,11.8,0));return MG(L)});
export function tree(p,x,z,s=1,k=0,c=0){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.6,1,8,9),bark,0,4,0,g);mesh(trees[k%3],leafM[c%4],0,0,0,g);g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=x*3.1+z;p.add(g);return g}
export function cloud(p,x,y,z,s=1,sd=1){srand(sd*77);const L=[];for(let i=0;i<7;i++)L.push(nonIdx(new THREE.SphereGeometry(rr(3,6),14,10)).scale(1.2,.72,1).translate((i-3)*4.2+rr(-1,1),rr(-1,2.4),rr(-3,3)));const m=mesh(MG(L),cloudM,x,y,z,p);m.scale.setScalar(s);m.castShadow=false;m.receiveShadow=false;return m}
export const cloudM=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,emissive:'#cfe4ff',emissiveIntensity:.42,fog:false});
export function car(p,x,z,ry,c){const g=new THREE.Group();B(g,M(c,{roughness:.35}),5,1.7,10.5,0,1.7,0,0,.4);B(g,M(c,{roughness:.35}),4.5,1.6,5.4,0,3.2,-.4,0,.35);B(g,mats.glass,4.56,1.1,4.4,0,3.2,-.4);B(g,mats.glass,4,1.1,5.5,0,3.2,-.4);for(const a of[-1,1])for(const b of[-1,1]){const w=mesh(new THREE.CylinderGeometry(1.05,1.05,.8,18).rotateZ(Math.PI/2),mats.dark,a*2.2,1.05,b*3.2,g);mesh(new THREE.CylinderGeometry(.55,.55,.84,14).rotateZ(Math.PI/2),mats.metal,a*2.22,1.05,b*3.2,g);B(g,b>0?mats.glow:M('#d7263d'),1,.6,.2,a*1.6,1.9,b*5.25)}g.position.set(x,0,z);g.rotation.y=ry;p.add(g);return g}
const lamps=[];
function lamp(p,x,z,s){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.2,.3,13,10),mats.dark,0,6.5,0,g);B(g,mats.dark,3.4,.25,.3,s*1.6,13,0);B(g,mats.dark,1.7,.35,1,s*3,12.9,0);B(g,mats.glow,1.4,.2,.8,s*3,12.65,0);g.position.set(x,0,z);p.add(g);lamps.push(g)}
function fence(p,x,z0,z1){const L=[];for(let z=z0;z<=z1;z+=1.3){L.push(at(boxG(.22,2.7,.75),x,1.35,z));L.push(at(new THREE.ConeGeometry(.53,.5,4),x,2.95,z,Math.PI/4).scale(1,1,1))}L.push(at(boxG(.2,.3,z1-z0+.8),x+.18,.9,(z0+z1)/2),at(boxG(.2,.3,z1-z0+.8),x+.18,2,(z0+z1)/2));mesh(MG(L),mats.trim,0,0,0,p)}
function flowers(p,x0,x1,z0,z1,n,sd){srand(sd);for(const c of['#ff6b8b','#ffd23f','#ffffff','#b28dff']){const L=[],S=[];for(let i=0;i<n;i++){const x=rr(x0,x1),z=rr(z0,z1),h=rr(.5,1);L.push(at(new THREE.SphereGeometry(.24,7,5).scale(1,.6,1),x,h,z));S.push(at(boxG(.07,h,.07),x,h/2,z))}mesh(MG(L),M(c),0,0,0,p);mesh(MG(S),leafM[1],0,0,0,p)}}
export function skyMesh(){const day=tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1467d6');g.addColorStop(.3,'#2f8bee');g.addColorStop(.47,'#8fcdfb');g.addColorStop(.5,'#d3edff');g.addColorStop(1,'#d3edff');x.fillStyle=g;x.fillRect(0,0,w,h)},false);
 const night=tex(2048,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#070b2a');g.addColorStop(.35,'#121b55');g.addColorStop(.5,'#3d3f8f');g.addColorStop(1,'#2a2c66');x.fillStyle=g;x.fillRect(0,0,w,h);srand(5);for(let i=0;i<900;i++){x.globalAlpha=rr(.35,1);x.fillStyle='#fff';x.beginPath();x.arc(R()*w,R()*h*.5,rr(.6,2),0,7);x.fill()}x.globalAlpha=1},false);
 const m=new THREE.Mesh(new THREE.SphereGeometry(2600,40,24),new THREE.MeshBasicMaterial({map:day,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false}));m.renderOrder=-10;m.day=day;m.night=night;return m}
export class Lights{constructor(scene){this.s=scene;this.h=new THREE.HemisphereLight('#cfe6ff','#7a9a55',1.35);this.d=new THREE.DirectionalLight('#fff1d2',3.1);this.d.castShadow=true;this.d.shadow.mapSize.set(2048,2048);this.d.shadow.bias=-.0004;this.d.shadow.normalBias=.06;this.d.shadow.radius=3;this.f=new THREE.DirectionalLight('#9fc6ff',.5);scene.add(this.h,this.d,this.d.target,this.f,this.f.target);this.dir=V(.55,.85,.62)}
 aim(p,size=40,dir){if(dir)this.dir.set(...dir);else this.dir.set(.4,.85,.75);const c=this.d.shadow.camera;c.left=c.bottom=-size;c.right=c.top=size;c.near=1;c.far=size*8;c.updateProjectionMatrix();this.d.target.position.copy(p);this.d.position.copy(p).addScaledVector(this.dir.clone().normalize(),size*1.25);}
 fill(cam){const a=new THREE.Vector3();cam.getWorldDirection(a);this.f.target.position.copy(cam.position).addScaledVector(a,10);this.f.position.copy(cam.position);this.f.position.y+=2}}
// ---------- STREET
export function street(){const s=new THREE.Scene();s.fog=new THREE.Fog('#c4e4fb',180,900);const sky=skyMesh();s.add(sky);const L=new Lights(s);
 const gt=T.grass.clone();gt.repeat.set(150,150);gt.needsUpdate=true;const gr=mesh(new THREE.PlaneGeometry(2400,2400).rotateX(-Math.PI/2),M('#fff',{map:gt,roughness:.95}),0,0,0,s);gr.castShadow=false;
 const flat=(w,d,m,x,z,y,tile)=>{const o=B(s,m,w,.3,d,x,y,z,tile);o.castShadow=false;return o};
 flat(20,330,mk('#fff',T.asphalt),0,155,-.04,16);mesh(new THREE.CylinderGeometry(17,17,.3,40),mk('#fff',T.asphalt),0,-.035,0,s).castShadow=false;
 for(const a of[-1,1])flat(5,310,mk('#fff',T.concrete),a*12.6,170,.1,5);
 for(let z=22;z<310;z+=11)flat(.7,5,M('#ffd23f'),0,z,-.02);
 for(let i=-4;i<=4;i++)flat(1.3,7,M('#fff'),i*2.15,62,-.015);
 flat(5,8,mk('#fff',T.concrete),0,-19.5,.08,5);
 const hs={};const pal=['#f2b45c','#7fc6e8','#f08a7c','#a9d86e','#c9a4ea','#f7d774','#7fd6b5','#f3a6c4','#e8dcc2'];const roofs=['#b5423a','#4a5d8f','#7a4a32','#3f7a63','#c9682f'];
 const FL=[[4,2],[3,14],[60,1],[3,26],[6,30],[7,38],[30,11],[5,22]];srand(3);
 FL.forEach((f,i)=>f.forEach((n,j)=>{const z=34+i*21,x=j?27:-27,mayor=i==2&&j==0;const h=new House(s,{x,z,ry:j?-Math.PI/2:Math.PI/2,floors:n,max:n+2,w:mayor?16:13+((i+j)%3),d:12,col:mayor?'#3f74b5':pal[(i*2+j*5)%9],roof:roofs[(i+j*2)%5],door:['#d7263d','#2f6fb0','#2f8f5b','#7a4a9e','#e08a1e'][(i*3+j)%5],shut:['#2f6fb0','#8f3b3b','#2f8f5b','#5a4a8e'][(i+j)%4],sky:mayor,tx:(i+j)%3==1?T.brick:T.siding});hs[`${j?'R':'L'}${i}`]=h}));
 // background skyline
 srand(12);for(let i=0;i<26;i++){const a=rr(-1,1)*1.5,r=rr(150,330),x=Math.sin(a)*r,z=60-Math.cos(a)*r;if(Math.abs(x)<34)continue;new House(s,{x,z,ry:rr(-.4,.4),floors:Math.floor(rr(3,34)),w:rr(13,17),col:pal[i%9],roof:roofs[i%5]})}
 const hero=new House(s,{x:0,z:-31,w:16,d:14,floors:97,max:103,tower:true,pal:['#f7c873','#ef9f6a','#f4dfae','#e8b89a','#c9d98f','#9fcfd8'],roof:'#c0392b',door:'#2a8f86',shut:'#2a8f86',rh:6});hs.hero=hero;
 for(let i=0;i<8;i++){for(const a of[-1,1]){tree(s,a*21,44.5+i*21,rr(.75,.95),i+a+1,(i*2+a+1)%7==0?3:i);lamp(s,a*10.8,36+i*42,-a);if(i<7){fence(s,a*17,36+i*21-6,36+i*21-3.2);fence(s,a*17,36+i*21+2,36+i*21+7)}}}
 for(const [x,z,k] of [[-24,-20,0],[25,-24,1],[-32,-42,2],[34,-46,0],[-46,-12,1],[48,-8,2],[-60,-60,1],[62,-66,0],[-20,8,2],[22,10,1]])tree(s,x,z,rr(.9,1.35),k,k==2?3:k);
 for(const a of[-1,1]){for(let i=0;i<4;i++){const b=mesh(blob(1.5,i+4),leafM[1],a*(4.6+i*1.5),1,-22.6,s);b.scale.set(1,.85,.9)}flowers(s,a>0?4:-9.5,a>0?9.5:-4,-21,-19.5,7,a+5)}
 // mailbox
 const mb=new THREE.Group();B(mb,mats.wood,.4,3.2,.4,0,1.6,0);const bx=mesh(new THREE.CapsuleGeometry(.7,1.2,6,14).rotateX(Math.PI/2),M('#d7263d'),0,3.6,0,mb);mb.position.set(6,0,-13.5);s.add(mb);
 car(s,-7.4,92,0,'#e63946');car(s,7.4,128,Math.PI,'#3a86ff');car(s,7.4,52,Math.PI,'#ffbe0b');
 const hill=mk('#7cc258',T.grass);for(const [x,z,r,h] of [[-420,-520,300,.5],[330,-600,340,.55],[-60,-760,380,.6],[700,-300,300,.5],[-760,-150,320,.55],[620,420,300,.4],[-640,460,300,.45]]){const m=mesh(new THREE.SphereGeometry(r,28,14),hill,x,-r*h*.35,z,s);m.scale.y=h;m.castShadow=false}
 const clouds=[];srand(8);[[-90,210,-220,4],[130,260,-260,5],[30,330,-420,6],[-210,170,-330,5],[240,180,-200,4],[-150,300,60,4],[160,320,120,5],[0,150,-480,5]].forEach((c,i)=>clouds.push(cloud(s,...c,i+1)));
 // cloud deck for high shots
 const deck=new THREE.Group();s.add(deck);srand(21);for(let i=0;i<34;i++){const a=rr(0,6.28),r=rr(16,150);cloud(deck,Math.cos(a)*r,rr(-4,3),Math.sin(a)*r,rr(.7,1.6),i+30)}deck.visible=false;
 const moon=mesh(new THREE.SphereGeometry(70,30,20),new THREE.MeshBasicMaterial({color:'#fff6d8',fog:false,toneMapped:false}),-420,1180,-1200,s);moon.castShadow=false;moon.visible=false;
 const puffs=[];srand(4);for(let i=0;i<26;i++){const m=mesh(new THREE.SphereGeometry(1.6,12,9),mats.puff.clone(),0,0,0,s);m.visible=false;m.castShadow=false;m.a=i/26*6.28+rr(-.1,.1);m.k=rr(.7,1.3);puffs.push(m)}
 const time=n=>{const N=n=='night';sky.material.map=N?sky.night:sky.day;s.fog.color.set(N?'#2b2f6e':'#c4e4fb');L.h.color.set(N?'#6f86e8':'#cfe6ff');L.h.groundColor.set(N?'#2c3158':'#7a9a55');L.h.intensity=N?1.25:1.75;L.d.color.set(N?'#b9c8ff':'#fff1d2');L.d.intensity=N?1.5:3.0;L.f.color.set(N?'#b9c4ff':'#fff4e2');L.f.intensity=N?.45:.75;mats.glass.color.set(N?'#ffd27a':'#8fd0f2');mats.glass.emissive.set(N?'#ffb545':'#2a6a92');mats.glass.emissiveIntensity=N?1.15:.25;mats.glow.emissiveIntensity=N?2:.3;for(const k in hs)hs[k].pf.material.emissiveIntensity=N?.75:.3;moon.visible=N;cloudM.color.set(N?'#7480c8':'#fff');cloudM.emissive.set(N?'#2b3580':'#cfe4ff')};
 const puff=(x,y,z,q,sz=1,spread=12)=>{puffs.forEach(m=>{m.visible=q>0&&q<1;if(!m.visible)return;const r=(7.5+spread*(1-Math.pow(1-q,2.5)))*m.k;m.position.set(x+Math.cos(m.a)*r,y+q*3*m.k,z+Math.sin(m.a)*r);m.scale.setScalar(sz*m.k*(q<.3?.6+q*3:1.5*(1-(q-.3)/.7)));m.material.opacity=1})};
 return {s,L,hs,time,puff,sky,deck,clouds,lamps:v=>lamps.forEach(l=>l.visible=v)}}
// ---------- KITCHEN
export function kitchen(){const s=new THREE.Scene();s.background=new THREE.Color('#1a1330');const W=(m,w,h,d,x,y,z,t=0,r=0)=>B(s,m,w,h,d,x,y,z,t,r);
 const wall=mk('#fff',T.wall,{roughness:.9}),wd=mats.wood,wh=mats.trim,teal=M('#4aa79c'),tealD=M('#3a8a80'),top=M('#f4efe4',{roughness:.4});
 W(wd,26,.5,24,0,-.25,0,8);W(wall,26,14,.5,0,7,-9,6);W(wall,.5,14,24,-11,7,0,6);W(wall,.5,14,24,11,7,0,6);const ce=W(M('#f3e6cc'),26,.4,24,0,14,0);ce.castShadow=false;
 const wain=M('#c98f5d');W(wain,26,3.4,.3,0,1.7,-8.7);W(wain,.3,3.4,24,-10.7,1.7,0);W(wain,.3,3.4,24,10.7,1.7,0);for(const a of[[26,.35,.6,0,3.5,-8.6],[.6,.35,24,-10.6,3.5,0],[.6,.35,24,10.6,3.5,0]])W(wh,...a);
 // back wall: counter + stove + window
 W(teal,13,3.4,3,-3.6,1.7,-7.2);W(top,13.3,.35,3.3,-3.6,3.55,-7.1);for(let i=0;i<5;i++){W(tealD,2.1,2.4,.15,-8.9+i*2.6,1.8,-5.68,0,.06);mesh(new THREE.SphereGeometry(.13,8,6),mats.metal,-8.1+i*2.6,2.4,-5.55,s)}
 W(M('#f6f6f6'),4,3.7,3.2,5.2,1.85,-7.1,0,.12);W(mats.dark,3,1.7,.1,5.2,1.6,-5.48);for(const a of[-.9,.9])for(const b of[-.7,.7])mesh(new THREE.CylinderGeometry(.55,.55,.1,18),mats.dark,5.2+a,3.75,-7.1+b,s);
 const pan=new THREE.Group();mesh(new THREE.CylinderGeometry(.85,.7,.4,20),mats.dark,0,0,0,pan);W(mats.dark,.1,.1,.1,0,-5,0);B(pan,wd,.2,.2,1.7,0,.1,1.5);pan.position.set(4.3,4,-6.4);s.add(pan);
 for(const x of[-8.6,8.4])W(teal,3.8,4,1.9,x==8.4?8.6:x,10,-8,0,.08),W(tealD,3.2,3.4,.12,x==8.4?8.6:x,10,-7,0,.05);
 const winT=new THREE.MeshBasicMaterial({color:'#16205c'});const win=mesh(new THREE.PlaneGeometry(6,4.6),winT,-2.6,8.6,-8.7,s);win.castShadow=false;for(const a of[[6.6,.35,.5,-2.6,11,-8.6],[6.8,.4,.9,-2.6,6.2,-8.5],[.35,5,.5,-5.75,8.6,-8.6],[.35,5,.5,.55,8.6,-8.6],[.2,4.6,.3,-2.6,8.6,-8.6],[6,.2,.3,-2.6,8.6,-8.6]])W(wh,...a);
 const curt=tex(128,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='rgba(226,70,80,.75)';for(let i=0;i<4;i++){x.fillRect(i*32,0,16,h)}x.fillStyle='rgba(226,70,80,.5)';for(let i=0;i<4;i++)x.fillRect(0,i*32,w,16)});for(const q of[-1,1])W(mk('#fff',curt),1.7,5.4,.3,-2.6+q*2.9,8.5,-8.25,3);W(mk('#fff',curt),7.8,1.1,.4,-2.6,11.2,-8.2,3);
 // clock
 const ck=new THREE.Group();mesh(new THREE.CylinderGeometry(1.1,1.1,.25,28).rotateX(Math.PI/2),M('#d7263d'),0,0,0,ck);mesh(new THREE.CylinderGeometry(.92,.92,.28,28).rotateX(Math.PI/2),M('#fff'),0,0,0,ck);B(ck,mats.dark,.12,.65,.05,0,.28,.17);B(ck,mats.dark,.5,.1,.05,.2,0,.17);ck.position.set(3.4,9.6,-8.6);s.add(ck);
 // right wall: door + fridge; left wall: photos + shelf
 W(M('#2a8f86'),.35,8.4,4.2,10.7,4.2,-1,0,.05);for(const b of[-1,1])for(const y of[2.4,6])W(M('#227a72'),.3,2.6,1.3,10.5,y,-1+b*.95,0,.05);W(wh,.5,9,.45,10.6,4.4,1.3);W(wh,.5,9,.45,10.6,4.4,-3.3);W(wh,.5,.5,5.1,10.6,8.8,-1);mesh(new THREE.SphereGeometry(.22,10,8),M('#ffd35a',{metalness:.5,roughness:.3}),10.35,4.1,.6,s);
 W(M('#f1f3f5',{roughness:.35}),3.6,8.6,3.8,9,4.3,-6.4,0,.18);W(mats.metal,.12,2.6,.2,7.1,6,-5.2);W(M('#d3d9df'),.06,.1,3.8,7.18,4.9,-6.4);
 const draw=k=>tex(256,320,(x,w,h)=>{x.fillStyle='#fffdf5';x.fillRect(0,0,w,h);x.lineWidth=7;x.lineCap='round';if(k==0){x.fillStyle='#9ad4ff';x.fillRect(0,0,w,200);x.fillStyle='#7ccf5a';x.fillRect(0,240,w,80);for(let i=0;i<9;i++){x.fillStyle=['#f7a35c','#f4dfae','#ef8f6a'][i%3];x.fillRect(100,225-i*22,56,22)}x.fillStyle='#d7263d';x.beginPath();x.moveTo(90,28);x.lineTo(128,2);x.lineTo(166,28);x.fill()}else{x.strokeStyle='#333';for(const [a,b,c] of[[85,1,'#8a63c7'],[165,.75,'#f28322']]){x.fillStyle=c;x.fillRect(a-24*b,150,48*b,70*b);x.fillStyle='#f0c39a';x.beginPath();x.arc(a,130,24*b,0,7);x.fill();x.strokeRect(a-24*b,150,48*b,70*b)}x.fillStyle='#e63946';x.font='bold 60px sans-serif';x.fillText('\u2665',100,80)}},false);
 const pic=(k,x,y,z,ry,w=1.7,h=2.1)=>{const g=new THREE.Group();B(g,mats.wood,w+.35,h+.35,.15,0,0,0);const m=mesh(new THREE.PlaneGeometry(w,h),M('#fff',{map:draw(k)}),0,0,.1,g);g.position.set(x,y,z);g.rotation.y=ry;s.add(g)};pic(0,7.13,6.9,-7,-Math.PI/2,1.1,1.4);pic(1,-10.6,8.6,-3.2,Math.PI/2,2.2,2.8);pic(0,-10.6,8.9,.4,Math.PI/2,1.9,2.4);pic(1,10.6,7.6,4.6,-Math.PI/2,2,2.6);
 W(wd,1.6,.3,6,-10,6,2.8);for(const [z,c,h] of[[1,'#e63946',1.4],[1.9,'#3a86ff',1.7],[2.6,'#ffbe0b',1.2],[4.2,'#8a63c7',1.5]])W(M(c),.9,h,.6,-10.1,6.15+h/2,z,0,.05);
 const pl=mesh(blob(.9,3),leafM[0],-10,7.6,5.2,s);mesh(new THREE.CylinderGeometry(.5,.38,.8,14),M('#c9682f'),-10,6.5,5.2,s);
 // rug
 const rug=mesh(new THREE.CylinderGeometry(6.4,6.4,.08,48),M('#c8504f'),0,.03,-.5,s);const rug2=mesh(new THREE.CylinderGeometry(5.4,5.4,.1,48),M('#f0c987'),0,.035,-.5,s);mesh(new THREE.CylinderGeometry(4.7,4.7,.12,48),M('#c8504f'),0,.04,-.5,s);
 // table
 const tb=new THREE.Group();B(tb,wd,4.6,.35,3.8,0,2.95,0,5,.1);for(const a of[-1,1])for(const b of[-1,1])B(tb,wd,.4,2.8,.4,a*1.9,1.4,b*1.5,4);tb.position.set(0,0,-.5);s.add(tb);
 const chair=(x,z,ry)=>{const g=new THREE.Group();B(g,teal,2,.3,2,0,1.45,0,0,.08);for(const a of[-1,1])for(const b of[-1,1])B(g,teal,.28,1.4,.28,a*.8,.7,b*.8);B(g,teal,2,.45,.28,0,4.2,-.85,0,.08);B(g,teal,2,.35,.24,0,3.2,-.85,0,.06);for(const a of[-1,1])B(g,teal,.28,3,.28,a*.85,2.9,-.85);g.position.set(x,0,z);g.rotation.y=ry;s.add(g);return g};
 const c1=chair(-3.2,-.5,Math.PI/2),c2=chair(3.4,-.5,-Math.PI/2);
 // lamp
 mesh(new THREE.CylinderGeometry(.06,.06,3.4,6),mats.dark,0,12.4,-.5,s);const sh=mesh(new THREE.CylinderGeometry(.5,1.8,1.3,24,1,true),M('#d7263d',{side:THREE.DoubleSide}),0,10.4,-.5,s);sh.castShadow=false;const bulb=mesh(new THREE.SphereGeometry(.55,14,10),new THREE.MeshBasicMaterial({color:'#fff3c8'}),0,10.1,-.5,s);bulb.castShadow=false;
 const h=new THREE.HemisphereLight('#ffe2b8','#8a5a48',.9),sp=new THREE.SpotLight('#ffd9a0',3.6,60,1.25,.7,0);sp.position.set(0,10,-.5);sp.target.position.set(0,0,-.5);sp.castShadow=true;sp.shadow.mapSize.set(1024,1024);sp.shadow.bias=-.0006;sp.shadow.normalBias=.05;sp.shadow.radius=4;const key=new THREE.DirectionalLight('#ffd2a0',1.1);key.position.set(3,7,10);const sun=new THREE.DirectionalLight('#ffe9b8',2.6);sun.position.set(-8,16,14);sun.target.position.set(0,2,-1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:60});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;ce.castShadow=false;s.add(h,sp,sp.target,key,key.target,sun,sun.target);
 const time=n=>{const N=n=='night';s.background.set(N?'#1a1330':'#bfe3ff');winT.color.set(N?'#1b2a78':'#c9ecff');h.color.set(N?'#ffe9d2':'#fff6e4');h.groundColor.set(N?'#8a6a78':'#b58a66');h.intensity=N?1.25:1.7;sp.color.set('#ffe6c2');sp.intensity=N?2.9:0;sp.castShadow=N;key.intensity=N?1.0:.8;key.color.set(N?'#ffe4cc':'#fff');sun.intensity=N?0:2.3;sun.castShadow=!N;bulb.material.color.set(N?'#fff3c8':'#d9d2c0')};
 return {s,time,tb,c1,c2,pan,sp,h,key}}
export function plate(s,n=1){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(1,.75,.14,30),M('#fbfbfb',{roughness:.3}),0,.07,0,g);mesh(new THREE.TorusGeometry(.88,.05,8,30).rotateX(Math.PI/2),M('#3a86ff'),0,.15,0,g);srand(9*n);const L=[];for(let i=0;i<16;i++){L.push(nonIdx(new THREE.TorusGeometry(rr(.18,.42),.055,6,18)).rotateX(Math.PI/2+rr(-.5,.5)).rotateY(rr(0,6)).translate(rr(-.2,.2),.22+i*.012,rr(-.2,.2)))}mesh(MG(L),M('#f6cf66'),0,0,0,g);mesh(blob(.3,2),M('#d1382a',{roughness:.4}),0,.45,0,g).scale.y=.6;for(const [a,b] of[[.12,.1],[-.14,.02],[.02,-.15]])mesh(new THREE.SphereGeometry(.13,12,9),M('#7a4326'),a,.6,b,g);for(let i=0;i<7;i++)mesh(new THREE.SphereGeometry(.09,8,6),M('#58ad3a'),.62+rr(-.12,.12),.2,rr(-.25,.25),g);s.add(g);return g}
// ---------- BEDROOM
export function bedroom(){const s=new THREE.Scene();s.background=new THREE.Color('#0d1238');const W=(m,w,h,d,x,y,z,t=0,r=0)=>B(s,m,w,h,d,x,y,z,t,r);
 W(mats.wood,20,.4,18,0,-.2,0,8);W(mk('#fff',T.wall2,{roughness:.9}),20,14,.4,0,7,-6,5);W(mk('#fff',T.wall2,{roughness:.9}),.4,14,18,-8,7,0,5);W(mk('#fff',T.wall2,{roughness:.9}),.4,14,18,8,7,0,5);
 const wt=new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0f1a5c');g.addColorStop(1,'#4a4fb0');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff6d8';x.beginPath();x.arc(175,80,34,0,7);x.fill();srand(2);for(let i=0;i<40;i++){x.fillStyle='#fff';x.fillRect(R()*w,R()*h,2.5,2.5)}},false)});mesh(new THREE.PlaneGeometry(4.4,4.4),wt,-4.4,8.6,-5.75,s).castShadow=false;for(const a of[[5,.35,.5,-4.4,11,-5.7],[5.3,.4,.8,-4.4,6.2,-5.6],[.35,5,.5,-6.8,8.6,-5.7],[.35,5,.5,-2,8.6,-5.7],[.18,4.4,.3,-4.4,8.6,-5.7],[4.4,.18,.3,-4.4,8.6,-5.7]])W(mats.trim,...a);
 const wood=M('#a3683c');W(wood,5.4,4.6,.5,2,2.3,-5.4,0,.12);W(wood,5.4,1.2,9,2,.9,-1,0,.1);W(M('#fff'),5,.9,8.8,2,1.9,-1,0,.3);W(M('#fdfdfd'),3.4,.8,1.8,2,2.6,-4.2,0,.35);
 const q=tex(256,256,(x,w,h)=>{const c=['#e4572e','#f3a712','#f7e8c8','#4aa79c'];for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=c[(i*3+j)%4];x.fillRect(i*64,j*64,64,64);x.strokeStyle='rgba(255,255,255,.7)';x.setLineDash([7,6]);x.lineWidth=3;x.strokeRect(i*64+5,j*64+5,54,54)}});const quilt=W(mk('#fff',q),5.5,1.1,6.2,2,2.78,.5,4,.35);
 W(wood,2.2,2.6,2,-2.4,1.3,-4.6,0,.08);mesh(new THREE.CylinderGeometry(.18,.4,1.2,12),mats.metal,-2.4,3.2,-4.6,s);const ls=mesh(new THREE.CylinderGeometry(.55,.95,1.1,20,1,true),new THREE.MeshStandardMaterial({color:'#ffcf6b',emissive:'#ffb648',emissiveIntensity:1.1,side:THREE.DoubleSide}),-2.4,4.2,-4.6,s);
 for(const [x,y,c] of[[4.6,9.4,'#ffbe0b'],[6.4,8,'#ff6b8b']]){W(M(c),1.7,2.1,.1,x,y,-5.7);W(M('#fff'),1.3,1.6,.12,x,y,-5.68)}
 const h=new THREE.HemisphereLight('#7f93ff','#3a2f55',1.0),d=new THREE.DirectionalLight('#a9baff',1.15);d.position.set(-7,13,9);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40});d.shadow.bias=-.0006;d.shadow.normalBias=.05;const p=new THREE.PointLight('#ffb45a',2.2,16,0);p.position.set(-2.4,4.4,-3.8);const fl=new THREE.SpotLight('#fff2cc',0,20,.7,.6,0);s.add(h,d,p,fl,fl.target);return {s,quilt,p,fl,ls,h}}
