# Remove the log loss in the rank test: cubic mean residuals suffice

Use the signed-margin model of [uniform-cubic](uniform-cubic.md).
Fix any orthonormal pair F,G, possibly varying with the instance.
For each of the N labels write

    δ_i = max(|F(x_i)|,|G(x_i)|),     m_p = (Σ_i δ_i^p / N)^(1/p).

For **every fixed p>1/3**, including p=2, we have

    τ ≤ C_p min{ N, R log(2R), R [1 + m_p^(1/3)/γ] }.              (1)

In particular a cubic bound on the mean residual in any such power
suffices for linear cost. The [uniform-cubic](uniform-cubic.md)
outlier split with a √log loss is unnecessary. We do not address the
endpoint p=1/3. The constants are non-effective.

Let s₁≥⋯≥s₁₄ be the singular values of the evaluation matrix of
quadratic restrictions in an orthonormal basis, divided by √N, with
missing singular values zero. Then

    τ ≤ C min{ N, R log(2R), R [1 + s₁₃^(1/3)/γ] }.                 (2)

In particular **s₁₃=O(γ³)** suffices with no factor depending on
R. As a uniform budget condition this is sharp: for b:(0,1]→[0,∞),
the implication s₁₃≤b(γ) ⇒ τ=O(R) for all inputs and all margins
holds if and only if b(γ)=O(γ³) near zero. This is not a necessary
rank condition on an individual easy dataset. Nor do we claim a
matching growth rate for large s₁₃/γ³.

## 1. The cost of decreasing the signed margin is only linear

For γ≤ρ≤1 suppose a group of n labels has δ_i≤ρ³. At any absolute
threshold k>0 it admits a strong net of size

    O((ρ/γ) n/k)                                                     (3)

for the original γ-margin tests. Do **not** use the theorem with
a falsely increased test margin. Instead apply the *geometric cover*
of uniform-cubic at scale ρ with K₀=1. The cover depends on the
residual set, not on the tests.

For precision, we only need the version of that cover with the
following two classes:

* slabs of width O(ρ);
* the tubes of uniform-cubic §1 with ε(t)=ρ/l(t).

The ordinary curve class can be omitted: in the compactness proof
of uniform-cubic §§2–4, suppose covers by these two classes alone
fail. The choice of W and all scales needs only avoidance of slabs;
the only final contradiction is membership in the tube constructed
in §4. In particular the second uncovered-point consequence in
uniform-four §1 concerning absolute distance to curves is never
used there. Alternatively include curves **only** via the tubes
when the jet hypotheses have been verified.

In a slab of width O(ρ), split the signed normal offsets into
O(ρ/γ) intervals of length <γ/2. Translating within each to one
common offset preserves all signs; no mesh of errors in four
dimensions is needed. If there are J such groups use the absolute
threshold k/J in each. The sum of the 3D halfspace net sizes is
O(J n/k), including zero on groups too small to contribute.

For the tubes the uncertain-set and bin analysis of §1 is unchanged
at scale ρ. It uses only the assignment of parameters, coefficient
bounds and (1) of that lemma, not the actual test margin. The
number of runs and affected bins per test stays absolutely bounded.
Only the slab payment per bin changes: the width is now O(ρ), at
the same cost factor O(ρ/γ) just proved. Add over bins, and assign
overlaps of the bounded number of cover members arbitrarily. This
proves (3). If ρ>1, (3) follows directly since the whole sphere fits
in a slab of width one.

## 2. Divide absolute thresholds, not the sample

Put ρ₀=max(γ,m_p^(1/3)), ρ_j=2^j ρ₀. Use group 0 for δ_i≤ρ₀³,
then group j≥1 for ρ_{j−1}³<δ_i≤ρ_j³. Writing n_j for their sizes,

    n_j / N ≤ 2^(−3p(j−1))     (j≥1).

Let a=(3p−1)/2>0. Give group j the absolute threshold

    k_j = (N/R) (1−2^(−a)) 2^(−aj).

These sum to N/R, so each heavy trace is hit by at least one local
net. By (3) the sum of costs is at most

    C_p R (ρ₀/γ) [1 + Σ_{j≥1} 2^((1+a)j−3p(j−1))]
     = O_p(R ρ₀/γ).

Only finitely many groups are occupied. The ordinary VC bound and
taking all labels give the other two alternatives in (1).

## 3. Rank budgets

Choose the last two right singular vectors as F,G, using an
orthonormal nullspace completion when needed. Then

    m₂² ≤ s₁₃²+s₁₄² ≤ 2 s₁₃²,

giving (2). Conversely, if some orthonormal pair has maximum
residual δ, the normalized evaluation map on its two-dimensional
span has operator norm ≤√2 δ by Cauchy–Schwarz on each row.
Min-max therefore gives s₁₃≤√2 δ. If b(γ) is not O(γ³), use the
[rotating lower construction](guarded-scroll.md) with pointwise
orthonormal budget b(γ)/√2, absorbing the fixed orthonormalizing
change in its constants. This gives unbounded τ/R under s₁₃≤b(γ).
It likewise proves necessity for a uniform m_p budget in (1).
All budgets concern the same γ used for the signed tests.

Run `python3 -B cubic_moments.py | diff -u MOMENTS-CHECK.txt -`
for finite checks of the payments and of both min-max directions.
They do not replace the proof.
