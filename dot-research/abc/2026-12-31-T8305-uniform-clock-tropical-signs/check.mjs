// Independent uniform-grid embedding controls. All active rows are literal comparisons at retained integer samples.
const Z=BigInt,abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a||1n}
function lcm(a,b){return abs((a/gcd(a,b))*b)}
function det(A){A=A.map(r=>r.slice());let n=A.length,prev=1n,sign=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&A[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[A[j],A[i]]=[A[i],A[j]];sign=-sign}let p=A[i][i];for(let j=i+1;j<n;j++){for(let h=i+1;h<n;h++)A[j][h]=(A[j][h]*p-A[j][i]*A[i][h])/prev;A[j][i]=0n}prev=p}return sign*A[n-1][n-1]}
let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m)}
function matrix(n,k,C){return C.map(({a,b,t})=>{let r=Array(k*(n-1)).fill(0n),p=1n;for(let j=0;j<k;j++,p*=t){if(a)r[(a-1)*k+j]=p;if(b)r[(b-1)*k+j]=-p}return r})}
function annihilate(n,k,C,w){let A=matrix(n,k,C);for(let j=0;j<A[0].length;j++)ck(A.reduce((a,r,i)=>a+r[j]*w[i],0n)===0n,"exact annihilation")}
function compress(W){return W.filter((v,i)=>i===0||v!==W[i-1])}
function grid(n,k,W,T,C,w,desc){let ds=T.reduce((d,t)=>lcm(d,t[1]),1n),U=T.map(([x,y])=>x*(ds/y)),first=U[0];U=U.map(x=>x-first);
for(let i=1;i<U.length;i++)ck(U[i]>U[i-1],"actual integer clock");let R=[];
for(let i=0;i<U.length;i++){let len=i+1<U.length?U[i+1]-U[i]:1n;if(R.length&&R.at(-1).a===W[i])R.at(-1).len+=len;else R.push({a:W[i],start:U[i],len})}
ck(R.reduce((s,r)=>s+r.len,0n)===U.at(-1)+1n,"uniform length");ck(JSON.stringify(R.map(r=>r.a))===JSON.stringify(compress(W)),"preserve compressed word");
for(let i=0;i<U.length;i++){const r=R.find(r=>r.start<=U[i]&&U[i]<r.start+r.len);ck(r&&r.a===W[i],"old sample as actual grid point")}
let E=C.map(({a,b,i})=>({a,b,t:U[i]}));annihilate(n,k,E,w);ck(w.every(v=>v>0n),"positive weights retained");
return{desc,n,d:k-1,originalSamples:W.length,gridPoints:String(U.at(-1)+1n),retainedRows:C.length,integerRuns:R.map(r=>[r.a,String(r.start),String(r.len)])}}
const W=[0,1,2,3,1,3,0,4,0,2,4,3],T=[0,1,513,515,643,651,715,1739,1771,1775,1791,2047].map(Z),S=[18,9,35,28,41,5,24,14,22,43,4,36,47,27,21,42,0],n=5,k=4;
let C=S.map(h=>{let i=Math.floor(h/4),a=W[i],b=Array.from({length:n},(_,j)=>j).filter(j=>j!==a)[h%4];return {i,a,b,t:T[i]}});
let A=matrix(n,k,C),w=C.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>i!==j)));if(w[0]<0n)w=w.map(v=>-v);annihilate(n,k,C,w);
let out=[grid(n,k,W,T.map(t=>[t,1n]),C,w,"DS3 base equal-grid integer witness")];
for(let j=1;j<=3;j++){let WW=[],TT=[],CC=[],ww=[];for(let i=0;i<T.length;i++)for(let h=0;h<k;h++){WW.push(W[i]);TT.push([BigInt(k+1)*T[i]*BigInt(j*7)+BigInt(h+3),BigInt(j*7)])}for(let i=0;i<C.length;i++)for(let h=0;h<k;h++){CC.push({a:C[i].a,b:C[i].b,i:k*C[i].i+h});ww.push(w[i])}out.push(grid(n,k,WW,TT,CC,ww,"rational shifted replicas then integer fill"))}
console.log(JSON.stringify({assertions,out}));
