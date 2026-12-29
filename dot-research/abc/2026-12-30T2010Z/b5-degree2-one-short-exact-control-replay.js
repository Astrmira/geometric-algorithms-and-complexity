"use strict";
const output=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m)};
let rows=[];
for(let k of [2,3]){
 const t=2*k-1,N=1<<t,words=[{id:0,req:[[0,1],[1,0]]}];for(let i=1;i<k;i++){let h=k+i-1,j=(i+1)%k;words.push({id:words.length,req:[[i,1],[h,1]]},{id:words.length,req:[[h,1],[j,0]]});}
 let states=[];for(let x=0;x<N;x++){let bit=i=>(x>>i)&1,ok=true;for(let i=1;i<k;i++)if(bit(i)>bit((i+1)%k))ok=false;if(!ok)continue;let A=words.filter(w=>w.req.every(([i,v])=>bit(i)===v));if(A.length<=1)states.push(x);}
 ck(states.length<=25,"bounded exact enumeration");let total=2**states.length,valid=0,checked=0,first=null,irredRejected=0,bankRejected=0;
 const literal=(v,b,x)=>((x>>v)&1)===b;
 for(let b=1;b<total;b++){
  let B=states.filter((_,i)=>b>>i&1);if(B.length<words.length)continue;
  if(Array.from({length:t},(_,v)=>v).some(v=>!B.some(x=>literal(v,0,x))||!B.some(x=>literal(v,1,x))))continue;
  if(words.some(w=>!B.some(x=>w.req.every(([i,v])=>literal(i,v,x)))))continue;
  // Exact pair closure of the candidate bank within the full t-bit cube.
  let allowed=[];for(let i=0;i<t;i++){allowed[i]=[];for(let j=0;j<t;j++){allowed[i][j]=0;for(let x of B)allowed[i][j]|=1<<(((x>>i)&1)*2+((x>>j)&1));}}
  let closure=[];for(let x=0;x<N;x++){let ok=true;for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(!(allowed[i][j]>>(2*((x>>i)&1)+((x>>j)&1))&1))ok=false;if(ok)closure.push(x);}if(closure.length!==B.length||closure.some(x=>!B.includes(x))){bankRejected++;continue;}
  if(words.some(w=>w.req.some((a,z)=>!B.some(x=>!literal(a[0],a[1],x)&&w.req.filter((_,j)=>j!==z).every(([i,v])=>literal(i,v,x)))))){irredRejected++;continue;}
  valid++;let short=B.filter(x=>words[0].req.every(([i,v])=>literal(i,v,x)));
  for(let i=1;i<k;i++){let h=k+i-1;ck(short.some(x=>!literal(h,1,x)),"forced h in short counter");checked++;}
  if(first===null)first=B;
 }
 rows.push({k,t,ambient:N,localStates:states.length,subsets:total-1,valid,checked,bankRejected,irredRejected,first});
}
let special={patterns:0,gateStates:0,centerAssignments:0,distinctPairStates:0};
for(let k=6;k<=14;k++)for(let z=3;z<=k-3;z++){
 let gaps=Array(k).fill(2);gaps[0]=gaps[z]=0;let u0=1,u1=k-1,v0=z-1,v1=z+1;ck(new Set([u0,u1,v0,v1]).size===4,"four distinct gap positions");special.patterns++;
 // q-center at first reversal negative; r-center at second reversal positive.
 for(let x=0;x<(1<<k);x++){let q=i=>(x>>i)&1;if(q(0)!==0||q(1)!==1||q(z)!==1||q(z+1)!==0)continue;let ok=true;for(let i=0;i<k;i++)if(gaps[i]===2&&q(i)>q((i+1)%k))ok=false;if(!ok)continue;special.gateStates++;for(let i=0;i<k;i++)if(gaps[i]===2)ck(q(i)===q((i+1)%k),"zero flips cancel");
  for(let h=0;h<16;h++){let a=h&1,b=h>>1&1,c=h>>2&1,d=h>>3&1;if(a+b!==1||c+d!==1)continue;special.centerAssignments++;let act=[a,b,c,d].filter(Boolean).length;ck(act===2,"two separate matched-pair centers negative");special.distinctPairStates++;}
 }}
return{rows,special};
})();console.log(JSON.stringify(output));