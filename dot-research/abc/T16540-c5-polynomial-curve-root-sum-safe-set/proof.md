# Fixed root-sum obstruction for ordinary balls on polynomial curves

## Main exact theorem

Let P(t) be any nonconstant vector-valued real polynomial curve of exact degree m≥2 in Euclidean space, and let t_1<...<t_n be distinct parameters giving distinct actual points. Form the m-uniform hypergraph whose edges are exact m-point traces of ordinary Euclidean balls on these n labels (arbitrary centers/radii, strict or closed ball convention). Then it has an independent label set of size at least

  s = min( floor(n/2), floor((n+2m)/4) ).

When s<m the bound is trivial; the nontrivial regime is s≥m. The hypergraph also has a weak 5-coloring for m≥3, uniform over coefficients of the polynomial curve and all parameters. For k>m exact k-traces are weakly 2-colorable by alternating parameter order. The coloring also avoids any monochromatic ball trace of at least the stated edge cardinality.

In particular for m=3,n=16,
  s=5.
Thus *every* actual 16-point stock on any degree-three polynomial curve in R³, including every invertible affine image of the cubic moment curve with no distortion bound, has a safe five-set (complement hits all exact triple ball traces). This closes that entire physical construction family for H(16,3) on the ≤11 side. It does not close unrestricted H(16,3) or arbitrary R³ point sets.

## 1. Ball polynomials have fixed root sum

For an ordinary ball with center c and radius R, define
  q(t)=||P(t)−c||²−R².
Writing P(t)=u_m t^m+u_{m−1}t^{m−1}+...+u_0 with u_m≠0, q has exact degree 2m with leading coefficient ||u_m||²>0, and coefficient of t^{2m−1} equal 2⟨u_m,u_{m−1}⟩. Both coefficients are independent of c,R, since m≥2 gives 2m−1>m. Consequently whenever q has 2m real roots counted with multiplicity, their sum is the same fixed number
  T=−2⟨u_m,u_{m−1}⟩/||u_m||²,
with mean M=T/(2m).

For a finite stock, any exact ball trace can be represented with strict signs: if using closed balls, increase the radius slightly to put all selected boundary labels inside while retaining excluded labels outside; for open balls shrink slightly to put excluded boundary labels strictly outside while retaining selected labels inside. The nonempty proper edge case has finite strict gaps on the relevant side; empty/full are handled directly. We therefore assume q(t_i)<0 for selected labels and >0 for unselected labels in any exact m-trace.

If the selected m labels are isolated in parameter order (no two consecutive), then every consecutive pair of selected labels has an unselected label between them. Since q(t)→+∞ as t→±∞, these m negative sample locations separated by positive sample values force at least 2m distinct real roots, one on either side of each negative run. As deg q=2m, these are all roots and each is simple. Thus for a selected label i with a following unselected sample t_{i+1}, its two bounding roots have sum strictly < t_i+t_{i+1}; the left bounding root is <t_i and the right bounding root lies before t_{i+1}. If instead using preceding unselected sample t_{i−1}, its two roots have sum strictly >t_{i−1}+t_i. The outermost root may lie beyond the full stock; it still obeys the corresponding one-sided pair-sum upper or lower bound.

## 2. Two separated alternating candidate sets give a finite sharp-scale bound

Take s as in the theorem, with s≥m (if not, any s labels independent). Since 2s≤n, define two s-label subsets
  L={1,3,...,2s−1},
  R={n−2s+2,n−2s+4,...,n}.
They have no consecutive labels. Every label in L has an immediate successor outside L, and every label in R an immediate predecessor outside R. Thus for any exact m-edge T_L contained in L, all its isolated negative runs have upper pair-sum bounds from §1. Their total fixed root sum must satisfy
  T < ∑_{i∈T_L}(t_i+t_{i+1})
    ≤ U := ∑_{i=2s−2m+1}^{2s} t_i,
because the largest m paired sums among L occur at its last m alternating labels. Similarly for any exact m-edge T_R contained in R,
  T > ∑_{i∈T_R}(t_{i−1}+t_i)
    ≥ W := ∑_{i=n−2s+1}^{n−2s+2m} t_i,
from the first m alternating labels of R.

By the chosen s, 4s≤n+2m, so 2s−2m+1≤n−2s+1. The two sums U,W both have 2m terms and use contiguous ordered parameter blocks, hence U≤W. It is impossible to have both T<U and T>W. Therefore at least one of L,R contains no exact m-trace at all and is independent.

Notice L and R are allowed to overlap; the argument only requires their separate alternating property. For m=3,n=16 the candidates are explicitly
  L={1,3,5,7,9}, R={8,10,12,14,16}.
Here U=t_5+...+t_10 and W=t_7+...+t_12, so U<W. If T≥U choose L (it has no exact triple), and otherwise choose R (then T<U<W). This is a deterministic check based only on the curve parameter order and its fixed norm-polynomial leading coefficients, with no enumeration of centers.

We do not claim the general lower bound is sharp. For the finite H16 application it meets the desired safe-five size on the whole polynomial-cubic family, improving the older within-family bounded-distortion convex-sign argument.

## 3. Uniform weak coloring

Assume m≥3. Partition the parameters into a left block t_i≤M and a right block t_i>M. In each nonempty block reserve its label nearest M (last left, first right). Give the at most two reserved labels one shared special color. On the remaining left labels alternate two colors; on the remaining right labels alternate two different colors, all four ordinary colors distinct from the special color.

Suppose an exact m-trace were monochromatic. It cannot have the special color since there are at most two such labels and m≥3. Thus it is entirely in one ordinary block and isolated (alternating within that block, no consecutive selected labels). If in the left block, the reserved left label is an unselected sample after its last selected label and still ≤M. The 2m-root argument from §1 shows that the last root is before this reserved parameter, so *all* roots are strictly below M. This contradicts their fixed mean M. The right block symmetrically forces all roots strictly above M. Therefore five colors suffice.

For k>m, alternate two colors on the entire ordered stock. Any monochromatic exact k-trace would consist of isolated labels and force ≥2k roots of degree2m, impossible. If a ball has a monochromatic trace of cardinality at least m (or k), strictify the finite trace, perturb its center slightly so distances to all finite stock points are distinct (avoid finitely many perpendicular bisectors while preserving the original trace), and then reduce the radius to keep exactly the target cardinality of its nearest labels. The reduced exact trace is still monochromatic. Hence the coloring guarantees every ball containing at least that cardinality has at least two colors.

For stocks partitioned among several such polynomial curves, disjoint palettes transfer the same property with at most five colors per degree-m curve (for m≥3) for exact m-and-larger trace protection. This does not extend to unrestricted geometric hypergraphs or claim bounded coloring of arbitrary R³ ball stocks.

## 4. Geometric and literature distinction

For a degree-three moment curve A(t,t²,t³)+b, the fixed root sum is −2⟨A e_3,A e_2⟩/||A e_3||². The theorem does not require any bound on this ratio, any sign condition on the quartic/sixth-degree norm coefficients, or any fixed radius. It uses actual ordinary ball sign polynomials and strict finite traces.

Compare Seunghun Lee and Eran Nevo, *On Colorings of Hypergraphs Embeddable in R^d*, DCG 76 (2026), 1942–1959, arXiv:2307.14195, Theorem A and §2. Their high-chromatic linearly embeddable 3-uniform hypergraphs in R³ can use vertex placements on the cubic moment curve, with an interlacing condition ensuring noncrossing geometric triangles. This is a different geometric notion: those embedded hyperedges need not be exact ordinary ball traces. Our fixed-root-sum bound shows a uniform five-color obstruction to transferring such unbounded-chromatic hypergraphs directly as exact triple balls on arbitrary affine or other degree-three polynomial curves.

The application to H(16,3) is deliberately scoped to this broad but special physical curve family. The free arbitrary R³ problem remains open in the 11/12 window. No priority claim is made.
