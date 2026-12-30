"use strict";
// Exact rational thick-shell directed hyperbolic transfer control.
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
function bank(d,t,umin,umax){
 const dirs=sample(d,t),p=[O,...Array(d-1).fill(Z)],y=stereo([t,...Array(d-2).fill(Z)]),a=dot(p,y),sites=[],seen=new Set();
 const coth=u=>div(add(O,sq(u)),mul(R(2),u));
 function keep(x,u){const k=x.map(str).join(";")+";"+str(u);if(seen.has(k))return;seen.add(k);if(cmp(u,umin)<0||cmp(u,umax)>0)throw Error("u outside");const den=add(O,sq(u)),q=div(sq(u),den),z=x.map(v=>mul(v,div(u,den)));sites.push({x,u,q,z})}
 const us=[umin,div(add(umin,umax),R(2)),umax];dirs.forEach((x,i)=>keep(x,us[i%3]));
 for(const u of us){keep(p,u);keep(y,u)}
 for(const uj of [umin,umax]){const ui=div(a,coth(uj));keep(p,ui);keep(y,uj)}
 const S=sites.map(v=>v.x),deltaMin2=mul(R(2),sub(O,mul(umax,coth(umin)))),deltaMax2=mul(R(2),sub(O,mul(umin,coth(umax)))),r2=div(deltaMin2,R(9)),sep2=div(r2,R(4));
 if(sg(deltaMin2)<=0)throw Error("band too wide");let Rbig=1;while(cmp(mul(R(Rbig*Rbig),r2),deltaMax2)<0)Rbig++;const adj2=mul(R((Rbig+2)**2),r2);
 const C=[];for(const x of S){if(cmp(dot(x,x),O)!==0)throw Error("not unit");if(C.every(c=>cmp(dist(x,c),sep2)>=0))C.push(x)}
 const n=C.length,nb=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(cmp(dist(C[i],C[j]),adj2)<=0){nb[i].push(j);nb[j].push(i)}
 const Delta=Math.max(...nb.map(v=>v.length)),M=Delta+1;if(!Delta||nb.some(v=>!v.length))throw Error("isolated patch");
 const eta=R(1,8*Delta),beta=div(eta,R(4)),b0=sub(H,eta),v0=eta,tau=div(eta,R(2*M));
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
 for(const site of sites){const {x,u,q,z}=site,vNorm=add(eta,mul(beta,dot(z,z))),norm2=add(O,mul(beta,q));const raw=C.map(c=>{let s=sub(r2,dist(x,c));return sg(s)>0?s:Z}),den=sum(raw),weights=raw.map(w=>div(w,den)),active=weights.map((w,i)=>sg(w)>0?i:-1).filter(i=>i>=0);
 if(!active.length||active.length>M||active.some(i=>active.some(j=>!adj(i,j))))throw Error("active clique");
 let loc=Z,terms=[];for(let b=0;b<blocks.length;b++)if(blocks[b].typ==="edge"){const [i,j]=blocks[b].owner,coeff=add(weights[i],weights[j]);if(sg(coeff)){terms.push({b,coeff});loc=add(loc,mul(sq(coeff),vNorm))}}
 const w2=sum(weights.map(sq)),c2=div(sub(sub(norm2,b0),loc),w2);if(sg(c2)<=0||cmp(add(mul(R(Delta),vNorm),c2),R(M))>0)throw Error("completion");
 for(const i of active)terms.push({b:privateId[i],coeff:weights[i]});
 for(let i=0;i<terms.length;i++)for(let j=i+1;j<terms.length;j++)if(sg(codeDot(terms[i].b,terms[j].b)))throw Error("norm supports not orthogonal");
 if(cmp(add(b0,add(loc,mul(c2,w2))),norm2)!==0)throw Error("not unit");
 F.push({x,u,q,z,norm2,weights,active,c2,terms})
 }
 let yes=0,no=0,ties=0,bothNear=0,bothFar=0,asym=0,tieNear=0,tieFar=0,doubleTie=0,nearShared=0,farLeakPos=0,farLeakNeg=0,farNoLeak=0,mixedFar=0,inj=0,sameDirection=0,nonadjPairs=0;
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const X=F[i],Y=F[j],zz=dot(X.z,Y.z),sideI=cmp(zz,div(X.q,R(2))),sideJ=cmp(zz,div(Y.q,R(2))),vd=add(v0,mul(beta,zz)),thresholdI=div(X.norm2,R(2)),thresholdJ=div(Y.norm2,R(2));let D=[b0,b0],W=Z,same=Z;
 // Cross-check true H comparison independently via directional tanh/coth threshold.
 const xy=dot(X.x,Y.x);if(sideI!==cmp(xy,mul(X.u,coth(Y.u)))||sideJ!==cmp(xy,mul(Y.u,coth(X.u))))throw Error("H threshold direction");
 for(const u of X.active)for(const v of Y.active){const ww=mul(X.weights[u],Y.weights[v]);if(u===v)same=add(same,ww);else if(adj(u,v))W=add(W,ww);else nonadjPairs++}
 const types=[sqrtBounds(mul(v0,Y.c2)),sqrtBounds(mul(v0,X.c2)),sqrtBounds(mul(X.c2,Y.c2))];
 for(const u of X.terms)for(const v of Y.terms){const g=codeDot(u.b,v.b);if(!sg(g))continue;let k=mul(g,mul(u.coeff,v.coeff));const A=blocks[u.b].typ,Bv=blocks[v.b].typ;let term=A==="edge"?(Bv==="edge"?[vd,vd]:types[0]):(Bv==="edge"?types[1]:types[2]);D=plusI(D,timesI(term,k))}
 for(const [s,thr] of [[sideI,thresholdI],[sideJ,thresholdJ]]){if(s>0){yes++;if(cmp(D[0],thr)<=0)throw Error("directed true")}else if(s<0){no++;if(cmp(D[1],thr)>=0)throw Error("directed miss")}else{ties++;if(cmp(D[0],thr)||cmp(D[1],thr))throw Error("directed tie")}}
 if(sideI>0&&sideJ>0)bothNear++;else if(sideI<0&&sideJ<0)bothFar++;else if(sideI*sideJ<0)asym++;else if(!sideI&&!sideJ)doubleTie++;else if(sideI>0||sideJ>0)tieNear++;else tieFar++;
 if(sg(same)){nearShared++;if(sideI<=0||sideJ<=0)throw Error("same patch not mutual true")}
 if(sideI>=0||sideJ>=0){if(cmp(add(W,same),O)!==0)throw Error("success/tie disjoint patch pair");}
 if(!sg(same)){const raw=add(b0,mul(W,vd)),err=mul(sub(O,W),div(eta,R(2)));
   if(cmp(D[0],sub(raw,err))<0||cmp(D[1],add(raw,err))>0)throw Error("weighted leakage");
   if(cmp(D[0],raw)>0)farLeakPos++;else if(cmp(D[1],raw)<0)farLeakNeg++;else farNoLeak++;
   if(cmp(W,Z)>0&&cmp(W,O)<0)mixedFar++
 }
 if(cmp(xy,O)===0)sameDirection++;if(cmp(X.norm2,Y.norm2)===0&&cmp(D[1],X.norm2)>=0)throw Error("injectivity");inj++;
 }
 return {d,t:str(t),a:str(a),umin:str(umin),umax:str(umax),deltaMin2:str(deltaMin2),deltaMax2:str(deltaMax2),sites:S.length,centers:n,Delta,M,actualOverlap:Math.max(...F.map(x=>x.active.length)),blocks:blocks.length,colors:cols.length,conflictMax,codePairs,orthConf,positiveCodes,negativeCodes,directWalsh,hadamardDimension:(d+1)*hadamard.reduce((x,y)=>x+y-1,0)+1,rawDimension:(d+1)*blocks.length+1,eta:str(eta),tau:str(tau),yes,no,ties,bothNear,bothFar,asym,tieNear,tieFar,doubleTie,nearShared,farLeakPos,farLeakNeg,farNoLeak,mixedFar,inj,sameDirection,nonadjPairs,normChecks:F.length}
}
const banks=[];for(const d of [3,4])for(const [t,u,v] of [[R(1,4),R(3,4),R(7,8)],[R(1,10),R(31,32),R(63,64)],[R(1,20),R(127,128),R(255,256)]])banks.push(bank(d,t,u,v));
const out={banks};
if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
