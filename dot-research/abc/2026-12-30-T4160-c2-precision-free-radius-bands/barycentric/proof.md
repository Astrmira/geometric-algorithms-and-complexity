# Barycentric radius bands without an interior tangent marker

A useful stronger applicability (though weaker numerical band count) than the previous robust centered tangent disk lemma. It covers truly one-dimensional middle-marker stocks and narrow horizontal strips such as the thin local branch in main note 103.

## 1. Intrinsic comparison

Place shared physical label p at the origin. Let I be a ball of center \(c_I=d_I n_I\), \(d_I>0\), \(\|n_I\|=1\), true positive power \(g_I(v)=r_I^2-\|v-c_I\|^2\) on its hits. Let J be another ball containing p with center \(d_J n_J\). Suppose there is a convex combination of nonzero physical hits \(v_i\) of I **all missed by J**, of mean \(\bar v=\sum w_i v_i\) and mean squared length \(Q=\sum w_i\|v_i\|^2>0\), with
\[
\tag{1}
g_I(p)\le Q/2,\qquad \|\bar v\|\le C Q/d_I,\qquad C\ge1 .
\]
The combination may depend on J; the constant C is uniform.

Actual ball powers give exactly
\[
2d_I n_I\cdot\bar v=Q+\sum w_i g_I(v_i)-g_I(p)\ge Q/2,
\qquad
2d_J n_J\cdot\bar v\le Q-g_J(p)\le Q.
\]
Thus \(\bar v\ne0\). Let \(e=\bar v/\|\bar v\|\). Equation (1) implies
\[
n_I\cdot e\ge1/(4C),\qquad
n_J\cdot e\le 2d_I/d_J,
\]
where the second uses the first physical identity to bound \(\|\bar v\|\ge Q/(4d_I)\), not its upper bound. In particular if \(d_J\ge16C d_I\),
\[
\tag{2}
\|n_I-n_J\|\ge1/(8C).
\]
No two-dimensional interior disk, tangent direction control, angular precision or bounded row diameter was assumed.

## 2. Count of radius codes

Suppose every ball I of a shared-marker collection has such a comparison combination for every other J, with a uniform C. This holds in particular if row overlaps have been thinned to at most one (the shared p), and I has any one combination satisfying (1). More generally a robust middle-marker condition permitting the prescribed overlap deletions gives the combinations separately.

Sort the center distances and greedily begin bands of factor \(16C\) at the first uncovered distance. The inward unit normals of representatives of different bands are pairwise at distance at least \(1/(8C)\) by (2). On the ordinary unit sphere in three dimensions, disjoint chord-radius \(1/(16C)\) caps have areas \(\pi/(16C)^2\) each, while total area is \(4\pi\). Hence there are \(O(C^2)\) bands. The number of dyadic center-distance codes at p is at most
\[
\tag{3}
O(C^2\log(2+C)),
\]
independent of total spread or arithmetic precision. If the chosen combos also have \(\|v_i\|\le d_I\), then \(Q\le d_I^2\) and \(r_I^2=d_I^2+g_I(p)\le (3/2)d_I^2\), so the same bound applies to dyadic physical radius codes, with a fixed enlargement of bands. This comparability condition should not be omitted when translating center distance to actual radius.

For \(C=F^{O(1)}\) the number of codes is \(F^{O(1)}\), the type of per-mark count needed by the coding stage of note 103. Unlike the preceding centered-disk theorem, the band count is no longer two; four arbitrarily separated radius bands already occur in the explicit line-projection control below.

## 3. Concrete thin horizontal strip criterion

Take arbitrary orthonormal horizontal coordinates x,y and vertical z, with the chosen ball's inward normal having \(|(n_I)_z|\ge a_0>0\). Suppose a middle marker p has two other exclusive local hits v_- and v_+ with x relative to p of opposite signs and absolute values at least \(\kappa\ell\). Suppose their horizontal projection lies in the same width-w line band as p (thus \(|y_i-mx_i|\le 2w\) after recentering p). Assign positive convex weights to the two points so that \(\bar x=0\). Then \(Q\ge\kappa^2\ell^2\) and \(|\bar y|\le2w\).

The actual I-power identity solves the mean z coordinate:
\[
2d_I(n_I)_z\bar z
=Q+\overline{g_I(v)}-g_I(p)-2d_I(n_I)_y\bar y.
\]
If \(g_I(p)\le Q/2\) and the average positive power is at most \(C_0 Q\), then
\[
\|\bar v\|\le C_{a_0,C_0}(Q/d_I+w).
\]
In particular the intrinsic condition (1) holds with
\[
\tag{4}
C'=C_{a_0,C_0}\big(1+d_I w/(\kappa^2\ell^2)\big)
\]
(enlarged to at least one). This uses no bound on the slope m: its contribution cancels in the exact x-zero mean. It applies to any J provided the two witnesses can be selected outside J with those same bounds (e.g. each side has more points than the permitted overlap).

In the truly thin-width subcase of main note 103, after normalizing the local cube, the horizontal separation is \(\rho=F^{-2}\), the physical center distance is comparable to \(1/\lambda_i\) because the vertical center coordinate was chosen maximal, the points' actual positive powers are below \(F^{-30}\), and \(w\le\lambda_0 F^{-12}\) with \(\lambda_i\ge\lambda_0\). Taking the two opposite-side marks gives \(Q\ge \rho^2=F^{-4}\) and \(d_I w/Q=O(F^{-8})\). Thus (4) is uniformly bounded there and center distance bands at p have a fixed number of possibilities. The same conclusion with \(F^{O(1)}\) codes holds under the corresponding polynomially larger width/curvature ratio. This local compatibility statement does not choose the normalization cube, remove its scale code, or settle the other wide/slope-spread subcase in note 103.

## 4. Independent physical controls and sharp distinction

Use p=(0,0,0), several inward unit normals in the xz-plane, and a common tangent y-axis. For each inward normal n_i and arbitrarily large distinct center distance d_i, put a pair of actual points on the sphere of radius d_i centered at d_i n_i, using opposite small rational stereographic y parameters. Enlarge its squared radius by a small positive common slack δ. These points have opposite tangent y values and positive equal normal height; the mean's norm divided by \(Q/d_i\) is exactly 1/2. For the four coordinate directions ±e_x, ±e_z, all distinct normal dot products are nonpositive and all cross-ball powers are strictly negative. The four actual open balls share only p and their center distances can be separated by arbitrary factors. The projected stock is a line pair, not a robust disk. Additional three-direction controls use rational normals with all pairwise dot products strictly negative and add a small nonzero transverse tangent parameter; the mean still satisfies (1) with C=1 and the actual cross powers remain strictly negative.

The replay checks actual sphere identities, all own/cross strict powers, actual means and slopes, and exact separation of representative normals as in (2) at distance scales down to very fine rationals. Across six exact banks the replay verifies 42 actual sphere labels, 21 true mean ratios, 9 nonzero transverse means, 150 original own/cross physical powers, 27 true row-overlap and normal-separation comparisons, and 21 actual middle-strip tests at center-distance exponent increments 10, 40 and 100. Thus the weakened barycentric mechanism is nonvacuous and genuinely broader than the two-radius-band theorem. No counterexample to the fixed polynomial-in-C coding bound is asserted.
