// Exhaustive finite simple-eigenvalue criterion over GF2 for full matrices l=2..4.
function run(){let out=[];for(let l of [2,3,4]){const mask=(1<<l)-1;function rank(v){v=v.slice();let k=0;for(let j=0;j<l;j++){let p=k;while(p<v.length&&!((v[p]>>j)&1))p++;if(p===v.length)continue;[v[k],v[p]]=[v[p],v[k]];for(let q=k+1;q<v.length;q++)if((v[q]>>j)&1)v[q]^=v[k];k++}return k}function apply(A,x){let r=0;for(let i=0;i<l;i++)if((x>>i)&1)r^=A[i];return r}
let total=1<<(l*l),hits=0,simple=[0,0];for(let T=0;T<total;T++){let hit=false;for(let lam=0;lam<2;lam++){let A=Array.from({length:l},(_,i)=>((T>>(l*i))&mask)^(lam?(1<<i):0));if(rank(A)===l-1&&rank(A.map(x=>apply(A,x)))===l-1){simple[lam]++;hit=true}}if(hit)hits++}if(hits*4*l<total||simple.some(z=>z*8<total))throw Error("bound");out.push({l,total,simple,hits,prob:hits/total})}return {out,scope:"finite GF2 full matrix simple eigenvalues only, not implemented general random factoring or matrix unit solver"};
}
run()
