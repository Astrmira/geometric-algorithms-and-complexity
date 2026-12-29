'use strict';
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

const TWO=Q(2),THREE=Q(3),FOUR=Q(4),neg=a=>Q(-a[0],a[1]),maxQ=(a,b)=>cmp(a,b)>=0?a:b,txt=x=>x[0].toString()+'/'+x[1].toString();
function circle(t){let d=add(ONE,sq(t));return [div(sub(ONE,sq(t)),d),div(mul(TWO,t),d)];}
function parse(s){let [a,b]=s.split('/').map(BigInt);return Q(a,b);}
function graph(V,r,g){
 return V.map((v,i)=>V.map((w,j)=>{
   assert(eq(dot(v,v),ONE),'unit');
   let gap=sub(dot(v,w),div(r[j],mul(TWO,r[i])));assert(cmp(abs(gap),g)>=0,'literal angular margin');
   let pi=scale(v,div(ONE,r[i])),pj=scale(w,div(ONE,r[j]));
   assert((cmp(dot(minus(pi,pj),minus(pi,pj)),dot(pj,pj))<0)===(cmp(gap,Z)>0),'literal original service');return cmp(gap,Z)>0?1:0;
 }));
}
const D=g=>sub(div(mul(FOUR,sq(g)),sub(ONE,g)),ONE);
function checkPair(V,r,A,g,P,B,S,T){
 assert(A[P][B]&&!A[B][P]&&A[B][S]&&!A[S][B]&&A[B][T]&&!A[T][B]&&!A[P][S]&&!A[P][T]&&!A[S][T]&&!A[T][S],'literal residual pair pattern');
 const a=div(r[B],r[P]),b1=div(r[S],r[B]),b2=div(r[T],r[B]),v=add(TWO,mul(TWO,sub(HALF,g))),w=sub(sub(TWO,mul(TWO,g)),a),
       sumLower=add(mul(FOUR,g),mul(HALF,mul(add(b1,b2),sub(ONE,a))));
 assert(cmp(sq(sumLower),mul(v,w))<=0,'literal sum cap');
 assert(cmp(add(b1,b2),Q(135,1000))<0,'small sum radius ratios');
 assert(cmp(dot(V[S],V[T]),D(g))>0,'literal cap pair lower dot');
 assert(cmp(div(maxQ(r[S],r[T]),minQ(r[S],r[T])),Q(122,100))<0,'literal pair ratio');
}
function mean(P){return P[0].map((_,j)=>div(P.reduce((s,v)=>add(s,v[j]),Z),Q(P.length)));}
function checkTriangle(V,r,A,g){
 for(let i=0;i<3;i++)checkPair(V,r,A,g,0,1+i,4+(i+1)%3,4+(i+2)%3);
 let checks=0;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  let X=4+j,Y=4+i,B=1+i,C=1+j,project=dot(minus(V[B],V[C]),minus(V[X],V[Y]));
  assert(cmp(project,sub(mul(FOUR,g),Q(1485,100000)))>0,'literal contrasting projection');
  assert(cmp(dot(V[B],V[C]),Q(383,1000))<0&&!A[B][C]&&!A[C][B],'literal intermediate neither');
  checks+=2;
 }
 let B=V.slice(1,4),S=V.slice(4),bm=mean(B),sm=mean(S),b2=dot(bm,bm),s2=dot(sm,sm),R=div(sub(TWO,mul(TWO,g)),THREE),cross=Z;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)cross=add(cross,dot(B[i],S[j]));
 let C=div(cross,Q(6)),diff=sub(C,dot(bm,sm));assert(cmp(diff,Z)<=0||cmp(mul(FOUR,sq(diff)),mul(sub(ONE,b2),sub(ONE,s2)))<=0,'actual centered inequality');
 let p0=add(g,div(r.slice(1,4).reduce(add,Z),mul(Q(6),r[0]))),q0=sub(g,div(r.slice(4).reduce(add,Z),mul(Q(6),r[0])));
 assert(cmp(dot(V[0],bm),p0)>=0&&cmp(neg(dot(V[0],sm)),q0)>=0&&cmp(add(p0,q0),mul(TWO,g))>0,'actual unequal-group axial sums');
 let UB=sub(add(HALF,mul(HALF,R)),div(sq(add(p0,q0)),TWO));assert(cmp(C,UB)<=0&&cmp(C,g)>0,'literal mean bound');
 return {checks:checks+4,meanBound:txt(UB),cross:txt(C)};
}
function run(){
 const g=Q(393,1000),d0=Q(177,10000),U=mul(sub(TWO,mul(TWO,g)),sub(THREE,mul(TWO,g))),rootBound=Q(16395,10000);
 assert(cmp(U,sq(rootBound))<0&&cmp(mul(TWO,sub(rootBound,mul(FOUR,g))),Q(135,1000))===0,'exact .135 pair ratio sum');
 assert(cmp(D(g),d0)>0&&cmp(mul(TWO,mul(add(g,d0),Q(122,100))),ONE)>0,'exact pair radius ratio <1.22');
 let ub=sub(ONE,div(sq(sub(mul(FOUR,g),Q(1485,100000))),mul(FOUR,sub(ONE,d0))));
 assert(cmp(ub,Q(383,1000))<0&&cmp(Q(383,1000),g)<0,'contrasting candidate nonservice');
 assert(cmp(mul(Q(9),div(mul(TWO,sq(g)),sub(ONE,g))),add(THREE,mul(Q(6),sub(HALF,g))))>0,'three independent cap targets impossible');
 assert(cmp(mul(FOUR,g),Q(3,2))>0,'one-way ratio >2');
 const stat={banks:0,angularAndOriginalComparisons:0,pairControls:0,triangleBelowControls:0,meanAndContrastControls:0},examples={};
 const seedQ=x=>Q(Math.round(x*1e9),1000000000);
 for(let gn of [394,396,398,400,402])for(let an of [1,3,10,30])for(let bn of [1,3,6,10,15,20])for(let k of [0,1,3,5]){
  let gam=gn/1000,a=an/10000,b1=bn/1000,b2=b1*(1-k/100),c=gam+a/2+.0003, A=Math.sqrt((1-c)/2),B=Math.sqrt((1+c)/2),
     zlo=(gam+Math.max(b1,b2)/2)/A,zhi=Math.sqrt((1+Math.min(b1,b2)/(2*Math.max(b1,b2))-gam)/2);
  if(zhi-zlo<.00001)continue;
  let z=(zlo+zhi)/2;
  const [bb,aa]=circle(seedQ(A/(1+B))),[zz,hh]=circle(seedQ(Math.sqrt((1-z)/(1+z)))),
       V=[[neg(aa),Z,bb],[aa,Z,bb],[zz,hh,Z],[zz,neg(hh),Z]],r=[ONE,Q(an,10000),mul(Q(an,10000),Q(bn,1000)),mul(mul(Q(an,10000),Q(bn,1000)),Q(100-k,100))],gg=Q(gn,1000),mat=graph(V,r,gg);
  checkPair(V,r,mat,gg,0,1,2,3);stat.banks++;stat.angularAndOriginalComparisons+=16;stat.pairControls++;
  if(!examples.pairAbove||k>0)examples.pairAbove={V:V.map(v=>v.map(txt)),r:r.map(txt),gamma:txt(gg),A:mat};
 }
 // Below the exact triangle threshold, actual unequal-group radii retain the triangle.
 let [p,s]=circle(Q(660105956,1000000000)),[l,h]=circle(Q(543815331,1000000000)),az=[Z,Q(1732050808,1000000000),Q(-1732050808,1000000000)].map(circle),
     B=az.map(([c,d])=>[p,mul(s,l),neg(mul(mul(s,h),c)),neg(mul(mul(s,h),d))]),S=az.map(([c,d])=>[neg(p),mul(s,l),mul(mul(s,h),c),mul(mul(s,h),d)]),
     V=[[ONE,Z,Z,Z],...B,...S];
 for(let k=0;k<10;k++){
  let r=[Q(1000000000000n),Q(1000000+k),Q(1000000+2*k),Q(1000000+3*k),ONE,Q(10000000+k,10000000),Q(10000000+2*k,10000000)],
      A=graph(V,r,g),c=checkTriangle(V,r,A,g);
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let w=minus(V[i],V[j]);assert(cmp(dot(w,w),mul(FOUR,sq(g)))>0,'strictly dominance-reduced lower triangle');}
  stat.triangleBelowControls++;stat.meanAndContrastControls+=c.checks;stat.angularAndOriginalComparisons+=49;examples.triangleBelow={V:V.map(v=>v.map(txt)),r:r.map(txt),gamma:txt(g),A,c};
 }
 return {stats:stat,examples,referenceConstants:{Dref:txt(D(g)),candidateDotUpper:txt(ub),sqrtBound:txt(rootBound)}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
