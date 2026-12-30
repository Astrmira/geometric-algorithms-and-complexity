# Affine saturation of cheap-mode consistency before native quadratic positive-basin sampling

This is a refinement of our preceding native GF3 terminal risk two-source small-bias application, not a new quadratic sampler theorem. The independent source is C7's sampler. Earlier application counted c cheap selector constraints, and the triangular proof gave exact valid mass 3^{-c} in independent mode space. This refinement changes the chart and the conditioning mass, not merely the number of listed equations.

## 1. Exact acquisition and valid mass

Let independent ternary variables comprise f fresh row selectors and c cheap row selectors (forced initial selectors may be preprocessed). Write their consistency equations as native reduced quadratics Q_j(t)=0. The triangular raw schedule proves that the valid subset has cardinality exactly 3^f: every fresh assignment extends uniquely through the cheap selector equations. The fixed affine right inverse to original actual row-bit profiles gives quadratic raw physical readouts on the full independent mode chart. The adaptive product risk q=H/N is defined using those actual readouts, even on invalid points.

Mechanically form the matrix of quadratic coefficients of the Q_j (square and mixed monomials over F3). Its coefficient-kernel gives all linear combinations of equations in their linear span whose quadratic parts cancel. A combination with nonzero constant and zero linear part certifies inconsistency; in the triangular scope this cannot occur. All remaining combinations are affine equations necessary for every valid mode profile. Impose independent such equations, construct an exact affine parametrization of their common solution set, substitute into every original consistency equation and actual readout, and repeat. Degree at most two remains preserved by affine substitution. Every accepted strict round shrinks ambient dimension, so polynomially many affine linear algebra rounds suffice. This only acquires affine equations justified by the supplied consistency bank; no completeness for all affine equations valid on a quadratic zero set is asserted.

After total acquired independent rank a, the current chart is an injective affine parametrization of a subspace of dimension f+c−a containing the unchanged valid locus. Its exact mass under uniform new ternary coordinates is 3^f/3^{f+c−a}=3^{-(c−a)}. In particular a≤c. Conditional uniform distribution on valid profiles is unchanged; any basin assumption expressed in actual adaptive terminal risk therefore retains its original probability. All remaining consistency equations and readout phases are native F3 quadratics in the new independent chart. The consistency indicator has character l1 norm ≤1 regardless of how many equations remain explicitly listed.

Now the previous positive-tilt analysis applies verbatim with c replaced by c−a: for fixed 0≤u<v<1 and basin mass γ≥N^{-A}, choose k=O(log N) with ((1−v)/(1−u))^k≤γ(v−u)/2. The unnormalized mean of the consistency-filtered tilt (v−q)(1−q)^k is at least 3^{-(c−a)}γ(v−u)(1−u)^k/2. With c−a=O(log N), this is inverse-polynomial, and character l1 norm ≤(v+27)28^k remains polynomial. A two-independent-source trace sample at sufficient inverse-polynomial phase error has some consistent point with q<v; exhaustive sample evaluation and actual backfill are deterministic polynomial at fixed caps. If the conditions do not hold, no conclusion is certified. No generic acquired rank a or basin is asserted.

## 2. Strict connected raw physical carrier

For t fresh logical rows (a_i,b_i,c_i), attach complement row (a_i,aa_i,F) to the common force triangle (S,F,G),(S,F,H),(S,G,H), whose unique exact word is S=1,F=G=H=0. For every i make m satellites, each with distinct u,v,w,p,q and logical rows
 (u,v,w), (u,b_i,p), (v,a_i,p), (u,c_i,q), (w,a_i,q).
The latter four row equations, by subtraction, give u−v=a_i−b_i and u−w=a_i−c_i. In GF3 the satellite sum equation then is implied by the fresh row sum1. Thus each satellite contributes exactly one new raw logical degree of freedom, its common shift. After the force row fixes its one-dimensional mode, each fresh row can be selected rank2, and after fresh values are pinned each satellite row has three equal nonzero homogeneous normals, hence is a rank1 cheap selection. Its onehot selector is u−v, exactly the same as the fresh row selector a_i−b_i. The full mode consistency bank after force preprocessing therefore has c=tm independent affine equations z_sat−z_i=0, rank c by unique satellite coordinates. It is exact: a fresh actual onehot determines satellite u=a_i, v=b_i,w=c_i uniquely, with p=c_i,q=b_i, satisfying all four links literally. For any fresh profile the complement and all links have these binary solutions. Consequently a=c and residual cheap cap zero, even for unbounded tm.

There are R=3+2t+5tm logical original rows and dimension 1+2t+tm of the unrestricted logical raw affine GF3 chart. All blocks are connected through F and each satellite through its fresh labels. Use the standard actual 21× occurrence cloud: each variable of d occurrences has 3d distinct material clones assigned to d+d connected cubic bipartite group vertices, one left and right endpoint each, and one payload replica. Three actual rows (clone,p,q) per group, private p,q degree3, and every logical payload row replicated3. All actual material IDs degree3, each row proper, distinct, connected. Actual N=21R, raw phase dimension 1+2t+tm+6R because each group adds one independent private direction, with clone equality by group subtraction and connectedness. Selecting designated payload replicas realizes the asserted logical selector schedule; other replicas become fixed. Unselected private groups at terminal have either all fixed or two opposite normals with one fixed logical bit. Independent actual private completion yields 2^(4R) words per exact logical word (2R zero logical occurrences times two groups per occurrence). Full actual exact count 3^t 2^(4R). Every physical row is verified for a canonical private backfill for every exact fresh mode word; count for all private choices follows independently from their disjoint group supports.

This family is easy exact YES; it isolates the consistency-mass parameter and is not a hard-family or strict runtime lower bound. Initial force selector can alternatively be kept as one extra cheap symbol with its affine equation, which leaves the same residual cap. The satellite affine equalities are actual mode identities, not inferred from target existence alone.

## 3. Finite exact controls

Exact GF3 Gaussian row ranks on the logical raw equations, then actual logical selected-row bit pins: force rank increment 1, each fresh increment 2, each satellite increment 1, terminal logical dimension 0; physical raw rank follows from the independently explicit cloud decomposition. For all fresh profiles verify the exact physical incidence, all original literal count-one row constraints and legal weight. Actual scope uniqueness, material degree and connectivity measured. No raw external inventories.

[
  {
    "t": 1,
    "m": 1,
    "R": 10,
    "N": 210,
    "logicalD": 4,
    "rawD": 64,
    "fresh": 1,
    "cheap": 1,
    "affineAcquired": 1,
    "residualCheap": 0,
    "exactModes": 3,
    "trueCount": "3^1*2^40",
    "rowChecks": 630
  },
  {
    "t": 2,
    "m": 2,
    "R": 27,
    "N": 567,
    "logicalD": 9,
    "rawD": 171,
    "fresh": 2,
    "cheap": 4,
    "affineAcquired": 4,
    "residualCheap": 0,
    "exactModes": 9,
    "trueCount": "3^2*2^108",
    "rowChecks": 5103
  },
  {
    "t": 4,
    "m": 3,
    "R": 71,
    "N": 1491,
    "logicalD": 21,
    "rawD": 447,
    "fresh": 4,
    "cheap": 12,
    "affineAcquired": 12,
    "residualCheap": 0,
    "exactModes": 81,
    "trueCount": "3^4*2^284",
    "rowChecks": 120771
  },
  {
    "t": 6,
    "m": 4,
    "R": 135,
    "N": 2835,
    "logicalD": 37,
    "rawD": 847,
    "fresh": 6,
    "cheap": 24,
    "affineAcquired": 24,
    "residualCheap": 0,
    "exactModes": 729,
    "trueCount": "3^6*2^540",
    "rowChecks": 2066715
  }
]

No universal small residual c−a claim. In particular a long nonlinear NOR cheap chain may retain genuine quadratic or higher composed controls; this refinement only removes actually acquired affine consequences before the native quadratic sampler.
