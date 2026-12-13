const gcd=(a,b)=>b?gcd(b,a%b):ab(a);
const norm=(v)=>{
  let d=gcd(gcd(v[0],v[1]),v[2]);if(v[2]<0n)d=-d;
  return v.map(w=>w/d);
};
const subvec=(a,b)=>a.map((u,i)=>u-b[i]);
const eval3=(a,p)=>a[0]*p[0]+a[1]*p[1]+a[2]*p[2];
const key=(p)=>p.join(',');
const edge=(p,q,s,t)=>norm(p.map((v,i)=>s*q[i]-t*v));
const clip=(poly,h)=>{
  let out=[];
  const push=q=>{if(!out.length||key(out.at(-1))!==key(q))out.push(q)};
  for(let k=0;k<poly.length;k++){
    let p=poly[k],q=poly[(k+1)%poly.length],s=eval3(h,p),t=eval3(h,q);
    if(s>=0n)push(p);if((s>0n&&t<0n)||(s<0n&&t>0n))push(edge(p,q,s,t));
  }
  if(out.length>1&&key(out[0])===key(out.at(-1)))out.pop();
  return out;
};
const reduce=h=>{
 const d=gcd(gcd(h[0],h[1]),h[2]);return d?h.map(x=>x/d):h;
};
const average=poly=>{
 let c=1n;for(const q of poly)c=c*q[2]/gcd(c,q[2]);
 return norm([poly.reduce((s,q)=>s+q[0]*(c/q[2]),0n),poly.reduce((s,q)=>s+q[1]*(c/q[2]),0n),BigInt(poly.length)*c]);
};
const Pmax=[...M.values()].flat().map(ab).reduce((a,b)=>a>b?a:b);
const rad=120n*(8n*Pmax*Pmax+1n)**5n;
const gt=(a,b)=>a[0]*b[1]>b[0]*a[1],frac=(n,d)=>d<0n?[-n,-d]:[n,d];
const order=(a,b)=>a>b?1:a<b?-1:0;
const clamp=(lo,hi,L,h)=>{
 if(!L)return [lo,hi];
 const a=L.filter(v=>v<h).sort(order).at(-1),b=L.filter(v=>v>h).sort(order)[0];
 return [a===undefined?lo:(a+h)/2n,b===undefined?hi:(b+h)/2n];
};
function collinear(V){
 for(let i=0;i<V.length;i++) for(let j=i+1;j<V.length;j++){
   const A=M.get(V[i]),B=M.get(V[j]),U=subvec(B,A),k=U.findIndex(w=>w!==0n);
   for(const [w,P]of M)if(!V.includes(w)){
     const V=subvec(P,A),d=V[k],e=U[k];
     if(d*e>0n&&ab(d)<ab(e)&&V.every((x,j)=>x*e===U[j]*d))return w;
   }
 }
 return null;
}
function fit(V){
 const col=collinear(V);if(col!==null)return {kind:'segment',excluded:col};
 const X=V.find(v=>v<27),Y=V.find(v=>v>=108);
 let [a,b]=clamp(-rad,rad,X===undefined?null:l,l[X]);
 let [c,d]=clamp(-rad,rad,Y===undefined?null:r,r[Y-108]);
 let poly=[[a,c,1n],[b,c,1n],[b,d,1n],[a,d,1n]].map(norm), low=[],high=[],planes=[];
 const apply=h=>{if(h[0]===0n&&h[1]===0n){if(h[2]<=0n)poly=[];return;}poly=clip(poly,h)};
 for(const [v,P]of M)if(!V.includes(v))for(const w of V){
   const Q=M.get(w),[x,y,z]=subvec(P,Q);
   const h=[-2n*x,-2n*y,P.reduce((s,v,k)=>s+sq(v)-sq(Q[k]),0n)];
   const gamma=-2n*z;planes.push([h,gamma]);
   if(gamma>0n)low.push([h,gamma]);else if(gamma<0n)high.push([h,gamma]);else apply(h);
   if(!poly.length)return {kind:'projectionXY'};
 }

 // Cutting-plane Fourier elimination. A violated maximal-lower / minimal-upper pair is a necessary cut.
 let n=0,pt,lo,hi;
 for(;;){
  pt=average(poly);lo=undefined;hi=undefined;
  let Lop,Hip;
  for(const [h,gamma]of planes){
   const v=eval3(h,pt);
   if(gamma===0n){if(v<=0n)return {kind:'strict',visit:n};continue;}
   const B=frac(-v,gamma*pt[2]);
   if(gamma>0n&&(!lo||gt(B,lo))){lo=B;Lop=[h,gamma];}
   if(gamma<0n&&(!hi||gt(hi,B))){hi=B;Hip=[h,gamma];}
  }
  if(!lo||!hi||gt(hi,lo))break;
  const [a,p]=Lop,[b,q]=Hip;
  const h=reduce(b.map((w,i)=>p*w-q*a[i]));n++;
  if(poly.every(p=>eval3(h,p)>=0n)){
    if(!poly.every(p=>eval3(h,p)===0n))throw Error('cut average sign');
    return {kind:'strict',visit:n};
  }
  apply(h);
  if(!poly.length)return {kind:'projectionZ',visit:n};
  if(n>10000)throw Error('unexpected number of necessary cuts');
 }
 const [Xn,Yn,Q]=pt;
 let [Zn,Zd]=lo&&hi?[lo[0]*hi[1]+hi[0]*lo[1],2n*lo[1]*hi[1]]:
   lo?[lo[0]+lo[1],lo[1]]:hi?[hi[0]-hi[1],hi[1]]:[0n,1n];
 const w=Q*Zd, Cn=[Xn*Zd,Yn*Zd,Zn*Q];
 const ds=p=>dist(Cn,p.map(v=>v*w));
 const inMax=V.map(v=>ds(M.get(v))).reduce((a,b)=>a>b?a:b);
 const outMin=[...M].filter(([v,p])=>!V.includes(v)).map(([v,p])=>ds(p)).reduce((a,b)=>a<b?a:b);
 if(!(outMin>inMax))throw Error('distance certificate');
 const s=gcd(gcd(gcd(Cn[0],Cn[1]),Cn[2]),w);
 return {kind:'yes',center:[...Cn,w].map(x=>String(x/s)),check:M.size};
}
const recognized=new Map();
for(const A0 of u)for(const B0 of u)for(const left of [0,1])for(const right of [0,1]){
 const A=[0,...A0,0],B=[left,...B0,right];
 const result=[];
 for(let h=0;h<5;h++)if(A[h]===B[h])result.push(27*h+id(...A.slice(1,h+1).concat(B.slice(h+1,4))));
 if(result.length===3)recognized.set(result.join(','),{result,A,B});
}
if(recognized.size!==621)throw Error('word census '+recognized.size);
let which=new Map, stats=new Map, positives=[], negative=[];
for(const {result,A,B}of recognized.values()){
 const layer=result.map(w=>Math.floor(w/27)).join('');
 which.set(layer,(which.get(layer)||0)+1);
 if(result[0]<27&&result[2]>=108)continue;
 if(process.env.LAYER&&layer!==process.env.LAYER)continue;
 const x=fit(result);stats.set(layer,(stats.get(layer)||{}));
 stats.get(layer)[x.kind]=(stats.get(layer)[x.kind]||0)+1;
 const obj={targets:result,A,B,...x};
 if(x.kind==='yes')positives.push(obj);else negative.push(obj);
}
console.log(JSON.stringify({total:recognized.size,roster:Object.fromEntries(which),audit:Object.fromEntries(stats),positives,negative}));
