# C6 — exact commutation criterion and isometric Boolean cubes of balanced minimum-star moves

## 1. Theorem and scope

Fix an actual real uniform balanced Gale configuration of rank r=N−d−1≥2 of a GP neighborly even-dimensional polytope P, d≥2. Let K_r be its valid minimum-support catalog: each U of size r+1 is called valid when reversing all r-bases contained in U gives an abstract uniform balanced oriented matroid. In primal notation the support is the star of complementary d-facet-sized center F=[N]\U. A "legal two-order commute" means that both valid operations can be applied in either order, all intermediate/resulting sign states being abstract uniform balanced.

For d≥4, two distinct initially valid supports U,V commute legally in both orders iff

    |U∩V| ≤ r−2,

equivalently their primal facet centers F,G satisfy |F∩G|≤d−3. If their overlap is larger, NEITHER order remains legal. For d=2 the correct threshold is |U∩V|≤r−1, equivalently the two primal polygon edges are disjoint.

For d≥4, any family of pairwise compatible supports gives a full isometric Boolean cube of distinct abstract balanced projective chirotope states, by taking every subset of flips; the graph metric on this cube is exactly Hamming metric of selected subsets, and projective chirotope Hamming distance is exactly (r+1) times that metric. For d=2, disjoint polygon-edge swaps give a corresponding distinct actual Boolean cube (projective metric may shorten at the smallest N).

There is an additional general quantitative sparsity result for d≥4: the conflict graph on the entire K_r catalog (edges mean two valid supports cannot commute) has maximum degree at most r+2. Thus among M=|K_r| initially valid supports one can always choose at least ceil(M/(r+3)) pairwise compatible supports, giving an abstract isometric cube of dimension that large. A packing bound for any compatible family is floor(2 binom(N,r−1)/(r(r+1))). For the cyclic stock the conflict graph is exactly the square of its N-cycle when d≥4, so the largest such compatible family has size floor(N/3). These general cubes are abstract, unless independent actual realizability of their legal edges is established (e.g. the finite complete actual graph censuses, or the rank-two model).

The proof comes from the exact local carousel criteria and the ordered-core sliding-window law; it does not assume a simultaneous real trajectory through coordinate stocks.

## 2. Exact rank-two commutation, including the pentagon exception

In the balanced rank-two carousel on q=2t+1=d+3≥5 labels p_i indexed cyclically, the minimum triangle at index i is

    T_i={p_i,p_(i+1),p_(i+t+1)}.

Its first two positions are adjacent ACTUAL angular leaves, and the third is the distinguished apex. The actual unique new chirotope after flipping that triangle is obtained by exchanging those two adjacent leaf labels in the carousel order, as proved earlier.

Fix T_0 by rotation. Every other T_j belongs to exactly one of these cases:
* j=1 or j=q−1: sole overlap is a leaf of both triangles, since their adjacent leaf pairs are next to one another.
* j=t or t+1: overlap is an internal band edge (two labels), with their apices at opposite endpoints of that shared edge.
* all other j: disjoint.

These are exhaustive by checking when the leaves {j,j+1} or apex j+t+1 mod q can equal one of {0,1,t+1}; an apex-leaf overlap necessarily has the second overlap as listed. Two different triangles never share an apex in both.

After flipping T_0, exchange label positions 0,1. For j=±1, the cyclic gaps of T_j change to permutations of (2,t,t−1). For t≥3 there is no gap one, so they are NOT valid minimum triangles. For t=2 these gaps are (2,2,1), still valid; this is the actual pentagon exception. For j=t,t+1, the gaps become permutations of (t−1,1,t+1), hence they are invalid for every t≥2 (one gap exceeds the half-circle maximum t). For disjoint triangles none of their labels' positions change, so their validity persists. These arguments also apply with the roles interchanged. Consequently for q≥7 two distinct initially valid minimum triangles commute in both orders iff disjoint, and both orders are illegal in the other cases. For q=5 they commute iff they do not share an edge.

For any family of label-disjoint initial rank-two minimum triangles, their adjacent leaf swaps are on disjoint pairs of labels and preserve every remaining triangle's position pattern. Thus their flips commute legally in ANY order, with every subset result still an actual carousel.

## 3. Lifting commutation to arbitrary Gale rank

Use the exact global rank-r validity criterion from the earlier ordered-core work: a nonzero alternating r-sign matrix with full uniform supports is a balanced oriented matroid precisely when each of its contractions by an (r−2)-label prefix S is a balanced rank-two chirotope (three-term GP and cocircuit balance tests).

If U,V are distinct and |U∩V|≤r−2, then any prefix S either belongs to neither (no change), belongs to exactly one (one valid rank-two triangle change), or belongs to both. In the last case residual U\S and V\S are DISJOINT valid triangles. By the previous lemma the first flip preserves legality of the second local triangle, and vice versa. Thus every local contraction after either sequence is again balanced rank two, proving full abstract uniform balanced validity after both operations in either order. The combined sign inversion is the same XOR of two support sign sets, so endpoints agree exactly.

If |U∩V|≥r−1, choose an (r−2)-subset S of the intersection. The residual triangles are distinct, with overlap of one or two labels. For d≥4, q=d+3≥7, so after either first triangle flip the other is illegal in this same rank-two contraction. Consequently the second global operation cannot give a uniform balanced OM. This proves necessity and failure of both orders. In primal complements note |U∩V|=N−2d+|F∩G|=(r+1)−d+|F∩G|, giving the stated equivalent thresholds.

For d=2, q=5; the same proof with intersection-one triangles allowed and intersection-two forbidden proves the threshold |U∩V|≤r−1. More geometrically P is a convex polygon. Its primal minimum center is one polygon edge (common supporting pair of labels); exchanging those two adjacent labels in cyclic polygon order realizes exactly the sign flip on all triples containing both. Thus initial compatible flips are precisely disjoint adjacent-label swaps in the polygon itself, and any family of those is actually realized in any order.

## 4. Isometric Boolean cubes and packing

Let d≥4 and U_1,...,U_k be pairwise compatible. For any prefix S, all initially affected triangles U_j\S with S⊂U_j are pairwise label-disjoint, by the same intersection bound. Any subset of those local minimum flips is legal in any order and leaves a balanced rank-two chirotope. Hence for any subset I⊂{1,...,k}, the global XOR of exactly those support sign inversions is uniform balanced, and every ordering of the flips leading to it remains legal.

The inverted r-basis supports for different U_j are disjoint, since an r-basis in both would need intersection ≥r. Their XOR supports therefore have size exactly (r+1) per included operation. To check that distinct subsets remain distinct after GLOBAL sign identification, and to get the exact projective metric, count a nonempty subset's changed local pair signs at any fixed prefix S. They are a disjoint union of triangles (edge sets) on q≥7 labels, so at most q changed pair signs out of binom(q,2), a fraction at most 2/(q−1)≤1/3. Summing over all prefixes, every r-basis occurs exactly binom(r,2) times, so the same fraction upper bound holds for the total changed r-bases. Thus it is always strictly less than half the full sign matrix; no alternative global alignment shortens the raw distance or identifies two distinct subsets.

For any two selected subsets I,J, their difference is exactly the XOR of the flips in the symmetric difference, so the actual projective chirotope Hamming distance is (r+1)|I△J|. Every minimum-star graph edge changes exactly r+1 signs; triangle inequality for projective Hamming gives graph distance at least |I△J| even if paths through other balanced states are allowed. The exactly that many available toggles within the cube achieve equality. This is therefore an ISOMETRIC Boolean cube, not merely different vertices joined by some paths. If all of its abstract states are independently real, the same lower bound and actual endpoints make it isometric in the actual endpoint graph as well; real existence is not asserted abstractly in general.

The k mutually compatible U form a packing of (r−1)-subsets (no (r−1)-set occurs in two supports). Each U contains binom(r+1,r−1)=r(r+1)/2 such subsets. Therefore k≤floor(2 binom(N,r−1)/(r(r+1))).

For d=2, disjoint actual polygon swaps give every subset actual. They are distinct modulo global sign: their r-basis supports are disjoint, and at any rank-two prefix at most two affected mutually compatible triangles can occur (the compatibility graph on the five triangles is a 5-cycle and has no three-clique). Thus they cannot exhaust the local ten pair signs and cannot exhaust the global basis signs. The projective Hamming formula may fail because the support count can exceed half the full code length (e.g. two disjoint polygon swaps at N5), so we do not assert it here.

## 5. Conflict graph maximum degree r+2 via canonical ordered core

Assume d≥4. Two initially valid supports conflict exactly when they share r or r−1 labels; the former are neighbors in the dual graph of the K_r simplex catalog, of degree at most two by the preceding all-rank theorem. The latter is sharing exactly a codimension-two ridge W of size r−1. Fix U and such a W=U\{u,v} with a DISTINCT support V also valid and U∩V=W. For every w∈W, contract by S=W\{w} of size r−2. The two residual valid rank-two triangles intersect precisely in the label w. The overlap classification above proves that w MUST be a leaf of the local triangle of U, never its distinguished apex. In particular no such w can be apex in residual triple {u,v,w} for any choice of w∈W.

Take any canonical ordered full window for U from the ordered-core theorem, writing

    (a,c_1,c_2,...,c_(r−1),b)

with leaf a first, core increasingly ordered by the coefficients in cone C_a, and other leaf b last. We now inspect its omitted pair {u,v} using the exact local apex formulas in those coordinates.

* If u,v are both leaves a,b, every w in the core is apex of {a,b,w}, contradiction.
* If u=a and v=c_i is a core label, the apex of residual {a,c_i,c_j} for any other core label w=c_j is the EARLIER of c_i,c_j in the increasing core order. Since w cannot be that apex, c_i must precede EVERY other core label, i.e. i=1. With w=b it is also c_i by the two-leaf case. If omitted leaf is b instead, reverse the order, giving c_(r−1). Thus the only such pairs are the two endpoint-adjacent pairs in the full window.
* If u=c_i,v=c_j both core, the apex of residual triple with another core label w is its MEDIAN in the core order. No w remaining may lie strictly between c_i,c_j, so the omitted core pair must be consecutive. If w is a leaf then apex is some core label and imposes no further obstruction here.

Thus the r−1-label exact intersection ridge between distinct valid U,V MUST be obtained by deleting a pair of CONSEcutive positions in the canonical full word. There are r such pairs (not all need yield actual ridges).

Moreover for each fixed W⊂U of size r−1 there is at MOST ONE V sharing exactly W. Choose any w∈W and its prefix S as above. In the local Möbius band, the link of w is the three-edge path, so there are exactly three possible valid triangles containing w, with their triangle adjacencies forming a path of length two. The local U triangle must be at one end (since another triangle shares only w); then the other end is the UNIQUE triangle which shares only w with it. This uniquely fixes the other two labels of V, and hence V itself when S,W are fixed. Thus at most one exact codimension-two conflict neighbor per consecutive omitted pair.

There are at most r such conflict neighbors and at most two codimension-one dual neighbors. Consequently the entire conflict graph has max degree ≤r+2. The usual greedy independent set algorithm chooses one vertex and discards it and its at most r+2 neighbors at each step, giving an independent/compatible family of size at least ceil(M/(r+3)). Its abstract isometric Boolean cube follows from Section 4. This is a genuine uniform sparsity bound strengthened by the new ordered-core geometry, not the much looser direct incidence bound r(r+1).

In the cyclic stock the support family consists of N consecutive length-(r+1) blocks, in circular order. Two distinct blocks conflict iff they lose at most two labels upon shifting, i.e. start positions differ by ±1 or ±2, since both the block length r+1≥3 and its complement length d≥4 exceed two (if r=2, block length3 still works). Thus conflict graph is exactly the square of the N-cycle. Pairwise compatible starts are spaced at least three positions, so there are at most floor(N/3); equally spacing consecutive start differences by three until the final remaining gap of at least three attains that count. This is an exact largest abstract compatible family for this actual starting cyclic type.

## 6. Exact controls and explicit max-degree realization in rank three

The standalone checker uses rank-two contraction GP/balance directly AFTER every tested sign XOR. It constructs the full valid support banks from actual balanced signed-moment-curve and exact Gale-sewn coordinates, and the explicit actual d6,N10 theta bank supplied in seed.json. For every pair it independently compares the global XOR-valid result (every affected prefix GP/balance; other prefixes unchanged) to the overlap criterion. It verifies consecutive missing pair necessity for all exact codimension-two intersections, confirms degree bound, and takes a greedy pairwise compatible family in each stock and verifies ALL its cube subsets.

Controls: 12 cyclic banks ranks2–7 at d2,4; 32 actual sewn stages ranks3–6 and d4,6; one actual theta stock; 17,823 candidates (all signs including negatives), 311 valid stars; 990 tested initial star pairs, 484 ordered codimension-two consecutive-missing-pair checks, 316 complete cube-subset validity tests and 1,874,299 exact local GP sign checks. All agree. For the actual theta bank r=3,d6,N10 there are 11 valid stars; 35 compatible pairs, 20 conflicts, maximum conflict degree FIVE (=r+2), and a greedy selected compatible family of size 3. Thus the general degree bound is sharp already in this rank, though higher-rank sharpness is not claimed. For every cyclic d≥4 bank the exact conflict degree is 4 and cube dimension floor(N/3); d2 checked separately has degree 2 and actual disjoint swaps.

Run node check.js seed.json; compare full control.json. The finite theta stock uses explicit rational source record id 24 from Moritz Firsching's public Apache-2.0 corpus mo271/polytope-data/inscribe/neighborly/neighborly10_6inscribed.txt, Git blob 5fef1cfc387a534138ecfdd3da4395e49687375e, positive homogeneous denominator clearing. Retain upstream license. The general theorem has no dependency on correctness of primary enumeration; the coordinate seed is independently checked for actual Gale balance, GP and positive dependence.

This packet is strictly about legal abstract minimum stars and their conflict/cube topology. It does not imply all their endpoints are real in arbitrary rank or unrestricted C6 facet-independent-set closure.
