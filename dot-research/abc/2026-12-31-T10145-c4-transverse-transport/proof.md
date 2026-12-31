# Full-rank scalar-index transport theorem, deterministic phase-lock obstruction, and the stochastic overcomplete foliation conjecture

## A. Exact theorem for jointly independent scalar projections

Let Omega be a compact convex body with nonempty interior in R^d. Let L_1,...,L_k be affine real scalar maps, and assume their linear parts have rank k (k<=d). Their joint image R=L(Omega) is a full-dimensional compact convex body in R^k, with coordinate projections J_i closed intervals. For h->0 suppose there are finite families of open intervals W_(i,h) contained in J_i, for i=1,...,k (possibly dependent across i). A selected point x in Omega serves any demanded interval of group i that strictly contains L_i(x). Let C_h be the minimum number of selected points to hit every demanded interval.

For every fixed closed subinterval A subset of J_i, let tau_(i,h)(A) be the ordinary one-coordinate hitting number of intervals of group i wholly contained in A. Assume there are nonnegative integrable densities r_i of finite integral, such that

    h tau_(i,h)(A) -> integral_A r_i(s) ds                  (in probability) (1)

for every such A. (For deterministic families interpret (1) as numerical convergence.) Then

    h C_h -> T in probability,
    T=inf { nu(R) : nu nonnegative finite measure on R,
                   (coord_i)#nu >= r_i(s) ds for every i }. (2)

If h tau_(i,h)(J_i) has uniformly bounded moments of every fixed positive order, then every fixed positive moment power of h C_h converges to T's corresponding power. The infimum is attained. The theorem uses only the scalar local limits; it does not assume independence, Poisson windows, stationary phases, or any flexibility of locally optimal hit positions.

This gives an exact continuum transport theorem for any number of jointly independent foliation coordinates (e.g. any two genuinely transverse scalar maps in a two-dimensional convex shape domain). It is not a theorem for three or more scalar maps of rank two; that is fundamentally different, as the deterministic phase-lock counterexample below shows.

### A1. LP feasibility, lower bound

The image R is compact convex with full-dimensional interior, since the joint affine linear map has rank k and Omega has interior. For every i, choose two points of R realizing the endpoints of J_i; their connecting segment, parametrized affinely by coordinate i, gives a continuous selection from each s in J_i to a point of R. Push the measure r_i(s) ds along this segment and sum over i. Result is a finite nonnegative measure on R whose i-th marginal dominates r_i(s) ds. Thus T finite. The feasible set is weakly closed among measures of bounded mass: marginal domination against continuous nonnegative tests is a family of closed inequalities. Weak compactness of finite measures on compact metric R with bounded mass and continuity of total mass give attainment of the infimum.

Any finite selected point cover induces empirical measure nu_h=h sum delta_(L(x)) on R. For each compact scalar interval A, its i-th marginal gives mass at least h tau_(i,h)(A) to A: points whose coordinate lies elsewhere cannot hit an interval wholly contained in A. By (1) this approaches the compulsory lower mass with probability tending to one. Take a countable dense endpoint bank of closed intervals in each J_i (including endpoints of domain). The associated exact marginal mass inequalities on closed intervals imply domination against r_i(s)ds on all Borel sets: approximate open intervals by increasing closed bank intervals, sum disjoint open components, and then use outer/inner regularity of finite measures. Hence on compact R the exact LP is equivalently those countably many closed-set lower inequalities.

To justify the probabilistic liminf without assuming convergence of empirical measures, fix any c<T. The weakly compact space of nonnegative measures of mass<=c contains no measure satisfying all those constraints. Since each closed-set lower bound defines a closed subset (Portmanteau upper semicontinuity of mass of a closed set), finitely many already incompatible by the finite intersection property. They remain incompatible under sufficiently small additive relaxations of their demanded masses, otherwise weakly limit a sequence satisfying increasingly tight relaxations. By (1), whp every actual cover's empirical measure satisfies all these finitely many relaxed constraints. Thus no cover of normalized mass<=c then exists. This proves the lower in (2). The same reasoning works deterministically when the local limits are deterministic.

### A2. Contract the optimal measure into the interior, preserving marginal mass up to L¹ error

Take an optimizing nu on R. Fix interior y0 with Euclidean ball B(y0,rho) contained in R, rho>0. For epsilon in (0,1) apply homothetic contraction

    T_eps(y)=(1-eps)y+eps y0.

By convexity the closed eps rho-ball around every point of T_eps(R) is contained in R: simply express such a point as (1-eps)y+eps (y0+v) with |v|<=rho. Let nu_eps=(T_eps)#nu; same total mass T, support lies at positive distance at least eps rho from R's complement.

On coordinate i the contraction is the one-dimensional affine map s->(1-eps)s+eps y0_i. Hence its marginal still dominates the pushforward of r_i(s)ds, with transformed density

    r_i^eps(s)=(1-eps)^(-1) r_i((s-eps y0_i)/(1-eps)),

understanding r_i as zero outside J_i. It converges to r_i in L¹(R) as eps->0, by continuity of translations and dilations of integrable functions (approximate by continuous compact support). No regularity or absolute continuity of the remainder of the optimal transport marginal is assumed; singular surplus mass only helps.

### A3. A finite macro-transport slot assignment that accommodates arbitrary hit positions

Fix eps>0. Partition each J_i into finitely many disjoint half-open bins (with the last endpoint included), of length at most delta, with sqrt(k) delta < eps rho. Their closures are the corresponding fixed closed subintervals for the local hitting limits. Consider the product bin boxes B_a in R^k, with disjoint assignment of measure at boundaries. Whenever nu_eps(B_a)>0, choose one point of its support within that bin (or use a convergent support point in its closure). The entire closed product bin box lies in R, since every tuple in that box has Euclidean distance <=sqrt(k) delta from that point, and the support is inside T_eps(R) at distance eps rho from the complement. THIS determinate all-tuples compatibility is where full rank and full-dimensional interior are essential.

For every product box B_a make floor(nu_eps(B_a)/h) integer slots, each with that prescribed vector of coordinate bins. Total slot count <=T/h. In coordinate i and bin b, gather the list of slots whose i-th bin is b; its capacity c_(i,b) differs from nu_eps's i-th marginal mass of b divided by h by at most the fixed number of product boxes (round-down errors only). Separately take any minimum scalar cover of group i's intervals wholly contained in bin closure, deleting unused hits and putting all useful hit positions within the bin closure. Its list size H_(i,b)=tau_(i,h)(bin closure); different bins may be treated as separate lists even if a boundary hit is duplicated. By (1),

    h H_(i,b) -> integral_b r_i(s) ds

since endpoints have zero density mass.

Independently for each coordinate i and each bin b, assign as many of that bin's listed hit positions as possible, arbitrarily one per available slot c_(i,b). If slots remain, fill their i-th coordinate with any dummy position in the bin's closure. If hit positions remain, set them aside. After all coordinates are assigned, each product slot specifies one full tuple in its bin box, which by construction is entirely in R. Thus it is the true image of at least one point of Omega. Choose one such point for each slot; all assigned hits are now genuinely realized simultaneously. Every still-unassigned hit position in a single coordinate can be realized by one additional selected point (it lies in that coordinate's actual projection J_i). The number of these extra points is sum_(i,b) (H_(i,b)-c_(i,b))_+.

We have the exact deterministic count bound for these interval lists:

    #points <= T/h + sum_(i,b) (H_(i,b)-c_(i,b))_+.

Any demanded interval not wholly contained in one bin crosses a partition cut in its open interior; one additional selected point per coordinate cut, with projection equal to that cut, covers it. This costs only O_eps,delta(1) at the fixed macro partition. Intervals ending or starting at a cut without straddling can be treated by their single containing bin. Thus the constructed actual complete cover obeys the same bound plus that fixed number.

Multiply by h, use the finitely many local hitting limits and bounded slot rounding errors, giving a limiting upper in probability at most

    T + sum_(i,b) ( integral_b r_i(s) ds
                         - (coord_i)#nu_eps(b) )_+
      <= T + sum_i ||r_i-r_i^eps||_1.

Here bin sets are disjoint, and nu_eps dominates the contracted density on each. Let epsilon->0 (for each fixed epsilon first choose its fixed fine delta and send h->0). The right side tends to T. This proves the upper in (2), with no assumption on how the hit positions are distributed *inside* each small macro bin. No matching theorem or independence is needed because every tuple in a transport-positive bin box is valid.

Finally the global cost C_h is at most the sum of individual one-coordinate hitting numbers: realize each scalar hitter by some point of Omega separately. Hence the hypothesized all-order uniform moment bounds for those functions imply uniform integrability of all fixed smaller moment powers of h C_h. This proves the stated moment convergence.

## B. Deterministic failure for overcomplete maps despite a smooth feasible transport plan

Consider Omega=[0,1]^2, three scalar maps L_1(x,y)=x, L_2(x,y)=y, L_3(x,y)=x+y. Their linear parts are pairwise nonparallel (genuinely transverse in pairs) but rank two jointly. Let h=1/n and e=1/20. For each of the first and second groups take n disjoint open intervals of radius e h centered at

    (i+1/4) h,   i=0,...,n-1.

Each lies inside [0,1]. Their local normalized hitting profile is r_1=r_2=1 on [0,1].

For the third group take intervals of radius e h centered at selected INTEGER grid positions k h, 1<=k<=2n-1. Select positions so their normalized empirical measure tends to the triangular density

    r_3(s)=s for 0<=s<=1, 2-s for 1<=s<=2, zero else.

Here is a fully deterministic explicit rule. Around each integer grid center k h take its length-h cell ((k-1/2)h,(k+1/2)h). Include its center if

    floor(n integral_(h/2)^((k+1/2)h) r_3(s) ds)
       - floor(n integral_(h/2)^((k-1/2)h) r_3(s) ds) = 1.

Each difference is 0 or 1 because r_3<=1 and the cell width h; there are exactly floor(n(1-h²/4))=n-1 selected positions (discarded edge half-cells each have triangular mass h²/8). The intervals are disjoint and all lie in [0,2]. For every fixed macro interval, the selected center mass divided by n converges to its r_3 integral by telescoping floors with O(1) boundary cell error. Requiring the tiny intervals wholly contained in the macro interval instead of just their centers changes at most O(1) counts. Thus all three groups satisfy the same local hypothesis (1).

The marginal transport LP has value 1: the pushforward of ordinary uniform probability on the square gives exactly the two uniform and one triangular marginals, and total mass must be at least either unit marginal integral. This is a smooth full-dimensional feasible underlying shape plan, not dependent on a singular boundary coupling.

Yet NO point of the square hits all three families at once. If it hits an x interval and a y interval, its sum lies within 2 e h of a half-integer grid position (i+j+1/2)h. Every z interval is within e h of an integer grid position. Since 3e<1/2, these possibilities are disjoint. Every point hits at most one interval per family because intervals within a family are disjoint; hence at most two of the total 3n-1 demanded intervals. Therefore C_h>=ceil((3n-1)/2) and liminf h C_h>=3/2>1. All individual local rate limits and pairwise transverse maps hold, but the transport theorem fails when the joint index image is lower-dimensional and microscopic phases are deterministically locked. This is a concrete obstruction due to overcomplete coordinate arithmetic; it does not use any color restrictions. Merely assuming independence in the formal probability-law sense would not exclude deterministic processes. Genuine stochastic phase freedom is the property needed in the conjecture below.

## C. Bold stochastic transverse foliation conjecture (UNPROVED)

**Natural main conjecture (unmarked).** Let Omega be ANY full-dimensional compact convex body in R^d, d>=2. Let finitely many affine scalar maps L_i have pairwise nonparallel nonzero linear parts, possibly overcomplete k>d with arbitrary linear dependences among larger subsets. For each i independently take a Poisson process of open intervals in its scalar coordinate, with physical intensity

    (4/3) h^(-5) w_i(s) ell³ ds d ell,

where w_i is a fixed continuous nonnegative bounded intensity profile on its compact projection J_i, and require all intervals wholly contained in J_i. A point in Omega simultaneously hits any of these intervals containing its corresponding L_i value. Then as h->0 the EXACT minimum shared point count normalized by h converges in probability (and all fixed positive moments) to

    inf { nu(Omega) :
        (L_i)#nu >= c_* w_i(s)^(1/5) ds for ALL i }.          (3)

In particular no additional leading loss of microscopic compatibility survives genuine independent random local renewal patterns once directions are pairwise transverse, even when their joint coordinate tuple obeys arbitrarily many deterministic affine constraints. The full-rank theorem proves this for k<=d independent linear parts, and the local renewal theorem proves each marginal. But the deterministic phase-lock example proves that a purely measure-theoretic, arbitrary-window argument is impossible in the overcomplete regime. The conjecture is expressly about the independent stochastic law, not a rephrasing of that deterministic theorem.

**Stronger marked version, with regular joint shape-color cells.** Suppose in addition the physical domain carries one simultaneous finite joint label cell, drawn from a finite collection of compact convex full-dimensional cells (with possibly shared boundary; a boundary point may carry a chosen cell label). Each cell gives a prescribed point color for each foliation i. At foliation i use independent marked interval Poisson processes of profiles w_(i,S)(s) for allowable color subsets S, as in c4_weighted_mark_pressure_capacity_final. The conjectured shared cost is the infimum total mass of a measure nu over these joint shape-color cells, subject to every local FULL weighted pressure constraint:

    sum_c integral a_c(s) d((L_i)#(nu|_(color i=c)))(s)
        >= integral P_(w_i(s))(a(s)) ds

for every i and every continuous nonnegative vector of color weights a(s). At minimum conjecture sufficiency whenever such measure optimum can be approximated in mass by transport plans absolutely continuous with bounded continuous densities on compact subregions of interiors of the joint cells, and with arbitrarily small strictly slack local capacity approximation. The precise weighted pressure object is the fully characterized single-foliation capacity convex region; using only subset-packing inequalities is known FALSE even on a real C4 oval. This stronger marked conjecture is not asserted for singular lower-dimensional common color feasibility sets or arbitrary discontinuous physical labels. The unmarked main version (3) itself requires no such auxiliary regularity clause; its optimal continuum measure can be contracted into the domain interior at arbitrarily small marginal L¹ deficit as in A2.

### Why this would be a deep universal principle, rather than another local bound

It would say there are exactly two levels of geometric information needed for random fine-scale hitting across many foliation directions: complete local stationary covering pressure within each direction and ordinary continuum compatibility across directions. All otherwise complicated joint microscopic hitting trajectory constraints would wash out statistically if directions are genuinely transverse. This links stochastic renewal/coverage, multi-marginal transport, high-dimensional convex geometry, and sparse-codegree random hypergraph matching. For C4, it would give a plausible route to the leading coefficient for many nonparallel conic index families after resolving the genuine physical local mark feasibility sets. Conversely a counterexample with independent true random interval windows would reveal a new form of stochastic frustration unlike simple deterministic arithmetic phase locking or the local three-mark pressure obstruction. No evidence threshold or existing proof is asserted.

### Possible mechanism and known serious gaps (not claimed steps)

1. At a fixed large microblock scale L h, choose minimum local scalar hitting positions. Each finite continuous Poisson block configuration admits optimal hits with nonempty open flexibility neighborhoods: choose distinct points avoiding all finite endpoints and shrink their neighborhoods inside every assigned request. For fixed L, a sufficiently small cutoff delta h leaves only a small fraction of pathological very narrow flexibility neighborhoods in expectation (bounded finite block counts, dominated convergence). Cover those exceptional hits separately at a small additional rate. Cross-block windows cost one per cut, O(1/L) rate. For each group we are left with locally random disjoint hit slots of width at least delta h, with near-optimal density.

2. Approximate an optimal macroscopic transport by smooth interior mass, add dummy slots in each coordinate to match any surplus transport marginal (so every group has about the same total number of desired slots), and build a k-partite hypergraph whose vertices are the groups' real/dummy slots. A hyperedge is a tuple of slots with nonempty common physical preimage. Unlike A3, overcomplete coordinate image prevents arbitrary bin-box assignments.

3. If the transport is sufficiently regular, a plausible weight on feasible edges is the transported shape volume of the intersection of all their strip slots, normalized by their local slot widths and marginal densities. Each vertex should see approximately unit fractional degree: conditional on one strip, other independent slot fields vary on its (d-1)-dimensional transverse fiber. Pairwise nonparallel normals mean a second strip cuts its volume by another factor h. Thus pair-codegrees should be O(h) relative to unit degrees, while actual incident edge counts grow approximately h^(1-d). This is the type of regime where near-perfect hypergraph matching by iterative randomized rounding/nibble might be possible. A near-perfect matching would use about one global point per transported slot unit, leaving only o(1/h) real slots to separate cover.

4. This is NOT a proof. Serious tasks include a genuinely stationary/mixing construction of slot flexibility fields with actual local optimum costs (fixed deterministic microblock boundaries can themselves create phase resonance), rigorous uniform or almost-everywhere fractional vertex degree control under high-order dependent transverse strips, rounding variable weights without losing matching density, and removing interior/regular transport approximations when the optimal measure concentrates near facets or lower-dimensional surfaces. For marked cells one additionally needs compatible local randomized capacity policies with the specified marginal color distributions. None of these can be assumed from scalar local factorial convergence alone. In actual C4, different atom processes become independent under Poissonization but their scalar index maps are nonlinear pencil ratios, and some fibers may be tangent, coalesce, or carry real full-outside mark restrictions; extending an affine transversality theorem to that geometry would be subsequent work.

### Deliberate danger tests

- The explicit deterministic three-grid phase-lock counterexample in B defeats any argument based on local density alone, even with uniform smooth transport plan. An actual proof must use stochastic microscopic phase freedom.
- Among directions with an exact rational linear dependency of length 3 or more, deterministic block partition phases can align in a way that makes candidate hyperedges sparse. Independent Poisson processes may remove it; merely conditioning on one random global phase per family may not suffice. Test random block offsets/renewal partitions rather than silently impose equidistribution.
- If marginal optimal transport forces support on a lower-dimensional facet of the convex coordinate image, many nominally feasible microscopic tuples can be blocked. A2's contraction and small-deficit repair is promising, but in the overcomplete regime must be combined with regular density and near-optimal macro matching, not copied verbatim.
- At zero densities or at domain endpoints interval slots thin out; local/dummy imbalance and mass regularization must remain controlled without artificial positive lower bounds. The conjecture includes vanishing continuous profiles precisely because atom densities often do.
- The physical three-hyperbola example already exhibits genuine additional pressure where allowable color sets differ, even though indices coincide. It rules out extending (3) by merely decorating transport with subset-packing inequalities. The stronger marked form uses full local capacity for this reason.

The conjecture should be pursued as a general mathematical framework independently of the C4 original finite-shape questions. Its failure would be equally informative, especially if the obstruction occurs in a simple smooth convex domain under independent Poisson windows and pairwise transverse affine maps.

## Native controls

Standard-library Fraction checker verifies exact arbitrary-bin tuple feasibility and slot-deficit arithmetic on 450 random finite simplex transport banks (dimensions 2,3,4), 13,411 actual tuple slots, 34,856 assigned coordinates, 9,795 explicit remaining deficits, and the deterministic phase-lock obstruction for five integer n levels with 12,089 first/second grid pair checks and 168 selected triangular z slots. Replay python check.py -> MATCH 450 13411 34856 9795 5 12089 168. These are finite arithmetic controls for theorem A and counterexample B, NOT evidence offered as proof of conjecture C.

Dependencies for stochastic local rates and context: c4_line_conic_renewal_single_atom_constant_final/proof.md, c4_weighted_mark_pressure_capacity_final/proof.md and c4_true_guard_mark_pressure_final/proof.md; actual strict marked-LP failure c4_three_atom_physical_pressure_strict_lp_final/proof.md. The full-rank transport theorem here is purely deterministic conditional on scalar rate limits; the stochastic overcomplete statement is new conjectural direction.
