const list=s=>s.split('|'),groups=list('Classic fruits|BL Dessert Shop|Love Letters|Red Flag Removal|Manhwa Madness|Rich CEO|Omegaverse|Historical Fantasy|BL Merchandise|Mixed Chaos|Fruity Edition'),items=['Melon Orange Kiwi Lime Apple','Doughnut Macaron Cookie','Letter Heart Rose','Flag Contract Gift','Volume','Gold Cash Gem','Perfume Flower','Scroll Lantern Orb','Badge Photocard','', 'Peach Banana Aubergine Cucumber'].map(s=>s.split(' ')),pool=items.flat().filter(Boolean)
const shades='279866 ff9224 996431 98c83f ef3852 f779ac e689c8 d49749 ffd8aa f53e63 dc164a ff334a efd7ac ca4984 ffcb55 fbb827 76bd85 52cbff ca77c9 ed86a8 e5bd72 ef5431 9a73ff ffdf66 e8caff ff8c77 ffd332 873cbb 65ae36'.split(' ')
const PI=Math.PI,TAU=PI*2,cache={},imageCache={}
function photo(data){if(!imageCache[data]){let i=new Image;i.src='data:image/webp;base64,'+data;imageCache[data]=i}return imageCache[data]}
function sprite(k,id=0,inside=false){
let key=k+id+inside;if(cache[key])return cache[key]
let cv=document.createElement('canvas');cv.width=cv.height=240;let c=cv.getContext('2d');c.translate(120,120)
let col=k=='Bomb'?'#393656':k=='Green'?'#3ddb85':k=='Power'?'#ffcf28':'#'+shades[pool.indexOf(k)]
let g=c.createRadialGradient(-39,-49,4,0,0,98);g.addColorStop(0,'#fff5c8');g.addColorStop(.32,col);g.addColorStop(.8,col);g.addColorStop(1,'#421435')
function oval(x,y,w,h,f,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,TAU);c.fillStyle=f;c.fill()}
function rect(x,y,w,h,f,r=6){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function path(s,f){c.fillStyle=f;c.fill(new Path2D(s))}
function text(s,f,size=74,y=24){c.font='bold '+size+'px sans-serif';c.fillStyle=f;c.textAlign='center';c.fillText(s,0,y)}
let white='#fff4ce',ink='#422342'
if(['Volume','Badge','Photocard'].includes(k)){
let im=photo(k=='Volume'?pics[id]:portraits[id]);if(k=='Badge')oval(0,0,95,95,g);else rect(-73,-96,146,192,g)
c.save();if(k=='Badge'){c.beginPath();c.arc(0,0,82,0,TAU);c.clip()}
if(im.naturalWidth)c.drawImage(im,-(k=='Badge'?83:64),-85,k=='Badge'?166:128,170);else text('♡',white);c.restore()
if(!im.naturalWidth)return cv
}else if(['Letter','Contract','Cash','Gift','Scroll','Gold'].includes(k)){
rect(-92,-62,184,124,g);rect(-81,-51,162,102,col)
if(k=='Letter'){path('M-90 -54 L0 19 L90 -54',white);text('♥','#cb2243',60,30)}
else if(k=='Gift'){rect(-13,-62,26,124,white);rect(-92,-14,184,28,white);text('⋈',white,86,-38)}
else if(k=='Scroll'||k=='Contract'){for(let i=-1;i<=1;i++)rect(-56,i*23,97-i*14,6,ink);if(k=='Scroll')for(let i of [-89,71])rect(i,-78,18,156,'#ae5234')}
else text(k=='Gold'?'999':'₩',ink,62)
}else if(k=='Gem'){path('M-100 -24 L-55 -78 H55 L100 -24 L0 90Z',g);path('M-50 -24 L0 90 L50 -24 L0 -78Z','#b7faff');path('M-100 -24 L0 90 L-50 -24Z','#3772ba')}
else if(k=='Flag'||k=='Green'){rect(-73,-92,10,190,white);path('M-64 -82 Q-28 -110 17 -79 Q60 -59 92 -85 V31 Q50 60 15 36 Q-20 12 -64 39Z',g);text(k=='Flag'?'!':'✓',white,69,2)}
else if(k=='Banana'){path('M-85 -42 Q-60 68 76 -83 L91 -77 Q57 107 -74 56 Q-110 26 -94 -44Z',g);path('M-80 28 Q12 70 78 -56 Q20 82 -80 34Z','#bc7518')}
else if(k=='Heart'){path('M0 91 C-190 -40 -44 -129 0 -52 C44 -129 190 -40 0 91',g)}
else if(k=='Aubergine'||k=='Cucumber'){c.rotate(.61);rect(-42,-97,84,194,g,42);if(k=='Aubergine'){oval(0,36,57,68,g);path('M-43 -57 Q-20 -118 0 -94 L8 -112 L19 -107 L16 -89 L46 -54 L0 -69Z','#7bcc52')}}
else if(k=='Perfume'){rect(-64,-42,128,135,g,29);rect(-34,-93,68,55,white);text('Ω',ink,62,46)}
else if(k=='Flower'||k=='Rose'){for(let i=0;i<9;i++){c.rotate(TAU/9);oval(0,-46,29,49,g)}oval(0,0,26,26,white)}
else if(k=='Macaron'){oval(0,15,94,57,g);rect(-92,-10,184,27,white,13);oval(0,-26,94,47,g)}
else{
oval(0,0,89,89,g)
if(k=='Bomb'){rect(-16,-105,32,26,ink);text('×','#ff5555',139,47);text('✦','#ffc842',45,-78)}
if(k=='Power')text(['❄','⚡','₩','♥','×2','♜','+5','♦','◎','✦'][id],ink,64)
if(k=='Lantern'){for(let i=-3;i<=3;i++)rect(-70,i*22,140,4,ink);rect(-25,86,50,16,white)}
if(k=='Melon')for(let i=-2;i<=2;i++){c.save();c.beginPath();c.arc(0,0,89,0,TAU);c.clip();oval(i*38,0,10,96,'#125540aa',-.2);c.restore()}
if(k=='Cookie'||k=='Doughnut')for(let i=0;i<23;i++){c.rotate(2.4);oval(46+i%4*9,0,7,k=='Cookie'?7:3,k=='Cookie'?ink:i%2?white:'#75ffdb')}
if(k=='Doughnut'){c.clearRect(-1,-1,2,2);c.globalCompositeOperation='destination-out';oval(0,0,32,32,'black');c.globalCompositeOperation='source-over'}
if(['Apple','Peach','Orange','Lime'].includes(k))oval(24,-84,35,14,'#60c74d',-.45)
if(k=='Peach')path('M-10 -70 Q28 -31 0 82 Q48 -25 -10 -70','#ce4a56')
oval(-39,-50,24,9,'#ffffff77',-.62)
}
if(inside&&['Melon','Orange','Lime','Apple','Kiwi','Peach'].includes(k)){
oval(0,0,80,80,white);oval(0,0,73,73,({Melon:'#ff3952',Kiwi:'#aada39',Apple:'#ffe7a5'})[k]||col)
for(let i=0;i<12;i++){c.rotate(TAU/12);if(k=='Orange'||k=='Lime')rect(-2,0,4,74,white);else oval(0,k=='Kiwi'?33:51,3,7,ink)}
oval(0,0,k=='Kiwi'?21:9,15,white)
}
cache[key]=cv;return cv}
