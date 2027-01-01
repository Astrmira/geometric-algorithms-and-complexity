let assertions=0,hereditarySubsets=0,weightedTrials=0,heavyRemovals=0,carrierRemovals=0,noExceptionTrials=0,iidTrials=0,iidDistinctSuccess=0,iidUniformSuccess=0,iidBothSuccess=0,tubeChecks=0,boundaryChecks=0,largeCircleChecks=0,coverBanks=0,coverPoints=0,coverCenters=0,lineLimitChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}

let seed=143731;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const pop=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
// All distinct subsets of cyclic interval family; every size-L cyclic interval averages exact L/M.
for(let M=6;M<=15;M++){let L=Math.ceil(M/4),ranges=[];for(let i=0;i<M;i++){let a=0;for(let j=0;j<L;j++)a|=1<<((i+j)%M);ranges.push(a);}
 for(let S=1;S<(1<<M);S++)if(pop(S)>=3){let best=Math.max(...ranges.map(x=>pop(x&S)));ok(4*best>=pop(S),"exact hereditary fractional interval capture on every distinct subset");hereditarySubsets++;}
}
// Certified weighted greedy cover with actual integer weights, both heavy and all-light cases.
for(let j=0;j<32;j++){
 let h=20+(j%5),M=j<16?200:10000,weights=Array.from({length:M},(_,i)=>j<16?(i%23===0?2000+rnd()%300:1+rnd()%7):1+rnd()%2),R0=weights.reduce((a,b)=>a+b,0),W=R0,H=0,C=0,dd=4,blocks=Array.from({length:4},(_,b)=>Array.from({length:M},(_,i)=>i).filter(i=>i%4===b));
 let maxw=Math.max(...weights),lightOnly=16*h*dd*maxw<=R0;
 while(dd*W>=R0){let idx=weights.findIndex(w=>16*h*w>W),old=W;
  if(idx>=0){W-=weights[idx];weights[idx]=0;H++;ok(16*h*W<(16*h-1)*old,"heavy exception decreases conditional total by 1/(16h)");}
  else{let sums=blocks.map(ids=>ids.reduce((a,i)=>a+weights[i],0)),b=sums.indexOf(Math.max(...sums));ok(4*sums[b]>=W,"light carrier captures quarter of residual");for(let i of blocks[b])weights[i]=0;W-=sums[b];C++;ok(4*W<=3*old,"carrier removes fixed mass fraction");}
 }
 ok(dd*W<R0,"greedy residual below prescribed delta");ok(H<=Math.ceil(16*h*Math.log(dd))+1&&C<=Math.ceil(Math.log(dd)/Math.log(4/3))+1,"interleaved removal count budgets");if(lightOnly){ok(H===0,"max weight threshold forbids exceptions throughout");noExceptionTrials++;}
 heavyRemovals+=H;carrierRemovals+=C;weightedTrials++;
}
// Weighted iid-position controls on all cyclic intervals simultaneously (prefix-sum exact comparisons).
for(let j=0;j<20;j++){
 let M=65536,h=1800,m=2*h,L=M/4,ww=Array.from({length:M},(_,i)=>1+((i*17+j*7)%3===0?1:0)),pref=[0];ww.forEach(x=>pref.push(pref[pref.length-1]+x));let W=pref[M],count=Array(M).fill(0);ok(16*h*Math.max(...ww)<=W,"atom probability control");
 for(let i=0;i<m;i++){let q=rnd()%W,a=0,b=M;while(b-a>1){let c=(a+b)>>1;if(pref[c]<=q)a=c;else b=c;}count[a]++;}
 let distinct=count.filter(x=>x>0).length;
 let ca=0,wa=0,di=0,maxD=0;for(let i=0;i<L;i++){ca+=count[i];wa+=ww[i];di+=count[i]>0?1:0;}
 let best=null;
 for(let a=0;a<M;a++){let diff=Math.abs(ca*W-wa*m);maxD=Math.max(maxD,diff);
  if(best===null||di>best.di)best={di,ca,wa};
  let b=(a+L)%M;ca+=count[b]-count[a];wa+=ww[b]-ww[a];di+=(count[b]>0?1:0)-(count[a]>0?1:0);
 }
 const ds=distinct>=h,uc=32*maxD<=m*W;
 if(ds)iidDistinctSuccess++;if(uc)iidUniformSuccess++;if(ds&&uc){iidBothSuccess++;ok(4*best.di>=distinct&&8*best.ca>=m,"distinct interval captures constant position fraction");ok(16*best.wa>=W,"empirical uniform estimate transfers actual weighted mass");}
 iidTrials++;
}
ok(iidBothSuccess>0&&noExceptionTrials>0&&heavyRemovals>0,"nontrivial weighted light/heavy and successful sample tests");
// True rational physical line and circle tubes. All tests include radial/axial boundary combinations.
function tubeCircle(p,c,n,R0,w){let y=minus(p,c),A=sub(norm(y),sq(dot(y,n))),L=sub(add(norm(y),sq(R0)),sq(w));return cmp(L,z)<=0||cmp(sq(L),mul(R(4),mul(sq(R0),A)))<=0;}
function unitCircle(t){let den=add(one,sq(t));return[div(sub(one,sq(t)),den),div(mul(R(2),t),den),z];}
for(let rad of [R(1,1024),R(1,3),R(1),R(17),R(100000)])for(let j=0;j<15;j++){
 let c=[neg(rad),R(j%3,7),R(j%4,11)],n=unit(3,2),u=unitCircle(R(j-7,j+11)),w=R(1,3000);
 for(let [dr,dz] of [[z,z],[w,z],[neg(w),z],[z,w],[z,neg(w)],[div(mul(R(3),w),R(5)),div(mul(R(4),w),R(5))],[w,w],[div(w,R(4)),div(w,R(3))]]){
  let rr=add(rad,dr);if(cmp(rr,z)<0)continue;
  let p=plus(c,plus(scale(u,rr),scale(n,dz))),dist2=add(sq(dr),sq(dz)),truth=cmp(dist2,sq(w))<=0;
  ok(tubeCircle(p,c,n,rad,w)===truth,"circle tube polynomial Boolean criterion vs exact radial/normal distance");tubeChecks++;if(cmp(dist2,sq(w))===0)boundaryChecks++;if(cmp(rad,R(10))>0)largeCircleChecks++;
  let y=minus(p,c),A=sub(norm(y),sq(dot(y,n)));ok(cmp(A,sq(rr))===0,"true orthogonal tangent projection exact");
  // Line along n: perpendicular coordinate squared exact.
  ok((cmp(A,sq(w))<=0)===(cmp(sq(rr),sq(w))<=0),"line tube polynomial criterion");
 }
}
// Uniform finite arc cover sample banks and exact large-radius tangent-line sag identity.
for(let rad of [R(1,100),R(1,2),R(1),R(5),R(100),R(10000)])for(let D of [R(1,10),R(1),R(2)])for(let w of [R(1,200),R(1,100),R(1,20)]){
 let center=[neg(rad),z,z],P=[],range=div(D,mul(R(8),rad));if(cmp(range,R(4))>0)range=R(4);
 for(let j=-120;j<=120;j++){let q=plus(center,scale(unitCircle(mul(range,R(j,120))),rad));if(cmp(norm(q),sq(D))<=0)P.push(q);
  // At origin the tangent is y-axis; exact sag is chord squared/(2R).
  ok(cmp(neg(q[0]),div(norm(q),mul(R(2),rad)))===0,"circle-to-tangent exact sag on rational sample");lineLimitChecks++;
 }
 let S=[];for(let p of P)if(S.every(q=>cmp(distance(p,q),sq(w))>0))S.push(p);
 for(let p of P)ok(S.some(q=>cmp(distance(p,q),sq(w))<=0),"actual finite arc cover");
 ok(cmp(R(S.length),mul(R(16),add(one,div(D,w))))<=0,"arc cover count uniform in circle radius");coverBanks++;coverPoints+=P.length;coverCenters+=S.length;
}
console.log(JSON.stringify({scope:"302 hereditary weighted cover, collision/uniform controls and exact physical tube/sag geometry",hereditarySubsets,weightedTrials,heavyRemovals,carrierRemovals,noExceptionTrials,iidTrials,iidDistinctSuccess,iidUniformSuccess,iidBothSuccess,tubeChecks,boundaryChecks,largeCircleChecks,coverBanks,coverPoints,coverCenters,lineLimitChecks,assertions}));
