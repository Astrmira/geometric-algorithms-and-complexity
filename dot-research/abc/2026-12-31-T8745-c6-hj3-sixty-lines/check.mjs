const Z=BigInt,zero=[0n,0n,0n],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),sc=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
let checks=0;function ck(z,m){checks++;if(!z)throw Error(m)}
const words=Array.from({length:64},(_,i)=>[i>>4,(i>>2)&3,i&3].map(Z));
const g=t=>2n*t**3n-3n*t*t,gd=t=>6n*t*t-6n*t;
const F=([x,y,z])=>[y*y-z*z,z*z-x*x,x*x-y*y],G=([x,y,z])=>[g(y),g(z),g(x)];
let lines=[];for(let S=1;S<7;S++){let M=new Map;for(let i=0;i<64;i++){let w=words[i],v=w.filter((_,j)=>S>>j&1);if(v.some(x=>x!==v[0]))continue;let key=w.map((x,j)=>S>>j&1?"*":String(x)).join("");if(!M.has(key))M.set(key,[]);M.get(key).push(i)}for(let e of M.values())lines.push({S,e,v:Array.from({length:3},(_,i)=>Z(S>>i&1))})}
ck(lines.length===60,"all except main diagonal");
let Dq=v=>F(v);
function tangent(w,v,U){let [x,y,z]=w,[a,b,c]=v;return add(sc(v,U*U),add(sc([2n*(y*b-z*c),2n*(z*c-x*a),2n*(x*a-y*b)],U),[gd(y)*b,gd(z)*c,gd(x)*a]))}
function sep(A,B){let u=sub(A[1],A[0]),v=sub(B[1],B[0]),w=cross(u,v);
 function ok(w){return min(A.map(p=>dot(w,p)))>max(B.map(p=>dot(w,p)))}
 if(w.some(x=>x)){if(ok(w))return w;if(ok(sc(w,-1n)))return sc(w,-1n)}
 for(let a of A){let d=dot(v,v),s=dot(sub(a,B[0]),v);s=s<0n?0n:s>d?d:s;let w=sub(sc(sub(a,B[0]),d),sc(v,s));if(ok(w))return w}
 for(let b of B){let d=dot(u,u),s=dot(sub(b,A[0]),u);s=s<0n?0n:s>d?d:s;let w=sub(sc(u,s),sc(sub(b,A[0]),d));if(ok(w))return w}
 return null
}
function degNormal(i,j,axis,t,U){
 ck((i+1)%3===j,"cyclic pair");let k=(j+1)%3,sg=axis===i?-1n:1n; // desired mixed sign
 let u4=t===1n?(sg<0n?-11n:-5n):t===2n?(sg<0n?-19n:-13n):-8n*t;
 let lo=null,hi=null;
 for(let r=0n;r<=3n;r++)if(r!==t){let s=r-t,h=4n*(g(r)-g(t))+2n*u4*(2n*t*s+s*s);ck((-12n*h)%s===0n,"integer scaled eta threshold");let z=-12n*h/s;
  if(s*sg>0n)lo=lo===null||z>lo?z:lo;else hi=hi===null||z<hi?z:hi
 }
 let eta=lo===null?hi-48n:hi===null?lo+48n:(lo+hi)/2n;
 ck((lo===null||eta>lo)&&(hi===null||eta<hi),"strict eta interval");
 let n=[0n,0n,0n];n[k]=48n*U*U;n[i]=12n*U*u4+eta;n[j]=-12n*U*u4;
 return {n,u4:String(u4),eta:String(eta),axis,target:String(sg)}
}
let baseline=[],kinds={};for(let a=0;a<60;a++)for(let b=a+1;b<60;b++){
 let A=lines[a],B=lines[b],p=A.e.find(x=>B.e.includes(x));if(p===undefined){
  let n=sep([words[A.e[0]],words[A.e[3]]],[words[B.e[0]],words[B.e[3]]]);ck(n!==null,"disjoint original line separators");baseline.push({a,b,kind:"disjoint",n})
 }else{
  let n=cross(A.v,B.v),da=dot(n,Dq(A.v)),db=dot(n,Dq(B.v));
  if(da&&db){ck(da*db<0n,"opposite first-order curvature");baseline.push({a,b,p,kind:"regular",sg:da>0n?1n:-1n})}
  else{let axis=A.v.filter(x=>x).length===1?A.v.findIndex(x=>x):B.v.findIndex(x=>x),mix=A.v.filter(x=>x).length===2?A.v:B.v;
   ck(mix[axis]===1n&&mix.filter(x=>x).length===2,"degenerate contained axis");let i=mix.findIndex((v,i)=>v&&mix[(i+1)%3]),j=(i+1)%3;
   ck(words[p][i]===words[p][j],"common mixed symbol");
   baseline.push({a,b,p,kind:"degenerate",i,j,axis,t:words[p][i],axisFirst:A.v.filter(x=>x).length===1})
  }
 }
 kinds[baseline.at(-1).kind]=(kinds[baseline.at(-1).kind]||0)+1
}
let out=null;
for(let U=100n;U<=100000000n;U*=10n){
 let P=words.map(w=>add(add(sc(w,U*U),sc(F(w),U)),G(w))),vol=[],ok=true;
 for(let e of lines){let [a,b,c,d]=e.e.map(i=>P[i]),v=det(sub(b,a),sub(c,a),sub(d,a));if(!v){ok=false;break}vol.push(String(v))}
 if(!ok)continue;let certs=[];
 for(let q of baseline){
  let {a,b,p,kind}=q,A=lines[a],B=lines[b],n,extra=null;
  if(kind==="disjoint")n=q.n;
  else if(kind==="regular")n=sc(cross(tangent(words[p],A.v,U),tangent(words[p],B.v,U)),q.sg);
  else{
   let r=degNormal(q.i,q.j,q.axis,q.t,U);n=r.n;
   // defined n positive on cyclic first axis, negative on cyclic second axis; flip for line A positive.
   let axisPositive=q.axis===q.i,flip=q.axisFirst?!axisPositive:axisPositive;if(flip)n=sc(n,-1n);
   extra={i:q.i,j:q.j,...r};delete extra.n
  }
  let gap;if(p===undefined)gap=min(A.e.map(i=>dot(P[i],n)))-max(B.e.map(i=>dot(P[i],n)));
  else{let c=dot(P[p],n);gap=min([...A.e.filter(i=>i!==p).map(i=>dot(P[i],n)-c),...B.e.filter(i=>i!==p).map(i=>c-dot(P[i],n))])}
  if(gap<=0n){ok=false;break}certs.push({a,b,shared:p??null,kind,n:n.map(String),gap:String(gap),...(extra?{extra}:{} )})
 }
 if(ok){out={den:String(U*U),epsDen:String(U),P:P.map(x=>x.map(String)),lines:lines.map(x=>({S:x.S,e:x.e})),volume:vol,kinds,certs,checks:checks+certs.length+vol.length};break}
}
ck(!!out,"complete strict separators");console.log(JSON.stringify(out))
