# A1/A3 bridge: exact plane external λ-sink graph optimization by inversion and Apollonius projection

## Result and precise scope

Let P be N distinct planar sites, with rational coordinates, and let λ>1 be rational. A directed or undirected straight-line graph has the **external λ-sink property** if for every query z∈R² and every source s∈P satisfying

    ||z−s|| > λ min_{p∈P} ||z−p||,

some available outgoing neighbor v of s strictly decreases distance to z. Equivalently every sink of strict greedy descent, from any starting site and for any real query, is at distance at most λ times the true nearest-site distance. Finite strict descent guarantees termination. Equality with λ times the optimum is allowed at a sink. Queries at arbitrary real positions, not just stations, are quantified. At z=s the source is not bad, and no improvement is demanded. At z=p∈P with source s≠p the nearest distance is zero, so it is a bad source and ordinary station navigation is included.

For arbitrary signed rational additive edge prices and forced/forbidden eligible purchases, minimum price among **plane underlying straight graphs** satisfying this property, or exact infeasibility, is computable in

    (N+1)^{O(sqrt N)} poly(L),

and in (N+1)^{O(k)} poly(L) for fixed original onion depth k, with L rational input bit length. This follows by a new external-query local certificate using the A3 inversion convex-witness finite automaton and the previously cited annotated-triangulation global solver. The theorem applies to an undirected graph or to a directed graph, where each direction is a separate purchase and the geometric constraint is on the underlying undirected segment set (a segment with either or both arcs bought is included once geometrically). It permits separate additive prices for two arc directions, or a prescribed per-segment cost for the allowed direction choices, including paying once for the underlying stored segment. This is a theoretical exact planar index topology / storage-price optimization result with an external nearest-neighbor guarantee. It is not an assertion about high-dimensional HNSW graph constraints, beam-search behavior, empirical recall, memory locality, or latency.

One may strengthen the progress requirement by a fixed rational η≥0: at every bad source require a neighbor with squared-distance decrease strictly greater than η. The same algorithm works, including ordinary strict progress η=0. Positive margin can make an instance infeasible (e.g. a bad station query too near a source to admit such squared improvement), and exact infeasibility is a legitimate result; no existence guarantee is assumed.

## 1. Bad-source query region: open Apollonius disks

Fix one source s and translate by s, writing x=z−s, p'=p−s. This source is bad iff some p≠s satisfies

    ||x||² > λ² ||x−p'||².

Expand and rearrange:

    (λ²−1)||x||² − 2λ² x·p' + λ²||p'||² < 0.

Completing the square, for λ>1 this is

    ||x−a_p||² < R_p²,
    a_p = λ² p'/(λ²−1),
    R_p² = λ² ||p'||²/(λ²−1)².

Thus the bad query set B_s is the union over p≠s of these open disks. All centers and squared radii are rational; no square-root comparison is needed. The disks are **open**, because the approximate-distance failure predicate is strict. A query on a disk's boundary may be bad due to some other open disk, but mere tangency to one disk is not a failure. The origin lies outside every such disk: ||a_p||/R_p=λ>1. At x=p' the p disk inequality is strict for p'≠0, as required by the station case.

For positive progress margin η the strict improvement condition is

    ||x−(v−s)||² < ||x||²−η
    iff 2x·w(v)>1,
    w(v)=(v−s)/(||v−s||²+η).

Denominator is positive; the vector stays on the original ray. When η=0 this is ordinary source-centered inversion. Actual eligible neighbor rays are still distinct (the farther real site along a ray would make the edge pass through the nearer site). Even if normalization with η>0 is not globally injective on an unrestricted ray, it is injective on the eligible different rays used here. All of the previous inversion witness-polygon ordering and convexity proofs require only the ray directions and rational vectors, and thus apply unchanged. The approximate-distance bad disks themselves do not depend on η.

## 2. Constant-constraint exact disk test

For a purchased subset W of normalized improvement vectors, a bad query x is uncovered precisely when

    x∈B_s and 2x·w≤1 for all w∈W.

The non-improvement inequalities are closed, including equality because the progress predicate is strict.

We need the following primitive. Let C be a nonempty closed polyhedron in R² defined by finitely many rational linear inequalities u_i·x≤b_i. Given an open bad disk with rational center a and rational squared radius R², decide if C meets that open disk. The criterion is

    min_{x∈C} ||x−a||² < R².                     (1)

The minimum is attained (closed region and coercive squared distance). Equality is NOT a disk hit. All our polyhedra contain the origin, so nonemptiness is immediate, but the same projection primitive is applicable generally to feasible polyhedra.

The exact projection can be computed by enumerating these rational candidates, keeping only those satisfying every inequality:

- The center a itself, if feasible.
- The orthogonal projection of a onto each nonzero constraint line u_i·x=b_i, namely a − ((u_i·a−b_i)/||u_i||²)u_i.
- The intersection of each pair of nonparallel constraint lines, obtained by a rational two-by-two linear solve.

Ignore zero normal tautologies. The minimizer is among these candidates: if the center is feasible it is the minimizer; otherwise some constraint is active. If active normals span dimension one, both small movements tangent to their common line are feasible (all inactive inequalities have strict local slack), so at the nearest point the displacement from a to that line is orthogonal to it. If active normals span dimension two, the point is the intersection of two independent active lines. This also covers coincident/parallel constraints and lower-dimensional C. The squared distances of feasible candidates are rational, and comparison to rational R² is exact. This proves (1) with no numeric epsilon. For the local convex-witness tests below C has at most three inequalities, so the work per disk is constant rational geometry; checking the union requires O(N) such tests per candidate triple.

The verifier also independently checks projections by the first-order convex optimality condition: if y∈C has a−y in the nonnegative cone of its active constraint normals, then for any z∈C, (a−y)·(z−y)≤0, so ||z−a||²≥||y−a||². Conversely the actual projection has this normal-cone property. A vector in a two-dimensional finitely generated cone admits one- or two-generator representation, so enumerate active normals / pairs with nonnegative coefficients to certify projection. This is used in the direct all-neighbor oracle versus the local candidate-distance test.

## 3. Local convex-witness machine for every real query

For a fixed bought outgoing-neighbor set U use normalized vectors w(v) above and

    K = conv({0}∪{w(v):v∈U}).

The row is acceptable precisely when

    2 h_K(x) > 1 for all x∈B_s,

since appending 0 cannot affect a strict positive support threshold.

Use the same two certificate modes as A3-inversion-convex-witness-annotated-subexponential, now with continuous bad-query support tests in place of finitely many station-target checks.

**Small witness mode.** Choose at most two actually purchased outgoing neighbors. For each p≠s, check its open bad disk does not hit the polyhedron

    C = {x: 2x·w≤1 for each chosen witness w}.

This is the direct complete test for that witness subset. If no neighbor is chosen and B_s is nonempty, C=R² hits a bad disk and the row is rejected. If B_s empty (single site), the empty row is permissible.

**Polygon witness mode.** Choose at least three actual outgoing witnesses, in cyclic angular order, with optional insertion of one virtual 0 before a specified witnessed neighbor. Require positive cross products between consecutive nonzero rays (forward gap<π), strict positive turns at all nonzero vertices, nonnegative turn at virtual 0 if inserted. As proved in the A3 packet, these conditions imply a simple counterclockwise convex polygon, nonzero strict corners and at most one collinear virtual boundary vertex. Its witness subset support is tested as follows.

For each consecutive triple (a,w,b), with w a strict corner, its normal cone is

    C_w = {x: x·(a−w)≤0, x·(b−w)≤0}.

For each bad disk of p≠s apply (1) to

    C_w ∩ {x: 2x·w≤1}.

Reject if any open disk hits. This checks every possible real query in that corner's support-maximizer cone. A strict virtual-origin corner uses exactly the same test; since 2x·0=0, its non-improvement half-plane is tautological, so it forbids any bad query in its cone. If virtual 0 is a zero-turn collinear point between its two opposite-ray real endpoints, omit its cone test: if any direction actually maximizes support at 0, those two real strict endpoints also maximize and their tests suffice. We do not use the strict-corner cone characterization at that collinear point.

The same support argument yields soundness: if there were any bad query not improved by a selected witness, its support maximum on the chosen polygon would be ≤1/2, attained at a real strict vertex or strict virtual 0 (or collinear 0 whose real endpoints also maximize). The corresponding projection test would hit that bad disk and reject. Conversely if all polygon tests pass, every bad continuous query is improved by a chosen actual witness; the remaining bought neighbors only add possible improvements.

Completeness uses actual K. If K has ≤2 nonzero extreme points, their direct small test covers all bad queries when the row is feasible. Otherwise choose its nonzero extreme vertices and insert virtual 0 precisely if 0 lies on K's boundary, either as a strict corner or in a boundary edge. The polar order, missed angular gap and local turn conditions are exactly the previous convex-witness proof. Each normal-cone test passes because in a feasible row every x∈B_s has actual maximal support >1/2. Collinear 0 is handled by its real endpoints as above. This includes continuous x on normal-cone boundary rays, because the cone inequalities are nonstrict and strict progress is checked for every such x.

The finite-state scan is the identical small/polygon machine: persistent mode and optional marker-neighbor guess, endpoint-specific witness bit on each purchased outgoing edge, first two and last two witness/virtual labels, capped count, marker-present flag. Append checks the new adjacency and completed triple using the disk-projection tests; terminal closure checks the remaining triples and marker status. Small mode retains up to two labels. State count O(N⁴) times a constant, guess choices O(N); each triple predicate is polynomial input time and can be cached. This is a general polynomial-size local certificate for *all real external queries*, not an approximation by finite query sampling.

## 4. Global plane topology optimization and the directed purchase case

Apply the exact annotation reduction and weighted separator algorithm in A3-inversion-convex-witness-annotated-subexponential, now with the above local tests. For general-position stocks use an actual geometric triangulation. For degenerate stocks use the established structural-only rational perturbation preserving original eligible conflicts, true purchased angular scans, hull order and onion depth. All true disk centers, radii, normalized vectors, support tests and prices are computed from unperturbed P. An originally ineligible structural edge is never purchasable.

For an undirected graph, each structural edge has bought/not-bought bit and may carry its two independent endpoint witness bits, requiring witness only on a bought edge. For a directed graph, the structural segment uv has two separate purchase bits δ_uv, δ_vu. At source u process v as a candidate witness only if δ_uv=1; an incoming-only arc (δ_uv=0, δ_vu=1) is identity for u's outgoing scan. Similarly at v. Witness bits may independently be yes/no at the two sources, but witness implies that source's outgoing arc was purchased. Thus no incoming arc falsely improves a query from its head. Both purchased directions use the same geometric segment in the plane; an arc direction never changes the crossing constraint. An allowed price table c_uv(δ_uv,δ_vu) with c_uv(0,0)=0 gives the original underlying-pair price, including separate additive arc costs or charging once if at least one arc is present. Undirected purchases simply restrict direction bits equal. To enforce any forced direction, its underlying segment must appear structurally (forbid crossing structural edges and maximality), and its orientation-specific purchase bit is required. Opposite arcs can coexist without geometric overlap penalty because they are one segment; different original segments cannot cross or overlap, and the through-site exclusion applies to the segment regardless of direction.

At a structural triangle corner, annotate and check consecutive outgoing-ray before/after automaton states exactly as in the A3 certificate; reference wrapping closes terminal to initial, hull endpoints have their fixed scan starts/ends. Even an unpurchased structural edge or incoming-only arc is an identity along that source's structural scan, so the bought outgoing subsequence retains original order. The annotation list has polynomial size (constant exponent independent of onion depth). Local acceptance at every vertex certifies precisely the stated external λ-sink property. Every feasible plane directed/undirected graph extends structurally and has valid local witness annotations; multiple structural extensions are harmless to minimum cost. Triangle-wise prices count each underlying pair's two-bit price once: half on each incident interior triangle, full on the original hull side's single interior triangle. An exterior dummy triangle adds zero.

Use Marx–Miltzow general annotated triangulations and thin-ring algorithm, exactly the additive min-plus adaptations proved in the A3 inversion packet. Their subexponential general cost bound N^{O(sqrt N)} |L_nav|^{O(sqrt N)} and thin width bound N^{O(w)} |L_nav|^{O(w)} give the claimed times because the list is polynomial and w≤k+O(1) after the auxiliary outer triangle. All arithmetic bit costs are polynomial in rational input including λ and η. With positive per-arc lengths or underlying-segment lengths, the same upward rounding error bound as before gives relative (1+ε) approximation within the stated time and an FPTAS for fixed k. This approximation applies to edge prices, not to λ or to the certified query guarantee.

For N=0/1 there is no bad source and the empty graph suffices. For a collinear stock with N≥2, eligible plane edges are exactly consecutive segments. At query t equal to an adjacent station, source s is bad (true distance>0, nearest distance zero); any eligible neighbor away from t increases distance, hence the segment toward t must be bought outgoing in each direction. Thus the chain (both directional arcs in directed model) is the only possible plane topology, irrespective of signed prices. Directly test each row by its outgoing non-improvement polyhedron and bad disks to determine feasibility, including the possibility of infeasible positive η. Ordinary η=0, λ≥1 has the usual collinear chain guarantee. No polar hull order or structural triangulation is needed in these degenerate base cases.

## 5. Exact nearest endpoint λ=1

The same certificate can also check λ=1 without dividing by λ²−1. In that case the bad query region is the union of open halfplanes

    2 x·(p−s) > ||p−s||²,

which follows directly from ||x||² > ||x−(p−s)||². To test intersection of one such open halfplane with a closed non-improvement/polyhedral normal-cone region, maximize its linear left-hand side over that region. An unbounded-above optimum or a finite value strictly exceeding the rational threshold gives a bad query; equality does not. Exact rational linear feasibility/optimization in fixed dimension suffices. All local witness, edge-direction annotation and global optimization arguments are otherwise identical. This is an optional exact endpoint extension; the executable controls below focus on λ>1 and positive/zero η.

## 6. Reproducible independent controls

verify.mjs uses exact BigInt homogeneous rational arithmetic for all disks, normalized vectors, polyhedral constraints, active-line projections, pair intersections and squared-distance comparisons. The direct full-neighbor row oracle projects every bad disk center to the **entire** convex non-improvement region and validates the projection by an independent nonnegative active-normal KKT cone certificate; the small/polygon local verifier instead uses candidate-distance hit testing on the constant-constraint normal-cone intersections. This checks the local convex-support bridge against exact continuous-query feasibility, not sampled query correctness. A separate grid of rational query comparisons checks the Apollonius algebra itself. 

Explicit boundary example: s=0, only other site p=(3,0), λ=2, η=3. The bad disk center (4,0) and radius 2 are tangent to its bought neighbor non-improvement half-plane x_1≤2. Strict open-disk failure is absent: every bad query has x_1>2 and hence squared improvement >3. For λ=3/2 at the same η, the bad disk intrudes strictly into that half-plane, causing infeasibility. Both sites/orientations are checked. This explicitly tests equality versus strict intrusion at an actual margin/approximation boundary.

Replay: 38 real stocks, 215 sources, 8,072 all neighbor-subset rows, 2,137 true feasible external rows, 24 positive-margin banks. 21,224 arbitrary polygon-marker attempts, 596 accepted and all exactly feasible; 41,986 local projection tests, 36,267 direct KKT-certified projection tests, 23 squared-radius equalities encountered, 14,208 algebra comparisons, two exact tangent source rows. The same verifier builds six actual convex fan plane graphs with independent per-direction purchase bits and signed per-direction/underlying-segment prices, checks 960 directed masks / 4,800 exact outgoing rows and 960 triangle-price-accounting controls; two directed masks satisfy the entire external guarantee. Total 64,907 assertions. All exact local-vs-direct comparisons agree. The global optimization theorem uses the already cited annotated triangulation machinery; this replay does not implement or benchmark that separator DP.

The practical relevance is a decision-certified way to compare minimum-price planar external-nearest-neighbor topologies and possible directed arc allocations under an explicit approximation/progress target. There is no asserted transfer to actual high-dimensional HNSW recall/latency, production systems, or unrestricted crossing-allowed ANN graphs.
