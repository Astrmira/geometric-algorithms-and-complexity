# Full raw GF3 exact row-selector scheduling and terminal signed orientation factorization

Graph, 2026-12-28. Parent approved, B4 independent conceptual PASS. Explicit connected proper short-girth physical carriers, no raw source data. This is a conditional exact algorithm with measured acquired rank, not universal quasipolynomial classification.

## 1. Pure homogeneous acquisition

Let A be the actual 0/1 incidence matrix, ternary affine phase Ay=1, and K_0=ker_F3 A. Check affine consistency first. True exact targets are the binary y satisfying these equations; because row size3, binary sum mod3=1 iff integer sum1. Maintain selected original row set J, and
K_J={v∈ker A: v_i=0 for each physical material in selected rows}.
This is computed by Gaussian elimination, independently of all branch values. For a row (x,y,z) let n_x,n_y,n_z be its actual coordinate functionals restricted to K_J. Their sum is0, so rank<=2.

Select any rank2 row: mark FRESH, intersect K_J with all three coordinates zero (rank drop2). Or select any rank1 row whose three normals are identical nonzero: mark CHEAP, intersect with all coordinates zero (rank drop1). Both moves use actual rows and exact Gaussian ranks, no hidden labels. Repeat greedy in a fixed order (cheap-first is optional), until no qualifying row. Record schedule. Let r=#fresh, c=#cheap, d_final=remaining dimension. Initially d=2r+c+d_final. This is an acquisition of a nonlinear coordinate system on the selected-row-exact set, not a claim all instances have small r.

## 2. Every branch is exact and feasible until terminal check

Start from phase Ay=1, for each schedule row process its affine image in current affine slice. Homogeneous direction of that slice is exactly K_J, irrespective of prior branch values. Rank2 means row affine projection is whole plane x+y+z=1. All three onehot modes feasible in this slice. Branch by difference x−y∈F3 (0→001,1→100,2→010), fix all three physical bits to associated mode, solve affine equalities. Every branch produces nonempty affine slice. Rank1 uniform normals means image is an affine line with direction (1,1,1). Difference x−y is already constant, determines unique onehot mode. Because sum1 holds, this unique mode lies on the affine image line (the line of fixed difference inside sum1 plane); impose it without branching. Thus selected-row exact set partitions into 3^r nonempty distinct affine slices of original Ay=1 with selected physical material coordinates fixed. No extraneous pins or virtual selectors are introduced.

This is also an explicit nonlinear quotient: if a row shift direction v has all three displacements t≠0, its row scalar q=−(x−y)^2+x+y vanishes iff it is onehot, since triple of sum1 has pattern (m,m,m+1). On each coset of v, q changes linearly with slope2t. Use transversal l=x+y linear part and solve unique displacement z=−q(Y)/(2t). The only new free selector is x−y, while rank-one uniform case has it predetermined. Iterated quotient is exactly the homogeneous schedule and affine slices just proved. No need to keep intermediate degree2 or eliminate every material individually. This supplies a constructive extension beyond the earlier cubic-pin rule that required all outside-plane normals annihilated.

## 3. Terminal independent signed classes

At termination a row's normals are either all zero or (0,n,−n) in some order with n≠0: rank2 is excluded; a rank1 triple of nonzero scalar coefficients over F3 summing to0 has all three equal, excluded by cheap rule; exactly one nonzero is impossible. Associate each nonzero physical material normal to its projective line L and choose normalized representative n_L. Then normals in L have signs ε_i∈{1,−1}. Every active row touches exactly two materials of a single class with opposite signs, third normal zero.

For any class L form the vector h_L on actual materials: ε_i on its class and 0 elsewhere. Each original row has zero sum on h_L; selected coordinates have zero normals, hence h_L vanishes there. Consequently h_L lies in the **exact raw residual kernel K_J**. Also define class graph with material IDs as vertices and edge per active original row. If a class had multiple connected components, restricting h_L to one component would still sum zero in every original row and vanish selected coordinates, so lies K_J. This contradicts equal projective coordinates across components, since every vector in K_J has entries proportional by ε_i within the class. Hence each class graph connected (and bipartite by opposite signs); classes have disjoint supports. Vectors h_L linearly independent. Conversely every v∈K_J has coordinate v_i=ε_i n_L(v) on class L and zero on zero-normal materials, hence their span equals K_J. Thus d_final=#classes, exact structural identity. This argument crucially uses raw affine kernel plus actual fixed coordinate constraints, not arbitrary extra virtual equations.

For each terminal affine branch choose any Gaussian base solution y0. All residual possible y=y0+Σ_L t_L h_L, with independent ternary t_L. Check every zero-normal row directly. For each class check all three t modes on all actual rows incident to class (each such row has other bit fixed). A mode accepted iff all actual row bits binary and integer count1. Every physical material appears in some row; row checks cover every material. Each mode count m_L∈{0,1,2,3}. Branch target count is 0 if constant row invalid, else product ∏m_L. If positive, any choice of qualifying t_L gives an exact physical target; verify actual rows and W=N/3. Distinct selector branches disjoint, so sum counts. Exact total time 3^r poly(N); no generic small r assumption; integer counts have O(N) bits. Cheap steps and terminal orientation factorization avoid additional branching. In high-girth proper cubic inventory, terminal class graph cubic bipartite and simple if Berge girth>=3, and each class costs Moore-size materials; but this does not bound r from above.

## 4. Actual raw connected replay, including all private modes

Use same 21-times occurrence-cloud construction as earlier Graph canonical notes, but **do not pin private coordinates**. For d occurrences of a logical variable create d triples of clones, left group(j,0),(j,1),(j,2), right group(j,0),(j+1,1),(j+1,2); each group two private bits and three cloud rows; payload replicas one clone per occurrence. N=21R for R logical rows, all rows/materials proper cubic connected for displayed connected logical source. Raw GF3 affine kernel: clones equal within each label, one unconstrained private split per group; raw dimension logical affine rank+6R. For each logical true target, exactly R satisfied selected occurrences (one per logical row), so 2R groups associated selected labels force both private bits0; remaining 4R groups independently have two binary orientations. Thus exact raw target count (logical count)*2^{4R}. All raw private modes included, not canonical.
Logical controls:
R1 row(a,b,c), count3, logical dimension2.
R2 rows(a,b,c),(a,d,e), count5 (a1 one mode, a0 four modes), logical dimension3.
R3 rows(a,b,c),(a,d,e),(b,d,f), count4 (a,b,d at most one selected), logical dimension3.

| N | raw d | physical row order | fresh r | cheap | terminal components | branch count | good branches | raw exact count | W |
|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|
|21|8|payload first|1|0|6|3|3|48|7|
|21|8|cloud first|2|0|4|9|8|48|7|
|42|15|payload first|2|0|11|9|8|1280|14|
|42|15|cloud first|3|0|9|27|22|1280|14|
|63|21|payload first|2|0|17|9|7|16384|21|
|63|21|cloud first|3|0|15|27|20|16384|21|

Independent exact counts computed from explicit logical formulas above; schedule implementation verifies every branch remains affine feasible, every terminal class signed indicator sums zero on all original rows and vanishes selected coordinates, #classes=remaining rank, and all branch menu checks. Actual witnesses individually verified. Every terminal component in these short-girth controls has two materials, consistent with cloud private twins. Order sensitivity real: same raw chart yields differing fresh counts but identical exact answer/count. No order optimality claimed. Code and trace below.

## Appendix
```javascript

const mod=x=>(x%3+3)%3, dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0)), key=a=>a.join("");
function solve(M,d){let A=M.map(r=>r.slice()),piv=[],k=0;for(let j=0;j<d;j++){let p=A.findIndex((r,i)=>i>=k&&r[j]);if(p<0)continue;[A[k],A[p]]=[A[p],A[k]];let a=A[k][j];A[k]=A[k].map(x=>mod(a*x));for(let i=0;i<A.length;i++)if(i!==k){let c=A[i][j];if(c)A[i]=A[i].map((x,t)=>mod(x-c*A[k][t]));}piv.push(j);k++;}if(A.some(r=>r.slice(0,d).every(x=>!x)&&r[d]))return null;let x=Array(d).fill(0);piv.forEach((j,i)=>x[j]=A[i][d]);let free=[];for(let j=0;j<d;j++)if(!piv.includes(j)){let v=Array(d).fill(0);v[j]=1;piv.forEach((l,i)=>v[l]=mod(-A[i][j]));free.push(v);}return {x,K:free,rank:k};}
function comp(logical,payloadFirst){let ids=new Map(),rows=[],pay=[],groups=[],n=0,labels=[];for(let r=0;r<logical.length;r++)for(let j=0;j<3;j++){let v=logical[r][j];if(!ids.has(v))ids.set(v,[]);ids.get(v).push([r,j]);}let clones=new Map();for(let [v,occ] of ids){let d=occ.length,a=occ.map(([r,j])=>[n++,n++,n++]);for(let j=0;j<d;j++)clones.set(occ[j].join(),a[j]);for(let side=0;side<2;side++)for(let j=0;j<d;j++){let p=n++,q=n++;let g=side?[a[j][0],a[(j+1)%d][1],a[(j+1)%d][2]]:a[j];for(let c of g)groups.push([c,p,q]);}}for(let r=0;r<logical.length;r++)for(let k=0;k<3;k++)pay.push([0,1,2].map(j=>clones.get([r,j].join())[k]));rows=payloadFirst?pay.concat(groups):groups.concat(pay);return {rows,n};}
function alg(rows,n){let base=rows.map(r=>Array.from({length:n+1},(_,i)=>i===n?1:+r.includes(i))),orig=solve(base,n);if(!orig) return {no:true};let K=orig.K,steps=[],fixed=new Set(),eq=base.map(r=>r.slice(0,n).concat(0));
function norm(i,K){return K.map(v=>v[i]);}
while(true){let pick=null;for(let j=0;j<rows.length;j++){let row=rows[j],ns=row.map(i=>norm(i,K));let nonzero=ns.filter(v=>v.some(Boolean));if(nonzero.length===0)continue;let rank=solve(ns.map(x=>x.concat(0)),K.length).rank;if(rank===1&&ns.every(v=>key(v)===key(ns[0]))){pick={j,row,kind:"cheap",rank};break;}if(rank===2&&!pick)pick={j,row,kind:"fresh",rank};}if(!pick)break;let old=K.length;steps.push({...pick,old});for(let i of pick.row){fixed.add(i);let r=Array(n+1).fill(0);r[i]=1;eq.push(r);}K=solve(eq,n).K;steps.at(-1).new=K.length;if(old-K.length!==pick.rank)throw Error("rankdrop");}
let ns=Array.from({length:n},(_,i)=>norm(i,K)),classes=new Map();for(let i=0;i<n;i++){let v=ns[i],f=v.find(Boolean);if(!f)continue;let canon=v.map(x=>mod(f*x));let k=key(canon);if(!classes.has(k))classes.set(k,[]);classes.get(k).push([i,f]);}
let owner=new Map(),C=[...classes.values()],vectors=C.map((c,j)=>{let v=Array(n).fill(0);for(let [i,f] of c){v[i]=f;owner.set(i,j);}if(rows.some(r=>mod(r.reduce((s,i)=>s+v[i],0))))throw Error("bad class kernel");if([...fixed].some(i=>v[i]))throw Error("fixed class");return v;});if(C.length!==K.length)throw Error("classes rank");for(let row of rows){let t=row.filter(i=>owner.has(i));if(t.length!==0&&(t.length!==2||owner.get(t[0])!==owner.get(t[1])))throw Error("terminal row");}
let branches=0,total=0n,witness=null,branchesGood=0;function recur(j,M){if(j===steps.length){branches++;let x=solve(M,n).x,counts=Array(C.length).fill(0),choice=Array(C.length).fill(-1);let ownRows=C.map(()=>[]),good=true;for(let row of rows){let i=row.find(i=>owner.has(i));if(i===undefined){if(row.reduce((s,i)=>s+x[i],0)!==1||row.some(i=>x[i]===2))good=false;}else ownRows[owner.get(i)].push(row);}if(!good)return;for(let g=0;g<C.length;g++)for(let t=0;t<3;t++){let v=vectors[g],pass=ownRows[g].every(r=>r.every(i=>mod(x[i]+t*v[i])!==2)&&r.reduce((s,i)=>s+mod(x[i]+t*v[i]),0)===1);if(pass){counts[g]++;if(choice[g]<0)choice[g]=t;}}let c=counts.reduce((a,b)=>a*BigInt(b),1n);total+=c;if(c){branchesGood++;if(!witness){witness=x.map((a,i)=>mod(a+(owner.has(i)?choice[owner.get(i)]*vectors[owner.get(i)][i]:0)));if(rows.some(r=>r.reduce((s,i)=>s+witness[i],0)!==1))throw Error("bad witness");}}return;}
let step=steps[j],s=solve(M,n),r=step.row;let modes=step.kind==="fresh"?[0,1,2]:[mod(s.x[r[0]]-s.x[r[1]])];for(let mode of modes){let b=mode===0?[0,0,1]:mode===1?[1,0,0]:[0,1,0],N=M.slice();for(let k=0;k<3;k++){let a=Array(n+1).fill(0);a[r[k]]=1;a[n]=b[k];N.push(a);}if(!solve(N,n))throw Error("inconsistent scheduled row");recur(j+1,N);}}
recur(0,base);return {d:orig.K.length,fresh:steps.filter(x=>x.kind==="fresh").length,cheap:steps.filter(x=>x.kind==="cheap").length,terminal:K.length,classes:C.map(x=>x.length),branches,branchesGood,total:total.toString(),W:witness?.reduce((a,b)=>a+b,0),steps};}
return {comp,alg,solve};

```

```json
[
  {
    "logical": [
      [
        "a",
        "b",
        "c"
      ]
    ],
    "p": true,
    "n": 21,
    "d": 8,
    "fresh": 1,
    "cheap": 0,
    "terminal": 6,
    "classes": [
      2,
      2,
      2,
      2,
      2,
      2
    ],
    "branches": 3,
    "branchesGood": 3,
    "total": "48",
    "W": 7,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          7,
          14
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 8,
        "new": 6
      }
    ]
  },
  {
    "logical": [
      [
        "a",
        "b",
        "c"
      ]
    ],
    "p": false,
    "n": 21,
    "d": 8,
    "fresh": 2,
    "cheap": 0,
    "terminal": 4,
    "classes": [
      2,
      2,
      2,
      2
    ],
    "branches": 9,
    "branchesGood": 8,
    "total": "48",
    "W": 7,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          3,
          4
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 8,
        "new": 6
      },
      {
        "j": 6,
        "row": [
          7,
          10,
          11
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 6,
        "new": 4
      }
    ]
  },
  {
    "logical": [
      [
        "a",
        "b",
        "c"
      ],
      [
        "a",
        "d",
        "e"
      ]
    ],
    "p": true,
    "n": 42,
    "d": 15,
    "fresh": 2,
    "cheap": 0,
    "terminal": 11,
    "classes": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2
    ],
    "branches": 9,
    "branchesGood": 8,
    "total": "1280",
    "W": 14,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          14,
          21
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 15,
        "new": 13
      },
      {
        "j": 30,
        "row": [
          28,
          31,
          32
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 13,
        "new": 11
      }
    ]
  },
  {
    "logical": [
      [
        "a",
        "b",
        "c"
      ],
      [
        "a",
        "d",
        "e"
      ]
    ],
    "p": false,
    "n": 42,
    "d": 15,
    "fresh": 3,
    "cheap": 0,
    "terminal": 9,
    "classes": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2
    ],
    "branches": 27,
    "branchesGood": 22,
    "total": "1280",
    "W": 14,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          6,
          7
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 15,
        "new": 13
      },
      {
        "j": 12,
        "row": [
          14,
          17,
          18
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 13,
        "new": 11
      },
      {
        "j": 24,
        "row": [
          28,
          31,
          32
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 11,
        "new": 9
      }
    ]
  },
  {
    "logical": [
      [
        "a",
        "b",
        "c"
      ],
      [
        "a",
        "d",
        "e"
      ],
      [
        "b",
        "d",
        "f"
      ]
    ],
    "p": true,
    "n": 63,
    "d": 21,
    "fresh": 2,
    "cheap": 0,
    "terminal": 17,
    "classes": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2
    ],
    "branches": 9,
    "branchesGood": 7,
    "total": "16384",
    "W": 21,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          14,
          28
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 21,
        "new": 19
      },
      {
        "j": 39,
        "row": [
          35,
          41,
          42
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 19,
        "new": 17
      }
    ]
  },
  {
    "logical": [
      [
        "a",
        "b",
        "c"
      ],
      [
        "a",
        "d",
        "e"
      ],
      [
        "b",
        "d",
        "f"
      ]
    ],
    "p": false,
    "n": 63,
    "d": 21,
    "fresh": 3,
    "cheap": 0,
    "terminal": 15,
    "classes": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2
    ],
    "branches": 27,
    "branchesGood": 20,
    "total": "16384",
    "W": 21,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          6,
          7
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 21,
        "new": 19
      },
      {
        "j": 12,
        "row": [
          14,
          20,
          21
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 19,
        "new": 17
      },
      {
        "j": 30,
        "row": [
          35,
          41,
          42
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 17,
        "new": 15
      }
    ]
  }
]
```
