# Seven fixed projected reference directions with no five concyclic: pure quadrics, degree-eight intersection, and the double-root endpoint

This closes the entire non-five-circle branch of the seven-equation **fixed distinct reference direction** family. No assumption about the seven fixed normal offsets, genericity of the pure quadratic intersections, or transversality at every root is needed. The maximal intersection length of two independent pure quadratic restrictions on \(S^2\) is what makes one possible double root manageable at the true first-moment scale.

## 1. Genuine actual stock and result

Let \(h=\sqrt\gamma\). Use the genuine seven-equation weighted actual-anchor reconstruction
\[
    V(x_i)=\sum_{j=1}^7\beta_{ij} V(a_j)+E_i,\quad
    |\beta_{ij}|\le e_i,\quad \|E_i\|\le C e_i h^3,\quad
    e_i\ge1,\quad N^{-1}\sum_i e_i=O(1).
                                                               \tag{1}
\]
The evaluation \(V\) comprises the original degree-two restriction space on \(S^3\). Thus any bounded-coefficient actual degree-two restriction \(F\) vanishing at all seven actual anchors has \(|F(x_i)|\le C'e_i h^3\).

Fix an affine reference plane with normal \(n\), offset \(c\), and positive sphere radius \(\rho=\sqrt{1-c^2}>0\). Let \(p_1,\ldots,p_7\in S^2\) be seven fixed distinct directions in \(n^\perp\), and assume **no five are contained in any affine plane** of that three-space (equivalently no five are on a circle of \(S^2\)). The actual anchors have true signed heights \(z_j=n\cdot a_j-c=O(s)\) and normalized tangential coordinates \(y_j=\operatorname{proj}_{n^\perp}a_j/\rho=p_j+O(s)\), at a scale \(s=O(h)\). In particular this includes all the previous fixed-offset radial-normal families at \(c_0h^2\le s\le C_0 h\), but the present proof does not require the actual directions to stay exactly fixed or any lower bound on \(s\).

**Theorem.** There is a common \(O(R)\) separated strong net for all original affine query directions, at arbitrary \(k=N/R\), for this entire fixed reference class.

The constants may depend on the fixed reference geometry. The theorem does not assert uniformity as distinct directions coalesce, as five directions approach a common circle, or as any of the quantitative rank and derivative constants below degenerate.

## 2. Pure reference evaluation has rank exactly seven: explicit two-basis partition at each target

The degree-two restriction space on \(S^2\) has dimension nine (ten ambient coefficients minus the sphere relation). For any target reference node \(p_i\), form the six nonzero vectors \(d_j=p_j-p_i\), \(j\ne i\).

No two \(d_j\)'s are proportional, because a line through \(p_i\) has at most one other point on the unit sphere. No two-dimensional linear subspace contains four of them, since that would give five original nodes in one affine plane. In particular the six vectors span dimension three.

Choose an independent triple \(I\). If its complement \(J\) is also independent, this is the desired partition into two rank-three bases. Otherwise the three vectors of \(J\) span a plane (all their pairs are independent). Choose \(d\in I\) outside that plane, possible as \(I\) is a basis. Some vector \(b\in J\) is outside the plane spanned by the two members of \(I\setminus\{d\}\), since otherwise this plane contains all three of \(J\) in addition to those two, contrary to the no-four property. Swap \(d,b\): the new \(I\) is independent by the choice of \(b\); the new \(J\) is independent because the remaining pair spans the old plane and \(d\) is outside. This elementary proof works for every target node.

Each resulting triple of original sphere points determines an affine plane not containing \(p_i\) (the three relative vectors are independent). The product of their two affine equations is a pure quadratic restriction vanishing on the other six nodes and nonzero at \(p_i\). Thus each of the seven coordinate evaluation vectors is realized up to a nonzero scalar. The pure degree-two evaluation has rank exactly seven. Its kernel has dimension two on \(S^2\); choose independent fixed real pure restrictions \(P_1,P_2\) spanning it.

Choose seven original ambient pure feature columns with independent reference evaluations. This avoids assuming any of the actual perturbed anchor matrices are exactly the reference ones. Under the given \(O(s)\) perturbation the chosen actual feature matrix remains uniformly invertible. Correct coefficients of \(P_1,P_2\) on these columns by \(O(s)\) to obtain actual bounded-coefficient polynomials \(P_{1,s},P_{2,s}\) satisfying
\[
                        P_{\nu,s}(y_j)=0\qquad(j=1,\ldots,7).
\]
All are actual bounded original quadratic restrictions because \(y=\operatorname{proj}_{n^\perp}x/\rho\), with fixed \(\rho>0\). In particular
\[
                     |P_{\nu,s}(y_i)|\le C e_i h^3              \tag{2}
\]
on every true label. No claim that the original weighted anchors have generic affine span is needed.

## 3. Complete reference intersection classification by elementary complex resultant

Homogenize the pure reference sphere as the smooth complex projective quadric
\[
             \mathcal Q:\ X^2+Y^2+Z^2=W^2.
\]
For explicit coordinates, the matrix
\[
      M=\begin{pmatrix}W+Z&X+\mathrm iY\\X-\mathrm iY&W-Z\end{pmatrix}
\]
has rank one at every point of \(\mathcal Q\). Writing \(M=u v^{\mathsf T}\) identifies the complex quadric with \(\mathbf P^1\times\mathbf P^1\) via the four bilinear entries. The real involution acts as conjugate transpose on \(M\), taking \(([u],[v])\) to \(([\bar v],[\bar u])\). In particular a real sphere point has \([v]=[\bar u]\), so **distinct real points have distinct first ruling coordinates** \([u]\). The real projective quadric has no point at infinity \(W=0\), because its real equation would force all other coordinates zero.

A homogeneous pure quadratic restriction pulls back to a polynomial of bidegree \((2,2)\); our two restrictions are independent on the complex quadric, since they are independent as real restrictions. They have no common factor. Here are the details, including possible nonreal factors:

The polynomial gcd in the homogeneous ruling variables can be taken bihomogeneous. Since the two equations are real, the conjugate-swap involution preserves their gcd up to nonzero scalar (it permutes its irreducible factors with their common multiplicities). Hence the gcd has equal two bidegrees, say \((r,r)\), \(r\in\{0,1,2\}\). If \(r=2\) their pullbacks are proportional, impossible. If \(r=1\), the gcd is a bilinear form, thus a hyperplane section of the projective quadric, with its defining linear form invariant under real conjugation up to scalar. Multiplying it by a scalar makes the form real. Divide each quadratic by it; the two residual factors are independent bilinear forms and define two independent projective hyperplanes. Their common real points belong to a real projective line, which meets this sphere in at most two points. (A real line cannot be wholly contained in the ellipsoidal real sphere.) The real gcd hyperplane itself contains at most four of the original fixed points by assumption, including if its real sphere intersection is empty or a singleton. The union of its points and the two residual intersections would therefore contain at most six of the seven prescribed real points. Contradiction. This argument excludes nonreal common factors as well as common real curves; no assumption about complex irreducibility of each equation alone is required.

We may therefore use the resultant without a common-factor exception. Choose complex projective coordinates on the two ruling lines with all seven reference points finite, and likewise any real common points when established finite below. Regard the two pullbacks \(f,g\) as polynomials in the second ruling coordinate \(v\), each of degree at most two, with homogeneous degree-two coefficients in the first coordinate \(u\). Their homogeneous degree-two resultant in \(v\) is a nonzero homogeneous polynomial of degree eight in the first ruling coordinates. Indeed the \(4\times4\) Sylvester determinant is degree two in the coefficients of each input; no common factor implies it is not identically zero, including the possibility of vertical factors of only one input. Its roots include the first ruling coordinates of all common points. For real common points these coordinates are distinct, so there are at most eight real common points. One can now place all their coordinates in finite charts by a new coordinate choice avoiding a finite collection of first coordinates and second coordinates. The degree-eight determinant and nonvanishing persist under this change.

At each real common point use local affine ruling coordinates \(u=v=0\), changing each projective variable separately. The resultant has at least one zero there. The following stronger observations control all nonsimple real points.

* If both real tangent gradients of \(P_1,P_2\) at the point vanish, their complex differentials vanish too: the real tangent plane complexifies to the complex tangent space of the quadric. Thus
\[
 f(u,v)=A(u)v^2+B(u)v+C(u),\qquad
 g(u,v)=D(u)v^2+E(u)v+H(u)
\]
with \(B,E=O(u)\), \(C,H=O(u^2)\). Substitute \(v=u t\); each input is divisible by \(u^2\). The homogeneous degree-two resultant identity under this diagonal change of the second variable is
\[
  \operatorname{Res}_t(f(u,ut),g(u,ut))=
                  u^4 \operatorname{Res}_v(f,g).
\]
The left side is divisible by \(u^8\) (the resultant is degree two in each input's coefficients). Hence the resultant at the point has multiplicity at least four. This identity holds even when an actual coefficient vanishes, as a polynomial identity in the formal homogeneous quadratics. Together with the six other distinct original real points it would exceed degree eight; a rank-zero real point is impossible.

* If the real tangent Jacobian has rank one, choose an input \(f\) with nonzero tangent gradient. Its derivative with respect to the second complex ruling coordinate is nonzero at the point. To see this, temporarily use conjugate local ruling coordinates respecting the real involution: for a real-valued function on the real locus, the two complex derivatives are conjugate up to a nonzero local common trivialization; if one vanishes the other does as well. The nonzero property survives separate projective coordinate changes. The complex implicit function theorem thus gives \(v=\psi(u)\) solving \(f=0\) locally. Choose the second-variable affine chart's infinity to avoid the roots in this fiber of the selected input; then \(f\) has degree two in \(v\) at the base fiber and factors locally as \((v-\psi(u))\) times a polynomial with analytic coefficients. The resultant product identity shows its order at this first coordinate is **at least** the vanishing order of \(g(u,\psi(u))\). Rank one implies the first derivative of this residual is zero. A zero of order at least three would consume the remaining degree budget; an identically zero analytic residual would force the resultant identically zero. Therefore its order is **exactly two** whenever a nonsimple real point exists. Its real first coordinate also consumes at least two resultant multiplicities.

It follows from the seven distinct original nodes and the degree-eight upper bound: **there can be at most one nonsimple real common zero; if there is one, it is a prescribed node, has real tangent Jacobian rank one, and the residual after eliminating one regular tangent coordinate has nonzero second derivative along the other tangent direction.** All other real common zeros, including a potential eighth when all seven are simple, are simple. For the derivative statement in real local coordinates, the analytic real sphere chart and elimination of the nonzero real derivative complexify to holomorphic local coordinates on the quadric. Along the remaining real tangent at a nonsimple point, the differential of the first ruling coordinate is nonzero: otherwise by conjugation the second differential vanishes too and the tangent vector would be zero. Thus its holomorphic local parametrization of the first equation uses a parameter with nonzero linear derivative relative to the eliminated real parameter. Vanishing order two is invariant under this local change of parameter. This proves the claimed real second-derivative assertion with no generic transversality assumption.

## 4. Localization of all actual labels to fixed reference root neighborhoods

Write the actual height and tangential norm as
\[
       z_i=n\cdot x_i-c,\qquad
       y_i=\operatorname{proj}_{n^\perp}x_i/\rho,\qquad
       \|y_i\|=R(z_i)/\rho,\quad R(z)=\sqrt{1-(c+z)^2}.
\]
The true affine height row applied to (1) gives \(|z_i|\le C e_i(s+h^3)\le C'e_i h\). Labels with \(e_i h\ge\epsilon_0\), for a fixed small constant, have physical distance \(O(e_i h)\) to any fixed sphere reference point; they have the established diameter-layer linear net. For the remaining labels the tangential norm is close to one and \(p_i=y_i/\|y_i\|\) is defined. The projection difference obeys \(\|y_i-p_i\|\le C |z_i|\le C e_i h\).

The reference coefficient closeness \(O(s)\), (2) and this projection bound give
\[
                              |P_\nu(p_i)|\le C e_i h.
\]
The real reference common zero set is finite by §3. Compactness localizes every low-error \(p_i\) to chosen small disjoint fixed neighborhoods of these roots for sufficiently small cutoff \(\epsilon_0\). At each simple root the two reference tangent derivatives give an inverse-function metric bound \(\operatorname{dist}(p_i,p_*)\le C e_i h\). Thus these label parts have true \(O(e_i h)\) physical distance from their fixed reference sphere points \(c n+\rho p_*\), and are covered by the diameter-layer first-moment theorem. This handles all labels if the real reference system has only simple roots.

## 5. The possible double root: eliminate one coordinate at the same true height and repair the other

Let \(p_0\) be the one possible nonsimple real reference zero. Choose a small real-analytic semialgebraic local sphere chart \(p(u,v)\) centered at \(p_0\), with \(P_1\) having nonzero \(u\) derivative there (interchange the two rows if needed). At a true height \(z\), the actual projected coordinate is exactly \(R(z)p(u,v)/\rho\). Form the pulled-back actual bounded rows
\[
                   f_{\nu,s}(u,v,z)=P_{\nu,s}(R(z)p(u,v)/\rho).
\]
The actual original physical residual (2) is literal \(|f_{\nu,s}(u_i,v_i,z_i)|\le C e_i h^3\). The functions and every fixed-order derivative on a fixed small coordinate box converge at rate \(O(s)\) to those formed with \(P_\nu\); their \(z\)-dependence is smooth with \(R(z)>0\). Choose nested local boxes small enough for the first \(u\) derivative to stay bounded away from zero.

Uniform real implicit-function estimates solve the first actual row at each fixed \((v,z)\) in a smaller box: \(u=\psi_s(v,z)\) with \(f_{1,s}(\psi_s(v,z),v,z)=0\), \(\psi_s(0,0)=O(s)\), and bounded derivatives of fixed finite order. This follows by the nonzero first derivative and the fixed outer box, and does not require differentiable dependence of coefficients on \(s\). At any actual low-error label localized to a sufficiently small box near \(p_0\), the mean value theorem and (2) give
\[
                          |u_i-\psi_s(v_i,z_i)|\le C e_i h^3.
\]
In the smaller coordinate box define the reduced real analytic function
\[
                           g_s(v,z)=f_{2,s}(\psi_s(v,z),v,z).
\]
Replacing just this coordinate gives
\[
                              |g_s(v_i,z_i)|\le C e_i h^3.       \tag{3}
\]
At the reference origin \(g_{0,v}(0,0)=0\) and \(g_{0,vv}(0,0)\ne0\) by §3. Uniform derivatives, coefficient closeness, and implicit derivatives guarantee \(g_{s,v}(0,z)=O(s+|z|)\) and \(g_{s,vv}\) has fixed sign and magnitude bounded below on a small fixed box. For each fixed true height \(z\) in that box the derivative has its unique zero \(v_s(z)\) near the origin, with
\[
                 |v_s(z)|\le C(s+|z|),\qquad
                   |g_{s,v}(v,z)|\ge c_1|v-v_s(z)|.
                                                               \tag{4}
\]
These estimates are direct consequences of the mean value theorem and the fixed lower second derivative; the neighborhood for existence can be chosen uniformly by reducing the height box.

For a label with \(r_i=|v_i-v_s(z_i)|<h\), both local angles are \(O(e_i h)\) from the fixed reference root: (4), \(|z_i|\le C e_i h\), \(s=O(h)\), the Lipschitz bound on \(\psi_s\), and the first-coordinate correction imply this. The actual height satisfies the same bound, so this is another genuine physical diameter-layer part.

Otherwise \(r_i\ge h\), and (3) is bounded by \(C e_i\gamma r_i\). By (4) the current \(v\) derivative has magnitude at least \(c_1 r_i\). On an interval of length \(K e_i\gamma\), the derivative changes by at most \(C_2 K e_i\gamma\), which is at most \(C_2K\epsilon_0 h\le C_2K\epsilon_0r_i\). First take \(K\) sufficiently large relative to the residual and gradient constants, then take the common cutoff \(\epsilon_0\) sufficiently small. The derivative retains fixed sign and at least half the magnitude, and the IVT gives a real zero \(v_*\) of \(g_s(\,\cdot\,,z_i)\), with \(|v_*-v_i|\le K e_i\gamma\) and nonzero derivative there. The corresponding first coordinate \(u_*=\psi_s(v_*,z_i)\) gives a true common root of both actual physical rows. Its difference from the original actual label is \(O(e_i\gamma)\), including the first correction and the fixed Lipschitz coordinate map
\[
                    (u,v,z)\longmapsto R(z)p(u,v)+(c+z)n.
\]
Both angle derivatives have full rank at the corrected root (the eliminated derivative and the reduced derivative). Thus the actual regular joint-zero pieces are one-dimensional, and of uniformly bounded semialgebraic format: use the fixed rational/algebraic sphere chart, the positive radius equations, the two actual quadratics, and the nonzero-Jacobian and box inequalities. A fixed finite graph decomposition suffices. The established bounded-format curve first-moment theorem applies to the labels with such \(O(e_i\gamma)\) actual physical approximants. Together with the finite physical diameter protections, using fixed threshold division and the established square-root dyadic allocation, this gives \(O(R)\) for every original separated direction as claimed.

The second-derivative correction is necessary for the nongeneric double-root case: directly applying a square-root error bound to the projected reference quadrics at the \(e_i h\) scale would only give a much larger angular radius. Exact actual row adjustment in (2) and correction at the **true physical height** preserve the crucial \(e_i h^3\) residual.

## 6. Relation to the circle classification and the remaining unrestricted problem

Combined with the earlier fixed five-circle-plus-two-outside, six-circle-plus-one-outside, and seven-circle full offset classifications, this covers every fixed set of seven distinct projected directions in the fixed positive-radius reference sphere for the prescribed radial-normal scale/offset model. The present non-five-circle theorem is even stable under arbitrary \(O(s)\) movement of the actual projected directions around the fixed reference node positions; no unbounded coefficient inverse is used.

The original seven-equation bare first-order endpoint has no guarantee of seven distinct uniformly separated limiting reference directions in a fixed nondegenerate plane, or of controlled rates of their collapse. In particular the constants in the two-basis interpolation and local reference intersection estimates can diverge near five-circle transitions, coincident reference nodes, or shrinking reference sphere radius. This proof is a complete fixed-geometry classification within that model, not a uniform theorem over these degenerations.

## 7. Independent exact controls including a genuine double reference intersection

The replay uses two reducible but independent reference quadratics
\[
   P_1=Y(X-12/25),\qquad
   P_2=[Y+(15/41)(Z-1)](Z-3/5)
\]
on the unit \(S^2\). Their four pairs of component planes have one tangent line intersection at \((0,0,1)\), and three real secant line intersections of two rational sphere points each. Thus there are exactly seven distinct real common points, with no five coplanar verified by all 21 five-subsets and 105 determinant tests. The pure evaluation rank is exactly seven, all seven targets admit the two-basis partition (140 candidate split tests), the six nontangent points have nonzero exact tangent Jacobian determinants, and the north pole has zero determinant and eliminated second derivative \(-6/41\).

For two actual \(S^3\) banks at \(h=2^{-20},2^{-40}\), \(s=h/2\), the anchors receive independently varied normal offsets and actual rational radial rotations (with additional independent second-order height perturbations). The two pure rows are adjusted exactly at the actual anchor coordinates. The north pole itself remains a real actual anchor at the reference height, so its actual elimination derivatives can be computed exactly at its actual first-row zero: the adjusted second derivative stays close to \(-6/41\) while the adjusted first derivative is \(O(s)\). The replay computes the actual weighted maximum-volume reconstructions of the nine sites per bank, with the intended seven genuine anchors in both.

Across the two banks there are 72 basis-volume tests, 126 Cramer bounds, 18 actual weighted reconstruction tests, 28 exact actual adjusted-row zeros, 36 physical row residual checks, 68 true margin-separated query tests and 612 exact score-margin inequalities. An independent local control for the fixed reference row pair gives an actual same-height regular branch root at physical distance about \(4.8h\) from the tangent point and an actual rational perturbation within \(\gamma\) of that root, preserving the first row and changing the second by about \(0.175609h^3\). This independent local pair is a check of the true-height residual-gradient scale, not a claim that the pair belongs to the seven weighted-anchor bank.