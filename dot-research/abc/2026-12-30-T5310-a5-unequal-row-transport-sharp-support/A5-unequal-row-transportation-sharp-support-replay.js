'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,completeMatrices:0,randomMatrices:0,supportChecks:0,starEqualities:0,componentEqualities:0,stationarityChecks:0,pathChecks:0,capacityChecks:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);
function supportI(P,D,taus){let t=P.length,m=P[0].length,w=P.map(sumI),S=range(m).map(i=>sumI(P.map(r=>r[i]))),A=sumI(P.flat().map(x=>x*x)),C=sumI(S.map(x=>x*x)),W=sumI(w.map(x=>x*x));assert(sumI(w)===B(t)*D);
let equal=0;
for(let tau of taus){let T=B(tau),fden=T*B(m)-2n,kden=T-2n,fnum=B(t)*((1n-T)*fden+(T-1n)**2n),L=((A-T*C)*kden-(T-1n)*W)*fden,U=(fnum*kden-(T-1n)*B(t)*fden)*D*D;assert(L<=U,"global support");if(L===U)equal++;stats.supportChecks++}return equal}
let whole=[];
function comp(N,k,f){let p=Array(k).fill(0n);function gen(i,n){if(i===k-1){p[i]=B(n);f(p);return}for(let j=0;j<=n;j++){p[i]=B(j);gen(i+1,n-j)}}gen(0,N)}
for(let [m,D] of [[3,1],[3,2],[3,4],[4,1],[4,2],[5,1],[6,1]]){let t=m-1,ct=0,eq=0,taus=[Math.max(4,m),m+2,2*m];
comp(t*D,t*m,P=>{let rows=range(t).map(i=>P.slice(i*m,(i+1)*m));eq+=supportI(rows,B(D),taus);ct++;stats.completeMatrices++});whole.push({m,D,ct,taus,eq})}
let seed=172912044;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
let random=[];
for(let m of [3,4,5,8,12,20,32,64]){let t=m-1,ct=0,eq=0,taus=[Math.max(4,m),m+3,2*m,100*m];
for(let trial=0;trial<200;trial++){let D=10+rand(200),P=range(t).map(()=>Array(m).fill(0n)),a=rand(t),b=rand(m);for(let i=0;i<t*D;i++){let j=trial%4===0&&rand(3)?a:rand(t),k=trial%4===1&&rand(3)?b:rand(m);P[j][k]++}eq+=supportI(P,B(D),taus);ct++;stats.randomMatrices++}random.push({m,ct,eq})}
function exact(P,T){let t=P.length,m=P[0].length,w=P.map(sum),S=range(m).map(i=>sum(P.map(r=>r[i]))),A=sum(P.flat().map(sq)),C=sum(S.map(sq)),W=sum(w.map(sq)),kap=div(sub(T,O),sub(T,R(2))),F=mul(R(t),add(sub(O,T),div(sq(sub(T,O)),sub(mul(T,R(m)),R(2))))) ,Q=sub(sub(A,mul(T,C)),mul(kap,W));assert(cmp(sum(w),R(t))===0);assert(cmp(Q,sub(F,mul(kap,R(t))))===0,"sharp");let c=div([-Q[0],Q[1]],R(t));
for(let i=0;i<t;i++)for(let j=0;j<m;j++){let dd=sub(add(mul(T,S[j]),mul(kap,w[i])),P[i][j]);assert(cmp(P[i][j],Z)>=0);if(cmp(P[i][j],Z)>0)assert(cmp(dd,c)===0);else assert(cmp(dd,c)>=0);stats.stationarityChecks++}
return {c:c.map(String),Q:Q.map(String),W:W.map(String)}}
let eqSamples=[];
for(let m=3;m<=40;m++){let t=m-1;for(let T of [R(9,2),R(Math.max(4,m)),R(m+5),R(100*m)]){
let kap=div(sub(T,O),sub(T,R(2))),b=div(sub(T,O),sub(mul(T,R(m)),R(2))),delta=div(b,mul(R(4),kap)),w=range(t).map(i=>i===0?add(O,delta):i===1?sub(O,delta):O),P=range(t).map(i=>range(m).map(j=>j===m-1?add(b,mul(kap,sub(w[i],O))):j===i?sub(w[i],add(b,mul(kap,sub(w[i],O)))):Z));
let e=exact(P,T);stats.starEqualities++;if(m<=7)eqSamples.push({m,T:T.map(String),mode:"unequal star",...e});
for(let q of [1,Math.ceil(t/2),t].filter((x,i,a)=>a.indexOf(x)===i)){
let C0=div(O,mul(kap,sub(T,O))),center=div(O,mul(kap,T)),h=div(center,R(q)),x=div(sub(div(O,kap),h),sub(T,O)),P0=range(t).map(i=>range(m).map(j=>j===i?(i<q?x:C0):j===m-1&&i<q?h:Z)),factor=div(R(t),sum(P0.flat())),P=P0.map(r=>r.map(v=>mul(v,factor)));let e=exact(P,T);stats.componentEqualities++;if(m<=7)eqSamples.push({m,T:T.map(String),mode:"disconnected",q,...e})
}
}}
// Check precise path second derivative, center comparison, and component capacity identities for rational tau.
for(let k=1;k<=100;k++){let T=R(300+k,100),kap=div(sub(T,O),sub(T,R(2)));for(let len=4;len<=20;len+=2){assert(cmp(sub(R(len),mul(R(2),kap)),Z)>0);stats.pathChecks++}let critical=div(O,mul(kap,T));
for(let p=1;p<=50;p++){let B3=div(O,add(T,div(O,mul(R(p),sub(T,R(2)))))),lower=mul(B3,sub(O,div(O,mul(T,R(p)))));assert(cmp(lower,critical)===(p===1?0:1));let solo=div(O,mul(kap,sub(T,O))),W=add(div(sub(div(R(p),kap),critical),sub(T,O)),critical);assert(cmp(sub(W,mul(R(p),solo)),mul(critical,div(sub(T,R(2)),sub(T,O))))===0);stats.capacityChecks++}}
return {stats,whole,random,eqSamples};
})();
console.log(JSON.stringify(result));