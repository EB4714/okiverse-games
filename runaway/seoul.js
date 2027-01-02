import * as T from './three.js'
const $=id=>document.getElementById(id),host=document.querySelector('main'),dlg=document.querySelector('dialog')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.06,210),PI=Math.PI,V=T.Vector3
let render
try{render=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('perk').textContent='Enable WebGL 2 or try a browser with hardware acceleration.';throw e}
host.prepend(render.domElement)
function size(){let w=host.clientWidth,h=host.clientHeight;render.setPixelRatio(Math.min(1.75,devicePixelRatio,1450/Math.max(w,h)));render.setSize(w,h,false);camera.aspect=w/h;camera.fov=T.MathUtils.clamp(69-14*camera.aspect,46,63);camera.updateProjectionMatrix()}
size();window.onresize=size
scene.fog=new T.FogExp2(0x663c87,.022)
scene.add(new T.HemisphereLight(0xffebff,0x998ac5,1.85))
let sun=new T.DirectionalLight(0xffe2ca,2.1);sun.position.set(-6,9,4);scene.add(sun)
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,12,9),quad=new T.PlaneGeometry(),mats=new Map()
function mat(color,lit=true){
 if(typeof color==='object')return color
 let key=color+':'+lit
 if(!mats.has(key))mats.set(key,lit?new T.MeshStandardMaterial({color}):new T.MeshBasicMaterial({color}))
 return mats.get(key)
}
function put(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
function group(parent,...p){return put(parent,new T.Group(),...p)}
function mesh(parent,geo,m,x,y,z,a,b,d){let obj=put(parent,new T.Mesh(geo,mat(m)),x,y,z);obj.scale.set(a,b,d);return obj}
const oval=(p,...a)=>mesh(p,orb,...a),box=(p,...a)=>mesh(p,cube,...a),panel=(p,m,x,y,z,w,h)=>mesh(p,quad,m,x,y,z,w,h,1),lit=x=>mat(x,false)
function texture(w,h,paint,options={}){
 let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;paint(canvas.getContext('2d'),w,h)
 let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshBasicMaterial({map,...options})
}
let sky=texture(1024,1024,(c,w,h)=>{
 let f=c.createLinearGradient(0,0,0,h);f.addColorStop(0,'#090d30');f.addColorStop(.37,'#413585');f.addColorStop(.62,'#f57c9b');f.addColorStop(1,'#452959');c.fillStyle=f;c.fillRect(0,0,w,h)
 for(let j=0;j<400;j++){c.fillStyle='#fff9';c.fillRect(Math.random()*w,Math.random()*580,2,2)}
 c.fillStyle='#fff4d1';c.beginPath();c.arc(630,340,48,0,7);c.fill()
})
scene.background=sky.map
let glow=texture(128,128,c=>{let f=c.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,'#ff78ab99');f.addColorStop(1,'#ff478600');c.fillStyle=f;c.fillRect(0,0,128,128)},{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
let signage=['달빛','BAR 24','노래방','SEOUL','만화','사랑','RAMEN','카페'].map((s,i)=>texture(256,128,c=>{
 let col=['#ff5389','#6afbea','#ffc475'][i%3];c.fillStyle='#15152e';c.fillRect(0,0,256,128);c.strokeStyle=c.fillStyle=c.shadowColor=col;c.lineWidth=5;c.shadowBlur=15;c.strokeRect(7,7,242,114);c.font='bold 62px sans-serif';c.textAlign='center';c.fillText(s,128,86,219)
}))
let fronts=Array.from({length:5},(_,i)=>texture(512,1024,c=>{
 c.fillStyle=['#1b2448','#131b39','#342040','#242446','#272043'][i];c.fillRect(0,0,512,1024)
 for(let y=6;y<1024;y+=64)for(let x=8;x<512;x+=42){
 c.fillStyle=Math.random()<.3?['#ffbc87','#a4edff','#ffe0ac'][i%3]:'#394268';c.fillRect(x,y,32,39);c.fillStyle='#10173177';c.fillRect(x,y,32,Math.random()*26);c.fillRect(x+14,y,3,40)}
}))
let roads=['#202438','#383252','#253853'].map((base,i)=>texture(512,512,c=>{
 c.fillStyle=base;c.fillRect(0,0,512,512)
 for(let n=0;n<4800;n++){let x=Math.random()*512;c.fillStyle=x<115?'#ff558a15':x>397?'#4cccee18':'#fff1';c.fillRect(x,Math.random()*512,Math.random()*14,1)}
 for(let x of [5,504,177,334]){c.fillStyle=x===5||x===504?'#ffc771':'#babfef70';c.fillRect(x,0,3,x===5||x===504?512:94)}
 c.fillStyle='#08091c55';for(let y=0;y<512;y+=i===1?64:256)c.fillRect(0,y,512,2)
}))
// Collapse repeated architecture into one draw per surface material.
function batch(p){
 let map=new Map()
 p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{if(!o.isMesh)return;let k=o.material.id+'-'+o.geometry.id;if(!map.has(k))map.set(k,[]);map.get(k).push(o)})
 for(let list of map.values()){
 if(list.length<2)continue
 let o=list[0],im=new T.InstancedMesh(o.geometry,o.material,list.length)
 list.forEach((obj,i)=>{im.setMatrixAt(i,inv.clone().multiply(obj.matrixWorld));obj.removeFromParent()});p.add(im)
 }
}
const cyan=lit(0x60ffef),rose=lit(0xff3368),gold=lit(0xffbe38),white=lit(0xfff4db),dark=0x161932
let world=0
const settings=['Seoul After Dark','Frostfall Ridge','Palace of Wishes']
const tips=['Dodge traffic, catch cables and turn at the arrows.','Jump the ravines. Ice makes lane changes slower.','Collect two jade seals per courtyard to open its exit.']
const colours=[0x663c87,0x739ac7,0xb06169]
const skies=[sky,...[['#172349','#518fc0','#e8fcff'],['#642759','#ec7558','#ffc68a']].map(([a,b,d])=>texture(512,512,c=>{
 let f=c.createLinearGradient(0,0,0,390);f.addColorStop(0,a);f.addColorStop(.6,b);f.addColorStop(1,d);c.fillStyle=f;c.fillRect(0,0,512,512)
 c.fillStyle='#ffefd3';c.beginPath();c.arc(341,139,40,0,7);c.fill()
}))]
const cone=new T.ConeGeometry(1,1,8)
const peak=(p,color,x,y,z,r,h)=>mesh(p,cone,color,x,y,z,r,h,r)
const ice=texture(512,512,c=>{
 c.fillStyle='#81b7d2';c.fillRect(0,0,512,512)
 for(let j=0;j<80;j++){c.strokeStyle='#d3fafa66';c.beginPath();let x=Math.random()*512,y=Math.random()*512;c.moveTo(x,y);c.lineTo(x+11,y+30);c.lineTo(x-5,y+66);c.stroke()}
 for(let x of [187,325]){c.fillStyle='#e7faff88';c.fillRect(x,0,3,512)}
})
function scenery(p,s,z,m){
 if(world===1){
 peak(p,0x385681,s*20,-1,z,9,19+m%13);peak(p,0xeafaff,s*20,7,z,3,6+m%13)
 oval(p,0xccefff,s*6,-.7,z,2.3,1.1,4)
 box(p,0x433840,s*5,.85,z,.32,2,.32)
 for(let k=0;k<3;k++){
 peak(p,0x164b60,s*5,2+k,z,1.62-.34*k,2.8)
 peak(p,0xe7faff,s*5,2.36+k,z,1.4-.32*k,2.48)
 }
 }else{
 box(p,0xa62733,s*4,2.2,z,.48,4.4,.48)
 box(p,gold,s*4,3.66,z,.58,.22,.58)
 box(p,0x742133,s*5,1,z,.23,2,6)
 for(let k=0;k<3;k++)box(p,0x153d46,s*5,4.1+k*.37,z,4-k*.94,.4,6)
 oval(p,rose,s*3.4,3.3,z,.38,.53,.38);box(p,gold,s*3.4,2.8,z,.25,.16,.25)
 panel(p,glow,s*3.4,3.3,z+.25,2.7,2.7)
 if(m%2===0)for(let k=0;k<6;k++)oval(p,k%2?0xf690ab:0xffc7c9,s*(6+Math.sin(k)),5+Math.cos(k*2),z+k*.65,2,1.4,2)
 }
}
let seals=0,gates=[]
function adventure(a,n,row,trail,city){
 let side=Math.random()<.5?-1:1
 if(world===1){
 for(let j of [5,13]){
 row(j*6,'rift')
 for(let k=-1;k<=1;k++){
 let p=group(city,k*2,0,-j*6+.4)
 for(let s of [-1,1])box(p,lit(0x023952),s*.29,.04,0,.18,.08,1).rotation.y=s*.65
 }
 box(city,gold,0,.02,-j*6,8,.08,.21)
 }
 trail(9,side);trail(40,-side)
 if(n%2)row(56,'slide');else{row(56,'block',0);row(56,'block',side)}
 trail(87,side);row(100,n%2?'block':'jump',0)
 }else{
 let laneOrder=Math.random()<.5?[side,0,-side]:[0,side,-side]
 laneOrder.forEach((l,i)=>{
 let d=20+i*34
 row(d,'seal',l);trail(d-9,l,1,4)
 if(i<2)row(d+16,(i+n)%2?'jump':'slide')
 })
 row(105,'gate')
 let door=group(a.root,0,0,-105);gates.push({door,d:a.start+105})
 box(door,0x832136,0,2,0,7.4,4,.5)
 for(let j=-3;j<=3;j++)box(door,gold,j,2,.26,.07,4,.05)
 for(let s of [-1,1])box(city,0x751636,3.7*s,2.5,-105,.5,5,.65)
 box(city,0x153d46,0,5,-105,9,.7,1.7)
 }
}
const length=126,R=6,span=length+R*PI/2
let parts=[],events=[],coins=[]
function path(a,u,l=0){
 let angle=T.MathUtils.clamp((u-length)/R,0,PI/2),dir=a.dir
 return {p:new V(dir*R*(1-Math.cos(angle))+l*Math.cos(angle),0,-Math.min(length,u)-R*Math.sin(angle)+dir*l*Math.sin(angle)).applyAxisAngle(new V(0,1,0),a.yaw).add(a.root.position),yaw:a.yaw-dir*angle}
}
function position(d,l=0){let a=parts.findLast(s=>s.start<=d)||parts[0];return path(a,d-a.start,l)}
const ring=new T.TorusGeometry(.25,.052,6,18),disk=new T.CylinderGeometry(.23,.23,.072,16)
function section(n){
 let prev=parts.at(-1),root=group(scene),kind=n%3
 let a={root,start:n*span,dir:n===0?-1:n===1?1:Math.random()<.5?-1:1,yaw:0,kind}
 if(prev){let end=path(prev,span);root.position.copy(end.p);a.yaw=root.rotation.y=end.yaw}
 parts.push(a)
 let city=group(root),gap=!world&&kind===1
 for(let j=n?0:-2;j<21;j++){
 let z=-6*j-3,voided=world===1&&[5,13].includes(j)||gap&&j>=9&&j<15
 if(!voided){
 box(city,dark,0,-.45,z,8,.88,6)
 panel(city,world===1?ice:world===2?roads[1]:roads[kind],0,0,z,8,6.01).rotation.x=-PI/2
 }
 for(let s of [-1,1]){
 let h=7+(j*j+23+s*4)%23,m=Math.abs(j*3+s+n)
 if(!voided){
 box(city,0x47435c,s*3.88,.12,z,.24,.24,6)
 box(city,s===1?cyan:rose,s*3.75,.15,z,.035,.055,5.96)
 }
 if(j<1||j>19)continue
 if(world){scenery(city,s,z,m);continue}
 if(kind===0){
 box(city,dark,s*8,h/2,z,7,h,5.95)
 panel(city,fronts[m%5],s*4.48,h/2+2,z,6,h-4).rotation.y=-s*PI/2
 box(city,0x302d45,s*4.38,1.5,z,.2,3,5.7)
 for(let k=-2;k<=2;k++)box(city,[lit(0x82446b),lit(0x2b4969),lit(0x77424a),lit(0x23748a),lit(0x483462)][m%5],s*4.22,1.5,z+k,.1,2.36,.91)
 box(city,s>0?cyan:rose,s*4.06,3,z,.8,.12,6)
 panel(city,signage[m%8],s*4.15,4.1,z,2.3,1.15)
 panel(city,glow,s*4,4,z+.05,3,3)
 for(let t of [-2,0,2]){
 box(city,0x131936,s*4.13,1.4,z+t,.09,.092,1)
 box(city,0x121629,s*4.12,.45,z+t,.16,.85,1)
 }
 if(m%3===0){
 box(city,dark,s*3.92,2.5,z+2.5,.11,5,.11)
 box(city,dark,s*3.36,5,z+2.5,1.26,.1,.12)
 box(city,white,s*3.06,4.9,z+2.5,.6,.1,.22)
 panel(city,glow,s*3.06,4.9,z+2.65,2,2)
 }else if(m%3===1){
 for(let j=0;j<9;j++)box(city,j%2?0xf15370:0xffeac6,s*3.95,2.87,z-2.5+j*.62,1,.15,.62).rotation.z=s*.32
 }else{
 box(city,0x242d49,s*3.6,.29,z,.45,.58,2.6)
 for(let j=-1;j<=1;j++)oval(city,0x207668,s*3.58,.84,z+j*.72,.32,.53,.45)
 }
 }else if(kind===2){
 box(city,0x9d354d,4*s,2.8,z,.31,5.6,.31)
 box(city,dark,5*s,4,z,3.4,.25,6).rotation.z=s*.3
 box(city,0x72364c,5*s,.65,z,1.8,1.3,5.7)
 for(let t of [-2,0,2]){oval(city,m%2?gold:rose,s*3.71,3.1,z+t,.28,.46,.28);panel(city,glow,s*3.71,3.1,z+t+.2,2,2)}
 if(s===1){box(city,0x432645,0,5.5,z,9,.28,.26);for(let x=-3;x<=3;x++)box(city,white,x,5.25,z,.09,.22,.09)}
 }else if(!voided){
 box(city,dark,s*3.86,.58,z,.11,1.16,.12);box(city,cyan,s*3.86,1.12,z,.08,.065,6)
 }
 }
 }
 for(let i=0;i<12;i++){
 let t=(i+.5)*PI/24,x=a.dir*R*(1-Math.cos(t)),z=-length-R*Math.sin(t)
 let tile=group(city,x,0,z);tile.rotation.y=-a.dir*t
 box(tile,0x353956,0,-.16,0,8,.32,1.38)
 for(let side of [-1,1])box(tile,gold,side*3.95,.22,0,.14,.44,1.36)
 }
 for(let j=-2;j<=2;j++){
 let sign=group(city,j*1.6,4.5,-length-5)
 box(sign,dark,0,0,0,1.55,2,.3)
 for(let s of [-1,1])box(sign,gold,0,s*.38,.17,.24,1.15,.1).rotation.z=s*a.dir*.74
 }
 function row(u,k,l=0){
 let obj=group(city,l*2,0,-u)
 events.push({d:a.start+u,k,l,dir:a.dir})
 if(k==='turn'||k==='rift'||k==='gate')return
 if(k==='seal'){
 mesh(obj,ring,lit(0x24ff9e),0,1.28,0,2.7,2.7,2.7)
 box(obj,cyan,0,1.28,0,.56,.56,.23).rotation.z=.785
 return
 }
 if(k==='zip'){
 for(let s of [-1,1])box(obj,dark,s*3.55,2,0,.28,4,.3)
 box(obj,cyan,0,4,0,7.4,.2,.2)
 for(let lane of [-2,0,2]){
 box(obj,dark,lane,3.64,-21,.028,.028,42);box(obj,gold,lane,3.33,0,1,.12,.13);box(obj,white,lane,3.51,0,.07,.38,.07)
 }
 }else if(k==='jump'){
 box(obj,0xd83946,0,.44,0,7,.88,.48)
 for(let i=-5;i<=5;i++)box(obj,white,i*.61,.43,.25,.24,.8,.04).rotation.z=-.36
 box(obj,gold,0,.9,0,7,.07,.54)
 }else if(k==='slide'){
 for(let s of [-1,1])box(obj,0x293053,s*3.38,1.6,0,.25,3.2,.3)
 box(obj,0x302852,0,2.22,0,7,2.15,.52);box(obj,cyan,0,1.15,0,7,.1,.6)
 for(let x of [-2,0,2])for(let s of [-1,1])box(obj,cyan,x+s*.26,2,.3,.17,.85,.1).rotation.z=-s*.78
 }else{
 box(obj,kind===2?0xc83945:0x344266,0,1.22,0,1.72,2.44,1.5)
 for(let s of [-1,1]){box(obj,rose,0,1.52,.79,.15,1.56,.07).rotation.z=s*.78;box(obj,white,s*.65,.4,.79,.3,.15,.1)}
 box(obj,rose,0,2.45,0,1.75,.08,1.55)
 }
 }
 function trail(u,l,h=1,count=5){
 for(let i=0;i<count;i++){
 let blue=i===count-1&&n%2===0,pink=i===count-1&&!blue
 let coin=group(root,l*2,h,-u-i*2.1)
 mesh(coin,ring,blue?cyan:pink?rose:gold,0,0,0,1,1,1)
 mesh(coin,disk,blue?0x1686bc:pink?0xbe215f:0xff982a,0,0,0,1,1,1).rotation.x=PI/2
 box(coin,white,0,0,.045,.14,.14,.04).rotation.z=.785
 coins.push({coin,d:a.start+u+i*2.1,l,blue,pink})
 }}
 if(world)adventure(a,n,row,trail,city)
 else if(!n){trail(8,0);row(27,'block');trail(20,1);trail(20,-1);row(51,'jump');row(75,'slide');trail(82,0)}
 else if(gap){row(20,'jump');trail(28,0);row(51,'zip');trail(57,-1,2.14,6);trail(71,1,2.14,7);trail(94,0)}
 else{
 for(let u of [18,39,60,81]){
 let l=Math.floor(Math.random()*3)-1,k=Math.random()
 if(k<.49){for(let t of [-1,0,1])if(t!==l)row(u,'block',t);trail(u-9,l)}
 else {row(u,k<.76?'slide':'jump');trail(u+3,l,1,3)}
 }}
 row(length,'turn');events.sort((a,b)=>a.d-b.d);coins.sort((a,b)=>a.d-b.d);batch(city)
}
const skyline=group(scene)
for(let i=0;i<84;i++){
 let t=i*2.4,d=48+i%6*6,h=15+i*77%43
 let tower=group(skyline,Math.sin(t)*d,-30,-Math.cos(t)*d);tower.rotation.y=-t
 panel(tower,fronts[i%5],0,h/2,0,7,h)
 box(tower,i%3?rose:cyan,0,h,0,6,.07,.06)
}
batch(skyline)
const cast=[['Jay Yoon',124,0x22c3c3,0x211f2a,'Blue coins push the drone twice as far.'],['Carlyle Frost',37,0xf7e5c4,0x30273f,'Pink coins are worth ten.'],['Go Yohan',29,0xee446b,0x171321,'A wider pickup range pulls in nearby coins.']]
const extras=[['Kim Dan',1,0x785840],['Caesar',5,0xf9eacf],['Ilay Riegrow',9,0xbdb6c1],['Sung Ho',13,0x281b22],['Park Dojin',16,0x222032],['Jin Cheong-woo',19,0x201a22],['Jang Jaeyoung',20,0xca394a],['Chu Sangwoo',21,0x493650],['Ash Jones',23,0x231a2b]]
extras.forEach(([name,id,hair],i)=>cast.push([name,id,[0xfa9359,0x7171ea,0xa7e6ff,0x85da81,0x955ae1,0x222f49,0xfe4967,0x3b79de,0xf0cd43][i],hair,cast[i%3][4]]))
// Native portrait coordinates normalised to 160 units. Keep the original aspect ratio.
const outlines=[
'M40 86 Q20 42 54 20 Q68 5 81 9 Q117 -14 149 25 Q159 46 149 94 L141 119 L114 153 Q99 169 70 139 L54 120 Q25 110 40 86',
'M26 68 L22 43 Q62 -13 130 28 L140 54 L128 80 L115 108 L91 148 Q80 161 41 117 L36 96 Q22 92 26 68',
'M25 79 L15 65 L23 64 L5 39 L26 37 L17 22 L32 21 L23 2 L145 0 L139 23 L156 33 L147 39 L153 61 L143 62 L132 91 L112 112 Q78 151 42 101 Q25 94 25 79',
'M39 73 Q16 22 64 14 Q119 6 131 45 L118 84 L95 109 Q78 121 49 84 Z',
'M40 88 Q4 65 26 45 Q42 16 67 23 Q92 1 111 22 Q143 29 132 78 L123 88 Q111 133 83 149 Q76 154 56 115 Z',
'M18 52 L9 34 L27 7 L118 0 Q164 5 149 58 L129 91 L88 140 Q74 154 47 120 L31 86 Q16 78 18 52',
'M14 74 L6 53 L14 35 L6 37 L30 9 L39 0 L108 0 L127 21 L121 22 L130 52 L122 62 L120 105 Q119 140 91 147 L54 131 L37 110 Q12 101 14 74',
'M34 79 L21 67 L29 61 L12 37 L27 34 L23 8 L40 11 L48 0 L114 0 L139 15 L131 20 L143 55 L136 59 L136 78 L120 106 Q99 133 79 145 L51 119 Z',
'M24 79 Q-3 13 74 9 Q135 7 136 62 Q151 62 135 88 L109 130 Q95 148 72 132 L40 103 Q22 96 24 79',
'M20 84 L10 57 L17 52 L5 47 L18 14 L39 0 L113 0 L135 22 L131 26 L141 78 L134 90 L126 132 Q120 151 67 128 L44 112 Z',
'M32 66 Q26 2 86 1 Q132 3 129 71 L119 109 L99 150 Q89 163 48 113 Q25 91 32 66',
'M38 74 Q12 36 55 19 Q62 -4 100 12 Q129 17 135 55 L127 95 L103 141 Q80 165 48 115 Z'
]
const photo=i=>cast[i][1]+'.webp'
let showFace=false,mask,backHead
const faces=cast.map((_,i)=>{
 const image=new Image(),m=new T.MeshBasicMaterial({transparent:true,alphaTest:.35})
 image.onload=()=>{
  const cv=document.createElement('canvas')
  cv.width=image.naturalWidth;cv.height=image.naturalHeight
  const c=cv.getContext('2d')
  c.scale(cv.width/160,cv.height/160);c.clip(new Path2D(outlines[i]))
  c.drawImage(image,0,0,160,160)
  m.map=new T.CanvasTexture(cv);m.map.colorSpace=T.SRGBColorSpace;m.needsUpdate=true
 }
 image.src=photo(i)
 return m
})
let selected=0,pace=1,body,arms,legs,chest
const runner=group(scene),shade=oval(runner,lit(0x12132a),0,.019,0,.46,.013,.32)
const shapes=new Map()
function build(){
 if(body)runner.remove(body)
 body=group(runner);arms=[];legs=[]
 let [,id,jacket,hair]=cast[selected],skin=0xe9ad90
 function part(p,top,bot,h,y,col){
 let key=[top,bot,h].join()
 if(!shapes.has(key))shapes.set(key,new T.CylinderGeometry(top,bot,h,12))
 return mesh(p,shapes.get(key),col,0,y,0,1,1,1)
 }
 chest=group(body,0,.98,0)
 part(chest,.285,.193,.59,.28,jacket).scale.z=.63
 part(chest,.206,.21,.09,.03,dark).scale.z=.74
 oval(chest,jacket,0,.52,0,.33,.112,.166)
 mask=group(chest,0,.676,.11)
 let h=[.48,.52,.56,.68,.54,.52,.51,.51,.54,.55,.5,.52][selected]
 let shift=[-.058,0,0,-.044,0,0,.021,0,0,0,0,0][selected]
 panel(mask,faces[selected],shift,h*([.5,.45,.31,.19,.44,.39,.43,.4,.37,.39,.44,.41][selected]),.035,h*( [29,1,19].includes(id)?.8:1),h)
 backHead=group(chest)
 oval(chest,skin,0,.648,0,.085,.12,.085)
 oval(backHead,skin,0,.83,-.02,.166,.208,.17)
 oval(backHead,hair,0,.89,.002,.19,.194,.191)
 for(let i=0;i<16;i++){
 let t=i*2.4
 oval(backHead,hair,.126*Math.sin(t),.865+Math.sin(i)*.047,.136*Math.cos(t),.06,.152,.065).rotation.z=Math.sin(t)*.37
 }
 oval(chest,0x232038,0,.594,.092,.265,.091,.153)
 oval(chest,jacket,0,.54,.142,.228,.131,.114)
 box(chest,white,0,.28,-.163,.018,.51,.026)
 for(let s of [-1,1]){
 box(chest,white,s*.079,.47,-.187,.014,.18,.017)
 box(chest,white,.049*s,.301,.16,.041,.19,.024).rotation.z=-s*.53
 let hip=group(body,s*.122,.965,0),knee=group(hip,0,-.446,0)
 part(hip,.128,.092,.46,-.203,0x27253f)
 oval(hip,0x27253f,0,-.42,0,.092,.105,.096)
 part(knee,.096,.057,.417,-.197,0x222039)
 box(knee,jacket,.076*s,-.14,0,.02,.21,.034)
 oval(knee,0xedf3ff,0,-.423,-.048,.092,.093,.17)
 box(knee,jacket,0,-.44,.092,.14,.057,.044)
 box(knee,white,0,-.484,-.052,.178,.039,.307)
 legs.push([hip,knee,s])
 let shoulder=group(chest,s*.298,.51,0),elbow=group(shoulder,0,-.337,0)
 oval(shoulder,jacket,0,-.04,0,.098,.122,.11)
 part(shoulder,.101,.073,.313,-.171,jacket)
 part(shoulder,.089,.086,.045,-.22,white)
 oval(shoulder,jacket,0,-.33,0,.08,.093,.08)
 part(elbow,.083,.052,.286,-.143,jacket);part(elbow,.062,.058,.068,-.274,dark)
 oval(elbow,skin,0,-.36,0,.063,.089,.072)
 arms.push([shoulder,elbow,s])
 }
}
let handle=group(runner,0,3.38,0)
box(handle,gold,0,0,0,1.12,.09,.09);box(handle,dark,0,.13,0,.085,.28,.1)
let drone=group(scene)
oval(drone,dark,0,0,0,.43,.25,.35);box(drone,rose,0,0,.31,.58,.078,.09)
for(let s of [-1,1]){box(drone,dark,s*.45,0,0,.61,.08,.16);oval(drone,rose,s*.71,.05,0,.31,.027,.31)}
panel(drone,glow,0,0,.45,2,2)
let state='menu',dist,x,lane,time,air,duck,ride,lead,bank,points,rate,flash
let best=0
try{best=+localStorage[world?"runBest"+world:"seoulBest"]||0}catch{}
function reset(){
 for(let a of parts){scene.remove(a.root);a.root.traverse(o=>{if(o.isInstancedMesh)o.dispose()})}
 gates=[];seals=0;skyline.visible=!world;scene.background=skies[world].map;scene.fog.color.set(colours[world])
 parts=[];coins=[];events=[];dist=x=lane=time=air=duck=ride=bank=points=flash=0;lead=55;rate=10
 section(0);section(1);$('cue').textContent=$('toast').textContent=''
}
function paint(){
 const preview=state==='menu'
 mask.visible=!!faces[selected].map&&(showFace||preview)
 backHead.visible=!mask.visible
 mask.rotation.z=Math.sin(time*2)*.036
 mask.rotation.y=Math.sin(time*1.55)*.075
 mask.rotation.x=preview?.08:duck?1.06:.19
 body.rotation.y=preview?PI+.12*Math.sin(time*1.45):0
 mask.rotation.y+=preview?PI:0
 mask.position.z=preview?-.12:.11
 for(let {door,d} of gates)if(d-dist<22&&seals>=2)door.position.y=4.5
 let p=position(dist,x),cam=position(dist-5.6,x*.82)
 skyline.position.copy(p.p)
 runner.position.copy(p.p);runner.rotation.y=p.yaw
 let t=dist*1.04,swing=preview?.22*Math.sin(time*2):Math.sin(t),jump=air>0?1.68*Math.sin(air*PI/.94):0
 let fly=ride>0?Math.min(1,ride/4,(44-ride)/3):0
 body.position.y=ride?1.14*fly:jump+.065*Math.abs(swing)
 body.rotation.z=(x-lane*2)*.09;chest.rotation.x=duck? -1.08:preview?-.035+.025*Math.sin(time*2.7):-.19
 body.position.z=duck?.42:0
 body.scale.y=duck?.53:1
 for(let [hip,knee,s] of legs){
 hip.rotation.x=duck?1.4:ride?-.39+.21*s:air?.45+s*.73:.31+.77*s*swing
 knee.rotation.x=duck?-.27:ride?-.72:air?-1.05:-.22-.97*Math.max(0,s*Math.cos(t))
 }
 for(let [arm,elbow,s] of arms){
 arm.rotation.x=preview?-.14+s*.06*Math.sin(time*2):ride?2.93:duck?-.8:air?1+s*1.21:-.32-.94*s*swing
 elbow.rotation.x=preview?.38:ride?.4:duck?.25:1.32;arm.rotation.z=s*(ride?.17:.106)
 }
 handle.visible=ride>0;handle.position.y=2.24+fly*1.14;shade.visible=!(ride>4&&ride<41)
 let target=position(dist+.55,x*.82)
 camera.position.copy(cam.p);camera.position.y=3.18+fly*.86
 camera.position.x+=Math.cos(p.yaw)*fly*.78;camera.position.z+=Math.sin(p.yaw)*fly*.78;target.p.y=1.98+fly*.66;if(state==='menu'){camera.position.set(0,2.28,3.55);target.p.set(0,1.42,0)}
 camera.lookAt(target.p)
 drone.visible=state!=='menu'&&lead<68
 let chase=position(dist-1.05-lead*.011,x*.8-(x<0?-1:1)*1.02)
 drone.position.copy(chase.p);drone.position.y=.75+Math.sin(time*6)*.12;drone.rotation.y=chase.yaw
 for(let o of coins){o.coin.visible=o.d-dist<58&&o.d>=dist-.4;if(o.coin.visible)o.coin.rotation.y=time*3+o.d*.1}
 render.render(scene,camera)
}
function tell(s){$('toast').textContent=s;flash=1.4}
const labels={rift:'↑ Jump the ravine',gate:'Courtyard gate',seal:'Collect jade',zip:'↑  Catch cable',jump:'↑  Jump',slide:'↓  Slide',block:'Dodge the red ×'}
function active(){let o=events[0];return o&&o.d-dist<rate*(o.k==='turn'?1.72:['block','seal'].includes(o.k)?1.65:1.25)?o:null}
function act(k){
 if(state!=='run'||!k)return
 let o=active()
 if(Math.abs(k)===1){
 if(o?.k==='turn'){o.ok=o.dir===k;return}
 lane=T.MathUtils.clamp(lane+k,-1,1);return
 }
 if(o?.k==='rift'&&k===2){o.ok=true;return}
 if(ride)return
 if(o&&((o.k==='zip'||o.k==='jump')&&k===2||o.k==='slide'&&k===-2)&&o.d-dist>rate*.42){o.buffer=k;return}
 if(k===2&&air<.18){air=.94;duck=0}
 if(world===1&&air>0&&[30,78].some(d=>dist%span>=d&&dist%span<d+6))return
 if(k===-2){duck=.84;air=0}
}
function tick(dt){
 rate=([8,10,13][pace]+Math.min(6,dist/260))*(ride?1.32:1)
 let step=rate*dt;time+=dt;dist+=step;air=Math.max(0,air-dt);duck=Math.max(0,duck-dt);ride=Math.max(0,ride-step)
 let steer=dt*(world===1?8:13);x+=T.MathUtils.clamp(lane*2-x,-steer,steer)
 if((flash-=dt)<=0)$('toast').textContent=''
 if(parts[1]&&dist>parts[1].start+10){
 gates=gates.filter(q=>q.d>dist);let old=parts.shift();scene.remove(old.root);old.root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});section(Math.round(parts.at(-1).start/span)+1)
 }
 let o=active(),msg=''
 if(o){
 if(o.buffer&&o.d-dist<=rate*.42){act(o.buffer);o.buffer=0}
 msg=o.k==='seal'?['← Jade','Centre jade','Jade →'][o.l+1]:o.k==='rift'&&o.ok?'✓ Leap ready':o.k==='gate'?(seals>=2?'Gate open':'Gate locked'):o.k==='turn'?o.ok?'✓ Turn set':o.dir<0?'← Turn left':'Turn right →':o.buffer?'✓ Ready':labels[o.k]
 }
 if(ride)msg='←  Steer on cable  →'
 $('cue').textContent=msg
 while(events.length&&events[0].d<=dist){
 let e=events.shift()
 if(e.k==='rift'){
 if(!e.ok)return over('Into the ravine','Swipe up when the jump cue appears.')
 air=.94;duck=0;points+=80
 }else if(e.k==='seal'){
 if(Math.abs(x-e.l*2)<1){seals++;points+=100;tell('Jade seal  '+seals+'/3')}
 }else if(e.k==='gate'){
 if(seals<2)return over('Gate locked','Collect two jade rings in the same courtyard.')
 lead=Math.min(100,lead+14)
 }else if(e.k==='turn'){
 seals=0;
 if(!e.ok)return over('Missed the corner',e.dir<0?'Swipe left at the turn sign.':'Swipe right at the turn sign.')
 lane=0;tell('Clean corner  +100');points+=100
 }else if(e.k==='zip'){
 if(!air)return over('Missed the cable','Swipe up under the glowing arch to cross the gap.')
 ride=44;duck=air=0
 }else if(e.k==='jump'&&!(air>.07&&air<.9))return over('Hit the barrier','Jump over the striped barricade.')
 else if(e.k==='slide'&&!duck)return over('Hit the shutter','Swipe down to slide under the blue arrows.')
 else if(e.k==='block'&&Math.abs(e.l*2-x)<1.18)return over('Crash','Red crosses block the whole lane. Dodge sideways.')
 }
 lead-=step*(world===1?.091:.127)
 while(coins.length&&coins[0].d<=dist){
 let o=coins.shift();o.coin.visible=false
 if(Math.abs(o.l*2-x)>(selected%3===2?1.38:.98))continue
 let value=o.pink?(selected%3===1?10:5):1
 bank+=value;points+=10*value;lead=Math.min(100,lead+(o.blue?(selected%3===0?24:12):.65))
 if(o.blue)tell('Blue boost  •  More distance from drone')
 if(o.pink)tell('Pink bonus  +'+value)
 }
 if(lead<=0)return over('Caught by the drone','Follow the blue coins to build a lead.')
 $('stats').innerHTML=Math.floor(dist)+' m　 ◆ '+bank+'　 '+(points+Math.floor(dist))+' pts<br><small>'+(world===1?'FROSTFALL':world===2?'JADE '+Math.min(2,seals)+'/2':['NEON STREETS','ROOFTOPS','NIGHT MARKET'][Math.floor(dist/span)%3])+' · DRONE GAP</small><progress max=100 value="'+lead+'"></progress>'
}
function modal(title,copy,action,fn){
 dlg.innerHTML='<h2>'+title+'</h2><p>'+copy+'</p><button class=go>'+action+'</button><button>Choose runner</button>'
 dlg.firstElementChild.nextElementSibling.nextElementSibling.onclick=()=>{dlg.close();fn()}
 dlg.lastElementChild.onclick=home;dlg.showModal()
}
function over(title,copy){
 state='done';best=Math.max(best,Math.floor(dist));try{localStorage[world?"runBest"+world:"seoulBest"]=best}catch{}
 modal(title,copy+'<br><br>'+Math.floor(dist)+' m · '+bank+' coins · '+(points+Math.floor(dist))+' pts<br>Best distance '+best+' m','Run again',start)
}
function choose(i){
 selected=i;$('picker').innerHTML='<img src="'+cast[i][1]+'.webp"> '+cast[i][0]+' ▾';build();$('portrait').src=cast[i][1]+'.webp';$('perk').textContent=cast[i][4]
 Array.from($('cast').children).forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j));paint()
}
function home(){
 dlg.close();state='menu';$('play').hidden=true;$('menu').hidden=false;$('best').textContent='PERSONAL BEST   /   '+best+' M';reset();choose(selected)
}
function start(){
 reset();$('play').hidden=false;$('menu').hidden=true;state='run';last=performance.now()
}
function pause(){if(state==='run'){state='pause';modal('Paused','Back view shows the runner from behind. Choose Portrait run to see the face during play. Swipe or use arrow keys. Red × means change lanes.','Resume',()=>{last=performance.now();state='run'})}}
$('pause').onclick=pause
$('picker').onclick=()=>{$('cast').hidden=!$('cast').hidden}
$('face').onclick=()=>{showFace=!showFace;$('face').textContent=showFace?'Portrait run':'Back view'}
$('world').onchange=e=>{
 world=+e.target.value;best=0;try{best=+localStorage[world?"runBest"+world:"seoulBest"]||0}catch{}
 $('setting').textContent=settings[world].toUpperCase();$('tip').textContent=tips[world];home()
}
$('pace').onclick=()=>{$('pace').textContent=['Relaxed','Normal','Expert'][pace=(pace+1)%3]}
$('rules').onclick=()=>modal('Stay ahead',tips[world]+'<br><br>Back view shows the runner from behind. Choose Portrait run to see the face during play. Swipe or use arrow keys. Dodge red crosses, jump striped barriers and slide under shutters. Swipe with the turn cue to commit to a corner. Jump to grab the cable and steer across the rooftops.<br><br>One crash ends your run. The drone closes in as you run. Gold buys a little distance, blue pushes it back and pink pays extra. P pauses.','Start run',start)
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else host.requestFullscreen?.().catch(()=>{$('full').textContent='Unavailable'})}
if(!host.requestFullscreen)$('full').hidden=true
cast.forEach(([name,id],i)=>{let b=document.createElement('button');b.innerHTML='<img alt="" src="'+id+'.webp"><br>'+name;b.onclick=()=>{choose(i);$('cast').hidden=true};$('cast').append(b)})
Array.from($('pad').children).forEach((b,i)=>b.onpointerdown=()=>act([-1,2,-2,1][i]))
let touch
host.onpointerdown=e=>{if(state==='run'&&!e.target.closest('button')){touch=[e.clientX,e.clientY];host.setPointerCapture(e.pointerId)}}
host.onpointermove=e=>{if(!touch)return;let x=e.clientX-touch[0],y=e.clientY-touch[1];if(Math.max(Math.abs(x),Math.abs(y))>=16){act(Math.abs(x)>Math.abs(y)?Math.sign(x):-2*Math.sign(y));touch=null}}
host.onpointerup=host.onpointercancel=()=>touch=null
document.onkeydown=e=>{if(e.repeat)return;if(e.key==='p'||e.key==='Escape')pause();else act({ArrowLeft:-1,ArrowRight:1,ArrowUp:2,ArrowDown:-2,a:-1,d:1,w:2,s:-2}[e.key])}
dlg.oncancel=e=>e.preventDefault()
document.onvisibilitychange=()=>{if(document.hidden)pause()}
let menuTime=0,last=performance.now()
function loop(now){
 let dt=Math.min(.09,Math.max(0,(now-last)/1000));last=now
 if(state==='run'){while(dt>0&&state==='run'){tick(Math.min(dt,.01));dt-=.01}paint()}
 else if(state==='menu'&&now-menuTime>48){time+=.05;menuTime=now;paint()}
 requestAnimationFrame(loop)
}
$('start').onclick=start;home();$('start').disabled=false;requestAnimationFrame(loop)
