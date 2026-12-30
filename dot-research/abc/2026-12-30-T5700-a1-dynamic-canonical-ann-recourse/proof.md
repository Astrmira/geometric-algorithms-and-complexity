# A1: dynamic canonical sharp-degree ANN certificates, random recourse, and exact geometric insertion predicates

## Scope and inherited graph

Use the already audited all-dimensional external ANN construction T4610, `dot-research/abc/2026-12-30-T4610-a1-sharp-all-dim-ann-degree/proof.md`. For fixed d≥2 and λ>1 choose one fixed sphere direction net Z (independent of stock and insertion order). At each actual source x, invert all other sites y to w=(y−x)/||y−x||², and form W=conv({0}∪{w}). Each direction z has two optimizations, a radial cone clipping and a positive Lorentz maximum. By T4610 their representing original labels yield a λ-approximate strict greedy sink for all external queries with worst degree B=2(d+1)|Z|=O_d((1−λ^{-2})^{−(d−1)/2}), independent of aspect ratio and n. The new results concern its actual certificate changes, not a different degree theorem.

### Canonical selection

Assign every physical label a fixed, insertion-order-independent unique ID, and give the artificial 0 a fixed separate ID. For each individual optimizer choose a support subset of at most d+1 labels whose convex hull contains some global optimum, preferring smaller cardinality and then lexicographically smaller sorted ID set. Select a lexicographically specified optimum point on that fixed subset, and if desired a canonical convex representation there. This exists by compactness, continuity and Carathéodory. For a zero optimum use the empty list of physical labels and q=0. In either optimizer a zero optimum can validly be represented by the artificial point alone; including no physical label is consistent. All representations and tie conventions use only the selected subset and fixed rules, not the identities of absent labels.

If a label not in the chosen support is deleted, the chosen optimum and support remain available; removing labels cannot create a better feasible optimum or a preferred support. Therefore selection is exactly unchanged. Similarly if a new label is inserted and selection changes, the new chosen support necessarily contains that label: otherwise the new preferred optimum/support already existed in the old stock, a contradiction. Conversely if the selected support contains the new label, it changed. These are exact statements even with nonunique geometric optimum, provided the tie convention above is used. A deleted selected label necessarily changes the support. Handle the source itself separately: its entire row is created or removed.

## 1. Random-order update recourse

There are r=2|Z| selectors per actual row and at most b=d+1 labels per selector, B=rb. For any fixed finite stock S of m sites, consider deleting a uniformly random y∈S. By the exact canonical lemma, among remaining rows the changed selectors are exactly those whose current support contains y. Summing this count over every possible y gives at most mrb=mB, since every current selector contributes at most b incidences. Thus the expected number of recomputed selectors away from the deleted row is≤B. Its own row removal costs at most B actual directed edges.

Equivalently take a fixed universe of sites with uniformly random arrival permutation, independent fixed IDs and fixed direction net. Conditional on the m-label prefix as an unordered set, its most recent site is uniform among those m labels. The same backward count gives expected≤B changed old-row selectors. The newly created row computes r selectors and inserts at most B actual edges. Each changed selector entails at most 2b actual representative insertions/deletions. The graph is the union of labels selected at the row, so actual directed arc edits are no more than representative changes (e.g. maintain a reference count). Thus each random insertion or uniform deletion has expected directed edge recourse at most (2b+1)B, and a full random build has expected O(d B n) directed arc edits. This is independent of n in each step for fixed d,λ. It is a bound on changes and necessary recomputations, not a promise that finding every changed selector by scanning is cheap.

A stronger high-probability per-selector stability statement holds during the entire random build. Fix one source x and one of its selectors; artificially include x from the beginning and reveal the random permutation of the n−1 other labels backwards. At a size-k subset, the most recently inserted label is uniform conditional on the remaining subset and all previous backward reveals. The event that this selector changed then has conditional probability≤min(1,b/k), by the same support lemma. Thus the exponential moment of the total number T of such changes satisfies
    E[e^T]≤∏_{k=1}^{n−1}(1+(e−1)min(1,b/k))
           ≤ exp((e−1)b H_{n−1}),
where H_m is the harmonic sum. Markov gives P(T>2bH_{n−1}+log(1/η))≤η. The actual row x enters partway through; subsequent actual changes are a suffix of the auxiliary process, because the candidate sets agree once x has arrived. Hence for all n r selectors simultaneously, a union bound gives with probability ≥1−η a per-selector total change bound
    2b H_{n−1}+log(nr/η).
This is not an adversarial insertion/deletion guarantee, nor a uniform small cost bound for a single random step with high probability. It is the stated random permutation, independent of geometry.

Deletion can locate exactly the affected selectors using an inverse index from physical label to every current selector that references it. It need not recompute any others under this canonical scheme. Insertion requires discovering affected old-row selectors; the following exact geometry eliminates most ambiguity for regular selectors.

## 2. Positive Lorentz optimizer: one exact influence ball

For unit z, write J=2zz^T−I and F(p)=sqrt(p^T J p) on forward cone sqrt(2) z·p≥||p||. Suppose the selected old optimum q has F(q)>0. As established in T4610, g=Jq supports W at q: g·p≤g·q for every p∈W. Put h=g·q=F(q)^2>0.

On the forward cone, Lorentz reverse Cauchy gives
    F(p)F(q)≤g·p,
with equality for a positive vector p iff p is a nonnegative multiple of q. To see this, expand in axis-parallel and orthogonal components q0,q⊥, p0,p⊥. Then g·p=q0 p0−q⊥·p⊥≥q0 p0−||q⊥||||p⊥||; squaring the latter and subtracting F(p)^2 F(q)^2 gives (q0||p⊥||−p0||q⊥||)^2≥0. The sign is nonnegative, and equality conditions give aligned proportional vectors (including p=0).

For a new inverted label w, the genuine optimum over W'=conv(W∪{w}) strictly increases iff
                              g·w>h.                         (1)
If ≤h, the old support halfspace contains all W', and the displayed reverse Cauchy bounds F(p)≤F(q). If >h, a small move from q toward w remains strictly in the forward cone (q is timelike) and has positive derivative of F; its value increases. In the equality case g·w=h, q remains the unique positive optimizer: equality in both support and reverse Cauchy forces p=q. Its optimal original-label representation can nevertheless change (e.g. new w=q becomes available as a singleton). If g·w<h, any representation with positive new-label coefficient has support strictly below h and cannot be optimal; the canonical selection therefore stays unchanged.

The geometric payoff is that (1) in original coordinates is exactly membership of the new actual site y in the ordinary open ball

    g·(y−x)>h||y−x||²
    equivalently ||y−[x+g/(2h)]||² < ||g||²/(4h²).

Thus every positive Lorentz selector stores ONE exact influence ball. All strictly increasing values are precisely the balls stabbed by y. A scan or spatial index of these balls may also include the spherical boundary to detect basis-tie candidates. Outside the corresponding closed ball the selection provably cannot change. The predicate uses actual physical coordinates and the stored support gradient, no simulation of a query or target enumeration.

### Zero Lorentz selector

For completeness, if the old optimum is zero, put K=cone(W) (the finitely generated cone of original inversions, including 0), and L=the open forward timelike cone. K∩L is empty by homogeneity. The standard separation of a closed polyhedral cone and an open convex cone shows that K∩L remains empty after adding w iff there is a nonzero normal n in the closed dual forward cone with n·p≤0 for all old vertices and n·w≤0. Here the Lorentz cone is self-dual in the rotated Euclidean coordinates; normalize n by z·n=1, possible for every nonzero dual direction. Therefore the old zero selector's separator stock
    D0={n:z·n=1, ||n||≤sqrt(2), n·p≤0 for all old vertices p}
is a nonempty compact convex set. It activates to positive iff min_{n∈D0} n·w>0. In original coordinates the sign is unchanged replacing w by y−x, so the activation region is an open convex cone at x (an intersection of strict forward halfspaces, with compact unit-scale normal stock). This is an exact predicate, not generally one influence ball. The zero canonical selection has no physical label, so no representation-only tie when activation fails.

## 3. Radial cone selector: at most two exact influence balls under Slater

Write c∈(0,1) (in T4610 c=1−δ²/32), φ(p)=z·p−c||p||, C={φ≥0}. Let q maximize z·p on W∩C; write h=z·q. Suppose W contains a point with φ>0 (strict cone feasibility), hence h>0 and q≠0.

If q is strict inside C, its gradient of objective is z and z supports W at q. A new label increases the optimum iff z·w>h, giving one analogous influence ball; strict outside the closed ball means selection unchanged. Otherwise φ(q)=0 and let η=z−c q/||q||. The set of valid radial multiplier certificates is
    I={a≥0: (z+aη)·(p−q)≤0 for every old vertex p of W}.
It is a nonempty closed interval. To justify necessity without smooth boundary of W, use the closed downward convex set of attainable pairs {(r,v): r≤φ(p), v≤z·p for some p∈W}. At (0,h) choose a supporting nonnegative normal (λ,μ); strict feasibility forces μ>0. Normalize by μ, yielding a supporting maximizer of z·p+aφ(p) with a≥0, aφ(q)=0. Its differentiability at q gives the stated certificate. Conversely any such certificate gives, for p feasible, η·(p−q)≥φ(p)≥0 by concavity, so z·(p−q)≤−aη·(p−q)≤0. This proves validity. The interval is bounded above under Slater: for a fixed p0∈W with φ(p0)>0, η·(p0−q)>0, giving an explicit finite upper bound for a. Its lower and upper ends a_-,a_+ can be computed by intersecting linear scalar inequalities; no second-order optimization is needed for that particular certificate interval once q known.

Since inserting w preserves strict feasibility, q remains optimal iff some a∈I has (z+aη)·(w−q)≤0. (If the old optimal value stays the same, q is itself still an optimizer, and a new certificate must lie in I.) Thus strict increase occurs iff BOTH endpoint inequalities are positive:
   (z+a_-η)·w>h and (z+a_+η)·w>h,
using η·q=φ(q)=0. Each is again an ordinary ball inequality in actual y about source x. The strict influence region is their intersection, and the same closed intersection contains all possible representation-only changes. If one endpoint certificate has strict negative difference, any representation with positive w coefficient cannot be optimal by the support and feasible-cone argument; hence unchanged canonically. At equality, canonical support or even choice among old tied optimal points may require an exact check.

### Non-Slater radial cases, for honest coverage

If q≠0 is positive but W has no strictly feasible C point, all nonzero points of W∩C lie on one boundary ray (otherwise the strict convex circular cone gives a convex combination in its interior). Let η=∇φ(q). Every vertex of W satisfies η·p≤0; otherwise a short segment from q toward p enters C strictly. Meanwhile C is contained in η·p≥0.
- If η·w<0, no new point of C can use positive w coefficient; selection unchanged.
- If η·w>0, the enlarged W has strict feasibility. The old radial certificate interval (defined above) consists only of lower bounds on a, or is empty (a zero coefficient with positive linear residual). If empty, the new optimum strictly increases, by the necessity of a certificate under new Slater. If nonempty, it is [a_-,∞); since η·w>0, the test reduces to the single old lower endpoint certificate (strict increase iff (z+a_-η)·w>h). If η·w=0 the cone intersection remains on the boundary ray; exact ray-clipping or the original optimization is a safe test, and no general single-ball claim is made.
- If old radial optimum is zero, direct activation is equivalent to feasibility of a nonnegative conic combination p of the enlarged inverted labels with z·p=1 and ||p||≤1/c. Scaling into the convex hull with 0 proves equivalence. It may enter at a boundary ray; treating zero as strict-Slater or using the Lorentz open-cone test here would be incorrect.

These cases show precisely the domain where a simple ball-stabbing index locates all necessary value increases. We have not proved a sublinear whole-graph insertion time, because zero and non-Slater selectors, geometric ties, preprocessing, the actual range reporting cost, and subsequent reoptimization cost may require additional work. Positive Lorentz and Slater radial selectors offer exact output-sensitive candidate tests; inverse membership handles deletion. This is compatible with, not a substitute for, the earlier near-optimal degree theorem and the prior dynamic worst-case examples.

## 4. Independent exact numerical controls

The verifier uses four small actual rational planar site stocks, six actual rational unit directions, and the radial cone c=4/5 (a convenient rational cone, not a claim of instantiating the full T4610 fine net). Every statement above applies to any 0<c<1. It independently inverts at every actual source and subset. Positive Lorentz optimization is performed by enumerating all original vertices and stationary points on all pairs' segments in 2D; any positive optimum lies on a convex-hull boundary edge by homogeneity, so this is complete. The radial cone is a rational wedge, whose clipped hull extrema are original feasible vertices or intersections of hull edges with either boundary line; enumerating all pairs covers these. Canonical basis selection in planar controls is by cardinality and fixed label order. Strict feasibility of clipped wedge is checked using its feasible vertices and all pair midpoints. The planar zero Lorentz separator test uses an exact interval for n=(1,t), |t|≤1 in the rotated coordinates.

For every ordered insertion transition between all nonempty subsets the code separately optimizes both before and after; then compares exact values, chosen original labels, analytic support/multiplier predicates and original-coordinate ball signs. It also checks the exact backward incidence identity summed over all possible deletions of every subset. Ties are exercised rather than dropped, including a literal old Lorentz midpoint optimum supported by two vertices, with the new station representing the same optimizer alone.

Run summary {"asserts":143080,"banks":4,"selectors":12288,"optimizerTransitions":33408,"changed":6687,"Lpos":6691,"LposInc":1700,"LposTie":76,"LbasisTie":26,"Lzero":10013,"LzeroActivate":1826,"RSlater":6117,"RSlaterStrict":1165,"RSlaterTie":92,"RbasisTie":38,"RnonSlater":386,"RnonSlaterNeg":184,"RnonSlaterPos":172,"physicalBalls":14100,"doubleBall":1120,"recourseIdentities":316}. In particular 33,408 exact selector transitions, 6,687 actual changes, 14,100 original physical ball-sign comparisons, 1,120 radial double-ball interval checks, 10,013 Lorentz zero cases (1,826 activate), 26 Lorentz and 38 radial tie-basis changes, and 316 exact subset recourse identities. These confirm the scope, physical signs, degeneracies and canonical recourse on the finite controls; analytic proof establishes the general fixed-dimensional results. 
