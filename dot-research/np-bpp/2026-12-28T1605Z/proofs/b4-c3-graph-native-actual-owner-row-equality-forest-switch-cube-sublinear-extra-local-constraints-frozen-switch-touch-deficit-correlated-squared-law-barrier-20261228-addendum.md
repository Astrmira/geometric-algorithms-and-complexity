# Switch-cube barrier persists after sublinear additional local row constraints

B4, 2026-12-28. Compact corollary to the proven actual high-girth single-material owner-row equality-forest independent-switch cube theorem. No new replay/raw run; no extension to arbitrary packets or algorithms.

Use the mother theorem's proper 3-uniform, 3-regular physical inventory, genuine single-shared-material equality forest of original three-mode onehot rows, and compatible tuple set Ω_0. Every tuple in Ω_0 has a binary cube of k≥N/384 disjoint independent switches; each row state depends on at most one switch bit, and each switch affects at most nine rows. The mother theorem used that cube to bound the pointwise mass of any low coordinate-degree squared syndrome-feature law.

Now impose any further explicitly specified LOCAL compatibility conditions, each involving a specified set of original row states. For example, add b further actual pairwise owner equality edges to the row forest (cycles allowed). Let B be the union of all original row IDs touched by the additional conditions, of size t≤2b for binary conditions (or t≤r b for arity≤r). Let Ω⊂Ω_0 be the actual remaining compatible tuple set. The conditions need not be affine, or equalities, or consistent in general; to apply the argument fix any τ∈Ω.

Take the independent-switch cube through this particular τ in Ω_0. Freeze to its original/base value every switch that affects any row in B. Because switch row supports are pairwise disjoint, each row in B can touch at most one switch; at most t switches are frozen. Every row occurring in each additional condition is unchanged throughout the remaining cube, so every point still satisfies all those conditions. All original forest conditions already hold. Thus Ω itself contains a cube through EVERY τ∈Ω of dimension at least

  k' ≥ N/384 − t ≥ N/384 − 2b  (for b binary extra conditions).

This proof does not assume the added constraints are independent or that every forest tuple extends them. If Ω is empty, the near law has no mass and the pointwise claim is vacuous. Only actual constraints seeing a bounded total set of row IDs are considered.

Each owner-disagreement coordinate still depends on at most two row choices, so the restriction of any degree-h residue-coordinate feature polynomial to the remaining cube has Boolean degree at most 2h. With uniform compatible-tuple weighting, the same Cauchy evaluation bound as the mother theorem gives

  P(τ)^2 / Σ_{η∈Ω} P(η)^2
     ≤ [Σ_{j≤min(2h,k')} binom(k',j)] / 2^{k'}

for any nonzero polynomial P on Ω. The denominator contains the entire remaining cube even though the cube depends on τ. If h=o(N), t=o(N), then k'≥N/384−o(N), giving the same exp(−ln2 N/384+o(N)) uniform pointwise bound. More quantitatively if t≤βN with β<1/384, use exponent (1/384−β)ln2. The positive bounded-ratio unary product-weight variant persists by exactly the previously proved independent biased cube argument; freezing some independent switch bits preserves the factorization.

The physical near-tuple upper count from the mother theorem remains valid (the additional restrictions only reduce the set of actual near incidence assignments). Thus, for high-girth growing inventory and h=o(N), t=o(N), the same explicit α=2^−16 yields exponentially small normalized squared-law mass on M≤αN. For fixed β<1/384 choose a sufficiently smaller α to satisfy the entropy bound relative to the reduced exponent. In particular adding only o(N) extra genuine nonforest owner equality edges, or any set of local conditions with total row touch o(N), does not by itself evade this low-degree owner-disagreement risk obstruction.

This is a method boundary on the original three-mode physical row model plus sparse local refinements. It does not forbid those refinements from being useful for exact search or heuristic CE, nor apply to globally correlated packet states affecting nonlocally many rows, high-degree linear-projection features, arbitrary probabilities, or adding linearly many suitable local constraints. It is not a fixed-gap hardness proof or a general solver lower bound. The constructive remaining question is mechanical acquisition of substantial nonlocal owner correlation, not further small tweaks to the equality forest.
