// Exact binary cycle polar rank and retained-subgraph Gauss controls.
const result=(function(){
const ok=(b,m)=>{if(!b)throw Error(m)},bit=i=>1n<<BigInt(i),wt=x=>{let c=0;while(x){x&=x-1n;c++}return c},par=x=>wt(x)&1,rank=vs=>{let P=new Map;for(let x of vs)while(x){let p=x.toString(2).length-1;if(P.has(p))x^=P.get(p);else{P.set(p,x);break}}return P.size};
const cyc=(n,k)=>Array.from({length:n},(_,i)=>[i,(i+1)%n,(i+k)%n]);
function GQ(){let pts=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pts.push([i,j]);let A=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++)if(new Set([...pts[i],...pts[j],...pts[k]]).size===6)A.push([i,j,k]);return A}
function build(A){let n=A.length,E=[],rows=[],cols=Array(n).fill(0n),bound=[];for(let [r,row]of A.entries()){let b=0n;for(let v of row){let i=E.length;E.push({u:r,v:n+v,i});bound.push(bit(r)^bit(n+v));b^=bit(v);cols[v]^=bit(r)}rows.push(b)}let all=(1n<<BigInt(E.length))-1n;return {n,A,E,rows,cols,bound,all}}
function solveCycle(G,K,T){let P=new Map,C=[];for(let e of G.E)if(K&bit(e.i)){let x=G.bound[e.i],z=bit(e.i);while(x){let p=x.toString(2).length-1;if(P.has(p)){let a=P.get(p);x^=a.x;z^=a.z}else{P.set(p,{x,z});break}}if(!x)C.push(z)}let base=0n;while(T){let p=T.toString(2).length-1;if(!P.has(p))return {C,base:null,rank:P.size};let a=P.get(p);T^=a.x;base^=a.z}return {C,base,rank:P.size}}
function polarRank(C){return rank(C.map(a=>C.reduce((z,b,i)=>par(a&b)?z|bit(i):z,0n)))}
function gs(G,K,T){let A=solveCycle(G,K,T);if(A.base===null)return [0n,0n];let C=A.C.slice(),s=1n;
 function q(x){ok(wt(x)%2===0,'even cycle vector');return (wt(x)/2+wt(A.base&x))&1}
 while(C.length){let i=-1,j=-1;for(let a=0;a<C.length&&i<0;a++)for(let b=a+1;b<C.length;b++)if(par(C[a]&C[b])){i=a;j=b;break}
  if(i<0){for(let x of C)if(q(x))return [0n,0n];s*=2n**BigInt(C.length);break}
  let u=C[i],v=C[j];if(q(u)&&q(v))s=-s;s*=2n;C=C.filter((_,k)=>k!==i&&k!==j).map(x=>x^(par(x&v)?u:0n)^(par(x&u)?v:0n));
 }
 return phase(s,wt(A.base));}
function phase(w,k){switch(k%4){case 0:return [w,0n];case 1:return [0n,w];case 2:return [-w,0n];default:return[0n,-w]}}
function add(a,b){return[a[0]+b[0],a[1]+b[1]]}
function direct(G,K,T){let z=[0n,0n];for(let x=K;;x=(x-1n)&K){let a=0n;for(let e of G.E)if(x&bit(e.i))a^=G.bound[e.i];if(a===T)z=add(z,phase(1n,wt(x)));if(x===0n)break}return z}
let cases=[];for(let A of [cyc(3,2),cyc(6,2),cyc(6,3),cyc(7,3),GQ()]){
 let G=build(A),B=solveCycle(G,G.all,0n),n=G.n,c=2*n-B.rank,r=polarRank(B.C),M=Array.from({length:n},(_,i)=>G.cols.reduce((z,v,j)=>par(G.cols[i]&v)^(i===j)?z|bit(j):z,0n)),mr=rank(M);
 ok(B.C.length===n+c&&r===mr+2*c,'exact cycle polar rank identity');
 if(n===7||n===15)ok(M.every(x=>wt(x)===6)&&6*mr>=n,'proper girth cooccurrence rank');
 let checks=0;for(let b=0;b<1<<(Math.min(2*n,10));b++){let z=BigInt(b),k=wt(z);if(k>3)continue;let K=G.E.reduce((x,e)=>z&(bit(e.u)|bit(e.v))?x&~bit(e.i):x,G.all),Q=solveCycle(G,K,0n),rr=polarRank(Q.C);ok(B.C.length-Q.C.length<=3*k&&rr>=r-6*k,'forced branch edge rank restriction');checks++}
 cases.push({n,c,cycle:B.C.length,gram:r,cooccurrence:mr,weights:M.map(wt),checks});}
let G=build(cyc(3,2)),gaussChecks=0,unbiased=[];for(let T of [0n,bit(0)^bit(3),bit(0)^bit(1),bit(0)]){
 let sum=[0n,0n],target=[0n,0n],negative=0;for(let K=0n;K<=G.all;K++){let a=gs(G,K,T),b=direct(G,K,T);ok(a[0]===b[0]&&a[1]===b[1],'Gauss exact affine parity');gaussChecks++;sum=add(sum,a);if(a[0]<0n||a[1]<0n)negative++}
 for(let X=0n;X<=G.all;X++){let b=0n;for(let e of G.E)if(X&bit(e.i))b^=G.bound[e.i];if(b===T)target=add(target,phase(2n**BigInt(G.E.length-wt(X)),wt(X)))}
 ok(sum[0]===target[0]&&sum[1]===target[1],'uniform retention p=1/2 exact mean weight');unbiased.push({T:String(T),meanNumerator:sum.map(String),den:String(1n<<BigInt(G.E.length)),negative});}
return {cases,gaussChecks,unbiased};})();text(result);store("cycle_sign_rank_result",result);