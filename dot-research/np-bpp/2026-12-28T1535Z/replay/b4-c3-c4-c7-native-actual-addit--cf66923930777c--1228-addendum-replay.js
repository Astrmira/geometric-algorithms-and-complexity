// Fixed abstract GF(3) attainable-syndrome polynomial coalgebra controls.
// No raw inventory; Node >=18.
"use strict";
const mod=x=>((x%3)+3)%3, z=d=>Array(d).fill(0);
const add=(a,b)=>a.map((x,j)=>mod(x+b[j])), sub=(a,b)=>a.map((x,j)=>mod(x-b[j]));
const scale=(a,c)=>a.map(x=>mod(c*x)),neg=a=>scale(a,2), key=a=>a.join("");
const dot=(a,b)=>mod(a.reduce((s,x,j)=>s+x*b[j],0));
function pivot(v){return v.findIndex(x=>x!==0);}
function reduce(v,b){let u=v.slice();for(const w of b){let c=u[pivot(w)];if(c)u=sub(u,scale(w,c));}return u;}
function insert(b,v){let u=reduce(v,b),p=pivot(u);if(p<0)return false;if(u[p]===2)u=scale(u,2);b.push(u);b.sort((a,c)=>pivot(a)-pivot(c));return true;}
function basis(vs){const b=[];for(const v of vs)insert(b,v);return b;}
function nullspace(rows,n){const a=basis(rows),ps=a.map(pivot),out=[];
 for(let j=0;j<n;j++)if(!ps.includes(j)){let v=z(n);v[j]=1;for(let i=a.length-1;i>=0;i--){v[ps[i]]=mod(-dot(a[i],v));}out.push(v);}return out;
}
function monoms(d,h){const a=[];function rec(v,left){if(v.length===d){a.push(v);return;}for(let x=0;x<=Math.min(2,left);x++)rec([...v,x],left-x);}
 rec([],h);return a.sort((u,v)=>u.reduce((a,b)=>a+b,0)-v.reduce((a,b)=>a+b,0)||key(u).localeCompare(key(v)));
}
function engine(d,h){
 const M=monoms(d,h), D=M.length, pos=new Map(M.map((a,i)=>[key(a),i]));
 const deg=a=>a.reduce((s,x)=>s+x,0);
 const phi=v=>M.map(a=>mod(a.reduce((s,x,j)=>s*(x===0?1:x===1?v[j]:v[j]*v[j]),1)));
 const copro=M.map(a=>{const arr=[];function rec(b,c){let j=b.length;if(j===d){let g=a.map((x,k)=>x-b[k]);arr.push([pos.get(key(b)),pos.get(key(g)),c]);return;}for(let x=0;x<=a[j];x++)rec([...b,x],mod(c*(a[j]===2&&x===1?2:1)));}rec([],1);return arr;});
 const bilinear=(u,v)=>copro.map(terms=>mod(terms.reduce((s,[i,j,c])=>s+c*u[i]*v[j],0)));
 const translate=(B,v)=>basis(B.map(u=>bilinear(u,phi(v))));
 const minus=(B)=>basis(B.map(u=>u.map((v,j)=>deg(M[j])%2?mod(-v):v)));
 const sumSpan=(A,B)=>basis(A.flatMap(u=>B.map(v=>bilinear(u,v))));
 const kindex=(i,k)=>{const a=M[i].slice();a[k]++;if(a[k]===3)a[k]=1;return pos.get(key(a));};
 return {d,h,M,D,phi,bilinear,translate,minus,sumSpan,deg,kindex};
}
function paths(g,E){
 const n=g.length,L=[],R=[];
 for(let i=0;i<n;i++)L[i]=g[i].map(v=>i?E.translate(basis(L[i-1].flat()),v):[E.phi(v)]);
 for(let i=n-1;i>=0;i--)R[i]=g[i].map(v=>i<n-1?E.translate(basis(R[i+1].flat()),v):[E.phi(v)]);
 return {L,R};
}
// Find a coordinate reduction map in an independent quotient feature basis;
// Gaussian augmentations track the coefficients in original chosen basis.
function coordinates(v,B){
 const a=B.map((u,i)=>[u.slice(),Array.from({length:B.length},(_,j)=>i===j?1:0)]);
 const p=[];
 for(let i=0;i<a.length;i++){let [u,c]=a[i];
  for(const [w,b] of p){const k=u[pivot(w)];if(k){u=sub(u,scale(w,k));c=sub(c,scale(b,k));}}
  if(pivot(u)<0)throw Error("dependent");
  if(u[pivot(u)]===2){u=scale(u,2);c=scale(c,2);}
  p.push([u,c]);p.sort((a,b)=>pivot(a[0])-pivot(b[0]));
 }
 let u=v.slice(),c=z(B.length);
 for(const [w,b] of p){const k=u[pivot(w)];if(k){u=sub(u,scale(w,k));c=add(c,scale(b,k));}}
 return pivot(u)<0?c:null;
}
function hullZeroList(E,A,B,low){
 const J=basis([...nullspace(A,E.D),...nullspace(B,E.D)]);
 const e=i=>{const v=z(E.D);v[i]=1;return v;};
 const unit=reduce(e(0),J);if(pivot(unit)<0)return {closed:true,r:0,points:[]};
 const cols=[],inds=[],indep=[];
 for(let i=0;i<E.D;i++)if(E.deg(E.M[i])<=low){const w=reduce(e(i),J);if(insert(indep,w)){cols.push(w);inds.push(i);}}
 const r=cols.length, ops=[];
 for(let k=0;k<E.d;k++){
  const T=[];
  for(const i of inds){const j=E.kindex(i,k);if(j===undefined)throw Error("missing product");const c=coordinates(reduce(e(j),J),cols);if(!c)return {closed:false,r};T.push(c);}
  ops.push(T);
 }
 let nodes=[{s:[],B:Array.from({length:r},(_,i)=>{let v=z(r);v[i]=1;return v;})}],maxNodes=1;
 for(let k=0;k<E.d;k++){
  const next=[];
  for(const node of nodes)for(let val=0;val<3;val++){
   const eq=Array.from({length:r},(_,j)=>node.B.map(w=>mod(dot(w,ops[k][j])-val*w[j])));
   const ns=nullspace(eq,node.B.length),V=ns.map(c=>node.B.reduce((a,w,i)=>add(a,scale(w,c[i])),z(r)));
   if(V.some(v=>v[0]!==0))next.push({s:[...node.s,val],B:V});
  }
  nodes=next;maxNodes=Math.max(maxNodes,nodes.length);if(nodes.reduce((a,n)=>a+n.B.length,0)>r)throw Error("dimension");
 }
 const points=nodes.map(n=>n.s).filter(s=>J.every(j=>dot(j,E.phi(s))===0));
 return {closed:true,r,points,maxNodes};
}
function allSums(g){let a=[z(g[0][0].length)];for(const states of g){const b=new Map();for(const u of a)for(const v of states){const w=add(u,v);b.set(key(w),w);}a=[...b.values()];}return a;}
function sameBasis(a,b){return a.length===b.length&&basis([...a,...b]).length===a.length;}
const result=[];
// Exact coalgebra and an actual independent two-shore sum basis test.
for(const d of [2,3])for(const h of [1,2,3]){
 const E=engine(d,h),S=[z(d),Array(d).fill(1),Array.from({length:d},(_,i)=>i%3)],
 T=[Array(d).fill(2),Array.from({length:d},(_,i)=>(i+1)%3)];
 for(const s of S)for(const t of T)if(key(E.bilinear(E.phi(s),E.phi(t)))!==key(E.phi(add(s,t))))throw Error("coalgebra");
 const a=E.sumSpan(basis(S.map(E.phi)),basis(T.map(E.phi))),b=basis(S.flatMap(s=>T.map(t=>E.phi(add(s,t)))));
 if(!sameBasis(a,b))throw Error("span");
 result.push({control:"coalgebra",d,h,D:E.D,rank:a.length});
}
// Four GF3 projective line signs. Affine hull conditioning does not reject
// any adjacent pair; degree2 target feature span rejects all twelve pairs.
{
 const g=[[2,2],[2,1],[1,0],[0,1]].map(v=>[v,neg(v)]);
 const r=[];
 for(const h of [1,2]){
  const E=engine(2,h),{L,R}=paths(g,E);let reject=0;
  for(let i=0;i<g.length-1;i++)for(const A of L[i])for(const B of R[i+1])if(pivot(reduce(E.phi(z(2)),E.sumSpan(A,B)))>=0)reject++;
  r.push({h,rejectedAdjacentPairs:reject});
 }
 if(r[0].rejectedAdjacentPairs!==0||r[1].rejectedAdjacentPairs!==12)throw Error("strict higher degree");
 result.push({control:"projective_no_boolean",...{r}});
}
// Binary X × AMO Y versus AMO X × binary Y, central cut.
for(const m of [1,2,3]){
 const d=2*m,E=engine(d,3),e=i=>{const v=z(d);v[i]=1;return v;};
 const A=Array.from({length:m},(_,i)=>[z(d),e(i)]);
 A.push([z(d),...Array.from({length:m},(_,i)=>e(m+i))],[z(d)]);
 const B=[[z(d)],[z(d),...Array.from({length:m},(_,i)=>neg(e(i)))]];
 for(let i=0;i<m;i++)B.push([z(d),neg(e(m+i))]);
 const g=[...A,...B],{L,R}=paths(g,E),central=A.length-1;
 const S=allSums(A),T=allSums(B).map(neg),intersection=S.filter(s=>new Set(T.map(key)).has(key(s)));
 if(!sameBasis(L[central][0],basis(S.map(E.phi)))||!sameBasis(E.minus(R[central+1][0]),basis(T.map(E.phi))))throw Error("shore span");
 let filters=0, maxList=0, maxRank=0, centralRank=-1, centralCount=-1;
 for(let i=0;i<g.length-1;i++)for(let s=0;s<g[i].length;s++)for(let t=0;t<g[i+1].length;t++){
  const a=L[i][s],b=E.minus(R[i+1][t]),r=hullZeroList(E,a,b,2);
  if(!r.closed)throw Error("closure failed "+JSON.stringify({m,i,s,t,r}));
  // Verify all actual attainable matching sums are listed, no duplicates.
  const ls=allSums([...g.slice(0,i),[g[i][s]]]),rs=allSums([[g[i+1][t]],...g.slice(i+2)]).map(neg),rm=new Set(rs.map(key)),is=ls.filter(v=>rm.has(key(v))),em=new Set(r.points.map(key));
  if(em.size!==r.points.length||is.some(v=>!em.has(key(v)))||r.points.length!==is.length)throw Error("exact cut hull mismatch");
  filters++;maxList=Math.max(maxList,r.points.length);maxRank=Math.max(maxRank,r.r);
  if(i===central){centralRank=r.r;centralCount=r.points.length;}
 }
 // Brute exact tuple count, including zero connector states.
 let count=0;function rec(i,s){if(i===g.length){if(s.every(x=>x===0))count++;return;}for(const u of g[i])rec(i+1,add(s,u));}rec(0,z(d));
 if(S.length!==2**m*(m+1)||T.length!==S.length||intersection.length!==(m+1)**2||centralCount!==intersection.length||centralRank!==intersection.length||count!==intersection.length)throw Error("AMO block");
 result.push({control:"binary_AMO_both_shores",m,D:E.D,shore:S.length,affineWidth:d,centralRank,centralCount,filters,maxList,maxRank,count,bruteTuples:(2**m*(m+1))**2});
}
console.log(JSON.stringify(result,null,2));