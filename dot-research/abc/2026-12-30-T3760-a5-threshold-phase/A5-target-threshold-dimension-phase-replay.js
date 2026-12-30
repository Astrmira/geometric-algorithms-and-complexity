"use strict";
// Exact simplex-baseline controls at target threshold zero, negative, and small positive.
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
 const C=[];for(const x of S){if(cmp(dot(x,x),O)!==0)throw Error("nonunit");if(C.every(c=>cmp(dist(x,c),sep2)>=0))C.push(x)}
 const N=C.length,nb=Array.from({length:N},()=>[]),edges=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(cmp(dist(C[i],C[j]),adj2)<=0){nb[i].push(j);nb[j].push(i);edges.push([i,j])}
 const D=Math.max(...nb.map(a=>a.length));if(nb.some(a=>!a.length))throw Error("isolated");
 const lambda=R(1,8),off=div(lambda,R(N-1)),factor=mul(off,R(N));
 const thresholds=[R(0),neg(div(off,R(2))),R(1,10*N),R(1,8)];
 const out=[];
 for(const b of thresholds){const g=sg(b)>0?b:Z,eta=add(sub(b,g),off),beta=div(eta,R(4)),v0=sub(eta,mul(beta,a)),vn=add(v0,beta);
 if(sg(eta)<=0||sg(v0)<=0)throw Error("negative block");
 const F=[];
 for(const x of S){let w=C.map(c=>{let u=sub(r2,dist(x,c));return sg(u)>0?sq(u):Z}),den=sum(w);w=w.map(v=>div(v,den));const active=w.map((v,i)=>sg(v)>0?i:-1).filter(i=>i>=0);
 if(active.some(i=>active.some(j=>i!==j&&!nb[i].includes(j))))throw Error("active not clique");
 let ec=edges.map(([i,j])=>add(w[i],w[j])),loc=mul(vn,sum(ec.map(sq))),w2=sum(w.map(sq)),simp=sub(mul(factor,w2),off),c2=div(sub(sub(sub(O,g),simp),loc),w2);
 if(sg(c2)<=0||sg(simp)<0||cmp(add(add(g,simp),add(loc,mul(c2,w2))),O))throw Error("norm");
 const U=active.map(i=>{const diff=x.map((v,k)=>sub(v,C[i][k]));return {i,diff,den:add(r2,dot(diff,diff))}});
 F.push({x,w,active,ec,c2,U})
 }
 let near=0,far=0,ties=0,sharedNear=0,metricChecks=0,nearDisjoint=0,farMixed=0,minRatio=null,maxRatio=null;
 for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const X=F[i],Y=F[j],xy=dot(X.x,Y.x),side=cmp(xy,a),same=dot(X.w,Y.w),ec=dot(X.ec,Y.ec),base=add(g,sub(mul(factor,same),off)),vd=add(v0,mul(beta,xy));let actual=add(base,mul(ec,vd)),I=[actual,actual];
 for(const u of X.U)for(const v of Y.U)if(u.i===v.i){const z=div(mul(X.c2,Y.c2),mul(u.den,v.den)),num=add(r2,dot(u.diff,v.diff));if(sg(num)<=0)throw Error("private dot not positive");I=plusI(I,timesI(sqrtBounds(z),mul(mul(X.w[u.i],Y.w[u.i]),num)))}
 if(side>0){near++;if(sg(same))sharedNear++;else nearDisjoint++;if(cmp(I[0],b)<=0)throw Error("near threshold")}
 else if(!side){ties++;if(sg(same)||cmp(ec,O)||cmp(I[0],b)||cmp(I[1],b))throw Error("tie")}
 else{far++;if(sg(same)||cmp(I[1],b)>=0)throw Error("far threshold");if(sg(ec)>0&&cmp(ec,O)<0)farMixed++}
 const k=div(dist(X.x,Y.x),r2),clip=cmp(k,O)>0?O:k,lo=mul(R(2),sub(O,I[1])),hi=mul(R(2),sub(O,I[0]));
 if(cmp(lo,mul(R(7,1024),clip))<0)throw Error("clip bound");let lr=div(lo,clip),hr=div(hi,clip);if(!minRatio||cmp(lr,minRatio)<0)minRatio=lr;if(!maxRatio||cmp(hr,maxRatio)>0)maxRatio=hr;metricChecks++;
 }
 out.push({b:str(b),eta:str(eta),near,far,ties,sharedNear,nearDisjoint,farMixed,metricChecks,normChecks:F.length,minRatioFloor9:String(minRatio[0]*1000000000n/minRatio[1]),maxRatioCeil9:String((maxRatio[0]*1000000000n+maxRatio[1]-1n)/maxRatio[1])})
 }
 return {d,t:str(t),sites:S.length,centers:N,degree:D,edges:edges.length,dimension:1+N-1+(N+edges.length)*(d+1),out}
}
const banks=[];for(const d of [3,4])for(const t of [R(1,4),R(1,8)])banks.push(bank(d,t));
const out={banks};if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
