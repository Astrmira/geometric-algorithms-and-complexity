function unlockerFromCircuits(R,n=16){
 let W=new Map;for(let [K,F]of R.rows5)if(pc(F)===2){let v=K^F;W.set(F,W.has(F)?W.get(F)&v:v);}
 let P=new Set(R.out[0].inside),T=new Set(R.out[1].inside),H={},Q=new Set;
 for(let [e,u]of W){assert(!P.has(e),'forbidden pair');let k=pc(u);H[k]=(H[k]||0)+1;for(let i=0;i<n;i++)if(u>>i&1){let m=e|1<<i;assert(T.has(m)&&!Q.has(m),'literal deletion unlocker unique actual triple');Q.add(m);}}
 let expected=[];for(let t of T){let I=Array.from({length:n},(_,i)=>i).filter(i=>t>>i&1),miss=[...C(3,2)].map(J=>mask(J.map(i=>I[i]))).filter(e=>!P.has(e));assert(miss.length<=1,'three cap contains at least 2 pair traces');if(miss.length)expected.push(t);}
 assert(JSON.stringify([...Q].sort((a,b)=>a-b))===JSON.stringify(expected.sort((a,b)=>a-b)),'all cap triples with missing pair from exact witness intersection');return {pairs:[...W].sort((a,b)=>a[0]-b[0]),hist:H,extra:Q.size,allPairsTrue:T.size-Q.size};
}