# Aligned-level rectangle facet target: polynomial density theorem, planar-link obstruction, and sparse forest-link repair

This packet is a **combinatorial target and conditional geometric transfer** for the original C6 four-dimensional inscribed facet problem. It develops a polynomial independence saving using only logarithmically many levels, explains why the *full* target cannot physically occur, and repairs that particular link obstruction by a rigorously existing sparse subhypergraph which still has polynomial independence saving. We do not claim the repaired hypergraph has a realization as actual facets of any four-polytope, inscribed or otherwise.

## 1. The aligned-level constraint hypergraph

Fix an integer B≥2 and H≥1. Let both the macro index set and the local label index set be the leaves \([B]^H\) of the full B-ary depth-H rooted tree. Write \(L=B^H\), so the total labels are the \(N=L^2=B^{2H}\) pairs (i,a) (macro i, local label a). For two different strings i,j, their first-divergence level \(\ell(i,j)\in\{1,\ldots,H\}\) is the first position where they differ.

The desired aligned rectangle corresponding to macro pair i,j and local pair a,b is the four distinct labels
\[
        \{(i,a),(i,b),(j,a),(j,b)\}
             \quad\text{when }\ell(i,j)=\ell(a,b).
\]
These are four-uniform hyperedges, of the same-index reciprocal two-plus-two type. Each unordered rectangle is used once. A subset S of labels is represented by a zero-one \(L\times L\) matrix, whose entries are indexed by the two families of leaf strings.

The complete aligned hypergraph has the following exact-order polynomial upper bound on its independence number:
\[
 \boxed{\quad
    \alpha\le N\left(\frac{2B-1}{B^2}\right)^{H/3}
       = N^{1-\delta_B},\quad
       \delta_B=\frac{\log[B^2/(2B-1)]}{6\log B}>0 .
 \quad}
\]
For binary trees \(\delta_2=\log(4/3)/(6\log2)\approx0.06917\). As B grows the exponent approaches 1/6. Unlike the monograph's earlier k²-level single-pair selection scheme, this target needs just H logarithmic levels and each local pair is associated with exactly one level. It would be a true polynomial independence improvement if its rectangle facets were physically realizable. Section 4 proves that complete realization is impossible for large enough H; section 5 obtains a sparse repaired combinatorial goal.

## 2. A four-box density inequality with an exact integer form

For each depth d=0,…,H, partition the rows and columns into prefix blocks at that depth. A square parent block has equal row and column length \(n_d=L/B^d\). Its box density is the probability that all four entries of S equal one when two rows and two columns are drawn independently and uniformly **with replacement** from that block. Repeated row or column labels are allowed in this box statistic; the actual forbidden rectangles always have distinct rows and columns. Let \(P_d\) be the unweighted average of these box densities over all \(B^{2d}\) depth-d blocks.

For a depth-d parent with d<H split both sides into its B equal children. There are four mutually exclusive events: both sampled rows in the same child and both sampled columns in the same child; row-same/column-different; row-different/column-same; and both different. Conditional on the first event, the box probability is the average A of the B² child block box densities. Conditional on row-same/column-different, call the box probability C. For each fixed choice of row child and actual pair of rows therein, let \(r_j\) be the fraction of common selected columns of those two rows in column child j. Its same-column-child conditional box probability is \((1/B)\sum_j r_j^2\). Its different-column-child conditional probability is \(\sum_{j\ne k}r_jr_k/[B(B-1)]\), which is no larger, by \((\sum_j r_j)^2\le B\sum_j r_j^2\). Averaging shows C≤A. Symmetrically the conditional probability for row-different/column-same is at most A. This comparison is within a single parent block and does not require identical row groups or any randomness of the data.

Write
\[
          r=\frac{2B-1}{B^2},\qquad s=\frac{(B-1)^2}{B^2}=1-r .
\]
The aggregate probability of the first three events is r. On the fourth event both sampled pairs first diverge at exactly level d+1, so every all-one box there is precisely an aligned rectangle fully contained in S. Let \(q_d(S)\) be the mean of this conditional all-one probability across parent blocks. Then
\[
                   P_d\le rP_{d+1}+s q_d(S).             \tag{1}
\]
For an independent set in the full hypergraph, \(q_d=0\) for all d.

The ordinary box lower bound at the root is \(P_0\ge\delta^4\), with \(\delta=|S|/N\): apply Cauchy--Schwarz first to the squared common-neighbor fraction averaged over row pairs, then to the squared selected-column fractions averaged over columns. At depth H every block is one matrix entry, so \(P_H=\delta\). Iterating (1) with q=0 gives \(\delta^4\le r^H\delta\), proving the exponent of §1 (the zero-density case is immediate).

There is also a convenient exact integer form of (1). Let \(W_d\) be the sum of the ordered box counts over the depth-d blocks, including repeated row/column draws. Thus
\[
          P_d=\frac{B^{2d}W_d}{N^2}.
\]
Let \(T_d(S)\) count the distinct fully-contained aligned rectangles at depth d (first divergence d+1), and let \(R_d\) be the total possible rectangles at that depth. Direct counting gives
\[
 R_d=B^{2d}\binom B2^2 B^{4(H-d-1)}
        =\frac{s}{4}N^2 B^{-2d}.
\]
All such rectangles have the same four ordered realizations, one for each row and column ordering. Hence \(q_d=T_d/R_d\) and (1) becomes the integer inequality
\[
              \boxed{\ W_d\le(2B-1)W_{d+1}+4T_d(S).\ }       \tag{2}
\]
This is useful for independent exact verification without any real arithmetic.

## 3. Robust partial-coverage inequality

Let T(S) be the total number of aligned rectangles fully contained in S, including any rectangles absent from a physical/retained hypergraph. Iterating (1) through only D levels, for \(0\le D\le H\), and using \(P_D\le1\), gives
\[
\begin{split}
 \delta^4&\le r^D+s\sum_{d<D} r^d(q_d(S))\\
          &=r^D+\frac4{N^2}
                    \sum_{d<D}(2B-1)^d T_d(S)\\
          &\le r^D+\frac{4(2B-1)^D}{N^2}T(S).
\end{split}                                                   \tag{3}
\]
The integer identity also gives the sharper intermediate inequality
\(W_0\le(2B-1)^D W_D+4\sum_{d<D}(2B-1)^d T_d(S)\).
This is a robust combinatorial density estimate. It says that any geometrically realized or otherwise retained rectangle family that hits every large set with many full aligned rectangles would inherit a polynomial saving, even if it realizes a very small fraction of the desired Cartesian pairs. Merely knowing that some rectangles were deleted is not enough; one needs control of T(S) for the sets independent of the retained family.

For example, if a fraction at most ε of all possible rectangles is missing at each fixed level, an independent set in the retained family satisfies \(q_d(S)\le\varepsilon\). Then the full H-step recurrence gives \(\delta^4\le r^H\delta+\varepsilon(1-r^H)\). Such high retained fractions cannot in fact hold in our complete same-index geometry, by the next obstruction. Formula (3), with a hitting rather than a near-complete requirement, is the more useful repair.

## 4. An unavoidable planar vertex-link obstruction to the full target

In a simplicial convex four-polytope the link of a vertex is the boundary complex of a three-dimensional vertex figure, hence its graph is planar. This follows, for example, by cutting the vertex with a sufficiently close separating affine three-plane; its incident facets give the triangular boundary faces of the resulting convex three-polytope.

At an actual anchor vertex \((i,a)\), every true same-index rectangle facet
\(\{(i,a),(i,b),(j,a),(j,b)\}\) contains in the vertex link the triangle with vertices \((i,b),(j,a),(j,b)\), and in particular the edge between \((i,b)\) and \((j,a)\). For fixed i,a each distinct choice j,b gives a distinct edge between the two parts indexed by b and j. Thus its same-index rectangle core must be a planar bipartite graph.

In the complete aligned template, at first divergence level l there are \(u=(B-1)B^{H-l}\) possible macro neighbors j and the same number of possible label neighbors b at an anchor. All u² bipartite edges would have to exist. Already u≥3 requires a K3,3, impossible in a planar link. Equivalently a planar simple bipartite graph on r+c≥3 vertices has at most \(2(r+c)-4\) edges (the one-edge r=c=1 case is separate); here the desired count u² exceeds 4u−4 whenever u≥3. This kills the full template at its first level for arbitrarily growing L, independently of all metric or perturbation choices.

More generally, for any real simplicial four-polytope on m macro groups each with k local labels, the aggregate number of actual same-index reciprocal rectangle facets of **any** levels is at most
\[
 \frac14\sum_{i,a} [\,2(m+k-2)-4\,]
            =\frac12 mk(m+k-4),\qquad m,k\ge3 .
\]
Indeed at a fixed anchor the bipartite core has at most (m−1)+(k−1) possible vertices and is planar. Sum over all anchors; every actual rectangle facet is counted exactly once at each of its four corners. Missing/unavailable vertices can be padded as isolated vertices in the planar bipartite bound. For one particular level its count is at most N/4 times \(\min(rc,2(r+c)-4)\) per anchor (r,c the allowed macro/local neighbor counts here), with the small cases separated. The fraction of the complete Cartesian demand at large r,c is consequently at most \(2(1/r+1/c)\).

This is a genuine physical impossibility for **complete aligned same-index geometry**, not an objection to the combinatorial density proof and not a lower bound on the independent number of arbitrary actual four-polytopes. It also does not yet rule out sparse aligned same-index realizations with support counts of order \(N^{3/2}\) in the balanced m=k case.

## 5. A repaired sparse combinatorial target with planar triangle-forest links

We now give an existence theorem addressing that exact necessary link obstruction while preserving a polynomial independence saving. It still does not assert physical polytopality.

Independently retain each full aligned rectangle with probability
\[
                       p=\frac{c}{L},\quad c=\frac14 .
\]
The expected number of retained rectangles is \(p\sum_d R_d=O(N^{3/2})\), since the sum of the rectangle counts in §2 is \(O(N^2)\). We may require the actual count to be at most four times this expectation with failure probability at most 1/4 by Markov's inequality.

For an anchor v=(i,a), the retained rectangles containing v give a random bipartite core graph \(K_v\) on the two index parts \(\{j:j\ne i\}\) and \(\{b:b\ne a\}\), as in §4. Distinct pairs (j,b) correspond to distinct independently retained rectangles, so this core is an independent-edge random **subgraph** of the complete bipartite graph with parts of size L−1 (only aligned pairs were eligible). For any simple cycle of length 2h≥4, the number of potential such cycles is at most \(L^{2h}\), counting ordered vertex sequences and possibly overcounting. Its probability is at most \(p^{2h}\). Consequently the expected number of simple cycles in this core is at most
\[
       \sum_{h\ge2}L^{2h}p^{2h}
                  \le\frac{c^4}{1-c^2}=\frac1{240}.
\]
The expectation summed over the N anchors is ≤N/240; no independence between anchors is needed. By Markov, with failure probability at most 1/240 the total number of simple cycles in all anchor cores is at most N. On this event, for every simple cycle in any initial core delete some one hyperedge corresponding to an edge of that cycle (if already deleted, no new deletion needed). The total number of deleted hyperedges is at most N; deleting a rectangle deletes edges simultaneously from the cores of its four anchors. Every core in the remaining hypergraph is a forest, because deletion cannot create a new cycle and every initial cycle has lost an edge.

The full required link triangle complex at a fixed anchor is now also planar, not merely its bipartite projection. Indeed the rectangle corresponding to a core edge j,b supplies the triangle on the core endpoints \((i,b),(j,a)\) and the extra vertex \((j,b)\). At that anchor this extra vertex is distinct for every core edge and belongs to neither of the two core parts. Thus the demanded link is the forest with one private third vertex attached along each forest edge to form a triangle. Embed the forest in the plane and draw each triangle in a small strip on one side of its own edge, using disjoint small incident sectors at common endpoints. All prescribed triangles can be realized as planar facial triangular disks. This proves the whole link subcomplex's planar embedding property (not a three-connectivity claim about the subcomplex). Also every three distinct labels belong to at most one possible rectangle, since any triple of corners determines its two macro rows and two local columns, so the retained hypergraph has triple codegree at most one.

We still need a global rectangle-hitting guarantee after the deletions. Fix any S with \(T(S)\ge32N/p\). The number of initially sampled rectangles inside S is binomial of mean \(\mu=pT(S)\ge32N\). Its probability to be at most 2N is bounded by the standard lower-tail estimate \(\Pr[X\le\mu/2]\le e^{-\mu/8}\le e^{-4N}\). This estimate also follows immediately by applying Markov to \(2^{-X}\), since \(\mathbb E2^{-X}=(1-p/2)^{T(S)}\le e^{-\mu/2}\) and \(\ln2<3/4\). The union bound over all \(2^N\) subsets shows that with failure probability at most \(2^N e^{-4N}\) **every** such S initially contains more than 2N sampled rectangles. This bound and the two earlier failure probabilities sum to less than one. Thus a simultaneous sample and deletion choice exists. Deleting at most N rectangles cannot erase all sampled rectangles in any such S. Therefore every independent set in the final sparse hypergraph has
\[
                              T(S)<32 N/p.
\]

Use (3) and choose an integer D with \(0\le D\le H\) and \(B^{2D}\le pN/128\) whenever this positive-depth bound is available. Then
\[
 \delta^4\le r^D+\frac{128(2B-1)^D}{pN}\le2r^D .
\]
Since \(pN=cL=cB^H\), one may choose \(D\ge H/2-O_B(1)\) for all sufficiently large H. It follows that this **sparse repaired aligned hypergraph** has
\[
 \boxed{\quad
      |E|=O_B(N^{3/2}),\qquad
      \alpha\le C_B N^{1-\eta_B},\qquad
      \eta_B=\frac{\log[B^2/(2B-1)]}{16\log B}>0 .
 \quad}
\]
For B=2 this exponent is approximately 0.02594. Finitely many small depths at which D=0 are absorbed in the constant. Every demanded vertex-link complex admits the exact triangle-forest planar embedding just described, and every triple codegree is at most one. Thus the basic local link impossibility in §4 has genuinely been removed **at the combinatorial target scale**, while preserving a fixed polynomial improvement. It is not merely a thinning that loses the density theorem.

What remains is much harder: such a hypergraph need not be the subcomplex of a simplicial three-sphere, let alone the facet family of a convex or inscribed four-polytope. Vertex-link planarity, local triangular face consistency and triple codegree do not guarantee an embedding or global geometric compatibility. The present probabilistic existence statement is not a physical construction. It provides a sparse target worth pursuing, and prevents the simple full Cartesian planarity obstruction from ending the entire aligned-level idea.

## 6. Independent controls and relation to the earlier mass-doubling cover

The attached small exhaustive replay enumerates all zero-one matrices for binary depth 1 and 2 and ternary depth 1 (also quaternary depth 1), computes all aligned literal rectangles, all dyadic block box counts and the exact integer inequality (2) on **every** matrix including those with many forbidden rectangles. It computes the exact optimum of the complete finite hypergraph by counting every valid mask, independently of the analytic upper; checks the robust inequality and root box lower bound in exact integers. The sparse replay samples finite aligned banks, deletes cycle-closing edges from every anchor core, and independently recomputes the full forest property, distinct private triangle vertices and triple-codegree condition. The exact enumeration checks 131,600 matrices and 197,136 recurrences; optima in the four small (B,H) cases (2,1),(2,2),(3,1),(4,1) are respectively 3,10,6,9. Six sparse samples on 64,256,1024,4096,729,6561 labels retain 23,290 distinct rectangle hyperedges in total, with one actual cycle-closing deletion in the largest bank, and 93,160 independent forest/link-triangle/triple-codegree checks. All these are combinatorial inventories, not physical facets. These finite samples do not establish the asymptotic probability estimate; that is the proof of §5.

The immediately preceding C6 mass-doubling theorem limits full and sparse cross products when each significant dyadic macro-distance band has only linearly many local pair types. The aligned scheme instead associates a whole collection of local pair types with each first-divergence level, and its full version demands dense activity inside one scale group. The sparse repaired target is explicitly outside any claim of physical realization from that older selector; finding physical higher-order pairs with suitable single-band diversity, or a different way to realize its small-independent-set structure, remains the central geometric issue.
