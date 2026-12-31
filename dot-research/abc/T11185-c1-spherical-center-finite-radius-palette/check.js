
"use strict";
let count={assertions:0,orientedPotentialFacets:0,appearanceProbabilityIdentities:0,samples:0,hullFacetOccurrences:0,normalConeRepresentations:0,nonemptyUnhitHalfspaces:0,coveredConflictLabels:0,sphericalLocalCenters:0,rotatedPhysicalCenters:0,replicatedPhysicalPoints:0,exactRadiusPreservations:0,ownTraceChecks:0,crossBlockExclusions:0,fillerExclusions:0};
function ck(x,m){count.assertions++;if(!x)throw Error(m);}
const norm=v=>v.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),sc=(a,k)=>a.map(x=>x*k),add=(a,b)=>a.map((x,i)=>x+b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),bit=i=>1<<i;
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
function combos(arr,k){if(k===0)return [[]];let out=[];for(let i=0;i<=arr.length-k;i++)for(let tail of combos(arr.slice(i+1),k-1))out.push([arr[i],...tail]);return out;}
const N=8,idx=[0,1,2,3,4,5,6,7],pts=idx.map(i=>{let t=BigInt(i-3);return [t,t*t,t*t*t];});
let fs=[];
for(let I of combos(idx,3)){
 let v=pts[I[0]], n0=cross(sub(pts[I[1]],v),sub(pts[I[2]],v));
 for(let s of [-1n,1n]){
  let n=sc(n0,s),D=I.reduce((a,i)=>a|bit(i),0),C=0;
  for(let j of idx)if(!I.includes(j)){let val=dot(n,sub(pts[j],v));ck(val!==0n,"GP");if(val>0n)C|=bit(j);}
  let m=pop(C);fs.push({I,n,D,C,m,v});
  let num1=0n,num2=0n;
  for(let S=0;S<1<<N;S++)if((S&D)===D&&(S&C)===0){num1++;num2+=3n**BigInt(N-pop(S));}
  ck(num1===2n**BigInt(N-3-m),"Bernoulli 1/2 numerator");ck(num2===3n**BigInt(m)*4n**BigInt(N-3-m),"Bernoulli 1/4 numerator");count.appearanceProbabilityIdentities+=2;count.orientedPotentialFacets++;
 }
}
function coneRep(ns,a){
 for(let i of ns){
  if(norm(cross(i.n,a))===0n&&dot(i.n,a)>0n)return [i];
 }
 for(let [i,j] of combos(ns,2)){
   let ni=cross(i.n,j.n);if(!norm(ni)||dot(ni,a)!==0n)continue;
   let D=norm(ni),c1=dot(cross(a,j.n),ni),c2=dot(cross(i.n,a),ni);
   if(c1>=0n&&c2>=0n){ck(norm(sub(add(sc(i.n,c1),sc(j.n,c2)),sc(a,D)))===0n,"actual two-cone representation");return [i,j];}
 }
 for(let [i,j,k] of combos(ns,3)){
  let D=det(i.n,j.n,k.n);if(D===0n)continue;let u=det(a,j.n,k.n),v=det(i.n,a,k.n),w=det(i.n,j.n,a);
  if(u*D>=0n&&v*D>=0n&&w*D>=0n){ck(norm(sub(add(add(sc(i.n,u),sc(j.n,v)),sc(k.n,w)),sc(a,D)))===0n,"actual three-cone representation");return [i,j,k];}
 }
 throw Error("no normal cone representation");
}
let axs=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)if(i||j||k)axs.push([BigInt(i),BigInt(j),BigInt(k)]);
for(let S=0;S<1<<N;S++){
 let n=pop(S),f=fs.filter(x=>(S&x.D)===x.D&&(S&x.C)===0);
 ck(f.length===(n>=4?2*n-4:n===3?2:0),"actual potential facets Euler count");count.samples++;count.hullFacetOccurrences+=f.length;
 if(n<4)continue;
 for(let a of axs){
  let ids=idx.filter(i=>S&bit(i)),v=ids.reduce((i,j)=>dot(a,pts[j])>dot(a,pts[i])?j:i);
  let b=dot(a,pts[v]),H=idx.filter(i=>dot(a,pts[i])>b);
  if(!H.length)continue;
  let ns=f.filter(x=>x.D&bit(v)),rep=coneRep(ns,a),U=rep.reduce((t,x)=>t|x.C,0);
  count.normalConeRepresentations++;count.nonemptyUnhitHalfspaces++;
  for(let i of H){ck(U&bit(i),"missed halfspace label belongs to a chosen facet conflict");count.coveredConflictLabels++;}
  ck(rep.some(x=>H.filter(i=>x.C&bit(i)).length>=Math.ceil(H.length/3)),"heavy conflict share");
 }
}
// Physical bank at o=(0,-1,0), O=0, rho=1, r0=1/2; rotate entire actual balls.
const C=128n;
function angle(n,d){return {a:d*d-n*n,b:d*d+n*n,s:2n*n*d};}
const W=z=>C**BigInt(4*(1+3**z));
const V=z=>{let t=C**BigInt(3*3**z);return angle(t+64n,t*64n);};
function site(h){
 let w=W(h),a=V((h+1)%3); // only physical controls, no switch trace claim for this rotation bank
 // local p=(w_site, (1/2) cos(phi), (1/2) sin(phi)); global y subtract 1
 let d=2n*w*a.b;
 return {P:[2n*a.b,w*a.a-d,w*a.s],d,own:h};
}
let bank=[];
for(let a=0;a<3;a++)for(let t=0;t<3;t++){
 let w=W(a),u=w*16n,s=V(t),b=s.b,x=s.a,z=s.s,d=b*b*(u*u+1n);
 let c=[2n*u*x*b,2n*x*x,2n*x*z],l=2n*x*b;
 ck(norm(c)===2n*d*c[1],"local true sphere center");count.sphericalLocalCenters++;
 // radius^2=1/4+|c_local|^2-lambda
 let rn=d*d+4n*norm(c)-4n*l*d;
 ck(rn>0n,"positive radius");
 bank.push({P:[c[0],c[1]-d,c[2]],d,rn,rd:4n*d*d});
}
const sites=[0,1,2].map(site);
function powSign(p,c){return norm(sub(sc(p.P,c.d),sc(c.P,p.d)))*c.rd-c.rn*p.d*p.d*c.d*c.d;}
let signs=bank.map(c=>sites.map(p=>{let z=powSign(p,c);ck(z!==0n,"strict base physical trace");return z<0n;}));
const D=128n**80n,rep=[];for(let p of sites)for(let j=1;j<=3;j++)rep.push({P:[p.P[0]*D+p.d*BigInt(j),p.P[1]*D,p.P[2]*D],d:p.d*D,own:p.own});
for(let c of bank)for(let p of rep)ck((powSign(p,c)<0n)===signs[bank.indexOf(c)][p.own]&&powSign(p,c)!==0n,"strict real replicas");
let Rs=[angle(0n,1n),angle(1n,5n),angle(2n,5n),angle(3n,5n)];
function rotate(x,r){return {...x,P:[r.a*x.P[0]-r.s*x.P[1],r.s*x.P[0]+r.a*x.P[1],r.b*x.P[2]],d:x.d*r.b};}
let Bbank=Rs.map(r=>bank.map(c=>rotate(c,r))),Pstock=Rs.map(r=>rep.map(p=>rotate(p,r)));
for(let j=0;j<Rs.length;j++){
 for(let z of Pstock[j])count.replicatedPhysicalPoints++;
 for(let i=0;i<bank.length;i++){
  let c=Bbank[j][i];ck(norm(c.P)===c.d*c.d,"rotated center still on same sphere");count.rotatedPhysicalCenters++;
  ck(c.rn===bank[i].rn&&c.rd===bank[i].rd,"identical exact radius across rotations");count.exactRadiusPreservations++;
  for(let b=0;b<Rs.length;b++)for(let p of Pstock[b]){
   let pow=powSign(p,c);ck(pow!==0n,"strict rotated physical trace");
   if(b===j){ck((pow<0n)===signs[i][p.own],"own rotated replicated membership");count.ownTraceChecks++;}
   else{ck(pow>0n,"true cross block exclusion");count.crossBlockExclusions++;}
  }
  ck(powSign({P:[100n,0n,0n],d:1n},c)>0n,"fill outside all real witness balls");count.fillerExclusions++;
 }
}
console.log(JSON.stringify({scope:"exact oriented hull triple appearance, normal-cone coverage, strict physical rotating-copy isolation with shared radii",counter:count,rotationCopies:Rs.length,baseWitnesses:bank.length,replicatedLabelsPerCopy:rep.length,basePositiveTraceSigns:signs.reduce((s,row)=>s+row.filter(Boolean).length,0)},null,2)+"\n");
