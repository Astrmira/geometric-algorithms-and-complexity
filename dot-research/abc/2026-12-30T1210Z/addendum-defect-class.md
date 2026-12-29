# Addendum: the exact odd-polygon defect homology class

The Betti-number condition in proof.md is sufficient but not necessary. The precise obstruction to bipartiteness of the complement of an odd-2-face hitting set is a single explicit homology class in its cofacial nerve. This is stronger than testing the entire first homology group.

## 1. Exact criterion

Let \(P\) be a convex \(d\)-polytope, \(d\ge4\), \(M=\partial P\) its boundary sphere. Let \(S\subset V(P)\) meet every odd polygonal 2-face, and \(K=K_S\) be the proper-face subcomplex disjoint from S. Let \(L\) be the complementary barycentric subcomplex of face chains meeting S as in proof.md. For any nonempty proper face \(F\), denote by \(D(F)\) its closed barycentric dual block: chains of proper faces containing F, viewed as a union of simplices. Its dimension is \(d-1-\dim F\).

Over \(\mathbb F_2\) let
\[
 Z=\sum_{\substack{\dim F=2\\ |V(F)|\ {\rm odd}}} D(F).
\]
This is a \((d-3)\)-cycle in L. Then
\[
\boxed{
  \text{the induced graph on }V(P)\setminus S\text{ is bipartite}
  \quad\Longleftrightarrow\quad
  [Z]=0 \text{ in } H_{d-3}(L;\mathbb F_2).
}
\]
The class can equivalently be evaluated as an explicit cycle in the cofacial nerve \(\mathcal N(S)\). If it vanishes, \(\alpha(P)\ge\lceil(n-|S|)/2\rceil\) as before.

In particular, even if \(H_1(K)\ne0\), it suffices for this specific defect class to vanish. A minimum vertex deletion making the graph bipartite is exactly a minimum odd-2-face hitting deletion with zero defect class: hitting all odd polygons is also necessary for graph bipartiteness.

## 2. Cellular duality gives the exact obstruction

Give every actual edge of M cochain value 1, defining a cellular 1-cochain \(c\) with coefficients in \(\mathbb F_2\). Put \(\omega=\delta c\). Its value on a 2-cell is the parity of the number of edges on that polygon, and \(\delta\omega=0\). The S-hitting assumption gives \(\omega|_K=0\), so it is a relative 2-cocycle in \(C^2(M,K)\). The restricted cochain \(c|_K\) is a cocycle. Graph bipartiteness is exactly the condition that this restriction is a 0-cochain coboundary, hence that its \(H^1(K)\) class vanishes.

The connecting map
\[
 H^1(K;\mathbb F_2)\xrightarrow{\ \partial\ } H^2(M,K;\mathbb F_2)
\]
is an isomorphism, by the long exact sequence and \(H^1(M)=H^2(M)=0\) for the sphere of dimension \(d-1\ge3\). By the definition of the connecting map, \([c|_K]\) is sent to \([\delta c]=[\omega]\).

For completeness this relative cochain group has a literal dual chain identification. The blocks \(D(F)\) form a regular dual cell structure on M: polarity reverses the proper face poset, so the chains of cofaces of F are combinatorially the barycentric subdivision of the corresponding closed face of the polar polytope. Its dimension is \(d-1-\dim F\), and its boundary has the codimension-one blocks indexed by immediate proper cofaces of F. If F does not belong to K, none of its cofaces belong to K, so the union of such blocks is precisely the complementary barycentric complex L. Relative cellular q-cochains have basis indexed by q-faces not in K. Sending this basis element to the corresponding \((d-1-q)\)-dimensional dual block identifies the relative coboundary with the dual cellular boundary over \(\mathbb F_2\): both use the same immediate-coface incidence. It is a chain/cochain isomorphism
\[
 C^q(M,K;\mathbb F_2)\ \simeq\ C_{d-1-q}(L;\mathbb F_2).
\]
Every odd 2-face meets S, so its dual block is present in L. The image of \(\omega\) is exactly Z, and \(\delta\omega=0\) implies \(\partial Z=0\). Consequently \([c|_K]=0\) if and only if \([\omega]=0\) if and only if \([Z]=0\), proving the equivalence without any assumed vanishing of the whole homology group.

For d=4, Z is an Eulerian dual defect graph in the 3-sphere. Every 3-facet has an even number of odd polygonal 2-faces because the sum of boundary face lengths counts each edge twice; this is the elementary manifestation of \(\partial Z=0\). An old graph loop in K has parity equal to its mod-two linking with Z: fill that loop by a cellular 2-chain in M (possible since \(H_1(M)=0\)); evaluating \(\delta c\) on the filling equals evaluating c on its boundary and is exactly intersection against the dual defect chain. Thus the obstruction is genuinely a linking parity, not merely the number of odd polygons.

## 3. Explicit image in the cofacial nerve

At every face H meeting S choose any representative \(s_H\in V(H)\cap S\). Map the barycentric vertex H of L to \(s_H\). On a chain of faces the chosen representatives all lie in the largest face, so this is a simplicial map
\[
 f:L\longrightarrow\mathcal N(S).
\]
It is a homotopy equivalence, not just a generic map with undefined choices. On the barycentric subdivision of the nerve, map each nonempty simplex \(T\subseteq S\) to its least proper containing face \(G(T)\). This defines an order-preserving simplicial map \(g:\operatorname{sd}\mathcal N(S)\to L\), since nested subsets have nested least faces. For a chain \(T_1\subset\cdots\subset T_k\), the union of all labels in the chain and the images under \(f\circ g\) are contained in \(G(T_k)\), hence form a simplex of the nerve. Therefore this composition is homotopic to the usual subdivision-to-original map, by the simplex carrier (or contiguity) homotopy.

Conversely, on \(\operatorname{sd} L\), a nonempty simplex \(\sigma\) is a face chain. Its image by the induced subdivision map and g is \(G(f(\sigma))\), contained in the largest face \(H(\sigma)\) of that chain. Both assignments are order-preserving on nested simplices and are pointwise comparable with \(G(f(\sigma))\subseteq H(\sigma)\). The standard order homotopy applies directly: on each prism of a nested sequence, the mixed order of images choosing the first assignment on a prefix and the second on a suffix remains a chain. The map \(\sigma\mapsto H(\sigma)\) is a subdivision-to-original map homotopic to the identity. This proves the other composition is homotopic to identity, with the usual subdivision identifications (degenerate simplicial maps are compatible up to simplex-carrier homotopy). Thus f indeed induces a homology isomorphism.

The explicit nerve cycle is \(f_\# Z\) after barycentric triangulating each dual block. Its homology class is independent of the choices of \(s_H\): any two such maps on a fixed chain have a union of images contained in the same largest face, so are contiguous.

In d=4 each odd polygon F belongs to exactly two 3-facets \(G_1,G_2\); its dual block consists of the two half-edges from F to those facets in the subdivision. The nerve cycle is the GF(2) sum of the edges
\[
 [s_F,s_{G_1}]+[s_F,s_{G_2}]
\]
over all odd F, with equal-label edges omitted. The bipartiteness test is simply whether this vector lies in the span of triangle boundary vectors of cofacial triples of S. The 2-simplex triangles are *nerve* simplices, not asserted to be literal triangular faces in P.

In d=5 each odd polygon dual 2-cell is triangulated by its saturated coface flags \(F_2\subset F_3\subset F_4\), with F_4 a facet. The analogous nerve sum uses triangles \([s_{F_2},s_{F_3},s_{F_4}]\) having three distinct labels. Test membership in the span of boundaries of cofacial four-label simplices. In general dimension the saturated flags through each odd polygon give the \((d-3)\)-simplices; repeated chosen labels yield zero in the normalized simplicial chain complex. This is a finite exact parity certificate whose operations are ordinary GF(2) elimination on the restricted facet intersections.

## 4. Independent exact control

The replay retains the 18 actual rational 4D/5D polytope banks and 8,939 deletion sets of proof.md. For every one of the 3,494 deletion sets hitting all odd 2-faces, it now constructs the actual dual flags, maps them to the nerve with the minimum available chosen label, cancels all repeated-label flags and mod-two duplicates, checks that the image has zero boundary, and tests membership in the higher-simplex boundary span. It compares this predicted bipartiteness with a separate BFS coloring of the true induced edge graph.

The 13 nonzero defect classes are exactly the 13 nonbipartite examples. There are 241 even-face deletions with positive first Betti number but vanishing defect class (the prior sufficient Betti criterion cannot decide them), and 311 nonempty raw nerve defect chains which are actually boundaries. These are independent exact checks that the class, rather than simply the group rank or chain being identically zero, is the right invariant. As before this is a structural obstruction/criterion and does not alone resolve the C6 optimum.
