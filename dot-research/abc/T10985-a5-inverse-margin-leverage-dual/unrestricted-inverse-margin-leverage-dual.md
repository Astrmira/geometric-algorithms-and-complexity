# Inverse-margin leverage dual for unrestricted spectral transport

This is a further analytic consequence of the actual unrestricted spectral relaxation in unrestricted-spectral-transport-arithmetic-bound.md. It gives a reusable dual constraint on the full column-margin distribution and strengthens the spectral-cap arithmetic lower strictly in its lower fractional branch. It is not an exact unrestricted value formula.

## 1. Inverse-margin constraint for high spectral projectors

Let H be the repaired real row-one centered transport covariance, D_m=diag(m_i), so 0≼H≼D_m. At least r−o(K) eigenvalues of H are ≥e−ε for each fixed ε>0, where μ=1/β and e≥μ/C as proved there. Choose a spectral orthogonal projector Π of rank r' with r'/K→β onto such high eigenspaces and put τ=e−ε>0. Then

    H≽τ Π,
    ℓ_i=Π_ii∈[0,1],   Σ_i ℓ_i=r',
    ℓ_i≤L_τ(m_i):=min{1,f(m_i)/τ}.

The last follows by taking diagonal of H≽τΠ and using actual single-column square cap H_ii≤f(m_i). If m_i=0, the column is identically zero so Π row/column i zero. Restrict to positive margins. From τ D_m^−1/2 Π D_m^−1/2 ≼ I, and equality of nonzero spectra of XXᵀ, XᵀX, an orthonormal range matrix U of Π satisfies τ UᵀD_m^−1 U≼ I. Taking trace,

    Σ_{m_i>0} ℓ_i/m_i ≤ r'/τ.

This is stronger than the first-moment trace constraint and explicitly depends on individual margin inverse weights. Also at least r' margins satisfy m_i≥τ by min-max from H≼D_m. Select a set I of exactly r' such indices.

General scalar dual: suppose B≥0 and A,α obey

    m ≥ L_τ(m) (A−B/m)_+        for all m>0;
    m ≥ α+L_τ(m) (A−B/m)_+      for all m≥τ.

Then on every coordinate m_i≥α·1_{i∈I} + ℓ_i (A−B/m_i) (φ positive part handles either sign, and zero margins have no leverage). Summing and using the inverse constraint yields

    M≥ r' (α+A−B/τ).

Hence μ≥α+A−B/e after taking the ε→0 limit for continuous choices of scalar dual multipliers. This includes heterogeneous margins and non-coordinate spectral projectors; no old-height classification is needed.

## 2. Explicit optimized two-parameter dual

Let e=q+x with q=floor μ≥1, 0<x<1 (if e≤q, bounds trivial; e≤μ from previous theorem). Work first with τ in the same noninteger interval and then pass to e; below write e directly. Set z=√x, y=q+z=f^−1(e), w=x(1−x). For any

    0≤B≤Bmax=q y(1−z),     A=e+B/q,

the first inequality of the dual holds. To see this, whenever A−B/m>0 it suffices A≤m/L_e(m)+B/m. For m≤q, f(m)≤m and L_e(m)=f(m)/e, so m/L_e(m)≥e and B/m≥B/q. For q<m<y, let t=m−q∈(0,z). The required inequality is equivalent to

    B≤ e q m (1−t)/f(m).

The ratio m(1−t)/f(m)=[q+(1−q)t−t²]/[q+t²] decreases with t∈[0,z]: numerator of derivative is (1−q)(q−t²)−4qt≤0. Thus the right is minimized at y and equals Bmax. For m≥y, L_e=1; m+B/m increases as m≥y≥√B, and at y the same required bound is B≤q y(y−e)/(y−q)=Bmax. Thus all m>0 checked, including arbitrary m≫e.

For high m≥e, A−B/m>0. On e≤m≤y, the function to minimize is

    m−L_e(m)(A−B/m) = m−(A/e)(m²−2qm+q(q+1))
                        +(B/e)(m−2q+q(q+1)/m).

Its second derivative is −2A/e+2B q(q+1)/(e m³)≤0: indeed B≤Bmax≤q² and A≥q+B/q, while m≥q; so A m³−B q(q+1)≥q⁴−Bq≥q⁴−q³≥0. Hence its minimum is at e or y. For m≥y, the expression m−A+B/m increases, so no smaller than at y. We may take α as the smaller of these two endpoint values.

Substituting in μ≥α+A−B/e gives the rigorous bound

    μ ≥ min { F1(B), F2(B) }  for all 0≤B≤Bmax,
    F1(B)=e+w + [w x/(q e²)] B,
    F2(B)= y − (1/e−1/y) B.

This is a stronger scalar condition than previous simple energy-waste cap.

## 3. Closed optimum of this dual and the strengthened lower branch

For fixed q and x define z=√x, ϕ=(√5−1)/2. If z≥ϕ, then F1(0)≥F2(0)=y; maximization of the minimum occurs at B=0 because F2 decreases, giving μ≥y and x≤a² as earlier.

If 0<z<ϕ, F1(0)=q+2z²−z⁴<q+z=F2(0), F1 strictly increases and F2 strictly decreases. Their unique crossing occurs INSIDE the allowed interval: at Bmax,

    F2(Bmax)−F1(0)
       = z³[ q(z−1)+1−2z+z³ ] / (q+z²) <0,

because q≥1 implies bracket≤−z+z³<0. Thus B* is positive and <Bmax. At their crossing the maximum minimum equals

    L_q(x) = q + [2z²−z⁴+R z]/(1+R),
    R=z³(1+z)(q+z)/(q(q+z²)) >0,

the ratio of F1 to negative F2 slopes. This lies STRICTLY between the earlier lower q+2x−x² and q+sqrt x on the open lower branch, with upper endpoint agreement at the golden ratio switch. The function increases continuously: its two component functions 2x−x² and sqrt x increase, the second is ≥first in this branch, and R increases (log derivative 3/z+1/(1+z)+1/(q+z)−2z/(q+z²)>0). Thus for any μ=q+a with 0<a<ϕ, unique inversion of L_q(x)=μ gives a strictly smaller allowed x than before, and true C≥μ/(q+x). For a≥ϕ the upper branch remains x≤a². At μ integer the old e≤μ argument handles it.

Numerical illustrations (not proof inputs): at μ=8/5, x≤0.3659240980..., C≥1.1713681618...; at μ=11/7 x≤0.3416291480..., C≥1.1712838631.... This is a modest strict improvement over the earlier spectral-cap lower, not a closure of the gap to known strict upper counterexamples. The more reusable advance is the inverse-weighted active projection constraint and scalar dual, which may allow stronger duals or interaction bounds than this closed family. No finitetype or prescribed free geometry is used in the derivation.