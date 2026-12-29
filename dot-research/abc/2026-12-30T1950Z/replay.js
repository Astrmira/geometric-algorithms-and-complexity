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

const TWO=Q(2),THREE=Q(3),FOUR=Q(4),neg=a=>Q(-a[0],a[1]),txt=x=>x[0].toString()+'/'+x[1].toString();
function circle(t){let d=add(ONE,sq(t));return [div(sub(ONE,sq(t)),d),div(mul(TWO,t),d)];}
function run(){
 let [p,s]=circle(Q(660105956,1000000000)),[l,h]=circle(Q(543815331,1000000000)),az=[Z,Q(1732050808,1000000000),Q(-1732050808,1000000000)].map(circle),
 B=az.map(([c,d])=>[p,mul(s,l),neg(mul(mul(s,h),c)),neg(mul(mul(s,h),d))]),
 S=az.map(([c,d])=>[neg(p),mul(s,l),mul(mul(s,h),c),mul(mul(s,h),d)]),
 V=[[ONE,Z,Z,Z],...B,...S],r=[Q(1000000000000n),Q(1000000),Q(1000000),Q(1000000),ONE,ONE,ONE],g=Q(393,1000),min=ONE,checks=0;
 let A=V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'unit');let gap=sub(dot(v,w),div(r[j],mul(TWO,r[i])));min=minQ(min,abs(gap));assert(cmp(abs(gap),g)>0,'strict angular margin');
  let pi=scale(v,div(ONE,r[i])),pj=scale(w,div(ONE,r[j])),d=dot(minus(pi,pj),minus(pi,pj));
  assert((cmp(d,dot(pj,pj))<0)===(cmp(gap,Z)>0),'original service geometry');checks++;return cmp(gap,Z)>0?1:0;
 }));
 let expected=[[1,1,1,1,0,0,0],[0,1,0,0,0,1,1],[0,0,1,0,1,0,1],[0,0,0,1,1,1,0],[0,0,0,0,1,0,0],[0,0,0,0,0,1,0],[0,0,0,0,0,0,1]];
 assert(JSON.stringify(A)===JSON.stringify(expected),'actual layered triangle');
 let opt=7;for(let m=1;m<128;m++){let k=0;for(let i=0;i<7;i++)if(m&(1<<i))k++;if(k<opt&&[0,1,2,3,4,5,6].every(j=>A.some((r,i)=>r[j]&&(m&(1<<i)))))opt=k;}assert(opt===3,'integer');
 let x=[ONE,HALF,HALF,HALF,Z,Z,Z],y=[ONE,Z,Z,Z,HALF,HALF,HALF];
 for(let i=0;i<7;i++){assert(cmp(dot(A.map(row=>Q(row[i])),x),ONE)>=0,'primal');assert(cmp(dot(A[i].map(v=>Q(v)),y),ONE)<=0,'dual');}
 let F=g=>sub(add(mul(Q(12),sq(g)),mul(Q(8),g)),Q(5)),lo=Q(3931498239,10000000000),hi=Q(3931498240,10000000000);
 assert(cmp(F(lo),Z)<0&&cmp(F(hi),Z)>0,'exact template root bracket');
 // Independent exact mean/centered-array checks on actual geometry.
 let mean=(P)=>P[0].map((_,j)=>div(P.reduce((a,v)=>add(a,v[j]),Z),Q(P.length))),bm=mean(B),sm=mean(S),b2=dot(bm,bm),s2=dot(sm,sm),
    cross=Z;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)cross=add(cross,dot(B[i],S[j]));
 let c=div(cross,Q(6)),d=sub(c,dot(bm,sm));
 assert(cmp(d,Z)<=0||cmp(mul(FOUR,sq(d)),mul(sub(ONE,b2),sub(ONE,s2)))<=0,'literal mean centered bound');
 const rb=div(sub(TWO,mul(TWO,g)),THREE);assert(cmp(b2,rb)<=0&&cmp(s2,rb)<=0,'literal group mean bound');
 let axialA=dot(V[0],bm),axialB=neg(dot(V[0],sm));
 let upper=sub(add(HALF,mul(HALF,rb)),div(sq(add(axialA,axialB)),TWO));
 assert(cmp(c,upper)<=0,'literal final template bound');
 return {V:V.map(v=>v.map(txt)),r:r.map(txt),A,minMargin:txt(min),claimedMargin:txt(g),integer:opt,fractional:'5/2',gap:'6/5',templateRoot:[txt(lo),txt(hi)],checks:{angularMargins:checks,originalDistance:checks,subsetMasks:127,primalDual:14,meanControls:4}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
