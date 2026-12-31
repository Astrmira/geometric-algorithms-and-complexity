import assert from "node:assert/strict";
let checks=0, bank=0, groupCases=0, transportCases=0, cycleCases=0;
const eq=(x,y)=>{assert(x===y);checks++}, ge=(x,y)=>{assert(x>=y);checks++}, gt=(x,y)=>{assert(x>y);checks++};
const sum=a=>a.reduce((x,y)=>x+y,0n);
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a}, lcm=(a,b)=>a/gcd(a,b)*b;
const gram=V=>Array.from({length:V[0].length},(_,i)=>Array.from({length:V[0].length},(_,j)=>sum(V.map(r=>r[i]*r[j]))));
function euclid(M,T){if(M<T)return euclid(T,M);let q=M/T,r=M%T;return q*T*T*T+(r===0n?0n:euclid(T,r))}
function blockStock(sizes, weights, gd,ga){
 const K=sizes.reduce((x,y)=>x+y,0),T=sizes.length,k=BigInt(K),d=BigInt(gd),a=BigInt(ga);
 let denom=1n;
 for(const p of weights)denom=lcm(denom,sum(p));
 // Each row probability p in own block mixed with original average.
 const D=d*k*denom, rowMean=[],groups=[];let off=0;
 for(let g=0;g<T;g++){const p=weights[g],pS=sum(p),n=BigInt(sizes[g]),ix=[]; for(let j=0;j<sizes[g];j++){
  eq(D%pS,0n); rowMean.push(n*p[j]*D/pS);ix.push(off++);
 }groups.push(ix)}
 const V=[];
 for(let g=0;g<T;g++)for(let ri=0;ri<sizes[g];ri++){
  const p=weights[g],pS=sum(p),r=rowMean.map((m,i)=>{
   const loc=groups[g].indexOf(i),v0=loc<0?0n:D*p[loc]/pS;
   eq(a*m%(d*k),0n);eq((d-a)*v0%d,0n);
   return (d-a)*v0/d+a*m/(d*k)
  });
  eq(sum(r),D); V.push(r);
 }
 for(let i=0;i<K;i++)eq(sum(V.map(r=>r[i])),rowMean[i]);
 const G=gram(V),H=G.map((r,i)=>r.map((x,j)=>k*x-rowMean[i]*rowMean[j]));
 for(let i=0;i<K;i++){eq(sum(G[i]),D*rowMean[i]);eq(sum(H[i]),0n)}
 const eNum=BigInt(sizes[0])*sum(weights[0].map(x=>x*x))*(d-a)*(d-a),eDen=sum(weights[0])**2n*d*d;
 for(let g=0;g<T;g++)eq(BigInt(sizes[g])*sum(weights[g].map(x=>x*x))*(d-a)*(d-a)*eDen,eNum*sum(weights[g])**2n*d*d);
 // Exact centered spectrum: H^2 = e H and trace rank T-1, with H stored at scale K D^2.
 for(let i=0;i<K;i++)for(let j=0;j<K;j++){
  eq(eDen*sum(H[i].map((x,l)=>x*H[l][j])),eNum*k*D*D*H[i][j]);
 }
 eq(eDen*sum(H.map((r,i)=>r[i])),eNum*k*D*D*BigInt(T-1));
 // Remove the known diffuse rank-one background; exact positive blocks remain.
 const clean=G.map((r,i)=>r.map((x,j)=>k*d*d*x-(2n*d*a-a*a)*rowMean[i]*rowMean[j]));
 for(let g=0;g<T;g++)for(const i of groups[g])for(let j=0;j<K;j++){
  if(groups[g].includes(j))gt(clean[i][j],0n);else eq(clean[i][j],0n);
 }
 for(let g=0;g<T;g++){
  const ix=groups[g],raw=sum(ix.flatMap(i=>ix.map(j=>G[i][j]))),mass=sum(ix.map(i=>rowMean[i]));
  // Direct square cap of genuine pooled score column.
  const whole=mass/D,rem=mass%D;ge(whole*D*D+rem*rem,raw);
  const q=weights[g],q2=sum(q.map(x=>x*x)),qS=sum(q);
  ge(raw*eDen*q2,eNum*qS*qS*D*D); // raw pooled >= e*(sum normalized positive eigenvector)^2
  eq(sum(ix.flatMap(i=>ix.map(j=>clean[i][j])))*eDen*q2,
     eNum*qS*qS*k*d*d*D*D); // equivalent exact clean pooled identity
  groupCases++;
 }
 bank++;
}
// All groups identical (nonuniform PF vectors allowed).
for(const g of [2,3,4,5])for(const T of [2,3,5,8])for(const [d,a] of [[1,0],[3,1],[5,2]]){
 blockStock(Array(T).fill(g),Array.from({length:T},()=>Array.from({length:g},(_,i)=>BigInt(i+1))),d,a);
}
// Mixed sizes with uniform PF weights; e0=1 in every group.
for(const sizes of [[2,3],[2,3,4],[2,2,3,4,5],[2,5,3,4,2,5]])for(const [d,a] of [[1,0],[4,1],[7,3]]){
 blockStock(sizes,sizes.map(g=>Array(g).fill(1n)),d,a);
}
// A connected sequence of true circular edge rows: G top eigenvalue is 1 but
// only one such mode by connected Laplacian; centering removes it entirely.
for(let K=3;K<=30;K++){
 const V=Array.from({length:K},(_,j)=>Array.from({length:K},(_,i)=>i===j||i===(j+1)%K?1n:0n));
 const G=gram(V);for(let i=0;i<K;i++){eq(sum(V[i]),2n);eq(sum(G[i]),4n)}
 for(let i=0;i<K;i++)for(let j=0;j<K;j++){
  const want=i===j?2n:((j-i+K)%K===1||(i-j+K)%K===1)?1n:0n;eq(G[i][j],want);
 }
 cycleCases++;
}
let state=891221;
function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
for(let M=2;M<=12;M++)for(let K=2;K<=8;K++)for(let T=1;T<=K;T++)for(let rep=0;rep<12;rep++){
 const D=BigInt(12*T),cols=Array.from({length:K},(_,i)=>i);for(let i=K-1;i;i--){const j=rand(i+1);[cols[i],cols[j]]=[cols[j],cols[i]]}
 // Random disjoint nonempty groups, optionally leave some columns unused.
 const groups=Array.from({length:T},(_,i)=>[cols[i]]);
 for(let j=T;j<K;j++)if(rand(3)!==0)groups[rand(T)].push(cols[j]);
 const V=Array.from({length:M},()=>{let row=Array(K).fill(0n);for(let j=0;j<Number(D);j++)row[rand(K)]++;return row});
 const P=V.map(r=>groups.map(ix=>sum(ix.map(i=>r[i]))));
 const margins=Array.from({length:T},(_,i)=>sum(P.map(r=>r[i]))),energy=sum(P.flatMap(r=>r.map(x=>x*x)));
 for(let i=0;i<T;i++){const q=margins[i]/D,rr=margins[i]%D;ge(q*D*D+rr*rr,sum(P.map(r=>r[i]*r[i])))}
 const target=BigInt(M)*D/BigInt(T),excess=sum(margins.map(m=>m>target?m-target:0n));
 for(let i=0;i<T;i++){let trim=margins[i]>target?margins[i]-target:0n;for(let j=0;j<M&&trim>0n;j++){const rem=P[j][i]<trim?P[j][i]:trim;P[j][i]-=rem;trim-=rem}eq(trim,0n)}
 const trimmed=sum(P.flatMap(r=>r.map(x=>x*x)));ge(trimmed+2n*D*excess,energy);
 for(let j=0;j<M;j++){
  let rowDef=D-sum(P[j]);for(let i=0;i<T&&rowDef>0n;i++){let colDef=target-sum(P.map(r=>r[i]));const add=colDef<rowDef?colDef:rowDef;P[j][i]+=add;rowDef-=add}
  eq(rowDef,0n);
 }
 for(let i=0;i<T;i++)eq(sum(P.map(r=>r[i])),target);
 const after=sum(P.flatMap(r=>r.map(x=>x*x))),maxE=euclid(BigInt(M),BigInt(T))*(D/BigInt(T))**2n;
 ge(after,trimmed);ge(maxE,after);ge(maxE+2n*D*excess,energy);
 // Whenever every group carries at least y, overheight loss is at most M-Ty.
 const y=margins.reduce((x,y)=>x<y?x:y);ge(BigInt(M)*D,BigInt(T)*y);ge(BigInt(M)*D-BigInt(T)*y,excess);
 transportCases++;
}
console.log(JSON.stringify({bank,groupCases,cycleCases,transportCases,checks},null,2));