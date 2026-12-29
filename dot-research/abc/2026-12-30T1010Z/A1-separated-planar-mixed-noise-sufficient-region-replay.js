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


const sq=x=>mul(x,x),cube=x=>mul(sq(x),x),maxQ=(a,b)=>cmp(a,b)>0?a:b,
 dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),dist=(a,b)=>dot(minus(a,b),minus(a,b));
function params(e,d){const rho=div(add(ONE,e),sub(ONE,e)),B=sq(rho),b=div(mul(Q(2),d),sub(ONE,e));
 const R0=div(sub(ONE,b),rho),K=sub(sq(add(rho,b)),ONE),U=mul(HALF,sub(sq(add(rho,b)),sq(R0)));
 return {rho,B,b,R0,K,U};}
function f(R,p){return add(add(mul(sub(p.B,ONE),sq(R)),mul(Q(2),mul(p.rho,mul(p.b,R)))),sq(p.b));}
function G(R,p){return add(mul(Q(2),mul(sub(p.K,sq(R)),sub(add(mul(p.rho,R),p.b),HALF))),f(R,p));}
function Gp(R,p){let L=sub(add(mul(p.rho,R),p.b),HALF);
 return add(sub(mul(Q(2),mul(p.rho,sub(p.K,sq(R)))),mul(Q(4),mul(R,L))),add(mul(Q(2),mul(sub(p.B,ONE),R)),mul(Q(2),mul(p.rho,p.b))));}
function bern(l,r,p,depth=0){
 const v0=G(l,p),v3=G(r,p),w=div(sub(r,l),Q(3)),v1=add(v0,mul(w,Gp(l,p))),v2=sub(v3,mul(w,Gp(r,p)));
 if(cmp(v0,Q(2))>=0||cmp(v3,Q(2))>=0)return -1;
 if([v0,v1,v2,v3].every(x=>cmp(x,Q(2))<0))return 1;
 if(depth>=10)return -1;const m=mul(HALF,add(l,r)),a=bern(l,m,p,depth+1);if(a<0)return -1;const b=bern(m,r,p,depth+1);return b<0?-1:a+b;
}
function sufficient(e,d){
 let p=params(e,d);
 if(cmp(p.b,ONE)>0||cmp(p.U,ONE)>0||cmp(p.B,Q(4))>=0)return 0;
 if(cmp(f(Q(579,1000),p),ONE)>=0)return 0;
 const r=Q(577,1000),H=sub(mul(Q(3),sq(r)),f(r,p)),Hp=sub(mul(Q(2),mul(sub(Q(4),p.B),r)),mul(Q(2),mul(p.rho,p.b)));
 if(cmp(H,Z)<=0||cmp(Hp,Z)<=0)return 0;
 const g0=add(mul(Q(2),maxQ(Z,sub(p.U,HALF))),f(p.R0,p)); // L(R0)=1/2
 if(cmp(g0,Q(2))>=0||cmp(f(ONE,p),Q(2))>=0)return 0;
 const n=bern(p.R0,ONE,p);return n<0?0:n;
}
function pureAdd(){
 const d=Q(31,125),p=params(Z,d),t=Q(19,25),
 // G''(R)=-12*rho*R +2(B-1)-4(b-.5); pure additive rho=B=1.
 m=sub(mul(Q(12),p.R0),mul(Q(4),sub(HALF,p.b))),
 bound=add(G(t,p),div(sq(Gp(t,p)),mul(Q(2),m)));
 assert(cmp(p.U,ONE)<0&&cmp(m,Z)>0&&cmp(bound,Q(2))<0,'pure add upper concavity');
 assert(cmp(f(Q(3,5),p),ONE)<0,'middle interior');
 assert(cmp(sub(mul(Q(3),sq(Q(577,1000))),f(Q(577,1000),p)),Z)>0,'large interior');
 return {d:d.join('/'),U:p.U.join('/'),m:m.join('/'),gUpper:bound.join('/')};
}
function lowerMixed(){
 const unit=t=>{let den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(Q(2),t),den)]};
 const reflect=(q,a,b)=>{let v=minus(b,a);return minus(plus(a,scale(v,mul(Q(2),div(dot(minus(q,a),v),dot(v,v))))),minus(q,a));};
 const P=[[Z,Z],[ONE,Z],unit(Q(56712818196177n,10000000000000n))],q1=unit(sub(Q(5773502691896n,10000000000000n),Q(1,10000000000n))),q2=unit(add(Q(11917535925942n,10000000000000n),Q(1,10000000000n))),q1p=reflect(q1,P[0],P[2]),q2p=reflect(q2,P[0],P[1]),q0a=reflect(q2,P[1],P[2]),q0b=reflect(q1,P[1],P[2]),Qq=[q1,q2,q1p,q2p,q0a,q0b];
 const winners=Qq.map(q=>P.map((p,i)=>({i,d:dist(p,q)})).sort((a,b)=>cmp(a.d,b.d))[0].i);
 assert(winners.join(',')==='1,2,0,0,0,0','literal winners');
 const ranges=P.map(p=>{let a=Qq.map(q=>dist(p,q)).sort(cmp);return [a[0],a[a.length-1]];});
 const upperRho=Q(1532088886238n,1000000000000n);
 function compat(m,M,e,d){
  let A=mul(sq(sub(ONE,e)),M),B=mul(sq(add(ONE,e)),m),b=mul(Q(2),d),v=sub(sub(A,B),sq(b));
  return cmp(v,Z)<=0||cmp(sq(v),mul(Q(4),mul(sq(b),B)))<0;
 }
 let cases=0,checks=0;
 for(let i=0;i<=12;i++)for(let j=0;j<=30;j++){
  const e=Q(i,50),d=Q(j,100);
  if(cmp(mul(Q(2),d),sub(mul(sub(ONE,e),upperRho),add(ONE,e)))<=0)continue;
  for(let [m,M] of ranges){assert(compat(m,M,e,d),'literal shared mixed reports');checks++;}
  cases++;
 }
 return {cases,checks,ranges:ranges.map(r=>r.map(x=>x.join('/')))};
}
function run(){
 const pure=pureAdd(),lower=lowerMixed(),grid=[];let tested=0,cells=0,polynomialCells=0;
 for(let i=0;i<=20;i++){
  let e=Q(i,100),best=-1,bestN=0;
  for(let j=0;j<=125;j++){
   let d=Q(j,500),n=sufficient(e,d);tested++;
   if(!n)break;best=j;bestN=n;cells++;polynomialCells+=n;
  }
  grid.push({epsilon:e.join('/'),additive:best<0?null:Q(best,500).join('/'),bernsteinCells:bestN});
 }
 assert(sufficient(Z,Q(31,125))>0,'pure add threshold exact sufficient');
 return {pure,lower,grid,stats:{mixedGridTested:tested,mixedSufficientCells:cells,bernsteinCells:polynomialCells,strictLowerOracles:lower.cases,literalLowerIntervals:lower.checks}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));