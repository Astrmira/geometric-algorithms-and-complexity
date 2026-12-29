"use strict";
const n=24, all=2**n-1, pc=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}, sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function sphere(P,i,j,k,l){const a=P[i],u=sub(P[j],a),v=sub(P[k],a),w=sub(P[l],a), c=[cr(v,w),cr(w,u),cr(u,v)],d=dot(u,c[0]);if(!d)return null;const e=[j,k,l].map(j=>dot(P[j],P[j])-dot(a,a));const h=[0,1,2].map(t=>dot(e,c.map(q=>q[t])));return {d,h,a,r0:dot(a,a)};}
function sign(P,s){return Math.sign(s.d)*((dot(P,P)-s.r0)*s.d-dot(sub(P,s.a),s.h))}
function points(seed){let state=seed,roll=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%63-31;},p=[],rej=0;
 for(let j=0;j<n;){let v=[roll(),roll(),roll()],ok=true;
 if(p.some(t=>dot(sub(t,v),sub(t,v))===0)){rej++;continue}
 if(j>=2)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)if(dot(cr(sub(p[a],v),sub(p[b],v)),cr(sub(p[a],v),sub(p[b],v)))===0)ok=false;
 if(j>=3)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)for(let c=b+1;c<j&&ok;c++)if(dot(sub(p[a],v),cr(sub(p[b],v),sub(p[c],v)))===0)ok=false;
 if(j>=4)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)for(let c=b+1;c<j&&ok;c++)for(let d=c+1;d<j&&ok;d++)if(!sign(v,sphere(p,a,b,c,d)))ok=false;
 if(!ok){rej++;continue;}p.push(v);j++}
 return {p,rej};}
function rows(P){let rows=Array.from({length:n+1},()=>new Set), supports=0,strict=0,minAbs=Infinity,maxAbs=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 let S=sphere(P,a,b,c,d);if(!S)throw "coplanar";let base=0,B=(1<<a)|(1<<b)|(1<<c)|(1<<d);supports++;
 for(let i=0;i<n;i++){let v=sign(P[i],S);if(v<0)base|=1<<i;if(v){strict++;minAbs=Math.min(minAbs,Math.abs(v));maxAbs=Math.max(maxAbs,Math.abs(v))}else if(!(B&(1<<i)))throw "5-on-sphere";}
 for(let j=B;;j=(j-1)&B){let mask=base|j;rows[pc(mask)].add(mask);if(!j)break}}
 return {rows,supports,strict,minAbs,maxAbs};}
function dp(rows){let h=new Uint8Array(1<<n);for(let k=1;k<=n;k++)for(let m of rows[k])h[m]=k;
 for(let b=1;b<=all;b*=2)for(let p=0;p<=all;p+=2*b){let j=p+b;for(let i=p;i<p+b;i++,j++)if(h[j]<h[i])h[j]=h[i]}
 let best=Array(n+1).fill(n+1),num=Array(n+1).fill(0),one=Array(n+1).fill(0);
 for(let m=0;m<=all;m++){let t=n-pc(m),k=h[m]+1;if(k<=n){if(t<best[k]){best[k]=t;num[k]=0;one[k]=all^m;}if(t===best[k])num[k]++}}
 for(let k=2;k<=n;k++)if(best[k-1]<=best[k]){if(best[k-1]<best[k]){best[k]=best[k-1];num[k]=num[k-1];one[k]=one[k-1]}else num[k]+=num[k-1]}
 return {h,best,num,one};}

function bareiss(rows){let A=rows.map(v=>v.map(BigInt)),n=A.length,prev=1n,sgn=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];sgn=-sgn}for(let u=i+1;u<n;u++)for(let v=i+1;v<n;v++){let val=A[u][v]*A[i][i]-A[u][i]*A[i][v];if(val%prev)throw "non-exact Bareiss division";A[u][v]=val/prev}prev=A[i][i];}return sgn*A[n-1][n-1];}
function verifyLift(P,R){let det5=new Map,det4=new Map,sg=z=>z<0n?-1:z>0n?1:0,checks=0;const t=P.map(v=>[...v,1]),u=P.map(v=>[...v,dot(v,v),1]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){let B=(1<<a)|(1<<b)|(1<<c)|(1<<d),v4=sg(bareiss([a,b,c,d].map(j=>t[j])));if(!v4)throw "zero affine determinant";det4.set(B,v4);for(let e=d+1;e<n;e++){let v5=sg(bareiss([a,b,c,d,e].map(j=>u[j])));if(!v5)throw "zero lift determinant";det5.set(B|1<<e,v5)}}
 for(let [B,sd] of det4){let mask=0;for(let i=0;i<n;i++){if(B&(1<<i))continue;let d=det5.get(B|(1<<i)),neg=pc(B>>>(i+1))%2?-1:1;let sgn=neg*d*(-sd);if(sgn<0)mask|=1<<i;checks++}for(let j=B;;j=(j-1)&B){if(!R.rows[pc(j|mask)].has(j|mask))throw "unconfirmed strict trace";if(!j)break;}}
 return {fourTuples:det4.size,fiveTuples:det5.size,signedClassifications:checks,formalChambers:R.rows.reduce((s,v)=>s+v.size,0),vertexOrthants:det4.size*16};
}
// Cover fixed uniform rows. On a fixed k, to avoid counting duplicates,
// branch on first chosen vertex of a residual edge in vertex order.
function optimum(rows,n,allow=all){
const M=rows.length, adj=Array.from({length:n},()=>new Set());
for(let j=0;j<M;j++)for(let m=rows[j];m;m&=m-1)adj[31-Math.clz32(m&-m)].add(j);
let best=n+1,out=[],calls=0;
function greedy(){let left=rows.slice(),H=0;while(left.length){let d=new Int32Array(n); for(let r of left){for(let m=r&allow;m;m&=m-1)d[31-Math.clz32(m&-m)]++;}let j=d.indexOf(Math.max(...d));if(!d[j])return;H|=1<<j;left=left.filter(r=>!(r&(1<<j)));}best=pc(H);}
greedy();
function go(chosen,forbid,L){
calls++;let s=pc(chosen); if(!L.length){if(s<best){best=s;out=[];}if(s===best)out.push(chosen);return;}
if(s>=best)return;
let E=0,ec=n+1,lb=0,U=0;
for(let r of L){let v=r&~forbid&allow,c=pc(v);if(!c)return;if(c<ec){ec=c;E=v;}if(!(U&v)){lb++;U|=v;}}
if(s+lb>best)return;
for(let m=E;m;m&=m-1){let b=m&-m;go(chosen|b,forbid,L.filter(r=>!(r&b)));forbid|=b;}
}
go(0,all^allow,rows);
return {best,out,calls};}
function bounded(rows,limit,pred,allow=all,initial=0){
 let calls=0,w=null;
function go(chosen,forbid,L){
 calls++;const s=pc(chosen);if(!L.length){if(pred(chosen)){w=chosen;return true} // note may need add more remaining bits if predicate nonmonotone. Our predicate containing B is monotone, but here might add missing B after no rows.
 let remain=allow&~(forbid|chosen);
 if(s===limit)return false;
 for(let m=remain;m;m&=m-1){let b=m&-m;if(go(chosen|b,forbid,L))return true;forbid|=b}return false}
 if(s>=limit)return false;let E=0,ec=n+1,lb=0,U=0;
 for(let r of L){let v=r&~forbid&allow,c=pc(v);if(!c)return false;if(c<ec){ec=c;E=v;}if(!(U&v)){lb++;U|=v;}}
 if(s+lb>limit)return false;
 for(let m=E;m;m&=m-1){let b=m&-m;if(go(chosen|b,forbid,L.filter(r=>!(r&b))))return true;forbid|=b;}
 return false;
}
go(initial,all^allow,rows.filter(r=>!(r&initial)));
return {w,calls};
}

function representative(seed,p,RR,A,B){
 let bi=verifyLift(p,RR),d=dp(RR.rows);
 let independent={};
 for(let [k,X] of [[4,A],[8,B]]){
  let opts=[];for(let m=0;m<=all;m++)if(pc(m)===d.best[k]&&d.h[all^m]<k)opts.push(m);
  opts.sort((a,b)=>a-b);let opt=X.out.slice().sort((a,b)=>a-b);
  if(d.best[k]!==X.best||d.num[k]!==opts.length||JSON.stringify(opt)!==JSON.stringify(opts)||new Set(opt).size!==opts.length)throw "independent exact search disagreement";
  independent[k]={tau:X.best,numberOptimal:opts.length,optimalMasks:opts};
 }
 let overlap=Array.from({length:9},()=>0);for(let a of A.out)for(let b of B.out)overlap[pc(a&b)]++;
 let smallest=null,r4=[...RR.rows[4]],r8=[...RR.rows[8]];
 let t=bounded(r4,A.best+1,a=>B.out.some(b=>(a&b)===b));
 if(t.w===null)throw "no certified upper pair";let b=B.out.find(b=>(t.w&b)===b);
 if(pc(t.w)!==A.best+1||d.h[all^t.w]>=4||d.h[all^b]>=8||pc(b)!==B.best)throw "nesting witness failed";
 let hiA=A.out.map(a=>optimum(r8,n,a));let hiMin=Math.min(...hiA.map(t=>t.best)),j=hiA.findIndex(t=>t.best===hiMin),hiA0=A.out[j],hiB0=hiA[j].out[0];
 if(d.h[all^hiB0]>=8||(hiA0&hiB0)!==hiB0||pc(hiB0)!==hiMin)throw "constrained high witness failed";
 return {seed,points:p,generalPosition:bi,smallestNonzeroPowerNumerator:RR.minAbs,largestAbsPowerNumerator:RR.maxAbs,allTraceCounts:RR.rows.map(s=>s.size),independent,overlapHistogram:overlap,exactMinimaxNestedStretch:"12/11",nestedUpperPairAt4and8:[t.w,b],minimumSizeAt8Keeping4Optimal:hiMin,highUpperPairAt4and8:[hiA0,hiB0]};
}
function replay(){
 let bank=[],certs=[];
 for(let seed=1;seed<=30;seed++){
  const {p,rej}=points(seed),RR=rows(p),A=optimum([...RR.rows[4]],n),B=optimum([...RR.rows[8]],n);
  let pairs=0,maxOverlap=0;for(let a of A.out)for(let b of B.out){pairs+=Number((a&b)===b);maxOverlap=Math.max(maxOverlap,pc(a&b));}
  bank.push({seed,generatorRejected:rej,tau:[A.best,B.best],optimalCounts:[A.out.length,B.out.length],containedPairs:pairs,maxOverlap,branchCalls:[A.calls,B.calls]});
  if(seed===9||seed===12)certs.push(representative(seed,p,RR,A,B));
 }
 return {n,thresholds:[4,8],bank,numberNonNested:bank.filter(t=>t.containedPairs===0).length,certificates:certs,labels:"0-based; mask m contains label j iff (m & (1 << j)) != 0."};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
