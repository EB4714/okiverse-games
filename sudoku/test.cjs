const fs=require('fs')
eval(fs.readFileSync(__dirname+'/engine.js','utf8')+`
let seen=new Set
function test({n,v,d,seed}){
 let b=build(n,v,seed),g=generate(b,d,seed),s=solve(b,g,250000)
 if(s.count!==1||s.answer.join()!=b.sol.join()||g.join()==b.sol.join())throw Error([n,v,d,seed,s.count])
 if(v===0&&seen.has(g.join()))throw Error('duplicate '+seed)
 seen.add(g.join())
}
for(let i=1;i<=5000;i++)test(campaign(i))
for(let v=1;v<=7;v++)for(let seed=1;seed<=80;seed++)test({n:9,v,d:seed%4,seed})
console.log('passed',seen.size)
`)
