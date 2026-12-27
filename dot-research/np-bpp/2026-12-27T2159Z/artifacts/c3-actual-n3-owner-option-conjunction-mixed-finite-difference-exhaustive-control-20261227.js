// Same fixed n3 balanced actual source, every actual option conjunction.
// Exact mixed finite differences using perturbation tau=1/16.
const rows=[[1,2,3],[-1,2,3],[1,-2,3],[1,2,-3],[-1,-2,-3]],own=[1,2,3,-3,-1],n=3;
const opts=Array.from({length:n},()=>[]);
for(let i=0;i<n;i++)for(let b=0;b<2;b++){
 const r=own.findIndex(o=>Math.abs(o)===i+1&&(o>0?b===0:b===1));
 if(r<0)opts[i].push({b,w:2,j:-1});
 else for(const a of rows[r])if(Math.abs(a)!==i+1)opts[i].push({b,j:Math.abs(a)-1,t:a>0?1:0,w:1});
}
const words=Array.from({length:8},(_,x)=>Array.from({length:n},(_,i)=>(x>>i)&1));
const comp=(v,i,o)=>o.j<0?v[i]===o.b:(v[i]^v[o.j])===(o.b^o.t);
function total(A,perturb=false,S=0){
 let z=0n;
 for(const v of words){
  let w=1n;
  for(let i=0;i<n;i++){
   let a=0n;const idx=A.findIndex(([r])=>r===i);
   for(let e=0;e<opts[i].length;e++){
    const o=opts[i][e];if(!comp(v,i,o))continue;
    if(!perturb&&idx>=0&&e!==A[idx][1])continue;
    let scale=perturb?16:1;
    if(perturb&&idx>=0&&((S>>idx)&1)&&e===A[idx][1])scale=17;
    a+=BigInt(scale*o.w);
   }
   w*=a;
  }z+=w;
 }
 return z;
}
const counts=[0,0,0,0],zeros=[0,0,0,0],maxMass=[0,0,0,0];let calls=0;
function rec(i,A){
 if(i===n){
  const k=A.length;if(!k)return;const event=total(A);if(!event)zeros[k]++;
  counts[k]++;maxMass[k]=Math.max(maxMass[k],Number(event));let diff=0n;
  for(let s=0;s<(1<<k);s++){
   const bits=s.toString(2).split('1').length-1;
   diff+=(k-bits)%2?-total(A,true,s):total(A,true,s);calls++;
  }
  if(diff!==16n**BigInt(n-k)*event)throw Error('difference mismatch');
  return;
 }
 rec(i+1,A);for(let e=0;e<opts[i].length;e++){A.push([i,e]);rec(i+1,A);A.pop();}
}
rec(0,[]);
console.log(JSON.stringify({partition:String(total([])),counts,zeros,maxMass,calls},null,2));
