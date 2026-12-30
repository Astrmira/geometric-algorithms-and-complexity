# Moving full-first-jet normalization: exact secondary finite types and a curvature-dominant rank-two endpoint

This extends **c2_moving_full_firstjet_constant_block** and **c2_rescaled_firstjet_simple_matrix_limits**. The earlier latter note already established the regular and simple quadratic rank-two endpoint in its original maximal-block normalization, including the explicit regular and quadratic examples. Here we retain that baseline while adding a joint value-slope minimizing normalization that rules out derivative rank zero at any secondary root, a finite higher-type classification (including independent quartic second/third graph directions), explicit actual multiple-root controls, and two new query subfamilies for cubic/quartic roots. It does not solve the rank-one secondary derivative or all transverse directions at the multiple roots.

## 1. Joint minimizing scale and the true normalized quadratic map

Fix a limiting rank-four space \(W_0\) which is the complete first jet at an exact sphere zero \(x_0\). Work in the actual primary tangent chart \(x(y)=\sqrt{1-\|y\|^2}x_0+y\), \(y\in T_{x_0}S^3\cong\mathbb R^3\), on a fixed small ball. For moving \(W_j\to W_0\), put \(G_j(y)=\pi_{W_j^\perp}V(x(y))\), in the fixed sphere-restriction Hilbert space. These maps converge in any fixed \(C^k\) norm. At the origin of the limit, \(G_0=DG_0=0\), and the quadratic coefficient map
\[
Q:\operatorname{Sym}^2(\mathbb R^3)\longrightarrow W_0^\perp
\]
is injective: compress the unprojected quadratic jet into \(X_0^\perp\) as in **c2_moving_rank4_injective_K2**. The compression is precisely the specified tangent symmetric matrix, whereas all of \(W_0\) has zero compression. In particular \(Q(h)\) has norm at least \(c\|h\|^2\), and this directional lower bound persists about all points in the small primary chart for nearby systems. The exact limit has the unique zero \(x_0\).

Minimize
\[
y_j\in\arg\min_{y}\max\{\|G_j(y)\|^{1/2},\|DG_j(y)\|_{\rm op}\},\qquad
s_j=\max\{\|G_j(y_j)\|^{1/2},\|DG_j(y_j)\|_{\rm op}\}
\]
on the small closed ball, as in that earlier two-kernel proof. Then \(s_j\to0,\ y_j\to0\), the minimizer is interior eventually, and Taylor absorption gives
\[
\|y-y_j\|^2\le C(s_j^2+\delta_j(x)).
\tag{1}
\]
Here the actual residual is \(\delta_j=\|G_j(y)\|\), since there is no first implicit graph step. If \(s_j=0\) the squared physical distance is already \(O(\delta_j)\), and high residual sites \(\delta_j\ge\eta s_j^2\) similarly use the main spherical squared-distance mean estimate. Outside the fixed primary patch the limit residual is bounded away from zero, so it also uses this estimate. Thus consider \(s=s_j>0\) and low actual residual, bounded normalized coordinates \(v=(y-y_j)/s\). After extracting a subsequence of the normalized constant and linear terms,
\[
F_j(v)=s^{-2}G_j(y_j+s v)\longrightarrow F(v)=A+Bv+Q(v)
\tag{2}
\]
in every fixed \(C^k\) norm on bounded domains. This is the genuine actual quadratic expansion, not a simulation in unrelated coordinates.

The normalized zero set has at most four distinct real points, since injectivity of \(Q\) makes all six degree-two monomials affine combinations modulo the zero equations. All polynomial restrictions then reduce to affine functions by multiplication induction. Any five distinct real points admit independent polynomial indicator functions by affine-product interpolation. Also every exact normalized zero \(v_*\) has \(\|DF(v_*)\|\ge1\): evaluate the joint minimization objective at \(y_j+s v_*\) and use \(F_j(v_*)\to0\), \(DF_j(v_*)\to DF(v_*)\). In particular the derivative has rank one, two, or three, never zero. The bounded low-residual stock can be restricted to a fixed finite set of neighborhoods of these zeros by taking \(\eta\) sufficiently small once the limit (2) is chosen.

Write the actual normalized residual of a site as \(\epsilon=\delta/s^2\). The physical map over **all three actual normalized keys** is
\[
\Psi(v)=x(y_j+s v).
\]
Its \(k\)-th derivatives are \(O(s^k)\) on the common bounded domains, and its physical tangent components are affine functions of these three keys. The only nonlinear physical coordinate is the scalar radial height \(\mathcal H(v)=\sqrt{1-\|y_j+s v\|^2}\).

## 2. Secondary finite-type classification

At a regular normalized zero (rank three), three independent output rows and the parametric IFT give moving anchors and normalized distance \(O(\epsilon)\). After multiplying by \(s\) the squared physical distance is \(O(s^2\epsilon^2)=O(\delta)\).

At a rank-two normalized zero, choose fixed orthonormal coordinates \(t,q_1,q_2\) about \(v_*\), with long direction \(\ell\) the derivative kernel and the other two directions orthogonal to it. Solve two independent rows for a graph \(q=b_j(t)\in\mathbb R^2\), on a fixed common interval. The moving graphs converge in \(C^k\) to \(b_0\). Every actual normalized site in this neighborhood retains its actual \(t,q\), with
\[
\|q-b_j(t)\|\le C\epsilon,\qquad \|F_j(t,b_j(t))\|\le C\epsilon .
\tag{3}
\]
Use fixed vectors of the normal two-space \(\alpha,\beta,\chi\) such that the exact limit graph expansion is \(b_0(t)=\alpha t^2+\beta t^3+\chi t^4+O(t^5)\). The constant and first coefficient vanish. Let \(D=DF(v_*)\) on these coordinates and \(I=\operatorname{im}D\), of dimension two. The projected vector coefficients along the limit graph at orders two, three and four are respectively
\[
D\alpha+Q(\ell,\ell),\quad
D\beta+2Q(\ell,\alpha),\quad
D\chi+2Q(\ell,\beta)+Q(\alpha,\alpha).
\tag{4}
\]
Here \(Q(\ell,\alpha)\) is the symmetric polarization of the homogeneous map \(Q\).

If the quadratic coefficient is zero, injectivity of \(Q\) forces \(\alpha\ne0\) and \(I\) contains \(Q(\ell,\ell)\). If the cubic coefficient is also zero, \(I\) contains \(Q(\ell,\alpha)\), which is independent by the full symmetric-square injection and \(\alpha\perp\ell\). These two vectors span \(I\), and the two actual normal coefficient vectors \(\alpha,\beta\) are independent because the derivative on the normal two-space is injective. The fourth coefficient cannot vanish: its vanishing would put \(Q(\alpha,\alpha)+2Q(\ell,\beta)\) in that image span, and by injectivity of \(Q\), compression of the corresponding symmetric coefficient matrices onto \(\ell^\perp\) would give \(\alpha\alpha^{\mathsf T}=0\), impossible. We have proved:
- every rank-two secondary graph has first nonzero residual order \(m\in\{2,3,4\}\);
- in both cubic and quartic cases \(b_0''(0)\ne0\);
- in the genuine quartic case \(b_0''(0)\) and \(b_0'''(0)\) are independent.

Choose one scalar residual coordinate with \(m\)-th derivative bounded away from zero on a common small interval; by \(C^k\) convergence the same bound persists for the moving scalar graph residual. The Rolle sign/monotonic partition and finite-difference argument of **c2_moving_rank4_injective_K2**, §4, gives a bounded number of graph anchors \(t_a\) with
\[
|t_i-t_a|^m\le C\epsilon_i
\tag{5}
\]
on the corresponding label groups. If \(m=2\), the physical squared distance to the moving actual graph anchor is \(O(s^2\epsilon)=O(\delta)\), by (3), the Lipschitz bound of the graph, and the physical map derivative \(O(s)\).

Thus the already established regular/second-order full-jet endpoint of **c2_rescaled_firstjet_simple_matrix_limits** also follows in this joint-minimum normalization: **all** normalized full-jet limit sequences whose secondary zeros have rank three or rank two of order two have the uniform local bare first-moment linear-net endpoint. For a fixed normalized leading model of this kind the constants persist in its coefficient neighborhood, by the same subsequence contradiction argument with the fixed finite zero cover. This includes many genuine linear-dominant moving full-jet families. No such conclusion for rank-one derivative zeros follows from this paragraph. Their two-dimensional kernel can have an exceptional tangent rank-one quadratic cancellation; a second singular rescaling can occur.

## 3. The small transverse-derivative directions at cubic/quartic rank-two roots

Use either \(m=3\) or \(4\) root above, and the actual physical feature map \(\Psi(t,q)\) of all three keys. Choose the common transverse derivative matrix \(A_*=\partial_q\Psi(t_*,b_j(t_*))\), and physical query coefficient unit vector \(n\). Restrict for now to
\[
\|n^{\mathsf T} A_*\|\le K s^2 .
\tag{6}
\]
The vector function \(\xi(t)=\Psi(t,b_j(t))\) has \(\xi-A_a b_j\) fourth derivative \(O(s^2)\) on the common interval, where \(A_a=\partial_q\Psi(t_a,b_j(t_a))\). Exactly as in the small-derivative branch of **c2_moving_K2_quartic_curvature_endpoint**, let \(T_3\) denote third Taylor at an anchor (5). Then
\[
\begin{split}
x_i&=T_3\xi(t_i)+A_a\eta_i+e_i,\\
\eta_i&=q_i-T_3 b_j(t_i),\qquad
s^2\|\eta_i\|+\|e_i\|\le C\delta_i.
\end{split}
\tag{7}
\]
The Taylor bound uses \(|t_i-t_a|^4\le C\epsilon_i\), which follows from (5) for \(m\le4\) on a bounded local interval. For the actual off-graph correction integrate \(\partial_q\Psi-A_a=O(s^2)\) along its actual two-dimensional transverse segment, retaining both true transverse keys. By (6) and the derivative variation \(O(s^2)\), the actual query is a cubic key plus bounded-coefficient vector noise \((s^2\eta_i,e_i)\) at scale \(\delta_i\). Apply the cubic-vector-noise mean theorem with finite anchors and conditional logarithmic cost. All such small-derivative queries have a linear net. This treats arbitrary direction of the small transverse vector, not just the coefficient on one chosen normal direction.

## 4. A new three-base radial paired-projection lemma for the curvature-dominant directions

We now prove another subfamily can be handled on the genuine actual three-key chart. The key extra fact is that the physical sphere chart has **only one nonlinear coordinate**, its radial height \(\mathcal H(t,q)\). A pointwise affine approximation in three base keys with error \(O(\rho)\) alone would not imply the desired logarithmic bound. We instead bound the radial residual's metric variation on each shallow pool and then interpolate between subboxes, reducing the original separated scores exactly to 3D halfspaces.

Fix a small local interval at this secondary root with one component of \(b_j''\) bounded away from zero (possible since \(\alpha\ne0\)). By further shrinking, it holds throughout the interval, with fixed sign. Let \(A=n^{\mathsf T}A_*\in\mathbb R^2\). Consider the dominant-curvature test subfamily with
\[
\|A\|>K s^2,\qquad
|A\cdot b_0''(0)|\ge c_* \|A\|
\tag{8}
\]
for fixed positive \(c_*\), and \(K\) sufficiently large in terms of the uniform constants. Shrink the common interval and take sufficiently near the limit so that the second condition persists with a smaller constant and fixed sign along \(b_j''(t)\). Then \(f(t)=(n\cdot \xi(t)-k)/\|A\|\) on the graph has second derivative satisfying either \(c\le f''\le C\) or \(-C\le f''\le-c\). This follows from
\((n\cdot\xi)''=n^{\mathsf T}\partial_q\Psi\, b_j''+O(s^2)\), and transverse derivative variation \(O(s^2)\). On a pointwise layer \(\delta_i\le\rho\), let \(\epsilon=\rho/s^2\) and \(w=\sqrt\epsilon\). The actual normalized score differs from \(f(t_i)\) by at most \(C\epsilon\), because (3) and the exact actual off-graph score derivative have coefficients at most \(\|A\|+Cs^2\). This is the same one-dimensional curvature condition as §4 of **c2_moving_K2_quartic_curvature_endpoint**.

Therefore its purely combinatorial convex/concave localization proof applies with no change, even though \(q\) now has two components. On every restriction of \(m\) labels and fixed shallow depth \(L\), all co-hit pairs lie either in directly enumerated exception pairs of total \(O_L(m)\), or in candidate pools of total membership \(O_L(m)\). Each pool is either a single close key interval of width \(O(w)\), or the union of one wide interval of width \(O(w)\) and one far narrow interval of width \(O(\epsilon/\Delta)\), where the separation \(\Delta\gg w\). Its proof uses only actual score perturbations and normalized scalar convexity/concavity; the finite-dimensional transverse error vector plays no role in rank-window selection.

### 4.1 Close pools: affine scaled coordinates and actual radial interpolation

For a close interval choose a graph key \(u\) in that interval, and let \(\mathcal L_0\) be the first affine Taylor polynomial of \(\mathcal H\) at \((u,b_j(u))\). On the pool use the following **affine coordinates in the actual normalized primary keys**:
\[
\tau=(t-u)/w,\qquad
\theta=\frac{q-b_j(u)-b'_j(u)(t-u)}{\epsilon}.
\]
They occupy a bounded box, by (3) and bounded second derivative of \(b_j\), since \(w^2=\epsilon\). In this box the radial difference \(\mathcal R=\mathcal H-\mathcal L_0\) has Lipschitz constant \(O(\rho)\) in the three scaled affine coordinates. Indeed the gradient of \(\mathcal R\) in \(t,q\) is \(O(s^2 w)\) by the Hessian bound and the bounded physical key span; multiplying by \(w\) for the \(\tau\) coordinate (including the bounded \(b'_j(u)\) contribution) and by \(\epsilon\) for each \(\theta\) coordinate gives at most \(O(s^2w^2)=O(\rho)\) when \(w\le1\).

Partition the bounded scaled affine box into boxes of side at most \(c\min(1,\gamma/\rho)\); there are \(O((2+\rho/\gamma)^3)\) boxes, including every occupied label. On any pair of occupied boxes take the secant affine interpolant of their two representative \(\mathcal R\) values in these actual scaled affine coordinates, with gradient norm at most the Lipschitz constant \(O(\rho)\) and constant interpolation if the representatives coincide. Throughout the two boxes its difference from \(\mathcal R\) is at most \(\gamma/4\) for sufficiently small grid constant \(c\). The original sphere score is affine in the three actual tangent keys plus radial height coefficient of magnitude at most one. Thus this affine radial replacement preserves every original separated sign within the two boxes. The projected three-dimensional halfspace shallow-pair count on this union is \(O_L\) of its population, and summing the populations over pairs of boxes gives \(O_L(m_{\rm pool}(2+\rho/\gamma)^3)\).

### 4.2 Far pools: common scalar Hermite radial map

Write \(b=b_j\) for the two-component graph and choose actual keys \(u,v\) in the wide and narrow intervals, respectively, with \(|v-u|\asymp\Delta\). Use the scalar radial graph height \(h(t)=\mathcal H(t,b(t))\) and the two-dimensional gradient \(G=\partial_q \mathcal H(u,b(u))\). Let \(b_\ell\) be the component with second derivative bounded away from zero on the common interval. Define
\[
\lambda=
\frac{h(v)-h(u)-h'(u)(v-u)
-G\cdot[b(v)-b(u)-b'(u)(v-u)]}
     {b_\ell(v)-b_\ell(u)-b_\ell'(u)(v-u)} .
\]
The denominator has magnitude \(\gtrsim\Delta^2\), and the numerator is \(O(s^2\Delta^2)\) because \((h-G\cdot b)''=O(s^2)\) by the same chain-derivative cancellation as before. Let \(B=G+\lambda e_\ell\). The common affine approximation
\[
\mathcal L(t,q)=h(u)+[h'(u)-B\cdot b'(u)](t-u)+B\cdot(q-b(u))
\]
matches graph radial value and derivative at \(u\) and value at \(v\). Its residual \(\mathcal R(t,q)=\mathcal H(t,q)-\mathcal L(t,q)\) has \(\partial_q\mathcal R=O(s^2)\), all second partials \(O(s^2)\), and along the graph \(H(t)=\mathcal R(t,b(t))\) obeys \(H(u)=H'(u)=H(v)=0\), \(H''=O(s^2)\). This belongs to a **common fixed pool map**, not a query-by-query adjustment.

In the wide interval choose the actual affine coordinates of §4.1, with anchor \(u\). On their bounded box \(q-b(t)=O(\epsilon)\), and \(\mathcal R\) has Lipschitz constant \(O(\rho)\) in these coordinates: its normalized \(t\) partial is
\(w[H'(t)+O(s^2(\|q-b(t)\|+\|b'(t)-b'(u)\|))]\)
by the chain rule and second derivative bounds, hence \(O(s^2w^2)\); each transverse partial multiplies \(O(s^2)\) by \(\epsilon\). Its values are \(O(\rho)\). In the narrow interval instead take anchor \(v\) and width \(l=\epsilon/\Delta\):
\[
\tau=(t-v)/l,\qquad
\theta=\frac{q-b(v)-b'(v)(t-v)}{\epsilon}.
\]
Their box is bounded, because \(l^2\le O(\epsilon)\). Along the graph \(|H'(t)|\le Cs^2(\Delta+l)\), using \(H'(u)=0\); the same derivative calculation thus gives normalized Lipschitz \(O(s^2 l\Delta)=O(\rho)\), with all values \(O(\rho)\).

Now partition **each** window's bounded scaled affine box into the same \(O((2+\rho/\gamma)^3)\) classes as §4.1. For representatives from two boxes in the same window use its scaled secant interpolation of \(\mathcal R\). For two boxes in opposite windows, their actual \(t\) coordinates differ by \(\asymp\Delta\), regardless of the transverse coordinates. Match the two representative \(\mathcal R\) values by an affine function of \(t\) alone; its slope is \(O(\rho/\Delta)\), since both values are \(O(\rho)\). Within either subbox, the true \(t\) variation is \(O(c\min(1,\gamma/\rho) w)\) in the wide window or \(O(c\min(1,\gamma/\rho) l)\) in the narrow one. Both are much smaller than \(\Delta\), so the interpolation variation in each box is at most \(O(c\gamma)\), and the variation of the actual \(\mathcal R\) itself also at most \(O(c\gamma)\) by the scaled Lipschitz bounds. Choosing \(c\) small gives radial replacement error \(\gamma/4\) on this pair union. It is indeed affine in all actual three primary keys: the within-window interpolation uses affine scaled coordinates, and the cross-window interpolation uses actual \(t\).

Thus all shallow co-hit pair counts on the far pool satisfy the same \(O_L(m_{\rm pool}(2+\rho/\gamma)^3)\) hereditary estimate, using original separated signs on each pair union and the 3D halfspace shallow-pair bound. This is a stricter assertion than merely approximating a 4D cloud by an affine 3-flat with error \(O(\rho)\).

If \(\rho\gtrsim s^2\), all normalized primary keys are in a fixed bounded box and hence the actual physical stock has diameter \(O(s)\); the original main spherical two-box paired projection gives the same polynomial layer count directly. Thus no small-residual cutoff issue occurs.

### 4.3 Aggregation

The close and far pool memberships sum to \(O_L(m)\), so dominant-curvature queries (8) have hereditary pair count \(O_L(m(2+\rho/\gamma)^3)\) on each pointwise layer. Apply the main monograph **paper/geometric-transversals/chapters/11-paired.tex**, “Counting pairs,” to obtain pointwise size \(O((m/r)\ln(2+\rho/\gamma))\). Dyadic layers with geometric threshold shares give \(O(R\ln(2+M_1/\gamma))\), and in particular a uniform linear mean net for these queries. The small-transverse subfamily §3 and any finite partitions of root neighborhoods receive fixed absolute threshold shares as usual; their conditional logarithms sum properly.

Conditions (6) and (8) do not cover the family with a large transverse derivative vector nearly orthogonal to \(b_0''(0)\). This gap is real: in a genuine quartic normalized root its \(b_0''\) and \(b_0'''\) are independent, so a query can select the latter direction while cancelling the former. A different cubic-dominance geometry (or another argument) is needed; we do not infer full closure from the two covered regimes.

## 5. True physical normal-form controls

The exact first-jet graph models \(\langle V_0,D_i+s J_i\rangle\), with \(J_i\) the prescribed orthogonal compressed quadratic lifts, give actual normalized tangent matrix equations \(vv^{\mathsf T}-\mathcal L(v)\) to leading order. The following choices of \(\mathcal L\) yield real examples:
- \(\mathcal L(v)=\operatorname{diag}(v_1,v_2,v_3)\): four normalized exact zeros \(0,e_1,e_2,e_3\) all regular; genuinely linear-dominant blocks, constant block zero.
- \(v=(t,q,w)\), \(\mathcal L(v)=q\,e_2e_2^{\mathsf T}+w\,e_3e_3^{\mathsf T}\): rank-two derivative at zero, true secondary order two along \(q=w=0\).
- \(\mathcal L(v)=q\,e_1e_1^{\mathsf T}+w\,e_3e_3^{\mathsf T}\): rank-two derivative, order three along \(q=t^2,w=0\).
- \(\mathcal L(v)=q\,e_1e_1^{\mathsf T}+w(e_1e_2^{\mathsf T}+e_2e_1^{\mathsf T})\): rank-two derivative, graph \(q=t^2,w=t^3\). Residual tangent entries include \(tw=t^4\) and \(q^2=t^4\), genuine quartic.
- \(\mathcal L(v)=w\,e_1e_1^{\mathsf T}\): rank-one derivative, two-kernel exceptional horn \(w=t^2,\ q=O(t^2)\), not covered by the previous endpoints.

All lifts are genuine moving rank-four sphere-restriction spaces. Using normalized stereographic actual sphere coordinates at scale \(s\), their matched tangent residual matrix entries are exactly \(h^2s^2[vv^{\mathsf T}-\mathcal L(v)]\), where \(h=(1+s^2\|v\|^2/4)^{-1}\). The full residual differs from the matched quadratic lifts by \(O(s^3\|v\|^3)\), which is smaller than the tested quartic graph scale when \(s\ll |t|\). These are physical finite-type examples, not just formal polynomials. At least the rank-two examples have no simultaneous zero and zero derivative of their natural normalized model, so the joint minimizing scale is comparable to \(s\) along these families (bounded normalized center follows from the primary compressed estimate and the objective at the base point). An extracted normalized model after minimizing is a nonsingular affine recentering/rescaling of the displayed one, preserving its root types.

The exact replay verifies rank, literal compressed tangent entries, and full physical residual scale comparisons for these five regimes. A separate actual tangent-key radial interpolation replay tests the extra §4.2 paired projection, rather than substituting stereographic keys for true linear tangent keys.
