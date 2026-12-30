"use strict";
// Exact monotone zonal kernel from integrated squared/fourth-power higher-dimensional harmonics.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(sub(a,b)),Z=R(0),O=R(1),H=R(1,2),str=a=>a.map(String).join("/");
const sq=a=>mul(a,a),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scalar=(p,c)=>p.map(v=>mul(v,c)),psub=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>sub(a[i]??Z,b[i]??Z)),padd=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]??Z,b[i]??Z));
function prod(a,b){const p=Array(a.length+b.length-1).fill(Z);for(let i=0;i<a.length;i++)if(sg(a[i]))for(let j=0;j<b.length;j++)if(sg(b[j]))p[i+j]=add(p[i+j],mul(a[i],b[j]));return p}
function basis(d,k){const B=[[O],[Z,O]];const m=d-2;for(let j=1;j<k;j++)B.push(scalar(psub(scalar([Z,...B[j]],R(2*j+m)),scalar(B[j-1],R(j))),R(1,j+m)));return B}
const ev=(p,t)=>p.reduceRight((s,x)=>add(x,mul(t,s)),Z);
function expand(p,B){let r=p.slice(),c=Array(p.length).fill(Z);for(let j=p.length-1;j>=0;j--){if(!sg(r[j]))continue;c[j]=div(r[j],B[j][j]);for(let i=0;i<=j;i++)r[i]=sub(r[i],mul(c[j],B[j][i]));if(sg(r[j]))throw Error("expansion arithmetic")}if(r.some(sg))throw Error("expansion residual");return c}
function stereo(d,p,q){let t=R(p,q),s=sq(t),den=add(O,s);return[div(sub(O,s),den),div(mul(R(2),t),den),...Array(d-2).fill(Z)]}
const fact=n=>{let x=1n;for(let i=2n;i<=BigInt(n);i++)x*=i;return x},bin=(n,j)=>j<0||j>n?0n:fact(n)/(fact(j)*fact(n-j));
function bank(d,n){const even=d+2+(d%2),zn=basis(even,n)[n],zh=prod(zn,zn),P=prod([O,O],prod(zh,zh));
 const pd=basis(d+2,P.length-1),pc=expand(P,pd);if(pc.some(x=>sg(x)<0))throw Error("derivative not PSD");
 const integral=[Z,...P.map((v,i)=>div(v,R(i+1)))],m=ev(integral,R(-1));integral[0]=neg(m);const den=ev(integral,O);if(sg(den)<=0)throw Error("zero integral");const G=scalar(integral,div(O,den));
 const Bd=basis(d,G.length-1),gc=expand(G,Bd);if(gc.some(v=>sg(v)<0)||cmp(gc.reduce(add,Z),O))throw Error("kernel not PSD");
 let t=1,a=null,g=null;for(;t<=Math.floor(n/2);t++){let x=stereo(d,t,n);a=x[0];g=ev(G,a);if(cmp(g,H)<0)break}if(t>Math.floor(n/2)||cmp(a,H)<=0)throw Error("threshold search");
 const c=div(sub(H,g),sub(O,g)),K=scalar(G,sub(O,c));K[0]=add(K[0],c);if(cmp(ev(K,a),H)||cmp(ev(K,O),O))throw Error("blend");
 const S=[stereo(d,0,1),stereo(d,t,n),stereo(d,-t,n),stereo(d,t-1,n),stereo(d,t+1,n),stereo(d,2*t,n),stereo(d,-2*t,n),stereo(d,1,1),stereo(d,-1,1)];
 for(let j=2;j<d;j++)for(const s of [-1,1]){let x=Array(d).fill(Z);x[j]=R(s);S.push(x)}
 let C=S.map(x=>S.map(y=>dot(x,y))),V=C.map(r=>r.map(t=>ev(K,t))),near=0,far=0,ties=0,rankChecks=0,rankTies=0;
 for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++){if(cmp(C[i][j],a)!==cmp(V[i][j],H))throw Error("threshold");const b=cmp(C[i][j],a);if(b>0)near++;else if(b<0)far++;else ties++}
 for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)for(let k=j+1;k<S.length;k++){const s=cmp(C[i][j],C[i][k]);if(s!==cmp(V[i][j],V[i][k]))throw Error("ordinal");rankChecks++;if(!s)rankTies++}
 const nz=gc.map((v,j)=>sg(v)>0?j:-1).filter(j=>j>=0);if(sg(gc[0])===0)nz.unshift(0);let dim=0n;for(let l of nz)dim+=bin(l+d-1,d-1)-bin(l+d-3,d-1);
 return{d,n,higherDimension:even,degree:K.length-1,threshold:str(a),stereoT:t,integratedAtThresholdFloor12:String(g[0]*10n**12n/g[1]),constantBlendFloor12:String(c[0]*10n**12n/c[1]),derivativePositiveCoeffs:pc.filter(v=>sg(v)>0).length,kernelPositiveCoeffs:nz.length,dim:String(dim),sites:S.length,near,far,ties,rankChecks,rankTies}
}
const out={banks:[]};for(const d of [2,3,4,5])for(const n of [13,23,37])out.banks.push(bank(d,n));if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
