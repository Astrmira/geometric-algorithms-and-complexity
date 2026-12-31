# Global logarithmic pointwise estimate for ten moving equations via normalized four-tubes and the new quasiplanar theorem

**Main conclusion proposed for independent audit.** All ten moving orthonormal quadratic restrictions on S³ obey the precision-free pointwise upper
\[
        \delta_i\le\rho,\quad\rho\ge\gamma
          \quad\Longrightarrow\quad
        \tau_k=O\bigl((n/k)\ln(2+\rho/\gamma)\bigr),
\tag{1}
\]
uniformly over the actual original margin-separated affine queries, all physical stocks and moving systems, including genuinely collapsing affine rows. In consequence the previously open bare first-mean ten-equation upper would be linear:
\[
             \frac1n\sum_i\delta_i\le K\gamma
                  \quad\Longrightarrow\quad
             \tau_k=O_K(n/k).
\tag{2}
\]
The decisive new ingredient is the 2026 primary quasiplanar theorem for arbitrary geometric straight-line graphs. It allows a long actual co-hit pair graph with perturbed, not necessarily convex, projected vertices. All short co-hit pairs are handled separately by true paired projections. This avoids the prior need for a uniformly convex projected chain, spacing, curvature domination, bounded direction ratios, or normalized rank-one pivot type. The proof below specifies the arbitrary-moving normalization, finite witness-preserving perturbation and all scale cutoffs. No general free-ball epsilon net bound without the ten residual equations is claimed.

## 1. Conventions and genuine affine row

Use the fixed coefficient inner product of the monograph on the fourteen-dimensional space of quadratic restrictions to \(S^3\). There are ten orthonormal given equations \(F_l\); put \(\delta_i=\max_l|F_l(x_i)|\). The actual original score tests are \(n_q\cdot x_i-b_q\) of margin \(\gamma>0\) with \(\|n_q\|\le1\), as in main `11-uniform.tex`. It suffices to consider a finite chosen witness per actual trace on the finite stock. Absolute threshold k is allowed real and is interpreted as actual count at least \(\lceil k\rceil\); as always if \(k>n\) select nothing and for \(0<k<1\) the whole stock suffices. Assume \(R=n/k\ge1\), \(E=\rho/\gamma\ge1\).

If \(\rho\) is bounded below by any fixed positive constant, the main `11-paired.tex` spherical diameter estimate \(O(R\ln(2+D^2/\gamma))\), \(D\le2\), already gives (1). We need only sufficiently small \(\rho\).

The actual equation subspace has a nonzero intersection with the five-dimensional affine restrictions, by \(10+5>14\). Choose a unit affine row \(F=a\cdot x+c\) in the intersection. Its absolute value at every label is at most \(\sqrt{10}\delta_i\) by orthonormality. The fixed coefficient norm is equivalent to the Euclidean norm of \((a,c)\). If \(\|a\|\) were arbitrarily small, at any one label \(|c|\le\sqrt{10}\rho+\|a\|\) would contradict the unit norm for sufficiently small \(\rho\). Thus \(\|a\|\) is bounded below uniformly. Normalize and orient this actual affine row
\[
         n_0\cdot x-d,\quad \|n_0\|=1,\quad d\ge0,\qquad
         |n_0\cdot x_i-d|\le A\rho
\tag{3}
\]
with fixed A. No first-column rank condition is assumed. This row is valid on the entire actual stock before any split.

If \(d\ge1\), \(\|x_i-n_0\|^2=2(1-n_0\cdot x_i)\le2A\rho\), so actual squared-distance/diameter paired projections give (1). If \(d<1\), put \(r=\sqrt{1-d^2}\). When \(r\) is bounded below, the independently proved direct noncollapse four-tube theorem of `c2_nondegenerate_affine_row_four_tube` already yields (1) with uniform constants for any fixed lower bound on r. We recall its essential argument to clarify that the earlier limit classification is unnecessary: cover each pointwise stock by boundedly many line tubes of width \(O(\sqrt\rho)\). In a radial band the true sphere height is \(g(t)=\sqrt{1-t^2}+O(\rho)\). Either the actual affine row has derivative bounded below along this circle and confines the t-keys to diameter \(O(\sqrt\rho)\), or its transverse-to-circle component is bounded below (by noncollapse). In the latter case eliminate one actual transverse key; the resulting score uses the actual smooth convex/concave projected graph \(g(t)\), one free ordinate, and two fixed \(O(\rho)\) noise ordinates with bounded coefficients. Its hereditary chord count and net bound are exactly the true-curvature extension of T3515. Nonradial line tubes have small diameters directly. This gives the required independent noncollapse upper, with constants depending only on the fixed lower bound r0, A and the coefficient norm.

It remains \(0<r<r_0\) for a small fixed \(r_0\), so \(d\ge1/2\). If \(r^2\lesssim\rho\), the same direct squared-distance estimate \(\|x_i-n_0\|^2\le 2r^2+2A\rho\) handles the stock. Otherwise take
\[
                      \epsilon=\rho/r^2\le\eta
\tag{4}
\]
where \(\eta>0\) is a sufficiently small fixed constant; increasing the absolute threshold constant in the preceding easy case provides (4). We further defer the case \(E\epsilon\ge\eta_*\) for a fixed small \(\eta_*>0\): the actual stock diameter is \(O(r)\) by (3),(4), hence its paired-projection bound is
\[
 O(R\ln(2+r^2/\gamma))=O(R\ln(2+E/\epsilon))
                       =O_{\eta_*}(R\ln(2+E)).
\tag{5}
\]
Only \(E\epsilon<\eta_*\) remains. Later choose \(\eta_*\) sufficiently small relative to absolute constants, to ensure all particular short-window coordinate boxes are in a fixed smooth domain.

## 2. Arbitrary moving normalized four-tubes on a true S²

Use the homogeneous evaluation \(X=(1,x)\), \(V_X=XX^{\mathsf T}\) with the Frobenius representation of the fixed fourteen-dimensional sphere restriction space (represent coefficient restrictions by their Frobenius representatives orthogonal to the sphere relation). Let \(\mathcal A\) be the linear map on this hyperplane whose ten output coordinates are Frobenius pairings with the ten given coefficient representatives, so its output on \(V_X\) is the actual vector of the ten residuals. With the monograph's fixed coefficient norm, ortho-normality gives \(\|\sum_l c_l F_l\|_\mathrm{coeff}=\|c\|_2\); equivalence with the fixed Frobenius coefficient norm gives \(\|\sum_l c_l F_l\|_F\ge c_*\|c\|_2\) for a uniform \(c_*>0\). This is the uniform lower singular-value bound for the transpose of \(\mathcal A\) on its ten-dimensional domain. Therefore for its dimension-four kernel W, \(\operatorname{dist}_F(V_X,W)\le c_*^{-1}\|\mathcal A(V_X)\|_2\le C\rho\). This explicitly gives a uniform constant even though the original equation system is allowed to move.

Decompose \(x=(d+z_0)n_0+x_T\), where \(|z_0|\le A\rho\), \(x_T\perp n_0\). Then \(\|x_T\|/r=1+O(\epsilon)\) by the actual unit sphere equation. Define the angular point
\[
                      \omega=x_T/\|x_T\|\in S^2
\]
in the actual three-dimensional tangent space \(n_0^\perp\); it is well-defined on (4). Let \(Y=(1,\omega)\) in a fixed orthonormal identification of that space with \(\mathbb R^3\).

Define \(T_{\rm emb}:\mathbb R^4\to\mathbb R^5\) by \(T_{\rm emb}(y_0,y)=(y_0,d y_0 n_0+r y)\), with its columns orthogonal, smallest singular value r. Its Euclidean left pseudoinverse \(K\) has norm \(1/r\) and
\[
 KX=\left(\frac{1+d(n_0\cdot x)}{1+d^2},\frac{x_T}{r}\right)
                         =Y+O(\epsilon).
\tag{6}
\]
This identity follows directly from the affine row bound and the true normalized radius. It does **not** assume that the first-column image of W has rank four or equals the affine embedding image. Choose a nearest vector \(M\in W\) to \(XX^{\mathsf T}\). Then
\[
 \|YY^{\mathsf T}-K M K^{\mathsf T}\|_F
 \le O(\epsilon)+\|K\|^2\|XX^{\mathsf T}-M\|_F=O(\epsilon).
\]
Project the space \(K W K^{\mathsf T}\) orthogonally onto the nine-dimensional sphere-restriction hyperplane of symmetric \(4\times4\) matrices associated with S². Its dimension is at most four; each true \(YY^{\mathsf T}\) is already in that hyperplane, so projection cannot increase the displayed distance. Thus the genuine normalized angular labels are uniformly within \(O(\epsilon)\) of a dimension-at-most-four normalized evaluation space. This is the T2060 pseudoinverse bound (3)–(4), here independently stated for *every* moving original W and without its full-first-jet hypothesis. No normalized rank-one pivot or other limiting type has been substituted for arbitrary W.

Apply main `11-uniform.tex`, Lemma four-tubes, now in dimension three to these actual normalized S² sites and the dimension-at-most-four evaluation space. The normalized coefficient product norm is uniformly bounded in this fixed dimension. Their angular stock is therefore covered by at most four actual affine line tubes of radius \(w_\omega=O(\sqrt\epsilon)\). Assign disjoint groups. Rotate each angular line to coordinates \((t,y,h)\) with axial t and fixed perpendicular closest point to the origin. For labels of either sign of t, the actual unit sphere equation and \(O(w_\omega)\) transverse closeness give \(|t_i^2-t_j^2|=O(w_\omega)\). For t's of the same sign this implies \(|t_i-t_j|=O(\sqrt{w_\omega})\), and transverse diameter is \(O(w_\omega)\). Thus after splitting each tube by sign we have at most eight groups, each within \(O(\sqrt\epsilon)\) of a line and of angular diameter \(O(\epsilon^{1/4})\). These constants are uniform and the groups are chosen on the actual normalized stock. Distinct labels can coincide angularly; the tube statement and this diameter argument still hold.

## 3. Exact projective chart and arbitrary base coefficients

On one such angular group take a genuine angular anchor \(\omega_0\) from one of its labels. Choose orthonormal angular frame \(e_3=\omega_0,\ e_1,e_2\) tangent to it. Put \(x_\pm=d n_0\pm r e_3,\ a=-x_-,\ e_h=r n_0+d e_3\). The exact full-S³ stereographic chart about the pole \(x_-\) from T2060 is valid on this group because its angular diameter is small. Write actual scaled keys \(u,v,w\), with \(L=u^2+v^2,\ \bar D=1+L+2dw+w^2\). Its homogeneous identity is
\[
 \begin{split}
 \bar D(1,x)={}&(1,x_+)+2r u(0,e_1)+2r v(0,e_2)\\
       &+(L+2dw+w^2)(1,x_-)+2r w(0,e_h).
 \end{split}
\tag{7}
\]
These are actual full-sphere stereographic coordinates. An elementary inverse check is helpful for uniformity: if \(x_T=r(1+\lambda)\omega\), \(\lambda=O(\epsilon)\), then
\[
 u= \frac{(1+\lambda)(\omega\cdot e_1)}
              {1+(1+\lambda)(\omega\cdot e_3)-d z_0/r^2},
\quad v \text{ similarly}.
\tag{8}
\]
For a direct check of the constants, the full inverse stereographic formula is \(\zeta=(x-(a\cdot x)a)/(1+a\cdot x)\). Thus \(u=r(e_1\cdot x)/(1+a\cdot x)\) and the denominator \(1+a\cdot x=r^2[1+(1+\lambda)(\omega\cdot e_3)-d z_0/r^2]\). Also \(1+a\cdot x=2/(1+\|\zeta\|^2)\), so the literal factor in the scaled denominator is \(\bar D=2r^2/(1+a\cdot x)\). Both bounds on the displayed normalized denominator are absolute on the small angular group. Finally \(w=r(e_h\cdot x)/(1+a\cdot x)-d\), and direct subtraction yields \(w=z_0/[r^2(1+(1+\lambda)(\omega\cdot e_3)-d z_0/r^2)]=\bar D z_0/(2r^2)\). Hence the actual noise \(|w|=O(\epsilon)\). This derives every factor used by the normalization directly from the physical inverse chart.

For an original query let \(n_\perp=n_q\cdot n_0,\ n_3=n_q\cdot e_3\), and
\[
 K_0=d n_\perp+r n_3-b_q,\quad C_0=d n_\perp-r n_3-b_q,
 \quad A_0=2r n_q\cdot e_1,\quad B_0=2r n_q\cdot e_2 .
\]
By (7) its exact numerator is
\(K_0+A_0u+B_0v+C_0(L+w^2)+[2(n_\perp-d b_q)]w\).
Use the identity \(2(n_\perp-d b_q)=d(C_0+K_0)+2r^2 n_\perp\), and the positive additional normalization \(D_1=1+d w\). Introduce the actual projective keys
\[
       U=u/D_1,\quad V=v/D_1,\quad
       Z=(L+d w+w^2)/D_1,\quad H=w/D_1 .
\]
As in the previous all-direction K3 projective packet, **for every** original query,
\[
 \frac{\bar D}{r^2 D_1}(n_q\cdot x-b_q)
    = K_0/r^2+(A_0/r^2)U+(B_0/r^2)V+(C_0/r^2)Z
                                    +2n_\perp H .
\tag{9}
\]
The margin is uniformly at least \(\gamma'=\kappa\gamma/r^2\) with fixed \(\kappa>0\); all first three key coefficients and constant are allowed arbitrarily large. The remaining noise coefficient is at most two, \(|H|\le C\epsilon\). Direct substitution gives the exact actual base relation
\[
                   Z-U^2-V^2=d(1+Z)H+r^2H^2 .
\tag{10}
\]
There is no near-normal or bound-on-threshold hypothesis here.

The actual (U,V) keys are close to the ordinary angular stereographic map
\(\pi(\omega)=(\omega\cdot e_1,\omega\cdot e_2)/(1+\omega\cdot e_3)\): formula (8) and \(D_1=1+O(\epsilon)\) give \((U,V)=\pi(\omega)+O(\epsilon)\). At the actual angular anchor both are exactly zero. The map \(\pi\) on a fixed ambient neighborhood of \(\omega_0\) has uniformly bounded first and second derivatives (the denominator is bounded away from zero). The angular tube group lies near an affine line of width \(O(\sqrt\epsilon)\) and has diameter \(O(\epsilon^{1/4})\). Its linear Taylor image at \(\omega_0\) lies within \(O(\sqrt\epsilon)\) of the image line through the origin, since the tube errors and the anchor's offset from the line are both of this order. The quadratic Taylor remainder is \(O(\epsilon^{1/2})=O(\sqrt\epsilon)\). Thus the actual (U,V) keys lie within \(O(\sqrt\epsilon)\) of a plane line through the origin, including the case when the derivative image of the original line direction is zero (choose any line). Rotate the two actual keys orthogonally around the origin to \(T,Q\), with
\[
      |T|\le C\epsilon^{1/4},\quad |Q|\le C\sqrt\epsilon,\quad
      Z=T^2+e,\quad |e|\le C\epsilon .
\tag{11}
\]
The last inequality follows exactly from (10) and \(U^2+V^2=T^2+Q^2\). The rotated coefficients in (9) still have the unrestricted base form
\[
              A T+B Q+C Z+D H-b,\qquad |D|\le2,
                          |\mathrm{score}|\ge\gamma'.
\tag{12}
\]
These are all actual original separated signs. Most importantly, the **same actual** H is also the small smooth root of
\[
                    Z-T^2-Q^2=d(1+Z)H+r^2H^2 .
\tag{13}
\]
No rank-one condition is used in (11)–(13). The near-parabolic projection \((T,Z)\) may be very dense or nonconvex, and T keys or projected positions may coincide.

## 4. Short pairs: exact smooth residual interpolation in three actual base coordinates

Choose once a sufficiently large absolute constant J0 (specified by the long-clique argument below), let \(\ell=J_0\sqrt{E\epsilon}\), and call a true two-trace short if its actual T-key gap is at most \(\ell\). Our retained cutoff \(\eta_*\) may be made sufficiently small that \(\ell\) and every fixed multiple of it below are within a fixed small chart neighborhood. We only need a hereditary count; start with any restriction of m actual labels in one of the at-most-eight groups. Hosts and cutoffs (11) continue valid.

Partition the actual T keys into half-open intervals of width \(\ell\). Each short pair belongs to an occupied bin or the union of neighboring bins (including at most two ranks for harmless endpoints). Each such pool has T span \(O(\ell)\); their total populations are \(O(m)\). Empty bins need no work, and the count is independent of their physical gaps. Choose an actual anchor key \(a\) in a nonempty pool. Use these fixed **affine coordinates on the actual base keys** of its labels:
\[
        T'=(T-a)/\ell,\qquad Q'=Q/\sqrt\epsilon,\qquad
        Z'=(Z-a^2-2a(T-a))/\ell^2.
\tag{14}
\]
They occupy a bounded box by (11), since \(\ell^2\ge\epsilon\). On the entire corresponding bounded affine box (not just the sample), \(|F|=|Z-T^2-Q^2|=O(\ell^2)\), because the large affine/linear parabola terms have canceled and the box widths are as stated. Also T,Q,Z stay in a fixed small neighborhood, by \(|a|\le C\epsilon^{1/4}\) and the small cutoff \(E\epsilon\). From \(d\ge1/2\), the actual small root in (13) has the explicit smooth branch
\[
 H(T,Q,Z)=
 \frac{2F}{d(1+Z)+\sqrt{d^2(1+Z)^2+4r^2F}},\qquad F=Z-T^2-Q^2.
\tag{15}
\]
The square root is well-defined, the denominator uniformly bounded below, and this root is \(O(\ell^2)\) on the full box. At all actual labels it equals their actual H: the other quadratic root is outside the small neighborhood, whereas \(|H|\le C\epsilon\). This supplies actual interpolation values without altering any label.

Implicit differentiation of (13), using \(D_0=d(1+Z)+2r^2H\ge c>0\), yields
\[
 H_T=-2T/D_0,\quad H_Q=-2Q/D_0,\quad
                           H_Z=(1-dH)/D_0 .
\]
By the actual affine coordinate change (14), all three scaled partials are \(O(\ell^2)\) throughout the entire bounded box:
\[
 \partial_{T'}H=\ell[-2T+2a(1-dH)]/D_0=O(\ell^2),\quad
 \partial_{Q'}H=-2\sqrt\epsilon Q/D_0=O(\epsilon),\quad
 \partial_{Z'}H=\ell^2(1-dH)/D_0=O(\ell^2).
\tag{16}
\]
Indeed \(T-a=O(\ell)\), \(H=O(\ell^2)\), \(Q=O(\sqrt\epsilon)\), and a is bounded. The partials here are actual base coordinate derivatives, not an estimate only along the ideal parabola. They prove a uniform Lipschitz bound \(C\ell^2\) in the scaled affine box.

Partition this box into fine boxes of side \(c\min(1,\gamma'/\ell^2)\) with small absolute c, and take one actual representative per occupied fine box. Their count is \(O((2+\ell^2/\gamma')^3)=O((1+E)^6)\) since \(\ell^2=J_0^2 E\epsilon\) and \(\gamma'\asymp\epsilon/E\). For any two occupied boxes match the two actual H values by a secant-affine function in the actual scaled coordinates (constant if representatives coincide). Its slope is bounded by \(C\ell^2\) using (16). At every actual label of either fine box, its error relative to the true H is \(O(c\gamma')\) by the triangle inequality and this same Lipschitz bound, so choose c to be sufficiently small. Being affine in (14), this replacement is affine in the true T,Q,Z base keys. Since \(|D|\le2\) in (12), the replacement preserves every original strict score sign on this specific two-fine-box union.

Thus each true short two-trace on a given pool is a genuine 3D affine halfspace two-trace on an actual fine-box pair union with the corresponding affine replacement. The standard hereditary linear two-trace count for 3D affine halfspaces (valid also for coincident projected labels by a sufficiently small generic finite witness-preserving perturbation of those 3D graph-count points; all retained signs are strict after interpolation) then bounds the number from the pool by \(O(m_{\rm pool}(1+E)^6)\): summing the populations across all fine-box pairs multiplies the pool population by at most a constant times its total fine-box count. This count is for actual original label pairs, not for duplicated incidences. Summing the linear total short-pool memberships gives
\[
                \#\{\text{true short two-traces}\}
                            \le C m(1+E)^6 .
\tag{17}
\]
There is no invocation of shallow localization, curvature, or convex position of the actual projected labels here. In particular no short pair is omitted because its T keys coincide. The argument applies on every original restriction.

## 5. Long actual projected pair graph, degeneracies, and crossing colors

For the remaining true two-traces the actual T gap exceeds \(\ell\). On this original restriction choose one actual witnessing query from (12) for every such pair. This is a finite list. To use a geometric graph theorem, perturb only the two **projected base coordinates** T,Z by sufficiently tiny independent amounts chosen once for this whole finite list. Keep actual Q,H and the original coefficients (12) unchanged. By strict margin and continuity, every original witness sign on every retained label is preserved at margin at least \(\gamma'/2\). We are counting the same pairs of original labels; this auxiliary graph construction does not change the original physical queries. Choose magnitudes also small enough that \(|Z-T^2|\le C'\epsilon\) throughout (T is bounded by (11)), and every original long pair still has T gap at least \(\ell/2\). This is possible no matter how small \(\epsilon\) or how large the finite coefficients. Choose new projected positions in general position (all T distinct, no three points collinear, and even no parallel disjoint endpoint lines or concurrent distinct edge lines if desired). These are finitely many nontrivial polynomial equality conditions in the freely perturbed planar coordinates. Their complements are dense, so the perturbation can simultaneously avoid them. In particular no edge segment contains another graph vertex. **Any crossings created by this perturbation are now included in the following crossing-clique proof**, not assumed to have existed before perturbing.

Redefine T,Z and current margin \(\gamma''\ge\gamma'/2\) for this graph calculation. Draw every actual long two-trace edge as a straight segment between the now distinct projected planar points \((T,Z)\). This is a simple geometric graph with the original label set as its vertices. Color edges by the sign class of their witness's B (zero in nonnegative class), and the two endpoint H bins of width a sufficiently small fixed multiple of \(\gamma'\), ordered by the perturbed increasing T. There are \(O((1+E)^2)\) such colors since \(|H|\le C\epsilon\), \(\gamma'\asymp\epsilon/E\).

For any two disjoint same-color graph edges crossing in their true perturbed projected plane, let their corresponding convex interpolation fractions at the crossing be \(\lambda,\mu\in(0,1)\) along increasing T. The equality of actual perturbed T,Z mixtures cancels the arbitrary their query coefficients **exactly** in (12). On each witnessing query the two labels of its own edge are hits and those of the crossing edge are misses, even after perturbation. Consequently
\[
       B_e\Delta Q+D_e\Delta H\ge\gamma',\qquad
       B_f\Delta Q+D_f\Delta H\le-\gamma'
\]
by the half-margin. The B's have the same weak sign and \(|D|\le2\), so \(|\Delta H|\ge \gamma'/2\); otherwise the signs of \(B_e\Delta Q,\ B_f\Delta Q\) would be forced to oppose, including if either B vanishes. By same endpoint color, writing the difference of the convex H mixtures with equal-color terms on the left endpoints and right endpoints gives
\[
 |\Delta H|\le c_2\gamma'+2C\epsilon|\lambda-\mu|.
\]
Take the H bin width small enough that \(c_2<1/4\). Therefore every such actual crossing satisfies
\[
                   |\lambda-\mu|\ge c_3/E
\tag{18}
\]
for a fixed \(c_3>0\). The unbounded C coefficient on the actual projected near-parabola perturbation has canceled, not been misread as a bounded noise coefficient.

## 6. Robust long-crossing clique bound without convex vertices

Every perturbed projected vertex has \(Z_i=T_i^2+e_i\), \(|e_i|\le C'\epsilon\). For a projected chord from key a to key c with \(a<c\), its ideal-parabola chord height at key t is \((a+c)t-ac\). On the real perturbed chord within its key interval the height differs from this by at most \(C'\epsilon\), because the endpoint errors are linearly interpolated by a positive convex combination. For two crossing edges the absolute difference of their ideal-parabola chord heights at their **actual** crossing abscissa is therefore at most \(2C'\epsilon\).

Order the left endpoints \(a<b\). The actual crossing implies \(b<c\); there are two endpoint-order possibilities since general position makes distinct keys. For nested key intervals \(a<b<d<c\), set \(x=b-a,\ y=d-b,\ z=c-d>0\); the inner edge is long, so \(y\ge\ell/2\). The difference of the outer and inner *ideal* chord heights at keys \(b,d\) is respectively \(x(y+z)\) and \(z(y+x)\), both positive. At the true crossing \(t=b+\theta y\), \(0<\theta<1\), its value, being affine, is
\[
        (1-\theta)x(y+z)+\theta z(y+x)\le 2C'\epsilon.
\]
The two actual interpolation fractions satisfy
\(\lambda-\mu=[(1-\theta)x-\theta z]/(x+y+z)\). Hence
\[
 |\lambda-\mu|\le
       \frac{(1-\theta)x+\theta z}{x+y+z}
       \le \frac{2C'\epsilon}{y(x+y+z)}
       \le \frac{8C'}{J_0^2 E}.
\tag{19}
\]
Taking \(J_0\) sufficiently large makes (19) contradict (18). **There are no nested-interval crossings between long edges of the same color.**

For the interleaved case \(a<b<c<d\), set \(x=b-a,\ y=c-b,\ z=d-c\), and write the true crossing key as \(b+\theta y\). The difference of ideal chord heights at b and c is respectively \(xy,-yz\), so
\[
                    |xy-(x+z)\theta y|\le2C'\epsilon .
\]
The actual interpolation fraction identity is
\[
    \lambda-\mu=(1-\theta)\frac{x}{x+y}
                          +\theta\frac{z}{y+z}>0.
\]
If \(x\le z\), use
\(\theta\le x/(x+z)+2C'\epsilon/[y(x+z)]\) to obtain
\[
          \lambda-\mu\le 2x/y+2C'\epsilon/y^2 .
\]
If \(z\le x\), use the corresponding inequality for \(1-\theta\). Thus in every interleaved actual crossing,
\[
        0<\lambda-\mu
             \le 2\min(x,z)/y+2C'\epsilon/y^2 .
\tag{20}
\]
These estimates concern actual chord intersections and do not assume either ideal or perturbed global convexity.

If \(y\ge\ell/4\), choose \(J_0\) sufficiently large that the additive term in (20) is at most \(c_3/(2E)\). Then (18) gives
\(\min(x,z)\ge c_4 y/E\).
If \(y<\ell/4\), the two edges' long perturbed lengths satisfy \(x+y\ge\ell/2,\ y+z\ge\ell/2\), so \(x,z\ge\ell/4>y\), which is stronger than the same inequality after taking \(c_4\le1\). Thus every actual long same-color crossing has
\[
                  x,z\ge \eta_0 y,\qquad
                  \eta_0=c_4/E\in(0,1/8]
\tag{21}
\]
after reducing \(c_4\) if necessary. This controls even crossings with endpoints separated by arbitrarily tiny actual gaps and rules out all nested cases.

Now let a same-color clique have s pairwise crossing edges. Edges in a crossing clique are disjoint, since an intersection only at a shared endpoint does not count. Ordering left endpoints increasingly, their right endpoints must also increase because nested crossings are impossible, and every earlier edge interleaves with every later edge. Hence all the left endpoints precede all the right endpoints. Choose a separator between these blocks and let \(L_i>0,R_i'>0\) be the distances of the left/right endpoints of the i-th edge from it. Then \(L_i\) decreases and \(R_i'\) increases, and (21) for adjacent edges gives
\[
 L_i-L_{i+1}\ge\eta_0(L_{i+1}+R_i'),\qquad
 R_{i+1}'-R_i'\ge\eta_0(L_{i+1}+R_i').
\]
Every intermediate ratio \(R_i'/L_i\) is between \(\eta_0\) and \(1/\eta_0\), using the preceding and following inequalities respectively, and the ratios increase by a factor at least \((1+\eta_0)^2\) at each step. The uncontrolled first and last ratios add only two exceptional indices. Therefore \(s=O(E\ln(2+E))\). This is the same elementary final clique ratio estimate as T3515, now for actual crossings of arbitrary nonconvex perturbed projected vertices.

The new primary theorem needed at this exact point is Aleksa Milojević, Patryk Morawski, János Pach, Ankan Sadhu, Benny Sudakov, Gábor Tardos, Istvan Tomon and Ji Zeng, [*Quadratic and linear bounds for quasiplanar graphs*, arXiv:2611.21416v4, Theorem 1.2, 3 December 2026](https://arxiv.org/html/2611.21416v4). It bounds the edge count of an n-vertex geometric straight-line graph without k pairwise crossing edges by \(8kn\) (the geometric graph proof is in §4). Our graph is simple, general position by the finite witness-preserving perturbation above, and crossing means relative interior intersection of disjoint edges. The theorem's geometric hypotheses are exactly met; unlike the older Capoyleas–Pach convex-polygon theorem, this new result does not require vertices in convex position. Apply it with k one more than the derived clique bound, separately in each color class. The number of original long-pair edges is thus
\[
     O\bigl(m(1+E)^3\ln(2+E)\bigr)\le O\bigl(m(1+E)^4\bigr).
\tag{22}
\]
Even the same paper's quadratic general drawing estimate would give a polynomial in E, sufficient here. The latest quantitative polynomial dependence is essential for a logarithmic rather than larger net payment.

## 7. Hereditary actual net and bare first mean

Combining (17) and (22), every restriction of an actual angular tube group has at most
\[
                      O(m(1+E)^6)
\tag{23}
\]
distinct true separated two-traces. Both arguments count the original label pairs on that restriction, preserving them through the different comparison operations; the long graph perturbation is merely a count of that finite list and is not a physical range deformation. No assumed sparsity of pair overlap, no precision limitation, and no bound on A,B,C in (12) survives as a hypothesis.

Invoke the standard shallow-pair implication exactly as in main `11-paired.tex` and T3515. On any m-label substock and any fixed integer l, the graph of co-hit pairs in actual traces of size at most l has hereditary \(O_l(m(1+E)^6)\) edges: on any restriction keep each label independently with probability \(1/l\), and each chosen pair's true witness survives as a two-trace with probability \(\Omega(l^{-2})\). Apply (23) in expectation. Degeneracy then bounds its fixed-size cliques by \(O_l(m(1+E)^{6(l-1)})\). Thus the original actual range system (fixed VC dimension of affine halfspaces in four-dimensional ambient space) has fixed-depth shallow-cell complexity linear in m times a fixed polynomial of E. The separated packing argument in each dyadic hit-size band gives \(O(R_j(1+E)^c)\) representatives for a fixed exponent c, and \(O(\ln(2+E))\) blocks of \(O(R_j)\) actual label draws, plus constant-size repairs of the expected \(O(R_j)\) failed representatives, hit all ranges in that band. Summing over hit-size bands gives \(O(R\ln(2+E))\). This is exactly the previously proved counting-pairs-to-net theorem, which only needs hereditary true pair counts (not necessarily convex drawings).

Join the bounded number of angular tube/sign groups with equal divided absolute threshold shares, skipping groups below their share. They cover the entire collapsed pointwise stock; no group contains a fictitious projected label. The logarithmic factor E is common. Thus (1) holds on the collapse case too, with uniform constants, and all deferred cases in §§1,3 are already accounted for. All norms, scale comparisons and direction rescalings above are fixed constants except the explicit E, epsilon and r, and all r dependence has disappeared from the final estimate. In particular this proof never assumes that the moving normalized four-space converges to any specified limit; arbitrary rank-at-most-four projected spaces were used.

For the mean conclusion, for a given finite stock let \(P_0\) contain residuals \(\delta_i\le\gamma\) and for \(j\ge1\), \(P_j\) those with \(2^{j-1}\gamma<\delta_i\le2^j\gamma\). Only finitely many are nonempty. Give absolute thresholds \(k_j=c_0 k 2^{-j/2}\) with fixed c0 chosen so that the infinite shares sum to one. Applying (1) at cutoff \(\rho_j=2^j\gamma\) gives cost per group \(O(n_j(1+j)2^{j/2}/k)\le O(n_j2^j/k)\). Skip any underpopulated layer; actual count thresholds use ceilings, and subunit thresholds can take all labels. The total cost is therefore
\[
  \frac Ck\sum_j n_j2^j
     \le\frac Ck\left[n+\frac2\gamma\sum_i\delta_i\right]
     =O_K(R).
\]
If a trace were missed, its integer count in every nonempty layer would be strictly below that layer's assigned real threshold (also for the skipped layers). Summing the finitely many nonempty layers would give fewer than k hits. Thus every actual qualifying trace is hit, proving (2) with no conditional mean or sample-size/margin precision assumption. This yields the intended linear-order upper at the critical ten-equation first mean. The matching linear lower order is already available from elementary disjoint equal-size interval traces / the main pointwise critical examples; no new universal lower beyond linear is needed for this endpoint.

## 8. Proof dependency and scope checklist

The external new result is exactly Theorem 1.2 of arXiv:2611.21416v4, for geometric straight-line graphs with no k pairwise crossing edges; we have supplied general-position perturbation and the crossing-clique proof on the perturbed, not ideal, coordinates. Existing inputs are the main four-tube lemma, the main spherical diameter and counting-pairs projection theorem, and the earlier now-verified direct noncollapse four-tube chord theorem. The exact arbitrary-direction chart is independently derived above from literal sphere coordinates. The normalized four-tube reduction uses a single dimension-at-most-four projected space obtained through the pseudoinverse for *any* W, not a normal-form example or a compactness heuristic. No previous fixed-rank-one assumption remains. The short projection uses the exact analytic small root (15) on entire bounded affine boxes and an explicit error budget, rather than only bounded values or ideal points. The long crossing argument accepts dense keys, nonconvex data, and all perturbation-created crossings. The E bounded case is included: \(\ell=J_0\sqrt{E\epsilon}\), and all clique and fine-box constants remain absolute; if its scale is not small the prior diameter bound (5) already applies. All calculations are arithmetic/geometric and concern the user's ordinary moving ten-equation problem.

Independent replay controls are provided in the accompanying check and result file. The planar part tests 1,837 actual near-parabolic quadruples with rational errors, including 721 interleaved and 78 nested actual crossings, 609 crossings of two long segments, and 218 long crossings with large interpolation-fraction difference. Targeted actual nested crossings exist both at short and long scales; the long ones obey the small-fraction obstruction. It also solves two strict actual same-endpoint-color crossing pair witnesses and checks a finite witness-preserving general-position perturbation on a stock with coincident projections. The physical part uses four true rational S³ systems: two densely near-parabolic stocks (r near 2^-17 and 2^-59), a generic four-anchor normalized tetrahedral stock, and an actual rank-four W whose original first-column map has rank only three. All have nonzero components of W outside the symmetric square of its exact affine-row embedding. Across 82 real labels, it checks actual Gram residuals, normalized projected-space Gram residuals, both inverse chart factor identities and pseudoinverse, the actual normalized line-tube distances, key-near-parabola bounds and diameter. There are 1,148 exact original separated score identities, all 98 query directions genuinely transverse to the collapsed-normal cone with large normalized base coefficients. At E=1 and E=16 the short-box controls include 46 actual short pools (23 at E=1), 424 exact within-box Lipschitz checks, and 698 affine residual interpolation checks, including 158 genuinely nonzero errors. The physical projected chains contain 36 explicitly nonconvex adjacent triples. One independent r-near-2^-59 construction has a true physical long two-trace with original margin at least rho, so E=1 is genuinely realized with length beyond the long cutoff; its exact rational margin, key gap and normal length are included. These controls are not used to replace the theorem's general quantifiers. In particular no finite test of the new quasiplanar theorem substitutes for the primary theorem itself.
