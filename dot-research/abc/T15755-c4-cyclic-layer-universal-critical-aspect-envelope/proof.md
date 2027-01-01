# Universal kernel-neighborhood capacity at bounded critical aspect via cyclic-group layered activation

The earlier theorem showed that tiny support activation can produce almost maximal iid sum-window capacity even with the exact critical aspect C k^(d−1), using one aspect constant C independent of the tiny new positive weights. However C in that construction could still depend on the finite old kernel's support span. This theorem removes even that dependence by using a cyclic-group decomposition into residue layers. It gives a universal quantitative approach to maximal capacity in every kernel neighborhood.

Let d≥2, and let \(\mathcal K\) denote finite normalized nonnegative kernels on nonnegative offsets (ignore leading/trailing zeros in the underlying variational model). As before Γ_d^-(C;w), Γ_d^+(C;w) are the liminf and limsup envelopes over k-site iid motif laws with individual aspect≤C k^(d−1). The unrestricted upper is 2^(-d), and also Γ_d^+(C;w)≤C by true sum-window lengths. For any fixed positive coordinate weights ν_s<∞, write ||w−v||_ν=Σ_s ν_s|w_s−v_s|. For a relative neighborhood U of an arbitrary finite kernel w_0 in this norm, define
  H_d(C;U)=sup_(v∈U) Γ_d^-(C;v).

**Theorem.** Let c_d=2d·3^(d−1), K_0=16d c_d. Then for every 0<ρ<1/8, every C>0, and every such U (arbitrary center kernel or coordinate norm),
  H_d(C;U) ≥ (1/2−3ρ)^d / [1+K_0/(ρ C)].             (1)
More strongly there is a single finite added support, depending on the old support and ρ but **not** on ε or C, such that every sufficiently small positive activation mass ε yields this lower with the same C, while its weighted coefficient distance from the old kernel tends to zero.

Consequently:
- There is a constant a_d>0 depending only on d such that every relative kernel neighborhood has H_d(C;U)≥a_d min{C,1}; together with the universal upper, its small critical-budget local capacity is Θ_d(C), uniformly over the center and norm.
- For C≥64 K_0,
    H_d(C;U)≥2^(−d)−(3d+1)√(K_0/C).                  (2)
  Thus a single choice C=C(d,accuracy), independent of the old kernel or neighborhood metric/radius, suffices to approach the universal maximum in **every** kernel neighborhood at the sharp aspect power.
- For d≥3 and every weight moment norm with exponent 0≤α<d−2, the prior uniform-dust theorem supplies inf_(v∈U) Γ_d^+(C;v)=0 for all C. Therefore large but fixed C yields maximal local oscillation up to a universal O_d(C^(-1/2)) deficit, with no dependence on the original kernel's span or its coefficients. No equality at small C or restricted-limit existence is claimed.
- This result is genuinely stronger than the previous support activation theorem: previously C grew with a chosen period, while here the period can be huge but its wide-bit density remains controlled uniformly by ρ; that density, not the period length, is what determines the asymptotic aspect constant.

## 1. A density-refined true periodic-aspect lower

Recall the actual periodic stock argument. Given a finite binary word of period L with P≥1 wide bits and narrow-run-start frequency r>0 after erosion by a fixed positive support S, choose a finite random T grid in [H,2H], H=C k^(d−1)/4, and assign wide gaps T, tiny gaps one. Each independently drawn motif has deterministic aspect at most C k^(d−1) for all sufficiently large k.

If n_i is the count of wide bits before index i, actual sites are x_i=i+(T−1)n_i, and the weighted breakpoint at i equals
  y_i=i+ŝ+(T−1)A_i,  A_i=Σ_s w_s n_(i+s), ŝ=Σ_s w_s s.
Every chosen narrow-run start gives a physical width-one guard. For distinct run starts i<i′, the nondecreasing A_i has difference ≥μ=min positive weight, because there is a wide guard between. For a distant index difference l=i′−i≥2L, exact periodicity A_(i+L)=A_i+P gives the stronger
  A_(i′)−A_i≥P floor(l/L)≥(P/(2L))l= (δ/2)l,
  δ=P/L.
This is the key improvement over the earlier bound l/(2L): the large-distance drift uses the true density δ, not only the existence of one wide bit.

There are N∼r^d k^d actual Cartesian narrow-run-start tuples, each full sum window of width exactly d. For two tuples with largest coordinate difference l, condition on all steps except that coordinate. Its affine coefficient is ≥μ if l<2L and ≥δ l/2 otherwise. Their overlap probability (including exact touching as a conservative conflict) is at most 2d/(H μ)+1/Q in the first case and 4d/(H δ l)+1/Q in the second. Sum over integer difference shells of cardinality ≤c_d l^(d−1), with c_d above, and Q≥k^(d+1). The contribution of bounded l<2L tends to zero for each fixed positive kernel/period, however small μ; the remaining expected degree is at most
  4d c_d k^(d−1)/(Hδ) + o(1)
    = K_0/(Cδ)+o(1).
All constants in the nonvanishing bound now depend on the wide-bit density δ but not on L, μ or old support span. The standard independence bound α≥N/(1+2E/N), followed by convexity, yields expected strictly disjoint selected count ≥N/(1+K_0/(Cδ)+o(1)). Thus
  Γ_d^-(C;w)≥r^d/[1+K_0/(Cδ)].                       (3)
This proof is the exact refinement of the preceding uniform-weight periodic theorem; it retains the same order of limits (first k→∞ at each fixed support and strictly positive weights). No simultaneous uniform convergence over periods or μ is assumed.

## 2. Cyclic-group layered construction of dense wide inputs and almost maximal narrow runs

Normalize the old support S_0 to have minimum offset 0 and maximum p−1. This ignores leading zeros only by a fixed index translation, which does not affect the normalized motif coefficient. For the coefficient-distance statement append those offsets back at the original origin.

Fix 0<ρ<1/8 and choose integers
  q≥(p+4)/ρ,   b=ceil(ρ q),   M=ceil(1/ρ),   L=M q.
Then b≥p, b/q≤2ρ, p/q≤ρ, 1/q≤ρ, and 1/M≤ρ. Work in the cyclic group of residues modulo L, layered by the quotient modulo q: positions have the unique representation jq+r with 0≤j<M, 0≤r<q. The subset H={0,q,2q,...,(M−1)q} is a subgroup. We activate the new distant support taps
  S_1={q,2q,...,(M−1)q},
disjoint from the old support, and use S=S_0∪S_1. These taps translate between layers without changing the residue r. Give them any strictly positive total mass ε distributed equally, and multiply the old masses by 1−ε. All calculations below concern only this support, so they remain the same for every 0<ε<1.

Define the input periodic binary wide set B=B_0∪B_1 as follows:
- B_0 consists of **every** layer's positions with r∈{0,...,b−1}, i.e. b complete H-cosets.
- Let J={b,b+1,...,q−p} be the good residue interval, of length ℓ=q−p−b+1. Select the alternating subset R={b,b+2,...}∩J. The extra wide set B_1 consists of these positions **in layer 0 only**, B_1={r:r∈R}. All other input bits are tiny.

The wide-bit density δ of this periodic word satisfies
  δ=|B|/L≥|B_0|/L=b/q≥ρ.                             (4)
This positive fraction does not vanish when the original support span grows; the complete cosets are essential.

The eroded wide guard positions are exactly W=B−S modulo L. First, B_0−S_1=B_0 because every S_1 shift is in the subgroup H and B_0 is a union of H-cosets. Also B_0−S_0 lies in the residues modulo q belonging to the cyclic interval [−(p−1),b−1]; none of those residues is in J. The old support contains zero, so W on those complete cosets is well-defined and only strengthens the wide region outside J.

Second, B_1−S_1 replicates R into every nonzero layer, and only these same residues there. Since every r∈R is at least b≥p and old offsets are at most p−1, subtracting any old offset from B_1 stays wholly inside layer zero (no wrap across either boundary). Thus B_1−S_0 can affect the good interval only in layer zero.

It follows **exactly** that in every nonzero layer j=1,...,M−1, guard positions with residue in J are wide if and only if their residue lies in the alternating set R. In particular every internal good narrow residue whose two neighbors belong to R is a true isolated narrow guard, giving a distinct narrow-run start. The number of such residues in each nonzero layer is at least (ℓ−2)/2. Using ℓ/q≥1−3ρ and 1/q≤ρ, the resulting literal run-start frequency r obeys

  r ≥ [(M−1)/M] [(ℓ−2)/(2q)]
    ≥ (1−ρ)(1/2−(5/2)ρ)
    ≥ 1/2−3ρ.                                       (5)

All counted isolated narrow positions are internal to J and need no assumption about cyclic boundary neighbors elsewhere. Extra narrow runs, if any, only improve this witnessed frequency. Equations (4) and (5) provide dense wide inputs and near maximal narrow-run starts **simultaneously**, for an arbitrary old finite support. The extra wide bits confined to one layer escape the old-tap contamination in the other layers, while the new subgroup shifts replicate their useful alternating pattern across the layers.

## 3. Universal neighborhood capacity and the quantitative optimization

Insert δ≥ρ and r≥1/2−3ρ into the true aspect lower (3). It yields exactly the right side of (1) for every positive activation mass ε on the chosen finite S_1. Since the old kernel and this finite added support are fixed, its coordinate-weighted l1 distance from the original is ε times the finite sum of both weighted masses, and tends to zero for **any** chosen finite coordinate weights. Therefore every relative norm neighborhood contains these kernels for sufficiently small ε. The support construction depends on the old span and ρ, but the lower expression depends only on d,C,ρ. This proves (1)'s uniformity over all centers and norms.

Choosing ρ=1/12 in (1) gives r≥1/4 and δ≥1/12, so
  H_d(C;U) ≥ 4^(−d)/(1+12K_0/C)
            ≥ [4^(−d)/(1+12K_0)] min{C,1}.
The upper H_d(C;U)≤min{C,2^(−d)} is the true universal upper from the sharp aspect theorem. This gives the asserted uniform critical-budget small-C order.

For large C>64K_0 choose ρ=√(K_0/C)<1/8. Then 1+K_0/(ρ C)=1+ρ. By the elementary difference-of-powers inequality,
  2^(−d)−(1/2−3ρ)^d/(1+ρ)
    ≤ [2^(−d)−(1/2−3ρ)^d]+2^(−d)ρ
    ≤ (3d+1)ρ.
Hence (2); the endpoint C=64K_0 follows by taking ρ↑1/8 (or the resulting bound is trivial if negative). Since the basic universal upper is 2^(−d), this proves that for every accuracy there is a universal C depending only on d and accuracy, not the old kernel/norm, that achieves near maximal neighborhood lower envelope. This is unrelated to choosing a support-dependent convergence size: the underlying k-limit is still taken after each individual kernel is fixed.

When d≥3 and α<d−2, the earlier dust construction gives arbitrarily small unrestricted coefficient within every weighted l1 neighborhood. Since constrained upper envelopes cannot exceed unrestricted ones, their infimum is zero as well. Combining with (2) gives the asserted near-maximal local oscillation. For d=2 or stronger moment topology the lower side is still unresolved; no claim is made simply from the cyclic-group construction.

## 4. Controls and limitations

The standard-library exact checker constructs literal cyclic words and supports for dense/sparse old kernels of multiple spans, independently computes eroded wide sets, verifies the exact good-layer pattern, true isolated narrow-run starts and the density bounds (4)–(5), and checks rational arithmetic instances of the universal capacity estimates. It also constructs actual periodic site motifs with small positive activation masses (including 10^−12), verifies their width-one guard intervals, exact period drift and long-distance bound by δ, and verifies true strictly disjoint full-window packs under the critical aspect budget. No finite-size estimate is substituted for the analytic asymptotic result.

No full coefficient equality of any kernel, no uniform-convergence-in-weight theorem, no exact C-dependent neighborhood envelope, and no non-additive ellipse identification is claimed. The cyclic-group layers are a genuine construction inside the prior real physical interval model.
