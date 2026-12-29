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

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

function mu(a,d){return div(mul(a,sub(Q(2*d-1),mul(Q(d*d),sq(a)))),add(ONE,mul(Q(d*(d-2)),sq(a))));}
function bracket(d){let l=Q(1,4*d),u=Q(1,2*d);assert(cmp(mu(l,d),HALF)<0&&cmp(mu(u,d),HALF)>0,'root bracket');
 for(let i=0;i<60;i++){let a=mul(HALF,add(l,u));if(cmp(mu(a,d),HALF)<0)l=a;else u=a;}return [l,u];}
const num=q=>Number(q[0])/Number(q[1]),dist=(a,b)=>dot(minus(a,b),minus(a,b));
function bank(n,root,margin){
 let a=num(root)+margin/n,ta=Math.sqrt(n*(1-a*a)/(n-1)),sig=(a*Math.sqrt(n)-ta)/n,t=(ta-1)/sig;
 const SCALE=10000000000000,tq=Q(Math.round(t*SCALE),SCALE),den=add(add(Q(n),mul(Q(2),tq)),sq(tq)),
 sigma=div(mul(Q(-2),add(ONE,tq)),den),tau=add(ONE,mul(tq,sigma)),q0=Q(Math.floor((1-margin*.2)/Math.sqrt(n)*SCALE),SCALE);
 const E=ident(n),ZV=E[0].map(()=>Z),P=E.map(row=>row.map(x=>add(sigma,mul(tau,x)))),Qstar=ZV.map(()=>sub(Z,q0)),
 rs=mul(Q(n),sq(q0)),H=add(mul(Q(n),sigma),tau);
 assert(cmp(H,Z)>0&&cmp(tau,Z)>0&&cmp(rs,ONE)<0&&cmp(rs,Z)>0,'right shell');
 let counts={sites:n+1,queries:2*n+1,physicalSeparation:0,exactDistances:0,uniqueWitnessTypes:0,adaptiveBranchPatterns:0,reportChecks:0,denseDistanceChecks:0,orthogonalityChecks:0};
 assert(eq(dot(P[0],P[0]),ONE)&&cmp(dist(P[0],P[1]),ONE)>=0,'unit outer sites, separation by permutation symmetry');counts.physicalSeparation++;
 let u=ZV.map((_,j)=>j===0?sub(Z,add(mul(Q(n-1),sigma),tau)):sigma);
 assert(eq(dot(u,P[1]),Z),'orthogonal other site, by exchangeability of others');counts.orthogonalityChecks++;
 let q=minus(Qstar,scale(u,mul(Q(2),div(dot(Qstar,u),dot(u,u)))));assert(eq(dot(q,q),rs),'central shared first distance');
 let sum=q.reduce((s,v)=>add(s,v),Z),shift=div(mul(Q(2),sub(H,sum)),Q(n)),qr=q.map(v=>add(v,shift)),
 L2=dist(Qstar,P[0]),near2=dist(q,P[0]),kap2=dot(qr,qr);
 assert(cmp(near2,rs)<0&&cmp(kap2,near2)<0&&cmp(L2,rs)>0,'strict winner hierarchy');
 assert(eq(dist(q,P[1]),L2)&&eq(dist(qr,P[1]),L2)&&eq(dist(qr,P[0]),near2),'literal representative outer distances');counts.exactDistances+=6;
 assert(q.slice(1).every(x=>eq(x,q[1]))&&qr.slice(1).every(x=>eq(x,qr[1])),'coordinate permutation symmetry');
 counts.uniqueWitnessTypes=3;counts.adaptiveBranchPatterns=2*n;
 if(n<=12){function swap(a,i){let b=a.slice();[b[0],b[i]]=[b[i],b[0]];return b;}
  for(let i=0;i<n;i++){assert(eq(dot(P[i],P[i]),ONE),'dense actual outer unit');for(let j=0;j<i;j++){assert(cmp(dist(P[i],P[j]),ONE)>=0,'dense separation');counts.physicalSeparation++;}
   let v=swap(q,i),vr=swap(qr,i),ur=swap(u,i);
   assert(eq(dot(v,v),rs)&&eq(dot(vr,vr),kap2),'dense central distance');
   assert(eq(dist(Qstar,P[i]),L2),'dense common star outer');counts.denseDistanceChecks++;
   for(let j=0;j<n;j++){let value=i===j?near2:L2;assert(eq(dist(v,P[j]),value)&&eq(dist(vr,P[j]),value),'dense physical distances');counts.denseDistanceChecks+=2;if(j!==i){assert(eq(dot(ur,P[j]),Z),'dense other-site orthogonal');counts.orthogonalityChecks++;}}
  }}
 assert(cmp(mul(kap2,L2),mul(rs,near2))>0,'central mixed domination relative endpoint');
 function isqrt(v){if(v<=0n)return 0n;let x=1n<<BigInt(Math.ceil(v.toString(2).length/2));while(true){let y=(x+v/x)/2n;if(y>=x)return x;x=y;}}
 const RSC=10000000000000000n,rootLo=q=>Q(isqrt(q[0]*RSC*RSC/q[1]),RSC),rootHi=q=>add(rootLo(q),Q(1,RSC));
 function compatibility(m,M,e,d){let A=mul(sq(sub(ONE,e)),M),B=mul(sq(add(ONE,e)),m),bb=mul(Q(2),d),v=sub(sub(A,B),sq(bb));return cmp(v,Z)<=0||cmp(sq(v),mul(Q(4),mul(sq(bb),B)))<=0;}
 for(let j=0;j<=20;j++){let e=Q(j,100),maxL=mul(sub(ONE,e),rootHi(L2)),minR=mul(add(ONE,e),rootLo(near2)),dd=div(sub(maxL,minR),Q(2));if(cmp(dd,Z)<0)dd=Z;dd=add(dd,Q(1,RSC));assert(compatibility(near2,L2,e,dd)&&compatibility(kap2,rs,e,dd),'literal common mixed intervals');counts.reportChecks+=2;}
 return {n,margin,sigma:sigma.join('/'),tau:tau.join('/'),q0:q0.join('/'),axialSquared:div(sq(H),Q(n)).join('/'),centersquared:rs.join('/'),nearSquared:near2.join('/'),farSquared:L2.join('/'),reflectSquared:kap2.join('/'),counts};
}
function run(){let baseline=simplexBaseline();let roots=[],banks=[],ds=[2,3,4,5,6,8,10,12,16,24,32,48,64];
 for(let n of ds){let [l,u]=bracket(n);roots.push({n,l:l.join('/'),u:u.join('/'),aApprox:num(l),farApprox:Math.sqrt(2+2*num(l)),relativeApprox:(Math.sqrt(2+2*num(l))-1)/(Math.sqrt(2+2*num(l))+1),addApprox:(Math.sqrt(2+2*num(l))-1)/2});
  for(let delta of [.001,.000001,.000000001])banks.push(bank(n,mul(HALF,add(l,u)),delta));}
 let sum=k=>banks.reduce((s,b)=>s+b.counts[k],0);const rootFields=Object.keys(roots[0]),bankFields=Object.keys(banks[0]).filter(k=>k!=='counts'),countFields=Object.keys(banks[0].counts);return {baseline,rootFields,roots:roots.map(r=>rootFields.map(k=>r[k])),bankFields,countFields,banks:banks.map(r=>[...bankFields.map(k=>r[k]),countFields.map(k=>r.counts[k])]),stats:{banks:banks.length,sites:sum('sites'),queries:sum('queries'),separation:sum('physicalSeparation'),representativeDistances:sum('exactDistances'),densePhysicalDistances:sum('denseDistanceChecks'),orthogonalityChecks:sum('orthogonalityChecks'),winnerTypes:sum('uniqueWitnessTypes'),adaptiveBranches:sum('adaptiveBranchPatterns'),mixedReportChecks:sum('reportChecks')}};}

function simplexBaseline(){
 let cases=[],stats={banks:0,exactWinner:0,exactProbeIdentities:0,relativeReportChecks:0,additiveReportChecks:0,coordinatePermutations:0};
 for(let n of [2,3,4,5,6,8,10,12,16,24,32,64]){
   const N=n+1,E=ident(N),P=E.map(row=>row.map(x=>sub(x,Q(1,N)))),r2=Q(n,N),t=Q(1,100000*n),ww=P[0].map((_,i)=>i===0?ONE:i===1?sub(Z,add(ONE,mul(Q(n-1),t))):t),
   q=scale(ww,div(mul(Q(2),t),dot(ww,ww))),qr=q.slice();[qr[0],qr[1]]=[qr[1],qr[0]];
   assert(eq(q.reduce((s,x)=>add(s,x),Z),Z)&&q.every(x=>cmp(x,Q(-1,N))>0),'strict simplex hull membership');
   assert(eq(dot(P[0],P[0]),r2)&&eq(dist(P[0],P[1]),Q(2)),'rational D dimensional regular simplex');
   let row=q.map((_,i)=>dist(q,P[i])),rowr=qr.map((_,i)=>dist(qr,P[i]));
   for(let j=2;j<N;j++){assert(eq(row[j],r2)&&eq(rowr[j],r2),'exact common selected response');stats.exactProbeIdentities+=2;}
   assert(row.slice(1).every(a=>cmp(a,row[0])>0)&&rowr.every((a,i)=>i===1||cmp(a,rowr[1])>0),'literal unique omitted winners');stats.exactWinner+=2;
   assert(cmp(dot(q,q),sq(mul(Q(2),t)))<=0,'common additive reports by triangle');
   let eps=mul(Q(8),t);for(let val of row.concat(rowr)){
    assert(cmp(mul(sq(sub(ONE,eps)),val),r2)<=0&&cmp(r2,mul(sq(add(ONE,eps)),val))<=0,'literal common relative report');stats.relativeReportChecks++;}
   // Direct squared additive compatibility against report sqrt(r2).
   let b=mul(Q(2),t);for(let val of row.concat(rowr)){
    let m=cmp(val,r2)<=0?val:r2,M=cmp(val,r2)<=0?r2:val,v=sub(sub(M,m),sq(b));
    assert(cmp(v,Z)<=0||cmp(sq(v),mul(Q(4),mul(sq(b),m)))<=0,'exact common tiny additive report');stats.additiveReportChecks++;}
   stats.coordinatePermutations+=N*n/2;stats.banks++;cases.push({n,t:t.join('/'),additive:b.join('/'),relative:eps.join('/'),commonExactSquared:r2.join('/'),qSquaredNorm:dot(q,q).join('/'),uniqueWinningSquared:row[0].join('/')});
 }
 return{stats,cases};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

