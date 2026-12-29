
function construct(sign=1n, endpoint=0){
const K=1000n,P=[[130,-363],[-582,640],[-784,785],[-636,-138],[549,583],[-182,845],[-174,678],[-185,1462],[6531,-1351],[674,-856]];
const U=P.map(p=>{let [x,y]=p.map(BigInt),q=x*x+y*y;return [2n*K*x,2n*K*y,q-K*K,q+K*K]});
const V=U.map(u=>u.map(x=>x*u[3])), H=U.map(u=>sign*(endpoint?2n*u[2]*u[2]+u[1]*u[1]:u[2]*u[2])),n=P.length;
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
const comb=(n,k)=>{let r=[];function f(o,a){if(a.length===k){r.push(a);return;}for(let i=o;i<n;i++)f(i+1,[...a,i])}f(0,[]);return r};
const count=m=>m.toString(2).replaceAll("0","").length;
let triples={},deg=0,ties=0;
for(const I of comb(n,4)){
 const A=I.map(i=>V[i]),d0=det(A);
 if(d0===0n){deg++;continue}
 const d=d0>0n?d0:-d0,sgn=d/d0;
 const interp=vals=>[0,1,2,3].map(j=>sgn*det(A.map((r,i)=>r.map((x,k)=>k===j?vals[i]:x))));
 const a=interp(I.map(i=>-H[i]));
 const dot=(x,y)=>x.reduce((s,v,j)=>s+v*y[j],0n);
 const b=V.map((v,i)=>dot(a,v)+d*H[i]);
 if(b.filter(x=>x===0n).length!==4){ties++;continue}
 const abs=x=>x<0n?-x:x;
 const inmask=b.reduce((m,x,i)=>m|(x>0n?1<<i:0),0);
 if(count(inmask)>3)continue;
 for(let m=0;m<16;m++){
  const target=I.reduce((s,i,j)=>s|(m&(1<<j)?1<<i:0),inmask);
  if(count(target)!==3||target in triples)continue;
  const g=interp(I.map((_,j)=>m&(1<<j)?1n:-1n));
  const L=1n+V.reduce((s,v)=>abs(dot(g,v))>s?abs(dot(g,v)):s,0n);
  const w=a.map((x,j)=>L*x+g[j]), e=L*d;
  const M=V.reduce((s,v,i)=>{let x=dot(w,v)+e*H[i];if(x===0n)throw Error("tie");return s|(x>0n?1<<i:0)},0);
  if(M!==target)throw Error("target");
  triples[M]={den:String(e),coef:w.map(String)};
 }
}
let uncovered4=[],uncovered5=[];
for(const m of [4,5])for(const I of comb(n,m)){
 const t=I.reduce((s,i)=>s|1<<i,0);
 if(!Object.keys(triples).some(k=>(Number(k)&t)===Number(k))) (m===4?uncovered4:uncovered5).push(I)
}
if(deg||ties||uncovered5.length||!uncovered4.length)throw Error("degenerate or wrong");
const F=uncovered4[0],radon=[];
for(const T0 of comb(4,3)){
 const T=T0.map(i=>F[i]);let found=false;
 for(const I of comb(n,5)){
 let w=I.map((i,j)=>(j%2?-1n:1n)*det(I.filter(k=>k!==i).map(k=>V[k])));
 for(let sign of [1n,-1n]){
  let W=w.map(x=>x*sign);
  if(W.some(x=>x>0n)&&W.every((x,j)=>x===0n||((x>0n)===T.includes(I[j])))){
   let residual=W.reduce((s,x,j)=>s+x*H[I[j]],0n);
   if(residual<=0n){radon.push({T,I,W:W.map(String),residual:String(residual)});found=true;break}
  }
 }
 if(found)break;
 }
 if(!found)throw Error("missing Farkas");
}
return {K:String(K),P,sign:String(sign),triples,F,radon,summary:{deg,ties,triples:Object.keys(triples).length,uncovered4:uncovered4.length,uncovered5:uncovered5.length}};
}

const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a};
const primitive=a=>{let d=a.reduce((g,x)=>gcd(g,BigInt(x)),0n);if(!d)return a.map(String);return a.map(x=>String(BigInt(x)/d))};
function caps(Z){
 const K=BigInt(Z.K),U=Z.P.map(p=>{let [x,y]=p.map(BigInt),q=x*x+y*y;return [2n*K*x,2n*K*y,q-K*K,q+K*K]});
 const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
 const comb=(n,k)=>{let r=[];function f(o,a){if(a.length===k){r.push(a);return;}for(let i=o;i<n;i++)f(i+1,[...a,i])}f(0,[]);return r};
 const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),abs=x=>x<0n?-x:x,count=m=>m.toString(2).replaceAll("0","").length;
 let cap={};for(let I of comb(10,3)){
 let A=I.map(i=>U[i]),w=[0,1,2,3].map(j=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,h)=>h!==j))));
 let J=[...I,Array.from({length:10},(_,i)=>i).find(i=>!I.includes(i))],B=J.map(i=>U[i]),d=det(B);if(!d)continue;
 for(let sign of [1n,-1n]){let v=w.map(x=>x*sign),q=U.map(u=>dot(v,u)),mask=q.reduce((s,x,i)=>s|(x>0n?1<<i:0),0);
  if(count(mask)>3)continue;
  for(let m=0;m<8;m++){
   let t=I.reduce((s,i,j)=>s|(m&(1<<j)?1<<i:0),mask);if(count(t)!==3||t in cap)continue;
   let vals=J.map((_,j)=>j===3?0n:m&(1<<j)?1n:-1n);
   let g=[0,1,2,3].map(j=>(d>0n?1n:-1n)*det(B.map((r,h)=>r.map((x,k)=>k===j?vals[h]:x))));
   let scale=1n+U.reduce((s,u)=>abs(dot(g,u))>s?abs(dot(g,u)):s,0n);
   let v2=v.map((x,j)=>x*scale+g[j]);
   let t2=U.reduce((s,u,i)=>{let z=dot(v2,u);if(z===0n)throw Error("tie");return s|(z>0n?1<<i:0)},0);if(t2!==t)throw Error("trace");
   cap[t]=primitive(v2);
  }
 }
 }
 return cap;
}

function run(){
 const cases=[];
 for(const s of [1n,-1n]){
  const A=construct(s,0),B=construct(s,1),K=BigInt(A.K),U=A.P.map(p=>{let [x,y]=p.map(BigInt),q=x*x+y*y;return [2n*K*x,2n*K*y,q-K*K,q+K*K]});
  const certs={};
  for(let [mask,w] of Object.entries(A.triples))if(mask in B.triples){
   const v=B.triples[mask];
   const W=[w,v].map(T=>{let z=primitive([T.den,...T.coef]);return {den:z.shift(),coef:z}});
   certs[mask]=W;
  }
  const R=B.radon.map(R=>{let w=R.W.map(BigInt);
   let r0=w.reduce((v,x,i)=>v+x*s*U[R.I[i]][2]**2n,0n),r1=w.reduce((v,x,i)=>v+x*s*(2n*U[R.I[i]][2]**2n+U[R.I[i]][1]**2n),0n);
   if(r0>0n||r1>0n)throw Error("not common Farkas");
   let a=primitive([...w,r0,r1]);let R1=a.pop(),R0=a.pop();return {T:R.T,I:R.I,W:a,R0,R1};
  });
  cases.push({sign:String(s),F:B.F,radon:R,triples:certs,statistics:{endpt0:A.summary,endpt1:B.summary}});
 }
 const root=construct();
 return {K:root.K,P:root.P,cases,cap:caps(root)};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
