function tile(c,g,i){
const [,palette,t]=lands[g.land], [f,edge,base,mid,hi]=palette.split(' ').map(a=>'#'+a),r=rng((i+1)*43217+g.seed),R=n=>r()*n
const box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)},dot=(x,y,s,k)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,s,0,7);c.fill()},line=(x,y,a,b,k,w=1)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()},poly=(k,...p)=>{c.fillStyle=k;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()},bloom=(x,y,k)=>{for(let a=0;a<6;a++)dot(x+Math.sin(a*1.047)*4,y+Math.cos(a*1.047)*4,3,k);dot(x,y,2,'#ffe7ac')}
let x=21+R(20),y=18+R(19),shade='#0003',light='#fff3'
c.save();c.beginPath();c.rect(0,0,64,64);c.clip()
if(g.floor[i]){
 box(0,0,64,64,edge);box(0,0,63,63,f)
 for(let j=0;j<4;j++){let y=j*16;box(0,y,64,1,shade);box(0,y+1,64,1,light);box(R(55),y,1,16,shade)}
 for(let j=0;j<25;j++)box(R(64),R(64),R(10),1,r()<.5?'#0002':'#fff2')
 if(!g.floor[i-g.n]){box(0,0,64,9,'#100a2244');box(0,0,64,4,shade)}
 if(!g.floor[i-1])box(0,0,5,64,shade)
 if(t==='petal'||t==='rose')for(let j=0;j<3;j++)dot(R(64),R(64),1.7,r()<.5?hi:mid)
 if(['neon','lab','stars'].includes(t))for(let j of [4,56])box(j,54,4,2,hi)
 c.restore();return}
box(0,0,64,64,edge);box(1,0,62,57,base);box(2,1,60,48,mid);box(3,2,58,3,light);box(4,45,55,4,shade)
switch(t){
case'pine':case'petal':case'rose':
 box(0,0,64,60,base)
 for(let j=0;j<13;j++){let a=R(68),b=R(58),s=9+R(10);dot(a,b+5,s,edge);dot(a,b,s,mid);dot(a-3,b-3,s*.7,light)}
 if(t==='pine'){for(let j=0;j<3;j++){let b=55-j*13,w=24-j*5;poly(base,x-w,b,x,b-28,x+w,b);poly(mid,x-w,b-5,x,b-28,x+1,b-9);line(x-w,b-5,x,b-28,hi,2)}}else for(let j=0;j<4;j++)bloom(R(60),R(50),hi)
 break
case'books':for(let j=0;j<2;j++){box(3,j*25+3,58,22,edge);for(let k=0;k<7;k++){let h=12+R(10),a=5+k*8,b=25+j*25-h;box(a,b,7,h,['#723542','#316264',mid,'#a98450'][Math.floor(R(4))]);box(a,b+4,7,2,hi);box(a,b,1,h,light)}}break
case'tile':for(let j=0;j<7;j++){box(j*10,0,8,48,base);box(j*10,1,4,46,'#536477');dot(j*10+4,47,4,'#839090')}if(r()<.44){line(32,0,32,16,hi,2);dot(32,26,15,mid);box(26,12,12,4,hi);box(26,37,12,4,hi);line(32,40,32,53,hi,3);dot(29,23,7,'#ffab54')}break
case'sea':case'pond':case'coral':
 box(0,0,64,64,base);for(let j=0;j<14;j++){let a=R(64),b=R(64);line(a,b,a+13,b-2,mid,3);line(a+5,b-3,a+9,b-4,light)}
 if(t==='pond'){dot(x,y,15,mid);poly(base,x,y,x+18,y,x+14,y+8);if(r()<.6)bloom(x-7,y-4,'#ffc4da')}
 if(t==='coral'){for(let j=0;j<5;j++){let a=10+R(42),b=12+R(25);line(x,59,a,b,hi,4);line(a,b,a-5,b-8,hi,3);dot(R(60),R(60),3,light)}}
 if(t==='sea'&&r()<.35){dot(x,y,14,edge);dot(x,y,11,'#93613f');dot(x,y,8,'#c08c5b');dot(x,y,4,'#805038')}break
case'barrel':for(let a of [17,46]){dot(a,y+6,15,edge);dot(a,y,15,hi);dot(a,y,13,base);dot(a,y,10,mid);for(let k=-5;k<=5;k+=5)line(a+k,y-9,a+k,y+9,base)}break
case'ice':case'crystal':for(let j=0;j<4;j++){let a=11+j*14,b=R(21);poly(base,a-9,45,a,b,a+10,43,a,54);poly(hi,a-8,42,a,b,a,48);poly(light,a,b,a+9,41,a,34)}break
case'neon':box(5,5,53,40,edge);c.shadowBlur=9;c.shadowColor=hi;box(9,8,4,32,hi);box(10,8,37,3,hi);for(let j=0;j<3;j++)box(20,17+j*8,R(29),3,'#58eaff');break
case'glass':dot(32,24,21,edge);for(let j=0;j<8;j++){let a=j*Math.PI/4;dot(32+13*Math.cos(a),24+13*Math.sin(a),6,j%2?hi:'#829bfc')}dot(32,24,6,'#ffdd78');break
case'gold':case'gear':dot(32,25,24,edge);for(let j=0;j<12;j++){let a=j*Math.PI/6;line(32,25,32+22*Math.sin(a),25+22*Math.cos(a),hi,4)}dot(32,25,18,mid);dot(32,25,14,base);dot(32,25,6,hi);if(t==='gold')for(let j=0;j<5;j++)box(6+j*11,48,7,4,hi);break
case'cap':box(0,0,64,58,base);for(let a of [15,35,50]){let b=12+R(20);box(a-4,b,8,47-b,hi);dot(a,b,12,mid);dot(a-4,b-3,3,'#fff');dot(a+5,b,2,hi);box(a-12,b+6,24,2,hi)}break
case'lab':box(7,5,50,40,base);box(12,9,40,32,'#173841');for(let j=0;j<3;j++)box(15,13+6*j,12,2,hi);box(38,13,5,19,hi);box(31,20,19,5,hi);box(27,46,10,4,'#ff7360');break
case'lava':box(0,0,64,59,hi);for(let j=0;j<9;j++){let a=R(64),b=R(60);dot(a,b,16,mid);dot(a,b-3,15,base);dot(a,b-5,12,edge)}break
case'stars':box(0,0,64,61,base);for(let j=0;j<12;j++)dot(R(64),R(55),R(1.7),hi);dot(x,y,13,mid);dot(x-4,y-4,8,light);line(x-19,y+7,x+19,y-7,hi,2);break
case'stone':for(let j=0;j<3;j++){let a=R(50);box(0,j*17,64,2,base);box(a,j*17,2,17,base);box(0,j*17+2,64,2,hi)}poly(base,17,1,30,24,22,25,40,49,30,28,36,27);break}
c.restore()}
