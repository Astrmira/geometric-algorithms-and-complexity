
function construct(){
const B=[[9909,3215,-4493],[-2198,16329,-2733],[-14197,-14366,436],[14258,8812,6047],[-5029,23841,-18189],[1841,6733,-61],[33222,-3669,33483],[-2952,6437,-1310]],S=10000;
const P=[...B.map(p=>[p[0],p[1],p[2]+S]),...B.map(p=>[p[0],p[1],p[2]-S])].map(p=>p.map(BigInt)),n=P.length,all=1<<n;
const abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),sub=(a,b)=>a.map((x,j)=>x-b[j]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],N=P.map(p=>dot(p,p));
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out},pc=new Uint8Array(all);for(let m=1;m<all;m++)pc[m]=pc[m>>1]+(m&1);
let balls={},signedD=new Map(),nonzero4=0;
for(let [I,m] of comb(4)){
 const o=P[I[0]],u=sub(P[I[1]],o),v=sub(P[I[2]],o),w=sub(P[I[3]],o),cols=[cross(v,w),cross(w,u),cross(u,v)],d0=dot(u,cols[0]);signedD.set(m,d0);if(!d0)continue;nonzero4++;
 const D=abs(d0),s=D/d0;
 function interp(L){let A=[0,1,2].map(k=>s*cols.reduce((t,c,j)=>t+(L[j+1]-L[0])*c[k],0n)),c=D*L[0]-dot(A,o);return [A,c]}
 let [a,c]=interp(I.map(i=>N[i])),raw=P.map((p,i)=>dot(a,p)+c-D*N[i]),inside=0,ties=0;
 for(let i=0;i<n;i++){if(raw[i]>0n)inside|=1<<i;else if(raw[i]===0n)ties|=1<<i}
 if(ties!==m)throw Error("extra sphere contact");
 if(pc[inside]>3)continue;
 for(let t=m;;t=(t-1)&m){
  let mask=inside|t;if(pc[mask]===3&&!(mask in balls)){
   let [l,h]=interp(I.map(i=>t&(1<<i)?1n:-1n)),K=1n+P.reduce((z,p)=>abs(dot(l,p)+h)>z?abs(dot(l,p)+h):z,0n),den=K*D,A=a.map((x,j)=>K*x+l[j]),C=K*c+h;
   let M=0;for(let i=0;i<n;i++){let g=dot(A,P[i])+C-den*N[i];if(!g)throw Error("tie");if(g>0n)M|=1<<i}
   if(M!==mask||4n*den*C+dot(A,A)<=0n)throw Error("bad sphere");
   balls[mask]={D:String(den),A:A.map(String),C:String(C)};
  }if(!t)break;
 }
}
const T=comb(3).map(x=>x[1]),F=comb(5).map(x=>x[1]),G=comb(6).map(x=>x[1]),catalogue=T.filter(m=>m in balls),safe5=F.filter(m=>!catalogue.some(t=>(m&t)===t)),safe6=G.filter(m=>!catalogue.some(t=>(m&t)===t));
if(safe6.length||!safe5.length)throw Error("not sharp");
const omit=safe5[0],targets=T.filter(t=>(t&omit)===t),R={},forbidden=new Set();
let zeroResidual=0;
for(let [I,m] of comb(5)){
 let W=I.map((i,j)=>signedD.get(m^(1<<i))*(j%2?-1n:1n));
 if(W.every(x=>!x))throw Error("rank deficient");
 let z=W.reduce((s,w,j)=>s+w*N[I[j]],0n);if(!z)zeroResidual++;
 for(let s of (z===0n?[1n,-1n]:z>0n?[1n]:[-1n])){
  let w=W.map(x=>s*x),res=s*z,p=0,q=0;
  for(let j=0;j<5;j++){if(w[j]>0n)p|=1<<I[j];if(w[j]<0n)q|=1<<I[j]}
  for(let t of T)if((t&p)===p&&!(t&q)){
   forbidden.add(t);if(targets.includes(t)&&!(t in R))R[t]={I,W:w.map(String),res:String(res)};
  }
 }
}
if(T.some(t=>forbidden.has(t)===(t in balls)))throw Error("circuit/physical catalogue mismatch");
if(Object.keys(R).length!==10)throw Error("incomplete safe five");
return {B,S,balls,omit,radon:R,summary:{triples:catalogue.length,safe5:safe5.length,safe6:safe6.length,nonzero4,zeroResidual,forbidden:forbidden.size}};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(construct(),null,2));