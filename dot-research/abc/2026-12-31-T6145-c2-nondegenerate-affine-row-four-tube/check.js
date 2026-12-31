"use strict";
const assert=(x,m="assertion")=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),aq=a=>Q(abs(a[0]),a[1]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,str=a=>a[0]+"/"+a[1],sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i])));
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let z=M.findIndex((r,i)=>i>=k&&r[k][0]!==0n);assert(z!==-1,"singular");[M[z],M[k]]=[M[k],M[z]];let p=M[k][k];for(let j=k;j<=n;j++)M[k][j]=div(M[k][j],p);for(let i=0;i<n;i++)if(i!==k){let v=M[i][k];for(let j=k;j<=n;j++)M[i][j]=sub(M[i][j],mul(v,M[k][j]))}}return M.map(r=>r[n])}
function outer(a,b){return a.flatMap(x=>b.map(y=>mul(x,y)))}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function smul(a,b){return a.map(x=>mul(x,b))}
function sym(a,b){return vadd(outer(a,b),outer(b,a))}
const E1=[Q(0),Q(1),Q(0),Q(0),Q(0)],E2=[Q(0),Q(0),Q(1),Q(0),Q(0)],E3=[Q(0),Q(0),Q(0),Q(1),Q(0)],E4=[Q(0),Q(0),Q(0),Q(0),Q(1)];
let out={banks:[]},seed=43512;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let kind of ["noncollapse","collapsed-favorable","collapsed-derivative"])for(let l of [4,10,20,36]){
let r,d,s=Q(1,1n<<BigInt(12+Math.floor(l/4)));
if(kind==="noncollapse"){r=Q(1);d=Q(0)}else{let t=Q(1,1n<<BigInt(l));r=div(mul(Q(2),t),add(Q(1),sq(t)));d=div(sub(Q(1),sq(t)),add(Q(1),sq(t)))}
assert(eq(add(sq(r),sq(d)),Q(1)));
let J0=[Q(1),Q(0),Q(0),r,d],J3=[Q(1),Q(0),Q(0),Q(-r[0],r[1]),d],J1=smul(E1,mul(Q(2),r)),J2=smul(E2,mul(Q(2),r)),eh=vadd(smul(E3,d),smul(E4,r));
// Physical circle-pole chart. In the noncollapse case rotate e3 radial; the plane normal e4 is entirely tangent.
let M=[outer(J0,J0),sym(J0,J1),sym(J0,J2),vadd(sym(J0,J3),outer(J1,J1))],G=M.map(a=>M.map(b=>dot(a,b)));
let axis=kind==="collapsed-derivative"?[Q(0),Q(0),Q(-d[0],d[1]),r]:[Q(1),Q(0),Q(0),Q(0)],Y1=kind==="collapsed-derivative"?[Q(1),Q(0),Q(0),Q(0)]:[Q(0),Q(0),Q(-d[0],d[1]),r],Y2=[Q(0),Q(1),Q(0),Q(0)],rad=J0.slice(1);
for(let a of [axis,Y1,Y2,rad])assert(eq(dot(a,a),Q(1)));let basis=[axis,Y1,Y2,rad];for(let i=0;i<4;i++)for(let j=0;j<i;j++)assert(eq(dot(basis[i],basis[j]),Q(0)));
let nt=axis[3],ny=Y1[3],nh=rad[3],rho=mul(Q(256),mul(sq(r),mul(s,sq(s)))),P=[];
for(let i=0;i<21;i++){
let u=mul(Q(i-10,10),kind==="collapsed-derivative"?sq(s):s),v=mul(Q((i%7)-3,4),sq(s)),w=mul(Q((i%5)-2,4),mul(s,sq(s))),L=add(sq(u),sq(v)),z=sum([L,mul(mul(Q(2),d),w),sq(w)]),den=add(Q(1),z),Y=vadd(vadd(vadd(J0,smul(J1,u)),smul(J2,v)),vadd(smul(J3,z),smul(eh,mul(mul(Q(2),r),w)))),X=smul(Y,div(Q(1),den));assert(eq(dot(X.slice(1),X.slice(1)),Q(1)));
let full=outer(X,X),q=M.map(a=>dot(a,full)),coef=solve(G,q),delta2=sub(dot(full,full),dot(q,coef));assert(cmp(delta2,Q(0))>=0&&cmp(delta2,sq(rho))<=0);
let t=dot(axis,X.slice(1)),y1=dot(Y1,X.slice(1)),y2=dot(Y2,X.slice(1)),h=dot(rad,X.slice(1)),e=sub(sum([mul(nt,t),mul(ny,y1),mul(nh,h)]),d);assert(eq(add(add(sq(t),sq(y1)),add(sq(y2),sq(h))),Q(1)));
assert(eq(e,sub(X[4],d)));assert(cmp(sq(e),mul(add(sq(d),Q(1,2)),delta2))<=0);
let ds=sum([sq(y1),sq(y2),sq(sub(h,Q(1)))]);assert(cmp(ds,rho)<=0);assert(cmp(h,Q(1,2))>=0);assert(cmp(add(sq(y1),sq(y2)),rho)<=0);assert(cmp(sq(add(h,rho)),sub(Q(1),sq(t)))>=0);P.push({X,t,y1,y2,h,e,delta2})}
let stat={kind,l,points:P.length,r:str(r),rho:str(rho),actualGramChecks:P.length,lineTubeChecks:P.length,scoreIdentities:0,queries:0,transverseFavorableQueries:0,diameterPairs:0,radialErrorChecks:P.length};
if(kind==="collapsed-derivative"){assert(eq(ny,Q(0)));for(let i=0;i<P.length;i++){
let p=P[i];assert(cmp(sub(mul(nt,p.h),mul(nh,p.t)),div(r,Q(2)))>=0);for(let j=0;j<i;j++){let z=sum(p.X.slice(1).map((x,k)=>sq(sub(x,P[j].X[k+1]))));assert(cmp(z,mul(Q(16),rho))<=0);stat.diameterPairs++}}}
else{
assert(cmp(ny,div(r,Q(4)))>=0);for(let j=0;j<45;j++){let nQ=[Q(rng(31)-15,40),mul(ny,Q(rng(17)-8,16)),Q(rng(31)-15,40),Q(rng(31)-15,40)];assert(cmp(dot(nQ,nQ),Q(1))<=0);
let normPhysical=vadd(vadd(smul(axis,nQ[0]),smul(Y1,nQ[1])),vadd(smul(Y2,nQ[2]),smul(rad,nQ[3])));let scores=P.map(p=>dot(normPhysical,p.X.slice(1))).sort(cmp).filter((v,i,L)=>!i||!eq(v,L[i-1]));assert(scores.length>=2);let ix=rng(scores.length-1),k=mul(Q(1,2),add(scores[ix],scores[ix+1])),lam=div(nQ[1],ny),A=sub(nQ[0],mul(lam,nt)),B=nQ[2],C=sub(nQ[3],mul(lam,nh)),constant=sub(mul(lam,d),k);assert(cmp(aq(lam),Q(1))<=0&&cmp(aq(C),Q(2))<=0);
let normTangential=sum(normPhysical.slice(0,3).map(sq));if(cmp(normTangential,mul(Q(16),sq(r)))>0)stat.transverseFavorableQueries++;
for(let p of P){let raw=sub(dot(normPhysical,p.X.slice(1)),k),f=sum([mul(A,p.t),mul(B,p.y2),mul(C,p.h),mul(lam,p.e),constant]);assert(eq(raw,f)&&raw[0]!==0n);stat.scoreIdentities++}
stat.queries++}}
out.banks.push(stat)
}
let result=JSON.stringify(out,null,2);if(typeof console!=="undefined")console.log(result);return result;