// Exact common-sphere crossed-pair-clique gluing. Node.js, BigInt only.
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}

function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let t=M[a][b]*q-M[a][i]*M[i][b];A(t%p===0n,"bareiss exact");M[a][b]=t/p}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}

function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function norm(r){let d=r.reduce((g,x)=>gcd(g,x),0n);A(d>0n&&r[0]!==0n,"nonzero homogeneous");if(r[0]<0n)d=-d;return r.map(x=>x/d)}
const sq=x=>x.reduce((s,a)=>s+a*a,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);

function permutations(S){let R=[];function go(Q,U){if(Q.length===S.length){R.push(Q);return}for(let i=0;i<S.length;i++)if(!(U>>i&1))go([...Q,S[i]],U|1<<i)}go([],0);return R}
function checkOrders(M,O){let h=M.length,d=O.length;A(M.every(T=>T.flat().length===d&&new Set(T.flat()).size===d),"perfect matchings");let rank=O.map(Q=>{A(Q.length===h&&new Set(Q).size===h&&Q.every(x=>x>=0&&x<h),"total order");let r=Array(h);Q.forEach((j,i)=>r[j]=i);return r});let checks=0;for(let i=0;i<h;i++)for(let j=0;j<h;j++)if(i!==j)for(let[a,b]of M[i]){A((rank[a][i]<rank[a][j])!==(rank[b][i]<rank[b][j]),"local inverse orders");checks++}return{rank,checks}}
function bank(M,O){let d=O.length,h=M.length,{rank,checks}=checkOrders(M,O),n=d+2*h,Q=4n*3n**BigInt(h-1),R=Array.from({length:d},(_,i)=>[...Array.from({length:d},(_,j)=>i===j?1n:0n),0n]),marked=[Array.from({length:d},(_,i)=>i)];
 for(let i=0;i<h;i++){let v=rank.map(r=>3n**BigInt(r[i])),z=Array(d).fill(0n);for(let[a,b]of M[i]){z[a]=3n**BigInt(h-1-rank[b][i]);z[b]=-(3n**BigInt(h-1-rank[a][i]));marked.push([...Array.from({length:d},(_,j)=>j).filter(j=>j!==a&&j!==b),d+2*i,d+2*i+1]);}
 R.push([...v,1n],[...v.map((a,j)=>Q*a+z[j]),Q]);}
 let facetTests=0,supportTests=0;
 for(let T of marked){let ref=0n;for(let j=0;j<n;j++)if(!T.includes(j)){let x=det([...T,j].map(i=>R[i]));if(!ref)ref=x;A(x*ref>0n,"actual strict convex facet");facetTests++}}
 for(let i=0;i<h;i++)for(let[a,b]of M[i]){let Fa=3n**BigInt(h-1-rank[a][i]),Fb=3n**BigInt(h-1-rank[b][i]),c=2n*3n**BigInt(h-1);let f=r=>Fa*r[a]+Fb*r[b]-c*r[d];let T=[...Array.from({length:d},(_,j)=>j).filter(j=>j!==a&&j!==b),d+2*i,d+2*i+1];for(let k=0;k<n;k++){A(T.includes(k)?f(R[k])===0n:f(R[k])>0n,"literal positive support");supportTests++;}}
 return{d,h,n,checks,marks:marked.length,facetTests,supportTests,orders:O,matchings:M,rows:R.map(r=>r.map(String)),marked};
}
let M=permutations([3,4,5]).map(P=>P.map((b,a)=>[a,b])),O=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i<3?j:5-j));
let M2=[[[0,1],[3,4],[2,5]],[[1,2],[4,5],[0,3]],[[0,2],[3,5],[1,4]]],O2=[[2,1,0],[0,2,1],[1,0,2],[0,1,2],[1,2,0],[2,0,1]];
let R=[bank(M,O),bank(M2,O2)];
// exact no-go for the only two triple intersection-graph obstruction types
let fail=[];for(let a of [-1,1])for(let b of [-1,1])for(let c of [-1,1])for(let d of [-1,1]){let A1=[a,-a,b,b,-b,-b],A2=[c,-c,-c,c,-c,c],A3=[d,-d,-d,d,d,-d],v=[0,1,2,3,4,5].find(i=>A1[i]===A2[i]&&A2[i]===A3[i]);A(v!==undefined,"cyclic comparison contradiction");fail.push({a,b,c,d,coordinate:v});}
console.log(JSON.stringify({banks:R,oneSharedTripleSignCases:fail},null,2));