# General quadratic-subspace dense projective normal form and the exact continuous-lift algebraic criterion

This extends the finite trace orientation/double-order-web results 147–148/151/153 from the diagonal family to an arbitrary real quadratic subspace W containing a positive definite form. The finite ambient dimension was proved independently in 154. The conclusion about all quadratic identities is a graded relation-space description, **not** the diagonal pencil classification (arbitrary W may have degree-three and degree-four syzygies).

## 1. Statements

Let m≥2, let W⊂Sym_m(R) have dimension k and contain a positive definite matrix, and let U⊂R^m be connected open. As in 154 whiten one such matrix to I, and choose a trace-zero complement basis \(Q_2,\ldots,Q_k\); put \(Q_1(x)=|x|^2\). Every genuine source ellipsoid power has uniquely normalized positive I coefficient one, as in (2) of 154. Write the homogeneous source feature vector
\[
                \phi_W(x)=(1,x_1,\ldots,x_m,Q_1(x),\ldots,Q_k(x))
\]
of dimension \(L=m+k+1\), and the actual physical ball feature vector \(G(x)=(1,X(x),|X(x)|^2)\) in minimal target dimension \(d=m+k-1\), also of dimension L.

**Dense/projective theorem.** For any locally dense sequence of finite original stocks P_n in U, with distinct actual sites \(X_n:P_n\to\mathbb R^d\) exactly representing every compact genuine W-ellipsoid trace by actual ordinary balls, there are invertible real homogeneous matrices N_n giving dehomogeneous \(N_nG_n\to\phi_W\) locally uniformly on **all original actual labels**, with the physical homogeneous first coordinate strictly positive on each compact's labels for all sufficiently large n. No global genericity or metric convergence assumption. Moreover the quantitative linear-mesh recovery of 153 §1 holds here too: for each compact K choose a fixed enlarged compact K'⊂U and constants C,h₀ such that a finite covering mesh h<h₀ on K' gives one such positive-denominator N with dehomogeneous error ≤C h on all original labels of K. This is geometric local recovery, not a uniform numerical bit bound.

**Continuous exact-lift criterion.** A continuous map \(X:U\to\mathbb R^d\) faithfully representing the entire compact genuine W-ellipsoid family by actual ordinary balls (pointwise traces on all U) exists **if and only if** there is an invertible real homogeneous matrix M with all three properties:
1. Its first coordinate \(d(x)=(M\phi_W(x))_0\) is positive on U.
2. \(Q(M\phi_W(x))=0\) identically, where \(Q(z)=z_0z_{L-1}-\sum_{i=1}^{L-2}z_i^2\) is the physical Lorentz form (one positive direction, L−1 negative).
3. With \(\nu=M^{-1}e_\infty\), where \(e_\infty\) is the physical last-coordinate basis (quadratic norm feature), every genuine compact ellipsoid coefficient row q (negative inside, positive outside) satisfies \(q\nu>0\).

Every such continuous exact lift is given by the physical spatial coordinates of \(M\phi_W/d\); M is unique up to positive scalar for a fixed such X. For this criterion the quadratic form relation and its signature, and the oriented positive dual condition 3, are essential; a source feature variety being projectively contained in some indefinite quadric alone does not suffice.

## 2. Boundary independence and exact physical orientation in arbitrary W

Let \(B=(1,x,Q_2,\ldots,Q_k)\), dimension L−1, and \(A=(B,Q_1)\), a source coordinate permutation. Section 3 of 154 proved B has full rank L−1 on any relatively open piece of the boundary of a genuine W ellipsoid. The essential reason is that any quadratic polynomial vanishing on an open ellipsoid boundary patch becomes, after arbitrary affine transformation of that ellipsoid to the unit sphere, a constant multiple of its power; if the polynomial belongs to B its I coefficient is zero while the normalized ellipsoid's is one, so the multiple must be zero. This argument does not assume W commutes or is diagonalizable together. It uses m≥2 for the connected real analytic boundary.

Choose L−1 source labels I with independent B evaluations whose normalized fitted ellipsoid is genuine and compact in U (admissible). For an extra source label j strictly off that fitted boundary, restrict the original exact trace correspondence to these L labels. Vary the L−1 free normalized coefficients to assign all small strict ± patterns on I while preserving the strict sign at j, as in154. Actual balls realize those finite patterns; strictify finite memberships by slight radius shrink/enlargement. Their normalized positive squared-coefficient physical power has d+1=L−1 free affine coefficients. The images of those coefficient choices in the L−1 boundary evaluations attain every strict orthant, hence their convex hull contains zero in its interior. Therefore the actual boundary affine evaluation map has full rank L−1, the physical \((1,X)_I\) rows independent. Take the convex combination giving boundary evaluations zero, keeping the strict off sign at j. It gives a genuine positive-radius actual sphere (contains distinct actual boundary sites), unique by the full affine matrix. This reconstruction depends only on strict membership on that particular finite L-label restriction; no claim is made about other extra boundary labels of the full original stock.

Consequently the intrinsic orientation
\[
                  e(I)=\operatorname{sgn}
                    (\det[(1,X)]_I/\det[B]_I)
\]
equals the physical/source full L-row determinant ratio sign on I plus a strict extra j: subtract the actual sphere/normalized source ellipsoid affine/B terms from the last feature columns and expand by the strict extra evaluation. For two admissible sets sharing L−2 labels with nonzero determinant of their L-label union, both extra labels are strict and e agrees. This is precisely the dimension-free finite reconstruction/orientation mechanism 137–138/151; it uses ordinary interior spheres with the normalized positive squared coefficient.

## 3. The general W double-order web has all the required role and gradient conditions

Choose L+2 distinct angular baseline points on a small compact allowed sphere (I∈W) such that every L−1 B rows are independent. Boundary full span on every open angular patch from §2 permits successive avoidance of the finitely many proper spans of previously selected ≤L−2 rows. Take disjoint role neighborhoods so any L−1 points from distinct roles fit a genuine compact ellipsoid with independent B evaluations, by interpolation stability and openness of the positive-definite coefficient condition. Shrink sufficiently; the number of role subsets is finite.

Choose ideal anchors in the first L+1 roles with every L A rows independent. Since the homogeneous linear/quadratic source coordinate polynomials are independent on every open source set, every such determinant polynomial on the product neighborhoods is nonzero, so a finite generic perturbation chooses all of them nonzero. Choose actual anchors near those references. The first L source/physical feature matrices are invertible by §2, the extra anchor coordinates have all matching nonzero signs by common e on anchor quads, and the positive projective frame formula of 147/151 with L basis rays and the (L+1)-st extra ray applies.

In the last role choose a smaller probe patch avoiding all ideal L−1-anchor hyperplanes (each a proper polynomial zero condition) and the ratio/gradient degeneracies below; this avoidance persists for actual anchors converging to the ideal ones. An arbitrary actual probe and L−2 anchors form an admissible set whose orientation equals that of the pure anchor sets, by using any remaining strict fourth/general extra anchor and the L-label restriction from §2. All four/general anchor-probe coordinate signs and comparisons to the extra anchor are likewise strict in this patch. Thus the 148 original-label non-generic refinement transports: for any two original probes with a required strict scalar ratio comparison take only their corresponding strict L-label subset.

Let \(u=\mathsf A^{-1}A(x)\) be source basis coordinates and \(\alpha\) the extra source anchor coordinates. For i=1,…,L−1 consider signed ratios \(r_i=(u_i/u_L)/(\alpha_i/\alpha_L)\), log functions \(s_i=\log|r_i|\) on their nonzero-sign patches. No s_i is locally constant on an open source set, as that would make the two distinct independent basis-row polynomials \(u_i,u_L\) proportional there. These analytic source functions therefore have nonzero gradients on a common dense open subset of the patch (avoid their finitely many critical sets). Also the combined ratio/log map has rank m: the source feature map with leading coordinate one contains all original x coordinates, so is a projective immersion; invertible homogeneous basis change, dehomogenization by a nonzero coordinate, fixed nonzero coordinate signs and componentwise log are local invertible coordinate operations. Since m≥2, choose an independent gradient pair; every remaining nonzero gradient is independent with at least one of that pair. Thus finitely many independent coordinate pairs cover **all** log-ratio coordinates. This works for every W under the stated assumptions, including k=1; it does not assume some special noncommuting rank or diagonalization of W. Avoid r_i=1 as well, a proper polynomial condition because the corresponding basis linear forms are independent and extra ratios nonzero.

For actual source and normalized target coordinates the first double-order web is exactly as in 151: take the complementary L−2 basis anchors and two probes, the nonzero L-feature determinant reduces to the signed two-coordinate cross product. Matching coordinate signs from the positive frame give exact preservation of all strict separate log-ratio orders and their pairwise differences. For the second web take the extra anchor plus L−3 dedicated basis anchors outside the three compared indices, and the two probes. Its L-feature determinant reduces to \((1,1,1),(r_i(p),r_j(p),1),(r_i(q),r_j(q),1)\); the corresponding target determinant agrees in sign after the positive frame. Differences from one have individually matching nonzero signs by strict comparison with the extra anchor. Thus the same componentwise-transform web \(g_\sigma(s)=\log|\sigma e^s-1|\) of 147 holds for the chosen independent ratio pair, with both separate orders and difference orders. Every fitted set here uses distinct roles; the probe patch is separate from the extra-anchor role. All required comparisons with strict source differences reduce to actual L-label exact sphere restrictions of §2. If a source ratio comparison ties, we impose no equality. The 148 strict-order sandwich handles any resulting heterogeneous target tied values.

The ideal ratio-pair map has rank two on a smaller source neighborhood by construction. Its local image contains an open rectangle (fix the other m−2 coordinates in a local submersion chart). Actual reference convergence gives smooth convergence of the source ratio functions and local source density gives dense coordinate samples in each such rectangle. Both order webs thus satisfy the exact scalar assumptions of 147, independent of the structure of W. The fully proved monotone increment/no-jump and scalar double-web rigidity supplies uniform identity convergence of all target log ratios on smaller pair rectangles; the 148 tie refinement remains valid. Consequently the positive frame inverse dehomogenizes to A(x), hence φ_W, on a nonempty probe patch.

A prototype configuration can be scaled uniformly and translated to any source point in U: every homogeneous quadratic Q_j transforms under translation by adding a linear polynomial and constant, and under common positive scaling by the common scale squared. Thus the same feature span acts by an invertible homogeneous change, preserving source basis ratios, their gradient-rank conditions and valid compact ellipsoid fits. This gives local recovery around every point. Overlap L+1 generic actual approximations to a fixed homogeneous frame then imply relative projectivity of the two local normalizers tends to identity, exactly as in147/151. The scalar relative orientation is positive because both dehomogeneous denominators are positive at a common actual source label (their positivity follows from matching v_L/u_L signs and the recovered first coordinate, as in148). Finite overlapping path chains and compact covers propagate one base transform globally. This proves the arbitrary-W dense projective normal form on all original labels under exact correspondence.

For quantitative recovery with source mesh h on a suitable compact K', all needed anchors and pair-coordinate submersion slices can be chosen in that compact as in153. The source functions (log of fixed basis-coordinate polynomial ratios away from degeneracies) vary O(h) with the actual anchor approximations, have uniformly bounded derivatives on those small subpatches, and the pair-coordinate samples have mesh O(h). The actual first and second strict-order web inequalities are exact. The dimension-free linear-mesh scalar proof of 153 therefore gives O(h) local log-ratio and dehomogeneous feature recovery. Finite overlap frame perturbation chains give O_K(h) globally over K, with positive denominator. This proves the stated quantitative extension. Unlike the diagonal case, one must not claim an automatic Lorentz condition blowup merely from k: the arbitrary-W relation space may contain nonsingular Lorentz forms, as the norm-composition construction below shows.

## 4. Quadratic relation space: canonical terms plus cubic and quartic syzygies

Let V=R^m. The homogeneous quadratic forms on the L-dimensional feature variables may be graded by the ordinary polynomial degree after substituting \(\phi_W=(1,x,Q_j)\). Their zero-polynomial kernel decomposes by degree, since distinct polynomial-degree homogeneous pieces cannot cancel. The degree-zero and degree-one products have no relations. In degree two there are the full ordinary \(x_i x_j\) products and \(z_0 z_{Q_j}\). The Q_j are their prescribed independent linear combinations, yielding exactly k canonical relations
\[
                            z_0 z_{Q}-Q(z_x),\qquad Q\in W .
\]
In degree three the only products are original-linear × quadratic feature coordinates, so their relations are precisely the kernel of the multiplication map
\[
                           V^*\otimes W \longrightarrow
                                       \operatorname{Sym}^3 V^* .
\]
In degree four the only products are two quadratic feature coordinates, giving the kernel of
\[
                              \operatorname{Sym}^2 W\longrightarrow
                                       \operatorname{Sym}^4 V^* .
\]
Consequently the full homogeneous quadratic relation space is the direct sum, under these degree blocks, of the canonical W relations and the two indicated cubic/quartic multiplication syzygy spaces. This is exact for any W basis and exhibits why the diagonal family's simple nonnegative pencil cannot just be assumed for arbitrary W. Mixed \(x_iQ_j\) and \(Q_iQ_j\) syzygies can be numerous, and may contribute to a nonsingular Lorentz form. Classifying which combinations have the physical admissible Lorentz inertia is a further genuinely W-dependent problem.

## 5. Proof of the exact continuous minimal-lift criterion

### Necessity

Assume such a continuous exact pointwise lift X on U exists. It is injective: small genuine compact source ellipsoids from the I sphere family separate any two distinct source points; identical actual target sites could not be separated by any actual ball.

The physical feature G=(1,X,|X|²) spans all L dimensions on every nonempty open subpatch. To see it choose one open subdomain V minimizing this span dimension r; then every nonempty open subpatch of V spans the same physical value space. If r≤L−1, pick small boundary-role neighborhoods of one genuine compact source ellipsoid within V with L−1 independent B roles, such that any small source perturbation still fits a genuine ellipsoid in V. In r of these neighborhoods choose r actual source positions whose G rows are independent spanning that minimum value space; local full-minimum span allows successive choices. Fill the remaining roles arbitrarily, fit their genuine ellipsoid, and take its actual sphere witness on the entire chart. By exact source membership and continuity, the actual sphere power vanishes at every source boundary point (approach both genuine sides), hence at those r physical rows, annihilating the whole G span of V. But then its power is identically zero on V, giving either empty ball preimage there (open) or the whole V (closed), whereas the fitted genuine ellipsoid has both nonempty interior and exterior portions within V. Contradiction. Thus r=L.

Restrict this fixed continuous map to locally dense finite stocks and use the dense projective theorem above. Normalize the inverse matrices \(M_n=N_n^{-1}\) to norm one by positive scalar and take a convergent matrix subsequence \(M_n\to M\ne0\). On actual labels we have the exact equality
\[
                       M_n\phi_n=d_n G,\qquad
        \phi_n=\frac{N_nG}{(N_nG)_0}\to\phi_W,\qquad
                       d_n=(M_n\phi_n)_0>0
\]
locally uniformly. Using density and local continuity of G gives
\[
                          M\phi_W(x)=d(x)G(x),\quad
                          d(x)=(M\phi_W(x))_0\ge0
\]
at every source point, even possible denominator zeros. If d were identically zero on some open subpatch then Mφ_W would vanish there, contradicting independent source monomials and M nonzero. Thus d has nonempty open nonzero set. On that set G values lie in im M; their full local span L shown above forces M invertible. Then \(M\phi_W\) never vanishes, so d>0 everywhere on U. The chart is exactly its physical dehomogeneous coordinate map, and its Lorentz identity \(Q(M\phi_W)=0\) follows from G null.

For any prescribed genuine compact source ellipsoid q_E, let w be its actual normalized sphere witness coefficient row (last physical square coefficient one). On U \(w M\phi_W=d\,wG\) has the actual source membership signs, and continuity gives zero on the entire source boundary. The source boundary feature span is L−1 by §2/154. Thus \(wM\) is a scalar multiple of the unique source q_E row, with strictly positive scalar by the correct interior/exterior orientation (d>0). Write \(wM=\alpha q_E,\alpha>0\). Since w's last coefficient is +1,
\[
                          1=w e_\infty=\alpha q_E M^{-1}e_\infty .
\]
Therefore \(q_E\nu>0\), establishing criterion condition 3 for every genuine compact E.

### Sufficiency

Given an invertible M with those three properties, divide \(M\phi_W\) by its positive first coordinate. Its physical spatial coordinates define a continuous X, with actual norm-square last coordinate by the Lorentz null identity. It is injective because M invertible and \(\phi_W\) leading coordinate one and original x coordinates present. For each genuine compact source ellipsoid E let \(a=q_E M^{-1}e_\infty>0\). Then \(w=q_E M^{-1}/a\) has physical squared coefficient exactly +1, and its actual power at X(x) is \(q_E(x)/(a d(x))\), with exactly the source signs including boundary. This is a true ordinary sphere with positive radius², since a source interior point has strictly negative power. Thus the entire source family is represented exactly on all U. This proves the criterion.

Finally if two invertible projective matrices M and M' give the same chart, \(M^{-1}M'\) fixes every source \(\phi_W(x)\) ray on an open set. Choose L+1 source rays forming a homogeneous projective frame (any L independent and extra all basis coordinates nonzero), possible by independent source monomials and generic finite selection. The only projectivity fixing all these rays is scalar (diagonal on the first L basis rays, extra fixes all diagonal ratios). Hence matrices differ by scalar, positive because both denominators positive. This also makes the quadratic rank of the full chart's denominator an intrinsic property up to source coordinate changes and positive scale.

## 6. The strict full-space dual cone

For later use note a particularly simple specialization of condition 3 when U=R^m. Write a dual column as \(\nu=(\nu_0,\nu_x,\nu_W)\), with \(\nu_W\) a linear functional on W in the chosen quadratic coefficient coordinates. For every A∈W positive definite, h∈R^m and r²>0, the genuine ellipsoid power
\((x-h)^\mathsf T A(x-h)-r^2\) is admissible. The dual condition reads
\[
             \nu_W(A)-2(Ah)\cdot\nu_x+(h^\mathsf TAh-r^2)\nu_0>0.
\]
Allow arbitrary r² with fixed h to get \(\nu_0\le0\); allow unbounded h with fixed r² and A>0 to exclude a strictly negative \(\nu_0\). Thus \(\nu_0=0\). Since h arbitrary and A invertible, the remaining linear term forces \(\nu_x=0\). The condition is precisely
\[
                        \nu_0=0,\qquad \nu_x=0,\qquad
                       \nu_W(A)>0\quad\text{for all }A\succ0\text{ in W}.
\]
Conversely this obviously meets the strict dual condition for every such ellipsoid. This calculation is full-space specific; on bounded or punctured U the set of admissible centers/radii may be narrower.

The analogous full-space **weak** cone with ≥0 also forces \(\nu_0=\nu_x=0\), and any nonzero \(\nu\) in it is strictly positive on the open positive-definite cone of W. Indeed if a nonzero linear functional nonnegative on that cone vanished at one interior positive-definite A, vary A by small positive and negative multiples of every W direction while remaining positive definite, forcing the functional zero. This full-space cone observation will constrain possible Lorentz denominators in the norm-composition classification.

## 7. Scope and controls

The arbitrary-W role theorem uses exactly the established finite orientation and scalar double-web machinery, with its required full boundary rank, frame genericity, independent ratio gradients, strict-tie handling and orientation checked above. It is not a claim that each arbitrary W has an exact continuous minimal-dimensional lift: the Lorentz relation and strict dual cone criterion may fail. The arbitrary-W asymptotic compactification classification has not been reduced to the diagonal pencil; its cubic/quartic syzygies are genuine additional structure. No uniform coordinate-bit or unrestricted strong-net optimal profile claim follows.

Native controls use an intermediate noncommuting W in m=3 and a complex-block W in m=4, with actual genuine mixed-quadratic boundary ellipsoids and strict ordinary physical spheres, positive L+1 frames, both exact ratio webs, and exact polynomial degree-three/four relation-kernel dimensions. Separate controls in the norm-composition packet verify true full-space constant-rank Lorentz lifts and positive duals in complex/quaternion examples.