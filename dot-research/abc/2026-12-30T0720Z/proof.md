# C6: a constructive compressed-block binary refinement with independence ratio below one half

This is a positive partial-substitution construction. It does **not** improve the globally established four-dimensional rate (which already has independence fraction tending to zero), but demonstrates that a carefully designed binary near-curve split can force full independence below half its refined vertex count. Unlike c6-binary-lift-unsat, it explicitly controls doubled and empty macro clusters, not merely one-per-cluster transversals.

## 1. Statement

For any fixed integer r>=3, put K=8r. For arbitrarily large integers b divisible by four, there are \(N=2bK\) rational unit-sphere vertices in R^4 obtained by two copies of each of m=bK macro vertices in b widely separated compressed parameter blocks of size K, whose convex hull satisfies
\[
\alpha(Q)\le m-b(r-2)+K.
\]
The hull can be made simplicial. Consequently within this binary substitution architecture the limiting ratio is at most
\[
\frac{1-(r-2)/(8r)}2=\frac7{16}+\frac1{8r},
\]
and choosing r arbitrarily large gives ratios arbitrarily close to 7/16 from above. This is a fixed-factor construction, not a polynomial saving in N.

## 2. The inscribed trigonometric macro curve and local sign limit

Use the rationally parametrizable inscribed curve
\[
u(t)=(\tfrac35\cos t,\tfrac35\sin t,\tfrac45\cos2t,\tfrac45\sin2t).
\]
Its constant squared speed is \(K_0=\|u'(t)\|^2=73/25\). Both u' and \(w_2(t)=u''(t)+K_0u(t)\) are tangent to the unit sphere at u(t), as follows by differentiating \(\|u(t)\|^2=1\).

Choose b distinct block centers on the circle, consisting of rational quarter-turn orbits. For each center t_0, put macro parameters
\[
t_i=t_0+2\arctan(\epsilon i/2),\qquad i=0,\ldots,K-1,
\]
using a common positive rational epsilon sufficiently small that different blocks are disjoint in cyclic order. Their circle coordinates, double-angle coordinates, and tangent vectors are rational. In particular \(t_i=t_0+\epsilon i+O(\epsilon^3)\) for fixed K. The quarter-turn symmetry preserves zero as the equal-weight mean, and the macro vertices have full affine span (the two nontrivial harmonics span their four-coordinate basis on any two generic quarter-turn orbits). Hence zero is strictly inside their macro hull. All macro points are distinct and extreme on the sphere.

At local index i set an integer coefficient \(C_i\) to +10 for residues 0,1,2,3 modulo 8, and −10 for residues 4,5,6,7. Define the tangent splitting direction
\[
v_i(\epsilon)=u'(t_i)-\frac{\epsilon^3 C_i}{6K_0}\,w_2(t_i).
\]
It is nonzero and tangent for sufficiently small epsilon and differs from the curve derivative by O_K(epsilon³). These directions are deterministic, highly correlated across vertices.

Consider any old macro tetrahedral facet formed by two disjoint consecutive-index pairs **within the same block**, with four local indices \(j_1<j_2<j_3<j_4\), \(j_2=j_1+1,j_4=j_3+1\). Its supporting trig polynomial is
\[
F_\epsilon(t)=\prod_{\ell=1}^4 \sin((t-t_{j_\ell})/2)
=h_\epsilon-n_\epsilon\cdot u(t).
\]
It is a periodic real trig polynomial of degree at most two and hence has the displayed affine functional form in the four coordinates. In a circle interval unwrapped about the block, the product is positive except in the two open adjacent gaps between the first/second and third/fourth roots, where it is negative; no macro parameter lies in those two gaps. All four chosen vertices are contacts, other macro vertices strictly above F=0, giving the old strict supporting plane with outward normal n_epsilon. The four vertices are affinely independent because the five functions 1,cos t,sin t,cos2t,sin2t form a degree-two trigonometric system in which a nonzero combination has at most four distinct roots on the circle (multiply by e^{2it} to obtain a polynomial of degree at most four). Thus any five distinct macro vertices are affinely independent, and any four extend to such a set.

Set \(P(x)=\prod_\ell(x-j_\ell)\). At a contacted local index i the derivative estimates are
\[
F_\epsilon'(t_i)=\epsilon^3P'(i)/16+O_K(\epsilon^5),
\qquad
F_\epsilon''(t_i)=O_K(\epsilon^2).
\]
For the first identity only the derivative of the zero factor contributes, and each other factor equals \(\epsilon(i-j_\ell)/2+O_K(\epsilon^3)\); the second follows by differentiating twice, leaving at least two undifferentiated small factors at a contact. The constant trig coefficient h_epsilon tends to 3/8, since the polynomial tends coefficientwise to \(\sin^4((t-t_0)/2)=(3-4\cos(t-t_0)+\cos(2(t-t_0)))/8\).
At a contact, \(n_\epsilon\cdot u=h_\epsilon\), \(n_\epsilon\cdot u'=-F_\epsilon'\), and \(n_\epsilon\cdot w_2=-F_\epsilon''+K_0h_\epsilon\). Consequently
\[
\boxed{\lim_{\epsilon\downarrow0}\epsilon^{-3}n_\epsilon\cdot v_i(\epsilon)
=-\big(P'(i)+C_i\big)/16.}
\]
For all the facets used below the right-hand side is nonzero, so for sufficiently small epsilon the plus/minus sign is exactly the negative sign of \(P'(i)+C_i\). The old support normal's positive scale does not affect any sign. All limits are uniform over the finitely many chosen blocks and relevant facets for each fixed b,K.

After fixing such an epsilon, replace each macro vertex u_i by the two rational symmetric stereographic split points
\[
u_i^\pm(\eta)=
\frac{(1-\eta^2\|v_i\|^2)u_i\pm2\eta v_i}{1+\eta^2\|v_i\|^2},
\]
where eta is a second common sufficiently small positive rational. By the strict facet-lift argument of c6-full-binary-substitution-law (or directly convergence of the normal of its four chosen clone contacts to the old facet normal), each used old tetrahedral facet yields a true strict refined tetrahedron selecting plus at its positive tangent sign, minus at its negative one. The old facet gaps and strict selected-versus-other-clone projections persist for small eta. No generic direction assumption is needed for these particular specified facets.

## 3. Each compressed block must omit at least r−2 macro vertices from an independent subset

Consider one group of eight consecutive local indices i=8j,...,8j+7 in the block. If all these macros are occupied by at least one clone in an independent subset, select any one of their present clones to get a bit sequence on these eight positions. Use + for plus and − for minus.

The first four positions form an old facet (two adjacent pairs), for which at every node \(|P'(i)|\le6\). All four C_i are +10, so all tangent signs are negative; its lifted strict facet is the all-minus tuple. Hence not all these four selected bits can be minus: one is plus. Similarly the last four positions C_i=−10 have the all-plus lifted facet, forcing at least one minus among them. Thus the chosen eight-bit sequence contains a descent \(+,-\) at an adjacent pair inside this group. Its starting index lies between 8j and 8j+6.

Now consider any two disjoint adjacent pairs with starting indices i,j in the same compressed block and \(d=j-i\ge4\). Their four-index polynomial \(P(x)=(x-i)(x-i-1)(x-j)(x-j-1)\) has derivatives at these roots, in order,
\[
-d(d+1),\quad d(d-1),\quad -d(d-1),\quad d(d+1).
\]
All absolute values are at least 12, so adding any \(C_\ell\in\{-10,10\}\) does not change signs. Their lifted facet is therefore exactly the tuple \(+,-,+,-\). Two selected descent pairs of starting-index distance at least four would give this forbidden facet.

If two eight-groups whose indices differ by at least two were both fully occupied, their internal descents would have starting-index distance at least 16−6=10, contradiction. The fully occupied group indices therefore have diameter at most one, so there are at most two fully occupied groups. Each other group has at least one empty macro vertex, and the groups are disjoint. We conclude that every independent subset omits at least r−2 macro clusters per compressed block. This holds even if some occupied macros have both clones in the independent subset: we took an arbitrary one-copy subchoice only to exhibit a forbidden four-set. An independent subset cannot contain a forbidden set exhibited by a subchoice.

## 4. All doubled macro pairs across different blocks are forbidden

We next prove that for epsilon sufficiently small every pair of macro vertices in distinct compressed blocks yields a strict 2+2 refined facet. This requires an actual geometric stability argument because their perturbation directions are not exactly the tangent of the trigonometric curve.

For two macro parameters a,t_b (denote the latter by b') in distinct blocks, their bitangent supporting function for the original curve is
\[
G(t)=(1-\cos(t-a))(1-\cos(t-b')).
\]
It is nonnegative, degree at most two in trig functions, with exactly two distinct double zeros. Write \(G=h-n_0\cdot u(t)\). Thus the normal supports both macro vertices strictly against all other curve points and is perpendicular to their exact curve derivative vectors. Normalize n_0 to unit length, a harmless positive scale. The three vectors \(u(a)-u(b'),u'(a),u'(b')\) have rank three: if not, there would be two independent affine-linear functions of the curve vanishing with multiplicity at least two at both distinct parameters, impossible since multiplication by e^{2it} turns each into a degree-four polynomial with those two double roots and therefore all proportional. This argument applies at the two distinct block centers as well as nearby macro parameters. By continuity and finiteness of block-center pairs, their smallest nonzero singular value is bounded below by a positive constant depending on the fixed centers for all small epsilon.

Replace the two curve derivative vectors by \(v_a(\epsilon),v_{b'}(\epsilon)\) above, each differing by O(epsilon³). Retain the chord difference. The one-dimensional orthogonal line of these three rank-three vectors has a unit normal n_tilde oriented near n_0, and
\[
\|n_\mathrm{tilde}-n_0\|=O(\epsilon^3).
\]
For a direct justification project the new unit normal onto the old three-dimensional row span, using the lower singular value bound on its row basis; its three residual dot products are O(epsilon³), so that projection is O(epsilon³), and its orientation chooses the close unit normal rather than its negative. This error estimate is uniform over all cross-block pairs for fixed centers and K.

The normal n_tilde ties the two macro vertices because it remains orthogonal to their chord. We show it supports that old edge strictly against every other macro vertex. A macro vertex in a third block has at epsilon→0 a strictly positive bitangent gap from n_0, since the finite block centers are distinct; this gap persists. A vertex in an endpoint block other than its selected endpoint, say w=u(t_j) in the block of a, has \(|t_j-a|=\Theta_K(\epsilon)\) and its angular distance from b' stays bounded away from zero mod 2π. Thus its n_0 gap is \(\Theta(\epsilon^2)\) by the product formula for G (normalization scale is bounded away from zero/infinity as the center pair is fixed). Its gap perturbation is
\[
|(n_\mathrm{tilde}-n_0)\cdot(u(a)-w)|
=O(\epsilon^3)\,O(\epsilon)=O(\epsilon^4),
\]
so the positive quadratic gap persists. The other endpoint block is identical, using that both normals tie the two chosen macros, so reference to u(b') is valid. Hence n_tilde has both chosen macro vertices as its only maximizers. It lies in the relative interior of their old edge cone and is perpendicular to both selected tangent directions.

After fixing epsilon, the 2+2 sufficiency mechanism of c6-random-binary-split-angle-law applies directly (no random assumption): the affine span of the four actual clone points has normal converging to n_tilde as eta tends to zero, because the chord and two tangent directions have rank three. Strict macro gaps persist against every other clone. For all sufficiently small common eta these four labels thus form a true strict tetrahedral facet. This works simultaneously for the finitely many cross-block pairs.

## 5. Count independence and ensure rational simplicial final geometry

Let S be any subset containing no full refined facet. Let E be the number of empty macro clusters and D the number represented by both copies. Since there are m=bK macros each of size two, \(|S|=m-E+D\).

Section 3 implies E>=b(r−2). Section 4 implies that all doubled macros must belong to at most one compressed block: any two doubled macros in different blocks would contribute their strict 2+2 facet entirely to S. Hence D<=K. Combining,
\[
|S|\le m-b(r-2)+K,
\]
as claimed. All required facets are actual strict four-point supporting faces by the two-scale construction, not merely designated in a limiting combinatorial model.

All macro positions and tangent vectors above are rational when the two scale parameters epsilon and eta are rational. The scale arguments assert open sufficiently small intervals, so rational choices exist. If the remaining refinement facets have accidental degeneracies, take an additional sufficiently small perturbation of the points on the rational unit sphere to general position, preserving every one of these finitely many strict specified support facets by their nonzero determinant margins. Density of rational sphere coordinates and avoidance of finitely many affine-dependence equations allow it. Thus a simplicial final inscribed four-polytope has the same bound. We do not claim uniform constants or logarithmic bit heights for the perturbation scales as b grows.

For fixed r, letting the number b of blocks tend to infinity gives the stated ratio; then taking r large makes it as close as desired to 7/16. One may use b multiples of four by the choice of symmetric centers.

## 6. Scope and next issue

This is a positive finite-factor binary substitution mechanism with a genuine global alpha bound, unlike the random one-copy UNSAT witness alone. It does not establish that the same compressed-block structure is preserved by repeated binary substitution, a polynomial improvement in the general dimension-four conjecture, or a rate better than known non-substitution constructions. Obtaining repeated multiplicative shrinkage would require a new geometric mechanism beyond this single macro-curve split.

The replay verifies the local sign gadget algebraically, checks the ordinary descent counting condition, and instantiates rational sphere geometry at both scales on several finite block banks. It verifies every specified within-block lift and every cross-block 2+2 tetrahedron via literal affine-support determinants, without relying on limiting floating-point comparisons.

