# Uniform completion tradeoff for truly old-score-active labels; stronger arithmetic gap

This supplement strengthens the old-coordinate part of unrestricted-linear-arithmetic-gap.md. It uses the exact uniform transportation maximum e(x) from uniform-transport-majorization.md and its continuous extension defined in proportional-spectrum-transport-conjectures.md. It does not assume the false nonuniform-margin fair-energy Conjecture C.

## 1. An exact completion lemma

Let U be any nonnegative M×T subtable after choosing T columns of a row-one table. Suppose the full table's row sums were R_j and its original selected column sums m_i. First scale every full row with R_j>1 down by 1/R_j; if R_j≤1 leave it unchanged. On a row with Δ=(R_j−1)_+, the total squared-energy loss of ALL entries is at most R_j²−1=2Δ+Δ² (because the original row square sum≤R_j²). After this operation every row sum≤1 and entries≤1. Select the T columns. Reduce any selected column exceeding target M/T by any nonnegative trims of the required total amount. Its square loss is ≤2(m_i−M/T)_+ since entries≤1 and row scaling never increases a column total. We now have row sums≤1 and column sums≤M/T. These are compatible with a full uniform row-one M×T table, since the sum of the remaining row deficits equals that of the column deficits. Fill greedily, without reducing any entry further. The completed squared sum is bounded by the uniform maximum E(M,T)/T²=T e(M/T). Hence the original selected columns obey the exact deterministic upper

    Σ_{ji selected} U_ji²
      ≤ T e(M/T)+Σ_j(2Δ_j+Δ_j²)+2Σ_{i selected}(m_i−M/T)_+.

No globally balanced nonuniform model is assumed: the completion changes the selected table only for the purpose of an upper bound. The stronger bound, compared to individual column caps f(m_i), exploits the number of available rows as well as the column masses.

## 2. Unrestricted geometric application, sharp conditional obstruction

Retain fixed h≥1, actual original A5 geometry, r/K→β∈(0,1), μ=1/β, and C_K=c h²/(4Kr). On a subsequence C_K→C<∞ assume an arbitrary chosen set Top of exactly r labels has

    v = limsup (1/r) Σ_Top ||z_i||² < 1/2,
    d = limsup Σ_Top (p_i−1/r)_+,
    p_i=s_i/S.

No low-height conditions on the other labels are required. Then

    C ≥ (1−2 v)/[β e(μ)+2 d].

In particular, if v=d=0, C≥μ/e(μ), exactly the conjectured arithmetic threshold on this natural coordinate-active subclass. A simple architecture adding old-score reservoir labels but leaving r individually old-norm-saturated active labels with p_i≤1/r (or total overheight o(1)) cannot beat it. To beat the conjectured constant, any actual geometry must avoid having even one set of r labels satisfying both vanishing v and vanishing d. This also covers cases where the old score centroid is nonzero within its actual geometric bound.

Proof. True unit norms and S≤hδ/(2sqrt b)=O(1/K) give

    liminf (1/r)Σ_Top ||W_i||² ≥ 1/2−v>0.

Write the true nonnegative full shifted score table Q over all smaller labels and all c old parts, divided by sqrt b, as in the previous rigidity proofs. Its row deviations from S have squared sum ||Σ_i W_i||²≤hKδ=O(1). Thus

    Σ_all Q² ≤ Σ_rows (row sum)^2
             = c M S² + ||Σ_i W_i||².

The row deviations sum to zero within each old part. Since Σ_Top ||W_i||²≤Σ_all Q² and cM=Θ(K³) by the finite universal lower and bounded C, this forces S=Ω(1/K), in particular S>0 for all sufficiently large K. Normalize U=Q/S. Its full row deviations from 1 have squared sum O(K²). The exact rigidity relation Σ Q_col²=||W_i||²+cM s_i² holds, so old norm energy is bounded by shifted energy. Apply Section 1 separately to the same selected columns in each old-part table (T=r), original normalized column sums m_i=M p_i. Aggregate row-scaling loss over all cM rows is O(K^(5/2))+O(K²)=o(cr) by Cauchy. Aggregate column trimming loss ≤2cMΣ_Top(p_i−1/r)_+. Therefore

    Σ_Top ||W_i||² ≤ cS² [r e(M/r)+2MΣ_Top(p_i−1/r)_+ + o(r)].

Continuity of e, M/r→μ and limsup cS²≤Cβ/2 (from the exact height bound) prove the claimed inequality. This is a genuine geometric constraint on any actual representation and not a conclusion from transport fairness alone.

## 3. Stronger quantitative unrestricted gap

In Sections 2–4 of unrestricted-linear-arithmetic-gap.md, choose ξ>C₀−1 with ξ<β²/(512h) as there. We proved exactly for the top r highest-height labels

    Σ_Top(p_i−1/r)_+≤2ξ,
    limsup (1/r)Σ_Top ||z_i||² ≤ (25+1088/β)ξ.

No change to that geometric proof is needed. Apply Section 1 and the same clipping estimate instead of the independent col cap f. For this fixed ξ>0,

    1−(50+2176/β)ξ ≤ (1+ξ)[β e(μ)+4ξ].

Even if the left side is negative this bound holds (it follows directly from the aggregate inequalities); no nontriviality assumption on v is required because S=Θ(1/K) already follows from the affine dependence. Since β e(μ)≤1 and ξ<1, the right side ≤β e(μ)+9ξ. Thus with g_E=1−β e(μ) we obtain g_E≤(59+2176/β)ξ≤2304 ξ/β. Taking ξ↓C₀−1 and using the complementary regime as before proves

    liminf C_K ≥ 1+ min { β²/(512h), β[1−β e(μ)]/2304 }
               ≥ 1+ β²[1−β e(μ)]/(2304h).

This is a stronger unrestricted linear arithmetic-obstruction theorem, replacing the single-column defect by the full Euclidean-transport defect, while remaining a nonsharp lower. It does NOT prove Conjecture A; the factor is conservative. Unlike the false Conjecture C, it is robust to arbitrary nonuniform height margins and uses the actually forced concentration/excess control.