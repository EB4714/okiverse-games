const lands=[
['Peach Blossom Courtyard','334b46 172e33 724365 e58dab ffd7ce','petal'],
['The Drowned Library','68523e 352330 392439 975844 fac573','books'],
['Lantern Palace','545066 262439 762e39 cb4c37 fbc670','tile'],
['Evergreen Hollow','456042 162f32 123d38 298255 a7d36a','pine'],
['Blackwater Docks','88654b 342335 13384c 196387 77e1ed','sea'],
['The Duke’s Cellar','645047 291f2c 40303d 87505a dd9360','barrel'],
['Frostfall Village','94bcce 365069 487692 87c8de e9ffff','ice'],
['Amber Ruins','b9875a 563332 8b4533 da8150 ffdba0','stone'],
['Midnight Arcade','353654 15132b 271739 833887 fc76d0','neon'],
['Vampire Abbey','49394e 211727 351931 762652 e85678','glass'],
['Lotus Pavilion','987453 413041 133c48 277963 95cc72','pond'],
['Gilded Vault','4f505a 191e2b 644022 cc8d39 ffeaa2','gold'],
['Mooncap Grove','49426b 201730 37265e 7957bc e4afff','cap'],
['The Old Infirmary','65847f 243844 344851 6a9595 c4ebe7','lab'],
['Rosewood Manor','8c4c4a 361d30 173736 326245 f35670','rose'],
['Clockwork Station','68513e 2c2427 473441 97623b edbe75','gear'],
['Sunken Treasury','326778 142c4a 1a3d60 24778a fe9575','coral'],
['Obsidian Keep','51434c 1d131e 381922 762b25 ff9339','lava'],
['Starfall Observatory','333858 15152e 181a48 4d4597 ffe3a3','stars'],
['The Final Gate','615483 27213f 321850 8642aa 82fffa','crystal']]
const range=n=>Array.from({length:n},(_,i)=>i),rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
function near(g,i){return [i-g.n,i+g.n,i-1,i+1].filter(j=>g.floor[j]&&Math.abs(i%g.n-j%g.n)<=1)}
function path(g,a,b,safe=false){
 let prev=[],q=[a];prev[a]=-1
 for(let h=0;h<q.length;h++){let i=q[h];if(i===b){let p=[];while(i!==a){p.push(i);i=prev[i]}return p.reverse()}
 for(let j of near(g,i))if(prev[j]==null&&(!safe||!g.traps.includes(j))){prev[j]=i;q.push(j)}}
 return null
}
function make(seed,land,d,type){
 let r=rng(seed),pick=a=>a[Math.floor(r()*a.length)],n=[9,11,15,21,25,31][d],start=n+1,end=n*n-n-2,floor=range(n*n).map(()=>0),stack=[start]
 floor[start]=1
 while(stack.length){let i=stack.at(-1),opts=[i-2*n,i+2*n,i-2,i+2].filter(j=>j>n&&j<n*n-n&&j%n>0&&j%n<n-1&&Math.abs(i%n-j%n)<=2&&!floor[j])
 if(!opts.length){stack.pop();continue}let j=pick(opts);floor[j]=floor[(i+j)/2]=1;stack.push(j)}
 for(let j=n+1;j<end;j++)if(!floor[j]&&j%n&&j%n!==n-1&&r()<.09&&(floor[j-1]&&floor[j+1]||floor[j-n]&&floor[j+n]))floor[j]=1
 let g={seed,n,land,d,type,start,end,floor,pos:start,traps:[],keys:[],rescued:false,friend:-1,stars:[],collected:0,turn:0,health:3,used:0,hints:0,track:[start],ice:0,shield:0,foe:-1}
 let pool=range(n*n).filter(i=>floor[i]&&i!==end&&i!==start)
 function take(){return pool.splice(Math.floor(r()*pool.length),1)[0]}
 if(type!==0)g.keys=range(type===3?3:1+Math.floor(d/3)).map(take)
 if(type===2||type===5)g.friend=take()
 let route=[start],left=g.keys.slice();if(g.friend>=0)left.push(g.friend)
 while(left.length){let p=left.map(x=>path(g,route.at(-1),x)).sort((a,b)=>a.length-b.length)[0];route.push(...p);left.splice(left.indexOf(p.at(-1)),1)}
 route.push(...path(g,route.at(-1),end));g.par=route.length-1
 g.stars=range(3).map(take)
 if(type===4||type===5)g.foe=take()
 if(type>0)g.traps=pool.filter(i=>!route.includes(i)&&r()<.12+d*.032)
 return g
}
function campaign(l){let j=(l-1)%25;return make(l===84?7084:38000+l,Math.floor((l-1)/25),Math.min(5,Math.floor((l-1)/110)+Math.floor(j/10)),j===24?5:[0,1,2,3,4][j%5])}
function hintPath(g){let a=g.keys.slice();if(g.friend>=0)a.push(g.friend);if(!a.length)a.push(g.end)
return a.map(x=>path(g,g.pos,x,true)||path(g,g.pos,x)).sort((a,b)=>a.length-b.length)[0]}
