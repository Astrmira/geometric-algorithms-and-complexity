// Exact Gaussian-integer open-Pfaffian overlap controls, including fixed pins and parity.
const result=(function(){
const ok=(x,m)=>{if(!x)throw Error(m)},Z=[0n,0n],O=[1n,0n],I=[0n,1n],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],zero=a=>!a[0]&&!a[1],conj=a=>[a[0],-a[1]],wt=x=>{let z=0;for(;x;x&=x-1)z++;return z},bit=i=>1<<i;
let seed=579210;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n}
function mat(n){return Array.from({length:n},()=>Array.from({length:n},()=>Z))}
function fill(n){let A=mat(n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=[BigInt(rand(3)-1),BigInt(rand(3)-1)];A[i][j]=a;A[j][i]=neg(a)}return A}
function pf(A,S=null){let s=S||A.map((_,i)=>i);if(s.length%2)return Z;if(!s.length)return O;let z=Z;for(let j=1;j<s.length;j++)if(!zero(A[s[0]][s[j]])){let x=mul(A[s[0]][s[j]],pf(A,s.filter((_,k)=>k!==0&&k!==j)));z=add(z,j%2?x:neg(x))}return z}
function setup(h,m,b){let tags=[],x=0,y=0,z=0;while(x<m||y<b||z<h){let opts=[];if(x<m)opts.push("x");if(y<b)opts.push("y");if(z<h)opts.push("h");let t=opts[rand(opts.length)];tags.push(t==="x"?{t,k:x++}:t==="y"?{t,k:y++}:{t,k:z++})}return {tags,A:fill(tags.length),h,m,b}}
function directValue(U,x,y){let s=U.tags.flatMap((q,j)=>q.t==="h"||(q.t==="x"&&(x>>q.k&1))||(q.t==="y"&&(y>>q.k&1))?[j]:[]);return pf(U.A,s)}
function normal(U,y){let H=[],X=[];for(let j=0;j<U.tags.length;j++){let q=U.tags[j];if(q.t==="h"||q.t==="y"&&(y>>q.k&1))H.push(j);else if(q.t==="x")X.push(j)}
 let S=H.concat(X),e=S.map(j=>X.includes(j)&&H.filter(i=>i>j).length%2?[-1n,0n]:O);let A=S.map((j,a)=>S.map((k,b)=>mul(mul(U.A[j][k],e[a]),e[b])));return {A,h:H.length,m:U.m,nontriv:e.some(a=>a[0]===-1n)}}
function overlap(U,V,tw=0,herm=true){let {h:a,m}=U,{h:b}=V;if((a+b)&1)return Z;let n=a+b+2*m,C=mat(n),p=a&1;
 for(let i=0;i<U.A.length;i++)for(let j=0;j<U.A.length;j++)C[i][j]=herm?conj(U.A[i][j]):U.A[i][j];
 let order=Array.from({length:m},(_,j)=>b+m-1-j).concat(Array.from({length:b},(_,j)=>j)),w=order.map(k=>k>=b?mul(neg(I),(tw>>(k-b)&1)?[-1n,0n]:O):O),off=a+m;
 for(let i=0;i<order.length;i++)for(let j=0;j<order.length;j++)C[off+i][off+j]=mul(mul(V.A[order[i]][order[j]],w[i]),w[j]);
 for(let i=0;i<m;i++){let u=a+i,v=off+(m-1-i);C[u][v]=O;C[v][u]=neg(O)}
 return mul(p?neg(I):O,pf(C));}
let checks=0,modeChecks=0,incompat=0,odd=0,zeroEmpty=0,cutReorder=0,nonzero=0;
function test(U,V,y,z,tw){let A=normal(U,y),B=normal(V,z),m=U.m,d=Z;for(let x=0;x<1<<m;x++){let f=directValue(U,x,y),g=directValue(V,x,z);ok(eq(f,pf(A.A,Array.from({length:A.h},(_,i)=>i).concat(Array.from({length:m},(_,i)=>A.h+i).filter((_,i)=>x>>i&1)))),'reordered A exact');ok(eq(g,pf(B.A,Array.from({length:B.h},(_,i)=>i).concat(Array.from({length:m},(_,i)=>B.h+i).filter((_,i)=>x>>i&1)))),'reordered B exact');let q=mul(conj(f),g);d=add(d,wt(x&tw)%2?neg(q):q);modeChecks++}
 let p=overlap(A,B,tw,true);ok(eq(d,p),'open Pf overlap exact');checks++;if(!zero(p))nonzero++;if((A.h+B.h)&1){incompat++;ok(zero(p),'incompatible parity')}else if(A.h&1)odd++;if(zero(directValue(U,0,y))||zero(directValue(V,0,z)))zeroEmpty++;if(A.nontriv||B.nontriv)cutReorder++;}
for(let j=0;j<260;j++){let m=1+rand(5),U=setup(rand(4),m,rand(4)),V=setup(rand(4),m,rand(4));test(U,V,rand(1<<U.b),rand(1<<V.b),rand(1<<m))}
let U={h:2,m:2,b:0,tags:[{t:"h",k:0},{t:"x",k:0},{t:"h",k:1},{t:"x",k:1}],A:mat(4)};U.A[0][1]=O;U.A[1][0]=neg(O);U.A[2][3]=O;U.A[3][2]=neg(O);test(U,U,0,0,0);ok(eq(overlap(normal(U,0),normal(U,0),0,true),O),'singular empty but nonzero signature exact');
return {checks,modeChecks,incompat,odd,zeroEmpty,cutReorder,nonzero};})();text(result);store("pf_overlap_result",result);