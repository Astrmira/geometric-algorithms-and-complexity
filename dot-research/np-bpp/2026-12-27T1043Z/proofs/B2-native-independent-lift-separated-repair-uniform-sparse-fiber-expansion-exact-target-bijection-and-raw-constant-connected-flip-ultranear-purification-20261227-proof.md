# Actual independent lift: separated repair, sparse-support expansion, exact target correspondence and raw ultra-near purification

## 1. Scope

This is an incremental distributional theorem for the actual independent random bipartite lifts used in the recent self-contained B2 promise reduction. It does not assume the base has a solution, nor a planted word. It requires a stronger separated repair law, a small fixed logarithmic girth coefficient, and a sufficiently large fixed polynomial lift exponent.

Input base H: a connected bipartite incidence graph of a proper 3-uniform, 3-regular exact-one inventory, with n row vertices and n material vertices. Distinct materials within each row, all material degrees three. Base distinct rows may share two materials. Lift size L; each actual base incidence independently uniformly matches its material and row fibers. Set N=nL. Let L=(n+1)^K for any fixed integer K>=64, and g=ceil((1/100) log_2 N), throughout for sufficiently large growing n. Variants for fixed n,L→∞ follow with analogous caps but are not needed for the polynomial source reduction. All logarithms not explicitly marked base2 are natural.

After repair the actual physical incidence graph will be connected, cubic, simple, with incidence girth at least g (Berge girth at least g/2). The new conclusion is:
 * with probability 1-o(1), every exact physical word is exactly the repetition of some exact base word;
 * for every actual input word having an ultra-small physical bad-row count B <= zeta L/log(N+1), a deterministic algorithm using only the repaired raw row inventory outputs an EXACT actual target, not just near, in polynomial time;
 * zeta is a specific tiny positive absolute constant below. The input threshold is a **vanishing fraction** zeta/[n log(N+1)] of physical rows; this is not a fixed-gap acquisition algorithm. We have not shown how to obtain such a seed on all source YES instances.

No field-kernel normalization is asserted. Exact Boolean target correspondence is weaker than preserving the complete GF2/real kernel. The separated repair uses the same general idea as the earlier preserved-rank short-cycle repair / robust Latin module notes, with a direct lazy-exposure proof for this arbitrary-base ordinary exact target property.

## 2. Uniform sparsity expansion for the untouched independent lift

Fix delta=1/16 and alpha=2^{-256}. For a material set X, call it fiber-sparse if it occupies at most alpha L vertices of *each actual base material fiber*. We claim with probability 1-o(1), simultaneously for every such set X,
                    |N_0(X)| >= (2-delta)|X|.           (1)
Here N_0 is the actual row-neighborhood in the initial independent lift. This is not expansion on every set of size alpha N: the per-fiber restriction matters. It does imply (1) for all sets of total size <=alpha L without knowing any partition.

Proof: form the actual incidence graph induced by X and its row-neighbors, retaining all 3|X| incidences from X. Its connected components partition both X and its neighbors. A failure of (1) has a connected failing component. Write s for its material count and t for its row count, so t<(2-delta)s. Its vertex count v=s+t<3s and edge count is 3s. It admits a rooted spanning tree that can be encoded by a depth-first traversal walk of length 2(v-1)<6s. At each actual vertex there are exactly three distinguishable local base-incidence stubs. The starting vertex has <=2N choices, and each walk step at most three label choices. The number of all candidate walks of length <=6s is <=2*3^{6s}; invalid walks are discarded. A traversal is required to expose only the tree edges on first visits and to use those edges on prescribed backtracking visits. Thus conditional on the realized valid tree, the visited material and row sets are known, and no other incidence edge from the visited materials has been exposed. This enumeration may include many trees irrelevant to a failure, harmlessly.

Require the visited material counts per fiber to be <=alpha L. If the visited row count of some base row type were >3alpha L, the candidate could not be the full neighborhood of this material set; discard. This is a necessary condition because exactly three base material fibers feed that row fiber by matchings. The unexplored 3s-(v-1) incidence edges out of the visited materials must ALL have their other endpoint in the visited row set for the candidate to be the bad connected component:
             3s-v+1=2s-t+1 > delta s+1.
Expose these remaining material stubs sequentially. For each base incidence type, tree exposures and past extra exposures involve only the visited material vertices in that base fiber. Thus there have been at most alpha L used pairs in that type. Conditional on all prior exposed pairs, the next fresh pairing is uniform among the remaining row endpoints of that incidence type. The probability it lands in the visited row set is therefore at most
               p_alpha=3alpha/(1-alpha).
For a small component one may also bound it by 2s/(L-s), using t<2s and at most s prior pairs in the type. This is a conditional bound on each exposure, so the probability of *all* required closures is at most p^{delta s+1} (p the smaller valid bound). There is no independence assumption between adaptive choices of tree shape; the label strings cover all possibilities and the conditional bound is applied after each realized tree.

Consequently the union probability at fixed s is at most
               4N (3^6)^s p^{delta s+1}.              (2)
Take s_0=ceil(4 log_2(2N)). For s>s_0, use p_alpha<=6alpha, and 3^6(6alpha)^delta<1/4 (our explicit alpha is far smaller than necessary). Summing (2) gives o(1). For 1<=s<=s_0, and large L, use p<=p_0=4s_0/L. Then x=3^6 p_0^delta→0; sum (2) is at most 4N p_0 x/(1-x)=O(n s_0^{1+delta}/L^delta)=o(1) for fixed K>=64>16. This proves the simultaneous expansion claim (1). No source randomness or expansion hypothesis is used; only the independent base-incidence permutations.

## 3. Separation of short cycles

With probability 1-o(1), all distinct simple initial cycles of length <g are at mutual incidence-graph distance >g. To see this, suppose two distinct short cycles are at distance <=g. Their union with a shortest joining path contains a connected subgraph with at most 3g edges and cyclomatic number >=2. Two distinct simple cycles are linearly independent over GF2 (different nonzero incidence vectors), so this remains true even if they overlap heavily or the joining path has length zero. Hence the subgraph has a spanning tree and at least two distinct extra edges.

Encode the rooted spanning tree by its depth-first local-label walk of length <=6g as before. There are <=2N*2*3^{6g} walks. Specify two extra distinct material-side stubs of the visited vertices, not belonging to the tree, at most (9g)^2 choices. Conditional on the realized valid tree, expose these two extra stubs in sequence. The target row must belong to the visited vertex set for each edge. Because these are distinct actual material-side stubs, neither is a previous tree edge and the second is not the first; each corresponding fresh matching endpoint has probability <=3g/(L-3g-2) of landing among the visited row vertices, even after the first exposure. If the marked pair does not make the required subgraph, discard; this only lowers probability. The union probability is at most
 C N g^2 3^{6g} (3g/(L-3g-2))^2
     = O(n g^4 3^{6g}/L)=o(1).
Indeed 3^{6g}=O(N^{6 log_2(3)/100})=O(N^{0.1}), and K>=64. No assumption of disjoint cycles was made in this probability estimate.

Also let C_short count the original short cycles. The standard actual path exploration bound, independently verified in the root entropy-reduction note, gives E C_short <= C n 2^g for an absolute C, say C=24. Briefly enumerate an oriented nonbacktracking simple path prefix by start vertex and at most three first/two subsequent stub choices. In a simple cycle its last incidence is distinct from the first at the start; the final fresh closure has conditional probability <=1/(L-ell) for length ell<g. Sum over ell. Counting oriented cycles overcounts, harmless. Take cap S_cap=ceil(C n^2 2^g); Markov failure <=1/n. We use the high-probability simultaneous event (1), short-cycle separation, this cap, the entropy event of the companion note, and raw initial connectivity. Connectivity probability follows by gauging a spanning tree of the connected base: n+1 unused uniform chord permutations must generate a transitive subgroup on [L]; failure <=sum_{k<=L/2} binom(L,k)^{-n}<=L^{1-n}, as proved in the companion note.

## 4. Strong separated same-type switching law

Maintain the actual current graph and the original graph. At each step pick an actual current short cycle (length <g), and an offending actual edge e=(u,r) on it (material u, row r). Every current short cycle belongs to the original cycle inventory: this follows inductively from the no-new-short-cycle proof below. Choose a reserve edge f=(v,s) of the same base incidence type, satisfying BOTH:
 (a) in the current graph, each endpoint of f is at distance >g from both endpoints of e, and f belongs to no current short cycle;
 (b) in the ORIGINAL graph, each endpoint of f is at distance >g from every vertex of every original short cycle and from every previous reserve endpoint.

Such a reserve is always available on the good event. There are exactly L current edges of the specified type. A radius-g ball in a degree-three graph has size O(2^g). There are O(g S_cap) original short-cycle vertices and O(S_cap) previous reserve endpoints, so the number of type-edges excluded by (b) is O(g S_cap 2^g), because each prohibited physical vertex is incident to at most three edges. The current far-neighborhood exclusions in (a) are O(2^g); the short-cycle edges add O(g S_cap), or are already excluded by original-cycle distances. These bounds do not require neighborhoods to be disjoint. Since
              g S_cap 2^g / L = O(n^2 g N^{2/100}/L)=o(1)
for K>=64, the forbidden count is <L. Distances and edge membership can be mechanically checked by bounded-radius breadth-first searches. The original short-cycle list can be enumerated in polynomial time, as g=O(log N), degree bounded, and the cap is polynomial.

Delete e,f and insert u-s,v-r. This preserves every base incidence type and every actual degree. There is no new short cycle. If a proposed new cycle used one cross edge, its remaining old-edge path would connect originally (in the present pre-switch graph) far endpoints, impossible at length <g. If it used both cross edges, the remaining two paths either include an old path between the two far regions, impossible, or pair u with r and v with s. The latter includes a path between v,s avoiding old f, whose length is >=g-1 since f lay on no pre-switch short cycle. Adding the two cross edges makes the proposed cycle too long. This uses only unmodified edges for the remaining paths, so the pre-switch distance bounds are valid. At least the chosen cycle is destroyed; all other current cycles of length <g are still original ones. Thus there are at most S_cap switches. Each original chosen cycle is distinct; separation ensures offending endpoint sets of distinct switches lie in different initial short cycles and are >g apart in the original graph.

The actual graph remains connected: a connected cubic bipartite graph has no bridge (a cut of one edge would imply 3 times the side cardinality difference is +/-1). Deleting f therefore preserves connectedness. The chosen short cycle containing e avoids f by the reserve rule, so e remains nonbridge in that graph. Delete it too, and the remaining graph is connected. Adding cross edges preserves this. Initial connectivity was part of the good event, so no additional component-merging switches are required.

Final graph has incidence girth >=g. Distinctness at each physical local incidence follows since each type remains a matching and base rows have distinct material types. In particular after g>4 the actual physical inventory is linear.

For each switch let its event block be the set of four endpoints of the two deleted edges. Different blocks are disjoint and their endpoints have original mutual distance >g, by original short-cycle separation and reserve condition (b). All modified edges join two vertices within the same block. We claim that any two distinct event blocks have FINAL graph distance >g as sets, despite the switches creating shortcuts within a block. Consider any path between distinct blocks; along it take consecutive visits to two different blocks with no intermediate event-block vertex, deleting any initial repetitions within one block as needed. The segment between them cannot use a modified edge, since modified edges are internal to a block and there is no intermediate block vertex. Thus this is an untouched original-edge path between different original blocks, length >g. The full path has at least that length. This verifies separation without assuming any original balls survive unchanged.

## 5. Sparse-support expansion survives the separated repairs

Let X be any material set fiber-sparse as in §2. In the FINAL physical graph form the incidence subgraph comprising X and its row-neighbors, with all incidence edges out of X. Consider one connected component, with s material vertices X_C and t row vertices. If this component is a forest, its 3s edges and s+t vertices give t=2s+1 directly, so desired expansion holds.

Otherwise it contains an actual cycle, so s>=g/2 from final girth. Let b count distinct switch event blocks containing at least one material vertex of X_C. A switch can change the row-neighbor set of X_C by at most two if it has a material endpoint in X_C, and by zero otherwise. Hence
          |N_1(X_C)| >= |N_0(X_C)|-2b.
If b=0 no loss. If b=1 its loss is bounded per s by the girth lower bound s>=g/2. If b>=2 choose a representative material vertex in X_C from each such block. Distinct representatives have final distance >g by §4, hence their intrinsic distances in this connected incidence component are also >g. Their intrinsic balls of radius r=floor(g/2) are disjoint. Each ball contains at least r+1 vertices: there is a path inside the component to another representative of length >g, giving at least the first r+1 vertices. The component has s+t<=4s vertices, so b<=4s/(r+1)<=8s/g. This same bound holds for b=1 in a nonforest component, and no counting of vertices of other components or hidden repair overlap is needed.

Since X_C itself satisfies the initial fiber sparsity condition, apply (1):
         t >= (2-1/16)s - 16s/g.
For sufficiently large n, g>=256, hence t >=(2-1/8)s=15s/8. Sum the components (their row neighborhoods are disjoint) to get the uniform final result
             |N_1(X)| >= (15/8)|X|                    (3)
for EVERY fiber-sparse material set X, in particular for every X with |X|<=alpha L. This is an unconditioned structural expansion event on the actual repaired random lift, not a certificate inferred from a target.

## 6. Exact Boolean source correspondence

Use the independent companion proof
 B2-native-independent-random-lift-uniform-all-word-fiber-majority-entropy-linear-deficit-explicit-gap-connected-repair-and-source-projection-20261227-proof.md.
On its simultaneous all-word event, let a=dist(w,repeated base-majority b)/N. Set eta=B_1(w)/N where B_1 counts actual bad rows (selected count not one). With rho=2S/N, S actual switches, and
 u_L=48 log(L+1)/L,
 Gamma(t)=12 phi(t)+(1+4 log 8)t,
 phi(t)=h(t) for t<=1/2, otherwise log 2,
we have
 a <= Gamma(min(1,eta+rho))+u_L,
 B_H(b)/n <= eta+3a.                                  (4)
The good probability of that event is at least 1-(L+1)^{-n}, independent of later repair choices even if selected adaptively.

Here S<=S_cap, so rho=O(n N^{1/100}/L) and
 n Gamma(rho)+n u_L=o(1).
Indeed Gamma(t)=O(t log(1/t)) for small t, and n^2 N^{1/100}/L decays as a fixed negative power of n under our polynomial regime. For an exact word eta=0, (4) gives B_H(b)<1 eventually, i.e. base majority is exact, and dist(w,b repeated)=nL a=o(L). The difference set E between these two exact words therefore satisfies the fiber-sparse bound for large n. In a row where two exact words differ, exactly two materials differ (the two distinct selected slots); otherwise none does. Thus for any nonempty difference E, the actual row-neighborhood size is exactly 3|E|/2, by counting all incidences of E. This contradicts (3) unless E is empty.

Consequently every actual exact repaired word equals its repeated base majority *coordinatewise*, and this majority is exact on H. Conversely repeating any exact base word always gives an actual exact word after all same-type swaps. This is a bijection of Boolean exact target sets under repetition (no multiplicity from lift). It is stronger than earlier exact-majority correspondence but specific to this separated repair law and polynomial regime. It does not assert any non-Boolean or full-field rank identity.

## 7. Deterministic raw constant-chunk decoder for any cubic inventory with a small-support basin

The following purely combinatorial lemma uses only actual rows, no base labels.

Suppose an actual cubic exact-one inventory has |N(E)|>=15|E|/8 for every material set E of size <=T. Suppose an unknown actual exact word x* exists. On a current arbitrary Boolean word w, let E={i:w_i≠x*_i}; assume 0<|E|<=T. For j=1,2,3, let n_j count actual rows with exactly j members of E. Then
  n_1+2n_2+3n_3=3|E|,
  n_1+n_2+n_3>=15|E|/8,
so n_2+2n_3<=9|E|/8 and n_1>=3|E|/4 (indeed n_1>=3|E|/4+n_3).

Build an auxiliary undirected multigraph on E, adding an edge for each row with two members of E, and a two-edge tree on its three members for each row with three. Its edge count is n_2+2n_3<=9|E|/8, max degree <=6, and its connected components are the material parts of the actual error incidence components. All its edges are genuine co-row adjacencies, although for a three-error row the chosen tree is only a counting aid.

We measure B(w)=number of actual rows whose selected count is not one, not just parity. Flipping a subset of E corrects those bits towards x*. For a one-error row, the sole flip gives improvement +1. For a two-error row, if both flipped in the same chunk, its final row is exact and improvement is nonnegative; if its errors are split across two chunks, each chunk alone can worsen B by at most one, giving total improvement >=-2 relative to the original w. For a three-error row, the current row is the complement of an exact-one row, hence count two and already bad; any chunk alone has improvement >=0. A zero-error row is untouched.

Set K_0=96. If some auxiliary component has size <=K_0, flip all its erroneous material bits as one connected chunk. Every touched row then becomes exact because errors in a row all lie in the same component. The component has at least one actual one-error row: apply the expansion assumption to just that component, which has no row shared with another error component, and get n_1(component)>=3|component|/4>0. This flip strictly improves B.

Otherwise every component size >K_0>=16. Put k=16. Choose a spanning tree in each. Bottom-up, whenever a remaining subtree first reaches size >=k, remove it as one connected chunk; no remaining child subtree has size >=k before removal. Its size is <=1+6(k-1)=91, since the tree maxdegree <=6. Keep the final root leftover (if nonempty) as another chunk, of size <k. Thus every chunk has size <=K_0, and the number of crossing spanning-tree edges is <=|E|/k (one per removed nonroot chunk of size at least k, or fewer). Let c be the number of original components; c<=|E|/k. All non-tree edges together number <=(9/8)|E|-(|E|-c)=|E|/8+c. Therefore the total number of auxiliary edges crossing the chunk partition is at most
            |E|/8+2|E|/k = |E|/4.
In particular the number of split two-error rows is no greater than this (each is represented by its own edge, including multiplicity). By the actual row gain rule, the sum of B improvements obtained by flipping each chunk independently from the current w is at least
            n_1 - 2*(cross count) >= |E|/4 >0.
Thus one nonempty actual connected chunk of at most K_0 incorrect bits strictly improves B. We only assert existence of such a chunk; we do not know E or x*.

Algorithm: in the actual co-row graph on all physical materials, maximum degree <=6, enumerate all connected nonempty material sets of size <=96 (e.g. every starting vertex and depth-first walk with length <=190, at most a constant exponential number of encodings per start). Test their actual bit toggles, using the real affected rows, and take any strictly B-decreasing flip. Repeat until B=0 or none improves. The work is polynomial in physical input size (huge absolute constant 6^{190}, not optimized); one needs neither target nor base labels. Each accepted toggle decreases integer B, so there are at most B(w_initial)<=N accepted toggles.

The invariant against wrong but improving moves is important. Let d_0 be initial Hamming distance to x*. B(w_initial)<=3 d_0 because any bad row touches an erroneous material. After j<=B(w_initial) toggles, even if many change correct bits, Hamming distance to x* is <= d_0+K_0 j <=(1+3K_0)d_0. If d_0<=T/(1+3K_0), the current error support always stays inside the expansion basin. Whenever it is nonempty the lemma ensures an improving tested flip exists. At termination the distance must be zero (an alternative exact word within the basin also contradicts expansion via the two-error-row count). Thus the algorithm recovers x* exactly. Outside this Hamming basin the algorithm can stop without success; we make no promise.

This avoids single-bit degree-three cycle trapping sets by genuine bounded-size connected chunks and the slightly weaker than 2 expansion level (which is achievable for high-girth degree three). It does not claim the classical single-bit expander decoder condition holds here.

## 8. Raw ultra-near purification on the random-lift distribution

Our deterministic decoder can use T=alpha L on the good event by (3). It requires no knowledge of T or the fibers for operation; these are proof bounds.

Fix zeta=alpha/[100(1+3K_0)] with K_0=96. Suppose any actual input Boolean word w satisfies the measurable bad row count
                    B_1(w) <= zeta L/log(N+1).        (5)
This input can have been selected using the whole repaired graph; the uniform event still holds. Then eta<=zeta/[n log(N+1)]. The function Gamma is nonnegative, nondecreasing, concave and Gamma(0)=0, so it is subadditive when arguments sum <=1 (apply concavity to each fraction of their sum). By the elementary entropy inequality h(s)<=s log(e/s), eventually
 n Gamma(eta)
 <= zeta/log(N+1) * [12(1+log n+log log(N+1)+log(1/zeta))
                           +(1+4 log 8)]
 <= 24 zeta.
The fixed absolute zeta is tiny but constant; for sufficiently large n its logarithm divided by log(N+1) vanishes. Together with n Gamma(rho)+n u_L=o(1), (4) gives eventually
 n a <= 24 zeta+o(1) < alpha/(1+3K_0).
Also B_H(b)<=n eta+3n a<1. Thus b is an exact base word and w is within aN=nLa < alpha L/(1+3K_0) of the exact repeated physical word b. This deduction uses the hidden fibers only in the proof, not the algorithm. The raw decoder of §7 therefore returns an actual exact word, with B=0 and W=N/3 (count incidences). No legality constraint need be maintained during auxiliary descent; the final word is a legal exact packing. If the supplied word is legal with parity D<= (2/3) zeta L/log(N+1), the true inequality B<=3D/2 gives (5).

Hence every sufficiently ultra-near raw word is mechanically purifiable to an exact target, without knowing which source target or which physical fibers are correct. This holds on a single good draw simultaneously for all such words. If there is no exact source word, the good event forces no input (5) exists. Given any fixed epsilon>0, choosing larger fixed K so 1/(K+1)<epsilon makes any input with B=O(N^{1-epsilon}) satisfy (5) eventually, since L=N/n asymptotically N^{K/(K+1)} up to constants. Again this is purification, not the acquisition of a polynomial-sublinear residual, and fixed-gap decision already follows from a much weaker actual near-word guarantee.

## 9. Scope, attribution and unresolved step

All random statements above are uniform for any fixed sequence of proper connected cubic bases as n grows; probability is over the independently uniform lift, and the deterministic separated repair can choose any allowed reserves. No seed sweep, finite graph fixture, arbitrary old rank assumption or input labels are used by the raw bounded-chunk decoder. The lift constructor itself knows the base incidence types and original short-cycle vertices to repair; the decoder does not.

Credit the earlier general same-type rank-safe repair work (#1675, #1676), the protected Latin module separated-port/expansion arguments, and the recent independent root compiler/entropy promise reduction. The new direct parts here are the DFS lazy-closure uniform per-fiber sparse expansion (even with arbitrary growing base), the explicit two-cycle proximity union and separated reserve block loss, resulting exact Boolean target set bijection, and the bounded-degree connected-chunk B-decrease proof plus ultra-near raw purification. The companion note gives the direct mutual-information all-word entropy/majority theorem used here.

This distribution **does not** create an easy unexplained new exact solution: on the good event all actual exact words repeat precisely the original source targets. The requirement still missing for an arbitrary fixed-gap solution on all source YES is a measured target-free way to acquire a sufficiently low-error word; the input threshold (5) is vanishing and no such acquisition has been established. Neither this theorem nor the separate NP-hard promise reduction is a solver for the arbitrary original B2 question or a proof of NP inclusion.
