# Complete circle Gaussian–character rigidity at the sharp concentration threshold

## Theorem (circle, arbitrary p>1)

Fix real p>1, put r=1/(2p−1), and for probability density f∈L^p(T) let

    C_p(f)=∫_T (f^p*f^p)^r,
    G_p=2^[(p−1)/(2p−1)] sqrt(2p−1) / p^[p/(2p−1)].

The preceding concentration-threshold theorem proved inf liminf C_p(f_j)=G_p among sequences with TV(f_j,1)→1. We now prove the **complete inverse classification on the circle**:

If f_j are any such probabilities with

    TV(f_j,1)→1,       C_p(f_j)→G_p,

then there exist positive integers m_j, centers θ_j∈T and positive scales s_j→0 such that

    || f_j − P_(s_j)(m_j·−θ_j) ||_L¹(T) → 0,

where P_s is the periodization of the ordinary normalized centered real Gaussian of standard deviation s. There is no uniform bound on m_j and no support restriction. In particular nested, nonhomothetic or moving multimodal arrangements on the circle cannot realize the sharp threshold while retaining positive L¹-distance from every such moving Gaussian pullback.

The sequential statement implies a uniform modulus for fixed p **on the circle**: the infimum L¹-distance to this family with scale at most ω_p(ε) tends to zero uniformly over f with TV≥1−ε and C_p≤G_p+ε, for some ω_p(ε)→0. No explicit rate is proved.

For the actual C4 circle SPD palette, p=3 is the physical leading density functional. The theorem classifies all near-sharp concentrating leading constants. It is still not a triangular-array limit for f depending on physical stock sample size. The stronger previous conjecture for arbitrary *changing compact connected Abelian groups* remains unproved: the small-measure inverse theorem used here is specifically for the circle.

## 1. Two imported primary results

- Sharp reverse Young on R and its Gaussian equality classification: Brascamp–Lieb (1976), and F. Barthe, *Optimal Young’s inequality and its converse: a simple proof*, Theorems 1 and 3 (after the change of variables from Theorem 2), https://arxiv.org/pdf/math/9704210. We only use it for two equal input exponents 1/p and output r=1/(2p−1).
- Relative small-set Riesz–Sobolev inverse theorem on the circle: M. Christ and M. Iliopoulou, *Inequalities of Riesz-Sobolev type for compact connected Abelian groups*, arXiv:1808.08368v2, Theorem 16.1, https://arxiv.org/pdf/1808.08368. This is the specific sharpened circle result, not their general-group theorem with an absolute lower measure bound. Its hypotheses: sets A,B,C⊂T with η-relative strict admissibility (every side length in measure ≤sum of the others minus η times the largest measure), total measure ≤2−η, and Riesz–Sobolev deficit ≤δ times the square of the largest measure, δ small depending only on η. Conclusion: compatibly centered parallel rank-one Bohr sets approximate A,B,C in symmetric difference with error at most C_η sqrt(δ) times the largest measure. A rank-one Bohr set on T is {x: m x lies in a centered interval about a given phase}, for a nonzero integer m; the triple can use the same m and its phases satisfy center_C=center_A+center_B mod1. We also use their forward set rearrangement inequality (Theorem 1.1).

We prove the rest of the argument, in particular reverse-Young compactness in the symmetric class, extraction of *relative* level-set deficits without assuming bounded input, and cross-level compatibility of a single moving character and phase.

## 2. Stable reverse Young for symmetric decreasing line probabilities

Let F_j be even nonincreasing on the positive half-line, probability densities on R in L^p, with

    C_R(F_j)=∫_R (F_j^p*F_j^p)^r →G_p.

Rescale each density so its median radius is one, i.e. ∫_[−1,1] F_j=1/2; denote the rescaled functions by the same symbols. Dilation leaves C_R unchanged. Such a radius exists by absolute continuity of mass. We prove F_j converges in both L¹ and L^p to the unique centered Gaussian φ of median radius one.

The elementary estimate responsible for compactness is, for any 0≤g,h≤F,

    C_R(F) ≥ (∫ g^p)^r ∫ h^(pr).

Indeed F^p*F^p≥g^p*h^p; concavity of t^r gives (g^p*h^p)^r≥(∫g^p)^r times the average of h^(pr) translated by the probability density g^p/∫g^p. Integrate this by Tonelli. It holds with infinite integrals by nonnegative approximation; the cases here have bounded C_R. For even decreasing F, F(x)≤1/(2|x|), a.e. x≠0, by the unit mass. Put κ=1−pr=(p−1)/(2p−1)>0.

Take g=F, h=F 1{|x|≥1}. Since h≤1/2 and its mass is 1/2, ∫h^(pr)≥2^(−pr). Thus boundedness of C_R gives a uniform bound on ∫F_j^p. Take instead g=F 1{|x|≤1}, h=F 1{|x|>R} for R≥1. Jensen on the inner interval bounds ∫g^p below by a fixed positive constant; h≤1/(2R) gives ∫h^(pr)≥(2R)^κ ∫h. Hence

    sup_j ∫_(|x|>R) F_j ≤ C R^(−κ).

For the opposite scale take g=F 1{|x|<a}, 0<a≤1, and the first exterior h as above. If g has mass M_a, then ∫g^p≥(2a)^(1−p) M_a^p, so

    sup_j ∫_(|x|<a) F_j ≤ C a^[κ/(pr)]=C a^[(p−1)/p].

These estimates prevent both escape to infinity and collapse of a positive mass spike at zero, **after median normalization**; they directly exclude physical profile dichotomies into widely separated scales.

By the elementary Helly selection principle for monotone functions on [a,R], the bounds give from any subsequence a further subsequence converging pointwise almost everywhere on R\{0} to an even decreasing function F. On compacts away from zero the uniform bound 1/(2|x|) yields L¹ convergence, and the two mass-tail estimates extend this to all R. Thus F is probability with median radius one. The uniform Lp bound yields F∈L^p by Fatou. For each fixed s, convolution Fatou gives

    (F^p*F^p)(s) ≤ liminf (F_j^p*F_j^p)(s)

since for a.e. x both F_j(x) and F_j(s−x) converge (translations preserve null sets). Integrate the r-th power again by Fatou. We get C_R(F)≤G_p; reverse Young and normalization give equality. Its equality classification implies exactly the centered Gaussian φ with the stated median radius. Hence all sequences converge to φ in L¹ after their median dilations (every subsequence has such a further subsequence).

We need **Lp convergence as well**, not merely mass convergence, because the circle majorization applies to f^p. For a subsequence take total masses ∫F_j^p converging to ∫φ^p + m, m≥0 finite by Fatou and the uniform bound. Write v_j=F_j^p, v=φ^p. On every |x|≥a>0, v_j→v in L¹ by the bounded power-Lipschitz estimate and F_j→φ in L¹. Also convergence on any compact away zero is uniform: monotonicity of F_j, pointwise convergence to the continuous φ (from L¹ with monotonicity at all interior points), and a finite monotone mesh prove this. Thus the only possible missing v-mass is m at zero, with

    ∫_(|x|≤a) v_j → m+∫_(|x|≤a) v

for every fixed a>0. Fix s≠0. Split the convolution into the disjoint two small domains |x|≤a and |s−x|≤a, for 2a<|s|, plus their complement. On the first, v_j(s−x)→v(s−x) uniformly, so the liminf is at least [inf_(|t−s|≤a) v(t)] [m+∫_(|x|≤a) v]; the second gives the same bound. On the complement use Fatou. Let a↓0 to obtain

    liminf_j (v_j*v_j)(s) ≥ (v*v)(s)+2m v(s)      for every s≠0.

If m>0 this would yield, by Fatou after the r-th power, liminf C_R(F_j)≥∫[(v*v)+2m v]^r>G_p, since v is a strictly positive Gaussian and C_R(φ)=G_p. Contradiction. Therefore m=0 on all subsequences. As the total L¹ masses of v_j converge to that of v and v_j→v pointwise a.e. along the selected subsequences, Scheffé's argument gives L¹ convergence of the powers for the entire normalized sequence. Equivalently F_j→φ in L^p, using for a,b≥0 and p>1 the bound |a−b|^p≤|a^p−b^p|. This proves the needed symmetric line compactness without importing a reverse-Young stability theorem.

## 3. The full rearranged profile of a threshold-attaining circular sequence

Let f_j be as in the theorem, and f_j^* their even nonincreasing circle rearrangements. Section 2 of the proved global threshold transfer gives C_p(f_j)≥C_p(f_j^*). The latter have the same TV distances, hence C_p(f_j^*)→G_p and the difference of the two energies tends to zero.

Truncate f_j^* to the centered arc I of length 1/2, of mass M_j→1 by the TV half-mass estimate. Normalize and lift by zero to the line as g_j. Both its support-convolution equality and the reverse Young bound give G_p≤C_R(g_j)≤M_j^(−2pr) C_p(f_j^*)→G_p. Let σ_j be its median radius, so σ_j→0: complete concentration means f_j^* has a centered arc of length tending to zero carrying mass tending to one (rearrange {f_j>1}, whose measure≤1−TV→0 and mass≥TV). Normalized truncation changes mass by o(1). Therefore the unit-mass half-median radius also tends to zero.

Apply §2 to σ_j g_j(σ_j x) to obtain convergence to the Gaussian φ of median radius one in L¹ and L^p. Define the full scaled rearranged density, zero lifted outside its fundamental domain, by

    F̃_j(x)=σ_j f_j^*(σ_j x),  |x|≤1/(2σ_j), and 0 otherwise.

Its L¹ difference from the scaled normalized truncation is ≤2(1−M_j)→0. On the truncated interval its difference in Lp is only normalization M_j→1 with uniformly bounded Lp norm. Outside that interval |x|≥1/(4σ_j), monotonicity implies F̃_j(x)≤1/(2|x|)≤2σ_j, so ∫ outside (F̃_j)^p≤(2σ_j)^(p−1)→0. It follows that

    F̃_j→φ in L¹(R) and L^p(R),       Ṽ_j=(F̃_j)^p→V=φ^p in L¹(R).

In particular write the circular level sets of the *original* f_j as

    A_j(t)={x: σ_j f_j(x)>t},          t>0.

By equimeasurability and L¹ convergence to φ, for every t>0,

    |A_j(t)|/σ_j → a(t)=|{x∈R: φ(x)>t}|.

Indeed symmetric normalized level-set masses differ by at most the measure where density difference exceeds a small ε plus the measure of a strip of φ values within ε of t; the latter tends to zero since φ has no positive-measure level at t>0, and all t>0 strips under consideration have finite length. For t∈(0,φ(0)), a(t) is continuous strictly decreasing from infinity to zero.

Write W_j=(f_j^*)^p*(f_j^*)^p on T, and zero-lift the scaled convolution

    W̃_j(s)=σ_j^(2p−1) W_j(σ_j s), |s|≤1/(2σ_j), and 0 otherwise.

It is the periodization over length 1/σ_j of the line convolution Ṽ_j*Ṽ_j, restricted to that fundamental interval. Since Ṽ_j→V in L¹, ordinary convolution converges in L¹(R). Restricting its periodization to the growing interval and extending by zero preserves convergence to W=V*V in L¹(R): the periodization of the difference has norm≤the whole line norm of the difference, while periodizing W itself changes it by at most twice its mass outside the growing interval. Therefore W̃_j→W, which is a positive even strictly decreasing Gaussian up to normalization.

## 4. From energy near equality to relative near equality of level-set triplets

Let w_j=f_j^p*f_j^p on T. The forward rearrangement theorem gives for every τ>0

    D_j(τ)=∫(W_j−τ)_+ − ∫(w_j−τ)_+ ≥0.

The proved concave-power representation and equality of total convolution masses give exactly

    C_p(f_j)−C_p(f_j^*)
       = r(1−r)∫_0^∞ D_j(τ) τ^(r−2)dτ →0.

Set normalized call deficit

    d_j(λ)=σ_j^(2p−2) D_j(σ_j^(−(2p−1)) λ).

Substitution in this integral has *exact scale cancellation*, because (2p−1)r=1. Hence ∫ d_j(λ) λ^(r−2)dλ→0 and all d_j≥0. From any current subsequence we can take a further subsequence with d_j(λ)→0 for almost every λ>0, e.g. choose summable integrals. Fix a countable dense subset Λ of good λ in (0,W(0)); its values of c(λ)=|{s:W(s)>λ}| are dense in (0,∞), since W is strict Gaussian.

For λ∈Λ let E_j(λ)={x: w_j(x)>σ_j^(−(2p−1)) λ} and c_j=|E_j|/σ_j. The sequence c_j is bounded by the scaled total w-mass divided by λ, which is bounded since σ_j^(p−1)∫f_j^p=∫Ṽ_j→∫V. Variational rearrangement gives

    d_j(λ) =
      [∫_R (W̃_j−λ)_+ − ∫_(−c_j/2)^(c_j/2) (W̃_j−λ)]
      + σ_j^(2p−2)[∫_(E_j^*) W_j − ∫_(E_j) w_j].

Both terms nonnegative: the first is a call-function subset restriction and the second forward Riesz for the powers. In the first expression the centered interval [−c_j/2,c_j/2] lies in the fundamental domain by definition, so its length scaling is exact. The L¹ convergence of W̃_j proves uniform convergence of these centered-interval integrals in c_j, and also of the call integrals. The function c↦∫_(−c/2)^(c/2)(W−λ) has unique maximum at c=c(λ), since W is strictly decreasing away its center. Hence first term→0 forces c_j→c(λ). The second term also tends to zero.

For sets E,A,B define ordinary nonnegative Riesz deficit

    Δ(A,B,E)=∫_(E^*) 1_(A^*)*1_(B^*) − ∫_E 1_A*1_B.

Use exact layer-cake f_j^p=σ_j^(−p) ∫_0^∞ p t^(p−1) 1_(A_j(t))dt, and equimeasurability for each power level. Scaling the second deficit term in the preceding equality yields

    ∫_0^∞ ∫_0^∞ p² t^(p−1) u^(p−1)
         [ Δ(A_j(t),A_j(u),E_j(λ))/σ_j² ] dt du →0.

This uses Tonelli, since Δ≥0 and the grouped power integrals are finite (v=f_j^p∈L¹). The scaling σ_j^(2p−2) σ_j^(−2p)=σ_j^(−2) is crucial. Because Λ is countable, take a further diagonal subsequence along which for every λ∈Λ the bracket tends to zero for almost every (t,u)∈(0,∞)²; choose subsequence with summable integral bounds for the first j entries of Λ to justify this. Intersecting the countably many full-measure pair sets leaves a joint full-measure set.

Thus the actual Riesz set deficit is o(σ_j²) for almost every fixed pair of scaled level thresholds, for each selected target. This is the **relative** order needed by the small-set inverse theorem, not just an absolute defect bound from small sets. Target measures and each input layer's measures have the precise σ_j scaling proved in §3.

## 5. Uniqueness of a small Bohr approximation (including unbounded frequencies)

For m≥1 and a circular interval I of length a, denote B(m,I)={x: m x∈I}. For two such sets B(m,I), B(n,J), with interval lengths a,b and d=gcd(m,n), if m≠n then

    |B(m,I)∩B(n,J)| ≤ ab + min(a/(m/d), b/(n/d))
                       ≤ ab + (1/2) max(a,b).

To see the first inequality, under Haar and conditional on m x=y, the other coordinate n x takes exactly m/d uniformly spaced values mod1, equally weighted; at most (m/d)b+1 can lie in J (including boundary cases, harmless). Integrate y over I, giving ab+a/(m/d). Interchange roles for the other bound. As m≠n, at least one reduced integer is ≥2, giving the last inequality. This does not require frequencies bounded relative to each other or to 1/σ_j.

Consequently if two Bohr sets both approximate the same measurable A_j of size asymptotic to σ_j a_0 with a_0>0 and relative symmetric difference o(σ_j), their frequencies (chosen positive, changing sign simply reflecting the interval center) are equal for all sufficiently large j. Otherwise their intersection upper is at most σ_j a_0/2+o(σ_j), while the common approximation requires ≥σ_j a_0−o(σ_j). With common frequency, Haar pushforward reduces their symmetric difference to that of the two circle intervals, whose lengths are σ_j a_0+o(σ_j). Symmetric difference o(σ_j) then implies their centers differ by o(σ_j) in circular distance: the arcs must overlap and shrink, and in a common lift either one contains the other (center distance at most half the length difference) or the symmetric difference is twice the center distance. This proves uniform frequency and phase uniqueness at the vanishing scale.

## 6. Stitch every visible Gaussian level to one moving character and center

Cover the levels t with 0<t<φ(0) by the countable open bands

    U_k={t: (3/2)^k < a(t) < (3/2)^(k+2)},    k∈Z.

Consecutive bands overlap in positive Lebesgue measure, and within one band the ratio of largest to smallest a is 9/4<3. For each k choose λ_k∈Λ with c(λ_k) strictly between the maximum possible level-length difference and the minimum possible level-length sum in that band; this interval is nonempty because 9/4<3. We may choose c in its interior with fixed positive margins (relative to the band scale), by density of Λ. Thus for every fixed pair t,u∈U_k their limiting normalized sizes a(t),a(u),c(λ_k) satisfy strict inequalities with a common relative margin η_k>0. Since actual normalized measures converge to these sizes, the sets (A_j(t),A_j(u),E_j(λ_k)) are η_k/2-relative strictly admissible for sufficiently large j, and their total actual measure tends to zero, hence ≤2−η_k/2.

For almost every such pair, the deficit in §4 divided by σ_j² tends to zero. Their largest measure is comparable to σ_j by the positive limiting sizes. Therefore the circle-specific Christ–Iliopoulou Theorem 16.1 applies with δ_j=o(1), and gives three compatibly centered parallel Bohr sets approximating these three actual sets in symmetric difference o(σ_j). Their common character is nontrivial for large j since actual measures≈σ_j times positive constants could not be approximated by full or empty trivial-character sets.

Fix one band k. By Fubini choose a reference u_0 in this band such that the preceding pair conclusion holds for almost every t in it, and choose one of these good t_0. For the reference pair (t_0,u_0), for large j choose the inverse theorem's approximating Bohr triple, with common positive frequency m_(j,k), and phases α_(j,k),β_(j,k),ζ_(j,k), satisfying ζ=α+β modulo one. A set for A_j(t_0) has first phase α. For any other fixed good t in this band, apply the same inverse theorem to (t,u_0,E_j(λ_k)). It supplies possibly different frequency/centers, but it approximates the **same** A_j(u_0) and the **same** E_j(λ_k) to o(σ_j). By §5, its common positive frequency equals m_(j,k) eventually and the latter two phases differ from β_(j,k),ζ_(j,k) by o(σ_j). Compatible centering then makes its first phase differ from α_(j,k)=ζ−β by o(σ_j). Its first arc length is |A_j(t)|+o(σ_j)=σ_j a(t)+o(σ_j). Therefore for almost every fixed t∈U_k we have

    |A_j(t) Δ B(m_(j,k), centered at α_(j,k) with length σ_j a(t))| = o(σ_j).

Only sufficiently large j at each fixed t are asserted; uniformity over t is not needed. A centered interval length larger than one at a finite initial j may be capped at one, without affecting the asymptotic.

For adjacent bands choose a single t in their positive-measure overlap where both preceding conclusions hold. It follows again from §5 that the two corresponding frequency sequences are eventually equal and their phases differ by o(σ_j). For any fixed band there is a finite chain of overlaps to band 0, so its pair of frequency/phase sequences agrees eventually in frequency and to o(σ_j) in phase with the pair (m_j,θ_j) chosen in band 0. Countably many good-band conditions cover almost every t∈(0,φ(0)). We obtain one pair (m_j,θ_j), independent of t, such that

    |A_j(t) Δ B(m_j, centered at θ_j with length σ_j a(t))|/σ_j →0
         for almost every t∈(0,φ(0)).

This is the crucial coherence result. It rules out incompatible nested levels, including scales or frequencies that themselves vary arbitrarily fast along the sequence. Notice we did **not** assume nested Bohr approximations beforehand: the common target and compatible centering pinned both frequency and phase, and the overlapping level bands transmitted them to the whole profile.

## 7. Layer integration gives full L¹ rigidity

Let q_j(x) be the non-periodized Gaussian profile compressed in the phase variable, pulled back to T:

    q_j(x) = σ_j^(−1) φ(t/σ_j),
    t is the representative in [−1/2,1/2) of m_j x−θ_j.

Then the superlevel {σ_j q_j>t_0} is the set B(m_j, centered at θ_j, length min(1,σ_j a(t_0))) for each t_0>0 (empty for t_0≥φ(0)). In particular §6 gives relative symmetric-difference convergence at almost every t_0∈(0,φ(0)). Integrate by the exact layer formula for |f_j−q_j|:

    ||f_j−q_j||₁ =
       σ_j^(−1) ∫_0^∞ |{σ_j f_j>t} Δ {σ_j q_j>t}| dt.

On any compact level interval inside (0,φ(0)) the integrand tends to zero almost everywhere and is bounded by 2/t (each normalized level-set measure is ≤1/t by mass at most one). Thus its integral tends to zero there. The low and high level tails vanish uniformly in the iterated limit: by equimeasurability,

    σ_j^(−1) ∫_0^a |A_j(t)|dt = ∫_R min(F̃_j,a),
    σ_j^(−1) ∫_b^∞ |A_j(t)|dt = ∫_R (F̃_j−b)_+.

Both converge to the corresponding expressions for φ by L¹ convergence. The first tends to zero as a↓0 by domination by φ, and the second as b↑φ(0). The same bounds for q_j follow from Haar pushforward under m_j and truncation of φ on the expanding fundamental domain. Thus the entire L¹ difference tends to zero along our chosen subsequence.

Write s_j=σ_j times the (fixed) standard deviation of the line Gaussian φ of median radius one. The pullback of P_(s_j)(·−θ_j) differs from q_j only by nonnegative periodization tails, of L¹ mass 1−∫_(−1/(2σ_j))^(1/(2σ_j)) φ→0. Hence the full normalized periodized-Gaussian L¹ conclusion follows.

We extracted subsequences for almost-everywhere deficits. To finish the actual full-sequence theorem, suppose the infimum L¹-distance over all m≥1,θ∈T at the predetermined scale s_j does not tend to zero. A subsequence then stays at least some ε>0 away. Apply the whole argument to that subsequence to get a further subsequence with the constructed m_j,θ_j having distance→0, a contradiction. Approximate minimizers over the countable frequencies and compact phases give selections on the entire sequence. Also s_j→0 already. This sequential theorem implies the asserted qualitative uniform modulus on T for fixed p by contradiction; if no modulus exists one obtains a sequence with error thresholds ε→0 and no Gaussian pullback of simultaneously vanishing scale and vanishing L¹ error, contradicting the sequential result.

## 8. Scope / strongest conjecture boundary

The original conjecture package c4_conjecture_gaussian_character_rigidity proposed a dimension-/group-independent modulus on arbitrary changing compact connected Abelian groups. The result above proves the entire **circle** restriction for every p>1, not merely profile rigidity or one preselected class of densities. The scalar analytic threshold on general groups and the rearranged profile analysis of §§2–4 remain valid there. But the inverse theorem of §1 needs relative o(volume²) stability without an absolute lower bound on the measures, and its cited Theorem 16.1 supplies that specifically for T. The general compact-group stability theorem in the same paper assumes such a lower bound. Therefore we do not claim the full changing-group conjecture here. A proof or counterexample to its genuinely higher-group arrangement component remains open.

Dependencies: c4_circle_global_concentration_threshold_final/proof.md; c4_l3_functional_quantitative_structure_final/proof.md. The new steps are the elementary median-normalized reverse-Young compactness, power-convolution/call scaling, small Bohr uniqueness, and full level coherence that transfer the imported relative circle inverse theorem to arbitrary near-threshold density sequences.
