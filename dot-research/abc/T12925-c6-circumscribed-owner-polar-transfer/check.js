"use strict";
// Certified real algebraic contacts: exact scaled rational intervals at every operation.
// Analytic construction guarantees incidences exactly; intervals prove strict other-power and determinant signs.
const D=10n**70n,Z=[0n,0n],O=[D,D],TWO=[2n*D,2n*D],A=(b,m)=>{if(!b)throw Error(m)};
function f(n,d){A(d>0n,"den");let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function ceil(n,d){return -f(-n,d)}
function R(n,d=1){n=BigInt(n);d=BigInt(d);return [f(n*D,d),ceil(n*D,d)]}
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y),neg=a=>[-a[1],-a[0]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>add(a,neg(b)),
mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));return [f(min(v),D),ceil(max(v),D)]},div=(a,b)=>{A(b[0]>0n||b[1]<0n,"den excludes zero");if(b[1]<0n)return div(neg(a),neg(b));let v=a.flatMap(x=>b.map(y=>[f(x*D,y),ceil(x*D,y)]));return [min(v.map(x=>x[0])),max(v.map(x=>x[1]))]},sq=a=>mul(a,a),
V=(...a)=>a.map(x=>R(x)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,x)=>a.map(v=>mul(v,x)),
dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),
cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],
sgn=a=>a[0]>0n?1:a[1]<0n?-1:0;
function isqrt(n){A(n>=0n,"sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const sqrt=a=>{A(a[0]>=0n,"sqrt interval positive");let l=isqrt(a[0]*D),u=isqrt(a[1]*D);return [l,u+(u*u===a[1]*D?0n:1n)]},unit=a=>scale(a,div(O,sqrt(norm(a)))),pow=(a,n)=>{let b=O;for(let i=0;i<n;i++)b=mul(a,b);return b;};
let seed=123179n;const rand=n=>{seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));};
function det(M){let n=M.length;if(n===1)return M[0][0];let y=Z;for(let j=0;j<n;j++){let t=mul(M[0][j],det(M.slice(1).map(r=>r.filter((_,k)=>k!==j))));y=j%2?sub(y,t):add(y,t);}return y;}

function gauss(M,y){let n=y.length;if(!n)return [];let a=M.map((r,i)=>r.concat(y[i]?[y[i]]:[Z]));for(let i=0;i<n;i++){let j=i;while(j<n&&!sgn(a[j][i]))j++;A(j<n,"Gram rank");[a[i],a[j]]=[a[j],a[i]];let v=a[i][i];a[i]=a[i].map(w=>div(w,v));for(let k=0;k<n;k++)if(k!==i){let t=a[k][i];a[k]=a[k].map((w,l)=>sub(w,mul(t,a[i][l])));}}return a.map(r=>r[n]);}
function prod(A,B){let c=Array.from({length:A.length+B.length-1},()=>Z);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)c[i+j]=add(c[i+j],mul(A[i],B[j]));return c;}

let T=[[0,2,4],[0,3,5],[1,2,6],[1,3,7]],P2=[[0,6],[0,7],[1,4],[1,5],[2,5],[2,7],[3,4],[3,6],[4,6],[5,7]],labels=T.concat(P2),owners=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===Math.floor(i/2)?R(i%2?-1:1):Z)),L=R(399,100),radius=sqrt(L),pole=Array(4).fill(R(1,2));
let H=owners.map((_,i)=>labels.map((a,k)=>a.includes(i)?k:-1).filter(k=>k>=0));A(H.every(a=>a.length===4),"four labels/owner");
let tries=0,U,X,Y;
for(;;){tries++;A(tries<200,"generic cube stock");Y=labels.map(I=>{let y=Array(4).fill(null);for(let i of I){let k=Math.floor(i/2);A(y[k]===null,"no opposite owners");y[k]=R(i%2?1:-1);}let f=y.map((v,k)=>v===null?k:-1).filter(k=>k!==-1),loss=f.length===1?[R(1,100)]:[R(rand(90)+5,10000)];if(f.length===2)loss.push(sub(R(1,100),loss[0]));for(let k=0;k<f.length;k++){let a=sqrt(sub(O,loss[k]));y[f[k]]=rand(2)?a:neg(a);}return y;});U=Y.map(y=>scale(y,div(O,radius)));X=U.map(u=>{let t=dot(u,pole);return scale(minus(u,scale(pole,t)),div(O,sub(O,t)));});if(H.every(I=>{let a=X[I[0]],r=I.slice(1).map(i=>minus(X[i],a)),G=r.map(x=>r.map(y=>dot(x,y)));return sgn(det(G))>0;}))break;}
let strict=0,inc=0,poleSigns=0,vol=0;
for(let i=0;i<8;i++){let a=scale(owners[i],radius),ap=dot(a,pole),d=add(O,ap),C=scale(minus(a,scale(pole,ap)),neg(div(O,d))),r2=sub(norm(C),div(sub(O,ap),d));A(sgn(d)>0&&sgn(r2)>0,"pole/sphere");poleSigns++;for(let j=0;j<Y.length;j++){let q=sub(norm(minus(X[j],C)),r2);if(labels[j].includes(i)){A(q[0]<=0n&&q[1]>=0n,"incidence formula");inc++;}else{A(sgn(q)>0,"strict actual sphere");strict++;}}vol++;}
let conn=0;for(let k=-1;k<labels.length;k++){let a=owners.map(_=>[]);labels.forEach((I,t)=>{if(t!==k)for(let i of I)for(let j of I)if(i!==j)a[i].push(j);});let seen=new Set([0]),s=[0];while(s.length){let i=s.pop();for(let j of a[i])if(!seen.has(j)){seen.add(j);s.push(j);}}A(seen.size===8,"one-site connected");conn++;}
console.log(JSON.stringify({owners:8,sites:labels.length,degree3sites:T.length,private:0,tries,strictSphereSigns:strict,incidenceEnclosures:inc,volumes:vol,poleSigns,connectivityChecks:conn,labels},null,2));
