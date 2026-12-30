# Native exact integer coordinate energy, legal physical rounding, and verified obtuse-superbase cut solver

**Scope.** Conditional exact and near algorithm for actual positive proper cubic native incidence inventories A (N actual rows and N materials, every actual row/column degree three). The affine integer lattice can be the original Ax=1 or any verified sublattice coset preserving every exact target, e.g. the preceding all-prime-power local hull saturation. A favorable Gram bound or obtuse-superbasis is a measured certificate, not guaranteed. No generic solver, no fixed-gap NP result. This gives a direct geometric objective on actual integer material coordinates, rather than on an auxiliary row count profile. Strict analytic proper connected YES family has dimension Θ(N); strict N=12 connected NO has feasible integer Ax=1, hence integer feasibility alone is insufficient. No new empirical stock or search.

Credit: classical Smith/Hermite integer feasibility, Babai nearest plane, signed gauge parity recognition, convex multilabel graph cut; known exact closest-vector algorithms for lattices of Voronoi's first kind. Primary closest-vector reference R. McKilliam, A. Grant and I. Clarkson, “Finding a Closest Point in a Lattice of Voronoi's First Kind,” SIAM J. Discrete Math. 28(3), 2014, 1405–1422, DOI 10.1137/140952806, https://epubs.siam.org/doi/abs/10.1137/140952806; arXiv https://arxiv.org/abs/1405.7014 . That work already solves CVP from an obtuse superbasis in polynomial arithmetic complexity; **we do not claim a new generic first-kind CVP result**. The physical contribution here is the exact native coordinate energy and clamping transfer, verified actual lattice/basis scope, direct bounded-radius polynomial bit-cut backend, and explicit actual cubic controls. B4 source row-count lattice/TU energy, C4 native cohomology norm/arc threshold, and NAV count lattice are related but distinct (all three confirmed no identical actual-coordinate result).

## 1. Actual coset and exact physical binary excess

Let physical integer x satisfy A x=1 exactly over Z, where A_{rv}=1 on genuine actual incidence, zero off. Summing all N genuine row equations gives 3 Σ_v x_v=N since each material has degree3. Thus no such integer point if N not divisible3. Write m=N/3 (integer if lattice nonempty), and let μ=(1/3)1. Define

    E(x)=Σ_v x_v(x_v−1)=||x||²−m=||x−μ||²−2N/9.

For integers k, k(k−1) is even, nonnegative, and zero exactly at k=0,1. Hence E(x) is an even nonnegative integer, and E=0 iff x is an actual physical 0/1 word. Since Ax=1, then x is an exact native word of weight m. Thus exact target decision is equivalent to existence of an affine integer point within Euclidean squared distance 2N/9 of μ. This is not a relaxation substituting an arbitrary real eigenvector for a physical word; integrality and exact Ax=1 are essential.

For any integer x with small excess, clamp coordinatewise y_v=0 if x_v≤0, y_v=1 otherwise. Put d=||y−x||_1. Each negative integer -k (k≥1) incurs displacement k and E coordinate k(k+1)≥2k; each integer 1+k (k≥1) similarly. Thus d≤E/2. Every actual incidence contributes once to row count A y, and A x=1. The physical total absolute count defect

    U(y)=Σ_r |(A y)_r−1| ≤ Σ_{r,v} A_rv |y_v−x_v| = 3d ≤ 3E/2.

Also |W(y)−m|=|Σ(y−x)|≤d. If legal native capacity is W≤m, remove exactly W−m selected materials whenever positive, in any deterministic physical order. Each removed material changes three actual row counts by1 and can increase U by at most3, so legal y' obeys U(y')≤6d≤3E. This also bounds number of non-count-one physical rows, since each such row contributes at least one to U. If the native physical objective is itself the absolute count defect, this gives D=U; if a specific established compiler/physical objective uses another normalization, apply only its explicitly proved transfer. No unverified equality to a different objective is assumed. For exact weight W=m required, when W<m one may add m−W arbitrary unselected bits, with the same bound (there are enough such bits). In either case final true row and weight checks are mandatory. No small excess guarantee merely from x existing; a nonbinary integer solution may have arbitrarily large E.

## 2. Exact integer affine lattice and Babai bound

Use exact normal forms to test original integer feasibility (or current verified necessary integer/congruence diagram with explicitly private integer witnesses), compute particular physical integer solution a and a genuine integer basis B=(b_1,...,b_d) for the homogeneous physical direction subgroup, with

    L = {a+B z : z∈Z^d}.

If using an expanded integer system, project its integer solution-generators to the physical coordinates and compute a column lattice basis, not merely rational span. This matters: a basis of a proper finite-index sublattice could exclude the actual true target. Require certificate a satisfies original Ax=1 (and selected target-necessary rules), A B=0, the independent integer columns span exactly the current physical direction subgroup, and no true target was excluded by construction. For a supplied alternative basis, compare integer column lattices by HNF or mutual exact membership with rank. If the chart is empty, exact NO; d=0 simply test a. Integer vector/basis encoding length from polynomial-bit SNF/HNF algorithms is polynomial; see Kannan–Bachem, DOI 10.1137/0208040 as in preceding all-prime proof. A real basis with individually denominator-cleared columns is not automatically an integer lattice basis.

Let K=span_Q B and let c be the Euclidean orthogonal projection of μ onto a+K; explicitly z_*=(B^T B)^{-1}B^T(μ−a), c=a+B z_*. This is exact rational computation because B integral. When L is the original full integer Ax=1, its real affine hull is the full real Ax=1 whenever integer solution exists (clear rational homogeneous denominators). Then μ itself lies in this affine hull and c=μ. After necessary pin/alias or other rank-reducing closure, c may differ; include the exact nonnegative baseline C_0=||c−μ||². For every integer coefficient z,

    ||a+B z−μ||² = C_0 + ||B(z−z_*)||².

Orthogonality follows from the defining normal equations for c. Thus E=C_0+||B(z−z_*)||²−2N/9, even if chart is nonprimitive or has additional pins. Ignoring C_0 could give a false favorable certificate.

Take Gram–Schmidt b_i^* on any verified actual integer direction basis. Starting from residual c−a, for i=d,d−1,...,1, choose nearest integer k_i to its current coefficient along b_i^*, with fixed deterministic tie, and subtract k_i b_i. Later operations on earlier b_j do not change residual inner products with b_i^*, since b_i^* perpendicular to their span. Orthogonality yields the exact Babai nearest-plane bound

    ||a+B k−c||² ≤ (1/4) Σ_i ||b_i^*||² = T/4.

All dot products, projection coefficients, rounding, E and T use rationals/integers exactly. Gram–Schmidt inner products and denominators are expressible by Gram minors (polynomial bit size in input basis); integer coefficient rounding can be performed from rational residuals, with polynomial bit complexity over d steps. For example the triangular exact coefficient recurrence is bounded by products of rational coefficients of polynomial bit size, hence bit lengths grow at most polynomially in d and initial basis encoding. Directly backfill x and check actual Ax=1, exact E. The sufficient bound is

    E(x) ≤ C_0 + T/4 − 2N/9.

In particular a value <2 forces exact E=0, since E is nonnegative even integer. Otherwise the explicit measured upper bound on E plus §1 gives actual legal near certificate, possibly vacuous/large. The returned E itself can be much below the trace bound. There is no generic claim that basis reduction (LLL or other) obtains favorable T. Identity of integer lattice must be maintained by every unimodular basis change.

A useful exact block strengthening: if the physical direction subgroup decomposes as direct sum of groups supported on disjoint physical coordinate sets J, then the lattice a+K_Z decomposes as a product of affine coordinate lattices on those sets. In each group let c_J be projection of μ_J, T_J its verified basis GS trace, and W_J=Σ_{v∈J} x_v, constant on that block. Constancy follows from global Ax=1 ⇒ each homogeneous physical direction sums to0, and each group direction has support only on its block. Since c_J lies in the block affine hull, W_J=Σ c_J is integer. For an actual integer block point,

    E_J=||x_J||²−W_J
        = ||c_J||²−W_J + ||x_J−c_J||²,

using orthogonality of c_J−μ_J (and zero sum of the direction; hence c_J itself perpendicular to block directions). It is an even nonnegative integer individually. Babai on the blocks gives E_J≤||c_J||²−W_J+T_J/4. If each bound <2, full actual E=0 even if their total bound exceeds2; otherwise sum the true block excesses. Fixed physical coordinates outside blocks contribute their actual integer k(k−1). Do not treat overlapping orthogonal real directions as separate coordinatewise nonnegative even block energies.

For the original saturated integer kernel, a genuine disjoint coordinate decomposition of the rational direction space gives a lattice decomposition automatically by intersecting with Z^N. In a restricted nonprimitive lattice, a rational block decomposition alone need not preserve modular coupling; require exact lattice direct-sum certificate, e.g. a lattice basis with supports within respective disjoint blocks, or compare HNF of the proposed block sum. All chart rows still hold. This is a conditional measured structure, not an assertion that actual kernel has small blocks.

## 3. Obtain a graph-tension solver from a verified integer obtuse superbasis

The following classical lattice structure gives stronger exact acquisition than a small Babai trace, even with many dimensions. Given a genuine basis b_1,...,b_d for the entire chart homogeneous lattice, set b_0=−Σ_{i=1}^d b_i. If b_i·b_j≤0 for every distinct i,j including0, these d+1 vectors are an obtuse superbasis. This is a checkable certificate over true physical coordinate inner products, not just an abstract signed graph chosen to match local ranks.

For a **fixed supplied basis up to sign changes**, recognition is elementary and complete: require signs σ_i∈{−1,+1} with σ_iσ_j=−sign(b_i·b_j) for each nonzero offdiagonal among i,j≥1. This is a parity DSU test. If inconsistent, this basis has no all-nonpositive offdiagonal gauge. If consistent, every nonzero offdiagonal of the gauged Gram matrix G is exactly −|old coefficient|, hence independent of remaining component-wide sign choices. Its diagonal unchanged. The additional constraints with b_0 are precisely nonnegative row sums of G, since b_i·b_0=−Σ_j G_ij. Test these exactly. If they pass, negate basis columns accordingly (unimodular), obtain b_0, and use the solver below. If they fail, no sign changes/permutation of this supplied basis give the required superbasis. This is not recognition over all unimodular bases, and no generic existence asserted. More sophisticated first-kind or regular lattice structure acquisition is a separate problem.

Fix z_0=z_{*,0}=0 as a gauge and put q_i=z_i−z_{*,i} for i≥1, q_0=0. Set w_ij=−b_i·b_j≥0 (integer because actual vectors integral) for i≠j. The sum of all b_i is zero, so their full Gram matrix has zero row sums. Direct expansion gives

    ||B(z−z_*)||² = Σ_{0≤i<j≤d} w_ij (q_i−q_j)^2.

This is a genuine weighted graph tension energy. Its graph with positive-weight edges is connected: the full superbase Gram has rank d because b_1,...,b_d independent, and is the weighted graph Laplacian. For a weighted graph Laplacian the zero vectors are precisely scalars constant on each connected component, by its squared-difference form. Rank d on d+1 vertices therefore means one component. Also each positive physical w_ij≥1, no arbitrarily small rational edge conductance to invalidate the following bound.

We need not search coefficient labels of exponentially large absolute offset a. For a desired physical excess budget e≥0 (unit weights), any qualifying point must obey

    Σ w_ij (q_i−q_j)^2 ≤ R := 2N/9 + e − C_0.

If R<0 none exists. For exact decision e=0, R≤2N/9; for a fixed relative near threshold e=O(N), R=O(N). For every positive edge, |q_i−q_j|≤sqrt R, hence along a simple path to vertex0,

    |z_i−z_{*,i}|=|q_i| ≤ d sqrt R.

Let M=d(ceil sqrt R+1). It suffices to enumerate integer labels in the explicit interval

    floor(z_{*,i})−M ≤ z_i ≤ floor(z_{*,i})+M+1.

Every qualifying global point lies in this product of finite intervals. Their lengths are polynomial in N,d for R=O(N) (more generally polynomial when R is polynomial in input size). Interval endpoints may themselves be very large, but have polynomial bit lengths; exact rational z_* and integer square-root upper bound suffice. No use of numeric approximation near a threshold.

Within these intervals minimize the exact graph tension energy by a single ordinary graph cut. For edge i,j the pair table at labels a,b is

    f(a,b)=w_ij [(a−z_{*,i})−(b−z_{*,j})]^2.

Its mixed adjacent discrete difference f(a,b)−f(a−1,b)−f(a,b−1)+f(a−1,b−1)=−2 w_ij≤0, including arbitrary rational offsets. Represent each label z_i by Boolean thresholds y_{i,k}=1[z_i≥k] for l_i+1≤k≤u_i with hard chain implication y_{i,k+1}≤y_{i,k}. This exactly encodes every label interval point. Expand each pair table telescopically from (l_i,l_j): constant, unary adjacent differences, and all threshold pair products with mixed coefficient −2w≤0. (Edges touching the fixed vertex0 are unary.) Each such binary pair term is submodular and represented exactly by a nonnegative cut edge plus unaries, e.g. −2w ab=w|a−b|−w a−w b. Signed unaries by source/sink arcs with constants. A hard chain capacity greater than the sum of finite nonnegative capacities ensures no hard violation in a minimizing cut, since there exist legitimate chain labels and their cost ≤that finite sum. Rational cut capacities obtained exactly, polynomial encoding length, ordinary exact graph cut. Number of nodes O(d M), pair threshold edges O((d+1)^2 M^2), polynomial for R=O(N). No appeal to pseudo-polynomial range in a huge arbitrary coefficient bound.

If minimum actual energy is ≤R, returned lattice point is globally minimum over all points with potential objective ≤R, and indeed global minimum since outside intervals every point has energy>R. If min>R, no qualifying integer point exists anywhere in chart because every such point would be inside the intervals. In exact case e=0, if all true targets were retained this gives exact NO, or actual E=0 and verified native binary word. In near case e>0, positive result produces actual lattice point and legal physical U≤3E≤3e. Negative result only excludes this lattice-excess threshold, not general near physical words (near words need not satisfy Ax=1 nor the necessary exact chart). Classical first-kind CVP algorithms can optimize all radii with polynomial arithmetic from an obtuse superbasis; the direct bounded-radius cut above is a self-contained exact bit-complexity route specifically appropriate to actual physical exact/near thresholds.

An optional measured modulator: from an arbitrary actual integer basis, pin a set J of lattice coefficient coordinates first. Every candidate within excess budget obeys, by positive definite G=B^T B and Cauchy,

    |z_i−z_{*,i}| ≤ sqrt(R (G^{-1})_{ii}).

This is a genuine necessary ellipsoid-coordinate bound before pins. Enumerate integer points in these actual intervals for i∈J only, if their product size is measured polynomial/quasi-polynomial. For each pin tuple, remaining lattice uses the unchanged independent columns of B, and pin-adjusted integer particular a'. Project μ again to the residual affine hull, update C_0,R. If the remaining basis admits an obtuse superbasis by the fixed-basis sign test, the preceding exact solver handles that slice. A successful exact branch gives physical target; if every branch checked and fails, exact NO (assuming target-safe chart). A small J alone is insufficient if its coordinate intervals are enormous. For |J|=O(log N), polynomially bounded individual lengths, and successful residual checks, quasi-polynomial time; one can enumerate such sets J mechanically with that size cap. No generic favorable J/superbasis or interval bound. This uses the actual verified full integer chart, not adding arbitrary coordinate pins that could exclude target without enumeration.

## 4. Strict actual proper connected cubic high-dimensional YES family

Let H be ANY connected simple cubic bipartite graph on t left and t right vertices, t≥3. For each left vertex i create two physical materials u_i,v_i; for each right j create one physical w_j. For every actual edge ij of H include one actual row (u_i,v_i,w_j). There are N=3t actual materials and 3t actual rows, each row proper and distinct (H simple), every material degree3. Incidence is connected because H connected and every left pair joined through its actual incident rows. One may choose a family of arbitrarily large connected simple cubic bipartite graphs; no high-source-girth assertion because identical pairs imply short cycles.

The actual equations are u_i+v_i+w_j=1 for every edge. Paths in H force all w_j to a common scalar a, and each u_i+v_i=1−a. Conversely these conditions suffice for every actual row. Thus real and integer charts are explicit, and exact binary solution a=0 with one true material per pair exists (also a=1 with all pair materials0). No target needed to discover integer kernel:
 
    b_i=e_{u_i}−e_{v_i}                     (i=1,...,t),
    g=Σ_j e_{w_j}−Σ_i e_{u_i}.

Any integer homogeneous vector has common owner value a∈Z, with pair sums −a. Subtract a g, leaving independent integer pair anti-directions b_i. Hence these t+1 columns are a saturated exact integer kernel basis, not just real span. Particular solution a=0,u_i=1,v_i=0 is actual, x0 integral. The construction's analytic witness is not required by the algorithm, which may obtain any actual particular by HNF.

Basis Gram: b_i·b_j=0 for i≠j, ||b_i||²=2, b_i·g=−1, ||g||²=2t. All offdiagonals nonpositive and row sums 1 for each b_i, t for g. Thus the additional vector b_0=−g−Σ b_i makes an obtuse superbasis. The dimension t+1 grows linearly with N. This entire physical structure is mechanically recognizable without supplied target or semantic labels: identical incidence-column groups have size2 exactly for left pairs (row neighborhoods of distinct left/right types otherwise disjoint or cannot coincide because H simple and degree3). Check all remaining singleton variables, every actual row contains both members of one pair and one singleton, each pair/singleton degree3 in the collapsed ordinary H, H simple connected. If verified, construct the actual basis as above; if not, recognition says nothing about the input. Exact energy mincut then applies. This is an easy but genuinely high-dimensional physical family, no arbitrary-source tractability assertion.

For the specific basis order b_1,...,b_t,g, the first t Gram–Schmidt squares are2, and the last is 3t/2 (g minus its b_i projections has owner1 and both pair entries −1/2). Thus T=7t/2, C_0=0, and the Babai trace certificate alone gives E≤T/4−2N/9=5t/24. For t≥10 this bound no longer guarantees E<2, whereas the verified obtuse-superbasis solves exactly for every t. This is a strict separation of the *sufficient trace bound* from the cut certificate, not a claim Babai's actual returned point fails here. It also emphasizes that high kernel dimension itself need not obstruct exact actual lattice geometry.

## 5. Strict actual N=12 connected cubic NO with integer solution

Use four distinct actual materials A_1,...,A_4, six actual B_1,...,B_6 and two actual C_1,C_2. Form six actual R1 rows (A_u,A_v,B_i) with the following fixed K4 edge sequence indexed by i:

    12, 23, 13, 14, 34, 24.

Each A occurs exactly three times in these rows and each B once. Form six additional R2 rows (B_i,B_{i+1},C_{\gamma_i}), B_7=B_1, with γ_i=1 for i=1,2,3 and γ_i=2 for i=4,5,6. Every B gets two more actual occurrences and every C three. All twelve rows are actual proper distinct three-tuples (R1/R2 disjoint role types and graph edges distinct), all variables degree3, actual incidence connected (K4 core connected, B cycle and both C connected). This is a fixed analytic construction, not a searched stock or hidden phase assignment.

Let A values be a_l and S=Σ a_l. R1 requires B_i=1−a_u−a_v on its actual edge. Thus each C value in R2 is the sum of the four A endpoints of its two B edges (with repeated endpoint counted in the sum) minus1. In order i1,...,i6, these six endpoint sums minus S are

    z_2, z_3, z_1−z_2, −z_2, −z_1, z_2−z_3,

where z_l=a_l−a_4 for l1,2,3. The shared C_1 requires z_2=z_3=z_1−z_2, i.e. z_1=2z_2,z_3=z_2. The shared C_2 requires −z_2=−z_1=z_2−z_3, forcing z_1=z_2=z_3=0. Hence all A=a, all B=1−2a, all C=4a−1. Conversely these values satisfy all twelve actual equations. The real chart has dimension1, and its full integer chart has a∈Z because A is an actual coordinate. In particular a=0 gives actual integer values A=0,B=1,C=−1 with Ax=1. No false claim that integer feasibility alone detects this NO.

Its homogeneous kernel basis is primitive k=(1,1,1,1,−2,...,−2,4,4), with −2 repeated six times. ||k||²=4+24+32=60, and the sum entries is4−12+8=0 as physical regularity requires. Rank1 basis k and superbase vector −k are obtuse, graph weight60. The real center μ has a=1/3. Thus for integer a,

    ||x(a)−μ||²=60(a−1/3)²,

minimum uniquely at a=0, giving 60/9=20/3. Exact binary radius 2N/9=8/3, strictly smaller. Equivalently min E=4, since the two C=-1 contribute2 each and all others binary. Thus the exact energy cut backend certifies actual NO on a genuine feasible integer chart; no DPLL, hidden target or numerical tolerance. Direct physical binary argument also verifies NO: a∈{0,1}; if a=0 then C=-1, if a=1 then B=-1 and C=3. Neither is a physical bit word.

For a deterministic near illustration, clamp the nearest integer a=0 point giving all six B true, A/C zero, W6. Legal threshold m=4; remove B_1,B_2 (fixed actual order). R1 now has two zero rows and four count-one rows; R2 cyclic B pairs have one zero row (1,2), two count-one rows (2,3 and 6,1), and three count-two rows. Actual U=2+1+3=6, W4, within 3E=12. This is a verified simple legal near word, not a claim optimal physical near objective and not a promised fixed-gap hardness control. The NO construction only tests exact solver scope.

## 6. Boundaries and intended integration

All lattice structure is on actual physical coordinate directions; no claim that any arbitrary signed source has the same positive regular Ax=1 energy identity. For an actual target-safe integer chart the exact feasibility statements are sound; on near words the original/lifted necessary equalities need not hold, so a failure to find small integer excess is not a near lower bound. Positive integer-energy certificates always decode to actual physically checked legal words by §1. A high-dim basis need not be obtuse or admit an easy sign gauge, and no generic favorable GS trace or low coefficient modulator has been proved.

The preceding all-prime lattice closure supplies a potentially stronger target-safe chart and exact physical subgroup basis; one may recompute the geometry after its reductions. The C4 tripartite Latin gradient-kernel family is another potential natural obtuse-superbasis case when the **full integer kernel** is verified as saturated graph gradients: connected graph vertex potential columns have pair dot minus number of actual directed materials between the vertices, since gauge signs square to1, and total sum zero. No reliance on that additional family for the theorem here. This integrates integer lattice saturation, Euclidean excess, and exact physical graph-tension cuts without inferring a universal native or source solver.
