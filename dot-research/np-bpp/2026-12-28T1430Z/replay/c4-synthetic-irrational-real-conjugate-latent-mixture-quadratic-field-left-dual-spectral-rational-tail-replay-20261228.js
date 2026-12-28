'use strict';
// Pure exact quadratic-field spectral recovery of irrational hidden components,
// followed by rational probability approximation (general theorem uses degree-r algebraic arithmetic).
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const A=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),D=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0,absR=x=>[abs(x[0]),x[1]],zero=rat(0),one=rat(1),sum=L=>L.reduce(A,zero);
function mm(A,B){return A.map(v=>B[0].map((_,j)=>sum(v.map((x,i)=>M(x,B[i][j])))))}
function inv2(X){const d=S(M(X[0][0],X[1][1]),M(X[0][1],X[1][0]));return[[D(X[1][1],d),D(N(X[0][1]),d)],[D(N(X[1][0]),d),D(X[0][0],d)]]}
function field(tr,det){const q=x=>[x,zero],t=[zero,one],a=(x,y)=>[A(x[0],y[0]),A(x[1],y[1])],n=x=>[N(x[0]),N(x[1])],s=(x,y)=>a(x,n(y)),m=(x,y)=>[S(M(x[0],y[0]),M(det,M(x[1],y[1]))),A(A(M(x[0],y[1]),M(x[1],y[0])),M(tr,M(x[1],y[1])))],z=x=>!x[0][0]&&!x[1][0],conj=x=>[A(x[0],M(tr,x[1])),N(x[1])],div=(x,y)=>{const c=conj(y),w=m(y,c);if(w[1][0])throw Error('norm');return m(x,[D(c[0],w[0]),D(c[1],w[0])])},su=L=>L.reduce(a,q(zero)),dot=(x,y)=>su(x.map((v,i)=>m(v,y[i]))),ev=(x,t)=>A(x[0],M(x[1],t)),trace=x=>A(M(rat(2),x[0]),M(tr,x[1]));
 return{q,t,a,n,s,m,z,div,su,dot,ev,trace}}
function test(p){
 const n=4,V=Array.from({length:1<<n},(_,k)=>Array.from({length:n},(_,i)=>k>>i&1));
 const K=field(zero,rat(-2)),half=rat(1,2),locals=Array.from({length:n},(_,i)=>[[half,rat(-1,10+i+p)],[half,rat(1,10+i+p)]]);
 const bank=V.map(x=>{const q=locals.reduce((s,L,i)=>K.m(s,L[x[i]]),K.q(half));return{x,w:K.trace(q)}});
 const pair=(i,j,phi)=>Array.from({length:2},(_,a)=>Array.from({length:2},(_,b)=>sum(bank.filter(t=>t.x[i]===a&&t.x[j]===b).map(t=>phi?M(t.w,phi[t.x[2]]):t.w))));
 const P=pair(0,1,null),O=mm(pair(0,1,[one,zero]),inv2(P)),tr0=A(O[0][0],O[1][1]),det0=S(M(O[0][0],O[1][1]),M(O[0][1],O[1][0])),F=field(tr0,det0);
 const E=O.map((r,i)=>r.map((x,j)=>i===j?F.s(F.q(x),F.t):F.q(x)));
 function nullv(E){const r=E.find(x=>x.some(y=>!F.z(y))),e=[F.n(r[1]),r[0]];if(E.some(r=>!F.z(F.dot(r,e))))throw Error('eig null');return e}
 let a=nullv(E),l=nullv([[E[0][0],E[1][0]],[E[0][1],E[1][1]]]);const sa=F.su(a);a=a.map(x=>F.div(x,sa));const d=F.dot(a,l);l=l.map(x=>F.div(x,d));
 const marg=Array.from({length:2},(_,i)=>sum(bank.filter(t=>t.x[0]===i).map(t=>t.w))),w=F.dot(l,marg.map(F.q)),Pall=[a];
 for(let i=1;i<n;i++){const Q=pair(0,i,null);Pall.push(Q[0].map((_,j)=>F.div(F.dot(l,Q.map(r=>F.q(r[j]))),w)))}
 for(const {x,w:prob}of bank){const z=Pall.reduce((s,L,i)=>F.m(s,L[x[i]]),w);if(cmp(F.trace(z),prob))throw Error('algebraic trace mixture mismatch')}
 const discr=S(M(tr0,tr0),M(rat(4),det0));if(cmp(discr,zero)<=0)throw Error('not real distinct');
 // Bisection sqrt(discriminant), approximate roots to fixed rational precision.
 let lo=zero,hi=one;while(cmp(M(hi,hi),discr)<0)hi=M(hi,rat(2));for(let k=0;k<40;k++){const z=D(A(lo,hi),rat(2));if(cmp(M(z,z),discr)<=0)lo=z;else hi=z}
 const sq=D(A(lo,hi),rat(2)),roots=[D(S(tr0,sq),rat(2)),D(A(tr0,sq),rat(2))],norm=L=>{L=L.map(x=>cmp(x,zero)<0?zero:x);const s=sum(L);return L.map(x=>D(x,s))};
 const ws=norm(roots.map(t=>F.ev(w,t))),probs=roots.map(t=>Pall.map(L=>norm(L.map(x=>F.ev(x,t)))));
 const err=sum(bank.map(({x,w})=>{const fit=sum(ws.map((z,i)=>probs[i].reduce((s,L,j)=>M(s,L[x[j]]),z)));return absR(S(w,fit))}));
 if(cmp(err,rat(1,1000000))>0)throw Error('rational approximation tail');
 return{p,checks:bank.length,err:err.map(String)}
}
function run(){return[0,1,2].map(test)}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
