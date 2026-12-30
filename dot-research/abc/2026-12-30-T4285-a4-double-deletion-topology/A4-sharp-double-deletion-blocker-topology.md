# A4: sharp double-deletion blocker edge bounds via planar nerve topology; local lower-level deficit

## 1. Statement

Fix generic horizontal projections (no three collinear) and generic lifted heights (no four coplanar). A hidden site p is not a strict lower-envelope vertex at any downward slope. Let A_p be the labels whose single deletion exposes p. Put a=|A_p|. On labels other than p and A_p, form a graph D_p with edge xy exactly when deleting both exposes p (neither single deletion suffices); discard isolated vertices. Write d=|E(D_p)|, the NUMBER OF EDGES, not number of incident labels.

The following sharp local bound is new:

    d ≤ 6−3a+binom(a,2) = 6,3,1,0 for a=0,1,2,3 respectively.

All four values are attained by explicit actual integer stocks below. The preceding directional three-cap proof established |V(D_p)|≤6,4,2,0, but that alone allows up to nine edges when a=0 and four when a=1. Here planar halfplane nerve topology rules those out. In particular this is stronger than the abstract avoidable-cover graph lemma or simple rank-three Helly branching.

A second independent identity connects these local deletion counts to the lower-level cumulative profile theorem:

    M_1^+−M_1 = 2 Σ_(hidden p) (3−a_p),
    M_2^+−M_2 = 2 Σ_(hidden p) (6−3a_p+binom(a_p,2)−d_p).

The right-hand contributions are now known nonnegative individually, not merely after summing a global coplanarity-flip monotonicity argument. This shows a local exact source of the first two directional-level deficits.

For n≥5, if D_2^tie counts pairs admitting a downward plane THROUGH BOTH with at most two other sites below (strictly below; generic tie-line minimum), then the same profile identity gives

    D_2^tie ≤ 9n−B_2−18 + 3 Σ_(hidden p)(3−a_p),

where B_2 is the number of oriented projected pair sides with at most two labels. When all sites are lower-visible, the extra deficit term vanishes. THIS IS A TIE/PLANE-THROUGH-PAIR BOUND, not a count of all four-point caps containing two arbitrary endpoints. The general all-position four-cap count and weighted δ↓ numerical optimum are not established here.

## 2. Halfplane blockers and the small cover graph

For p to be the strictly lowest scored label, the slope must satisfy the finite open-halfplane conditions f_p(a,b)<f_x(a,b) over all other x. Hidden means this family has empty intersection. No three projected points collinear implies any two distinct such halfplanes intersect: their boundary-line normals are not parallel. Each individual halfplane is nonempty. By planar Helly theorem, every minimal infeasible family has exactly THREE labels. Call these blocking triples F (nonempty).

Deleting labels exposes p iff the deletion set intersects every blocking triple: after deletion no infeasible triple remains, hence Helly gives a strict feasible slope. In particular A_p is the intersection of all blocking triples, and D_p consists exactly of the two-element transversals of F disjoint from A_p. Each blocker meets every D_p edge. The earlier lower-triangle witness/cover argument gives a≤3 and |V(D_p)|≤6,4,2,0 for those four values of a. For clarity the relevant degree bound follows immediately here: for any v∈V(D_p), removing v alone leaves p hidden. Choose a surviving blocking triple avoiding v. It contains all of A_p and meets every D edge. Removing A_p gives a vertex cover of D of size ≤k=3−a which avoids v. Thus every vertex has degree≤k (its neighbors must be covered), and the earlier avoidable-cover lemma gives |V(D)|≤floor((k+2)^2/4) (empty if k=0). The lemma and its elementary union-of-neighbors proof are in A4-directional-three-cap-pair-bound; none of the topology assumes sharper edge counts in advance.

A nerve of finitely many open halfplanes in R² is **2-Leray**: for every induced subfamily its simplicial nerve has vanishing reduced homology in all dimensions ≥2. This follows from the usual nerve theorem, since all nonempty finite intersections are convex and contractible, and the union is an open subset of the plane (no homology in dimension ≥2). We use coefficients in F_2 throughout.

Within a specified ground set V of labels, the nerve K has a simplex for every intersecting subfamily. Because its minimal nonfaces are precisely the blocking triples, K consists of the subsets avoiding those triples.

## 3. A self-contained combinatorial dual bridge

For a nonfull simplicial complex K on a specified N-label ground set V, define its Alexander dual by

    K^* = { S⊆V : V\S is not a simplex of K }.

The facets of K^* are the complements of the minimal nonfaces of K. It satisfies the combinatorial duality

    ̃H_i(K;F_2) ≅ ̃H^(N−i−3)(K^*;F_2).                  (1)

For the degrees used here, this follows directly by complementing faces: reduced homology of K in degree i agrees via the pair long exact sequence with relative homology of the full simplex Δ modulo K in degree i+1. Over F_2, a basis of this relative chain group consists of nonfaces of size i+2. Complementation identifies them with the cochain basis of K^* in degree N−i−3; deleting one vertex from a nonface in the relative boundary corresponds to adjoining a vertex to the complementary face in the coboundary, with the same incidence over F_2. Thus the relative chain complex is dual-degree-isomorphic to the augmented cochain complex, establishing (1). In particular K 2-Leray can force connectedness of K^* and of its links.

For v∈V, the Alexander dual of the induced K restricted to V\{v} (using that smaller ground set) equals link_(K^*) v:

    S in (K|_(V\v))^* iff (V\v)\S notin K
                      iff S∪{v} in K^*.

We use this only when the link is a nonempty graph.

## 4. Sharp edge bound for a=0

Suppose for contradiction d>6. The degree bound is ≤3. If D has a vertex cover of at most two vertices, its edge count is at most their summed degrees≤6. Thus minimum cover size≥3. Every blocking triple covers D, so cover size is exactly3 and, crucially, EVERY blocking triple consists only of vertices of V(D): an outside label would leave at most two graph vertices to cover all edges.

Let V=V(D). The prior cover lemma gives |V|≤6. Since d>6, necessarily |V|=5 or6. Consider the induced planar-halfplane nerve K on these labels. All original blocking triples lie inside V and are its minimal nonfaces; hence K^* has facets precisely their complements, all of size |V|−3. Also every vertex occurs in K^*: a=0 says no label belongs to every blocking triple, so each is omitted by some triple. Its **one-skeleton is EXACTLY the graph complement of D** on V. Indeed a pair xy is an edge of K^* iff V\{x,y} contains a blocking triple iff xy fails to hit all blockers iff xy∉D (there is no A exclusion here).

### Case |V|=5

K^* is a pure edge graph on all five vertices. By 2-Leray, H_2(K)=0, so by (1) ̃H^0(K^*)=0. Thus the graph is connected, requiring at least four edges. Its complement D has at most binom(5,2)−4=6 edges, contradiction.

### Case |V|=6

K^* is a pure triangular complex on all six vertices. By H_3(K)=0 and (1), K^* is connected. For any vertex v, the induced nerve K|_(V\v) is also 2-Leray; on five labels H_2=0 gives connected Alexander dual, which is link_(K^*) v. This link is a nonempty graph, and is connected.

A pure triangular complex with connected one-skeleton and every vertex link connected is connected by triangles sharing EDGES. To see this, use a one-skeleton path between any two triangles to first produce a sequence of triangles sharing vertices (every edge lies in a triangle by purity). When two triangles share only a vertex v, their opposite edges lie in the connected link of v. A chain of link edges sharing vertices joins those two edges; the corresponding triangles around v share edges. Replace each vertex-only step by such a chain.

Consequently order the triangles by traversal of a spanning tree of this edge-sharing adjacency graph. The first triangle introduces three vertices and three edges. Each later triangle shares an edge with an earlier triangle, so introduces at most one new vertex, and whenever it introduces one, at least two new edges to the shared-edge endpoints. With six total vertices, the one-skeleton contains at least 3+2(6−3)=9 edges. Its complement D has at most 15−9=6 edges, contradiction.

This proves d≤6 for a=0 by a general topological obstruction, not a graph family enumeration. In particular the apparent extremal avoidable-cover graph K_{3,3} cannot be a real double-deletion graph here; its only two minimal covers would be disjoint blocker triples, giving forbidden nerve topology.

## 5. Sharp edge bound for a=1, and the other two cases

For a=1, maximum degree≤2 and |V(D)|≤4. If d>3 then D must be exactly a 4-cycle on four vertices (all degrees two). Denote the unique A label by i. Every blocking triple contains i, and the other two labels cover D. A 4-cycle has minimum cover size two, with EXACTLY its two opposite-vertex pairs as size-two covers. Thus every blocker is i plus one of those two disjoint pairs; both occur because otherwise their other labels would also be in A_p (or the graph would not be the stated D).

On the five labels consisting of i plus the four cycle vertices, the induced planar-halfplane nerve K has exactly those two minimal nonfaces. Its Alexander dual consists of two disjoint edges (the complements of the two triples, i not in either edge). It is disconnected, giving ̃H^0(K^*)≠0 and hence H_2(K)≠0 by (1), contradiction. Thus d≤3.

For a=2, the prior degree≤1 and |V(D)|≤2 give d≤1. For a=3, no graph edges can survive. All four bounds hold.

## 6. Actual sharp control stocks

Take p=(0,0,0) and the five projected labels

    (860,55), (399,1004), (−689,515), (−695,−467), (201,−808).

For heights (−2770,5493,−8048,−241,−7070), the hidden p has A empty and the six-edge double-deletion graph

    01,04,12,23,24,34

in labels 0,...,4. For heights (−610,−6075,−6432,703,8370), p has A={0} and three-edge D={12,23,34}. These are actual integer-coordinate halfplane/exposure configurations. Genericity, all blocking triples, and all one-/two-deletion exposures are verified by direct exact affine feasibility independently of the graph classification.

For a=2, use p=(0,0,0) and other actual points

    (−4,−3,−10), (5,−2,−11), (4,6,−13), (−3,5,−17).

Then A={0,1}, D={23}. For a=3, use p=(0,0,1) and (−10,−10,0),(10,−10,0),(0,10,0). Its sole blocking triangle gives all three single-deletion labels, no D edges. All required strict genericity is checked. Thus the sharp bound is realized at every a.

## 7. Exact local deficit identities

For n≥5 let h be the number of lower-visible labels of P and let I be its hidden labels. Define H_t to be the sum of visible-label counts over all stocks obtained by deleting exactly t labels (t=0,1,2). Do not confuse H_t here with the projection oriented-line histogram used in the earlier profile theorem. A currently visible label remains visible whenever it survives; a hidden label p gains visibility after one deletion exactly for A_p, and after two deletions either one of A_p is included or the pair lies in D_p. Therefore

    H_0=h,
    H_1=(n−1)h+Σ_(I) a_p,
    H_2=binom(n−1,2)h+Σ_(I)[(n−2)a_p−binom(a_p,2)+d_p].

The corresponding fully lower-visible lift of the same projections has every surviving label visible, so the differences ΔH (fully visible minus actual) are

    ΔH_0=|I|,
    ΔH_1=(n−1)|I|−Σ a_p,
    ΔH_2=binom(n−1,2)|I|−Σ[(n−2)a_p−binom(a_p,2)+d_p].

Let T_t be the sum of lower-facet counts over exactly-t-deleted stocks. A lower triangulation with h' visible labels and b' projected boundary size has 2h'−b'−2 facets; projection b' is unchanged by height variation. Thus ΔT_t=2ΔH_t. Also every original level-r lower triangle becomes a lower facet precisely when all r lower labels are deleted and its own triple survives. Hence

    T_0=E_0,
    T_1=(n−3)E_0+E_1,
    T_2=binom(n−3,2)E_0+(n−4)E_1+E_2.

Invert for cumulative levels:

    M_1=T_1−(n−4)T_0,
    M_2=T_2−(n−5)T_1+binom(n−4,2)T_0.

Subtract the actual values from the fully-visible ones and substitute the ΔH formula. For M_1 this gives 2Σ(3−a_p); for M_2 it gives exactly

    2Σ_(I)(6−3a_p+binom(a_p,2)−d_p).

The bracket is nonnegative for EACH hidden site by the sharp topological bound. This is a local precise explanation of the lower-level cumulative maximum of the earlier convex-lift theorem for levels one and two, not just a summed nonnegative difference.

Finally for a pair's affine slope equality line, the below-count tends at its two ends to the two projected open-side counts, and every transition r↔r+1 is a level-r lower triple event. A pair with minimum≤r must have at least two such events minus its number (0,1,2) of short ends. Summing (with B_r counting oriented short ends) gives 2D_r^tie−B_r≤3E_r for arbitrary generic projections, including pairs with both ends short. For r=2, use E_2=M_2−M_1≤M_2^+−M_1=E_2^+ + ΔM_1 and E_2^+=(3)(2n−4)−B_2. This yields

    D_2^tie ≤ 9n−B_2−18+3Σ(3−a_p).

As stated, it is a plane-through-pair count, NOT the unrestricted four-cap segment count (a cap can include a hidden site without allowing this same shallow tie). No general weighted depth lower improvement claimed.

## 8. Independent exact replay

The companion replay verifies the four actual sharp stocks by strict two-variable exposure feasibility and independent lower-hull deletion enumeration. It also exhausts every potential dense D graph on five or six incident vertices and every family of size-three covers consistent with a=0, computes the nerve's induced-subcomplex homology over F_2, and independently confirms that no family with d>6 is 2-Leray. This exhaustive control is not required by the analytic Alexander-dual proof but directly checks its finite exclusions. A separate C4-family check verifies the a=1 obstruction. Finally actual generic stocks with hidden labels replay all one-/two-deletion counts and lower triangles, the exact local cumulative deficit formulas, and the tie-pair bound against actual level minima. All geometry is exact integer arithmetic.

Replay output: 2,001 exact assertions. Four actual sharp physical stocks have (a,d) exactly (0,6),(1,3),(2,1),(3,0), verified by independent strict affine exposure feasibility, actual lower-hull deletions and full blocker triples. Separate finite enumeration of all eligible graphs with more than six D-edges finds 30 candidate five-vertex graphs/30 consistent blocker families and 460 candidate six-vertex graphs/190 consistent blocker families. Every one of the 220 eligible blocker families has a forbidden induced nerve homology group in dimension at least two over F_2 (210 dimension two, ten dimension three), independently of the analytic Alexander-dual connectivity proof; no surviving family. The C4 unique-A case has a direct H2 dimension-one obstruction. Finally 30 generic actual stocks with 90 hidden labels check all local M1/M2 exact deficits, visibility deletion sums and the tie minimum upper bound, with 123,670 lower facet candidate tests and 48,720 exact triple/other-site level signs. Run `node A4-sharp-double-deletion-blocker-topology-replay.js` to regenerate compact JSON. This is a local sharp blocker result and a tie-plane count; it is not a general four-cap pair count.
