'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,rootEnclosures:0,signTests:0,bisections:0,maskRowChecks:0,maskDifferenceChecks:0,explicitPairTests:0,blockProbabilityChecks:0,weightedSecondChecks:0,physicalCrossChecks:0,alternateGramChecks:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);

function isqrt(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x){assert(x*x<=n&&(x+1n)*(x+1n)>n);return x}x=y}}
const D=1n<<160n;
function sqrtBounds(a){assert(a[0]>=0n);let k=isqrt(a[0]*D*D/a[1]),l=R(k,D),h=R(k+1n,D);assert(cmp(sq(l),a)<=0&&cmp(sq(h),a)>0);stats.rootEnclosures++;return[l,h]}
const I=a=>[a,a],Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[[-a[1][0],a[1][1]],[-a[0][0],a[0][1]]],Isub=(a,b)=>Iadd(a,Ineg(b)),imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q),Imul=(a,b)=>{let x=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(x),imax(x)]},Idiv=(a,b)=>{assert(cmp(b[0],Z)>0);return Imul(a,[div(O,b[1]),div(O,b[0])])},Isqrt=a=>{assert(cmp(a[0],Z)>=0);return [sqrtBounds(a[0])[0],sqrtBounds(a[1])[1]]},Iscale=(a,b)=>Imul(a,I(b)),Ione=I(O),Izero=I(Z),Isq=a=>Imul(a,a),sign=a=>{stats.signTests++;return cmp(a[0],Z)>0?1:cmp(a[1],Z)<0?-1:0},ser=x=>x.map(String),iser=x=>x.map(ser);
function parity(n){n^=n>>>16;n^=n>>>8;n^=n>>>4;n&=15;return (0x6996>>>n)&1}
function design(m,r){let p=m-2,k=p-1;assert((p&(p-1))===0&&p>=2);let q=Math.floor(r/k),rem=r%k,n=range(k).map(i=>i<rem?q+1:q),c=R(p-2,2*(p-1));assert(n.reduce((a,b)=>a+b,0)===r&&q>0);
for(let f=1;f<p;f++){let ct=0;for(let a=0;a<p;a++){ct+=parity(f&a);stats.maskRowChecks++}assert(ct===p/2)}
for(let d=1;d<p;d++){let ct=0;for(let f=1;f<p;f++){if(!parity(f&d))ct++;stats.maskDifferenceChecks++}assert(ct===p/2-1)}
if(p<=32)for(let a=0;a<p;a++)for(let b=a+1;b<p;b++){let ct=0;for(let f=1;f<p;f++)if(parity(f&a)===parity(f&b))ct++;assert(cmp(R(ct,k),c)===0);stats.explicitPairTests++}
let massS=Izero;if(rem>0)massS=Iadd(massS,Iscale(sqrtBounds(R(q+1)),R(rem)));if(k-rem>0)massS=Iadd(massS,Iscale(sqrtBounds(R(q)),R(k-rem)));
let xi=Idiv(massS,sqrtBounds(R(B(r)*B(k))));assert(cmp(xi[0],Z)>0&&cmp(xi[0],O)<=0);return{m,p,k,q,rem,n,c,xi,r}}
function evaluate(S,b){let {m,p,k,n,c,xi,r}=S,t=m-1,rm2=R(B(r)*B(m)*B(m)),avgB=Iscale(xi,b),b2=sq(b),regN=Iadd(Isub(Ione,Iscale(avgB,R(2))),I(mul(R(2),b2))),specN=I(R(1,2));
function axis(N){let A=Iadd(Ione,Iscale(Isub(N,I(R(1,m))),rm2)),L=R(t,m),y=Idiv(I(L),Iadd(Ione,Isqrt(Iadd(Ione,Iscale(A,L)))));assert(cmp(y[0],Z)>0);let unit=Isub(Iadd(Iscale(y,R(2)),Imul(A,Isq(y))),I(L));assert(cmp(unit[0],Z)<=0&&cmp(unit[1],Z)>=0);return y}
let x=axis(regN),y=axis(specN),RR=I(mul(c,b2)),RS=Iscale(avgB,R(1,2));
function gap(a,b,C){let ab=Imul(a,b),z=Isub(I(R(t,m)),Iadd(Imul(Iadd(Ione,a),Iadd(Ione,b)),Iscale(Imul(ab,Isub(C,I(R(1,m)))),rm2))),alt=Isub(I(R(-1,m)),Iadd(Iadd(a,b),Imul(ab,Iadd(Ione,Iscale(Isub(C,I(R(1,m))),rm2)))));assert(cmp(z[0],alt[1])<=0&&cmp(alt[0],z[1])<=0);stats.alternateGramChecks++;return [imax([z[0],alt[0]]),imin([z[1],alt[1]])]}
let gRR=gap(x,x,RR),gRS=gap(x,y,RS);return {b,x,y,gRR,gRS,regN,specN,RR,RS,avgB}}
function choose(S){let m=S.m;if(m===4)return evaluate(S,R(12971,100000));let lo=Z,hi=R(1,m);assert(sign(evaluate(S,lo).gRR)<0&&sign(evaluate(S,hi).gRR)>0,"reg bracket");for(let i=0;i<78;i++){let b=div(add(lo,hi),R(2)),g=sign(evaluate(S,b).gRR);assert(g!==0,"strict bisection");if(g>0)hi=b;else lo=b;stats.bisections++}
let A=evaluate(S,add(hi,R(1,B(100)*B(m)**4n)));if(sign(A.gRR)>0&&sign(A.gRS)>0)return A;return evaluate(S,hi)}
let results=[];
for(let p of [2,4,8,16,32,64,128,256,512,1024,2048]){let m=p+2,r=m===4?63:4*m*m,S0=design(m,r),A=choose(S0),{b,x,y,gRR,gRS}=A,{n,k,xi}=S0;assert(sign(gRR)>0&&sign(gRS)>0,"true strict new pairs");assert(cmp(x[1],y[0])<0,"unequal axes");let sumB2=Z,sumB=Izero,groups=[];
for(let i=0;i<k;i++){let bI2=mul(sq(b),R(B(r),B(k)*B(n[i]))),bI=sqrtBounds(bI2);assert(cmp(bI[0],Z)>0&&cmp(bI[1],O)<0);// exact row mass and old-new nonnegative margins by actual beta entries
sumB2=add(sumB2,mul(R(n[i]),bI2));sumB=Iadd(sumB,Iscale(bI,R(n[i])));stats.weightedSecondChecks++;
if(p<=32){for(let a=0;a<p+1;a++){let beta=range(m).map(j=>a===p?(j===p||j===p+1?I(R(1,2)):Izero):j===a?Isub(Ione,bI):j===p+parity((i+1)&a)?bI:Izero),w=a===p?y:x,Bsum=beta.reduce(Iadd,Izero);assert(cmp(Bsum[0],O)<=0&&cmp(Bsum[1],O)>=0);stats.blockProbabilityChecks++;
for(let j=0;j<m;j++){assert(cmp(beta[j][0],Z)>=0);let dev=Imul(w,Isub(Iscale(beta[j],R(m)),Ione)),oldNew=Iadd(Iadd(Ione,w),dev),trueMin=Iadd(Ione,Iscale(Imul(w,beta[j]),R(m)));assert(cmp(oldNew[0],trueMin[1])<=0&&cmp(trueMin[0],oldNew[1])<=0&&cmp(trueMin[0],O)>=0);stats.physicalCrossChecks++}}
}
if(p<=32||i<2||i===k-1)groups.push({mask:i+1,count:n[i],bSquared:ser(bI2),bBounds:iser(bI)})}
assert(cmp(sumB2,mul(R(r),sq(b)))===0);let avg=Iscale(sumB,R(1,r));assert(cmp(avg[0],A.avgB[1])<=0&&cmp(A.avgB[0],avg[1])<=0);
results.push({m,p,r,q:S0.q,rem:S0.rem,xi:iser(xi),b:ser(b),relativeAxisRegular:iser(x),relativeAxisSpecial:iser(y),normalizedRegularGap:iser(gRR),normalizedCrossGap:iser(gRS),normRegular:iser(A.regN),normSpecial:iser(A.specN),groups})}

// Independent exact Q(sqrt2) formal-series audit of the asymptotic proof.
const K0=[Z,Z],K1=[O,Z],K2=[Z,O],K=(a,b=0)=>[R(a),R(b)],ka=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],kn=a=>[[-a[0][0],a[0][1]],[-a[1][0],a[1][1]]],ks=(a,b)=>ka(a,kn(b)),km=(a,b)=>[add(mul(a[0],b[0]),mul(R(2),mul(a[1],b[1]))),add(mul(a[0],b[1]),mul(a[1],b[0]))],ke=(a,b)=>cmp(a[0],b[0])===0&&cmp(a[1],b[1])===0;
let N=4,ps=a=>range(N).map(i=>a[i]||K0),pa=(a,b)=>range(N).map(i=>ka(a[i],b[i])),pn=a=>a.map(kn),pd=(a,b)=>pa(a,pn(b)),pm=(a,b)=>range(N).map(i=>range(i+1).reduce((v,j)=>ka(v,km(a[j],b[i-j])),K0)),pS=ps([K0,K1]),oneP=ps([K1]),pB=ps([K(2,-1),K(-3,2),[R(9),R(-51,8)]]),pJ=ps([K1,K(2,-1),[R(3,2),R(-1)]]),pSig=ps([K2,[Z,R(1,2)],[R(-1),R(7,8)]]),pC=ps([[R(1,2),Z],[R(-1,2),Z],[R(-3,2),Z]]),pA=ps([K0,K0,[R(1,2),Z]]);
let pD=pa(pd(oneP,pm(ps([K(2)]),pm(pS,pB))),pm(pd(ps([K(2)]),pC),pm(pm(pS,pB),pm(pS,pB))));
let pSqrt=ps([K1,K(-2,1),[R(9,2),R(-3)]]); // recompute order2 = -B1+B0²/4 = 9/2 -3 sqrt2
let t1=pd(pm(pSqrt,pSqrt),pD),t2=pd(pm(pJ,pSqrt),oneP),t3=pd(pd(pd(pm(ps([K(2)]),pB),pm(pa(pC,pm(pS,pd(ps([K(2)]),pC))),pm(pB,pB))),pSqrt),ps([K0,K0,[R(1,4),Z]]));
for(let i=0;i<=2;i++)assert(ke(t1[i],K0)&&ke(t2[i],K0)&&ke(t3[i],K0));
let spec=pd(pa(pm(ps([K(2)]),pm(pA,pSig)),pm(pa(pd(ps([[R(1,2),Z]]),pS),pm(pA,pA)),pm(pSig,pSig))),pd(oneP,pS));for(let i=0;i<=2;i++)assert(ke(spec[i],K0));
let G=pd(pd(pm(pS,pd(pm(pm(pJ,pSig),pd(oneP,pm(ps([[R(1,2),Z]]),pB))),oneP)),pm(pA,pa(pJ,pSig))),pm(pm(pA,pA),pm(pJ,pSig)));
for(let i=0;i<=2;i++)assert(ke(G[i],K0));assert(ke(G[3],[R(3,4),R(-1,2)]));assert(cmp(sq(R(3,4)),mul(R(2),sq(R(1,2))))>0);
const series={B:pB.slice(0,3).map(iser),J:pJ.slice(0,3).map(iser),Sigma:pSig.slice(0,3).map(iser),crossGap:G.map(iser)};
return {stats,results,series};
})();
console.log(JSON.stringify(result));