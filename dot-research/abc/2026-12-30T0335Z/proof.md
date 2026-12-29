
# A linear mean endpoint through one coalescing anchor pair

The previous shape theorem covers normalized anchor configurations with all triangles nondegenerate. Here one anchor pair may coalesce at arbitrarily high precision, even when its normalized triangle areas and its tetrahedral altitude both tend to zero. It suffices that the coalescing pair direction does not converge to either of the two other incident anchor directions.

## 1. Geometric pair-line estimate with a coalescing pair

Fix \(\kappa>0\). In a fixed Euclidean dimension consider four distinct anchors \(a_1,a_2,b,c\) of diameter \(D>0\). Write \(h=|a_2-a_1|>0\), \(v=(a_2-a_1)/h\). Assume:
* \(h/D\le\varepsilon_0(\kappa)\), for a sufficiently small constant;
* the triangle \(a_1bc\) has area at least \(\kappa D^2\);
* the sine of the angle between the unoriented pair line direction \(v\) and each of the directions \(b-a_1,c-a_1\) is at least \(\kappa\).

Let \(L_{ij}\) be lines through corresponding anchors, indexing \(b=a_3,c=a_4\), and
\[
 \Psi(x)=\max\{d(x,L_{12})d(x,L_{34}),\
                 d(x,L_{13})d(x,L_{24}),\
                 d(x,L_{14})d(x,L_{23})\}.
\]
Then
\[
       \boxed{\ \min_{i=1,\ldots,4}|x-a_i|
            \le C_\kappa\bigl(\sqrt{\Psi(x)}+\Psi(x)/D\bigr).\ }     \tag{1}
\]
The constant is uniform as \(h/D\to0\); no smaller lower bound on \(h\) is required. Unlike the preceding all-triangles lemma, the right side has a square-root term, which is exactly acceptable in the first-moment residual setting.

### Proof

Normalize \(D=1\), translate \(a_1=0\), and retain \(v\) as a unit parameter, so \(a_2=h v\). The compact parameter space can be extended to \(h=0\) by defining \(L_{12}\) at that limit to be the line through zero in direction \(v\); the other five lines have nonvanishing pair lengths there. The robust triangle condition supplies lower bounds, depending only on \(\kappa\), for the distances between \(a_1,b,c\), their three triangle altitudes and incident line-angle sines. For sufficiently small \(h\), the corresponding bounds with \(a_2\) substituted for \(a_1\) hold with smaller fixed constants. In particular the sine between \(v\) and \(c-a_2\) remains bounded below.

Write \(P=\Psi(x)\). First consider a small fixed neighborhood of the close pair, i.e. \(|x-a_1|\le c_\kappa\), with \(c_\kappa\) chosen much smaller than the triangle altitude and \(h\) smaller still. Throughout this neighborhood line \(L_{34}=bc\) lies at a fixed positive distance. Thus
\[
                         w=d(x,L_{12})\le C_\kappa P.
\]
Write the orthogonal projection of \(x\) to \(L_{12}\) as \(a_1+t v\). Its distance to \(L_{13}\) is \(|t|\sin\angle(v,b-a_1)\); its distance to \(L_{24}\) is \(|t-h|\sin\angle(v,c-a_2)\). Moving from this projection to \(x\) costs at most \(w\). Consequently
\[
 d(x,L_{13})\ge c_\kappa|t|-w,\quad
 d(x,L_{24})\ge c_\kappa|t-h|-w .
\]
Put \(s=\min\{|t|,|t-h|\}\). If \(s\ge2w/c_\kappa\), both right sides are at least \(c_\kappa s/2\), so their product bounds \(P\ge c'_\kappa s^2\). Otherwise \(s\le2w/c_\kappa\le C_\kappa P\). In either case
\[
                \min(|x-a_1|,|x-a_2|)\le s+w
                                \le C_\kappa(\sqrt P+P).
\]
This argument does not discard points in a ball of radius \(h\); it remains valid even when \(h\) is larger than the margin scale.

Near \(b\), line \(L_{12}\) stays a fixed distance away because the sine of \(v\) with \(b-a_1\) is bounded below. Line \(L_{24}\) also stays a fixed distance away by the triangle altitude (using small \(h\)). The two corresponding products therefore give \(d(x,L_{34}),d(x,L_{13})\le C_\kappa P\). These two nonparallel lines intersect at \(b\) with angle bounded away from zero, so \(|x-b|\le C_\kappa P\). The same argument at \(c\) uses \(L_{34}\) and \(L_{14}\) and their opposite lines. All these neighborhood constants are independent of \(h\).

For the bounded intermediate region away from fixed neighborhoods of \(a_1,b,c\), compactness including \(h=0\) gives a positive lower bound on \(P\). To check there is no hidden zero at the limiting pair, when \(h=0\) the vanishing of all three products would require
\[
        x\in (L_v\cup L_{bc})\cap (L_{a_1b}\cup L_{a_1c}).
\]
Here \(L_v\) is the retained limiting pair line. The triangle is nondegenerate, and \(L_v\) has direction nonparallel to the two lines through \(a_1\). Thus the intersection consists precisely of \(a_1,b,c\). At \(h>0\) all four triples are noncollinear (the two thin ones use the two angle bounds), and the standard star-or-triangle argument gives no additional zero. On the compact bounded intermediate region the claimed inequality follows by adjusting its constant.

For large \(|x|\), divide every line distance by \(|x|\); uniformly on the compact anchor/direction parameter space it tends to the sine of the direction's angle to that line. Their three product maximum has positive minimum over all unit directions. At \(h>0\) one zero line from each perfect matching would form a star or triangle of edges, impossible for a common parallel direction under noncollinearity. At \(h=0\), a common direction would have to be parallel to one of \(v,bc\), and simultaneously to one of \(a_1b,a_1c\), impossible by the hypotheses. Hence \(P\ge c_\kappa|x|^2\) in the far region. Together these arguments prove \(\min_i|x-a_i|\le C_\kappa(\sqrt P+P)\) in the normalized coordinates. Undo the rescaling, obtaining (1).

## 2. Deduction for moving-equation first moments

Apply the fixed weighted actual-anchor representation from the previous packages to a ten-moving-equation stock on \(S^3\), and suppose its four selected anchors satisfy the pair-direction hypotheses above. Each paired product of line distances at a stock point is the value of a product of two unit affine distance factors vanishing at all anchors. Its coefficient norm is bounded, hence
\[
                             \Psi(x_i)\le C e_i\gamma .
\]
By (1), if \(D\ge\sqrt\gamma\) then
\[
 \min_j|x_i-a_j|
    \le C_\kappa\left(\sqrt{e_i\gamma}+\frac{e_i\gamma}{D}\right)
    \le C'_\kappa e_i\sqrt\gamma .
\]
The pointwise near-anchor criterion of the preceding shape theorem yields a uniform linear net \(O_{C,\kappa}(R)\) for **all** separated test directions, via dyadic \(e_i\) layers and the paired projection diameter bound. If \(D<\sqrt\gamma\), the collapsed squared-margin theorem already gives linear cost. Therefore the conclusion holds through all margin/diameter regimes and all pair distances \(h>0\) allowed by this shape condition.

In particular a near-planar configuration with a single extremely close pair and a retained pair direction transverse to the two incident directions is not an unresolved counterexample regime, even if the pair's altitude within the tetrahedron is itself extremely small.

The new nonparallel condition is essential for this particular geometric lemma: if \(a_1,a_2,b\) are collinear and \(c\) is off their line, all three products vanish on the entire line, not just at anchors. Thus the remaining pair-coalescence degenerations include pair directions aligning to another anchor direction, multiple coalescing pairs, and normalized triples becoming collinear without a close pair. None of these configurations has been excluded by the present result.

## 3. Exact pair-coalescence regression controls

Two rational \(S^3\) banks of twelve stock points each have tangential anchor diameter of order \(2^{-20}\); their close pair scales are \(2^{-150}\) and \(2^{-220}\), with margins \(2^{-220}\) and \(2^{-290}\), respectively. The pair direction is transverse to the fixed robust triangle made by its first anchor and the other two anchors. Both banks select the actual four anchors via exhaustive weighted max-volume basis selection (990 exact determinant comparisons, 96 Cramer coefficients, 24 full reconstructions). There are 72 literal paired affine-line product residual checks and 24 actual pair-coalescence distance estimate checks on the rational sphere points.

The independent Euclidean control tests the pair-line geometric estimate on three normalized stocks with pair lengths \(2^{-20},2^{-100},2^{-300}\). Each stock tests 786 points, including a spatial grid, points arbitrarily near all four anchors (down to \(2^{-400}\) offsets), points along the coalescing line on both sides and between the anchors, and very distant points. All 7,074 paired products are computed as exact rational squared distances, verifying the equivalent squared/disjunctive form of (1). A contrasting aligned pair with its third anchor exactly on the same line has three points away from every anchor where all paired products vanish (nine exact zero products). This validates the necessity of the directional escape condition for this method. The tests do not assume any uniform lower bound on the pair length and do not claim the collinear normalized limiting control is a physical sphere stock.
