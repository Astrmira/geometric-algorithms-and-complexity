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
const I=q=>[q,q],iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],isub=(a,b)=>[sub(a[0],b[1]),sub(a[1],b[0])],ineg=a=>[neg(a[1]),neg(a[0])];
function imul(a,b){let c=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return[c.reduce(minQ),c.reduce(maxQ)];}
function idiv(a,b){assert(cmp(b[0],Z)>0||cmp(b[1],Z)<0,'interval divisor');return imul(a,[div(ONE,b[1]),div(ONE,b[0])]);}
const sc=(a,n)=>imul(a,I(Q(n))),isq=a=>imul(a,a);
function circle(t){let den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(TWO,t),den)];}
function triple(t,s){let u=add(sq(t),sq(s)),d=add(ONE,u);return [div(sub(ONE,u),d),div(mul(TWO,t),d),div(mul(TWO,s),d)];}
function run(){
 const gl=Q(4040714834,10000000000),gh=Q(4040714835,10000000000),G=[gl,gh],
 F=g=>sub(add(mul(Q(6),sq(g)),mul(Q(5),g)),THREE);
 assert(cmp(F(gl),Z)<0&&cmp(F(gh),Z)>0,'exact rho root');
 const L=isub(I(HALF),G),G2=isq(G),W=isub(I(ONE),G2),c=idiv(isub(L,G2),W),d=idiv(sc(G,2),isub(I(ONE),G)),
 beta=idiv(G,iadd(I(ONE),G)),q=idiv(G,isub(I(ONE),G)),d2=isub(ineg(imul(beta,d)),c),
 d3=isub(isub(ineg(imul(q,isq(d))),c),sc(d2,2)),
 badB=iadd(G2,idiv(imul(W,sc(iadd(c,d2),2)),isq(d))),
 mean9=iadd(iadd(I(ONE),sc(c,6)),sc(d2,2)),
 mean7=iadd(sc(iadd(iadd(I(ONE),sc(c,4)),sc(d2,2)),7),sc(isub(d3,c),2));
 assert(cmp(c[1],Z)<0&&cmp(d2[0],d3[1])>0&&cmp(badB[1],G[0])<0&&cmp(mean9[1],Z)<0&&cmp(mean7[1],Z)<0,'exact limiting cycle contradictions');
 let amax=sub(sub(TWO,mul(TWO,Q(2,5))),div(mul(Q(16),sq(Q(2,5))),sub(THREE,mul(TWO,Q(2,5)))));
 assert(cmp(amax,Q(37,1000))<0,'uniform radial ratio');
 assert(cmp(mul(sub(TWO,mul(TWO,Q(2,5))),sub(THREE,mul(TWO,Q(2,5)))),sq(Q(1625,1000)))<0,'uniform bsum < .05');
 assert(cmp(sub(Q(2,5),mul(HALF,mul(Q(37,1000),Q(5,100)))),Q(399,1000))>0,'axial mean');
 assert(cmp(div(Q(9,10),sub(sq(Q(399,1000)),Q(1,10))),Q(16))<0,'uniform m<16');
 const bound=(x)=>x.map(txt);
 let intervalProof={rho:bound(G),c:bound(c),d2:bound(d2),d3Max:bound(d3),farBdotUpper:bound(badB),mean9Upper:bound(mean9),mean7Upper:bound(mean7)};
 // Actual even-cycle residual graph at margin .404, very close below rho'.
 const [p,s]=circle(Q(651537660493n,1000000000000n)),[a0,a1,a2]=triple(Q(593437309729n,1000000000000n),Q(338151041283n,1000000000000n)),
 t=Q(388389899582n,1000000000000n),den=add(ONE,mul(TWO,sq(t))),
 b0=div(sub(ONE,mul(TWO,sq(t))),den),b1=div(mul(TWO,t),den),
 cs=[1,0,-1,0],sn=[0,1,0,-1],
 S=cs.map((c,i)=>[neg(p),mul(s,a0),mul(mul(s,a1),Q(c)),mul(mul(s,a1),Q(sn[i])),mul(mul(s,a2),Q(i%2===0?1:-1))]),
 B=cs.map((c,i)=>[p,mul(s,b0),mul(mul(s,b1),Q(c+cs[(i+1)%4])),mul(mul(s,b1),Q(sn[i]+sn[(i+1)%4])),Z]),
 V=[[ONE,Z,Z,Z,Z],...B,...S],r=[Q(10n**20n),Q(10n**10n),Q(10n**5n),Q(10n**10n),Q(10n**5n),ONE,ONE,ONE,ONE],gamma=Q(404,1000);
 let min=ONE,checks=0,A=V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'actual unit');
  let gap=sub(dot(v,w),div(r[j],mul(TWO,r[i])));min=minQ(min,abs(gap));assert(cmp(abs(gap),gamma)>0,'actual margin');
  let pi=scale(v,div(ONE,r[i])),pj=scale(w,div(ONE,r[j])),diff=minus(pi,pj);
  assert((cmp(dot(diff,diff),dot(pj,pj))<0)===(cmp(gap,Z)>0),'actual original sign');
  if(i!==j){let vdiff=minus(v,w);assert(cmp(dot(vdiff,vdiff),mul(FOUR,sq(gamma)))>0,'actual dominance separation');}
  checks++;return cmp(gap,Z)>0?1:0;
 }));
 assert(A[0].join('')==='111110000','top row');
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  assert(A[1+i][5+j]===((j===i||j===(i+1)%4)?1:0),'residual pair cycle service');
  assert(A[5+i][5+j]===(i===j?1:0),'residual independent');
  assert(A[5+i][1+j]===0,'no upward service');
 }
 let opt=9;
 for(let m=1;m<512;m++){let q=0;for(let i=0;i<9;i++)if(m&(1<<i))q++;if(q<opt&&Array.from({length:9},(_,j)=>A.some((row,i)=>row[j]&&(m&(1<<i)))).every(Boolean))opt=q;}
 const primal=[0,1,3],dual=[0,5,7];assert(opt===3&&A.every((row,j)=>primal.some(i=>A[i][j]))&&A.every(row=>dual.reduce((s,j)=>s+row[j],0)<=1),'literal global integer primal dual');
 return {intervalProof,evenCycle:{V:V.map(v=>v.map(txt)),r:r.map(txt),gamma:txt(gamma),minMargin:txt(min),A,primal,dual,integer:3,fractional:3},checks:{angularMargins:checks,originalDistance:checks,dominance:72,subsetMasks:511,primalDual:18}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
