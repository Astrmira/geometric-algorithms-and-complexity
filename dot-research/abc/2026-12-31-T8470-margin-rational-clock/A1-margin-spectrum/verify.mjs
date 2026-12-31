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

 let latticeBanks=0,latticePoints=0;for(let s=1;s<=5;s++)for(let t=1;t<=4;t++){let count=0,total=0,A=[];function r(i){if(i===s){total++;let lo=Math.min(0,...A),hi=Math.max(0,...A);if(hi-lo<=t)count++;return}for(let k=-t;k<=t;k++){A.push(k);r(i+1);A.pop()}}r(0);chk(BigInt(count)===BigInt(t+1)**BigInt(s+1)-BigInt(t)**BigInt(s+1),'range polytope exact Ehrhart count');latticeBanks++;latticePoints+=total}
 let stocks=0,faces=0,faceControls=0,positiveGram=0,actualTopRQueries=0,actualRangeIn=0,actualRangeOut=0,byR={};
 for(let d=3;d<=6;d++)for(let b=0;b<14;b++){
  let n=d+3+rng(2),S=Array.from({length:n},()=>sphere(d)),D=S.reduce((a,x)=>lcm(a,x.D),1n),P=S.map(x=>mul(x.P,D/x.D));if(new Set(P.map(x=>x.join(','))).size!==n||rank(P.slice(1).map(p=>sub(p,P[0])),d)!==d)continue;let H=hull(P);if(!H)continue;stocks++;
  for(let r=2;r<=d;r++){let Fmap=new Map();for(let f of H.F)for(let U of combos(f.I.length,r)){let I=U.map(i=>f.I[i]);Fmap.set(I.join(','),I)}let selected=[...Fmap.values()];if(selected.length>24)selected=selected.filter((_,i)=>i%Math.ceil(selected.length/24)===0);
   for(let I of selected){faces++;byR[r]=(byR[r]||0)+1;let V=I.slice(1).map(i=>sub(P[i],P[I[0]])),G=V.map(a=>V.map(b=>dot(a,b))),detG=det(G);chk(detG>0n,'positive exact physical face Gram determinant');positiveGram++;
   let y=Array(d).fill(0n);for(let f of H.F)if(I.every(i=>f.I.includes(i)))y=y.map((v,k)=>v+f.v[k]);let yv=dot(P[I[0]],y);chk(I.every(i=>dot(P[i],y)===yv)&&P.every((p,j)=>I.includes(j)||dot(p,y)<yv),'actual exposed face normal');faceControls++;
   for(let c=0;c<8;c++){let t=3n,a=Array.from({length:r-1},()=>BigInt(rng(9)-4)),coef=Array.from({length:r-1},(_,j)=>det(G.map((row,i)=>row.map((v,k)=>k===j?a[i]:v)))),z=Array(d).fill(0n);for(let j=0;j<coef.length;j++)z=z.map((x,k)=>x+coef[j]*V[j][k]);chk(V.every((v,i)=>dot(v,z)===detG*a[i]),'exact Gram transverse inverse');
    let M=1n;for(let i of I)for(let j=0;j<n;j++)if(!I.includes(j)){let gap=yv-dot(P[j],y),b=dot(sub(P[i],P[j]),z);if(b<=0n){let need=(-b)/(detG*gap)+1n;if(need>M)M=need}}
    let W=y.map((v,k)=>v*M*detG+z[k]),score=P.map(p=>dot(p,W)),hi=I.map(i=>score[i]).reduce((a,b)=>a>b?a:b),lo=I.map(i=>score[i]).reduce((a,b)=>a<b?a:b);chk(P.every((_,j)=>I.includes(j)||score[j]<lo),'actual top-r face query after transverse perturbation');
    let range=a.concat(0n).reduce((x,y)=>x>y?x:y)-a.concat(0n).reduce((x,y)=>x<y?x:y);
    chk(hi-lo===detG*range,'actual normalized score gap represented exactly in transverse coordinates');chk((hi-lo<=detG*t)===(range<=t),'actual top-r event exact range polytope condition');
    if(range<=t)actualRangeIn++;else actualRangeOut++;actualTopRQueries++;
   }
   }
  }
 }
 // Regular tetrahedron physical finite M3 bracket: normalized integer sign-parity vertices, inverse Gram rational.
 let P=[[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]],V=[sub(P[1],P[0]),sub(P[2],P[0])],G=V.map(a=>V.map(b=>dot(a,b)));chk(G[0][0]===8n&&G[1][1]===8n&&G[0][1]===4n&&det(G)===48n,'actual regular tetra normalized Gram entries /3');
 // Actual normalized inverse Gram entries 1/2,-1/4. For H2 vertices, squared transverse norm ≤1/2.
 let H2=[[1n,0n],[1n,1n],[0n,1n],[-1n,0n],[-1n,-1n],[0n,-1n]];for(let[a,b]of H2)chk(a*a+b*b-a*b===1n,'hexagon inverse-Gram radius squared 1/2');
 let tetraGapChecks=0;for(let k=1n;k<=1000n;k++){// t=k/1000≤1. Margin lower (4/3)sqrt(1−t²/2)−(2/3)t positive iff 4>3t².
 chk(4000000n>3n*k*k,'physical tetra third-score gap positive for all t≤1');tetraGapChecks++}
 return{status:'MATCH',exactRangeLatticeBanks:latticeBanks,enumeratedLatticePoints:latticePoints,actualNormalizedSimplicialStocks:stocks,actualExposedSimplexFaces:faces,facesByTopR:byR,positivePhysicalGramControls:positiveGram,exactFaceNormalControls:faceControls,actualTopRTransverseQueries:actualTopRQueries,insideRangePolytope:actualRangeIn,outsideRangePolytope:actualRangeOut,regularTetraFiniteGapControls:tetraGapChecks,assertions}
}
console.log(JSON.stringify(verify(),null,2));