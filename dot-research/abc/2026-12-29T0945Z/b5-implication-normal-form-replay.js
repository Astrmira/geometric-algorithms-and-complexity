/* Productive signed implication normal form; exhaustive small unforced comparison banks. */
const ck=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
const bit=(i,s)=>2*i+s,neg=p=>p^1;
function patterns(n){let T=[];for(let p=0;p<3**n;p++){let z=p,L=[];for(let i=0;i<n;i++){let v=z%3;z=Math.floor(z/3);if(v!==2)L.push(bit(i,v))}T.push(L)}return T}
function inspect(n,C,T,checkPairs){
 const m=2*n,W=[];for(let x=0;x<1<<n;x++)if(C.every(([i,j,a,b])=>!(((x>>i)&1)===a&&((x>>j)&1)===b)))W.push(x);
 if(!W.length)return null;let P=Array(m).fill(0);
 for(let p=0;p<m;p++)for(let j=0;j<W.length;j++)if(((W[j]>>(p>>1))&1)===(p&1))P[p]|=1<<j;
 const full=(1<<W.length)-1;if(P.some(s=>s===0||s===full))return null; // all signs must be productive-feasible
 let E=Array(m).fill(0);for(let [i,j,a,b] of C){let p=bit(i,a),q=bit(j,b);E[p]|=1<<neg(q);E[q]|=1<<neg(p)}
 function close(E){let R=E.map((e,p)=>e|(1<<p));for(let k=0;k<m;k++)for(let i=0;i<m;i++)if(R[i]&(1<<k))R[i]|=R[k];return R}
 const R=close(E);
 for(let p=0;p<m;p++){ck(!(R[p]&(1<<neg(p))),'productive implication to complement');for(let q=0;q<m;q++)ck(!!(R[p]&(1<<q))===((P[p]&~P[q])===0),'semantic implication')}
 // Reach-equivalent literal classes from semantic predicate masks.
 let classes=[],where=Array(m);
 for(let p=0;p<m;p++){let k=classes.findIndex(S=>P[S[0]]===P[p]);if(k<0){k=classes.length;classes.push([])}classes[k].push(p);where[p]=k}
 let cover=[],H=Array(m).fill(0),strict=(i,j)=>i!==j&&(P[classes[i][0]]&~P[classes[j][0]])===0;
 for(let i=0;i<classes.length;i++)for(let j=0;j<classes.length;j++)if(strict(i,j)&&!classes.some((_,k)=>strict(i,k)&&strict(k,j))){
  let direct=false;for(let p of classes[i])for(let q of classes[j])if(E[p]&(1<<q))direct=true;ck(direct,'forced cover direct wire');cover.push([i,j]);
  if(classes[i].length===1&&classes[j].length===1)H[classes[i][0]]|=1<<classes[j][0]
 }
 let internal=0;for(let S of classes)if(S.length>=2){let cnt=0;for(let p of S)for(let q of S)if(E[p]&(1<<q))cnt++;ck(cnt>=S.length,'internal SCC edge bound');internal+=S.length}
 ck(cover.length%2===0&&internal%2===0&&C.length>=cover.length/2+internal/2,'wire lower bound');
 let wires=new Set(),Hfull=Array(m).fill(0);
 function addArc(p,q){ck(p!==q&&p!==neg(q),'valid comparison endpoints');Hfull[p]|=1<<q;Hfull[neg(q)]|=1<<neg(p);wires.add(p<neg(q)?p+','+neg(q):neg(q)+','+p)}
 for(let i=0;i<classes.length;i++){let S=classes[i],j=where[neg(S[0])];if(i<j&&S.length>=2)for(let k=0;k<S.length;k++)addArc(S[k],S[(k+1)%S.length])}
 for(let [i,j] of cover){let ci=where[neg(classes[j][0])],cj=where[neg(classes[i][0])];if(i<ci||i===ci&&j<cj)addArc(classes[i][0],classes[j][0])}
 ck(wires.size===cover.length/2+internal/2,'abstract minimum wire count');
 ck(close(Hfull).every((x,i)=>x===R[i]),'abstract minimum bank closure');
 const allMask=(1<<(1<<n))-1,valid=[];
 if(classes.every(S=>S.length===1)){
  let Hc=close(H);ck(Hc.every((x,i)=>x===R[i]),'singleton cover transitive reduction');
  let allowed=0;for(let x of W)allowed|=1<<x;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   let F=0;for(let x=0;x<1<<n;x++)if(((x>>i)&1)===a&&((x>>j)&1)===b)F|=1<<x;
   if(!(allowed&F))valid.push({F,p:bit(i,a),q:bit(j,b)})
  }
  for(let F of valid){let U=0;for(let G of valid)if(G!==F)U|=G.F;let unique=!!(F.F&~U),isCover=!!(H[F.p]&(1<<neg(F.q)));ck(unique===isCover,'unique-face iff cover')}
 }
 let physical=Array(m).fill(0);for(let [i,j,a,b] of C){let p=bit(i,a),q=bit(j,b);physical[p]|=1<<q;physical[q]|=1<<p}
 for(let p=0;p<m;p++)ck(!(physical[p]&physical[neg(p)]),'matched triangle forces a sign');
 // Exact nonempty traces, antichain reduction and unit closure.
 let traces=[],traceChecks=0,impRedundant=0;
 for(let L of T){let S=full;for(let p of L)S&=P[p];let C=0;for(let p of L)C|=R[p];
  let consistent=true;for(let p=0;p<m;p++)if((C&(1<<p))&&(C&(1<<neg(p))))consistent=false;
  ck(!!S===consistent,'unit closure iff feasible');if(!S)continue;traceChecks++;
  for(let p of L){let V=full;for(let q of L)if(q!==p)V&=P[q];let dominated=L.some(q=>q!==p&&(R[q]&(1<<p)));ck((V===S)===dominated,'no higher-order unit redundancy');if(dominated)impRedundant++}
  let A=L.slice();for(let i=0;i<A.length;){if(A.some((q,j)=>j!==i&&(R[q]&(1<<A[i]))))A.splice(i,1);else i++}
  let V=full;for(let p of A)V&=P[p];ck(V===S&&A.every((p,i)=>A.every((q,j)=>i===j||!(R[p]&(1<<q)))),'minimal antichain trace');traces.push({L,S,C});
 }
 let pairChecks=0;if(checkPairs)for(let i=0;i<traces.length;i++)for(let j=i+1;j<traces.length;j++){
  let A=traces[i],B=traces[j],cross=A.L.some(p=>B.L.some(q=>R[p]&(1<<neg(q))));ck(!(A.S&B.S)===cross,'exact old reach');pairChecks++
 }
 return {traces:traceChecks,impRedundant,pairChecks,cover:cover.length,internal:internal/2,singleton:classes.every(S=>S.length===1),wireLower:cover.length/2+internal/2}
}
let stats=[];
for(let n=1;n<=4;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 let T=patterns(n),banks=0,unforced=0,sum={traces:0,impRedundant:0,pairChecks:0,cover:0,internal:0,singleton:0,wireLower:0};
 for(let p=0;p<5**pairs.length;p++){let z=p,C=[];for(let [i,j] of pairs){let d=z%5;z=Math.floor(z/5);if(d!==4)C.push([i,j,d&1,d>>1])}banks++;
  let q=inspect(n,C,T,n<=3||p%13===0);if(q){unforced++;for(let k in sum)sum[k]+=Number(q[k])}}
 stats.push({n,banks,unforced,...sum})
}
let seed=0x531fb247;const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
let multi={banks:1000,unforced:0,traces:0,pairChecks:0,cover:0,internal:0,singleton:0};
for(let z=0;z<1000;z++){let C=[],n=4,latent=rand()&15;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=(latent>>i)&1,b=(latent>>j)&1,q=rand()&3;if(q&1)C.push([i,j,a,b^1]);if(q&2)C.push([i,j,a^1,b])}
 let r=inspect(n,C,patterns(n),true);if(r){multi.unforced++;for(let k of ["traces","pairChecks","cover","internal","singleton"])multi[k]+=Number(r[k])}}
console.log(JSON.stringify({stats,multi},null,2));