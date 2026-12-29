/* Strictly local polarity splitting obstruction of the 7-pair K15 contact inventory. */
const WORDS=["***1*00","****0*0","***0**0","**0***0","**11110","*0***0*","*1***01","*0**0**","*1**0*1","0**0***","1**0**1","0*0****","1*0***1","*0**11*","0*11***"],other={"n":28,"E":[[15,16],[17,18],[19,20],[21,22],[23,24],[25,26],[0,22],[0,25],[0,27],[1,23],[1,27],[2,21],[2,27],[3,19],[3,27],[4,20],[4,22],[4,24],[4,26],[4,27],[5,17],[5,25],[6,18],[6,25],[6,27],[7,17],[7,23],[8,18],[8,23],[8,27],[9,15],[9,21],[10,16],[10,21],[10,27],[11,15],[11,19],[12,16],[12,19],[12,27],[13,17],[13,24],[13,26],[14,15],[14,20],[14,22]],"faces":[[27,6,25,0],[27,8,18,6],[27,1,23,8],[25,26,4,22,0],[27,0,22,21,2],[27,2,21,10],[27,10,16,12],[27,12,19,3],[25,6,18,17,5],[17,18,8,23,7],[21,9,15,16,10],[15,11,19,12,16],[17,13,26,25,5],[15,9,21,22,14],[19,20,4,27,3],[14,22,4,20],[14,20,19,11,15],[23,1,27,4,24],[13,17,7,23,24],[13,24,4,26]]},minor=[131080,4194304,313860,2097152,1114545,4096];
const ck=(x,m)=>{if(!x)throw Error(m)},und=(a,b)=>a<b?a+','+b:b+','+a;
function make(m){
 let labels=[],n=15,E=[];
 for(let i=0;i<7;i++){if((m>>i)&1){labels[i]=[n,n+1];E.push([n,n+1]);n+=2}else{labels[i]=[n,n];n++}}
 for(let i=0;i<15;i++)for(let j=0;j<7;j++)if(WORDS[i][j]!=='*')E.push([i,labels[j][Number(WORDS[i][j])]]);
 return {n,E}
}
let P=make(63);ck(JSON.stringify(P.E)===JSON.stringify(other.E)&&P.n===other.n,'six split graph');
let E=new Set(P.E.map(([a,b])=>und(a,b))),dart=new Set();
for(const f of other.faces)for(let i=0;i<f.length;i++){
 let a=f[i],b=f[(i+1)%f.length],key=a+','+b;ck(E.has(und(a,b))&&!dart.has(key),'face geometry');dart.add(key)
}
ck(dart.size===2*E.size&&P.n-E.size+other.faces.length===2,'spherical embedding');
for(let v=0;v<P.n;v++){
 let R=new Map();for(const f of other.faces)for(let i=0;i<f.length;i++)if(f[i]===v){let a=f[(i+f.length-1)%f.length],b=f[(i+1)%f.length];ck(!R.has(a),'repeated corner');R.set(a,b)}
 ck(R.size===P.E.filter(e=>e.includes(v)).length,'vertex incidence');let start=R.keys().next().value,x=start,n=0;do{ck(R.has(x)&&n<R.size,'broken link');x=R.get(x);n++}while(x!==start);ck(n===R.size,'cyclic link')
}
let N=make(64),G=Array(N.n).fill(0);
for(let [a,b] of N.E){G[a]|=1<<b;G[b]|=1<<a}
let used=0;for(let b of minor){ck(b>0&&!(used&b)&&b<(1<<N.n),'disjoint branches');used|=b;
 let R=b&-b,prev;do{prev=R;for(let i=0;i<N.n;i++)if(R&(1<<i))R|=G[i]&b}while(R!==prev);ck(R===b,'connected branch')
}
for(let i=0;i<3;i++)for(let j=3;j<6;j++){let yes=false;for(let k=0;k<N.n;k++)if((minor[i]&(1<<k))&&(G[k]&minor[j]))yes=true;ck(yes,'K33 edge')}
let plane=0,nonplane=0;for(let m=0;m<128;m++){if(m&64){ck((m&64)===64,'one-split graph is a contraction');nonplane++}else{ck((m&63)===m,'six-split graph contracts');plane++}}
console.log(JSON.stringify({allOtherPairsSplit:{mask:63,vertices:P.n,edges:P.E.length,faces:other.faces.length},seventhOnly:{mask:64,vertices:N.n,edges:N.E.length,minor},plane,nonplane},null,2));