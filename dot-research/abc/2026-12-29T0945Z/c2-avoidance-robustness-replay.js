"use strict";
function check(x,m){if(!x)throw Error(m)}
function dy(n,e=0){n=BigInt(n);return [n,e]}const zero=dy(0),one=dy(1);
function add(a,b){if(!a[0])return b;if(!b[0])return a;let e=Math.min(a[1],b[1]);return dy((a[0]<<BigInt(a[1]-e))+(b[0]<<BigInt(b[1]-e)),e)}
const neg=a=>dy(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>dy(a[0]*b[0],a[1]+b[1]),sq=a=>mul(a,a),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>sub(a,b)[0],sum=a=>a.reduce(add,zero),p2=e=>dy(1,e),fmt=a=>[String(a[0]),a[1]];
function pairRatio(a,b){check(a[0]>0n&&b[0]>0n,'positive ratio');return [a[0],b[0],a[1]-b[1]]}
const ratioLess=(a,b)=>cmp(dy(a[0]*b[1],a[2]),dy(b[0]*a[1],b[2]))<0n,ratioMul=(a,b)=>[a[0]*b[0],a[1]*b[1],a[2]+b[2]],ratioDiv=(a,b)=>[a[0]*b[1],a[1]*b[0],a[2]-b[2]];
function floorlog(a){let k=a[0].toString(2).length-a[1].toString(2).length+a[2];if(ratioLess(a,[1n,1n,k]))k--;check(!ratioLess(a,[1n,1n,k])&&ratioLess(a,[1n,1n,k+1]),'log interval');return k}
function choose(n,r){let a=[];function go(j,v){if(v.length===r){a.push(v);return}for(let k=j;k<=n-r+v.length;k++)go(k+1,[...v,k])}go(0,[]);return a}
function det(A){if(!A.length)return 1n;let a=0n;for(let j=0;j<A.length;j++)if(A[0][j])a+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return a}
function table(d){let n=2**d,rows=[],id=new Map();let key=(i,p,q)=>i+':'+p+':'+q;
 for(let i=0;i<=d;i++)for(let p=0;p<2**(d-i);p+=2)for(let q=0;q<2**i;q+=2){id.set(key(i,p,q),rows.length);rows.push({i,p,q})}
 function query(s,t){let Q=[];for(let i=0;i<=d;i++){let p=Math.floor(s/2**i),q=Math.floor(t/2**(d-i));if(!(p%2)&&!(q%2))Q.push(id.get(key(i,p,q)))}return Q}
 return {d,n,rows,id,key,query}
}
let checks={pathSelections:0,missedPaths:0,coveredRows:0,restrictedQueries:0,physicalSigns:0,baseSigns:0,cofactorCandidates:0,cofactorIdentity:0};
function avoid(T,S){let {d,n,rows,id,key,query}=T;const mark=(i,p,q)=>{let assoc=id.get(key(i,p-(p%2),q-(q%2)));return S.has(assoc)?p%2!==q%2:p%2===q%2};
 let covered=new Set(),traces=[];
 for(let p=0;p<n;p++)if(mark(0,p,0)){let a=p,b=0;for(let i=0;i<d;i++){let a2=Math.floor(a/2),b2=2*b,u=mark(i+1,a2,b2),w=mark(i+1,a2,b2+1);check(u!==w,'unique continuation');a=a2;b=b2+(w?1:0)}
  let Q=query(p,b);for(let j of Q){check(!S.has(j)&&!covered.has(j),'disjoint exact row cover');covered.add(j);checks.coveredRows++}traces.push(Q);checks.missedPaths++}
 check(traces.length===n/2,'path count');check(covered.size===rows.length-S.size,'cover all unselected');checks.pathSelections++;
 return traces;
}
let combin=[];
let seed=0x4f3a7c5d;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let d=1;d<=7;d++){let T=table(d),N=T.rows.length,A=T.n/2;
 check(N===(d+3)*T.n/4,'row count');
 let m=d<=3?2**N:128,ex=0;
 for(let k=0;k<m;k++){let S=new Set();for(let j=0;j<N;j++)if(d<=3?(k&(1<<j)):(rng()>>>29)<(k%8))S.add(j);let traces=avoid(T,S),B=new Set();
  for(let j=0;j<N;j++)if(S.has(j)||(rng()>>>30)!==0)B.add(j);
  let maxDepth=0;for(let Q of traces){maxDepth=Math.max(maxDepth,Q.filter(j=>B.has(j)).length);checks.restrictedQueries++}
  check(maxDepth*A>=B.size-S.size,'restriction average');ex++
 }
 combin.push({d,N,A,N_over_A:N/A,selectionCases:ex});
}
function Acode(s,d){let a=one;for(let k=1;k<=d;k++)if((s>>(d-k))&1)a=add(a,dy(2,-4*8**k));return a}
function Bexp(t,d){let z=0;for(let k=1;k<=d;k++)if((t>>(d-k))&1)z+=18*8**(d-k);return z}
function geom(d){let T=table(d),K=8**d;
 let data=T.rows.map(({i,p,q})=>{let j=d-i,u=p*2**i,w=q*2**j,g=-4*8**j,X=sub(Acode(u,d),dy(1,3*g-2)),Yexp=Bexp(w,d)+2*g;return [X,p2(2*Yexp),p2(4*Yexp)]});
 let gamma2=null;
 for(let s=0;s<T.n;s++)for(let t=0;t<T.n;t++){let a=Acode(s,d),v=p2(-2*Bexp(t,d)),qnorm=sum([one,dy(4,2*v[1]),sq(sq(v))]),Q=new Set(T.query(s,t));
  for(let i=0;i<data.length;i++){let [x,y,z]=data[i],score=sum([sq(sub(x,a)),mul(neg(dy(2,v[1])),y),mul(sq(v),z)]);
   check(score[0]!==0n&&(score[0]<0n)===Q.has(i),'faithful base ellipse');checks.baseSigns++;
   let scoreS=add(score,mul(p2(-200*K),add(sq(y),sq(z))));check(scoreS[0]!==0n&&(scoreS[0]<0n)===Q.has(i),'actual stereographic numerator sign');checks.physicalSigns++;
   let g2=pairRatio(mul(dy(4),sq(score)),qnorm);if(gamma2===null||ratioLess(g2,gamma2))gamma2=g2;
  }
 }
 // Exact L1 quotient minimization over all four-row zero support vertices.
 let rows=data.map(([x,y,z])=>[one,x,sq(x),y,z]),mins=Array.from({length:5},(_,j)=>Math.min(...rows.map(r=>r[j][1]))),I=rows.map(r=>r.map((x,j)=>x[0]<<BigInt(x[1]-mins[j])));
 let best=null,which=null,nonzero=0,full=false;
 for(let ix of choose(I.length,4)){let B=ix.map(i=>I[i]),co=Array.from({length:5},(_,j)=>(j%2?-1n:1n)*det(B.map(r=>r.filter((_,k)=>k!==j))));
  if(co.every(v=>!v))continue;checks.cofactorCandidates++;nonzero++;
  let vals=I.map(r=>r.reduce((z,v,j)=>z+v*co[j],0n));
  for(let i of ix){check(vals[i]===0n,'cofactor zero evaluation');checks.cofactorIdentity++}
  let raw=vals.reduce((z,v)=>z+(v<0n?-v:v),0n);if(!raw)continue;full=true;
  let norm=sum(co.slice(2).map((v,j)=>sq(dy(v,-mins[j+2]))));
  if(!norm[0])continue;let ratio=pairRatio(dy(raw*raw),mul(dy(I.length**2),norm));
  if(best===null||ratioLess(ratio,best)){best=ratio;which=ix}
 }
 return {d,N:I.length,strictChecks:I.length*T.n*T.n,fullRank:full,nonzeroCofactors:nonzero,bestSupport:which,log2Gamma2:floorlog(gamma2),log2Psi2:best===null?null:floorlog(best),log2Psi_over_Gamma:best===null?null:Math.floor(floorlog(ratioDiv(best,gamma2))/2)};
}
let physical=[geom(1),geom(2),geom(3)];
const result={combin,physical,checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
