function verify(){
 let seed=0x92cb11d7;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),bit=(m,i)=>m>>i&1,pop=m=>m.toString(2).split('1').length-1;
 const max=(a,b)=>a>b?a:b,sub=(a,b)=>a.map((x,i)=>x-b[i]),score=(B,C,X,D)=>B.map((b,i)=>dot(b,X)+D*C[i]);
 function sphere(d){let m=BigInt(1+rng(15)),v=Array.from({length:d-1},()=>BigInt(rng(15)-7)),s=dot(v,v);return{D:m*m+s,X:[m*m-s,...v.map(x=>2n*m*x)]}}
 function regret(V,I){let R=0n;for(let i=0;i<V.length;i++)if(bit(I,i))for(let j=0;j<V.length;j++)if(!bit(I,j))R=max(R,V[j]-V[i]);return R}
 function pair(B,C,X,D,S,i,j,delta){let v=sub(B[i],B[j]),a=(C[i]-C[j])*D+delta+v.reduce((s,x,k)=>s+(bit(S,k)?x*X[k]:0n),0n),Q=v.reduce((s,x,k)=>s+(!bit(S,k)?x*x:0n),0n),R=D*D-X.reduce((s,x,k)=>s+(bit(S,k)?x*x:0n),0n);return R>=0n&&a>=0n&&a*a>=Q*R}
 function cert(B,C,X,D,S,I,delta){for(let i=0;i<B.length;i++)if(bit(I,i))for(let j=0;j<B.length;j++)if(!bit(I,j)&&!pair(B,C,X,D,S,i,j,delta))return false;return true}
 let banks=0,compatible=0,inside=0,outside=0,exactPairs=0,nonzero=0,marginChecks=0,disjoint=0,disjointSets=0,swapBridgeChecks=0,topkSumCertChecks=0,tieBanks=0;
 for(let b=0;b<220;b++){let d=4,m=4,k=1+rng(m-1),s=sphere(d),D=s.D,X=s.X,A=rng(1<<d)&rng(1<<d),U=[...Array(d).keys()].filter(i=>!bit(A,i)),Y=U.map(i=>X[i]);for(let j=Y.length-1;j>0;j--){let l=rng(j+1),t=Y[j];Y[j]=Y[l];Y[l]=t}let Z=X.slice();for(let i=0;i<U.length;i++)Z[U[i]]=rng(2)?Y[i]:-Y[i];
   if(b%7===0){D=1n;X=Array(d).fill(0n);Z=Array(d).fill(0n);let i=rng(d),j=(i+1+rng(d-1))%d;X[i]=rng(2)?1n:-1n;Z[j]=rng(2)?1n:-1n;A=0}
   chk(dot(X,X)===D*D&&dot(Z,Z)===D*D&&X.every((v,i)=>!bit(A,i)||v===Z[i]),'actual sphere pair completions');
   let B=Array.from({length:m},()=>Array.from({length:d},()=>BigInt(rng(9)-4))),C=Array.from({length:m},()=>BigInt(rng(7)-3));if(b%5===0){B[1]=B[0].slice();C[1]=C[0]}let delta=b%3===0?0n:BigInt(1+rng(6))*D/2n,B2=B.map(v=>dot(v,v)).reduce(max,0n),V=score(B,C,X,D),sets=[...Array(1<<m).keys()].filter(I=>pop(I)===k),SX=[],SZ=[];
   if(new Set(V.map(String)).size<V.length)tieBanks++;
   for(let S=0;S<1<<d;S++)for(let I of sets){if(cert(B,C,X,D,S,I,delta))SX.push({S,I});if(cert(B,C,Z,D,S,I,delta))SZ.push({S,I})}
   for(let x of SX)for(let z of SZ){if(!X.every((v,i)=>!bit(x.S&z.S,i)||v===Z[i]))continue;compatible++;if(!delta)exactPairs++;let O=X.reduce((a,v,i)=>a+(!bit(A|x.S,i)?v*v:0n),0n),E=Z.reduce((a,v,i)=>a+(bit(z.S,i)&&!bit(A|x.S,i)?v*v:0n),0n),W=X.map((v,i)=>bit(A|x.S,i)?v:bit(z.S,i)?Z[i]:0n),R=regret(V,z.I);
   if(R>delta)nonzero++;
   if(E<=O){inside++;chk(cert(B,C,W,D,x.S,x.I,delta)&&cert(B,C,W,D,z.S,z.I,delta),'actual compatible approximate topk ball union');let a=R-4n*delta;chk(a<=0n||a*a<=16n*B2*E,'inside union top-k gap margin')}
   else{outside++;let a=R-delta;chk(a<=0n||a*a<=20n*B2*E,'actual outside union top-k regret');}
   let a=R-4n*delta;chk(a<=0n||a*a<=20n*B2*E,'unified unordered topk compatibility margin');marginChecks++;
   }
   // Reflected residual pair: exact center top-k set I0 and arbitrary test tolerances, bridge proof checked per actual candidate.
   let center=X.map((x,i)=>bit(A,i)?x:0n),V0=score(B,C,center,D),I0=[...Array(m).keys()].sort((i,j)=>V0[i]>V0[j]?-1:V0[i]<V0[j]?1:i-j).slice(0,k).reduce((a,i)=>a|(1<<i),0),yr=X.map((v,i)=>bit(A,i)?v:-v),VY=score(B,C,yr,D),gap=regret(V,I0);
   let eps=[0n,D,2n*D];if(gap>0n)eps.push(gap-1n);for(let e of eps){let common=sets.filter(I=>2n*regret(V,I)<=e&&2n*regret(VY,I)<=e);for(let I of common){chk(regret(V,I0)<=e,'common half-tolerance set implies center set ε-opt at x');for(let a=0;a<m;a++)if(bit(I0,a)&&!bit(I,a))for(let j=0;j<m;j++)if(!bit(I0,j)&&bit(I,j)){let t=V[a]-V[j];if(t<0n)t=-t;chk(2n*t<=e,'actual swapped pair proximity by reflection');swapBridgeChecks++}}
   if(gap>e){chk(common.length===0,'strict violating center set gives disjoint true approximate sets');disjoint++;disjointSets+=sets.length}}
   // Exact reduction to k-subset-sum affine labels, independent exact certificate support verification.
   let BS=sets.map(I=>Array.from({length:d},(_,l)=>B.reduce((s,v,i)=>s+(bit(I,i)?v[l]:0n),0n))),CS=sets.map(I=>C.reduce((s,v,i)=>s+(bit(I,i)?v:0n),0n));
   for(let S=0;S<1<<d;S++)for(let t=0;t<sets.length;t++){let a=cert(B,C,X,D,S,sets[t],0n),b=true;for(let j=0;j<sets.length;j++)if(!pair(BS,CS,X,D,S,t,j,0n)){b=false;break}chk(a===b,'exact top-k cert equivalent to k-sum max label cert');topkSumCertChecks++}
   banks++;
 }
 return {status:'MATCH',actualAffineSphereTopkBanks:banks,tieBanks,compatibleTopkCertificatePairs:compatible,exactCompatiblePairs:exactPairs,insideUnionCases:inside,outsideUnionCases:outside,nonzeroRegretCases:nonzero,verifiedUnifiedRegretMargins:marginChecks,disjointApproxTopkCases:disjoint,independentCandidateSetChecks:disjointSets,reflectedSwapBridgeChecks:swapBridgeChecks,exactKSumCertificateEquivalenceChecks:topkSumCertChecks,assertions}
}
console.log(JSON.stringify(verify(),null,2));