"use strict";
let counts={assertions:0,banks:0,subsets:0,emptySubsets:0,vertices:0,actualTetrahedra:0,edgeEulerChecks:0,independentVolumeChecks:0,potentialTetrahedra:0,appearanceIff:0,exactBernoulliProbabilities:0,coveredQueryChecks:0,wholeConflictChecks:0};
function ck(t,s){counts.assertions++;if(!t)throw Error(s)}
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a||1n};
const F=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function subsets(a,k){let out=[];function go(t,j){if(t.length===k){out.push(t);return}for(let i=j;i<=a.length-(k-t.length);i++)go(t.concat(a[i]),i+1)}go([],0);return out}
function det(M){let n=M.length;if(n===1)return M[0][0];let s=0n;for(let j=0;j<n;j++){let v=M[0][j];if(v)s+=(j%2?-v:v)*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j)))}return s}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const planeVal=(r,v)=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]-r[3]*v[3];
function vertex(rows,ids){
 let A=ids.map(i=>rows[i].slice(0,3)),b=ids.map(i=>rows[i][3]),D=det(A);
 if(!D)throw Error("non-generic triple");
 let x=[0,1,2].map(j=>det(A.map((r,i)=>r.map((u,l)=>l===j?b[i]:u))));
 if(D<0n){D=-D;x=x.map(y=>-y)}
 return x.concat(D)
}
function vol(vs){return F(abs(det(vs)),vs.reduce((p,v)=>p*v[3],1n))}
function mean(vs){
 let s=vs[0].map(()=>F(0n));
 for(let v of vs)for(let j=0;j<3;j++)s[j]=add(s[j],F(v[j],v[3]));
 let den=s.slice(0,3).reduce((p,x)=>p*x[1],1n);
 return s.slice(0,3).map(x=>x[0]*(den/x[1])).concat(den*BigInt(vs.length))
}
function inTet(T,x){let d=det(T);return T.every((_,i)=>det(T.map((v,j)=>j===i?x:v))*d>=0n)}
let seed=97231;function ri(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
const fixed=[[-1n,0n,0n,10n],[0n,-1n,0n,10n],[0n,0n,-1n,10n],[1n,1n,1n,10n]];
for(let bank=0;bank<8;bank++){
 const n=6+(bank%2),N=n+4,ids=Array.from({length:N},(_,i)=>i);
 let rows=fixed.map(r=>r.slice());
 while(rows.length<N){
  let row=[...Array.from({length:3},()=>BigInt(ri(37)-18)),BigInt(ri(71)-35)],test=rows.concat([row]),idx=test.length-1,old=Array.from({length:idx},(_,i)=>i);
  if(row.slice(0,3).every(v=>v===0n)||row[3]===0n)continue;
  if(subsets(old,2).some(ss=>det(ss.concat(idx).map(i=>test[i].slice(0,3)))===0n))continue;
  if(subsets(old,3).some(ss=>det(ss.concat(idx).map(i=>test[i]))===0n))continue;
  rows.push(row)
 }
 const all=subsets(ids,3).map(D=>({D,p:vertex(rows,D)})).filter(v=>fixed.every(r=>planeVal(r,v.p)<=0n));
 let cost;
 for(;;){
  cost=Array.from({length:3},()=>BigInt(ri(257)-128));
  if(!all.some((u,i)=>all.slice(i+1).some(v=>dot(cost,u.p.slice(0,3))*v.p[3]===dot(cost,v.p.slice(0,3))*u.p[3])))break;
 }
 for(let v of all){
  ck(rows.filter(r=>planeVal(r,v.p)===0n).length===3,"three active exact planes");
  v.mask=v.D.reduce((s,i)=>i<4?s:s|1<<(i-4),0);
  v.conf=rows.reduce((s,r,i)=>i>=4&&planeVal(r,v.p)>0n?s|1<<(i-4):s,0);
  v.key=v.D.join(",")
 }
 const order=(u,v)=>{const x=dot(cost,u.p.slice(0,3))*v.p[3]-dot(cost,v.p.slice(0,3))*u.p[3];return x<0n?-1:x>0n?1:0};
 let family=new Map,byMask=[],queryBase=[[0n,0n,0n,1n],[-1n,2n,3n,1n],[3n,-4n,1n,1n],[-6n,-6n,-6n,1n],[10n,0n,0n,1n],[-10n,0n,0n,1n]];
 for(let S=0;S<(1<<n);S++){
  let verts=all.filter(v=>(v.mask&S)===v.mask&&!(v.conf&S)).sort(order);
  let cells=[];byMask.push(cells);counts.subsets++;
  if(!verts.length){counts.emptySubsets++;continue}
  ck(verts.length>=4,"full dim");
  counts.vertices+=verts.length;
  let root=verts[0],Fcts=[],canonicalVolume=F(0n),independentVolume=F(0n),interior=mean(verts.map(v=>v.p)),edgeCount=0;
  for(let f of ids){
   let vs=verts.filter(v=>v.D.includes(f));if(vs.length===0)continue;
   ck(vs.length>=3,"true facet");
   let edges=[];
   for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++){
    let common=vs[i].D.filter(a=>vs[j].D.includes(a));if(common.length===2)edges.push([vs[i],vs[j]])
   }
   ck(edges.length===vs.length,"polygon cycle");edgeCount+=edges.length;Fcts.push(f);
   let fc=mean(vs.map(v=>v.p));
   for(let [u,w] of edges)independentVolume=add(independentVolume,vol([interior,fc,u.p,w.p]));
   if(vs.includes(root))continue;
   let pivot=vs[0];
   for(let [u,w] of edges)if(u!==pivot&&w!==pivot){
    let V=[root,pivot,u,w],P=V.map(v=>v.p),key=V.map(v=>v.key).join("|"),D=V.reduce((s,v)=>s|v.mask,0),C=V.reduce((s,v)=>s|v.conf,0);
    // endpoint order controlled by global vertex order
    ck(!(D&C)&&pop(D)<=12,"bounded disjoint definition");
    ck(vol(P)[0]>0n,"nondegenerate canonical tetra");
    canonicalVolume=add(canonicalVolume,vol(P));
    let old=family.get(key);
    if(old){ck(old.D===D&&old.C===C,"same defining/conflict packet");old.masks.add(S)}
    else family.set(key,{D,C,masks:new Set([S]),P});
    cells.push({key,D,C,P});counts.actualTetrahedra++
   }
  }
  ck(verts.length-edgeCount/2+Fcts.length===2,"Euler");counts.edgeEulerChecks++;
  ck(eq(canonicalVolume,independentVolume)&&canonicalVolume[0]>0n,"independent centroid-volume triangulation");counts.independentVolumeChecks++;
  const candidate=all.map(v=>v.p).concat(queryBase,[interior]);
  // add non-boundary interior points of each actual tetra
  for(let T of cells)candidate.push(mean(T.P));
  for(let x of candidate){
   if(!fixed.every(r=>planeVal(r,x)<=0n))continue;
   let hits=rows.reduce((s,r,i)=>i>=4&&planeVal(r,x)>0n?s|1<<(i-4):s,0);
   if(hits&S)continue;
   let matches=cells.filter(T=>inTet(T.P,x));
   ck(matches.length>0,"covered empty query chamber");counts.coveredQueryChecks++;
   for(let T of matches){ck((hits&T.C)===hits,"one cell contains ALL missed labels");counts.wholeConflictChecks++}
  }
 }
 for(let [key,t] of family){
  counts.potentialTetrahedra++;
  for(let S=0;S<(1<<n);S++){
   ck(t.masks.has(S)===((t.D&S)===t.D&&(t.C&S)===0),"canonical appearance iff");
   counts.appearanceIff++
  }
  let d=pop(t.D),c=pop(t.C);
  for(let [p,q] of [[1n,3n],[2n,5n],[3n,4n]]){
   let weight=0n;for(let S of t.masks){let z=pop(S);weight+=p**BigInt(z)*(q-p)**BigInt(n-z)}
   ck(weight===p**BigInt(d)*(q-p)**BigInt(c)*q**BigInt(n-d-c),"exact Bernoulli occurrence");counts.exactBernoulliProbabilities++
  }
 }
 counts.banks++;
}
process.stdout.write(JSON.stringify(counts)+"\n");