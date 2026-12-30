"use strict";
const data=INPUT;let V=[...new Set(data.types.map(x=>x[0]).filter(x=>BigInt(x)!==0n))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0),U=V.filter(x=>!(x&(x-1n))),d=U.length;if(d!==data.rank)throw Error("rank");
let idx=V.map(x=>U.map((y,i)=>x&y?i:-1).filter(i=>i>=0));for(let j=0;j<V.length;j++)if(idx[j].reduce((x,i)=>x^U[i],0n)!==V[j])throw Error("basis");
let p=Array.from({length:d},(_,i)=>i),find=i=>p[i]===i?i:(p[i]=find(p[i]));for(let a of idx)for(let i of a.slice(1))p[find(i)]=find(a[0]);
let groups=new Map();for(let i=0;i<d;i++){let k=find(i);if(!groups.has(k))groups.set(k,{axes:[],labels:[]});groups.get(k).axes.push(i)}for(let j=0;j<V.length;j++)groups.get(find(idx[j][0])).labels.push(j);
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)}
function scan(A,r,realLabels){
 let n=A.length,q=r-3,total=choose(n,q),ind=0,found=0,witness=null,maxTypes=0;
 if(r<3||n<7||n-q<7)return {r,n,skipped:"rank or residual label count cannot contain F7",contractionSize:q,total:0,independent:0,FanoCount:0,maxTypes:0,witness:null};
 let bas=new Int32Array(r),mark=new Uint32Array(1<<r),serial=0,S=[];
 function reduce(x){for(let j=r-1;j>=0;j--)if((x>>j&1)&&bas[j])x^=bas[j];return x}
 function dfs(start){
  if(S.length===q){ind++;serial++;let count=0,types=[];for(let j=0;j<n;j++){let x=reduce(A[j]);if(x&&mark[x]!==serial){mark[x]=serial;count++;types.push([x,j])}}
   if(count>7)throw Error("quotient rank");
   maxTypes=Math.max(maxTypes,count);if(count===7){found++;if(!witness)witness={contraction:S.map(j=>realLabels[j]),ground:types.map(([x,j])=>({label:realLabels[j],reduced:x}))}}return
  }
  let remaining=q-S.length;for(let j=start;j<=n-remaining;j++){let x=reduce(A[j]);if(!x)continue;let b=31-Math.clz32(x);if(bas[b])throw Error("pivot");bas[b]=x;S.push(j);dfs(j+1);S.pop();bas[b]=0}
 }
 dfs(0);
 return {r,n,contractionSize:q,total,independent:ind,dependent:total-ind,FanoCount:found,maxTypes,witness}
}
let result=[];
for(let G of [...groups.values()].sort((a,b)=>a.axes[0]-b.axes[0])){
 let r=G.axes.length,axes=G.axes,uu=axes.map(i=>V.indexOf(U[i])),ex=G.labels.filter(j=>!uu.includes(j)),labs=[...uu,...ex],n=labs.length,k=n-r;
 let A=labs.map(j=>idx[j].reduce((x,i)=>x^(1<<axes.indexOf(i)),0)),D=Array.from({length:r},(_,j)=>A.slice(r).reduce((x,v,i)=>x|((v>>j&1)<<i),0)).concat(Array.from({length:k},(_,j)=>1<<j));
 if(A.slice(0,r).some((x,j)=>x!==(1<<j)))throw Error("unit");
 let names=labs.map(j=>"0x"+V[j].toString(16)),P=scan(A,r,names),Q=scan(D,k,names);
 result.push({minimumAxis:"0x"+U[axes[0]].toString(16),r,n,primal:P,dual:Q,regular:P.FanoCount+Q.FanoCount===0})
}
let hist={};for(let r of result){let k=r.r+"/"+r.n;let a=hist[k]??={components:0,regular:0,primalSubsets:0,dualSubsets:0,primalIndependent:0,dualIndependent:0,primalFano:0,dualFano:0,primalMax:0,dualMax:0};a.components++;a.regular+=r.regular?1:0;for(let [z,b] of [["primal",r.primal],["dual",r.dual]]){a[z+"Subsets"]+=b.total;a[z+"Independent"]+=b.independent;a[z+"Fano"]+=b.FanoCount;a[z+"Max"]=Math.max(a[z+"Max"],b.maxTypes)}}
let out={scope:"one fixed verified derived rank296 type bank, no raw; complete forbidden-minor scan via small exact support direct sums",types:data.types.length,labels:V.length,rank:d,components:result.length,allRegular:result.every(x=>x.regular),histogram:hist,results:result};
let cols=["minimumAxis","r","n","primal.r","primal.n","primal.contractionSize","primal.total","primal.independent","primal.dependent","primal.FanoCount","primal.maxTypes","primal.skipped","primal.witness","dual.r","dual.n","dual.contractionSize","dual.total","dual.independent","dual.dependent","dual.FanoCount","dual.maxTypes","dual.skipped","dual.witness","regular"];let rows=out.results.map(x=>cols.map(c=>c.split(".").reduce((a,k)=>a?.[k],x)??null));JSON.stringify({...out,results:undefined,componentColumns:cols,componentRows:rows})