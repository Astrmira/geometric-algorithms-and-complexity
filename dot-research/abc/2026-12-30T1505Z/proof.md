# Three anchors collapsing in the same direction: true second Newton differences and physical normal curvature repair

The two-independent-tangent theorem left out the case where a triple's projected difference directions become parallel. The relevant additional information is then a genuine second divided-difference feature, not another copy of the first derivative. This note treats a finite limiting second jet, including a nonzero true physical normal component in that second difference.

## 1. Scope and actual finite second-jet hypotheses

Use the original seven-equation weighted actual-anchor reconstruction in \(S^3\) with seven real anchors, \(h=\sqrt\gamma\), bounded first mean \(e_i\ge1\), and true original errors \(O(e_i h^3)\). Along a sequence \(h\to0\) use affine reference three-planes of spherical radius \(\rho=\sqrt{1-c^2}\) bounded below positively, actual anchor heights \(O(h)\), and aligned orthogonal frames with limiting offset \(c\). Five representative projected directions approach five fixed distinct unit centers \(p_0,\ldots,p_4\) in \(S^2\), no four coplanar. The two extra anchors both approach \(p_0\).

Let their actual direction/height coordinates be \(X_j=(y_j,z_j)\), where \(y\) is the true physical tangential projection divided by \(\rho\) and \(z\) the true height, and \(X_0\) denotes the representative. Choose nonzero distinct real parameters \(t_1,t_2\to0\) along the sequence, and assume the first and second actual Newton difference vectors converge:
\[
           d_1=(X_1-X_0)/t_1\longrightarrow(\xi,0),\qquad
           d_2=(X_2-X_0)/t_2,\qquad
           \frac{d_2-d_1}{t_2-t_1}\longrightarrow(\eta,b) .    \tag{1}
\]
Here \(\xi\ne0\) is tangent to \(S^2\) at \(p_0\), \(\eta\in\mathbb R^3\), and \(b\in\mathbb R\) is finite. In particular \(d_2\to(\xi,0)\): the two differences are asymptotically in the same angular direction. The parameters or their spacing may approach zero at different rates; the theorem uses the actual finite divided differences in (1), not a claim they follow automatically from the directions' convergence.

Let \(k=-c/\rho^2\). Passing to the exact normalized sphere equation
\[
                   \|y\|^2=1-(2c z+z^2)/\rho^2
\]
in the second difference gives
\[
                        2p_0\cdot\eta+\|\xi\|^2=2 k b .         \tag{2}
\]
This is the correct physical second-order relation. When \(b=0\), \(\eta\) is the ordinary angular sphere's acceleration coefficient with its forced normal-to-\(S^2\) component. When \(b\ne0\) its radial component also includes the true physical-height change.

If \(b=0\), assume the following geometric second-jet exclusion: no affine plane through \(p_0\) and two of the other four centers has its normal simultaneously orthogonal to \(\xi\) and \(\eta\). That is, no such three-center circle has both the specified first and second angular jet along its plane. For \(b\ne0\) no such extra exclusion is needed.

**Theorem.** Under these conditions the banks have a common \(O(R)\) all-direction strong net at margin \(\gamma\) along the sequence, with constants fixed by the limiting geometry and jet data and original moment bounds. It is a finite second-jet result, not uniform over unbounded second differences or the excluded pure circle-compatible jet.

## 2. Exact value-row transformation and the second quadratic functional

For any original bounded quadratic \(F(y,z)\), replace its two actual extra-anchor value equations by first and second Newton difference equations
\[
 \frac{F(X_1)-F(X_0)}{t_1},\quad
 \frac{(F(X_2)-F(X_0))/t_2-(F(X_1)-F(X_0))/t_1}{t_2-t_1}.
\]
Together with the five representative value equations these are exactly equivalent to the seven original actual anchor value equations for every nonzero distinct pair \(t_1,t_2\). This is an invertible linear transformation of the **actual value constraints**, not a replacement of their anchor locations.

For a quadratic the second expression converges under (1) to
\[
                        DF(p_0,0)[\eta,b]
                          +\tfrac12 D^2F(p_0,0)[(\xi,0),(\xi,0)] .
                                                               \tag{3}
\]
To see this without a hidden scale-ratio assumption, use the exact quadratic Taylor formula from \(X_0\) along \(t_j d_j\). The first-order part in the second difference is \(DF(X_0)[(d_2-d_1)/(t_2-t_1)]\). The second-order part is
\[
      \tfrac12 D^2F[d_2,d_2]
          +\frac{t_1}{2} D^2F\left[\frac{d_2-d_1}{t_2-t_1},d_2+d_1\right].
\]
The latter added term tends to zero by (1), no matter how small \(t_2-t_1\) is relative to \(t_1\). This proves (3) with the true finite jet. In particular the first derivative of the original physical affine height \(z\) is zero in the limit and its second difference is \(b\).

Write the pure first-derivative restriction space
\[
                \mathcal K=\{P:\ P(p_j)=0\ (j=0,\ldots,4),\
                                                DP(p_0)\xi=0\}
\]
on the unit two-sphere. As proved in the previous mixed physical Hermite theorem, the five value functionals and one tangent derivative are independent, so this space is dimension three of the nine-dimensional pure quadratic restriction space. Its tangent gradient image at \(p_0\) is exactly the one-dimensional annihilator to \(\xi\).

For a pure quadratic the limiting second difference functional is
\[
                    J_2(P)=DP(p_0)\eta+\tfrac12 D^2P(p_0)[\xi,\xi].
                                                               \tag{4}
\]
We show a nonzero \(J_2\) direction in \(\mathcal K\) with zero **whole ambient** gradient at \(p_0\). Use the four other sphere directions' stereographic plane coordinates at \(p_0\) as in the six-node product theorem. They are distinct, no three collinear (otherwise those three and \(p_0\) coplanar). A plane through \(p_0\) and a pair of other centers contains \(\xi\) as a tangent direction exactly when their stereographic segment is parallel to \(\xi\). Partition the four planar points by lines parallel to \(\xi\); every group has at most two points. Hence the four can be paired so that both pair segments are nonparallel to \(\xi\) (choose across the parallel-line groups; a group of size two can be matched to both others, and if all singleton any pairing works). Multiply the two actual affine plane equations through \(p_0\) and the respective pairs. Call the resulting pure row \(P_*\). It vanishes at all five centers and has zero entire ambient gradient at \(p_0\), because both factors vanish there. Its second derivative along \(\xi\) is twice the product of their nonzero directional derivatives, so \(J_2(P_*)\ne0\), independently of the acceleration \(\eta\). This proves the required second-jet independence in the pure reference system whenever it is well-defined as a sphere restriction. In the mixed case it provides a representative polynomial with zero entire gradient and nonzero second-jet value.

## 3. Pure angular second jet \(b=0\): rank, no common factor, all roots at least rank one

For \(b=0\) relation (2) says the first and second limit divided differences respect the unit sphere relation. Thus all seven functionals on pure sphere restrictions (five values, first derivative, second expression (4)) are well-defined modulo the sphere relation. By §2 their rank is exactly seven. Their kernel is two-dimensional; take independent real pure rows \(P_1,P_2\).

Their common divisor is trivial on the complex quadric. As previously, the bihomogeneous gcd is conjugate-swap invariant, so has bidegree \((r,r)\); \(r=2\) is incompatible with independence. If \(r=1\), the two physical pure reference quadratics share a real hyperplane factor and their two independent residual hyperplanes intersect the real sphere at most twice outside it. In order to contain the five prescribed centers with no four coplanar, their common factor plane must contain exactly three of them, the residual line exactly the two outside centers. An outside center has two independent tangent derivatives (secant transversality and the nonzero shared factor), hence \(p_0\), where both \(\xi\) derivatives vanish, must belong to the circle. At least one residual factor is nonzero there because the residual line is exhausted by the two outside points. The first derivative condition therefore forces the common factor plane normal orthogonal to \(\xi\). In the second functional of this product at \(p_0\) its shared affine factor vanishes and has zero first \(\xi\) derivative; the surviving term is its second-jet derivative (just its linear normal dotted with \(\eta\)) times the nonzero residual factor value. The zero condition forces the common factor plane normal orthogonal to \(\eta\) as well. This violates exactly the geometric exclusion in §1. Thus no common divisor exists.

The nonzero degree-eight homogeneous resultant bounds the common real roots as before. At \(p_0\) their tangent derivative rank is at most one because both annihilate \(\xi\). It cannot be zero: if both tangent gradients vanish, their intrinsic tangent Hessians evaluated along \(\xi,\xi\) vanish as well by the zero second-jet condition. More explicitly a local sphere parametrization with first tangent \(\xi\) and acceleration coefficient \(\eta\) exists by (2) with \(b=0\); in the zero-gradient case its second derivative value of each intrinsic restriction equals the Hessian on \(\xi,\xi\), independent of its tangential acceleration. Thus their homogeneous quadratic leading tangent forms share the nonzero complex projective direction \([\xi]\) as a zero, or one leading form is identically zero. The exact resultant substitution \(v=ut\) from the double-tangent theorem gives resultant multiplicity at least five at such a rank-zero root with leading common direction: both substituted rows are divisible by \(u^2\), the homogeneous determinant has factor \(u^4\), and their leading homogeneous specializations have common root so an additional \(u\) factor occurs. Together with the four other prescribed real centers this would exceed degree eight. Hence \(p_0\) has rank one, consuming at least two of the resultant degrees. At any other real common point rank zero would consume at least four degrees in addition to \(p_0\)'s two and the other at least three centers, again exceeding eight. Therefore every real common root has tangent rank at least one and the set is finite.

Select seven pure columns of the limiting transformed matrix, invertible by its rank seven. Correct any reference physical row \(P(y)+B z\) with \(P\) in the two-dimensional kernel and a fixed bounded \(B\) to exact actual anchored zeros on these pure columns, by \(o(1)\) coefficient changes. Both limit height differences (first and second) are zero, so this added height term does not affect those limit constraints. In particular it is freely usable to make the full physical angle/height Jacobian rank two at every tangent rank-one reference root: choose a first row with nonzero angular derivative and a second row with height coefficient avoiding the unique value that annihilates the corresponding minor. The actual corrected rows preserve this rank and have literal original physical errors \(O(e_i h^3)\), since their coefficients stay bounded and the seven actual anchored values are exact zero.

Localization of every low-error true label to the finite real reference root neighborhoods uses the two actual corrected pure rows without the added height, just as in the prior fixed and Hermite classes: \(|z_i|\le Ce_i h\), pure coefficient deviations \(o(1)\), actual physical row errors \(O(e_i h^3)\), so the limit pure directional residual is \(O(e_i h)+o(1)\). A regular rank-two pair then corrects two physical chart coordinates while fixing the third, by \(O(e_i h^3)\), to a real exact actual regular root. Bounded-format one-dimensional actual joint-zero pieces have the established curve first-moment net, and the high-error diameter parts are handled separately. This yields the \(O(R)\) result for the pure second jet.

## 4. Mixed physical normal second jet \(b\ne0\): height feature and pure nonzero second gradient

Here use the three-dimensional pure space \(\mathcal K\) of just the five values and first tangent derivative. For any pure representative polynomial \(P\in\mathcal K\), choose a bounded affine multiplier \(L(y)\) with
\[
                               L(p_0)=-J_2(P)/b .
\]
Then the physical quadratic \(P(y)+zL(y)\) has all seven reference limit constraints zero: its first tangent derivative is unchanged, and by (3) the second difference of the additional normal product is \(bL(p_0)\) since the first height difference limit is zero. Representatives may be chosen with any fixed ambient quadratic coefficients; their required \(L(p_0)\) accounts for their radial second derivative under the actual sphere relation. Select six independent pure columns of the five values and first derivative and the physical affine \(z\) column (last second-difference entry \(b\ne0\), previous six zero). This gives rank seven and a uniformly invertible actual transformed matrix. Correct all such reference rows on these seven columns by \(o(1)\) coefficients to become exact zeros on all seven real anchors, with original coefficients uniformly bounded and true stock residual \(O(e_i h^3)\).

The pure \(\mathcal K\) has finite real common zero set with at least one pure tangent derivative nonzero at every root, by the previous mixed physical Hermite theorem: three independent pure rows cannot share a hyperplane factor (plane contains at most three centers, three independent residual planes can contribute at most one), choose a generic coprime pair, and the degree-eight resultant excludes rank-zero roots apart from the tangent representative by the multiplicities four plus two plus the remaining three nodes. At \(p_0\) the gradient image of \(\mathcal K\) is rank one by the transverse five-point system and one directional constraint. This classification depends only on \(\mathcal K\), not the new second constraint.

At a real common root distinct from \(p_0\), the value of \(L\) at this root may be chosen freely while fixing its required value at \(p_0\). Select two physical rows exactly as in the previous mixed theorem to make the full angular-height Jacobian rank two there. At \(p_0\) itself use the special row \(P_*\) from §2 whose entire ambient gradient vanishes but whose \(J_2\) value is nonzero. Assign it the required multiplier value \(L_*(p_0)=-J_2(P_*)/b\ne0\); then its full physical gradient at \(p_0\) is a nonzero pure height derivative, since its pure ambient gradient is zero. Choose a second pure row in \(\mathcal K\) with a nonzero tangent derivative at \(p_0\), and its prescribed multiplier value. These two original physical gradients are independent, regardless of the second row's radial derivative. In particular **no** rank-zero or saddle-type actual reference neighborhood remains in this branch.

Use three corrected mixed rows extending a basis of \(\mathcal K\) to localize the true low-error stock to its common real root neighborhoods: with \(|z_i|\le C e_i h\) and bounded multipliers the original literal residual \(O(e_i h^3)\) again implies pure limit reference residual at most \(C e_i h+o(1)\). At every such root the chosen actual exact anchored physical row pair has a uniformly nonzero full Jacobian minor in a small neighborhood. Correct its two literal true-coordinate residuals at fixed third physical coordinate by \(O(e_i h^3)\) to a regular true joint curve, apply the first-moment bounded-format curve result, and add the high-error diameter part. This proves \(O(R)\) for the mixed finite second jet.

The result is specific to a **finite actual second Newton derivative** with common first angular direction. It does not assert that arbitrary same-direction triple collisions have a well-conditioned normalized second difference or satisfy the pure circle exclusion. 

## 5. Exact collinear-first-jet controls

The replay chooses the same five rational unit center directions with all five four-center affine volumes nonzero and a local reference curve \(p(t)=(2t,2\mu t^2,1-t^2-\mu^2t^4)/(1+t^2+\mu^2t^4)\), \(\mu=2/3\), in rational stereographic coordinates from the north point. Its first and second Taylor coefficients are \(\xi=(2,0,0)\), \(\eta=(0,4/3,-2)\). The replay checks all six circle-jet exclusions through the center and two other centers, verifies pure first-jet rank six and second-jet rank seven, and explicitly constructs the double-zero plane-product row with nonzero exact second-jet value \(-1885696/501809\).

Four true \(S^3\) banks use extra curve parameters \(t,2t\) and exact actual Newton row transformations. In the pure second-jet banks, \(t=h^{1/4}\) and actual heights \(O(h)\) yield second-height differences tending to zero (about \(0.000244\) at \(h=2^{-20}\), below \(10^{-6}\) at \(h=2^{-40}\)). In the mixed second-jet banks \(t=\sqrt h\) and actual rational heights asymptotic to \(t^2,4t^2\) yield second-height difference tending to one. Exact actual adjusted row zeros and true full angular-height minors are checked at the actual representative (zero height); for the mixed banks the double-zero product acquires the exact reference physical height coefficient \(1885696/501809\), making its full gradient regular. The mixed actual minors are approximately \(-4.483152,-4.482272\), while the pure branch's added normal freedom also gives nonzero actual minors.

There are 36 true physical labels, 144 weighted maximum-volume tests, 252 exact Cramer bounds, 36 true weighted reconstructions, 56 exact actual original-row zeros, 72 true physical row inequalities, and 1,278 exact separated-score margin comparisons across the four banks. These controls exercise genuinely parallel first angular differences, both finite pure and mixed second-normal cases, and the original actual value-equation transformations rather than two artificial independent reference derivatives.