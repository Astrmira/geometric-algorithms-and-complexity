'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,completeMatrices:0,randomMatrices:0,supportChecks:0,sharpStocks:0,sharpPairs:0,capacityChecks:0,componentChecks:0,concavityChecks:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);

function params(t,m,T){let k=div(sub(T,O),sub(T,R(2))),q=Math.floor(m/t),ell=m-t*q,f=n=>div(R(n),mul(k,add(R(n),sub(T,R(2))))),V=add(mul(R(t-ell),f(q)),mul(R(ell),f(q+1)));return {k,q,ell,f,V}}
function supportI(P,D,records){let t=P.length,m=P[0].length,w=P.map(sumI),S=range(m).map(i=>sumI(P.map(r=>r[i]))),A=sumI(P.flat().map(x=>x*x)),C=sumI(S.map(x=>x*x)),W=sumI(w.map(x=>x*x));assert(sumI(w)===B(t)*D);for(let {T,k,V} of records){let den=T[1]*k[1],Q=A*den-T[0]*k[1]*C-k[0]*T[1]*W;assert(Q*V[0]+B(t*t)*D*D*den*V[1]<=0n,"support");stats.supportChecks++}}
let complete=[];
function comp(N,k,f){let p=Array(k).fill(0n);function gen(i,n){if(i===k-1){p[i]=B(n);f(p);return}for(let j=0;j<=n;j++){p[i]=B(j);gen(i+1,n-j)}}gen(0,N)}
let banks=[];for(let m=1;m<=6;m++)for(let t=1;t<=Math.min(m,5);t++)if(!(m===6&&t===5))banks.push([t,m,1]);banks.push([2,3,3],[2,4,2],[3,3,2],[3,4,2]);
for(let [t,m,D] of banks){let rec=[R(3),R(7,2),R(5),R(2*m+3)].map(T=>({T,...params(t,m,T)})),ct=0;comp(t*D,t*m,P=>{supportI(range(t).map(i=>P.slice(i*m,(i+1)*m)),B(D),rec);ct++;stats.completeMatrices++});complete.push({t,m,D,ct})}
let seed=19728841;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
let random=[];
for(let [t,m] of [[1,8],[2,9],[3,12],[4,25],[8,8],[8,9],[8,14],[8,16],[8,30],[16,24],[16,45],[20,45],[24,64],[31,128],[63,64],[64,128]]){let rec=[R(3),R(11,3),R(6),R(3*m+2)].map(T=>({T,...params(t,m,T)})),ct=0;
for(let j=0;j<100;j++){let D=20+rand(80),P=range(t).map(()=>Array(m).fill(0n)),i0=rand(t),k0=rand(m);for(let h=0;h<t*D;h++){let i=j%3===0&&rand(3)?i0:rand(t),k=j%3===1&&rand(3)?k0:rand(m);P[i][k]++}supportI(P,B(D),rec);ct++;stats.randomMatrices++}random.push({t,m,ct})}
let sharp=[];
for(let m=1;m<=48;m++)for(let t of [...new Set([1,2,3,Math.floor(m/3),Math.floor(m/2),m-1,m])].filter(t=>t>=1&&t<=m)){for(let T of [R(3),R(301,100),R(9,2),R(2*m+3)]){
let {k,q,ell,f,V}=params(t,m,T),P=range(t).map(()=>range(m).map(()=>Z)),offset=0,W=Z;for(let i=0;i<t;i++){let s=i<ell?q+1:q,w=div(mul(R(t),f(s)),V),x=div(w,R(s));for(let j=offset;j<offset+s;j++)P[i][j]=x;offset+=s;W=add(W,sq(w))}assert(offset===m);let row=P.map(sum),col=range(m).map(j=>sum(P.map(r=>r[j]))),A=sum(P.flat().map(sq)),C=sum(col.map(sq)),Q=sub(sub(A,mul(T,C)),mul(k,sum(row.map(sq))));assert(cmp(sum(row),R(t))===0);assert(cmp(Q,div(R(-t*t),V))===0);for(let i=0;i<t;i++)for(let j=0;j<m;j++){let c=div(R(t),V),g=sub(add(mul(T,col[j]),mul(k,row[i])),P[i][j]);if(cmp(P[i][j],Z)>0)assert(cmp(g,c)===0);else assert(cmp(g,c)>=0);stats.sharpPairs++}stats.sharpStocks++;if([4,8,16,32,48].includes(m)&&T[0]===9n)sharp.push({t,m,T:T.map(String),q,ell,V:V.map(String),W:W.map(String),Q:Q.map(String)})
}}
let samples=[];
for(let T of [R(3),R(301,100),R(7,2),R(4),R(9),R(30)]){let kap=div(sub(T,O),sub(T,R(2)));
for(let p=1;p<=20;p++)for(let d of [1,2,3,7,16,100])for(let b=0;b<p;b++){let a=p-b-1,q=sub(mul(R(p),T),O),Dn=R((a+1)*(d+1)+b*d),Dd=R(d*(d+1)),D=div(Dn,Dd),En=sub(mul(R(p),add(R(d),T)),R(b+1)),Ed=mul(add(R(d-1),T),add(R(d),T)),E=div(En,Ed);
let diff=sub(mul(mul(Dn,q),Ed),mul(En,add(mul(q,Dd),mul(mul(T,sub(T,O)),Dn)))) ;
let cert=add(add(R(a*d*(d+1)),mul(R(b),Ed)),mul(R(a*b),mul(T,sub(T,O))));assert(cmp(diff,cert)===0);assert(cmp(diff,Z)===(p===1?0:1));let M=div(sub(R(p),mul(sub(T,R(2)),div(mul(D,q),add(q,mul(mul(T,sub(T,O)),D))))),kap),I=div(sub(R(p),mul(sub(T,R(2)),E)),kap);assert(cmp(I,M)===(p===1?0:1));stats.capacityChecks++;if(p===2&&d===1&&b===1)samples.push({T:T.map(String),p,d,b,M:M.map(String),I:I.map(String)})
}
for(let p=2;p<=16;p++)for(let j=0;j<80;j++){let ds=range(p).map(i=>1+rand(30)),J=ds.reduce((a,b)=>a+b,0),d=Math.floor(J/p),b=J-p*d,D=sum(ds.map(i=>R(1,i))),Db=add(R(p-b,d),R(b,d+1)),q=sub(mul(R(p),T),O);assert(cmp(D,Db)>=0);
let M=D=>div(sub(R(p),mul(sub(T,R(2)),div(mul(D,q),add(q,mul(mul(T,sub(T,O)),D))))),kap);
assert(cmp(M(D),M(Db))<=0);stats.componentChecks++}
for(let k=1;k<100;k++){let f=n=>div(R(n),mul(kap,add(R(n),sub(T,R(2)))));let d1=sub(f(k+1),f(k)),d2=sub(f(k+2),f(k+1));assert(cmp(d1,d2)>0&&cmp(d2,Z)>0);stats.concavityChecks++}
}
return {stats,complete,random,sharp,samples};
})();
console.log(JSON.stringify(result));