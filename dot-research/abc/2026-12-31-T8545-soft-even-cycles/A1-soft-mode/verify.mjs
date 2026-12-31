function verify(){
 let seed=0x71d232ab;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},lcm=(a,b)=>a/gcd(a,b)*b;
 function det(A){let n=A.length;if(!n)return 1n;let D=A.map(r=>r.slice()),sgn=1n,prev=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&!D[p][k])p++;if(p===n)return 0n;if(p!==k){let r=D[p];D[p]=D[k];D[k]=r;sgn=-sgn}let q=D[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=D[i][j]*q-D[i][k]*D[k][j];chk(x%prev===0n,'exact Bareiss division');D[i][j]=x/prev}for(let i=k+1;i<n;i++)D[i][k]=0n;prev=q}return sgn*D[n-1][n-1]}
 function rank(A,N){let D=A.map(r=>r.slice()),i=0;for(let j=0;j<N&&i<D.length;j++){let p=i;while(p<D.length&&!D[p][j])p++;if(p===D.length)continue;[D[i],D[p]]=[D[p],D[i]];for(let q=i+1;q<D.length;q++)if(D[q][j]){let a=D[i][j],b=D[q][j];for(let k=j;k<N;k++)D[q][k]=a*D[q][k]-b*D[i][k];let g=D[q].reduce((s,x)=>gcd(s,x),0n);if(g>1n)D[q]=D[q].map(x=>x/g)}i++}return i}
 function combos(n,k){let O=[];function r(A,i){if(A.length===k){O.push(A);return}for(let j=i;j<=n-(k-A.length);j++)r(A.concat(j),j+1)}r([],0);return O}
 function sphere(d){let m=BigInt(1+rng(15)),a=Array.from({length:d-1},()=>BigInt(rng(31)-15)),s=dot(a,a);return{D:m*m+s,P:[m*m-s,...a.map(x=>2n*m*x)]}}
 function hull(P){let n=P.length,d=P[0].length,F=[];for(let I of combos(n,d)){let A=I.slice(1).map(i=>sub(P[i],P[I[0]])),v=Array.from({length:d},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))));if(!dot(v,v))continue;let sign=P.map(p=>dot(v,sub(p,P[I[0]]))),pos=sign.some(x=>x>0n),neg=sign.some(x=>x<0n);if(pos&&neg)continue;if(sign.filter(x=>!x).length!==d)return null;if(pos)v=mul(v,-1n);F.push({I,v})}if(!F.length)return null;let EMap=new Map();for(let f of F)for(let [i,j]of combos(f.I.length,2)){let u=f.I[i],v=f.I[j],k=u+','+v;if(!EMap.has(k))EMap.set(k,[u,v])}return{F,E:[...EMap.values()]}}
 function rows(P,E){let n=P.length,d=P[0].length,A=[];for(let [i,j]of E){let e=sub(P[i],P[j]);for(let a=0;a<d;a++)for(let b=a+1;b<d;b++){let r=Array(n*d).fill(0n);r[i*d+a]=e[b];r[j*d+a]=-e[b];r[i*d+b]=-e[a];r[j*d+b]=e[a];A.push(r)}}let tangent=P.map((p,i)=>Array.from({length:n*d},(_,k)=>Math.floor(k/d)===i?p[k%d]:0n));return{A,tangent}}
 function parallel(a,b){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]*b[j]!==a[j]*b[i])return false;return true}
 function best(P,w){let a=P.map(p=>dot(p,w)),v=a.reduce((s,x)=>x>s?x:s);return a.map((x,i)=>x===v?i:-1).filter(i=>i>=0).join(',')}

 let boxes=0,openingRankChecks=0,squareNonzeroChecks=0,actualPerturbedRanks=0,originalKernelDims=[],trueRationalFanFlexBanks=0,actualParallelFlexEdges=0,inverseChartChecks=0;
 function box(d){let m=BigInt(10+d),v=Array.from({length:d-1},(_,i)=>BigInt(i+1)),s=dot(v,v),D=m*m+s,a=[m*m-s,...v.map(x=>2n*m*x)];chk(a.every(x=>x>0n)&&dot(a,a)===D*D,'actual rational unit positive box half lengths');let P=Array.from({length:1<<d},(_,z)=>a.map((x,i)=>bit(z,i)?x:-x)),E=[];for(let i=0;i<P.length;i++)for(let j=0;j<d;j++)if(!bit(i,j))E.push([i,i|(1<<j),j]);return{P,E,D,a}}
 function bit(m,i){return m>>i&1}
 function rankOpening(P,E,H,a){let n=P.length,d=P[0].length,N=n*d+E.length+d,A=[];for(let z=0;z<E.length;z++){let[i,j,k]=E[z],e=sub(P[i],P[j]),h=sub(H[i],H[j]);for(let u=0;u<d;u++){let row=Array(N).fill(0n);row[i*d+u]=1n;row[j*d+u]=-1n;row[n*d+z]=-e[u];row[n*d+E.length+k]=-h[u];A.push(row)}}let row=Array(N).fill(0n);for(let j=0;j<d;j++)row[n*d+E.length+j]=a[j]*a[j];A.push(row);let r=rank(A,N),s=rank(A.map(row=>row.slice(0,N-d)),N-d);chk(r-s===d,'all nonzero flex scale vectors excluded by first-order opening');openingRankChecks++}
 for(let d=3;d<=5;d++)for(let z=0;z<4;z++){let{P,E,D,a}=box(d),n=P.length,ED=E.map(([i,j])=>[i,j]),B=rows(P,ED),dim=n*d-rank(B.A.concat(B.tangent),n*d);chk(dim===d-1,'exact original box unit tangent kernel');originalKernelDims.push(dim);
  let H=null;for(let trial=0;trial<100;trial++){let A=P.map(p=>{let g=Array.from({length:d},()=>BigInt(rng(31)-15)),u=dot(g,p);return g.map((x,k)=>D*D*x-u*p[k])}),ok=true;
   for(let j=0;j<d;j++)for(let k=j+1;k<d;k++){let good=false;for(let v=0;v<n;v++)if(!bit(v,j)&&!bit(v,k)){let high=v|(1<<j)|(1<<k),mix=A[v].map((x,u)=>x-A[v|(1<<j)][u]-A[v|(1<<k)][u]+A[high][u]);if(mix.some((x,u)=>u!==j&&u!==k&&x!==0n)){good=true;break}}if(!good)ok=false}
   if(ok){H=A;break}}
  chk(H!==null&&H.every((h,i)=>dot(h,P[i])===0n),'actual generic tangent box heights');
  for(let j=0;j<d;j++)for(let k=j+1;k<d;k++){let good=false;for(let v=0;v<n;v++)if(!bit(v,j)&&!bit(v,k)){let high=v|(1<<j)|(1<<k),mix=H[v].map((x,u)=>x-H[v|(1<<j)][u]-H[v|(1<<k)][u]+H[high][u]);if(mix.some((x,u)=>u!==j&&u!==k&&x)){good=true;break}}chk(good,'actual outside-square nonzero mixed perturbation');squareNonzeroChecks++}
  rankOpening(P,E,H,a);
  // Actual rational spherical retraction with tangent H/D^2 at each P/D. Rational t small scales derivative.
  for(let t0 of [1000000n,100000000n]){let U=P.map((p,i)=>{let h=H[i],h2=dot(h,h),den=4n*t0*t0*D**4n+h2,A=4n*t0*t0*D**4n-h2,B=4n*t0*D**3n;return{p:p.map((x,k)=>A*x+B*h[k]),D:den*D}}),Q=U.reduce((a,x)=>lcm(a,x.D),1n),S=U.map(x=>mul(x.p,Q/x.D));chk(S.every(v=>dot(v,v)===Q*Q),'actual rational retracted unit table');let M=rows(S,ED);chk(rank(M.A.concat(M.tangent),n*d)===n*d,'actual perturbed old box edge table fully unit-tangent rigid');actualPerturbedRanks++}
  // Actual exact linear tangent flex: choose side velocities b with Σ a_i b_i=0. Rational common spherical normalization via stereographic circle retraction.
  let b=Array(d).fill(0n);b[0]=a[1];b[1]=-a[0];let W=P.map((p,s)=>b.map((x,i)=>bit(s,i)?x:-x));chk(W.every((v,i)=>dot(v,P[i])===0n),'actual exact tangent flex');
  // q=(A p+B v)/(den D), choose t small, v scaled same denominator D. Formula t derivative.
  let t=1000n,h2=dot(b,b),den=4n*t*t*D*D+h2,A=4n*t*t*D*D-h2,Bv=4n*t*D*D,Q=P.map((p,i)=>p.map((x,k)=>A*x+Bv*W[i][k]));
  chk(Q.every(q=>dot(q,q)===(den*D)**2n),'actual normalized rational exact flex');let c=dot(P[0],Q[0]);chk(c>0n&&P.every((p,i)=>dot(p,Q[i])===c),'actual common inverse-chart denominator');inverseChartChecks++;
  for(let[i,j]of E){let e=sub(P[i],P[j]),f=sub(Q[i],Q[j]);chk(parallel(e,f)&&dot(e,f)>0n,'actual exact same-fan tangent flex');actualParallelFlexEdges++}trueRationalFanFlexBanks++;
  boxes++;
 }
 return{status:'MATCH',actualUnitBoxBanks:boxes,originalUnitKernelDimensions:originalKernelDims,actualNonzeroOutsideSquareChecks:squareNonzeroChecks,exactFirstOrderOpeningRanks:openingRankChecks,actualRationalPerturbedOldEdgeFullRanks:actualPerturbedRanks,actualRationalExactFanFlexBanks:trueRationalFanFlexBanks,actualExactParallelFlexEdges:actualParallelFlexEdges,actualCommonInverseChartChecks:inverseChartChecks,assertions}
}
console.log(JSON.stringify(verify(),null,2));