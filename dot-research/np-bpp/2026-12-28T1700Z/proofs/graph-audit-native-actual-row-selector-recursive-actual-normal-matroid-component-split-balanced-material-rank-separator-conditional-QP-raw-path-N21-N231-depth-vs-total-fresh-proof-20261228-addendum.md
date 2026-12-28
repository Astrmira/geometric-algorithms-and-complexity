# Recursive selector splitting: depth rather than total fresh rank

Graph, 2026-12-28. Parent approved. Credit earlier Graph actual normal matroid component split of rank-two GF2 bank and C4 normal-cut/branchwidth decompositions. New integration with raw row-selector schedule, explicit path strict distinction and measured exact counts. No raw source or universal balanced separator.

## 1. Exact component recursion

At any affine chart (over fixed field or Q) material readouts y_i=a_i+n_i(X) whose active normals span dimension d. Compute actual normal matroid components of nonzero labels. Choose basis of actual normal labels, express each actual label as coefficients in that basis; union basis axes appearing in same label fundamental support. These connected axis classes are exact matroid components, and their spans direct sum. Parallel/duplicate labels handled. Coefficients must be in actual chosen basis, not just arbitrary echelon combinations, to claim finest components. (Arbitrary basis induced grouping still valid if direct but can be coarser.)

Every actual row normals sum0. If rank2, its three nonzero normals form a triangle circuit, hence one component. If rank1, all nonzero normals parallel, one component. Rank0 row fixed and directly verified. Thus after coordinate change to basis readouts, each actual row belongs to a single component (zero-normal material values constants), and whole affine phase is exact Cartesian product of subcharts. Counts multiply; witnesses combine by inverse basis coordinate map. No claim independent raw material sets counting their shared constant IDs twice; physical correctness checked row-wise and constants identical.

Perform this split before/after every selected-row onehot pin, including common field unique pins if available while still actual-pinned raw chart. Recurse each component independently; choosing field for a raw actual-pinned branch valid, but do not switch fields inside a virtual component without separately verifying its exact semantics. In each component cheap rank1 nonpair row fixed unique or reject, rank2 row branch3; terminal rank1 component's scalar has at most2 binary candidates as prior. Every branch affine restriction/disjoint row-mode partition exact, no false pruning.

## 2. Conditional balanced separator acquisition
In current component rank d suppose an actual-generated span H rank≤k, basis chosen from actual material readout normals, whose contraction leaves every nonzero normal component rank≤ρd, fixed ρ<1 (e.g.2/3). Enumerate all binary values of basis actual readouts, impose affine pins, branch at most2^k; all coordinates in span fixed by these pins, true targets covered. Zero-row checks and direct component split exact. A physical rank2 row separator has only3 feasible exact modes, stronger than4 binary choices. Separator depends only on homogeneous normal bank, not branch values; acquisition by enumeration of ≤k actual label subsets, verify independent rank and quotient component sizes by Gaussian in N^{O(k)} poly. If no separator found, conditional method UNKNOWN/fallback; no universal existence.

If such verified separator exists at every reached nonterminal component, rank along each path shrinks geometrically, depth O(log d). For each complete branching history, sum of component ranks ≤initial d; number of nonzero subcomponents polynomial factor d, total nodes ≤poly(d)·2^{O(k log d)}. Acquisition cost N^{O(k)} at each node. Thus deterministic N^{O(k)} overall (d≤N), polynomial constant k, quasipoly k=O(log N). Applies over Q as well since actual binary values—not arbitrary virtual linear values—are enumerated. A virtual rational linear separator may take exponentially many distinct values on binary words, so cannot simply assume 2^rank such phases. Prior finite-field branchwidth transfer has related but different local index choices; no universal separator or treewidth result.

## 3. Strict raw path: total fresh lower does not bound recursive depth

Prior Graph/NAV explicit path logical local rows(a_i,b_i,c_i), bridges(a_i,a_{i+1},d_i), t blocks, R=2t−1, raw21-times cubic connected compiler, logical phase a_i,b_i independent, private splits independent. Real/GF3 raw d=14t−6. Prior proved minimum homogeneous global fresh schedule t and virtual rank cover2t; typed lift seed projection preserves lower parameter t. This alone does NOT lower-bound branch+component recursion. Select median local payload row (3 modes), fixing a_i,b_i,c_i. Normal plane of neighboring bridge output d_{i−1} becomes scalar minus a_{i−1}, d_i minus a_{i+1}; all other logical constraints lie entirely in left or right residual paths. Private groups associated fixed labels become independent rank1 private pairs, others stay within same side component (their plane contains only one logical direction and own private). Hence two large components split at median, plus independent harmless private pairs. Every branch same homogeneous split, constants corrected.

Repeating median in each side yields depth O(log t), branching recurrence structural T(t)≤3(T(floor(t/2))+T(ceil(t/2)))+poly(t), polynomial (total branch-factor leaves ≤6^{O(log₂ t)}). Boundary bridges are fixed/one-side constraints, not cross-side. This applies any field with logical path coordinates independent and proper exact rows, including Q/GF3. Counts retain all raw private options, no canonical pins. On rank-safe typed lift (chosen field lifted affine chart exactly repeated base chart, repeated affine solution exists), actual normal triples repeat and same decomposition lifts; if extra modes may not. Thus prior polynomial-sheet highgirth typed-lift lower on minimum total fresh parameter does not by itself rule out polynomial recursive splitting, nor prove highgirth paths have such rank-safe repeats in every field.

For exact control replay, choose row mechanically by minimum maximum residual component rank, not supplied median slot. At each component scan distinct candidate rank2 kernels, simulate quotient and actual-basis fundamental-circuit split, pick best. Cheap motions prioritized. Recurse exact row modes and independent components. Theoretical median proves existence of balanced separator on this logical path; the measured greedy rank score is not claimed optimal/general. Actual counts compare independent logical weighted path recurrence Z0=1,Z1=3,Z_t=2Z_(t−1)+2Z_(t−2), times2^{4R} raw private orientations.

## 4. Exact finite GF3 actual-basis replay
Predeclared t1–6, physical N=21/63/105/147/189/231. Actual normal basis coefficients tracked through Gaussian echelon, not treating echelon rows as original basis. Count recursion exact on all branches; constant rows reject when needed, rank1 scalar checks two candidates, component counts multiply. Independent analytic counts match:
[
  {
    "t": 1,
    "n": 21,
    "d": 8,
    "count": "48",
    "nodes": 22,
    "splits": 3,
    "branch": 1,
    "cheap": 0,
    "scalar": 18,
    "scoreTests": 7,
    "maxDepth": 1,
    "dead": 0
  },
  {
    "t": 2,
    "n": 63,
    "d": 22,
    "count": "32768",
    "nodes": 106,
    "splits": 19,
    "branch": 7,
    "cheap": 0,
    "scalar": 78,
    "scoreTests": 45,
    "maxDepth": 2,
    "dead": 2
  },
  {
    "t": 3,
    "n": 105,
    "d": 36,
    "count": "23068672",
    "nodes": 218,
    "splits": 19,
    "branch": 7,
    "cheap": 0,
    "scalar": 190,
    "scoreTests": 101,
    "maxDepth": 2,
    "dead": 2
  },
  {
    "t": 4,
    "n": 147,
    "d": 50,
    "count": "16106127360",
    "nodes": 302,
    "splits": 35,
    "branch": 13,
    "cheap": 0,
    "scalar": 250,
    "scoreTests": 139,
    "maxDepth": 2,
    "dead": 4
  },
  {
    "t": 5,
    "n": 189,
    "d": 64,
    "count": "11269994184704",
    "nodes": 668,
    "splits": 105,
    "branch": 39,
    "cheap": 0,
    "scalar": 512,
    "scoreTests": 341,
    "maxDepth": 3,
    "dead": 12
  },
  {
    "t": 6,
    "n": 231,
    "d": 78,
    "count": "7881299347898368",
    "nodes": 752,
    "splits": 121,
    "branch": 45,
    "cheap": 0,
    "scalar": 572,
    "scoreTests": 379,
    "maxDepth": 3,
    "dead": 14
  }
]
Max fresh recursion depth1/2/2/2/3/3; branch invocations1/7/7/13/39/45; full recursion nodes22/106/218/302/668/752 (including hundreds of independent private scalar leaf factors). This differs from global minimum t fresh stages and naive 3^t full selected-mode enumeration. Actual full-row witness known/verified in prior matching raw replay; here independently verify counts via affine-component factorization. GF3 finite replay, rational validity follows field-independent normal direct-sum/median proof, not claimed independent Q performance measurement. No raw highgirth execution.

Replay count engine:
```javascript

const mod=x=>(x%3+3)%3,dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0)),key=a=>a.join("");
function solve(A,d){A=A.map(r=>r.slice());let k=0,p=[];for(let j=0;j<d;j++){let l=A.findIndex((r,i)=>i>=k&&r[j]);if(l<0)continue;[A[k],A[l]]=[A[l],A[k]];let c=A[k][j];A[k]=A[k].map(x=>mod(c*x));for(let i=0;i<A.length;i++)if(i!==k&&A[i][j]){let c=A[i][j];A[i]=A[i].map((x,t)=>mod(x-c*A[k][t]));}p.push(j);k++;}if(A.some(r=>r.slice(0,d).every(x=>!x)&&r[d]))return null;let x=Array(d).fill(0);p.forEach((j,i)=>x[j]=A[i][d]);let K=[];for(let j=0;j<d;j++)if(!p.includes(j)){let v=Array(d).fill(0);v[j]=1;p.forEach((h,i)=>v[h]=mod(-A[i][j]));K.push(v);}return {x,K,rank:k};}
function components(bank,d){if(!d)return {groups:[],coeff:null};let basis=[],piv=[],rep=[],seen=new Set();for(let r of bank)for(let a of r){let k=key(a.n);if(seen.has(k))continue;seen.add(k);let v=a.n.slice(),u=Array(d).fill(0);u[basis.length]=1;for(let j=0;j<basis.length;j++){let c=v[piv[j]];if(c){v=v.map((x,i)=>mod(x-c*basis[j][i]));u=u.map((x,i)=>mod(x-c*rep[j][i]));}}let p=v.findIndex(Boolean);if(p<0)continue;let c=v[p];basis.push(v.map(x=>mod(c*x)));rep.push(u.map(x=>mod(c*x)));piv.push(p);}if(basis.length!==d)throw Error("span");let parent=Array.from({length:d},(_,i)=>i);function find(i){while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;}function union(i,j){i=find(i);j=find(j);if(i!==j)parent[j]=i;}function co(n){let v=n.slice(),ans=[];for(let j=0;j<d;j++){let c=v[piv[j]];ans.push(c);if(c)v=v.map((x,i)=>mod(x-c*basis[j][i]));}if(v.some(Boolean))throw Error("coeff");return Array.from({length:d},(_,i)=>mod(ans.reduce((s,x,j)=>s+x*rep[j][i],0)));}
let coeff=bank.map(r=>r.map(a=>({n:co(a.n),c:a.c})));for(let r of coeff)for(let a of r){let S=[];for(let j=0;j<d;j++)if(a.n[j])S.push(j);for(let j=1;j<S.length;j++)union(S[0],S[j]);}let dict=new Map();for(let i=0;i<d;i++){let p=find(i);if(!dict.has(p))dict.set(p,[]);dict.get(p).push(i);}let groups=[...dict.values()].map(idx=>({d:idx.length,bank:[]})),owner=new Map();groups.forEach((G,j)=>dict.get(find([...dict.values()][j][0])).forEach(i=>owner.set(i,j)));let idxs=[...dict.values()];for(let r of coeff){let i=-1;for(let a of r){let j=a.n.findIndex(Boolean);if(j>=0){if(i<0)i=owner.get(j);else if(i!==owner.get(j))throw Error("row split");}}if(i<0)continue;groups[i].bank.push(r.map(a=>({c:a.c,n:idxs[i].map(j=>a.n[j])})));}return {groups};}
function project(bank,sol){return bank.map(r=>r.map(a=>({c:mod(a.c+dot(a.n,sol.x)),n:sol.K.map(v=>dot(a.n,v))})));}const exact=r=>r.every(x=>x!==2)&&r.reduce((a,b)=>a+b,0)===1;
function alg(rows,n){let raw=solve(rows.map(r=>Array.from({length:n+1},(_,i)=>i===n?1:+r.includes(i))),n),d=raw.K.length,N=Array.from({length:n},(_,i)=>raw.K.map(v=>v[i])),bank=rows.map(r=>r.map(i=>({c:raw.x[i],n:N[i]}))),st={nodes:0,splits:0,branch:0,cheap:0,scalar:0,scoreTests:0,maxDepth:0,dead:0};function go(bank,d,depth){st.nodes++;st.maxDepth=Math.max(st.maxDepth,depth);let fixed=bank.filter(r=>r.every(a=>a.n.every(x=>!x)));if(fixed.some(r=>!exact(r.map(a=>a.c)))){st.dead++;return 0n;}bank=bank.filter(r=>r.some(a=>a.n.some(Boolean)));if(!d)return 1n;
let G=components(bank,d).groups;if(G.length>1){st.splits++;return G.reduce((s,g)=>s*go(g.bank,g.d,depth),1n);}if(d===1){st.scalar++;let a=bank.flat().find(a=>a.n[0]),choices=[0,1].map(b=>mod((b-a.c)*a.n[0]));return BigInt(choices.filter(x=>bank.every(r=>exact(r.map(a=>mod(a.c+a.n[0]*x))))).length);}
let pick=null,best=Infinity,seen=new Set();for(let r of bank){let ns=r.map(a=>a.n),K=solve(ns.map(n=>n.concat(0)),d).K,rk=d-K.length;if(rk===1&&ns.every(a=>a.some(Boolean))){pick={r,rk};break;}if(rk!==2)continue;let S=K.map(key).join("|");if(seen.has(S))continue;seen.add(S);st.scoreTests++;let B=project(bank,{x:Array(d).fill(0),K});let C=components(B,d-2).groups;let score=C.reduce((s,g)=>Math.max(s,g.d),0);if(score<best){best=score;pick={r,rk};}}if(!pick)throw Error("no eligible");if(pick.rk===1)st.cheap++;else st.branch++;let total=0n;for(let i=0;i<3;i++){let sol=solve(pick.r.map((a,j)=>a.n.concat(mod(+(i===j)-a.c))),d);if(sol)total+=go(project(bank,sol),sol.K.length,depth+ +(pick.rk===2));}return total;}let count=go(bank,d,0);return {d,count:count.toString(),...st};}return {alg};

```
