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
 let turn=g.items.find(o=>o.event==='bend'&&o.z<32)
 let bend=turn?turn.dir*Math.max(0,z-turn.z)*8:0
 return [270+bend+l*124*s+(db.reduce?0:Math.sin((g.dist+z)*.032)*78*(1-t)),184+416*t*t,s]
}
function track(w){
 let inside=rooms.includes(g.world);if(inside)room(w)
 let offset=g.dist%4,base=Math.floor(g.dist/4)
 if(g.view===1){
 if(!inside)for(let j=0;j<8;j++){c.save();c.translate(j*115-g.dist*4%115,493);c.scale(1.24,1.24);scenery(w,j+Math.floor(g.dist*4/115));c.restore()}
 rect(0,491,540,269,w.c);rect(0,491,540,7,w.d)
 for(let j=0;j<9;j++)rect(j*80-g.dist*10%80,574,53,8,w.d)
 rect(0,635,540,125,w.a);return
 }
 for(let i=15;i>=-4;i--){
 let z=i*4-offset,j=base+i+8
 let strip=(l,r,color)=>{let a=point(z,l),b=point(z,r),u=point(z+4,r),v=point(z+4,l);poly(color,a[0],a[1]+1,b[0],b[1]+1,u[0],u[1],v[0],v[1])}
 strip(-1.58,1.58,g.world===15?'#b5d2d0':w.c)
 let a=point(z,-1.57),b=point(z,1.57)
 line(a[0],a[1],b[0],b[1],1,'#16132833')
 if(j%2)strip(-1.5,1.5,'#ffffff09')
 for(let sign of [-1,1]){
 strip(sign*1.5,sign*1.58,j%2?w.d:'#fff4db')
 if(inside){
 strip(sign*.5,sign*.508,'#13132844')
 if(g.world===9)strip(sign*1.25,sign*1.36,'#ab3443')
 if(g.world===4)strip(sign*.87,sign*1.4,'#39203c')
 }else if(j%2)strip(sign*.488,sign*.512,'#fff8')
 if(!inside&&j%3===0&&z<48){let [x,y,s]=point(z,sign*2.09);c.save();c.translate(x,y);c.scale(s,g.view===2?.67:s);scenery(w,j+(sign===1?1:0));c.restore()}
 }
 }
}
function object(o,w){
 if(o.event)return special(o,w)
 if(o.high&&!g.flight)return
 let [x,y,s]=point(o.z,o.l);if(o.z>46||y<0)return
 c.save();c.translate(x,y-(o.high?100*s:0));c.scale(s,s)
 let col='#ff576f'
 ellipse(0,0,29,7,'#100a2255')
 if(o.k==='slide'&&g.world===9){bag(Math.sin(g.t*5)*12,-87,.55);text('↓',0,-18,30)}
 else if(o.k==='coin'&&o.gem){ellipse(0,-30,17,19,'white');ellipse(0,-30,15,17,o.gem===1?'#1489eb':'#ee3880');text(o.gem===1?'ϟ':'★',0,-23,21)}
 else if(o.k==='coin'){ellipse(0,-28,14,18,'#ff9226');ellipse(0,-31,13,16,'#ffe979');text('✦',0,-25,16,'#df8214')}
 else if(o.k==='power'||o.k==='heart'||o.k==='flag'){ellipse(0,-34,25,25,o.k==='power'?'#8a49d6':o.k==='flag'?'#168858':'#e83774');text(o.k==='power'?'✦':o.k==='flag'?'⚑':'♥',0,-23,30)}
 else if(o.k==='slide'){rect(-44,-109,6,109,col);rect(38,-109,6,109,col);rect(-46,-111,92,58,'#271b48');rect(-46,-60,92,8,col);text('↓',0,-69,40)}
 else prop(g.world,o.k)
 c.restore()
}
function line(x,y,u,v,width,color){
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
}
const rooms=[4,8,9,11,13,14,15,18,19]
function room(w){
 let i=g.world,shop=i===15,ring=i===9,light=shop||i===8
 let wall=light?'#98c8cb':ring?'#442836':w.a
 let shade=c.createLinearGradient(0,0,0,460);shade.addColorStop(0,'#111526');shade.addColorStop(1,wall)
 rect(0,0,540,760,shade)
 let side=g.view===1
 for(let j=0;j<10;j++){
 let y=side?170:213-j*j*4
 rect(side?j*70:270-8-j*8,y,side?55:16+j*16,4+j,light?'#edffff':'#ffdda2')
 }
 if(!side&&g.view===0){rect(229,215,82,59,wall);rect(245,224,50,50,'#161932');text(w.sign,270,243,11,w.d,48)}
 for(let sign of [-1,1])for(let j=13;j>=-2;j--){
 let z=j*4-g.dist%4,n=j+Math.floor(g.dist/4)+3
 let [x,y,s]=side?[j*136-g.dist*34%136,490,1]:point(z,sign*1.61)
 if(side&&sign<0||y<0)continue
 c.save();c.translate(x,y);c.scale(side?1:sign*s,s)
 let b=side?0:-4
 rect(b,-450,190,455,wall)
 rect(b,-430,13,430,'#0e122656')
 rect(b,-35,190,35,'#15172a')
 if(shop||i===19||i===18){
 for(let a=0;a<5;a++){
 let h=-45-a*56
 rect(0,h-52,153,52,'#233448')
 for(let t=0;t<7;t++){
 let color=['#e9ad47','#fc7660','#53c6ac','#f5eed9','#9682e4'][(n+a+Math.floor(t/3))%5]
 rect(5+t*21,h-39,18,39,color);rect(6+t*21,h-31,14,12,'#fff9');rect(6+t*21,h-40,10,4,'#fff')
 }
 rect(-5,h,160,9,'#e5ecea');rect(-5,h+5,160,5,'#607088')
 }
 rect(0,-352,152,35,w.d);if(i===18||i===19)face(ids[n%ids.length],54,-222,50,'white')
 }else if(ring){
 for(let h of [55,89,120])rect(0,-h,180,7,h===89?'white':'#ff4659')
 rect(32,-165,13,165,'#111122')
 if(n%2){line(31,-419,31,-273,4,'#afa9a7');bag(32,-175,1)}
 }else if(i===11){
 poly('#221545',0,0,18,-330,161,-440,170,0);poly(w.d,12,-20,41,-172,55,-120,36,-35)
 }else{
 rect(8,-310,122,265,i===4?'#a56d49':w.c);rect(15,-301,108,248,i===4?'#433857':i===13?'#631537':'#273552')
 if(i===4||i===13){for(let a=0;a<4;a++)rect(19+a*27,-297,3,240,'#ffc782');ellipse(44,-180,24,52,'#ffd692');rect(41,-184,6,140,'#fddb93')}
 else{rect(23,-252,91,96,'#a8e2ed');rect(65,-302,5,250,'#202e40');rect(25,-136,20,7,w.d);if(i===8)text('✚',66,-199,44,'#eb4956')}
 }
 rect(-5,-390,168,8,w.d)
 c.restore()
 }
}
function bag(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 let grad=c.createLinearGradient(-30,0,30,0);grad.addColorStop(0,'#711935');grad.addColorStop(.38,'#ff5950');grad.addColorStop(1,'#781228')
 line(0,-74,0,55,56,grad);rect(-28,-64,56,18,'#262137');rect(-28,34,56,10,'#fff4cb');text('KO',0,-8,21);c.restore()
}
function prop(i,k){
 let low=k==='jump',h=low?39:91
 c.save();c.scale(1,h/90)
 if(i===9){
 if(low){rect(-48,-45,96,9,'#ced7df');for(let x of [-36,36]){rect(x-10,-83,20,83,'#171724');rect(x-6,-82,5,80,'#777991')}}
 else{line(0,-230,0,-91,3,'#ddd');bag(0,-48,.62)}
 }else if([0,2,3,12].includes(i)){
 rect(-44,-55,88,50,i===0?'#ffc33a':'#413b58');poly('#242b46',-44,-54,-30,-86,30,-86,44,-54);poly('#7eafbc',-36,-59,-26,-81,26,-81,36,-59)
 for(let x of [-35,35]){rect(x-8,-16,16,16,'#16172d');rect(x-8,-45,16,10,'#ff5252')}rect(-16,-32,32,12,'#eee')
 }else if([4,6,13].includes(i)){
 line(-32,-63,32,-63,43,i===4?'#d48e5c':'#865245');rect(-44,-39,88,32,'#603349');line(-40,-39,40,-39,20,'#ffbe84');for(let x of [-41,41])line(x,-45,x,-4,12,'#402639')
 }else if([10,11,17].includes(i)){
 for(let x of [-22,17]){poly('#68c8ee',x-22,-12,x,-91,x+21,-34,x+6,0);poly('#dbffff',x-22,-12,x,-91,x+4,-40)}
 }else{
 let color=['#e8a545','#c14454','#5391aa'][i%3]
 rect(-39,-73,78,70,color);poly('#ffda92',-39,-73,-28,-89,28,-89,39,-73);rect(-8,-73,16,68,'#ffe1a9');rect(-39,-14,78,9,'#30152766')
 if(i===15){for(let x of [-29,-8,13]){rect(x,-86,16,54,'#177268');rect(x,-93,12,10,'#fcc')};rect(-42,-47,84,40,'#de6433');rect(-23,-38,46,10,'#541f38')}
 if(i===8)text('✚',0,-26,44,'#ef324f')
 }
 c.restore()
 ellipse(0,-h-15,16,16,low?'#087864':'#ba2745');text(low?'↑':k==='red'?'⚑':'×',0,-h-8,22)
}
function athlete(x,y,rival=false){
 let side=g.view===1,zip=g.flight>0&&g.ride==='zip',air=g.air>0||g.flight>0,duck=g.duck>0
 let swing=air?.7:Math.sin(g.dist*1.14),lift=air?0:Math.abs(swing)*6
 let coat=rival?'#c13d5b':['#3bc9bc','#ffbc54','#e44777','#9382fe'][db.skin],ink='#141629',skin='#df9b77'
 c.save();c.translate(x,y-lift);c.scale(.89,.89)
 if(duck){c.translate(-38,0);c.rotate(1.05);c.scale(.7,.57)}
 c.rotate(side?.12:(g.l-g.x)*.22)
 for(let d of [-1,1]){
 let f=d*swing,k=side?f*31:d*(13+5*f),foot=side?k-19+f*9:d*(15-6*f),h=-49-f*12,a=-8-Math.max(0,-f)*39
 line(d*9,-87,k,h,20,ink);line(k,h,foot,a,14,'#20223a');line(k-4,h,foot-4,a,3,'#464867')
 line(foot-4,a,foot+9,a-2,12,'#f6f1e6');line(foot-4,a+4,foot+9,a+2,4,coat)
 }
 poly(ink,-26,-139,0,-148,26,-139,17,-80,-17,-80)
 poly(coat,-24,-137,0,-145,24,-137,14,-91,-15,-91)
 poly('#12112c66',-23,-136,-3,-101,18,-120,14,-92,-15,-92)
 for(let d of [-1,1]){
 let elbow=side?-d*swing*26:d*32,hand=side?elbow+23:d*(zip?20:34),h=zip?-163:-106-d*swing*13
 line(d*19,-132,elbow,h,15,coat);line(elbow,h,hand,zip?-193:h-17+d*swing*21,11,ink);ellipse(hand,zip?-193:h-17+d*swing*21,6,7,skin)
 }
 line(-12,-141,12,-141,12,'#eeeaf5');text('V',0,-112,19)
 rect(-8,-157,16,12,skin)
 let hair=['#251d30','#563631','#b98854','#242135','#73534f'][Math.abs(g.runner)%5]
 ellipse(0,-163,16,18,skin);ellipse(-1,-168,18,19,hair)
 for(let i=-14;i<16;i+=6)poly(hair,i-5,-170,i+2,-148-Math.abs(i)*.36,i+7,-169)
 line(-12,-176,3,-182,3,'#ffffff35')
 if(zip)line(-27,-195,27,-195,6,'#f8c75b')
 c.restore()
}
function runner(){
 let [x,y]=point(0,g.x),jump=g.flight>0?Math.sin(Math.PI*g.flight/35)*(g.ride==='zip'?126:194):Math.sin(Math.PI*g.air/.78)*119
 ellipse(x,y,35,9,'#100e2866')
 if(g.m===2&&!g.escaped){c.save();c.translate(g.view===1?-g.lead*3:48, g.view===1?0:55+g.lead*4);athlete(x,y,true);c.restore()}
 if(g.flight>0&&g.ride==='zip')line(x,y-jump-173,...point(40,g.x).slice(0,2),5,'#30273a')
 athlete(x,y-jump)
 face(g.runner,493,146,28,'#fff1ce')
}
function special(o,w){
 let [x,y,s]=point(o.z,0)
 c.save();c.translate(x,y);c.scale(s,s)
 if(o.event==='bend'){
 let edge=o.dir*500
 poly(w.c,-180*o.dir,0,edge,0,edge,-137,-180*o.dir,-137)
 line(0,-8,edge,-8,9,w.d)
 for(let a=-2;a<=2;a++){rect(a*72-35,-95,70,95,'#1d2038');text(o.dir>0?'❯':'❮',a*72,-26,58,o.ready?'#68ffd3':'#ffd45e')}
 }else if(o.event==='duck'){
 line(-190,-96,190,-96,10,'#ffd586')
 for(let j=-1;j<=1;j++){let u=j*117+Math.sin(g.t*5)*19;if(g.world===9)bag(u,-85,.48);else ellipse(u,-82,44,32,w.d);text('↓',u,-22,30)}
 }else if(o.event==='rush'){
 rect(o.l*124-49,-46,98,46,'#17baa9');text(g.view===1?'↑':'⚡',o.l*124,-8,30)
 }else{
 if(o.event==='zip'){line(0,-159,0,-320,5,'#302839');line(0,-159,0,-119,4,'#35384c');line(-37,-119,37,-119,8,'#ffcf55')}
 rect(-165,-16,330,18,'#13ad97');for(let j=-1;j<=1;j++)text('↑',j*109,-19,37)
 }
 c.restore()
}
function cue(){
 let o=promptEvent();if(!o)return
 let label=o.queued?'Ready!':{zip:'↑   Jump for zipline',spring:'↑   Spring jump',duck:'↓   Slide',bend:o.ready?'Turn locked':o.dir>0?'Turn right   →':'←   Turn left',rush:g.view===1?'↑   Jump boost':['Left lane','Centre lane','Right lane'][o.l+1]+'   ⚡'}[o.event]
 rect(122,250,296,48,'#131328ef');text(label,270,282,24,'#fff1b6')
}
function draw(){
 let w=worlds[g.world]
 if(lastWorld!==g.world)sky(g.world)
 c.setTransform(1,0,0,1,0,0);c.drawImage(back,0,0);c.scale(1.5,1.5);c.save()
 if(g.bankTime>0&&!db.reduce){c.translate(270,380);c.rotate(-g.bank*.16*Math.sin(g.bankTime*4.62));c.translate(-270,-380)}
 track(w)
 if(!db.reduce&&[6,17,12].includes(g.world))for(let j=0;j<42;j++)ellipse((j*127+g.t*17)%540,(j*71+g.t*49)%760,4,2,g.world===17?'white':'#ffd1e0')
 for(let i=g.items.length-1;i>=0;i--)object(g.items[i],w)
 c.restore();runner();cue()
 if(!playing)return
 rect(10,10,445,62,'#110e27ed');text(Math.floor(g.dist)+' m',79,49,24);text('◆ '+g.coins,207,49,23,'#ffd467');text(g.m===12?'∞':'♥'.repeat(g.hp),332,49,22,'#ff8094',110);text(Math.floor(g.score),416,49,16)
 rect(10,75,520,31,'#16122cde');text(goal(),270,97,17,'#fff3dc',510)
 if(g.m===2||g.m===3||bossing()){face(g.m===3?g.partner:ids[(g.boss*9+5)%ids.length],45,143,24,'#ffaf85');text(bossing()?bosses[g.boss]:g.m===2?g.escaped?'Escaped!':'Lead '+Math.ceil(g.lead)+' m':nameOf(g.partner),160,150,16,'white',174)}
 if(g.line>0){rect(32,185,476,39,'#1d122be8');text(g.message,270,211,19,'#fff3b0',460)}
 let active=powers.filter((_,i)=>g.buff[i]>0)
 rect(10,659,520,35,'#110b25d9');text((g.shield?'◆ ':'')+(g.revive?'♡ ':'')+powers[talent(g.runner)]+' · '+(g.cool>0?Math.ceil(g.cool)+'s':'READY')+(active.length?'  /  '+active.join(' + '):''),270,682,17,'#86ffed',502)
}
