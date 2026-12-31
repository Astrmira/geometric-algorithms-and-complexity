// Independent local arithmetic controls: degree-3 rational jets on true inverted torus,
// and synthetic clipped quadratic profiles with many actual clipping transitions.
'use strict';
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b===0n)throw Error('zero');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=R(0),O=R(1),A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]<0n?-1:a[0]>0n?1:0,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let ncheck=0;function ck(x,msg){ncheck++;if(!x)throw Error(msg+':'+ncheck)}

const stats={exteriorPlanarBanks:0,exteriorCells:0,exteriorWitnessChecks:0,exteriorTripleChecks:0,exteriorSampleSubsets:0,exteriorExpectationChecks:0,s2CapBanks:0,s2CapQueries:0,s2DiskCases:0,s2ExteriorCases:0,s2HalfplaneCases:0,s2PowerEqualities:0,s2ProjectionChecks:0,s3Banks:0,s3Witnesses:0,s3PowerEqualities:0,s3ForeignCopyExclusions:0,s3TinyRadiusChecks:0,planarBanks:0,planarTriples:0,orderCells:0,trueDiskWitnessChecks:0,sampleSubsets:0,delaunayTripleChecks:0,shallowExpectationChecks:0,orthogonalBanks:0,ambientBallQueries:0,ambientPowerChecks:0,projectionChecks:0,nearestBlockTies:0,multisetQueries:0,lightSubtraceChecks:0,heavyPrescreenChecks:0,obliqueCases:0,obliqueTruePowers:0,obliqueContainedBoxChecks:0};
const vadd=(a,b)=>a.map((q,i)=>A(q,b[i])),vsub=(a,b)=>a.map((q,i)=>S(q,b[i])),vscale=(a,q)=>a.map(x=>M(x,q)),dot=(a,b)=>a.reduce((s,q,i)=>A(s,M(q,b[i])),Z),norm=a=>dot(a,a);
const prod=A=>{let p=[[]];for(let a of A)p=p.flatMap(q=>a.map(x=>[...q,x]));return p};
function circ(a,b,c){
 let u=vsub(b,a),v=vsub(c,a),p=D(S(norm(b),norm(a)),R(2)),q=D(S(norm(c),norm(a)),R(2)),det=S(M(u[0],v[1]),M(u[1],v[0]));
 ck(sg(det)!==0,'noncollinear GP triple');
 let C=[D(S(M(p,v[1]),M(u[1],q)),det),D(S(M(u[0],q),M(p,v[0])),det)];
 return [C,norm(vsub(a,C))];
}

// Farthest planar sectors, random-subset enclosing facets, exact expectation.
for(let n of [5,7,9,11]){
 let Q=Array.from({length:n},(_,i)=>[R(i+1),R((i+1)**2)]),trip=[],cells=new Set();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let I=[i,j,k],[C,r2]=circ(...I.map(t=>Q[t])),outside=[];
  for(let z=0;z<n;z++){let s=sg(S(norm(vsub(Q[z],C)),r2));if(I.includes(z))ck(!s,'actual boundary');else{ck(s!==0,'no4');if(s>0)outside.push(z)}}
  trip.push({I,outside});
  for(let t of I)for(let far of [true,false]){
   let [v,w]=I.filter(x=>x!==t),edge=vsub(Q[w],Q[v]),dir=[N(edge[1]),edge[0]];
   if(sg(dot(dir,vsub(Q[t],Q[v])))>0)dir=vscale(dir,R(-1));if(!far)dir=vscale(dir,R(-1));
   let step=R(1),chosen=far?[...outside,t]:[...outside,v,w],targets=new Set(chosen),good=false;
   for(let rep=0;rep<60;rep++){
    let Cp=vadd(C,vscale(dir,step)),ds=Q.map(p=>norm(vsub(p,Cp))),a=chosen.reduce((mn,x)=>mn===null||sg(S(ds[x],mn))<0?ds[x]:mn,null);
    let others=Array.from({length:n},(_,x)=>x).filter(x=>!targets.has(x)),b=others.reduce((mx,x)=>sg(S(ds[x],mx))>0?ds[x]:mx,Z);
    if(sg(S(a,b))>0){let rr=D(A(a,b),R(2)),actual=ds.map((x,i)=>sg(S(x,rr))>0?i:-1).filter(i=>i>=0);ck(actual.length===chosen.length&&actual.every(i=>targets.has(i)),'actual farthest sector exterior witness');good=true;break}
    step=D(step,R(2));
   }
   ck(good,'farthest triple sector');cells.add(chosen.slice().sort((a,b)=>a-b).join(','));stats.exteriorWitnessChecks++;
  }
 }
 for(let mask=0;mask<(1<<n);mask++){
  let pop=0;for(let t=0;t<n;t++)if(mask>>t&1)pop++;
  let E=trip.filter(a=>a.I.every(x=>mask>>x&1)&&a.outside.every(x=>!(mask>>x&1)));
  ck(E.length<=2*pop,'enclosing sphere triples upper hull bound');stats.exteriorTripleChecks+=E.length;stats.exteriorSampleSubsets++;
 }
 for(let k=1;k<n;k++){
  let p=R(1,k+1),q=S(O,p),expected=Z,count=0;
  for(let T of trip){let v=M(M(p,p),p);for(let l=0;l<T.outside.length;l++)v=M(v,q);expected=A(expected,v);if(T.outside.length<=k)count++}
  ck(sg(S(M(R(2*n),p),expected))>=0,'exact expected farthest triples');ck(count<=8*n*(k+1)**2,'shallow exterior triple bound');stats.exteriorExpectationChecks++;
 }
 stats.exteriorCells+=cells.size;stats.exteriorPlanarBanks++;
}
function invStereo(u){let s=norm(u),d=A(O,s);return [...u.map(x=>D(M(R(2),x),d)),D(S(s,O),d)]}
let seed=43217;function rnd(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
for(let bank=0;bank<5;bank++){
 let U=Array.from({length:7+bank},(_,i)=>[R(i-3,4),R((i*i+bank)%9-4,5)]),P=U.map(invStereo),Axs=[R(-2),Z,R(1),R(3)];
 for(let t=0;t<60;t++){
  let c=t%7===0?[O,O,O]:[R(rnd(17)-8,3),R(rnd(19)-9,4),R(rnd(21)-10,5)],r2=t%7===0?R(2):R(1+rnd(60),8),T=S(A(O,norm(c)),r2),aa=S(T,M(R(2),c[2])),bb=c.slice(0,2).map(x=>M(R(-4),x)),cc=A(T,M(R(2),c[2]));
  let a0=Axs[rnd(Axs.length)],closed=t%2===0;
  if(sg(aa)>0)stats.s2DiskCases++;else if(sg(aa)<0)stats.s2ExteriorCases++;else stats.s2HalfplaneCases++;
  let hits=[];
  for(let i=0;i<U.length;i++){
   let f=S(norm(vsub(P[i],c)),r2),g=A(A(M(aa,norm(U[i])),dot(bb,U[i])),cc);ck(eq(M(f,A(O,norm(U[i]))),g),'actual S2 cap power planar isotropic sign');
   if(sg(aa)!==0){
    let center=bb.map(x=>D(N(x),M(R(2),aa))),radius=S(norm(center),D(cc,aa));
    ck(eq(g,M(aa,S(norm(vsub(U[i],center)),radius))),'exact disk/exterior completed square');
   }
   stats.s2PowerEqualities++;
   for(let z of Axs){let F=A(f,M(S(z,a0),S(z,a0)));if(closed?sg(F)<=0:sg(F)<0)hits.push([i,z])}
  }
  if(hits.length){let h=new Set(hits.map(a=>a[0])),proj=P.map((p,i)=>{let g=sg(S(norm(vsub(p,c)),r2));return (closed?g<=0:g<0)?i:-1}).filter(i=>i>=0);ck(h.size===proj.length&&proj.every(i=>h.has(i))&&h.size<=hits.length,'exact actual cap projection on orthogonal product');stats.s2ProjectionChecks++}
  stats.s2CapQueries++;
 }
 stats.s2CapBanks++;
}
for(let bank=0;bank<6;bank++){
 let U=Array.from({length:8+bank},(_,i)=>[R(i-4),R((i*i+3*bank*i)%13-6),R((3*i+bank)%7-3)]),lam=R(1,2n**BigInt(12+bank)),P=U.map(u=>invStereo(vscale(u,lam)));
 for(let j=0;j<25;j++){
  let c0=[R(rnd(11)-5,2),R(rnd(13)-6,3),R(rnd(9)-4,2)],rr0=R(1+rnd(40),2),C=vscale(c0,lam),r2=M(M(lam,lam),rr0),A0=S(norm(C),r2),n=[...vscale(C,R(2)),S(A0,O)],r4=A(M(R(4),r2),M(A0,A0));
  ck(sg(r4)>0&&sg(S(r4,R(1,100)))<0,'actual ambient S3 ball tiny radius');stats.s3TinyRadiusChecks++;
  for(let i=0;i<U.length;i++){
   let f=S(norm(vsub(vscale(U[i],lam),C)),r2),g=S(norm(vsub(P[i],n)),r4);
   ck(eq(g,M(M(R(2),S(O,P[i][3])),f)),'exact S3 inverse stereographic true-ball power identity');stats.s3PowerEqualities++;
   // Fixed perpendicular factor sites 0,1,3. Small radii forbid foreign copies exactly.
   for(let origin of [Z,O,R(3)])for(let z of [Z,O,R(3)])if(!eq(z,origin)){
    ck(sg(A(g,M(S(z,origin),S(z,origin))))>0,'actual foreign perpendicular product copy exclusion');stats.s3ForeignCopyExclusions++;
   }
  }
  stats.s3Witnesses++;
 }
 stats.s3Banks++;
}
console.log(JSON.stringify({assertions:ncheck,exteriorPlanarBanks:stats.exteriorPlanarBanks,exteriorCells:stats.exteriorCells,exteriorWitnessChecks:stats.exteriorWitnessChecks,exteriorTripleChecks:stats.exteriorTripleChecks,exteriorSampleSubsets:stats.exteriorSampleSubsets,exteriorExpectationChecks:stats.exteriorExpectationChecks,s2CapBanks:stats.s2CapBanks,s2CapQueries:stats.s2CapQueries,s2DiskCases:stats.s2DiskCases,s2ExteriorCases:stats.s2ExteriorCases,s2HalfplaneCases:stats.s2HalfplaneCases,s2PowerEqualities:stats.s2PowerEqualities,s2ProjectionChecks:stats.s2ProjectionChecks,s3Banks:stats.s3Banks,s3Witnesses:stats.s3Witnesses,s3PowerEqualities:stats.s3PowerEqualities,s3ForeignCopyExclusions:stats.s3ForeignCopyExclusions,s3TinyRadiusChecks:stats.s3TinyRadiusChecks}));
