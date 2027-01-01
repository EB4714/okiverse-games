// Draw once per resize. Landscape layers stretch, decorative details keep their proportions.
function scenery(cv,s){
 const c=cv.getContext('2d'),w=cv.width,h=cv.height
 let seed=s*2143+71,R=(n=1)=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296*n)
 const each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f();c.save();c.translate(1000,0);c.scale(-1,1);f();c.restore()}
 const dot=(x,y,r,f,b=r,a=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,b,a,0,Math.PI*2);c.fill()}
 const box=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)}
 const path=(str,f,t=0)=>{let p=new Path2D('M'+str);if(t){c.lineWidth=t;c.strokeStyle=f;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}}
 const ramp=(grad,arr)=>{arr.forEach((v,i)=>grad.addColorStop(i/(arr.length-1),v));return grad}
 const fade=(y,b,...cols)=>ramp(c.createLinearGradient(0,y,0,b),cols)
 const halo=(x,y,r,f)=>dot(x,y,r,ramp(c.createRadialGradient(x,y,0,x,y,r),[f,f.slice(0,7)+'00']))
 const spot=(x,y,f,z=1)=>{c.save();c.translate(x,y);let k=Math.min(1.5,Math.max(.57,h*1.25/w));c.scale(k*z,z);f();c.restore()}
 const star=(x,y,r,col)=>spot(x,y,()=>path('0 -12 Q1 -1 8 0 Q1 1 0 12 Q-1 1 -8 0 Q-1 -1 0 -12',col),r/12)
 const gold='#ffda94',dark='#171329',white='#fff2d6'
 const hills=(y,fill,a)=>{let p='-40 820 V'+y;for(let i=0;i<1100;i+=80)p+=' Q'+i+' '+(y-R(a))+' '+(i+40)+' '+(y-R(a));path(p+' V820Z',fill)}
 const floor=(y,col)=>{box(0,y,1000,800-y,fade(y,800,...col));each(25,i=>path('500 '+(y-110)+' L'+(i*111-800)+' 800','#160d28aa',2));}
 c.save();c.scale(w/1000,h/800)
 if(s===16&&custom.naturalWidth){let r=Math.min(custom.width/w,custom.height/h);c.drawImage(custom,(custom.width-r*w)/2,(custom.height-r*h)/2,r*w,r*h,0,0,1000,800);c.restore();return}
 const sky=(...cols)=>box(0,0,1000,800,fade(0,800,...cols))
 switch(s){
 case 1: // training hall
 sky('#6d2827','#ec9959','#632b26')
 box(0,100,1000,490,fade(100,590,'#c76448','#ffe096','#ad5042'))
 spot(500,344,()=>dot(0,0,209,'#e04532'))
 hills(530,'#8e363b88',160);hills(584,'#612733',90)
 each(41,i=>box(i*25,90,3,500,'#632b2799'))
 each(11,i=>box(0,90+i*49,1000,4,'#642420bb'))
 each(7,i=>{box(i*164,70,21,540,'#381522');box(i*164+17,70,4,540,'#853d28')})
 for(let y of [25,80,568]){box(0,y,1000,36,'#331324');box(0,y+31,1000,4,'#bc6941')}
 floor(604,['#733226','#b6592f','#331528'])
 each(7,i=>box(0,604+i*i*5,1000,3,'#331525'))
 both(()=>{path('0 0H235Q209 136 65 275L101 610H0Z','#321632');path('0 0H206Q105 180 40 186L65 600H0Z','#6a2034');box(0,260,70,12,gold)})
 break
 case 2: // blossoms above a stream
 sky('#8c77ab','#ffb6bd','#ffdec5')
 hills(528,'#a87399',158);hills(551,'#724872',91)
 box(0,550,1000,250,fade(550,800,'#f99798','#6f4976','#30284c'))
 each(200,()=>box(R(1000),552+R(250),R(72),2,'#ffd7b73d'))
 path('240 567 Q530 343 875 570','#63273e',27)
 each(19,i=>{let t=i/18;box(240+580*t+55*t*t,500-448*t*(1-t),7,66,'#ad3849')})
 path('240 501 Q530 277 875 504','#b94051',9)
 path('0 770 Q122 665 92 378 Q95 245 430 84 L275 119 L168 161 L277 0 H190 L82 212 L0 49Z','#381732')
 each(64,()=>{let x=R(1030),y=R(200)-Math.sin(x*.003)*150;each(55,()=>dot(x+R(184)-92,y+R(87),6+R(19),['#b64470','#e56a93','#f595ad','#ffccd0'][Math.floor(R(4))]))})
 each(135,()=>dot(R(1000),R(800),7,'#ffe1dd99',3,R(3)))
 break
 case 3: // palace courtyard
 sky('#284261','#d59065','#fbc37a')
 hills(518,'#694357',220);hills(540,'#32304a',124)
 floor(592,['#9d745b','#463146'])
 for(let [x,y,b] of [[0,495,210],[1000,495,210],[500,400,345],[500,255,228]]){
 box(x-b*.8,y,b*1.6,185,'#643030')
 each(9,i=>{let a=x-b*.8+i*b*.19;box(a,y,b*.14,174,'#d6965a');each(6,j=>box(a+j*b*.026,y,3,174,'#5e3336'));box(a-12,y,12,185,'#a53c32')})
 box(x-b*.9,y-7,1.8*b,44,'#246261')
 each(30,i=>box(x-b*.9+i*.06*b,y+4,6,24,gold))
 c.save();c.translate(x,y);c.scale(b/300,1)
 path('-330 -55 Q-204 -49 -155 -146 Q0 -122 155 -146 Q203 -49 330 -55 Q265 12 0 7 Q-265 12 -330 -55','#242137')
 path('-330 -55 Q0 45 330 -55','#d89656',7)
 each(35,i=>path((i-17)*9+' -127 Q'+(i-17)*10+' -80 '+(i-17)*16+' '+(-12-(i-17)**2*.11),'#7d809044',4));c.restore()}
 box(0,585,1000,35,'#624452');each(6,i=>box(334-i*7,590+i*12,332+i*14,10,'#b98665'))
 break
 case 4: // glass penthouse
 sky('#34315b','#fa897f','#ffdb94')
 each(46,i=>{let y=320+R(210);box(i*23,y,34,400,'#433556aa');each(12,j=>box(i*23+5,y+10+j*18,14,3,'#ffde9955'))})
 path('0 0H1000V38L0 160Z','#161627');for(let x of [27,205,444,753,962])box(x,0,14,680,'#201932')
 path('300 115 L385 104 L108 596 H42Z','#fff8dd20')
 box(0,620,1000,180,fade(620,800,'#a06066','#40263d'))
 path('410 760V564 Q410 533 452 533H970V760Z','#49304a')
 each(3,i=>box(440+i*170,552,163,89,'#956374'))
 box(387,636,613,88,'#674058');box(387,651,613,5,'#e59c82')
 box(125,323,8,375,dark);path('65 314H190L224 445H30Z',gold);halo(130,421,166,'#ffcb6688')
 dot(285,736,220,dark,31);dot(285,724,218,'#985952',27)
 break
 case 5: // alley
 sky('#140e3a','#552891','#fd4585')
 for(let j=0;j<22;j++){let y=277+R(210);box(j*50,y,52,400,'#301854');each(13,i=>box(j*50+8,y+i*23,24,5,'#fd7aac66'))}
 path('537 401L577 218L617 401','#24254a');box(574,127,6,188,'#55f6ff');box(549,210,56,30,'#e54f91')
 box(0,572,1000,228,fade(572,800,'#802575','#120e28'))
 both(()=>{path('0 0H146L360 274V570L0 760Z','#180e35');each(7,i=>{let x=i*48;box(x,60+i*40,32,478-i*38,'#361d5f');box(x,110+i*49,6,278-i*30,'#16baea')})})
 for(let [x,y,sig,f] of [[117,122,'SEOUL','#52ffff'],[822,210,'POP','#ff59bf'],[268,312,'BAR','#ffeb76'],[689,359,'24','#40ffba']]){
 halo(x,y+74,169,f+'66');box(x-39,y,78,sig.length*61+12,f);box(x-35,y+4,70,sig.length*61+4,'#23123c')
 c.font='bold '+Math.min(46,46*w/h)+'px sans-serif';c.fillStyle=f;c.textAlign='center';[...sig].forEach((l,i)=>c.fillText(l,x,y+54+i*61))
 each(54,()=>box(x+(x-500)*.00032*R(600)+R(72)-36,580+R(225),R(84),3,f+'55'))}
 each(140,()=>{let x=R(1000),y=R(800);path(x+' '+y+'l-10 34','#b2d6ff36',1.5)})
 break
 case 6:
 sky('#0b1239','#394f88','#a5aed5')
 each(185,()=>dot(R(1000),R(460),R(1.8),'#eeeefa'))
 spot(714,195,()=>{halo(0,0,221,'#a3dbff99');dot(0,0,87,'#d9f3ff');each(14,()=>dot(R(98)-49,R(108)-54,R(16),'#85abda44'))})
 hills(554,'#34446a',79)
 box(0,516,1000,180,fade(516,696,'#6789ab','#1c2752'))
 each(130,()=>box(708+R(197)-99,517+R(145),R(74),2,'#cff6fc44'))
 box(0,677,1000,140,dark);each(21,i=>box(i*50,538,5,144,dark));box(0,535,1000,10,dark)
 path('0 0Q335 441 1000 37','#171329',4)
 each(14,i=>{let t=i/13,x=670*t+330*t*t,y=882*t-845*t*t;box(x,y,4,24,dark);halo(x,y+25,38,'#ffce6877');dot(x,y+25,8,white,11)})
 path('123 689 Q91 658 137 610 L135 576 L152 593 L179 593 L192 575 L190 612 Q227 694 194 689Z',dark);path('141 684 Q45 703 63 650 Q68 632 78 647',dark,13)
 break
 case 7:
 sky('#186398','#ff8c7d','#ffdf84')
 spot(380,420,()=>{halo(0,0,227,'#ffce6088');dot(0,0,109,'#fff3ac')})
 box(0,453,1000,347,fade(453,780,'#287b92','#60c7b1','#1b6984'))
 each(280,()=>box(R(1000),454+R(250),R(99),2+R(3),'#fff7b842'))
 path('0 610 Q329 609 655 690 T1000 620 V800H0','#fff7cb')
 path('0 626 Q329 625 655 703 T1000 639 V800H0','#eeac75')
 path('674 570L730 500V570M740 570V448L806 570',white);path('660 580H814L786 597H689Z',dark)
 path('82 800Q-3 400 191 170Q61 431 169 800','#301c39')
 each(10,i=>{c.save();c.translate(188,171);c.rotate(i*.61);path('0 0Q160 -106 313 50 Q179 -9 0 12','#183441');each(18,j=>path(j*15+' '+(-j*7+j*j*.46)+'l45 44 -25 -48','#183441'));c.restore()})
 break
 case 8:
 sky('#593832','#a4694e','#412535')
 each(12,i=>{box(0,i*62,1000,3,'#47243588');each(9,j=>box(j*128-i%2*64,i*62,4,62,'#47243588'))})
 box(223,128,554,335,'#482430');box(237,142,526,307,'#244340')
 c.font='italic bold '+Math.min(78,98*w/h)+'px Georgia';c.textAlign='center';c.fillStyle='#e2cfab';c.fillText('Café',500,254)
 each(4,i=>{box(295,297+i*32,139+i%2*64,4,'#fff1c680');box(637,297+i*32,47,4,'#fff1c680')})
 both(()=>{box(127,0,6,143,dark);halo(130,202,198,'#ffb558aa');dot(130,187,33,gold);path('38 183Q53 93 130 93Q206 93 222 183',dark)
 box(0,506,220,21,'#351a2a');each(3,i=>{let x=i*69;box(x,421,55,84,'#f5c783');box(x,411,55,12,dark);dot(x+27,466,14,'#743338',19,.4)})})
 box(0,635,1000,165,'#643132');box(0,632,1000,31,'#c68051')
 each(10,i=>box(i*103,665,5,140,'#311925'))
 box(661,482,295,150,'#422636');box(643,446,329,76,'#b54137');each(3,i=>dot(700+i*97,483,21,white))
 for(let x of [709,836]){box(x,520,52,33,dark);box(x-1,577,55,49,white);dot(x+27,577,27,'#532836',7)}
 break
 case 9:
 sky('#122440','#4ea19b','#0d2a43')
 halo(507,414,382,'#afffb877')
 each(30,()=>{let x=R(1000);path(x+' 0l'+(R(200)-100)+' 690','#12395833',R(31))})
 hills(681,'#174444',162);hills(756,'#112439',133)
 both(()=>{path('0 0H403 Q63 172 215 533L321 699L0 800','#102536')
 path('124 430Q121 196 468 109Q156 262 176 478','#102536')
 each(135,()=>dot(R(485),R(184)-50,20+R(39),'#123444',27))
 each(14,()=>{let x=R(278),y=590+R(185);box(x,y,10,58,'#53dfcf');halo(x,y,72,'#46fffb99');dot(x,y,38,'#77f8da',19);dot(x,y+9,35,'#1786a3',11)})})
 each(95,()=>{let x=R(1000),y=R(800);halo(x,y,17,'#d7ff6099');dot(x,y,2,'#ffffac')})
 break
 case 10:
 sky('#371f2a','#983f39','#260f21')
 both(()=>{each(6,i=>{let y=110*i;each(12,j=>{let b=50+R(47),x=j*21;box(x,y+100-b,19,b,['#432333','#6e342b','#1c2532'][j%3]);box(x,y+75,19,3,'#c89960')});box(0,y+100,256,10,'#26101e')})})
 box(258,0,484,553,fade(0,553,'#d05343','#febd72'))
 each(18,i=>box(254,i*30,492,19,'#271525'))
 path('340 670L363 358Q500 278 637 358L660 670','#231320')
 each(7,i=>each(4,j=>dot(405+i*31,390+j*42,3,'#9a5b44')))
 box(0,590,1000,210,'#361321');box(0,590,1000,62,'#713728');box(0,654,1000,7,gold)
 box(764,441,10,155,gold);dot(770,591,64,gold,11);halo(770,478,178,'#ffcc6399');path('664 465Q668 380 767 380Q874 380 877 465','#175043')
 path('87 622L137 555H333L308 622','#d5a66f');box(160,577,101,6,'#6b2730')
 break
 case 11:
 sky('#341635','#965258','#ffb56c')
 each(5,i=>{let x=105+i*197;dot(x,303,81,'#412850',152);box(x-81,303,162,353,'#412850');box(x,166,5,484,'#c98a65');box(x-81,305,162,5,'#c98a65')})
 box(0,630,1000,170,fade(630,800,'#dd985f','#432036'))
 for(let j=0;j<5;j++)for(let i=-18;i<19;i++)if((i+j)%2===0){let a=40+j*26,b=a+26;path((500+i*a)+' '+(630+j*j*7)+' L'+(500+(i+1)*a)+' '+(630+j*j*7)+' L'+(500+(i+1)*b)+' '+(630+(j+1)**2*7)+' L'+(500+i*b)+' '+(630+(j+1)**2*7),'#562637aa')}
 both(()=>{path('0 0H430Q284 190 112 305L160 655H0Z','#6f153b');path('0 0H300Q254 150 59 293L102 650H0','#400d30');box(0,300,125,12,gold)})
 box(496,0,8,173,gold);halo(500,144,265,'#ffc871aa')
 each(13,i=>{let x=320+i*30,y=146+Math.sin(i*Math.PI/12)*80;path('500 83 Q'+x+' 263 '+x+' '+y,gold,4);dot(x,y-11,7,white,19);box(x,y,3,35,gold);star(x,y+41,16,gold)})
 break
 case 12:
 sky('#090f32','#231846','#140f27')
 for(let j=0;j<65;j++){let x=R(1000);halo(x,640-.55*x+R(209)-120,70+R(140),j%2?'#434dca37':'#ba47ae25')}
 each(800,()=>dot(R(1000),R(800),.3+R(1.25),'#e4dfff88'))
 each(19,()=>star(R(1000),R(800),6+R(10),white))
 spot(208,212,()=>{halo(0,0,213,'#efa6cd66');dot(0,0,115,fade(-116,100,'#ffdcb9','#c269ac','#452368','#1e1649'))
 c.rotate(-.38);for(let r of [191,201,208,224]){c.beginPath();c.ellipse(0,0,r,41,0,-.52,3.67);c.strokeStyle='#fbd0b4bb';c.lineWidth=6;c.stroke()} })
 spot(813,642,()=>dot(0,0,69,fade(-70,50,'#86efed','#33308b','#190e38')))
 break
 case 13:
 sky('#8261bc','#feaaad','#f9ca95')
 each(7,i=>{c.beginPath();c.arc(873,580,435-i*20,Math.PI,Math.PI*2);c.lineWidth=21;c.strokeStyle=['#ed7199','#ffab84','#ffed9d','#93e1bc','#7ecbee','#9c8fe2','#c490da'][i];c.stroke()})
 for(let j=0;j<4;j++){let y=402+j*112,f=fade(y-110,y+78,'#fff1d5',['#f3a8ba','#c38acc','#9a77bc','#694e90'][j]);each(22,i=>dot(i*51,y+Math.sin(i*.51)*55,50+R(84),f));box(0,y+76,1000,300,f)}
 each(14,()=>star(R(1000),R(315),8+R(16),white))
 spot(179,246,()=>{path('-40 6H40L19 80H-19Z','#bd5a73');for(let r of [65,44,19])dot(0,0,r,r===44?white:'#e46382',76);box(-16,94,32,24,'#743956')})
 break
 case 14:
 sky('#0c1523','#273944','#111325')
 each(15,j=>{let x=R(1600)-700,y=0;for(let i=0;i<140;i++){let a=x+R(30)-9,b=y+R(13);path(x+' '+y+' L'+a+' '+b,'#bbcdd10d',12);path(x+' '+y+' L'+a+' '+b,j%4?'#bbd9dc44':'#dfa55799',R(3));if(R()<.12)path(x+' '+y+'l-8 27 12 36 -4 19','#f4e7aa44',1);x=a;y=b}})
 both(()=>{path('26 35H285L26 283Z','#121421');path('26 35H285L26 283Z','#bc985b',4);path('48 58H186L48 196Z','#a27b49',2);star(83,96,32,gold);path('0 558L242 800M0 587L213 800','#ba9557',3)})
 break
 case 15:
 sky('#174640','#93af80','#244738')
 each(33,i=>{let x=R(1000);path(x+' 0l'+(R(210)-105)+' 800','#15413c38',13+R(22))})
 halo(500,257,389,'#fffbb077')
 both(()=>{each(6,i=>{c.save();c.translate(i*57,0);c.rotate(i%2?.12:-.09)
 box(-23,-50,48,980,'#124033');box(-15,-50,11,980,'#367147');box(-16,-50,4,980,'#8cae55')
 each(6,j=>{let y=j*161-i*26;box(-26,y,54,8,'#092e29');box(-26,y,54,2,'#9cba62')
 if(R()<.42){path('0 '+y+'q80 -62 180 -58','#174032',4);each(9,k=>dot(47+k*15,y-41+R(32),41,'#113e32',6,R(2)-.6))}})
 c.restore()})})
 break
 }
 // soft edge shading and paper flecks
 each(7500,()=>box(R(1000),R(800),1.7,1.5,'#fff7ce12'))
 box(0,0,1000,800,ramp(c.createRadialGradient(500,380,80,500,380,670),['#16122d28','#16122d33','#110c26aa']))
 box(0,0,1000,800,fade(0,800,'#0c092479','#130e2300','#130e2300','#130e2300','#130e2399'))
 c.restore()
}
