// Node 18+. Exact integer Vandermonde and multiquadratic support tests, no floating hull oracle.
const ok=(c,s)=>{if(!c)throw Error(s)};
const sf=n=>{let a=1,b=n;for(let d=2;d*d<=b;d++)while(b%(d*d)===0){a*=d;b/=d*d}return[a,b]};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const C=v=>v===0n?new Map():new Map([[1,v]]);
const put=(A,k,c)=>{let s=(A.get(k)||0n)+c;if(s)A.set(k,s);else A.delete(k);return A};
const add=(a,b)=>{let c=new Map(a);for(const [k,x] of b)put(c,k,x);return c};
const scale=(a,s)=>new Map([...a].flatMap(([k,x])=>s?[[k,x*s]]:[]));
const sub=(a,b)=>add(a,scale(b,-1n));
const mul=(a,b)=>{let c=new Map();for(const [i,x]of a)for(const[j,y]of b){let g=gcd(i,j);put(c,(i/g)*(j/g),x*y*BigInt(g))}return c};
const sum=A=>A.reduce(add,new Map());
function isqrt(a){if(a<2n)return a;let e=1n<<BigInt(Math.ceil(a.toString(2).length/2));for(;;){let t=(e+a/e)/2n;if(t>=e)return e;e=t}}
let signCalls=0,precisionMax=0,exactZeros=0;
function sign(A){signCalls++;if(A.size===0){exactZeros++;return 0;}for(let k=16;;k*=2){let lo=0n,hi=0n,D=1n<<BigInt(k);
 for(const [m,c]of A){let w=isqrt(BigInt(m)*D*D),z=w+(m===1?0n:1n);lo+=c>=0n?c*w:c*z;hi+=c>=0n?c*z:c*w}
 if(lo>0n||hi<0n){precisionMax=Math.max(precisionMax,k);return lo>0n?1:-1}
 if(lo===hi){ok(lo===0n,"unexpected exact interval");return 0}}}
const det3=(a,b,c)=>add(sub(mul(a[0],sub(mul(b[1],c[2]),mul(b[2],c[1]))),mul(a[1],sub(mul(b[0],c[2]),mul(b[2],c[0])))),mul(a[2],sub(mul(b[0],c[1]),mul(b[1],c[0]))));
const normal=A=>[0,1,2,3].map(i=>scale(det3(...A.map(r=>r.filter((_,j)=>j!==i))),i%2?-1n:1n));
const det=A=>{A=A.map(r=>r.slice());let n=A.length,p=1n,s=1n;for(let i=0;i<n-1;i++){let j=A.findIndex((r,k)=>k>=i&&r[i]);if(j<0)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s}let q=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let v=A[j][k]*q-A[j][i]*A[i][k];ok(v%p===0n,"Bareiss");A[j][k]=v/p}for(let j=i+1;j<n;j++)A[j][i]=0n;p=q}return s*A.at(-1).at(-1)};
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const mid=(a,b)=>a.map((x,i)=>(x+b[i])/2),feat=([x,y])=>[1,x,y,x*x,x*y,y*y].map(BigInt);
const allLabels=(q,M)=>Array.from({length:q*M},(_,i)=>[1+i%q,1+Math.floor(i/q)]);
function choose(q,M){let G=allLabels(q,M);let I=[0,1,2,3].map(p=>G.flatMap(([x,y],i)=>4*(x-1)>=q-1&&4*(x-1)<=3*(q-1)&&4*(y-1)>=M-1&&4*(y-1)<=3*(M-1)&&((x%2)+2*(y%2))===p?[i]:[])).sort((a,b)=>b.length-a.length)[0];return[G,I]}
let triples=0,neighbors=0,grids=0,collinear=0;
for(const [q,M] of [[10,12],[18,20],[31,35],[35,34],[38,36]]){let[G,I]=choose(q,M),S=I.map(i=>G[i]);grids++;
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let a=S[i],b=S[j],dx=b[0]-a[0],dy=b[1]-a[1],g=gcd(Math.abs(dx),Math.abs(dy));ok(g>=2&&g%2===0,"even lattice distance");
 for(const z of[a,b])for(const sg of[-1,1]){let t=[z[0]+sg*dx/g,z[1]+sg*dy/g];ok(t[0]>=1&&t[0]<=q&&t[1]>=1&&t[1]<=M&&(t[0]%2!==z[0]%2||t[1]%2!==z[1]%2),"primitive bracket");neighbors++}
 let m=mid(a,b),r=a.map((x,k)=>(3*x-b[k])/2);for(const z of[m,r])ok(z.every(Number.isInteger)&&z[0]>=1&&z[0]<=q&&z[1]>=1&&z[1]<=M,"mid/extrap");
 for(let k=j+1;k<S.length;k++){let c=S[k];if(!cross(a,b,c)){collinear++;continue}ok(det([a,b,c,m,mid(a,c),mid(b,c)].map(feat))!==0n,"quadratic interpolation");triples++;}}}
const projections=[
 [[1,0,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],
 [[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,1]],
 [[1,0,2,0,0],[0,1,0,0,-1],[0,0,0,1,2],[1,0,0,0,1]],
 [[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]
];
let cases=[],tested=0,allSelectedIndependent=0,mixedSigns=0,omittedTies=0;
for(const [q,M]of[[10,11],[12,15],[14,14]]){let[G,I]=choose(q,M);let S=new Set(I),D=5000n*BigInt(1+q+M)**13n,DS=D*D;
 const base=G.map(([x,y])=>{let[a,m]=sf(x),u=new Map([[m,BigInt(a)]]),Y=add(C(D*BigInt(y)),u);return[C(DS*BigInt(x)),C(DS*BigInt(x*x)),scale(Y,D),scale(Y,D*BigInt(x)),mul(Y,Y)]});
 for(const P of projections){const V=base.map(v=>P.map(r=>sum(r.map((c,i)=>scale(v[i],BigInt(c))))));let total=0,nonzero=0;
 for(let a=0;a<I.length;a++)for(let b=a+1;b<I.length;b++)for(let c=b+1;c<I.length;c++)for(let d=c+1;d<I.length;d++){tested++;total++;let ids=[I[a],I[b],I[c],I[d]],diff=j=>V[j].map((x,r)=>sub(x,V[ids[0]][r]));let h=normal(ids.slice(1).map(diff));if(h.every(s=>s.size===0))continue;allSelectedIndependent++;nonzero++;let pos=false,neg=false,out=false;
  for(let j=0;j<G.length;j++){let t=sign(sum(diff(j).map((x,r)=>mul(x,h[r]))));if(!t&&!S.has(j)){out=true;omittedTies++;break}if(t>0)pos=true;if(t<0)neg=true;if(pos&&neg){mixedSigns++;break}}
  ok(out||(pos&&neg),"all-selected supporting quadruple");}
 cases.push({q,M,selected:I.length,quadruples:total,affinelyIndependent:nonzero});}}
console.log(JSON.stringify({grids,triples,collinear,neighbors,projectionCases:cases.length,tested,allSelectedIndependent,mixedSigns,omittedTies,signCalls,exactZeros,precisionMax,cases},null,2));