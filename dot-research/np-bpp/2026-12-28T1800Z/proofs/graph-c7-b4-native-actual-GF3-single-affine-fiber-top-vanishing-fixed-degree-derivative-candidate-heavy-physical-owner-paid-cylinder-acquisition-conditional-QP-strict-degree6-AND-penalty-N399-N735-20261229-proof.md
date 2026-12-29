# Fixed-degree single-fiber vanishing gives heavy-owner paid affine cylinder acquisition

A different comparator from our all-fiber local virtual selector rank theorem and from the positive-basin sampler. This finds a low-rank affine cylinder on which all but few actual physical rows are **always** literal good, when such a comparator exists. It extends the earlier affine semantic cylinder and degree-two rank-aware branches (C7/B4) to arbitrary fixed-degree explicit native ternary bad-indicator polynomials. C3 independently conceptual FULL PASS of derivative and heavy-row proof. No generic low rank, paid budget, source orientation policy or universal NP result.

## 1. Single affine fiber, top homogeneous restriction

Let V=F3^d, independent native ternary coordinates. Actual original rows have explicit reduced Boolean-valued bad indicator functions p_r:V→F3 (zero good, one bad), degree≤D. The algebraic proof below can use any supplied polynomial bank, but physical conclusion requires true actual indicator semantics on the complete chart. Suppose some hidden affine cylinder C* is defined by a rank≤k linear-normal subspace H⊂V* and consistent affine RHS, with at most P original row indicators nonzero as functions on all of C*. Thus every retained row polynomial is identically0 on that cylinder. This is stronger than existence of a near word or small mean; no basin probability hypothesis is needed for this comparator theorem.

At a current affine chart containing the hidden cylinder, let W=ann H_remaining in its direction coordinates. If a nonzero polynomial p vanishes on the hidden affine fiber, its highest reduced-degree homogeneous component P_D in A=F3[z]/(z_i³) has zero restriction to W. Indeed degree filtration of the reduced ring z_i³=z_i is respected under affine changes and subspace substitution; translation affects only lower components of the highest ordinary polynomial, and reducing exponents≥3 lowers degree. If the true restricted function vanishes, the highest-degree graded image must be zero. This uses only one affine fiber, not all pin assignments. A nonzero constant row indicator cannot vanish on any nonempty comparator cylinder: it is necessarily a paid original owner when encountered.

The truncated graded algebra is invariant under linear substitution by Frobenius; restriction to any linear subspace induces its graded algebra map. Ordinary directional derivations act on A because derivative of z_i³ is0 and product-rule ideal stable. Derivative in a tangent direction w∈W commutes with the restriction map (ordinary chain rule modulo the ideal). In particular, if P_D|W=0 in A, then every tangent derivative has zero graded restriction to W, even when its degree is high. This differs from the all-fiber degree-drop theorem, where arbitrary derivatives preserve a bound on W degree.

## 2. Fixed-degree candidate list hitting hidden normals

Claim: given a nonzero homogeneous reduced top polynomial p∈A of degree D≥1 and cap k, there is a mechanical list of at most 3^{O(D k)} projective linear-form lines, such that for every positive-rank H of rank≤k with p|ann H=0 in the graded algebra, at least one listed line lies in H. The list is computable in 3^{O(Dk)} times polynomial in explicit coefficient encoding/dimension for fixed D. It is a necessary candidate list, not a proof of fit. Construction below recurses in D, not the rank budget.

Degree1: the nonzero linear form itself lies in H.

Degree2: since degree2 reduction creates no discarded monomials, the homogeneous ordinary quadratic p vanishes identically on W. Its symmetric coefficient/polar matrix B has rank≤2k by W-isotropic zero block (odd characteristic). Rank positive because nonzero homogeneous quadratic. Also H∩im B≠0: otherwise ann(W+rad B)=0, giving W+rad B=V, and B|W=0 would imply B=0. If rank>2k, no such comparator; otherwise list every projective line in im B, at most 3^{2k}.

Degree D≥3: derivative map D_p:V→A_{D−1}, w→directional derivative, exact linear map. It is nonzero because p has a nonzero positive-degree reduced monomial, exponents≤2, so a partial derivative of one of its variables leaves a nonzero coefficient; distinct surviving monomials stay distinct. Let K_0=ker D_p.

* If rank D_p≤k, let S=K_0^perp, dim≤k. Choose coordinates with basis directions of K_0 occupying the last variables. Derivatives along those coordinate directions vanish in A; with reduced exponents≤2, this forces every nonzero monomial not to involve those variables, because all positive exponent derivatives are nonzero and distinct. Thus p depends in the graded ring on S alone, and remains a nonzero homogeneous class. If H∩S=0, W projects surjectively onto S coordinates. Pullback along a linear section of that projection would recover the nonzero p on its S-variable domain, contradicting zero restriction to W. So H meets S. Include all projective lines of S.

* Otherwise select a (k+1)-dimensional direction subspace U where D_p is injective by Gaussian rank acquisition. Since codim W≤k, some nonzero w∈U∩W. Enumerate every projective direction w in U, compute its nonzero derivative p_w∈A of degree D−1, and recursively include the candidate list for p_w at the same k. For the tangent w, the derivative restricts to zero on W, so recursive completeness supplies a hidden line. Other branches need not be valid. Depth D−2 or D−1, local fanout ≤3^{k+1}; final image/support line fanout ≤3^{2k}, giving total 3^{O(Dk)} at fixed D. Exact coefficient operations, with optional memoization by reduced top polynomial, not a sampling algorithm.

This construction does not require finding a tangent vector to unknown W; all possible directions in the acquired small subspace U are included. Unlike the all-fiber degree-drop argument, here **only tangent derivatives** are asserted to preserve the hidden condition, and the existential intersection branch is what supplies at least one of them. If no H of the cap exists, candidate lists may be empty or spurious; no acceptance is based on list membership alone.

## 3. Heavy physical row score and paid comparator branching

Maintain current actual affine chart given by previously pinned independent normals and RHS, containing the hidden comparator along a correct branch. Restrict every original physical row indicator exactly, reduce coefficients. Let B be the number of current nonzero restricted literal bad indicators, counting **original actual row IDs** with multiplicities (identical polynomial rows can be grouped with exact multiplicity). If B≤P+ε N for supplied ε>0, any point of the current affine chart has at most B literal bad rows, so a physical witness can be reconstructed. This is safe without knowing which rows comparator pays.

Otherwise at least B−P>εN of current nonzero actual row polynomials vanish identically on the hidden further fiber. For each current nonzero nonconstant row polynomial, acquire the candidate list of its highest part by §2 with current rank budget k_remaining. Constant nonzero contributes an empty list. Every hidden-retained nonzero row provides at least one hidden line. Score a candidate line by number/weight of current original physical owner rows whose list contains it, counting line at most once per owner. Hidden remaining selector has fewer than 3^{k_remaining} projective lines, so some hidden line has score at least εN/3^{k_remaining}. Meanwhile total line-owner incidence at most N·3^{O(Dk_remaining)}. Thus the number of candidates attaining this heavy threshold is at most 3^{O(Dk_remaining+k_remaining)}/ε. Branch each heavy line and each of its three possible RHS values. Along a valid comparator branch at least one such line belongs to hidden H; choose its comparator RHS, perform exact affine quotient substitution, and reduce remaining k by one. Hidden comparator still defines a fiber in quotient coordinates and still pays at most P original owners. No paid row identity is guessed or changed. If budget exhausted without stopping, or no heavy candidate, return failure for this comparator backend; do not assert exact NO.

Branch depth≤k, per-node fanout bounded as above, total 3^{O(D k² + k log(1/ε))} times polynomial in explicit polynomial bank/input size for fixed D. Exact symbolic substitution at degree D is polynomial in d for fixed D. For k=O(log N) and ε fixed or inverse-polynomial, this is QP; for constant k,ε,D polynomial. It finds some cylinder with at most P+εN possibly bad original owners given one with P (and rank cap k). If P+εN rounded below the next integer, exact paid count condition results. No hidden low-mean estimate or uniform-basin assumption needed, but the safe-cylinder comparator is stronger and is not generically implied by target existence. Without comparator it may fail, or still find a verified near word.

## 4. Actual native GF3 bad polynomial and physical backfill

For actual raw GF3 full or chosen fresh-mode reconstruction chart, a row's literal count-one predicate (including nonbinary readouts as bad) is a Boolean table on two F3 readouts because Ay=1. Its GF3 reduced polynomial table degree≤4. Fresh-first schedule gives every actual particular readout native degree≤4, and any independent terminal signed class orientation enters affinely. Thus including residual orientation variables as independent native GF3 coordinates gives a complete actual polynomial chart with bad indicators degree≤16. Alternatively use a fixed *verified* orientation response of degree≤4 in fresh variables (e.g. explicit actual particular response); this is a restricted physical search, and comparator must lie within it. Previous exact affine class backfill justifies this actual model; no generic low-rank safe cylinder follows, especially if many private modes must be pinned. A lower-degree or other known explicit valid readout bank can likewise give fixed D.

At successful node choose any affine chart point, reconstruct all original actual readouts, and literally verify row defect. Nonbinary IDs can be clamped only in rows already bad because every literal count-one row has three binary values. Good original rows remain good. If binary result overweight W>N/3, select arbitrary W−N/3 ones to remove. With a_j counts of original rows of integer occupancy j before trim, parity defect D_before=a0+a2, 3(W−N/3)=a2+2a3−a0, each removal changes at most3 row parities. Thus D_after≤2(a2+a3)≤2Q where Q is total literal bad rows. If legal already, D_before≤Q. Consequently successful cylinder gives actual legal D≤2(P+εN), verified directly. If below specified positive gap, exclude fixed-gap NO; never claim generic exact NO from comparator failure.

## 5. Strict actual degree-six bad-indicator controls

Use t independent gadgets each with three original fresh onehot modes, complements using common force S=1,F=0, and two eager cheap AND satellites as earlier actual carrier. Each gadget's final actual U_i=a_i b_i c_i is the product of three Boolean indicators in three independent native ternary modes, genuine reduced degree6. Add M=4 penalty rows (U_i,S,D_j) per gadget, unique D_j outputs; all other original logical rows literal exact for every fresh tuple. Standard connected proper cubic 21× occurrence compiler N=21R, R=3+t(12+M). Fixed actual canonical private response p_g=0,q_g=1−logical value gives exactly 9M physical literal bad rows whenever U_i=1: 3M payload copies and 6M group rows touching fixed D_j=2. They remain bad regardless private orientation; all other rows good. Thus explicit actual bad bank consists of each degree-six Boolean polynomial U_i repeated with owner weight9M and all others zero. No overcount. Apply dense invertible native rechart T=I+J over f=3t coordinates (det1+f=1 mod3, inverse I−J), preserving independent fresh modes.

For P=0, any safe affine cylinder must have H intersect each independent three-dimensional block span of its original three fresh coordinate normals. Otherwise its direction W surjects that block's modes; even after an affine offset one can attain all three values1 and U_i=1, contradiction. These block spans are direct summands, so rank H≥t. Pin one mode value0 in each block suffices, giving exact rank-t safe-cylinder comparator. For paid allowance P=9M, rank t−1 suffices by leaving one block unrestricted. This is a strict rank measure on the supplied actual indicator chart, not a solver lower bound. Actual canonical orientation is known from the verified source; no generic acquisition of such an orientation policy or comparator cap asserted. Underlying sources exact YES and deliberately simple. In control search ε=1/1000, so integer-valued remaining bad weight cannot hide an entire 36-row block in slack.

Exact candidate/branch algorithm executed on the explicit degree-six banks with actual row multiplicity, no supplied hidden directions. For t=1/2 reject k=t−1 at P0, find k=t at P0, and succeed k=t−1 at P36. Every returned lifted affine-chart point reconstructed in original actual physical rows and legal defect verified. All 27/729 dense fresh profiles independently evaluated for exact actual row indicator count equality. Actual properness, distinctness, material degree3, connectedness measured.

[
  {
    "t": 1,
    "n": 3,
    "M": 4,
    "R": 19,
    "N": 399,
    "degree": 6,
    "actualPhysicalProfiles": 27,
    "physicalRowChecks": 10773,
    "controls": [
      {
        "k": 0,
        "P": 0,
        "found": false,
        "nodes": 1
      },
      {
        "k": 1,
        "P": 0,
        "found": true,
        "nodes": 2,
        "certifiedPaid": 0,
        "actualBad": 0,
        "W": 133,
        "D": 0,
        "path": [
          {
            "h": [
              0,
              0,
              1
            ],
            "b": 0
          }
        ]
      },
      {
        "k": 0,
        "P": 36,
        "found": true,
        "nodes": 1,
        "certifiedPaid": 36,
        "actualBad": 0,
        "W": 133,
        "D": 0,
        "path": []
      }
    ],
    "memoSize": 70
  },
  {
    "t": 2,
    "n": 6,
    "M": 4,
    "R": 35,
    "N": 735,
    "degree": 6,
    "actualPhysicalProfiles": 729,
    "physicalRowChecks": 535815,
    "controls": [
      {
        "k": 1,
        "P": 0,
        "found": false,
        "nodes": 79
      },
      {
        "k": 2,
        "P": 0,
        "found": true,
        "nodes": 4,
        "certifiedPaid": 0,
        "actualBad": 0,
        "W": 245,
        "D": 0,
        "path": [
          {
            "h": [
              0,
              1,
              0,
              1,
              1,
              1
            ],
            "b": 0
          },
          {
            "h": [
              0,
              0,
              0,
              1,
              2
            ],
            "b": 1
          }
        ]
      },
      {
        "k": 1,
        "P": 36,
        "found": true,
        "nodes": 2,
        "certifiedPaid": 36,
        "actualBad": 0,
        "W": 245,
        "D": 0,
        "path": [
          {
            "h": [
              0,
              0,
              1,
              1,
              1,
              1
            ],
            "b": 0
          }
        ]
      }
    ],
    "memoSize": 2274
  }
]

## 6. Independent small algebraic controls

12 fixed random reduced Boolean-valued indicator banks on n=3,4 variables (each indicator of a quadratic equation, degree at most4). Exact all-affine-subspace oracle for rank≤2: enumerate projective line/plane normal spaces, enumerate actual native points, group by affine RHS and count which row functions are nonzero. Compare all k=0,1,2 and P=0,1 against candidate acquisition at exact paid cap (zero slack in finite test), and check additive slack1 completeness plus achieved owner bound. Zero-slack finite test branches all nonempty scores; theorem's QP heavy-branch bound requires positive ε as above. These random tests are algebraic, not claims about actual physical raw stocks. Results:
{
  "banks": 12,
  "checks": 72,
  "exactPositive": 12,
  "exactNegative": 60,
  "slackChecks": 72,
  "nodes": 18990,
  "memoSize": 998
}

No raw external inventory accessed. The new result is complete measured affine-fiber candidate acquisition via top vanishing and tangent derivative recursion, plus target-facing paid physical row aggregation. No universal small comparator or general NP containment.
