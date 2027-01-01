
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function prim(v){let g=v.reduce((s,x)=>gcd(s,x),0n);assert(g>0n);return v.map(x=>x/g)}
function cross(a,b){return a[0]*b[1]-a[1]*b[0]}
function kbig(v){return v.map(String).join(",")}
function facets4(P){let n=P.length,F=[];for(let I of comb(n,4)){let c=support(I.map(a=>P[a])),O=P.filter((_,a)=>!I.includes(a)).map(r=>dot(c,r));assert(O.every(x=>x!==0n),"affine GP");if(O.every(x=>x>0n)||O.every(x=>x<0n)){if(O[0]<0)c=c.map(x=>-x);let h=prim(c.slice(3));F.push({I,h})}}return F}
function lower(P,h){let n=P.length,Q=P.map(r=>[...r.slice(0,3),dot(r.slice(3),h)]),F=[];for(let I of comb(n,3)){let c=support(I.map(a=>Q[a]));assert(c[3]!==0n);if(c[3]<0n)c=c.map(x=>-x);let O=Q.map(r=>dot(c,r));if(O.every(x=>x>=0n)){let J=O.flatMap((x,a)=>x===0n?[a]:[]);if(!F.some(T=>key(T)===key(J)))F.push(J)}}return F}
function half(v){return v[1]>0n||(v[1]===0n&&v[0]>=0n)?0:1}
function polar(a,b){let h=half(a)-half(b);if(h)return h;return -sig(cross(a,b))}
function isBoundary(a,b,n){return (a+1)%n===b||(b+1)%n===a}
function diagonals(T,n){let E=new Set();for(let I of T)for(let j=0;j<I.length;j++)for(let k=j+1;k<I.length;k++)if(!isBoundary(I[j],I[k],n))E.add(key([I[j],I[k]]));return E}
function crosses(A,B0){let [a,b]=A.split(",").map(Number),[c,d]=B0.split(",").map(Number);return (a<c&&c<b&&b<d)||(c<a&&a<d&&d<b)}
function triangulations(n){let M=new Map();function go(l,r){if(r-l<2)return [[]];let key0=l+","+r;if(M.has(key0))return M.get(key0);let R=[];for(let k=l+1;k<r;k++)for(let A of go(l,k))for(let B0 of go(k,r))R.push([[l,k,r],...A,...B0]);M.set(key0,R);return R}return go(0,n-1)}
function gkz(P,T){let g=[0n,0n];for(let I of T){let a=det(I.map(j=>P[j].slice(0,3)));assert(a>0n);for(let j of I){g[0]+=a*P[j][3];g[1]+=a*P[j][4]}}return g}
function hull2(points){let A=points.slice().sort((a,b)=>a[0]===b[0]?sig(a[1]-b[1]):sig(a[0]-b[0]));A=A.filter((a,i)=>i===0||a[0]!==A[i-1][0]||a[1]!==A[i-1][1]);function turn(a,b,c){return cross(b.map((x,j)=>x-a[j]),c.map((x,j)=>x-a[j]))}let lo=[],hi=[];for(let p of A){while(lo.length>=2&&turn(lo.at(-2),lo.at(-1),p)<=0n)lo.pop();lo.push(p)}for(let p of A.slice().reverse()){while(hi.length>=2&&turn(hi.at(-2),hi.at(-1),p)<=0n)hi.pop();hi.push(p)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
let seed=893281;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}

function eventBank(P){
 const n=P.length;
 const signs=comb(n,3).map(I=>det(I.map(a=>P[a].slice(0,3))));
 assert(signs.every(z=>z>0n),"convex CCW shadow");
 assert(comb(n,5).every(I=>det(I.map(a=>P[a]))!==0n),"GP");
 const F=facets4(P).sort((a,b)=>polar(a.h,b.h));
 assert(F.every((f,j)=>cross(f.h,F[(j+1)%F.length].h)>0n),"strict event directions");
 const T=F.map((f,j)=>lower(P,f.h.map((z,k)=>z+F[(j+1)%F.length].h[k])));
 assert(T.every(t=>t.length===n-2&&t.every(I=>I.length===3)));
 return {P,F,T};
}
function crossPath(T,A,B0,n){
 const a=new Map(A.map((u,i)=>[u,i])),b=new Map(B0.map((u,i)=>[u,i]));
 const E=new Map();
 for(const t of T)for(let r=0;r<t.length;r++)for(let s=r+1;s<t.length;s++){
 let x=t[r],y=t[s];if(a.has(y)&&b.has(x))[x,y]=[y,x];
 if(a.has(x)&&b.has(y)){let c=[a.get(x),b.get(y)];E.set(key(c),c)}}
 let L=[...E.values()].sort((x,y)=>x[0]-y[0]||y[1]-x[1]);
 assert(key(L[0])===key([0,B0.length-1]));assert(key(L.at(-1))===key([A.length-1,0]));
 for(let j=1;j<L.length;j++){let [x,y]=L[j], [u,v]=L[j-1];assert(x>=u&&y<=v&&((x===u)!==(y===v)),"monotone staircase")}
 return {L,A:[...new Set(L.map(e=>A[e[0]]))],B:[...new Set(L.map(e=>B0[e[1]]))]};
}
function adjacency(L){return L.slice(1).map((u,i)=>key([u,L[i]].sort((a,b)=>a-b)))}
function testCut(bank,A,B0){
 let {P,F,T}=bank,n=P.length,k=A.length,f=F.length,S=T.map(t=>crossPath(t,A,B0,n)),
    G=new Set(),m31=0,m13=0,m22=0,m40=0,insert=0,del=0,actualReps=0;
 for(const x of S)for(const e of adjacency(x.A))G.add(e);
 for(let r=0;r<f;r++){
   let a0=S[(r+f-1)%f],a1=S[r],I=F[r].I,ai=I.filter(x=>A.includes(x)),bi=I.filter(x=>B0.includes(x));
   let inserted=a1.A.filter(x=>!a0.A.includes(x)),removed=a0.A.filter(x=>!a1.A.includes(x)),
   insertedB=a1.B.filter(x=>!a0.B.includes(x)),removedB=a0.B.filter(x=>!a1.B.includes(x));
   if(ai.length===3){
      m31++;assert(inserted.length+removed.length===1&&insertedB.length+removedB.length===0);
      ai.sort((x,y)=>A.indexOf(x)-A.indexOf(y));assert((inserted[0]??removed[0])===ai[1]);insert+=inserted.length;del+=removed.length;
      let pairs=adjacency(a0.A).concat(adjacency(a1.A));
      assert(pairs.includes(key([ai[0],ai[2]].sort((x,y)=>x-y))));
      assert(pairs.includes(key([ai[0],ai[1]].sort((x,y)=>x-y))));
      assert(pairs.includes(key([ai[1],ai[2]].sort((x,y)=>x-y))));actualReps++;
   }else if(ai.length===1){
     m13++;assert(inserted.length+removed.length===0&&insertedB.length+removedB.length===1);
   }else{
     assert(inserted.length+removed.length+insertedB.length+removedB.length===0);
     if(ai.length===2){
       m22++;assert(adjacency(a0.A).includes(key(ai))&&adjacency(a1.A).includes(key(ai)));
       assert(adjacency(a0.B).includes(key(bi))&&adjacency(a1.B).includes(key(bi)));
       assert(a0.L.length===a1.L.length);let d0=a0.L.filter(e=>!a1.L.some(q=>key(q)===key(e))),d1=a1.L.filter(e=>!a0.L.some(q=>key(q)===key(e)));
       assert(d0.length===1&&d1.length===1);actualReps++;
     }else m40++;
   }
   let nEdges=adjacency(a1.A).filter(e=>!adjacency(a0.A).includes(e)).length;
   assert(nEdges<=2*inserted.length+removed.length);
 }
 assert(insert===del&&m31===2*insert);
 assert(G.size<=k-1+3*insert);
 return {m31,m13,m22,m40,activePairEdges:G.size,actualReps,insert,del,interfaceCells:S.reduce((s,Z)=>s+Z.L.length,0),G:[...G]};
}
function controls(bank){
 let n=bank.P.length,R={cuts:0,events:0,m31:0,activePairEdges:0,actualReps:0,interfaceCells:0,partitions:0,mixedFacets:0};
 let cache=new Map();
 for(let s=0;s<n;s++)for(let k=1;k<n;k++){
   let A=Array.from({length:k},(_,t)=>(s+t)%n),B0=Array.from({length:n-k},(_,t)=>(s+k+t)%n),X=testCut(bank,A,B0);
   R.cuts++;R.events+=bank.F.length;for(let key of ["m31","activePairEdges","actualReps","interfaceCells"])R[key]+=X[key];
   cache.set(s+","+k,X);
 }
 // Every contiguous linear-cut partition; rotations covered by all individual cuts.
 for(let mask=1;mask<(1<<(n-1));mask++){
   let blocks=[],s=0;
   for(let j=0;j<n;j++)if(j===n-1||((mask>>j)&1)){blocks.push([s,j+1-s]);s=j+1}
   let owner=Array(n),G=new Set(),m31=0;
   for(let i=0;i<blocks.length;i++){let [s,k]=blocks[i];for(let h=s;h<s+k;h++)owner[h]=i;let X=cache.get(s+","+k);m31+=X.m31;for(let e of X.G)G.add(e);}
   assert(2*G.size<=2*(n-blocks.length)+3*m31);let m=0;
   for(let f of bank.F){let U=[...new Set(f.I.map(a=>owner[a]))];
      if(U.length>1&&U.length<4){m++;assert(comb(4,2).some(J=>G.has(key(J.map(j=>f.I[j])))),"repeat facet covered")}
   }R.partitions++;R.mixedFacets+=m;
 }
 return R;
}
function randomBank(n){let tries=0;for(;;){tries++;
 let P=Array.from({length:n},(_,i)=>[1n,B(i),B(i*i),B(rnd()%100003)-50001n,B(rnd()%100019)-50009n]);
 try{return {...eventBank(P),tries}}catch(e){if(tries>100)throw e}
}}
function tangentBank(ks){
 let tries=0;const E=100000n,D=100000n;
 for(;;){tries++;let P=[],groups=[],local=[];
  for(let i=0;i<ks.length;i++){
   let u=B(2*i-3),v=5n,a=v*v-u*u,c=2n*v*u,d=v*v+u*u,seq=[];
   for(let j=0;j<ks[i];j++)seq.push(B(3*j+1+(rnd()%2)));
   let Z=[];groups.push([]);local.push([]);
   for(let b of seq){
    let beta=b*b*(1n+B(rnd()%3)),gamma=b*b*b*(1n+B(rnd()%3));
    let w=[-c*b*D,a*b*D,d*beta,d*gamma],W=d*D*E,V2=dot(w,w);
    let h=[(W*W+V2)*d,...[a,c,0n,0n].map((z,l)=>(W*W-V2)*z+2n*W*d*w[l])];
    h=prim(h);assert(h[0]*h[0]===dot(h.slice(1),h.slice(1)));
    groups.at(-1).push(P.length);P.push(h);local.at(-1).push([D,b*D,beta,gamma]);
   }
  }
  if(local.some(Q=>comb(Q.length,4).some(I=>det(I.map(j=>Q[j]))===0n)))continue;
  try{
   let bank=eventBank(P),M=groups.map(A=>0),faceChecks=0;
   for(let f of bank.F)for(let i=0;i<groups.length;i++){
    let I=f.I.filter(x=>groups[i].includes(x)).map(x=>groups[i].indexOf(x));
    if(I.length===3){M[i]++;let Q=local[i],n=support(I.map(a=>Q[a])),o=Q.filter((_,a)=>!I.includes(a)).map(r=>dot(n,r));
      assert(o.every(x=>x>0n)||o.every(x=>x<0n),"local tangent triangle");faceChecks++;}
   }
   for(let i=0;i<ks.length;i++)assert(M[i]<=Math.max(0,4*ks[i]-8));
   let Mtotal=M.reduce((x,y)=>x+y,0),G=new Set();
   for(let i=0;i<groups.length;i++){let A=groups[i],s=A[0],k=A.length,B0=Array.from({length:P.length-k},(_,j)=>(s+k+j)%P.length),X=testCut(bank,A,B0);assert(X.m31===M[i]);for(let e of X.G)G.add(e);}
   assert(G.size<=7*P.length);
   return {ks,tries,facets:bank.F.length,M,faceChecks,unionEdges:G.size,coords:P.map(r=>r.map(String)),tangent:local.map(Q=>Q.map(r=>r.map(String)))};
  }catch(e){if(tries>100)throw e;}
 }
}
let result={random:[5,6,7,8,9,10].map(n=>{let bank=randomBank(n);return {n,tries:bank.tries,facets:bank.F.length,...controls(bank),coords:bank.P.map(r=>r.map(String))}}),tangent:[[4,4,4],[4,5,4],[5,5,5]].map(tangentBank)};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
