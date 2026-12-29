"use strict";
let seed=3981227;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const ck=(x,m)=>{if(!x)throw Error(m);};
const S={randomPosets:0,structuredPosets:0,arcFamilies:0,foolingPairs:0,statesChecked:0,residualStates:0,parityClasses:0,chainComparisons:0,zeroPathCases:0,onePathCases:0,maxRatio:0,mixedCeilingChecks:0};
function closure(t,C){for(let j=0;j<t;j++)for(let i=0;i<t;i++)if(C[i]>>j&1)C[i]|=C[j];return C;}
function check(t,C,E){
 S.arcFamilies++;
 let usedA=new Set(),usedB=new Set(),out=Array(t).fill(-1),inc=Array(t).fill(-1);
 for(let [a,b]of E){ck(a!==b&&!(C[a]>>b&1)&&!usedA.has(a)&&!usedB.has(b),"bad arc family");usedA.add(a);usedB.add(b);out[a]=b;inc[b]=a;}
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let [a,b]=E[i],[c,d]=E[j];ck((C[a]>>d&1)||(C[c]>>b&1),"not pairwise disjoint arc words");S.foolingPairs++;}
 let paths=[],cycles=[],used=new Set();
 for(let i=0;i<t;i++)if(inc[i]===-1){let a=[];for(let j=i;j!==-1;j=out[j]){a.push(j);ck(!used.has(j),"path repeat");used.add(j);}paths.push(a);}
 for(let i=0;i<t;i++)if(!used.has(i)){let a=[],j=i;do{ck(!used.has(j),"cycle repeat");used.add(j);a.push(j);j=out[j];}while(j!==i);ck(a.length>=2,"loop");cycles.push(a);}
 let k=paths.length;ck(k===t-E.length,"component count");
 let D=C.slice();for(let [a,b]of E)D[a]|=1<<b;closure(t,D);
 for(let A of cycles)for(let B of cycles)if(A!==B)ck((D[A[0]]>>B[0]&1)||(D[B[0]]>>A[0]&1),"cycle not comparable");
 let layer=new Map(),W=0;
 for(let x=0;x<(1<<t);x++){
  S.statesChecked++;
  if(!D.every((r,i)=>!(x>>i&1)||(r&x)===r))continue;W++;S.residualStates++;
  let z=paths.map(A=>{let k=A.findIndex(i=>x>>i&1);if(k<0)k=A.length;ck(A.every((i,j)=>Number(!!(x>>i&1))===Number(j>=k)),"not path cut");return k;});
  let c=cycles.map(A=>{let b=1-(x>>A[0]&1);ck(A.every(i=>1-(x>>i&1)===b),"not constant cycle");return b;});
  let key=z.map(x=>x%2).join(""),L=layer.get(key)||[];L.push(z.concat(c));layer.set(key,L);
 }
 let sum=0;
 for(let [key,L]of layer){
  S.parityClasses++;L.sort((a,b)=>a.reduce((s,x)=>s+x,0)-b.reduce((s,x)=>s+x,0));
  for(let i=0;i+1<L.length;i++){ck(L[i].every((x,j)=>x<=L[i+1][j]),"parity not chain");S.chainComparisons++;}
  let cap=1+cycles.length;for(let j=0;j<paths.length;j++){let count=0;for(let a=0;a<=paths[j].length;a++)if(a%2===Number(key[j]))count++;cap+=count-1;}
  ck(L.length<=cap,"parity chain length");sum+=cap;
 }
 let cap=k?2**(k-1)*(t-k+2):Math.floor(t/2)+1;
 ck(W<=sum&&sum<=cap,"state cap");S.maxRatio=Math.max(S.maxRatio,W/cap);
 if(k===0)S.zeroPathCases++;if(k===1)S.onePathCases++;
 if(k<=1){ck(E.length+W<=2*t,"mixed ceiling");S.mixedCeilingChecks++;}
}
for(let t=2;t<=12;t++)for(let i=0;i<220;i++){
 let ord=sh([...Array(t).keys()]),C=[...Array(t)].map((_,i)=>1<<i);
 for(let j=0;j<t;j++)for(let k=j+1;k<t;k++)if(rnd(5)===0)C[ord[j]]|=1<<ord[k];closure(t,C);S.randomPosets++;
 for(let z=0;z<3;z++){
  let opts=[];for(let a=0;a<t;a++)for(let b=0;b<t;b++)if(a!==b&&!(C[a]>>b&1))opts.push([a,b]);sh(opts);
  let E=[],A=new Set(),B=new Set();for(let [a,b]of opts)if(!A.has(a)&&!B.has(b)&&E.every(([c,d])=>(C[a]>>d&1)||(C[c]>>b&1))){E.push([a,b]);A.add(a);B.add(b);}
  check(t,C,E);
 }
}
// Structured independent controls with support cycles of length 2 or 3,
// arbitrary paths (including isolated), and component-order implications.
// Within a path use all forward jumps of length >=3, ensuring all distinct
// support arcs conflict without making an individual arc impossible.
for(let t=2;t<=16;t++)for(let it=0;it<85;it++){
 let rest=t,cs=[];
 while(rest){let size=1+rnd(Math.min(5,rest)),cyc=(size===2||size===3)&&rnd(2)===0;cs.push({size,cyc});rest-=size;}
 let C=[...Array(t)].map((_,i)=>1<<i),E=[],v=0;
 for(let u=0;u<cs.length;u++){
  let {size:s,cyc}=cs[u];for(let i=0;i+1<s;i++)E.push([v+i,v+i+1]);if(cyc)E.push([v+s-1,v]);
  if(!cyc)for(let i=0;i<s;i++)for(let j=i+3;j<s;j++)C[v+i]|=1<<(v+j);
  for(let a=v;a<v+s;a++)for(let b=v+s;b<t;b++)C[a]|=1<<b;
  v+=s;
 }closure(t,C);S.structuredPosets++;check(t,C,E);
}
// Target k=0 and k=1 support cases, including multiple cycle SCCs.
for(let a=0;a<=7;a++)for(let b=0;b<=4;b++)for(let p=0;p<=12;p++){
 let t=2*a+3*b+p;if(t<2||t>16||p===0&&a+b===0)continue;
 let cs=[...Array(a)].map(()=>({s:2,c:true})).concat([...Array(b)].map(()=>({s:3,c:true})),p?[{s:p,c:false}]:[]);
 let C=[...Array(t)].map((_,i)=>1<<i),E=[],v=0;
 for(let {s,c}of cs){for(let i=0;i+1<s;i++)E.push([v+i,v+i+1]);if(c)E.push([v+s-1,v]);if(!c)for(let i=0;i<s;i++)for(let j=i+3;j<s;j++)C[v+i]|=1<<(v+j);
  for(let i=v;i<v+s;i++)for(let j=v+s;j<t;j++)C[i]|=1<<j;v+=s;}
 closure(t,C);S.structuredPosets++;check(t,C,E);
}
console.log(JSON.stringify(S,null,2));