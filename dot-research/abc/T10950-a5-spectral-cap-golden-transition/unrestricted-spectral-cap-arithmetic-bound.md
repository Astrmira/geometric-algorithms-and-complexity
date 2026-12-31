# Spectral-cap strengthening: a piecewise exact-form unrestricted lower bound

This replaces the scalar rounding step in unrestricted-spectral-transport-arithmetic-bound.md by a stronger energy-waste argument, using BOTH consequences of its proved unrestricted spectral relaxation. It gives a genuine stronger lower for all original actual geometries.

Retain μ=1/β=q+a, q=floor μ, 0≤a<1. Then

    liminf C_K ≥ μ / [q+max{1−sqrt(1−a), a²}].

For μ=8/5 it equals (8/5)/(2−sqrt(2/5)) ≈1.16998023646; for μ=11/7 it equals (11/7)/(2−sqrt(3/7)) ≈1.16804761511. The two branches switch at a=(sqrt5−1)/2 (and agree at endpoints). This improves μ/[q+a/(2−a)] strictly for 0<a<1, while the arithmetic-sequence-independent real upper counterexamples remain substantially higher.

## Proof

Use exactly the rigorous unrestricted spectral transport law already proved in Sections1–2 of unrestricted-spectral-transport-arithmetic-bound.md: take a subsequence of actual bounded-cost representations C_K→C, positive height ratio subseq θ→θ0>0, then actual repaired row-one M×K table mixture with fixed marginals m_i, centered PSD covariance H, H1=0,

    e_K→e=μ/(C θ0²)≥μ/C;
    Σ_{j≤r}(e_K−λ_j(H))_+=o(K);
    Σ_j(λ_j(H)−e_K)_+=o(K).

Hence tr H≥r e−o(K), e≤μ as tr H≤M, and tr R=o(K) for R=(H−e I)_+ (changing e_K to e costs ≤K|e_K−e|=o(K)). Also H≼diag(m) by the row-one PSD Cauchy inequality, so there are r−o(K) margins ≥e−ε for each fixed ε>0. To restate all predecessor quantifiers concisely: global slack total O(1) gives nuclear O(1); free rank yields r top old near b by compression interlacing and no high excess by PSD; true S=Θ(1/K) from old trace and score row bound; full row repair has nuclear Gram error o(K) after dividing actual c=Θ(K²). No fixed-type assumptions enter.

Define (f(m)=floor(m)+(m-floor(m))^2), the exact single-column cap. Each repaired table column has entries in [0,1] with sum m_i, hence squared energy ≤f(m_i) (fill ones until at most one fractional entry by convex pair transfer). Centering only subtracts a nonnegative diagonal term. Also H≼e I+R by spectral decomposition. Thus every diagonal entry satisfies BOTH caps, in particular

    H_ii ≤ min{f(m_i), e}+R_ii.

This follows since min(f,e+R_ii)≤min(f,e)+R_ii and R PSD. Therefore if we call phi_e(m)=m-min{f(m),e}≥0 the margin energy waste relative to these simultaneous caps, then

    Σ_i φ_e(m_i)
       = M−Σ_i min{f(m_i),e}
       ≤ M−tr H+tr R
       ≤ M−r e+o(K).

Thus there is at most μ−e units of average waste per required saturated mode. Select r−o(K) actual margins m_i≥e−ε. If e≤q the desired spectral upper is immediate. Otherwise for noninteger μ let e=q+x, 0<x≤a<1. Let ε decrease to zero after K→∞. The minimum of φ_e(m) over m≥e has the exact expression

    min_{m≥e} φ_e(m) = min{x(1−x), sqrt(x)−x}.

Indeed f is strictly increasing; f^−1(e)=q+sqrt(x)≥e. For m∈[e,q+sqrt(x)] the waste is m−f(m)=t(1−t), t=m−q in [x,sqrt(x)]. This concave quadratic has its minimum at one of its endpoints; at t=sqrt(x) value sqrt(x)−x. For all larger m, waste=m−e, minimum at f^−1(e). For margins m≥e−ε the same argument with the left endpoint lowered to x−ε gives a lower tending to the stated minimum (choose ε<x). All margins outside the selected high set have nonnegative waste, so the total bound, after dividing by r and taking limits, yields

    a−x ≥ min{x(1−x), sqrt(x)−x},
    a ≥ min{2x−x², sqrt(x)}.

Both functions on [0,1] are increasing; hence this is equivalent to

    x ≤ max{1−sqrt(1−a), a²}.

For integer μ the trace bound e≤μ already gives C≥1. In all cases C≥μ/e and the displayed spectral upper prove the claimed lower. The branch switch follows from 1−sqrt(1−a)=a², equivalent on the interior to a²+a−1=0. The stronger denominator term is strictly below a/(2−a) for every interior a because 1−sqrt(1−a)=a/[1+sqrt(1−a)]<a/(2−a) and a²<a/(2−a) (equivalent to a(2−a)<1).

This improves the previous arithmetic lower by using both per-column convex cap and the global actual spectral edge cap. The high-margin set was derived from min-max, not assumed to be a set of large old physical diagonals. No conclusion of equality is drawn: the actual covariance geometry can force additional waste beyond this scalar relaxation.

## Simpler proof of the previous rounding bound

For reference, the preceding weaker scalar rounding theorem could also use just the single-column cap: row impurity L=M−tr G_raw≥Σ_i [m_i−f(m_i)]. For m_i≥q+x, if m_i≤q+1 this difference is (m_i−q)(q+1−m_i)≥x(q+1−m_i), and above q+1 the same inequality holds because right side≤0. The selected high margins therefore give L≥x[|I|(q+1)−M], exactly the old rounding inequality. The independent one-sided rounding proof remains valid, but the present stronger result needs the spectral cap R on all diagonals, not only row impurity.