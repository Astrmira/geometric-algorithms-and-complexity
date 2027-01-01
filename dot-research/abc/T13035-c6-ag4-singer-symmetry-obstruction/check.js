
// Exact F16 line census and Q(sqrt(5)) affine version of a fivefold rotation.
function assert(ok,msg){if(!ok)throw Error(msg)}
function gf(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&16)a^=19}return c}
const ex=[1];for(let i=1;i<15;i++)ex.push(gf(ex[i-1],2));assert(new Set(ex).size===15&&gf(ex[14],2)===1,"primitive")
const F=[0,1,ex[5],ex[10]],dirs=Array.from({length:5},(_,i)=>[0,...F.slice(1).map(t=>gf(t,ex[i]))])
let lineSet=new Set();for(const D of dirs)for(let b=0;b<16;b++)lineSet.add(D.map(x=>x^b).sort((a,b)=>a-b).join(":"))
assert(lineSet.size===20,"affine lines");const nonRoot=Array.from(lineSet).map(x=>x.split(":").map(Number)).filter(L=>!L.includes(0))
let pairs=new Set();for(const e of lineSet){let L=e.split(':').map(Number);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let p=L[i]+":"+L[j];assert(!pairs.has(p),"pair twice");pairs.add(p)}}assert(pairs.size===120,"pairs")
function gi(x){return ex.indexOf(x)%5}function ci(x){return ex.indexOf(x)%3}
const pattern=[];for(const L of nonRoot){const m=[0,1,2,3,4].find(j=>!L.some(x=>gi(x)===j));assert(m!==undefined,"missing direction");const C=[1,2,3,4].map(k=>ci(L.find(x=>gi(x)===(m+k)%5)));assert(C[0]===C[3]&&C[1]===C[2]&&C[0]!==C[1],"orbit pattern")
pattern.push({line:L,omitted:m,orbit:C})}
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function Q(a,b=0n,d=1n){a=BigInt(a);b=BigInt(b);d=BigInt(d);assert(d!==0n,"zero div");if(d<0n){a=-a;b=-b;d=-d}let g=gcd(gcd(a,b),d);return [a/g,b/g,d/g]}
const Z=Q(0),I=Q(1),add=(p,q)=>Q(p[0]*q[2]+q[0]*p[2],p[1]*q[2]+q[1]*p[2],p[2]*q[2]),neg=p=>Q(-p[0],-p[1],p[2]),sub=(p,q)=>add(p,neg(q)),mul=(p,q)=>Q(p[0]*q[0]+5n*p[1]*q[1],p[0]*q[1]+p[1]*q[0],p[2]*q[2]),div=(p,q)=>mul(p,Q(q[0]*q[2],-q[1]*q[2],q[0]*q[0]-5n*q[1]*q[1])),sgn=p=>{
 const [a,b]=p;if(a===0n)return b<0n?-1:b>0n?1:0;if(b===0n)return a<0n?-1:1;const sa=a<0n?-1:1,sb=b<0n?-1:1;if(sa===sb)return sa;return a*a>5n*b*b?sa:sb
}
const eq=(p,q)=>sgn(sub(p,q))===0,arr=p=>p.map(String);const r=Q(-1n,1n,4n),ss=Q(5n,1n,8n)
function R(p){return [sub(mul(r,p[0]),mul(ss,p[1])),add(p[0],mul(r,p[1])),p[2]]}
let P0=[[I,Q(-1n,0n,5n),Q(-1n,0n,3n)],[I,Z,Q(1n,0n,2n)],[I,Q(1n,0n,7n),Q(-1n,0n,6n)]],P=[]
for(let x=1;x<16;x++){let p=P0[ci(x)];for(let j=0;j<gi(x);j++)p=R(p);P[x]=p}
for(const p of P0){let q=p;for(let i=0;i<5;i++)q=R(q);assert(p.every((v,j)=>eq(v,q[j])),"rotation order")}
function det(A){const n=A.length;if(n===1)return A[0][0];let z=Z;for(let j=0;j<n;j++){const term=mul(A[0][j],det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))));z=add(z,j%2?neg(term):term)}return z}
let facets=0,vol=0,roots=[]
for(let i=0;i<5;i++){const pts=Array.from({length:15},(_,k)=>k+1).filter(x=>gi(x)===i);let A=pts.map(x=>{let p=P[x];for(let k=0;k<(5-i)%5;k++)p=R(p);return p});assert(A.every(p=>eq(p[0],I)),"support");assert(sgn(det(A.map(p=>[I,p[1],p[2]])))!==0,"group rank")
 for(let x=1;x<16;x++)if(gi(x)!==i){let p=P[x];for(let k=0;k<(5-i)%5;k++)p=R(p);assert(sgn(sub(I,p[0]))>0,"strict other group");facets++}
}
for(const {line:L,omitted:m} of pattern){let A=L.map(x=>P[x]);assert(sgn(det(A.map(p=>[I,...p])))!==0,"tet vol");vol++;
 let cert=[]
 for(let k=0;k<4;k++){const idx=[0,1,2,3].filter(j=>j!==k),M=Array.from({length:3},(_,i)=>idx.map(j=>i===0?I:A[j][i-1])),D=det(M);if(sgn(D)===0)continue;
 const w=idx.map((_,j)=>div(det(M.map((r,i)=>r.map((v,h)=>h===j?(i===0?I:Z):v))),D));if(w.every(x=>sgn(x)>=0)){let all=Array(4).fill(Z);for(let j=0;j<3;j++)all[idx[j]]=w[j];cert.push(all)}}
 assert(cert.length>0,"axis feasible")
 const w=Array.from({length:4},(_,j)=>div(cert.reduce((s,v)=>add(s,v[j]),Z),Q(cert.length)));assert(w.every(x=>sgn(x)>0),"axis interior");
 let sum=[Z,Z,Z];for(let j=0;j<4;j++)for(let k=0;k<3;k++)sum[k]=add(sum[k],mul(w[j],A[j][k]));assert(eq(sum[0],Z)&&eq(sum[1],Z)&&eq(w.reduce(add,Z),I),"axis exact")
 roots.push({line:L,omitted:m,z:arr(sum[2]),weights:w.map(arr)})
}
let overlap=0;for(const a of roots){let L=a.line.map(x=>gf(x,ex[3])).sort((a,b)=>a-b),b=roots.find(q=>String(q.line)===String(L));assert(b&&String(a.line)!==String(b.line),"different rotation");assert(String(a.z)===String(b.z),"same interior axis");overlap++}
console.log(JSON.stringify({primitiveExponents:ex,subfield:F,lines:lineSet.size,uniquePairs:pairs.size,pattern,strictGroupSupportSigns:facets,nonzeroTetVolumes:vol,axisOverlapCertificates:overlap,roots},null,2))
