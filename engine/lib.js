import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {THREE,RoundedBoxGeometry,mergeGeometries};
let seed=7; export const srand=s=>{seed=s}; export const R=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646}; export const rr=(a,b)=>a+(b-a)*R();
export const lerp=(a,b,u)=>a+(b-a)*u, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const back=x=>{x=clamp(x);const c=2.2;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export function cv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c}
export function tex(w,h,fn,rep=true){const t=new THREE.CanvasTexture(cv(w,h,fn));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
export const speck=(x,w,h,n,cols,s0,s1,al=.5)=>{for(let i=0;i<n;i++){x.globalAlpha=al*R();x.fillStyle=cols[Math.floor(R()*cols.length)];const s=rr(s0,s1);x.fillRect(R()*w,R()*h,s,s*rr(.5,1.6))}x.globalAlpha=1};
export const shade=(hex,f)=>{const c=new THREE.Color(hex);c.offsetHSL(0,0,f);return '#'+c.getHexString()};
export const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.72,metalness:0,...o});
// box with world-scaled UVs
export function boxG(w,h,d,tile=0,r=0){const g=r?new RoundedBoxGeometry(w,h,d,2,r):new THREE.BoxGeometry(w,h,d);
 if(tile){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));let a,b;if(ny>nx&&ny>nz){a=p.getX(i);b=p.getZ(i)}else if(nx>nz){a=p.getZ(i);b=p.getY(i)}else{a=p.getX(i);b=p.getY(i)}u.setXY(i,a/tile,b/tile)}}
 return g}
export function mesh(g,m,x=0,y=0,z=0,p){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;if(p)p.add(o);return o}
export const B=(p,m,w,h,d,x,y,z,tile=0,r=0)=>mesh(boxG(w,h,d,tile,r),m,x,y,z,p);
export const nonIdx=g=>g.index?g.toNonIndexed():g;
// ---------- textures
export const T={
 grass:tex(512,512,(x,w,h)=>{x.fillStyle='#5fa838';x.fillRect(0,0,w,h);speck(x,w,h,9000,['#7cc24a','#4a8e2c','#6db540','#8acc55','#3f7f27'],2,6,.7)}),
 asphalt:tex(512,512,(x,w,h)=>{x.fillStyle='#5b616b';x.fillRect(0,0,w,h);speck(x,w,h,6000,['#6c727d','#4b515a','#767c88'],2,5,.6)}),
 concrete:tex(256,256,(x,w,h)=>{x.fillStyle='#c9c6bf';x.fillRect(0,0,w,h);speck(x,w,h,1500,['#d8d5ce','#b5b1a9'],2,6,.6);x.fillStyle='#9d998f';x.fillRect(0,0,w,4);x.fillRect(0,0,4,h)}),
 siding:tex(256,256,(x,w,h)=>{for(let i=0;i<6;i++){const y=i*h/6,g=x.createLinearGradient(0,y,0,y+h/6);g.addColorStop(0,'#fff');g.addColorStop(.82,'#ececec');g.addColorStop(.86,'#a8a8a8');g.addColorStop(1,'#8f8f8f');x.fillStyle=g;x.fillRect(0,y,w,h/6)}speck(x,w,h,350,['#fff','#c5c5c5'],6,30,.18)}),
 brick:tex(256,256,(x,w,h)=>{x.fillStyle='#cfc4b8';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=-1;c<4;c++){const v=rr(-.05,.05);x.fillStyle=shade('#f0f0f0',v-.02);x.fillRect(c*64+(r%2)*32+2,r*32+2,60,28)}}),
 roof:tex(256,256,(x,w,h)=>{x.fillStyle='#777';x.fillRect(0,0,w,h);for(let r=0;r<6;r++)for(let c=-1;c<5;c++){const y=r*h/6,X=c*51.2+(r%2)*25.6,g=x.createLinearGradient(0,y,0,y+43);const v=rr(.86,1)*255|0;g.addColorStop(0,`rgb(${v*.7|0},${v*.7|0},${v*.7|0})`);g.addColorStop(1,`rgb(${v},${v},${v})`);x.fillStyle=g;x.fillRect(X+1.5,y+1,48,41)}}),
 wood:tex(512,512,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=shade('#b9794a',rr(-.05,.05));x.fillRect(0,i*64,w,64);x.globalAlpha=.25;for(let k=0;k<14;k++){x.strokeStyle='#7d4a27';x.lineWidth=rr(.6,2);x.beginPath();const y=i*64+rr(4,60);x.moveTo(0,y);x.bezierCurveTo(170,y+rr(-6,6),340,y+rr(-6,6),512,y);x.stroke()}x.globalAlpha=1;x.fillStyle='#6d4022';x.fillRect(0,i*64,w,3);x.fillRect((i*197)%512,i*64,3,64)}}),
 leaf:tex(256,256,(x,w,h)=>{x.fillStyle='#ddd';x.fillRect(0,0,w,h);speck(x,w,h,2600,['#fff','#9c9c9c','#b9b9b9','#777'],4,13,.75)}),
 wall:tex(256,256,(x,w,h)=>{x.fillStyle='#f0d9a6';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=i%2?'#ecd097':'#f3dfb2';x.fillRect(i*32,0,32,h)}speck(x,w,h,300,['#fff','#d8bb80'],3,8,.2)}),
 wall2:tex(256,256,(x,w,h)=>{x.fillStyle='#6f8fbf';x.fillRect(0,0,w,h);x.fillStyle='#8fb0dc';for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.save();x.translate(i*64+32,j*64+(i%2)*32+16);x.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5,r=k%2?4:10;x.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}x.fill();x.restore()}}),
};
// ---------- faces
const cache={};
export function face(name,o={}){const key=name+JSON.stringify(o);if(cache[key])return cache[key];
 const F={smile:['o','n','smile'],happy:['o','up','grin'],talk:['o','n','open'],talksad:['o','sad','openS'],sad:['o','sad','frown'],worried:['o','sad','flat'],shock:['big','up','O'],angry:['o','ang','frown'],squint:['sq','ang','flat'],angrytalk:['o','ang','open'],evil:['half','ang','smirk'],evilgrin:['o','ang','grin'],hopeful:['o','sad','smile'],tiredsad:['half','sad','frown'],closed:['c','n','smile'],closedflat:['c','n','flat'],laugh:['x','up','grin'],cry:['o','sad','frown','t'],crysmile:['c','sad','smile','t'],tearsmile:['o','sad','smile','t'],tiredsmile:['half','sad','smile','b'],tiredclosed:['c','sad','smile','b'],tiredtalk:['half','sad','open','b'],starve:['o','sad','grin','t'],smug:['half','up','smirk'],neutral:['o','n','flat'],snore:['c2','n','openS'],sleep:['c2','n','flat'],mask:['o','sad','none'],down:['dn','sad','flat','b'],downT:['dn','sad','smile','bt']}[name];
 const t=tex(640,360,(x,w,h)=>{const [e,b,m,ex='']=F;x.lineCap='round';x.lineJoin='round';const ink='#17120f';
  {const X=w/2+(o.dx||0);if(o.mask){x.fillStyle=o.mask;x.beginPath();x.ellipse(X-96,146,96,62,-.25,0,7);x.ellipse(X+96,146,96,62,.25,0,7);x.fill()}
  if(o.scl)for(const s of[-1,1]){x.fillStyle=o.scl;x.beginPath();x.ellipse(X+s*88,136,41,56,0,0,7);x.fill()}
  if(o.muz){x.fillStyle=o.muz;x.beginPath();x.ellipse(X,o.muzY||246,o.muzW||108,o.muzH||74,0,0,7);x.fill()}
  if(o.cheek){x.fillStyle=o.cheek;for(const s of[-1,1]){x.beginPath();x.ellipse(X+s*150,232,100,74,s*.3,0,7);x.fill()}}}
  const ex0=o.dx||0; for(const s of [-1,1]){const cx=w/2+s*88+ex0,cy=138;x.fillStyle=x.strokeStyle=ink;
   if(ex.includes('b')){x.fillStyle='rgba(120,70,70,.35)';x.beginPath();x.ellipse(cx,cy+44,34,12,0,0,7);x.fill();x.fillStyle=ink}
   if(e=='o'||e=='half'||e=='sq'||e=='dn'){x.save();if(e!='o'){x.beginPath();const cut=e=='half'?-8:e=='dn'?2:-6;x.rect(cx-60,cy+cut,120,e=='sq'?22:90);x.clip()}x.beginPath();x.ellipse(cx,cy,25,43,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(cx-7+(o.look||0)*4,cy-17,8,11,0,0,7);x.fill();x.restore();if(e!='o'){x.lineWidth=9;x.beginPath();const y=cy+(e=='half'?-8:e=='dn'?2:-6);x.moveTo(cx-32,y);x.lineTo(cx+32,y);x.stroke()}}
   if(e=='big'){x.fillStyle='#fff';x.strokeStyle=ink;x.lineWidth=8;x.beginPath();x.ellipse(cx,cy,42,52,0,0,7);x.fill();x.stroke();x.fillStyle=ink;x.beginPath();x.arc(cx,cy,14,0,7);x.fill()}
   if(e=='c'){x.lineWidth=12;x.beginPath();x.arc(cx,cy+18,30,Math.PI*1.12,Math.PI*1.88);x.stroke()}
   if(e=='c2'){x.lineWidth=12;x.beginPath();x.arc(cx,cy-12,30,Math.PI*.12,Math.PI*.88);x.stroke()}
   if(e=='x'){x.lineWidth=12;x.beginPath();x.moveTo(cx-s*-24*1,cy-22);x.lineTo(cx-s*20,cy);x.lineTo(cx+s*24,cy+22);x.stroke()}
   x.lineWidth=13;x.strokeStyle=o.brow||'#3a2417';const by=cy-74+(b=='up'?-12:0);x.beginPath();if(b=='sad'){x.moveTo(cx-s*30,by-12);x.lineTo(cx+s*32,by+12)}else if(b=='ang'){x.moveTo(cx-s*32,by+22);x.lineTo(cx+s*32,by-4)}else{x.moveTo(cx-32,by+5);x.quadraticCurveTo(cx,by-12,cx+32,by+5)}x.stroke();
   if(ex.includes('t')){x.fillStyle='rgba(90,185,255,.92)';x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=3;x.beginPath();const tx=cx+s*22,ty=cy+52+(o.tear||0);x.moveTo(tx,ty-26);x.quadraticCurveTo(tx+20,ty+14,tx,ty+22);x.quadraticCurveTo(tx-20,ty+14,tx,ty-26);x.fill();x.stroke()}
   if(o.freck){x.fillStyle='rgba(150,80,45,.5)';for(const [a,c] of [[0,0],[14,9],[-13,8]]){x.beginPath();x.arc(cx+s*18+a,cy+66+c,4,0,7);x.fill()}}
   if(o.blush){x.fillStyle='rgba(255,90,90,.28)';x.beginPath();x.ellipse(cx+s*34,cy+68,30,17,0,0,7);x.fill()}
  }
  const cx=w/2+ex0,my=250;x.strokeStyle=ink;x.lineWidth=11;x.beginPath();
  if(m=='smile'){x.moveTo(cx-52,my-14);x.quadraticCurveTo(cx,my+38,cx+52,my-14);x.stroke()}
  if(m=='smirk'){x.moveTo(cx-40,my+6);x.quadraticCurveTo(cx+16,my+22,cx+52,my-18);x.stroke()}
  if(m=='frown'){x.moveTo(cx-44,my+22);x.quadraticCurveTo(cx,my-20,cx+44,my+22);x.stroke()}
  if(m=='flat'){x.moveTo(cx-36,my+4);x.lineTo(cx+36,my+4);x.stroke()}
  if(m=='grin'){x.fillStyle='#7a1620';x.moveTo(cx-66,my-24);x.quadraticCurveTo(cx,my-10,cx+66,my-24);x.quadraticCurveTo(cx+50,my+56,cx,my+56);x.quadraticCurveTo(cx-50,my+56,cx-66,my-24);x.fill();x.save();x.clip();x.fillStyle='#fff';x.fillRect(cx-70,my-30,140,28);x.fillStyle='#f0707a';x.beginPath();x.ellipse(cx,my+56,36,24,0,0,7);x.fill();x.restore();x.lineWidth=8;x.beginPath();x.moveTo(cx-66,my-24);x.quadraticCurveTo(cx,my-10,cx+66,my-24);x.quadraticCurveTo(cx+50,my+56,cx,my+56);x.quadraticCurveTo(cx-50,my+56,cx-66,my-24);x.closePath();x.stroke()}
  if(m=='open'||m=='openS'||m=='O'){const rx=m=='O'?30:34,ry=m=='O'?42:26;x.fillStyle='#7a1620';x.ellipse(cx,my+6,rx,ry,0,0,7);x.fill();x.save();x.clip();x.fillStyle='#f0707a';x.beginPath();x.ellipse(cx,my+6+ry,rx*.8,ry*.6,0,0,7);x.fill();if(m=='open'){x.fillStyle='#fff';x.fillRect(cx-40,my-24,80,13)}x.restore();x.lineWidth=7;x.beginPath();x.ellipse(cx,my+6,rx,ry,0,0,7);x.stroke()}
  if(o.stache){x.fillStyle=o.stache;x.beginPath();x.moveTo(cx,my-34);x.bezierCurveTo(cx+40,my-56,cx+92,my-24,cx+100,my+2);x.bezierCurveTo(cx+60,my-4,cx+30,my+4,cx,my-12);x.bezierCurveTo(cx-30,my+4,cx-60,my-4,cx-100,my+2);x.bezierCurveTo(cx-92,my-24,cx-40,my-56,cx,my-34);x.fill()}
  if(o.crumbs){for(let i=0;i<26;i++){x.fillStyle=['#8a5a2b','#b87d3e','#5e3a18'][i%3];x.beginPath();x.arc(cx+rr(-80,80),my+rr(-34,46),rr(4,10),0,7);x.fill()}}
 },false);return cache[key]=t}
// ---------- hair
function clump(a,c,e,w,th){const n=7,m=6,pos=[],idx=[];const A=new THREE.Vector3(...a),C=new THREE.Vector3(...c),E=new THREE.Vector3(...e),P=new THREE.Vector3(),D=new THREE.Vector3(),S=new THREE.Vector3(),N=new THREE.Vector3();
 for(let i=0;i<=n;i++){const t=i/n;P.set(0,0,0).addScaledVector(A,(1-t)*(1-t)).addScaledVector(C,2*t*(1-t)).addScaledVector(E,t*t);D.copy(C).sub(A).multiplyScalar(1-t).addScaledVector(E.clone().sub(C),t).normalize();N.set(P.x,P.y*.6,P.z).normalize();S.crossVectors(D,N).normalize();N.crossVectors(S,D).normalize();const k=t<.55?lerp(.7,1,t/.55):Math.pow(1-(t-.55)/.45,.7)+.02;for(let j=0;j<m;j++){const f=j/m*Math.PI*2;pos.push(P.x+S.x*Math.cos(f)*w*k+N.x*Math.sin(f)*th*k,P.y+S.y*Math.cos(f)*w*k+N.y*Math.sin(f)*th*k,P.z+S.z*Math.cos(f)*w*k+N.z*Math.sin(f)*th*k)}}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=i*m+j,q=i*m+(j+1)%m;idx.push(p,q,p+m,q,q+m,p+m)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
export function hair(p,color,o={}){const {sd=3,front=.2,side=-.1,backY=-.25,mess=.12,bun=0,n=16,part=0,top=0}=o;srand(sd);const gs=[];
 for(let L=0;L<2;L++)for(let i=0;i<n;i++){const a=(i+L*.5)/n*Math.PI*2-Math.PI+rr(-.08,.08),ca=Math.cos(a);const y=(ca>.45?front:ca>-.25?side:backY)+rr(-mess,mess)+L*.2;const r=.67+L*.07+rr(0,.05);gs.push(clump([rr(-.08,.08)+part,.66+L*.07-top,rr(-.1,.05)],[Math.sin(a)*r*1.12,.8+L*.1+rr(-.04,.08)-top,ca*r*1.12],[Math.sin(a)*r*(1+mess*.7),y,ca*r*(1+mess*.7)],rr(.17,.22),.09))}
 const m=M(color,{roughness:.55,side:THREE.DoubleSide});const g=mergeGeometries(gs);mesh(g,m,0,0,0,p);
 const cap=new THREE.SphereGeometry(.66,20,12,0,7,0,1.45);const c=mesh(cap,m,0,.12-top*.6,-.05,p);c.scale.set(1,.98-top*.5,1);c.rotation.x=-.62;
 if(bun){mesh(new THREE.SphereGeometry(.34,14,10),m,0,.92,-.38,p)}}
// ---------- R6 character
const headG=(()=>{const pts=[],r=.6,h=.6,c=.2;pts.push(new THREE.Vector2(0,-h));for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;pts.push(new THREE.Vector2(r-c+Math.sin(a)*c,-h+c-Math.cos(a)*c))}for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;pts.push(new THREE.Vector2(r-c+Math.cos(a)*c,h-c+Math.sin(a)*c))}pts.push(new THREE.Vector2(0,h));return new THREE.LatheGeometry(pts,28)})();
const faceG=new THREE.CylinderGeometry(.607,.607,.72,24,1,true,-1.05,2.1);
const cloth=(base,draw,W=256,H=256)=>tex(W,H,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<9;i++){const g=x.createLinearGradient(rr(0,w),rr(0,h),rr(0,w),rr(0,h));g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,i%2?'rgba(0,0,0,.09)':'rgba(255,255,255,.09)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}for(let i=0;i<700;i++){x.globalAlpha=.05;x.fillStyle=i%2?'#000':'#fff';x.fillRect(R()*w,R()*h,1.5,5)}x.globalAlpha=1;draw&&draw(x,w,h);const v=x.createLinearGradient(0,h*.8,0,h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.16)');x.fillStyle=v;x.fillRect(0,0,w,h)},false);
export class Char{constructor(o){srand(o.sd||11);this.o=o;const g=this.g=new THREE.Group(),b=this.body=new THREE.Group();g.add(b);const skin=M(o.skin||'#f0c39a',{roughness:.65});this.skin=skin;
 const tw=boxG(2,2,1,0,.07),lg=boxG(.98,2,.98,0,.07);const side=M('#fff',{map:cloth(o.shirt,o.sideD)}),fr=M('#fff',{map:cloth(o.shirt,o.front)}),bk=M('#fff',{map:cloth(o.shirt,o.backD)});
 this.torso=new THREE.Group();this.torso.position.y=3;b.add(this.torso);const tm=new THREE.Mesh(tw,[side,side,side,side,fr,bk]);tm.castShadow=tm.receiveShadow=true;this.torso.add(tm);
 const armT=M('#fff',{map:cloth(o.sleeve||o.shirt,(x,w,h)=>{o.armD&&o.armD(x,w,h);const c=o.cuff??.72;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,h*c-6,w,6);x.fillStyle=o.skin||'#f0c39a';x.fillRect(0,h*c,w,h);})});
 const legT=M('#fff',{map:cloth(o.pants||'#35507d',(x,w,h)=>{o.legD&&o.legD(x,w,h);const s=h*.82;x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,s-5,w,5);x.fillStyle=o.shoe||'#f4f4f4';x.fillRect(0,s,w,h);x.fillStyle=o.sole||'#c33';x.fillRect(0,h*.95,w,h)})});
 const sk=[armT,armT,armT,skin,armT,armT],shoe=M(o.shoe||'#f4f4f4'),lm=[legT,legT,legT,shoe,legT,legT];
 const J=(x,y,geo,m)=>{const j=new THREE.Group();j.position.set(x,y,0);const q=new THREE.Mesh(geo,m);q.position.y=-.5;q.castShadow=q.receiveShadow=true;j.add(q);j.hand=new THREE.Group();j.hand.position.y=-1.5;j.add(j.hand);return j};
 this.aR=J(-1.5,.5,lg,sk);this.aL=J(1.5,.5,lg,sk);this.torso.add(this.aR,this.aL);
 this.lR=J(-.5,-1.5,lg,lm);this.lL=J(.5,-1.5,lg,lm);this.torso.add(this.lR,this.lL);
 this.lR.position.y=-1.0;this.lL.position.y=-1.0;for(const l of [this.lR,this.lL])l.children[0].position.y=-1;
 this.head=new THREE.Group();this.head.position.y=1;this.torso.add(this.head);this.hm=new THREE.Group();this.hm.position.y=.6;this.head.add(this.hm);mesh(headG,skin,0,0,0,this.hm);
 this.fm=new THREE.MeshStandardMaterial({transparent:true,roughness:.7,map:face('smile',o.f),polygonOffset:true,polygonOffsetFactor:-2});const f=new THREE.Mesh(faceG,this.fm);f.position.y=.0;f.receiveShadow=true;this.hm.add(f);
 if(o.hair)hair(this.hm,o.hair,o.h);o.extra&&o.extra(this);g.scale.setScalar(o.s||1);this.reset()}
 reset(){this.g.visible=false;this.g.position.set(0,0,0);this.g.rotation.set(0,0,0);this.body.rotation.set(0,0,0);this.body.position.set(0,0,0);this.torso.position.y=3;this.torso.rotation.set(0,0,0);for(const j of [this.aR,this.aL,this.lR,this.lL,this.head])j.rotation.set(0,0,0);for(const j of [this.aR,this.aL])j.hand.clear()}
 at(scene,x,z,ry=0,y=0){scene.add(this.g);this.g.visible=true;this.g.position.set(x,y,z);this.g.rotation.y=ry;return this}
 face(n,x={}){this.fm.map=face(n,{...(this.o.f||{}),...x});return this}
 idle(t,ph=0){const s=Math.sin(t*2.6+ph);this.torso.position.y=3+s*.03;this.aL.rotation.z=.06+s*.03;this.aR.rotation.z=-.06-s*.03;return this}
 walk(t,sp=9,amp=.7){const s=Math.sin(t*sp);this.lL.rotation.x=s*amp;this.lR.rotation.x=-s*amp;this.aL.rotation.x=-s*amp;this.aR.rotation.x=s*amp;this.torso.position.y=3+Math.abs(Math.cos(t*sp))*.14;return this}
 sit(){this.torso.position.y=2.55;this.lL.rotation.x=this.lR.rotation.x=-Math.PI/2;return this}
 look(y=0,x=0,z=0){this.head.rotation.set(x,y,z);return this}
}
