# An all-axis support mark proof for moving higher-type rank-two strata, with an improved cubic scale

The bare-mean ten-equation endpoint is still open without a relation between threshold ratio and separation. This note gives an independent all-query-direction anisotropic proof for moving full-first-jet higher-type rank-two anchor groups. Its novel stronger quantitative scale for cubic groups is \(H_0\asymp(s\gamma)^{-1/2}\), potentially much smaller than \(\gamma^{-3/4}\) when the collapsing chart scale \(s\gg\sqrt\gamma\). Quartic groups and the exact real rank-one horn have \(H_0\asymp\gamma^{-3/4}\). **The latter scale, including its linear mean consequence, is already obtainable for all m=10 from the monograph's four-tubes and near-line support arguments combined.** The contribution at quartic/horn is an independent simpler all-axis mark proof and actual coordinate-box geometry, not a new global precision threshold.

## 0. Comparison to the complete current monograph

Main `11-uniform.tex`, Lemma four-tubes, places any layer \(\delta_i\le\rho\) of ten equations in a bounded number of line tubes of radius \(O(\sqrt\rho)\). Main `11-support.tex` then gives \(H=O((\sqrt\rho/\gamma)^{3/2})\), with bounded group threshold division; the near-line argument handles longitudinal slopes uniformly. At first cutoff \(\rho=\gamma\) this is \(H_0=O(\gamma^{-3/4})\); at dyadic cutoff \(\rho=2^j\gamma\) it grows by \(2^{3j/4}\). Applying the allocation in §3 below already yields \(O(R\ln(2+\gamma^{-3/4}/R))\) under bare first-moment ten-equation residual. Thus the generic support bound \(H=O(\gamma^{-3/2})\) in the monograph is not the best available comparison. The cubic improvement in this note is a local scale-dependent improvement over the stronger near-line bound; no comparable improvement is claimed from the coarser quartic/horn product estimates.

## 1. All-axis support mark packing, without unit normals

Let a finite labeled stock \(P\subset\mathbb R^d\) lie in a rectangular box of side lengths at most \(D_i\ge0\) in fixed affine coordinates, with d fixed. Consider affine tests \(a\cdot x-b\), where every \(|a_i|\le C\) for fixed C, separated by \(\gamma>0\). For any integer threshold \(k\) and for each direction a choose a maximizing mean z of a k-element label subset. Translate the box center to zero, ignore coordinates of zero width, and write
\[
z'_i=z_i/\sqrt{D_i},\qquad v_i=a_i\sqrt{D_i},\qquad p=z'+v .
\]
Each marked p lies in a fixed box of coordinate ranges \(O_C(\sqrt{D_i})\). For two supporting pairs \((z',v),(w',u)\), we have the exact identity
\[
\|(z'+v)-(w'+u)\|^2=
\|z'-w'\|^2+\|v-u\|^2+2[v\cdot(z'-w')+u\cdot(w'-z')].\tag{1}
\]
Both support losses in square brackets are nonnegative, independently of the lengths of u and v. In particular no condition that the transformed normals be unit or bounded below is required. Partition mark space into boxes of side \(c_d\sqrt\gamma\) with \(c_d\) a sufficiently small fixed constant. Retain a single maximizing k-subset mean for each occupied box. Its loss in every direction represented by that mark box is at most \(\gamma/2\) by (1), with total number
\[
\mathcal H(D,\gamma)\le C_d\prod_{i=1}^d(1+\sqrt{D_i/\gamma}).\tag{2}
\]
Products are over all coordinates, not a claimed dimension-minus-one improvement. This exploits anisotropy in every width and is useful when at least one width is of order the actual margin.

Consequently the monograph's support-means/shifted-log repair can be used unchanged. If an original test is heavy, at least k actual hits exist, and its maximizing k-subset mean contains only hits. Any candidate mean losing at most \(\gamma/2\) in score has at least \(3k/4\) hit labels, since every replacement by a missed label loses at least \(2\gamma\), while the total loss is at most \(k\gamma/2\). Taking a constant-size local VC net on every candidate, or random blocks of \(O(R)\) draws followed by constant-size repairs for failed candidates, gives
\[
\tau\lesssim\min\{N,\mathcal H, R\ln(2+\mathcal H/R)\}.\tag{3}
\]
The local repair applies to original labels and original signs, never to auxiliary points. See main \texttt{11-mean-powers.tex}, support-of-means proof, for the VC block calculation. For a positive noninteger absolute threshold use \(k=\lceil b\rceil\); \(N/k\le N/b\) and \(R\ln(2+\mathcal H/R)\) is increasing in R. Empty or subthreshold groups may be omitted.

## 2. Actual moving physical high-type anchor boxes

Use the normalization in the previous full-first-jet rank-two secondary finite-types theorem (dot T2035 with corrected cubic and quartic scope). After the primary and joint center normalization, write the actual physical site as \(\Psi(t,q)\), with \(q\in\mathbb R^2\), spatial tangent coordinates affine in \(s(t,q)\), and the only nonlinear physical coordinate the radial height \(h(t,q)\). Here \(0<s\le1\), all first derivatives of h are \(O(s)\), and derivatives of order at least two are \(O(s^2)\) on one fixed normalized local rectangle. Let \(q=b(t)\) be the actual moving implicit graph, with bounded derivatives of all orders needed, not merely its limiting Taylor polynomial. After the scalar finite-order graph residual argument, one of a bounded number of anchor groups has
\[
|q_i-b(t_i)|\le C\delta_i/s^2,\qquad
|t_i-a|^m\le C\delta_i/s^2,\quad m=3\text{ or }4.\tag{4}
\]
For cubic, \(b''\) stays bounded away from zero. For quartic, the pair \(b'',b'''\) stays uniformly independent on the common small interval. These are precisely the finite-type hypotheses, with constants depending on the limiting model and chosen neighborhood, uniform along the moving sequence.

Take a pointwise layer \(\delta_i\le\rho\), put \(\epsilon=\rho/s^2\), \(w=\epsilon^{1/m}\). For \(\epsilon\le 1\), choose orthonormal directions e1,e2 in normal-key space with e1 parallel to \(b''(a)\). Use the *literal actual affine keys*
\[
T=t-a,\qquad (Q_1,Q_2)=(e_1,e_2)^{\mathsf T}[q-b(a)-b'(a)(t-a)].
\]
Their ranges on the layer are \(O(w),O(w^2),O(w^3)\), by Taylor and (4); the second component kills the second derivative, and \(\epsilon=w^m\le w^3\). All maps retain actual keys, hence they have not moved sites to the graph.

To obtain the fourth box width, let \(L_0\) be first affine Taylor of h at \((a,b(a))\). For the univariate graph residual \(r(t)=h(t,b(t))-L_0(t,b(t))\), value and first derivative vanish at a, and second and third derivatives are \(O(s^2)\), by chain cancellation of the first physical derivative. Choose a bounded correction vector \(\lambda=O(s^2)\) with
\[
\lambda\cdot b''(a)=r''(a)
\]
for cubic and also \(\lambda\cdot b'''(a)=r'''(a)\) for quartic. The respective nonzero curvature and independent second/third directions guarantee such a vector with uniform bound. Set
\[
L(t,q)=L_0(t,q)+\lambda\cdot[q-b(a)-b'(a)(t-a)].
\]
Along the true graph, derivatives of the remainder \(h(t,b(t))-L(t,b(t))\) through order m−1 vanish at a. Its m-th derivative is \(O(s^2)\) throughout the common interval: every chain term either contains a second or higher h derivative or the difference between the current first derivative and its anchor value, and the explicit affine correction coefficients are \(O(s^2)\). Also \(\partial_q(h-L)=O(s^2)\) uniformly on the whole rectangle. Integrating to each site's actual q and using (4) gives
\[
|E_i|=|h(t_i,q_i)-L(t_i,q_i)|\le C s^2(|T_i|^m+|q_i-b(t_i)|)\le C\rho.\tag{5}
\]
This is an all-query statement about the real radial coordinate. It is not the false common *paired fine-box* interpolation of E to \(O(\gamma)\); (5) only promises \(O(\rho)\).

Thus in affine sheared physical feature coordinates
\[
(sT,sQ_1,sQ_2,E)\quad\text{the stock lies in a box with widths }\quad
D\lesssim (sw,sw^2,sw^3,\rho).\tag{6}
\]
Recovering original physical features from these coordinates is affine with bounded linear coefficients: tangent directions use bounded graph slopes and a rotation; the derivative coefficients of \(L\) divided by s are bounded, since the leading h derivative is \(O(s)\) and the corrections \(O(s^2)\). Consequently all original unit spatial-normal tests become affine tests with uniformly bounded coefficients, preserving their very same separation \(\gamma\). Neither a transverse direction bound nor a condition on the threshold is needed. If a final cutoff gives \(\epsilon\gtrsim1\), the same bounds follow with larger absolute constants from the fixed bounded feature domain, (5), and \(w\gtrsim1\); alternatively the high residual relative to s² is already controlled by mean squared-distance clustering.

## 3. Dyadic mean result and quantitative precision condition

Take first cutoff \(\rho_0=\gamma\), and successive cutoffs \(\rho_j=2^j\gamma\). Assume \(\gamma\le s^2\); larger separation is handled by the existing scaled diameter lemma. Write \(\theta=\gamma/s^2\le1\). At the first cutoff (2),(6) give a bound
\[
H_0=C\prod_{i=1}^3\left(1+\sqrt{\frac{s}{\gamma}\theta^{i/m}}\right).
\]
The fourth factor is constant. All three square-root terms are at least one for m=3 or4 and s,\theta at most one. Hence
\[
H_0\asymp_C s^{-3/2}\theta^{3/m-3/2}
=\begin{cases}
(s\gamma)^{-1/2},&m=3,\\
\gamma^{-3/4},&m=4.
\end{cases}\tag{7}
\]
In particular \(H_0\lesssim\gamma^{-3/4}\) since \(s\ge\sqrt\gamma\). At the j-th cutoff \(w=\theta^{1/m}2^{j/m}\), so (2) gives
\[
H_j\le C H_0 2^{j(3/m+1/2)}.\tag{8}
\]

Let \(p_j\) be the fraction of labels in successive dyadic groups (and allow a bounded number of anchor groups by sharing thresholds among them). For mean residual at most \(C_0\gamma\), \(p_j\le C\,2^{-j}\). Allocate absolute threshold shares \(\beta_j=c\,2^{-j/2}\), summing to one (and divide among the bounded anchor-group count). On each group \(R_j=R p_j/\beta_j\). By (3),(8), writing \(a_j=p_j/\beta_j\le C2^{-j/2}\),
\[
\begin{split}
\sum_j R_j\ln(2+H_j/R_j)
&\lesssim R\sum_j a_j[1+j+\ln(2+H_0/R)+\ln^+(1/a_j)]\\
&\lesssim_{C_0} R\ln(2+H_0/R).
\end{split}\tag{9}
\]
The exponential bound on a_j ensures both \(\sum_j a_j(1+j)\) and \(\sum_j a_j\ln^+(1/a_j)\) converge. For bounded anchor groups one may use their actual absolute fractions of the global stock in this same calculation, so small conditional masses do not invalidate the global budget or introduction of H0. Discarded higher residual relative to s² and outer groups with residual bounded below are controlled by the previous mean squared-diameter argument.

It follows that these actual rank-two higher-type groups have linear bare-mean nets for **all** original separated query directions provided \(R\gtrsim H_0\). For cubic groups the resulting condition \(R\gtrsim(s\gamma)^{-1/2}\) specifically improves the current near-line support scale when \(s/\sqrt\gamma\to\infty\). The common sufficient precision relation within this class is
\[
\boxed{R\gtrsim\gamma^{-3/4}\quad\Longrightarrow\quad\tau=O(R).}
\]
This common relation independently recovers the existing general ten-equation near-line consequence described in §0. The bound (9) remains a quantitative partial bound outside that regime. The theorem does not remove the precision coupling: margins can be arbitrarily smaller relative to R in the original open question.

## 4. Exact actual rank-one horn subclass (not arbitrary perturbations)

For the true spherical W_s family with lifted linear columns \((0,0,J_1)\), use stereographic actual sites \(x_s(z)=(s h z,2h-1)\), \(z=(t,y,w)\), \(h=(1+s^2\|z\|^2/4)^{-1}\). The rank-four subspace is \(W_s=\mathrm{span}(V_0,D_1,D_2,D_3+sJ_1)\). The uniformly bounded linear matrix rows
\[
M_{11}-(s/2)(M_{03}+M_{34}),\quad M_{12},M_{13},M_{22},M_{23},M_{33}
\]
annihilate W_s. At a true site their values are \(s^2h^2\) times \((t^2-w,ty,tw,y^2,yw,w^2)\). Thus pointwise residual \(\delta\le\rho\) gives every component bounded by \(C\epsilon\) for \(\epsilon=\rho/s^2\), on the common bounded domain. In particular \(|t|\le C\epsilon^{1/3}\), \(|y|\le C\epsilon^{1/2}\), \(|w|\le C\epsilon^{2/3}\) when \(\epsilon\le1\). For the radial height use the literal affine subtraction
\[
x_4-1+(s/2)x_3=\tfrac12 h s^2[w-t^2-y^2-w^2]=O(\rho).
\]
Thus exactly analogous all-direction sheared box widths are
\[
(s\epsilon^{1/3},s\epsilon^{1/2},s\epsilon^{2/3},\rho).
\]
In (2) the first three exponents sum to 3/2, so H0 has order \(s^{-3/2}\theta^{-3/4}=\gamma^{-3/4}\); the growth exponent in (8) is now 3/4+1/2. Therefore (9) proves the same conditional linear bare-mean conclusion for the exact moving horn family on bounded normalized coordinates. This uses true matrix rows and exact geometry; it does not transfer the horn normal form of a *limiting* quadratic map to every perturbed moving W without additional error estimates.

## 5. Independent exact replay

Run `node replay.js`. It verifies 12 real moving systems of cubic, quartic and exact-horn types, 72 true sphere sites with exact Gram residual bounds, 288 actual sheared box-coordinate checks, and rational support marks for 752 directions. Independent anisotropic boxes are included, plus four explicit nontrivial collisions with *distinct maximizing means and positive support loss* in one mark box. In total 73 exact support-mark identities and 898 support error checks pass. The true controls use exponentially small s and t at four scales, not floating interpolation. The analytic derivation supplies the arbitrary moving rank-two local box estimate and mean threshold condition; the finite banks are not substituted for those quantifiers.
