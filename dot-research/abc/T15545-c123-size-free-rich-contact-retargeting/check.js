"use strict";
const S={assertions:0,localCovers:0,localLabels:0,capCenterCandidates:0,exactCapSigns:0,
  selectedCaps:0,maxLocalMultiplicity:0,realBallRetargets:0,realBallSigns:0,
  realS3Retargets:0,realS3Signs:0,geometryParentBanks:0,parentOverlapSumChecks:0,
  parentHighPairs:0,weightedEnergyChecks:0,diagonalOrHighSubedgePairs:0,maxParentActiveSize:0};
function ok(v,m){if(!v)throw Error(m);S.assertions++}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,R(-b[0],b[1])),
mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),
cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),
dis=(a,b)=>norm(a.map((x,i)=>sub(x,b[i]))), scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),
min=a=>a.reduce((x,y)=>cmp(x,y)<=0?x:y),max=a=>a.reduce((x,y)=>cmp(x,y)>=0?x:y,z);
function pow(x,n){let v=one;for(let i=0;i<n;i++)v=mul(v,x);return v}
const mask=a=>a.reduce((m,i)=>m|(1n<<BigInt(i)),0n),has=(m,i)=>!!(m&(1n<<BigInt(i)));
function pop(x){let n=0;for(;x;x&=x-1n)n++;return n}
function labels(m,n){return Array.from({length:n},(_,i)=>i).filter(i=>has(m,i))}
let seed=327172;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function cover(P,ids,k){
 const A=ids.map(i=>P[i]),n=A.length,D=A[0].length;
 ok(n>=k&&k>=1,"local k feasible");
 let delta=R(1,1024);
 if(n>=2){
   const ds=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ds.push(dis(A[i],A[j]));
   const sep2=min(ds);while(cmp(mul(R(1000000*D),sq(delta)),sep2)>=0)delta=mul(delta,R(1,2));
 }
 const balls=[];
 for(let i=0;i<n;i++){
   let center,distances,L=n*n+3,tries=0;
   while(true){
     if(++tries>50000)throw Error("generic perturbation unexpectedly failed");
     center=plus(A[i],Array.from({length:D},()=>mul(delta,R(rand(2*L+1)-L,L))));
     distances=A.map(p=>dis(p,center));const d=distances.slice().sort(cmp);
     S.capCenterCandidates++;
     if(d.every((x,j)=>j===0||cmp(x,d[j-1])>0))break
   }
   const ordered=distances.slice().sort(cmp),radius2=k<n?mul(R(1,2),add(ordered[k-1],ordered[k])):add(ordered[k-1],R(1,8));
   const hit=[];
   for(let j=0;j<n;j++){ok(cmp(distances[j],radius2)!==0,"strict local cap");if(cmp(distances[j],radius2)<0)hit.push(ids[j]);S.exactCapSigns++}
   ok(hit.length===k&&hit.includes(ids[i]),"exact cap and own label");
   balls.push({i:ids[i],center,radius2,hit:mask(hit)})
 }
 balls.sort((a,b)=>cmp(b.radius2,a.radius2));let selected=[],covered=0n,degree=Array(P.length).fill(0);
 for(const a of balls)if(!has(covered,a.i)){
   selected.push(a);covered|=a.hit;for(const v of ids)if(has(a.hit,v))degree[v]++
 }
 const C=1+4**D;for(const v of ids){ok(degree[v]>=1&&degree[v]<=C,"greedy bounded overlap");S.maxLocalMultiplicity=Math.max(S.maxLocalMultiplicity,degree[v])}
 S.localCovers++;S.localLabels+=n;S.selectedCaps+=selected.length;return selected
}
function powerBall(p,b){return sub(dis(p,b.center),b.radius2)}
function linEval(p,Q){return add(dot(p,Q.u),Q.d)}
function evalPower(p,Q,mode){return mode==="ball"?add(norm(p),linEval(p,Q)):linEval(p,Q)}
function retarget(P,active,e,parent,cap,mode){
 const q={u:scale(cap.center,R(-2)),d:sub(norm(cap.center),cap.radius2)};
 if(mode==="cap")q.d=add(q.d,one); // unit S3 points, affine actual cap power
 let eps=R(1,2);
 const outside=labels(active&~e,P.length);
 for(const i of outside){
   const pe=evalPower(P[i],parent,mode),pq=evalPower(P[i],q,mode);
   ok(cmp(pe,z)>0,"actual parent outside gap");
   if(cmp(pq,pe)<0){const bound=div(pe,mul(R(2),sub(pe,pq)));if(cmp(bound,eps)<0)eps=bound}
 }
 const mix={u:plus(scale(parent.u,sub(one,eps)),scale(q.u,eps)),d:add(mul(parent.d,sub(one,eps)),mul(q.d,eps))};
 if(mode==="ball"){
   const center=scale(mix.u,R(-1,2)),radius2=sub(norm(center),mix.d);
   ok(cmp(radius2,z)>0,"retarget true positive radius");
   for(const i of labels(active,P.length)){
     const pred=has(cap.hit,i),v=evalPower(P[i],mix,mode);
     ok(cmp(v,powerBall(P[i],{center,radius2}))===0,"physical ball power");
     ok(cmp(v,z)!==0&&(cmp(v,z)<0)===pred,"retarget true ball trace");S.realBallSigns++;
   }
   S.realBallRetargets++;
 }else{
   for(const i of labels(active,P.length)){const v=linEval(P[i],mix);ok(cmp(v,z)!==0&&(cmp(v,z)<0)===has(cap.hit,i),"retarget true affine S3 cap");S.realS3Signs++}
   S.realS3Retargets++;
 }
}
function bank(P,faces,mode,caseId,k){
 const active=mask(Array.from({length:P.length},(_,i)=>i).filter(i=>caseId===0||(i*7+caseId)%4!==0)),
  ids=labels(active,P.length),N=ids.length,
  E=faces.map((f,j)=>({m:f.m&active,Q:f.Q,w:R(1+j%4)})).filter(e=>pop(e.m)>=k);
 if(!E.length)return;
 let H=[],d=Array(P.length).fill(z),d1=Array(P.length).fill(z),C=1+4**P[0].length;
 for(let i=0;i<E.length;i++){
   const e=E[i],U=labels(e.m,P.length),m=U.length;S.maxParentActiveSize=Math.max(S.maxParentActiveSize,m);
   let degreeOverlap=0;for(let j=0;j<E.length;j++)if(j!==i){const a=pop(e.m&E[j].m);if(a>=3){degreeOverlap+=a;S.parentHighPairs++}}
   ok(degreeOverlap<=12*m,"active parent high-overlap SUM");S.parentOverlapSumChecks++;
   for(const v of U)d[v]=add(d[v],e.w);
   for(const a of cover(P,U,k)){
     retarget(P,active,e.m,e.Q,a,mode);
     H.push({m:a.hit,w:e.w,parent:i});for(const v of labels(a.hit,P.length))d1[v]=add(d1[v],e.w)
   }
 }
 for(const i of ids)ok(cmp(d1[i],d[i])>=0&&cmp(d1[i],mul(R(C),d[i]))<=0,"inherited incidence degree interval");
 const dbar=div(sum(d),R(N)),dbar1=div(sum(d1),R(N)),K2=div(sum(d.map(sq)),mul(R(N),sq(dbar))),
 K21=div(sum(d1.map(sq)),mul(R(N),sq(dbar1)));
 ok(cmp(K21,mul(R(C*C),K2))<=0,"degree energy transfer");
 const p=R(1,3),Ptot=mul(p,R(N)),Wmax=max(H.map(f=>div(f.w,pow(sub(one,p),k)))),mu=mul(Ptot,dbar1);
 let Q=z,exc=z;
 for(const f of H)for(const g of H){
   const overlap=pop(f.m&g.m),term=div(mul(mul(R(overlap),p),mul(f.w,g.w)),pow(sub(one,p),overlap));
   Q=add(Q,term);if(overlap>=3){exc=add(exc,term);S.diagonalOrHighSubedgePairs++}
 }
 ok(cmp(exc,mul(R(13*C*C),mul(Wmax,mu)))<=0,"independent parent-size exceptional energy");
 const energy=div(mul(Ptot,Q),sq(mu)),bound=add(mul(R(9),K21),div(mul(R(13*C*C),Wmax),dbar1));
 ok(cmp(energy,bound)<=0,"exact normalized mixed face energy");
 S.weightedEnergyChecks++;S.geometryParentBanks++;
}
function tuples(a){if(!a.length)return [[]];return a[0].flatMap(x=>tuples(a.slice(1)).map(y=>[x,...y]))}
function cuboid(coords){
 const P=tuples(coords).map(p=>p.map(x=>R(x))),opts=coords.map(C=>C.flatMap((x,i)=>i+1<C.length?[[x],[x,C[i+1]]]:[[x]])),F=[];
 for(const O of tuples(opts)){
   if(O.every(a=>a.length===1))continue;
   const c=O.map(a=>R(a[0]+a[a.length-1],2)),r2=R(O.reduce((s,a)=>s+(a[a.length-1]-a[0])**2,0),4),
     Q={u:scale(c,R(-2)),d:sub(norm(c),r2)},v=[];
   for(let i=0;i<P.length;i++){const p=evalPower(P[i],Q,"ball");ok(cmp(p,z)>=0,"actual empty cube sphere");if(!cmp(p,z))v.push(i)}
   F.push({m:mask(v),Q})
 }
 for(let k of [2,3,5])for(let c of [0,1])bank(P,F,"ball",c,k)
}
cuboid([[0,2,5],[0,3,7],[0,4,9]]);
// one rich actual empty spherical parent, many tied distances.
const C=[];
for(let t=-10;t<=10;t++){let a=R(t),den=add(one,sq(a));C.push([div(sub(one,sq(a)),den),div(mul(R(2),a),den),z])}
for(let k of [2,5,10])bank(C,[{m:mask(C.map((_,i)=>i)),Q:{u:[z,z,z],d:R(-1)}}],"ball",0,k);
// Rational inscribed product polygon faces.
function product(){
 const A=[[one,z],[z,one],[R(-1),z],[z,R(-1)]],
 B=[[one,z],[R(3,5),R(4,5)],[z,one],[R(-1),z],[z,R(-1)]],
 Ap=A.map(a=>scale(a,R(3,5))),Bp=B.map(a=>scale(a,R(4,5))),P=Ap.flatMap(a=>Bp.map(b=>a.concat(b)));
 for(const p of P)ok(cmp(norm(p),one)===0,"unit S3 product");
 function faces(C){
  const ids=C.map((_,i)=>i),L=ids.map(i=>({ids:[i],n:C[i],b:norm(C[i])}));
  for(const i of ids){const j=(i+1)%C.length,n=plus(C[i],C[j]);L.push({ids:[i,j],n,b:dot(n,C[i])})}
  L.push({ids,n:[z,z],b:z});return L
 }
 const F=[];
 for(const a of faces(Ap))for(const b of faces(Bp)){
   if(a.ids.length===Ap.length&&b.ids.length===Bp.length)continue;
   const Q={u:scale(a.n.concat(b.n),R(-1)),d:add(a.b,b.b)},v=[];
   for(let i=0;i<P.length;i++){const p=linEval(P[i],Q);ok(cmp(p,z)>=0,"actual exposed face");if(!cmp(p,z))v.push(i)}
   F.push({m:mask(v),Q})
 }
 for(let k of [2,3,5])for(let c of [0,1])bank(P,F,"cap",c,k)
}
product();
console.log(JSON.stringify(S,null,2));