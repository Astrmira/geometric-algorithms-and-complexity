// Independent finite functional-cycle gas, determinant no-cycle probability and even-cycle law.
function run(){const out=[];for(let n of [3,4,5,6]){let count=0n,valid=0n,tilt=0n,moment=0n;const hist=Array(n+1).fill(0n);
function det(M){M=M.map(r=>r.map(BigInt));let p=1n,sign=1n;for(let k=0;k<M.length-1;k++){if(M[k][k]===0n){let j=k+1;while(j<M.length&&M[j][k]===0n)j++;if(j===M.length)return 0n;[M[k],M[j]]=[M[j],M[k]];sign=-sign}const q=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*q-M[i][k]*M[k][j])/p;p=q}return sign*M[M.length-1][M.length-1]}
const adj=Array.from({length:n},(_,i)=>[(i+1)%n,(i+n-1)%n]);let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i===j?4:0)-adj[i].filter(v=>v===j).length));
for(let z=0;z<4**n;z++){let a=Array.from({length:n},(_,i)=>((z>>(2*i))&3)),succ=a.map((v,i)=>v<2?adj[i][v]:-1),done=new Set(),c=0,even=true;for(let i=0;i<n;i++){let seen=new Map(),u=i;while(u>=0&&!done.has(u)&&!seen.has(u)){seen.set(u,seen.size);u=succ[u]}if(u>=0&&seen.has(u)){c++;if((seen.size-seen.get(u))%2)even=false}for(const v of seen.keys())done.add(v)}hist[c]++;if(c===0)count++;moment+=4n**BigInt(c);if(even){valid++;tilt+=2n**BigInt(c)}}
const d=det(M);if(d!==count)throw Error("det no-cycle mismatch");out.push({n,total:String(4n**BigInt(n)),p0Numerator:String(count),detScaled:String(d),cycleCounts:hist.map(String),valid:String(valid),trueLawMass:String(tilt),t4MomentNumerator:String(moment)})
}return {out,scope:"finite uniform split terminal functional ring, true cycle count law; no general sampler runtime or deep-tail claim"}
}
run()
