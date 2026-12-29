'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}


const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),sq=x=>mul(x,x),cross=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
const rho=e=>div(add(ONE,e),sub(ONE,e));
function compat1(P,Qq,e){
 let threshold=rho(e);
 for(let x of P){
  let d=Qq.map(q=>abs(sub(q,x))).sort(cmp);
  if(cmp(d[d.length-1],mul(threshold,d[0]))>0)return false;
 }
 return true;
}
function nearest1(P,q,order){
 let d=P.map(x=>abs(sub(x,q))),best=order[0];
 for(let i of order)if(cmp(d[i],d[best])<0)best=i;
 return best;
}
function lower1(e){
 let a=mul(HALF,add(HALF,e)),P=[Z,ONE],qs=[mul(Q(-1),a),a,sub(ONE,a),add(ONE,a)];
 assert(cmp(a,HALF)>0&&cmp(a,ONE)<0,'a in (.5,1)');
 assert(compat1(P,qs,e),'one common transcript');
 assert(eq(abs(sub(qs[0],P[0])),abs(sub(qs[1],P[0]))),'left exact pair');
 assert(eq(abs(sub(qs[2],P[1])),abs(sub(qs[3],P[1]))),'right exact pair');
 let winners=qs.map(q=>nearest1(P,q,[0,1]));
 assert(winners.join(',')==='0,1,0,1','opposite unique winners');
 for(let q of qs){let d=P.map(x=>abs(sub(q,x)));assert(!eq(d[0],d[1])&&cmp(minQ(d[0],d[1]),ONE)<0,'unique and covered');}
 return {e:e.join('/'),a:a.join('/'),winners};
}
function zero1(e){
 const t=div(e,Q(4)),P=[Z,ONE],qs=[sub(HALF,t),add(HALF,t)];
 assert(compat1(P,qs,e),'zero common transcript');assert(nearest1(P,qs[0],[0,1])!==nearest1(P,qs[1],[0,1]),'zero diff');
 return e.join('/');
}
function controls1(){
 let banks=0,pairs=0,badBoundary=0,bothCombinations=0,subcritical=0;
 for(let n=2;n<=7;n++)for(let mask=0;mask<(1<<(n-1));mask++){
  let P=[Z];for(let j=0;j<n-1;j++)P.push(add(P[j],Q(mask&(1<<j)?2:1)));
  let orders=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];
  for(let k=1;k<n-1;k++)orders.push([k,...Array.from({length:n},(_,i)=>i).filter(i=>i!==k)]);
  for(let order of orders){
   let sides=[];
   for(let ix of [0,n-1]){
    let bad=[];
    for(let j=0;j<=40;j++){
     let r=Q(j,40),qs=[sub(P[ix],r),add(P[ix],r)];pairs++;
     if(nearest1(P,qs[0],order)===nearest1(P,qs[1],order))continue;
     let d=ix===0?sub(P[1],P[0]):sub(P[n-1],P[n-2]);
     assert(cmp(mul(Q(2),r),d)>=0,'different answer needs r>=gap/2');
     for(let e of [Q(1,100),Q(1,4),Q(49,100),Q(499,1000)]){assert(!compat1(P,qs,e),'subcritical bad pair impossible');subcritical++;}
     if(compat1(P,qs,HALF)){assert(eq(mul(Q(2),r),d),'boundary exact midpoint');bad.push(qs);badBoundary++;}
    }
    sides.push(bad);
   }
   for(let a of sides[0])for(let b of sides[1]){assert(!compat1(P,a.concat(b),HALF),'cannot have both bad under common transcript');bothCombinations++;}
   banks++;
  }
 }
 return {banks,pairs,badBoundary,bothCombinations,subcritical};}
function reflect(q,a,b){const v=minus(b,a);return minus(plus(a,scale(v,mul(Q(2),div(dot(minus(q,a),v),dot(v,v))))),minus(q,a));}
function hull(P){let a=P.slice().sort((p,q)=>cmp(p[0],q[0])||cmp(p[1],q[1]));const half=a=>{let H=[];for(let p of a){while(H.length>=2&&cmp(cross(minus(H[H.length-1],H[H.length-2]),minus(p,H[H.length-1])),Z)<=0)H.pop();H.push(p);}return H;};return half(a).slice(0,-1).concat(half(a.slice().reverse()).slice(0,-1));}
function clip(H,n,b){let R=[];for(let i=0;i<H.length;i++){let p=H[i],q=H[(i+1)%H.length],u=sub(dot(p,n),b),v=sub(dot(q,n),b),ui=cmp(u,Z)<=0,vi=cmp(v,Z)<=0;if(ui)R.push(p);if(ui!==vi)R.push(plus(p,scale(minus(q,p),div(u,sub(u,v)))));}return R;}
function lower2(P,inner,h,e){
 let qs=[],strict=0,mirror=0,rangeChecks=0,winners=[];
 const dist=(a,b)=>dot(minus(a,b),minus(a,b));
 for(let j=0;j<3;j++){
  let a=P[(j+1)%3],b=P[(j+2)%3],q=inner[j],r=reflect(q,a,b);
  qs.push(q,r);assert(eq(dist(q,a),dist(r,a))&&eq(dist(q,b),dist(r,b)),'literal reflection distance');mirror+=2;
  for(let z of [q,r]){
   let V=P.map((x,i)=>({i,d:dist(x,z)})).sort((a,b)=>cmp(a.d,b.d));
   assert(cmp(V[0].d,V[1].d)<0,'strict unique winner');strict+=2;winners.push(V[0].i);
  }
  assert(winners[2*j]===j&&winners[2*j+1]!==j,'omitted probe changes winner');
 }

 // Second reflection in the outer chord supplies a common first reading
 // for an adaptive strategy whose first exact probe is p2.
 const q0b=reflect(inner[1],P[1],P[2]);
 const dv=P.map((p,i)=>({i,d:dist(p,q0b)})).sort((a,b)=>cmp(a.d,b.d));
 assert(dv[0].i===0&&cmp(dv[0].d,dv[1].d)<0,'second outer-chord reflection winner');strict+=2;winners.push(0);
 assert(eq(dist(q0b,P[1]),dist(inner[1],P[1]))&&eq(dist(q0b,P[2]),dist(inner[1],P[2])),'second chord exact reflection');mirror+=2;
 qs.push(q0b);
 // Adaptive tree: qs=(q0a,q2,q1,q1prime,q2,q2prime,q0b).
 // Each row gives first probe, common first response anchor, and ambiguous
 // pair for each possible different second probe.
 const branches=[
  {first:0,anchor:2,cases:[{second:1,pair:[4,5]},{second:2,pair:[2,3]}]},
  {first:1,anchor:4,cases:[{second:0,pair:[4,5]},{second:2,pair:[0,1]}]},
  {first:2,anchor:2,cases:[{second:0,pair:[2,3]},{second:1,pair:[2,6]}]}
 ];
 let adaptiveChecks=0;
 for(let b0 of branches)for(let c of b0.cases){let [i,j]=c.pair;
  assert(winners[i]!==winners[j]&&eq(dist(qs[i],P[b0.first]),dist(qs[b0.anchor],P[b0.first]))&&eq(dist(qs[j],P[b0.first]),dist(qs[b0.anchor],P[b0.first])),'bad branch common first');
  assert(eq(dist(qs[i],P[c.second]),dist(qs[j],P[c.second])),'bad branch common second');adaptiveChecks+=4;
 }
 let minSep=ONE;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let d=dist(P[i],P[j]);minSep=minQ(minSep,d);assert(cmp(d,sq(h))>=0,'separated');}
 const H=hull(P.concat(qs)),V=[];
 let maxCover=Z;
 for(let i=0;i<3;i++){
  let R=H;for(let j=0;j<3;j++)if(j!==i)R=clip(R,scale(minus(P[j],P[i]),Q(2)),sub(dot(P[j],P[j]),dot(P[i],P[i])));
  for(let z of R){let d=dist(z,P[i]);assert(cmp(d,sq(h))<=0,'literal convex hull covered');if(cmp(d,maxCover)>0)maxCover=d;V.push(z);}
 }
 const ranges=[];
 for(let i=0;i<3;i++){
  let ds=qs.map(q=>dist(P[i],q)).sort(cmp),ratio=div(ds[ds.length-1],ds[0]);
  assert(cmp(ratio,sq(rho(e)))<0,'all six common relative reports');rangeChecks++;ranges.push(ratio.join('/'));
 }
 return {P:P.map(v=>v.map(x=>x.join('/'))),inner:inner.map(v=>v.map(x=>x.join('/'))),queries:qs.map(v=>v.map(x=>x.join('/'))),h:h.join('/'),epsilon:e.join('/'),winners,maxCover:maxCover.join('/'),minSep:minSep.join('/'),maxCoverVertices:V.length,mirror,strict,rangeChecks,ranges,adaptiveChecks,branches};
}

function unit(t){const den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(Q(2),t),den)];}
function unitLower(n,e){
 const P=[ [Z,Z],[ONE,Z],unit(Q(56712818196177n,10000000000000n)) ];
 const q1=unit(sub(Q(5773502691896n,10000000000000n),Q(1,n)));
 const q2=unit(add(Q(11917535925942n,10000000000000n),Q(1,n)));
 const q0=reflect(q2,P[1],P[2]);
 const a=lower2(P,[q0,q1,q2],ONE,e);
 assert(a.winners.join(',')==='0,2,1,0,2,0,0','strict analytic winners');
 assert(P.concat([q0,q1,q2],a.queries.map(v=>v.map(x=>{let [n,d]=x.split('/');return Q(n,d)}))).every(x=>cmp(dot(x,x),ONE)<=0),'whole convex region contained in central unit disk');
 a.n=n;return a;
}

function upper2Polynomial(){
 const B=Q(8,5),u=mul(HALF,sub(sq(B),ONE)),D=sub(B,ONE);
 assert(eq(u,Q(39,50))&&eq(D,Q(3,5)),'endpoint constants');
 assert(cmp(Q(9,175),Q(1,16))<0,'small z<1/4');
 assert(cmp(Q(36,975),sq(Q(11,50)))<0,'smallest a upper z<11/50');
 assert(cmp(sub(Q(9,4),sq(Q(77,100))),sq(Q(5,4)))>0,'large a outside z>5/4');
 assert(cmp(Q(27,16),sq(Q(5,4)))>0,'large a inside z>5/4');
 assert(cmp(Q(15,16),sq(Q(19,20)))>0,'X lower >-1/20');
 assert(cmp(Q(15,16),sq(Q(7,25)))>0,'horizontal component positive');
 assert(cmp(sub(ONE,sq(Q(7,25))),Q(1,16))>0,'vertical component positive');
 assert(cmp(minQ(Q(25,32),sub(Q(25,16),u)),Q(1,4))>0,'upper small case z>1/4');
 assert(eq(sub(ONE,u),Q(11,50)),'smallest a lower z>=11/50');
 return {B:B.join('/'),u:u.join('/'),D:D.join('/'),checks:10};
}
function upper2Geometry(){
 const B=Q(8,5),B2=sq(B),dist=(v,w)=>dot(minus(v,w),minus(v,w));let seed=891237;
 const rand=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;};
 let banks=0,outside=0,comp=0,small=0,medium=0,large=0;
 for(let j=0;j<1600;j++){
  const C=unit(Q(rand(2001)-1000,100)),P=[C],q=[Z,Z];
  for(let k=0;k<500&&P.length<3+j%4;k++){
   const p=[Q(rand(65)-32,20),Q(rand(65)-32,20)],r=dot(p,p);
   if(cmp(r,ONE)<=0||cmp(r,B2)>0||P.some(x=>cmp(dist(p,x),ONE)<0))continue;
   P.push(p);
  }
  if(P.length<3)continue;banks++;
  let a=0,b=1,d=dist(P[a],P[b]);
  for(let i=0;i<P.length;i++)for(let k=i+1;k<P.length;k++){
   const x=dist(P[i],P[k]);if(cmp(x,d)<0){a=i;b=k;d=x;}
  }
  if(!a||!b)continue;outside++;
  const r=reflect(q,P[a],P[b]),rc2=dist(r,C);
  assert(cmp(abs(sub(rc2,ONE)),sub(B,ONE))>0,'nearest outsider forces incompatible common report');
  assert(eq(dist(q,P[a]),dist(r,P[a]))&&eq(dist(q,P[b]),dist(r,P[b])),'literal mirror');comp+=3;
  if(cmp(d,Q(25,16))<=0)small++;else if(cmp(d,Q(9,4))<=0)medium++;else large++;
 }
 return {banks,outside,comp,small,medium,large};
}
function threshold2(){
 let poly=r=>add(sub(mul(sq(r),r),mul(Q(3),r)),ONE);
 let lo=Q(2101383127n,10000000000n),hi=Q(2101383128n,10000000000n);
 assert(cmp(poly(rho(lo)),Z)<0&&cmp(poly(rho(hi)),Z)>0,'algebraic root interval');
 return [lo.join('/'),hi.join('/')];
}
function run(){
 let controls=controls1(),e=[Q(501,1000),Q(51,100),Q(3,5),Q(3,4),Q(99,100),Q(500001,1000000),Q(500000001,1000000000)],lower=e.map(lower1),zero=[Q(1,1000000),Q(1,100),Q(1,10),HALF,Q(3,4)].map(zero1);

 let plane=[
   unitLower(1000,Q(211,1000)),unitLower(10000,Q(2103,10000)),
   unitLower(100000,Q(21015,100000)),unitLower(1000000,Q(21014,100000)),
   unitLower(10000000,Q(210139,1000000)),unitLower(100000000,Q(2101384,10000000)),
   unitLower(1000000000,Q(21013832,100000000)),unitLower(10000000000,Q(210138314,1000000000))];
 let upper=upper2Polynomial(),upperGeom=upper2Geometry(),bracket=threshold2();
 return {controls,lower,zero,plane,upper,upperGeom,bracket,stats:{...controls,lower1D:lower.length,zero1D:zero.length,physical2D:plane.length,exact2DMirrors:plane.reduce((s,x)=>s+x.mirror,0),exact2DSigns:plane.reduce((s,x)=>s+x.strict,0),adaptiveChecks:plane.reduce((s,x)=>s+x.adaptiveChecks,0),exact2DCoverVertices:plane.reduce((s,x)=>s+x.maxCoverVertices,0),upperPoly:upper.checks,upperGeomBanks:upperGeom.banks,upperGeomOutsiders:upperGeom.outside,upperGeomChecks:upperGeom.comp}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));