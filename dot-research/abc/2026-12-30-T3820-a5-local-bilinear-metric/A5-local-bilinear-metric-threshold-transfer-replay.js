"use strict";
// General local-bilinear exact threshold conversion: Euclidean and actual hyperboloid metric stocks.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(sub(a,b)),Z=R(0),O=R(1),H=R(1,2),str=a=>a.map(String).join("/");
const sq=a=>mul(a,a),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),diff=(a,b)=>a.map((x,i)=>sub(x,b[i])),sum=a=>a.reduce(add,Z),scalar=(a,s)=>a.map(x=>mul(x,s)),vadd=(a,b)=>a.map((x,i)=>add(x,b[i]));
const sqrtFloor=n=>{if(n<0n)throw Error("neg sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}};
const SCALE=1n<<100n;
function sqrtBounds(a){if(sg(a)<0)throw Error("neg radicand");const l=sqrtFloor(a[0]),d=sqrtFloor(a[1]);if(l*l===a[0]&&d*d===a[1]){const f=R(l,d);return[f,f]}const n=sqrtFloor(a[0]*SCALE*SCALE/a[1]);return[R(n,SCALE),R(n+1n,SCALE)]}
const plusI=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],timesI=(a,b)=>sg(b)>=0?[mul(a[0],b),mul(a[1],b)]:[mul(a[1],b),mul(a[0],b)];
function hyper(u){let p=dot(u,u),den=sub(O,p);if(sg(den)<=0)throw Error("hyper chart");return[div(add(O,p),den),...u.map(x=>div(mul(R(2),x),den))]}
const lor=(a,b)=>sub(mul(a[0],b[0]),dot(a.slice(1),b.slice(1)));
function boost(p,c){const cv=c.slice(1),pv=p.slice(1),t=lor(p,c),s=sub(div(dot(cv,pv),add(c[0],O)),p[0]),v=vadd(pv,scalar(cv,s));if(cmp(sub(sq(t),dot(v,v)),O))throw Error("boost not Lorentz");return {t,v}}
function grid(vals,d){let A=[[]];for(let j=0;j<d;j++)A=A.flatMap(p=>vals.map(x=>[...p,x]));return A}
function prime(q){if(q<2)return false;for(let i=2;i*i<=q;i++)if(q%i===0)return false;return true}
function bank(kind,d){let S=[],metric,threshold,patch,sepCompare,adjThreshold,scale2,privateScale2,h=null,local,metricScale;
 if(kind==="E"){const delta=R(1,2),r=div(delta,R(3));S=d===2?grid([-3,-2,-1,0,1,2,3].map(x=>R(x,8)),d):grid([-1,0,1].map(x=>R(x,8)),d).flatMap(p=>[p,[add(p[0],R(3,4)),...p.slice(1)]]);metric=(a,b)=>dot(diff(a,b),diff(a,b));threshold=sq(delta);patch=sq(r);sepCompare=v=>cmp(v,div(patch,R(4)));adjThreshold=mul(threshold,R(25,9));scale2=O;privateScale2=O;metricScale=patch;local=(p,c)=>{const v=diff(p,c);return{u:dot(scalar(v,div(O,delta)),scalar(v,div(O,delta))),v:scalar(v,div(O,delta)),pv:scalar(v,div(O,r))}}}
 else{const ur=R(1,12),cr=div(add(O,sq(ur)),sub(O,sq(ur)));threshold=sub(mul(R(4),mul(sq(cr),cr)),mul(R(3),cr));patch=cr;sepCompare=v=>cmp(sq(v),div(add(O,cr),R(2)));adjThreshold=add(sub(mul(R(16),mul(sq(sq(cr)),cr)),mul(R(20),mul(sq(cr),cr))),mul(R(5),cr));h=sub(threshold,O);scale2=h;privateScale2=sub(sq(cr),O);metricScale=sub(cr,O);metric=lor;
 S=d===2?grid([-3,-2,-1,0,1,2,3].map(x=>R(x,20)),d).map(hyper):grid([-1,1].map(x=>R(x,20)),d).flatMap(p=>[-1,1].map(s=>hyper([add(p[0],R(s,5)),...p.slice(1)])));
 const ud=div(add(mul(R(3),ur),mul(sq(ur),ur)),add(O,mul(R(3),sq(ur))));for(let axis=0;axis<d;axis++)for(const s of [-1,1]){let v=Array(d).fill(Z);v[axis]=mul(R(s),ud);S.push(hyper(v));let f=Array(d).fill(Z);f[axis]=R(s,2);S.push(hyper(f))}
 local=(p,c)=>{const {t,v}=boost(p,c);return{u:div(sub(t,O),h),v,pv:v}}
 }
 if(kind==="H")S.push(hyper(Array(d).fill(Z)));const seen=new Set();S=S.filter(x=>{const k=x.map(str).join(";");if(seen.has(k))return false;seen.add(k);return true});
 const C=[];for(const x of S)if(C.every(c=>sepCompare(metric(x,c))>=0))C.push(x);
 const N=C.length,nb=Array.from({length:N},()=>[]),edgeList=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(cmp(metric(C[i],C[j]),adjThreshold)<=0){nb[i].push(j);nb[j].push(i);edgeList.push([i,j])}
 const Delta=Math.max(...nb.map(a=>a.length)),M=Delta+1,CB=kind==="E"?32:100,eta=R(1,40*CB*M),beta=div(eta,R(4)),b0=sub(H,eta),tau=div(eta,R(2*M));
 const blocks=edgeList.map(owner=>({owner,typ:"edge"})),B=Array.from({length:N},()=>[]);blocks.forEach((e,k)=>e.owner.forEach(i=>B[i].push(k)));const priv=[];for(let i=0;i<N;i++){priv[i]=blocks.length;B[i].push(blocks.length);blocks.push({owner:[i],typ:"priv"})}
 const adj=(i,j)=>i===j||nb[i].includes(j),conf=blocks.map(()=>new Set());for(let i=0;i<N;i++)for(const j of [i,...nb[i]])for(const u of B[i])for(const v of B[j])if(u!==v){conf[u].add(v);conf[v].add(u)}
 const colors=[],col=[],ord=[];for(let i=0;i<blocks.length;i++){const used=new Set([...conf[i]].filter(j=>j<i).map(j=>col[j]));let c=0;while(used.has(c))c++;if(!colors[c])colors[c]=[];col[i]=c;ord[i]=colors[c].length;colors[c].push(i)}
 const qmin=Number((tau[1]+tau[0]-1n)/tau[0]),fields=colors.map(a=>{let q=Math.max(qmin,a.length,2);while(!prime(q))q++;return q}),signs=blocks.map((_,i)=>i%3===0?-1:1);
 const codeDot=(i,j)=>i===j?O:col[i]!==col[j]?Z:R(signs[i]*signs[j],fields[col[i]]);
 let codePairs=0,orth=0,rootTests=0;for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++){let g=codeDot(i,j);if(conf[i].has(j)){if(sg(g))throw Error("conflict");orth++}if(cmp(sg(g)<0?neg(g):g,tau)>0)throw Error("coherence");codePairs++}
 for(let c=0;c<colors.length;c++)if(colors[c].length>1){const q=fields[c],i=0,j=colors[c].length-1,x=((-(i+j)%q)+q)%q;if((i*x+i*i)%q!==(j*x+j*j)%q||i===j||j>=q)throw Error("affine root");rootTests++}
 const feature=(p,c,left)=>{let k=local(p,c);if(left)return{head:[O,k.u],tail:k.v};if(kind==="E")return{head:[add(O,div(sub(O,k.u),R(4))),R(-1,4)],tail:scalar(k.v,H)};
 return{head:[add(O,div(sub(O,k.u),R(4))),neg(div(add(O,mul(h,k.u)),R(4)))],tail:scalar(k.v,R(1,4))}}
 const nd=(a,b)=>add(dot(a.head,b.head),div(dot(a.tail,b.tail),scale2));
 const factorTest=(x,y,i,j)=>{const A=feature(x,C[i],true),B=feature(y,C[i],false),want=add(O,div(kind==="E"?div(sub(threshold,metric(x,y)),threshold):div(sub(threshold,metric(x,y)),h),R(4)));if(cmp(nd(A,B),want))throw Error("bilinear factor");if(cmp(nd(A,A),R(CB))>0||cmp(nd(B,B),R(CB))>0)throw Error("local norm")};
 const F=[];let localNorm=0;
 for(const x of S){const raw=C.map(c=>{const u=sub(patch,metric(x,c));return sg(u)>0?sq(u):Z}),den=sum(raw),w=raw.map(u=>div(u,den)),active=w.map((u,i)=>sg(u)>0?i:-1).filter(i=>i>=0);if(!active.length||active.some(i=>active.some(j=>!adj(i,j))))throw Error("active support");
 let loc=Z,terms=[];for(let b=0;b<edgeList.length;b++){let [i,j]=edgeList[b];if(!sg(w[i])&&!sg(w[j]))continue;let head=[Z,Z],tail=Array(d).fill(Z);for(const [k,isLeft] of [[i,true],[j,false]])if(sg(w[k])){let a=feature(x,C[i],isLeft);if(cmp(nd(a,a),R(CB))>0)throw Error("edge norm");localNorm++;head=vadd(head,scalar(a.head,w[k]));tail=vadd(tail,scalar(a.tail,w[k]))}let val={head,tail};loc=add(loc,mul(eta,nd(val,val)));terms.push({b,head,tail,scale:scale2,s2:eta})}
 const w2=sum(w.map(sq)),c2=div(sub(sub(O,b0),loc),w2);if(sg(c2)<=0||cmp(add(mul(R(CB*Delta),eta),c2),R(M))>0)throw Error("completion");
 for(const i of active){const v=local(x,C[i]).pv,ha=[R(2),Z],norm=add(R(4),div(dot(v,v),privateScale2));if(cmp(norm,R(5))>0)throw Error("private norm");terms.push({b:priv[i],head:ha,tail:v,scale:privateScale2,s2:div(mul(sq(w[i]),c2),norm)})}
 const byColor=new Map();for(const t of terms){const k=col[t.b];if(byColor.has(k))throw Error("norm supports not distinct");byColor.set(k,t)}
 if(cmp(add(b0,add(loc,mul(w2,c2))),O))throw Error("norm");F.push({x,w,active,terms,byColor,c2})
 }
 let near=0,far=0,ties=0,factorChecks=0,metricChecks=0,mixedFar=0,leakPos=0,leakNeg=0,privateNear=0;
 for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){let X=F[i],Y=F[j],m=metric(X.x,Y.x),side=cmp(threshold,m),vd=add(eta,mul(beta,kind==="E"?div(sub(threshold,m),threshold):div(sub(threshold,m),h))),W=Z,same=Z,I=[b0,b0];
 for(const u of X.active)for(const v of Y.active){const ww=mul(X.w[u],Y.w[v]);if(u===v)same=add(same,ww);else if(adj(u,v)){W=add(W,ww);if(u<v)factorTest(X.x,Y.x,u,v);else factorTest(Y.x,X.x,v,u);factorChecks++}}
 for(const u of X.terms){const v=Y.byColor.get(col[u.b]);if(!v)continue;let g=codeDot(u.b,v.b);if(!sg(g))continue;const s=mul(u.s2,v.s2),z=div(s,mul(u.scale,v.scale));let term=plusI(timesI(sqrtBounds(s),dot(u.head,v.head)),timesI(sqrtBounds(z),dot(u.tail,v.tail)));I=plusI(I,timesI(term,g))}
 if(side>0){near++;if(sg(same))privateNear++;if(cmp(I[0],H)<=0)throw Error("true")}
 else if(!side){ties++;if(sg(same)||cmp(W,O)||cmp(I[0],H)||cmp(I[1],H))throw Error("tie")}
 else{far++;if(sg(same))throw Error("far shared");const raw=add(b0,mul(W,vd)),err=mul(sub(O,W),div(eta,R(2)));if(cmp(I[0],sub(raw,err))<0||cmp(I[1],add(raw,err))>0||cmp(I[1],H)>=0)throw Error("far leakage");if(cmp(I[0],raw)>0)leakPos++;if(cmp(I[1],raw)<0)leakNeg++;if(sg(W)&&cmp(W,O)<0)mixedFar++}
 let ratio=div(kind==="E"?m:sub(m,O),metricScale),clip=cmp(ratio,O)>0?O:ratio;let im=mul(R(2),sub(O,I[1]));if(cmp(im,mul(R(1,1000),clip))<0)throw Error("metric lower");metricChecks++;
 }
 return{kind,d,sites:S.length,centers:N,Delta,blocks:blocks.length,colors:colors.length,codePairs,orth,rootTests,localNorm,factorChecks,near,far,ties,privateNear,mixedFar,leakPos,leakNeg,metricChecks,normChecks:F.length}
}
const out={banks:[bank("E",2),bank("E",3),bank("H",2),bank("H",3)]};if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
