# A1 | Sharp first-order Poisson kNN jitter coefficient, including the common-source motion and its dimension limit

Follow-up to A1-poisson-knn-adjacency-jitter (all-scale Θ_bounded d laws). Same Palm homogeneous Poisson model, iid uniform-ball perturbations of every data label including source, fixed d,k and resolution δ→0. This obtains the **exact** first-order constant for both change probability and replaced-label mean, then computes its one-dimensional value and sharp large-d behavior in a separately ordered limit.

Write v_d for unit-ball volume, λ for PPP intensity, Δ=(λv_d)^(1/d)δ. In scaled units λv_d=1, r_k^d=T_k~Gamma(k,1). Let U,W be independent uniform unit-sphere directions, and V,V',J independent uniform unit-d-ball vectors, all independent; J is the shared source displacement divided by δ. Define
A_d=UᵀV−WᵀV'+(W−U)ᵀJ,   c_d=E[(A_d)_+].
Then as δ↓0 with fixed d and k,
Pr(D>0) = δ (λv_d)^(1/d) d [Γ(k+(d−1)/d)/Γ(k)] c_d + o(δ),
E D = δ (λv_d)^(1/d) d [Γ(k+(d−1)/d)/Γ(k)] c_d + o(δ).
Here D=|K\K'|, one-sided count of replaced old labels. The first-order constants agree because configurations allowing two or more replacements or an inner boundary competitor beyond the kth are of smaller probability. The common source motion term (W−U)ᵀJ is essential; treating the radial score errors as independent would lose it. The fixed-source variant has the same formula with J=0.

## 1. Rigorous reduction to reversing just the kth/(k+1)st label

Each source-to-label distance changes by at most 2Δ. Write r=r_k, and A_1={r_{k+1}−r≤4Δ}, A_2={r_{k+2}−r≤4Δ}. For k≥2 let I={r−r_{k−1}≤4Δ}, for k=1 set I empty. No change is possible unless A_1 occurs. If A_1 occurs outside I∪A_2, every old inner label except possibly kth remains in the top k: its new distance is <r−2Δ, whereas each old outsider has new distance >r−2Δ. Every outsider except possibly ordinal k+1 stays outside because it was >r+4Δ. Hence D=1 exactly when kth and k+1 exchange distance order; otherwise D=0. The reversal can occur only on A_1 by the same 4Δ constraint.

The bad event A_2∪(I∩A_1) has probability O_{d,k}(Δ²). Given r, the exterior shell count is Poisson with mean μ(r)=(r+4Δ)^d−r^d≤C_d Δ(1+r^{d−1}) for Δ≤1. Its probability of at least two is ≤μ²/2 by factorial moment, with finite expected μ²=O(Δ²) since Gamma moments finite. For k≥2, conditional on r, I probability for the first k−1 uniform radial-volume positions is at most
(k−1)[1−((r−4Δ)_+/r)^d] ≤ C_{d,k} min(1,Δ/r).
These positions are independent of the future process given r. Multiply by Pr(A_1|r)≤μ(r) to get ≤C_{d,k} Δ²(1+r^{d−1})/r. E r^(-1) is finite since shape k≥2>1/d, and the other needed moment also finite. This covers r near zero without incorrectly treating the radial derivative as uniformly smooth there. k=1 has no I term. Consequently Pr(D>0) and E D differ from kth/next reversal probability by O_{d,k}(Δ²) (D≤k fixed). 

## 2. Compute reversal probability by conditional gap density

Given r=r_k, the next radial volume increment is unit exponential independently, so the conditional density of g=r_{k+1}−r is
d(r+g)^(d−1) exp(-[(r+g)^d−r^d]), g>0.
The old kth and next directions U,W are independently uniform sphere directions, independent of r,g, by isotropy/independent marks. The three jitter vectors in scaled units are Δ V, Δ V', Δ J. Set g=Δ s. For fixed r>0,s∈[0,4], as Δ↓0 the two distances are
||rU+Δ(V−J)|| = r+Δ Uᵀ(V−J)+o(Δ),
||(r+Δs)W+Δ(V'−J)|| = r+Δ[s+Wᵀ(V'−J)]+o(Δ).
Thus the reversal probability converges to Pr(A_d>s). Equality events have probability zero because UᵀV has continuous law conditional on U (also for d=1). The integrand after dividing out Δ in the gap probability is dominated by d(r+4)^(d−1), integrable over the fixed kth-radius distribution. Outside s∈[0,4] reversal is impossible. Dominated convergence yields
lim_{Δ↓0} Pr(reversal)/Δ 
= d E[r_k^(d−1)] ∫_0^4 Pr(A_d>s) ds
= d [Γ(k+(d−1)/d)/Γ(k)] c_d.
Since |A_d|≤4, the tail integral is E(A_d)_+. Combined with Section 1 and scaling, both claimed coefficients follow. All k,d fixed in this limit; no claim of a uniform o(δ) remainder when k or dimension grows jointly.

## 3. Exact dimension one and covariance/dimension dependence

In d=1, U,W are independent signs and V,V',J uniform [-1,1]. With probability half U=W the common-source term cancels; A_d has the law of V−V' up to sign, with E|V−V'|=2/3. With probability half U=−W its law is V+V'−2J up to sign. Given S=V+V'∈[-2,2], mean absolute distance from S to uniform 2J on [-2,2] equals 1+S²/4; E S²=2/3, yielding E|A|=7/6 in this case. By symmetry E(A)_+=E|A|/2, so
c_1=(2/3+7/6)/4=11/24.
Since v_1=2 and E r_k^0=1, the first-order coefficient is 11λ/12 for both probability and mean, independent of k. With source fixed (J=0), c_1=1/3 and coefficient 2λ/3: ignoring the source's quantization changes the actual first-order constant.

For general d, conditional on U,W, write t=UᵀW. The projected uniform-ball covariance is I/(d+2), with fourth projection moment E(aᵀV)^4=3||a||⁴/[(d+2)(d+4)]. These follow from rotational invariance and radial moments E||V||²=d/(d+2), E||V||⁴=d/(d+4): for d≥2 the one-coordinate fourth moment is three times the mixed two-coordinate-square moment (rotate two coordinates by 45°), and summing gives the formula; d=1 is the direct uniform interval calculation. Thus conditional
σ²=Var(A_d|U,W)=(4−2t)/(d+2),
2/(d+2)≤σ²≤6/(d+2).
Independent projection contributions give conditional fourth moment ≤3σ⁴ by the same cross-term argument as the earlier dither moment proof. Symmetry and Hölder then give
σ/(2√3)≤ E[(A_d)_+|U,W] ≤ σ/2.
Consequently c_d≥1/√(6(d+2)). Also c_d≤(1/2)√E A_d²=1/√(d+2), since E t=0. The previously dimension-dependent reversal factor d c_d is of order √d, not d, reflecting that typical radial perturbations have size δ/√d.

There is a precise large-d limit:
lim_{d→∞} √d c_d = √(2/π).
Proof. By rotational invariance set U=e₁ and W=t e₁+√(1−t²)e₂ for d≥2. Here E t²=1/d, so t→0 in probability. A uniform unit-ball vector can be written B^(1/d) G/||G|| with B uniform [0,1] and G standard d-dimensional Gaussian independent; B^(1/d)→1 in probability and ||G||/√d→1 in probability. Its first two coordinates multiplied by √d converge jointly in law to two independent standard normals. Take independent copies for V,V',J, independent of t by rotational invariance. Then √d A_d converges in distribution to G₁−G'₂+(J₂−J₁)~N(0,4). Its second moment is exactly d·4/(d+2)≤4, giving uniform integrability for positive parts. Pass expectations to obtain √(2/π). This is a limit of the first-order coefficient after the fixed-d high-resolution limit, not a joint assertion about simultaneously increasing d and shrinking δ.

With J=0, similarly E A²=2/(d+2), √d A→N(0,2) and √d E A_+→1/√π. Shared source movement therefore increases the leading large-d projection coefficient by √2. The actual neighbor-spacing factor d·Γ(k+(d−1)/d)/Γ(k) is explicit and under fixed d grows like d k^(1−1/d) for large k; this latter asymptotic is merely the usual gamma-ratio/Stirling limit and not used to prove the exact coefficient.

## 4. Independent checks and scope

Companion replay performs two independent exact rational computations of the d=1 absolute uniform-sum moments (truncated-power inclusion-exclusion and piecewise-polynomial CDF convolution), establishing 2/3, 7/6 and 11/24 exactly. 764 rational conditional-angle/dimension controls d=1..128 independently compute the independent-projection variance and fourth moment, checking 3,056 identities/bounds. Separate seeded floating-point scalar-projection simulation, not exact probabilities, samples 24,000 copies each for d=1,2,3,4,8,16,32,64,128 (216,000 projection trials), giving empirical √d c_d trending toward √(2/π) ≈0.79788456 (d=128 observed approximately 0.8033, standard error 0.0076), plus raw-second-moment comparisons. The high-dimensional limit is analytical, not inferred from simulation.

New theorem in the same precisely specified Palm homogeneous PPP model: the exact adjacency-change and mean-replacement first-order derivative under iid isotropic ball jitter, the common-source correlation term, special 1D exact constant, and sharp sequential dimension scaling. It does not assert fixed jitter-radius bit quantizers have iid ball error, nor that real high-dimensional point clouds are Poisson, nor that the fixed-d small-noise remainder is uniform in dimension. The previous all-scale bounds and this coefficient provide complementary synthetic calibration tests for A1.
