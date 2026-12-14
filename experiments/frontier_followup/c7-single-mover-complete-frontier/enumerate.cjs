const fs0=require('fs');const M=new Map(JSON.parse(fs0.readFileSync('../c7-550-local-exact-frontier/SITES.json','utf8')).P.map((a,i)=>[i,a.map(BigInt)]));
const ab=x=>x<0n?-x:x;const sq=x=>x*x;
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

function fit(T,S){
 const V=T.filter(x=>S.has(x)), N=[...S].filter(x=>!T.includes(x));
 if(!V.length||!N.length)return {ok:true};
 let poly=[[-rad,-rad,1n],[rad,-rad,1n],[rad,rad,1n],[-rad,rad,1n]];
 const planes=[], used=new Set;
 const note=L=>{for(const v of L)used.add(v);};
 const deny=()=>({ok:false,used});
 const apply=(h,L)=>{
  if(h[0]===0n&&h[1]===0n){if(h[2]<=0n){note(L);poly=[];}return;}
  if(poly.some(p=>eval3(h,p)<0n)){note(L);poly=clip(poly,h);}
 };
 for(const v of N)for(const w of V){
  const P=M.get(v),Q=M.get(w),[x,y,z]=subvec(P,Q);
  const h=[-2n*x,-2n*y,P.reduce((s,v,k)=>s+sq(v)-sq(Q[k]),0n)];
  const g=-2n*z;planes.push([h,g,v,w]);
  if(!g)apply(h,[v,w]);
  if(!poly.length)return deny();
 }
 for(let n=0;n<700;n++){
  const pt=average(poly);let lo,hi,L,H;
  for(const [h,g,v,w]of planes){
   const b=eval3(h,pt);
   if(!g){if(b<=0n){note([v,w]);return deny();}continue;}
   const t=frac(-b,g*pt[2]);
   if(g>0n&&(!lo||gt(t,lo))){lo=t;L=[h,g,v,w];}
   if(g<0n&&(!hi||gt(hi,t))){hi=t;H=[h,g,v,w];}
  }
  if(!lo||!hi||gt(hi,lo)){
   const z=lo&&hi ? [lo[0]*hi[1]+hi[0]*lo[1],2n*lo[1]*hi[1]] :
    lo ? [lo[0]+lo[1],lo[1]] : hi ? [hi[0]-hi[1],hi[1]] : [0n,1n];
   return {ok:true,C:[[pt[0],pt[2]],[pt[1],pt[2]],z].map(k=>k.map(String))};
  }
  const [a,p,i,j]=L,[b,q,k,l]=H;
  const h=reduce(b.map((w,i)=>p*w-q*a[i]));
  if(poly.every(v=>eval3(h,v)>=0n)){
   if(!poly.every(v=>eval3(h,v)===0n))throw Error('strict cut');
   note([i,j,k,l]);return deny();
  }
  apply(h,[i,j,k,l]);
  if(!poly.length)return deny();
 }
 throw Error('excess cuts');
}

const R=JSON.parse(fs0.readFileSync("../c7-550-local-exact-frontier/BLOCKERS.json","utf8"));
for(const row of R.traces){
 const rem=row.supports.reduce((p,q)=>p.filter(i=>q.includes(i)));
 for(const j of rem){
  const S=new Set([...M.keys()].filter(i=>i!==j));
  const f=fit(row.target,S);
  if(f.ok){console.log(JSON.stringify({T:row.target,j,C:f.C}));continue;}
  let U=f.used;
  for(const k of U){let V=new Set(U);V.delete(k);if(!fit(row.target,V).ok)U=V;}
  console.log(JSON.stringify({T:row.target,j,support:[...U]}));
 }
}
