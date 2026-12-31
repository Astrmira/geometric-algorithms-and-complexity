# Macro-distance mass doubling and a full-polytope obstruction for trigonometric macros with the hierarchical quadratic selector

This packet combines three independent geometric ideas: weight doubling from the navigation line, the degree-two trigonometric macro bitangent equation, and the ordered cyclic projection graph cover. It gives a near-linear independent number for **all actual facets** of a precise but rather broad, nonidentical local-bank version of the natural idea of combining the trigonometric macro curve with the monograph's powerful local pair selector. Although that local selector may realize every pair over many parameter scales, one dyadic parameter band has only linearly many pair types. Macro mass doubling then makes only logarithmically many bands necessary for graph coverage. This rules out polynomial savings in this particular construction mechanism, not in unrestricted inscribed four-polytopes.

## 1. A metric mass-doubling graph-cover theorem

Let m distinct macro labels form any finite metric space. Macro i carries k_i child vertices. Consider a family of actual or designated four-element constraints distributed as two vertices in one macro and two in another. For every i and dyadic scale s define \(G_{i,s}\) to contain every literal local pair at i participating in such a constraint with a macro j of distance \(d(i,j)\in[2^s,2^{s+1})\). Suppose \(|E(G_{i,s})|\le D_i\) for all s. There is no uniformity assumption among the macros' child banks or between scales.

Write \(M_i(r)=|\{j:d(i,j)\le r\}|\), including i itself. Call s significant at i if
\[
                  M_i(2^{s+2})\ \ge\ 2 M_i(2^{s-2}).
\]
For any pair i,j at that scale, their respective inner balls of radius \(2^{s-2}\) are disjoint by the triangle inequality, and both inner balls are contained in the outer ball of radius \(2^{s+2}\) about either endpoint. Indeed \(2\cdot2^{s-2}<d(i,j)\), and \(d(i,j)+2^{s-2}<2^{s+2}\). At the endpoint with the smaller inner-ball mass, its outer ball therefore has at least twice its inner mass. Thus **every macro pair's scale is significant at at least one of its two endpoints**.

At any fixed i, partition s into its four residue classes modulo 4. Along one such class successive windows from exponent s−2 to s+2 are disjoint except for endpoints, with the end of an earlier window at most the start of a later window. Mass is nondecreasing with radius; each significant window doubles it, from at least one to at most m. Hence at most \(\lfloor\log_2 m\rfloor\) significant scales occur per residue class, at most \(4\lfloor\log_2m\rfloor\) in total.

Include in the child graph at i the union of \(G_{i,s}\) only over these significant scales. It has at most \(4D_i\lfloor\log_2m\rfloor\) edges. Every two-plus-two constraint contains one of these graph edges, at its significant macro endpoint. If an additional local forbidden family at i has a graph cover with e_i edges, include that as well. Choosing an ordinary independent subset of each child graph and using \(\alpha(G)\ge |V|^2/(|V|+2|E|)\) gives a selected set avoiding all these constraints, of size at least
\[
       \boxed{\ \sum_i \frac{k_i^2}
          {k_i+8D_i\lfloor\log_2m\rfloor+2e_i}.\ }
\]
The modulus-four growth charge is independent of metric aspect, dimension, and the total number of available dyadic scales. In particular the result applies to nonidentical child banks. Its only combinatorial premise is the **per-band union of literal local pairs**, not the size of each separate facet fiber. As stated it does not cover a three-plus-one constraint at its significant endpoint when that endpoint is the singleton.

## 2. At most linearly many selectable pairs per multiplicative parameter band in the old selector

Fix k≥2, let \(A=16k^2\), choose \(M\ge k+2\), and let
\[
             Q_b=\sigma_b M^{12(k-b)},\qquad \sigma_b\in\{-1,+1\},
                 \quad b=1,\ldots,k.
\]
The signs may be independently chosen. Write \(R=M^{12}\) for the absolute successive ratio. Fix any collection of actual parameters with \(|T|\) in a positive band of ratio at most 3, and allow a scalar coefficient \(\gamma_T\in[4/5,1]\) to vary arbitrarily. Consider the local heights
\[
            f_b(T)=b^2-A T/Q_b+\gamma_T(T/Q_b)^2.
\]
A lower pair means even a weak support line through the two heights, all other height points lying on or above it.

Put \(r_b=|T/Q_b|\). Classify a label as early if throughout the parameter band \(r_b\le1/(16A)\), late if throughout the band \(r_b\ge16Ak\), and transitional otherwise. The early labels are an initial interval of indices, the late an ending interval. There is at most one transitional label: its minimum r over the band lies strictly between \(1/(48A)\) and \(16Ak\), whereas successive r ratios are R and
\[
       R\ \ge(k+2)^{12}>3\cdot256 A^2 k=196608k^5 .
\]
For k≥2 the last inequality follows since \((k+2)^{12}/k^5\) is increasing there and already \(524288\) at k=2.

At an early label the absolute perturbation of \(b^2\) is at most \(Ar_b+r_b^2<1/8\). If an early pair a,b has an intermediate integer label j, then j is also early, the ordinary \(j^2\) residual from their interpolating line is \((j-a)(j-b)\le-1\), and the total perturbation residual magnitude is <1/4. So that third label is strictly below the putative line. A weak lower pair ending at an early label is therefore adjacent.

Now let b be a late label whose predecessor b−1 is also late, and let a≤b−2. Then \(r_{b-1}\ge16Ak\), \(r_b=R r_{b-1}\), and for every j≤b−1,
\[
 |f_j|\le k^2+A r_{b-1}+r_{b-1}^2<2r_{b-1}^2,\qquad
 f_b\ge(4/5)r_b^2-Ar_b>\tfrac12R^2r_{b-1}^2 .
\]
The interpolating value at b−1 of the line through a,b places weight at least 1/2 on f_b. It is greater than \((R^2/4-2) r_{b-1}^2>2r_{b-1}^2>f_{b-1}\), so again a literal outsider is strictly below the putative line and the pair is forbidden. A weak lower pair ending at a late label other than the first late label is therefore also adjacent.

Every nonadjacent lower pair throughout the entire band must end at the single possible transitional label or the first late label. Therefore the union of all weak lower pairs over the band is contained in the adjacent-pair path plus at most two stars, and has at most
\[
                             3(k-1)
\]
edges. This is the needed **per-band** bound, despite the known existence of every local pair over the full separated-scale parameter sweep. It is independent of the sign of T or the signs of Q, and includes all exact equality cases since all exclusions used a strictly lower outsider.

## 3. True nonidentical trigonometric child banks

The macro stock consists of any m distinct points on the trigonometric sphere curve \(p(\theta)=(\cos\theta,\sin\theta,\cos2\theta,\sin2\theta)\), of squared radius two. Macro i has its own k_i, A_i=16k_i², M_i≥k_i+2, arbitrary signs of \(Q_{ib}\), and nonzero real scale s_i. Define its fixed local axial coordinates and tangent features by
\[
 x_{ib}=b,\qquad
 Y_{ib}=-\frac{2s_i^2}{5Q_{ib}^2},\qquad
 Z_{ib}=\frac{A_i s_i}{5Q_{ib}},\qquad b=1,\ldots,k_i .
\]
The actual sphere coordinates are given by the exact rational macro chart formula of the preceding trigonometric packet (with those local features), or its displayed second-order expansion with sufficiently small remainders preserving the fixed chart face inventories used below. We will use the **exact chart formula** for the pure-local argument. All parameters and finite macro angles are fixed first, and ε→0 is then taken sufficiently small. Assume the actual full-dimensional hull is simplicial for the parameter values considered; only the actual tetrahedral facets are at issue. The exact chart produces true spherical vertices; genericity of the final hull is not needed for the mixed-facet limiting obstructions.

For a true intermacro 2+2 facet the limiting bitangent support is the unique trigonometric nonnegative two-double-root score, as proved in the preceding packet. At a macro whose other endpoint has signed half-gap cotangent t, the necessary weak local lower-pair heights are
\[
 H_{ib}(t)=b^2+\frac{1-5t^2}{2}Y_{ib}-5tZ_{ib}
         =b^2-A_i \frac{s_i t}{Q_{ib}}
                  +\left(1-\frac1{5t^2}\right)
                               \left(\frac{s_i t}{Q_{ib}}\right)^2 .
\]
We will only keep macros in one of the four circular quarter arcs, so their shorter angular separation δ≤π/2. Then \(|t|=\cot(\delta/2)\ge1\) and the quadratic coefficient is in [4/5,1]. Use as macro metric the **chord distance** on the underlying unit circle, \(d=2\sin(\delta/2)\); this is an ordinary Euclidean metric. In the retained quarter arc \(d\le\sqrt2\). For any two nonzero distances in one dyadic band,
\[
  \frac{|t(d_1)|}{|t(d_2)|}
        =\frac{d_2}{d_1}\sqrt{\frac{4-d_1^2}{4-d_2^2}}
          \ \le\ 2\sqrt2\ <3
        \quad(d_1\le d_2\le2d_1).
\]
Multiplication by any individual \(s_i\ne0\) preserves this absolute ratio. Hence §2 applies at every macro to all its contacted neighbors in any dyadic band, independent of the other endpoints' shapes and of the actual choice of local pair there. The local pair graph of literal 2+2 facets in that band has at most \(3(k_i-1)\) edges for sufficiently small ε, by the necessary weak lower-pair property and finite-pattern compactness. We may thus apply §1 with \(D_i=3k_i\).

The main point is that this kills **all different-pair products across macros**, not merely same-index reciprocity, for these (possibly heterogeneous, signed and rescaled) hierarchical selector banks. No identical-bank averaging or uniform local parameter scale is used here.

## 4. Remove four-distinct and two-plus-one-plus-one patterns by a bounded macro coloring

An actual tetrahedral facet with four distinct macros has a subsequential limiting nonzero affine score on the trigonometric curve. Its degree is at most two and all four contacted macro angles are distinct zeros. They must be exactly four simple zeros on the circle: multiply by \(e^{2i\theta}\) to see that the total number of zeros counting multiplicity is at most four, unless the score vanishes identically on the curve. An identically zero degree-two trigonometric score has all five affine coefficients zero, impossible for a normalized support limit. Therefore the sign alternates on the four open arcs between the four roots. The score is oriented nonnegative at every original macro, so each negative arc contains no other macro label. The two endpoints of any one of those negative arcs are consecutive in the **full original cyclic macro order**.

If a facet has a repeated macro A and two singleton macros B,C (a two-plus-one-plus-one pattern), the repeated axial differences additionally force a double zero at A in the limit. The two other zeros B,C must be simple and exhaust the four zero multiplicities. The sign changes only at B,C, and is negative on one of the two open arcs between them. That arc can contain at most the repeated zero A, and no other macro, because the score is nonnegative at all original macros. Thus B,C are either consecutive in the full cyclic macro order or separated by just one intervening macro. They have cyclic graph distance at most two. This argument uses only first-order axial directions and exact root multiplicity, not the fine tangent bank.

Accordingly choose a macro color class in a proper five-coloring of the square of the cyclic macro adjacency graph (maximum degree four; for fewer macros use the smaller complete graph as needed). No completely selected facet with either of these two patterns can have all its macros in this color class. Intersect also with one of the four quarter arcs. Choosing a heaviest quarter and then a heaviest color within it retains macro groups carrying at least \(N/20\) original labels.

In a macro bank with only one or two macros this macro filtering can directly retain a single macro, so the two-bitangent support orientation from a third macro is not needed for any retained cross pair. For all original banks of at least three macros, the two-bitangent score has the positive orientation at its strict macro outsiders.

## 5. Local three-plus-one triples are covered by a cyclic adjacency graph

At every retained macro keep the larger class of labels having the same sign of Q_b. This retains at least half of that macro's labels. Suppress the macro subscript temporarily. Within such a class the local four-dimensional score stock
\[
                       (b,b^2,Y_b,Z_b)
\]
has the same affine order type as the alternating ordered exponential curve
\[
                        (b,b^2,e^{\lambda b},e^{2\lambda b}),
                         \qquad\lambda=12\ln M>0,
\]
after nonzero coordinate rescalings and swapping its last two coordinates. Every increasing five-row determinant of \((1,b,b^2,e^{\lambda b},e^{2\lambda b})\) is positive. For completeness this is the extended Chebyshev sign: the prefix Wronskians of \(1,x,x^2,e^{\lambda x},e^{2\lambda x}\) are strictly positive (after the first three triangular polynomial columns, the last determinant reduces to the two exponential derivative rows of orders three and four, with positive determinant proportional to \(2\lambda-\lambda\)). The standard Rolle induction on the normalized derivative system then gives nonvanishing of every ascending evaluation determinant; its sign is the positive coalescing-point Wronskian sign. This applies to every subsequence of the selected sign-class indices, not just consecutive integers.

For any full-dimensional alternating four-dimensional convex stock, every tetrahedral facet is two pairs of cyclically consecutive labels. To see this directly, for its four ordered labels insert any outsider into their ordered sequence; the sign of the corresponding five-row determinant alternates with the insertion gap. For all outsiders to be on one supporting side, either both odd gaps are empty (the first two and last two are consecutive) or all three even gaps are empty (the first and last are the extreme labels, and the middle two consecutive). Thus any triangle contained in a proper exposed face of this stock contains a cyclic adjacent pair: each exposed face is simplicial and contained in some such tetrahedral facet. This also holds for a weakly exposed triple that is part of a larger exposed face.

Consider now an actual three-plus-one facet, with three labels at the same macro and one at another. Its limiting support normal n annihilates the axial tangent at the repeated macro, after comparing any two of its contact labels at the first order. This n is not radial at that macro, because it also has the same score at a different spherical macro. In the tangent basis \(p'(a),R_a e_c,R_a e_s\), at least one of the complementary tangent dot products \(n\cdot R_a e_c,n\cdot R_a e_s\) must therefore be nonzero. Subtract interpolation in b through two of the repeated macro's contact labels from all actual local score comparisons and divide by ε². The limit gives a weak exposed face of the ordinary local lifted stock \((b,b^2,Y_b,Z_b)\) containing all three contact labels, with nonzero coefficient on at least one Y or Z coordinate. Restricting to the retained same-sign class still gives a proper exposed face of its full-dimensional cyclic-four stock, whenever that class has at least five labels. If all three labels survive, they include a cyclic adjacency pair by the preceding combinatorial argument. Thus the cycle graph on the retained local b order covers every such repeated triple. Smaller sign classes can instead be covered by their complete graph, at most \(3k'_i/2\) edges for \(k'_i\le4\).

This argument covers a three-plus-one facet regardless of which endpoint has significant macro distance, so the limitation of §1 is avoided rather than silently assumed away.

## 6. Pure single-macro tetrahedra have a cyclic-three projection graph cover

In a macro's original centered ordinary stereo chart, its exact sphere formula is an invertible linear transformation of the homogeneous paraboloid rows \((1,w,\|w\|^2)\) up to positive normalization, where the tangent raw coordinates have the form
\[
      w=R_a\big(\epsilon b\,p'(0)+
               \epsilon^2[(\tfrac34b^2+Y_b)e_c+Z_b e_s]\big).
\]
After invertible affine rescaling of the three ordinary tangent coordinates the base projection is therefore
\[
                        (b,\tfrac34 b^2+Y_b,Z_b).
\]
The height \(\|w\|^2\) is some scalar height over this base; its form is immaterial. Within the retained same-sign class write \(Y_b=-c e^{2\lambda b}\), \(Z_b=d e^{\lambda b}\) with c>0 and d≠0 (d carries the common sign). Every ascending four-row base determinant has the same nonzero sign, since it equals
\[
 d\left[\tfrac34\det(1,b,b^2,e^{\lambda b})
                  -c\det(1,b,e^{2\lambda b},e^{\lambda b})\right].
\]
The first determinant is positive by the same Chebyshev/Wronskian argument, and the second is negative: swap its last two columns to get the positive ascending determinant of the system \(1,x,e^{\lambda x},e^{2\lambda x}\) (its prefix Wronskians are positive, with the last determinant proportional to \(2\lambda-\lambda>0\)). Thus the two terms inside brackets reinforce strictly.

We recall the elementary cyclic-three scalar lift cover lemma. For points in ordinary \(\mathbb R^3\) with all increasing four-row affine determinant signs the same, the unique affine dependence among five ordered labels has alternating signs. Therefore the projected genuine tetrahedral facets of the lower hull of **any scalar lift** are strongly non-five-interlacing: there cannot be two distinct projected tetrahedra with five distinct ordered labels alternately belonging to the two cells. Their alternating Radon parts would meet by strictly positive convex combinations, not in their common simplex face (at least one of the five labels is not shared, and its positive coefficient precludes belonging to that common face). In a lower hull's projected subdivision, two cells meet only at their projected common face, since the lower boundary graph over the base is single-valued. This contradicts the assumed interlacing. Upper hull analogous. No true four-label facet projects vertically, since any four base labels are affine independent.

For a strongly non-five-interlacing family of tetrahedra under this fixed order, recurse on a balanced dyadic index cut. A tetrahedron wholly in one half recurses there. For each crossing tetrahedron retain a half containing at least two of its labels (choose one on ties). In each half the family of projected retained sets is strongly non-four-interlacing: four alternating labels of two projected sets would yield five alternating labels of their original tetrahedra by appending or prepending a label of the appropriate crossing tetrahedron in the other half. From each projected set choose any one pair. These chosen pairs form an outerplanar graph in the circular order because crossing pairs would themselves provide four alternating labels. Thus at each cut level at most \(2k'_i\) pair edges are added over all subproblems. Recursion has at most \(\lceil\log_2 k'_i\rceil\) levels. Treating the upper and lower families separately gives a graph with at most \(4k'_i\lceil\log_2 k'_i\rceil\) edges covering their entire true tetrahedral facet inventory. No assumption on the scalar height is used. This is the previous cyclic-projection graph-cover argument specialized to base dimension three, recalled here to ensure exact integration.

An actual global tetrahedral facet whose four labels all lie in this one retained macro sign class is a true support tetrahedron of the induced local stock; outsiders there remain strict and affine ranks are preserved by the chart. It therefore lies in one of these upper/lower inventories, and the corresponding graph edge covers it. Small stocks can again use their complete graph. In particular this covers **every pure single-macro facet**, not just designed ones.

## 7. Full independence estimate, with physical scope

Let \(N=\sum_i k_i\), and retain the heaviest quarter and macro color as in §4, then the heaviest sign class per macro as in §5. Write k'_i for the retained local counts. Thus \(\sum_i k'_i\ge N/40\) and \(k_i\le2k'_i\) for retained macros. Compute macro mass significant scales on the retained macro subset. At macro i add graph edges from the ≤\(4\lfloor\log_2m\rfloor\) significant dyadic bands to cover 2+2 facets. By §3 and §1 these cost at most
\[
  12 k_i\lfloor\log_2m\rfloor\le24 k'_i\lfloor\log_2m\rfloor
\]
edges, even if we include all the original local pair possibilities then restrict to the retained sign class. Also add the local cyclic adjacency graph (or complete graph in the tiny case) for three-plus-one triples, and the upper/lower cyclic-base graph for pure local facets from §§5–6. The union \(G_i\) has at most
\[
   (24\lfloor\log_2m\rfloor+
                  4\lceil\log_2 k'_i\rceil+3/2)\,k'_i
\]
edges, taking the complete graph only once in tiny cases if desired.

Now choose an ordinary graph-independent set in every retained macro \(G_i\), of size at least \(k'_i/(48\lfloor\log_2m\rfloor+8\lceil\log_2 k'_i\rceil+4)\). The union avoids all genuine tetrahedral facets: the four-distinct and two-plus-one-plus-one patterns are eliminated by the macro square coloring; the two-plus-two by a significant endpoint graph, the three-plus-one by a retained sign-class adjacency edge, and all pure local facets by the cyclic-projection cover. All statements concerning limit supports hold simultaneously at sufficiently small parameter for each finite stock, by taking a recurring literal facet pattern in a hypothetical failure sequence and deriving the corresponding graph contradiction. The pure-local graph can be built for the actual ε-dependent scalar lift at each parameter, with the same uniform size bound.

Consequently the whole actual inscribed four-polytope in this architecture has
\[
 \boxed{\ \alpha(Q_\epsilon)\ge
    \frac{N}{40(48\lfloor\log_2m\rfloor+
                      8\lceil\log_2 k_{\max}\rceil+4)}
       =\Omega(N/(1+\log N)).\ }
\]
This is a **full-facet** bound, not solely a designated-pair obstruction. It permits different local sizes, signed coefficient banks, independent scalar rescalings and macros at arbitrary distinct circle angles. The exact chart and the exponential local template are essential for the additional pure/triple facet coverage. The arbitrary metric mass-doubling graph theorem of §1 remains independently valid for entirely different nonidentical banks whenever their per-band local pair unions are small, but cannot itself infer the full-facet estimate for those different banks. A polynomial-rate construction in four dimensions must therefore evade this presently very natural trigonometric-plus-separated-selector architecture, for example by a genuinely superlinear single-band pair inventory or a different macro/local mechanism.

## 8. Physical and combinatorial controls

The companion control uses rational circle macros and exact local exponential coefficients, exact radius-sqrt-two sphere coordinates, true tetrahedral facet enumeration by affine cofactors and all outsider signs. It verifies the circular macro separation classification, the same-sign selected local cyclic order types, the weak two-plus-two selector inequalities, the dyadic per-band edge bounds, mass-doubling endpoint assignment, and the actual pure facet graph covers in their ordinary local charts before testing the final all-pattern graph cover. Small exact synthetic metric banks additionally check significant scales independently of the trigonometric geometry. Four actual banks of 18,16,13,14 labels respectively use different local sizes, scales, signs and M values. At the certified scales the full literal facet inventories have 307 tetrahedra: 91 two-plus-two, 34 three-plus-one, 136 two-plus-one-plus-one, 33 four distinct macros and 13 pure. There are 81,125 exact ambient outsider comparisons, 25 nonzero cyclic-three base four-row determinants, 8 cyclic-four local five-row determinants, 23 actual same-sign three-label adjacency checks and 66 same-quarter actual two-plus-two mass-endpoint charges. In the actual retained groups after the heavy quadrant/color/sign choices, the remaining six and three pure facets in two banks are covered by their literal cyclic-projection graphs, and in the fourth bank an actual retained two-plus-two facet remains and is covered by the significant scale graph. All retained constraints and the explicit graph-independent sets were checked. Eight additional exact metric banks (lacunary line and shortest-path metrics, sizes 8,16,32,64) verify 5,320 macro-pair significance charges and 902 actual distinct significant scale occurrences. These tests illustrate rather than substitute for the analytic proof.
