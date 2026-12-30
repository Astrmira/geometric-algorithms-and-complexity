// Exact rational (primitive integer elimination) target isolator on fixed
// abstract GF(3) additive tree/path menus; no raw physical inventory.
"use strict";
const mod=x=>((x%3)+3)%3,z=d=>Array(d).fill(0),add=(a,b)=>a.map((x,j)=>mod(x+b[j])),key=a=>a.join("");
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n);}
function pivot(a){return a.findIndex(x=>x!==0n);}
function primitive(a){let g=0n;for(const x of a)if(x){g=gcd(g,x);if(g===1n)break;}if(g===0n)return a;
 if(a[pivot(a)]<0n)g=-g;return g===1n?a:a.map(x=>x/g);}
function reduce(v,B){let u=v.slice();for(const w of B){let p=pivot(w),c=u[p];if(c){let d=w[p];u=primitive(u.map((x,j)=>d*x-c*w[j]));}}return u;}
function insert(B,v){let u=reduce(v,B);if(pivot(u)<0)return false;u=primitive(u);B.push(u);B.sort((a,b)=>pivot(a)-pivot(b));return true;}
function feature(d,h){
 const F=[],pos=new Map();
 function subs(j,J){if(J.length<=h){if(j===d){const a=[];function lab(k,v){if(k===J.length){F.push([J.slice(),v.slice()]);return;}for(let x=0;x<3;x++)lab(k+1,[...v,x]);}lab(0,a);return;}subs(j+1,J);if(J.length<h)subs(j+1,[...J,j]);}}
 subs(0,[]);F.sort((a,b)=>a[0].length-b[0].length||a[0].join(",").localeCompare(b[0].join(","))||key(a[1]).localeCompare(key(b[1])));
 for(let i=0;i<F.length;i++)pos.set(F[i][0].join(",")+"|"+key(F[i][1]),i);
 const phi=s=>F.map(([J,a])=>J.every((j,k)=>s[j]===a[k])?1n:0n);
 const shift=(M,v)=>F.map(([J,a])=>M[pos.get(J.join(",")+"|"+key(a.map((x,k)=>mod(x-v[J[k]]))))]);
 const product=(A,B)=>F.map(([J,a])=>{let r=0n;function lab(k,b){if(k===J.length){r+=A[pos.get(J.join(",")+"|"+key(b))]*B[pos.get(J.join(",")+"|"+key(a.map((x,i)=>mod(x-b[i]))))];return;}for(let x=0;x<3;x++)lab(k+1,[...b,x]);}lab(0,[]);return r;});
 return {F,phi,shift,product,D:F.length};
}
function select(S,E){const B=[],rep=[],seen=new Set();for(const s of S){const k=key(s);if(seen.has(k))continue;seen.add(k);if(insert(B,E.phi(s)))rep.push(s);}return rep;}
function nsWitness(B,v){const n=v.length,ps=B.map(pivot);
 for(let j=0;j<n;j++)if(!ps.includes(j)){
  let w=Array(n).fill(0n);w[j]=1n;
  for(let i=B.length-1;i>=0;i--){let p=ps[i],t=dot(B[i],w),c=B[i][p];w=primitive(w.map((x,k)=>k===p?-t:c*x));}
  if(B.some(b=>dot(b,w)!==0n))throw Error("kernel");
  const den=dot(v,w);if(den!==0n)return {w,den};
 }return null;
}
// Menus store (mode, contribution); edge compatibility is mode equality.
function conditionedSpan(g,E,j){
 let D=[];
 for(let i=0;i<g.length;i++){
  const next=g[i].map(()=>[[],[],[]]);
  for(let s=0;s<g[i].length;s++){
   const [mode,v]=g[i][s],r=v[j];
   if(i===0){next[s][r]=[v];continue;}
   for(let u=0;u<3;u++){
    const cand=[];
    for(let t=0;t<g[i-1].length;t++)if(g[i-1][t][0]===mode)
     for(const w of D[t][mod(u-r)])cand.push(add(w,v));
    next[s][u]=select(cand,E);
   }
  }D=next;
 }
 return select(D.flatMap(a=>[...a[1],...a[2]]),E);
}
function moments(g,E){
 let D=[];
 for(let i=0;i<g.length;i++){
  let next=[];
  for(const [m,v] of g[i]){
   if(i===0){next.push(E.phi(v));continue;}
   let M=Array(E.D).fill(0n);
   for(let t=0;t<g[i-1].length;t++)if(g[i-1][t][0]===m)M=M.map((x,k)=>x+D[t][k]);
   next.push(E.shift(M,v));
  }D=next;
 }
 return D.reduce((a,v)=>a.map((x,k)=>x+v[k]),Array(E.D).fill(0n));
}
function brute(g){
 const d=g[0][0][1].length,S=new Map();let count=0,all=0;
 function rec(i,m,v){if(i===g.length){all++;if(v.every(x=>x===0))count++;S.set(key(v),v);return;}
  for(const [n,w] of g[i])if(i===0||m===n)rec(i+1,n,add(v,w));
 }rec(0,0,z(d));return {S:[...S.values()],count,all};
}
function isolate(g,h,truth){
 const d=g[0][0][1].length,E=feature(d,h),NZ=[];
 for(let j=0;j<d;j++)for(const s of conditionedSpan(g,E,j))insert(NZ,E.phi(s));
 const exact=[];for(const s of truth.S)if(s.some(Boolean))insert(exact,E.phi(s));
 if(NZ.length!==exact.length||exact.some(v=>pivot(reduce(v,NZ))>=0))throw Error("nonzero rank");
 const p=nsWitness(NZ,E.phi(z(d))),M=moments(g,E);
 if(p){
  for(const s of truth.S){const y=dot(p.w,E.phi(s));if(y!==(s.some(Boolean)?0n:p.den))throw Error("isolator");}
  if(dot(p.w,M)!==p.den*BigInt(truth.count))throw Error("exact count");
 }
 return {h,D:E.D,nonzeroFeatureRank:NZ.length,isolator:!!p,count:p?Number(dot(p.w,M)/p.den):null};
}
const out=[];
// Coproduct direct, rational over indicator features.
for(const d of [2,3])for(const h of [1,2]){
 const E=feature(d,h),x=Array(d).fill(1),y=Array.from({length:d},(_,i)=>i%3);
 if(E.product(E.phi(x),E.phi(y)).some((v,i)=>v!==E.phi(add(x,y))[i]))throw Error("coalgebra");
 out.push({control:"indicator_coalgebra",d,h,D:E.D});
}
for(const m of [1,2,3]){
 const d=2*m,cols=[[2,2],[2,1],[1,0],[0,1]];
 const node=(i,j)=>{const v=z(d);v[2*i]=cols[j][0];v[2*i+1]=cols[j][1];return [[0,z(d)],[1,v],[1,v.map(x=>mod(-x))]];};
 const g=[];for(let j=0;j<4;j++)for(let i=0;i<m;i++)g.push(node(i,j));
 const t=brute(g),a=isolate(g,1,t),b=isolate(g,2,t);
 if(t.S.length!==1+8**m||t.count!==1||a.isolator||!b.isolator)throw Error("strict family");
 out.push({control:"synchronized_projective",m,syndromeRank:d,reachable:t.S.length,tuples:t.all,...{h1:a,h2:b}});
}
// Full cube: exactly target point 0, isolator needs one term touching all d.
for(const d of [1,2,3]){
 const g=Array.from({length:d},(_,i)=>Array.from({length:3},(_,v)=>{const e=z(d);e[i]=v;return [0,e];}));
 const t=brute(g),a=isolate(g,d-1,t),b=isolate(g,d,t);
 if(t.S.length!==3**d||a.isolator||!b.isolator)throw Error("full cube");
 out.push({control:"full_residue_cube",d,reachable:t.S.length,hBelow:a,hExact:b});
}
console.log(JSON.stringify(out,null,2));