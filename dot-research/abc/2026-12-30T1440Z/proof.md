# Five-center mixed physical divided differences: one tangential and one nontangential collision direction

This fills the mixed-scale hole in the preceding two-tangential-Hermite result. A true physical normal component in one of the two extra-anchor divided differences cannot be ignored in the feature matrix. Instead the affine multiplier of an original \(zL(y)\) row provides exactly the freedom needed to satisfy this additional derivative while retaining control of the pure reference geometry. If both extra directions attach to the same center, a particularly simple mixed product gives a nondegenerate saddle on the remaining physical two-plane.

## 1. Hypotheses and conclusion

Use the genuine seven-equation weighted actual-anchor reconstruction on \(S^3\), \(h=\sqrt\gamma\), bounded first mean of \(e_i\ge1\), physical error \(O(e_i h^3)\), and seven actual anchors. Along a sequence \(h\to0\), the affine reference planes \(n\cdot x=c\) may vary with sphere radius \(\rho=\sqrt{1-c^2}\ge\rho_0>0\) and all actual anchor heights \(z=n\cdot x-c\) bounded by \(O(h)\). Identify their direction frames orthogonally and pass to a fixed limiting offset and five fixed distinct representative directions \(p_0,\ldots,p_4\in S^2\), no four coplanar.

Each other actual anchor tends in projected direction to one of these centers, making either two pairs or a triple. Normalize its actual physical coordinate differences from its own representative by a positive physical scale tending to zero, so each difference limit is a nonzero vector tangent to the reference physical sphere. In ordinary local direction and height coordinates, suppose one extra limit is a nonzero *purely tangential* direction \((\xi,0)\) at a center called \(p_t\), and the other is a direction \((\eta,b)\) with \(b\ne0\) at a center called \(p_m\), possibly the same center. For example, one projected pair distance may be much larger than \(h\), the other's angular and height differences may both be comparable to \(h\). This includes a triple with two independent limiting full directions spanning a two-plane not contained in the angular plane: if neither direction is purely angular, take an invertible constant real row combination of their two normalized derivative conditions to obtain one angular nonzero direction and one direction with nonzero true height component.

The precise feature-coordinate limit is as follows. At a reference direction \(p\) and offset limit \(c\),
\[
         y=\operatorname{proj}_{n^\perp}x/\rho,\qquad
                         y(z)=R_c(z)p(z)/\rho,\quad
                         R_c(z)=\sqrt{1-(c+z)^2}.
\]
A limiting difference vector with angular component \(\eta\in T_pS^2\) and height component \(b\) has normalized feature-coordinate difference
\[
                \Delta y\longrightarrow \eta+k b p,\qquad
                           \Delta z\longrightarrow b,\qquad
                           k=-c/\rho^2.                        \tag{1}
\]
This follows directly from the actual radial relation, so the limiting divided-difference assumption may equivalently be formulated in the original physical feature coordinates. Absolute representative movements towards their limits need not obey any prescribed rate.

**Theorem.** Under these fixed nondegenerate limiting shape conditions a common \(O(R)\) all-direction margin-separated strong net exists along the sequence, with constants depending on the limit shape/normal direction and fixed moment bounds, not the collapsing rates. The near-zero normal component degeneration \(b\to0\) is not claimed to have uniform constants; the preceding two-tangential theorem covers its own distinct nondegenerate limiting patterns.

## 2. Three-dimensional pure kernel and exact actual mixed interpolation

Let \(\mathcal K\) be the pure degree-two sphere-restriction space vanishing at the five representative limit directions and with specified tangent derivative zero along \(\xi\) at \(p_t\). The five values have rank five, and their pure kernel has full two-dimensional tangent gradient image at each center, by adding a generic sixth center and using the six-node ten-product transverse theorem. Thus the tangent derivative condition adds rank one, \(\dim\mathcal K=3\) in the nine-dimensional pure restriction space.

For any fixed \(P\in\mathcal K\), choose a bounded affine function \(L(y)\) satisfying the single condition at the mixed center
\[
                    L(p_m)=-\frac{DP(p_m)[\eta+kb p_m]}{b}.    \tag{2}
\]
Then the true physical degree-two row \(P(y)+z L(y)\) vanishes at all five limiting centers, its derivative at the tangential extra direction is zero, and by (1), (2) its derivative at the mixed extra direction is zero. The extra height term supplies the required mixed derivative freedom without changing the pure reference restriction.

Replace each actual extra anchor evaluation by its actual evaluation difference from its representative divided by that direction's physical scale. This is a literal invertible transformation of the seven actual row equations. Polynomial derivative integration and the normalized physical difference hypotheses show that the transformed low-degree feature evaluation matrix converges to the five point values, one pure tangent derivative and the second genuinely mixed derivative (after any fixed derivative-row combination specified above). For its rank, select six pure columns with independent evaluations under the five values and first derivative. Add the physical \(z\) column: it is zero under the previous six conditions and has last derivative \(b\ne0\). The resulting seven-column matrix is invertible at the limit and remains uniformly invertible on the actual transformed evaluations.

For each bounded reference row \(P+zL\) satisfying the seven limit constraints, the actual transformed values tend to zero. Correct its coefficients on these six selected pure columns and the original physical \(z\) column by \(o(1)\) to annul all seven **actual anchor values exactly**. The corrected row is a bounded-coefficient genuine quadratic restriction in the physical coordinates. Its original stock residual is accordingly
\[
                          |P_h(y_i)+z_iL_h(y_i)|\le C e_i h^3.   \tag{3}
\]
No reciprocal collapsing distances survive in its physical coefficients. The divided differences were used only to transform equality constraints on the seven anchors.

## 3. Finite real common roots of the three pure rows, with at least one tangent derivative

We need a description of the common real zero set of \(\mathcal K\), despite its dimension three rather than two.

As in the preceding Segre sphere proof, the bihomogeneous gcd of all three independent real degree-\((2,2)\) rows is conjugate-swap invariant, so has equal bidegrees. Bidegree \((2,2)\) is impossible by independence. If it were \((1,1)\), it would be one real hyperplane factor \(L_0\); the three residual independent bilinear forms would be three independent real projective hyperplanes. Their common projective intersection contains at most one point. The common factor plane contains at most three of the five representative centers by no-four-coplanarity, and the residual intersection provides at most one additional center. This cannot account for all five. Hence the full kernel's gcd is trivial.

Choose a real nonzero \(P\in\mathcal K\). It has finitely many complex irreducible factors on the Segre quadric. For each such factor the subspace of real rows in \(\mathcal K\) divisible by it is proper, since the full kernel has trivial gcd; the finite union of these proper subspaces does not cover the real three-dimensional vector space. Choose another real row outside this union. This pair has no common factor, so its nonzero homogeneous degree-eight resultant has at most eight distinct real common roots. Thus the common real zero set \(Z\) of all three pure rows is finite, contained among those roots and containing the five prescribed centers.

At each root in \(Z\) the full kernel has tangent derivative rank at least one. At \(p_t\) this follows immediately from the full tangent gradient image of the five-value kernel and the one linear derivative condition: its remaining tangent image is exactly the one-dimensional annihilator of \(\xi\). At any different point \(r\in Z\), if all three gradients vanished, the just chosen coprime pair would consume at least four resultant multiplicities there. It consumes at least two at \(p_t\) because both rows annihilate \(\xi\). Together with the other prescribed centers this uses at least \(4+2+3=9\) degrees if \(r\) is one of the other four centers (still more if it is an extra root), contradiction. The resultant multiplicity lower bounds are exactly those proved via analytic elimination for rank one and \(v=ut\) substitution for rank zero in the preceding theorem.

An additional fact: at **each representative center other than \(p_t\)** the tangent derivative image of \(\mathcal K\) is actually two-dimensional. For such a center \(p\), take a product of two affine plane equations each through \(p_t\) and a disjoint pair of the four other centers. Both factors vanish at \(p_t\), so their product is in \(\mathcal K\) regardless of \(\xi\). Choose the first factor to contain \(p\) and another center and the second to contain the remaining two; the second plane avoids \(p\) by no-four-coplanarity. For two different choices of the first factor's partner, their tangent normals at \(p\) are nonparallel: in the stereographic planar coordinates at \(p\) described in the six-center proof they correspond to two lines through the coordinate of \(p_t\) and different other coordinates, which cannot coincide because three such coordinates collinear would give four original centers coplanar. Hence the resulting two product derivatives at \(p\) are independent.

## 4. Global localization and regularization off the shared triple center

For each of a basis of three pure rows choose an extension by (2), then actual correction by §2. The mixed multiplier coefficients remain bounded. The actual affine height satisfies \(|z_i|\le C e_i h\) by the weighted reconstruction. High-error labels have the usual diameter-layer part. On the others the true radial direction \(p_i\) differs from \(y_i\) by \(O(e_i h)\) (positive-radius sphere relation). From (3) all three pure limit rows obey \(|P(p_i)|\le C e_i h+o(1)\), since \(zL\) has bounded \(L\) and actual coefficient errors tend to zero. Compactness localizes all such labels to fixed small neighborhoods of the finite common reference roots \(Z\).

At a root \(r\ne p_m\), choose a pure row \(P_1\in\mathcal K\) with nonzero tangent derivative, and any second independent row \(P_2\in\mathcal K\). Their affine multipliers must meet their respective values at \(p_m\) prescribed by (2). But each multiplier's value at \(r\) may be chosen independently, since an affine function can interpolate arbitrary values at the two distinct points \(r,p_m\). Choose the second multiplier's value at \(r\) so the two full physical angle/height gradients are independent: a \(2\times2\) angular-height minor with a nonzero first-row angular derivative is affine in that value, with nonzero slope. At most one choice is excluded. This holds regardless of existing radial derivatives due to the changing true radius. If the pure tangent rank is already two, no such change is necessary. Choose the actual corrected physical rows (3); their nonzero full Jacobian minor persists uniformly near the root.

When \(p_t\ne p_m\) (two-pair case), at the exceptional mixed center \(r=p_m\) the pure tangent image is two-dimensional by the last argument of §3. Choose two rows with independent tangent gradients there and give them any multipliers satisfying (2); their full rank is retained. Thus in the two-pair case every reference root is regularized.

Near any such regularized root, keep the third physical chart coordinate fixed and solve the two literal actual row residuals (3) in the selected two-coordinate invertible minor. Uniform local inverse estimates give an exact actual regular common root within \(O(e_i h^3)\le O(e_i\gamma)\) true physical sphere distance. All such pieces are regular one-dimensional semialgebraic with uniformly bounded format (the actual rows are degree two, and the chart can be chosen rational/algebraic with positive radius). The established bounded-format curve first-moment theorem supplies \(O(R)\) for these parts. There are finitely many root neighborhoods and high-error diameter protections.

## 5. Same-center mixed triple: an explicit physical mixed-product saddle

If \(p_t=p_m=p_0\), both prescribed full directions are annihilated by every reference physical row satisfying the seven conditions. At this center their pure tangent derivative image is rank one. Thus choose \(P_1\in\mathcal K\) with nonzero tangent derivative, and any multiplier \(L_1\) satisfying (2). The full gradient of the physical row \(P_1(y)+zL_1(y)\) at the reference physical sphere point is nonzero and annihilates two independent vectors
\[
      t=(\xi,0),\qquad m=(\eta,b)
\]
in the three-dimensional true direction-and-height tangent coordinate space. Its level-surface tangent plane is therefore exactly their span. (A constant row's value is zero at the center by the original pure restriction.)

For the second row, no nonzero pure part is needed. Choose an affine \(L_2(y)\) with \(L_2(p_0)=0\) and nonzero directional derivative \(\partial_\xi L_2\), e.g. \(L_2(y)=\xi\cdot(y-p_0)\), and form the genuine physical restriction
\[
                                      F_2(x)=z\,L_2(y).
\]
It satisfies all seven limit constraints: values at the reference plane are zero, the purely angular derivative is zero, and the mixed derivative at \(p_0\) is \(b L_2(p_0)=0\). Its full reference gradient at the physical center vanishes. On the tangent plane of the first row, its physical Hessian has entries in the basis \((t,m)\):
\[
  \operatorname{Hess} F_2[t,t]=0,\qquad
  \operatorname{Hess} F_2[t,m]=b\,\partial_\xi L_2\ne0,\qquad
  \operatorname{Hess} F_2[m,m]=2b\,DL_2[\eta+kbp_0].
\]
Only the product differentiation contributes since both factors vanish at the center. Its determinant is strictly negative irrespective of the last entry. Thus this reference Hessian is nonsingular on the first reference level surface without any assumption on high-order pure angular contact.

Correct both chosen physical rows exactly on the seven real anchors by the mixed feature matrix in §2, preserving their limit coefficients. Use a local true three-dimensional physical sphere chart at the center and solve the first actual equation for one coordinate using its nonzero reference derivative. This gives an actual two-parameter graph with uniformly bounded derivatives on a smaller fixed box. On that graph the reduced second actual row converges in fixed-order derivatives to the reduced reference row. At the reference origin its gradient is zero and its Hessian is the restriction just computed, nonsingular, because the second full reference gradient vanishes. Terms from graph curvature in the chain rule are multiplied by zero gradient. Hence by the same uniform nondegenerate critical-point argument (actual Hessian close to an invertible fixed matrix, contraction plus line integration), the reduced actual row has a critical point \(w_h=o(1)\) in the two free coordinates and its gradient satisfies
\[
                             |\nabla g_h(w)|\ge c|w-w_h|
\]
on a fixed small box. All second derivatives are uniformly bounded. No condition on the critical value or \(O(h)\) displacement from the limit is assumed.

For a small-error true label first correct the eliminated coordinate by \(O(e_i h^3)\) to the first actual row graph using (3). Its reduced second-row error is then \(O(e_i h^3)\) by bounded derivatives. If distance \(r_i\) of its remaining coordinates to the actual critical point is less than \(h\), its actual physical point lies within \(O(e_i h)\) of the bank's critical-center point on the true graph, and this is a diameter part. If \(r_i\ge h\), its reduced error is \(O(e_i\gamma r_i)\), while the largest coordinate gradient is at least \(c' r_i\). On a coordinate interval \(K e_i\gamma\), gradient variation is bounded by the Hessian bound times that interval length. Choosing a sufficiently small fixed low-error cutoff after fixing \(K\) makes the variation less than half the magnitude. IVT gives an actual second-row zero at displacement \(O(e_i\gamma)\), with nonzero reduced derivative. Restoring the first-row graph gives a true physical joint zero of full rank within \(O(e_i\gamma)\) of the original label. Its bounded-format regular-curve part has the earlier first-moment net. Together with §4 and the finite diameter protections this proves the mixed same-center triple regime.

This argument uses the nonzero normal part of the divided difference, not an approximation that treats the mixed pair as a purely projected tangent constraint. The original quadratic product \(zL_2(y)\) gives the needed physical saddle even though its restriction to the reference plane is identically zero. The exact actual anchor adjustment remains bounded because the divided-difference reference matrix includes the nonzero normal feature column.

## 6. Independent exact mixed-scale controls

The replay again uses five rational unit centers with all five four-center affine determinants nonzero. It verifies pure value rank five, pure tangent Hermite rank six, and full mixed physical evaluation rank seven; the selected six pure columns plus the physical \(z\) column give an explicit invertible reference minor.

Four actual \(S^3\) banks at \(h=2^{-20},2^{-40}\), \(s=h/2\) use one far angular scale \(t_A=\sqrt h\), and one near angular scale \(t_B=h/2\) with actual height difference approaching \(1.5h\). In the two-pair banks, actual full angular/height minors at the pure-tangent center and the tangent minors at the separate mixed center converge to nonzero reference values, after exact mixed coefficient correction at all seven actual anchors. In the triple banks the second reference row is precisely the original physical product \(zx\) in the chosen direction coordinates. The reference Hessian determinant after eliminating the first row's nonzero angular derivative is \(-1\). At the real actual triple representative, exact original physical derivative calculations for the corrected rows and graph elimination give actual reduced Hessian determinants approximately \(-0.999994,-1.000000\). Thus the mixed-product saddle is present on the true physical sphere, not merely a pure projected equation.

Across four banks there are 36 physical sites, 144 exact weighted maximum-volume tests, 252 Cramer bounds, 36 true reconstructions, 84 exact adjusted original physical row zeros, 108 true physical row residual inequalities, and 1,206 exact separated-score margin tests. The mixed-center pure-gradient checks and the true reduced physical saddle Hessian provide independent local controls of both proof branches.