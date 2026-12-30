"use strict";
// Exact rational/radical control of bi-Lipschitz patch-private features; polynomial hat weights for finite checking.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(sub(a,b)),Z=R(0),O=R(1),H=R(1,2),str=a=>a.map(String).join("/");
const sq=a=>mul(a,a),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),dist=(a,b)=>mul(R(2),sub(O,dot(a,b))),sum=a=>a.reduce(add,Z);
const sqrtFloor=n=>{if(n<0n)throw Error("neg sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}};
const SCALE=1n<<100n;
function sqrtBounds(a){if(sg(a)<0)throw Error("neg radicand");const l=sqrtFloor(a[0]*SCALE*SCALE/a[1]);return [R(l,SCALE),R(l+1n,SCALE)]}
const plusI=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],timesI=(x,s)=>sg(s)>=0?[mul(x[0],s),mul(x[1],s)]:[mul(x[1],s),mul(x[0],s)];
function stereo(u){const q=dot(u,u),den=add(O,q);return[div(sub(O,q),den),...u.map(x=>div(mul(R(2),x),den))]}
function sample(d,t){const S=[],seen=new Set();function keep(x){const k=x.map(str).join(";");if(!seen.has(k)){seen.add(k);S.push(x)}}
function point(x,axis=-1,v=Z){const u=Array(d-1).fill(Z);u[0]=x;if(axis>0)u[axis]=v;return stereo(u)}
for(let i=-14;i<=14;i++){let p=point(R(i,14));keep(p);keep([neg(p[0]),...p.slice(1)])}
for(const z of [Z,t,mul(t,R(999,1000)),mul(t,R(1001,1000)),neg(t),mul(t,R(3,2)),mul(t,R(1,3))])keep(point(z));
for(let axis=1;axis<d-1;axis++)for(const x of [R(-1,2),Z,R(1,2),t])for(const s of [-1,1])keep(point(x,axis,mul(t,R(s,4))));
return S}
function parity(x){let s=0;while(x){s^=1;x&=x-1}return s}
function bank(d,t){
 const S=sample(d,t),p=[O,...Array(d-1).fill(Z)],q=stereo([t,...Array(d-2).fill(Z)]),a=dot(p,q),delta2=mul(R(2),sub(O,a)),r2=div(delta2,R(9)),sep2=div(r2,R(4)),adj2=mul(delta2,R(25,9));
 const C=[];for(const x of S){if(cmp(dot(x,x),O)!==0)throw Error("not unit");if(C.every(c=>cmp(dist(x,c),sep2)>=0))C.push(x)}
 const n=C.length,nb=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(cmp(dist(C[i],C[j]),adj2)<=0){nb[i].push(j);nb[j].push(i)}
 const Delta=Math.max(...nb.map(v=>v.length)),M=Delta+1;if(!Delta||nb.some(v=>!v.length))throw Error("isolated patch");
 const eta=R(1,8*Delta),beta=div(eta,R(4)),b0=sub(H,eta),v0=sub(eta,mul(beta,a)),vNorm=add(v0,beta),tau=div(eta,R(2*M));
 if(sg(v0)<=0||cmp(mul(R(Delta),vNorm),sub(O,b0))>=0)throw Error("budget");
 const blocks=[],B=Array.from({length:n},()=>[]),edgeId=new Map();
 for(let i=0;i<n;i++)for(const j of nb[i])if(i<j){const id=blocks.length;blocks.push({typ:"edge",owner:[i,j]});B[i].push(id);B[j].push(id);edgeId.set(i+","+j,id)}
 const privateId=[];for(let i=0;i<n;i++){privateId[i]=blocks.length;B[i].push(blocks.length);blocks.push({typ:"priv",owner:[i]})}
 const adj=(i,j)=>i===j||nb[i].includes(j),conf=blocks.map(()=>new Set());
 for(let i=0;i<n;i++)for(const j of [i,...nb[i]])for(const u of B[i])for(const v of B[j])if(u!==v){conf[u].add(v);conf[v].add(u)}
 const conflictMax=Math.max(...conf.map(s=>s.size));if(conflictMax>2*(Delta+1)**2)throw Error("block graph degree");
 const cols=[],colorOf=[],ord=[];for(let b=0;b<blocks.length;b++){const used=new Set([...conf[b]].filter(j=>j<b).map(j=>colorOf[j]));let c=0;while(used.has(c))c++;if(!cols[c])cols[c]=[];colorOf[b]=c;ord[b]=cols[c].length;cols[c].push(b)}
 // Explicit low-coherence sign frame: take Walsh characters and delete their common all-ones row.
 // The theorem uses random fixed-length sign codes for the asymptotic bound; this finite bank tests exact block interactions.
 const hadamard=cols.map(L=>{let m=2;while(m<L.length||cmp(R(1,m-1),tau)>0)m*=2;return m});
 const codeSigns=blocks.map((_,i)=>i%3===0?-1:1);
 function codeDot(i,j){if(i===j)return O;if(colorOf[i]!==colorOf[j])return Z;return R(-codeSigns[i]*codeSigns[j],hadamard[colorOf[i]]-1)}
 let codePairs=0,positiveCodes=0,negativeCodes=0,orthConf=0,directWalsh=0;
 for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++){const g=codeDot(i,j);if(conf[i].has(j)){if(sg(g))throw Error("conflict not orthogonal");orthConf++}if(cmp(sg(g)<0?neg(g):g,tau)>0)throw Error("coherence");if(sg(g)>0)positiveCodes++;if(sg(g)<0)negativeCodes++;codePairs++}
 for(let c=0;c<cols.length;c++)if(cols[c].length>=2){for(const [i,j] of [[0,1],[0,cols[c].length-1]]){const u=cols[c][i],v=cols[c][j],H=hadamard[c];let total=0;for(let row=1;row<H;row++)total+=(parity((i^j)&row)?-1:1)*codeSigns[u]*codeSigns[v];if(cmp(R(total,H-1),codeDot(u,v)))throw Error("Walsh sum");directWalsh++}}
 const F=[];
 for(const x of S){const raw=C.map(c=>{let s=sub(r2,dist(x,c));return sg(s)>0?sq(s):Z}),den=sum(raw),weights=raw.map(w=>div(w,den)),active=weights.map((w,i)=>sg(w)>0?i:-1).filter(i=>i>=0);
 if(!active.length||active.length>M||active.some(i=>active.some(j=>!adj(i,j))))throw Error("active clique");
 let loc=Z,terms=[];for(let b=0;b<blocks.length;b++)if(blocks[b].typ==="edge"){const [i,j]=blocks[b].owner,coeff=add(weights[i],weights[j]);if(sg(coeff)){terms.push({b,coeff});loc=add(loc,mul(sq(coeff),vNorm))}}
 const w2=sum(weights.map(sq)),c2=div(sub(sub(O,b0),loc),w2);if(sg(c2)<=0||cmp(add(mul(R(Delta),vNorm),c2),R(M))>0)throw Error("completion");
 for(const i of active)terms.push({b:privateId[i],coeff:weights[i]});
 for(let i=0;i<terms.length;i++)for(let j=i+1;j<terms.length;j++)if(sg(codeDot(terms[i].b,terms[j].b)))throw Error("norm supports not orthogonal");
 if(cmp(add(b0,add(loc,mul(c2,w2))),O)!==0)throw Error("not unit");
 F.push({x,weights,active,c2,terms})
 }
 let yes=0,no=0,ties=0,nearShared=0,nearDisjoint=0,farLeakPos=0,farLeakNeg=0,farNoLeak=0,mixedFar=0,inj=0,nonadjPairs=0,metricChecks=0,minRatio=null,maxRatio=null;
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const X=F[i],Y=F[j],xy=dot(X.x,Y.x),side=cmp(xy,a),vd=add(v0,mul(beta,xy));let D=[b0,b0],W=Z,same=Z;
 for(const u of X.active)for(const v of Y.active){const ww=mul(X.weights[u],Y.weights[v]);if(u===v)same=add(same,ww);else if(adj(u,v))W=add(W,ww);else nonadjPairs++}
 const nearVec=(p,b)=>{const c=C[blocks[b].owner[0]],diff=p.x.map((x,k)=>sub(x,c[k]));return {diff,den:add(r2,dot(diff,diff))}};
 const xPriv=new Map(),yPriv=new Map();let get=(P,b,cache)=>{if(!cache.has(b))cache.set(b,nearVec(P,b));return cache.get(b)};
 for(const u of X.terms)for(const v of Y.terms){const g=codeDot(u.b,v.b);if(!sg(g))continue;let k=mul(g,mul(u.coeff,v.coeff));const A=blocks[u.b].typ,Bv=blocks[v.b].typ;let term;
 if(A==="edge"&&Bv==="edge")term=[vd,vd];
 else if(A==="edge"){const f=get(Y,v.b,yPriv),base=div(Y.c2,f.den);term=plusI(sqrtBounds(mul(mul(v0,r2),base)),timesI(sqrtBounds(mul(beta,base)),dot(X.x,f.diff)))}
 else if(Bv==="edge"){const f=get(X,u.b,xPriv),base=div(X.c2,f.den);term=plusI(sqrtBounds(mul(mul(v0,r2),base)),timesI(sqrtBounds(mul(beta,base)),dot(Y.x,f.diff)))}
 else{const f=get(X,u.b,xPriv),h=get(Y,v.b,yPriv),base=div(mul(X.c2,Y.c2),mul(f.den,h.den));term=timesI(sqrtBounds(base),add(r2,dot(f.diff,h.diff)))}
 D=plusI(D,timesI(term,k))}
 const tr=div(dist(X.x,Y.x),r2),clip=cmp(tr,O)>0?O:tr,metricL=mul(R(2),sub(O,D[1])),metricU=mul(R(2),sub(O,D[0]));
 if(cmp(metricL,mul(R(11,1024),clip))<0)throw Error("quantitative lower metric");
 const mrat=div(metricL,clip),urat=div(metricU,clip);if(!minRatio||cmp(mrat,minRatio)<0)minRatio=mrat;if(!maxRatio||cmp(urat,maxRatio)>0)maxRatio=urat;metricChecks++;
 if(side>0){yes++;if(sg(same))nearShared++;else nearDisjoint++;if(cmp(D[0],H)<=0||cmp(D[1],O)>=0)throw Error("near or injectivity");inj++}
 else if(side===0){ties++;if(sg(same)||cmp(W,O)!==0||cmp(D[0],H)||cmp(D[1],H))throw Error("exact tie")}
 else{no++;if(sg(same))throw Error("far shared patch");const raw=add(b0,mul(W,vd)),err=mul(sub(O,W),div(eta,R(2)));
   if(cmp(D[0],sub(raw,err))<0||cmp(D[1],add(raw,err))>0||cmp(D[1],H)>=0)throw Error("far weighted leakage");
   if(cmp(D[0],raw)>0)farLeakPos++;else if(cmp(D[1],raw)<0)farLeakNeg++;else farNoLeak++;
   if(cmp(W,Z)>0&&cmp(W,O)<0)mixedFar++
 }
 }
 return {d,t:str(t),a:str(a),sites:S.length,centers:n,Delta,M,actualOverlap:Math.max(...F.map(x=>x.active.length)),blocks:blocks.length,colors:cols.length,conflictMax,codePairs,orthConf,positiveCodes,negativeCodes,directWalsh,hadamardDimension:(d+1)*hadamard.reduce((x,y)=>x+y-1,0)+1,rawDimension:(d+1)*blocks.length+1,eta:str(eta),tau:str(tau),yes,no,ties,nearShared,nearDisjoint,farLeakPos,farLeakNeg,farNoLeak,mixedFar,inj,nonadjPairs,normChecks:F.length,metricChecks,minRatioFloor9:String(minRatio[0]*1000000000n/minRatio[1]),maxRatioCeil9:String((maxRatio[0]*1000000000n+maxRatio[1]-1n)/maxRatio[1])}
}
const banks=[];for(const d of [3,4])for(const t of [R(1,4),R(1,8),R(1,16)])banks.push(bank(d,t));
const out={banks};
if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
