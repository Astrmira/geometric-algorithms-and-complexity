
function choose(n,k){if(k<0||k>n)return 0n;let a=1n;k=Math.min(k,n-k);for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
function fac(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function comp(n,k){let out=[];function f(a,b){if(a.length===k-1){out.push(a.concat(b));return}for(let i=0;i<=b;i++)f(a.concat(i),b-i)}f([],n);return out}
function abs(x){return x<0n?-x:x}
function mapCount(a,q){let M=new Map();for(let k of comp(q,a.length)){let num=k.reduce((s,x,i)=>s*choose(a[i],x),1n);if(num)M.set(k.join(","),num)}return M}
function direct(a){let n=a.reduce((s,x)=>s+x,0),left=a.slice(),M=Array.from({length:n+1},()=>new Map()),W=0n;
 function visit(word){if(word.length===n){W++;let count=Array(a.length).fill(0);for(let k=0;k<=n;k++){let key=count.join(",");M[k].set(key,(M[k].get(key)||0n)+1n);if(k<n)count[word[k]]++}return}
 for(let i=0;i<a.length;i++)if(left[i]){left[i]--;visit(word.concat(i));left[i]++}}
 visit([]);return{M,W}}
function exactChecks(){
 let profileChecks=0,tvChecks=0,words=0n;
 for(let n=1;n<=7;n++){let rows=comp(n,3).map(a=>({a,...direct(a)}));for(let R of rows){words+=R.W;for(let q=0;q<=n;q++){let exact=mapCount(R.a,q),D=choose(n,q);if(R.M[q].size!==exact.size)throw Error("support");for(let [key,num] of exact){if(R.M[q].get(key)*D!==num*R.W)throw Error("count");profileChecks++}}}
 for(let R of rows)for(let S of rows)for(let q=0;q<=n;q++){let D=choose(n,q),A=mapCount(R.a,q),B=mapCount(S.a,q),keys=new Set([...A.keys(),...B.keys()]),v=0n,u=0n;for(let k of keys){v+=abs((A.get(k)||0n)-(B.get(k)||0n));u+=abs((R.M[q].get(k)||0n)*S.W-(S.M[q].get(k)||0n)*R.W)}if(v*R.W*S.W!==u*D)throw Error("TV identity");tvChecks++}}
 return{words:words.toString(),profileChecks,tvChecks}
}
function tv(a,b,q){let n=a.reduce((s,x)=>s+x,0);if(n!==b.reduce((s,x)=>s+x,0))throw Error("totals");if(a.length===2){let A=0n,D=choose(n,q);for(let k=Math.max(0,q-Math.max(a[1],b[1]));k<=Math.min(q,Math.max(a[0],b[0]));k++)A+=abs(choose(a[0],k)*choose(a[1],q-k)-choose(b[0],k)*choose(b[1],q-k));return[A,2n*D]}
 let M=mapCount(a,q),N=mapCount(b,q),D=2n*choose(n,q),A=0n;for(let key of new Set([...M.keys(),...N.keys()]))A+=abs((M.get(key)||0n)-(N.get(key)||0n));return[A,D]}
function run(){let records=[];for(let N of [120,300,1000])for(let delta of [1,5,10])for(let r of [0,1,5,25,100].filter(r=>r<=N)){let q=N-r,A=[N/2,N/2],B=[N/2+delta,N/2-delta],u=tv(A,B,q);records.push({N,delta,r,tvFloor1e12:String(u[0]*1000000000000n/u[1])})}
return{exact:exactChecks(),records}}
if(typeof module!=="undefined")module.exports={run};if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
