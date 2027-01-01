# Canonical finite short-pattern reduction for flexible rare variational model

In [T12545](../T12545-a5-flexible-finite-rare-exact-variational-model/proof.md), one can reduce the finite pattern family without reducing the objective. This is a true PSD improvement, not just an entrywise cross bound.

## 1. Merge equal integer patterns

Fix any integer short shape (ℓ,j). Suppose a bank model uses several coefficients s_a with this same missing-slot count and rare-primary multiplicity vector, differing only by their tail aggregate y_a. Put s=Σ s_a>0 and y_bar=(Σ s_a y_a)/s. Replacing all these patterns by one (s,ℓ,j,y_bar) preserves the exact missing-slot budget, per-type mean tail budget, primary counts, and all source caps. The simplex constraint Σy≤ℓ/n is convex.

The actual short interaction change is

    old C_sh − new C_sh
       = Σ_a s_a (y_a−y_bar)(y_a−y_bar)^T ≽0.

This is because j is identical, so primary terms, primary/tail linear terms and subtracted primary diagonals cancel exactly. Therefore the full rare covariance block Q_RR=C0 PPᵀ−a0²b−C_sh increases by a PSD matrix, preserving full Q≽0 with all other variables unchanged. The objective cannot decrease. Thus it suffices to use at most one real tail vector for each integer shape (ℓ,j); number of possible shapes is

    Σ_(ℓ=1)^n binom(n−ℓ+r,r)=binom(n+r,r+1).

This is often much smaller than arbitrary moment support and directly turns each fixed-r coefficient model into finitely many shape variables.

## 2. Empty-primary short rows can be split

For a pattern j=0, ℓ≥2, its interaction is s yyᵀ. Replace each such row by ℓ virtual model rows with ℓ'=1, j'=0, y'=y/ℓ and total coefficient ℓ s. The total missing-slot budget, aggregate tail mass, all source caps remain fixed. Capacity Σ y'≤1/n remains valid. The new short interaction is s yyᵀ/ℓ, lower than original by a PSD matrix. Therefore no optimal model needs j=0 short rows with more than one missing slot. This replacement is a **model transformation** followed by exact physical sufficiency of strict rational patterns, not an assertion that an arbitrary physical row operation preserves fairness.

In particular for n=2, any ℓ=2 row necessarily has j=0. Thus the entire exact flexible finite-rare model reduces without loss to ℓ=1 rows, with either no rare primary or exactly one rare type i. There are only r+1 distinct shapes, each having one deterministic tail mass vector after the merge. For n>2 with positive j, splitting into many slots need not be a PSD improvement: the removed mixed interaction matrix may be indefinite. No such general replacement is claimed.

## 3. Why positive-primary multi-slot shapes cannot generally be removed by the same PSD argument

For n=3, take ℓ=2, rare count j=(1,0) and rare tail y=(0,1/2). This is an allowed row pattern: one rare primary of mass 1/3 and rare tail from other type of mass 1/2, with 1/6 low tail capacity. Split into two one-missing-slot virtual rows preserving j,y. Exactly one row contains the type-1 primary; each row has total tail capacity 1/3. At least 1/6 of type-2 tail must be in the other row. The type-1 diagonal of old C_sh minus new is zero (one primary, no type-1 tails), whereas its off-diagonal is at least (1/3)(1/6)>0, from the omitted primary/other-slot tail pair. A symmetric matrix with zero first diagonal and positive off-diagonal is not PSD. The same holds under arbitrary mixtures of such splittings, since the off entry has the same strictly positive lower per split. Thus this pattern cannot be removed by a general local PSD-improving split. This is a local short-matrix obstruction, NOT a claim that the unrestricted optimum or entire model needs this shape.
