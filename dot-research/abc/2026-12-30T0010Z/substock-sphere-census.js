function censusSphere(P,sphereCatalog){
let n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,a){if(a.length===k){r.push(a.slice());return}for(let j=i;j<=V.length-(k-a.length);j++){a.push(V[j]);f(j+1,a);a.pop()}}f(0,[]);return r},bit=a=>a.reduce((m,i)=>m|1<<i,0),H=new Int16Array(1<<n).fill(-1),stats={orient:0,pow:0,zeroD:0,zeroP:0,extremal:{},minimum:{},maximum:{},profiles:{}};
for(let k=12;k<=16;k++){let mn=Infinity,mx=-Infinity,ext=0;for(let Q of ch(V,k)){let C=sphereCatalog(Q.map(i=>P[i])),t=C.safe.length;H[bit(Q)]=t;mn=Math.min(mn,t);mx=Math.max(mx,t);if(!t)ext++;for(let f of ["orient","pow","zeroD","zeroP"])stats[f]+=C.stats[f]}stats.extremal[k]=ext;stats.minimum[k]=mn;stats.maximum[k]=mx;}
for(let A of ch(V,12)){let a=bit(A);if(H[a]!==0)continue;let X=V.filter(i=>!(a&(1<<i))),s=[1,2,3].map(k=>ch(X,k).filter(Q=>H[a|bit(Q)]===0).length).join(",");stats.profiles[s]=(stats.profiles[s]||0)+1}
return stats
}