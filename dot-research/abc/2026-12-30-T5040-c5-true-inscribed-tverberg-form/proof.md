# The Tverberg normal form can preserve genuine inscribed geometry and ordinary ball traces

This strengthens the four-block normal-form reduction: it is not necessary to leave the class of true sphere points while imposing strong affine general position or the precise direction matroid skeleton. It uses a common positive-definite metric and an exact positive-denominator projective centering transformation.

## Strong genericity inside the sphere

Let the initial sixteen physical sites be lifted by inverse stereographic projection to distinct unit sphere points in \(S^3\), with the original north pole excluded by every strict ordinary-ball cap witness. A hypothetical counterexample supplies one strict cap witness for each five-subset. These finitely many strict inequalities persist in an open neighborhood of the lifted coordinates on the sphere; the excluded pole may remain fixed.

The strong affine genericity rank conditions used in the Tverberg reduction (any at most five labels affinely independent, and the specified four disjoint affine spans either inconsistent if their total supports have fewer than sixteen labels or with a unique common point if they total sixteen) are nonzero-polynomial conditions in unrestricted point coordinates, as proved by constructing flats with rank-four collective normals and generic offsets. Importantly, the relevant polynomial minors are **multi-affine, of degree at most one in each individual label vector**. For the four-span system each label contributes only a single column, whose entries are affine in that label; any matrix minor, even an augmented minor with the constant right-hand side, is affine in each of the label columns separately. The ordinary affine determinant has the same property.

Any nonempty relatively open patch of \(S^3\) affinely spans \(\mathbb R^4\): a proper affine hyperplane intersects the sphere in a lower-dimensional sphere, a tangent singleton, or the empty set, with no sphere interior. A multi-affine polynomial that vanishes on a product of nonempty sphere patches therefore vanishes everywhere in the full ambient Cartesian product, by extending one variable at a time using affine spanning. In particular none of the nonzero relevant minors can vanish identically on any such product patch. Their zero sets are closed and nowhere dense in the sphere product. Since only finitely many conditions are needed, one can choose a perturbation on the sphere, arbitrarily small, in their joint open dense complement. Distinctness, convex position on the sphere, and every strictly witnessing cap score (including exclusion of the fixed pole) persist. If needed, affine general position involving that fixed pole is obtained by the same argument on its variable remaining labels; each such determinant can be nonzero on appropriately chosen sphere points.

This gives the four-way Tverberg partition of the previous reduction with block sizes \((4,4,4,4),(3,4,4,5),(3,3,5,5),(2,4,5,5)\), a unique common point \(c\), and strictly positive barycentric coefficients \(w_j\) in every block, now all in **genuine inscribed geometry**.

## Projective centering preserves the original sphere and the pole witnesses

The Tverberg common point is strictly inside the unit ball: it is a positive convex combination of at least two distinct unit vertices, and strict convexity of the Euclidean norm gives \(\|c\|<1\). Translate by this common point, putting \(y_j=X_j-c\). In the translated coordinates the original sphere is the ellipsoid
\[
 y^T A y+b\cdot y-1=0,
 \qquad A=\frac{I}{1-\|c\|^2},\quad b=\frac{2c}{1-\|c\|^2},
\]
which contains zero strictly in its interior.

Put \(B=A+bb^T/4\succ0\) and define
\[
 z=\frac{y}{D(y)},\qquad D(y)=1-b\cdot y/2.
\]
For every original translated sphere label, including the pole, \(D(y)>0\) and \(z^TBz=1\): the latter follows from \(y^TBy=(1-b\cdot y/2)^2\), and positivity follows from \(b\cdot y=1-y^TAy<1\). This is the exact projective centering already proved for shifted ellipsoids. An affine score \(a\cdot X+q\) first becomes \(a\cdot y+\beta\), \(\beta=a\cdot c+q\), and then, after multiplying by the positive inverse denominator, becomes \((a+\beta b/2)\cdot z+\beta\). Thus every requested strict cap sign is preserved, and the distinguished pole is mapped to a new ellipsoid label with strictly negative score for all those caps.

For each block the original positive dependence is \(\sum_{j\in G_i}w_jy_j=0\). The transformed directions have the positive dependence \(\sum_{j\in G_i}w_jD(y_j)z_j=0\). As all factors are positive, their direction subspaces remain unchanged by this projective radial transformation. Their annihilators still form a direct sum, so choose the same kind of invertible linear coordinate transform \(L\) adapted to the four mutually disjoint zero-coordinate groups. The ellipsoid in the transformed coordinates is \(x^TQx=1\) with the exact common positive-definite metric \(Q=L^{-T}BL^{-1}\). The transformed actual points are \(x_j=Lz_j\), and for each block let
\[
 v_j=w_jD(y_j)x_j .
\]
They lie in their assigned coordinate-zero subspace, form a positive simplex and satisfy \(\sum_{j\in G_i}v_j=0\). They recover the genuine ellipsoid stock exactly at the starting point:
\[
 x_j=\frac{v_j}{\sqrt{v_j^TQv_j}}.
\]
All strict cap scores have transformed affinely through \(L\), and the pole remains an actual point on this same ellipsoid.

## Hall genericity while keeping the true ellipsoid

Perturb the direction columns \(v_j\) in their linear sum-zero, zero-coordinate block parameterization, as in the previous Hall-independence proof. This gives arbitrarily small perturbations whose minimal circuit support skeleton is exactly the one stated in the four-block normal form. Keep the shared \(Q\) **fixed** and put
\[
 x'_j=\frac{v'_j}{\sqrt{{v'_j}^TQv'_j}}.
\]
Every point stays on the same genuine ellipsoid; the normalized points vary continuously near the starting ones. The rays remain nonzero and distinct (a positive duplicate ray is a closed equation avoided near the original distinct ellipsoid points). Positive normalization preserves every linear rank and circuit sign of the perturbed directions. In particular their block relations still contain zero with strictly positive weights \(\sqrt{{v'_j}^TQv'_j}\). Keep the transformed pole fixed, distinct from the slightly perturbed labels. All transformed strict affine cap witness inequalities remain true by continuity for sufficiently small direction changes. The common sphere/quadric image and excluded pole therefore yield all the original actual ordinary ball traces upon applying \(Q^{1/2}\) and stereographic projection from the corresponding pole. One can also retain any initially nonzero affine five-minors by continuity; these were nonzero after imposing strong genericity and remain nonzero under the initial positive-denominator projective map and nonsingular affine change.

Consequently a genuine ordinary-ball counterexample, if one exists, can be reduced *within true inscribed geometry* to one of the four normal forms with its exact generic direction matroid skeleton and a common positive-definite metric. It is not merely an arbitrary affine radial relaxation. This does not assert that every choice of normal-form directions, arbitrary radial reciprocals, or abstract signed-circuit assignments is realizable on a common sphere; it says the true counterexample class is captured by the shared metric restriction \(s_j^2=v_j^TQv_j\).

## Four independent actual witness-preserving controls

The input reproduces the genuine main7 rational sphere stock and its four exact Tverberg partitions. The checker independently reconstructs all 208 original ordinary three-cap score witnesses from the exact signed cofactor ray bank (with the original pole excluded). For each partition it solves the 16-by-16 rational common-point system, verifies all positive coefficients and the interior-center inequality, constructs the rational \(A,b,B,D\) above, and checks all seventeen genuine ellipsoid equations. It computes complementary annihilator bases, the exact rational transform \(L\) and its inverse, and checks positive definiteness of the common rational \(Q\) using its positive leading principal determinants. It checks every block's zero coordinates, sum-zero positive direction relations and squared radial norms exactly.

It tests all 3,536 original cap-witness sign inequalities (208 witnesses times sixteen labels plus pole) after projective centering and the zero-coordinate transform for each of four real partitions. It then performs an actual nonparallel perturbation of one direction in a positive simplex block and the compensating opposite change in another direction of that block, preserving its sum and coordinate zeros, and normalizes using this same exact rational \(Q\). Step size is reduced only until all strict signs and the exact rank-four skeleton signs are verified, with a nonzero change of direction. The checks for normalized perturbed points use exact rational comparisons for the sign of \(a+b\sqrt q\) (compare squared terms when signs are opposite), rather than floating approximations to the square root. Thus the perturbed points are exact algebraic ellipsoid points with genuine strict witnesses; applying the sphere map and the original transformed pole gives actual ordinary balls.

All four profiles match: 28,288 strict transformed-or-perturbed witness comparisons, 7,280 rank-four determinant sign decisions, and the pole retained in every case. The nonzero perturbations require respectively 1, 2, 7 and 8 halvings of their initial rational step sizes. This is a real geometric control of the preservation argument, not a new no-safe-five stock. Free H16 remains open.

Run \(\texttt{python3 verify.py}\) next to \(\texttt{input.json}\), using only the standard library. It independently recomputes the score banks, Tverberg barycentric data, metrics, exact normalized signs and direction skeleton.
