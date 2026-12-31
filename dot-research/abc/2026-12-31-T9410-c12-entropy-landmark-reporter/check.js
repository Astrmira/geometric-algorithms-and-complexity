// Exact integer-rational coordinate replay of tensor-grid landmarks + dyadic trie.
// No throughput claim: counted exact distance tests, node visits, and outputs.
// Physical coordinates are represented by integer numerators with common denominator D=4.
"use strict";
const D=4;
let rng=0x19660d31;
function rand(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng}
const dist=(p,q)=>p.reduce((s,x,i)=>s+(x-q[i])*(x-q[i]),0);
const cmpPair=(a,b)=>a.d-b.d||a.id-b.id;
const assert=(x,m)=>{if(!x)throw Error(m)};
function tensor(m,s){
 let axis=[];for(let x=0;x<m;x+=s)axis.push(x);if(axis[axis.length-1]!==m-1)axis.push(m-1);
 let ids=Array.from({length:m*m*m},(_,i)=>i+1);for(let i=ids.length-1;i>0;i--){let j=rand()%(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
 let a=[],L=[],is=new Set(axis),n=0;
 for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let z=0;z<m;z++){
  let o={p:[D*x,D*y,D*z],id:ids[n++]};a.push(o);if(is.has(x)&&is.has(y)&&is.has(z))L.push(o)
 }return{a,L,axis}
}
function morton(p,size,J,lo){
 let h=size/(2**J),v=p.map((x,i)=>Math.floor((x-lo[i])/h)),key=0;
 for(let bit=J-1;bit>=0;bit--){
  let z=((v[0]>>bit)&1)*4+((v[1]>>bit)&1)*2+((v[2]>>bit)&1);
  key=key*8+z
 }return key
}
function trie(a,lo,size,J){
 let z=a.map(x=>({...x,key:morton(x.p,size,J,lo)})).sort((x,y)=>x.key-y.key||x.id-y.id),nodes=0;
 function build(begin,end,b,size,l){
  let out={begin,end,b,size,l,kids:[]};nodes++;
  if(l===J)return out;
  let denom=8**(J-l-1),i=begin;
  while(i<end){
   let c=Math.floor(z[i].key/denom)%8,j=i+1;
   while(j<end&&Math.floor(z[j].key/denom)%8===c)j++;
   let h=size/2;
   out.kids.push(build(i,j,[b[0]+h*((c>>2)&1),b[1]+h*((c>>1)&1),b[2]+h*(c&1)],h,l+1));
   i=j
  }return out
 }
 let root=build(0,z.length,lo,size,0);
 function boxDist(q,b,s){
  let mn=0,mx=0;
  for(let i=0;i<3;i++){
   let a=b[i],c=a+s,d=q[i],u=d<a?a-d:d>c?d-c:0,v=Math.max(Math.abs(d-a),Math.abs(d-c));
   mn+=u*u;mx+=v*v
  }return[mn,mx]
 }
 function report(q,r2,id){
  let out=[],counts={visits:0,boundaryTests:0,interiorEmits:0,boundaryLeaves:0,outputs:0};
  function walk(n){
   counts.visits++;let [mn,mx]=boxDist(q,n.b,n.size);
   if(mn>r2)return;
   if(mx<r2){for(let i=n.begin;i<n.end;i++){out.push(z[i]);counts.interiorEmits++}return}
   if(!n.kids.length){
    counts.boundaryLeaves++;
    for(let i=n.begin;i<n.end;i++){
     counts.boundaryTests++;let p=z[i],d=dist(p.p,q);
     if(d<r2||d===r2&&p.id<=id)out.push(p)
    }return
   }for(let c of n.kids)walk(c)
  }walk(root);counts.outputs=out.length;return{out,counts}
 }
 return{report,nodes};
}
function querySet(m){
 let a=[],mid=D*(m-1)/2,last=D*(m-1);
 // Interior, boundary, exact half-integral ties, externally far corners/edges/faces.
 for(let x of [0,mid,last])for(let y of [0,mid,last])for(let z of [0,mid,last])a.push([x,y,z]);
 for(let x of [-4000,mid,last+4000])for(let y of [-4000,mid,last+4000])for(let z of [-4000,mid,last+4000])a.push([x,y,z]);
 for(let i=0;i<60;i++)a.push([rand()%(last+60)-30,rand()%(last+60)-30,rand()%(last+60)-30]);
 for(let i=0;i<12;i++)a.push([2+4*(rand()%(m-1)),2+4*(rand()%(m-1)),2+4*(rand()%(m-1))]);
 return a
}
let results=[];
for(let [m,s] of [[12,3],[20,4],[32,5]]){
 let {a,L}=tensor(m,s),N=a.length,U=1;while(U<m)U*=2;
 let J=Math.max(0,Math.floor(Math.log2(m/s))),T=trie(a,[0,0,0],D*U,J);
 let Qs=querySet(m),stats={N,m,s,landmarks:L.length,nodes:T.nodes,depth:J,queries:Qs.length,topTChecks:0,maxRankPerTSd:0,maxInclusiveSpherePerTSd:0,maxBoundaryTests:0,totalBoundaryTests:0,totalVisits:0,totalOutputs:0,totalLandmarkDistanceTests:0,exactTieCuts:0};
 for(let qv of Qs){
  let all=a.map(x=>({id:x.id,d:dist(x.p,qv)})).sort(cmpPair),Land=L.map(x=>({id:x.id,d:dist(x.p,qv)})).sort(cmpPair);
  stats.totalLandmarkDistanceTests+=L.length; // reused for the three tested t values
  for(let t of [1,2,5]){
   let cut=Land[t-1],rank=all.findIndex(x=>x.id===cut.id)+1;
   let inc=all.filter(x=>x.d<=cut.d).length;
   let {out,counts}=T.report(qv,cut.d,cut.id),reportIDs=out.map(x=>x.id).sort((a,b)=>a-b),want=all.slice(0,rank).map(x=>x.id).sort((a,b)=>a-b);
   assert(rank>=t,"landmark rank lower");assert(JSON.stringify(reportIDs)===JSON.stringify(want),"report exact IDs");
   let top=out.map(x=>({id:x.id,d:dist(x.p,qv)})).sort(cmpPair).slice(0,t);
   assert(JSON.stringify(top)===JSON.stringify(all.slice(0,t)),"exact top-t");
   stats.topTChecks++;
   stats.maxRankPerTSd=Math.max(stats.maxRankPerTSd,rank/(t*s**3));
   stats.maxInclusiveSpherePerTSd=Math.max(stats.maxInclusiveSpherePerTSd,inc/(t*s**3));
   stats.maxBoundaryTests=Math.max(stats.maxBoundaryTests,counts.boundaryTests);
   stats.totalBoundaryTests+=counts.boundaryTests;stats.totalVisits+=counts.visits;stats.totalOutputs+=counts.outputs;
   if(inc>rank)stats.exactTieCuts++
  }
 }results.push(stats)
}
// Separate arbitrary-label reporter control, many exact repeated positions,
// radius zero and intentional boundary IDs. No tensor landmark theorem here.
let dup=[];for(let i=0;i<300;i++){
 let p=i<40?[16,16,16]:[4*(rand()%16),4*(rand()%16),4*(rand()%16)];
 dup.push({p,id:i+1})
}
let T=trie(dup,[0,0,0],64,3),dupchecks=0,zero=0,boundaryTies=0;
for(let qv of [[16,16,16],[0,0,0],[32,32,32],[-4000,16,16],[2,2,2],[63,63,63]]){
 let all=dup.map(x=>({id:x.id,d:dist(x.p,qv)})).sort(cmpPair);
 for(let k of [1,2,5,20,40,75,150,300]){
  let cut=all[k-1],want=all.slice(0,k).map(x=>x.id).sort((a,b)=>a-b);
  let have=T.report(qv,cut.d,cut.id).out.map(x=>x.id).sort((a,b)=>a-b);
  assert(JSON.stringify(want)===JSON.stringify(have),"duplicate tie cutoff exact");
  dupchecks++;if(cut.d===0)zero++;if(all.filter(x=>x.d===cut.d).length>1)boundaryTies++
 }
}
// Exact coordinate-map and >d*s^2 decrease checks in integer units (D=4).
let mapChecks=0,farChecks=0;
for(let m of [9,28,71,102])for(let s of [2,3,4,7]){
 let axis=[];for(let x=0;x<m;x+=s)axis.push(D*x);if(axis[axis.length-1]!==D*(m-1))axis.push(D*(m-1));
 for(let qv of [-4000,-1,0,2,13,D*(m-1)/2,D*(m-1),D*m+1,4000]){
  let i0=axis.reduce((b,x,i)=>Math.abs(x-qv)<Math.abs(axis[b]-qv)?i:b,0);
  for(let p=0;p<m;p++){
   let x=D*p,between=axis.filter(z=>Math.min(x,qv)<=z&&z<=Math.max(x,qv));
   let g=between.length?between.reduce((b,z)=>Math.abs(z-x)<Math.abs(b-x)?z:b):axis[i0];
   assert(Math.abs(g-x)<=D*s,"fine displacement");
   assert((g-qv)**2-(x-qv)**2<=(D*s)**2,"fine cost increase");mapChecks++
  }
  const K=7;
  for(let i=0;i<axis.length;i++)if(Math.abs(i-i0)>=K){
   let j=i+K*Math.sign(i0-i);
   assert((axis[i]-qv)**2-(axis[j]-qv)**2>3*(D*s)**2,"strict coarse decrease");farChecks++
  }
 }
}
let output={scope:"exact integer numerator replay, no speed benchmark",results,duplicateControl:{labels:dup.length,nodes:T.nodes,checks:dupchecks,zeroRadiusCuts:zero,nontrivialBoundaryTieCuts:boundaryTies},mapChecks,farChecks};
console.log(JSON.stringify(output,null,2));
