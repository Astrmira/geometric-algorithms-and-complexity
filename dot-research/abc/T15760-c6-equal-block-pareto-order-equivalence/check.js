// Exact common-sphere crossed-pair-clique gluing. Node.js, BigInt only.
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}

function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++){let t=M[a][b]*q-M[a][i]*M[i][b];A(t%p===0n,"bareiss exact");M[a][b]=t/p}for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}

function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function norm(r){let d=r.reduce((g,x)=>gcd(g,x),0n);A(d>0n&&r[0]!==0n,"nonzero homogeneous");if(r[0]<0n)d=-d;return r.map(x=>x/d)}
const sq=x=>x.reduce((s,a)=>s+a*a,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);

function parts(m){let d=2*m,all=Array.from({length:d},(_,i)=>i),R=[];for(let S of comb(d,m))if(S.includes(0))R.push([S,all.filter(i=>!S.includes(i))]);return R}
function make(m,full){let d=2*m,P=parts(m),h=P.length,p=P.findIndex(x=>x[0].every((v,i)=>v===i));A(p>=0,"special cut");let O=Array.from({length:d},(_,a)=>{let S=Array.from({length:h},(_,i)=>i).filter(i=>i!==p);if(a>=m)S.reverse();return a===0||a===m?[p,...S]:[...S,p]});
 let rank=O.map(Q=>{let r=Array(h);Q.forEach((i,j)=>r[i]=j);return r}),checks=0;for(let i=0;i<h;i++)for(let S of P[i])for(let j=0;j<h;j++)if(j!==i){A(S.some(a=>rank[a][i]<rank[a][j]),"Pareto order condition");checks++}
 let report={m,d,h,vertices:d+m*h,orderChecks:checks,marks:1+2*h};if(!full)return report;
 let C=BigInt(m+1),exp=Array.from({length:h},(_,i)=>C**BigInt(i)),Q=BigInt(2*m)*exp[h-1],rows=Array.from({length:d},(_,i)=>[...Array.from({length:d},(_,j)=>i===j?1n:0n),0n]),marked=[Array.from({length:d},(_,i)=>i)],supports=[];
 for(let i=0;i<h;i++){let v=rank.map(r=>exp[r[i]]);let Z=Array.from({length:m-1},()=>Array(d).fill(0n));
  for(let S of P[i]){for(let l=0;l<m-1;l++){Z[l][S[0]]=exp[h-1-rank[S[l+1]][i]];Z[l][S[l+1]]=-exp[h-1-rank[S[0]][i]];}
   let T=[...Array.from({length:d},(_,j)=>j).filter(a=>!S.includes(a)),...Array.from({length:m},(_,l)=>d+m*i+l)];marked.push(T);supports.push({i,S,T});}
  rows.push([...v,1n]);for(let l=0;l<m-1;l++)rows.push([...v.map((a,j)=>Q*a+Z[l][j]),Q]);}
 let supportChecks=0,facetTests=0;
 for(let{i,S,T}of supports){let f=r=>S.reduce((z,a)=>z+exp[h-1-rank[a][i]]*r[a],0n)-BigInt(m)*exp[h-1]*r[d];for(let j=0;j<rows.length;j++){A(T.includes(j)?f(rows[j])===0n:f(rows[j])>0n,"literal strict support");supportChecks++;}}
 for(let T of marked){let ref=0n;for(let j=0;j<rows.length;j++)if(!T.includes(j)){let x=det([...T,j].map(i=>rows[i]));if(!ref)ref=x;A(x*ref>0n,"true nondegenerate strict facet");facetTests++;}}
 return{...report,supportChecks,facetTests};
}
console.log(JSON.stringify([make(3,true),make(4,true),make(5,false)],null,2));