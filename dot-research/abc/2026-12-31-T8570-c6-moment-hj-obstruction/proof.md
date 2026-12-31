# C6: an inclusion-minimal Hales–Jewett obstruction on the cubic moment curve

Dobbins and Lee (2026), *Polytopes with large transversal ratio*, https://arxiv.org/abs/2603.16298, realize combinatorial-line hypergraphs as facets of polytopes in every dimension at least five and ask about \(HJ(4,n)\) in \(\mathbb R^3\). The present result excludes a natural but particular geometric approach to the four-dimensional facet problem: placing the projected points on the cubic moment curve (or with its alternating rank-4 oriented matroid) and taking arbitrary upper/lower height lifts. It does not exclude unrestricted embeddings in \(\mathbb R^3\) or unrestricted 4-polytopes.

## 1. Finite theorem

Let \(HJ(4,2)\) have the sixteen labeled vertices \((r,c)\in\{0,1,2,3\}^2\). Its nine lines are the four rows, four columns, and matching \(r=c\). We prove:

**There is no total vertex order for which all nine four-sets are mutually compatible simplices on the moment curve \(\gamma(t)=(t,t^2,t^3)\) in \(\mathbb R^3\).** However, deleting *any one* line yields a compatible ordered family. Thus this nine-line hypergraph is an inclusion-minimal obstruction for geometric embedding on the cubic moment curve even when the vertex order may be chosen freely.

This is stronger than an obstruction for a particular lexicographic order or a restricted affine placement of the grid. It remains a finite ordered-geometry obstruction, not a statement of nonembeddability into arbitrary \(\mathbb R^3\).

### Exact combinatorial criterion

For two different four-sets \(A,B\), a forbidden pattern is five **distinct** vertices in increasing order such that the odd positions belong to \(A\) and the even to \(B\), or vice versa. A shared vertex can serve either role but is used at most once. This is the five-interlacing criterion for moment-curve embeddability in Lee and Nevo, *On colorings of hypergraphs embeddable in R^d*, Lemma 2.1, https://arxiv.org/html/2307.14195v3. Importantly it is not the exclusive-label ABABA-free criterion, which would disregard all common vertices.

For completeness, for any five strictly ordered times \(t_1<\dots<t_5\), the unique affine dependence of the corresponding cubic moment points has coefficients proportional to \(w_i=1/\prod_{j\ne i}(t_i-t_j)\). The identities \(\sum_i w_i t_i^k=0\) for \(k=0,1,2,3\) follow by comparing leading coefficients in degree-four Lagrange interpolation, and the signs alternate. Thus the convex hull of the three odd vertices intersects the convex hull of the two even vertices at a positive convex combination on both sides. This point cannot belong to the common face of two different four-sets if the five vertices alternate by membership: at least one of the two disjoint supporting subsets has an exclusive vertex, whose positive barycentric coefficient in its simplex excludes the common face. Five-interlacing therefore obstructs compatibility.

Conversely if two tetrahedra intersect outside their common face, subtract the common minimum weights from two affine convex representations of that point and renormalize, giving disjoint supports with equal convex combinations. In the polytope of such representations supported on these two disjoint sets, take an extreme point (nonnegative weights, two separate sums equal one, three coordinate-equalities). Because there are five equality rows, an extreme point has at most five positive weights: otherwise a nonzero null vector on the positive columns permits a small perturbation in both directions. Affine general position of any at most four moment-curve points implies the support has at least five vertices, hence exactly five. The unique dependence then has alternating positive/negative coefficients as above, giving forbidden five-interlacing. This proves the exact criterion used for both negative and positive controls.

## 2. Two independent exhaustive order certificates

Encode a cell by the integer \(4r+c\). Independently relabel rows and columns in order of their **first appearances** in a proposed total order. This puts every possible order in a canonical form in which the next row or column label is either previously seen or just the next unused one. This independent relabeling preserves the eight row/column lines and turns the original diagonal into some perfect matching \(c=\pi(r)\), one of the 24 permutations. Conversely every canonical grid order with any such compatible matching would give an original-diagonal order after a column relabeling. Thus it suffices to enumerate canonical grid orders and consider all 24 permutations. Transpose is a further symmetry of the grid-plus-arbitrary-matching problem. After the first cell is canonical \((0,0)\), the second possibilities \((1,0)\) and \((0,1)\) are transpose partners; retain only \(r\le c\) for this second step. No geometric/order restriction is imposed beyond symmetry.

### Incremental certificate

Run `node check-dp.mjs. For each pair of lines and current prefix, keep two integers \(a,b\), the maximum alternating subsequence length ending with a vertex from the first or second line. Initially both zero. On a new vertex of membership pattern \(A=(1,0)\), \(B=(0,1)\), or \(I=(1,1)\), update from the *old* values:
\[
 a'=\begin{cases}\max(a,b+1)&\text{first membership},\\a&\text{otherwise},\end{cases}
 \quad
 b'=\begin{cases}\max(b,a+1)&\text{second membership},\\b&\text{otherwise}.\end{cases}
\]
Thus a common vertex cannot be used twice. The recursion rejects exactly those prefixes admitting a five-alternation. It maintains all 28 row/column-pair states and separately every one of the eight grid-line pairs with the currently tested matching, for every still-compatible matching. If all matchings fail a prefix, that branch cannot contain an admissible complete order. This is a finite complete search; the built-in safety cap is not reached.

The exact run:
- 10,266,750 visited prefixes;
- 53,979,838 moves tested;
- 43,705,566 pruned by pure rows/columns, 7,523 pruned because no compatible matching remains;
- deepest prefix length 15;
- zero length-16 terminal orders with any compatible matching; complete=true.

### Independent pattern/subsequence certificate with all grid terminal orders

Run `node check-patterns.mjs. This second implementation does not use the alternating-subsequence recurrence or incremental matching pruning. For each of the 9,840 words of length 1–8 over membership symbols A, B, I (ternary, including common-vertex I), classify whether some literal increasing five-subset of its positions has either alternating membership sequence. There are 7,680 bad patterns. The grid search maintains the complete membership word for each pair (represented by two bits per symbol), rejecting a prefix by this precomputed literal-subset predicate. It visits the complete canonical **grid-only** search tree, retaining every compatible terminal order. At each of these terminals, for all 24 matchings directly form and check the eight line/matching membership words by the literal five-subset predicate. This independent predicate is not a DP or a numeric geometry oracle.

The results: 10,275,138 prefixes, 53,995,331 moves, 43,720,194 grid prunes, **69** compatible canonical grid orders, and 1,656 exact matching checks, **zero** fully compatible. Every terminal and every matching is covered by the symmetry reduction above. The two independent algorithms have different prefix inventories exactly because the latter delays matching checks to the leaves. Their final nonembeddability conclusion agrees.

The code uses exact integer states and masks only. The direct 5-subset test handles shared vertices explicitly and cannot count the same position twice. No external MILP, timing, numerical precision or geometric perturbation assumption is involved.

## 3. Inclusion-minimality and positive controls

For the row/column grid alone, one compatible order is
\[
  [0,1,5,4,8,10,12,14,2,3,6,7,11,9,13,15].
\]
Another compatible grid order
\[
  [0,1,5,4,8,10,12,14,3,2,6,7,11,9,13,15]
\]
has the perfect matching \(\pi=[3,1,0,2]\) incompatible with **only** column 0. Independently relabel columns by the inverse permutation, converting this matching to the original diagonal; the exceptional column becomes column 2. Simultaneous row/column relabelings preserve the identity diagonal and can place this exceptional column at any column index. Transposing yields the same for deletion of any row. Removing just the diagonal uses the first grid order.

Run `node check-deletions.mjs. This separate positive checker constructs nine explicit vertex orders, one for every omitted line, and verifies all pair compatibilities within each retained eight-line family by enumerating every literal increasing five-subset of the **sixteen** vertices directly (both role orders), not by using the earlier pattern table. For the eight row/column deletions it also verifies the sole incompatible line pair in the full family is that omitted line and the diagonal. The diagonal deletion witness may have several failed pairs, all involving the omitted diagonal. The result data record an explicit alternating witness for every failed pair in these controls. There are 324 full line-pair tests. Every proper subfamily of the nine-line family is therefore embeddable on the cubic moment curve, by a retained-eight-family witness and restriction. This minimality concerns removal of hyperedges, not minimization over every possible hypergraph.

## 4. Consequences for HJ constructions in four dimensions

Every \(HJ(4,n)\) with \(n\ge2\) contains an ordinary two-parameter combinatorial subcube by fixing all but two coordinates; its inherited nine combinatorial lines are exactly \(HJ(4,2)\). Therefore no such \(HJ(4,n)\) embeds on the cubic moment curve for any total ordering of its labeled vertices. The same obstruction applies to configurations with the alternating rank-four oriented matroid: the primitive five-point Radon signs are identical, and the same membership criterion applies.

Consider a 4-polytope given by arbitrary height lifts \((\gamma(t_\sigma),z_\sigma)\) over such an ordered 3D stock (in particular an unweighted paraboloid/Delaunay lift of moment-curve points is included for lower facets). If every combinatorial line is required to be an exact facet, all four projected points on each line are affinely independent. Its supporting hyperplane cannot be vertical, because a vertical supporting plane would project to an affine hyperplane containing these four points in \(\mathbb R^3\). It is therefore an upper or a lower facet. All facets on the same side project to compatible tetrahedra: the lower (or upper) boundary height at a projected point is unique, hence an intersection of projected facets lifts to a common point of the actual facets on that side; their intersection is precisely their common face, whose projected vertices are the common labels. In particular no single-side four-dimensional height lift over the moment curve realizes all \(HJ(4,2)\) lines as exact facets.

One can exclude even the strategy of mixing the two sides when the parameter dimension is sufficiently large. The classical Graham–Rothschild parameter-set Ramsey theorem (R. L. Graham and B. L. Rothschild, *Ramsey's theorem for n-parameter sets*, Trans. AMS 159 (1971), 257–292, https://fanchung.ucsd.edu/ron/papers/71_04_n_ramsey.pdf) implies: for a fixed finite alphabet, any two-coloring of all one-parameter subspaces (combinatorial lines) in a sufficiently high-dimensional combinatorial cube has a two-parameter subspace all of whose one-parameter subspaces share one color. Apply it with alphabet size four and color each combinatorial line according to upper/lower side. The resulting monochromatic two-dimensional combinatorial subspace has the nine lines \(HJ(4,2)\) on one side. Their projected tetrahedra would be compatible on the moment curve, contradicting the finite theorem. Thus for all sufficiently large parameter dimensions **no arbitrary-height lift with a cubic-moment-curve/alternating projection can expose the full HJ(4,n) line set as facets, even splitting lines between upper and lower sides**.

The Ramsey consequence extends verbatim to a fixed larger alphabet size if exact full combinatorial-line facets with that many vertices are allowed: after finding a monochromatic two-parameter subspace, restrict the two variable symbols to any four letters. The nine resulting four-subsets are inside nine distinct same-side facets, and each pair of full combinatorial lines has at most one common vertex, so their selected tetrahedra would again be compatible. This extension still assumes the same alternating 3D projection and exact combinatorial-line facets.

Scope: the result rules out precisely this broad height-lift architecture for the HJ strategy. It does not settle arbitrary 3D geometric embeddability of the line hypergraphs asked by Dobbins–Lee, arbitrary four-polytopes, or the general C6 sublinear-independence conjecture.
