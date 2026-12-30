/* Exact finite controls of symmetric cloned projective polarity, fixed K=s.
   All finite field and graph computations are integer; no floating search. */
const assert=(x,s)=>{if(!x)throw Error(s||"assert")},bit=i=>1n<<BigInt(i),has=(x,i)=>(x&bit(i))!==0n;
function pc(x){let n=0;while(x){x&=x-1n;n++}return n}
function projective(q,s){let P=[];for(let first=0;first<s;first++){let m=q**(s-first-1);for(let k=0;k<m;k++){let p=Array(s).fill(0);p[first]=1;let n=k;for(let j=s-1;j>first;j--){p[j]=n%q;n=Math.floor(n/q)}P.push(p)}}return P}
function ortho(u,v,q){let z=0;for(let i=0;i<u.length;i++)z+=u[i]*v[i];return z%q===0}
function bareiss(A){let n=A.length,B=A.map(r=>r.map(BigInt)),last=1n,count=0;for(let k=0;k<n;k++){let p=B[k][k];assert(p>0n,"SPD");count++;if(k===n-1)break;for(let i=k+1;i<n;i++)for(let j=i;j<n;j++){let x=p*B[i][j]-B[i][k]*B[k][j];assert(x%last===0n);B[i][j]=x/last;B[j][i]=B[i][j]}last=p}return count}
function run(q,s){let P=projective(q,s),v=P.length,r=(q**(s-1)-1)/(q-1),lam=(q**(s-2)-1)/(q-1);assert(v===(q**s-1)/(q-1));
let R=P.map(u=>P.reduce((m,w,j)=>ortho(u,w,q)?m|bit(j):m,0n)),A=P.map((_,i)=>i).filter(i=>has(R[i],i));
let baseChecks=0;for(let i=0;i<v;i++)for(let j=i;j<v;j++){assert(has(R[i],j)===has(R[j],i));assert(pc(R[i]&R[j])===(i===j?r:lam));baseChecks++}
let minNonortho=A.length;for(let i of A){let degree=A.filter(j=>!has(R[i],j)).length;minNonortho=Math.min(minNonortho,degree)}
let match=Array(A.length).fill(-1);
function augment(i,seen){for(let j=0;j<A.length;j++)if(!seen[j]&&!has(R[A[i]],A[j])){seen[j]=true;if(match[j]<0||augment(match[j],seen)){match[j]=i;return true}}return false}
for(let i=0;i<A.length;i++)assert(augment(i,Array(A.length).fill(false)),"no absolute matching");
let labels=[],copies=P.map((_,i)=>{let a=[labels.length];labels.push(i);if(has(R[i],i)){a.push(labels.length);labels.push(i)}return a}),N=labels.length;
let mate=Array(N).fill(-1);for(let j=0;j<A.length;j++){let i=copies[A[match[j]]][0],k=copies[A[j]][1];assert(i!==k&&!has(R[labels[i]],labels[k])&&mate[i]<0&&mate[k]<0);mate[i]=k;mate[k]=i}
let absmask=labels.reduce((m,p,i)=>has(R[p],p)?m|bit(i):m,0n);
let stockMask=copies.map(a=>a.reduce((m,i)=>m|bit(i),0n)),baseMiss=R.map(row=>stockMask.reduce((m,b,j)=>has(row,j)?m|b:m,0n)),M=labels.map((p,i)=>(baseMiss[p]&~bit(i))|(mate[i]<0?0n:bit(mate[i])));
let rowChecks=0,gramChecks=0,ceilRoot=1;while(ceilRoot*ceilRoot<q**(s-2))ceilRoot++;
let den=8*(2*ceilRoot+1),G=q<=5&&N<=80?Array.from({length:N},()=>Array(N).fill(0)):null;
for(let i=0;i<N;i++){assert(!has(M[i],i));assert(2*pc(M[i])-pc(M[i]&absmask)===2*r);rowChecks++;
for(let j=i;j<N;j++){let missed=has(M[i],j),p=labels[i],t=labels[j],g=i===j?den:den/2+(missed?-1:1);
assert(missed===has(M[j],i));if(i!==j)assert(missed===(has(R[p],t)||mate[i]===j));
let rhs=(den/2+1)*v-2*r+(i===j?(den/2-1+2*Number(has(R[p],p)))*v:0)-2*(Number(has(R[p],t))*v-r)-2*Number(mate[i]===j)*v;
assert(rhs===g*v&&g>0&&(i===j||g<den));if(G)G[i][j]=G[j][i]=g;gramChecks++}}
assert((den/2+1)*v-2*r>0&&den/2-1>2*(2*ceilRoot+1));
let full=(1n<<BigInt(N))-1n,basis=P.map((p,i)=>[p,i]).filter(([p])=>p.reduce((a,x)=>a+x,0)===1).map(([_,i])=>copies[i][0]);assert(basis.length===s&&basis.reduce((m,i)=>m&M[i],full)===0n);
let subsetChecks=0,randomChecks=0,duplicatedBaseChecks=0,c=1;for(let i=1;i<s;i++)c=c*(N-s+1+i)/i;
if(c<=1000000){function rec(start,k,mask){if(!k){assert(mask!==0n,"cover <s");subsetChecks++;return}for(let i=start;i<=N-k;i++)rec(i+1,k-1,mask&M[i])}rec(0,s-1,full)}
let seed=(q*10007+s*613)|0;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let t=0;t<12000;t++){let a=new Set;while(a.size<s-1)a.add(rand()%N);let m=full;for(let i of a)m&=M[i];assert(m!==0n);randomChecks++}
if(s>=4)for(let t=0;t<3000;t++){let p=A[rand()%A.length],a=new Set(copies[p]);while(a.size<s-1)a.add(rand()%N);let m=full;for(let i of a)m&=M[i];assert(m!==0n);duplicatedBaseChecks++}
return {q,s,v,r,lambda:lam,N,absolute:A.length,minNonortho,baseChecks,rowChecks,gramChecks,basis,subsetChecks,randomChecks,duplicatedBaseChecks,pivots:G?bareiss(G):0,den,W:[v,q**(s-1)],gap:[s*q**(s-1),v]}
}
const cases=[[3,3],[5,3],[11,3],[3,4],[5,4],[7,4],[11,4],[3,5],[5,5],[3,6],[3,7]],R=[];
for(let [q,s] of cases){let a=run(q,s);R.push(a);if(typeof notify==="function")notify({q,s,N:a.N,baseChecks:a.baseChecks,subsetChecks:a.subsetChecks,absolute:a.absolute})}
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("PolarityFixedKResults",R);text(R)}
