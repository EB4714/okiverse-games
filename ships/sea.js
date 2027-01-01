const seas='Tropical Paradise|Midnight Ocean|Stormy Seas|Arctic Waters|Volcanic Islands|Pirate Cove|Neon Harbour|Imperial Coast|Cherry Blossom Bay|Haunted Waters|Sunset Archipelago|Military Radar|Fantasy Ocean|Luxury Marina|Deep Abyss'.split('|')
function paint(cv,s){
let c=cv.getContext('2d'),r=213+s,R=n=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296*n),each=(n,f)=>{for(let i=0;i<n;i++)f(i)}
let [top,hue,water]=['1682b9 94f9ec 10a8a5','0a1137 444c97 203967','202739 798798 445263','559bc5 dbfff9 399abc','291127 ed532b 742b39','633040 febc72 336576','230a50 e53590 2d3084','315886 ffcb94 396271','995da0 ffc4c9 926795','152535 9bb7a6 28545b','63266e ff9246 cb4662','012126 064744 003635','462782 f59acb 4c4eae','20446a ffc598 196885','010925 09578b 122c66'][s].split(' ').map(x=>'#'+x)
cv.width=900;cv.height=380
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(p,f,t){let a=new Path2D('M'+p);if(t){c.strokeStyle=f;c.lineWidth=t;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}}
function oval(x,y,w,h,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
function grad(y,z,a,b){let g=c.createLinearGradient(0,y,0,z);g.addColorStop(0,a);g.addColorStop(1,b);return g}
let ink='#101929',snow='#c6fafa',gold='#ffdb8a'
rect(0,0,900,216,grad(0,216,top,hue));rect(0,216,900,164,grad(216,380,water,'#071627'))
each(520,()=>rect(R(900),216+R(165),R(42),1+R(2),'#ebffff27'))
function isle(x,y,f){path(x+' '+y+' q38 -66 90 -40 q58 -78 140 40Z',f)}
function boat(x,y,k,f){c.save();c.translate(x,y);c.scale(k,k);path('-106 0H104L64 31H-63Z',f);path('-53 -54H32L62 -9H-76Z',f);rect(-17,-122,6,73,f);rect(-36,-89,49,5,f);each(4,i=>rect(i*20-44,-41,12,10,gold));c.restore()}
switch(s){
case 0:oval(745,270,210,25,'#ffe3a4');each(3,i=>{let x=635+i*105;c.save();c.translate(x,270);c.rotate(.3-i*.3);path('0 0Q40 -103 0 -173Q56 -132 22 0','#502e32');c.translate(0,-175);each(8,()=>{c.rotate(.78);path('0 0Q54 -46 96 14Q40 -5 0 12','#125453')});c.restore()});break
case 1:case 10:oval(655,s===1?106:188,s===1?59:109,s===1?59:109,s===1?snow:gold);each(97,()=>rect(656+R(100)-50,218+R(147),R(53),2,'#ffefbe66'));if(s===1){each(145,()=>oval(R(900),R(190),1,1,snow));boat(798,243,.58,ink)}else each(6,i=>isle(i*185-50,222+R(54),i%2?ink:'#482744'));break
case 2:path('695 0L574 99H640L570 212L720 66H657L765 0',snow);each(220,()=>{let x=R(930);path(x+' '+R(380)+'l-13 38','#bacde266',2)});boat(754,268,.9,ink);break
case 3:each(7,i=>{c.save();c.translate(i*162-58,224+R(74));path('0 0L46 -82L119 -99L187 4Z',snow);path('46 -82L69 -36L119 -99L187 4L83 7Z','#75c0df');c.restore()});break
case 4:path('380 220L566 151L663 53L742 62L815 168L900 209V234Z',ink);path('661 53L631 119L656 107L614 204L707 98L683 111L723 61','#ff7a28');each(80,()=>oval(596+R(235),R(175),2,3,gold));break
case 5:path('900 0H808Q691 73 778 244L900 316Z',ink);rect(602,38,6,222,ink);path('608 48L696 61L684 115L608 100Z',ink);oval(646,77,16,14,'white');for(let x of [639,653])oval(x,76,4,5,ink);path('594 98L491 220H591Z',gold);path('465 234H748L674 283H528Z','#3c1c22');break
case 6:each(33,i=>{let x=i*29,y=R(159)+30,f=i%2?'#61ecff':'#ff53ca';rect(x,y,29,218-y,ink);rect(x,y,4,217-y,f);each(9,j=>{rect(x+9,y+j*15,12,4,f);rect(x+R(12),224+R(122),26,3,f+'88')})});break
case 7:each(4,i=>{let y=72+i*45;rect(615-i*14,y,126+i*28,43,'#9f3238');each(6,j=>rect(630+j*17,y,9,35,gold));path((570-i*21)+' '+(y-34)+'q100 40 110 -20 q16 56 '+(110+i*40)+' 20l-33 45H600Z',ink)});break
case 8:path('10 265Q484 0 890 259','#9b2847',22);path('10 220Q484 -45 890 214','#9b2847',8);each(32,i=>rect(12+i*27,218-Math.sin(i*.1)*121,6,48,'#9b2847'));each(270,()=>oval(787+R(384)-192,R(90),R(24),13,R(1)<.5?'#ef81ab':'#ffdbea'));each(68,()=>oval(R(900),R(380),5,2,'#ffcedb'));break
case 9:boat(690,211,1.35,'#143239');each(39,()=>oval(R(900),132+R(180),196,11,'#cdfcdf15'));break
case 11:rect(0,0,900,380,'#03272a');each(30,i=>{rect(i*34,0,1,380,'#20705f');rect(0,i*34,900,1,'#20705f')});each(5,i=>{c.beginPath();c.arc(646,196,45*i,0,7);c.strokeStyle='#54ff9f';c.stroke()});path('646 196L766 61L825 162Z','#60ff9980');each(16,()=>oval(502+R(288),R(362),4,4,gold));break
case 12:each(5,i=>{c.save();c.translate(i*183+43,55+R(110));path('-77 0L0 90L86 0','#62287a');oval(0,0,82,17,'#76dab5');rect(-5,0,14,186,'#a2ffff88');c.restore()});break
case 13:each(8,i=>{rect(349+i*71,100+R(76),59,120,'#eee2c6')});each(3,i=>{let x=387+i*178;path(x+' 273l82 -169v169Z','white');path(x+' 278h151l-36 20h-93Z',ink)});break
case 14:rect(0,0,900,380,grad(0,380,'#114580','#030d31'));each(12,()=>{let x=R(900),y=R(285);oval(x,y,29,24,'#73f7fb66');each(5,i=>path((x-20+i*9)+' '+y+'q19 28 0 68','#92dfff88',2))})
}
}
