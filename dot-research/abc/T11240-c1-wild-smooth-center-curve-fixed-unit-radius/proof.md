# C1: one fixed smooth positive-curvature center curve and one fixed unit radius already give the full ordinary 3D logarithm

Packet 179 proves a sublog strong-net upper for every fixed tame definable one-dimensional locus of allowed ball centers, even allowing all radii. The present result proves the opposite extreme once tameness is dropped, **with the same single radius for every query**. It is a true smooth embedded regular curve, arbitrarily close to a circular arc in any prescribed finite C^m norm, and with curvature bounded positively. The freedom in precision is important. This is a center restriction, not a fixed smooth data-support claim.

## 1. The theorem

Fix a nontrivial sufficiently short unit circular arc γ₀ in R³ and its circle center O. For every integer m≥0 and every η>0, there exists a compact embedded C∞ regular curve Γ, parameterized on the same interval as γ₀, with \(\|\gamma-\gamma_0\|_{C^m}<\eta\), and nonzero curvature everywhere, such that:

For the **single fixed radius 1**, centers restricted to Γ, and data allowed in ANY prescribed open neighborhood of O, the extremal ordinary 3D strong-net profile is the full unrestricted profile
\[
                  (1+o(1))N(1-e^{-\ln R/k}),\qquad R=N/k\to\infty.
\]
On every prescribed compact positive interval of k/ln R, the existing common-sample leading critical-window conclusion holds. One and the same Γ works for all N,k, all precision/accuracy choices and arbitrarily small data neighborhoods. It contains exact center banks for all finite switching tables needed by the existing profile theorem, with true **unit balls**; the samples themselves may vary with N,k. This does not assert the full original C1 simultaneous all-k common-data-stock property or a fixed data distribution.

Moreover Γ may agree with γ₀ to all derivatives at one endpoint, and have total perturbation supported in a sequence of disjoint tiny intervals accumulating only at that endpoint. We may impose uniform arbitrarily small C² perturbation too, regardless of the requested m. Thus a C∞ curve with curvature bounded away from zero is no substitute for the uniform affine-plane intersection control in 179. Even a curve arbitrarily close to a fixed sphere of unit-ball centers (the sphere singleton radius theorem gave a linear bound) can recover the entire logarithm if arbitrarily fine distinctions are permitted.

## 2. A transverse squeeze of centers while preserving actual unit-ball traces

The input combinatorial construction is main's existing Astrmira/geometric-algorithms-and-complexity, paper/geometric-transversals/chapters/09-switch.tex, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, thm:profile, lem:switch and sec:intervalgeom, sec:switch-groups. We do not claim its switch combinatorics, dense/sparse probability proof, or leading profile as new. The new ingredient is the following exact finite geometric implementation with a free arbitrarily strong transverse squeeze, keeping the ball radius exactly one. It replaces the fixed cylinder sample of the old implementation by a slightly varying actual radial coordinate.

Write the rational unit-circle map
\[
                    V(y)=\frac{(1-y^2,2y)}{1+y^2}.
\]
Let w be a horizontal site parameter, y its angular parameter, and A>0 and s the analogous query parameters. Choose 0<A<1 sufficiently small and put
\[
      \lambda=1-\sqrt{1-A^2}>0,\qquad A^2+\lambda^2=2\lambda.
\]
In particular λ/A²=1/(1+sqrt(1−A²))∈[1/2,1] and λ→0 as A→0. For any 0<ε≤1 let β=ε² and construct an actual point and an actual center
\[
    p_{w,y}=(\beta w,r_w V(\epsilon y)),\qquad
    r_w=1+\tfrac12\beta(1-\beta)w^2,\qquad
    c_{A,s}=(A,\lambda V(\epsilon s)).                        \tag{1}
\]
The query ball has exactly radius **one**. Its center satisfies |c|²=2λ, regardless of ε; in particular it contains the origin strictly when λ<1/2. If rational parameters are needed for finite arithmetic tests, choose rational u>0, A=2u/(1+u²), λ=2u²/(1+u²); the points and centers in (1) are then rational for rational w,y,s,ε. We do not assert uniform short bits.

Let D=V(εy)·V(εs). A direct expansion of the actual unit-ball power gives
\[
 \frac{|p_{w,y}-c_{A,s}|^2-1}{\beta}
 =w^2-2Aw+\tfrac14\beta(1-\beta)^2w^4
               +2\lambda\frac{1-D}{\beta}
               -\lambda(1-\beta)w^2D .                       \tag{2}
\]
Indeed |p|²=(βw)²+r_w²=1+β w²+¼β²(1−β)²w⁴, |c|²=2λ and p·c=βwA+r_wλD. The rational circle identity
\[
                 \frac{1-D}{\beta}
       =\frac{2(y-s)^2}{(1+\beta y^2)(1+\beta s^2)}             \tag{3}
\]
shows that the angular term divided by A² is between fixed positive multiples of (y−s)² whenever |y|,|s|≤small fixed constant, with constants **independent of ε**. The last term of (2) has absolute value at most λw², again independent of ε. The extra nonnegative quartic term is at most w⁴/4. Therefore we can make the angular contraction as small as desired after fixing all other finite geometric scales, with no loss of the switch trace signs below. Crucially this contracts the site horizontal coordinate by β and adjusts its tiny radial displacement; merely shrinking center angles without this physical change would not preserve the comparison.

## 3. Exact switch-bank replay for arbitrarily tiny ε

For a finite bank with radices m_i≥2, input address h, query start a, desired output t, and final address v(h) obtained under the prescribed identity/suffix-move table, use the same exponent coding as main:
\[
 A_z=3^z,\ B_1=1,\ B_{i+1}=16 A_{m_i-1}B_i,\quad
 H_h=1+\sum_i A_{h_i}B_i,\quad
 w_h=q C^{-4H_h},\quad T(v)=\sum_i C^{-3A_{v_i}B_i}.
\]
Here C≥128 is sufficiently large and q>0 is an arbitrary further common small **horizontal** scale. It is fixed before shrinking ε. For a query with start a choose A in
\[
                          w_a/10<A<w_a/6 .                    \tag{4}
\]
Within this open interval take different A for every distinct query (including outputs and group choices); finitely many such A can be chosen, and for different starts the intervals are disjoint because the w codes differ by factors at least C⁴. They can be chosen rationally parameterized by u as above. Thus each query has distinct horizontal center coordinate A. Choosing q sufficiently small puts all A and w in any desired small positive neighborhood of zero; in particular assume A<1/4, λ<1/4, w<1/4. For the selected group use site y=b_j+T(v(h)) and query s=b_selected+T(t), where b_j are arbitrary distinct small group offsets, all chosen within |y|,|s|≤1/8 after C large. Single-group is the special case. Fix these offsets before C; the positive minimum separation of a finite bank controls exclusion of other groups.

If h≤a, lexicographically by highest differing digit, then w_h/A≥6. Hence w²−2Aw≥(2/3)w², and (2) is strictly positive: its angular and quartic terms nonnegative and the only possibly negative term has magnitude ≤λw²<(1/4)w². All these data labels are excluded independent of ε.

If h>a, let i be the highest differing input digit, z=h_i>a_i, Δ=H_h−H_a. As in the source table,
\[
     0.6 A_zB_i<\Delta<1.1 A_zB_i,\quad
                         6 C^{-4\Delta}< w_h/A < 10 C^{-4\Delta}.
\]
For completeness the leading exponent difference is (A_z−A_{a_i})B_i with A_{a_i}≤A_z/3, while the lower digit sum has magnitude <B_i/15. The displayed slack follows because A_z≥3. In particular Δ is positive integer and w/A<1/2. Move all non-angular terms of (2) to the right. Membership is equivalent to
\[
  2\lambda(1-D)/\beta <
       2Aw-w^2-\tfrac14\beta(1-\beta)^2w^4
                          +\lambda(1-\beta)w^2D .
\]
The right side lies between Aw and 3Aw. Indeed w≤A/2, A<1/4, so 2Aw−w²≥(3/2)Aw, the quartic is ≤w⁴/4≤(A²/32)Aw, and the possible signed radial term has absolute value ≤λw²≤(1/8)Aw. The upper follows from the same bounds. Dividing by A² gives a right side between fixed positive multiples of C^{-4Δ} independent of ε. The left divided by A² is between fixed positive multiples of (y−s)² by (3).

In the selected group, if v(h)=t, the left side vanishes exactly and this is strict inclusion. Otherwise let j denote the earliest differing output digit and E=A_min(v_j(h),t_j)B_j. The earliest differing term of T has absolute magnitude between (1/2)C^{-3E} and 2C^{-3E} after bounding all later terms by a geometric series (their exponents start at least 3·16A_{m_j−1}B_j, while the other term at the first differing digit is exponentially smaller). Hence the actual circle comparison is exactly 3E>2Δ for sufficiently large C: the integer exponent gap absorbs the fixed comparison constants, uniformly in ε. Equality never occurs. If j<i, 3E≤3B_i/16<2Δ. If j>i, 3E≥48A_zB_i>2Δ. If j=i and min(v_i(h),t_i)≥z, 3E≥3A_zB_i>2Δ, else 3E≤A_zB_i<2Δ. These are precisely the source switch rule (fixed higher input digits and earlier output prefix, differing z>a_i with v_i(h)=t_i or min(v_i(h),t_i)≥z). Different groups have a fixed positive y−s separation once C large after the finitely many offsets; for h>a the right is ≤30C^{-4} and the left divided by A² bounded below, so strictly excluded. The h≤a case already excludes. Thus all signs are strict, and C can be fixed once for the given finite bank **for every ε∈(0,1]**.

Actual sites within each group are distinct by the distinct w_h, and across groups by the distinct angles after contraction by positive ε. For finite data-label replication choose distinct arbitrarily close actual points with the same strict signs for every finite witness ball; no center/radius changes. Additional filler labels outside all witness balls can use formula (1) with a small negative w: the w²−2Aw term >w², quartic nonnegative, last term of magnitude ≤λw², angular nonnegative. Thus filler can also be chosen arbitrarily near (0,1,0). These facts handle exact size rounding and finite copying with an extra digit as in the source leading proof. The bank with group offsets selects one group at a time, which is all the b=1 proof needs.

## 4. Centers arbitrarily close to the exact unit circular template

Take without loss of generality the baseline unit arc
\[
                    \gamma_0(t)=(\sin t,1-\cos t,0)
\]
for 0≤t≤T₀<π/4, with O=(0,1,0). At any anchor t₀ on it the local unit tangent e_x=γ₀'(t₀), inward normal e_y=γ₀''(t₀), transverse e_z=(0,0,1) are orthonormal. In coordinates at γ₀(t₀) with this frame, the baseline point at parameter t=t₀+arcsin A is exactly (A,λ(A),0). A center from (1) at A,s is displaced from that baseline point in local coordinates by
\[
     d_{A,s}(\epsilon)
       =\lambda(A)\big(0,V_1(\epsilon s)-1,V_2(\epsilon s)\big).
                                                                   \tag{5}
\]
For a fixed finite bank with distinct A as in (4), all parameters t=t₀+arcsin A are distinct, and their displacements tend uniformly to zero as ε→0. This convergence is independent of how close the finitely many A's are to each other: after fixing those A's, one can choose ε arbitrarily small. More explicitly |d|²=4λ² ε² s²/(1+ε²s²). By §3 this shrinking keeps all exact unit-ball trace signs, regardless of the final ε.

Under the corresponding rigid Euclidean placement, each data point from (1) tends to the common global circle center O when ε→0. In local coordinates its limit is (0,1,0), since βw→0, r_w→1 and V(εy)→(1,0). But γ₀(t₀)+e_y=O for every anchor. All data of a fixed finite bank, including chosen filler parameters and any finite additional sufficiently small strict replications, can therefore lie in an arbitrarily small given neighborhood of the same O. All witness radii are exactly 1, and each witness genuinely contains γ₀(t₀) in its interior. The latter common point may change with the bank; we do not assert one common inner point for all banks is required.

## 5. A fixed C∞ regular positive-curvature curve containing all center banks

All finite combinatorial banks needed by the existing b=1 sharp profile (dense/sparse tables, retained-label choices, finite copies and groups, finite choices of accuracy parameters and critical mesh) form a countable collection. For example enumerate *all* finite radices, tables of suffix/identity moves, finite retained subsets, and finite group counts; the angle offsets can be rationally chosen inside a small interval for each finite bank. Countably many finite replication and filler requests needn't be enumerated since they can be handled after the strict bank is realized. One may use a countable enumeration with repetitions so every needed finite bank occurs at arbitrarily large indices. This ensures arbitrary data localization at O even when the same table is requested later. Fix such an enumeration before constructing the curve.

Choose pairwise disjoint intervals I_j=(a_j,b_j) within (0,T₀) whose only accumulation is at 0, with a_j→0 positive, b_j/a_j bounded; e.g. a_j=T₀ 2^{-j-1}, b_j=3a_j/2. At anchor t₀=a_j implement finite bank j using §3 and the local orthonormal frame of the exact circular baseline. Fix its sufficiently large base C and then q small enough that every t_{j,l}=a_j+arcsin A_{j,l} lies inside I_j. The A's are all distinct, so these finitely many interpolation nodes have positive separations and positive distances to I_j endpoints. (The subscript l indexes each individual query in the finite bank.) Choose pairwise disjoint compactly supported smooth bump neighborhoods of the nodes inside I_j, each bump ψ_{j,l} with ψ_{j,l}(t_{j,l})=1 and bounded derivatives of every order. These bumps and all horizontal coordinates are fixed **before** choosing ε_j.

Let the vector in global coordinates corresponding to (5) be d_{j,l}(ε_j). Define the local perturbation
\[
                   b_j(t)=\sum_l d_{j,l}(\epsilon_j)\psi_{j,l}(t)
\]
(the letter b_j here denotes the perturbation function, not the earlier finite angular offsets). Every finite derivative seminorm of b_j tends to zero as ε_j→0, since each finite bump is now fixed and all its coefficient vectors tend to zero. From §3 shrinking ε_j leaves every trace sign exact. Choose 0<ε_j≤1, sufficiently small that:
- all data of this bank lie within distance 1/j of O;
- all derivative sup norms \(\|b_j^{(d)}\|_\infty\) for 0≤d≤j+m+2 are bounded by a_j^{j+2} times an absolute small positive factor;
- all derivative norms up to max(m,2) are less than a chosen global tolerance η' smaller than η, 0.1 and a harmless constant controlling the chosen vector C^m norm.

These are finitely many inequalities at each j and can be fulfilled simultaneously, even rationally selecting ε_j if desired. The data localization uses §4. Because every bank appears arbitrarily late, we can choose one occurrence with any prescribed small data neighborhood.

Set γ(t)=γ₀(t)+Σ_j b_j(t) for t>0, and γ(0)=γ₀(0). The sum is locally finite away from 0 and there is at most one active I_j at any parameter. It is C∞ at 0 with exactly the baseline jets: for each fixed derivative order d, eventually the bound a_j^{j+2} applies on every I_j, and there t≥a_j, so both b_j^{(d)}→0 and b_j^{(d)}/t→0. Outside the intervals the perturbation is zero. Induction on d using the difference quotient at 0 proves all derivatives exist continuously, equal zero for the perturbation. The same argument permits extension smoothly across 0 by baseline if desired. Elsewhere bumps are compactly supported in I_j, hence no endpoint issue. Because supports of different banks are disjoint the uniform finite derivative seminorms are bounded by the corresponding sup norms, giving the prescribed closeness.

γ is a true embedded regular positive-curvature curve. Its first global coordinate derivative remains >0 since γ₀,x'=cos t>√2/2 and the perturbation derivative has norm <0.1. Thus it is injective, with nonzero derivative. Baseline |γ₀'×γ₀''|=1; the change is at most |b'|+|b''|+|b'||b''|<0.21 by the chosen C² bounds. Hence the curve has nonzero curvature everywhere, including at the accumulation endpoint by equal jets. It is compact on the closed interval.

At each chosen interpolation node the constructed curve equals the desired center of its bank, since its bump equals one and all other supports are disjoint. Therefore every finite bank has all its genuine ordinary unit-ball centers on the **same single fixed curve Γ**. There are no approximated center coordinates in the actual result, since the interpolation values are exact.

## 6. Sharp profile conclusion and implications

The existing main b=1 leading profile uses the dense switch construction in regime k/ln R→∞ (with copying, rounding and possibly strict replication), sparse retained switch construction and finitely many group copies for each compact critical interval, and monotonicity in the ratio→0 case. By §§3–5 every required finite bank appears on Γ under a unit-radius restriction, with its actual trace signs, distinct physical data labels and arbitrary data localization near O. All known lower combinatorial steps and compact critical mesh transfer exactly. Any finite replicated labels can be made still closer to the corresponding data seed, and fillers outside all witness balls can be chosen via negative w near O. Thus for every accuracy request and N,k to which the existing theorem applies, its lower is available on this same Γ; unrestricted R³ ball upper from main controls the result above. Data and witness subsets may be chosen separately for different N,k as in that theorem. Curve Γ is fixed before all these choices.

This is a strong separation between analytic/tame and general smooth regular center geometry: packet 179's result applies to all fixed definable 1D center curves even with unbounded variable radii, but here a fixed C∞ curve of positive curvature and all radii exactly one achieves full log. Γ can be arbitrarily C^m-close to an arc of a unit center sphere on which only linear nets are possible for this singleton radius. Tame plane-section counts, rather than differentiability or nonvanishing curvature alone, carry essential information. This example also shows that some single fixed compact smooth center curve must have arbitrarily complicated intersections with affine planes (otherwise 179's uniform section bound would apply), although no explicit exact maximum oscillation function is claimed.

The construction uses arbitrarily fine center and data coordinates in distinct banks; the transverse squeeze shrinks physical distance margins, so it is **not** a C2 short-bit construction. No assertion of fixed data law, a single all-threshold sample, or exact analytic center curve is made. Native exact rational checks test finite physical unit sphere powers at several extremely small ε, independently verify all switch signs and distinct horizontal query parameters, and verify the deviations from the true circular baseline and rigid placement preserve unit-radius membership. The smooth interpolation argument and sharp asymptotic lower are analytical.
