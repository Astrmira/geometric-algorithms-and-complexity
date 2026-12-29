# Ten equations: paired-line tube intersection and the at-most-two-axis directional reduction

For the actual weighted four-anchor scaffold, this strengthens the arbitrary-axis small cone result in the genuine intermediate angular regime \(D\ll\theta\ll1\). It removes all directions except intermediate projections relative to at most two explicitly determined anchor-line axes. It also gives a full uniform linear bound whenever every three-edge star/triangle contains two anchor-line directions separated by a fixed angle, without requiring lower bounds on the anchor separations or triangle areas. The key is to use the exact paired affine-line products rather than approximate the original global affine slab by additional unconstrained slabs.

## 1. Setup, and three paired-line products

Let \(h=\sqrt\gamma\). Use the previous weighted actual-anchor result for ten moving orthonormal quadratic restrictions on \(S^3\) at mean residual \(O(\gamma)\). There are four actual anchors \(a_1,\ldots,a_4\), weights \(e_i\ge1\) with bounded mean, and every degree-two restriction vanishing at these anchors has pointwise absolute residual at most \(C_0e_i\gamma\) times its coefficient norm. The anchor diameter is \(D\), and the same weighted representation also gives
\[
                      \|x_i-a_1\|^2\le C_1 e_i(D^2+\gamma).          \tag{1}
\]
Fewer anchors or affine dimension at most two already give two independent affine residuals and the linear endpoint. Assume the four anchors are distinct and span an affine three-plane \(H\), with unit normal \(n_H\). The corresponding global affine residual on the stock satisfies
\[
                         |z_i|:=|n_H\cdot(x_i-a_1)|
                                       \le C_2 e_i\gamma .          \tag{2}
\]
Take \(\gamma\le1\); the larger-margin case is trivial. The earlier diameter/mean-radius argument covers \(D\le h\), and the noncollapsed-anchor argument covers \(D\) bounded below. Below no absolute positive bound on \(D\) is needed, beyond \(D\ge h\).

For an edge \(f=jl\) of the anchor \(K_4\), let \(L_f\) denote the actual ambient affine line through \(a_j,a_l\), lying in \(H\). Let \(d_f\) denote either choice of its unit direction. For each of the three perfect matchings \(M=(f,g)\), and every actual stock point, choose unit affine factors attaining the distances to \(L_f,L_g\) and vanishing on these lines. Their product is an actual quadratic restriction with bounded coefficient norm: the affine constants are bounded since the lines contain sphere points. It vanishes on all four actual anchors. The pointwise scaffold gives
\[
                       \operatorname{dist}(x_i,L_f)
                       \operatorname{dist}(x_i,L_g)\le C_3 e_i h^2. \tag{3}
\]
Fix a constant \(C_4\ge\sqrt{C_3}\) and define six fixed label tubes
\[
                 T_f=\{i:\operatorname{dist}(x_i,L_f)
                                         \le C_4\sqrt{e_i}\,h\}.
                                                                         \tag{4}
\]
Then every label belongs to at least one of the two tubes in every perfect matching. Neither the tubes nor the anchor lines depend on the tests or absolute threshold.

Choosing one edge from each of the three perfect matchings gives exactly eight edge triples: the four stars and four triangles of \(K_4\). Denote this fixed family by \(\mathcal J\). The same observation implies the cover
\[
               \text{all labels}\ \subseteq\ \bigcup_{J\in\mathcal J}
                         T_J,\qquad T_J=\bigcap_{f\in J}T_f .         \tag{5}
\]
The actual sphere is essential to the physical margin theorem later; the algebraic tube cover itself is a genuine ambient-distance statement.

## 2. A simultaneous linear net for the near-\(H\)-normal tests with a good pair

Normalize nonconstant affine tests to spatial normal norm one (this cannot decrease their separation margin). Constants have trivial traces. Decompose
\[
                    u=u_H+u_n n_H,\quad u_H\perp n_H,\qquad
                              \theta=\|u_H\|.
\]
Take \(0<\kappa\le1/2\) fixed. An edge is called good for a test when
\[
                              |u_H\cdot d_f|\ge\kappa\theta.         \tag{6}
\]
Consider a fixed edge \(f\), its tube \(T_f\), and all original tests for which it is good and \(\theta\ge h\). We prove a common hitting set with \(O(R)\) total cost on this tube, uniformly in \(D,\theta\) including \(D\ll\theta\ll1\).

On a pointwise layer \(e_i\le E\), use the exact orthogonal coordinates relative to \(L_f\):
\[
               x_i=a_j+t_i d_f+v_i+z_i n_H,\qquad
                          v_i\perp d_f,n_H .
\]
Here \(z_i\) is the global signed residual in (2), since \(a_j\in H\). The physical tube width gives \(\|v_i\|\le C_4\sqrt E h\), while (2) gives \(|z_i|\le C_2E h^2\). The affine score is
\[
       F_i=A_f+b_f t_i+u_H\cdot v_i+u_n z_i,\qquad
                              b_f=u_H\cdot d_f .
\]
By (6) it has a nonzero key slope. Its uncertainty from its line score \(A_f+b_ft\) is at most \(C(\theta\sqrt E h+E h^2)\). Therefore the keys on which the line score alone does not determine the sign lie in a single interval of length at most
\[
                   O_\kappa(\sqrt E h+E h^2/\theta)
                                    =O_\kappa(E h),                 \tag{7}
\]
using \(\theta\ge h\). Outside that interval the true signs are determined by the line score, hence the positive definite region is a prefix or suffix (or empty). It is important that (7) uses the **actual global affine residual** for the potentially order-one normal component \(u_n\), not the weaker square-root tube width for that component.

Tile the \(t\)-keys at fixed width \(\ell=C_\kappa Eh\), where the constant dominates (7), and keep ties together. Every label in one tile is at physical distance at most \(O_\kappa(Eh)\) from all other labels in that tile, since the longitudinal width and both transverse widths have this bound. By main chapter 11's paired-projection spherical diameter theorem, the tile of population \(n'\) has a separated-test strong net of size
\[
                      O((n'/k') [1+\ln(2+E)+\ln(1/\kappa)])         \tag{8}
\]
at any absolute threshold \(k'\). Use a stride in the complete key order at a small fixed fraction of the desired tube-layer threshold, and pay (8) for every occupied tile with that same fractional threshold. Each definite positive run misses the stride only if it has fewer than the stride threshold rows. The uncertain key interval intersects a fixed bounded number of consecutive tiles, so a heavy missed query would necessarily have enough genuine hits in one of these tiles. Its original physical trace is then hit by that tile's net. These are nets on actual labels and all actual test signs, not approximate line signs. The number of tiles does not enter the total cost: sum (8) by tile population.

Partition the tube into dyadic point-error layers \(E_j=2^j\) and allocate its absolute threshold by square-root layer masses times \(1+j+\ln(1/\kappa)\), just as in the previous diameter and wide-tile results. Since the global mean \(\sum p_j 2^j\) is bounded (where masses are relative to the entire stock), the square-root sums are bounded by Cauchy--Schwarz with the geometric reciprocal weights. More explicitly, if global mass of a tube-layer is \(p_{fj}\), the total cost of all tube-layer tasks at global threshold \(k\) divided in these proportions gives \(O(R[1+\ln(1/\kappa)])\); a tube can have larger local mean error but the product of that mean and its fraction is bounded. Equivalently allocate \(k/6\) per tube and use its own local mean, then sum all six costs. Empty or too-small layers have the trivial threshold cases.

Take the union of the six fixed-tube nets. For a query such that **some perfect matching consists of two good edges**, every label is in at least one good tube, by (3); hence every heavy query has at least \(k/6\) hits in a good tube. The union hits all such queries. This condition is equivalent to the bad-edge graph containing no star or triangle of \(\mathcal J\): if each matching contains a bad edge, choose one per matching, and the resulting triple is a bad star or triangle; the converse is immediate. This argument is simultaneously valid for all original queries satisfying the condition. It does not depend on the chosen matching being the same for different queries.

## 3. Removing all geometrically nonparallel intersection parts

Fix an angle threshold \(0<\eta\le1/10\). Call a triple \(J\in\mathcal J\) nonparallel if two of its anchor-line directions have unoriented angle with sine at least \(\eta\); otherwise call it nearly parallel. This definition depends only on the fixed anchors.

A nonparallel intersection tube \(T_J\) has an all-direction linear net, regardless of the good graph. To see this, take two points in the same layer \(e_i\le E\). For their difference \(w\), the distances to the two direction lines through the origin are both at most \(2C_4\sqrt E h\), by subtracting their orthogonal projections to each fixed affine line. If the two unit directions have unoriented angle \(\phi\), write \(w=w_\parallel+w_\perp\) relative to one direction. Then
\[
 \|w_\parallel\|\sin\phi\le \|\operatorname{proj}_{d_g^\perp} w\|
                                                  +\|w_\perp\|.
\]
It follows that \(\|w\|\le C_\eta\sqrt E h\) uniformly over the two points. This estimate holds for skew affine lines as well: we used differences of points, not an assumed actual intersection point of the lines.

Apply the spherical diameter theorem on each such intersection layer and first-moment allocation. For each fixed \(\eta>0\) it has a linear net covering all original queries. Prepay all nonparallel intersection parts (there are at most eight), using fixed shares of the threshold. Together with the six good-tube nets from §2 we have a simultaneous linear net for every query with \(\theta\ge h\) satisfying:
\[
     \text{Every nearly parallel }J\text{ has at least one good edge.} \tag{9}
\]
Indeed any hit label not in a good tube still has one nearby edge from each matching, all of them bad. Their edge triple \(J\) must be nonparallel by (9), so the hit is in one of the universally paid intersection parts. Each qualifying heavy trace thus distributes among at most fourteen permitted parts, and one part meets its fixed assigned threshold. Overlaps do not invalidate this pigeonhole argument; assigning a label to any one eligible part only decreases part counts.

In particular if **every** edge triple is nonparallel for some fixed \(\eta>0\), all labels are covered by the eight all-direction cheap intersection parts from (5), without any directional assumption! This yields the full ten-equation linear endpoint for that anchor-shape class. This criterion differs from lower bounds on normalized triangle areas: arbitrarily small anchor edges are allowed even if the normalized areas vanish, provided the relevant unit directions retain their angles.

## 4. At most two fixed residual axes

The eight star/triangle triples allow a further geometric simplification. Any two distinct triples either share an edge or are complements: their edge sets have size three in a six-edge universe, so disjointness forces complementarity. Each triple has at most one disjoint partner.

If there is at least one nearly parallel triple, choose one \(J_0\). If its complement is nearly parallel, choose that as \(J_1\); otherwise use just \(J_0\). Pick any representative unoriented unit line axis \(v_0\) from \(J_0\) and similarly \(v_1\) from \(J_1\) if it exists. Every other nearly parallel triple shares an edge with \(J_0\). Within a nearly parallel triple, every two unoriented line directions have angle at most \(\arcsin\eta\le2\eta\). Using shared-edge orientations, any edge of a nearly parallel triple is consequently within unoriented angle \(4\eta\) of one of the selected axes. If no nearly parallel triple exists, use no residual axes.

Now fix \(0<\kappa_0\le1/2\), take \(\eta=\kappa_0/20\) and use the good threshold \(\kappa=\kappa_0/2\) in §2. For any tangential unit query direction \(w=u_H/\theta\) such that
\[
                              |w\cdot v_j|\ge\kappa_0
                     \quad\text{for every selected axis},          \tag{10}
\]
all edges of every nearly parallel triple are good, since the norm difference of aligned unit vectors at angle \(\le4\eta\) is at most \(4\eta\). In particular (9) holds. We have shown:

*There exist at most two fixed unoriented axes inside \(H\), determined from the weighted actual anchors and fixed \(\kappa_0\), such that every original separated query with \(\theta\ge h\) satisfying (10) has one simultaneous strong net of size \(O_{C,\kappa_0}(R)\).* If no axes are selected then the full endpoint is linear by §3.

For \(\theta<h\), use the previous arbitrary-axis cone theorem about \(n_H\) with radius \(O(D)\) (since we are in \(D\ge h\)), or the earlier diameter end regime if \(D<h\). This contributes one additional linear net. We may equally include the previously closed larger \(\theta=O(D)\) cone and the uniformly transverse regime. Thus (10) is a genuine improvement in the previously unresolved \(D\ll\theta\ll1\) range, not a restatement of either established directional cone.

## 5. Extremely weak axial projections are also linear

There is a complementary cone around the orthogonal hyperplane to each fixed residual axis, independent of \(\theta\). Fix any one predetermined unit direction \(v\) in ambient space, and consider all **normalized** tests with
\[
                             |u\cdot v|\le K\gamma/D,               \tag{11}
\]
for a fixed \(K\), still with \(D\ge h\). By (1), on the pointwise layer \(e_i\le E\) the axial coordinate \(t_i=v\cdot(x_i-a_1)\) has magnitude at most \(C\sqrt E D\).

Write the exact remaining three orthonormal affine coordinates as \(y_i\in\mathbb R^3\). For sufficiently small \(D\) (with \(K\) fixed), the coefficient \(b=u\cdot v\) has magnitude at most \(1/2\), because \(\gamma/D\le D\). Thus in the complementary three-vector \(u'\) some component satisfies \(|u'_\ell|\ge1/2\) (the bound follows from \(\|u'\|^2=1-b^2\ge3/4\)). The score is \(u'\cdot y_i+b t_i+A\). For the ratio \(r=b/u'_\ell\in[-2K\gamma/D,2K\gamma/D]\), use a grid of spacing \(\gamma/(8C E D)\); it has \(O_K(E)\) variants. Map labels to the three-dimensional shear configurations
\[
                                y_i+r_0 t_i e_\ell .
\]
A grid value \(r_0\) nearest to \(r\) changes all scores on the layer by at most
\[
               |u'_\ell||r-r_0|\, C\sqrt E D\le\gamma/8 .
\]
Hence every actual positive and negative sign is preserved on the layer. The earlier joint three-dimensional halfspace theorem for all finite configurations gives layer net cost \(O_K((n/k')[1+\ln E])\). Allocate thresholds over error layers as usual using the actual first moment. It follows that all tests satisfying (11) have one linear net. For a bounded-away-from-zero \(D\) the earlier fixed-diameter theorem covers the stock anyway. This argument pays for a fixed predetermined axis, not for each query. For the at most two axes selected in §4, add these nets simultaneously with only a fixed factor.

## 6. Exact remaining target and scope

The combined result covers all previously solved directions and a major new tangential-direction subset of the intermediate case. If an unrestricted ten-equation counterexample persists for these fixed anchors, it must evade the finite nonparallel intersection nets and the directional nets. In particular after the all-direction small-\(D\), large-\(D\), rank-deficient, and prior shape regimes, the potentially problematic query directions must satisfy the intermediate angular condition \(D\ll\theta\ll1\), and must have at least one of the at most two selected axes with
\[
                           K\gamma/D < |u\cdot v_j|
                                             < \kappa_0\theta,
\]
for fixed constants of the constructed nets. An actual completely perpendicular projection is not an obstruction; it is in the weak-axial class. In the residual band, one still needs to exploit the remaining quadratic/weighted-anchor structure, rather than treat the stock as independent arbitrary tube slices. No uniform all-direction theorem for arbitrary collapsing four-anchor shapes is claimed.

## 7. Independent exact controls

The standalone rational replay uses two actual eight-site \(S^3\) weighted-anchor banks: one with two extremely close pairs and one longitudinally separated but cubic-scale-nonbounded transverse offsets of size \(D^2\). Their actual maximum-volume weighted anchors are selected by exhaustive rational comparisons. The 140 basis comparisons, 64 exact Cramer bounds, 16 exact weighted reconstructions and 16 actual global signed-slab bounds all pass. For every label all three true ambient paired-line products and their corresponding tube covers are tested (48 each), via exact squared orthogonal distances without taking numerical roots.

For each bank 12 genuine intermediate angular directions are constructed inside its actual anchor three-plane (including true face-normal negative controls), then combined with a component of the exact global normal. There are 49 actual separated affine tests at midpoint offsets, 34 satisfying the good graph criterion and 15 failing it. For all accepted good-graph tests, all 272 actual labels are in at least one good tube. Across both banks 392 original physical margin checks, 1,568 exact line-score decompositions, 840 definite-region original sign checks and 864 uncertain-window same-layer pair-length inequalities pass.

The two banks also exercise the geometric triple classification: the close-pair bank has eight nonparallel triples, with 56 actual intersection diameter comparisons; the rough bank has eight nearly parallel triples and the two selected axes, with 144 exact directional-cover lower comparisons. The at-most-two-axis rule itself is combinatorial and independent of these finite examples. A separate weak-axial family on the same true stocks constructs 12 physical separated tests in orthogonal rational coordinate frames, checking 96 actual original margins and 96 exact sign-preserving three-dimensional shear scores using the rounded tiny axis coefficient. The proof uses orthonormal frames; the rational replay scales its orthogonal basis vectors to bounded norm and applies the corresponding exact coordinate scores.

The all-query conclusions follow from the analytic degree-two residual, diameter and threshold-allocation arguments. The finite controls test the actual geometry and both favorable and unfavorable directional conditions, not the entire net minimization problem.
