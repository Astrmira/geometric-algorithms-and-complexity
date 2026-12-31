# Polylogarithmic graph covers for noninterlacing hypergraphs; near-linear independence of cyclically projected inscribed 4- and 5-polytopes

**Result.** Suppose an inscribed simplicial four-polytope has a stereographic chart whose three-dimensional base points have the alternating (cyclic) order type. Then for \(N\) vertices
\[
 \alpha(Q)\ \ge\ \frac{N}{8\lceil\log_2N\rceil+1}.
\]
Likewise an inscribed simplicial five-polytope whose four-dimensional stereographic base order type is alternating has
\[
 \alpha(Q)\ \ge\
 \frac{N}{8\binom{\lceil\log_2N\rceil}{2}+1}.
\]
The same conclusions hold for arbitrary scalar ordinary lifts of such base stocks, when the full-dimensional lifted hull is simplicial. The lift heights are completely unrestricted. Therefore no fixed polynomial improvement to independence can come from these simple cyclic base projection architectures in dimensions four or five. The conclusion is not about arbitrary inscribed polytopes with unrelated base order types, and does not contradict the general five-dimensional polynomial constructions in main's 14-containers.

We give a more general ordered hypergraph graph-cover theorem and prove this consequence without assuming regularity of any geometric complex. The distinction between noninterlacing (allow shared labels in a pair of hyperedges) and the weaker usual \((AB)^\ell\)-free condition (only exclusive labels) is essential. For background and terminology see the 2026 paper *On Colorings of Hypergraphs Embeddable in \(\mathbb R^d\)*, specifically its Lemma 2.1 and Problem 2.7, https://doi.org/10.1007/s00454-026-00856-4. The proper-intersection/Radon link is standard; the graph cover below follows by an elementary binary recursion. We do not give a bounded-color solution to their general supremum problem.

## 1. Ordered strong interlacing and the cover theorem

A hypergraph on linearly ordered distinct labels has a **strong r-interlacing** if for some two distinct hyperedges A,B there are r DISTINCT ordered labels
\[
 u_1< u_2<\cdots<u_r,\qquad
 u_i\in A\ (i\text{ odd}),\quad u_i\in B\ (i\text{ even}).
\]
The two edges may be interchanged. Labels belonging to both A and B may be used in either parity, but a label may not be used twice. The hypothesis is that there is no such r-interlacing. It is stronger than forbidding alternating sequences drawn only from the two differences \(A\setminus B,B\setminus A\).

A graph cover of a hypergraph means a simple graph on the same labels such that every hyperedge contains both endpoints of at least one graph edge. Every vertex color class independent in that graph is also independent in the hypergraph.

**Theorem.** Put \(D=\lceil\log_2 N\rceil\), with D=0 for N=1. Let \(r\ge4\), and suppose the minimum hyperedge cardinality \(k\) is strictly larger than \(2^{r-4}\). If an ordered hypergraph with N vertices is not strongly r-interlacing, there is a graph cover \(G\) satisfying the following hereditary bound for EVERY vertex subset S:
\[
             |E(G[S])|\ \le\ 2|S|\binom{D}{r-4}.
\]
The empty family has the empty graph cover; the binomial is read as zero when its lower index exceeds the upper one. Consequently the weak chromatic number is at most \(4\binom{D}{r-4}+1\), and the largest independent subset has size at least \(N/(4\binom{D}{r-4}+1)\). If q such hypergraphs share a common order and N labels, the union of their graph covers has the bound with a factor q on the edge count, so their union has chromatic upper at most \(4q\binom{D}{r-4}+1\).

The proof is a direct graph cover construction, not independent random coloring of the dyadic levels. The latter would waste a product of palettes rather than the needed sum.

## 2. Base r=4

Choose exactly one pair of vertices from each hyperedge. This is possible because the minimum size exceeds one. Deduplicate identical chosen pairs. Draw the graph chords on a strictly convex polygon in the given order.

If two chords properly cross, their four distinct endpoints alternate between the two chosen pairs. Because exactly one pair was chosen for any parent hyperedge, the crossing chords come from distinct hyperedges. This is a forbidden strong 4-interlacing. Therefore the selected graph is outerplanar, as is each induced subgraph. The usual simple noncrossing polygon chord bound gives at most \(2|S|\) edges for any S (the tighter \(2|S|-3\) for at least two vertices is unnecessary). This proves the base formula.

## 3. Dyadic side reduction and the binomial factor

For \(r>4\), split the ordered stock into consecutive almost equal halves L,R and distribute the hyperedges that lie entirely in one side to the corresponding same-r recursive problem. For each hyperedge meeting both sides, choose a side with at least \(\lceil k/2\rceil\) of its labels (there is such a side as its size is at least k). Use the entire chosen side subset of that edge in the child projection family. When the two sides tie, choose any deterministic rule. Deduplicate identical projection subsets. All these projected edges have minimum size \(k'=\lceil k/2\rceil>2^{r-5}\).

The child projection family on either side is not strongly \((r-1)\)-interlacing. Suppose two distinct projected edges on L had such an alternation. Choose parent hyperedges that produce them; these parents are distinct because their projections differ. Both parents have vertices on the opposite side R. Append a vertex from whichever parent has the membership OPPOSITE the last label in the \((r-1)\)-alternation. This vertex is a new label after every left label. It completes a forbidden strong r-interlacing of the two original distinct edges. On R apply the same argument by prepending an outside vertex on L with membership opposite its first alternating label. This works for both parities of r, does not use exclusivity, and is not invalidated by duplicate projections.

By recursion, cover the two contained families with parameter r, and the two projected families with parameter \(r-1\). Union the four child graph covers. Every contained edge is covered by its own side graph; every crossing edge contains its chosen projected subedge and is therefore covered by that projection graph. Every label in a side subset occurs in the original parent edge, so no fake cover is created by projection.

For a stock on at most \(2^D\) vertices, each child has at most \(2^{D-1}\). Induct simultaneously on the stock size and r, with the r=4 base above. If \(D<r-4\), the min size condition makes the family empty. For a general subset S, the contained and projected child covers on each side contribute at most
\[
  2|S\cap{\rm side}|
   \left(\binom{D-1}{r-4}+\binom{D-1}{r-5}\right)
   =2|S\cap{\rm side}|\binom D{r-4}.
\]
Sum over the two sides; overlap of graph edges only reduces the count. This proves the hereditary bound.

A hereditary edge bound gives every nonempty induced graph a vertex with degree no greater than \(4\binom D{r-4}\), by the degree sum. Removing such a vertex repeatedly and greedily coloring in reverse order proves the stated color bound. Keeping a largest graph color class proves the independence bound. For a union of q families, simply union the q cover graphs before doing the same argument; the edge bounds add.

## 4. Radon geometry gives strong noninterlacing in alternating order type

Let \(x_1,\ldots,x_N\in\mathbb R^d\) have the alternating affine order type, meaning all sorted \((d+1)\)-point homogeneous affine determinants are nonzero and have the same sign. This is true of ordered moment curve labels, and of an oriented-matroid equivalent stock with that actual affine chirotope. No projective reorientation of individual labels is allowed in this hypothesis.

For any \(d+2\) distinct ordered labels, the unique affine dependence has signs alternating, by homogeneous cofactors and the uniform sign of all the \((d+1)\)-minors. All coefficients are nonzero; normalizing the two opposite sign totals gives a true equality of convex combinations of the odd-index subset and the even-index subset. This is their Radon intersection.

Consider any geometric simplicial complex on the ordered base labels. If two distinct maximal simplices had a strong \((d+2)\)-interlacing, the odd and even Radon sets would be disjoint-labeled faces of these simplices. Two disjoint faces of a geometric simplicial complex have disjoint convex hulls, contradicting the Radon intersection. This proof includes maximal simplices sharing other labels: the interlacing itself uses distinct vertices, and the two selected disjoint subsets are still faces. Therefore the hypergraph of such simplices is non-strong-\((d+2)\)-interlacing.

For a d-dimensional simplex inventory each maximal simplex contains \(d+1\) labels. Taking \(r=d+2\) in the cover theorem works precisely when \(d+1>2^{d-2}\) for \(d\ge2\). In particular for d=3 use r=5,k=4, and for d=4 use r=6,k=5. (The simpler r=5 theorem also applies to geometric triangle inventories in alternating 3D order, with k=3.) We do not infer a low-color bound for d>=5 from this binary reduction, because its minimum side-size hypothesis then fails.

A direct view of the d=3 case is especially simple: at any order cut, collect pairs lying on the same side in simplices crossing the cut. Two left pairs cannot cross in index order (four alternating labels), because a label on the other side of the first simplex completes a Radon 5-interlacing. The same reasoning applies from the right by prepending. For tetrahedra crossing the cut there are at most three labels on one side, so crossing pairs cannot originate from the same tetrahedron. At its unique first-splitting node in a balanced binary interval tree, every tetrahedron has at least one such internal pair. The union of noncrossing pair graphs over the logarithmically many levels is exactly the efficient cover mechanism. The general recursion above additionally covers d=4.

## 5. Any ordinary scalar lift and the inscribed chart implications

Take base sites \(x_i\in\mathbb R^d\) in alternating order type and arbitrary heights \(h_i\), such that
\[
 Q=\operatorname{conv}\{(x_i,h_i)\}
\]
is full-dimensional and simplicial in \(\mathbb R^{d+1}\). Every facet has d+1 labels, whose base projections are affinely independent by hypothesis. It cannot have a vertical supporting hyperplane: such a hyperplane would give an affine dependence / a (d-1)-flat containing those d+1 distinct base labels. Every facet belongs to exactly one of the lower and upper hull families. Each family projects to a geometric simplex inventory: over an x-coordinate in the base hull the lower (respectively upper) endpoint of the vertical fiber is unique; on a lower or upper facet it is the graph of its affine height. Thus the projected facets intersect exactly in the projections of their common subfaces; disjoint projected subfaces cannot meet because their lifted points would be the same fiber endpoint. This argument also applies when considering arbitrary subfamilies and does not require a generic height vector beyond the stated actual hull assumption.

Apply the cover theorem to each of the two projected inventories in their common base order. The union of the two cover graphs then covers all original lifted facets. For d=3 the independence bound is \(N/(8D+1)\); for d=4 it is \(N/(8\binom D2+1)\).

For an inscribed simplicial polytope on \(S^d\subset\mathbb R^{d+1}\), choose a stereographic pole not among its vertices. Up to rotating coordinates the corresponding sphere parametrization of a base point is
\[
 \Phi(x)=\frac{(2x,\|x\|^2-1)}{1+\|x\|^2}.
\]
Its homogeneous row \((1,\Phi(x))\) is obtained from \((1,x,\|x\|^2)\) by a common invertible linear map and division by the strictly positive scalar \(1+\|x\|^2\). Hence the supporting signs, vertex sets of all facets, and affine independence of their labels are identical to those of the ordinary paraboloid lift. If its chosen base chart has the alternating order type, the preceding argument applies with heights \(\|x_i\|^2\). In particular the lower and upper families count all facets of the inscribed hull, not just ordinary empty spheres: the nonvertical condition follows from base affine independence.

No fixed positive exponent delta can give independence \(O(N^{1-\delta})\) along an unbounded family satisfying this cyclic-base hypothesis, either in dimension four or in dimension five. The proof does NOT say arbitrary stocks have an alternating chart, and it leaves arbitrary cyclic/chromatic questions outside this base projection untouched.

## 6. Exact independent replay

The checker exhaustively tests strong interlacing of restricted child families, noncrossing base cover edges, every original facet containing a chosen graph edge, the hereditary bound on all subsets for small stocks and selected larger subsets, and the final greedy graph coloring. It uses exact rational/integer affine determinant signs to enumerate actual lower and upper facets of weighted moment-curve lifts and true sphere-parametrized stocks in dimensions three and four of the base. The latter include genuine rational projectively transformed base moment curves, with every sorted base chirotope checked and all positive-denominator sphere transformation support signs independently checked. The proof of the ordered cover theorem is analytic and does not require any finite stock experiment.
