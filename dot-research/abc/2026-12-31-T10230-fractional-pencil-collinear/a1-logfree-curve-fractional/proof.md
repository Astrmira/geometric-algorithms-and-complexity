# Log-free actual mutual-failure and fractional coverage for any unit-speed smooth query-direction curve

At a physical source translated to 0 in R^d, let allowed query directions lie on a supplied C² unit-speed curve u:[0,L]→S^{d−1}. Thus ||u'||=1 and K=sup||u''|| is finite. Allowed radii and parameter subset may be arbitrary subfamilies; no radius aspect of the actual finite stock is bounded. (L=0 is a single-direction case.) Set κ=1/λ, δ=1−κ²∈(0,1). An actual bad query q=ℓu(t), ℓ>0, means some nonzero original site p satisfies ||q−p||<κ||q||. Invert sites to w=p/||p||². The acceptance test is the strict halfplane 2q·w>1.

A bad-query label is a genuine such query and one actual target w_i whose site makes it bad. Two labels mutually fail when neither accepts the other's actual target. A complete mutual-failure clique may come from any bad halfplane traces, not only individually mandatory sites. We prove a log-free clique bound:

    P_curve ≤ C (1 + sqrt L + (1+K)L) / sqrtδ

with an absolute constant C, uniformly in ambient dimension and arbitrary stock radii. Consequently the fractional all-query hitting-set optimum is O((1+sqrt L+(1+K)L)/sqrtδ), by the existing weighted graph-dual argument. This is a fractional theorem, NOT a dimension-independent log-free integer-degree theorem. The general halfspace strong ε-net rounding yields O((d+1) P_curve log(2P_curve)) actual neighbors; the earlier aspect-free grazing-band theorem already provides the dimension-independent O_curve(δ^-1/2 log(2/δ)) integer bound. In ambient dimension 3, known linear strong halfspace ε-nets remove the integer logarithm as well (the transfer is separately stated). For arbitrary higher d, integer log removal remains open here.

## 1. Exact bad thresholds, normalized projection and angular bands

For a clique label i let t_i be any allowed parameter realizing its query direction u_i=u(t_i). Write W_i=||w_i||, r_i=w_i/W_i, c_i=u_i·r_i>sqrtδ. The own exact threshold satisfies

    1/(2||q_i||) < ρ_i c_i W_i,
    ρ_i=(1+sqrt(1−δ/c_i²))/2 ≤ 1−δ/(4c_i²).

Distinct mutual-failure labels cannot have identical direction: the two strict own scalar support maxima would contradict each other. In particular the chosen t_i are distinct even on a self-intersecting parameter curve.

Let v_i=u'(t_i). Because u is unit speed on a unit sphere, u_i and v_i are orthonormal. Introduce the norm of the r_i projection onto their moving 2-plane,

    m_i=sqrt(c_i²+b_i²),  b_i=v_i·r_i,    sqrtδ<c_i≤m_i≤1,
    A_i=c_i/m_i=cos β_i>0,
    B_i=b_i/m_i=sin β_i,  β_i=atan2(b_i,c_i)∈(−π/2,π/2).

The critical grouping is by projection norm m_i, NOT by grazing cosine c_i. Split into bands μ≤m_i<2μ, with μ=2^j sqrtδ, j=0,...,floor(log₂(1/sqrtδ)). This includes m_i=1 in its appropriate band. We independently bound each band's clique size; as every cross pair in a subset is still a mutual-failure pair, it is legitimate to sort just the labels of that band by their t_i.

## 2. Adjacent parameter pairs: Taylor cross scores and actual strict product

Take any earlier/later labels i,j in the same projection band, gap h=t_j−t_i>0. Let K₀=1+K and say it is frame-short if

    h≤h_F=μ/(32 K₀).

In particular h≤1/32. Taylor's theorem with the ambient Euclidean second derivative bound (or its integral remainder along the curve) gives the two actual cross scores after normalizing by the corresponding projection norms:

    X=(u_j·r_i)/m_i= A_i+h B_i+e_i,
    Y=(u_i·r_j)/m_j= A_j−h B_j+e_j,
    |e_i|,|e_j| ≤ K h²/(2μ) ≤ h/64.

The second expansion is the Taylor formula for u(t_i) about t_j; its sign of h is negative. These formulas do not require any ambient 3D or co-planarity assumption, and use only the unit-speed curve's supplied derivatives.

If X,Y are both positive, true mutual fail combined with the strict actual thresholds gives

    X m_i W_i < ρ_j c_j W_j,
    Y m_j W_j < ρ_i c_i W_i,
    X Y < ρ_i ρ_j A_i A_j.

The inequalities are strict even if the original acceptance failure is exactly on its closed sink boundary, because the own true bad threshold bound is strict. We only multiply them in the positive case. Set a_i=δ/(4c_i²)∈(0,1/4), and similarly a_j. Then

    1−ρ_iρ_j ≥ a_i+a_j−a_i a_j ≥ (a_i+a_j)/2,

so, by AM-GM and m_i,m_j<2μ,

    A_iA_j(1−ρ_iρ_j)
      ≥ (δ/8)[A_j/(m_i² A_i)+A_i/(m_j² A_j)]
      ≥ δ/(4 m_i m_j)
      ≥ δ/(16 μ²).

This retains the stronger slack near grazing small projected norms. Let Δ=β_j−β_i. Expand the product:

    XY = A_iA_j − h sinΔ − h² B_iB_j + E,

where |E|≤2e(1+h)+e²≤3e≤2K h²/μ with e=K h²/(2μ); the loose inequalities hold because h≤1/32 and e≤h/64. Combining gives

    sinΔ ≥ δ/(16 μ² h) − (1+2K/μ)h.               (S)

No hidden radius comparison is used; the W_i cancel in the cross product.

## 3. Converting sine to actual angle drift, including near ±π/2

First assume X,Y>0. A decrease Δ≤−3π/4 is impossible: because both β_i,β_j lie in (−π/2,π/2), this would imply β_i≥π/4 and β_j≤−π/4. Thus B_i≥1/sqrt2, B_j≤−1/sqrt2, and the Taylor errors ≤h/64 give X>A_i and Y>A_j, contradicting XY<ρ_iρ_j A_iA_j<A_iA_j.

For Δ≥0 in (−π,π), Δ≥sinΔ. For −3π/4<Δ<0, Δ≥4 sinΔ: equivalently |Δ|≤4 sin|Δ| on [0,3π/4], which follows from sin x≥2x/π on [0,π/2] and sin x≥sqrt2/2 on [π/2,3π/4]. Hence (S) always implies

    Δ ≥ δ/(16 μ² h) −4(1+2K/μ)h                  (G)

in the positive-cross case (multiplying a possibly negative lower bound by 4 only increases the retained positive term relative to the stated weaker constant). In particular all such pairs have negative drift at worst −4(1+2K/μ)h.

Now allow X≤0. Since A_i>0 and A_i²+B_i²=1, if B_i≥0 then A_i+h B_i≥h(A_i+B_i)≥h>|e_i|, a contradiction. Thus B_i<0 and A_i≤h+|e_i|≤2h. If Δ<0, both angles are negative with β_j<β_i<0. Their possible downward angle gap is bounded by distance of β_i to −π/2:

    −Δ ≤ β_i+π/2 = asin A_i ≤2 A_i ≤4h,

using A_i≤2h≤1/16. For Δ≥0 the same lower drift bound is trivial. The symmetric case Y≤0 implies B_j>0 and A_j≤2h; for a downward pair both angles are positive, so its decrease is at most π/2−β_j=asin A_j≤4h. Thus EVERY frame-short pair, even at zero or negative cross-score boundaries, has

    Δ ≥ −4(1+2K/μ)h.                            (D)

Moreover any frame-short pair for which a cross score is nonpositive has h≥sqrtδ/(4μ), because the relevant A≥sqrtδ/(2μ) strictly and A≤2h. This observation avoids treating such pairs as arbitrary angle resets.

## 4. Telescoping good angle drift over one projection band

Let n_μ≥1 be the number of labels in the band, sorted by chosen parameters. All adjacent parameter gaps sum to ≤L. Define good gaps as those frame-short with both cross scores positive. All other gaps are either frame-long, or frame-short with a nonpositive cross score.

The number of frame-long gaps is at most L/h_F=32K₀ L/μ. Their actual angle difference is always ≥−π even without Taylor control. The number of frame-short nonpositive-cross gaps is at most 4L μ/sqrtδ by the preceding minimum distance. All these latter gaps, crucially, still have the controlled negative drift (D).

The total sum of signed angle differences over all consecutive labels is β_last−β_first≤π. Therefore summing (G) over good gaps and subtracting the possible negative drift of all omitted gaps yields

    (δ/(16 μ²)) Σ_good 1/h
      ≤ π + π(32 K₀ L/μ) + 4(1+2K/μ)L
      ≤ π+(32π+12)K₀ L/μ.

The last inequality uses μ≤1. The length term covers both good and frame-short omitted gaps once, without overcounting possible positive drift. If g is the number of good gaps, Cauchy-Schwarz g²≤(Σ_good h)(Σ_good 1/h)≤ L Σ_good 1/h gives

    g ≤ 4μ sqrt[L(π+(32π+12)K₀ L/μ)/δ].

Adding the other gap counts,

    n_μ ≤ 1 + 4μ sqrt[L(π+(32π+12)K₀ L/μ)/δ]
                  + 32K₀ L/μ + 4 L μ/sqrtδ.

This bound does not assume the entire projection band is one connected block of labels, coherent target radii, a particular radial distribution, or small total curve length. The only genuine large angle resets came from frame-long gaps; the smaller nonpositive-cross gaps were not silently charged as unrestricted resets.

## 5. Dyadic summation: no log loss in the clique

For the dyadic μ_j=2^j sqrtδ up to 1 (last band μ_j may equal 1),

    Σ μ_j ≤2,
    Σ sqrt(μ_j) ≤1/(1−2^(-1/2)),
    Σ 1/μ_j ≤ 2/sqrtδ,
    number of bands≤1/sqrtδ.

The last inequality is floor(log₂ x)+1≤x for x=1/sqrtδ≥1. Expand the square root in the good term via sqrt(a+b)≤sqrt a+sqrt b. Summing all band bounds gives the explicit conservative estimate

    P_curve ≤ [1 + 8 sqrt(πL)
               + 4L sqrt((32π+12)K₀)/(1−2^(-1/2))
               +64 K₀ L + 8 L] / sqrtδ.

In particular this is O((1+sqrt L+K₀ L)/sqrtδ), log-free independent of ambient dimension and stock aspect. If only one parameter occurs, the actual clique number is 1. Empty label set has zero clique number. The proof applies to all real degeneracies and strict badness, with the projection norm bands always nonempty only where m_i>sqrtδ.

## 6. Consequence and limits

In the finite LP dual for hitting all actual bad halfplane traces, associate one actual bad target to each trace. Form the undirected graph of mutually failing labels. For nonnegative feasible dual mass y of total T, weighted ordered coverage W=Σ_{i,j}y_i y_j 1_{w_j accepted at q_i}≤T by the original actual-target constraints. The weighted Motzkin-Straus mass argument gives complement-of-mutual-failure ordered mass≥T²/P_curve (including accepted diagonals); directed coverage is at least half that. Therefore T≤2P_curve. LP strong duality yields the claimed log-free fractional cover. The same argument was proved explicitly in A1-collective-sink-packing-rate/proof.md and query-direction-arc-law.md.

For any fixed unit-speed regular segment, unit-site private-query packing gives Ω(δ^-1/2) individually mandatory actual neighbors, so also a matching fractional lower when full radii are allowed. The fractional result holds in arbitrary ambient dimension, with no radius aspect dependence. Converting to actual integer neighbors still requires more than pairwise clique structure in d≥4; the generic strong halfspace ε-net incurs a logarithm, and the deterministic aspect-free chart construction also incurs a logarithm. No claim of log necessity or general integer equality is made. A sharp planar arbitrary-direction law and the bounded-radius smooth curve convex-envelope theorem remain separate exact integer results.
