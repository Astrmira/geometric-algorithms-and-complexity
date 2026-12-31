# Type-cut variance repair bound: rare reservoirs cannot hide finite mass

A complementary exact inequality for the unified weighted isotropic moment problem of unified-weighted-isotropic-physical-transfer.md. It controls row-sum fluctuations forced by isotropy, rather than discarding rows as in weighted-isotropic-row-deletion.md.

## 1. Uniform-column subtable row-mass repair

Let V be any M×n nonnegative matrix with row sums a_j≤1 and EVERY column sum m>0. Set r=nm/M>0, the mean row mass, and

    L=Σ_j(a_j−r)^2.

For each row with a_j>r shrink all entries proportionally to make row sum r. Such row loses squared-entry energy

    [1−(r/a_j)^2] Σ_i V_ji² ≤ a_j²−r²=2r Δ_j+Δ_j²,
    Δ_j=(a_j−r)_+,

using nonnegativity. (Zero rows are left unchanged.) All row sums now≤r and column sums≤m. Fill the equal total residual row/column deficits monotonically to reach EVERY row sum r and EVERY column sum m; the target total M r=nm is identical. The fill cannot decrease square energy. Since Σ_j(a_j−r)=0,

    Σ_j Δ_j=(1/2)Σ_j|a_j−r|≤(1/2)√(M L).

After dividing the completed table by r, it is a uniform row-one table with column sum M/n. Its squared sum before division is at most n r² e(M/n), where e is the exact Euclidean uniform collision energy. Therefore

    Σ V_ji² ≤ n r² e(M/n) + r√(M L)+L.

This is exact for arbitrary real matrices, not just a small perturbation bound. For a mixture with the same M,n,m, Jensen/Cauchy gives the same inequality for expected total energy, with L replaced by E L.

## 2. Weighted isotropic type cut

In the unified weighted isotropic model, select all columns of one type a: proportion π, group size g, margin m, count n=πT. Define γ=Σπ_a g_a and μ=M/T, r=π m/μ, η=1−π g/γ. In a full row-one normalized table, selected row mass A_j=Σ_{i∈type} V_ji has mean r and entries of the selected subtable preserve same margins m. The weighted moment limits give

    (1/T) E[Σ A_j²]
      → π g e + π²(m²/μ−e g²/γ)
       = π²m²/μ+π g e η.

The deterministic mean contribution Σ r²/T=μr²=π²m²/μ, so E L/T→π g e η exactly. Individual selected column square energy per column→g e. Apply Section 1 and divide by n=π T:

    g e ≤ r² e(μ/π) + (r/π)√(μ π g e η) + g e η.      (V)

Equivalently it is a quadratic upper bound in √e after moving its last term left. The bound depends on actual type proportion and mass m, unlike an unconstrained single-column cap. It uses the full diagonal and same-type off covariance to enforce that a large type with only a small complementary label fraction must have nearly uniform aggregate row mass.

## 3. Finite-mass hidden-reservoir exclusion

Consider a family of fixed finite-type moment models indexed by j (each has its own T→∞ limit; take j→∞ only afterwards) at common μ>1. Suppose one singleton type has π_j→1, total actual label / cluster ratio γ_j→1, and margin m_j→m_0<μ. Other types may have arbitrarily large margins as j changes, so they can carry a *positive* part of all mass despite their vanishing proportion. Their cluster sizes need not have a uniform maximum across j; the hypothesis γ_j→1 is the actual label proportion control needed. Then r_j→m_0/μ and η_j→0. The energies e_j are uniformly bounded (e.g. total diag trace ≤total row mass μ, and weighted trace γ_j e_j≤μ). By (V) and continuity of e,

    limsup_j e_j ≤ (m_0/μ)^2 e(μ) < e(μ).

Thus a vanishing fraction of extra labels or clusters cannot hide a finite positive height-margin mass in a rare reservoir and thereby improve uniform energy. The same argument works for a fixed dominant type of group size g with π_j→1, γ_j→g, yielding g limsup e_j ≤ (m_0/μ)^2 e(μ). This is a strict limiting obstruction, not a conclusion about finite-proportion heterogeneous data or the case m_j→μ. It complements the row deletion bound (better suited to finite proportions and leakage small in average energy).

The underlying variance equation is a useful exact structural identity for any type cut: it is the variance, not merely total mass or collision energy, that weighted isotropy controls. In the rare-reservoir limit, almost all old rows must distribute the dominant type mass uniformly, so the would-be reservoirs cannot supply row-shaped capacity slack for an old score packing improvement of fixed size.