
// T=8 exact integer Scarf suspended polytopes, and one-reversed-pair hitting graph.
function assert(ok,msg){if(!ok)throw Error(msg)}
function* comb(n,k,st=0,pre=[]){if(!k){yield pre;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...pre,i])}
let seed=455191;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perm(n){let a=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=R(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}
function ranks(A){let n=A.length,d=A[0].length,B=Array.from({length:n},()=>Array(d));for(let j=0;j<d;j++){let p=A.map((_,i)=>i).sort((a,b)=>A[a][j]-A[b][j]);for(let i=0;i<n;i++){if(i)assert(A[p[i-1]][j]!==A[p[i]][j],"tie");B[p[i]][j]=i+1}}return B}
const le=(a,b)=>a.every((x,i)=>x<=b[i]);const edge=(a,b)=>a<b?a+":"+b:b+":"+a
function det(A){A=A.map(r=>r.slice());let n=A.length,s=1n,p=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s}let q=A[k][k];for(i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=A[i][j]*q-A[i][k]*A[k][j];assert(v%p===0n,"Bareiss");A[i][j]=v/p}A[i][k]=0n}p=q}return s*A[n-1][n-1]}
function gen(n,t){if(t<=1){let p=perm(n),q=perm(n);return Array.from({length:n},(_,i)=>[i+1,n-i,p[i]+1,t===0?n-p[i]:q[i]+1])}
 let A=[];while(A.length<n){let p=Array.from({length:3},()=>R(20001)),s=-p.reduce((s,x)=>s+x,0);p.push(s);if(A.every(q=>q.every((x,i)=>x!==p[i])))A.push(p)}return ranks(A)}
function scarf(A,I){const U=[0,1,2,3].map(c=>Math.max(...I.map(i=>A[i][c])));
 if(I.some(i=>!A[i].some((x,c)=>x===U[c]&&I.every(j=>j===i||A[j][c]<x))))return false;
 return A.every((p,i)=>I.includes(i)||!le(p,U))
}
function hit3(P,G,S,sign){if(S.length<2)return;let A=S.map(i=>[sign*P[i][0],P[i][2],P[i][3]]),min=[];
 for(let i=0;i<S.length;i++){let j=A.findIndex((q,k)=>k!==i&&le(q,A[i]));if(j>=0)G.add(edge(S[i],S[j]));else min.push(i)}
 let e=0;for(let a=0;a<min.length;a++)for(let b=a+1;b<min.length;b++){let i=min[a],j=min[b],u=A[i].map((x,c)=>Math.max(x,A[j][c]));if(min.every(k=>k===i||k===j||!le(A[k],u))){G.add(edge(S[i],S[j]));e++}}
 assert(e<=3*min.length,"planar count");
}
function graph(P){let G=new Set();function rec(S){if(S.length<2)return;let k=Math.floor(S.length/2),L=S.slice(0,k),R=S.slice(k);
 hit3(P,G,L,-1);hit3(P,G,R,1);rec(L);rec(R)}
 rec(P.map((_,i)=>i));assert(G.size<=4*P.length*Math.ceil(Math.log2(P.length)),"graph size");return G}
function hit(I,G){return I.some((a,i)=>I.slice(i+1).some(b=>G.has(edge(a,b))))}
function checkRanges(P,G){let n=P.length,C=0;for(let a=1;a<=n;a++)for(let b=a;b<=n;b++)for(let y=1;y<=n;y++)for(let z=1;z<=n;z++){let X=P.map((p,i)=>[p,i]).filter(([p])=>a<=p[0]&&p[0]<=b&&p[2]<=y&&p[3]<=z).map(q=>q[1]);if(X.length>=3){assert(hit(X,G),"range hit");C++}}return C}
function alpha(n,F){let E=F.map(I=>I.reduce((m,x)=>m|1<<x,0)),best=0;
 for(let t=0;t<40;t++){let m=0,s=0;for(const i of perm(n)){let u=m|1<<i;if(E.every(e=>(e&u)!==e)){m=u;s++}}best=Math.max(best,s)}
 let seen=new Set();function dfs(m,s){if(s<=best||seen.has(m))return;seen.add(m);let e=E.find(e=>(e&m)===e);if(e===undefined){best=s;return}
 let U=0,lb=0;for(const f of E)if((f&m)===f&&!(f&U)){U|=f;lb++}if(s-lb<=best)return;
 for(let i=0;i<n;i++)if(e>>i&1)dfs(m&~(1<<i),s-1)}
 dfs((1<<n)-1,n);return best}
let counts={banks:0,originalPoints:0,suspension:0,candidateFacets:0,actualFacets:0,positiveFacets:0,originalScarfTets:0,detChecks:0,notCosphericalChecks:0,reversedPairBanks:0,sparseHitEdges:0,rectOrthoRanges:0,originalFacetHit:0},banks=[]
for(const n of [6,8,10,12,16,18])for(let t=0;t<3;t++)for(let r=0;r<2;r++){
 const P=gen(n,t);assert(P.every((p,i)=>P.every((q,j)=>i===j||!le(p,q))),"antichain");
 const J=Array.from({length:4},(_,c)=>Array.from({length:4},(_,j)=>j===c?n+1:0)),A=P.concat(J),X=A.map(p=>p.map(a=>8n**BigInt(a))),H=X.map(p=>[1n,...p]),N=n+4;let F=[],orig=[],vertices=new Set(),G=t<=1?graph(P):null
 for(const I of comb(N,4)){const outer=I.every(i=>i>=n),pred=outer||scarf(A,I);counts.candidateFacets++;
  let S=0,ok=true,B=I.map(i=>H[i]);for(let i=0;i<N;i++)if(!I.includes(i)){let z=det([...B,H[i]]);counts.detChecks++;if(z===0n){ok=false;break}let s=z<0n?-1:1;if(S&&s!==S){ok=false;break}S=s}
  assert(ok===pred,"T8 facet correspondence");
  if(ok){F.push(I);I.forEach(x=>vertices.add(x));counts.actualFacets++;if(!outer)counts.positiveFacets++;if(I.every(i=>i<n)){orig.push(I);if(G){assert(hit(I,G),"Scarf hit");counts.originalFacetHit++}}}
 }
 assert(vertices.size===N,"all extreme");
 // Exponent realization is generally not itself a common-sphere stock;
 // one nonzero cosphere determinant suffices (no combinatorial claim).
 let nonsphere=false;for(const I of comb(N,6)){let z=det(I.map(i=>[1n,...X[i],X[i].reduce((s,x)=>s+x*x,0n)]));if(z!==0n){nonsphere=true;break}}
 assert(nonsphere,"sample nonsphere");counts.notCosphericalChecks++;
 let colorBound=null;if(G){counts.reversedPairBanks++;counts.sparseHitEdges+=G.size;let C=checkRanges(P,G);counts.rectOrthoRanges+=C;colorBound={edges:G.size,traces:C}}
 let a=alpha(n,orig);
 banks.push({n,type:t,repetition:r,facetCount:F.length,originalScarfTets:orig.length,exactOriginalAlpha:a,hit:colorBound});
 counts.banks++;counts.originalPoints+=n;counts.suspension+=4;counts.originalScarfTets+=orig.length
}
console.log(JSON.stringify({counts,banks},null,2))
