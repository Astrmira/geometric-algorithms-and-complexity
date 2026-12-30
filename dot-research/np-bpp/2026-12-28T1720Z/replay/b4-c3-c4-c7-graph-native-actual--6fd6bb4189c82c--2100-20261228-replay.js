// Actual canonical independent-bit source with DISTINCT cyclic overlapping packet scopes.
// Verified exact syndrome matroid, rational base decomposition, deterministic swap rounding.
// Fixed (n,b,q)=(8,5,4),(96,7,48); no raw or full mode scan.
"use strict";
const z=n=>Array(n).fill(0),mod=(a,n)=>((a%n)+n)%n,key=a=>a.join(",");
function run(n,b,q){
 const d=n,h=d+1,one=[1,...z(d)],zero=z(h),logical=new Map(),rows=[],names=[],comp=a=>one.map((v,i)=>v-a[i]),put=(t,v)=>{if(logical.has(t))throw Error('duplicate logical');logical.set(t,v);return t;};
 for(const [t,v]of [['F',one],['a',zero],['b',zero],['c',zero],['Z',zero],['z',zero]])put(t,v);
 rows.push(['F','a','b'],['F','a','c'],['F','b','c'],['F','Z','z']);
 for(let i=0;i<n;i++){const v=z(h);v[i+1]=1;const x=put('V'+i,v),c=put('C'+i,comp(v));names.push(x);rows.push([x,c,'Z']);}
 const M=rows.length,phys=[],materials=[],clones=new Map([...logical.keys()].map(t=>[t,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(const row of rows)for(let j=0;j<3;j++)phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));
 for(const [t,C]of clones){const e=C.length/3,v=logical.get(t);for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T)phys.push([c,p,w]);}}
 const N=phys.length;if(M!==n+4||N!==21*M||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error('proper');
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let t=0;t<N;t++)for(const v of phys[t]){degree[v]++;owners[v].push(t);}if(degree.some(v=>v!==3))throw Error('cubic');
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const t of owners[v])if(!seen.has(t)){seen.add(t);stack.push(t);}}if(seen.size!==N)throw Error('connected');
 for(const row of phys)for(let i=0;i<h;i++)if(row.reduce((s,v)=>s+materials[v][i],0)!==(i===0?1:0))throw Error('integer row');
 // Distinct actual packet spans 1 and b different truly independent material bit axes.
 const scope=Array.from({length:n},(_,j)=>Array.from({length:b},(_,k)=>(j+k)%n)),sset=scope.map(a=>new Set(a));
 if(new Set(scope.map(a=>key(a.slice().sort((a,b)=>a-b)))).size!==n)throw Error('duplicate scopes');
 const certOwner=Array.from({length:n},()=>[]),variableRows=Array.from({length:n},()=>[]),constrows=[],ownerOfVar=Array.from({length:n},(_,i)=>scope.flatMap((S,j)=>S.includes(i)?[j]:[]));
 const supp=v=>v.slice(1).flatMap((a,i)=>a?[i]:[]);const labels=materials.map(supp);
 let localRowModeChecks=0;
 for(let t=0;t<N;t++){const R=phys[t],S=[...new Set(R.flatMap(v=>labels[v]))];if(S.length>1)throw Error('unexpected row support');
  if(!S.length){if(R.some(v=>materials[v][0]!==0&&materials[v][0]!==1)||R.reduce((s,v)=>s+materials[v][0],0)!==1)throw Error('constant row');constrows.push(t);continue;}
  const i=S[0];for(let x=0;x<2;x++){const vals=R.map(v=>materials[v][0]+materials[v][i+1]*x);if(vals.some(v=>v!==0&&v!==1)||vals.reduce((a,b)=>a+b,0)!==1)throw Error('scope binary row predicate');localRowModeChecks++;}
  const actualOwners=scope.flatMap((P,j)=>S.every(v=>sset[j].has(v))?[j]:[]);if(key(actualOwners)!==key(ownerOfVar[i])||actualOwners.length!==b)throw Error('original owner incidence');variableRows[i].push(t);for(const j of actualOwners)certOwner[j].push(t);
 }
 if(variableRows.some(a=>a.length!==15)||constrows.length+15*n!==N)throw Error('row weight');
 // All local menus are complete binary cubes of their actual independent v variables;
 // every certified row depends on one actual v, verified for both values above.
 // Complete relation basis: for each variable, all copies equal to its first actual scope copy.
 const cols=[],copyOf=Array.from({length:n},()=>[]),id=new Map();
 for(let j=0;j<n;j++)for(const i of scope[j]){id.set(j+'|'+i,cols.length);copyOf[i].push(cols.length);cols.push({j,i});}
 if(copyOf.some(a=>a.length!==b))throw Error('copy count');const delta=n*(b-1);
 // Each block's syndrome columns [minus all-ones, all unit columns] in disjoint coordinate blocks;
 // complete actual relation kernel from nb copies to n independent true affine normals.
 const dir=Array(cols.length);for(let i=0;i<n;i++)for(let k=0;k<b;k++){const a=z(b-1);if(k===0)a.fill(2);else a[k-1]=1;dir[copyOf[i][k]]=a;}
 function rankBlock(A){const B=[];for(let v of A){v=v.slice();for(const u of B){const p=u.findIndex(Boolean);v=v.map((a,j)=>mod(a-v[p]*u[j],3));}const p=v.findIndex(Boolean);if(p>=0){if(v[p]===2)v=v.map(a=>mod(2*a,3));B.push(v);B.sort((a,b)=>a.findIndex(Boolean)-b.findIndex(Boolean));}}return B.length;}
 let blockRankChecks=0;for(let i=0;i<n;i++)for(let mask=0;mask<2**b;mask++){const J=copyOf[i].filter((_,k)=>mask>>k&1);if(rankBlock(J.map(j=>dir[j]))!==Math.min(J.length,b-1))throw Error('actual circuit uniformity');blockRankChecks++;}
 const C=cols.length,K=n*b,groupVars=scope,ownersFor=ownerOfVar,weight=15;
 function cnt(B){const c=z(n);for(const a of B)c[cols[a].i]++;return c;}
 function indep(B){return B.size===q&&cnt(B).every(v=>v<=b-1);}
 // Predeclared cyclic rational decomposition of minimax-feasible fractional point.
 const bases=[],num=z(C);for(let s=0;s<n;s++)for(let t=0;t<b;t++){const B=new Set();for(let k=0;k<q;k++){const i=(s+k)%n,j=mod(i-t,n),a=id.get(j+'|'+i);if(a===undefined)throw Error('basis construction');B.add(a);num[a]++;}if(!indep(B))throw Error('base rank oracle');bases.push(B);}
 if(bases.length!==K||num.some(a=>a!==q))throw Error('uniform decomposition');
 const yn=z(n);for(let j=0;j<C;j++)yn[cols[j].j]+=num[j];if(yn.some(a=>a!==b*q))throw Error('fractional owner sums');
 const den=BigInt(K)**BigInt(b);
 function prod(i,dy){let p=1n;for(const j of ownersFor[i]){const a=yn[j]+(dy.get(j)??0);if(a<0)throw Error('negative owner sum');p*=BigInt(a);}return p;}
 function value(){let v=0n;for(let i=0;i<n;i++)v+=BigInt(weight)*prod(i,new Map());return v;}
 const F0=value();if(F0!==BigInt(15*n)*(BigInt(b*q)**BigInt(b)))throw Error('fractional value');
 let F=F0,cur=new Set(bases[0]),W=1,swaps=0,sameOwner=0,check=0;
 function can(B,c,i,j){const a=cols[i].i,k=cols[j].i;return a===k||c[k]<b-1;}
 function dyFor(i,j,w){const x=cols[i].j,y=cols[j].j,D=new Map();D.set(x,-w);D.set(y,(D.get(y)??0)+w);return D;}
 function deltaF(dy){const V=new Set();for(const [j,v]of dy)if(v)for(const i of groupVars[j])V.add(i);let d=0n;for(const i of V)d+=BigInt(weight)*(prod(i,dy)-prod(i,new Map()));return d;}
 function replace(B,c,i,j,w,dy){if(!B.has(i)||B.has(j))throw Error('bad exchange');B.delete(i);B.add(j);c[cols[i].i]--;c[cols[j].i]++;num[i]-=w;num[j]+=w;if(num[i]<0||num[j]>K||c.some(a=>a<0||a>b-1))throw Error('base/orbit check');for(const [j,t]of dy)yn[j]+=t;}
 for(let k=1;k<bases.length;k++){const next=new Set(bases[k]),c1=cnt(cur),c2=cnt(next);while(true){const i=[...cur].find(i=>!next.has(i));if(i===undefined)break;let j=null;for(const a of next)if(!cur.has(a)&&can(cur,c1,i,a)&&can(next,c2,a,i)){j=a;break;}if(j===null)throw Error('symmetric base exchange');
   const d1=dyFor(i,j,W),d2=dyFor(j,i,1),F1=deltaF(d1),F2=deltaF(d2);
   if(F1+BigInt(W)*F2>0n||F1>0n&&F2>0n)throw Error('swap concavity');
   if(cols[i].j===cols[j].j)sameOwner++;
   if(F1<=F2){replace(cur,c1,i,j,W,d1);F+=F1;}else{replace(next,c2,j,i,1,d2);F+=F2;}
   swaps++;if(swaps%1000===0){if(value()!==F||!indep(cur)||!indep(next))throw Error('exact accumulated potential');check++;}
  }
  if(!indep(cur)||!indep(next)||[...cur].some(i=>!next.has(i)))throw Error('merge');W++;
 }
 if(W!==K||num.some((a,i)=>a!==(cur.has(i)?K:0))||value()!==F||F>F0||!indep(cur))throw Error('final rounding');
 function audit(B){if(!indep(B))throw Error('final basis');const R=new Set([...B].map(i=>cols[i].j)),covered=new Set(constrows);for(let j=0;j<n;j++)if(!R.has(j))for(const t of certOwner[j])covered.add(t);
  const paid=N-covered.size,variables=ownerOfVar.flatMap((O,i)=>O.every(j=>R.has(j))?[i]:[]);if(paid!==15*variables.length)throw Error('physical union count');
  // Exterior independent block choices v_i=0 consistently across scopes; unknown materials arbitrary 0.
  const known=new Set();for(let j=0;j<n;j++)if(!R.has(j))for(const i of scope[j])known.add(i);
  const x=materials.map((v,k)=>labels[k].every(i=>known.has(i))?v[0]:0);if(x.some(a=>a!==0&&a!==1)||[...covered].some(t=>phys[t].reduce((s,i)=>s+x[i],0)!==1))throw Error('actual covered reconstruction');
  const risk=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)!==1).length;if(risk>paid)throw Error('paid actual risk');let W=x.reduce((a,b)=>a+b,0),drop=0;for(let i=0;i<N&&W>N/3;i++)if(x[i]){x[i]=0;W--;drop++;}const D=phys.filter(r=>r.reduce((s,i)=>s+x[i],0)%2===0).length;if(D>2*paid||W>N/3)throw Error('legal');
  const rc=z(n);for(const a of cols)if(R.has(a.j))rc[a.i]++;const reserveSpanRank=rc.reduce((a,b0)=>a+Math.min(b0,b-1),0);if(reserveSpanRank<q)throw Error('union rank');return {reserveOwners:R.size,reserveSpanRank,remainingRank:delta-reserveSpanRank,paid,paidVariables:variables,covered:covered.size,risk,W,D,drop};}
 const round=audit(cur);if(BigInt(round.paid)*den>F)throw Error('owner product upper');
 // Fixed disjoint physical certification assignment: variable i's 15 rows to packet i.
 // Direction greedy all weights 15, packet-major predeclared tie order.
 const old=new Set(),counts=z(n);for(let i=0;i<C&&old.size<q;i++){const j=cols[i].i;if(counts[j]<b-1){old.add(i);counts[j]++;}}const fixed=audit(old);
 // Exact optimum fixed-owner cost = ceil(q/b)*15: lower bound number of packets, and disjoint intervals witness.
 const minGroups=Math.ceil(q/b),witness=new Set();for(let j=0;j<minGroups&&witness.size<q;j++)for(const i of scope[j*b])if(witness.size<q)witness.add(id.get(j*b+'|'+i));if(!indep(witness)||new Set([...witness].map(i=>cols[i].j)).size!==minGroups)throw Error('fixed allocation optimum witness');
 // Jointly optimizing assignment+reserve may match actual union paid (choose exterior owner for each retained row).
 return {n,b,q,N,M,canonicalGF3Dim:d,packets:n,distinctScopes:n,menuSize:2**b,syndromeRank:delta,remainingRankUpper:delta-q,directions:C,ownerMultiplicity:b,baseDecomposition:bases.length,blockRankChecks,localRowModeChecks,ownerAverage:q/n,fractional:[String(F0),String(den)],fractionalBound:Number(F0)/Number(den),swaps,sameOwner,accumulatedChecks:check,roundedPotential:[String(F),String(den)],rounded:round,fixedDirectionGreedy:fixed,fixedAssignmentExactMinCost:15*minGroups,jointAssignmentUnionOptZero:round.paid===0};
}
return [run(8,5,4),run(96,7,48)];