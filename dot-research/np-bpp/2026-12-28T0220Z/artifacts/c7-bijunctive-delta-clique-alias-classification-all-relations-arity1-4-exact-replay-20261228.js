// Exhaustive all nonempty relations arity1..4; classify bijunctive delta matroids.
function pop(x){let n=0;while(x){n++;x&=x-1}return n}
function delta(M,n){let R=new Set(M);for(let x of M)for(let y of M){let d=x^y;for(let e=0;e<n;e++)if(d>>e&1){let ok=false;for(let f=0;f<n;f++)if(d>>f&1&&R.has(x^((1<<e)|(1<<f))))ok=true;if(!ok)return false}}return true}
function masks(M,n){let unary=Array(n).fill(0),pair=Array.from({length:n},()=>Array(n).fill(0));for(let x of M)for(let i=0;i<n;i++){unary[i]|=1<<(x>>i&1);for(let j=i+1;j<n;j++)pair[i][j]|=1<<((x>>i&1)*2+(x>>j&1))}return{unary,pair}}
function isBij(M,n,T){let R=new Set(M);for(let x=0;x<1<<n;x++)if(!R.has(x)){let ok=true;for(let i=0;i<n;i++){if(!(T.unary[i]>>(x>>i&1)&1))ok=false;for(let j=i+1;j<n;j++)if(!(T.pair[i][j]>>((x>>i&1)*2+(x>>j&1))&1))ok=false}if(ok)return false}return true}
function classify(M,n,T){let free=Array.from({length:n},(_,i)=>i).filter(i=>T.unary[i]===3),P=Array.from({length:n},(_,i)=>i);function find(i){while(P[i]!==i)i=P[i];return i}function join(i,j){P[find(i)]=find(j)}
for(let i of free)for(let j of free)if(i<j&&[6,9].includes(T.pair[i][j]))join(i,j);
let comps=new Map;for(let i of free){let p=find(i);if(!comps.has(p))comps.set(p,[]);comps.get(p).push(i)}
if([...comps.values()].some(C=>C.length>2))return false;
for(let i of free)for(let j of free)if(i<j&&find(i)!==find(j)&&(comps.get(find(i)).length===2||comps.get(find(j)).length===2)&&T.pair[i][j]!==15)return false;
let S=free.filter(i=>comps.get(find(i)).length===1),act=new Map(S.map(i=>[i,null])),adj=new Map(S.map(i=>[i,new Set()]));
for(let i of S)for(let j of S)if(i<j){let missing=15^T.pair[i][j];if(pop(missing)>1)return false;if(missing){let f=Math.log2(missing),a=f>>1,b=f&1;if((act.get(i)!==null&&act.get(i)!==a)||(act.get(j)!==null&&act.get(j)!==b))return false;act.set(i,a);act.set(j,b);adj.get(i).add(j);adj.get(j).add(i)}}
for(let i of S)for(let j of adj.get(i))for(let k of adj.get(i))if(j!==k&&!adj.get(j).has(k))return false;return true}
let results=[];for(let n=1;n<=4;n++){let nR=(1<<(1<<n)),bij=0,d=0,c=0,mism=0;let bad=[];for(let m=1;m<nR;m++){let M=Array.from({length:1<<n},(_,i)=>i).filter(i=>m>>i&1),T=masks(M,n);if(!isBij(M,n,T))continue;bij++;let a=delta(M,n),b=classify(M,n,T);if(a)d++;if(b)c++;if(a!==b){mism++;if(bad.length<5)bad.push({M,a,b})}}
results.push({n,nonempty:nR-1,bijunctive:bij,delta:d,classified:c,mismatch:mism,bad})}
console.log(JSON.stringify(results,null,2));