# Quantitative remainder for unrestricted high-degree coefficient

This short supplement strengthens the second-order law in ../T12435-a5-sharp-second-order-budget-rigidity/proof.md from o(1/n) to an explicit O(1/n²) remainder. With the same notation S_n=sqrt(1−1/n), for all n≥2,q≥1,

    C^+_(q,n)/S_n ≤ 2−2/n+22/n².

Combined with the established actual lower L_n/S_n=2−2/n+O(n^-2), both unrestricted liminf and limsup coefficients satisfy

    C^±_(q,n)=2−3/n+O(n^-2),

with numerical error constants independent of q. This is still the two-term law, NOT an exact third-order coefficient.

## Measure deficit bound

At each fixed n, after the same ordered ε/τ/L/ζ/κ/η limits of the earlier proof, let T,M,θ,μ,ψ be its utilized primary and margin-budget measures and moments. Retain the stronger inequality from the threshold score comparison, before taking its square-root corollary:

    T(B)^2−M(B)^2 ≤ ∫_B w dT                       (A)

for every Borel B⊂[0,1]. This follows directly from (3) of that earlier proof before weakening to T(B)−M(B)≤sqrtψ; uniform subset error and Borel continuity-set approximation there justify the same limiting inequality for arbitrary B. No new type partition is imposed.

Let Δ=(T−M)_+ be the positive part signed measure. For any a>0 choose the Hahn-positive part B of {w≤a}. Its Δ mass is T(B)−M(B)≥0. Then (A) gives

    (T(B)−M(B)) [T(B)+M(B)] ≤ a T(B),

hence Δ({w≤a})≤a (if T(B)=0 immediate). Also Δ≤T as measures. These bounds are stronger than just Δ total≤sqrtψ: resource deficit among small weights is bounded by their scale.

Write y=nw and E_T=∫(y+1/y−2)dT≥0. This integral is finite using ∫1/(nw)dT≤1−1/n and ∫nw dT=nψ. Since μ=∫w dM and ψ=∫w dT,

    μ≥ψ−∫w dΔ
      ≥ψ−16/n²−(16/(9n)) E_T.                        (B)

Indeed on y≤4 the weight ≤4/n and missing mass≤4/n, hence weighted deficit≤16/n². On y>4, y+1/y−2=y(1−1/y)^2≥(9/16)y, and Δ≤T gives the other contribution. This includes n≤4, when the high-weight region may be empty.

## Quantitative defect

Set v=G/S_n for any actual coefficient G after fixed-n limits. If v≤2−2/n, the claimed upper is immediate. Otherwise v≥2−2/n, so the previously established inequalities

    v≤2θ+μ,   (θ+μ)^2+ψ≤1,   2−v≥μ+ψ

imply θ≥v−1≥1−2/n (since μ≤2−v). Thus by the finite-slot bound,

    ψ≥θ²/(n−1)≥1/n−3/n²,

and reciprocal moment capacity gives

    E_T = nψ+∫1/y dT−2θ
        ≤ nψ−1+3/n.

Use this bound in (B) and in 2−v≥ψ+μ:

    2−v ≥ (2−16/9) ψ +16/(9n)−[16+16/3]/n²
         ≥ 2/n−22/n².

This proves the explicit upper on every competitor, hence on C^+. The actual lower and q-independent S_n expansion yield the announced quantitative two-term law. All derivations are after the original unrestricted ordered cutoff limits, so no requirement on growing q or n before δ→0 is added.

## Quantitative near-extremizer moment consequence

The same inequalities show that whenever v≥2−2/n,

    ψ≤1/n+O(n^-2),    μ=1/n+O(n^-2),
    θ=1−3/(2n)+O(n^-2),    E_T=O(1/n),

where the constants are numerical. For example rearranging 2−v≥(2/9)ψ+16/(9n)−(64/3)/n² and 2−v≤2/n bounds ψ≤1/n+96/n². The lower ψ bound was given above; μ≤2−v−ψ and the quantitative resource deficit (B) give its upper/lower; θ via v≤2θ+μ and (θ+μ)^2+ψ≤1. The reciprocal energy E_T then follows. These are moments of the retained source/primary measures, not a first-moment bound on the original full budget with possible escaped vanishing mass.

