# A1 | Sharp high-dimensional bulk kNN label-retention curve under independent jitter

This independent follow-up complements the dimension-uniform two-scale kNN law and the sharp fixed-k small-jitter derivative. Same strict synthetic model: homogeneous Palm PPP, labels preserved, every site displaced independently by uniform ball δ, including source unless fixed-source variant stated. New result: the actual kNN **replacement fraction** at its second precision scale has an explicit joint k,d→∞ limit, with no relation required between k and d. This is adjacency overlap, not final search recall. 

Let R=(k/(λ v_d))^(1/d). For fixed a≥0 and independent source displacement, take δ/R=a/sqrt(d). Along any sequence d→∞ and k→∞,
D/k → 2 Φ(a/sqrt(2))−1,  in L¹ (hence probability).
For a fixed, non-displaced source, the limit instead is 2 Φ(a/2)−1. More generally if its deterministic displacement divided by δ has norm tending to s≥0 bounded, the replacement fraction tends to 2Φ(a sqrt(1+s²)/2)−1. This shows how source motion changes the entire curve, not just the earlier infinitesimal derivative.

## 1. Finite-size coupling: exact k-th list vs two fixed balls

In the original process let A be all labels within deterministic radius R of source 0, and B all displaced labels within deterministic radius R of the displaced source. K,K' are the corresponding actual k-nearest lists, D=k−|K∩K'|. Each pair (K,A), (K',B) is nested by its distance order; ties are almost surely absent. Therefore |K△A|=||A|−k|, |K'△B|=||B|−k|, and
||K∩K'|−|A∩B|| ≤ ||A|−k|+||B|−k|.
Both |A|,|B| have Poisson(k) marginals (independent displacement of a homogeneous PPP preserves its intensity, conditional on the source mark). They need not be independent. Consequently the expectation of the right side is at most 2 sqrt(k).

Write α=δ/R, let J be the source displacement divided by δ, and for fixed j define
h_d(α,j)=Pr_{X,V}{||X+α(V−j)||≤1},
with X,V independent uniform unit d-ball vectors. This is precisely the fraction of original-unit-ball labels whose displaced marks lie in the new ball. Conditional on J=j, marked-Poisson thinning of the original ball makes C=|A∩B| Poisson with mean k h_d(α,j), since λ v_d R^d=k and conditional original point position uniform within that ball. Thus E[|C/k−h_d(α,J)|]≤1/sqrt(k) by conditional variance. Combining gives the useful dimension-, precision- and jitter-independent finite bound
E | D/k − (1−h_d(α,J)) | ≤ 3/sqrt(k).
The formula handles source fixed (J=0) and any fixed or independent source mark, not only the radial uniform law. This is a uniform error for the actual top-k lists; replacing them by balls was not a heuristic.

For fixed d,α and k→∞ this already gives the exact limiting replacement fraction conditional on J (possibly random). In dimension one, for V,J independent uniform [-1,1], the mean retention is E[(1−α|V−J|/2)_+]. Integrate the triangular law of V−J to obtain
E h_1(α,J)=1−α/3 if 0≤α≤1;
E h_1(α,J)=1/α−1/(3α²) if α≥1.
With fixed source J=0, for α≤2 the corresponding mean retention is 1−α/4. These elementary constants are useful independent controls.

## 2. High-dimensional overlap limit

Take α=a/sqrt(d). First let j_d be a deterministic vector with norm→s<∞, possibly varying dimension/direction. Uniform ball X has representation X=r U with U uniform sphere direction independent of r, r=B^(1/d) for B uniform [0,1]. Write T=−ln B~Exp(1); then r→1 and d(r²−1)→−2T, even in this direct coupling. V is another independent uniform ball vector, so ||V||²→1. Also E(Vᵀj_d)²=||j_d||²/(d+2)→0, hence ||V−j_d||²→1+s² in probability. Conditional on V,j, the directional projection of U onto V−j has law ||V−j|| times the first coordinate of an independent uniform sphere point. Using U=G/||G|| representation, sqrt(d) times this coordinate tends to standard normal, and ||V−j||→sqrt(1+s²). Consequently
sqrt(d) Uᵀ(V−j_d) → sqrt(1+s²) Z
in distribution jointly with the independent T, where Z~N(0,1). The other relevant quantities converge in probability as above.

Multiply the squared overlap condition by d after subtracting 1:
d[||X+α(V−j_d)||²−1]
= d(r²−1)+2a r sqrt(d) Uᵀ(V−j_d)+a²||V−j_d||²
→ −2T + 2a sqrt(1+s²) Z + a²(1+s²).
There is no atom at zero for the limit (even a=0, T has continuous law), so writing σ=a sqrt(1+s²) gives
h_d(a/sqrt(d),j_d) → Pr(T≥σ Z+σ²/2)
= E exp[-(σ Z+σ²/2)_+].
Split at Z=−σ/2. The first part has mass Φ(−σ/2); on the other, multiply the Gaussian density by exp(−σ Z−σ²/2), which is exactly the density translated by −σ. Integrating for Z>−σ/2 gives another Φ(−σ/2). Thus retention limit =2Φ(−σ/2).

For original moving source J_d uniform in the unit d-ball, ||J_d||→1 in probability. Since h_d depends on J only through its radius (rotational invariance) and the deterministic-sequence result holds for any sequence of j_d with norm→1, h_d(a/sqrt(d),J_d)→2Φ(−a/sqrt(2)) in probability. For completeness, if this failed, extract dimensions with positive probability of error≥ε while ||J|| lies within a shrinking neighborhood of 1; select a deterministic radius from each nonempty bad set, contradict the deterministic-sequence limit. Values lie in [0,1], so convergence is also L¹. Fixed source s=0 is immediate. Combine with the uniform finite-k error bound from Section 1 to allow ANY joint d,k→∞, no hidden rate relation.

## 3. The infinitesimal and bulk limits are different

The previous exact first-order theorem for fixed k,d gave
E D ∼ Δ d [Γ(k+(d−1)/d)/Γ(k)] c_d,
where Δ=(λv_d)^(1/d)δ and c_d is mean positive relative radial reversal including common source motion, with sqrt(d)c_d→sqrt(2/π) for moving source (fixed source→1/sqrt(π)). Re-express in the bulk precision parameter a=sqrt(d)δ/R and divide by k. Differentiate first at a=0 with k,d fixed; then let k→∞ for fixed d (standard gamma ratio), followed by d→∞. The limiting coefficient is sqrt(2/π) for moving source. In contrast, differentiate the bulk curve 2Φ(a/sqrt(2))−1 at a=0: its slope is 1/sqrt(π), smaller by sqrt(2). With fixed source, the corresponding two slopes are 1/sqrt(π) and 1/sqrt(2π). No contradiction: at high-resolution δ so small that only the kth/k+1st gap matters, the comparison uses two random endpoint radial jitters; in the bulk large-k regime the rank cutoff is stabilized by averaging many labels. These ordered limits genuinely do not commute. Even one dimension gives a concrete check: moving-source fixed-k infinitesimal coefficient relative to δ/R is 11/24, while the large-k retention formula gives replacement slope 1/3.

## 4. Independent exact and synthetic controls

The companion replay has 236,008 exact finite order-prefix/intersection controls over every permutation of up to six labels and all actual/fixed-radius list counts and k, verifying the deterministic nesting inequality underlying 3/sqrt(k). Forty rational 1D α values independently validate the triangular retention expression by exact polygon clipping in the (V,J) square at |V−J|=2/α and exact linear integration, including both α≤1 and α>1. 

Separate reproducible floating conditional-overlap trials are explicitly not a proof of the limit. Given source norm s=0 or 1, sample independent ball radii and two sphere projections to evaluate r²+α²||V−j||²+2α r||V−j|| Z_d≤1 exactly in the intended real expression up to floating arithmetic. 8 dimensions 2..256, 5 a levels .2,.5,1,2,4, both source norms, 6,000 trials each (480,000 conditional overlap probes). Data reports observed retention and Gaussian asymptotic target. For example d=256,a=1 moving source norm 1 observed retention .48017 (standard error .00645) vs limit .47950, fixed source .61550 vs .61708; all numerical evidence is separate. The exact limit and 3/sqrt(k) control are analytical.

This gives the actual high-dimensional second-scale retention curve, a uniform finite-k reduction, an explicit one-dimensional bulk calibration and the noncommuting-limit distinction. The first-scale high-degree local rank-change distribution, real non-Poisson corpora, correlated/deterministic quantization and retrieval paths remain separate frontiers.
