"use strict";
const result=((report)=>{
function ck(x,m){if(!x)throw Error(m)}
function fact(n){let x=1;while(n)x*=n--;return x}
function part(n,m=1){if(!n)return [[]];let R=[];for(let i=m;i<=n;i++)for(let P of part(n-i,i))R.push([i,...P]);return R}
let out={};
for(let n=2;n<=9;n++){
 let totals=Array(9).fill(0),fixedData=[];
 for(let P of part(n)){
  let Q=[],off=0,M=new Map();for(let len of P){for(let i=0;i<len;i++)Q.push(off+(i+1)%len);off+=len;M.set(len,(M.get(len)||0)+1)}
  let denom=1;for(let [k,v]of M)denom*=k**v*fact(v);let mult=fact(n)/denom;
  let E=[],idx=new Map(),key=(a,b)=>Math.min(a,b)*n+Math.max(a,b);
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx.set(key(a,b),E.length);E.push([a,b]);}
  let left=new Set([...Array(E.length).keys()]),orbits=[];while(left.size){let i=left.values().next().value,J=[];while(left.delete(i)){let[a,b]=E[i];J.push([a,b]);i=idx.get(key(Q[a],Q[b]));}if(J.length<=8)orbits.push(J);}
  orbits.sort((a,b)=>a.length-b.length);
  let A=Array(n).fill(0),cnt=Array(9).fill(0),full=(1<<n)-1;
  function connected(){let Z=1,front=1;while(front){let a=31-Math.clz32(front&-front);front^=1<<a;let V=A[a]&~Z;Z|=V;front|=V;}return Z===full;}
  function rec(min,e){if(e>=n-1&&connected())cnt[e]++;if(e===8)return;
   for(let j=min;j<orbits.length;j++){let L=orbits[j];if(e+L.length>8)break;let add=0;for(let [a,b]of L){if(A[a]&A[b])break;A[a]|=1<<b;A[b]|=1<<a;add++;}
    if(add===L.length)rec(j+1,e+add);
    for(let k=0;k<add;k++){let[a,b]=L[k];A[a]^=1<<b;A[b]^=1<<a;}
   }
  }
  rec(0,0);
  for(let e=0;e<=8;e++)totals[e]+=cnt[e]*mult;fixedData.push({cycleType:P,multiplicity:mult,fixed:cnt});
 }
 ck(totals.every(x=>x%fact(n)===0),"Burnside integral");
 out[n]={counts:Object.fromEntries(totals.map((x,e)=>[e,x/fact(n)]).filter(x=>x[1])),fixedData};
 report({n,counts:out[n].counts});
}
return out;
})(x=>console.error(JSON.stringify(x)));
let g=Array(9).fill(0);for(let p of Object.values(result))for(let[e,n]of Object.entries(p.counts))g[e]+=n;let P=Array(9).fill(0);P[0]=1;for(let e=1;e<=8;e++)for(let i=0;i<g[e];i++)for(let j=e;j<=8;j++)P[j]+=P[j-e];if(P[8]!==267||g.reduce((a,b)=>a+b,0)!==186)throw Error("inventory count mismatch");console.log(JSON.stringify({result,g,P},null,2));
