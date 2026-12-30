# Weighted blow-up of the repaired five-parameter horn, and extension of the dyadic support endpoint to small deformation layers

This builds on the exact five-parameter affine horn algebra and its linear associative repair. It gives (i) an actual anisotropic residual-level criterion extending the exact-horn conditional linear theorem to a class of arbitrary nearby moving tables; and (ii) a finite-type structural fact about the opposite, low-residual sector: a nontrivial weighted deformation cannot reproduce the original rank-one exceptional horn at another exact normalized root in the same algebra chart. It can instead produce a rank-two quartic root, and the anisotropically scaled physical geometry still needs analysis. Hence this is not a proof of the full precision-free endpoint.

## 1. Repaired table and actual scalar inequalities

For an actual W near a complete first jet, use the exact quadratic-affine graph projection and normalized approximate-character table as in the earlier note. In a bounded normalized horn-basis neighborhood there is an exact associative repair with distance O(Δ), where Δ is the table's associativity defect. On residual layers \(\epsilon=\delta/s^2\) with \(\epsilon\gtrsim\Delta\), the actual approximate-character error remains O(ε) after this repair. Perform the bounded affine change to the exact horn normal form:
\[
TU=q_3r_2,\quad U^2=q_2U+q_3(Z-r_3T-r_1),\quad
TZ=r_2U+r_3Z+r_1T-r_2q_2,\quad Z=T^2
\tag{1}
\]
as algebra identities. The symbol Z is a literal affine key, not a replacement by T² at actual labels. Evaluating at each actual site gives these equations with errors O(ε). Substituting its relation \(Z=T^2+O(\epsilon)\) into the other rows gives
\[
\begin{split}
|TU-q_3r_2|&\le C\epsilon,\\
|U^2-q_2U-q_3(T^2-r_3T-r_1)|&\le C\epsilon,\\
|T^3-r_2U-r_3T^2-r_1T+r_2q_2|&\le C\epsilon.
\end{split}\tag{2}
\]
All coefficients, actual keys, and physical affine changes in normalized coordinates stay bounded in this chart. The actual fourth radial coordinate is affine in the original three tangent keys up to O(δ), by the W graph itself. Thus it is also affine in the literal T,U,Z keys up to O(δ).

## 2. At and above the natural weighted deformation scale

Define
\[
a = \max\{|q_2|^{1/3},|q_3|^{1/2},|r_1|^{1/4},|r_2|^{1/3},|r_3|^{1/2}\}.
\]
At a pointwise residual cutoff \(\epsilon\ge a^6\), the coefficients obey
\[
|q_2|,|r_2|\le\sqrt\epsilon,\qquad |q_3|,|r_3|\le\epsilon^{1/3},\qquad |r_1|\le\epsilon^{2/3}.
\]
The second row of (2), Cauchy--Schwarz and absorption of a fraction of U² give
\[
|U|^2\le C[\epsilon+\epsilon^{1/3}T^2]\quad\text{and hence}\quad
|U|\le C(\sqrt\epsilon+\epsilon^{1/6}|T|).
\]
Indeed the mixed coefficient term \(\epsilon^{2/3}|T|\) is at most a constant times \(\epsilon+\epsilon^{1/3}T^2\). Substituting this U bound into the third row gives
\[
|T|^3\le C[\epsilon+\epsilon^{1/3}T^2+\epsilon^{2/3}|T|].
\]
After divide by ε, \(v=|T|/\epsilon^{1/3}\) satisfies \(v^3\le C(1+v+v^2)\), hence v is bounded by a fixed constant. Thus
\[
|T|\le C\epsilon^{1/3},\quad |U|\le C\sqrt\epsilon,\quad |Z-T^2|\le C\epsilon.
\tag{3}
\]
If also \(|q_3r_2|\lesssim\epsilon\), the first row of (2) gives the genuine horn mixed product \(|TU|\le C\epsilon\). This extra condition is essential: the natural coefficient bounds alone permit \(|q_3r_2|\asymp\epsilon^{5/6}\), larger than ε.

Therefore any residual layer with cutoff \(\rho=s^2\epsilon\) satisfying
\[
\epsilon\gtrsim\Delta,\qquad
\epsilon\ge a^6,\qquad
|q_3r_2|\lesssim\epsilon
\tag{4}
\]
inherits the exact same physical dyadic boxes as the literal horn family. On the far dyadic band \(|T|\asymp d\), with \(\sqrt\epsilon\lesssim d\lesssim\epsilon^{1/3}\), the actual affine/sheared box widths are
\[
(s d,\ s\epsilon/d,\ sd^2,\rho).
\]
Here the fourth coordinate is the actual graph radial residual, not a changed sign or a hypothetical projection. The bounded affine changes of literal keys and radial shear preserve bounded query coefficients. The center \(|T|\lesssim\sqrt\epsilon\) has physical squared diameter O(ρ). The all-axis support count and geometric-bank lemma from the preceding exact horn note apply unchanged, yielding with \(H_0=s^{-1/6}\gamma^{-2/3}\) the layer cost
\[
\tau_{\rm layer}\lesssim R_\rho\ln(2+\rho/\gamma)+R_\rho^{4/5}[H_0(\rho/\gamma)^{4/3}]^{1/5}.
\tag{5}
\]
This extends the literal W_s example to all actual repaired moving hidden-table systems in this small-deformation residual regime. In a full stock with first cutoff \(\rho_0=\gamma\), if (4) holds at \(\epsilon_0=\gamma/s^2\), it holds for all larger dyadic cutoffs, so the prior mean summation gives
\[
\boxed{\tau\lesssim R+R^{4/5}(s^{-1/6}\gamma^{-2/3})^{1/5}.}
\]
In particular the same conditional linear net for \(R\gtrsim s^{-1/6}\gamma^{-2/3}\) applies to this wider moving family. If the cutoff is initially smaller, (5) and the same summation apply to the high residual layers satisfying (4); their thresholds can be reserved as in the prior proof. No claim is made that those high-layer nets hit heavy original ranges which obtain all their hit mass from the remaining low layers.

## 3. The opposite regime: a one-step no-recurrence result for the rank-one horn algebra

Assume a>0. The weighted scaling
\[
 T=a^2 t,\quad U=a^3 u,\quad Z=a^4 z,
\quad (Q_2,Q_3,R_1,R_2,R_3)=
(q_2/a^3,q_3/a^2,r_1/a^4,r_2/a^3,r_3/a^2)
\tag{6}
\]
preserves the exact algebra's canonical form (1). Indeed TU scales by a⁵, U² and TZ by a⁶, and Z−T² by a⁴. The five new coefficient magnitudes are at most one and at least one is equal to one. The scalar error estimates become O(ε/a⁵) for tu−Q3R2, O(ε/a⁶) for the other two rows of (2), and O(ε/a⁴) for z−t². If \(\epsilon\le a^6\), the proof of (3) with ε replaced by a⁶ bounds \(|T|\lesssim a^2,|U|\lesssim a^3\); hence the scaled t,u,z are bounded. In any sequence of exact or repaired associative tables with \(\epsilon/a^6\to0\), coefficients bounded as in (6), \(a\le1\), and repair valid at residual scale, the relevant sites consequently approach exact roots of a nonzero-parameter limit of (1).

We classify when such an exact normalized table has an embedding-dimension-two real root. Eliminate z by z=t². A root can have both t,u as independent tangent directions only if the derivatives of all three equations (2) vanish there. The derivative of tu−Q3R2 is (u,t), forcing t=u=0. Then the derivatives of the other two rows force
\[
Q_2=0,\quad Q_3 R_3=0,\quad R_1=R_2=0.
\tag{7}
\]
The constant equations are automatically satisfied under these conditions. In this case:
- If Q3≠0 then R3=0, so the exact algebra is \(tu=0,u^2=Q_3 t^2,t^3=0\). This is the full-rank H exceptional rank-one type (rank2 form on the two-dimensional tangent kernel), definite or indefinite.
- If Q3=0 and R3≠0, the equations are \(tu=u^2=0,t^3=R_3 t^2\). Locally at the origin the factor \(t-R_3\) is invertible, so \(t^2=0\); this is the ordinary rank-one length-three local algebra. The other root \((R_3,0)\) has rank two in the eliminated two-variable derivative and is regular.
- If Q3=R3=0, all five parameters are zero. Only this is the original rank-one H horn length-four embedding-dimension-two algebra.

Thus a nonzero weighted parameter limit **cannot reproduce the original rank-one H horn at an exact root**. It may yield an ordinary rank-one, a rank2-H exceptional, a regular root, a rank-two higher-type singularity in the full three-key evaluation map, or no real root. In particular a quartic rank-two successor is real: take \((Q_2,Q_3,R_1,R_2,R_3)=(-4,-1,-6,1,4)\), so the characteristic polynomial is \((t-1)^4\), with exact root \((t,u)=(1,-1)\). The root has one-dimensional tangent kernel after eliminating the z row.

This is a genuine one-step restriction on the associative repaired degeneracy, not an assertion that recursive rescaling of every physical W ends immediately. In particular the physical transform in (6) is anisotropic (weights 2,3,4); previously proved isotropic local higher-type estimates cannot simply be substituted after it without tracking the physical coefficients. And this analysis only applies in the regime where the raw associative defect is no larger than the true residual scale. The other regime remains in the approximate affine-associator branch.

## 4. Actual real controls of the weighted forms

Exact canonical tables (1) are realized as the graph rows of a real moving rank-four evaluation subspace. For a tangent symmetric block K let \(J(K)=K_{\rm tangent}-(\operatorname{tr}K/2)D(e_4)\). It is in the sphere-restriction space, vanishes in coordinates \((M_{00},M_{01},M_{02},M_{03})\), and has the required tangent block. Put \(W_s=\operatorname{span}(V_0+s^2J(A),D_i+sJ(B_i))\) for the exact normalized table coefficients. Its graph multiplication has those literal quadratic-affine rows. True sphere evaluation expansion about the pole gives
\[
\delta_s(x_s(v))\lesssim s^2\|vv^{\mathsf T}-A-Bv\|+s^3\|v\|^3
\]
on bounded normalized coordinates, by subtracting the corresponding W graph vector and estimating higher outer-product terms. The true stereographic tangent coordinates equal hv rather than v; this changes the bounded normalized expressions by O(s²\|v\|³) and is included in the exact Gram controls.

`node replay.js` checks five distinct nonzero weighted limit models: rank2-H, ordinary-plus-regular, cubic-split, mixed regular, and the exact mixed quartic. There are 320 full canonical associativity identities, eight root/derivative-rank checks, 24 exact weighted root identities, 15 real moving W graphs at three scale pairs, 69 genuine sphere evaluations with full exact Gram residual bounds, 144 literal normalized quadratic graph inequalities, and 180 dyadic horn magnitude inequalities at true near-deformation sites. The weighted-root classification and the bounds (2)--(5) are analytic results, not assumptions based on these banks.

## Remaining task

The actual chart algebra gives explicit natural parameter scales and rules out reproducing the same exact rank-one horn after a nontrivial associative weighted deformation. The high-residual small-deformation sector has the improved conditional support-net estimate. But no precision-free bound for all query directions at all residual scales is asserted, and the low-residual nonassoc or anisotropic successor cases still require new estimates.
