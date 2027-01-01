// Packet 267 exact local reflection physical lift mixtures.
let assertions=0, oldRanks=0, pairSigns=0, capCenters=0, coverChecks=0, conicChecks=0, clusterBanks=0, macroEdges=0, facetSigns=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const norm2=a=>dot(a,a),dist2=(a,b)=>norm2(vs(a,b));
const bit=i=>1n<<BigInt(i),lc=(a,b)=>a/gcd(a,b)*b;
function homo(P){const h=[one,...P],D=h.reduce((a,b)=>lc(a,b[1]),1n);return h.map(b=>b[0]*(D/b[1]));}
const idot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function det(A){
 let M=A.map(r=>r.slice()),n=M.length,prev=1n,sign=1n;
 for(let k=0;k<n-1;k++){
  let j=k;while(j<n&&M[j][k]===0n)j++;
  if(j===n)return 0n;
  if(j!==k){[M[j],M[k]]=[M[k],M[j]];sign=-sign;}
  let p=M[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;
  for(let i=k+1;i<n;i++)M[i][k]=0n;
  prev=p;
 }
 return sign*M[n-1][n-1];
}
function* choose(n,k,j=0,s=[]){if(k===0){yield s;return}for(let i=j;i<=n-k;i++)yield*choose(n,k-1,i+1,[...s,i]);}
function stereo(x){const s=norm2(x),d=add(one,s);return [...x.map(v=>div(mul(R(2),v),d)),div(sub(s,one),d)];}
function moment(t){return [t,sq(t),mul(t,sq(t))];}
function facets(P){
 const H=P.map(homo),full=(1n<<BigInt(P.length))-1n,Fs=new Map();
 for(let ids of choose(P.length,4)){
  const M=ids.map(i=>H[i]),h=Array.from({length:5},(_,j)=>BigInt(j%2?-1:1)*det(M.map(row=>row.filter((_,i)=>i!==j))));
  if(h.every(v=>v===0n))continue;
  let pos=0n,negm=0n;
  for(let [i,v] of H.entries()){const sign=idot(h,v);facetSigns++;if(sign>0n)pos|=bit(i);else if(sign<0n)negm|=bit(i);}
  if(pos&&negm)continue;
  let zero=full&~(pos|negm);if(Fs.has(zero))continue;
  let hh=pos?h.map(v=>-v):h;
  ok(H.every(v=>idot(hh,v)<=0n),"actual facet support");
  Fs.set(zero,{mask:zero,h:hh});
 }
 return [...Fs.values()];
}
function conic(active,x){
 const hr=homo(x),v=hr.slice(1),den=hr[0];
 for(let ids of choose(active.length,4)){
  const cols=ids.map(i=>active[i].h.slice(1)),A=cols[0].map((_,j)=>cols.map(r=>r[j])),D=det(A);
  if(!D)continue;
  const a=ids.map((_,j)=>R(det(A.map((row,i)=>row.map((p,k)=>k===j?v[i]:p))),D*den));
  if(a.some(x=>cmp(x,z)<0))continue;
  const expr=x.map((_,j)=>sum(a.map((v,i)=>mul(v,R(cols[i][j])))));
  ok(expr.every((v,j)=>cmp(v,x[j])===0),"exact conic support normal");
  conicChecks++;return ids.map(i=>active[i]);
 }
 throw Error("no conic expression");
}
for(let N=5;N<=10;N++){
 const ts=Array.from({length:N},(_,i)=>R(i+1,N)),P=ts.map(t=>stereo(moment(t))),H=P.map(homo),delta=R(1n,2n**30n*BigInt(N)**40n),dd=sq(delta);
 const Fs=facets(P);
 ok(Fs.length===N*(N-3)/2,"cyclic facet count");
 for(let ids of choose(N,5)){ok(det(ids.map(i=>H[i]))!==0n,"old exact rank5");oldRanks++}
 for(let [i,j] of choose(N,2)){
  const a=ts[i],b=ts[j],s=add(a,b),p=mul(a,b),gamma=sub(add(one,mul(R(3),sq(s))),mul(R(2),p));
  for(let [k,t] of ts.entries()){
   let H=mul(mul(sq(sub(t,a)),sq(sub(t,b))),add(add(sq(t),mul(R(2),mul(s,t))),gamma));
   ok(cmp(H,z)===(k===i||k===j?0:1),"pair exact supporting polynomial");pairSigns++;
   if(k!==i&&k!==j)ok(cmp(H,R(1n,BigInt(N)**4n))>=0,"pair slack");
  }
 }
 // Finite rational test covering; exact whole-sphere cover is analytical.
 const test=[];
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)test.push(stereo([R(i),R(j),R(k)]));
 for(let t of ts){let x=moment(t);for(let a of [R(1,100),mul(delta,R(10)),div(delta,R(10))])test.push(stereo([add(x[0],a),x[1],x[2]]));}
 const byBand=new Map();
 for(let q of test){
  const d=P.reduce((a,p)=>{let b=dist2(q,p);return cmp(a,b)<=0?a:b},R(4));
  if(cmp(d,dd)<0)continue;
  let rr=dd,j=0;while(cmp(d,mul(R(4),rr))>=0){rr=mul(R(4),rr);j++}
  if(!byBand.has(j))byBand.set(j,{rr,qs:[]});byBand.get(j).qs.push(q);
 }
 let A=new Map();
 for(let {rr,qs} of byBand.values()){
  let centers=[];
  for(let q of qs)if(centers.every(x=>cmp(dist2(q,x),div(rr,R(16)))>0))centers.push(q);
  for(let q of qs)ok(centers.some(x=>cmp(dist2(q,x),div(rr,R(4)))<0),"finite band cap coverage");
  for(let x of centers){
   capCenters++;
   for(let p of P)ok(cmp(dist2(x,p),div(rr,R(4)))>0,"empty spherical cap strict");
   let j=0;for(let i=1;i<N;i++)if(cmp(dot(x,P[i]),dot(x,P[j]))>0)j=i;
   const active=Fs.filter(F=>(F.mask&bit(j))!==0n),sel=conic(active,x);
   for(let F of sel)A.set(F.mask,F);
   for(let q of qs)if(cmp(dist2(x,q),div(rr,R(4)))<0){
    ok(sel.some(F=>idot(F.h,homo(q))>0n),"actual old support halfspaces exclude test cap");coverChecks++;
   }
  }
 }
 for(let {qs} of byBand.values())for(let q of qs)ok([...A.values()].some(F=>idot(F.h,homo(q))>0n),"selected facets cover finite test");
 // True small clustered hull, not merely a sign-matrix approximation.
 if(N<=8){
   let Q=[],parent=[];
   for(let [j,t] of ts.entries()){
    let x=moment(t),u=div(delta,R(10));Q.push(P[j],stereo([add(x[0],u),sub(x[1],u),x[2]]));parent.push(j,j);
    ok(cmp(dist2(Q.at(-1),P[j]),dd)<0,"actual tiny cluster");
   }
   const G=facets(Q),full=(1n<<BigInt(Q.length))-1n,macro=new Set();
   for(let F of G){const parents=new Set(parent.filter((_,i)=>F.mask&bit(i)));ok(parents.size<=4,"true facet at most four parents");}
   for(let a=0;a<Q.length;a++)for(let b=0;b<a;b++)if(parent[a]!==parent[b]){
    let meet=full;for(let F of G)if((F.mask&bit(a))&&(F.mask&bit(b)))meet&=F.mask;
    if(meet===(bit(a)|bit(b)))macro.add([parent[a],parent[b]].sort((x,y)=>x-y).join(","));
   }
   ok(macro.size===N*(N-1)/2,"all true macro pair edges");
   ok(6*G.length>=macro.size,"actual facet count bound");
   macroEdges+=macro.size;clusterBanks++;
 }
}
console.log(JSON.stringify({scope:"272 short-bit true S3 neighborly supports, actual conic cap-cover subsets and clustered macro-edge hulls",oldRanks,pairSigns,capCenters,coverChecks,conicChecks,clusterBanks,macroEdges,facetSigns,assertions}));
