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


 function circle(n){let U=Array.from({length:n},(_,i)=>{let t=BigInt(i-Math.floor(n/2));return{D:1n+t*t,P:[1n-t*t,2n*t]}}),D=U.reduce((a,x)=>lcm(a,x.D),1n);return{D,P:U.map(x=>mul(x.P,D/x.D))}}
 function prism(n){let A=circle(n),P=[],E=[],F=[];for(let z=0;z<2;z++)for(let i=0;i<n;i++)P.push([...A.P[i],(z?1n:-1n)*A.D]);for(let z=0;z<2;z++)for(let i=0;i<n;i++)E.push([z*n+i,z*n+(i+1)%n]);for(let i=0;i<n;i++)E.push([i,n+i]);F.push([...Array(n).keys()],[...Array(n).keys()].map(i=>n+i));for(let i=0;i<n;i++)F.push([i,(i+1)%n,n+(i+1)%n,n+i]);return{P,E,F,expected:1+(n%2===0?1:0),name:'prism'+n}}
 function product(n,m){let A=circle(n),B=circle(m),D=lcm(A.D,B.D),P=[],E=[],F=[];let id=(i,j)=>i*m+j;for(let i=0;i<n;i++)for(let j=0;j<m;j++)P.push([...mul(A.P[i],D/A.D),...mul(B.P[j],D/B.D)]);for(let i=0;i<n;i++)for(let j=0;j<m;j++){E.push([id(i,j),id((i+1)%n,j)],[id(i,j),id(i,(j+1)%m)]);F.push([id(i,j),id((i+1)%n,j),id((i+1)%n,(j+1)%m),id(i,(j+1)%m)])}for(let i=0;i<n;i++)F.push([...Array(m).keys()].map(j=>id(i,j)));for(let j=0;j<m;j++)F.push([...Array(n).keys()].map(i=>id(i,j)));return{P,E,F,expected:1+(n%2===0?1:0)+(m%2===0?1:0),name:'product'+n+'x'+m}}

 function facets(P){
  const n=P.length,d=P[0].length,F=new Map();
  for(const I of combos(n,d)){
   const A=I.slice(1).map(i=>sub(P[i],P[I[0]])),v=Array.from({length:d},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))));
   if(!dot(v,v))continue;const sign=P.map(p=>dot(v,sub(p,P[I[0]])));
   if(sign.some(x=>x>0n)&&sign.some(x=>x<0n))continue;
   const J=sign.map((x,i)=>x===0n?i:-1).filter(i=>i>=0);F.set(J.join(','),J)
  }
  return [...F.values()]
 }
 function actualHull(P,name){
  const d=P[0].length,n=P.length,Fc=facets(P),ff=new Map();
  if(d===3)for(const I of Fc)ff.set(I.join(','),I);
  else if(d===4){for(let i=0;i<Fc.length;i++)for(let j=i+1;j<Fc.length;j++){
   const J=Fc[i].filter(x=>Fc[j].includes(x));if(J.length<3)continue;
   if(rank(J.slice(1).map(i=>sub(P[i],P[J[0]])),d)===2)ff.set(J.join(','),J)
  }}else throw Error('dimension');
  let fs=[...ff.values()],ee=new Map();
  for(let i=0;i<fs.length;i++)for(let j=i+1;j<fs.length;j++){
   const J=fs[i].filter(x=>fs[j].includes(x));
   if(J.length===2)ee.set(J.join(','),J)
  }
  const E=[...ee.values()],F=fs.map(I=>{
   const adj=Array.from({length:n},()=>[]);for(const [i,j] of E)if(I.includes(i)&&I.includes(j)){adj[i].push(j);adj[j].push(i)}
   chk(I.every(i=>adj[i].length===2),'true face polygon degrees');const cycle=[I[0]];let cur=I[0],prev=-1;
   while(true){let next=adj[cur].find(i=>i!==prev);if(next===I[0])break;chk(!cycle.includes(next),'simple face cycle');cycle.push(next);prev=cur;cur=next}
   chk(cycle.length===I.length,'full face cycle');return cycle
  });
  return{P,E,F,name,facets:Fc.length}
 }
 function signRows(d){return Array.from({length:1<<d},(_,k)=>Array.from({length:d},(_,i)=>(k>>i)&1?1n:-1n))}
 function orbit(v){const out=new Map();function rec(a,b){if(!b.length){out.set(a.join(','),a);return}for(let i=0;i<b.length;i++)rec(a.concat(b[i]),b.slice(0,i).concat(b.slice(i+1)))}for(const s of signRows(v.length))rec(v.map((x,i)=>x*s[i]),[]); // add true permutations below
  for(const s of signRows(v.length)){const w=v.map((x,i)=>x*s[i]);rec([],w)}return [...out.values()]
 }
 function crossPoly(d){const P=[];for(let i=0;i<d;i++)for(let s of [-1n,1n])P.push(Array.from({length:d},(_,j)=>j===i?s:0n));return actualHull(P,'cross'+d)}
 function tetra(){return [[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]]}
 function truncatedTetra(){const T=tetra(),P=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)P.push(T[i].map((x,k)=>2n*x+T[j][k]));return actualHull(P,'truncated-tetra')}
 function permuta3(){const P=[],D=[-3n,-1n,1n,3n];function rec(a,b){if(!b.length){let[x,y,z,w]=a;P.push([x+y-z-w,x-y+z-w,x-y-z+w]);return}for(let i=0;i<b.length;i++)rec(a.concat(b[i]),b.slice(0,i).concat(b.slice(i+1)))}rec([],D);return actualHull(P,'A3-permutahedron')}
 function fullPrism(n){return prism(n)}
 function identity(d){return {A:Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1n:0n)),D:1n}}
 function normMat(A,D){if(D<0n){A=A.map(r=>r.map(x=>-x));D=-D}const g=A.flat().reduce((g,x)=>gcd(g,x),D);return{A:A.map(r=>r.map(x=>x/g)),D:D/g}}
 function trans(M){return {A:M.A.map((r,i)=>r.map((_,j)=>M.A[j][i])),D:M.D}}
 function prod(A,B){return normMat(A.A.map(r=>B.A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B.A[i][j],0n))),A.D*B.D)}
 function matvec(M,v){return M.A.map(r=>dot(r,v))}
 function same(A,B){return A.A.every((r,i)=>r.every((v,j)=>v*B.D===B.A[i][j]*A.D))}
 function diffI(A){return A.A.map((r,i)=>r.map((v,j)=>v-(i===j?A.D:0n)))}
 function reflect(e){const D=dot(e,e);return normMat(e.map((a,i)=>e.map((b,j)=>(i===j?D:0n)-2n*a*b)),D)}
 // rational kernel vector by integer fraction-free row echelon; solve via rational backsubstitution
 const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}, add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), mulq=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]];
 function kernelVec(A,d){let D=A.map(r=>r.slice()),k=0,piv=[];
  for(let j=0;j<d&&k<D.length;j++){let p=k;while(p<D.length&&!D[p][j])p++;if(p===D.length)continue;[D[p],D[k]]=[D[k],D[p]];
   for(let t=k+1;t<D.length;t++)if(D[t][j]){const a=D[k][j],b=D[t][j];D[t]=D[t].map((x,i)=>a*x-b*D[k][i]);const g=D[t].reduce((s,v)=>gcd(s,v),0n);if(g>1n)D[t]=D[t].map(v=>v/g)}
   piv.push(j);k++
  }
  if(k===d)return null;const f=[...Array(d).keys()].find(i=>!piv.includes(i)),x=Array.from({length:d},()=>Q(0n));x[f]=Q(1n);
  for(let t=k-1;t>=0;t--){const j=piv[t],S=D[t].slice(j+1).reduce((s,a,i)=>add(s,mulq(Q(a),x[j+1+i])),Q(0n));x[j]=mulq(neg(S),Q(1n,D[t][j]))}
  const den=x.reduce((g,v)=>lcm(g,v[1]),1n);return x.map(v=>v[0]*(den/v[1]))
 }
 let banks=[],faceCount=0,oddCount=0,evenCount=0,fundamentalCount=0,invariantAdds=0,globalFiberChecks=0,queryChecks=0,perturbedBanks=0,bipartiteBanks=0;
 const stocks=[actualHull(tetra(),'tetra'),actualHull(signRows(3),'cube'),crossPoly(3),crossPoly(4),actualHull(orbit([0n,1n,1n]),'cuboctahedron'),actualHull(orbit([0n,1n,2n]),'truncated-octahedron'),actualHull(orbit([1n,3n,3n]),'truncated-cube'),truncatedTetra(),permuta3(),actualHull(orbit([0n,0n,1n,1n]),'24-cell'),fullPrism(5),fullPrism(6),fullPrism(8),product(3,4),product(4,4),product(4,5),product(5,5)];
 for(const S of stocks){
  const {P,E,F,name}=S,n=P.length,d=P[0].length,N=dot(P[0],P[0]);chk(P.every(p=>dot(p,p)===N)&&rank(P.slice(1).map(p=>sub(p,P[0])),d)===d,'physical full dimension common norm');const I=identity(d),adj=Array.from({length:n},()=>[]),ref=new Map();
  for(const [i,j] of E){const R=reflect(sub(P[i],P[j]));chk(same(prod(R,R),I)&&same(prod(trans(R),R),I),'edge is true orthogonal involution');chk(matvec(R,P[i]).every((x,k)=>x===R.D*P[j][k]),'reflection transports edge endpoints');ref.set([i,j].sort((a,b)=>a-b).join(','),R);adj[i].push(j);adj[j].push(i)}
  const Rof=(i,j)=>ref.get([i,j].sort((a,b)=>a-b).join(','));
  let U=Array(n).fill(null);U[0]=I;let qq=[0],color=Array(n).fill(-1);color[0]=0;let bip=true;
  for(let k=0;k<qq.length;k++){const i=qq[k];for(const j of adj[i]){if(U[j]===null){U[j]=prod(Rof(i,j),U[i]);color[j]=1-color[i];qq.push(j)}else if(color[j]===color[i])bip=false}}
  chk(qq.length===n,'connected old graph');for(let i=0;i<n;i++){chk(same(prod(trans(U[i]),U[i]),I),'tree transport orthogonal');chk(matvec(U[i],P[0]).every((x,j)=>x===U[i].D*P[i][j]),'tree transport actual base vector')}
  const gens=E.map(([i,j])=>prod(trans(U[j]),prod(Rof(i,j),U[i]))),Frows=gens.flatMap(diffI),def=rank(Frows,d),k=d-def-1;fundamentalCount+=gens.length;
  chk(k>=0&&k<=d-1,'fixed-space dimension bound');
  chk(Frows.every(row=>dot(row,P[0])===0n),'base point fixed by every cycle');
  const B=rows(P,E),tangentDim=n*d-rank(B.A.concat(B.tangent),n*d);chk(tangentDim===k,'independent full edge tangent kernel equals holonomy rank');
  const faceNormals=[];
  for(const face of F){let G=I;faceCount++;for(let i=0;i<face.length;i++)G=prod(Rof(face[i],face[(i+1)%face.length]),G);
    chk(matvec(G,P[face[0]]).every((x,j)=>x===G.D*P[face[0]][j]),'face loop fixes true anchor');
    if(face.length%2===0){evenCount++;chk(same(G,I),'true even cyclic face product identity')}
    else {oddCount++;const D=diffI(G),nu=D.find(row=>row.some(x=>x!==0n));chk(rank(D,d)===1&&nu!==undefined,'odd face one reflection');chk(same(G,reflect(nu)),'odd loop exact Householder reflection');chk(dot(nu,P[face[0]])===0n,'odd face normal tangent to actual site');const w=face.slice(1).map(i=>sub(P[i],P[face[0]]));chk(rank(w.concat([nu]),d)===2,'odd normal inside true face plane');faceNormals.push(matvec(trans(U[face[0]]),nu))}
  }
  chk(bip===F.every(f=>f.length%2===0),'all-even face parity and old graph bipartiteness');chk((k===d-1)===bip,'maximal soft dimensions iff bipartite');if(bip)bipartiteBanks++;
  // invariant closure of transported odd normals under fundamental holonomy generators
  const basis=[];for(const v of faceNormals)if(rank(basis.concat([v]),d)>basis.length)basis.push(v);
  let initial=basis.length;for(let i=0;i<basis.length;i++)for(const G of gens){const v=matvec(G,basis[i]);if(rank(basis.concat([v]),d)>basis.length){basis.push(v);invariantAdds++}}
  chk(basis.length===def,'all-path transported odd normal invariant span rank equals cycle fixed codimension');
  const Krows=Frows.concat([P[0]]),v=kernelVec(Krows,d);
  chk((v!==null)===(k>0),'actual rational soft tangent direction iff k>0');
  if(v!==null){chk(Krows.every(r=>dot(r,v)===0n)&&dot(v,v)>0n,'exact soft tangent');
   let Qtab=null;for(let t of [1000000n,1000000000n,1000000000000n,1000000000000000000n]){
    const vv=dot(v,v),den=N*t*t+vv,z0=P[0].map((p,i)=>(N*t*t-vv)*p+2n*N*t*v[i]);
    chk(dot(z0,z0)===N*den*den,'actual rational same-radius root retraction');const Raw=U.map(M=>({P:matvec(M,z0),D:M.D*den}));const D=Raw.reduce((s,r)=>lcm(s,r.D),1n),Q=Raw.map(r=>mul(r.P,D/r.D));chk(Q.every(p=>dot(p,p)===N*D*D),'true transported unit stock');
    if(E.every(([i,j])=>parallel(sub(Q[i],Q[j]),sub(P[i],P[j]))&&dot(sub(Q[i],Q[j]),sub(P[i],P[j]))>0n)){Qtab=Q;break}
   }chk(Qtab!==null,'same labelled fan open sign cell contains actual moved stock');
   for(const [i,j] of E){chk(parallel(sub(Qtab[i],Qtab[j]),sub(P[i],P[j]))&&dot(sub(Qtab[i],Qtab[j]),sub(P[i],P[j]))>0n,'actual moved positive edge');globalFiberChecks++}
   for(let t=0;t<200;t++){const w=Array.from({length:d},()=>BigInt(rng(41)-20));chk(best(P,w)===best(Qtab,w),'true global max label-set query preserved');queryChecks++}
   // Also exact normal directions for all 2-faces induced via sum of vertices (for products this may land on a different support, but still gives true ties).
   for(const f of F){const w=Array.from({length:d},(_,j)=>f.reduce((s,i)=>s+P[i][j],0n));chk(best(P,w)===best(Qtab,w),'explicit actual query possibly tied');queryChecks++}
   perturbedBanks++;
  }
  banks.push({name,d,n,edges:E.length,faces:F.length,odd:F.filter(f=>f.length%2).length,k,initialOddRank:initial,invariantRank:basis.length,bipartite:bip})
 }
 return{status:'MATCH',banks,faceCount,oddCount,evenCount,fundamentalCount,invariantAdds,globalFiberChecks,queryChecks,perturbedBanks,bipartiteBanks,assertions}
}
console.log(JSON.stringify(verify(),null,2));
