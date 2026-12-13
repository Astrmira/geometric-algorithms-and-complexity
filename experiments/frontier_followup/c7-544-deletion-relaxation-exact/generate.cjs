const fs0=require('fs'), path=require('path'), cp=require('child_process');
const base=path.join(__dirname,'../c7-544-two-middle-full-234');
const source=fs0.readFileSync(path.join(base,'site.cjs'),'utf8')+'\ntext([...M].sort((a,b)=>a[0]-b[0]).map(([j,p])=>p.map(String)));';
const M=new Map(JSON.parse(cp.execFileSync('node',[],{input:source,encoding:'utf8',cwd:base}).trim().split('\n').at(-1)).map((a,i)=>[i,a.map(BigInt)]));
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
 if(!V.length)return {ok:true,C:[Pmax+2n,Pmax+2n,Pmax+2n,1n]};
 if(!N.length) throw Error('outside not empty');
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
   const [v,w]=lo&&hi?[lo[0]*hi[1]+hi[0]*lo[1],2n*lo[1]*hi[1]]:lo?[lo[0]+lo[1],lo[1]]:hi?[hi[0]-hi[1],hi[1]]:[0n,1n];
   return {ok:true,C:[pt[0]*w,pt[1]*w,v*pt[2],w*pt[2]]};}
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
const fs=require("fs");
const targets=JSON.parse(fs.readFileSync(path.join(base,'FAST.jsonl'),'utf8').trim().split('\n').at(-1)).negative.map(r=>r.targets);

const X=JSON.parse(fs0.readFileSync(path.join(__dirname,'DELETE.json'),'utf8'));
const S=new Set([...M.keys()].filter(i=>!X.includes(i)));
for(const T of targets){
 const f=fit(T,S);if(!f.ok)throw Error('not a trace');
 const n=f.C[3],D=2n*n*n,dist=i=>M.get(i).map((v,j)=>sq(v*n-f.C[j])).reduce((a,b)=>a+b,0n);
 const V=T.filter(i=>S.has(i)).map(dist),N=[...S].filter(i=>!T.includes(i)).map(dist);
 const hi=V.length?V.reduce((a,b)=>a>b?a:b):-1n,lo=N.reduce((a,b)=>a<b?a:b);
 if(hi>=lo)throw Error('not strict');
 console.log(JSON.stringify({targets:T,center:f.C.map(String),sqrad:[String(hi+lo),String(D)]}));
}
