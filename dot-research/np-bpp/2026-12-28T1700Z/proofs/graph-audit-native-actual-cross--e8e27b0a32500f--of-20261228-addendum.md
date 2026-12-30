# Cross-field common actual row modes in rational selector scheduling

Graph, 2026-12-28. Parent approved. Credit earlier project cross-field GF2/GF3/real affine saturation and integer-lattice pins; new integration into field-independent row-selector schedule and exact rational terminal factorization. No raw source data, no generic improvement.

## 1. Safe exact common-mode pruning
Maintain rational raw affine Ay=1 and any fixed finite bank of field versions (e.g. GF2,GF3), all with same actual selected coordinate bits fixed. If any affine chart inconsistent, no true physical binary target in branch. For each actual row, compute its three onehot mode feasibility sets independently in every chart by exact linear tests. Intersect these sets. Any actual true word is an integer bit vector satisfying all these equations, hence its row mode is in every feasibility set. Empty rejects branch. Intersection may include modes with no global true solution; do not claim converse. If singleton, impose its three actual physical bits in every chart, all-target-safe. If rational row already fixed and exact, no new rank; otherwise rank drops at least1 (selected actual coordinates). Recompute until no singleton nonconstant row; branch values exact, no fake physical pins.

Pick any rational rank2 row, image full rational sum1 plane; common mode count k∈{2,3} after unique propagation. Branch only common modes, actual bits fixed, rational rank drops2. A rational rank1 all-nonzero row has ≤1 onehot mode and was already handled by feasibility/unique propagation. At terminal no rational rank2 and no all-nonzero rank1 remains, all rational normals zero or opposite pair. Now exact rational residual signed class theorem applies because chart only raw A plus actual coordinate pins. Test binary modes per independent class by any one coordinate, all original integer row checks. No further field constraint needed for verified true physical word: exact integer row word automatically satisfies them and all actual pins. Counts sum over disjoint chosen mode branches. Every original true target survives unique path; no false elimination or acceptance.

Worst 3^{floor(d_Q/2)} poly as previous rational selector. Strict savings where common k=2 or unique pins reduce real rank; free unique pins may reduce rank2 without branching. Actual cost depends on selected row/branch order, no generic savings. Optional stronger exact integer solvability filter via prior Smith/Hermite method on A plus actual pinned bits and proposed row mode covers all prime-power congruence necessary tests simultaneously, no universal small branch count. This note implements finite field feasibility intersection, not new lattice replay.

## 2. Strict predeclared synthetic scan
Fixed PRNG seed20261228, generate 150 proper connected square cubic inventories for each N=9,12,15 by three random permutation matchings, reject repeated material within row, duplicate row scopes, disconnected incidence; 450 total. Compute raw rational, GF2, GF3 affine charts and every actual row's exact onehot feasibility using Gaussian. Select cases where rational row rank2 (all 3 rational modes feasible) but at least one finite field admits fewer modes. Exactly 12 scanned cases meet predicate; retain first five by predetermined scan order for independent exact truth test. This is a finite selection diagnostic, not population probability or raw instance theorem.

All five have rational d=2, GF2 d=2, GF3 d=2; selected row rational rank2/all3, GF3 rank2/all3, GF2 rank1/unique. Thus common singleton fixes both rational dimensions with zero fresh branches. Independent full enumeration 512,512,512,512,4096 actual binary words finds each unique YES, its row mode exactly the permitted singleton. Since rational rank2 fixing selected row determines entire rational slice, existence of enumerated actual word proves the resulting phase is that exact word. Rational terminal rank0 check accepts; without cross-field test initial rational selector would branch3.

Rows (0-based indices), selected row j and GF2 permitted slot (0/1/2), actual exact word bitmask:
[
  {
    "n": 9,
    "j": 0,
    "allowed": [
      1
    ],
    "valid": [
      416
    ],
    "filter": true,
    "rows": [
      [
        6,
        7,
        3
      ],
      [
        8,
        1,
        4
      ],
      [
        2,
        5,
        0
      ],
      [
        4,
        0,
        7
      ],
      [
        5,
        4,
        2
      ],
      [
        3,
        6,
        8
      ],
      [
        7,
        2,
        6
      ],
      [
        0,
        8,
        1
      ],
      [
        1,
        3,
        5
      ]
    ]
  },
  {
    "n": 9,
    "j": 0,
    "allowed": [
      0
    ],
    "valid": [
      273
    ],
    "filter": true,
    "rows": [
      [
        8,
        5,
        1
      ],
      [
        1,
        3,
        4
      ],
      [
        0,
        7,
        6
      ],
      [
        5,
        2,
        0
      ],
      [
        4,
        1,
        7
      ],
      [
        7,
        0,
        3
      ],
      [
        2,
        8,
        5
      ],
      [
        3,
        6,
        8
      ],
      [
        6,
        4,
        2
      ]
    ]
  },
  {
    "n": 9,
    "j": 2,
    "allowed": [
      1
    ],
    "valid": [
      56
    ],
    "filter": true,
    "rows": [
      [
        4,
        6,
        8
      ],
      [
        8,
        7,
        5
      ],
      [
        2,
        5,
        0
      ],
      [
        6,
        3,
        2
      ],
      [
        1,
        8,
        3
      ],
      [
        7,
        0,
        4
      ],
      [
        0,
        4,
        1
      ],
      [
        3,
        1,
        7
      ],
      [
        5,
        2,
        6
      ]
    ]
  },
  {
    "n": 9,
    "j": 0,
    "allowed": [
      0
    ],
    "valid": [
      176
    ],
    "filter": true,
    "rows": [
      [
        5,
        2,
        3
      ],
      [
        4,
        0,
        6
      ],
      [
        6,
        4,
        1
      ],
      [
        1,
        7,
        8
      ],
      [
        3,
        8,
        4
      ],
      [
        2,
        3,
        7
      ],
      [
        0,
        1,
        5
      ],
      [
        8,
        5,
        0
      ],
      [
        7,
        6,
        2
      ]
    ]
  },
  {
    "n": 12,
    "j": 1,
    "allowed": [
      0
    ],
    "valid": [
      2569
    ],
    "filter": true,
    "rows": [
      [
        1,
        11,
        7
      ],
      [
        0,
        6,
        4
      ],
      [
        5,
        2,
        3
      ],
      [
        3,
        10,
        1
      ],
      [
        8,
        3,
        6
      ],
      [
        9,
        4,
        2
      ],
      [
        11,
        7,
        10
      ],
      [
        6,
        0,
        8
      ],
      [
        4,
        5,
        9
      ],
      [
        7,
        9,
        5
      ],
      [
        10,
        1,
        0
      ],
      [
        2,
        8,
        11
      ]
    ]
  }
]

These are explicitly synthesized low-girth proper cubic controls, all actual material degrees3 by construction, connected by BFS, complete every binary row check. No inference about arbitrary high-girth fixed-gap inputs. Real d_Q≤d_p globally does not prevent local row rank restrictions reversing, as finite controls demonstrate. This method preserves exact physical bit semantics and simply prunes branch choices via multiple necessary affine charts.
