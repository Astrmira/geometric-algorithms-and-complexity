# Continuous-weight fair stability away from the arithmetic cap

This is a general abstract inequality for any finite types with positive real effective weights ω_a≥1, common per-group mean margin μ=Σπ_a m_a>1, and genuine row-one fixed-margin table mixtures whose expected individual group square energy is ω_j e+o(1). No isotropy or spectral domination is assumed. Thus it applies in particular to the new exact continuous-effective-weight Schur forward construction.

Put f(x)=floor x+frac(x)^2, e_U=e(μ) the uniform Euclidean energy, γ_eff=Σπ_a ω_a. Then e≤f(μ): each actual column square energy≤f(m_a), so f(m_a)≥ω_a e≥e. Some m_a≤μ. Monotonic f gives the cap. If e=f(μ), all m_a≥μ by strict monotonicity, so equality of mean forces ALL m_a=μ; then ω_a=1 for every positive-mass type. This proves the rigid uniform margin/effective-weight equality at the divisible-remainder parameters e_U=f(μ) even with continuous weights.

For general e≤f(μ), let y=f^−1(e)≤μ. Every m_a≥y, and the total normalized positive margin excess satisfies

    d=Σπ_a(m_a−μ)_+=Σπ_a(μ−m_a)_+≤μ−y.

The single-column cap and 2-Lipschitz f then give

    γ_eff e ≤ Σπ_a f(m_a) ≤ f(μ)+2d.

Now for each actual table retain columns scaled by factors 1/ω_j. Their row sums≤1, energies per group tend to e/ω_j, column margins m_j/ω_j≤m_j. Trim any scaled column over μ=M/T, losing squared-entry energy at most twice the excess mass (entries≤1). Excess per T≤d. Fill the equal row and column deficits to a true uniform M×T row-one table with col μ. Square sum of this completed table≥the retained scaled energy. Thus, using Jensen on the probability π and positive weights,

    e/γ_eff ≤ e Σπ_a 1/ω_a ≤ e_U+2d.

Multiplying the two inequalities gives the continuous-weight scalar envelope

    e² ≤ [f(μ)+2(μ−f^−1(e))] [e_U+2(μ−f^−1(e))].

The argument first applies to each true table or mixture with same margins; take the limiting energies after the exact completion. If e_U<f(μ), the supremum over ALL such finite real-weighted fair moment models is STRICTLY below f(μ): otherwise a sequence of attainable energies tending to f(μ) would have y→μ by monotone continuity, giving f(μ)^2≤f(μ)e_U, contradiction. This is robust to increasingly many finite types or real effective weights between models; no uniform bounded cluster size required for this purely transport bound. It is not an unrestricted geometric lower bound by itself.

It complements the previous integer-weighted inequality (S) in weighted-dominated-fair-physical-cluster-variational.md; unlike that bound it does not depend on the gap of nonsingleton integer size above 1. The new continuous effective-weight Schur construction may exploit weights arbitrarily close to 1 but physically integer cluster sizes; this inequality controls the associated abstract fair energy regardless of that mechanism. The arithmetic uniform value e_U is already physically beaten at μ=8/5, while the column-cap f remains a strict upper for these broad weighted fair models outside divisible residues.