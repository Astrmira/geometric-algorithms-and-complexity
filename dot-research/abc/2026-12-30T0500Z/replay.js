'use strict';
// Exact arithmetic; run Node on this file.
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

const P=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const avg=(a,b,f)=>div(a.reduce((s,i)=>b.reduce((s,j)=>add(s,f(i,j)),s),Z),Q(4));
const I=(a,b)=>avg(a,b,(i,j)=>Q(Math.abs(i-j)));
const neg=a=>Q(-a[0],a[1]);
function matchings(){
 let gaps=[],chosen=[];
 for(let a of P){let row=[],mr=[];for(let b of P){
  let inside=add(I(...a),I(...b)),cross0=add(I(a[0],b[0]),I(a[1],b[1])),cross1=add(I(a[0],b[1]),I(a[1],b[0]));
  let z=cmp(cross0,cross1)<=0?0:1,g=sub(inside,z===0?cross0:cross1);assert(cmp(g,HALF)>=0,'pair gap');row.push(g.join('/'));mr.push(z);
 }gaps.push(row);chosen.push(mr);}
 return {gaps,chosen};}
function upper(e,free){
 const rs=Array.from({length:8},(_,i)=>free?(i<4?add(ONE,mul(e,Q(i,10))):add(add(ONE,mul(e,Q(8))),mul(e,Q(i-4,10)))):add(add(ONE,mul(e,Q(i%4))),i>=4?mul(e,e):Z));
 const R=rs.reduce((a,b)=>cmp(a,b)>0?a:b,ONE),t=free?sub(HALF,e):sub(ONE,div(R,Q(2))),tau=div(ONE,add(ONE,mul(Q(3),t)));
 function g(i,j){if(i===j)return ONE;let A=i<4,B=j<4;
  if(A!==B)return free?t:HALF;
  if(free)return Math.floor((i%4)/2)===Math.floor((j%4)/2)?sub(mul(Q(2),t),ONE):t;
  if(A)return t;
  return Math.floor((i%4)/2)===Math.floor((j%4)/2)?sub(mul(Q(2),tau),ONE):tau;
 }
 let G=rs.map((_,i)=>rs.map((_,j)=>g(i,j))),rank=psdRank(G);
 assert(rank===(free?5:6),'rank');
 let signs=0,margin=ONE;
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
  let dd=sub(add(mul(rs[i],rs[i]),mul(rs[j],rs[j])),mul(Q(2),mul(mul(rs[i],rs[j]),G[i][j])));
  assert(cmp(dd,Z)>0,'collision');
  let x=sub(dd,mul(rs[j],rs[j])),y=sub(dd,mul(rs[i],rs[i]));
  assert(!eq(x,Z)&&!eq(y,Z),'tie');
  if((i<4)===(j<4))assert(cmp(x,Z)>0&&cmp(y,Z)>0,'neither');
  else if(cmp(rs[i],rs[j])<0)assert(cmp(x,Z)<0&&cmp(y,Z)>0,'middle');
  else assert(cmp(x,Z)>0&&cmp(y,Z)<0,'middle reversed');
  margin=minQ(margin,minQ(abs(x),abs(y)));signs+=2;
 }
 return {rank,signs,margin:margin.join('/')};
}
function finiteGap(e,chosen){
 const r=(g,i)=>add(add(ONE,mul(e,Q(i))),g?mul(e,e):Z);
 const f=(g,h,i,j)=>{let x=r(g,i),y=r(h,j);return div(minQ(x,y),mul(Q(2),cmp(x,y)>0?x:y));};
 let n=0,minGap=ONE;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  let inside=add(avg(...P[a],(i,j)=>f(0,0,i,j)),avg(...P[b],(i,j)=>f(1,1,i,j)));
  let c=chosen[a][b],cross=add(avg(P[a][0],P[b][c],(i,j)=>f(0,1,i,j)),avg(P[a][1],P[b][1-c],(i,j)=>f(0,1,i,j)));
  let gap=sub(cross,inside);assert(cmp(gap,div(e,Q(8)))>=0,'finite gap need >=e/8');minGap=minQ(minGap,gap);n++;
 }
 return {n,minGapRatio:div(minGap,e).join('/')};}
function run(){
 let {gaps,chosen}=matchings(),cases=[];
 for(let e of [Q(1,1000),Q(1,10000),...Array.from({length:50},(_,i)=>Q(1,10n**BigInt(i+3))),...Array.from({length:20},(_,i)=>Q(i+1,1000000))]){
  let a=upper(e,false),b=upper(e,true),f=finiteGap(e,chosen);cases.push({e:e.join('/'),prescribed:a,free:b,threshold:f});
 }
 return {gaps,chosen,cases,stats:{cases:cases.length,literalSigns:cases.reduce((s,c)=>s+c.prescribed.signs+c.free.signs,0),rankChecks:cases.length*2,thresholdChecks:cases.reduce((s,c)=>s+c.threshold.n,0)}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

