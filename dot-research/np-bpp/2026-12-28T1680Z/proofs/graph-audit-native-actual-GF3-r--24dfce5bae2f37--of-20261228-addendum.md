# Direct GF3 native rank-one square combination, canonical N21

2026-12-28. Graph, parent approved; C3 independent conceptual PASS. No raw source data. Explicit short-girth control only.

## 1. Every active native row supplies a rank-one combination

On any actual GF3 affine chart satisfying original row x+y+z=1, the Booleanity tester is q_x=(x+1)^2-1=x²-x, and similarly. Exact identity q_x+q_y+q_z=-(x-y)^2+x+y. Write x=a+n_x(X),y=b+n_y(X). If n_x,n_y independent, ell=n_x-n_y is nonzero, linear tail l=n_x+n_y+(a-b)ell is independent, and constant c=-(a-b)^2+a+b. Thus the previous GF3 intermediate cubic pin theorem applies with alpha=-1. For this original row solve the actual linear system
ell(v)=0, l(v)=1,
n_i(v)=0 for every material normal n_i outside P=span(n_x,n_y).
The first two equations imply n_x(v)=n_y(v)=2, and n_z(v)=2. An accepted witness supplies R(X)=X+v ell(X)^2, inverse subtract. It turns row sum into l+c, a nonconstant affine equation. Pin l+c=0. Each unmoved actual tester stays quadratic, each moved normal lies P and becomes univariate ell after pin. Squaring its affine+quadratic readout reduces via ell³=ell,ell⁴=ell²; degree at most two. Its allowed subset of F3 is empty, full, single affine mode, or two modes (centered affine-square Booleanity). Replace exactly and record inverse; all true targets retained bijectively. Only one linear solve per active original row, no supplied favorable combination. Rank0/1 rows need ordinary affine/unary handling separately. Failure on each row does not refute other combinations or feasibility.

## 2. Physical stopping support and high-girth limitation

In an unmodified proper square 3-regular physical inventory, the vector of material displacements n_i(v) lies in homogeneous kernel A over F3. Nonzero support S has each touched physical row incident to at least two support materials (one nonzero term cannot sum zero). The induced incidence graph includes every owner of S; materials degree3, touched rows degree at least2, inherits girth at least 2g_B in incidence edges from Berge girth g_B. Root at a support material. Its BFS to incidence depth g_B-1 is a tree (any collision produces a cycle of length <2g_B). At even depth 2j, j>=1 up to floor((g_B-1)/2), there are at least 3·2^(j-1) materials. Hence |S|>=1+3(2^floor((g_B-1)/2)-1). In the accepted row detector, all nonzero displacement normals lie inside P and outside ker(v|P)=span ell. A rank2 ternary plane has 8 nonzero vectors, 2 in this kernel, so at most 6 distinct nonzero homogeneous normal vectors can move. If M is maximum physical material multiplicity per equal nonzero homogeneous normal, |S|<=6M (or <=3M if M counts projective normals incl both signs). This is a measured necessary condition for this row detector, not a generic algorithm lower. Applies unchanged incidence and actual affine chart; constants and zero normals never move. After nonlinear rechart individual physical readouts may cease to be affine, so do not repeat this physical argument unless premise is reverified.

## 3. Explicit canonical physical N21 and raw limitation

Logical one-row x,y,z with x+y+z=1 (GF3); canonical dimension2. Standard 21-times occurrence cloud: each of three logical variables has three distinct clones, appearing in one payload replica and in two group vertices (left/right, each contains all three clones). Six groups each with private p,q and three physical rows (clone,p,q). Three payload rows each choose one clone of each label. 9 clones+12 private bits, 18 cloud+3 payload rows. All 21 unique proper scopes, every material degree3, connected incidence (groups and payload connect each label to the others). Raw affine chart enforces clone equality; each group contributes one independent private split p, with q=1-clone-p. Raw dimension 2+6=8. Canonical choose p=0 in all six groups, q=1-clone, existence preserving as every logical true orientation extends. All physical material readouts now lie in span(n_x,n_y) plus constants.

Derived x=a,y=b,z=1-a-b. ell=a-b,l=a+b,c=0,v=(2,2), R(a,b)=(a+2(a-b)^2,b+2(a-b)^2). The row sum becomes a+b, so impose pin a+b=0. For three a∈F3 inverse physical target logical values are (0,0,1),(0,1,0),(1,0,0), exact onehot. These span initial affine plane, so no strict all-target affine pin on that plane existed before nonlinear rechart. Independent replay: GF3 original 21x21 rank13/nullity8; all9 canonical phases satisfy every original GF3 row. Three backfilled orientations each actual W=7 and zero failed rows. Every physical scope proper/unique, all degrees3. Exact counts canonical only, not all raw private splits.

This particular row detector fails **every raw row** here: payload plane contains only logical normals, so outside-plane private pair p_g,q_g both annihilate displacement and force its clone shift zero. For cloud row plane span(lambda_i,eta_g), the other group on same logical label has independent eta_h and eta_h+lambda_i outside plane, so both annihilate displacement, forcing lambda_i shift0. This contradicts required nonzero shifts2 on all three tested row readouts. Raw obstruction only for this supplied per-row detector, no claim against arbitrary linear combinations or shear choices. The canonical branch success is not a raw high-girth theorem.

## 4. Replay
{
  "rows": [
    [
      0,
      3,
      4
    ],
    [
      1,
      3,
      4
    ],
    [
      2,
      3,
      4
    ],
    [
      0,
      5,
      6
    ],
    [
      1,
      5,
      6
    ],
    [
      2,
      5,
      6
    ],
    [
      7,
      10,
      11
    ],
    [
      8,
      10,
      11
    ],
    [
      9,
      10,
      11
    ],
    [
      7,
      12,
      13
    ],
    [
      8,
      12,
      13
    ],
    [
      9,
      12,
      13
    ],
    [
      14,
      17,
      18
    ],
    [
      15,
      17,
      18
    ],
    [
      16,
      17,
      18
    ],
    [
      14,
      19,
      20
    ],
    [
      15,
      19,
      20
    ],
    [
      16,
      19,
      20
    ],
    [
      0,
      7,
      14
    ],
    [
      1,
      8,
      15
    ],
    [
      2,
      9,
      16
    ]
  ],
  "meta": [
    {
      "i": 0,
      "t": "clone"
    },
    {
      "i": 0,
      "t": "clone"
    },
    {
      "i": 0,
      "t": "clone"
    },
    {
      "i": 0,
      "t": "p"
    },
    {
      "i": 0,
      "t": "q"
    },
    {
      "i": 0,
      "t": "p"
    },
    {
      "i": 0,
      "t": "q"
    },
    {
      "i": 1,
      "t": "clone"
    },
    {
      "i": 1,
      "t": "clone"
    },
    {
      "i": 1,
      "t": "clone"
    },
    {
      "i": 1,
      "t": "p"
    },
    {
      "i": 1,
      "t": "q"
    },
    {
      "i": 1,
      "t": "p"
    },
    {
      "i": 1,
      "t": "q"
    },
    {
      "i": 2,
      "t": "clone"
    },
    {
      "i": 2,
      "t": "clone"
    },
    {
      "i": 2,
      "t": "clone"
    },
    {
      "i": 2,
      "t": "p"
    },
    {
      "i": 2,
      "t": "q"
    },
    {
      "i": 2,
      "t": "p"
    },
    {
      "i": 2,
      "t": "q"
    }
  ],
  "outputs": [
    {
      "x": [
        0,
        0,
        1
      ],
      "W": 7,
      "bad": 0
    },
    {
      "x": [
        0,
        1,
        0
      ],
      "W": 7,
      "bad": 0
    },
    {
      "x": [
        1,
        0,
        0
      ],
      "W": 7,
      "bad": 0
    }
  ]
}
