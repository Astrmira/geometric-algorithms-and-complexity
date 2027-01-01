# A4 — Exact free-cap Euler correction and cancellation of every hole debt

## 1. Statement and scope

Let P be n≥3 distinct labeled spatial sites (x_i,y_i,z_i) with no three projected points collinear and no four lifted points coplanar. Write f_i(s)=z_i−(x_i,y_i)·s for slopes s∈R². F_k is the unordered pairs contained in any downward closed cap of ≤k labels, for 1≤k≤n. Equivalently a pair belongs to some strict top-k score set: a closed-cap witness can first have its intercept increased a little to make all its finite membership signs strict, then its slope perturbed to avoid ties. Extra labels may be added up to k.

Define R_i^j as the union of closures of the two-dimensional open top-j cells whose selected set contains i. Define R_{ij}^k as the union of closures of cells whose selected set contains BOTH i,j; this is deliberately NOT the possibly larger intersection R_i^k∩R_j^k at tie-only faces. In particular it is nonempty iff ij∈F_k. Clip all slope regions in a common sufficiently large generic convex polygon D containing all finite score-equality arrangement vertices, sampling every open cell, retaining all its finite edges and rays' initial portions. Let c(·),h(·),χ(·)=c−h denote connected components, bounded complementary components in the plane, and Euler characteristic of these compact planar regions; empty means all zero.

Let u_j be the number of unbounded rays of the active top-j mosaic (a complete line contributes two ends). Let
E_j=Σ_i χ(R_i^j)−n,
P_k=Σ_{ij∈F_k}(χ(R_{ij}^k)−1),
B_k=Σ_{j=1}^{k−1}u_j−3k(k−1)/2.
Then there is an **exact equality**
   
|F_k| = 3(k−1)(n−k) + (k−1)E_k + 2Σ_{j<k}E_j − P_k − B_k.                 (1)

This does not presuppose lower exposure, convex position, or that the best cap boundary contains both endpoints.

The principal new cancellation theorem is

Σ_{ij∈F_k} h(R_{ij}^k) ≤ (k−1)Σ_i h(R_i^k).                              (2)

In particular ALL positive hole contributions in (1) cancel, with prior-level singleton holes only decreasing the right side. Write C_j=Σ_i c(R_i^j), C'_k=Σ_{ij∈F_k}(c(R_{ij}^k)−1), H_j=Σ_i h(R_i^j). We obtain the entirely component-based upper bound

|F_k| ≤ 3(k−1)(n−k) + (k−1)(C_k−n)+2Σ_{j<k}(C_j−n)−C'_k−B_k−2Σ_{j<k}H_j.  (3)

For k−1<n/2, the known planar (≤k−1)-set lower bound gives B_k≥0. Consequently a nonconvex stock with C_j≤n for every j≤k (in particular one with every nonempty singleton rank region connected, possibly with holes) satisfies the familiar convex inventory bound |F_k|≤3(k−1)(n−k). The exact identity applies beyond this parameter range too, but B_k need not be nonnegative there. We do not claim that arbitrary hidden-site stocks meet the component inequality. Formula (3) identifies the sole remaining potential positive source as excessive disconnected singleton rank components, against duplicate pair components and projection-boundary debt.

## 2. Planar topology of the actual free regions

The active top-k mosaic has convex polygonal cells, each specified by all pair comparisons between its k included labels and the remaining labels. Only the comparisons straddling the cutoff form active boundaries. Its internal vertices are trivalent, corresponding to three equal scores (so no other label tied at that score by no four coplanar). If b is the number strictly below those three, a vertex is active exactly when b=k−1 (choose one of three) or b=k−2 (choose two of three). The three strict winner sectors for three distinct affine forms meeting at a vertex with noncollinear projected gradients are genuine convex sectors, each of angle strictly less than π. The same holds for the three strict loser sectors. Each adjacent top-k pair of cells shares k−1 labels.

At an active edge a singleton region is locally empty, full, or one closed side. At an active vertex, depending on membership, it is empty, full, a single closed sector, or the closed complement of an open sector. The same list holds for a true pair region: at a choose-one vertex two tied labels cannot both be selected in any local open cell (hence are entirely absent from the true pair region); at choose-two, two tied labels are both selected precisely in the one sector where the third is largest. With one tied and one always selected, the pair has the same local membership as the tied singleton. This local list proves that any nonempty region is a planar two-manifold with boundary, possibly multiple disjoint components, with polygonal boundaries. In particular closures of different complementary components cannot touch: in a neighborhood of any point on such a region's boundary the complementary side is connected. The same holds for clipped regions (choose polygon vertices/edges generically avoiding finite arrangement vertices, and remember that intersections with its boundary are simple cuts). For the full unbounded regions these facts apply directly in any finite neighborhood.

Every bounded complementary component of a full region is within the chosen D, since its polygon vertices are among the finite arrangement vertices. Conversely clipping cannot create a new bounded complementary component: any full complementary component reaching outside D remains connected to the exterior of the clipped region, and the complement outside D is connected. Thus its bounded holes are precisely the full holes. The components of the selected regions also survive the clip because all cells meet D and their shared finite faces do and their shared rays meet D. These statements are independent of which sufficiently large generic D is chosen. The Euler characteristic of a compact planar polygonal complex is its number of connected components minus bounded complementary components, by the planar Euler formula (or planar Alexander duality).

## 3. Euler calculation

Let V_b be the number of actual spatial triples whose plane has exactly b other labels strictly below it, and set V_b=0 outside 0≤b≤n−3. Because projections are noncollinear, their planes give finite slope vertices. The two kinds of active top-k vertices number a=V_{k−1} and b=V_{k−2}. After clipping D, there are u_k boundary vertices where an active edge reaches the boundary, and (3a+3b+u_k)/2 active internal edges. This is the incidence count: internal degree 3 and each boundary intersection degree 1 in the active graph. A complete active line without internal vertices is also counted correctly. One may include degree-two subdivisions anywhere; their Euler contributions cancel.

Compute the sum of Euler characteristics of singleton regions by summing over cells of the clipped planar complex, with sign (−1)^dim. On an ordinary cell the default multiplicity is k. An internal active edge carries k+1 labels (+1), a choose-one vertex k+2 (+2), a choose-two vertex k+1 (+1), a boundary active intersection k+1 (+1). Since χ(D)=1, the sum is

Σ_i χ(R_i^k)=k−(3a+3b+u_k)/2+2a+b+u_k
             =k+(V_{k−1}−V_{k−2}+u_k)/2.                                 (4)

For pair regions the default multiplicity is binom(k,2). At an active edge it increases by k−1 (the swapped pair is not actually selected together); at a choose-one vertex it increases by 2(k−1); at a choose-two vertex it increases by k; at a boundary active intersection it increases by k−1. Thus the local multiplicity difference between pair sum and (k−1) times singleton sum has the constant value −binom(k,2) on every cell except the internal choose-two vertices, where it is one higher. Euler summation gives

Σ_{ij∈F_k} χ(R_{ij}^k) = (k−1) Σ_i χ(R_i^k)−binom(k,2)+V_{k−2}.           (5)

Now telescope (4) over j=1,...,k−1, starting V_{−1}=0:

V_{k−2}=2Σ_{j<k}(n+E_j−j)−Σ_{j<k}u_j
       =2(k−1)n−k(k−1)+2Σ_{j<k}E_j−Σ_{j<k}u_j.

Substitute into (5) and subtract P_k to obtain (1). This identity is for free caps and counts actual pair regions, so it does not identify unjustifiably the best cap with a through-pair plane.

For the boundary term, at infinity the strict score order is the order of the projected points under a directed linear projection. A particular projected strict j-set is realized on one open angular interval: its set of directions is the intersection of open homogeneous halfplanes of all selected/unselected differences, a convex cone contained in an open semicircle. The number of transitions across these intervals, hence the number of active unbounded ends u_j, equals the number of distinct projected j-sets. Simultaneous ties between unrelated projected pairs affect only the one pair straddling rank j. The cumulative planar lower bound of Lovász, Vesztergombi, Wagner and Welzl, 'Convex Quadrilaterals and k-Sets,' Contemp. Math.342 (2004), https://people.inf.ethz.ch/emo/PublFiles/ConvQuad_ContMath342_04.pdf, gives Σ_{j<k}u_j≥3 binom(k,2) when k−1<n/2. This is the classical boundary ingredient, also cited for through-pair convex inventories in Edelsbrunner–Garber–Saghafian–Welzl, arXiv:2611.19600 §3, https://arxiv.org/html/2611.19600v1; our new contribution here is the unrestricted free-cap correction identity and hole cancellation, not the classical (≤k)-set bound.

## 4. Charge holes by their extremal point — proof of (2)

Use the full unbounded regions, whose bounded complementary components are exactly those of the clipped versions. Choose one generic linear functional ℓ on slope space, with different values at all distinct finite arrangement vertices. In particular each bounded polygonal hole has a unique ℓ-maximizer x of its compact closure. Choose a vector v with ℓ(v)>0 and not parallel to any score-equality line's direction, or take a small generic adjustment thereof. These choices can be fixed for the entire finite arrangement.

Let C be a bounded connected component of R²\R_{ij}^k. Every connected component of R²\R_i^k or R²\R_j^k intersecting C lies entirely in C, since R_{ij}^k⊆R_i^k∩R_j^k. Such a component must be bounded and hence is an endpoint hole. On a slope not tied between any scores, membership in R_{ij}^k is exactly joint membership in R_i^k,R_j^k. Strict slopes are dense in the open set C. Therefore C's closure is the union of the closures of the finitely many endpoint holes contained in C. This conclusion correctly includes false tied-only regions: no open portion of the pair complement is lost by passing to the strict slopes. The union is nonempty. In particular there is an endpoint hole H (of label a=i or j) whose unique ℓ-maximizer x equals that of C. Charge C to this H, making a deterministic choice if two holes attain the same vertex.

By the local manifold property from §2, the different complementary components of R_{ij}^k have disjoint closures. Consequently a sufficiently small step x+εv lies outside the closure of C (because ℓ strictly increases) and outside every other complementary component (their finite number and closed closures disjoint at x). Thus it belongs to R_{ij}^k. Because v was chosen not parallel to any equality line, the sufficiently small step has all score comparisons strict. Both labels are truly in its top-k set.

Fix an endpoint hole H of label a. Every pair-hole charge to H shares the same maximizer x. There is at most one charged hole for each pair a,j, since its complement components cannot share x. There are finitely many charged pairs, so choose a common sufficiently small positive ε for them all. At the one strict slope x+εv, label a and every distinct charged partner j must be among its k labels. At most k−1 charges are possible. Summing over all endpoint holes proves (2). Substituting χ=c−h in (1) and applying (2), without discarding prior-level negative hole terms, proves (3).

## 5. Exposed endpoints and why pair regions can be disconnected but not holey

Define A_{ij} as the closure of strict slopes where i,j are both selected at level k and j has smaller score (i is the higher-score endpoint). Then R_{ij}^k=A_{ij}∪A_{ji}, with A_{ij} entirely on the j≤i side of the equality line L_{ij}. Their intersection T_{ij} is a finite union of intervals on L within D. It is precisely A_{ij}∩L=A_{ji}∩L: along a generic equality interval both endpoints fit iff at most k−2 other labels lie below; at a triple vertex where two of three can fit, either side can be approached with the third above by noncollinear gradients. A choose-one triple has neither side containing both locally. No isolated through-tie point occurs under these assumptions.

If label i is strictly lower exposed, fix an exposing slope s_i, in D, at which f_i<f_l for every l≠i. For a strict slope in A_{ij}, follow the straight segment toward s_i until first meeting L_{ij}. Along this segment the number below i cannot increase: each difference f_l−f_i is affine and strictly positive at s_i, so a positive difference at the start stays positive. Until the equality is reached j remains below i, hence both remain in the top-k set. By taking closures, the same segment construction maps every point of A_{ij} to T_{ij}. The intersection of the segment with L is continuous (denominator nonzero since s_i is strictly on the opposite side), fixes T_{ij}, and interpolation to the intersection gives a strong deformation retraction inside D. Thus if i is exposed, A_{ij} retracts onto T_{ij} and R_{ij}^k retracts onto A_{ji} by gluing the identity on the opposite side. If both i,j are exposed, R_{ij}^k retracts onto T_{ij} itself: its holes are zero and its number of components equals the number of tie intervals, at least one for a shallow pair. A singleton exposed label similarly gives a star-shaped rank region at every j. Hence in an all-lower-exposed stock E_j=0 and P_k≥0, recovering (and interpreting the duplicate-interval slack of) the classical convex pair inventory.

For exactly one hidden p, the visible pair debts P_k are nonnegative. At deepest singleton rank exactly k, R_p^j is empty for j<k, and each component of R_p^k is one convex strict comparison chamber (rank k−1 among the other scores). Two distinct minimum-rank chambers cannot adjoin along an edge, because crossing an i-comparison changes that rank by ±1; nor touch at a crossing vertex of two i-comparisons, because then the lower adjacent chamber would have smaller rank. Therefore every component has one fixed set of k−1 partners. For each q, χ(A_{pq}) is the number of these components having q below p, and Σ_q χ(A_{pq})=(k−1)c(R_p^k). Since q is exposed if p is the only hidden point, χ(R_{pq}^k)=χ(A_{pq}). Its entire contribution to the topological correction (1), leaving the visible-visible pair debts aside, is exactly

 (k−1)(c(R_p^k)−1)−2(k−1)−Σ_{pq∈F_k}(χ(R_{pq}^k)−1)
 = deg_{F_k}(p)−3(k−1).

Our previously frozen real minimal three-fold cover has p at depth4 and degree10, giving positive local correction1, but its other pairs and boundary debt offset this; it is not a global counterexample. Thus the new mechanism explains exactly why a uniform per-hidden-site 3(k−1) argument cannot settle the original question.

## 6. Exact independent replay

Run python verify.py. It constructs the entire finite arrangement of all affine score-equality lines by exact Fraction polygon clipping, including boundaries, unrelated line crossings, and all active vertices. Each actual open cell is sampled at a strict rational interior centroid; cells, edges and vertices are deduplicated with rational keys; all singleton and true pair regions are assembled independently by top-k membership for every level. It obtains component counts by union-find on the actual finite complex and holes from its independent complementary cell-adjacency components. It separately reconstructs cap inventories from every actual triple-plane lower set plus each eligible tied subset; checks all exact Euler identities, all exposed-region retraction consequences through actual equality-line subcomplexes, and exercises the extremal-hole assignment, testing the common rational strict slope for every charged hole.

19 integer physical stocks, 154 sites of which 121 exposed; 10728 open arrangement cells, 20653 edges, 9944 vertices, 107249 actual score-rank checks and 154 complete rank levels. It encounters 68 disconnected singleton regions, 562 disconnected pair regions, 51 singleton holes, 159 pair holes, all 159 charged to 45 actual endpoint holes; 125 genuinely free-only pair occurrences and 497 false tied-only intersections that would corrupt a naïve pair-region definition. Includes two deliberately hidden-hole stocks and the earlier actual minimal three-fold cover: its deepest p has ten components, ten partners, local correction +1. The replay evidence is exact on these stocks; the unrestricted formulas are proved analytically above.
