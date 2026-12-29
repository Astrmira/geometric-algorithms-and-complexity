
# Additional uniform linear regimes for intermediate four-anchor collapse

We retain the fixed weighted actual-anchor scaffold for ten moving equations on \(S^3\). Their mean residual is \(O(\gamma)\), \(e_i=1+\delta_i/\gamma\) has bounded mean, and every quadratic restriction vanishing on the chosen anchors satisfies the pointwise bound \(O(e_i\gamma)\) times its coefficient norm. The four anchors, when genuinely needed, have a three-dimensional affine span. Their diameter \(D\) may approach zero while \(D^2/\gamma\to\infty\); this is the intermediate regime not covered by the two endpoint cases.

This note proves three additional sufficient conditions giving \(\tau=O(R)\) uniformly in that regime. In particular common collapse with ordinary shape-nondegenerate triples is no longer a residual case, even if the affine tetrahedron altitude tends to zero.

## 1. A reusable pointwise near-anchor criterion

Suppose the stock can be assigned, in any deterministic way, to at most four fixed sphere anchors such that
\[
                        |x_i-a(i)|\le C_1 e_i\sqrt\gamma .           \tag{1}
\]
Then all separated affine tests have a linear net. Partition further by dyadic error layers \(e_i\le1\), or \(2^{j-1}<e_i\le2^j\). Each resulting anchor-layer part has diameter at most \(2C_1 2^j\sqrt\gamma\). The main monograph's paired projection theorem in chapters/11-paired.tex gives a net at its assigned absolute threshold \(k_{a,j}\) of cost
\[
                       O\bigl((N_{a,j}/k_{a,j})
                                     [1+j+\ln(2+C_1)]\bigr).
\]
Allocate thresholds proportionally to the square root of the part mass times this bracket. Because \(\sum_{a,j}p_{a,j}2^j\le2\mathbb E[e_i]\) and there are at most four anchors, Cauchy--Schwarz shows that the square of the corresponding sum is \(O(\mathbb E[e_i][1+\ln(2+C_1)])\). Hence \(\tau=O_C(R[1+\ln(2+C_1)])\). In particular a fixed constant in (1) suffices. This argument uses the first moment of \(e_i\), not its second moment; a direct conversion of (1) into a bounded mean squared distance would unjustifiably require more.

## 2. Actual simplex altitude at least the square-root margin

Let \(h_j>0\) be the altitude of anchor \(a_j\) over the affine span of the other three, measured inside their three-flat; put \(h_*=\min_j h_j\). Let \(\lambda_j(x)\) be the corresponding affine barycentric coordinates of the orthogonal projection of \(x\) to that three-flat, extended affinely to \(\mathbb R^4\). They equal one at \(a_j\), zero at the other anchors, and satisfy
\[
                    \sum_j\lambda_j(x)=1
\]
for every \(x\). Their coefficient norms are \(O(1/h_j)\): their spatial gradient is a unit face normal divided by \(h_j\); the affine constant is bounded by a comparable quantity because the face contains a unit sphere point.

For each scalar ambient coordinate index \(l\), the quadratic restriction
\[
                    \lambda_j(x)(x_l-a_{j,l})
\]
vanishes at **all four anchors**, with coefficient norm \(O(1/h_j)\), not \(O(1/h_j^2)\). The first factor vanishes at the three other anchors, and the second at \(a_j\). Apply the weighted-anchor residual bound coordinate by coordinate:
\[
                      |\lambda_j(x_i)|\,\|x_i-a_j\|
                           \le C_2 e_i\gamma/h_j.                   \tag{2}
\]
Choose an anchor for which \(|\lambda_j(x_i)|\ge1/4\), guaranteed by their sum. Thus
\[
                    \min_j\|x_i-a_j\|
                          \le4C_2 e_i\gamma/h_* .                   \tag{3}
\]
If \(h_*\ge\kappa\sqrt\gamma\) for fixed \(\kappa>0\), (3) is criterion (1), with \(C_1=O(1/\kappa)\), and yields the full linear bound \(O_{C,\kappa}(R)\). This permits \(h_*/D\to0\); it is substantially stronger than requiring a scale-normalized nondegenerate tetrahedron.

There is a simple complementary altitude end regime. If \(h_*\le C_3\gamma\), choose the face of the three other anchors opposite the minimizing anchor, and a unit affine normal \(L\) to that face within the anchor three-flat. At the anchors \(L\) is zero except at the opposite anchor, where it equals \(h_*\) up to sign. The weighted evaluation reconstruction has coefficients \(|\beta_{ij}|\le e_i\); hence
\[
                       |L(x_i)|\le e_i h_*+O(e_i\gamma)
                                      =O_{C_3}(e_i\gamma).
\]
The common unit normal to the full anchor three-flat is orthogonal to \(L\)'s spatial normal and is also a mean-small affine residual. The earlier two-mean-slab theorem now gives a uniform linear net. Thus both \(h_*=O(\gamma)\) and \(h_*=\Omega(\sqrt\gamma)\) are individually sufficient, irrespective of the anchor diameter.

## 3. All normalized anchor triples noncollinear: no tetrahedral altitude needed

The following elementary geometric lemma is independent of spheres.

**Pair-line lemma.** Fix \(\kappa>0\). Let four distinct points \(a_1,\ldots,a_4\in\mathbb R^d\), \(d\ge2\), have diameter \(D>0\). Suppose each of their four triangle areas is at least \(\kappa D^2\), but impose no condition on tetrahedral volume or higher affine rank. For \(L_{ij}=\operatorname{line}(a_i,a_j)\), write
\[
 \Psi(x)=\max\{d(x,L_{12})d(x,L_{34}),\
                d(x,L_{13})d(x,L_{24}),\
                d(x,L_{14})d(x,L_{23})\}.
\]
Then there exists \(c_\kappa>0\), depending only on \(\kappa\) and the fixed ambient dimension, such that
\[
                     \boxed{\Psi(x)\ge c_\kappa D\min_j|x-a_j|}
                       \qquad \text{for all }x.                    \tag{4}
\]

Proof: translate \(a_1=0\) and rescale \(D=1\). The admissible anchor tuples form a compact set with pair distances at least \(2\kappa\), by the area bound and the unit diameter. Their pair-lines are therefore continuous functions of the anchors.

Near any anchor \(a_i\), take two distinct incident lines. The sine between their directions has a positive lower bound from the corresponding triangle area. Thus at least one of the distances from \(x\) to these two incident lines is at least \(c_\kappa |x-a_i|\). The opposite line in that perfect matching is at distance at least \(2\kappa\) from \(a_i\), again by its triangle altitude, and hence at least \(\kappa\) from \(x\) whenever \(|x-a_i|\le\kappa\). This proves (4) uniformly near anchors.

For bounded \(x\) away from all anchors, first note \(\Psi(x)\) cannot vanish. If it did, select a line containing \(x\) from each of the three disjoint perfect matchings. The three selected edges in the complete graph on four anchors form either a star or a triangle. In a star, the pairwise noncollinear incident lines have common intersection only the star anchor; in a triangle, the three side lines do not concur since the triangle has positive area. Thus any common point is an anchor, contradiction. The compactness of normalized admissible tuples and bounded \(x\) away from them now gives a uniform positive lower bound for \(\Psi(x)/\min_j|x-a_j|\).

Finally let \(x=sv\) with \(\|v\|=1,\ s\to\infty\). Uniformly over normalized anchor tuples, \(d(x,L_{ij})/s\) differs by \(O(1/s)\) from the sine of the angle of \(v\) to the line direction \(a_j-a_i\). The maximum of the three products of such sine factors has a strictly positive minimum on the compact space of admissible tuples and unit vectors. Indeed otherwise select, in every perfect matching, an edge parallel to the same \(v\); the selected star or triangle would contain two incident parallel edges, contradicting their positive triangle area. Therefore for sufficiently large \(s\), \(\Psi(x)\ge c_\kappa s^2\), certainly bounding \(c'_\kappa\min_j|x-a_j|\). Rescale to obtain (4). This proves the lemma without an assumption of convexity, stereographic representation, or numeric root separation. The tetrahedron may be exactly planar.

Return to the weighted actual anchors. For each disjoint pairing and every stock point \(x_i\), choose unit affine factors attaining its distances to the two paired lines. Their product vanishes on all four anchors and has bounded coefficient norm. The weighted residual bound yields
\[
                          \Psi(x_i)\le C_4 e_i\gamma .
\]
By (4),
\[
                          \min_j|x_i-a_j|\le
                              C_{4,\kappa} e_i\gamma/D.
\]
If \(D\ge\sqrt\gamma\) this is criterion (1), hence a full linear mean-net upper bound. If \(D<\sqrt\gamma\), the collapsed-at-margin result already gives linear cost. Thus **normalized noncollinearity of all four triangles is sufficient at every margin/diameter scale**, even when the normalized tetrahedral altitude tends to zero.

This is a significant shape improvement over the first sufficient altitude condition: nearly coplanar but shape-nondegenerate four-anchor stocks require no lower bound on their small tetrahedral volume.

## 4. A separate product-of-anchor-separations criterion

The exact spherical multiplicative distance estimate of the preceding weighted-anchor theorem gives, on assigning each point to its nearest anchor \(a\),
\[
 d\prod_{b\ne a}\max\{d,|a-b|/2\}
                   \le C_5 e_i\gamma,\qquad d=|x_i-a|.
\]
In particular if every anchor satisfies
\[
                        \prod_{b\ne a}|a-b|\ge \kappa\sqrt\gamma ,
\]
then criterion (1) follows directly. A sufficient but weaker statement is that all anchor pair distances are at least \(\kappa'\gamma^{1/6}\), with \(\kappa'>0\) fixed. This can handle some nearly collinear normalized configurations whose physical separation remains large relative to the margin.

## 5. Sharper residual target

Together with the earlier fixed-diameter and squared-margin-collapse arguments, a hypothetical superlinear ten-equation bare first-moment example must escape every one of these structural protections along a subsequence of its weighted actual anchors. In particular:
* The rank is four and the actual anchors have three-dimensional affine span.
* \(D\to0\) while \(D^2/\gamma\to\infty\).
* The normalized triangle area minimum tends to zero (a close anchor pair and/or a nearly collinear normalized triple).
* Its minimum simplex altitude is not bounded below by a fixed multiple of \(\sqrt\gamma\), and \(h_*/\gamma\) is unbounded (the second affine-normal regime is unavailable).
* The inter-anchor distance product criterion fails for at least one local anchor.

These are necessary conditions for a counterexample, not a demonstration one exists. The pair-line lemma does not bound \(\Psi\) by a uniform distance to anchors when a normalized triple becomes collinear: a common line of three collinear anchors is then a genuine zero locus of the three paired products. At those degenerations a point may be far from each anchor while still satisfying small pair-line products. This is the exact remaining geometric issue, and one cannot simply replace the positive triangle area bound by arbitrary coplanarity/collinearity.

We have analytic proofs of these additional sufficient regimes; the finite replay below independently tests literal products and affine-factor inequalities, including nearly planar tetrahedra and the degenerate line locus that prevents an overclaim.

## 6. Exact shape and degenerate-line controls

The replay contains two new rational \(S^3\) stocks, each of twelve labels, constructed by exact stereographic lift. One has four anchors in a shape-regular normalized quadrilateral, but almost planar: \(D\) is of order \(2^{-20}\), intermediate minimum altitude of order \(2^{-90}\), and \(\gamma=2^{-120}\). Thus its altitude is far below \(\sqrt\gamma\) and far above \(\gamma\), exercising the new normalized triangle condition independently of the altitude endpoints. The second has three nearly collinear normalized anchors, but its smallest altitude is above the square-root margin; it exercises the separate barycentric-product bound.

For both banks the actual weighted maximum-volume anchors are selected by exhaustive rational determinant comparison, not declared in advance: 990 basis checks, 96 Cramer coefficient tests and 24 weighted reconstructions. The replay then checks all literal rational \(\lambda_j(x)^2 h_j^2\|x-a_j\|^2\) expressions associated with (2) (96 checks), and all three actual paired affine-line products (72 checks). For the normalized shape-regular bank it verifies the geometric lower bound on all twelve stock points using exact squared distances.

A separate independent exactly coplanar square model in \(\mathbb R^3\) checks the pair-line lower bound on 1,460 points, including a planar/spatial grid, points arbitrarily close to the anchors with 160-bit offsets, and points as far away as \(2^{180}\). This is 4,380 positive-product calculations. A contrasting exact collinear triple plus fourth off-line model has four points on the collinear line away from every anchor; all twelve paired products vanish, explicitly demonstrating the failure of the geometric hypothesis at that limiting shape. This last control is not claimed to be an actual \(S^3\) stock; it tests the normalized limiting geometry and explains why the noncollinearity condition cannot be dropped in this lemma.
