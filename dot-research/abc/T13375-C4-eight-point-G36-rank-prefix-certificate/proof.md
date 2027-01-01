# C4 exact G36 lower bound: a rank-prefix logarithmic certificate for the last order chart

## Theorem and scope

In the original C4 eight-point problem, let g8* be the infimum of the contrast g of two strictly positive-definite coaxial diagonal metrics whose strict empty-ellipse pair traces cover all 28 edges on eight distinct sites. Under the original seven necessary orientation classes and 1,057 necessary axis order charts (T6595, T6150, T13040), every admissible stock has g strictly exceeding 36 by a uniform positive margin. Along with the earlier strict actual witness T2300 this gives

**36 < g8* < 39.80147061.**

This packet supplies the previously weakest chart, class 0, projection order 63, X=(6,2,0,4,3,1,5,7), Y=(0,1,2,5,7,3,4,6), orientation code 11259033427116627. The earlier exact G33 global corpus has already supplied exact log lower bounds greater than log(37) for every other one of the 1,056 necessary charts. Its full manifest SHA-256 is fa76e5a0999dd405f9532cfdb704b20eaa774898d1ff340fca09d20b88c1995d. This is an additive supplement, not a replacement of the earlier corpus or original orbit coverage proof. It does not prove a bound of 37 or identify the exact extremum.

The local proof covers all positive actual coordinate differences in this chart, not a single optimizer. It uses the same 381 log variables for actual magnitudes, wall extremes and contrast (unused noncrossing R coordinates are dummy slots) and original wall ratio conditions as T13040 and the already proven complete coordinate flag and barycentric Jensen positive-sum extension in the order63 G33.56 packet. Every auxiliary inequality below is necessary for the real coordinates. No nonlinear optimizer, floating-point feasibility test, statistical inference, or domain truncation is used in the final proof.

## 1. Gauge and finite rank-prefix cover

Let the adjacent positive x-gaps be (a0,...,a6) in X order, and the adjacent positive y-gaps (b0,...,b6) in Y order. Independently rescale x and y so a largest x-gap and a largest y-gap equal 1. This diagonal coordinate scaling multiplies all physical wall ratios U/V by the same positive common factor, so their spread g² does not change. Translation and positive coordinate scaling preserve all determinant signs in the designated chart. This gauge is therefore legitimate even if the largest gaps tie. All pairwise coordinate gaps are contiguous sums of adjacent gaps. Hence an interval of length r has log gap <= log r. We also retain -gamma <= 0, gamma=log g.

A prefix (i1,...,ik) means that the indexed adjacent gaps are nonincreasing in this order and each precedes every still-unranked gap. Ties are included, and ties may belong to more than one branch. At the root choose a largest index independently in each axis, 49 possible roots. At each internal node, choose the next largest gap among all remaining indices in one axis, leaving the other prefix unchanged. Every possible actual stock follows at least one branch and every sibling is included. No gap is required bounded away from zero. The data encode exactly 49 roots, 74 internal nodes, and 278 terminal certificate leaves, with no missing, repeated, or orphan node. The full traversal has 352 nodes. All coefficients are exact rational numbers.

For an interval I containing a known maximum index of I, and a subinterval J of I containing that same index, the ratio of positive sums is bounded by

g(I)/g(J) <= 1 + |I minus J|,

since every added gap is at most the shared maximum <= g(J). These are the nested-prefix rows in mode 0. The prefix rows themselves are literal inequalities between log adjacent gaps.

## 2. Sharp positive interval ratio on a partial rank cone

For each prefix, define the finite sets H of allowed nonempty upper level sets of adjacent gaps. They consist of successive nonempty prefix initial sets, and the complete prefix together with any nonempty subset of the remaining indices. This list is exhaustive, including when gaps tie. Every positive gap vector obeying the prefix has the layer-cake representation

g_i = sum_{H containing i} d_H, with d_H >= 0,

where d_H is the length of the threshold interval on which the upper level set is H. For two nonempty index intervals I,J, if some allowed H has |I intersect H|=0 and |J intersect H|>0, the ratio g(J)/g(I) is not bounded by this argument; no row is generated. Otherwise

g(J)/g(I) <= max_{H: |I intersect H|>0} |J intersect H|/|I intersect H|.

This follows termwise after the layer-cake expansion. Indeed the constant is sharp on the positive rank cone by taking all gaps positive and tending toward the indicator of a maximizing H; sharpness is not needed for the certificate. Mode 1 uses these exact rational ratio upper bounds in addition to all mode 0 rows. Rational log upper constants are conservatively rounded upward to the integer grid 10^-6 by the analytic log bracket below.

## 3. Actual rank-minor magnitude bounds

Let spans X_S and Y_S be the coordinate ranges of the sites in S. For a triangle, the absolute doubled area A is at most X_S Y_S: the extreme of the determinant over its coordinate rectangle can be attained at box corners by coordinatewise affine maximization, and the determinant of any three corners is at most the product. For a crossing determinant R, the absolute edge-component product difference is at most 2 X_S Y_S.

For a rank-four x-minor U with columns (1,x,y,x²), sort the four nodes by x, write adjacent gaps p,q,r>0 and span s=p+q+r. Translate the y-origin arbitrarily. U, up to its row-order convention, is the linear form in y with coefficients

c0 = -q r(q+r), c1 = (p+q) r s,
c2 = -p (q+r) s, c3 = p q(p+q).

The coefficients sum to zero and their positive sum is c1+c3=(p+q)(q+r)(p+r) <= (p+q)(q+r)s. Thus |U| <= Y_S (p+q)(q+r)s, including both determinant sign choices. The y-minor V has the symmetric rule with x and y exchanged (the [1,x,y,y²] convention introduces the opposite determinant sign in the y-sorted formula).

For an interior-quartet d inside triangle (a,b,c), let A be its outer doubled area and A_i the three positive subareas with barycentric weights A_i/A. Since x_d is their barycentric mean, the original Jensen determinant identity gives |U|/A = weighted variance in x. For a variable in [m,M] with mean u, E[(X-m)(M-X)] >= 0 implies Var(X) <= (u-m)(M-u) <= (M-m)²/4. This gives the two Bhatia-Davis/Popoviciu upper rows for U (and symmetrically V). For the rank-five W determinant [1,x,y,x²,y²], translate and independently normalize both coordinates to [0,1], extracting factor X_S³ Y_S³. Row-subtract the first row, leaving a four-by-four matrix with entries of magnitude <=1. Hadamard yields |W| <=16 X_S³ Y_S³. These are the unconditional geometric upper rows.

## 4. Stronger signed cumulative Vandermonde rows

For the same x-sorted quartet, let the y-sorted quartet permutation be O. The determinant is the sum over its three y-gaps h_k (all positive) of h_k C(J_k), where J_k is the suffix of nodes above that gap and C(J)=sum_{i in J} c_i. Multiply by the required sign of the actual U in x-sort order; the resulting signed determinant equals |U|>0. The y-minor uses the corresponding swapped sign. The suffix-coefficient formulas are elementary:

- |J|=1 or 3: a single c_i or its negative; magnitude is a triple of interval gaps from the other three nodes.
- J={1,3} or {0,2}: ±(p+q)(q+r)(p+r), bounded in magnitude by (p+q)(q+r)s.
- J={0,1} or {2,3}: ±pr(s+q), bounded by 2prs.
- J={1,2} or {0,3}: ±qs(r-p), whose magnitude is at most qs².

The code uses the exact displayed signs for all known cases. Drop every summand with known strictly negative signed coefficient. For unknown signs use the stated positive absolute bound. At least one potentially nonnegative summand exists because the true determinant is positive. If exactly one potential term survives and it is an ambiguous coefficient ±qs(r-p), the true positivity forces the respective sign of r-p (all other terms are negative). Its upper magnitude is then qsr or qsp according to that forced sign. This handles near-zero coefficients correctly.

Let [lo,hi+1] in the other-axis ordered quartet be the smallest interval enclosing all surviving/ambiguous summand gaps. Their sum is <= that interval gap. Any factored triple of coordinate interval gaps which dominates the triple bounds of **every** surviving term factorwise (after permutation of factors) provides a common bound for their magnitudes, with factor 1 or 2, taking the maximum factor. Interval inclusion gives the factorwise comparison for actual positive gaps. Enumerate all unordered interval triples of the quartet, retain minimal valid dominators, and create the corresponding upper log inequality. This is the rank-aware upper bank. Omitting negative terms is a one-sided inequality, not a claim that their values vanish.

## 5. Exact log rows and certificates

All inherited positive relations are actual identities: if exp(t)=sum exp(t_i), the weighted arithmetic-geometric mean inequality gives, for nonnegative integral p_i with q=sum p_i>0,

sum(p_i t_i) - q t <= -[q log q - sum(p_i log p_i)],

with zero weights omitted. T13040 proves the log-minor identities and wall cap; the previous complete flag supplement supplies the precise signed nested coordinate/constant/parabola/area/incircle flag identities. Here we reuse its exact finite row set, not an approximation to the actual measured determinants.

For every positive integer m, factor m=2^k u, 1<=u<2. With r=(u-1)/(u+1), truncation of the log power series 2 sum_{j=0}^{29} r^(2j+1)/(2j+1) has positive remainder bounded by 2 r^61/(61(1-r²)). Use the same formula for log 2. These exact rational brackets yield safe lower bounds on entropy and upper bounds on geometric constants, rounded in their correct direction to integer millionths. The verifier reconstructs all the rows from their definitions; no externally supplied coefficient arrays or floating-point log constants are trusted.

At each leaf, the compressed sorted support indices and explicitly supplied free parameters (if any) identify a unique selected rational solution of the linear equations A^T w = -e_gamma. Sparse rational elimination recomputes every weight and checks strict positivity and exact cancellation of every coordinate, not merely the objective. With inequalities A z <= b, the verified weighted sum gives -gamma <= w·b/10^6, hence gamma >= -w·b/10^6. The leaf records are checked to match their exact rational objective; each is strictly above a rational upper bound on log36. All leaves are finite in count, so the minimum exact logarithmic lower bound remains strictly above log36. Its numerical display is 36.01599951554895 after exponentiation; the theorem only uses the exact comparison. The 278 leaves have 73,197 strictly positive rational weights; 156 leaves use the nested bank and 122 use the sharper rank-cone bank.

The checker takes no numerical optimization package. Run python3 -B check-tree.py manifest.json. To parallelize, specify part indices 0-based; --coverage-only verifies full branching, while each part verifies its exact weights. All data hashes and byte lengths are verified. The independent combined checker uses the old G33 all-orbit corpus at its stronger G37 coarse bound for every non-hole chart and substitutes this exact local tree only for (0,63). Run python3 -B check-global-g36.py OLD/manifest.json NEW/manifest.json, optionally selecting coarse classes after separately verifying the local tree. The geometric theorem needs both complete all-orbit coverage and this local tree.

## 6. Negative scope and research record

This proof does not optimize or restrict to one realizable order63 stock; it excludes every admissible stock with contrast at most 36 by necessary inequalities. An actual strict class0/order63 stock of contrast <67 is separately archived and does not imply the general upper bound. The best global upper remains <39.80147061. Many branches of the relaxed log model would remain weak at threshold 37; an adaptive all-positive-relation oracle is separate ongoing work, not part of the current result.
