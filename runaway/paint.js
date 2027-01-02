const canvas=document.getElementById('screen'),ctx=canvas.getContext('2d'),back=document.createElement('canvas'),images={}
back.width=810;back.height=1140
let c=ctx,lastWorld=-1
const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
function ellipse(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
function poly(col,...p){c.fillStyle=col;c.beginPath();for(let j=0;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fill()}
function text(t,x,y,size,col='#fff',width=520){c.fillStyle=col;c.font='900 '+size+'px system-ui';c.textAlign='center';c.fillText(t,x,y,width)}
function img(id){if(!images[id]){let im=images[id]=new Image();im.src=id===-1?db.hero.src:'data:image/webp;base64,'+portraits[id]}return images[id]}
function face(id,x,y,r,col){
 let im=img(id);ellipse(x,y,r+4,r+4,col)
 if(!im.naturalWidth)return
 c.save();c.beginPath();c.arc(x,y,r,r,0,7);c.clip()
 let s=Math.min(im.width,im.height);c.drawImage(im,(im.width-s)/2,(im.height-s)*.32,s,s,x-r,y-r,r*2,r*2);c.restore()
}
function sky(i){
 let w=worlds[i],k=w.kind;c=back.getContext('2d');c.setTransform(1.5,0,0,1.5,0,0)
 let g=c.createLinearGradient(0,0,0,260);g.addColorStop(0,w.a);g.addColorStop(1,w.b);rect(0,0,540,760,g)
 ellipse(375,125,50,50,'#fff3c1bf')
 for(let j=1;j<95;j++)rect(j*137%540,j*j*17%189,2,2,'#fff9')
 for(let j=0;j<18;j++){
 let x=j*34-30,h=34+(j*j*31+i*13)%96
 if(['sea','tree','snow','palace','cave','castle'].includes(k))poly(w.a+'72',x-125,262,x,235-h,x+111,262)
 else{
 rect(x,252-h,32,h,w.a+'b5')
 for(let a=0;a<h-10;a+=11)for(let b=4;b<28;b+=9)if((j+b+a)%5<3)rect(x+b,255-h+a,5,6,w.d+'99')
 }}
 if(i===0||i===16){rect(231,97,6,145,'#373157');rect(233,49,2,75,'#ffe9ae');rect(220,108,28,22,'#352345');rect(220,114,28,5,w.d);ellipse(234,50,3,3,'#ff7799')}
 rect(0,236,540,540,k==='sea'?'#238cac':k==='snow'?'#d5e4fc':k==='tree'?'#626a54':w.a)
 for(let j=0;j<110;j++)rect(j*139%540,242+j*47%520,12+j%46,2,w.b+'38')
 if(['hall','shop','ring','rail','expo','comic'].includes(k)){
 poly(w.a,0,0,540,0,355,163,185,163)
 for(let j=0;j<6;j++)rect(125+j*22,25+j*25,290-j*44,7-j,w.d)
 }
 if(k==='palace'||k==='castle'||k==='school'){
 rect(170,153,200,86,w.a);for(let j=0;j<8;j++)rect(179+j*24,163,11,40,w.d)
 for(let j=0;j<3;j++){let x=154+j*84;rect(x,137,64,100,w.c);poly(w.a,x-20,146,x+32,k==='castle'?66:112,x+84,146);rect(x+20,166,24,71,w.a)}
 }
 if(k==='cave'){for(let j=0;j<14;j++)poly('#191033',j*44-20,0,j*44+12,30+(j*73)%111,j*44+63,0);for(let a=0;a<4;a++)ellipse(270,200,66-a*13,82-a*16,a%2?w.a:w.d)}
 c=ctx;lastWorld=i
}
function scenery(w,j){
 const k=w.kind,D=w.d,A=w.a,B=w.b,F='#16152c'
 ellipse(0,0,65,12,'#0b0d2755')
 if(['tree','snow','sea'].includes(k)){
 rect(-6,-126,12,126,'#75413c')
 if(k==='sea'){poly(j%2?'#ffe668':'#ff596e',-70,-92,0,-136,70,-92);poly('#fff4dc',-25,-92,0,-136,25,-92);rect(-40,-14,88,14,D)}
 if(k==='snow')for(let i=0;i<3;i++){let y=-30-i*43;poly('#187166',-58+i*10,y,0,y-90,58-i*10,y);poly('#f2ffff',-46+i*10,y-18,0,y-90,46-i*10,y-18)}
 if(k==='tree')for(let a=0;a<18;a++)ellipse(Math.sin(a*8)*40,-121+Math.cos(a*3)*27,27,25,['#f891b5','#ffe1df','#ffbdd3'][a%3])
 }else if(k==='cave'){for(let i=-1;i<=1;i++){let h=i?76:140;poly(D,24*i-16,0,24*i-21,-h*.7,24*i,-h,24*i+18,-h*.7,24*i+12,0);poly('#9844ed',24*i,0,24*i,-h,24*i+18,-h*.7,24*i+12,0)}}
 else if(k==='palace'||k==='castle'){
 rect(-16,-171,32,171,A);rect(-23,-30,46,30,F);rect(-45,-145,90,10,w.c);poly(F,-62,-146,0,-186,62,-146)
 for(let i of [-1,1]){rect(i*34,-137,2,45,F);ellipse(i*34,-99,15,24,k==='palace'?'#ff4938':D);rect(i*34-10,-100,20,5,'#fff09c')}
 }else if(k==='roof'){rect(-44,-65,88,65,'#494358');rect(-38,-58,76,53,'#89849b');for(let i=0;i<6;i++)rect(-30,-50+i*8,60,4,F);rect(-40,-120,15,60,A)}
 else if(k==='ring'){rect(-8,-172,16,172,F);for(let i=0;i<3;i++)rect(-71,-93+i*31,142,6,i===1?'white':'#fd5542');ellipse(0,-102,23,52,'#a52637');rect(-22,-123,44,13,D)}
 else if(k==='comic'||k==='expo'){
 rect(-46,-157,92,157,F);rect(-42,-151,84,144,'#fff6ed');face(ids[(j*7)%ids.length],0,-93,33,A);text(k==='comic'?'BAM!':'VOL '+(j%9+1),0,-28,22,A)
 }else{
 let h=k==='city'?220+j*71%186:k==='school'?158:180
 rect(-54,-h,108,h,F);rect(-49,-h+6,98,h-9,w.c)
 if(k==='rail'){rect(-52,-h,104,h-10,'#d8deeb');rect(-52,-52,104,16,D);rect(-40,-129,80,63,A);text('02',0,-83,30,D)}
 else if(k==='shop'){for(let a=0;a<4;a++){rect(-51,-a*36-9,102,6,D);for(let t=0;t<6;t++)rect(t*16-48,-a*36-35,12,24,[A,B,'#ef726c','#fede86'][(t+a+j)%4])}}
 else if(k==='hall'){rect(-42,-h+13,84,h-24,A);rect(-33,-h+22,66,h-48,B);rect(-26,-69,12,5,D);text(w.sign,0,-100,24,F,60)}
 else{
 for(let y=-h+14;y<-80;y+=25)for(let t=0;t<4;t++)rect(-43+t*23,y,16,16,(t+y+j)%3?B+'91':D)
 rect(-40,-59,80,59,A);rect(-28,-53,56,53,'#201935');rect(-1,-53,2,53,D)
 }
 if(j%2||k==='city'){c.shadowColor=D;c.shadowBlur=12;rect(-60,-h+28,120,34,D);c.shadowBlur=0;text(j%3?w.sign:['OPEN','♥','RUN'][j%5%3],0,-h+53,20,F,108)}
 }
}
function point(z,l){
 if(g.view===1)return [108+z*10,562,1]
 if(g.view===2)return [270+l*115,602-z*13,1]
 let t=Math.max(0,1-z/50),s=.09+.91*t*t
 return [270+l*124*s+(db.reduce?0:Math.sin((g.dist+z)*.032)*78*(1-t)),184+416*t*t,s]
}
function track(w){
 let offset=g.dist%4,base=Math.floor(g.dist/4)
 if(g.view===1){
 for(let j=0;j<8;j++){c.save();c.translate(j*115-g.dist*4%115,493);c.scale(1.24,1.24);scenery(w,j+Math.floor(g.dist*4/115));c.restore()}
 rect(0,491,540,269,w.c);rect(0,491,540,7,w.d)
 for(let j=0;j<9;j++)rect(j*80-g.dist*10%80,574,53,8,w.d)
 rect(0,635,540,125,w.a);return
 }
 for(let i=15;i>=-4;i--){
 let z=i*4-offset,j=base+i+8
 let strip=(l,r,color)=>{let a=point(z,l),b=point(z,r),u=point(z+4,r),v=point(z+4,l);poly(color,a[0],a[1]+1,b[0],b[1]+1,u[0],u[1],v[0],v[1])}
 strip(-1.58,1.58,w.c)
 if(j%2)strip(-1.5,1.5,'#ffffff09')
 for(let sign of [-1,1]){
 strip(sign*1.5,sign*1.58,j%2?w.d:'#fff4db')
 if(j%2)strip(sign*.488,sign*.512,'#fff8')
 if(j%3===0&&z<48){let [x,y,s]=point(z,sign*2.09);c.save();c.translate(x,y);c.scale(s,g.view===2?.67:s);scenery(w,j+(sign===1?1:0));c.restore()}
 }
 }
}
function object(o,w){
 let [x,y,s]=point(o.z,o.l);if(o.z>46||y<0)return
 c.save();c.translate(x,y);c.scale(s,s)
 let col='#ff576f'
 ellipse(0,0,29,7,'#100a2255')
 if(o.k==='coin'){ellipse(0,-28,14,18,'#ff9226');ellipse(0,-31,13,16,'#ffe979');text('✦',0,-25,16,'#df8214')}
 else if(o.k==='power'||o.k==='heart'||o.k==='flag'){ellipse(0,-34,25,25,o.k==='power'?'#8a49d6':o.k==='flag'?'#168858':'#e83774');text(o.k==='power'?'✦':o.k==='flag'?'⚑':'♥',0,-23,30)}
 else if(o.k==='slide'){rect(-44,-109,6,109,col);rect(38,-109,6,109,col);rect(-46,-111,92,58,'#271b48');rect(-46,-60,92,8,col);text('↓',0,-69,40)}
 else{
 let h=o.k==='wall'||o.k==='red'?100:40
 rect(-41,-h,82,h,'#451838');rect(-38,-h+4,76,h-10,col)
 for(let i=-35;i<30;i+=19)poly('#ffe5aa',i,-h+5,i+9,-h+5,i+17,-h+15,i+8,-h+15)
 if(h===100){rect(-33,-76,66,44,'#312448');text(o.k==='red'?'⚑':w.item,0,-49,19,'white',62);text('×',0,-9,23)}
 else text('↑',0,-8,25,'#271339')
 }
 c.restore()
}
function runner(){
 let [x,y]=point(0,g.x),jump=Math.sin(Math.PI*g.air/.78)*122,dy=0
 ellipse(x,y,38,10,'#0e071977')
 y-=jump
 const bob=db.reduce?0:Math.sin(g.dist*1.5)*4,col=['#5dffed','#ffe475','#ff7398','#b594ff'][db.skin]
 if(!db.reduce)for(let j=0;j<6;j++)ellipse(x+(g.view===1?-j*10:Math.sin(j+g.t*5)*12),y+j*6,6-j,6-j,col)
 c.save();c.translate(x,y+dy+bob)
 if(g.duck>0)c.scale(1,.52)
 if(g.buff[12]>0)c.globalAlpha=.6
 if(g.shield||safe()){ellipse(0,-57,53,66,'#7effff55')}
 let phase=db.reduce?0:Math.sin(g.dist*.92)
 for(let i of [-1,1]){
 let foot=i*12+phase*i*10
 rect(foot-5,-35,11,28-Math.max(0,i*phase*12),'#201831');rect(foot-7,-9-Math.max(0,i*phase*12),16,9,'#fafafa')
 ellipse(i*23,-41+phase*i*8,8,12,col)
 }
 poly(col,-19,-57,19,-57,21,-19,-21,-19);text('♥',0,-25,16,'#232140')
 face(g.runner,0,-82,33,col)
 if(db.skin)text(['','♛','★','✦'][db.skin],0,-112,27,col)
 c.restore()
}
function draw(){
 let w=worlds[g.world]
 if(lastWorld!==g.world)sky(g.world)
 c.setTransform(1,0,0,1,0,0);c.drawImage(back,0,0);c.scale(1.5,1.5);track(w)
 if(!db.reduce&&[6,17,12].includes(g.world))for(let j=0;j<42;j++)ellipse((j*127+g.t*17)%540,(j*71+g.t*49)%760,4,2,g.world===17?'white':'#ffd1e0')
 for(let i=g.items.length-1;i>=0;i--)object(g.items[i],w)
 runner()
 if(!playing)return
 rect(10,10,445,62,'#110e27ed');text(Math.floor(g.dist)+' m',79,49,24);text('◆ '+g.coins,207,49,23,'#ffd467');text(g.m===12?'∞':'♥'.repeat(g.hp),332,49,22,'#ff8094',110);text(Math.floor(g.score),416,49,16)
 rect(10,75,520,31,'#16122cde');text(goal(),270,97,17,'#fff3dc',510)
 if(g.m===2||g.m===3||bossing()){face(g.m===3?g.partner:ids[(g.boss*9+5)%ids.length],45,143,24,'#ffaf85');text(bossing()?bosses[g.boss]:g.m===2?'Lead '+Math.ceil(g.lead)+' m':nameOf(g.partner),160,150,16,'white',174)}
 if(g.line>0){rect(32,185,476,39,'#1d122be8');text(g.message,270,211,19,'#fff3b0',460)}
 let active=powers.filter((_,i)=>g.buff[i]>0)
 rect(10,659,520,35,'#110b25d9');text((g.shield?'◆ ':'')+(g.revive?'♡ ':'')+powers[talent(g.runner)]+' · '+(g.cool>0?Math.ceil(g.cool)+'s':'READY')+(active.length?'  /  '+active.join(' + '):''),270,682,17,'#86ffed',502)
}
