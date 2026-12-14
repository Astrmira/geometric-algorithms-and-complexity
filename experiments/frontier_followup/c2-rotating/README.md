# C2: even freely rotating centre lines cost Ω(d^{3/2}) bits on the digit table

For the depth-d even-block incidence table of [85](../../../notes/85_parallel_ball_grid_precision.md), suppose **only** that for each vertical address t the centres of its queries, as the horizontal address s varies, lie on a line. These lines can be skew; both their directions and positions are free, and every radius is free. Then the maximum rational coordinate cost is Ω(d^{3/2}), even counting only data points, or only queries (centres and squared radii). This excludes logarithmic precision for this route. It neither requires parallel lines as in [90](../../../notes/90_parallel_centers_arbitrary_radii.md), nor prescribes power scores. It does not exclude a different table or nonlinear centre fibres. Even for this class there remains a gap to the O(d²) construction of [49](../../../notes/49_congruent_balls_tangent_to_a_line.md).

The key is to quotient by a fixed **data chord** rather than the rotating query lines. Two early normals in that quotient then constrain the rotation well enough on later levels to recover a single usable metric.

## Setup

Assume along a sequence that b=o(d^{3/2}) bits suffice. As in 90 we may take both sides of bounded algebraic degree and height 2^O(b), so any constant-size rational or square-root computation used below has nonzero magnitudes between exp(±O(b)). For short queries, choose short data by the active-sphere argument of 90, unaffected by line directions. For short data use the other elimination argument of 90 **separately for each t**: write the centre as V+x_s u, one component of u equal to 1 and corresponding component of V zero. With the free power constant for each s, eliminate its constant and x_s by linear inequalities, then the two free V coordinates jointly across s. Open feasibility (shrink balls first) allows a short direction in the remaining two parameters by the fixed-degree root separation argument there, then short back-substitution. Each query has a hit in the subtable used below.

Take the full q-ary subtable of 85 with q a sufficiently large **fixed** power of two, say 2^20 (group 21 bits, reserving the parity bit on each axis); write m=Θ(d) for its depth. The horizontal tree has leaf blocks of height 0 and root of height m; vertical blocks at level i are prefixes of length i. Every pair of blocks at the same level has a point, hit exactly by their product. In particular there is an anchor p_s for each horizontal leaf, hit for every t there and at no other horizontal address.

For fixed t write its line V+ℝu with unit direction u, and put a=u·p, f=|p|²−2V·p. Membership is f<L_s(a) for affine lines L_s. At its anchor each L_s beats all others strictly. Thus as in 90 the anchors have distinct a, form a strictly convex lower chain in (a,f), and every horizontal block is contiguous: a line intermediate in slope beats the lesser of the outer two everywhere. These orders can depend on t.

For an internal horizontal block I let L(I) be its a-span and H(I) its maximum vertical deficit from its endpoint chord. Both are positive. H is monotone under inclusion and the sum of H over children is ≤2H(I): detrend by the parent chord and use total variation along the convex chain. L sums to at most L(I). We use no endpoints of the tree near the leaves.

## A common horizontal path, with a large vertical population

Choose a uniform random horizontal path, denoting its blocks by I_i. Put h=⌊√m⌋. In [m/2, 9m/10] place disjoint windows of five levels f₀,i,h₂,j,l at offsets 0,h,2h,3h,4h from their start, consecutive windows separated by at least h and with Θ(√m) windows in total. All levels listed over all windows are called sites.

Here are detailed selection rules; all little-oh errors are uniform. At each of the four noninitial sites v of a window require:

* I_{v−1} has at least four siblings on each side in I_v and I_v has at least one sibling on each side in I_{v+1}.
* All children of I_v and of I_{v+1} have L,H at least exp(−o(h)) times their parent's corresponding quantities.

At w=v−⌊h/2⌋ additionally require I_{w−1} has a sibling on each side in I_w and every child of I_w has L ≥exp(−o(h))L(I_w); require H_v/H_w ≥exp(h/3). At f₀ also require this child width condition for I_{f₀}. Also require L(I_{l+1})/L(I_{f₀}) ≤ exp(o(m)). Require a log H increase ≥c h between consecutive sites, including across windows where both are used, for an absolute c>0.

To see the abundance, first fix t. The first requirement fails with probability ≤12/q per site. Conditional on a visited parent with a deficient child (log drop >ρ h), that child is picked with probability at least 1/q. The log drops on a path total O(b) down to height one. To ensure sparse sites do not collect them all, choose also the window start offset uniformly modulo 5h (use starts spaced 5h, discarding partial windows). Thus the expected fraction of violating sites is O(q b/(mρh))=o(1) for sufficiently slowly vanishing ρ. The window L requirement with tolerance ρ m fails in at most O(b/(ρ m))=o(√m) windows by the same telescoping, allowing constant overlap. Finally for any two successive sites the expected H ratio, smaller over larger, is ≤(2/q)^h by conditional expectation. The half-step condition has the same estimate with ⌊h/2⌋ steps. A union bound gives the asserted increase with probability 1−o(1), say with c=1. Averaging also over uniform t, fix offset and horizontal path so that a positive fraction of all t pass all H increases and have ≥90% good windows. This uses Markov's inequality on the failed fraction.

Group these t at only polynomial cost. For each relevant I choose once a maximum-volume basis of the vectors (1,p_s,|p_s|²) within their span (at most five vectors). All other such vectors have coefficients of absolute value ≤1 in that basis by replacement. Hence the maximum pair a-difference and maximum absolute doubled triangle area in the (a,f) plane on the basis approximate the full maxima within factors 25 and 125, by multilinearity in these lifted rows. The latter full maximum is between LH and 2LH by detrending. Record signs and dyadic magnitude bins of those basis differences and areas, and the order of one representative per sibling, for the path blocks and all their children. These tests have polynomially many joint outcomes in m: they are signs of polynomially many bounded-degree polynomials in six variables u,V (all nonzero magnitudes have O(b) log range); lift to the fixed list of monomials and use the face count of a hyperplane arrangement. Take a group T of relative size ≥1/poly(m), and one member t₀. All L,H estimates for t₀ transfer to T up to fixed factors, and the sibling orders transfer exactly. Keep its good windows. Denote H(I_v) for t₀ by H_v.

## Two common quotients

For each good window take one anchor in every other child of I_{f₀} in the t₀ order. Two such anchors A,B have distance ≤diam(I_{f₀})/4 by partitioning a bounding cube into 8³ cells. A whole child separates them, so |u·(B−A)|≥exp(−o(h))L(I_{f₀}) for all t∈T. This gives the local chord. Also take a global chord from two anchors in I_1 at distance ≤diam(I_1)/4, below every window. For either chord put O=(A+B)/2, e=(B−A)/|B−A|, ℓ=|B−A|/2, Z=orthogonal projection of p−O on e⊥, r=|p−O|. The direction u is never perpendicular to e. Let O+P_t be the intersection of the t-line with the perpendicular bisector of AB. Then the secant through A,B evaluated at a minus f(p) is exactly

    D_t(p)=2P_t·Z−r²+ℓ².

Indeed changing V to O+P_t only subtracts an affine function of a, and the new secant is constant. This is a genuine two-dimensional quotient independent of the direction choices.

For each noninitial site v in a retained window and each occupied vertical prefix J there let p be the point for I_v × J. In both quotients, with some uniform ε_m→0, put g_v=H_v exp(−ε_m h), W_v=H_v exp(ε_m h). Then

    g_v ≤ D_t(p) ≤ W_v    (t in J∩T),
    D_t(p) ≤ g_v/4        (t in T outside J),
    |D_t(p_s)| ≤ W_v      (every anchor of I_{v+1}, t in T).

Details: on a match, a is bracketed by the neighbouring nonhit anchors outside I_v by comparing the boundary hit lines with their neighbours. Detrend by the I_{v+1} chord. The reference endpoints lie inside I_v at distances ≥exp(−o(h))L(I_{v+1}) from the outer ends, so the detrended secant slope is bounded by exp(o(h))H_{v+1}/L(I_{v+1}) by convexity. This gives both upper estimates, since on a match f is at least both nonhit lines at the extreme anchors of a neighbouring sibling outside I_v. Choose the left sibling if a lies at or to the right of the reference endpoints’ midpoint, otherwise the right sibling. Beyond the sibling span its two lines together dominate its secant by comparison at their respective anchors. That secant has detrended slope bounded by H_{v+1}/L(sibling), as needed.

For the lower bound when a≥a_A (orient A,B in increasing order for this t), take a matched line in a sibling strictly left of I_{v−1} with another sibling K in between. This line lies below all K anchors. From the first K anchor to a deepest-deficit K anchor its slope is bounded above by that first secant slope (compare also with its own earlier anchor and use convexity). Thus at the last K anchor it trails by ≥H(K), and the deficit persists at A and along the reference secant to the right. Use the reflected argument for a<a_A. Finally on a miss the two reference lines dominate their secant outside AB's projected interval. Inside it, detrend on I_w with w=v−⌊h/2⌋. Both reference endpoints lie in the interior child I_{w−1}; their supporting slopes after detrending have magnitude ≤exp(o(h)) H_w/L(I_w) by comparing with the two outside ends. Thus the secant exceeds those lines by at most exp(o(h))H_w, which gives the miss estimate by the half-step condition.

## Typical magnitudes and normal arcs

Write R for the maximum distance to O among parent anchors (so ℓ≤R), and fix a small absolute κ>0, say 0.01. Except for exp(2κm+o(m)) prefixes per tested site and chord,

    r > exp(κm) max(R,√W_v).

Here are the counts. Write W=W_v, g=g_v. Take one t in each J. Its advantage for 2P_t·Z against all outside representatives is ≥g/2. If R²≤16W and r is small as above, |2P_t·Z|=O(exp(2κm)W). Group P_t by dominant signed coordinate, writing it as x(1,y) in that chart with x positive, isolating zero separately. Bin x multiplicatively at relative step c' exp(−2κm)g/W with sufficiently small absolute c'. At most two representatives per bin: for three, the middle y representative has one extreme whose normalized projection on its Z is no worse; restoring x loses <g/2. There are O((1+b) exp(2κm) W/g) bins.

Otherwise take an anchor at radius R. Because the chord length is at most one quarter of parent diameter, ℓ≤R/4. Thus x_t=2P_t·Z(anchor) lies between (3/4−1/16)R² and (1+1/16)R² with span ≤2W. Divide D_t(p) by x_t. This is a constant plus a multiple of a second linear coordinate divided by x_t, plus (ℓ²−r²)/x_t. Comparing representatives of the same sign of that multiple in the unfavourable order gives separation Ω(g exp(−2κm)/R⁴) of their reciprocal x-values since the own normalized advantage is ≥g/(3R²). The reciprocal span is O(W/R⁴), proving the count.

For remaining prefixes put z=|Z|, n=Z/z, support S(n)=max_{t∈T} P_t·n. The match and miss inequalities show z>0,

    S(n) ≍ r²/z,

and n maximizes only within the given prefix (meaning every maximizing index belongs to that prefix). To compare supports use the arc marking of 85: for every dyadic λ in the exp(±O(b)) range of these positive supports, mark the boundary of the union of arcs P_t·n≥λ/2 over |P_t|≥λ. Each contributing arc has length ≥2π/3, so O(1+b) marks suffice. Include quadrant boundaries. Within a connected arc avoiding them all, these support values differ by at most four, by taking λ just below the larger one.

At any tested level the directions maximizing within a prefix, including all directions tied with it, form a connected arc: its projected points are strictly separated from all others by the D inequality, so the corresponding vertices of the planar polygon are contiguous. A mark is met by at most two such arcs, since an exposed edge has two ends and a shared endpoint cannot belong to different prefixes. There are exponentially many occupied prefixes already at the first tested level, so the polygon is two-dimensional. Hence, except at O(1+b) prefixes at the first tested level, all descendant tested normals in that quotient have comparable support and lie in one quadrant. Apply this once globally and once per local window starting at i.

For two tested levels a<b' separated by ≥h, discard descendants containing either of the two P extremes perpendicular to n_a in each a-prefix. Any remaining descendant has

    z_{b'}/z_a ≥ g_{b'}/(4W_a).

Indeed along n_a the within-prefix span is ≤W_a/z_a, and in the perpendicular coordinate choose the extreme favourable to the descendant functional. Compare with its required advantage g_{b'}/(4z_{b'}). This estimate applies in any simultaneous invertible linear change of P and inverse-transpose change of Z. The ratio tends to infinity exponentially in h by the H increases (all sites on the grid were used for the H comparisons). Consequently r increases by an unbounded factor on surviving pairs, since supports are comparable.

All these exceptions are negligible for uniform t in T. A prefix at height v has probability ≤poly(m)q^(-v), so the magnitude and arc exceptions vanish even summed over all sites. The two-extreme exception for each pair costs ≤2 poly(m) q^(−h); use every pair globally and within windows. We may therefore take one path with all these properties, subject also to the later arc exception below.

## Freezing a metric using the first two sites

The global log r range is O(b), so on some retained window the global log r increase i to l is O(b/√m)=o(m), by the global monotonicity. The same holds locally: the chord centres differ by at most twice the local parent radius at each level and hence negligibly relative to r. In the rest of the proof use the local chord.

Write d_t=u/(u·e)−e in the quotient plane, and x_v=e·(p_v−O). For any t in a tested matching prefix v of this window,

    |x_v + d_t·Z_v| ≤ L(I_{v+1}) / |u·e|
                      ≤ exp(o(m)) R_v ≤ exp(−κm+o(m)) r_v.

The first inequality is horizontal bracketing, the second uses the local chord choice, the window L ratio and |A−B|≤2R_v. Write M_v=r_v/z_v≥1. Then M_v≍S(n_v)/r_v, so M_i≫M_{h₂}≫M_j≫M_l (successive ratios tend to infinity), but all ratios are exp(o(m)) in this window. Fix any t* in the h₂-prefix, chosen by a deterministic rule per prefix. Comparing with the path leaf t gives

    |(d_t−d_{t*})·n_v| ≤ exp(−κm+o(m)) M_i,     v=i,h₂.

These estimates extrapolate to j,l at constant cost. In fact |d_t·n_i|≥M_i/2 since |x_i|/z_i=√(M_i²−1), while the three later absolute projections are o(M_i). Thus |det(n_i,n_{h₂})|≥c M_i/|d_t|, by the common quadrant and the chord distance bound. Every pair among the four has determinant at most 4M_i/|d_t| by decomposing along d_t. Cramer's rule proves the assertion. In particular

    |x_v+d_{t*}·Z_v|=o(r_v),          v=j,l.

Use the positive square root B of Id+d_{t*}d_{t*}ᵀ and replace Z by BZ, P by B⁻¹P. Thus |BZ_v|=(1+o(1))r_v for v=j,l. Apply the normal-arc test in this **one** metric on all descendants of the h₂-prefix, starting at j, restricting P to that prefix. The transformed supports have the same exp(±O(b)) range since B has constant-size algebraic expressions; the two-dimensional polygon condition holds unless there are ≤2 occupied j-prefixes there, in which case discard both. The additional exception costs O(poly(m) q^(−h)) summed over windows: per h₂-prefix only O(1+b) j-prefixes are lost. Include the two-extreme exception for this transformed j,l pair at the same cost. These choices were deterministic before selecting the successful path.

But now the transformed supports at j,l are comparable, and each is ≍r_v²/|BZ_v|≍r_v. This contradicts r_l/r_j tending to infinity. The proof uses no search or floating-point bounds.
