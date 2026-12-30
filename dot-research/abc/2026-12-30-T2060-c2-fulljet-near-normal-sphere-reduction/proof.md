# The collapsing affine plane of a moving full first jet: exact near-normal reduction to a noncollapsed two-sphere

This is a different structural reduction from the quadratic rescaled matrix model of **c2_moving_fulljet_secondary_types**. It eliminates the geometric collapse scale for the original cap queries whose tangential spatial normal is at most a fixed multiple of the collapsing plane radius. The remaining normalized rank-one tangent block is exactly the same parabolic-cylinder score core as in **c2_moving_rank1_exact_parabolic_normal_form**. The original more transverse queries are not covered by this reduction.

## 1. The actual collapsing affine row

Let \(W_j\) tend to the full first-jet complement \(W_0(x_0)=\langle V(x_0),DV_{x_0}(e_i),1\le i\le3\rangle\), with \(X=(1,x)\) and actual residual \(\delta(x)=\operatorname{dist}(XX^{\mathsf T},W_j)\) in the sphere-restriction hyperplane. The first-column map \(M\mapsto Me_0\) has rank four at this limiting complement, because the base and three actual tangent derivatives have independent first columns. Therefore it retains rank four nearby and determines a unique continuously varying affine plane \(n\cdot x=d\), \(\|n\|=1\), oriented with \(n\to x_0,\ d\to1\). Its normalized coefficient row annihilates the first columns of all \(M\in W_j\), yielding
\[
|n\cdot x-d|\le C\delta(x)
\tag{1}
\]
uniformly.

If \(d\ge1\) then \(\|x-n\|^2=2(1-n\cdot x)\le C\delta(x)\) directly, and the main squared-distance first-mean theorem treats all queries. Otherwise put \(r=\sqrt{1-d^2}>0\); it tends to zero. On the high-residual branch \(\delta(x)\ge\eta r^2\) the same distance bound follows from \(1-d=r^2/(1+d)\) and (1). Thus only the low branch with \(\delta(x)\le\eta r^2\), fixed small \(\eta>0\), matters. Set \(\epsilon(x)=\delta(x)/r^2\). For small enough \(\eta\),
\[
x=(d+z_0)n+x_T,\qquad
|z_0|\le C\delta,\quad
\|x_T\|/r=1+O(\epsilon),\qquad
\omega=x_T/\|x_T\|\in n^\perp\cap S^3 .
\tag{2}
\]
The vector \(\omega\) is a point of a genuine unit \(S^2\) in the physical tangent three-space. Use an orthonormal identification of that space with \(\mathbb R^3\) (continuous along any fixed limiting frame).

## 2. A canonical normalized rank-four complement on \(S^2\)

Define the injective linear map \(T:\mathbb R^4\to\mathbb R^5\) by
\[
T(1,\omega)=(1,d n+r\omega)
\]
and extend homogeneously in the first coordinate. Its columns are \((1,d n)\) and the three scaled tangent basis vectors \((0,r e_i)\). They are orthogonal, with norms comparable to one for the first and \(r\) for the other three. Its range is exactly the affine first-column four-space \(U=\{M e_0:M\in W_j\}\). The Euclidean left pseudoinverse \(K=T^\dagger\) obeys \(\|K\|\le C/r\). In actual coordinates,
\[
K X=\left(\frac{1+d\,n\cdot x}{1+d^2},\,\frac{x_T}{r}\right)
=(1,\omega)+O(\epsilon).
\tag{3}
\]
This does not assume that the nearby \(W_j\) is contained in \(\operatorname{Sym}(U)\).

Put \(Y=(1,\omega)\) and let \(\mathcal H_9\subset\operatorname{Sym}(\mathbb R^4)\) denote the nine-dimensional sphere-restriction hyperplane for \(S^2\). From the actual residual, a nearest vector of \(W_j\), and (3), we obtain
\[
\operatorname{dist}\!\left(YY^{\mathsf T},\ 
 \pi_{\mathcal H_9}\{K M K^{\mathsf T}: M\in W_j\}\right)
\le C\epsilon.
\tag{4}
\]
Indeed the evaluation change in (3) has norm \(O(\epsilon)\) because all normalized coordinates are bounded, and the evaluation residual's pulled-back norm is at most \(\|K\|^2\delta=O(\epsilon)\). Orthogonal projection cannot increase distance to the target \(YY^{\mathsf T}\in\mathcal H_9\). The image subspace has dimension at most four. Enlarge it, if necessary, to any four-dimensional subspace \(\widetilde W_j\) of \(\mathcal H_9\); (4) remains valid. This enlargement is merely a controlled relaxation and never asserted to represent the full original equations exactly.

This canonical construction does not depend on a choice of stereographic pole on the small physical plane sphere. Along any sequence one can extract a limit of the \(\widetilde W_j\) in the compact Grassmannian of four-planes in \(\mathcal H_9\). Its exact zero set on the normalized sphere has at most four points by the usual affine-product interpolation argument with five distinct sphere points. The compression kernel at a normalized zero is exactly the full first jet of dimension three: matrices compressing to zero onto \(Y_0^\perp\) are \(Y_0a^{\mathsf T}+aY_0^{\mathsf T}\), and the sphere-restriction relation forces \(a_{\rm sp}\cdot\omega_0=a_0\). Thus tangent kernel dimension is at most two, and at a two-dimensional kernel the additional compressed subspace is a genuine single line. There is no further full-three-tangent-jet possibility on this normalized sphere.

## 3. Near-normal original scores preserve normalized margin and residual budget

Restrict original scores \(n_q\cdot x-k\), \(\|n_q\|\le1\), to the query subfamily
\[
\|(n_q)_T\|\le K_* r ,
\tag{5}
\]
with \(K_*\) any fixed constant. Here \((n_q)_T\) is its projection into \(n^\perp\). For a nontrivial trace on the low residual branch, there is both a hit and a miss, so by (2) and (5)
\[
|k-d(n_q\cdot n)|\le C_{K_*}r^2.
\]
Whole-branch hits can always be dealt with by including one arbitrary label of that branch; empty traces require none.

Put \(w_0=z_0/r^2\) and \(\lambda=\|x_T\|/r-1\). Both are \(O(\epsilon)\) by (2). The score divided by \(r^2\) is exactly
\[
\frac{n_q\cdot x-k}{r^2}
=\frac{d(n_q\cdot n)-k}{r^2}
+\frac{(n_q)_T}{r}\cdot\omega
+(n_q\cdot n)w_0+\frac{(n_q)_T}{r}\cdot(\lambda\omega).
\tag{6}
\]
All coefficients in this normalized score are bounded by a constant depending on \(K_*\). The extra fixed vector noise \((w_0,\lambda\omega)\) has norm \(O(\epsilon)\). The actual margin becomes exactly \(\gamma'= \gamma/r^2\). Thus its residual-to-margin mean ratio obeys the same bound as the original ten-equation stock:
\[
\mathbb E\epsilon/\gamma'=\mathbb E\delta/\gamma ,
\]
with the usual inverse-mass factor when passing to a conditional substock. No hidden \(r^{-1}\) is lost in the score margin. For this query subfamily we have reduced to rank-four approximate quadratic evaluation on a **noncollapsed** \(S^2\) and bounded-coefficient vector noise of the same normalized residual scale.

## 4. Consequence for already controlled normalized limits

The local four-dimensional-complement proofs already established for \(S^3\) apply to this normalized \(S^2\) setup, with its additional vector noise \(O(\epsilon)\). The reason is explicit, not merely an appeal to dimensional similarity:

- For simple zero and one-dimensional tangent-kernel limits, the moving derivative IFT and the order-at-most-four noncanceling sphere evaluation jets work identically with one fewer normal coordinate. Their output is either a squared-distance anchor or a cubic physical feature polynomial plus actual residual vector error. For the latter append the extra vector noise in (6) as extra zero graph coordinates with error \(O(\epsilon)\), and use the cubic-vector mean proof. For a squared-distance anchor on \(S^2\), its two actual tangent coordinates approximate the sphere up to the radial error \(1-\omega\cdot\omega_a=\|\omega-\omega_a\|^2/2\), which is \(O(\epsilon)\). Appending the vector noise still gives the two-base-vector-noise mean theorem. This also treats any group of normalized residual bounded below by a fixed positive constant, choosing a fixed reference; the sphere diameter is bounded.

- At a normalized zero of tangent-kernel dimension two, both sphere tangent dimensions are in the kernel, so the primary implicit missing-normal row is unnecessary. The same value/slope minimum on the actual two-dimensional sphere chart and the same symmetric-square compression map give the previous **c2_moving_rank4_injective_K2**, **c2_moving_K2_rank2_definite_and_quartic**, and **c2_moving_K2_quartic_curvature_endpoint** arguments. Their proof only requires a bounded smooth two-key physical chart, the actual second-key graph approximation, and actual physical corrections of order the residual. Append the extra noise in (6) to that feature map as additional zero graph coordinates; its actual error is \(O(\epsilon)\) and derivative bounds on the smooth feature map are unchanged. All pairwise two-key approximations and the physical curvature lemma continue to hold.

Thus if the normalized limiting four-space on \(S^2\) has only zeros of tangent kernel zero or one, or dimension two with compressed line outside the tangent symmetric square or a tangent rank-two line, the original near-normal score subfamily (5) has a linear mean net. The constants persist in a neighborhood of each such normalized limiting four-space by the same compactness/sequence argument. Conditional logarithmic cost and equal threshold shares handle the bounded number of the normalized-local groups and the original high residual group.

The only normalized limiting two-kernel block outside this consequence is the genuine rank-one tangent line. We show it produces precisely the previously identified parabolic core, rather than a new collapsing geometry.

## 5. Exact shared-coefficient two-ordinate form at a normalized rank-one limit

Fix a normalized limiting zero \(\omega_0\in S^2\) with its exceptional tangent direction and its independent second tangent key direction. Choose the physical plane-pole direction \(e_3\in n^\perp\) tending to \(\omega_0\); the normalized tangent frame \(e_1,e_2\) tends to these two chosen key directions. Define
\[
x_+=dn+r e_3,\qquad x_-=dn-r e_3,\qquad
a=-x_-=-dn+r e_3,\qquad e_h=r n+d e_3.
\]
The vectors \(e_1,e_2,e_h\) are an orthonormal tangent frame perpendicular to the stereographic base \(a\). Stereographic projection from actual sphere pole \(x_-\) at the **full \(S^3\)** gives
\[
x=\frac{2\zeta+(1-\|\zeta\|^2)a}{D},\qquad
r\zeta=u e_1+v e_2+(d+w)e_h ,
\tag{7}
\]
where on a fixed local normalized neighborhood
\[
\bar D=r^2D=1+L+2dw+w^2,\qquad L=u^2+v^2,
\quad c_0\le\bar D\le C_0 .
\]
Indeed \(1+a\cdot x=1-d(n\cdot x)+r e_3\cdot x_T\asymp r^2\) here, away from the opposite normalized pole. Directly substituting into the plane row gives
\[
w=\bar D(n\cdot x-d)/(2r^2)=O(\epsilon).
\tag{8}
\]
The actual primary keys \(u,v\) are those in this full-chart identity, not obtained by replacing the original point by the plane-sphere point.

Write \(Z=(1,u,v,L)\) and let \(J=[(1,x_+),(0,2r e_1),(0,2r e_2),(1,x_-)]\). Its columns are \(T\) times the standard four-by-four normalized \(S^2\) stereographic numerator map (rotated to the chosen frame). The exact identity from (7) is
\[
\bar D X=J(1,u,v,L+2dw+w^2)+2rw(0,e_h).
\tag{9}
\]
The smallest singular value of \(J\) is comparable to \(r\): the first/last columns have squared norm two and inner product \(2d^2\), and the other orthogonal columns have length \(2r\). Thus its Euclidean pseudoinverse is \(O(1/r)\), and
\[
J^\dagger\bar D X=Z+O(\epsilon).
\]
It is important to use this well-conditioned \(O(1/r)\) pseudoinverse, not insist that it annihilate \(e_h\); the latter direction approaches the plane and that different left inverse could lose another power of \(r\). The term \(2rw(0,e_h)\) costs only \(O(w)\) under the true pseudoinverse. In combination with (3)–(4), and \(J=T\) times the invertible normalized stereographic numerator map, this shows \(ZZ^{\mathsf T}\) is within \(O(\epsilon)\) of the pullback of \(\widetilde W_j\) in its four scalar homogeneous keys.

At the limiting rank-one tangent block the pulled-back space has the same exact four-pivot form (7) in **c2_moving_rank1_exact_parabolic_normal_form** (base, two first key derivatives, and second jet in exceptional direction). In \(S^2\) the compression-kernel argument proves this compatibility immediately because the full first jet of dimension three already lies in the four-space. So the same bounded pivot inverse and the \(v^2\) relation solve
\[
L=\alpha u^2+\beta_0+\beta_1u+\beta_2v+e_L,\qquad
|e_L|\le C\epsilon,\quad \alpha\to1 .
\tag{10}
\]

Multiply the *actual original* score by the positive \(\bar D/r^2\). Using (9), all coefficients from \(n_q\cdot x_\pm-k\), from \(2r n_q\cdot e_1,2r n_q\cdot e_2\), and from \(2r n_q\cdot e_h\), are divided by \(r^2\). Every coefficient is uniformly bounded for the near-normal family (5): \(n_q\cdot e_h=r(n_q\cdot n)+d(n_q\cdot e_3)=O(r)\), and \(n_q\cdot x_\pm-k=O(r^2)\) as above. In particular the coefficient of \(L\) and of \(w^2\) is exactly the same. Upon using (10) and absorbing \(2dw\) into the independent linear height term, the exact score has the form
\[
\boxed{\quad
\frac{\bar D}{r^2}(n_q\cdot x-k)
=A u+B v+C_*(u^2+H_2)+D_*H_1+K_*,
\quad
 H_1=w,\quad H_2=(e_L+w^2)/\alpha,\quad
 |H_1|+|H_2|\le C\epsilon .
\quad}
\tag{11}
\]
Its strict margin is at least \(c_0\gamma/r^2\) by the true positive denominator. The residual ordinates are fixed actual data, and the second shares the parabolic coefficient exactly, just as in the fixed/noncollapsed moving rank-one normal form. This works despite the original affine plane collapsing to a point. If the normalized rank-one core admits the uniformly logarithmic mean net estimate needed for conditional subgroups, it would therefore also resolve this near-normal full-first-jet subfamily. One may instead restrict to groups of positive limiting population and use an endpoint theorem with a fixed budget constant.

For original spatial normals with \(\|(n_q)_T\|/r\) unbounded, the normalized score coefficients in (6) and (11) are not uniformly bounded. The preceding near-normal proof does not cover them. We make no full moving-ten-equation endpoint claim.

## 6. Exact replay of a true collapsing family

The exact controls use a normalized exceptional rank-one four-space on unit \(S^2\), push it to a physical plane sphere of radius \(r\to0\) (optional moving coefficient perturbations in the normalized space), and produce actual full-\(S^3\) sites with the true scaled stereographic keys (7), \(w\ne0\). Exact rational Gram determinants give true original residuals, as well as residuals of same-key projected normalized \(S^2\) evaluations. All plane, pole, denominator, shared-coefficient score identities and the \(O(\delta/r^2)\) noise inequalities are checked directly. The physical four-spaces have the full first-jet limit, verified via explicitly rescaled independent basis vectors, so this is not an artificially unscaled rank-one family. The proof and controls distinguish the uniform near-normal coefficient bounds from the more transverse query regime.
