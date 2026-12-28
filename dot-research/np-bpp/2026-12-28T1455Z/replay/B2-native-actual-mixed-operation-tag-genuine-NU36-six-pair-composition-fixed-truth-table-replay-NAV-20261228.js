// Fixed mathematical truth-table replay; no native stock.
const T=[0,3,2,1],op=(p,a,b,c)=>{let s=a+b+c;return s===0?0:s===3?1:s===1?p&1:(p>>1)&1};
function phi(p,q,r,s){return 2*op(p,op(q,1,1,0),op(r,1,1,0),op(s,1,1,0)) +op(p,op(q,1,0,0),op(r,1,0,0),op(s,1,0,0))}
const F=(p,q)=>phi(p,p,q,q),G=(p,q)=>phi(p,p,p,q),H=(p,q)=>F(G(p,q),q);
const K=(x,y,z)=>phi(x,phi(x,z,z,y),phi(x,y,y,z),H(y,z)),L=(x,y,z)=>F(G(x,y),G(F(x,y),z));
const U=(...z)=>{let s=[];for(let i=0;i<36;i+=3)s.push(L(...z.slice(i,i+3)));let q=[];for(let i=0;i<12;i+=4)q.push(phi(...s.slice(i,i+4)));return K(...q)};
let checks={closure:0,K:0,phi:0,L:0,U:0},good={K:[],phi:[],L:[],U:[]};
for(let p of T)for(let q of T)if(p<q){
  for(let m=0;m<16;m++){let x=Array.from({length:4},(_,j)=>m>>j&1?q:p);if(![p,q].includes(phi(...x)))throw Error("closure");checks.closure++}
  for(let [name,t,n] of [["K",K,3],["phi",phi,4],["L",L,3],["U",U,36]]){
    let yes=true;for(let [a,b] of [[p,q],[q,p]])for(let j=0;j<n;j++){let x=Array(n).fill(a);x[j]=b;yes&&=t(...x)===a;checks[name]++}
    if(yes)good[name].push([p,q]);
  }
}
if(good.U.length!==6)throw Error("NU");
if(JSON.stringify(checks)!==JSON.stringify({closure:96,K:36,phi:48,L:36,U:432}))throw Error("counts");
if(JSON.stringify(good)!==JSON.stringify({K:[[0,3],[0,1],[1,3]],phi:[[0,3],[0,2],[2,3]],L:[[1,2]],U:[[0,3],[0,2],[0,1],[2,3],[1,3],[1,2]]}))throw Error("pairs");
console.log(JSON.stringify({checks,good}));
