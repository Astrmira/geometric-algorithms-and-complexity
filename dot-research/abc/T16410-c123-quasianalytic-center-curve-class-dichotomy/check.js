// True unit-cylinder banks with distinct vertical nodes; exact direct ball power at alpha_max,
// plus normalized interval proof for every smaller positive alpha (allows supertiny bump heights).
"use strict";
const B=2048n,S=1n<<B;
let assertions=0,banks=0,queries=0,labels=0,signs=0,inside=0,outside=0,sphericalSigns=0;
function ok(x){assertions++;if(!x)throw new Error("assertion "+assertions);}
function floor(a,b){if(b<=0n)throw new Error("bad denominator");let q=a/b;return a<0n&&a%b!==0n?q-1n:q;}
function ceil(a,b){return -floor(-a,b);}
const I=x=>[BigInt(x)*S,BigInt(x)*S], D=e=>{const x=1n<<(B-BigInt(e));return [x,x];};
const min=a=>a.reduce((p,q)=>p<q?p:q),max=a=>a.reduce((p,q)=>p>q?p:q);
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], neg=a=>[-a[1],-a[0]],minus=(a,b)=>plus(a,neg(b));
function mul(a,b){const v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return [floor(min(v),S),ceil(max(v),S)];}
function div(a,b){if(b[0]<=0n)throw new Error("nonpositive interval divide");const l=[],h=[];for(let u of a)for(let v of b){l.push(floor(u*S,v));h.push(ceil(u*S,v));}return [min(l),max(h)];}
function sqrtInt(n){if(n<0n)throw new Error("negative root");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function sqrt(a){if(a[0]<0n)throw new Error("negative interval root");let lo=sqrtInt(a[0]*S),hi=sqrtInt(a[1]*S);if(hi*hi<a[1]*S)hi++;return [lo,hi];}
const sq=x=>mul(x,x),rat=(a,b)=>div(I(a),I(b)),sum=(...a)=>a.reduce(plus,I(0));

let robustAlphaSigns=0,supportChecks=0,allSupports=[],nodeCount=0;
function readBase(s,d,b){let a=0n;for(let j=d-1;j>=0;j--)a=a*b+BigInt((s>>j)&1);return a;}
for(let d=1;d<=4;d++){
 const n=1<<d,e=32+18*d,Bx=1n<<BigInt(e),aa=d*e+30+18*d,alpha=D(aa),beta=D(8);
 const U=[],V=[],A=[];
 const v0=mul(I(5),D(d+6)),left=D(d+4),right=D(d+3),delta=D(18+10*d),rho=D(21+10*d);
 for(let s=0;s<n;s++){A.push(readBase(s,d,Bx));U.push(mul(alpha,I(A[s])));}
 for(let t=0;t<n;t++){let z=v0;for(let j=1;j<=d;j++)if((t>>(d-j))&1)z=plus(z,D(d+6+8*j));V.push(z);}
 const Q=[],P=[];banks++;
 for(let s=0;s<n;s++)for(let t=0;t<n;t++){
   const u=U[s],v=plus(V[t],mul(I(s),delta)),Z=sqrt(minus(I(1),sq(v)));
   let unit=plus(sq(v),sq(Z));ok(unit[0]<=S&&unit[1]>=S);
   const common=minus(sum(sq(u),sq(v),sq(minus(Z,I(1)))),I(1));ok(common[1]<0n);
   let L=minus(v,rho),H=plus(v,rho);
   ok(L[0]>left[1]&&H[1]<right[0]);allSupports.push([L[0],H[1]]);supportChecks++;nodeCount++;
   Q.push({s,t,u,v,Z});
 }
 for(let i=0;i<=d;i++)for(let a=0;a<n;a+=1<<i)for(let w=0;w<n;w+=1<<(d-i)){
   const u0=U[a],v0=V[w],Z0=sqrt(minus(I(1),sq(v0))),gv=neg(div(v0,Z0)),L=minus(Z0,mul(v0,gv));
   ok(L[0]>0n);
   const theta=D(aa-i*e+4),h=D(d+6+8*i),m=minus(I(1),mul(beta,sq(h))),z=div(sq(theta),mul(I(2),L));
   ok(z[0]>0n);
   const t2=sq(theta),ts=[0n,t2[1]];
   const sqTerm=div(mul(ts,plus(I(1),sq(gv))),mul(I(4),sq(L)));
   P.push({a,w,i,x:plus(u0,mul(theta,m)),y:neg(mul(z,gv)),z,m,L,Z0,gv,v0,sqTerm});
 }
 queries+=Q.length;labels+=P.length;
 for(const p of P)for(const q of Q){
    const direct=minus(sum(sq(minus(q.u,p.x)),sq(p.y),sq(p.z)),mul(I(2),plus(mul(p.y,q.v),mul(p.z,q.Z))));
    let hit=q.s>=p.a&&q.s<p.a+(1<<p.i)&&q.t>=p.w&&q.t<p.w+(1<<(d-p.i));
    ok(hit?direct[1]<0n:direct[0]>0n);signs++;if(hit)inside++;else outside++;
    // Exact normalized formula where alpha disappears except nonnegative theta^2 in [0,theta_max^2].
    const xx=div(I(16n*(A[q.s]-A[p.a])),I(Bx**BigInt(p.i)));
    const defect=minus(plus(p.Z0,mul(p.gv,minus(q.v,p.v0))),q.Z);
    const bound=sum(minus(sq(minus(p.m,xx)),I(1)),p.sqTerm,div(defect,p.L));
    ok(hit?bound[1]<0n:bound[0]>0n);robustAlphaSigns++;
 }
}
allSupports.sort((a,b)=>a[0]<b[0]?-1:1);
for(let i=1;i<allSupports.length;i++){ok(allSupports[i][0]>allSupports[i-1][1]);supportChecks++;}
console.log(JSON.stringify({assertions,banks,queries,labels,signs,inside,outside,robustAlphaSigns,supportChecks,nodeCount,intervalPrecisionBits:Number(B)}));
