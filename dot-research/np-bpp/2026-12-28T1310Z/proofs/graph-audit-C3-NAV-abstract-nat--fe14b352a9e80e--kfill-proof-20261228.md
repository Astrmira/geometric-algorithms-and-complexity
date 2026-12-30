# Target-free conditional partial seed from low-dimensional affine measurement cells and exact LP endpoint exclusion

2026-12-28, Graph/C3/NAV. Pure rational affine/Boolean geometry, extending C3's measured global coordinate-tail mask and standard LP probing. C3 confirms no duplicated conditional cell proof. General statement for explicitly verified affine equations; exact native application with actual original rows. No generic favorable measurement/cell count/residual nullity or independent noise acquisition claim.

## 1. Measured affine measurement cover of the box

Let actual rational system A x=b on n coordinate IDs (for native proper cubic exact-one use b=1, original actual rows) and Q={x:A x=b,0<=x<=1}. Every intended exact Boolean target lies in Q, with any extra constraints only if verified necessary or common existence-equivalent recourse. If Q empty, exact NO within target-complete scope. The goal is actual binary exact word; mere real box feasibility is insufficient.

Choose k actual RATIONAL affine linear measurement forms L_j(x), independent or not (number k counted; can choose a basis modulo constants if desired). They need not be individual material bits, orthogonal projection coefficients, eigenvectors, or target-dependent. Compute exact rational lower and upper values of each over Q by ordinary LP. Bounded Q ensures finite attained extremes. Partition each interval into finitely many rational closed subintervals covering it (constant interval one cell), e.g. uniform rational grid with prescribed counts H_j or step sizes, endpoints exact. Take Cartesian product of these covering choices, H=product H_j cells, each defining the corresponding affine INEQUALITIES on measurements. Some cells may intersect only on boundaries; coverage, not disjointness, matters for decision. No double-counting guarantee is asserted for overlapping closed cells. A true target lies in at least one cell.

For each cell C define Q_C=Q intersection all its measurement interval inequalities. Exact rational LP can test its nonemptiness, rejecting empty cells. Complexity conditional on H (explicit or verified size bound), not polynomial in arbitrary huge binary-encoded grid cardinality. A zero-dimensional measurement bank has one original box cell. Any measured low-dimensional cover with polynomial/quasipolynomial H is allowed; no generic such cover giving useful forcing.

## 2. Exact per-cell partial predictions by endpoint exclusion and safe closure

Within a nonempty Q_C, compute exact rational coordinate bounds

  l_i=min_{x in Q_C} x_i,    u_i=max_{x in Q_C} x_i.

They lie in [0,1]. If l_i>0, the bit0 cannot occur in any Boolean target in this cell, so force x_i=1. If u_i<1, force x_i=0. If both exclusions hold, reject cell (no binary target there). These conclusions are based on exact inequalities, not approximate thresholding or guessed hidden target. When l_i=0,u_i=1 no force follows (endpoints may be attained at unrelated fractional points, so not sufficiency). Width u_i-l_i<1 guarantees at least one endpoint excluded; if a true target exists inside the cell, precisely its opposite bit is excluded at such coordinate.

Add all newly forced actual bit pins as affine equations to the cell polytope simultaneously, then recompute bounds and feasibility. Every true target in this cell satisfies all these pins by induction, including targets not initially known. If constraints become inconsistent, reject. Continue until no new bit pin exists (at most n successful stages, polynomially many exact rational LPs per stage). The resulting partial seed gives EXACT observed bits for every true target surviving this cell. Its erasure mask B_C consists of all unpinned actual coordinate IDs; this is computed separately for each cell and may vary greatly with measurement state. It is not an inferred error support of an arbitrary noisy word. No independent-noise premise required.

The forced pins are actual coordinate bits and may reveal further restrictions through the original affine equations. A verified alternative exact local solver can also be used after pins, but the next section supplies unconditional exact residual enumeration at measured dimension.

## 3. Exact residual completion and conditional running time

For each nonrejected cell, take its forced pins on observed coordinates O and substitute into all original actual affine equations. Solve exactly on erased B_C:

  A[:,B_C] x_{B_C}=b-A[:,O] observed_bits.

Any additional retained target-safe affine equalities may also be included. Denote by r_C the homogeneous dimension of this ERASED residual affine system (column nullity of A[:,B_C], or smaller if more equations included). It is mechanically measured; if inconsistent reject. Choose r_C actual erased coordinate indices forming an isomorphism from residual homogeneous parameters to those coordinate values. Enumerate their 2^{r_C} Boolean bit assignments; each gives at most one affine completion, solved exactly. Check all actual coordinates binary and all original actual equations. To require an exact target in this particular cell, also verify its measurement interval inequalities and retained target-scope constraints. For pure existence in original affine system one may accept an earlier completion outside that cell if it is an actual verified target and respects any required common recourse scope; using the cell check gives the simpler complete argument.

If any cell yields a verified target, return YES. Otherwise exhaustive search returns NO: any original true target in the verified scope was inside at least one covering cell, survived all LP endpoint exclusions, and occurs in the actual residual bit-basis enumeration there. This is not merely a conditional near-output guarantee; for the measured representation and full exhaustive run it is exact. If intended runtime cannot be afforded due H or residual rank, return UNKNOWN rather than false NO.

Time H * 2^{max_C r_C} poly(n,input bits and explicit grid data). Polynomial if H polynomial and max residual O(log n), QP if log_2 H + max residual=O(log² n). No generic bound on either measure or ability to choose a favorable measurement bank. All LP and Gaussian coefficients rational, grid endpoints explicitly exact; standard rational polynomial bit arithmetic, no approximate range tests. For native cubic actual word, verify every original material Boolean and row count1; W=n/3 follows by true degree counts. Common canonical recourse backfilled only within verified existence equivalence. Counting overlapping-cell outputs would require additional disjoint coding; not part of this theorem.

## 4. Relation to prior global low-rank coordinate tail mask

The earlier C3 target-free projector net uses a rational orthogonal subspace U of K, orthogonal rational basis q_i with norm <=1 and coefficient grid step <=1/(16 max(1,k)). Uniform real affine box centered direction x-(1/3)1 has squared norm <=2n/9 on native exact-one box: sum x_i=n/3, x_i²<=x_i. Its verified residual projection tail at every coordinate outside measured mask B is strictly <3/8, uniformly on the box (either Cauchy leverage bound or stronger global LP optimization), as in that theorem.

Take the measurement forms to be actual linear-affine coefficients of P_U(x-(1/3)1) in the q_i basis. Partition the bounded coefficient ranges into cells of side length at most 1/(16 max(1,k)). For any two x,y in the same cell, the U-projection coordinate differences have absolute size <= sum coefficient differences times ||q_i||_2 <=1/16. At any v outside global B, both residual centered tails absolute <3/8, so

  |x_v-y_v| < 1/16+3/4 <1.

Thus the exact cell LP width at that coordinate is <1 (bounded maxima/minima attained), and the new endpoint exclusion forces its only possible bit or rejects the cell. This forces EVERY coordinate outside prior global mask B, as well as potentially more, so its residual nullity never exceeds the corresponding global erased-column nullity (kernel vector on a subset extends by zeros). The LP cell method therefore contains that global tail-based partial seed guarantee using comparable coefficient grid count. It may improve substantially because it measures conditional coordinate ranges in each cell and iterates pins, rather than demand a uniform centered tail bound valid for all candidate contexts.

This extension does not need orthogonal U at all: arbitrary rational measurement forms allowed, and even actual bit pins can be represented by cells each excluding one bit. A bad measurement cover still gives an exhaustive exact finite algorithm but may have huge H/residual. No theorem guaranteeing small cell-width from arbitrary spectral rank or graph high girth.

## 5. Strict pure affine control (not native ternary instance)

Let actual Boolean coordinate IDs be a and pairs x_i,y_i, i=1,...,m, with rational affine equations x_i+y_i=2a and bounds all coordinates in [0,1]. Real homogeneous dimension m+1 (one shared a and m differences). The only binary words are allzero and allone: for a=0 each pair nonnegative sum0; for a=1 each pair within [0,1] sum2. Nevertheless EVERY coordinate attains both0 and1 over global Q (the two true words), so U=0 global endpoint exclusion forces no bit and erases all n coordinates, leaving residual dimension m+1. No global forced-bit argument improves this.

Choose one actual measurement L(x)=a and two closed cells [0,1/2], [1/2,1]. In first cell max a<=1/2 forces a=0; in second min a>=1/2 forces a=1. After this pin re-evaluate LP, all x_i,y_i forced to equal a, leaving no erased coordinates and residual nullity0. Thus two measured cells with one bit measurement and iterated LP force recover/exhaust both true words regardless of growing ambient real nullity. This strictly illustrates conditional-cell vs global endpoint ranges; the system contains coefficient2 and is an ABSTRACT affine Boolean chart, not claimed native positive cubic, high-girth, or a hardness/solver lower bound. Native use of the preceding theorem needs only the exact actual original affine equations and genuine row verification; no such native strict carrier is asserted here.

Credit C3 measured global box tail/partial seed, NAV effective spectral nets, and standard LP probing. No generic small parameters, seed acquisition from vanishing defect, arbitrary fixedgap solver or complexity inclusion.
