#!/usr/bin/env node
const {path}=require("./unrestricted-path.json");const U=127,pop=x=>x.toString(2).replace(/0/g,"").length;
function sum(A,B){let r=0;for(let i=0;i<7;i++)if(A>>i&1)for(let j=0;j<7;j++)if(B>>j&1)r|=1<<((i+j)%7);return r}
const neg=x=>{let r=0;for(let i=0;i<7;i++)if(x>>i&1)r|=1<<((7-i)%7);return r};
let count=[0,0,0];
for(let i=0;i<path.length;i++){
 let s=path[i];if(s.some(([p,m])=>(p&m)||pop(p|m)!==5))throw Error("state");
 for(let k of [0,1])if(sum(s[0][k],s[1][k])&neg(s[2][k]))throw Error("zero sum");
 if(i){let a=path[i-1],d=[0,1,2].filter(j=>a[j][0]!==s[j][0]||a[j][1]!==s[j][1]);if(d.length!==1)throw Error("one wall");
  let j=d[0], [p,m]=a[j],[q,r]=s[j];if(pop(p^q)!==1||pop(m^r)!==1||(p|m)===(q|r)||!(((q&p)===q&&(m&r)===m)||((q&p)===p&&(m&r)===r)))throw Error("transition");count[j]++}
}
if(path.length!==22||count.some(x=>x!==7)||path.at(-1).some(([p,m],j)=>p!==path[0][j][1]||m!==path[0][j][0]))throw Error("antipodes");
console.log(JSON.stringify({length:path.length-1,perColumn:count,valid:true}));
