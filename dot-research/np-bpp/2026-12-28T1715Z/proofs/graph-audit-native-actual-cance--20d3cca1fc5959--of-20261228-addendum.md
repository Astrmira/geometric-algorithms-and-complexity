# Cancellation-safe exact atom compression by positive support hull and Gram identity

Graph, 2026-12-28. Parent approved. Independent B4 conceptual PASS support-hull and exact conjugate-norm compression. Direct continuation of affine-supported quadratic count atoms. No raw data or generic compressibility/sparsity bound. Synthesized actual proper cubic short-girth gate carriers.

## 1. Exact Gram verification of candidate compressed count expressions

For fixed finite prime p, atom c·1[x∈A]·ω^{q(x)} with actual affine support A and canonical restricted quadratic phase q. Inner product of two atoms over full field profile space = coefficient product with conjugate times exact quadratic Gauss sum over affine intersection A∩B, phase q−r. Extend phases to ambient via canonical support coords, Gaussian restrict, sum exact. Thus for two finite atom expressions f,g compute squared norm Σ_x |f(x)−g(x)|² exactly by summing all pair atom contractions. Nonnegative real rational (actual value may lie in cyclotomic field but nonnegative real); zero iff equality pointwise, no sampled approximation accepted. Intermediate signed/complex terms may cancel; exact arithmetic mandatory. Measured atom bank size polynomial pair cost, no generic cap. This is stronger than syntactic merge of identical atoms; a candidate with different support/phase structure can be verified without enumerating profiles. Does not promise finding minimal atom representation.

GF2 candidate fitting on a **known** affine support A (canonical free coordinates): evaluate f on origin, single edits, two edits. If all sampled values belong {0,C} for a nonzero common C, fit Boolean quadratic q whose 0-value corresponds C (constant, linear and cross coefficients determined by these samples). Candidate g=C·1_A·(1+(-1)^q)/2, two atoms (constant q collapses to one/zero). If no C found, test zero candidate separately. Verify full norm exactly; if nonzero, reject candidate and keep original expression or return UNKNOWN on cap. Critical strict sample false fit: f=1−1[x=111] over 3 binary coords, all ≤2-edit samples equal1, candidate constant1 fits every sample. Exact norm difference=1 from support singleton Gaussian contraction, so rejected. This demonstrates why Gram is necessary. Canonical support phase restricted basis ensures equality checks use entire actual affine profile domain, not selected sample.

## 2. Exact acquisition of affine hull of support using positivity
For actual count expression f≥0 pointwise (verified DP semantics), compute total mass M by exact sum of atoms over full field space. If zero, f identically zero. Else acquire actual positive-profile witness by repeatedly fixing coordinates, selecting branch with positive exact restricted sum (affine constraints added to Gauss), as earlier count backfill. Maintain affine hull A of found actual positive witnesses. Compute mass on A by exact restricted sums. If mass=M, all support lies in A by nonnegativity; since witnessed points span A, it is exact support affine hull. Otherwise some defining affine equation ℓ(x)=c of A violated by a positive-mass profile (union of violations covers outside). Test other residues and choose one positive restricted mass, then coordinate backfill witness outside A. Dimension strictly increases, at most w+1 witnesses for w ambient profile dimension. Polynomial number of exact sums in w,p and measured atom count. No listing of all support profiles. M may be huge integer, exact rational/cyclotomic arithmetic. This positivity proof does not apply to arbitrary signed auxiliary phase functions; scope actual nonnegative counts.

Then fit constant or quadratic indicator on acquired hull A as above, verify full norm. One affine support atom can compress exponentially many sparse Fourier characters, if support compact and magnitude constant. General support hull may be full and candidate fail, UNKNOWN on cap. No generic support sparsity or affine true support.

## 3. Mechanical actual AND/XOR accumulator

Earlier actual carrier: compute z=Σ_{i=1}^m x_i y_i mod2 via positive exact-one AND selector gadgets (7 logical rows) and XOR selector gadgets (9), plus force triangle per shore and free complement rows for shared ports. Standard 21-times raw cubic cloud. Actual true-safe pin F=0 (one clone forces all aliases by raw affine equality). Arrange compute block1=AND1; block i≥2 =AND_i+XOR_i (previous partial parity, new product, outgoing partial). Logical group rows assigned per occurrence to relevant block. Accumulate each block from initial force cluster. At each completed stage boundary only prior input ports and current partial parity (F constants); local deterministic exact logical gates imply count function constant scale times indicator partial=Σ_{j≤i}x_jy_j, with all prior port assignments free. Constant-size physical cluster functions obtained mechanically by actual binary profile DP on their supplied internal row trees (cap14 on local field profile rank in replay, passed), then converted to singleton support atoms. Compute accumulator product via exact affine-fiber quadratic Gaussian atom joins. After each join/cluster, attempt ≤2-atom candidate fit on full boundary affine profile (F0 already pinned), exact Gram verification. No hidden polynomial formula supplied to compression; only tree/block order supplied. Free side complement accumulators constant (may retain syntactically two atoms if already small). Global raw profile remains full actual affine chart with actual F pin.

Measured exact replay m1–4, raw actual physical counts and backfill. All compression attempts succeeded by exact Gram (not sampled alone); retain max2 atoms on compressed cluster/accumulator nodes, precompression measured max4/8/8/8; within direct local tables use explicit profile DP, not claiming every internal physical leaf node represented by ≤2 atoms. Cap1 would necessarily reject computation accumulator at first pair graph (its nonzero support nonlinear/nonaffine over full x,y,partial, while one nonzero affine-supported phase has affine support); this is mathematical impossibility, not an unreported cap1 runtime trial. Direct atom backfill uses restricted affine-fiber Gaussian count on each join's child expressions, coordinate choose positive, within local table cluster use stored actual onehot backpointers. Verify every original material and row.

[
  {
    "m": 1,
    "n": 336,
    "count": "73786976294838206464",
    "W": 112,
    "w": 4,
    "maxAtoms": 2,
    "maxBefore": 4,
    "products": 14,
    "gram": 36,
    "attempt": 2,
    "success": 2,
    "tableNodes": 666,
    "acc": [
      {
        "acc": [
          "C",
          1
        ],
        "w": 3,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          14
        ],
        "w": 1,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          15
        ],
        "w": 2,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          16
        ],
        "w": 3,
        "atoms": 2
      }
    ],
    "backfill": 15
  },
  {
    "m": 2,
    "n": 714,
    "count": "1393796574908163946345982392040522594123776",
    "W": 238,
    "w": 5,
    "maxAtoms": 2,
    "maxBefore": 8,
    "products": 24,
    "gram": 106,
    "attempt": 4,
    "success": 4,
    "tableNodes": 1419,
    "acc": [
      {
        "acc": [
          "C",
          1
        ],
        "w": 3,
        "atoms": 2
      },
      {
        "acc": [
          "C",
          2
        ],
        "w": 5,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          30
        ],
        "w": 1,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          31
        ],
        "w": 2,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          32
        ],
        "w": 3,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          33
        ],
        "w": 4,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          34
        ],
        "w": 5,
        "atoms": 2
      }
    ],
    "backfill": 35
  },
  {
    "m": 3,
    "n": 1092,
    "count": "26328072917139296674479506920917608079723773850137277813577744384",
    "W": 364,
    "w": 7,
    "maxAtoms": 2,
    "maxBefore": 8,
    "products": 34,
    "gram": 176,
    "attempt": 6,
    "success": 6,
    "tableNodes": 2172,
    "acc": [
      {
        "acc": [
          "C",
          1
        ],
        "w": 3,
        "atoms": 2
      },
      {
        "acc": [
          "C",
          2
        ],
        "w": 5,
        "atoms": 2
      },
      {
        "acc": [
          "C",
          3
        ],
        "w": 7,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          46
        ],
        "w": 1,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          47
        ],
        "w": 2,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          48
        ],
        "w": 3,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          49
        ],
        "w": 4,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          50
        ],
        "w": 5,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          51
        ],
        "w": 6,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          52
        ],
        "w": 7,
        "atoms": 2
      }
    ],
    "backfill": 61
  },
  {
    "m": 4,
    "n": 1470,
    "count": "497323236409786642155382248146820840100456150797347717440463976893159497012533375533056",
    "W": 490,
    "w": 9,
    "maxAtoms": 2,
    "maxBefore": 8,
    "products": 44,
    "gram": 246,
    "attempt": 8,
    "success": 8,
    "tableNodes": 2925,
    "acc": [
      {
        "acc": [
          "C",
          1
        ],
        "w": 3,
        "atoms": 2
      },
      {
        "acc": [
          "C",
          2
        ],
        "w": 5,
        "atoms": 2
      },
      {
        "acc": [
          "C",
          3
        ],
        "w": 7,
        "atoms": 2
      },
      {
        "acc": [
          "C",
          4
        ],
        "w": 9,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          62
        ],
        "w": 1,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          63
        ],
        "w": 2,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          64
        ],
        "w": 3,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          65
        ],
        "w": 4,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          66
        ],
        "w": 5,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          67
        ],
        "w": 6,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          68
        ],
        "w": 7,
        "atoms": 2
      },
      {
        "acc": [
          "F",
          69
        ],
        "w": 8,
        "atoms": 1
      },
      {
        "acc": [
          "F",
          70
        ],
        "w": 9,
        "atoms": 2
      }
    ],
    "backfill": 93
  }
]
N336/714/1092/1470, exact raw count 2^{2m+4R} from earlier gate formula, all actual W112/238/364/490. Pair products14/24/34/44; exact Gram contractions36/106/176/246; attempts/successes2/4/6/8; computation accumulator boundary widths3,5,7,9 grow, each atom count2; backfill15/35/61/93 mode decisions. No generic automatic cluster partition or compactness, not arbitrary original highgirth.

## 4. Strict hidden affine support: duplicated AND then XOR
For each block i two independent 7-row AND gadgets take same inputs x_i,y_i and outputs w_i,w'_i; 9-row XOR gate produces z_i=w_i XOR w'_i. True each deterministic, z_i=0 for every input. Independent input pairs, shared port labels x_i,y_i,z_i between computation shore and free complement shore, force triangle per shore sharing F0. R_C=23m+3,R_F=3m+3,total R=26m+6,N=21R. All logical scopes proper distinct, actual proper cubic occurrence-cloud connected as earlier.

Raw GF2 port projection after F0 is FULL on 3m ports, not already affine pin z0: in an AND selector gadget the mod2 equations impose s00+s01+s10+s11=1, x=s10+s11,y=s01+s11; selector output w=s11 arbitrary GF2 given x,y (set s10=x+w,s01=y+w,s00=1+x+y+w). Two duplicate w,w' independent in raw affine chart despite same inputs. XOR raw output z=w+w', so any z possible independently. Full raw boundary unpinned rank3m+1 includes F coordinate (actual replay measured equality; only F and port aliases cross cut). On actual binary exact mode, both w=w'=xy, hence z0. All gates uniquely extended for each x,y, free complements unique, force unique. Per-shore group private choices each exact logical assignment 2^{4R_side}, as previous per-occurrence cluster proof.

Thus computation boundary count f=C·1[F=0,z_1=...=z_m=0] with C=2^{4R_C}. Full raw target count2^{2m+4R} (all 2m input choices). Linear Fourier support2^{m+1} unpinned but one affine-supported constant atom; support hull codim m+1, not initial affine projection. This hidden target pin is exposed by support mass witness acquisition.

Actual predeclared m1–3 root replay: complete sparse Fourier physical count DP (independent proof of shore f), then mechanical support hull from exact restricted Fourier/Gauss sums, no supplied z mask. Find first positive profile, recursively violate one defining hull equation with positive mass, independent witnesses, terminate exact mass equality. Constant candidate C sampled on witness, verify exact full norm via Fourier Parseval sum f² (equivalent pair Gaussian Gram), 0 on all. This is root compression proof; no claim whole-tree original atom engine needed/ran here. All actual counts and backpointer legal words exact:
[
  {
    "m": 1,
    "N": 672,
    "R": 32,
    "rootW": 4,
    "Lsupport": 4,
    "Rsupport": 2,
    "hull": {
      "dim": 2,
      "witnesses": 3,
      "constant": "20282409603651670423947251286016",
      "gram": "0",
      "equations": 2
    },
    "trueProfiles": 4,
    "count": "1361129467683753853853498429727072845824",
    "expected": "1361129467683753853853498429727072845824",
    "W": 224,
    "bad": 0
  },
  {
    "m": 2,
    "N": 1218,
    "R": 58,
    "rootW": 7,
    "Lsupport": 8,
    "Rsupport": 2,
    "hull": {
      "dim": 4,
      "witnesses": 5,
      "constant": "100433627766186892221372630771322662657637687111424552206336",
      "gram": "0",
      "equations": 3
    },
    "trueProfiles": 16,
    "count": "110427941548649020598956093796432407239217743554726184882600387580788736",
    "expected": "110427941548649020598956093796432407239217743554726184882600387580788736",
    "W": 406,
    "bad": 0
  },
  {
    "m": 3,
    "N": 1764,
    "R": 84,
    "rootW": 10,
    "Lsupport": 16,
    "Rsupport": 2,
    "hull": {
      "dim": 6,
      "witnesses": 7,
      "constant": "497323236409786642155382248146820840100456150797347717440463976893159497012533375533056",
      "gram": "0",
      "equations": 4
    },
    "trueProfiles": 64,
    "count": "8958978968711216842229769122273777112486581988938598139599956403855167484720643781523509973086428463104",
    "expected": "8958978968711216842229769122273777112486581988938598139599956403855167484720643781523509973086428463104",
    "W": 588,
    "bad": 0
  }
]
N672/1218/1764, raw root boundary rank4/7/10, left sparse support4/8/16, support hull dim2/4/6 from3/5/7 positive witnesses, equations2/3/4, exact norm0, true profiles4/16/64. Physical W224/406/588 and no failed rows. Count formula independently verified. This hidden mask family complements full-affine nonlinear quadratic graph case; doesn't imply generic support hull small.

## 5. Scope
All exact compression verified by nonnegative squared norm, not sample fit or approximate coefficient cancellation. Actual count positivity needed for support hull; arbitrary signed intermediate auxiliary phase functions cannot use positive mass witness logic without proof. Atom joins and backfill exact prior theorem with measured caps. No universal low atom count, degree, width, support hull rank, or NP containment.

Independent B4 conceptual PASS exact positive support hull, pointwise nonnegative conjugate norm, hidden duplicate-gate pins. Parent approved full chain and strict mask; cap1 impossibility is mathematical, not measured runtime.
