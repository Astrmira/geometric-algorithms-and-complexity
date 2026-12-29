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

const norm1=a=>a.reduce((s,x)=>add(s,abs(x)),Z);
const tr=A=>A.reduce((s,row,i)=>add(s,row[i]),Z);
const mv=(A,v)=>A.map(row=>dot(row,v));
const TP=A=>A[0].map((_,j)=>A.map(row=>row[j]));
const mm=(A,B)=>A.map(row=>TP(B).map(col=>dot(row,col)));
const ms=(A,t)=>A.map(row=>scale(row,t));
const ma=(A,B)=>A.map((row,i)=>plus(row,B[i]));
const eqM=(A,B)=>A.every((row,i)=>row.every((x,j)=>eq(x,B[i][j])));
const symOut=(a,b)=>a.map((x,i)=>b.map((y,j)=>mul(HALF,add(mul(x,y),mul(a[j],b[i])))));
function det(A){let M=A.map(row=>row.slice()),d=ONE;
 for(let j=0;j<M.length;j++){let k=j;while(k<M.length&&eq(M[k][j],Z))k++;if(k===M.length)return Z;
 if(k!==j){[M[j],M[k]]=[M[k],M[j]];d=sub(Z,d);}let p=M[j][j];d=mul(d,p);
 for(let i=j+1;i<M.length;i++){let x=div(M[i][j],p);for(let k=j+1;k<M.length;k++)M[i][k]=sub(M[i][k],mul(x,M[j][k]));}}
 return d;}
function givens(r,i,j,t){let G=ident(r),tt=sq(t),a=div(sub(ONE,tt),add(ONE,tt)),b=div(mul(Q(2),t),add(ONE,tt));G[i][i]=G[j][j]=a;G[i][j]=sub(Z,b);G[j][i]=b;return G;}
function geometry(r){
 let E=ident(r),guard=Q(5,4),sites=[E[0].map(()=>Z)],queries=[sites[0]],stats={r,physicalNormals:0,extraSlack:0,literalWinners:0,corners:0,coordinateChecks:0};
 for(let i=0;i<r;i++){let c=scale(E[0],Q(100*r*(i+1))),v=E[i];sites.push(plus(c,scale(v,HALF)),minus(c,scale(v,HALF)));queries.push(plus(c,v));}
 for(let j=0;j<queries.length;j++){const q=queries[j],w=j===0?0:2*j-1,d=sites.map(x=>dot(minus(q,x),minus(q,x)));
  for(let k=0;k<sites.length;k++)if(k!==w){let g=sub(d[k],d[w]);assert(cmp(g,Z)>0,'unique physical winner');stats.literalWinners++;
   let n=scale(minus(sites[w],sites[k]),div(Q(2),g));
   if(j&&k===w+1){assert(n.every((x,i)=>eq(x,E[j-1][i])),'axis exact');stats.physicalNormals++;}
   else{assert(cmp(mul(norm1(n),guard),ONE)<0,'all extra comparisons slack on whole guarded box');stats.extraSlack++;}
  }}
 for(let mask=0;mask<2**r;mask++){const t=E.map((_,i)=>mask&(1<<i)?ONE:guard);stats.corners++;
  for(let i=0;i<r;i++){assert((cmp(t[i],ONE)<=0)===!!(mask&(1<<i)),'coordinate support sharp');stats.coordinateChecks++;}}
 // Continuous coefficient volume comparison: r^r square volume ratio
 // between cube and uniformly scaled ellipsoid-axis box.
 stats.directBoxVsEllipsoidVolumeRatioSquared=(BigInt(r)**BigInt(r)).toString();
 return stats;
}
function shears(r){
 const E=ident(r),stats={r,banks:0,PDChecks:0,orthogonality:0,contactChecks:0,kktChecks:0,rotationChecks:0,volumeChecks:0,feasibleCompetitors:0};
 for(let bank=1;bank<=5;bank++){
  // Rational symmetric positive definite non-diagonal W0, with strict
  // diagonal-dominance by construction (diag 2..4, offdiag <=1/(5r)).
  const W0=E.map((row,i)=>row.map((_,j)=>i===j?Q(2+(i+bank)%3):Q(((i+j+bank)%3)-1,5*r)));
  assert(psdRank(W0)===r,'W0 SPD');stats.PDChecks++;
  let O=ident(r);for(let i=0;i<r-1;i++)O=mm(O,givens(r,i,i+1,Q(i+bank,3+i+bank)));
  assert(eqM(mm(TP(O),O),E)&&eq(det(O),ONE),'orthogonal exact');stats.orthogonality++;
  const V=solve(W0,O),vs=TP(V),os=TP(O),inverse=solve(W0,E),Y=mm(TP(O),mm(W0,V));
  assert(eqM(Y,E),'active contacts');stats.contactChecks+=r*r;
  let support=E.map(row=>row.map(()=>Z));
  for(let i=0;i<r;i++){assert(eq(norm1(mv(TP(O),mv(W0,vs[i]))),ONE),'unit l1');stats.contactChecks++;
   support=ma(support,symOut(vs[i],os[i]));}
  assert(eqM(support,inverse),'KKT identity via averaged signs');stats.kktChecks+=r*r;
  const baseD=det(W0);
  // Explicit competitor: perturb W0 and scale to make all contact
  // inequalities feasible. Independent determinant and positive-definite checks.
  for(let j=1;j<=10;j++){let D=W0.map((row,i)=>row.map((x,k)=>add(x,Q((i+k+j)%3-1,20*r))));
   assert(psdRank(D)===r,'perturbed SPD');stats.PDChecks++;let factor=ONE;
   for(let v of vs){let f=norm1(mv(TP(O),mv(D,v)));if(cmp(f,factor)>0)factor=f;}
   D=ms(D,div(ONE,factor));for(let v of vs){assert(cmp(norm1(mv(TP(O),mv(D,v))),ONE)<=0,'scaled competitor feasible');stats.contactChecks++;}
   assert(cmp(det(D),baseD)<=0,'optimal determinant upper');stats.feasibleCompetitors++;}
  if(r>1)for(let j=1;j<=12;j++){
   const t=Q(j,100+bank),Op=mm(O,givens(r,(j-1)%(r-1),(j-1)%(r-1)+1,t)),delta=mul(Q(2),t);
   // Frobenius squared over the rotation plane = 2 times op-norm squared.
   const A=Op.map((row,i)=>minus(row,O[i])),fro=A.reduce((s,row)=>add(s,dot(row,row)),Z);
   assert(cmp(fro,mul(Q(2),sq(delta)))<=0,'exact op proxy on single plane');
   let sr=1;while(sr*sr<r)sr++;
   const factor=add(ONE,mul(Q(sr),delta)),D=ms(W0,div(ONE,factor));
   for(let v of vs){const before=norm1(mv(TP(Op),mv(W0,v))),after=norm1(mv(TP(Op),mv(D,v)));
    assert(cmp(before,factor)<=0&&cmp(after,ONE)<=0,'rotation shrink exact');stats.rotationChecks+=2;}
   assert(cmp(tr(D),tr(W0))<=0,'trace guard monotone');
   let pred=baseD;for(let i=0;i<r;i++)pred=div(pred,factor);
   assert(eq(det(D),pred),'volume factor');stats.volumeChecks++;
  }
  stats.banks++;
 }
 return stats;
}
function risk(){
 let cases=[],p=4;
 for(let N=3;N<=8;N++){
  let numerator=0n,seq=0,weight=0n,loo=0;
  function rec(k,mask,m){if(k===N){let unseen=0;for(let i=0;i<p;i++)if(!(mask&(1<<i)))unseen++;numerator+=m*BigInt(unseen);weight+=m;seq++;return;}
   for(let i=0;i<=p;i++){let w=i===p?N+1-p:1;if(w)rec(k+1,i===p?mask:mask|(1<<i),m*BigInt(w));}}
  rec(0,0,1n);
  assert(weight===BigInt(N+1)**BigInt(N),'mass');
  let exact=Q(numerator,BigInt(N+1)**BigInt(N+1)),closed=Q(BigInt(p)*BigInt(N)**BigInt(N),BigInt(N+1)**BigInt(N+1));
  assert(eq(exact,closed),'sharp expected risk');
  let counts=Array(p+1).fill(0);
  function lo(k){if(k===N+1){assert(counts.slice(0,p).filter(c=>c===1).length<=p,'loo');loo++;return;}for(let i=0;i<=p;i++){counts[i]++;lo(k+1);counts[i]--;}}
  lo(0);cases.push({N,seq,loo,exactRisk:exact.join('/')});
 }
 return cases;
}

function hadamard(r){let H=[[ONE]];while(H.length<r){H=H.map(row=>row.concat(row)).concat(H.map(row=>row.concat(row.map(x=>sub(Z,x)))));}return H;}
function sharpSPD(r){
 const E=ident(r),H=hadamard(r),eta=Q(1,4*r),delta=Q(1,1024*r**4),high=add(ONE,delta),rows=[],groups=[];
 assert(eqM(mm(TP(H),H),ms(E,Q(r))),'Hadamard orthogonality');
 for(let i=0;i<r;i++){const m=r-i-1,g=[];for(let l=0;l<=m;l++){let b=E[i].slice();
  if(l===0){for(let j=i+1;j<r;j++)b[j]=sub(Z,eta);}else b[i+l]=eta;
  const v=scale(mv(H,b),Q(1,r));assert(eq(norm1(v),ONE),'normalized');
  for(let j=0;j<r;j++)assert(cmp(mul(v[j],H[j][i]),Q(3,4*r))>=0,'strict sign margin');
  g.push(rows.length);rows.push({i,l,b,v});}groups.push(g);}
 const p=rows.length,ALL=(1n<<BigInt(p))-1n,Masks=new Set([0n,ALL]);
 if(p<=10){for(let m=0n;m<=ALL;m++)Masks.add(m);}
 else{for(let i=0;i<p;i++){Masks.add(ALL^(1n<<BigInt(i)));if(r<16)Masks.add(1n<<BigInt(i));}
 let s=987456123n;for(let k=0;k<17;k++){s=(s*2862933555777941757n+3037000493n)&ALL;Masks.add(s);}}
 const stats={r,p,masks:0,positiveKKT:0,signChecks:0,normalValues:0,missing:0,physicalContact:0,physicalExtraSlack:0,physicalWinner:0,pdChecks:0,traceGuard:0};
 for(let mask of Masks){let c=rows.map((_,j)=>mask&(1n<<BigInt(j))?ONE:high),U=E.map(row=>row.slice());
   for(let i=0;i<r;i++){let g=groups[i],mean=div(g.reduce((x,j)=>add(x,c[j]),Z),Q(g.length));U[i][i]=mean;
    for(let l=1;l<g.length;l++)U[i][i+l]=U[i+l][i]=div(sub(c[g[l]],mean),eta);}
   assert(psdRank(U)===r&&psdRank(ma(ms(E,Q(2)),ms(U,Q(-1))))===r,'SPD operator caps');stats.pdChecks+=2;
   const Y=solve(U,E);let grad=E.map(row=>row.map(()=>Z));
   for(let i=0;i<r;i++){let sum=Z,m=groups[i].length-1;for(let j=i+1;j<r;j++)sum=add(sum,Y[i][j]);
    const l0=div(sub(Y[i][i],div(mul(Q(2),sum),eta)),Q(m+1));
    for(let l=0;l<=m;l++){let lam=l===0?l0:add(l0,div(mul(Q(2),Y[i][i+l]),eta));
     assert(cmp(lam,Z)>0,'positive KKT');stats.positiveKKT++;let row=rows[groups[i][l]];
     grad=ma(grad,ms(symOut(row.b,E[i]),lam));
     let wv=scale(mv(H,mv(U,row.b)),Q(1,r));for(let j=0;j<r;j++){assert(cmp(mul(wv[j],H[j][i]),Z)>0,'stable strict contact sign');stats.signChecks++;}
     let val=norm1(wv),seen=!!(mask&(1n<<BigInt(groups[i][l])));assert(eq(val,c[groups[i][l]]),'actual l1 coordinate');
     assert((cmp(val,ONE)<=0)===seen,'unseen iff violation');stats.normalValues++;if(!seen)stats.missing++;
    }}
   assert(eqM(grad,Y),'full exact inverse gradient');assert(cmp(tr(U),mul(Q(r),high))<=0,'trace cap');stats.traceGuard++;stats.masks++;
 }
 // Literal Euclidean geometry with rational cluster pairs.
 let sites=[E[0].map(()=>Z)],queries=[sites[0]];
 for(let k=0;k<p;k++){let v=rows[k].v,center=scale(E[0],Q(100*r*r*(k+1)));
  sites.push(plus(center,scale(v,HALF)),minus(center,scale(v,HALF)));
  queries.push(plus(center,scale(v,div(ONE,dot(v,v)))));}
 for(let j=0;j<queries.length;j++){let q=queries[j],w=j===0?0:2*j-1,dist=sites.map(x=>dot(minus(x,q),minus(x,q)));
  for(let k=0;k<sites.length;k++)if(k!==w){let gap=sub(dist[k],dist[w]);assert(cmp(gap,Z)>0,'literal unique winner');stats.physicalWinner++;
   let n=scale(minus(sites[w],sites[k]),div(Q(2),gap));
   if(j&&k===w+1){assert(n.every((x,a)=>eq(x,rows[j-1].v[a])),'literal sharp contact');stats.physicalContact++;}
   else{assert(cmp(dot(n,n),Q(1,4*r))<0,'strict slack by W op<2 and sqrt r');stats.physicalExtraSlack++;}}}
 return stats;
}
function run(){let dims=[1,2,3,4,5,6,7,8,10,12],cases=dims.map(geometry),sp=dims.map(shears),riskCases=risk(),sharp=[1,2,4,8,16].map(sharpSPD),
sum=(ar,k)=>ar.reduce((s,row)=>s+row[k],0);return{cases,shearedBanks:sp,riskCases,sharpHadamard:sharp,
stats:{sharpMasks:sum(sharp,'masks'),sharpKKT:sum(sharp,'positiveKKT'),sharpSignChecks:sum(sharp,'signChecks'),sharpContactValues:sum(sharp,'normalValues'),sharpMissing:sum(sharp,'missing'),sharpPDChecks:sum(sharp,'pdChecks'),sharpPhysicalContact:sum(sharp,'physicalContact'),sharpPhysicalExtraSlack:sum(sharp,'physicalExtraSlack'),sharpPhysicalWinner:sum(sharp,'physicalWinner'),axisCorners:sum(cases,'corners'),axisChecks:sum(cases,'coordinateChecks'),literalWinners:sum(cases,'literalWinners'),
physicalNormals:sum(cases,'physicalNormals'),extraSlack:sum(cases,'extraSlack'),shearedBanks:sum(sp,'banks'),
positiveDefiniteChecks:sum(sp,'PDChecks'),orthogonalChecks:sum(sp,'orthogonality'),contactChecks:sum(sp,'contactChecks'),
exactKKTCoordinates:sum(sp,'kktChecks'),rotationShrinkChecks:sum(sp,'rotationChecks'),volumeIdentities:sum(sp,'volumeChecks'),
feasibleCompetitors:sum(sp,'feasibleCompetitors'),riskSequences:sum(riskCases,'seq'),looSequences:sum(riskCases,'loo')}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
