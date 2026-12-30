# Exact real fulljet rank-one horn: anisotropic dyadic support packs improve the precision scale

This is an addendum to the all-axis support mark estimate and the normalized rank-one horn classification. It treats one genuine real moving rank-four family, not an arbitrary moving perturbation converging to that normalized model. The improvement uses the simultaneous cubic, mixed-product, and square residuals of the horn, rather than putting all labels in one coarser box. All original query directions are allowed.

## 1. A geometric-decay support-bank lemma

Suppose a label group of size n, absolute threshold k and \(R=n/k\) admits a partition into subgroups indexed by \(\ell\ge0\). On subgroup \(\ell\), at every absolute threshold, there are support-means packs of size at most \(C H2^{-\ell}\), in the sense that the original separated-test net cost is at most
\[
C\min\{H2^{-\ell},R_\ell\ln(2+H2^{-\ell}/R_\ell)\}.
\]
Ignore empty and too-small groups. The constants are fixed and the bank can be finite or arbitrarily long. Let \(a>0\) be any fixed number, and share the threshold in proportions \(c_a2^{-a\ell}\). Since each subgroup's fraction is at most one, its resulting inverse fraction is \(R_\ell\le C_a R2^{a\ell}\).

For \(H/R\le1\) sum the H alternative, obtaining \(O(H)\). For \(Q=H/R>1\), split at
\[
L=\left\lceil\frac{\log_2 Q}{1+a}\right\rceil.
\]
For \(\ell\ge L\), use the H alternatives, whose sum is \(O(H2^{-L})\). For \(\ell<L\), use monotonicity of \(r\ln(2+h/r)\) in r and the estimate on \(R_\ell\); their sum is at most
\[
C_a R\sum_{\ell<L}2^{a\ell}[1+\log_2 Q-(1+a)\ell]
\le C'_a R2^{aL}.
\]
The last inequality follows from substituting \(d=L-\ell\), and summing \(2^{-ad}(1+d)\). The two sums agree in order. We have a combined net on the original labels with
\[
\boxed{\tau\le C_a R^{1/(1+a)}H^{a/(1+a)}.}\tag{1}
\]
This formula also upper-bounds the \(H\le R\) case. No population distribution across the subgroups has been assumed. This differs from using a maximum pack size per bank and paying the number of geometrically separated scales. In the application take \(a=1/4\).

## 2. Exact physical horn and its stronger dyadic boxes

In the real Frobenius sphere-restriction space use
\[
W_s=\operatorname{span}(V_0,D_1,D_2,D_3+sJ_1),\quad 0<s\le1,
\]
with \(V_0,D_i,J_1\) as in the exact normalized horn construction. In a fixed bounded spatial z domain write the true sphere site as
\[
x_s(z)=(s h z,2h-1),\quad z=(t,y,w),\quad h=(1+s^2\|z\|^2/4)^{-1}.
\]
The actual Hilbert residual is distance of its evaluation matrix to \(W_s\); the maximum of the ten orthonormal original restrictions is equivalent up to \(\sqrt{10}\). On a layer \(\delta\le\rho\), put \(\epsilon=\rho/s^2\). As proved in the preceding exact horn note, six actual uniformly bounded linear rows annihilate \(W_s\); their values equal \(s^2 h^2\) times
\[
(t^2-w,ty,tw,y^2,yw,w^2).
\]
Thus all six latter scalar quantities have magnitude \(O(\epsilon)\), and
\[
|t|\lesssim\epsilon^{1/3},\qquad
|y|\lesssim\min(\sqrt\epsilon,\epsilon/|t|),\qquad
|w-t^2|\lesssim\epsilon .
\tag{2}
\]
The cubic bound uses \(|t|^3\le |tw|+|t||t^2-w|\), with bounded t. Retain the actual physical tangent coordinates, and set the exact radial error
\[
E=x_4-1+(s/2)x_3=\tfrac12 h s^2(w-t^2-y^2-w^2),\qquad |E|\lesssim\rho.\tag{3}
\]
This is a bounded affine shear of the true physical coordinates, so the original unit-normal affine tests have bounded coefficients in \((x_1,x_2,x_3,E)\), with unchanged margins. There is no restriction on the transverse derivatives or query thresholds.

When \(\epsilon\gtrsim1\), or at the center \(|t|\le C\sqrt\epsilon\), the true stock diameter is \(O(\sqrt\rho)\) because (2) bounds y,w too. The main paired-projection spherical diameter estimate gives \(O(R\ln(2+\rho/\gamma))\) at an absolute threshold in that group.

On the rest split by sign of t and dyadic size \(T_\ell=C_1\epsilon^{1/3}2^{-\ell}\) down to \(T_\ell\asymp\sqrt\epsilon\). Only nonempty bands need be kept, and all constants in this partition are fixed. In such a band \(|t|\asymp T_\ell\), so (2) gives \(|y|\lesssim\epsilon/T_\ell\), \(|w|\lesssim T_\ell^2\). Consequently the actual sheared box widths are
\[
D_\ell\lesssim(sT_\ell,\ s\epsilon/T_\ell,\ sT_\ell^2,\ \rho).\tag{4}
\]
This bound retains all of the anisotropic mixed product ty, rather than bounding y by its worst center scale across the whole stock.

Write \(U=\rho/\gamma\ge1\), \(\theta=\gamma/s^2\). We need only consider \(\theta\le1\) (else even the whole bounded normalized stock has physical squared diameter \(O(\gamma)\)). For \(T_\ell\in[c\sqrt\epsilon,C\epsilon^{1/3}]\), each of the four upper width-scale expressions in (4) divided by \(\gamma\) is bounded below by a positive absolute constant: the fourth by U, the w-coordinate by \(cU/s\), the y-coordinate by \(cU/(sT_\ell)\), and the first by \(c\sqrt{U/\gamma}\) on the small-margin regime. Thus the all-axis support mark estimate (using these upper widths even if an actual coordinate range is smaller) gives
\[
\begin{split}
H_\ell
&\lesssim\left[\frac{(sT_\ell)(s\epsilon/T_\ell)(sT_\ell^2)\rho}{\gamma^4}\right]^{1/2}
\lesssim H_0 U^{4/3}2^{-\ell},\\
H_0&=s^{-3/2}\theta^{-2/3}=s^{-1/6}\gamma^{-2/3}.
\end{split}\tag{5}
\]
This is a strict improvement on \(\gamma^{-3/4}\) when \(s/\sqrt\gamma\to\infty\). It also improves the preceding coarser whole-horn product box, which forgot the dyadic mixed-product constraint. Equation (5) gives an upper bound on candidate pack size, not a sharp lower-bound claim.

On that pointwise layer give a fixed share of the threshold to the center group, and split the rest between the two signs. Lemma (1) with \(a=1/4\), then the local support-means repair estimate, gives
\[
\tau_{\rm layer}\lesssim
R_\rho\ln(2+U)+R_\rho^{4/5}(H_0 U^{4/3})^{1/5},\tag{6}
\]
where \(R_\rho\) is the inverse fraction on the entire residual layer. For a smaller sign subgroup use monotonicity in its R. Large-final-cutoff layers remain covered by the diameter argument.

## 3. Bare first-moment linear result in the new horn precision scale

Partition actual labels by successive dyadic residual cutoffs \(\rho_j=2^j\gamma\). If \(N^{-1}\sum_i\delta_i\le C_0\gamma\), their fractions satisfy \(p_j\le C,2^{-j}\). Allocate global threshold in shares \(\beta_j=c2^{-j/2}\), so \(R_j=R p_j/\beta_j\le C R2^{-j/2}\). The first term of (6) sums to \(O(R)\). The second is at most
\[
C(R2^{-j/2})^{4/5}(H_0 2^{(4/3)j})^{1/5}
=C R^{4/5}H_0^{1/5}2^{-2j/15}.
\]
Consequently
\[
\boxed{\tau\lesssim_{C_0} R+R^{4/5}(s^{-1/6}\gamma^{-2/3})^{1/5},}\tag{7}
\]
and in particular a linear bare-mean strong net for **all** actual affine cap queries whenever
\[
R\gtrsim s^{-1/6}\gamma^{-2/3}.
\]
The constants also depend on the fixed bounded normalized z domain. All allocations act on original labels. If thresholds below one occur, selecting all qualifying labels is allowed and no larger than the bound, as in the standard shifted-log repair.

Comparison: main four-tubes plus near-line support already supplies the generic ten-equation sufficient scale \(R\gtrsim\gamma^{-3/4}\), and the all-axis whole-horn box confirms it independently. The dyadic mixed-product estimate improves this scale by the factor \((\sqrt\gamma/s)^{1/6}\), for the exact real W_s horn family. It is a conditional progress result, not the original precision-free endpoint or an extension to unbounded further moving perturbations of the rank-one normalized horn.

## 4. Independent exact replay

Run `node replay.js`. The four s/t0 banks use 48 truly different far dyadic bands from \(\epsilon^{1/3}\) down to \(\sqrt\epsilon\), with rational centers and literal off-graph mixed-product noise. Replay checks 288 genuine sphere points with their exact full Gram residuals in the declared layer, 1,728 exact annihilating matrix row identities, 1,152 actual sheared-coordinate bounds, and 48 product-scale identities. An additional 12 true near-center controls verify squared-chord bounds. The analytic allocation and arbitrary-length bank result (1) are proved above; no finite number of bands is assumed.
