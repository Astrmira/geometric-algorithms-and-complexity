# Tie-depth budget beyond genericity, and an exact deep-tie tetrahedron

This extends the preceding generic top-down refinement theorem while explicitly isolating the type of coherent degeneracy needed for a possible polynomial-rate breakthrough. It uses the same single-small-parameter finite trees and fixed branch vectors but removes the cross-node generic-rank and unused-tie exclusions.

## 1. Relaxed assumptions and graphs indexed by tie budget

Keep the model, fixed macro general position, increasing exponents along each chain and unit-sphere embedding of the preceding proof. Require only that each single node's ordinary increment vectors are distinct and in affine general position through four labels, and their own paraboloid lifts are in affine general position through five labels. For binary nodes the within-node requirements are automatic. Cross-node parallel differences, arbitrarily many simultaneous directional equalities, dependent selected branching equations, and a nonunique limiting normal are all allowed. Assume the true final hull is full-dimensional at the parameter values under consideration. We will cover all its genuine facets, including nonsimplicial ones, by choosing four affinely independent contact labels from each facet.

For any internal node u whose child increments have a true ordinary hull edge \(\{c,d\}\), use the orthogonal circle to \(D=v_{u,c}-v_{u,d}\) as before. For any direction g on it, the weak maximizing child set at a deeper node z is
\[
     M_z(g)=\underset{j}{\operatorname{argmax}}\; g\cdot v_{z,j}.
\]
A weak-max traversal chooses any child in M_z at each encountered node. Its tie depth is the number of encountered nodes with \(|M_z(g)|\ge2\); unique choices cost zero. For a traversal from child c and another from child d, charge the **sum** of their tie depths (starting after u).

For any nonnegative integer T, construct \(G_u(T)\) by taking all actual leaf pairs obtainable from these two child branches by such weak-max traversals with combined tie depth at most T, for any g on the orthogonal circle and every actual ordinary child-hull edge. This is a purely finite combinatorial graph on the true leaf labels, independent of the small parameter.

## 2. Exact count by prefix-free coding

To partition the circle use all pair differences at all internal nodes strictly below u. A difference parallel to D vanishes on the entire circle, and is kept as an identically zero comparison rather than a cut. Every other difference has exactly two antipodal zeros on the circle. The signs, including perpetual zeros, of all pair comparisons are constant on each open arc, and constant at each singleton cut direction. Hence the full set of weak-maximizing children at every descendant node is fixed on each of these pieces. If there are no cuts, the whole circle is one piece.

There are at most \(\sum_{z\text{ below }u}\binom{b_z}{2}\le BN_u\) pair differences in such descendants, where \(N_u\) is the number of final leaves below u and B the maximum branching; the no-unary tree has \(\sum b_z\le2N_u-2\). Counting both open arcs and singleton directions, at most \(\max(1,4BN_u)=4BN_u\) pieces occur.

For a fixed piece, contract all deterministic unique-child choices. At every reachable tie decision encode the chosen child by one symbol from an ordered alphabet of size B (the symbols can be assigned locally and deterministically). Each reachable final leaf from either specified child of u has a word of length its tie depth. These words form a prefix-free language: following a completed word and all intervening deterministic choices already reaches its leaf, so no distinct valid longer word can have that prefix. The concatenation language of the first child's leaf words followed by the second child's leaf words is still prefix-free, since the first prefix-free word can be uniquely parsed before reading the second, itself prefix-free. Each possible pair is thus encoded injectively by a prefix-free word of length its **combined** tie depth. The number of pairs with length at most T is at most \(B^T\), by extending each prefix to all length-T words and counting disjoint sets of extensions (the empty prefix case is included).

There are at most 3b_u ordinary child-hull edges. Thus
\[
 |G_u(T)|\le12 B^{T+1}b_u N_u .
\]
For binary the one child-hull edge suffices and the number of strict descendant internal nodes is at most N_u−2, each with one comparison. The number of circle pieces is at most \(\max(1,4(N_u-2))\le4N_u\). Hence the sharper binary bound is \(|G_u(T)|\le4\cdot2^T N_u\).

We did not assume that tied nodes occur on every possible path, or that every possible weak-max traversal has small tie depth. The bound concerns those **individual chosen pairs** with combined cost at most T and allows arbitrarily large unused tied subtrees.

## 3. Link to every actual physical facet and the obstruction quantifier

Fix any four affinely independent contact labels of an actual facet whose literal four-label pattern recurs at arbitrarily small parameter values, passing to such a sequence of facets. As in §§4–5 of the preceding proof, either several distinct top macros are used, or one has a first divergence w inside a macro tree. In the former case choose a limiting unit support normal n. Tangential projection at each contacted macro is nonzero, because the support contacts a different macro and no radial n can tie distinct unit points. In the latter case translate the common raw ancestral prefix, rescale by the first-divergence scale, and normalize the nonconstant coefficient (a,C) of the true paraboloid score. At each used first-divergence branch center the gradient \(g_c=a+2C v_{w,c}\) is nonzero because equality of scores at another distinct base center precludes zero gradient (the injectivity calculation in the preceding proof). Compactness of the normalized coefficient vectors supplies a subsequential limit. Neither conclusion uses any independence of the selected difference constraints.

If four distinct initial groups are used, the preceding unique-oriented-lift argument applies, at the initial top macros or at the transformed paraboloid base centers of w. The within-node lift general position bounds the number of actual faces for each such pattern exactly as before, by at most b²/2 per involved node or top macro bank. This applies even when actual facets are nonsimplicial: a tetrahedron of four affinely independent contact labels has its relative interior contained in the relative interior of the actual three-dimensional facet. If two distinct actual facets with the same pattern and oriented limit projected over the old barycenter, their tetrahedral relative interiors would meet at the same unique upper boundary point. In a pure subtree use its transformed hull; the invertible positive homogeneous transformations used there preserve relative interiors of convex simplexes, so an intersection of those tetrahedra would also give intersection of their original actual facet interiors. Thus the uniqueness refers to actual distinct faces of the full stock, not to all four-subsets of a single nonsimplicial face. There are finitely many literal patterns, so the sufficiently small parameter thresholds can be chosen simultaneously. Use one actual pair per such face.

Otherwise there exists a terminal selected branching node u strictly below an initial macro group (one whose at least two selected child branches each contain exactly one selected leaf). This is immediate by taking a last branching node in the minimal selected subtree in a repeated initial group. By comparing true scores of these selected leaves with all other leaves in their own macro/first-child subtree, subtracting their actual vector differences and dividing by the appropriate branching scale, the identical reasoning of §§5–6 of the generic proof gives:
* the common nonzero limiting gradient g maximizes both selected child increments at u, with equality;
* those increments are endpoints of an actual ordinary hull edge, by within-node affine general position (for a small simplex this is automatic);
* following each of the two selected leaf paths below u is a weak-max traversal at this same g.

The gradient might lie at a cut direction or annihilate many descendant pair differences identically. Those possibilities are exactly why the singleton pieces and all weak choices are included in §2. If there is **some** such terminal pair and compatible limit gradient for the four-label pattern having combined path tie depth ≤T, its pair is in \(G_u(T)\). This membership is for the literal physical leaf labels and is independent of ε; it covers any actual facet containing that four-label pattern, whether other contacts exist or not.

Say that a recurring four-label pattern is low-budget if it belongs to the four-distinct first-level class or admits the preceding terminal-pair witness of budget T in some limiting sequence of actual supports containing that pattern. If every recurring choice of four independent contact labels is low-budget, then every actual facet is covered at all sufficiently small parameters by the union of \(G_u(T)\) and the distinct-four charges. In fact if every sufficiently small actual facet has even one such low-budget representative pattern, that is already sufficient. Finiteness of literal four-label sets and the distinct-four uniqueness ensure that patterns which fail to recur can be excluded by further decreasing the parameter. For any fixed finite stock we only claim the resulting small-parameter assertion; there is no uniform threshold over growing trees.

Therefore whenever the stated low-budget condition holds, the full graph size and independence bounds are
\[
 |E(G)|\le (12B^{T+2}H+B)N+\frac12b_0^2,\qquad
 \alpha(Q_\epsilon)\ge
 \frac{N}{24B^{T+2}H+2B+b_0^2/N+1}.
\]
For binary there is no within-tree four-distinct first-level contribution and
\[
 |E(G)|\le4\cdot2^T HN+\frac12 b_0^2,\qquad
 \alpha(Q_\epsilon)\ge
 \frac{N}{8\cdot2^T H+b_0^2/N+1}.
\]
Only the ordinary graph independence bound from random ordering is used. For fixed B,b_0 and H=O(log N), a putative polynomial-saving family \(\alpha\le N^{1-\delta}\) at sufficiently small parameters must violate the low-budget condition for some occurring actual facet. In particular taking any integer T with \(24 B^{T+2}H+2B+b_0^2/N+1<N^\delta\) gives a recurring pattern for which **every** compatible terminal-pair gradient witness has combined path tie depth greater than T (or, in the nonsimplex formulation, an actual facet whose independent four-label representative patterns cannot supply a low-budget witness). Thus the required coherent unresolved depth is at least \(\delta\log_B N-O(\log\log N)\) in this architecture. This is a conditional method obstruction and a necessary degeneracy criterion, not a universal lower bound for free polytopes.

## 4. True rational simplicial facet with logarithmically deep forced ties

The following family shows why the tie condition cannot be discarded as merely a formal artifact. It exhibits actual tetrahedral facets whose compatible terminal-pair normal necessarily leaves all subsequent binary decisions tied to leading order.

Use five macros \(A=e_1,\ B=e_2\) and three singleton unit macros
\[
 (3/5,4/5,0,0),\quad
 (72/125,96/125,7/25,0),\quad
 (72/125,96/125,0,7/25).
\]
The five macro points are affinely independent: the first three distinct unit points span their xy-plane, and the last two add independent z,w displacements. The A and B macros each carry a balanced binary depth-h tree. Use exponents 1 through h, and at every node the two opposite increments on that macro's single fixed tangent line, the A line in direction e_3 and the B line in direction e_4. For rational \(0<\epsilon<1/2\) the raw leaf positions have distinct scalar coordinates
\[
 x=\sum_{j=1}^{h}\sigma_j\epsilon^j,\quad \sigma_j\in\{-1,+1\},\qquad
 s=\sum_{j=1}^{h}\epsilon^j.
\]
Uniqueness follows since the first differing digit's magnitude dominates the absolute sum of subsequent geometric terms. The actual sphere positions are
\[
 A(x)=\left(\frac{1-x^2}{1+x^2},0,\frac{2x}{1+x^2},0\right),\qquad
 B(x)=\left(0,\frac{1-x^2}{1+x^2},0,\frac{2x}{1+x^2}\right).
\]
All are true distinct unit-sphere points (choose sufficiently small ε, for example ε=1/4 makes |x|≤1/3 and separates the two clouds and singletons).

Use the literal outward normal \(n=(-1,-1,0,0)\). Its support score on either cloud is \(-(1-x^2)/(1+x^2)\), strictly increasing with |x|. Precisely the four labels \(A(\pm s),B(\pm s)\) attain the maximum. Every other cloud label has |x|<s; the three singleton scores are strictly smaller than −1 because their first two coordinates sum to more than 1. Hence the four specified contacts form an actual strict tetrahedral facet. They are affinely independent: their two within-cloud differences are nonzero multiples of e_3,e_4, and a between-cloud difference has a nonzero e_1−e_2 component (as c(s)=(1−s²)/(1+s²)>0). The full hull has dimension four because a singleton lies strictly off that affine support hyperplane.

The selected subtree at each of macros A and B has precisely two leaves and first diverges at its root. Any limiting normal of such a facet must annihilate the chord \(e_1-e_2\) and the two root tangent differences e_3,e_4. These three independent constraints give the sole normal line spanned by (-1,-1,0,0), with the displayed orientation as the true support. Its two local tangent projections are nonzero but perpendicular to the entire fixed tangent line of their respective macros. So every decision strictly below the selected root is tied to leading order at every possible compatible normal. The only terminal pair in either macro is its two extreme leaves, and the sum of their two path tie depths is exactly \(2(h-1)\). No terminal-pair witness for this tetrahedron can have lower budget. Since the stock has \(2^{h+1}+3\) labels, this tie depth is logarithmic in its actual size.

Furthermore at the root orthogonal circle direction of this example, all child choices below the root tie. Every pair consisting of one leaf from each root child is weak-max reachable, and exactly \(2^{2(h-1)}=2^T\) distinct pairs occur at combined budget \(T=2(h-1)\). Thus the prefix-free pair-count exponent is sharp as a local candidate-pair estimate, without additional geometry.

This is a true strict four-contact physical facet, not an abstract weak-support certificate. It is not by itself a small-independent-number construction: many other graph edges may cover it by different mechanisms. It explicitly demonstrates the deep coherent zero-direction phenomenon that the generic theorem excludes and the new tie-budget skeleton quantifies.

## 5. Replay

The independent checker creates the exact rational family at several depths, verifies unit lengths, distinct labels, five-macro affine rank, the four-contact affine rank and every literal outsider score. It verifies the unique three-row limiting normal line, every downstream raw difference dot product and the exact combined tie-depth and candidate-pair count. The seven banks h=1,2,3,4,6,8,10 have respectively 7,11,19,35,131,515,2051 actual distinct points, altogether 2,741 strict outsider comparisons and 28 exact contacts, up to 18 forced leading ties and 262,144 reachable root-child pairs in one macro. The common exact macro determinant is -98/3125. No numerical comparison is used.
