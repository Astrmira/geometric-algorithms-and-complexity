"use strict";
const assert=(x,m="assertion")=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),aq=a=>Q(abs(a[0]),a[1]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,str=a=>a[0]+"/"+a[1],sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),floor=a=>a[0]/a[1]-(a[0]<0n&&a[0]%a[1]!==0n?1n:0n);
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let z=M.findIndex((r,i)=>i>=k&&r[k][0]!==0n);assert(z!==-1,"singular");[M[z],M[k]]=[M[k],M[z]];let p=M[k][k];for(let j=k;j<=n;j++)M[k][j]=div(M[k][j],p);for(let i=0;i<n;i++)if(i!==k){let v=M[i][k];for(let j=k;j<=n;j++)M[i][j]=sub(M[i][j],mul(v,M[k][j]))}}return M.map(r=>r[n])}
function outer(a,b){return a.flatMap(x=>b.map(y=>mul(x,y)))}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function smul(a,b){return a.map(x=>mul(x,b))}function sym(a,b){return vadd(outer(a,b),outer(b,a))}
let seed=18123;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let out=[];
for(let bnk=0;bnk<3;bnk++){
let rl=[8,16,28][bnk%3],sl=20+2*bnk,rt=Q(1,1n<<BigInt(rl)),den=add(Q(1),sq(rt)),r=div(mul(Q(2),rt),den),d=div(sub(Q(1),sq(rt)),den),s=Q(1,1n<<BigInt(sl)),w=mul(mul(Q(16),r),Q(1,1n<<BigInt(3*sl/2))),rho=sq(w),pa=mul(mul(Q(-1,2),r),s),pb=mul(r,s);
let J0=[Q(1),Q(0),Q(0),r,d],J3=[Q(1),Q(0),Q(0),Q(-r[0],r[1]),d],J1=[Q(0),mul(Q(2),r),Q(0),Q(0),Q(0)],J2=[Q(0),Q(0),mul(Q(2),r),Q(0),Q(0)],M=[outer(J0,J0),sym(J0,J1),sym(J0,J2),vadd(sym(J0,J3),outer(J1,J1))],G=M.map(x=>M.map(y=>dot(x,y))),E1=J1.map(x=>div(x,mul(Q(2),r))).slice(1),E2=J2.map(x=>div(x,mul(Q(2),r))).slice(1),Y1=[Q(0),Q(0),Q(-d[0],d[1]),r],rad=J0.slice(1);
function anchor(p){let D=add(Q(1),sq(p)),T=div(mul(Q(2),p),D),g=div(sub(Q(1),sq(p)),D),y=div(mul(d,sub(Q(1),g)),r),der=div(mul(d,T),mul(r,g));return {T,g,y,der,p}}
let U=anchor(pa),V=anchor(pb),Delta=sub(V.T,U.T),narrow=div(rho,Delta);assert(cmp(Delta,mul(Q(20),w))>0);let stat={rl,sl,r:str(r),rho:str(rho),Delta:str(Delta),points:0,actualGramChecks:0,scaledBoxChecks:0,lipPairChecks:0,fineBoxSamePairs:0,fineBoxCrossPairs:0,interpolationErrChecks:0,nontrivialChecks:0,trueQueryChecks:0,trueScoreIdentities:0,actualMarginPairPools:0,badAxisChecks:0,angleRatioMin:null},P=[];
for(let wi=0;wi<2;wi++){let A=wi?V:U,len=wi?narrow:w;for(let i=0;i<12;i++){
// Groups of nearby rational samples exercise populated fine boxes.
let cl=Math.floor(i/3),fine=i%3,dp=mul(len,Q(640*(cl-2)+fine,65536)),p=add(A.p,dp),yz=add(div(mul(d,sq(p)),r),mul(div(rho,r),Q(800*((cl%5)-2)+fine,262144))),q=mul(mul(r,sq(s)),Q(800*((cl%7)-3)+fine,131072)),D=sum([Q(1),sq(p),sq(yz),sq(q)]),t=div(mul(Q(2),p),D),y1=div(mul(Q(2),yz),D),y2=div(mul(Q(2),q),D),h=div(sub(Q(1),sum([sq(p),sq(yz),sq(q)])),D),x=vadd(vadd(smul(E1,t),smul(Y1,y1)),vadd(smul(E2,y2),smul(rad,h))),X=[Q(1),...x],e=sub(add(mul(r,y1),mul(d,h)),d);assert(eq(dot(x,x),Q(1)));assert(eq(e,sub(X[4],d)));
let f=outer(X,X),rhs=M.map(v=>dot(v,f)),coef=solve(G,rhs),delta2=sub(dot(f,f),dot(rhs,coef));assert(cmp(delta2,Q(0))>=0&&cmp(delta2,sq(rho))<=0,'actual Gram bound');assert(cmp(sq(e),mul(add(sq(d),Q(1,2)),delta2))<=0);
assert(cmp(sq(y1),rho)<=0&&cmp(sq(y2),rho)<=0&&cmp(h,Q(1,2))>=0);
let tdiff=sub(t,A.T),Y1diff=sub(sub(y1,A.y),mul(A.der,tdiff)),sc=[div(tdiff,len),div(Y1diff,div(rho,r)),div(y2,w)];assert(sc.every(z=>cmp(aq(z),Q(4))<=0),"scaled box");assert(cmp(aq(e),rho)<=0);
P.push({wi,t,y1,y2,h,e,X,sc});stat.points++;stat.actualGramChecks++;stat.scaledBoxChecks++}}
for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(P[i].wi===P[j].wi){let md=sum(P[i].sc.map((x,k)=>aq(sub(x,P[j].sc[k]))));assert(cmp(aq(sub(P[i].e,P[j].e)),mul(mul(Q(64),rho),md))<=0);stat.lipPairChecks++}
let E=16n,gamma=div(rho,Q(E)),grid=Q(1,512n*E),groups=new Map();for(let p of P){let key=[p.wi,...p.sc.map(v=>floor(div(v,grid)).toString())].join(",");if(!groups.has(key))groups.set(key,[]);groups.get(key).push(p)}
let groupsList=[...groups.values()];
for(let i=0;i<groupsList.length;i++)for(let j=i;j<groupsList.length;j++){
let L=groupsList[i],R=groupsList[j],a=L[0],b=R[0],cross=a.wi!==b.wi,common;
if(cross){let slope=div(sub(b.e,a.e),sub(b.t,a.t));assert(cmp(aq(slope),div(mul(Q(4),rho),Delta))<=0);common=p=>add(a.e,mul(slope,sub(p.t,a.t)));stat.fineBoxCrossPairs++}
else{let dv=a.sc.map((x,k)=>sub(b.sc[k],x)),norm2=dot(dv,dv);common=norm2[0]===0n?(p=>a.e):(p=>add(a.e,mul(div(sub(b.e,a.e),norm2),dot(dv,p.sc.map((x,k)=>sub(x,a.sc[k]))))));stat.fineBoxSamePairs++}
for(let p of [...new Set([...L,...R])]){let err=aq(sub(p.e,common(p)));assert(cmp(err,div(gamma,Q(16)))<=0,"pair interpolation");stat.interpolationErrChecks++;if(err[0]!==0n)stat.nontrivialChecks++}
}
for(let z=0;z<12;z++){
let q1=Q(z%2?-1:1,2),q2=mul(div(w,r),Q(rng(17)-8,32)),qt=Q(rng(21)-10,40),qh=Q(rng(21)-10,40);assert(cmp(sum([sq(q1),sq(q2),sq(qt),sq(qh)]),Q(1))<=0);
assert(cmp(mul(aq(q2),r),mul(aq(q1),w))<=0);let ratio=div(aq(q1),r);assert(cmp(ratio,Q(32))>0);stat.badAxisChecks++;
let coeff=div(q1,r),C=sub(qh,mul(coeff,d)),A=qt,B=q2;assert(cmp(aq(C),div(ratio,Q(2)))>=0);assert(cmp(aq(div(coeff,C)),Q(2))<=0);assert(cmp(mul(aq(div(B,C)),w),mul(Q(2),rho))<=0);
let vals=P.map(p=>sum([mul(q1,p.y1),mul(q2,p.y2),mul(qt,p.t),mul(qh,p.h)])).sort(cmp).filter((x,i,L)=>!i||!eq(x,L[i-1]));let i=rng(vals.length-1),b=mul(Q(1,2),add(vals[i],vals[i+1]));for(let p of P){let raw=sub(sum([mul(q1,p.y1),mul(q2,p.y2),mul(qt,p.t),mul(qh,p.h)]),b),form=sum([mul(A,p.t),mul(B,p.y2),mul(C,p.h),mul(coeff,p.e),sub(mul(coeff,d),b)]);assert(eq(raw,form)&&raw[0]!==0n);stat.trueScoreIdentities++}
stat.trueQueryChecks++;
}
// An actual far two-trace: a cross-window upper support edge of the (t,q1*y1+qh*h) stock.
let pair=null;const q1=Q(1,2),qh=Q(1,4);for(let i=0;i<12&&!pair;i++)for(let j=12;j<24&&!pair;j++){let p=P[i],q=P[j],base=p=>add(mul(q1,p.y1),mul(qh,p.h)),qt=div(sub(base(q),base(p)),sub(p.t,q.t)),score=p=>add(mul(qt,p.t),base(p)),val=score(p);assert(eq(val,score(q)));let others=P.filter((_,z)=>z!==i&&z!==j).map(score),next=others.reduce(max);if(cmp(val,next)>0){assert(cmp(sum([sq(qt),sq(q1),sq(qh)]),Q(1))<=0);pair={i,j,p,q,qt,threshold:mul(Q(1,2),add(val,next)),gap:mul(Q(1,2),sub(val,next)),score}}}assert(pair,'no true far pair');
let fw=min(Q(1),div(pair.gap,mul(Q(512),rho))),cellKey=p=>p.sc.map(v=>floor(div(v,fw)).toString()).join(',');let left=P.filter(p=>p.wi===0&&cellKey(p)===cellKey(pair.p)),right=P.filter(p=>p.wi===1&&cellKey(p)===cellKey(pair.q));let aa=left[0],bb=right[0],slope=div(sub(bb.e,aa.e),sub(bb.t,aa.t)),proj=p=>add(aa.e,mul(slope,sub(p.t,aa.t))),hit=0;
for(let p of [...left,...right]){let f=sub(pair.score(p),pair.threshold),projectedH=div(sum([d,mul(Q(-1),mul(r,p.y1)),proj(p)]),d),projScore=sub(sum([mul(pair.qt,p.t),mul(q1,p.y1),mul(qh,projectedH)]),pair.threshold);assert(f[0]*projScore[0]>0n);if(f[0]>0n)hit++;stat.actualMarginPairPools++}assert(hit===2);stat.farPairMargin=str(pair.gap);stat.farPairLabels=[pair.i,pair.j];
stat.angleRatioMin=str(div(Q(1,2),r));out.push(stat)
}
let result=JSON.stringify(out,null,2);if(typeof console!=="undefined")console.log(result);return result;