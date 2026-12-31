// Independent local arithmetic controls: degree-3 rational jets on true inverted torus,
// and synthetic clipped quadratic profiles with many actual clipping transitions.
'use strict';
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b===0n)throw Error('zero');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=R(0),O=R(1),A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]<0n?-1:a[0]>0n?1:0,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let ncheck=0;function ck(x,msg){ncheck++;if(!x)throw Error(msg+':'+ncheck)}

const vadd=(a,b)=>a.map((q,i)=>A(q,b[i])),vsub=(a,b)=>a.map((q,i)=>S(q,b[i])),vscale=(a,q)=>a.map(x=>M(x,q)),dot=(a,b)=>a.reduce((s,q,i)=>A(s,M(q,b[i])),Z),norm=a=>dot(a,a);
const prod=A=>{let p=[[]];for(let a of A)p=p.flatMap(q=>a.map(x=>[...q,x]));return p};
const le=(a,b)=>sg(S(a,b))<=0, lt=(a,b)=>sg(S(a,b))<0;
function E(t){let tt=M(t,t),d=A(O,tt);return [D(S(O,tt),d),D(M(R(2),t),d)]}
function sphere(u){let nn=norm(u),d=A(O,nn);return [...u.map(v=>D(M(R(2),v),d)),D(S(O,nn),d)]}
let seed=2019887;function rnd(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
const stats={carrierBanks:0,carrierQueries:0,sideContractions:0,trueProductBallChecks:0,atomicZeroReach:0,circleSideCases:0,constantCosts:0,closedBudgetZero:0,fullSphereGeometricChecks:0,metricCellChecks:0,ellipseBanks:0,ellipseWitnesses:0,perturbedSites:0,actualSignedPowers:0,foreignMacroExclusions:0,smallPerturbRatioChecks:0,marginImplications:0};
for(let bank=0;bank<6;bank++){
 let Cpts=[R(-2),R(-1),R(-1,2),Z,R(1,3),R(1),R(2),R(1,1000),R(2,1000),R(-1,1000)].map(t=>vscale(E(t),R(bank+1)));Cpts.push([R(-bank-1),Z]);
 let Lpts=[R(-7),R(-3),Z,R(2),R(6),R(1,1000),R(-1,1000)].map(x=>[x]);
 let Spts=[[Z,Z],[R(1),Z],[Z,R(1)],[R(-1),R(1,2)],[R(1,2),R(-1)],[R(2),R(1)],[R(1,1000),R(1,1000)],[R(-1,1000),Z]].map(u=>sphere(u));
 let factors=bank%2===0?[Cpts,Lpts]:[Cpts,Spts,Lpts],b=factors.length,types=bank%2===0?['circ','line']:['circ','sph','line'];
 let W=factors.map(a=>a.map(()=>1+rnd(9))),P=prod(factors.map(a=>a.map((_,i)=>i))),mass=H=>H.reduce((s,p)=>s+p.reduce((z,j,i)=>z*W[i][j],1),0);
 for(let trial=0;trial<70;trial++){
  let C=factors.map((a,i)=>types[i]==='sph'?vscale(a[rnd(a.length)],R(1+rnd(3))):a[0].map(()=>R(rnd(19)-9,3)));
  if(trial%7===0){C[0]=[R(2*(bank+1)),Z];for(let i=1;i<types.length;i++)C[i]=types[i]==='line'?[Z]:[Z,Z,R(2)];}
  if(trial%11===0)C[0]=[Z,Z];
  let cost=factors.map((a,i)=>a.map(p=>norm(vsub(p,C[i])))),F=p=>p.reduce((s,j,i)=>A(s,cost[i][j]),Z),threshold=trial%7===0?A(P.reduce((mx,p)=>lt(mx,F(p))?F(p):mx,Z),O):A(F(P[rnd(P.length)]),trial%2===0?Z:R(1,100)),closed=trial%2===0,ok=p=>closed?le(F(p),threshold):lt(F(p),threshold),hits=P.filter(ok);if(!hits.length)continue;
  let side=factors.map((a,i)=>a.map(p=>types[i]==='line'?(sg(S(p[0],C[i][0]))>0?1:0):types[i]==='circ'&&sg(norm(C[i]))>0?(sg(S(M(C[i][0],p[1]),M(C[i][1],p[0])))>0?1:0):0));
  let best=[],sgn=[];for(let s of prod(types.map(t=>t==='sph'?[0]:[0,1]))){let h=hits.filter(p=>p.every((j,i)=>side[i][j]===s[i]));if(mass(h)>mass(best)){best=h;sgn=s}}
  let q=factors.map((a,i)=>a.map((_,j)=>j).filter(j=>side[i][j]===sgn[i]).reduce((best,j)=>lt(cost[i][j],cost[i][best])?j:best));
  let T=S(threshold,F(q));if(eq(T,Z))stats.closedBudgetZero++;
  let U=factors.map((a,i)=>best.reduce((mx,p)=>{let d=norm(vsub(a[p[i]],a[q[i]]));return lt(mx,d)?d:mx},Z));
  let delta=R(1,32*b),alpha2=M(delta,delta); // chord-contraction strictly within arclength proof
  let Js=factors.map((a,i)=>a.map((_,j)=>j).filter(j=>le(norm(vsub(a[j],a[q[i]])),M(alpha2,U[i]))));
  for(let i=0;i<b;i++){if(eq(U[i],Z))stats.atomicZeroReach++;if(types[i]==='circ')stats.circleSideCases++;if(types[i]==='circ'&&eq(norm(C[i]),Z))stats.constantCosts++;if(types[i]==='sph')stats.fullSphereGeometricChecks++}
  for(let p of prod(Js)){ck(ok(p),'true contracted product in original ball');stats.trueProductBallChecks++}
  // Dyadic cell capture of the slightly smaller centered chord ball, strict containment.
  for(let i=0;i<b;i++){
   if(eq(U[i],Z))continue;
   let rad=R(1,16);let target=factors[i][q[i]],small=factors[i].filter(x=>le(norm(vsub(x,target)),M(rad,rad)));
   ck(small.length>0,'centered inner chord support');
   function floorR(a){let z=a[0]/a[1];if(a[0]<0n&&a[0]%a[1])z--;return z}
   for(let x of small){let key=x.map(t=>floorR(M(R(128),t)));for(let y of factors[i].filter(z=>z.every((v,j)=>floorR(M(R(128),v))===key[j]))){ck(le(norm(vsub(y,target)),R(1,64)),'cell in larger actual chord ball');stats.metricCellChecks++}}
  }
  stats.sideContractions++;stats.carrierQueries++;
 }
 stats.carrierBanks++;
}
// Finite exact strict ellipse -> ball cylinder -> near-line and macro product.
for(let bank=0;bank<3;bank++){
 let xy=Array.from({length:8+bank},(_,i)=>[R(2*i-7),R((i*i+3*bank*i)%17-8)]),Msep=R(2);
 for(let j=1;j<=4;j++){
  let eps=R(1,2n**BigInt(4*j)),lam=R(1,2n**BigInt(30+4*j)),H=M(M(lam,lam),R(1,1024)),delta=M(M(R(2),lam),Msep),lim=M(eps,delta);
  let P=xy.map(([x,y])=>[...E(M(lam,x)),M(H,y)]),Q=xy.map(([x,y])=>[O,M(R(2),M(lam,x)),Z]);
  for(let i=0;i<P.length;i++){ck(le(norm(vsub(P[i],Q[i])),M(lim,lim)),'actual perturb ratio to reference minSep');stats.smallPerturbRatioChecks++;stats.perturbedSites++}
  let shifts=prod([[0,1],[0],[0,1]]).map(s=>s.map(i=>R(10*i)));
  for(let e=0;e<18;e++){
   let a=R(rnd(17)-8,2),b=R(rnd(17)-8,2),Aax=R(1+rnd(10),2),Bax=R(1+rnd(10),2),signs=xy.map(([x,y])=>sg(S(A(M(D(S(x,a),Aax),D(S(x,a),Aax)),M(D(S(y,b),Bax),D(S(y,b),Bax))),O)));
   if(signs.some(t=>t===0))continue;
   let soooo=D(M(M(H,H),M(Bax,Bax)),M(R(4),M(M(lam,lam),M(Aax,Aax)))),C=[...vscale(E(M(lam,a)),soooo),M(H,b)],r2=A(M(S(O,soooo),S(O,soooo)),M(M(H,H),M(Bax,Bax)));
   for(let sh of shifts)for(let sh2 of shifts)for(let i=0;i<P.length;i++){
    let actual=sg(S(norm(vsub(vadd(P[i],sh2),vadd(C,sh))),r2));
    let same=sh.every((x,k)=>eq(x,sh2[k]));
    ck(actual===(same?signs[i]:1),'physical strict ellipse bank and foreign macro exclusion');
    stats.actualSignedPowers++;if(!same)stats.foreignMacroExclusions++;
   }
   stats.ellipseWitnesses++;
  }
  stats.ellipseBanks++;
 }
}
// Triangle-inequality clearance implication using actual rational pairs.
for(let t=0;t<1000;t++){
 let q=[R(rnd(41)-20,4),R(rnd(41)-20,4),R(rnd(41)-20,4)],diff=[R(rnd(7)-3,100),R(rnd(7)-3,100),R(rnd(7)-3,100)],z=R(1,10),p=vadd(q,diff),c=[R(rnd(21)-10),R(rnd(21)-10),R(rnd(21)-10)],rad=R(1+rnd(40),3);
 ck(le(norm(diff),M(z,z)),'specified actual perturb norm');
 let qp=norm(vsub(q,c)),pp=norm(vsub(p,c)),t1=S(rad,z),t2=S(rad,M(R(2),z));
 if(lt(qp,M(t1,t1))){ck(lt(pp,M(rad,rad)),'eroded reference actual hit');stats.marginImplications++}
 if(lt(pp,M(t2,t2))){ck(lt(qp,M(t1,t1)),'deep actual corresponds reference hit');stats.marginImplications++}
}
console.log(JSON.stringify({assertions:ncheck,...stats}));
