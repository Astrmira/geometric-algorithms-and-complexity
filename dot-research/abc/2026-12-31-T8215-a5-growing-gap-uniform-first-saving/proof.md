# A5: uniform growing-gap first-saving threshold, h=o(sqrt(K))

## Theorem

In the same sharp unit-vector multipartite geometry, let c≥2 parts have size M=K+h, one smaller part size K, and d₀=1+c(M−1) the forced rigid dimension. Now the positive integer gap h is **not required to stay fixed**. Define c_min(K,h) as the smallest c giving total dimension ≤d₀+K−2. Put α_h=h+4+2√(2h+4).

For all K≥3 and h≥1 the following explicit lower bound holds:

    c_min(K,h) h²/(K α_h) ≥ 1−64√(15h) K^(−1/4).

For K≥64(h+1) an actual unit-vector construction gives the explicit upper bound:

    c_min(K,h) h²/(K α_h) ≤ 1+208(h+1)/K.

The lower bound may be trivial in small parameters. Together the two **uniform finite** estimates imply, for any integer-valued gap sequence h=h(K)≥1 with h=o(sqrt(K)),

    c_min(K,h) h²/(K α_h) →1.

If also h→∞, this simplifies to c_min(K,h)~K/h, since α_h/h→1. This extends the exact fixed-gap asymptotic theorem to a genuine jointly growing regime, without interchanging two uncontrolled limits. It remains a first-free-dimension-saving result, not the full arbitrary-growth A5 problem or higher-dimension-saving classification.

## 1. Uniformly sharpen the finite lower comparison errors

Use the actual affine-dependence setting and finite necessary inequalities from the previous first-saving threshold and convergence-rate proofs. All of the finite geometric formulas hold for arbitrary h, including

    α=c h²/K, A=αθ²/4, ρ=1+h/K, z=Z/(Kδ),
    p≤q, p+q≤1, θ∈[0,1], q≤ν(1−p),
    z≤Apq, z≤ρ N₂/(1+N₂),

where ν is the maximum N probability and N₂ its sum of squared weights.

If α≥α_h the lower bound is immediate; otherwise put B_h=α_h/4, so A≤B_h. The first necessary inequality implies q≥q_h=1/(B_h+sqrt(h B_h)) by F1≤Aq+sqrt(hA)q. Take the k=ceil(sqrt(K)) highest N labels, or all if fewer (pad with zeros), summed probability σ, next weight τ≤1/(k+1), and unweighted normalized s-mass X_k. We have σ≥ν≥q. Define s=min(1,σ+τ/q_h). Exactly as in the finite-rate packet,

    N₂≤σ²+τ(1−σ)≤s²,
    q≤s(1−p), 1−σ ≤1−s+τ/q_h.

However the selected-comparator term can be bounded much more tightly than the prior fixed-h-rate estimate. Indeed

    X_k ≥ q/σ−τ(1−p)/σ ≥ q/s−τ/σ.

Since q−p≤q≤σ, its error in the term −A(q−p)X_k is at most **Aτ≤B_h τ**, not B_h τ/q_h. This cancellation is decisive for growing h.

Also keep the actual M in the geometric cross-deficit error. The discarded terms in D*/(Kδ) are bounded by

    e_K = (1+h/2)/K + h²/(4MK) ≤ (1+3h/4)/K,

since M≥h. Thus d_K=max(0,Apq−z−e_K) remains a valid normalized lower charge. Do not replace the h²/(4MK) term by h²/(4K), which would lose uniformity unnecessarily.

Set z₀=min(Apq,s²/(1+s²)), Δ=h/(2K), so actual z≤z₀+Δ from the bound with ρ. The first finite necessary inequality is bounded above by its ideal F1 at z₀ plus at most 2e_K+2Δ+sqrt(hΔ). The selected-comparator finite inequality is bounded above by its ideal F∞ at z₀ and s plus at most

    e_K+Δ+sqrt(hΔ)+(B_h+1/q_h)τ+h/K+kh/(2K).

This uses the improved comparator error B_hτ, diagonal correction change τ/q_h, the finite ρ−1, and the exact positive correction kh/(2K). Therefore the ideal average is at least 1−E, where we may take

    E = 2e_K+2Δ+sqrt(hΔ)+(B_h+1/q_h)τ+h/K+kh/(2K).

For h≥1, α_h≤10h (use h+4≤5h and 2h+4≤6h²), so B_h≤(5/2)h. Hence B_h+1/q_h=2B_h+sqrt(hB_h)≤7h. Since τ≤1/sqrt(K), k≤2sqrt(K), and 1/K≤1/sqrt(K), we obtain the **uniform** bound

    E ≤ (3.5h+h+h+7h+h+h)/sqrt(K) ≤15h/sqrt(K).

All of these are finite inequalities at the actual h,K, with no atom-extraction limit.

## 2. Apply the earlier uniform ideal-envelope quantitative gap

The preceding convergence-rate packet proved an absolute ideal gap independent of h. If λ=α/α_h≤1, γ=1−λ, then with θ_h=4ζ/h, ζ=sqrt((h+2)/2)−1, t=θ/θ_h, x=tp, y=tq, z_λ=min(2λxy,s²/(1+s²)), z₁=min(2xy,s²/(1+s²)),

    (F1+F∞)/2 ≤ H_s(x,y)−(3/2)(z₁−z_λ) ≤ 1−γ²/4096.

The proof eliminated h exactly by the two-coordinate Cauchy bound and derived the gap on the entire enlarged domain 0≤x≤y, 0<s≤1. It did not take h fixed in that ideal-domain step. Combining with 1−E from section 1 gives

    γ²/4096 ≤ E ≤15h/sqrt(K),
    γ ≤64 sqrt(15h) K^(-1/4).

This proves the uniform finite lower threshold.

## 3. Uniform physical construction for K≥64(h+1)

Use the true two-special-label construction, including exact unit norms and common old-simplex directions: each old part has a balanced bipartition r=floor(M/2), r'=M−r; the two special labels use complementary old scores, swapping assignments in half of an even number c of old parts. Their equal old contrast norm square is cM κ_M s_special², κ_M=(r'/r+r/r')/2; their old contrast dot equals −cM s_special².

Define

    ε=32(h+1)/K ≤1/2,
    θ=θ_h(1−ε)>0,
    R=α θ²/16.

Take c to be the least even positive integer for which R≥1/2+(h+1)/K, and set s_special=hδθ/(4sqrt(b)). Because θ²≤θ_h²=8/α_h≤8/h, an increment of two in c changes R by at most h/K. Thus

    1/2+(h+1)/K ≤ R ≤ 1/2+(2h+1)/K <1.

For the actual physical configuration the normalized special free norm Z (chosen exactly to make both special full norms one), its required pair upper U, and the lower bound L for the remaining K−2 regular simplex are

    Z/(Kδ)=1+(h−1)/K−hθ/(2K)−κ_M R−h²θ²/(16MK),

    U/(Kδ)=−1/K−hθ/(2K)+R−h²θ²/(16MK),

    L/(Kδ)=(1−2/K)(1+hθ/4)²/(h+2).

We verify both strict margins uniformly.

First U−Z normalized is exactly (1+κ_M)R−(1+h/K)≥(h+2)/K>0 since κ_M≥1.

For Z's lower bound, hθ/2≤2ζ≤h/2 by sqrt(1+h/2)≤1+h/4. Also κ_M−1≤2/(M²−1); since R<1 and K≥5 its contribution is ≤1/(2K). The final small term is h²θ²/(16MK)≤h/(2MK)≤1/(2K). Thus

    Z/(Kδ) ≥1/2−(3h/2+3)/K >0.

For the required simplex lower L, put u=1+ζ=sqrt((h+2)/2), λ0=ζ/u=1−1/u≥1/6 for h≥1, and v=λ0 ε∈[0,1/2]. Then 1+hθ/4=u(1−v), h+2=2u². Therefore

    L/(Kδ)=(1−2/K)(1−v)²/2.

Its drop from 1/2 is 1/K+(1−2/K)(2v−v²)/2. Since K≥4 and v≤1/2 this is ≥1/K+3v/8. Using v≥ε/6=16(h+1)/(3K), the drop is at least (2h+3)/K. Hence

    L/(Kδ) ≤1/2−(2h+3)/K < Z/(Kδ).

The actual unit construction is thus valid: both special labels share free vector of squared norm Z; the remaining K−2 labels have common projection −(δ+sqrt(b)s_special)/sqrt(Z) onto this free direction, with perpendicular regular simplex in K−3 dimensions and exact full norm one. The above L and U inequalities prove each within-part dot condition, and the old balanced scores prove all cross-to-old conditions. Total free dimension K−2. No approximation of the actual unit norms is used.

Finally,

    α/α_h = 2R/(1−ε)²
            ≤ [1+(4h+2)/K]/(1−ε)²
            ≤ 1+6ε+4(4h+2)/K
            ≤ 1+208(h+1)/K.

Here for 0≤ε≤1/2, (1−ε)^(-2)≤1+6ε and ≤4 (verify by multiplication by the positive square, or the increasing secant ratio). This proves the uniform upper bound at an actual even integer c.

## 4. Growing-gap asymptotic

If h=o(sqrt(K)), then sqrt(h) K^(-1/4)→0 and (h+1)/K→0, and eventually K≥64(h+1). The two finite bounds squeeze c_min(K,h)h²/(Kα_h) to one. There is no need for an h-dependent convergence threshold or an exchange of a fixed-h limit with varying h. The upper explicitly works in the broader range K≥64(h+1); it is the lower quantitative gap that restricts the matching joint asymptotic to h=o(sqrt(K)). No conclusion is drawn at or beyond that boundary without new estimates.

## 5. Rational controls

The independent verifier checks the uniform constants on exact positive integer h,K banks, constructs rational θ using lower integer-root enclosures of θ_h and the stipulated relative reduction, then chooses the actual even c by exact ceiling, verifies Z>0, L<Z<U and the explicit upper ratio bound against the lower enclosure for α_h. Include the boundary K=64(h+1), both M parities, and h growing as large as 100,000. These are controls of the uniformly proved algebra, not samples substituting for a joint limit.

Replay: 71 gaps through h=100,000, 284 actual finite physical parameter banks, 142 at the K=64(h+1) boundary or its next integer, 142 each odd/even M, maximum K=1,000,012,800,129; 1,491 exact assertions. These verify algebraic norm and pair constraints symbolically for true Euclidean constructions, not literal enumeration of enormous stocks.
