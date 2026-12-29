# Uniform non-five-circle anchor geometry with drifting double-root center

The fixed seven-direction, no-five-circle theorem extends to an entire compact **moving geometry** class without a prescribed \(O(h)\) convergence rate to any fixed shape. This is necessary even when directions stay well separated: an actual double-root critical point can drift by order \(\sqrt h\), much larger than the physical diameter protection scale \(h\).

## 1. Uniform hypotheses and result

Use the original seven-equation weighted actual-anchor reconstruction with error \(O(e_i h^3)\), \(h=\sqrt\gamma\), bounded first mean of \(e_i\ge1\), and seven actual anchors. For each bank choose an actual affine reference three-plane \(n\cdot x=c\) with \(\rho=\sqrt{1-c^2}\ge\rho_0>0\), and assume its seven actual anchor heights \(z_j=n\cdot a_j-c\) have magnitude \(O(h)\). Its plane, orthonormal frame, and offset may vary with the bank. Rotate each frame to identify \(n^\perp\) with the same three-dimensional direction space. Let \(p_j\) be the true unit radial projections of the anchors into that direction space.

Assume the moving direction lists have a fixed pair separation \(\|p_j-p_l\|\ge d_0>0\) for \(j\ne l\). Also assume that for every five-subset of projected directions, the largest absolute determinant of the four homogeneous affine rows \((1,p_j)\) over its four-subsets is at least \(v_0>0\). This is exactly a uniform exclusion of approaching a five-point affine plane. Under these assumptions there is a common \(O_{\rho_0,d_0,v_0}(R)\) all-direction margin-separated strong net, with constants also depending on the fixed moment and anchor-height constants but **not** the bank's geometric movement or numerical precision.

## 2. Compactness and exact actual row adjustment

Suppose the conclusion were not uniform and choose a sequence of banks with net-size ratio to \(R\) unbounded. We may take \(h\to0\), since for margins bounded below a fixed-diameter finite partition of the unit sphere into cells smaller than the margin gives an absolute bound on a strong net (select one label per occupied cell). Rotate the frames as described and pass to a subsequence of direction lists converging to a fixed seven-tuple \(p_j^\infty\). By the separation and determinant conditions the limit directions are distinct and no five are coplanar. Their pure quadratic reference evaluation has rank seven, and their two independent pure reference equations have a real common zero set consisting of simple points and at most one genuine double point, by the preceding no-five-circle theorem. In particular those assertions hold for the subsequence's arbitrary limit, without assuming any rate of convergence.

Write \(y_i=\operatorname{proj}_{n^\perp}x_i/\rho\), \(z_i=n\cdot x_i-c\), in each bank. Its actual anchor coordinates satisfy \(y_j\to p_j^\infty\) because their heights are \(O(h)\) and the sphere radius is bounded below. The seven fixed invertible reference feature columns therefore permit exact adjustment of the two pure reference rows to actual rows \(P_{\nu,h}(y)\) vanishing at all seven actual anchors, with coefficient correction \(o(1)\), not necessarily \(O(h)\). The original coefficient norms are uniformly bounded. For the actual stock,
\[
                 |P_{\nu,h}(y_i)|\le C e_i h^3,\qquad
                             |z_i|\le C e_i h.                  \tag{1}
\]
Labels with \(e_i h\ge\epsilon_0\) again have the actual diameter-layer protection. For the remaining labels, the normalized radial directions \(p_i=y_i/\|y_i\|\) exist and have pure limit row residual at most \(C e_i h+o(1)\) by the true radius formula. The same fixed small-error cutoff and sufficiently late subsequence therefore localize all low-error labels to fixed small disjoint neighborhoods of the real roots of the two limit rows.

For each such neighborhood choose the same reference semialgebraic local direction chart as in the preceding theorem. In that chart define the actual rows
\[
               f_{\nu,h}(u,v,z)=P_{\nu,h}(R_c(z)p(u,v)/\rho),
                    \qquad R_c(z)=\sqrt{1-(c+z)^2}.
\]
All fixed-order derivatives are uniformly bounded in the prescribed small height box, because the radius has a fixed positive lower bound. By passing to a further subsequence of offsets \(c\) if desired, they converge in fixed-order derivatives to the corresponding limit functions. At any actual label the two values in (1) are the actual physical errors. The required new step is to use centers that move with the bank, rather than claiming reference root displacements are \(O(h)\).

## 3. Simple roots: recenter on the bank's actual root at zero height

At a simple limit root the two actual angle derivatives remain a uniformly invertible Jacobian in a small box. The implicit function theorem, using uniform derivative continuity near the fixed limit point, supplies an actual common root \((u_h(z),v_h(z))\) for each sufficiently small height \(z\), uniquely in that box, with Lipschitz constant in \(z\) uniformly bounded. In particular its displacement from its own zero-height position is \(O(|z|)\); its displacement from the fixed limit root need only be \(o(1)\).

For any low-error label localized to a smaller such box, the uniform local metric bound gives distance \(O(e_i h^3)\) of its angles from this root at its true height. This follows by integrating the uniformly invertible reference derivative plus a small derivative perturbation on the convex angular domain, or equivalently the local inverse-function estimate. The label's actual physical distance to the bank's zero-height common-root sphere point is therefore
\[
                         O(e_i h^3+|z_i|)=O(e_i h).
\]
The usual diameter-layer first-moment theorem applies with this moving center. It requires a fixed center *within the bank*, not a globally fixed reference point across banks.

## 4. The genuine double root: critical center may drift substantially

For the one possible double limit point, solve the first actual row \(u=\psi_h(v,z)\) as before using its uniform nonzero \(u\) derivative. The reduced actual function \(g_h(v,z)\) has \(g_{h,vv}\) of fixed sign, magnitude bounded below, and all relevant derivatives bounded on a small box by the strict nonzero eliminated second derivative of the limit. Its critical point \(v_h(z)\) (root of \(g_{h,v}\)) exists uniformly in this box for all small heights. At zero height it may drift from zero by \(o(1)\), much larger than \(h\). But implicit differentiation of the actual critical-point equation gives
\[
                         \frac{\partial v_h(z)}{\partial z}
                                  =-\frac{g_{h,vz}}{g_{h,vv}},
               \qquad |v_h(z)-v_h(0)|\le C |z|.                 \tag{2}
\]
The bound is uniform and uses no derivative in the bank parameter \(h\). Also
\[
                              |g_{h,v}(v,z)|\ge c |v-v_h(z)|
\]
by the uniform second derivative.

At a true low-error label the first-angle correction is \(O(e_i h^3)\) by (1), and \(|g_h(v_i,z_i)|\le Ce_i h^3\). Set \(r_i=|v_i-v_h(z_i)|\). When \(r_i<h\), its true physical distance to the bank's center
\[
            R_c(0)\,p(\psi_h(v_h(0),0),v_h(0)) + c n
\]
is \(O(e_i h)\), because of (2), the uniform Lipschitz first-row graph, and \(|z_i|\le C e_i h\). Nothing requires this center itself to be close to the fixed limit root at rate \(h\).

When \(r_i\ge h\), the old fixed-height IVT correction is unchanged: the reduced error is \(O(e_i\gamma r_i)\), derivative magnitude at least \(c r_i\), and its variation over interval \(K e_i\gamma\) is small relative to \(r_i\) after fixing the low-error cutoff. This gives a regular true joint root with physical error \(O(e_i\gamma)\). Its bounded-format actual joint regular-zero curve pieces have the previous first-moment curve net.

Thus the finite moving diameter parts and the actual regular-curve parts give a common \(O(R)\) in the chosen subsequence with constants fixed by its limit. This contradicts the supposed unbounded ratio. Compactness proves the asserted uniform guarantee on the entire quantitative separated no-five-circle geometry class.

This leaves the genuine coalescing direction, five-circle approach and shrinking reference sphere cases, and does not assume their constants are uniform.

## 5. Exact nonrigid drift control

Use the preceding genuine seven-root double-intersection example, with no five coplanar, but now rotate the seven reference directions differently in the first-two-coordinate plane by rational half-angle parameters \(j\sqrt h/17\). These are not a rigid movement of the list. The north-pole tangent point stays fixed, while the other directions independently move on scale \(\sqrt h\). Use \(h=2^{-20},2^{-40}\), independently varied actual heights at \(s=h/2\), and actual quadratic rows adjusted to vanish on all seven real perturbed anchors. The drift/h ratios are 1,024 and 1,048,576. The minimum over five-subsets of the largest determinant among their four-subsets remains above \(0.1696\) in both banks.

At the actual north-pole first-row zero, the eliminated derivative \(g_{h,v}(0,0)\) has magnitude asymptotic to \(0.1216\sqrt h\), while the eliminated second derivative stays close to \(-6/41\). Its first derivative divided by \(h\) has magnitude about 124 and 127,557 in the two banks, so the old fixed-root \(O(h)\) critical displacement assertion would fail. Uniform upper and lower second derivatives show the actual zero-height critical point drifts on the same order \(\sqrt h\); the moving-center proof uses only its Lipschitz variation with height, not its limiting displacement. This exact derivative control illustrates the distinction independently of a numerical minimization.

Across two banks there are 42 actual moving five-subset volume checks, 18 true sites, 72 exact weighted basis volumes, 126 Cramer bounds, 18 reconstructions, 28 actual exact-row zeros, 36 true original physical row residual tests and 648 exact score-margin checks. The separate preceding same-height branch-root controls are retained in the replay, clearly independent of the actual weighted banks.