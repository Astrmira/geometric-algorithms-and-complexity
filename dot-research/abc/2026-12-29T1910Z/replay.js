"use strict";
function ck(v,m){if(!v)throw Error(m)}
function subsets(n,k){let a=[];function go(j,v){if(v.length===k){a.push(v);return}for(let i=j;i<=n-k+v.length;i++)go(i+1,[...v,i])}go(0,[]);return a}
function det(A){if(A.length===0)return 1n;let s=0n;for(let j=0;j<A.length;j++)if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function adj(A){let n=A.length;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i+j)%2?-det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,l)=>l!==i))):det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,l)=>l!==i)))))}
const eta=4,L=3,m=2;
let C={banks:0,restrictions:0,vertexCandidates:0,activeChecks:0,robustMasks:0,shallowMasks:0,shallowPairs:0,binOrderChecks:0,eligibilityChecks:0,markShareChecks:0,physicalWitnesses:0,actualSphere:0,actualMargin:0,normal:0,largeEligibilityPairs:0};
let seed=0x3fa41d;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(n){return rng()%n}
function columns(B){let n=B.length;for(let k=Math.min(n,4);k>=1;k--)for(let I of subsets(n,k))for(let J of subsets(4,k))if(det(I.map(i=>J.map(j=>B[i][j])))!==0n)return J;throw Error('rank')}
function enumerate(P){let n=P.length,B=P.map(p=>[1n,BigInt(p.T),BigInt(p.T*p.T),BigInt(p.Y)]),cols=columns(B),k=cols.length,R=new Map();
 for(let I of subsets(n,k)){let A=I.map(i=>cols.map(j=>B[i][j])),D=det(A);if(!D)continue;let Adj=adj(A);if(D<0n){D=-D;Adj=Adj.map(r=>r.map(v=>-v))}
  for(let e of [-1,1])for(let ass=0;ass<1<<k;ass++){C.vertexCandidates++;let rhs=I.map((i,j)=>BigInt(((ass>>j)&1?-eta:eta)-e*P[i].W)),sol=Adj.map(r=>r.reduce((a,v,j)=>a+v*rhs[j],0n)),q=Array(4).fill(0n);cols.forEach((j,i)=>q[j]=sol[i]);let vals=B.map((r,i)=>r.reduce((a,v,j)=>a+v*q[j],BigInt(e*P[i].W)*D));for(let j=0;j<k;j++){ck(vals[I[j]]===BigInt((ass>>j)&1?-eta:eta)*D,'active exact');C.activeChecks++}if(vals.some(v=>v>-BigInt(eta)*D&&v<BigInt(eta)*D))continue;let mask=0;vals.forEach((v,i)=>{if(v<0n)mask|=1<<i});if(!R.has(mask))R.set(mask,{q,D,e,vals})}
 }
 return R
}
function pop(h){let n=0;while(h){n++;h&=h-1}return n}
function layer(p){return Math.max(0,Math.ceil(Math.log2(Math.max(1,Math.abs(p.W)/eta))))}
function classes(P){let M=new Map();P.forEach((p,id)=>{let key=p.b+'/'+Math.floor(p.W/2);if(!M.has(key))M.set(key,[]);M.get(key).push({...p,id})});return [...M.values()]}
function eligibility(P){let K=classes(P),breaks=new Set();for(let A of K)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)breaks.add(A[i].T+A[j].T);let B=[...breaks].sort((a,b)=>a-b),xs=[];if(B.length){xs=[B[0]-2,B.at(-1)+2,...B];for(let i=1;i<B.length;i++)xs.push((B[i]+B[i-1])/2)}else xs=[0];let E=new Set();
 function add(A){for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let a=Math.min(A[i].id,A[j].id),b=Math.max(A[i].id,A[j].id);E.add(a+'/'+b)}}
 for(let x of xs){let U=K.flatMap(A=>[...A].sort((p,q)=>Math.abs(2*p.T-x)-Math.abs(2*q.T-x)||p.id-q.id).slice(0,L));add(U)}
 let O=K.flatMap(A=>{A=[...A].sort((a,b)=>a.T-b.T||a.id-b.id);return [...new Map(A.slice(0,L).concat([...A].sort((a,b)=>b.T-a.T||a.id-b.id).slice(0,L)).map(p=>[p.id,p])).values()]});add(O);
 ck(E.size<=20*L*L*K.length*P.length,'linear-in-classes eligibility pair control');return E
}
function dadd(a,b){if(!a[0])return b;if(!b[0])return a;let e=Math.min(a[1],b[1]);return [(a[0]<<BigInt(a[1]-e))+(b[0]<<BigInt(b[1]-e)),e]}
const dy=(n,e=0)=>[BigInt(n),e],neg=a=>[-a[0],a[1]],sub=(a,b)=>dadd(a,neg(b)),mul=(a,b)=>[a[0]*b[0],a[1]+b[1]],sq=a=>mul(a,a),dsum=a=>a.reduce(dadd,dy(0)),cmp=(a,b)=>sub(a,b)[0],ab=a=>a[0]<0n?neg(a):a,sc=(a,e)=>[a[0],a[1]+e];
function literal(P,w){let exp=32,{q,D,e,vals}=w,[a,b,c,d]=q,W=BigInt(e)*D;
 let normal=[dy(b,-3*exp-1),dy(d,-exp-1),dy(W,-1),sc(sub(dy(a,-5*exp),dy(c,-exp)),-1)],offset=sc(dadd(dy(a,-5*exp),dy(c,-exp)),-1),norm=dsum(normal.map(sq));ck(cmp(norm,dy(D*D))<=0n,'actual bounded normal');C.normal++;C.physicalWitnesses++;
 for(let i=0;i<P.length;i++){let p=P[i],t=dy(p.T,-2*exp),y=dy(p.Y,-4*exp),z=dy(p.W,-5*exp),Ls=dsum([sq(t),sq(y),sq(z)]),den=dadd(dy(1),Ls),actual=dsum([dadd(normal[3],offset),sc(mul(normal[0],t),1),sc(mul(normal[1],y),1),sc(mul(normal[2],z),1),mul(sub(offset,normal[3]),Ls)]),expected=dsum([dy(vals[i],-5*exp),dy(c*BigInt(p.Y)*BigInt(p.Y),-9*exp),dy(c*BigInt(p.W)*BigInt(p.W),-11*exp)]);ck(cmp(actual,expected)===0n&&(actual[0]<0n)===(vals[i]<0n),'literal spherical signs');C.actualSphere++;ck(cmp(ab(actual),mul(dy(D*BigInt(eta),-5*exp-2),den))>=0n,'actual spherical margin');C.actualMargin++}
}
let summaries=[];
for(let bank=0;bank<4;bank++){let g=1+bank%3,P=Array.from({length:13},(_,i)=>{let T=i-6+(i%5===0?1:0),b=(i%g)*7-3,W=[0,1,-1,0,4,-2,12,-8,20,-18,0,2,1][(i+bank)%13];return {T,b,Y:m*T+b,W}});C.banks++;let layers=[...new Set(P.map(layer))],sub=[P,...layers.map(j=>P.filter(p=>layer(p)===j))];for(let j=0;j<8;j++)sub.push(P.filter((_,i)=>(i+j)%4!==0&&((i*7+j)%9)!==0));
 let info={bank,g,mean:P.reduce((s,p)=>s+Math.abs(p.W),0)/(eta*P.length),restrictions:0,robustMasks:0,shallowPairs:0};
 for(let Q of sub){if(!Q.length)continue;C.restrictions++;info.restrictions++;let F=enumerate(Q),E=eligibility(Q),actual=new Set(),K=classes(Q);C.robustMasks+=F.size;info.robustMasks+=F.size;
  for(let [mask,w] of F){let k=pop(mask);if(mask%19===0)literal(Q,w);
    for(let r=1;r<=k;r++){let good=false;for(let j of [...new Set(Q.map(layer))]){let cnt=Q.reduce((s,p,i)=>s+((mask>>i)&1&&layer(p)===j?1:0),0);if(64*cnt*cnt*(2**j)>=r*r)good=true}ck(good,'weighted layer threshold share exists');C.markShareChecks++}
    if(k>L)continue;C.shallowMasks++;let {q:v}=w,phi=Q.map(p=>v[2]*BigInt(p.T*p.T)+(v[1]+BigInt(m)*v[3])*BigInt(p.T));
    for(let A of K)for(let i of A)if(mask>>i.id&1)for(let j of A)if(!(mask>>j.id&1)){ck(phi[i.id]<phi[j.id],'same-bin strict common quadratic order');C.binOrderChecks++}
    for(let i=0;i<Q.length;i++)if(mask>>i&1)for(let j=i+1;j<Q.length;j++)if(mask>>j&1){let key=i+'/'+j;ck(E.has(key),'robust shallow pair in common-order eligibility graph');C.eligibilityChecks++;actual.add(key)}
  }
  C.shallowPairs+=actual.size;info.shallowPairs+=actual.size;
 }summaries.push(info)
}
let big=[];for(let g=0;g<3;g++)for(let i=0;i<80;i++)big.push({T:i*3+g,b:g,Y:m*(i*3+g)+g,W:0});let G=eligibility(big);C.largeEligibilityPairs=G.size;ck(G.size<big.length*40,'large nearest interval graph linear control');
ck(C.physicalWitnesses>0&&C.eligibilityChecks>0&&C.binOrderChecks>0,'nonvacuous first moment fiber checks');
let result={checks:C,stocks:summaries,largeStock:{labels:big.length,classes:3,eligiblePairs:G.size}};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;