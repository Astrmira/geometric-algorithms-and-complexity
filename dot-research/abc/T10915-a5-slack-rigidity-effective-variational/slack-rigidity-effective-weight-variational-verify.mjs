let assertions=0;function ok(x){assertions++;if(!x)throw Error('assert '+assertions)}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a||1n}function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g]}
const add=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>add(x,[-y[0],y[1]]),mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>q(x[0]*y[1],x[1]*y[0]),sum=a=>a.reduce(add,q(0)),same=(x,y)=>x[0]===y[0]&&x[1]===y[1],sq=x=>mul(x,x);
let seed=932190;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}let banks=0,groups=0;
for(let T of [6,9,18,30])for(let h of [1,2,4])for(let rep=0;rep<6;rep++){let gs=Array.from({length:T},(_,i)=>[1,2,3][i%3]),types=gs.map(g=>g-1),qq=gs.map(g=>g===1?[q(1)]:g===2?[q(3,5),q(4,5)]:[q(1,3),q(2,3),q(2,3)]),w=qq.map(sum),H=gs.reduce((a,b)=>a+b,0),M=3*T,K=M-h,delta=q(1,2*M-1),a=q(M-1,2*M-1),b=q(M,2*M-1),labels=gs.flatMap((g,j)=>Array.from({length:g},(_,i)=>[j,i])),E=Array.from({length:H},(_,i)=>Array.from({length:H},(_,j)=>q(0)));
for(let i=0;i<H;i++)for(let j=i+1;j<H;j++){E[i][j]=E[j][i]=q(rand(5),1000*H*H);}let Et=sum(E.flat());ok(sub(mul(q(h*K),delta),Et)[0]>=0n);
let F=Array.from({length:T},()=>Array.from({length:T},()=>q(0))),G=Array.from({length:T},()=>Array.from({length:T},()=>q(0)));
for(let i=0;i<H;i++)for(let j=0;j<H;j++){let [g,k]=labels[i],[p,l]=labels[j],factor=mul(qq[g][k],qq[p][l]),y=sub(i===j?q(1):a,E[i][j]);F[g][p]=add(F[g][p],mul(factor,E[i][j]));G[g][p]=add(G[g][p],mul(factor,y));}
ok(sub(Et,sum(F.flat()))[0]>=0n);for(let i=0;i<T;i++)for(let j=0;j<T;j++){let expect=sub(add(i===j?b:q(0),mul(a,mul(w[i],w[j]))),F[i][j]);ok(same(expect,G[i][j]));}
let bar=Array.from({length:T},(_,j)=>F[j].map((x,i)=>mul(x,mul(w[j],w[i]))));let wmax=gs.some(x=>x===3)?q(3):q(2);ok(sub(mul(wmax,Et),sum(bar.flat()))[0]>=0n);
// Exact aligned group score row mass identity on arbitrary nonnegative q-mode rows.
for(let j=0;j<8;j++){let C=Array.from({length:T},()=>q(rand(10),7)),lhs=sum(labels.map(([p,i])=>mul(qq[p][i],C[p]))),rhs=sum(C.map((x,p)=>mul(w[p],x)));ok(same(lhs,rhs));let agg=sum(labels.map(([p,i])=>mul(mul(w[p],qq[p][i]),mul(qq[p][i],C[p]))));ok(same(lhs,agg));}
// Exact formal full mean slack identity with E expanded by zero low block.
let fullMean=sub(add(mul(q(K*K),a),mul(q(K),b)),Et),X=q(h,7),axisMean=add(add(mul(q(K*K),b),mul(q(2*K),mul(delta,X))),div(mul(sq(delta),sq(X)),b)),rhs=sub(sub(sub(mul(q(h*K),delta),mul(q(2*K),mul(delta,X))),div(mul(sq(delta),sq(X)),b)),Et);ok(same(sub(fullMean,axisMean),rhs));banks++;groups+=T;}
console.log(JSON.stringify({assertions,banks,groups}));