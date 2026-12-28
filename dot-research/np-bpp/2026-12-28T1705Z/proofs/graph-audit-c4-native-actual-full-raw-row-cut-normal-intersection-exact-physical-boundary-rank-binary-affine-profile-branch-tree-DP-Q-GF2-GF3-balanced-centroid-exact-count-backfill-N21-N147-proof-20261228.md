# Raw row-cut identity: actual binary boundary profiles and exact any-field branch-tree DP

Graph, 2026-12-28. Parent approved. Credit prior C4 grouped normal width/field state DP, Graph raw selector decomposition, and prior primary Korhonen–Oum exact connectivity branchwidth acquisition. New raw row-cut identity makes physical boundary rank exactly row normal connectivity, allowing binary actual profiles even over Q. Conditional width only. No raw source; all finite controls explicitly synthesized.

## 1. Exact physical cut-rank identity

Let A be actual incidence matrix, nonempty raw affine chart Ay=1 over field F (or actual-coordinate fixed subchart). Its homogeneous direction K=ker A intersect zero selected actual coordinates. Each material label n_i is coordinate readout on K, spanning K*. Partition original row owners into L,R. Let I_L and I_R be material IDs incident to shore rows, B=I_L∩I_R physical boundary. U_L=span{n_i:i∈I_L}, U_R similarly, H_B=span{n_i:i∈B}. Then H_B⊂U_L∩U_R. On K'={v∈K:v_B=0}, raw homogeneous equations separate: one independent subsystem on materials exclusively L and one exclusively R; rows on one shore never involve any exclusive other-shore bit. Actual fixed-coordinate pins likewise separate. Every v∈K' is sum of vectors supported respectively on the two exclusive material sets satisfying the respective raw equation systems, and conversely their independent sums give K'. Therefore quotient of normal space K* by H_B (dual of restriction to K') has projected U_L,U_R on disjoint coordinate factors, their intersection zero. Since H_B in both, conclude
U_L∩U_R=H_B.
Also U_L+U_R=K*, so connectivity λ(L)=rank U_L+rank U_R−dim K =rank H_B exactly, not just bound. No additional arbitrary virtual equations may be imposed (would couple shores); actual pins permitted. This is physical row partition, not an arbitrary material-label partition.

## 2. Actual binary profile DP

Given supplied subcubic branch tree with leaves original rows, root by subdividing an edge (one row trivial). For each subtree S its boundary B_S = materials incident to at least one row in S and at least one outside. Compute exact actual normal basis of B_S, rank w_S by above identity. Let w=max edge ranks. Enumerate only over binary values of these basis material IDs (at most2^w_S). Solve linear matching on the full raw affine chart, infer all B_S material readouts. They are uniquely determined for any feasible basis values because each boundary normal lies in basis span. In fact independent basis ensures every field basis assignment has some phase completion; still verify Gaussian consistency. Reject inferred boundary value not binary. This is **affine** extension in full chart, not a requirement of actual binary completion elsewhere. Every true physical target's boundary state included.

Subtree DP state = such complete actual material boundary profile. Count exact binary assignments on material IDs incident to subtree rows, with all these actual rows integer exact-one and fixed boundary bits. It is fine if a local assignment cannot extend to full affine chart beyond its boundary (we only constrain state profile); root physical exactness ensures global raw equation. Leaf: enumerate three onehot row modes, count those agreeing boundary. For internal node children L',R', any material occurring both children lies in both child boundaries. Any parent boundary material occurs in at least one child, and is a boundary material there because there is an owner outside parent. Match child profiles on all common actual IDs. Derive parent profile from their values, require allowed enumerated profile. Then exact union of child local material assignments is well-defined and unique, all rows proper integer exact; child restrictions disjoint beyond matched shared bits. Conversely every exact parent local assignment whose induced child profiles are allowed decomposes uniquely this way. A subtlety: a parent local assignment might induce disallowed child profile under full-chart affine projection even though parent profile allowed. Thus define DP count as assignments consistent with allowed profiles at EVERY internal cut in subtree. This is an extra local pruning only; every global actual exact assignment automatically satisfies every affine boundary projection. At root, all assembled rows exact imply full raw affine chart, hence every physical binary exact assignment counted once and none falsely accepted. This resolves local extension issue without pretending full binary completion at boundary. Product counts per matched child pair, sum for parent. Backpointers store one pair per positive state and one leaf mode; reconstruct actual bits, verify consistency, all rows, W.

State count ≤2^w, joins ≤2^{2w} candidate pairs per node, Gaussian and bit arithmetic polynomial, exact counts up to2^N. Thus exact 2^{O(w)} poly(N) even Q. Actual labels finite binary; no need enumerate arbitrary virtual rational values. Characteristic2 uses integer row exactness at leaves, not odd parity. Zero full affine consistency implies no true target. For min-bad cost variant leaf can enumerate all8 triples, min-plus DP and backfill; then optimum only over words respecting all boundary affine-profile restrictions, not global unrestricted near optimum. Exact YES always included, low-cost legal trim gives near witness as usual.

## 3. Width acquisition and centroid comparison
Row rank function r(S)=rank U_S (span of union of row-normal sets) submodular and monotone. f(S)=r(S)+r(complement)−d symmetric integer submodular, f(empty)=0. By primary Korhonen–Oum *Branch-width of connectivity functions is fixed-parameter tractable*, arXiv:2601.04756v2 (revised 2026-02-09), https://arxiv.org/abs/2601.04756, arbitrary oracle connectivity function exact width≤k decomposition algorithm has stated running time 2^{O(k²)}γ n^6 log n. Our f satisfies their definition, oracle γ exact Gaussian polynomial for Q or fixed finite field. Credit C4's prior verification/use. This is use of proved theorem, not independently implementing decomposition acquisition. Conditional acquired exact solver QP for w=O(logN), polynomial w=O(sqrt(log N)); supplied verified tree backend polynomial w=O(logN), QP w=O(log²N). Do not mix these exponents. Failure at tested cap means large measured rank width, not feasibility NO. No generic bound or favorable decomposition proved.

Alternate balanced separator from same tree: choose independent actual material normal basis of d labels, assign each label to any one owner row. Total leaf weight d, each ≤2 (row normals rank≤2). For d≤2 direct enumeration trivial. For d≥3 each leaf weight≤2d/3; weighted centroid edge in subcubic tree yields both shore weights d_L,d_R≤2d/3 (otherwise orient each edge to shore >2d/3, sink internal impossible three branches each <d/3, sink leaf would violate bound). Pin actual boundary rank λ. Remaining shore rank r_L−λ=d−r_R≤d−d_R=d_L; similarly. Thus rank-balanced exact actual separator basis binary pins, recursive branch depth logarithmic. Inherited subtree further cuts have boundary subset of original edge boundary and normal restriction to child subkernel, rank nonincrease. Gives previous 2^{O(w log d)} conditional recursion, but direct DP stronger. This explains row-cut width actually supplies actual-generated separator rather than arbitrary dense virtual line.

## 4. Actual raw finite controls
Connected 21-times occurrence-cloud path of previous Graph/NAV notes: logical local(a_i,b_i,c_i), bridges(a_i,a_{i+1},d_i), t=1..4. Group actual rows by logical block; assign each variable cloud to its index block (bridge d_i block i), payload local/bridge to its first block. Balanced binary within each block and over adjacent block groups. Boundary between contiguous groups carries only neighboring a variation labels, within constant-size block rank bounded; measured tree not claimed optimal. Verified every cut λ identity; exact Gaussian boundary basis profile inference over GF3 AND BigInt rational Q; exact joins and actual leaf backpointer witness; counts compare independent weighted path recurrence times2^{4(2t−1)} private fills. N21/63/105/147, d8/22/36/50, supplied width4 all controls, max physical boundary IDs9/18/18/18 yet max binary profiles9/9/12/12 (≤16). Exact count48/32768/23068672/16106127360, W7/21/35/49, zero failed actual rows. All cuts over eight field-controls 1336.

[
  {
    "t": 1,
    "n": 21,
    "field": 3,
    "order": "block",
    "d": 8,
    "count": "48",
    "W": 7,
    "bad": 0,
    "w": 4,
    "maxBoundary": 9,
    "cuts": 41,
    "profiles": 146,
    "nonbinaryRejected": 59,
    "maxProfiles": 9,
    "joins": 270,
    "matched": 99
  },
  {
    "t": 1,
    "n": 21,
    "field": "Q",
    "order": "block",
    "d": 8,
    "count": "48",
    "W": 7,
    "bad": 0,
    "w": 4,
    "maxBoundary": 9,
    "cuts": 41,
    "profiles": 146,
    "nonbinaryRejected": 59,
    "maxProfiles": 9,
    "joins": 270,
    "matched": 99
  },
  {
    "t": 2,
    "n": 63,
    "field": 3,
    "order": "block",
    "d": 22,
    "count": "32768",
    "W": 21,
    "bad": 0,
    "w": 4,
    "maxBoundary": 18,
    "cuts": 125,
    "profiles": 442,
    "nonbinaryRejected": 167,
    "maxProfiles": 9,
    "joins": 792,
    "matched": 293
  },
  {
    "t": 2,
    "n": 63,
    "field": "Q",
    "order": "block",
    "d": 22,
    "count": "32768",
    "W": 21,
    "bad": 0,
    "w": 4,
    "maxBoundary": 18,
    "cuts": 125,
    "profiles": 442,
    "nonbinaryRejected": 167,
    "maxProfiles": 9,
    "joins": 792,
    "matched": 293
  },
  {
    "t": 3,
    "n": 105,
    "field": 3,
    "order": "block",
    "d": 36,
    "count": "23068672",
    "W": 35,
    "bad": 0,
    "w": 4,
    "maxBoundary": 18,
    "cuts": 209,
    "profiles": 755,
    "nonbinaryRejected": 292,
    "maxProfiles": 12,
    "joins": 1423,
    "matched": 511
  },
  {
    "t": 3,
    "n": 105,
    "field": "Q",
    "order": "block",
    "d": 36,
    "count": "23068672",
    "W": 35,
    "bad": 0,
    "w": 4,
    "maxBoundary": 18,
    "cuts": 209,
    "profiles": 755,
    "nonbinaryRejected": 292,
    "maxProfiles": 12,
    "joins": 1423,
    "matched": 511
  },
  {
    "t": 4,
    "n": 147,
    "field": 3,
    "order": "block",
    "d": 50,
    "count": "16106127360",
    "W": 49,
    "bad": 0,
    "w": 4,
    "maxBoundary": 18,
    "cuts": 293,
    "profiles": 1068,
    "nonbinaryRejected": 417,
    "maxProfiles": 12,
    "joins": 2054,
    "matched": 729
  },
  {
    "t": 4,
    "n": 147,
    "field": "Q",
    "order": "block",
    "d": 50,
    "count": "16106127360",
    "W": 49,
    "bad": 0,
    "w": 4,
    "maxBoundary": 18,
    "cuts": 293,
    "profiles": 1068,
    "nonbinaryRejected": 417,
    "maxProfiles": 12,
    "joins": 2054,
    "matched": 729
  }
]

Additional 40 predetermined random proper connected square cubic inventories N9/12 (20 each), 18 YES 22 NO; three field backends GF2/GF3/Q, independent full binary enumeration comparison. 120 checks including10 affine-inconsistent exact NO, 2182 actual cut identities, all exact counts and positive backfills verified. Max measured width2 in this small random stock, no asymptotic claim:
{"checks":120,"cuts":2182,"yes":18,"no":22,"inconsistent":10,"maxw":2}
No raw source, no highgirth claim on finite controls. Rank-safe typed lift of path repeats actual normal profiles and can use cluster per base row, small width transfers conditionally; if additional modes no guarantee. No universal solver/width.

Replay code:
```javascript
function solver(rows,n,T,p){let f=field(p),{z,o,from,add,neg,mul,inv,zero,eq,key}=f,sub=(a,b)=>add(a,neg(b)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),z);function solve(A,d){A=A.map(r=>r.slice());let k=0,piv=[];for(let j=0;j<d;j++){let h=A.findIndex((r,i)=>i>=k&&!zero(r[j]));if(h<0)continue;[A[k],A[h]]=[A[h],A[k]];let u=inv(A[k][j]);A[k]=A[k].map(x=>mul(u,x));for(let i=0;i<A.length;i++)if(i!==k&&!zero(A[i][j])){let c=A[i][j];A[i]=A[i].map((x,t)=>sub(x,mul(c,A[k][t])));}piv.push(j);k++;}if(A.some(r=>r.slice(0,d).every(zero)&&!zero(r[d])))return null;let x=Array(d).fill(z);piv.forEach((j,i)=>x[j]=A[i][d]);let K=[];for(let j=0;j<d;j++)if(!piv.includes(j)){let v=Array(d).fill(z);v[j]=o;piv.forEach((h,i)=>v[h]=neg(A[i][j]));K.push(v);}return {x,K,rank:k};}
let raw=solve(rows.map(r=>Array.from({length:n+1},(_,i)=>i===n?o:r.includes(i)?o:z)),n),d=raw.K.length,N=Array.from({length:n},(_,i)=>raw.K.map(v=>v[i])),deg=Array(n).fill(0);for(let r of rows)for(let i of r)deg[i]++;let st={w:0,maxBoundary:0,cuts:0,profiles:0,nonbinaryRejected:0,maxProfiles:0,joins:0,matched:0};function rank(ids){return solve(ids.map(i=>N[i].concat([z])),d).rank;}function build(t){let L=null,R=null,counts;if(t.leaf!==undefined){counts=Array(n).fill(0);for(let i of rows[t.leaf])counts[i]++;}else{L=build(t.L);R=build(t.R);counts=L.counts.map((a,i)=>a+R.counts[i]);}let B=[],U=[],V=[];for(let i=0;i<n;i++){if(counts[i]>0)U.push(i);if(counts[i]<deg[i])V.push(i);if(counts[i]>0&&counts[i]<deg[i])B.push(i);}let w=rank(B),lambda=rank(U)+rank(V)-d;if(w!==lambda)throw Error("cut identity");st.w=Math.max(st.w,w);st.maxBoundary=Math.max(st.maxBoundary,B.length);st.cuts++;let basis=[];for(let i of B)if(rank(basis.concat(i))>basis.length)basis.push(i);if(basis.length!==w)throw Error("basis");let prof=new Map();for(let a=0;a<2**w;a++){let E=basis.map((i,j)=>N[i].concat([sub(from(a>>j&1),raw.x[i])])),s=solve(E,d);if(!s)throw Error("basis impossible");let vals=B.map(i=>add(raw.x[i],dot(N[i],s.x)));if(!vals.every(x=>eq(x,z)||eq(x,o))){st.nonbinaryRejected++;continue;}let v=vals.map(x=>+eq(x,o)),k=v.join("");prof.set(k,{v,c:0n});}st.profiles+=prof.size;st.maxProfiles=Math.max(st.maxProfiles,prof.size);
if(t.leaf!==undefined){let row=rows[t.leaf];for(let j=0;j<3;j++){let v=B.map(i=>+(i===row[j])),k=v.join("");if(prof.has(k)){let u=prof.get(k);u.c++;if(u.leafMode===undefined)u.leafMode=j;}}}else{let lidx=new Map(L.B.map((i,j)=>[i,j])),ridx=new Map(R.B.map((i,j)=>[i,j])),shared=L.B.filter(i=>ridx.has(i));for(let a of L.prof.values())if(a.c)for(let b of R.prof.values())if(b.c){st.joins++;if(shared.some(i=>a.v[lidx.get(i)]!==b.v[ridx.get(i)]))continue;let v=B.map(i=>lidx.has(i)?a.v[lidx.get(i)]:b.v[ridx.get(i)]);if(v.some(x=>x===undefined))throw Error("parent profile");let k=v.join("");if(!prof.has(k))continue;let u=prof.get(k);u.c+=a.c*b.c;if(u.childKeys===undefined)u.childKeys=[a.v.join(""),b.v.join("")];st.matched++;}}return {counts,B,prof,L,R,leaf:t.leaf};}let result=build(T),bits=Array(n).fill(-1),count=result.prof.get("").c;function back(r,k){let a=r.prof.get(k);if(!a||!a.c)throw Error("back");if(r.leaf!==undefined){rows[r.leaf].forEach((i,j)=>{let b=+(j===a.leafMode);if(bits[i]!==-1&&bits[i]!==b)throw Error("conflict");bits[i]=b;});}else{back(r.L,a.childKeys[0]);back(r.R,a.childKeys[1]);}}let W=null,bad=null;if(count){back(result,"");if(bits.some(b=>b<0))throw Error("unfilled");W=bits.reduce((a,b)=>a+b,0);bad=rows.filter(r=>r.reduce((s,i)=>s+bits[i],0)!==1).length;if(bad)throw Error("physical");}return {d,count:count.toString(),W,bad,...st};}
```

Min-cost variant exact scope, added explicitly: leaf enumerate all8 binary triples regardless field parity, cost 0 if integer onehot, 1 otherwise. For each retained boundary profile store minimum actual bad-row cost among local assignments satisfying all subordinate allowed profiles, or infinity if none. Join compatible profiles by sum costs/min over pairs; backpointer physical bits. Root minimum only among restricted profile words, may exclude arbitrary near words. Exact YES always included; if resulting word has B failed rows, legal trim as prior D≤2B; verify physical word and legal defect. Infinity/positive cost not a statement of unrestricted minimum. At promise exact-vs-gap, exact zero solver sufficient.
