# Exact virtual rank-cover optimum on occurrence clouds and factor-two fresh schedule

Graph, 2026-12-28. Parent approved. Credit NAV prior raw-chart rank-cover lower and blind signature parser in GF2/real. This is a GF3 normal-plane strengthening and strict exact schedule comparison; method obstruction only. All controls explicitly synthesized, no source raw data.

## 1. Compiler cover optimum

Use usual 21-times cubic occurrence cloud on connected logical exact-one rows (each three distinct variables). Over F3 logical affine chart nonempty, logical homogeneous normal space L has rank D; assume every logical variable normal λ_v≠0. Raw cloud chart is logical phase plus independent private split directions η_g one per group, since every group enforces its clone equal and linked group graph enforces all clones of a logical variable equal. Thus raw normal space L ⊕ direct sum of private η_g lines. Each cloud row has rank2 normal plane span(λ_v,η_g); its three normals λ_v,η_g,−λ_v−η_g. Payload rows all in L. Each logical label v with d_v occurrences has 2d_v groups. Virtual rank cover H meets every rank2 row plane nontrivially. H=L works, giving k≤D.

For arbitrary H, let h=dim(H∩L). For each label with λ_v∉H, every one of its 2d_v cloud planes must meet H by an element not in L (otherwise intersection is scalar λ_v, contradiction). Their projections modulo L have nonzero independent private-coordinate vectors, one per distinct group, across all missing labels. Hence dim H≥h+Σ_{missing v}2d_v. Since all logical label normals span L, D≤h+#missing labels≤dim H. Thus exact optimum k_min=D. No acquisition of this comparator required for prior schedule theorem; not a fresh schedule lower bound.

## 2. Typed-lift obstruction, even with extra GF3 kernel

Take any incidence cover preserving these base incidence types, including later switches of edges between the same base material and row types. Repeating any base homogeneous solution on its fibers gives injective map from raw base ker A to lifted ker A'. Dual restriction T maps lifted coordinate normals to base coordinate normals. For any chosen lifted copy of a base rank2 row, its normal plane maps surjectively onto base rank2 plane (its three normals carry the corresponding base types). Lift row normals sum0, so its rank at most2; therefore T restricted to that plane is an isomorphism. If virtual H' hits every rank2 lifted row plane, for each base rank2 row choose any lifted copy and nonzero hit: its image is nonzero in that base plane and in T(H'). Thus T(H') hits all base rank2 planes, dim H'≥dim T(H')≥D. This uses only repeated base directions, not rank-repeat equality over GF3/real or absence of extra lifted modes. Repeated true logical/physical exact word is YES in every typed lift. Where the project's prior connected proper polynomial-sheet high-girth lift theorem applies, choose polynomial sheets in base size; D growing linearly in base size then gives polynomial lower in final N, not polylog. This is a rank-cover parameter obstruction on an explicit YES class, not a lower bound against fresh schedule or all solvers. No claim schedule order or signature parser survives arbitrary lifted extra directions.

## 3. Connected path and strict schedule optimum

Logical rows (a_i,b_i,c_i), i=1..t; bridges (a_i,a_{i+1},d_i), i<t. All variables have nonzero logical normals, independent phase coordinates a_i,b_i; c_i=1−a_i−b_i, d_i=1−a_i−a_{i+1}. Thus D=2t, R=2t−1, physical N=21R, raw rank d=2t+6R. True YES e.g. all a,b zero and all c,d one. By section1, k_min=2t.

Prior raw GF3 fresh/cheap schedule: rank2 selected row costs one fresh selector fixes its 3 bits, dropping rank2; cheap uniform rank1 fixes row deterministically, dropping rank1; terminal rows rank0 or opposite pair, independently solve via signed projective classes. Select all t local payload rows first, each is rank2 on fresh a_i,b_i directions, so costs r=t, fixes all logical variables. Every remaining active normal is a private-pair line, all cloud rows rank≤1 with opposite pair. Terminal exact; r=t.

This order is optimal for the raw base carrier. At terminal every logical normal must be zero. If λ_v remains nonzero, no cloud group of v was selected (a selected cloud row fixes its clone logical value), so unselected group's private η_g remains independent of spans of all earlier fixed coordinate normals (no other row contains these private bits); its cloud row would still rank2, impossible. No CHEAP cloud row: unselected group retains η_g independent, giving rank2 if λ nonzero, or opposite pair if λ zero; selected group all zero.

No CHEAP local payload: if b_i or c_i has been directly fixed (through some earlier cloud or payload selection), its normal is zero. Otherwise neither constrained, and b_i private logical direction does not occur in any earlier fixed coordinate formula except b_i,c_i which are not fixed, so if a_i nonzero it is independent of n_bi; if a_i zero the triple cannot be uniform nonzero. No CHEAP bridge: if d_i fixed, its normal zero. Else no current logical coordinate equation involving d_i has been imposed. Removing bridge index i splits the path into two components; all other logical-fixed-coordinate equations lie entirely on one side (local labels only within block; d_j with j≠i connects adjacent blocks on same side). Residual logical direction decomposes as product of the two sides. Endpoint normals a_i,a_{i+1}, if both nonzero, are independent (different factors), otherwise some zero. Thus impossible uniform nonzero. These arguments also cover when a variable is indirectly fixed (can only make zero normals and not create forbidden dependence).

Therefore every selected step FRESH, each removes at most 2 logical dimensions, terminal must remove all 2t. Hence r_min≥t, attained by local payload-first. Strict factor2 gap between optimal fresh schedule and min virtual cover. Does not claim every schedule attains min.

Blind base order: acquire exact full affine readout signature classes. Logical clone class multiplicity3d_v≥3, private p/q signatures distinct singletons (own η_g, λ_v≠0). Payload rows contain three high-multiplicity classes, cloud one high+two private. Dedup payload class triples. Occurrence counts d_v from multiplicity/3; local rows have at least two occurrence-one labels, bridges only one for t≥2. Thus mechanically order local rows first without hidden labels. This uses NAV's earlier signature parser logic; no claim parser survives additional lift directions.

## 4. Exact physical replay

Predetermined t=1,2,3,4. Number Z_t of logical exact assignments is weighted independent-set path: a-pattern independent, each unselected a allows two b,c choices and selected a one. Z_0=1,Z_1=3,Z_t=2Z_(t-1)+2Z_(t-2). Every logical exact assignment has 4R groups with logical0, each 2 private binary modes; remaining 2R groups have forced0 private bits. Raw exact total Z_t·2^(4R), no canonical private pins. Full GF3 schedule implementation separately computes exact counts, class indicators and actual witnesses, matching formula.

[
  {
    "t": 1,
    "n": 21,
    "R": 1,
    "Z": 3,
    "expected": "48",
    "k": 2,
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
    "t": 2,
    "n": 63,
    "R": 3,
    "Z": 8,
    "expected": "32768",
    "k": 4,
    "d": 22,
    "fresh": 2,
    "cheap": 0,
    "terminal": 18,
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
      2,
      2
    ],
    "branches": 9,
    "branchesGood": 8,
    "total": "32768",
    "W": 21,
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
        "old": 22,
        "new": 20
      },
      {
        "j": 3,
        "row": [
          28,
          42,
          49
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 20,
        "new": 18
      }
    ]
  },
  {
    "t": 3,
    "n": 105,
    "R": 5,
    "Z": 22,
    "expected": "23068672",
    "k": 6,
    "d": 36,
    "fresh": 3,
    "cheap": 0,
    "terminal": 30,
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
    "branchesGood": 22,
    "total": "23068672",
    "W": 35,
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
        "old": 36,
        "new": 34
      },
      {
        "j": 3,
        "row": [
          28,
          49,
          56
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 34,
        "new": 32
      },
      {
        "j": 6,
        "row": [
          63,
          77,
          84
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 32,
        "new": 30
      }
    ]
  },
  {
    "t": 4,
    "n": 147,
    "R": 7,
    "Z": 60,
    "expected": "16106127360",
    "k": 8,
    "d": 50,
    "fresh": 4,
    "cheap": 0,
    "terminal": 42,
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
    "branches": 81,
    "branchesGood": 60,
    "total": "16106127360",
    "W": 49,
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
        "old": 50,
        "new": 48
      },
      {
        "j": 3,
        "row": [
          28,
          49,
          56
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 48,
        "new": 46
      },
      {
        "j": 6,
        "row": [
          63,
          84,
          91
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 46,
        "new": 44
      },
      {
        "j": 9,
        "row": [
          98,
          112,
          119
        ],
        "kind": "fresh",
        "rank": 2,
        "old": 44,
        "new": 42
      }
    ]
  }
]

Results N21/63/105/147, d8/22/36/50, k_min2/4/6/8, r_min1/2/3/4, terminal6/18/30/42 two-material classes; branch count3/9/27/81, surviving branches3/8/22/60, counts48/32768/23068672/16106127360. Witness W7/21/35/49, every actual row exact. Scope complete raw short-girth compiler; typed-lift lower for virtual comparator only. Neither implies any general NP containment.

Independent B4 conceptual FULL PASS: private coordinate rank lower, no-cheap path proof, terminal logical coordinate fix, strict optimal fresh, and typed-lift dual restriction. Scope complete raw base chart and comparator-only lift obstruction.
