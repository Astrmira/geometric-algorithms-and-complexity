# C6: a dyadic outerplanar cover for every triangulation of the cyclic 3-polytope

## Theorem

For every triangulation \(\mathcal T\) of the cyclic 3-polytope \(C(n+2,3)\), on its \(n+2\) vertices with no additional subdivision vertices and with \(n\ge2\), there exists an independent subset of its \(n\) interior-ordered labels (the first and last labels are omitted) of cardinality at least
\[
 \left\lceil \frac{n}{4\lceil\log_2 n\rceil+1}\right\rceil.
\]
Here independent means no tetrahedron of the triangulation has all four vertices selected. This holds for all geometric triangulations of the cyclic oriented matroid, **not merely regular triangulations or a particular lifting weight law**. It consequently rules out a polynomial independence saving within any near-cospherical physical model that arises from lower regular tetrahedralizations of the cyclic 3-polytope, including the preceding smooth cubic spherical direction family for arbitrary nonuniform spacing and arbitrary generic weights. In the actual inscribed4 near-shell transfer the extra pole can simply be omitted too; the independence bound in terms of the original \(n\) interior labels is unchanged. This is a restriction on a specific base oriented matroid, not a general bound on all spherical regular triangulations or all C6 inscribed four-polytopes.

The proof starts from the published bijection of Froese and Renken, *Persistent Graphs and Cyclic Polytope Triangulations*, arXiv:1911.05012v2 (2020), definitions 2.1, 2.4 and the bijection theorem. That important cyclic-triangulation/persistent-graph characterization is prior art, not a new result here. The new ingredient is a dyadic graph of pair supports whose **entire node graph is outerplanar**, using only the X-property and the neighbor predecessor/successor part of their characterization.

## 1. The established graph representation

Order the cyclic vertices as \(0,1,\ldots,n,n+1\). The 1-skeleton on the interior labels \([n]=\{1,\ldots,n\}\) of any triangulation is a *persistent graph* \(G\). This graph has the Hamiltonian neighbor path \(1,2,\ldots,n\), the bar-property (every nonconsecutive edge has a common neighbor between its endpoints), and the following X-property:
\[
 a<b<c<d,\quad \{a,c\},\{b,d\}\in E(G)
     \quad\Longrightarrow\quad \{a,d\}\in E(G).        \tag{1}
\]
Adjoin the two outer labels \(0,n+1\) as universal neighbors, forming \(\widehat G\). This enlarged graph also has (1).

For every edge \(\{i,j\}\) of \(G\) with \(i<j\), the established inverse map \(\Xi\) gives the tetrahedron
\[
 T_{ij}=(a,i,j,b),\qquad
 a=\max\{r<i:\{r,j\}\in E(\widehat G)\},\quad
 b=\min\{r>j:\{r,i\}\in E(\widehat G)\}.                \tag{2}
\]
These are all tetrahedra, one per interior-label edge. In particular \(a,i\) are consecutive left neighbors of \(j\), and \(j,b\) are consecutive right neighbors of \(i\). The sentinels \(0,n+1\) guarantee existence of the two endpoints.

The previous smooth activation-kink argument gives an independent direct explanation of (2) for the fixed-sign regular model: as a parameter increases, each inner point's active left and right endpoints increase in order, and each tetrahedron switches a left and right endpoint simultaneously. Counting each such transition gives the middle edge and its predecessor/successor. Here we use the published combinatorial bijection so the present theorem has no regularity or monotonic parameter-path hypothesis. In fact our dyadic cover result works for any X-property graph with quadruples prescribed by (2) and universal sentinels; the bar-property and triangulation existence are not needed for the cover itself.

## 2. At one dyadic node: three types of covering edges

Build a balanced binary subdivision of the contiguous ordered interior-label interval \([1,n]\) until singletons, with \(L=\lceil\log_2n\rceil\) levels. At an internal node \(I=[p,q]\) split into consecutive left block \(L_I\) and right block \(R_I\) of approximately equal size. Begin a graph \(H_I\) on these labels by adding the following three types of pairs. These are support pairs for a hypergraph cover; it is immaterial to the proof whether every pair is an actual geometric edge of the triangulation (although persistent consecutive-neighbor pairs are).

* **Left gaps.** For each witness \(j\in R_I\), connect consecutive neighbors of \(j\) in \(L_I\) in their index order. Thus a pair \(a<i\) arises when \(a,i\) are both neighbors of \(j\) and \(j\) has no neighbor strictly between them. Call these type L.
* **Right gaps.** Symmetrically, for each witness \(i\in L_I\), connect consecutive right-block neighbors \(j<b\) of \(i\). Call these type R.
* **Mutual extremes.** Connect \(i\in L_I\) to \(j\in R_I\) if \(\{i,j\}\in G\), \(j\) is the rightmost neighbor of \(i\) within the whole node \(I\), and \(i\) is the leftmost neighbor of \(j\) within \(I\). Call these type M.

The consecutive-neighbor property of a left or right gap is relative to the entire original order: every label strictly between its endpoints lies within its own contiguous child block, so no intermediate outside-node neighbor has been ignored. Mutual extremes are only relative to the node as specified.

## 3. The entire graph at a node is outerplanar

Draw the vertices on a horizontal line in increasing index order and represent graph edges by arcs above that line. Crossing of those arcs is equivalent to interleaved endpoint orders \(a<p<i<q\), up to relabeling and shared endpoints; nested arcs can be drawn noncrossing. We prove there are no interleaved endpoints of any two of the prescribed node edges by (1).

### 3.1 Two left gaps cannot cross

Suppose type-L pairs \((a,i)\) and \((p,q)\) interleave, with \(a<p<i<q\). Let their witnesses in the right block be \(u,v\), respectively, so both \(u,v>q\). If \(u=v\), the neighbor \(p\) contradicts consecutiveness of \(a,i\). If \(v<u\), the order \(p<i<v<u\), with graph edges \(p-v\) and \(i-u\), forces \(p-u\) by (1). That again contradicts the first gap. If \(u<v\), the order \(i<q<u<v\), with edges \(i-u\) and \(q-v\), forces \(i-v\), contradicting the second gap. These are all possibilities. Hence type L is noncrossing. Type R is noncrossing by reversing the order, which preserves (1). A left gap and right gap cannot cross because their endpoint sets are in disjoint blocks.

### 3.2 Mutual-extreme pairs

The type-M pairs form a matching: a left label can be the left endpoint of at most one rightmost choice, and a right label can be the right endpoint of at most one leftmost choice. If two such pairs crossed, say \((p,q),(i,j)\) with \(p<i<q<j\), then (1) would force \(p-j\), contrary to the rightmost neighbor property at \(p\). Thus type M also has no crossings internally.

A left gap \((a,i)\) could cross a type-M pair \((p,q)\) only with \(a<p<i<q\) (the right endpoint \(q\) is to the right of the entire left block). Let \(u>i\) be its right-block witness.

If \(q<u\), the graph edges \(p-q\) and \(i-u\) cross in the order \(p<i<q<u\); (1) forces \(p-u\), violating gap consecutiveness. If \(q=u\) this contradiction is immediate from the edge \(p-q\). If \(u<q\), the edges \(a-u,p-q\) cross in order \(a<p<u<q\); (1) forces \(a-q\). But \(a<p\) is in the node, contrary to \(p\) being the leftmost neighbor of \(q\) there. Therefore a type-L gap cannot cross a type-M pair. Reversal gives the same assertion for type R.

Thus **the union of all three edge types** is noncrossing in the same ordered outer-face drawing. It is an outerplanar graph, not merely a union of several separate planar graphs. On \(s\) vertices it has at most \(2s-3\) edges for \(s\ge2\), and each induced subgraph obeys the same bound, with the evident small-size convention.

## 4. Every tetrahedron avoiding the sentinels contains a dyadic graph edge

Take any tetrahedron (2) with all four labels in \([n]\), so it is not incident to either excluded sentinel. Let \(I\) be the lowest binary subdivision node containing both middle indices \(i,j\). Its left child contains \(i\) and its right child contains \(j\).

If \(a\) lies in \(I\), it lies in its left child because \(a<i\). Since \(a,i\) are consecutive left neighbors of \(j\), the pair \(\{a,i\}\) is a type-L pair at this node. If \(b\) lies in \(I\), it similarly lies in the right child and \(\{j,b\}\) is a type-R pair with witness \(i\). Either gives a covering edge.

If neither \(a\) nor \(b\) lies in \(I\), then \(a\) is strictly before the node and \(b\) strictly after it. By their extremal definitions in (2), \(j\) is the rightmost neighbor of \(i\) within \(I\) (no neighbor lies strictly between \(j\) and the next one \(b\)); symmetrically \(i\) is the leftmost neighbor of \(j\) within the node. Hence \(\{i,j\}\) is a type-M pair covering this tetrahedron. This exhausts the possibilities. Tetrahedra containing sentinel 0 or \(n+1\) are already irrelevant when constructing the interior-label independent set.

Let \(H=\bigcup_I H_I\) across all internal nodes. At each level the nodes' ordered intervals are disjoint, and their graphs are outerplanar. Hence on every subset of \(s\) interior labels the induced union has at most \(2Ls\) edges. Every nonempty induced subgraph has a vertex of degree at most \(4L\), so \(H\) is \(4L\)-degenerate and admits a proper \((4L+1)\)-coloring. A largest class has size at least \(\lceil n/(4L+1)\rceil\). By the coverage property it cannot contain any true tetrahedral facet of \(\mathcal T\). It excludes the two sentinel vertices; in a stereographically lifted inscribed4 application exclude the added pole as well, so it cannot contain a pole facet. This proves the theorem.

The proof is a finite combinatorial recursion on the *actual* tetrahedron representation, not a heuristic claim based on sparsity of randomly placed directions. It does not assert that \(H\) is itself outerplanar across all recursion levels; the per-level property is exactly what yields the logarithmic factor. Non-cyclic spherical regular stocks are not covered by the persistent-graph bijection and need their own argument.

## 5. Exact finite control and prior-art boundary

The standalone Node script enumerates every ordered graph containing the Hamiltonian neighbor path at sizes two through seven, 33,867 candidates, and checks both the X and bar properties directly. There are 1,144 persistent graphs in these sizes. For each it explicitly constructs the tetrahedral list (2) (14,622 tetrahedral records in total) and independently checks the cyclic 3-polytope triangulation's union property on all triangular faces and intersection property through all possible alternating primitive Radon five-tuples between distinct tetrahedra (727,792 checks). These are the known cyclic-3 oriented-matroid properties used in Froese–Renken, rather than a black-box tetrahedralization heuristic. It then builds the entire node graphs, checks 15,527 within-node arc-pair crossing comparisons across 6,645 dyadic nodes, and verifies the specific asserted covering edge at the lowest node for each of the 2,983 tetrahedra avoiding the sentinels. The graph union's degree-elimination coloring independently verifies an actual independent class on each full tetrahedral list.

As an additional independent representation, 30 larger exact integer terrains on 20, 40 and 80 vertices give persistent graphs by direct line-of-sight tests (the X and bar properties are also tested), with 3,300 tetrahedral records. The same independent cover passes 4,478 crossing tests and 708 interior tetrahedron-specific hit checks across 1,370 nodes. Every native run completes with exact integer arithmetic only. These finite observations corroborate but are not used in the universal X-property proof.

The parent geometry model's activation thresholds on smooth strictly convex \(H\) with constant-sign \(K_T\) also give exactly the middle-edge/neighbor rule (2) by monotone endpoint jumps, but the mapping itself is the cited established result. This package's contribution is the node-wise **joint outerplanarity** and consequent \(\Omega(n/\log n)\) independent-set theorem. It improves the earlier smooth-curve \(n^{3/4}\) argument by using cyclic order and applying to arbitrary nonregular tetrahedralizations as well. It does not imply a bounded weak chromatic number or a uniform positive independence fraction; both are substantially stronger possibilities left open by this argument.

Primary reference: Vincent Froese and Malte Renken, *Persistent Graphs and Cyclic Polytope Triangulations*, https://arxiv.org/abs/1911.05012 (v2, 16 Nov 2020), definitions 2.1 and 2.4 and the bijection of Section 2.

## 6. An additional exact rank-budget law and near-maximal parity bound

The established predecessor/successor rule gives a second independent identity that sharpens the earlier activation slope-budget argument in every constant-sign case and extends it to every cyclic-3 triangulation. Continue using \(n\) interior labels and sentinels \(0,n+1\), so the physical triangulation has \(n+2\) vertices.

For fixed middle-left label \(i\), list its interior right neighbors \(j_1<\cdots<j_d\). The Hamiltonian path guarantees \(j_1=i+1\) for \(i<n\). Adjoin \(j_{d+1}=n+1\). On each tetrahedron whose middle edge is \(\{i,j_r\}\), the outer right index is \(b=j_{r+1}\). Thus the sum of \(b-j\) over all such tetrahedra telescopes to \(n+1-(i+1)=n-i\). The analogous left-neighbor list for fixed middle-right label \(j\) starts from sentinel 0 and ends at \(j-1\), so the sum of \(i-a\) over all tetrahedra of that middle-right label is \(j-1\). Summing these two identities,
\[
 \sum_{T=(a,i,j,b)}[(b-j)+(i-a)]=n(n-1).              \tag{8}
\]
Every tetrahedron consumes at least two, giving the usual maximum \(F_{\max}=n(n-1)/2\) of true tetrahedra (attained by complete persistent graph). Define the density deficit \(\Delta=F_{\max}-|\mathcal T|\). Then
\[
 \sum_T[(b-j-1)+(i-a-1)]=2\Delta.                     \tag{9}
\]
In particular at most \(\Delta\) tetrahedra have neither outside adjacent pair (both \(i-a\ge2\), \(b-j\ge2\)). Every other tetrahedron contains a consecutive pair of cyclic indices and thus cannot be monochromatic under chronological parity coloring (the two sentinels may also be colored). Among the two parity classes, the total number of entirely selected tetrahedra is at most \(\Delta\). Removing at most one label per such tetrahedron in each class leaves independent sets whose sum of cardinalities is at least \(n+2-\Delta\). Consequently
\[
  \alpha(\mathcal T)\ \ge\ (n+2-\Delta)/2.
\]
For an actual near-shell inscribed4 transfer the pole can be omitted, so this also holds for its facet independence. In particular density near the maximal number of tetrahedra (deficit \(o(n)\) or a sufficiently small linear deficit) forces a linear independent set, regardless of the arbitrary weights.

The exact rank identity also gives the earlier \(n^{3/4}\) alteration bound *without any spacing or smoothness assumption* in the constant-sign activation model: select one label from each alternating chronological block of length \(L_0\), so any selected tetra uses both outside ordinal gaps at least \(L_0\); (8) permits only \(O(n^2/L_0)\) such tetra globally. The expected selected bad count is \(O(n^2/L_0^5)\), yielding \(L_0\asymp n^{1/4}\). The present dyadic theorem \(n/O(\log n)\) is stronger for every cyclic oriented matroid; the metric-sensitive slope-jump identity of the activation theorem remains useful outside this constant-sign regime.

All persistent-graph and larger terrain controls in the replay also verify (8), the integer deficit count (9), and the parity bound by explicitly deleting one selected vertex for each offending tetrahedron in each parity class and testing the resulting two independent sets. The native rerun with these added checks passed; the already reported graph-cover counts are unchanged.
