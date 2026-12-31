let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function split(p){for(let k=1;k<p.length;k++){let a=p.slice(0,k),b=p.slice(k);if(Math.max(...a)<Math.min(...b)||Math.min(...a)>Math.max(...b))return k}return 0}
function sep(p){if(p.length<2)return true;let k=split(p);return !!k&&sep(p.slice(0,k))&&sep(p.slice(k))}
function perms(n,cb){let A=[];function rec(mask){if(A.length===n){cb(A);return}for(let i=0;i<n;i++)if(!(mask>>i&1)){A.push(i);rec(mask|1<<i);A.pop()}}rec(0)}
function actual(p,k){let n=p.length,O=Array.from({length:n},(_,i)=>(i+k)%n),G=Array.from({length:n},()=>new Uint8Array(n)),D=new Int32Array(n);
 for(let i=0;i<n;i++)for(let h=i+2;h<n;h++){let s=0;for(let j=i+1;j<h;j++){let I=[O[i],O[j],O[h]].sort((a,b)=>a-b),z=Math.sign(p[I[2]]-p[I[0]])*(I.filter(v=>v<k).length%2?-1:1);if(s&&s!==z)return false;s=z}let [a,b]=s>0?[i,h]:[h,i];G[a][b]=1;D[b]++}
 let Q=[];for(let i=0;i<n;i++)if(!D[i])Q.push(i);for(let i=0;i<Q.length;i++)for(let j=0;j<n;j++)if(G[Q[i]][j]&&!--D[j])Q.push(j);return Q.length===n}
function one(p){let a=p[0],B=p.slice(2);return B.every(x=>x>a)||B.every(x=>x<a)}
function two(p){let a=p[0],b=p[1],A=p.slice(2),B=p.slice(3);return A.every(x=>x>a)&&B.every(x=>x<b)||A.every(x=>x<a)&&B.every(x=>x>b)}
function predict(p,k){let n=p.length;if(!k)return true;if(k===1)return one(p);if(k===2)return two(p);if(k===n-1)return one(p.slice().reverse());if(k===n-2)return two(p.slice().reverse());return false}
let hist={},banks=[],total=0;for(let n=4;n<=8;n++){let cnt=0;perms(n,p=>{if(!sep(p))return;cnt++;let A=Array.from({length:n},(_,k)=>actual(p,k));ck(A[0],"base separable chart positive");if(n>=5)ck(A.every((x,k)=>x===predict(p,k)),"exact cut formula vs full triple DAG");else ck(A.filter(x=>x).length===3,"five star projective count");
let m=A.filter(x=>x).length,edges=0;for(let k=0;k<n;k++)if(A[k]&&A[(k+1)%n])edges++;ck(m<=3&&edges===m-1,"positive sectors form single proper circular interval");let q=[n,m,A.map(x=>Number(x)).join("")].join();hist[q]=(hist[q]||0)+1});banks.push({n,perms:cnt});total+=cnt}
console.log(JSON.stringify({banks,total,hist,checks}));