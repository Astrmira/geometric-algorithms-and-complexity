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

const maxQ=(a,b)=>cmp(a,b)>=0?a:b;
const unit=t=>{let den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(Q(2),t),den)];};
const reflect=(q,a,b)=>{let v=minus(b,a);return minus(plus(a,scale(v,mul(Q(2),div(dot(minus(q,a),v),dot(v,v))))),minus(q,a));};
const dist=(a,b)=>dot(minus(a,b),minus(a,b));
function compat(m,M,e,d){let a=mul(sq(sub(ONE,e)),M),b=mul(sq(add(ONE,e)),m),c=mul(Q(2),d),v=sub(sub(a,b),sq(c));return cmp(v,Z)<=0||cmp(sq(v),mul(Q(4),mul(sq(c),b)))<=0;}
function win(D){let ord=D.map((d,i)=>({d,i})).sort((a,b)=>cmp(a.d,b.d));return cmp(ord[0].d,ord[1].d)<0&&cmp(ord[0].d,ONE)<=0?ord[0].i:-1;}
function table(P,Qq){return Qq.map(q=>P.map(p=>dist(p,q)));}
function ranges(D){return D[0].map((_,i)=>{let a=D.map(row=>row[i]).sort(cmp);return [a[0],a[a.length-1]];});}
const rhoLower=Q(1532088886237n,1000000000000n),rhoUpper=Q(1532088886238n,1000000000000n);
function param(){let low=[],high=[];for(let i=0;i<=10;i++)for(let j=0;j<=16;j++){let e=Q(i,50),d=Q(j,50),R=div(add(add(ONE,e),mul(Q(2),d)),sub(ONE,e));if(cmp(R,rhoLower)<0)low.push({e,d,R});else if(cmp(R,rhoUpper)>0)high.push({e,d,R});}return {low,high};}
function arithmetic(){
 const f=x=>add(mul(Q(16,15),x),sq(Q(8,15))),s1=Q(53,100),s2=Q(3,5),h1=Q(17,30),h2=Q(107,200),lb=h=>mul(Q(2),sub(Q(3,4),sq(h)));
 let poly=x=>add(sub(mul(sq(x),x),mul(Q(3),x)),ONE);
 assert(cmp(poly(rhoLower),Z)<0&&cmp(poly(rhoUpper),Z)>0,'exact cubic root bracket');
 assert(cmp(rhoUpper,Q(23,15))<0&&cmp(sq(rhoUpper),Q(47,20))<0,'coarse rho caps');
 assert(cmp(lb(h1),f(s1))>0,'first interior margin');
 assert(cmp(div(sub(sub(Q(47,20),sq(s1)),ONE),Q(2)),h2)<0,'second horizontal bound');
 assert(cmp(lb(h2),f(s2))>0,'second interior margin');
 assert(cmp(sub(Q(47,20),sq(s2)),Q(2))<0,'large nearest horizontal bound');
 assert(cmp(sub(mul(Q(3),sq(s2)),f(s2)),Z)>0&&cmp(sub(mul(Q(6),s2),Q(16,15)),Z)>0,'large interior monotone');
 return {firstGuard:sub(lb(h1),f(s1)).join('/'),middleGuard:sub(lb(h2),f(s2)).join('/'),largeGuard:sub(mul(Q(3),sq(s2)),f(s2)).join('/')};
}
let seed=819761;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function obtuse(){
 const {low,high}=param();let stats={attempt:0,coveredBothDanger:0,compatibleBelow:0,compatibleAbove:0,intervalChecks:0,mirrorIdentities:0};
 let examples=[];
 for(let z=0;z<6000;z++){
  let B=[Z,Z],A=[Q(-100-rand(16),100),Z],C=scale(unit(Q(4+rand(48),100)),Q(100+rand(16),100));
  let q=scale(unit(Q(35+rand(100),100)),Q(62+rand(39),100)),p=scale(unit(Q(100+rand(181),100)),Q(62+rand(39),100));
  let qr=reflect(q,A,B),pr=reflect(p,B,C),P=[A,B,C],Qq=[q,qr,p,pr],D=table(P,Qq),w=D.map(win);stats.attempt++;
  assert(cmp(dist(A,B),ONE)>=0&&cmp(dist(B,C),ONE)>=0&&cmp(dist(A,C),ONE)>=0,'separation');
  assert(cmp(dot(minus(A,B),minus(C,B)),Z)<0,'strict obtuse');
  assert(eq(D[0][0],D[1][0])&&eq(D[0][1],D[1][1])&&eq(D[2][1],D[3][1])&&eq(D[2][2],D[3][2]),'physical reflections');stats.mirrorIdentities+=4;
  if(w.some(x=>x<0)||w[0]!==2||w[1]===2||w[2]!==0||w[3]===0)continue;
  stats.coveredBothDanger++;let R=ranges(D);
  for(let {e,d} of low){let ok=true;for(let [m,M] of R){stats.intervalChecks++;if(!compat(m,M,e,d)){ok=false;break;}}assert(!ok,'strict subcritical simultaneous bad edges impossible');if(ok)stats.compatibleBelow++;}
  for(let {e,d} of high.filter((_,i)=>i%11===0)){let ok=true;for(let [m,M] of R){stats.intervalChecks++;if(!compat(m,M,e,d)){ok=false;break;}}
   if(ok){stats.compatibleAbove++;if(examples.length<4)examples.push({P:P.map(a=>a.map(x=>x.join('/'))),Qq:Qq.map(a=>a.map(x=>x.join('/'))),e:e.join('/'),d:d.join('/'),w});}}
 }
 return {stats,examples};
}
function interior(){
 const {low}=param();let stats={attempt:0,validBank:0,coveredDanger:0,intervalChecks:0,compatibleBelow:0,mirrorIdentities:0};
 for(let z=0;z<6000;z++){
  let a=Q(100+rand(30),100),A=[mul(Q(-1,2),a),Z],B=[mul(HALF,a),Z],C=[mul(Q(rand(101)-50,100),a),mul(Q(87+rand(80),100),a)],P=[A,B,C];stats.attempt++;
  if(cmp(dist(A,C),sq(a))<0||cmp(dist(B,C),sq(a))<0)continue;stats.validBank++;
  let q=[Q(rand(241)-120,100),Q(5+rand(141),100)],qr=[q[0],sub(Z,q[1])],
   qa=plus(A,[Q(rand(101)-50,100),Q(rand(161)-80,100)]),qb=plus(B,[Q(rand(101)-50,100),Q(rand(161)-80,100)]);
  let Qq=[q,qr,qa,qb],D=table(P,Qq),w=D.map(win);
  assert(eq(D[0][0],D[1][0])&&eq(D[0][1],D[1][1]),'literal pair equal');stats.mirrorIdentities+=2;
  if(w.some(x=>x<0)||w[0]!==2||w[1]===2||w[2]!==0||w[3]!==1)continue;stats.coveredDanger++;
  let R=ranges(D);
  for(let {e,d} of low){let ok=true;for(let [m,M] of R){stats.intervalChecks++;if(!compat(m,M,e,d)){ok=false;break;}}assert(!ok,'subcritical interior bad edge impossible');if(ok)stats.compatibleBelow++;}
 }
 return stats;
}
function lower(){
 const P=[[Z,Z],[ONE,Z],unit(Q(56712818196177n,10000000000000n))],q1=unit(sub(Q(5773502691896n,10000000000000n),Q(1,10000000000n))),q2=unit(add(Q(11917535925942n,10000000000000n),Q(1,10000000000n))),q1p=reflect(q1,P[0],P[2]),q2p=reflect(q2,P[0],P[1]),q0a=reflect(q2,P[1],P[2]),q0b=reflect(q1,P[1],P[2]),Qq=[q1,q2,q1p,q2p,q0a,q0b],D=table(P,Qq),w=D.map(win);
 assert(w.join(',')==='1,2,0,0,0,0','literal strict winners');
 assert(P.concat(Qq).every(q=>cmp(dot(q,q),ONE)<=0),'whole central disk coverage of convex hull');
 // Direct explicit branches are zero-based (q1,q2,q1p,q2p,q0a,q0b).
 let branches=[[0,1,1,3],[0,2,0,2],[1,0,1,3],[1,2,1,4],[2,0,0,2],[2,1,0,5]];
 for(let [i,j,x,y] of branches){assert(w[x]!==w[y]&&eq(D[x][i],D[y][i])&&eq(D[x][j],D[y][j]),'literal adaptive branch equality');}
 for(let i=0;i<3;i++){let a=branches.filter(b=>b[0]===i);assert(eq(D[a[0][2]][i],D[a[1][2]][i]),'same exact first response across second alternatives');}
 let R=ranges(D),checks=0,cases=0;
 for(let {e,d,R:rho} of param().high){if(cmp(rho,Q(1532088887n,1000000000n))<=0)continue;
  for(let [m,M] of R){assert(compat(m,M,e,d),'actual supercritical common reports');checks++;}cases++;}
 return {cases,checks,branches:branches.length,firstResponseChecks:3};
}
function run(){return {arith:arithmetic(),obtuse:obtuse(),interior:interior(),lower:lower(),parameterCounts:{low:param().low.length,high:param().high.length}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
