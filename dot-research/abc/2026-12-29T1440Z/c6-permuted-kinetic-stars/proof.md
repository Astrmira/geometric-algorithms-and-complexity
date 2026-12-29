# Complete pair exposure in quadratic kinetic banks, and a robust star/background obstruction

These results develop the nonhierarchical two-leaf geometric lemma c6-leaf-kinetic-bank toward the four-dimensional inscribed facet-transversal problem. They establish unexpectedly flexible **complete pair exposure at common rational parameters**, even with independent leaf-wise permutations, but also show why a broad single-special-block scheme cannot yield a polynomial independence saving. They do not resolve the global C6 problem or assert an independence lower bound for the undeclared additional Delaunay facets.

## 1. Complete pair exposure on a single bank

Choose b_j=R^j for j=1,...,m, with integer R>=16. Use the allowed quadratic score
\[
 F_b(T)=b^2(1-Tb/2)^2=b^2-Tb^3+T^2b^4/4.
\]
For any pair a<b of these labels put eta=a/b<=1/R, z=Tb/2. The continuous scalar equation
\[
 (1-z)^2-\eta^2(1-\eta z)^2=2\eta(1-\eta)
\]
has a root z in (1/2,1): at z=1 the left minus right is negative, at z=1/2 it is positive for eta<=1/16. At this root the line joining (a,F_a) and (b,F_b) has slope 2a, and its value at x is
\[
 L(x)=2ax-a^2(1+2\eta z-\eta^2z^2)\le2ax-a^2.
\]
If x<a then x<=a/R, so L<0 while F_x>=0. If a<x<b, then x>=Ra and x<=b/R, so
\[
 F_x=x^2(1-zx/b)^2\ge(1-1/R)^2x^2>(2/R)x^2\ge L.
\]
If x>b then x>=Rb and z>1/2, so F_x>=x²(R/2-1)²>(2/R)x²>=L. Thus every pair is exposed as a strict lower edge at a positive T, and the parameter can be made rational by a sufficiently small perturbation since the line residuals are strict and continuous. This proves the union graph of the kinetic lower edges can be complete, despite each fixed-time graph being only a lower chain.

## 2. A common rational parameter grid with independent zero-block permutations

A strengthened explicit construction makes every pair exposure rational and permits each leaf's large-endpoint time block to be permuted independently. Let v_1<...<v_m be positive rational zero-time scales with v_{k+1}/v_k>=4, and K=v_m/v_1. Choose perfect-square positive rational integers H,M such that
\[
 H\ge8(1+K)^2,\qquad M\ge16H .
\]
Put b_j=M^j and define the global parameters
\[
 T_{k,d}=v_k(1-\sqrt H M^{-d/2}),\qquad
 k=1,...,m,\quad d=1,...,m-1 .
\]
These are rational, positive and pairwise distinct: the parenthetical factor lies in [3/4,1), and within a fixed block increases strictly with d, while different v blocks are disjoint. Each bank i freely chooses a permutation pi_i of the m label indices and uses
\[
 F_{ij}(T)=b_j^2(1-T/v_{\pi_i(j)})^2.
\]
All these are allowed scores b_j²−T A_{ij}+T² B^star_{ij}, with rational A,B.

Take any pair of horizontal label indices aidx<bidx, write a=b_aidx, b=b_bidx, d=bidx-aidx, k=pi_i(bidx). At the common parameter T_{k,d}, the selected b has score Hb a: since (1-T/v_k)^2=H M^{-d}=Ha/b, its score is H a b. The a score satisfies
\(0<F_a\le (1+K)^2a^2\le Ha^2/8\);
it is strictly positive as T lies in [3v_k/4,v_k), separated from the zero scale of a (different permutation block). For the connecting line, its slope s satisfies
\[
 H a/2<s\le2Ha,\qquad s>2F_a/a.
\]
Indeed b>=Ma, and s=(Hab-F_a)/(b-a), giving the lower bound from F_a<=Ha²/8 and the upper from b/(b-a)<=2. Thus at x<a, x<=a/M and the line
\(L(x)=F_a+s(x-a)\le F_a-2F_a(a-x)/a<0\).
At any other label x>a except b, we have x>=Ma. Its zero scale is different from v_k; if it is greater it is at least 4v_k, so |1-T/v_x|>=3/4; if smaller it is at most v_k/4, so T/v_x>=3 and |1-T/v_x|>=2. Consequently
\[
 F_x\ge(9/16)x^2,\qquad L(x)<(2Ha)x\le(2H/M)x^2\le x^2/8.
\]
Again all comparisons are strict. This proves every pair of labels in every bank is a strict lower edge at its designated global parameter T_{pi_i(bidx),bidx-aidx}, for an entirely arbitrary independent permutation pi_i. The parameter depends on the larger horizontal label's assigned zero block and on the gap of the two horizontal indices, not on any other part of the permutation. By the c6-leaf-kinetic-bank realization lemma, these directed bank edges can be coupled reciprocally into simultaneous strictly empty-sphere tetrahedra and hence genuine inscribed four-polytope facets.

This is a concrete geometric flexibility result. It does not make the reciprocal hypergraph random enough to force small independent sets, as the following sharp obstruction illustrates.

## 3. Large independent sets for the designated permuted schedules

Use one leaf per common parameter (k,d), giving s=m(m-1) leaves of m vertices each, hence N=m²(m-1). At a leaf i=(k_i,d_i), select the labels of horizontal indices 1,...,d_i. For a designated edge of bank i at partner parameter (k_j,d_j) to lie inside this selected set, the two horizontal indices differ by exactly d_j, hence d_j<d_i. The reverse inclusion in j forces d_i<d_j, impossible. Thus all selected vertices form an independent set of the designated reciprocal tetrahedron hypergraph, of size
\[
 \sum_{k=1}^{m}\sum_{d=1}^{m-1}d=N/2.
\]
Independent permutations of the zero blocks do not change this argument. An alternative independent set uses labels at leaf i whose assigned zero block pi_i(j) exceeds k_i; then any edge toward block k_j must contain its designated larger label in block k_j, so k_j>k_i and reciprocity is impossible. The latter scheme works whenever all designated partner-block edges contain an appropriate special vertex, regardless of their horizontal gap pattern.

## 4. General star plus low-chromatic-background obstruction

Here is a robust abstract result, which allows additional directed edges beyond the just-constructed designated pairs. In each leaf i let its m labels be bijectively assigned to m global blocks; assume the leaves are equally distributed among the blocks (arbitrary common number per block). Suppose each directed edge of bank i toward a partner leaf in block k is either (i) incident to the label in bank i assigned to block k, or (ii) belongs to a fixed graph G_i on that bank's labels of chromatic number at most q. We impose no restrictions on how many edges of each kind can be present, and allow G_i and the assignment to differ arbitrarily across banks.

For every leaf i in block k_i, take its labels assigned to blocks larger than k_i and choose a largest color class of G_i in that subset, obtaining at least (m-k_i)/q labels. No background edge is contained in that color class. If a directed edge to partner j is contained, it must be a star edge requiring the special label of block k_j, hence k_j>k_i. Reciprocity is impossible. Thus the designated reciprocal hypergraph has
\[
             \alpha_{\rm designated}/N\ \ge\frac{m-1}{2mq}.
\]
The result extends to uneven numbers of leaves per block by taking weighted averages and, if useful, reversing the order of all block labels before the same selection.

In particular, a background graph obtained as a union of adjacencies of an ordered active list whose activity set for each label consists of at most c intervals has chromatic number at most 6c+1. To prove this, split each label into its at most c vertical activity bars in the (horizontal-label-coordinate, time) plane. Every adjacency at a time is represented by a horizontal visibility segment joining its two bars without intersecting an intermediate active bar. Choose one such segment for each desired edge (and for each pair of bar components if needed); all the segments are horizontal, so they do not cross transversely, and segments at the same height are disjoint except at common endpoint bars because they connect consecutive active labels. Contracting each bar gives a planar graph on the bars. The same counting applies to an induced subgraph on any subset S of the original labels by retaining its at most c|S| bars and the original chosen visibility edges. Thus the original simple adjacency graph has at most 3c|S| edges in any induced S, since identifying bar copies cannot increase the count. Its degeneracy is at most 6c, hence it is (6c+1)-colorable. For monotone deletion of labels active from a common initial time until their sole deletion, the background is even outerplanar: crossing horizontal-label chords (a,c),(b,d), a<b<c<d, would require b deleted before c and c deleted before b; thus no two such chords exist. It is 3-colorable.

Consequently single-special-block plus finitely many activity-interval backgrounds cannot yield polynomial improvement through this reciprocal scheme. Any successful kinetic-bank construction must exploit multiple special blocks per label, a genuinely complicated background lower-hull cell structure, or another source of dense reciprocal constraints that cannot be decomposed this way. All bounds here are for the specified (sub)hypergraph of coupled edges, not for the complete facets of the lifted geometric realization. Additional actual facets can in principle invalidate the exhibited independent sets.

## 5. Exact controls

The companion replay computes the rational parameters and scores for independently permuted banks and verifies every prescribed pair's all-label strict residual with integer/rational arithmetic, checks grid distinctness and evaluates both constant-fraction independent-set constructions on all reciprocal candidate edges. It also constructs random explicit star-plus-background edge schedules and verifies the color-selection orientation obstruction directly. These are finite controls of the algebraic construction and combinatorial argument, not evidence for a full-polytope alpha lower bound.
