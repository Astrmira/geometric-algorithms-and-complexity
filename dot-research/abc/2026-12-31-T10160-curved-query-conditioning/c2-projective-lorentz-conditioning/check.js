"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,calibrationRank:0,pencilSignBanks:0,negativeCoefficientWitnessPlanes:0,physicalLiftMatrices:0,endpointLimitMatrices:0,exactProjectiveLiftPoints:0,conditionRateChecks:0,actualQuerySpheres:0,actualPowerChecks:0,strictFiniteBanks:0,strictTraceChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mn=(a,b)=>le(a,b)?a:b,mx=(a,b)=>le(a,b)?b:a;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s))),qf=(A,x)=>dot(x,mv(A,x));
function rank(rows,n){let A=rows.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];for(let i=j;i<n;i++)A[r][i]=div(A[r][i],t);for(let i=r+1;i<A.length;i++)if(A[i][j][0]){let s=A[i][j];for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[r][l]));}r++;}return r;}
let L=Array.from({length:5},()=>zeros(5));L[0][4]=L[4][0]=F(1,2);for(let i=1;i<4;i++)L[i][i]=neg(O);
const phi=(x,y)=>[O,x,y,sq(x),sq(y)],G=p=>cat([O],cat(p,[norm(p)]));
let vals=[F(-1),F(-1,3),Z,F(1,2),O],grid=[];for(let x of vals)for(let y of vals)grid.push([x,y]);
let evaluation=grid.map(([x,y])=>{let f=phi(x,y),row=[];for(let i=0;i<5;i++)for(let j=i;j<5;j++)row.push(mul(f[i],f[j]));return row;});ck(rank(evaluation,15)===13,"fixed 25-node calibration rank 13");counter.calibrationRank=13;
function pencil(l,m){let A=Array.from({length:5},()=>zeros(5));A[0][3]=A[3][0]=div(l,T);A[0][4]=A[4][0]=div(m,T);A[1][1]=neg(l);A[2][2]=neg(m);return A;}
function form(l,m,t){let A=pencil(l,m),s=[Z,Z,Z,m,neg(l)];for(let i=0;i<5;i++)for(let j=0;j<5;j++)A[i][j]=sub(A[i][j],mul(t,mul(s[i],s[j])));return A;}
for(let l of [F(-2),F(-1,3),Z,F(2,5),O,F(9,2)])for(let m of [F(-3),F(-1,7),Z,F(1,3),F(2)]){
 let A=pencil(l,m);for(let [x,y] of grid)qck(qf(A,phi(x,y)),Z,"calibration pencil exact vanishing");
 if(l[0]||m[0]){let nullv=[Z,Z,Z,m,neg(l)];vck(mv(A,nullv),zeros(5),"exact pencil null");ck(rank(A,5)<5,"pencil singular");}
 let w=[O,Z,Z,l,m];for(let [i,k] of [[1,l],[2,m]])if(k[0]<0n){let v=unit(5,i);ck(qf(A,w)[0]>0n&&qf(A,v)[0]>0n,"explicit 2D positive form witness");qck(dot(v,mv(A,w)),Z,"positive witness plane orthogonal form");counter.negativeCoefficientWitnessPlanes++;}
 counter.pencilSignBanks++;
}
function build(al,be,g,ep){let l=sq(al),m=sq(be),t=sq(g),K=add(sq(l),sq(m)),M=[unit(5,0),scale(unit(5,1),al),scale(unit(5,2),be),[Z,Z,Z,mul(g,m),neg(mul(g,l))],[Z,Z,Z,l,m]];
 ck(rank(M,5)===5,"explicit genuine projective comparison invertible");let A=mm(mm(tr(M),L),M),B=form(l,m,t);for(let i=0;i<5;i++)vck(A[i],B[i],"physical Lorentz pullback exact");
 let S2=[O,l,m,mul(t,K),K],gram=mm(M,tr(M));for(let i=0;i<5;i++)for(let j=0;j<5;j++)qck(gram[i][j],i===j?S2[i]:Z,"exact squared singular values from orthogonal rows");
 let large=S2.reduce(mx),small=S2.reduce(mn),cond2=div(large,small);
 ck(le(F(1,100),mul(cond2,t))&&le(mul(cond2,t),F(100)),"sharp condition² proportional 1/t");
 let maxError2=Z;
 for(let [x,y] of grid){
  let S=sub(mul(m,sq(x)),mul(l,sq(y))),correction=div(mul(t,sq(S)),K),z=[O,x,y,add(sq(x),mul(l,correction)),add(sq(y),mul(m,correction))],X=[mul(al,x),mul(be,y),mul(g,S)];
  vck(mv(M,z),G(X),"actual physical lifted point exact comparison");qck(qf(A,z),Z,"actual approximate point on pullback true quadric");
  let diff=norm(minus(z,phi(x,y)));qck(diff,div(mul(sq(t),sq(sq(S))),K),"exact projective error²");maxError2=mx(maxError2,diff);counter.exactProjectiveLiftPoints++;
 }
 ck(le(F(1,10000),div(maxError2,sq(t)))&&le(div(maxError2,sq(t)),F(10000)),"calibration maximum error proportional t");counter.conditionRateChecks++;counter.physicalLiftMatrices++;if(ep)counter.endpointLimitMatrices++;
 return {al,be,g,l,m,t,K};
}
let configs=[];
for(let g of [F(1,4),F(1,16),F(1,64),F(1,256),F(1,1024)]){
 for(let [a,b] of [[O,O],[F(1,2),F(3,2)],[F(2),F(1,3)]])configs.push(build(a,b,g,false));
 configs.push(build(O,g,g,true));configs.push(build(g,O,g,true));
}
function ellipse(A,C,h,k,r2){return {A,C,D:neg(mul(A,h)),E:neg(mul(C,k)),F0:sub(add(mul(A,sq(h)),mul(C,sq(k))),r2)};}
function value(q,x,y){return add(add(mul(q.A,sq(x)),mul(q.C,sq(y))),add(add(mul(T,mul(q.D,x)),mul(T,mul(q.E,y))),q.F0));}
function actual(conf,q){let {l,m,g,al,be,t,K}=conf,a=div(add(mul(l,q.A),mul(m,q.C)),K),u=[div(mul(T,q.D),al),div(mul(T,q.E),be),div(sub(mul(m,q.A),mul(l,q.C)),mul(g,K))],center=scale(u,neg(div(O,mul(T,a)))),rad2=sub(norm(center),div(q.F0,a));ck(a[0]>0n,"positive real ball leading coefficient");return {a,u,center,rad2};}
let bank=[ellipse(F(2),F(5),F(1,3),F(-1,4),F(3)),ellipse(F(7,2),F(1,3),Z,F(1,2),F(2)),ellipse(O,O,Z,Z,F(2,3)),ellipse(F(7),F(9),F(-1,2),F(1,5),F(1))];
for(let conf of configs)for(let q of bank){
 let b=actual(conf,q);ck(b.rad2[0]>0n,"genuine actual positive ball radius squared");counter.actualQuerySpheres++;
 for(let [x,y] of grid){
  let S=sub(mul(conf.m,sq(x)),mul(conf.l,sq(y))),X=[mul(conf.al,x),mul(conf.be,y),mul(conf.g,S)],p=add(add(mul(b.a,norm(X)),dot(b.u,X)),q.F0),actualPower=mul(b.a,sub(norm(minus(X,b.center)),b.rad2));
  qck(p,add(value(q,x,y),mul(mul(b.a,conf.t),sq(S))),"exact true finite ellipse-to-ball residual");qck(p,actualPower,"actual ordinary Euclidean sphere power");counter.actualPowerChecks++;
 }
}
// Independent exact margin selection: strictify equality labels for open/closed then choose square dyadic t.
for(let [al,be] of [[O,O],[F(3,2),F(1,3)],[F(1,2),F(2)]]){
 let l=sq(al),m=sq(be),K=add(sq(l),sq(m)),actualBank=bank.concat([ellipse(O,O,Z,Z,O)]);
 for(let mode of ["open","closed"]){
  let strictQs=actualBank.map(q=>{
   let margins=grid.map(([x,y])=>abs(value(q,x,y))).filter(v=>v[0]);let min=margins.reduce(mn),shift=div(min,F(4));
   let q1={...q,F0:add(q.F0,mode==="open"?shift:neg(shift))};
   for(let [x,y] of grid){let u=value(q,x,y),v=value(q1,x,y);ck(v[0]!==0n&&(v[0]<0n)===(mode==="open"?u[0]<0n:u[0]<=0n),"strictified original true finite labels");}
   return q1;
  });
  let mt=O;
  for(let q of strictQs){
   let a=div(add(mul(l,q.A),mul(m,q.C)),K);
   for(let [x,y] of grid){let s=sub(mul(m,sq(x)),mul(l,sq(y))),margin=abs(value(q,x,y));if(s[0])mt=mn(mt,div(margin,mul(F(4),mul(a,sq(s)))));}
  }
  let g=O;while(!lt(sq(g),mt))g=div(g,T);
  let conf={al,be,g,l,m,t:sq(g),K};for(let q of strictQs){
   let b=actual(conf,q);ck(b.rad2[0]>0n,"finite-bank chosen actual ball");
   for(let [x,y] of grid){let s=sub(mul(m,sq(x)),mul(l,sq(y))),X=[mul(al,x),mul(be,y),mul(g,s)],p=mul(b.a,sub(norm(minus(X,b.center)),b.rad2));ck((p[0]<0n)===(value(q,x,y)[0]<0n)&&p[0]!==0n,"strict finite true sign preservation");counter.strictTraceChecks++;}
  }counter.strictFiniteBanks++;
 }
}
console.log(JSON.stringify(counter,null,2));
