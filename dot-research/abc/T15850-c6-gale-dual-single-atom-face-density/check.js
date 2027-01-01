// Exact common-sphere crossed-pair-clique gluing. Node.js, BigInt only.
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}

function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let t=M[a][b]*q-M[a][i]*M[i][b];A(t%p===0n,"bareiss exact");M[a][b]=t/p}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}

function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function norm(r){let d=r.reduce((g,x)=>gcd(g,x),0n);A(d>0n&&r[0]!==0n,"nonzero homogeneous");if(r[0]<0n)d=-d;return r.map(x=>x/d)}
const sq=x=>x.reduce((s,a)=>s+a*a,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);

function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function caseOne(d,m){let r=d-m,ell=Math.floor(r/2),N=d+m,den=[],t=Array.from({length:d},(_,i)=>BigInt(i+1));
 for(let i=0;i<d;i++)den.push(t.reduce((z,x,j)=>j===i?z:z*(t[i]-x),1n));
 let D=den.reduce((z,x)=>z*abs(x)/gcd(z,x),1n),Z=t.map((x,i)=>Array.from({length:m-1},(_,j)=>D/den[i]*x**BigInt(j)));
 let nullChecks=0;for(let p=0;p<=r;p++)for(let j=0;j<m-1;j++){A(t.reduce((s,x,i)=>s+x**BigInt(p)*Z[i][j],0n)===0n,"Vandermonde kernel");nullChecks++}
 let C=2n*Z.flat().reduce((a,b)=>abs(b)>a?abs(b):a,1n),rows=Array.from({length:d},(_,i)=>[...Array.from({length:d},(_,j)=>i===j?1n:0n),0n]);
 rows.push([...Array(d).fill(1n),1n]);for(let j=0;j<m-1;j++)rows.push([...Z.map(z=>C+z[j]),C]);
 let spanT=Array.from({length:d},(_,i)=>i),X=Array.from({length:m},(_,i)=>d+i),marks=[],supportChecks=0,rankChecks=0,facets=0,facetTests=0,allBlockTests=0;
 for(let S of comb(d,m)){let T=spanT.filter(i=>!S.includes(i)),q=t.map(x=>T.reduce((a,j)=>a*(x-t[j]),1n)),sg=q[S[0]]>0n?1n:-1n;let yes=S.every(i=>q[i]*sg>0n);let F=[...T,...X],sign=0n,ok=true;
  for(let j of S){let a=det([...F,j].map(i=>rows[i]));if(!sign)sign=a;if(!a||a*sign<0n)ok=false;allBlockTests++}
  A(ok===yes,"exact Gale/actual facet equivalence");
  if(yes){facets++;marks.push(F);let w=q.map(a=>a*sg);A(w.every((a,j)=>S.includes(j)?a>0n:a===0n),"positive circuit support");
   for(let j=0;j<m-1;j++){A(Z.reduce((s,z,i)=>s+w[i]*z[j],0n)===0n,"positive kernel");rankChecks++;}
   let a=w.reduce((s,x)=>s+x,0n);for(let j=0;j<N;j++){let p=rows[j],v=w.reduce((s,x,i)=>s+x*p[i],0n)-a*p[d];A(F.includes(j)?v===0n:v>0n,"actual strict exposed simplex support");supportChecks++}facetTests+=m;
  }
 }
 let expected=r%2?2*choose(ell+m,m):choose(ell+m,m)+choose(ell+m-1,m);A(facets===expected,"sharp cyclic UBT count");
 return{d,m,r,vertices:N,marks:facets,allPossibleBlocks:choose(d,m),nullChecks,rankChecks,supportChecks,facetTests,allBlockTests,rows:rows.map(r=>r.map(String)),marked:marks};
}
console.log(JSON.stringify([caseOne(4,2),caseOne(9,3),caseOne(10,4),caseOne(12,5)],null,2));