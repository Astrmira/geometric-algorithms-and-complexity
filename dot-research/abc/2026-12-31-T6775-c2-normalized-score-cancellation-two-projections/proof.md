# C2: exact cancellation of the normalized axial score gives a precision-free two-projection endpoint

## 1. Result

Fix \(\epsilon>0\), \(0<\rho<1/8\), and a finite palette of orthonormal Cartesian frames in physical three-space. There exist constants \(L,\xi>0,C\) depending only on those fixed choices. Let a stock have \(N\) distinct real physical labels and a bank of actual ordinary open balls, each with at most \(K\) actual hits, and every pair of distinct labels co-occurring in at most \(\lambda\ge1\) indexed rows.

Call a row admitted if it has an arbitrary positive-size physical local cube (axes from the palette) with at least L marked actual hits. In its normalized cube coordinates \(u=(p-o_i)/d_i\in[-1,1]^3\), where \(d_i\) is the halfside, its true positive score is
\[
 f_i(u)=z-\alpha_i x-\beta_i y-\kappa_i Q(u)-\tau_i,\quad Q(u)=\|u\|^2,\quad
 0<\kappa_i\le1/1000,\quad|\alpha_i|,|\beta_i|\le2.
\tag{1}
\]
No closed x interval of length \(\rho\) contains more than \(\xi\) marked fraction. There is **no** strip, shear, curvature bin, common position or metric scale, or precision premise.

The number of admitted rows satisfies
\[
                  M\le C\lambda(1+K)^2 N^{1+\epsilon}.
\tag{2}
\]
For \(K=O(\ln N)\), fixed \(\lambda\), this is near-linear at every prescribed exponent for the admitted geometry, with constants chosen accordingly. For shallow marks and a finite palette of horizontal rotations, fixed relative metric small-neighborhood nonconcentration can also give the horizontal premise (§6). The remaining arbitrary-precision 103 obstruction is the extreme spatial comb whose rows may have no sufficiently dispersed local subset at any one eligible relative scale. This is not an unrestricted 103 or C2 proof.

Key observation: once scores are normalized on a **common** stock coordinate chart, their difference cancels z exactly. Consequently true exclusive parts are strictly affinely separated in the nonlinear common feature triple
\[
                         \Phi(u)=(x,Q(u)/3,y).                  \tag{3}
\]
The true quadratic ordinate is robustly dispersed whenever shallow marks have horizontal dispersion and lie in a thin raw xy strip. The precision-free common-height entropy proof requires only such affine separation of exclusive actual marks, not that the rows remain balls in these features. This avoids all rowwise shear/curvature/angle envelope coding in this branch.

## 2. Common normalization via rank canonical stocks

Choose a small exponent \(\theta>0\). Use the canonical rank-box stock library from c2_precision_free_rank_box_affine_witness, separately per fixed frame. Each local cube is exactly decomposed into at most a fixed \(D=D_\theta\) canonical subsets, and each physical label lies in at most \(C_\theta N^\theta\) groups. No absolute metric size or precision enters that library.

First count separately rows having at least half their m marks with \(f_i\ge\sigma\kappa_i\), for a small fixed \(\sigma>0\) to be chosen. Their unnormalized true physical power is \(g_i(p)=d_i^2 f_i(u)/\kappa_i\), so each such mark has \(g_i\ge\sigma d_i^2=(\sigma/12)\operatorname{diam}(\text{cube})^2\). The arbitrary-scale deep affine-witness theorem of that same packet bounds those rows by (2), with L sufficiently large.

For each other row retain its shallow marks \(0<f_i<\sigma\kappa_i\), more than m/2, and choose a canonical subset T in the local cube retaining at least \(m/(2D)\) of those marks. Give every row assigned to T the **same physical coordinate chart**, centered at the coordinate-extrema box center of T (in this frame), with halfside \(d_T\) equal to half its largest stock coordinate span. All T labels are in that common cube. Write the old-to-new relation \(u=u_0+s v\), where \(s=d_T/d_i\le1\) and \(u_0\in[-1,1]^3\). If \(\xi<1/(2D)\), the selected marks have old x span greater than \(\rho\), hence \(s>\rho/2\): otherwise all these marks are in a forbidden old x interval. In particular \(d_T>0\).

Re-expand the true score and divide by the positive \(sD_z\), where \(D_z=1-2\kappa_i(u_0)_z\in[0.998,1.002]\). The exact common-chart coefficients are
\[
 \alpha'_i=\frac{\alpha_i+2\kappa_i(u_0)_x}{D_z},\quad
 \beta'_i=\frac{\beta_i+2\kappa_i(u_0)_y}{D_z},\quad
 \kappa'_i=\frac{s\kappa_i}{D_z},
\]
with the constant determined by expansion. Thus \(|\alpha_i'|,|\beta_i'|\le3,\ 0<\kappa_i'\le1/500\). The same selected actual marks satisfy
\[
             0<f_i'(v)<(\sigma/s^2)\kappa_i'\le\sigma'\kappa_i',
                  \qquad \sigma'=4\sigma/\rho^2 .
\tag{4}
\]
Every x interval of length \(\rho\) in the new chart corresponds to one of length \(s\rho\le\rho\) in the old, so its selected marked fraction is at most \(2D\xi\).

The common feature map (3) will use the squared norm in this **T-specific common chart**, not in any of the rows' original local charts. Neither the original cube location/halfside nor physical radius is a group code. In the rest of the proof omit primes and denote these common coordinates again by \(u=(x,y,z)\).

## 3. Two shared projections, one of which must be dispersed

Let \(0<\eta<1/1240\) be the precision-free height entropy parameter, to be chosen small in terms of \(\epsilon\), and \(\mu=\eta/20\). Fix
\[
          \delta_0=\rho^3/2^{16},\qquad \delta_1=\rho^3/2^{12}.
\]
Choose \(\sigma'\le\rho^2/16\) through \(\sigma\), and \(2D\xi/\mu<\eta/100\), \(\xi<1/(2D)\). L absorbs all fixed retention losses.

**Raw-wide branch.** If every line's closed \(\delta_0\)-neighborhood in the xy projection has at most \(\mu\) of the retained marked mass, use the common feature triple \(X=(x,y), Z=z\). The difference of two unnormalized true physical powers is affine, giving strict separation of exclusive actual hits.

**Raw-thin branch.** Otherwise keep the marks in one such strip having more than \(\mu\) of this mass. Their x-interval contamination is at most \(\xi_1=2D\xi/\mu<\eta/100\). Write the strip as \(|a x+b y-c|\le\delta_0\), with unit normal (a,b). Its retained x span exceeds \(\rho\). Comparing two selected marks with x separation >\(\rho\) gives \(|b|\ge\rho/8\): otherwise \(|a|>0.99\) but \(|a||\Delta x|\le2|b|+2\delta_0<\rho/2\). Consequently these marks lie in a true strip
\[
                 |y-mx-b_0|\le w,\qquad
                  w\le8\delta_0/\rho=\rho^2/8192.              \tag{5}
\]
The slope and intercept are **not** group codes.

For any three selected marks \(p_0,p_1,p_2\) in x order with both successive x distances >\(\rho\), chord-interpolate the ends to mean x=x_1. Write
\[
 d=\overline Q-Q(p_1),\quad n=\bar y-y_1,\quad h=\bar z-z_1,\quad
 V=\overline{\|u-p_1\|^2}.
\]
The opposite horizontal distances give \(V>\rho^2\), and (5) gives \(|n|\le2w\). The actual score and Euclidean quadratic identities yield
\[
 h=\beta n+\kappa d+\overline f-f(p_1),\qquad
 (1-2\kappa z_1)d=V+2(y_1+\beta z_1)n+
                         2z_1(\overline f-f(p_1)).
\]
By the retained shallow bound (4) in the common chart, \(|\beta|\le3,\ \kappa\le1/500\), the right side is at least \(\rho^2-16w-2\sigma'\kappa>\rho^2/2\). The left coefficient is positive and at most 1.004. Thus
\[
                                 d>\rho^2/3 .                  \tag{6}
\]

Use the common feature triple (3), with projection \(X=(x,Q/3)\) and height \(Z=y\). Suppose a closed \(\delta_1\)-strip contains more than \(2\xi_1\) of the selected marks. Greedily choosing the leftmost remaining strip mark and discarding the closed x interval of length \(\rho\) starting there, twice, produces three selected strip marks with successive x gaps >\(\rho\). For its normal (A,B), again \(|B|\ge\rho/8\), using \(0\le Q/3\le1\) and the extreme x gap. Linear interpolation of signed strip residuals bounds the second-ordinate chord difference by \(2\delta_1/|B|\le16\delta_1/\rho=\rho^2/256\), contradicting (6) divided by 3. Every line strip therefore has ≤\(2\xi_1<\eta/50\) mass. This is a robust fixed-frequency projected dispersion even when raw y is arbitrarily close to a line.

For any pair of rows in this branch, their actual common-chart scores satisfy
\[
 f_i-f_j=-(\alpha_i-\alpha_j)x-(\beta_i-\beta_j)y
               -(\kappa_i-\kappa_j)Q-(\tau_i-\tau_j).            \tag{7}
\]
This is strictly positive on actual i-only hits and strictly negative on actual j-only hits; open-ball misses include zero scores. It is **exactly affine in (3)**, irrespective of each particular row's old sphere radius, strip slope and shear. Equal feature triples of two distinct physical labels cause no difficulty: the same affine separator cannot assign opposite exclusive signs to identical triples, as also follows directly from (7). Codegree and overlap still count the distinct actual labels.

## 4. Entropy count

Color the conflict graph where two indexed rows are adjacent iff they share at least two physical labels. Its degree is at most \((\lambda-1){K\choose2}\), by charging each row's actual label pairs. Use at most \(1+(\lambda-1){K\choose2}\le\lambda(1+K)^2\) colors. In a color bank all actual row intersections have size ≤1, and point-pair codegree is one. Taking L sufficiently large, after all the fixed retention losses each selected row still has ≥\(20/\eta\) distinct marks; thus any other actual row in its color overlaps at most \(\eta/20\) marked fraction.

Fix a color. For each rank group T and one of the two projection flags, the coordinate triple is identical for everyone. Both features are bounded in a fixed box. In each retained row, strips of half the available fixed width and other actual row-hit sets have marked probabilities ≤\(\eta/10\). The elementary double-sampling argument of c2_precision_free_anisotropic_groups_and_thin_curvature §1.2 supplies one physical mark per index g=1,...,\(k_s\), for a sufficiently large constant \(k_s=k_s(\eta)\), with at most \(\eta k_s\) indices in any such strip or other actual row. Indeed polynomially many trace patterns occur on any combined \(2k_s\) labels (2D feature strips, physical ball traces under the 4D quadratic lift); a bad sample versus its independently good comparison sample gives a hypergeometric deviation ≥\(\eta k_s/4\), and the finite union tail bound is <1 for large constant \(k_s\). Repeated sampled label indices are allowed.

Choose the relative grid exponent B of c2_precision_free_codegree_height_entropy with codegree one. Let F be a power of two exceeding \(100\eta^{-1}\ln(2+M)\), large enough that \(F^{-12}+F^{-B}\) is less than half each fixed dispersion width. Round each index's projected feature coordinate to a grid of step \(F^{-B-2}\). Its error is ≤\(F^{-B}\), and at most \(\eta k_s\) rounded centers are within \(F^{-12}\) of any line by the sampled strip property. Group by canonical T, projection flag, and this full list of rounded centers. Its last code has \(F^{O_\eta(1)}\) possibilities. Distinct actual ball traces are polynomially many on the stock via the quadratic lift; identical traces with ≥2 labels cannot coexist in one color. Thus F can be chosen polylogarithmic in N. All groups are determined before the final retained-color sampling.

In a group the precision-free common-height entropy theorem applies to either feature triple. In the nonlinear case its assumptions follow from (7) and the true label codegree/overlap and projected-center dispersion just proved. Rereading its §§1–6 confirms that the proof uses only convex hulls of common feature triples, pair-exclusive strict affine separators, robust height and affine differences, and actual-label repeat/containment events. It never assumes its triples remain physical balls or uses distinctness of feature values for distinct labels. If needed one can perturb the finite feature triples by arbitrarily small distinct displacements, preserving all finitely many actual exclusive separating inequalities and the center/strip conditions with slack (use finer rounding and suitably stricter strip width); this purely auxiliary reduction keeps actual physical hit labels unchanged.

The height theorem retains at least \(k_s/16\) permitted indices per row. In each group J its conditional entropy of row I given real marked label \(P\) and retained index G is at most \(a(\eta)\log_2 M_J+O_\eta(1)\), with \(a(\eta)\to0\). Sample I uniformly in the current color bank and G uniformly on its retained indices. Because each physical P lies in at most \(C_\theta N^\theta\) groups from the stock library (times fixed palette), two flags, and polylogarithmically many center codes,
\[
 H(J\mid P)\le\theta\log_2 N+O_{\eta,\theta,\rho}(\log\log(3+N)).
\]
Also \(H(I\mid G)\ge\log_2 M-4\). The entropy chain rule and \(H(P)\le\log_2 N\) give
\[
 (1-a(\eta))\log_2 M\le(1+\theta)\log_2 N+
                  O_{\eta,\theta,\rho}(\log\log(3+N)).
\]
Choose \(\theta,\eta>0\) small so the exponent \((1+\theta)/(1-a(\eta))<1+\epsilon\), absorb the polylog in the slack, and choose the remaining constants as specified. This gives \(O(N^{1+\epsilon})\) per conflict color. Sum over colors, and include the separately counted deep rows. This proves (2).

## 5. Strict scope

The common-normalized thin horizontal-dispersion endpoint no longer needs the previous fixed shear palette, arbitrary row shear intervals, convex gap/switch charging, or a coding of row strip slope or curvature. The previous switch controls remain valid alternate results and counterexamples to per-point palette bounds, but are unnecessary for this branch. The main precision-free 103 problem still needs an arbitrary real row to admit enough marks in a local cube dispersed at fixed relative scale (or a different argument for rows without it). A chain with one outlier at each vastly separated geometric level need not possess such a subset. Taking \(\rho\) row-dependent and tending to zero does not prove (2) because the constants depend on the fixed \(\rho\). The actual ball trace lower bound or arbitrary-comb case is not closed.

## 6. Recover horizontal spreading from fixed relative metric spreading

For shallow marks in a cube of form (1), Euclidean separation at least fixed \(a>0\) implies xy separation at least \(a/5\) if the shallow parameter is sufficiently small. Indeed subtract actual scores and use \(|\Delta Q|\le2\sqrt3\|\Delta u\|\):
\[
 |\Delta z|\le2\sqrt2\|\Delta(x,y)\|+
                (2\sqrt3/1000)\|\Delta u\|+\sigma\kappa .
\]
With \(\sigma\kappa\le a/100\) and \(\|\Delta u\|\ge a\), combine with \(\|\Delta u\|\le\|\Delta(x,y)\|+|\Delta z|\). If every neighborhood of radius a carries at most \(\nu\) marked fraction, independent marked samples are a near pair with probability ≤\(\nu\). For a far pair, equally spaced fixed finite horizontal rotation axes have fraction at most \(C\rho/a+4/L_{\rm rot}\) whose projected x difference is ≤\(\rho\), by angular length and discretization. Averaging gives one direction whose x collision probability is ≤\(\nu+C\rho/a+4/L_{\rm rot}\); any x interval of length \(\rho\) carrying fraction b would give collision probability ≥\(b^2\). In particular choose sufficiently small fixed \(\nu,\rho/a\) and large fixed finite palette to get the desired contamination \(\xi\). One can enlarge to the enclosing rotated cube (halfside increases by at most \(\sqrt2\)), use the pre-enlargement projected collision threshold \(\sqrt2\rho\) and absorb the corresponding fixed factor in these constants; start with strict curvature and slope slack, e.g. \(\kappa\le1/2000,\ \alpha^2+\beta^2\le4\), if using this rotation shortcut to retain (1). This is a fixed-constant local dispersion corollary, not a proof that arbitrary rows possess such cubes.

## 7. Independent exact control

The companion check uses ordinary true shallow-sphere rows with distinct coefficients, then row-specific old local cube shifts and scales and a common stock chart. It checks normalized score identities and actual ball powers, strict exclusive signs in (3), true norm chord curvature, and duplicate feature-coordinate labels. These finite controls do not establish the arbitrary-comb case or C2's full original net question.
