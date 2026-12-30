
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),d2=(a,b)=>dot(sub(a,b),sub(a,b));
const abs=x=>x<0n?-x:x, max=(a,b)=>a>b?a:b;
let seed=0x34567890;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
const ceildiv=(x,y)=>(x+y-1n)/y;
function probs(w,n){let a=[1n];for(let i=0;i<n;i++){let b=[];for(const x of a)for(const y of w)b.push(x*y);a=b}let pref=[0n];for(const x of a)pref.push(pref[pref.length-1]+x);return {pref,N:a.length,D:pref[pref.length-1]}}
function dyadicInside(a,b,D){let ell=0,S=1n;for(;;){const j=ceildiv(a*S,D);if((j+1n)*D<=b*S){ok(j*D>=a*S);ok((b-a)*S<=4n*D,"dyadic quarter length");return {j,ell}}S*=2n;ell++}}
function roots(d,Delta){let lo=0n,hi=1n;while(hi*hi+2n*d*hi<=Delta)hi*=2n;while(hi-lo>1n){const m=(hi+lo)/2n;if(m*m+2n*d*m<=Delta)lo=m;else hi=m}ok(lo*lo+2n*d*lo<=Delta&&hi*hi+2n*d*hi>Delta);return [lo,hi]}
const bankW=[[1n,8n,1n],[1n,98n,1n]],depth=7;let caps=0,actualInnerCornerSigns=0,actualOuterHitContainments=0,actualOuterProbeSigns=0,productMassChecks=0,dyadicContainmentChecks=0,wholeDyadicRatioChecks=0,levelCountChecks=0,maxCenterBits=0,boundaryCenters=0;
for(const w of bankW){
 const P=probs(w,depth),H=BigInt(P.N),clip=x=>x<0n?0n:x>H?H:x;
 const L=w[1],Lambda=50n*L**50n;
 for(let trial=0;trial<300;trial++){
  const C=[0,1,2].map(i=>trial%13===0&&i===trial%3?((trial%2?1n:-1n)*(1n<<140n)):BigInt(rnd(5*P.N+1)-2*P.N));
  const p=C.map(clip),ds=C.map((x,i)=>abs(x-p[i])),md=ds.reduce(max,0n);
  if(md>0n)boundaryCenters++;
  maxCenterBits=Math.max(maxCenterBits,...C.map(x=>abs(x).toString(2).length));
  // enough grid resolution in the thin axis; still arbitrarily large exterior center and anisotropy
  const Delta=128n*md+4096n+BigInt(rnd(P.N*P.N+1)),R2=d2(C,p)+Delta;
  let outer=[],inner=[],boxOuterMass=1n,boxInnerMass=1n,levels=0n;
  for(let i=0;i<3;i++){
    const [l,u]=roots(ds[i],Delta),v=l/6n;ok(v>=1n&&u<=24n*v);
    const a=clip(p[i]-u),b=clip(p[i]+u),aa=clip(p[i]-v),bb=clip(p[i]+v);
    outer.push([a,b]);inner.push([aa,bb]);
    const oMass=P.pref[Number(b)]-P.pref[Number(a)],iMass=P.pref[Number(bb)]-P.pref[Number(aa)];
    ok(iMass>0n&&oMass>0n&&iMass*Lambda**5n>=oMass);
    boxOuterMass*=oMass;boxInnerMass*=iMass;
    const di=dyadicInside(P.pref[Number(aa)],P.pref[Number(bb)],P.D);levels+=BigInt(di.ell);dyadicContainmentChecks++;
  }
  ok(boxInnerMass*Lambda**15n>=boxOuterMass);productMassChecks++;
  ok(boxInnerMass*(1n<<levels)<=64n*P.D**3n,"product dyadic ratio");wholeDyadicRatioChecks++;
  for(let mask=0;mask<8;mask++){
   const x=inner.map((v,i)=>v[(mask>>i)&1]);ok(d2(x,C)<R2,"whole inner rectangular corner inside real sphere");actualInnerCornerSigns++;
  }
  for(let trial2=0;trial2<160;trial2++){
    const x=[0,1,2].map(()=>BigInt(rnd(P.N+1))),hit=d2(x,C)<R2;actualOuterProbeSigns++;
    if(hit){ok(x.every((v,i)=>v>=outer[i][0]&&v<=outer[i][1]),"real outside box containment");actualOuterHitContainments++}
  }
  caps++;
 }
}
for(let ell=0;ell<=128;ell++){
 let cnt=0n;for(let i=0;i<=ell;i++)for(let j=0;j<=ell-i;j++)cnt++;
 ok(cnt===BigInt((ell+1)*(ell+2)/2));levelCountChecks++;
}
// Good-reference actual finite metric bank. Good points sampled on a marked integer coarse lattice;
// allowed actual stock comprises larger fixed unit lattices around them. A shared stencil
// mini-ball contains seven fixed actual nearby labels, giving genuine overlap certificates.
const centers=[0n,1120n,2240n,3360n,4480n].map(x=>[x,0n,0n]),G=[];
for(let j=0;j<centers.length;j++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)G.push({x:add(centers[j],mul([BigInt(a),BigInt(b),BigInt(c)],16n)),j});
const balls=[],k=110;let goodStockSigns=0;
for(let j=0;j<centers.length;j++)for(let idx=0;idx<96;idx++){
 const R=16n*BigInt([8,10,16,30,50][idx%5]),o=mul([BigInt((idx*37)%25-12),BigInt((idx*13)%17-8),BigInt((idx*7)%19-9)],16n),c=add(centers[j],o);
 for(const rr of (idx%4===0?[R,R+1n,R+2n]:[R])){let count=0,first=null;for(const a of G){goodStockSigns++;if(d2(c,a.x)<rr*rr){count++;if(!first)first=a}} if(count>=k)balls.push({id:balls.length,c,R:rr,count,first});}
}
balls.sort((a,b)=>a.R<b.R?-1:a.R>b.R?1:a.id-b.id);
const chosen=[],removed=new Set(),groups=new Map();let miniatureContainments=0,legalCommonLabels=0,commonPairChecks=0,disjointChecks=0;
const legal=q=>centers.some(c=>sub(q,c).every(x=>abs(x)<=3200n)),offsets=[[0n,0n,0n],[1n,0n,0n],[-1n,0n,0n],[0n,1n,0n],[0n,-1n,0n],[0n,0n,1n],[0n,0n,-1n]];
for(const A of balls){
 if(removed.has(A.id))continue;
 for(const V of chosen){ok(d2(A.c,V.c)>=(A.R+V.R)**2n);disjointChecks++}
 chosen.push(A);
 const p=A.first.x,r=A.R,step=r/16n;ok(step>=1n);
 for(const B of balls){if(removed.has(B.id))continue;if(B!==A&&d2(A.c,B.c)>=(A.R+B.R)**2n)continue;
  const diff=sub(B.c,p).map(Number),d=Math.hypot(...diff),s=Math.min(d,Number(9n*r)/4),keys=diff.map(v=>BigInt(d===0?0:Math.round(s*v/d/Number(step))));
  const z=add(p,mul(keys,step)),mini=r/16n;
  ok(keys.every(x=>abs(x)<=48n),"fixed stencil");
  ok(d2(z,B.c)<=(B.R-mini)**2n&&B.R>mini,"whole mini-ball inside true ball");miniatureContainments++;
  const key=A.id+":"+keys.join(",");
  for(const e of offsets){const u=add(z,e);ok(legal(u)&&d2(u,z)<mini*mini&&d2(u,B.c)<B.R*B.R,"actual common label");legalCommonLabels++}
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(B);removed.add(B.id);
 }
}
ok(chosen.length*k<=G.length&&removed.size===balls.length);
for(const [_,group] of groups){commonPairChecks+=group.length*(group.length-1)/2}ok(commonPairChecks>0);
const out={productLawBanks:bankW.length,actualCubeSphereCaps:caps,exteriorCenterCases:boundaryCenters,maxCenterBits,strictInnerBoxCornerSigns:actualInnerCornerSigns,outerBoxProbeSigns:actualOuterProbeSigns,actualOuterHitContainments,exactProductMassComparisons:productMassChecks,exactQuantileDyadicIntervals:dyadicContainmentChecks,exactDyadicProductRatioChecks:wholeDyadicRatioChecks,levelEnumerationChecks:levelCountChecks,goodStock:G.length,actualGreedyBank:balls.length,goodStockSphereSigns:goodStockSigns,disjointRepresentatives:chosen.length,disjointRepresentativeChecks:disjointChecks,actualFixedMiniBallContainments:miniatureContainments,commonActualLabelSigns:legalCommonLabels,miniBallGroups:groups.size,sameGroupRealPairOverlapCertificates:commonPairChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;
