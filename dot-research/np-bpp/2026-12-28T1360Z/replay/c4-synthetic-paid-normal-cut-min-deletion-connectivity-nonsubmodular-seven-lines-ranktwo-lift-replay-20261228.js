// Exact pure rank submodularity counter, no physical input.
const base=[4,2,1,5,7,5,6],n=base.length,E=(1<<n)-1,rank1=base.map(v=>[v]),rank2=base.map((v,i)=>[v,1<<(3+i)]);
function rank(V){const P=[];let r=0;for(let x of V)for(let j=31-Math.clz32(x);j>=0;j--)if((x>>>j)&1){if(P[j])x=(x^P[j])>>>0;else{P[j]=x;r++;break}}return r}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function ranks(G){return Array.from({length:E+1},(_,s)=>rank(G.filter((_,i)=>(s>>i)&1).flat()))}
const R1=ranks(rank1),R2=ranks(rank2),F=[];
let checks=0;
for(let S=0;S<=E;S++){let best=Infinity,arg=-1;for(let P=0;P<=E;P++){
 const L=S&~P,T=(E^S)&~P,U=L|T,l=R1[L]+R1[T]-R1[U],r=R2[L]+R2[T]-R2[U];
 if(l!==r)throw Error("lift not equal");let z=4*l+pop(P);if(z<best){best=z;arg=P}checks++;
 }F[S]={best,arg};}
let X=41,Y=56,Z=X&Y,U=X|Y;const out=[X,Y,Z,U].map(s=>({s,...F[s]}));
if(out.map(x=>x.best).join()!=="2,2,2,3"||F[X].best+F[Y].best>=F[Z].best+F[U].best)throw Error("counter");
console.log(JSON.stringify({checks,rank1:rank(base),rank2:rank(rank2.flat()),out}));
// Verified output:
// {"checks":16384,"rank1":3,"rank2":10,"out":[{"s":41,"best":2,"arg":3},{"s":56,"best":2,"arg":20},{"s":40,"best":2,"arg":3},{"s":57,"best":3,"arg":7}]}
