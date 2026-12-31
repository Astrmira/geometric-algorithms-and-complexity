import fs from "node:fs";
const D=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8"));
function ds(W,n){for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let p=-1,r=0;for(let x of W)if(x===a||x===b){if(x!==p)r++;p=x}if(r>4)return false}return true}
function del(W,S){return W.filter(x=>!S.has(x)).filter((x,i,A)=>!i||x!==A[i-1])}
function ledger(W,S){let I=0,E=0,inside=0,out=-1;for(let i=0;i<W.length;i++){let x=W[i];if(S.has(x)){inside++;if(i&&i+1<W.length&&W[i-1]===W[i+1]&&S.has(W[i-1]))I++}else{if(inside>=2&&out===x)E++;inside=0;out=x}}return{I,E,inside,out}}
function transitions(P,a,b){let p=-1,k=0;for(let x of P)if(x===a||x===b){if(p>=0&&p!==x)k++;p=x}return k}
let assertions=0,words=0,subsets=0,cuts=0,flanks=0,deathCuts=0;
function ck(b,m){assertions++;if(!b)throw Error(m)}
function check(W,n,Ss){let d=Array.from({length:n},(_,x)=>W.length-del(W,new Set([x])).length),first=Array(n).fill(-1),last=Array(n).fill(-1),penult=Array(n).fill(-1);
 for(let i=0;i<W.length;i++){let x=W[i];if(first[x]<0)first[x]=i;penult[x]=last[x];last[x]=i}
 for(let x=0;x<n;x++)if(penult[x]>=0&&last[x]+1<W.length&&W[last[x]-1]===W[last[x]+1]){let y=W[last[x]-1];ck(first[y]>penult[x],"death parent later than penultimate");flanks++}
 for(let cut=0;cut<=W.length;cut++){let demand=[],capacity=Array(n).fill(0);for(let x=0;x<n;x++){let f=0;for(let i=cut;i<W.length;i++)if(W[i]===x)f++;capacity[x]=Math.max(0,f-1)+(f&&cut>0&&W[cut-1]===x?1:0);if(last[x]<cut||penult[x]<0||last[x]+1===W.length||W[last[x]-1]!==W[last[x]+1])continue;let y=W[last[x]-1],th=penult[x]>=cut?cut-1:penult[x];ck(first[y]>th,"death threshold");demand.push({x,y,th});}
 for(let x=0;x<n;x++){let use=demand.filter(q=>q.y===x).length;ck(use<=capacity[x],"death slot capacity")}
 for(let q of [-1,...demand.map(v=>v.th)]){let need=demand.filter(d=>d.th>=q).length,cap=capacity.reduce((a,v,x)=>a+(first[x]>q?v:0),0);ck(need<=cap,"nested mandatory death Hall")}
 deathCuts++}
 for(let S of Ss){let a=ledger(W,S),L=W.length-del(W,S).length;ck(L===[...S].reduce((x,y)=>x+d[y],0)-a.I+a.E,"exact deletion ledger");subsets++;
 for(let cut=0;cut<=W.length;cut++){let P=W.slice(0,cut),F=new Set(W.slice(cut)),b=ledger(P,S),O=b.inside>0&&b.out>=0&&F.has(b.out)?1:0,R=0,U=[...S].filter(x=>F.has(x));
  for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++)R+=3-transitions(P,U[i],U[j]);ck(a.E<=b.E+O+R,"future compensation bound");ck(a.I-a.E>=b.I-b.E-O-R,"prefix lower bound");cuts++}
 }words++}
for(let n=1;n<=4;n++){let W=[];function gen(used){if(used===n){let S=[];for(let m=1;m<(1<<n);m++)S.push(new Set(Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i))));check(W,n,S)}
 for(let x=0;x<=Math.min(used,n-1);x++){if(W.at(-1)===x)continue;W.push(x);if(ds(W,n))gen(used+(x===used?1:0));W.pop()}}
 gen(0)}
let state=11;function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%n}
for(let w of D.words){let W=[...w].map(x=>x.charCodeAt(0)-65),n=Math.max(...W)+1,S=[];for(let j=0;j<400;j++){let r=2+rnd(Math.min(n-1,9)),s=new Set();while(s.size<r)s.add(rnd(n));S.push(s)}check(W,n,S)}
console.log(JSON.stringify({words,subsets,cuts,flanks,deathCuts,assertions}));
