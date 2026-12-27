// Fixed finite actual source control; node pure JS, no external dependencies.
// Rows are 1-based signed literals, variable order a,x,y,z,w,u0,...,u4.
const N=10,H=[[0,1,2],[0,3,4],[1,2,3],[2,3,4],[3,4,1]];
const rows=[[-1,2,3],[-1,4,5],[-2,3,4],[-3,4,5],[-4,5,2],[1,6,7],[2,7,8],[3,8,9],[4,9,10],[5,10,6]],KM=28,ALL=31,L=2;
const b=Array(N).fill(0);for(const r of rows.slice(5))for(const v of r)b[v-1]++;
function pop(x){let s=0;for(;x;x&=x-1)s++;return s}
let rank=Array(32).fill(0);
for(let S=0;S<32;S++){let ids=H.map((_,i)=>i).filter(i=>S>>i&1);for(let w=0;w<1<<ids.length;w++){let p=Array.from({length:N},(_,i)=>i),c=0;const rt=x=>{while(x!==p[x])x=p[x];return x};for(let j=0;j<ids.length;j++){let [o,a,z]=H[ids[j]],x=rt(o),y=rt(w>>j&1?z:a);if(x!==y){p[x]=y;c++}}rank[S]=Math.max(c,rank[S]);}}
const beta=S=>pop(S)-rank[S];let Z=[];
for(let R=0;R<1<<N;R++){let q=H.filter(([o,a,z])=>!(R>>o&1)&&(R>>a&1||R>>z&1)).length,closed=q===0,D=H.reduce((s,r,i)=>s|((R>>r[0]&1)<<i),0),loss=b.reduce((s,w,i)=>s+((R>>i&1)*w),0),P=L*beta(D)-L*loss+pop(R),Q=L*(beta(ALL)-beta(ALL^D))-L*loss+pop(R),anchored=(D&KM)===0,PK=anchored?L*(pop(D)-rank[D|KM]+rank[KM])-L*loss+pop(R):null;Z.push({R,D,q,closed,loss,betaD:beta(D),betaY:beta(ALL^D),P,Q,anchored,PK,PS:P-L*q,PKS:anchored?PK-L*q:null});}
let pairs=0,apairs=0;for(const a of Z)for(const b of Z){let l=Z[a.R&b.R],u=Z[a.R|b.R];if(a.P+b.P>l.P+u.P||a.PS+b.PS>l.PS+u.PS)throw Error("not supermod");pairs++;if(a.anchored&&b.anchored){if(a.PK+b.PK>l.PK+u.PK||a.PKS+b.PKS>l.PKS+u.PKS)throw Error("not anchored supermod");apairs++;}}
function tops(xs,k){let max=Math.max(...xs.map(x=>x[k]));return {max,states:xs.filter(x=>x[k]===max)};}
const closed=Z.filter(x=>x.closed),bases=Array.from({length:32},(_,i)=>i).filter(S=>rank[S]===rank[ALL]&&pop(S)===rank[ALL]);
function U(R){return rows.filter(r=>!r.some(l=>l>0?(R>>(l-1)&1):!(R>>(-l-1)&1))).length}
const initialBasisSoft=bases.map(K=>{const xs=Z.filter(z=>!(z.D&K)).map(z=>({R:z.R,C:L*(pop(z.D)-rank[z.D|K]+rank[K])-L*z.loss+pop(z.R)-L*z.q}));return {K,...tops(xs,"C")};});
console.log(JSON.stringify({rows,rank,betaAll:beta(ALL),rankK:rank[KM],bases,allInitialBasisContainsA:bases.every(S=>S&3),closed:closed.length,pairs,apairs,plain:tops(closed,"P"),soft:tops(Z,"PS"),exactSaving:tops(closed,"Q"),contracted:tops(closed.filter(z=>z.anchored),"PK"),contractedSoft:tops(Z.filter(z=>z.anchored),"PKS"),initialBasisSoft,R_a:Z[1],oldU:U(0),singletonU:Array.from({length:N},(_,i)=>U(1<<i)),degrees:Array.from({length:N},(_,i)=>[rows.filter(r=>r.includes(i+1)).length,rows.filter(r=>r.includes(-i-1)).length])},null,2));