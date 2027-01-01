# Conjecture: universal reciprocal spectral coefficient, and two-scale rigidity

**Conjecture, not theorem.** This is a proposed natural universal asymptotic law for the original unrestricted A5 invariant, independent of any nominated finite-type architecture. It is intentionally stronger than the proved sharp-order theorem and explicit three-type lower. Neither the coefficient upper nor rigidity has been established. The bold statement is about the exact limiting coefficient and its geometric organizing principle, not merely a restatement that a gap remains.

Fix every integer n≥2, q≥1. Write

    a0=1/n, C0=a0(1−a0), A=2n−1,
    t*=(sqrt(A²+8)−A)/4,
    D*=(1−t*)/(2n),
    H*=sqrt(C0(1−t*²)),
    L*=(1−D*) H*.

## Conjecture I: Exact universal coefficient

For the true unrestricted dominated-fair invariant D (equivalently, the original leading multipartite geometry through the exact variational bridge),

    lim_(δ↓0) [D(q+a0+δ)−E(q+a0+δ)]/δ^(3/2) = L*.

The right reciprocal cusp therefore has a universal leading coefficient controlled solely by n, not by the integer translation q, number of types, fragmentation freedom, or high margin scale. The formula is already a proved unrestricted liminf LOWER (reciprocal-all-n-three-type-spectral-slack.md). Its proposed upper is conjectural. In particular it is strictly above the previously exact two-type primary coefficient for every n.

## Conjecture II: Margin-budget rigidity at asymptotic optimality (stronger)

Suppose a sequence of genuine unrestricted competitors at these means has common residual raw energy e_δ and approaches the conjectured upper:

    (e_δ−a0²)/δ^(3/2) → L*.

Let π_i,d_i be the actual limiting type proportions and excess margins d_i=r_i−a0≥0, and define the margin-budget measures

    ν_δ = Σ_i (π_i d_i/δ) · pointmass(d_i/sqrt δ)
         on [0,∞].

Then independently of how many types or scales the competitors use,

    ν_δ ⇒ D* · pointmass(0) + (1−D*) · pointmass(H*).

This is not claiming actual columns must be pure or exactly a three-type physical stock. It claims a much more robust two-scale organization of the TOTAL excess margin resource at any asymptotically optimal configuration. The ordinary/special low allocation itself may split into arbitrarily many scales converging to zero; the rare reservoir scale is the intrinsic claim. If Conjecture I fails then this stronger rigidity formulation need not stand.

## Why this would be a deep geometry–spectral law

The proven three-type family discovers a trade-off rather than a single extremal gadget. Rare columns of proportion Θ(√δ) and extra margin Θ(√δ) hold square-energy in the additional tail rows, thereby financing positive primary shifts for much more numerous low columns. The true Gram condition forbids choosing high-tail concentration and low-neighbor preference independently. In the natural scaled variables the principal determinant requires the trade-off

    (scaled reservoir margin)^2/C0 + (preferential amplification −1)^2 ≤1.

A low margin resource D then supports transfer rate proportional to its geometric primary row coefficient c=2a0(n−1). At saturation one obtains

    D*=(1−t*)/(2n), H*=sqrt(C0(1−t*²)),
    L* = max_(0≤t≤1) [1−(1−t)/(2n)] sqrt(C0(1−t²)).

An unrestricted proof would show that these simple energy and covariance scalings control ALL fine physical fragmentation, many-type routing and possible escaped margin mass. Conversely a counterexample must discover a real mechanism beyond the best known single rare-reservoir plus special-low-preference balance, not merely tune another tiny factor.

## A prospective stronger aggregate spectral rigidity

An optional more refined prediction (not required for Conjecture I) is that even if there are many actual types, suitable aggregate nonnegative low-excess and high-indicator score variables asymptotically saturate a rank-one covariance deficit block. Let a cutoff u with 0<u<H* classify high by d_i>u√δ. Define v_i=d_i/δ on low, zero on high, and w_i=1 on high, zero on low. Let F be true type covariance deficit, p_H/√δ→P*=(1−D*)/H* if additionally the high-type margin count is tight. In the known strict construction approaching the coefficient, the limiting scaled Gram deficit would be

    vᵀFv → C0 D*²,
    wᵀFw/δ → C0 (P*t*)²,
    vᵀFw/sqrt δ → −C0 D* P*t*.

Its determinant is zero. Saturation of these aggregate inequalities is a natural explanation of the proposed budget rigidity, but this optional spectral statement has not been proved for general competitors, and mass at much smaller near-cutoff scales may require more careful score definitions. It is recorded only as a possible structural consequence, not an extra theorem.

## Hard falsifiers and known boundaries

1. Several genuinely rare types with different scaled margin h_i may interact in physical high–high primary rows. Their number can be O(δ) while their primary deviations are Θ(√δ), which moves Θ(δ^(3/2)) energy among rare types. Thus such rows disappear in leading row count but survive exactly in the coefficient problem. This is a particularly serious falsifier because the three-type proof avoided all high–high primary rows.
2. The PSD deficit involves a coupled block, not independent scalar variance penalties per type. Splitting the rare reservoir across multiple interacting margin scales may use off-diagonal covariance slack unavailable to one rare type.
3. The proved necessary margin-spectrum law (reciprocal-near-optimal-margin-spectrum-structure.md) shows that a genuine finite positive scaled band is unavoidable; but it does not require an atom at zero. If there is no zero-scale atom, the margin hierarchy must accumulate down to zero at least as heavily as a square-root tail. Such an infinite-scale sequence is a qualitatively different possible counterexample.
4. Removing physical q pure patterns could create other energy-conserving first-order mechanisms. The sharp 3/2 upper already handles arbitrary nonpure arrays, but the exact constant is substantially harder.
5. The prior arithmetic equality conjecture and two-type coefficient conjecture already demonstrated that superficial uniformity models can be false. Here the target is deliberately the FULL unrestricted invariant, not the already solved class.

The exact coefficient and rigidity are logically falsifiable by a genuine sequence with normalized gap exceeding L*, or by an asymptotically coefficient-optimal sequence with a different limiting margin-budget spectrum. Such sequences need not be easy to find or rule out. The conjecture is proposed for the unifying structural law it predicts; the current lower theorem and partial spectral barriers are evidence and motivation, not conditions for proposing it.
