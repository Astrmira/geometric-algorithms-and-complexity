import fs from "node:fs";
const data=JSON.parse(fs.readFileSync(process.argv[2]||"summary.json","utf8"));
const Z=BigInt,abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(a,b=1n){a=Z(a);b=Z(b);if(!b)throw Error("zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return {a:a/g,b:b/g}}
const cmp=(a,b)=>{let z=a.a*b.b-b.a*a.b;return z>0n?1:z<0n?-1:0},fmt=x=>[String(x.a),String(x.b)];
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),det=(u,v,w)=>u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]),vol=T=>det(sub(T[1],T[0]),sub(T[2],T[0]),sub(T[3],T[0]));
const P=data.P.map(row=>row.map(Z)),L=data.lines,body=[0,21,42,63];let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
let intersections=[],disjoint=0,outsideWitness=[];
for(let j=0;j<L.length;j++){
 let e=L[j].e,T=e.map(i=>P[i]),v=vol(T),sg=v>0n?1n:-1n;ck(v!==0n,"tet volume");
 let lo=Q(0),hi=Q(1),why=null;
 for(let i=0;i<4;i++){
  let X=sg*vol(T.map((q,k)=>i===k?P[0]:q)),Y=sg*vol(T.map((q,k)=>i===k?P[63]:q)),d=Y-X;
  if(!d){if(X<0n){why={i,X:String(X),Y:String(Y)};break}continue}
  let r=Q(-X,d);if(d>0n){if(cmp(lo,r)<0)lo=r}else if(cmp(hi,r)>0)hi=r
 }
 let shared=e.filter(x=>body.includes(x));ck(shared.length<=1,"linear family");
 if(why||cmp(lo,hi)>0){
  ck(!shared.length,"empty segment no shared");disjoint++;outsideWitness.push({j,...(why?{why}:{lo:fmt(lo),hi:fmt(hi)})});continue
 }
 ck(shared.length===1,"unexpected segment outsider overlap");
 ck(cmp(lo,hi)===0,"only shared singleton");
 let t=Q(P[shared[0]][0]-P[0][0],P[63][0]-P[0][0]);ck(cmp(t,lo)===0,"exact body shared position");
 intersections.push({j,S:L[j].S,shared:shared[0],t:fmt(t)})
}
let projections=[],det2=(a,b)=>a[0]*b[1]-a[1]*b[0],proj=q=>[q[0]-q[2],q[1]-q[2]];
function neg(a){return a.map(x=>-x)}
for(let p of [21,42]){
 let axes=[1,2,4].map(S=>L.findIndex(l=>l.S===S&&l.e.includes(p)));
 let cones=[];
 for(let a of axes){let U=L[a].e.filter(i=>i!==p).map(i=>proj(sub(P[i],P[p]))),rays=[];
  for(let v of U)for(let w of [[-v[1],v[0]],[v[1],-v[0]]]){
   if(w.every(x=>!x)||!U.every(x=>dot(w,x)>=0n))continue;
   let g=gcd(w[0],w[1]);w=w.map(x=>x/g);if(!rays.some(x=>x.join()===w.join()))rays.push(w)
  }
  ck(rays.length===2,"two extreme dual cone rays");ck(det2(rays[0],rays[1])!==0n,"nonparallel dual rays");cones.push({a,U,rays})
 }
 let ds=[],s0=0;
 for(let i=0;i<3;i++)for(let a of cones[i].rays)for(let b of cones[(i+1)%3].rays){
  let d=det2(a,b);ck(d!==0n,"strict cyclic normal cross");let s=d>0n?1:-1;if(!s0)s0=s;ck(s===s0,"all cyclic determinant signs same");ds.push(String(d))
 }
 projections.push({p,cones:cones.map(c=>({a:c.a,U:c.U.map(x=>x.map(String)),rays:c.rays.map(x=>x.map(String))})),cyclic:ds})
}
console.log(JSON.stringify({disjoint,intersections,outsideWitness,projections,checks}))
