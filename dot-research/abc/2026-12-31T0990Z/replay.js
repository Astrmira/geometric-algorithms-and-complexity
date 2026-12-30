// Exact finite control; no external library. Node >= 16.
// Full cyclic q=7 roster; consider all 9-inlier subsets with >=3
// inliers outside the largest column.
const assert = require('node:assert/strict');
const q = 7, T = [];
for (let a=0; a<q; a++) for (let b=0; b<q; b++)
  T.push([a,q+b,2*q+(q-(a+b)%q)%q]);
const pc = x => x.toString(2).replace(/0/g,'').length;
const perm = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const aut=[];
for (const p of perm) for (let m=1; m<q; m++)
for (let x=0; x<q; x++) for (let y=0; y<q; y++) {
  const shifts=[x,y,(q-(x+y)%q)%q];
  const map=Array.from({length:3*q},(_,i)=>{
    const j=p[Math.floor(i/q)];
    return j*q+(m*(i%q)+shifts[j])%q;
  });
  aut.push(map);
}
// Verify every used group action preserves the actual 49 triples.
const tripleKey=e=>e.slice().sort((a,b)=>a-b).join(',');
const allKeys=new Set(T.map(tripleKey));
for (const map of aut) {
  assert.equal(new Set(map).size,21);
  for(const e of T) assert(allKeys.has(tripleKey(e.map(i=>map[i]))));
}
assert.equal(aut.length,1764);
// For arbitrary q>=7: if r=b+c>=3, the cut inequality gives a<=6.
// Enumerate the only surviving sorted size profiles of total >=9.
const largeProfiles=[];
for(let a=1;a<=6;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++){
  const s=a+b+c,r=b+c,t=b*c;
  if(s<9||r<3)continue;
  if(a*r-t<=2*s-4 && a*r+b*c-t<=3*s-6)
    largeProfiles.push([a,b,c]);
}
assert.deepEqual(largeProfiles,[[3,3,3],[4,3,2],[4,3,3],[4,4,2]]);
// Check directly the two 10-inlier additive exclusions over F_7.
let controls10=0;
for (let A=0;A<128;A++) if(pc(A)==4)
for (let B=0;B<128;B++) if(pc(B)==3||pc(B)==4)
for (let C=0;C<128;C++) if(pc(B)+pc(C)==6) {
 const mask=A|(B<<7)|(C<<14),t=T.filter(e=>e.every(i=>(mask>>i)&1)).length;
 const a=4,b=pc(B),c=pc(C);
 assert(a*b+a*c+b*c-t>24);
 controls10++;
}
// All 9-inlier candidates up to simultaneous roster automorphisms.
const seen=new Set(),R=[];
let filtered=0, cases9=0;
for(let A=0;A<128;A++)for(let B=0;B<128;B++)for(let C=0;C<128;C++){
 const a=pc(A),b=pc(B),c=pc(C);
 if(a+b+c!==9||a<b||b<c||b+c<3)continue;
 cases9++;
 const mask=A|(B<<7)|(C<<14),t=T.filter(e=>e.every(i=>(mask>>i)&1)).length;
 if(a*(b+c)-t>14||a*b+a*c+b*c-t>21)continue;
 filtered++;
 if(seen.has(mask))continue;
 let orb=new Set;
 for(const p of aut){
   let m=0;for(let i=0;i<21;i++)if(mask>>i&1)m|=1<<p[i];
   orb.add(m);seen.add(m);
 }
 R.push({mask,a,b,c,t,orb:orb.size});
}
assert.equal(R.length,5);assert.equal(filtered,1568);
// Minimal connected graph on each triple: every two-inlier trace
// forces its pair, every three-inlier trace chooses a center with two edges.
// Since there is no repeated pair in the original roster, the choices
// prescribe exactly 27-t or 26-t different edges.
function key(adj){
 let m=0n,k=0n;for(let i=0;i<adj.length;i++)for(let j=i+1;j<adj.length;j++,k++)
   if(adj[i]>>j&1)m|=1n<<k;return m;
}
function edge(a,i,j){a[i]|=1<<j;a[j]|=1<<i}
function nedges(a){return a.reduce((s,x)=>s+pc(x),0)/2}
function contract(adj,i,j){
 const n=adj.length,b=Array(n-1).fill(0),
 p=Array.from({length:n},(_,k)=>k===j?i:k>j?k-1:k);
 for(let k=0;k<n;k++)for(let l=k+1;l<n;l++)
   if((adj[k]>>l&1)&&p[k]!=p[l])edge(b,p[k],p[l]);
 return b;
}
function conn(a){
 let m=1,old=0;while(m!==old){old=m;
   for(let i=0;i<a.length;i++)if(m>>i&1)m|=a[i];
 }return m===(1<<a.length)-1;
}
// Wagner minor test for connected simple graphs.
// Any minor model with 5 or 6 branch sets extends to a partition of
// the connected input by absorbing unused vertices one at a time.
// Thus contraction only (discarding loops/multiplicity) is sufficient.
// Edge deletion is implicit in checking a subgraph K5/K3,3.
let checks=0,ms=Array.from({length:10},()=>new Map());
function nonplan(adj){
 const n=adj.length,k=key(adj);
 if(ms[n].has(k))return ms[n].get(k);
 checks++;let r=false;
 if(n===5)r=adj.every(x=>pc(x)==4);
 else if(n>=6){
   if(n===6)for(let m=7;m<64;m++){
     if((m&1)&&pc(m)==3&&adj.every((x,i)=>(x&(m>>i&1?63^m:m))==(m>>i&1?63^m:m))){
       r=true;break;
     }
   }
   if(!r)for(let i=0;i<n&&!r;i++)for(let j=i+1;j<n&&!r;j++)
     if(adj[i]>>j&1)r=nonplan(contract(adj,i,j));
 }
 ms[n].set(k,r);return r;
}
let out=[];
for(const o of R){
 const L=Array.from({length:21},(_,i)=>i).filter(i=>o.mask>>i&1),t=[],adj=Array(9).fill(0);
 for(const req of T){
   const p=req.filter(i=>o.mask>>i&1).map(i=>L.indexOf(i));
   if(p.length===2)edge(adj,...p);
   else if(p.length===3)t.push(p);
 }
 const counts={total:0,plan:0,nonplan:0,extensions:0,deletedPass:0};
 const failingDeletion=Array(9).fill(0);
 function rec(s,a){
   if(s<t.length){
     const p=t[s];for(let i=0;i<3;i++){const b=a.slice();edge(b,p[i],p[(i+1)%3]);edge(b,p[i],p[(i+2)%3]);rec(s+1,b);}
     return;
   }
   counts.total++;assert(conn(a));
   if(nonplan(a)){counts.nonplan++;return}
   counts.plan++;
   let H=[],ne=nedges(a);
   // A general-position convex hull on 9 sphere vertices is simplicial;
   // exactly 21 edges are required by Euler. No other edges can occur.
   if(ne===21)H=[a];
   else if(ne===20){for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(!(a[i]>>j&1)){
     const b=a.slice();edge(b,i,j);
     if(!nonplan(b))H.push(b);
   }}else assert.fail('unexpected support size');
   // Test each possible actual hull graph. Delete one label; all
   // previously present nonincident edges must persist and every
   // surviving pair of an old requested triple must become a hull edge.
   for(const b of H){
     counts.extensions++;let good=true;
     for(let v=0;v<9;v++){
       const l=Array.from({length:9},(_,i)=>i).filter(i=>i!==v),c=Array(8).fill(0);
       for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(b[l[i]]>>l[j]&1)edge(c,i,j);
       for(const p of t)if(p.includes(v)){
         const [i,j]=p.filter(i=>i!==v).map(i=>l.indexOf(i));
         edge(c,i,j);
       }
       assert(conn(c));
       if(nedges(c)>18||nonplan(c)){good=false;failingDeletion[v]++;}
     }
     if(good)counts.deletedPass++;
   }
 }
 rec(0,adj);
 assert.equal(counts.deletedPass,0);
 out.push({...o,L,counts,failingDeletion});
}
// A sharp positive control for the restricted inlier traces only:
// all p labels of A on x-axis, B_0 and C_0 on y-axis. All requested
// projections are genuine open disks, and also actual 3D balls
// on the rational stereographic sphere. This is NOT a full 3p-point roster.
const positive=[];
for(const p of [7,11,13,17,31,61]){
 let sites=[];const mid=(p-1)/2;
 for(let a=0;a<p;a++)sites.push({label:a,x:BigInt(2*(a<=mid?a:a-p)),y:0n});
 sites.push({label:p,x:0n,y:1n},{label:2*p,x:0n,y:-1n});
 let checksPlane=0,checksSphere=0;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   const c=(p-(a+b)%p)%p,inside=new Set([a,p+b,2*p+c]);
   let x=sites[a].x,Zx=2n*x,Zy=0n,W=1n;
   if(b===0&&c===0){assert.equal(a,0);W=8n}
   else if(b===0||c===0){Zy=(x*x+1n)*(b===0?1n:-1n);W=Zy*Zy+1n;}
   const C=4n+Zx*Zx+Zy*Zy-W,N=[-4n*Zx,-4n*Zy,4n-Zx*Zx-Zy*Zy+W];
   const sphereR4=4n+N.reduce((s,z)=>s+z*z,0n)-4n*C;
   assert(sphereR4>0n);
   for(const s of sites){
     const old=(2n*s.x-Zx)**2n+(2n*s.y-Zy)**2n-W;
     assert(old!==0n && (old<0n)===inside.has(s.label));checksPlane++;
     const D=1n+s.x*s.x+s.y*s.y,S=[2n*s.x,2n*s.y,D-2n];
     assert(S.reduce((s,z)=>s+z*z,0n)===D*D);
     const aff=N.reduce((s,n,i)=>s+n*S[i],0n)+C*D;
     assert.equal(aff,2n*old);
     const actual=S.reduce((s,z,i)=>s+(2n*z+D*N[i])**2n,0n)-sphereR4*D*D;
     assert.equal(actual,4n*D*aff);
     assert(actual!==0n && (actual<0n)===inside.has(s.label));checksSphere++;
   }
 }
 positive.push({p,inliers:p+2,requests:p*p,checksPlane,checksSphere});
}
console.log(JSON.stringify({largeProfiles,automorphisms:aut.length,positive,
 automorphismTripleChecks:aut.length*T.length,controls10,cases9,filtered,checks,out},null,2));
