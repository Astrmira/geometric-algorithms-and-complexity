'use strict';
// Exact integer actual-ball anisotropic-chart control. No sphere-to-ellipsoid approximation.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},ab=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),sub=(a,b)=>a.map((x,j)=>x-b[j]),scale=(a,b)=>a.map((x,j)=>x*b[j]);
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
function power(p,c,r){return r-norm(sub(p,c));}
let S={planeBanks:0,lineBanks:0,actualBallComparisons:0,rescaledCenterLineIdentities:0,exactMetricSecantChecks:0,actualPhysicalApertureTiny:0,rescaledApertureChecks:0,farMatchingProjectionBounds:0,projectedChordBounds:0,stableLimitingSigns:0,limitingSignFailures:0,plannedFlatTermIdentity:0};
for(let rank of [1,2])for(let seed=1;seed<=12;seed++){
 let D=10n**B(3+seed%5),L=Array.from({length:3},(_,j)=>j<rank?D:1n),N=rank===2?[1n,0n,1n]:[1n,1n,0n];
 let w=rank===2?[B(1+seed%3),B(seed%5-2),1n]:[B(1+seed%3),1n,0n],w2=rank===2?null:[B(seed%5-2),0n,1n],d=w.map((v,j)=>v*(j<rank?1n:D)),E=N,DD=dot(w,E);
 A(DD>0n,'actual rescaled reference chord nonorthogonal');
 let chord=scale(E,L);A(dot(d,chord)===D*DD,'exact rescaled dot identity');
 A(dot(d,chord)**2n*10000n<norm(d)*norm(chord),'physical aperture can vanish');S.actualPhysicalApertureTiny++;
 A(16n*DD*DD>=norm(w)*norm(E),'strong rescaled aperture');S.rescaledApertureChecks++;
 let P=[E,E.map(v=>-v),...Array.from({length:11},(_,i)=>Array.from({length:3},(_,j)=>B((i*(j+2)+seed)%9-4)))],R2=max(P.map(p=>norm(scale(p,L))));
 let aa=P.map(p=>dot(w,p)),aa2=w2?P.map(p=>dot(w2,p)):null,Y=[];
 for(let k=0;k<17;k++){
  let X=B(50+11*k+seed),p=rank===2?[X,B(7*k-41),0n]:[X,0n,0n],a=aa[k%aa.length];
  if(rank===2)p[2]=a-dot(w,p);else {p[1]=a-dot(w,p);p[2]=aa2[(k+3)%aa2.length]-w2[0]*X;}
  A(dot(w,p)>=min(aa)&&dot(w,p)<=max(aa),'matching first real center projection bracket');
  if(w2)A(dot(w2,p)>=min(aa2)&&dot(w2,p)<=max(aa2),'matching second independent flat direction bracket');
  let r2=norm(scale(p,L));A(r2>16n*R2,'far physical row');
  A(D*D*norm(p)<=256n*r2,'near normal restores rescaled physical bound');
  let z0=p.map((x,j)=>x*norm(E)-dot(E,p)*E[j]),zsq=norm(z0);
  A(D*D*zsq<=256n*norm(E)**2n*r2&&r2*norm(E)**2n<=256n*D*D*zsq,'physical rescaled chord norms controlled');
  S.farMatchingProjectionBounds++;S.projectedChordBounds++;Y.push(p);
 }
 let c=[B(5+seed)*D,B(7-seed)*D,B(seed-3)*D],Qbase=scale(c,L),qe=dot(Qbase,E),Q=Qbase.map((x,j)=>x*DD-qe*w[j]);A(dot(Q,E)===0n,'rescaled coefficient line intersects common chord plane');
 for(let z=0;z<9;z++){let center=c.map((x,j)=>x+B(z-4)*d[j]),coeff=scale(center,L);
 A(coeff.every((x,j)=>x-Qbase[j]===B(z-4)*D*w[j]),'actual sphere center line, coefficient transform');S.rescaledCenterLineIdentities++;
 let q2=coeff.map((x,j)=>x*DD-dot(coeff,E)*w[j]);A(q2.every((x,j)=>x===Q[j]),'independent of chosen center on actual line');
 let target=scale(Y[z],L),r2=norm(sub(target,center))+1n,K=r2-norm(center),ell2=norm(scale(E,L)),fA=ell2+2n*dot(coeff,E),fB=ell2-2n*dot(coeff,E);
 for(let p of P.concat(Y)){let physical=scale(p,L),F=power(physical,center,r2),expr=K+2n*dot(coeff,p)-norm(physical);
 A(F===expr,'actual anisotropically transformed sphere sign exact');S.actualBallComparisons++;
 let a=dot(w,p),fd=norm(physical)-2n*dot(coeff,p),num=(DD-a)*fA+(a+DD)*fB-2n*DD*fd,got=2n*((ell2-norm(physical))*DD+2n*dot(Q,p));
 A(num===got,'exact rescaled common chord power identity');S.exactMetricSecantChecks++;
 let flat=p.slice(rank),limit=K+2n*dot(coeff,p)-norm(physical.slice(0,rank));A(limit-F===norm(flat),'dropped flat-square term exactly measured');S.plannedFlatTermIdentity++;
 if((limit>0n)===(F>0n))S.stableLimitingSigns++;else{A(F<=0n&&limit>0n&&-F<norm(flat),'only boundary misses can flip under rank limit');S.limitingSignFailures++;}}
 }
 if(rank===2)S.planeBanks++;else S.lineBanks++;
}
// Explicit real sphere boundary flip and one-direction near-line failure.
let flipP=[0n,0n,3n],flipF=power(flipP,[0n,0n,0n],8n),flip0=8n;
A(flipF===-1n&&flip0>0n,'rank limit does not preserve actual sphere trace near boundary');
let one=100000n,p=[1n,0n,one*one],actual=scale(p,[one,1n,1n]),w=[0n,1n,0n];
A(dot(w,p)===0n&&one*one*norm(p)>10000n*norm(actual),'one near-line flat direction cannot bound missing flat coordinate');
let rr=norm(actual)+1n;A(power(actual,[0n,0n,0n],rr)===1n,'actual physical far row can still be in a real ball');
console.log(JSON.stringify({complete:true,physical:S,negative:{limitFalsePositive:{actualPower:-1,rankLimitPower:8},singleFlatDirection:{projection:0,normalizedMetricRatioSquaredGreaterThan:10000,actualInside:true}},note:'integer identities use physical scaling factor D; no discarded square inferred safe without actual margin'},null,2));