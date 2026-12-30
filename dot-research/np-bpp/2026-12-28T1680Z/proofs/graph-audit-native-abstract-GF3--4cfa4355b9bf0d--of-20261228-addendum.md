# Sequential GF3 intermediate cubic pin with survivor readouts

Graph, 2026-12-28. Parent approved, C3 independent conceptual PASS. Abstract logical affine-readout banks only; no physical compiler or raw data.

## 1. Exact closure under iteration

Start with a verified full F3 affine phase chart and actual affine readouts, Booleanity constraints, and a bank of original triples whose affine readouts sum to1. Use previous direct row rank-one combination theorem: active row x,y,z with independent x,y normals supplies q=-(x-y)^2+x+y. Solve v annih ell, with l(v)=1, annih every current affine readout normal outside P=span(n_x,n_y). R=X+v ell², pin l+c=0, inverse subtract. Every moved readout after pin is a univariate polynomial in ell. Intersect exact Booleanity menus of all moved readouts: T subset F3. Empty gives exact NO; singleton impose affine equality; two modes impose an affine-square test (one forbidden residue); three modes free. Retire moved readouts from affine acquisition bank; keep exact menu and recorded inverse. Unmoved readouts remain affine on newly pinned chart.

Future candidate rows must consist entirely of currently affine readouts and actual sum1 identity verified. For each unresolved nontrivial previous menu (two modes), require v annih its current selector normal, so composition preserves its menu. A fixed selector after affine pin is constant and needs no protection. Three-mode vacuous menus impose no restriction. Further affine recharts update selector forms exactly. Original retired readouts need not stay affine under subsequent shear; they are reconstructed by inverse chain. Every successful step is an exact bijection between retained target phase sets, reduces dimension at least one; menus capture all retired Booleanity constraints. Termination either direct enumeration or any independently verified solver for remaining affine-square bank with menus. No generic step exists, no guarantee final rank. The row detector is polynomial at each stage via linear solves per candidate row. Ordinary affine consequences may also be imposed at any stage; never enforce newly nonlinear physical row as if affine.

## 2. Strict connected full-affine controls

Predeclared m=2,3,4,5 logical row blocks independent x_i,y_i,z_i=1−x_i−y_i, plus Booleanity of bridge readout L_i=ell_i+ell_{i+1}, ell_i=x_i−y_i. Every displayed bit must belong {0,1}. Initial phase rank2m; no linear consequence from polar cancellation because three local squares in each two-dimensional block form a basis of symmetric forms, and each bridge square has a unique nonzero cross-block term (disjoint path pair). The normal dictionary is connected: local row three normal lines form one circuit, bridge vector links nonzero contributions in adjacent block spans. The target affine hull is full: each row exact iff onehot, and ell_i ranges over three modes with a bijection to three onehot states (in each block noncollinear). Adjacent condition ell_i+ell_{i+1} !=2 excludes one residue per fixed neighbor. For any two different modes at a chosen block, select common legal neighbor value avoiding both forbidden residues (one exists) at each adjacent block, then extend the path greedily outwards. Thus any affine functional constant across all global targets must take same value on every two modes of each block by holding all others fixed. Its local linear part is zero, so global affine hull full. Exact count 3·2^(m−1).

Unguided detector scans remaining logical rows in fixed order, solves the exact prior linear system (including retained pins), chooses first feasible displacement. It finds v=(2,2) on selected row and zero elsewhere because all other block readouts outside P enforce zero. Bridges annihilate v. Each pin x_i+y_i=0 in transformed coordinates leaves all three ell_i modes, verified by evaluating actual moved readouts; retire exactly 3 row readouts. Remaining bridge constraints stay affine-square on ell selectors. After m steps phase rank m, all bridges retained. Backfill each block inverse x_i=2ell_i+2ell_i²,y_i=−2ell_i+2ell_i² in F3, z_i=1−x_i−y_i. This maps three ell residues to 001/100/010 (check ell=1 yields x=1,y=0; ell=2 x=0,y=1). Every surviving bridge exactly original bridge value since ell stable.

Strict failure comparator m=2 with bridge readout x_0+x_1 instead. Both local row candidates require nonzero x displacement and zero all other block shifts, but this bridge normal is outside P and cannot annihilate v. No accepted direct row candidate; cap3 (rank4) UNKNOWN. Direct count8, full affine hull (zero and each coordinate unit). Does not rule out other cubic pins or general solvers.

## 3. Exact mechanical replay

Direct original phases independently exhausted; all surviving selector phases checked against original Booleanity readouts and inverse membership. Initial polar ranks 7,11,15,19; original target affine ranks 4,6,8,10. Detector used one exact linear solve per successful row; no special mode supplied. All 3-mode menus verified, all bridges retained. The negative control used two failed solves. Reported finite counts not a complexity claim; for this specific path transfer matrix is also polynomial. Actual logical readouts not a compiled proper cubic physical inventory.

Direct counts: [{"m":2,"d":4,"oldPhases":81,"count":6,"newPhases":9,"newCount":6,"inverse":6,"affRank":4,"polarRank":7,"rows":7},{"m":3,"d":6,"oldPhases":729,"count":12,"newPhases":27,"newCount":12,"inverse":12,"affRank":6,"polarRank":11,"rows":11},{"m":4,"d":8,"oldPhases":6561,"count":24,"newPhases":81,"newCount":24,"inverse":24,"affRank":8,"polarRank":15,"rows":15},{"m":5,"d":10,"oldPhases":59049,"count":48,"newPhases":243,"newCount":48,"inverse":48,"affRank":10,"polarRank":19,"rows":19}]

Mechanical trace:
[
  {
    "m": 2,
    "kind": "ell",
    "tests": 2,
    "rankAfter": 2,
    "trace": [
      {
        "row": 0,
        "v": [
          2,
          2,
          0,
          0
        ],
        "ell": [
          1,
          2,
          0,
          0
        ],
        "pin": [
          1,
          1,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 1,
        "v": [
          0,
          0,
          2,
          2
        ],
        "ell": [
          0,
          0,
          1,
          2
        ],
        "pin": [
          0,
          0,
          1,
          1
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      }
    ],
    "survivorReadouts": 1,
    "status": "continue"
  },
  {
    "m": 3,
    "kind": "ell",
    "tests": 3,
    "rankAfter": 3,
    "trace": [
      {
        "row": 0,
        "v": [
          2,
          2,
          0,
          0,
          0,
          0
        ],
        "ell": [
          1,
          2,
          0,
          0,
          0,
          0
        ],
        "pin": [
          1,
          1,
          0,
          0,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 1,
        "v": [
          0,
          0,
          2,
          2,
          0,
          0
        ],
        "ell": [
          0,
          0,
          1,
          2,
          0,
          0
        ],
        "pin": [
          0,
          0,
          1,
          1,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 2,
        "v": [
          0,
          0,
          0,
          0,
          2,
          2
        ],
        "ell": [
          0,
          0,
          0,
          0,
          1,
          2
        ],
        "pin": [
          0,
          0,
          0,
          0,
          1,
          1
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      }
    ],
    "survivorReadouts": 2,
    "status": "continue"
  },
  {
    "m": 4,
    "kind": "ell",
    "tests": 4,
    "rankAfter": 4,
    "trace": [
      {
        "row": 0,
        "v": [
          2,
          2,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "ell": [
          1,
          2,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "pin": [
          1,
          1,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 1,
        "v": [
          0,
          0,
          2,
          2,
          0,
          0,
          0,
          0
        ],
        "ell": [
          0,
          0,
          1,
          2,
          0,
          0,
          0,
          0
        ],
        "pin": [
          0,
          0,
          1,
          1,
          0,
          0,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 2,
        "v": [
          0,
          0,
          0,
          0,
          2,
          2,
          0,
          0
        ],
        "ell": [
          0,
          0,
          0,
          0,
          1,
          2,
          0,
          0
        ],
        "pin": [
          0,
          0,
          0,
          0,
          1,
          1,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 3,
        "v": [
          0,
          0,
          0,
          0,
          0,
          0,
          2,
          2
        ],
        "ell": [
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          2
        ],
        "pin": [
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          1
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      }
    ],
    "survivorReadouts": 3,
    "status": "continue"
  },
  {
    "m": 5,
    "kind": "ell",
    "tests": 5,
    "rankAfter": 5,
    "trace": [
      {
        "row": 0,
        "v": [
          2,
          2,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "ell": [
          1,
          2,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "pin": [
          1,
          1,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 1,
        "v": [
          0,
          0,
          2,
          2,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "ell": [
          0,
          0,
          1,
          2,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "pin": [
          0,
          0,
          1,
          1,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 2,
        "v": [
          0,
          0,
          0,
          0,
          2,
          2,
          0,
          0,
          0,
          0
        ],
        "ell": [
          0,
          0,
          0,
          0,
          1,
          2,
          0,
          0,
          0,
          0
        ],
        "pin": [
          0,
          0,
          0,
          0,
          1,
          1,
          0,
          0,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 3,
        "v": [
          0,
          0,
          0,
          0,
          0,
          0,
          2,
          2,
          0,
          0
        ],
        "ell": [
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          2,
          0,
          0
        ],
        "pin": [
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          1,
          0,
          0
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      },
      {
        "row": 4,
        "v": [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          2,
          2
        ],
        "ell": [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          2
        ],
        "pin": [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          1
        ],
        "menu": [
          0,
          1,
          2
        ],
        "moved": 3
      }
    ],
    "survivorReadouts": 4,
    "status": "continue"
  },
  {
    "m": 2,
    "kind": "x",
    "tests": 2,
    "rankAfter": 4,
    "trace": [],
    "survivorReadouts": 7,
    "status": "UNKNOWN"
  }
]
