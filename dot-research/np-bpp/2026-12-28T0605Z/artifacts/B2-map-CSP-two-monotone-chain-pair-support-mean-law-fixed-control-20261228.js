// Fixed analytic-control arithmetic only; no raw, SDP, or full algebra solve.
// Run in ordinary JavaScript; verifies necessary pair closure, counts and every true input mean.
let res=[];for(let m of [2,3,4]){let n=2*m,R=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?new Set([0,3]):new Set([0,1,2,3])));for(let g=0;g<2;g++)for(let i=0;i<m-1;i++){let v=g*m+i,w=v+1;R[v][w]=new Set([0,1,3]);R[w][v]=new Set([0,2,3])}
let rounds=0,del=0;for(;;){let d=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)for(let k=0;k<n;k++)if(k!==i&&k!==j){for(let e of [...R[i][j]]){let a=e>>1,b=e&1;if(![0,1].some(c=>R[i][k].has(2*a+c)&&R[k][j].has(2*c+b))){R[i][j].delete(e);d++}}}rounds++;del+=d;if(!d)break}
let r=0,forest=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=R[i][j];if(e.size===4){r++;if((i<m)===(j<m))throw Error("cycle");}else if(e.size===3){forest++;if((i<m)!==(j<m)||e.has(2))throw Error("order")}else throw Error("support")}
let words=[];for(let z=0;z<(1<<n);z++){let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!R[i][j].has(((z>>i&1)<<1)|(z>>j&1)))ok=false;if(ok)words.push(z)}
if(words.length!==(m+1)**2||r!==m*m)throw Error("word");
let p=[0,0,3,3],q=[0,3,0,3],F=[0,1,1,2],safe=0,witnesses=0;for(let z of words){let v=0, x=(z>>v&1)?1:2;if(F[(z>>v&1?q:p)[x]]!==F[x]+1)throw Error("not strict");witnesses++}
for(let z=0;z<4**n;z++){let a=0,b=0,c=0,w=z;for(let i=0;i<n;i++){let x=w&3;w>>=2;a+=F[x];b+=F[p[x]];c+=F[q[x]]}if(b+c!==2*a)throw Error("mean");safe++}
res.push({m,n,pathRounds:rounds,pathDeletes:del,forestPairs:forest,cyclicPairs:r,PunitRows:r*n,tuples:words.length,strictMapWitnesses:witnesses,allInputMeanChecks:safe})}
console.log(JSON.stringify(res,null,2));
// PunitRows: for any cross free z_ij and unary k, choose ordered triple with
// first i or j in k's chain, second in opposite chain. Its coefficient equation
// is U_(ij,k)=known, since same-chain alpha for first and k is zero.
