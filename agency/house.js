const rooms=['Nursery','Bedroom','Study','Kitchen','Lounge','Playroom','Bathroom','Garden','Playground','Market']
const colors=['#ffd0b8','#c9bce6','#ffda8b','#ace1d7','#ffd0ce','#badeef','#b5ddea','#b9ddad','#f1b7cc','#cbe2bf']
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function scene(i,decor={}){
 const [wall,wood,rug,shift,plant]=decor[i]||[i,0,0,0,0],W=colors[wall],F=['#c78a60','#996350','#dbad77','#98746b'][wood],A=['#dd6a5b','#448778','#9677b6','#e6ab39'][rug],C='#fff2cb',B='#835042',D='#458a80'
 const r=(x,y,w,h,c=C,k=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${k}"/>`,o=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`,p=(d,c)=>`<path d="${d}" fill="${c}"/>`,icon=(x,y,s,t)=>`<text x="${x}" y="${y}" font-size="${s}">${t}</text>`
 const shelf=(x,y)=>r(x,y,62,40,F)+r(x+4,y+4,54,29,B)+repeat(7,j=>r(x+6+7*j,y+11+j%3*3,6,21-j%3*3,[A,D,C,W][j%4],1))
 const bed=r(9,76,37,63,F)+r(14,89,103,41,C,12)+r(18,84,38,18,'white',9)+r(48,92,70,36,A,9)+r(54,92,8,35,C)+r(9,126,114,12,F)+r(13,136,9,10,B)+r(108,136,9,10,B)
 const desk=r(12,97,102,10,F)+r(19,107,9,36,B)+r(96,107,9,36,B)+r(21,108,73,13,F)+o(55,114,3,3,C)
 const chair=r(58,106,31,32,A,10)+r(60,133,27,6,F)+r(63,139,5,10,B)+r(78,139,5,10,B)
 const outdoor=i>=7
 let stuff=[
 bed+repeat(10,j=>r(14+j*11,97,4,31,F))+r(9,96,115,6,F)+icon(26,98,26,'🧸')+icon(166,107,38,'🍼'),
 bed+icon(76,119,20,'⭐')+r(179,99,50,43,F)+r(184,104,40,14,C)+icon(184,102,36,'🛋️'),
 shelf(12,35)+desk+icon(15,98,25,'📚')+icon(65,98,33,'💻')+chair+shelf(171,101),
 r(7,91,119,50,D)+r(4,88,126,8,C)+repeat(3,j=>r(11+j*38,100,34,36,'#83c4af')+r(21+j*38,104,14,4,C))+r(187,51,44,90,C)+r(187,81,44,3,F)+r(191,90,4,21,B)+icon(17,88,29,'🍳')+icon(68,88,29,'🥐'),
 r(12,77,112,59,A,15)+r(17,82,48,33,W,9)+r(70,82,48,33,W,9)+r(11,113,115,20,A)+repeat(2,j=>r(6+j*110,96,16,44,A,8))+icon(40,111,27,'🐈')+shelf(174,99),
 shelf(8,66)+icon(19,66,32,'🚂')+icon(53,147,51,'🧸')+icon(185,141,35,'⚽')+repeat(3,j=>r(9+j*15,125-j*9,15,20,[A,D,C][j])),
 r(9,91,109,50,'white',22)+r(6,89,115,11,C)+repeat(9,j=>o(18+j*11,88-j%3*6,8,8,'#dafaff'))+icon(44,91,25,'🦆')+r(168,95,58,45,D)+o(197,63,22,26,'#dcfaff'),
 repeat(6,j=>icon(j*38,132+j%2*18,34,['🌷','🌼','🌻'][j%3]))+icon(18,87,64,'🌳'),
 p('M15 137 L80 45 L102 45 L39 137Z',A)+r(96,45,9,93,F)+repeat(5,j=>r(84,59+j*15,19,4,F))+icon(159,134,41,'🛝'),
 desk+icon(16,96,33,'🍎🍐')+repeat(7,j=>r(6+j*17,36,18,29,j%2?C:A,7))+icon(155,132,50,'🛒')
 ][i]
 return `<svg viewBox="0 0 240 180" aria-hidden="true">`+r(0,0,240,180,outdoor?'#afdeef':W,0)+repeat(12,j=>r(j*21,0,9,126,'#ffffff22',0))+r(0,119,240,61,outdoor?'#96bd6e':F,0)+repeat(5,j=>r(0,120+j*14,240,2,'#59202a22',0)+repeat(3,k=>r(75*k+32*(j%2),120+j*14,2,14,'#59202a22',0)))+
 (outdoor?o(175,32,17,17,C):r(0,111,240,9,C,0)+r(91,14,80,62,F)+r(95,18,72,54,'#aae4f4')+o(118,34,13,6,'white')+o(128,31,9,8,'white')+r(129,16,4,58,C)+r(93,44,75,4,C)+r(85,72,92,6,C)+p('M86 12H112L90 69H85ZM150 12H176V69H171Z',A)+o(121,146,84,25,A)+o(121,146,78,22,C)+o(121,146,74,19,W)+r(202,0,2,25,B)+o(203,32,9,10,C)+p('M187 31Q203 1 219 31Z',A))+
 '<g transform="'+(shift?'translate(240 0) scale(-1 1)':'')+'">'+stuff+'</g>'+icon(197,162,33,['🪴','🌵','💐','🧸','🎁'][plant])+'</svg>'
}
