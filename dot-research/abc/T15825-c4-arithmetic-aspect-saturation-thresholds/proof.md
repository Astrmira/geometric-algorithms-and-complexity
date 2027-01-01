# Exact critical-aspect saturation thresholds by arithmetic sum codes

The earlier aspect theorem established the sharp growth exponent k^(d−1) and a positive linear small-budget capacity at every fixed C>0, but did not determine where the unrestricted maximum 2^(−d) of the single-tap kernel becomes attainable. This packet proves an exact **universal necessary aspect budget**, the exact heterogeneous saturation threshold in every arity, and the exact iid threshold in arity two. The latter uses a pair-specific greatest-common-divisor construction with distinct primes; ordinary common-scale step arguments would give only the larger sufficient constant 1.

Use the previous true moving-average interval model and critical envelopes Γ_d^-(C;w), Γ_d^+(C;w) for common finite iid k-site motif laws with aspect≤C k^(d−1). The same notation Λ_d^-(C;w), Λ_d^+(C;w) will denote the heterogeneous envelopes in which each of the d axes can have its own finite law (deterministic arrays are allowed). The site count k and critical constant C are shared. The unrestricted universal bound Γ_d,Λ_d≤2^(−d) is the arbitrary-positive-width partition theorem. All d≥2.

**Theorem A (universal occupied-slice aspect cap).** For every fixed positive finite moving-average support, any iid or heterogeneous critical aspect envelope satisfies
  Γ_d^+(C;w), Λ_d^+(C;w)
    ≤ min{2^(−d), C/[1+2^(d−1) C]}.                    (1)
Thus attaining the universal maximum requires C≥2^(−(d−1)). This sharpens the former simple cap C. It uses actual positive window lengths and occupied slice counts, not additive structure of a singleton subset.

**Theorem B (single positive tap, exact heterogeneous threshold).**
  Λ_d^-(C)=Λ_d^+(C)=2^(−d)   iff   C≥2^(−(d−1)).
The lower at and above threshold is realized by exact mixed-radix narrow guards. No full capacity formula below threshold is asserted.

**Theorem C (single positive tap, exact iid arity-two threshold).**
  Γ_2^-(C)=Γ_2^+(C)=1/4   iff   C≥1/2.
This matches the heterogeneous threshold rather than the larger sufficient C=1 of common-width, pairwise-coprime step designs. The proof uses iid motifs at parametrically different scales, whose pair-specific gcd ensures all cross-label narrow sums form separated real intervals and the larger scale is still compatible with the same critical per-motif aspect budget. It is not a heterogeneous construction presented as iid.

**Theorem D (deterministic-code replication for any finite local law).** For d=2 and any finite common k_0-site law π on any positive finite support, with local diameter bound D, minimum gap δ, and normalized expected pack g_π, one has Γ_2^-(C)≥g_π for every C≥2D/(δ k_0), by bounded-difference pairwise-coprime integer steps. The constant is independent of the number of random step labels used to make their collision probability vanish. For arbitrary d≥2 a Vandermonde integer step code similarly provides deterministic zero-conflict replication on any prescribed finite number r≥d of distinct labels at an explicit C depending on d,r,π. This is an independent arithmetic realization of the critical exponent; no stronger full-d iid saturation claim follows.

The all-d iid saturation threshold of a singleton support remains open for d≥3. The exact conclusion in Theorem C only concerns d=2.

## 1. Occupied-slice sharpening of the physical width-debt upper

Consider a chosen pack of P pairwise disjoint sum windows, each coordinate having m=k−q actual guards. On axis j let r_i count selected requests in slice i, u_j the number of nonempty slices, δ_j its minimal site gap, and A the common upper bound on aspects. Every actual guard width satisfies δ_j≤a_i≤Aδ_j.

A fixed occupied slice projects to a pairwise disjoint (d−1)-dimensional pack with the other coordinates unchanged, since removing the same fixed interval cannot create an overlap absent in the original: any projected overlap would persist after adding that interval. For d−1≥2 the prior arbitrary-width estimate therefore bounds each slice count by
  L=((m+1)/2)^(d−1).
For d=2 the projected index set is a subset of one consecutive guard partition, and two adjacent projected intervals touch; adding back the fixed positive interval makes them overlap. Hence no adjacent indices can be selected and the slice count is at most ceil(m/2)≤(m+1)/2, the same bound L. This is the precise one-dimensional case; one may not use a false arbitrary one-axis half-density bound without the fixed positive extra interval.

Thus u_j≥P/L for every j. The physical guard width debt satisfies
  Σ_jΣ_i(r_i−1)a_i≤0.
On occupied slices r_i−1≥0, so their contribution is at least δ_j(P−u_j). On unoccupied slices r_i−1=−1, so their contribution is at least −Aδ_j(m−u_j). Sum and substitute u_j≥P/L (A≥1 as always for any feasible motif):
  0 ≥ Σ debt ≥ (Σ_jδ_j)[P−Am+(A−1)P/L].
Cancel the positive sum to obtain the exact finite bound
  P≤Am/[1+(A−1)/L].                                  (2)
No distributional assumption, factorization or claim about equality at finite sizes is needed. At A=Ck^(d−1), fixed q,d, m/k→1 and L/k^(d−1)→2^(−(d−1)). Normalize by k^d and take envelopes to obtain (1). At 2^(−d) the second part of (1) can be at least 2^(−d) only if C≥2^(−(d−1)). This proves the necessary threshold for every kernel and any law.

## 2. Mixed-radix construction at the heterogeneous threshold

Use the single-tap kernel (its guards are the consecutive open intervals between successive sites). For an arbitrary integer m≥1 and an arbitrary positive W, choose in axis j=0,...,d−1 a narrow interval width
  δ_j = W m^j / Z,    Z=Σ_(h=0)^(d−1)m^h,
and a step T_j=W m^j. Thus Σ_jδ_j=W. Place m narrow intervals of that axis at the actual site pairs
  (tT_j, tT_j+δ_j),  0≤t<m.
For m≥2 these pairs are strictly separated, with narrow gaps δ_j and intervening broad gaps T_j−δ_j. Their aspect is exactly Z−1=Σ_(h=1)^(d−1)m^h≥1, identical on all axes. If m=1 only the one narrow interval exists and aspect one is harmless; the limiting argument uses m→∞.

Choose those m actual narrow guards in each axis. Their d-fold Minkowski sum interval has width W, and its lower endpoint equals W Σ_j m^j t_j. Mixed-radix uniqueness shows these integers run exactly once through 0,...,m^d−1. Hence all m^d true open sum-windows are pairwise disjoint (adjacent ones touch at an endpoint, which is not included).

For each large k put n=floor(k/2), m=n−1 and append any residual sites at each axis's own narrow gap δ_j. Appending does not affect chosen guards. The aspect remains at most Z−1≤(m+1)^(d−1)=n^(d−1)≤2^(−(d−1)) k^(d−1), using the binomial expansion (and equality allowed in the relevant bound). Meanwhile m^d/k^d→2^(−d). Thus the exact critical constant C=2^(−(d−1)) already attains the universal maximum with deterministic independent heterogeneous motifs. Monotonicity in C and (1) prove Theorem B.

## 3. Iid pair-specific prime-code saturation at C=1/2

We now require a common iid law in d=2. Our actual motif type ℓ will have m narrow intervals all of width δ_ℓ, starts uT_ℓ, u=0,...,m−1, so different types may have very different absolute scales. Crucially each type's own aspect is still asymptotic to m; this is the correct critical constant at k≈2m.

Fix a finite number of labels r≥2 and a padding tolerance 0<ζ<1. For each large target k take m=floor((1−ζ)k/2). Fix distinct small exponents
  x_j=j/(10 r^3), 1≤j≤r.
All positive, and total incident exponent at any label
  s_j=Σ_(i≠j) x_(max(i,j)) ≤ (r−1)/(10r²)<1/10.
Choose fixed fractional tolerances 0<γ,τ<1 small enough that
  (1−ζ)(1+τ)^2/(1−γ) ≤1.                              (3)

For each unordered label pair {i,j} with i<j choose a **distinct positive prime**
  P_ij ∈ [m^(x_j), (1+τ)m^(x_j)].
There is no unproved prime-gap hypothesis: the ordinary Prime Number Theorem π(X)∼X/log X implies every fixed positive relative interval [X,(1+τ)X] contains arbitrarily many primes for sufficiently large X. With finitely many labels/pairs and each x_j>0, the choices can be made distinct for every sufficiently large m. The interval's relative tolerance τ is fixed until the k→∞ limit, never a shrinking-scale assumption. This classical number-theoretic input is the only existence theorem needed for the integer factors.

For label j let L_j be the product of all its incident P primes. Then L_j=Θ_{r,τ}(m^(s_j)). For each j choose an additional distinct prime Q_j in
  [m(1+τ)m^(x_j)/L_j, (1+τ)m(1+τ)m^(x_j)/L_j].
The interval's left endpoint tends to infinity at exponent 1+x_j−s_j>9/10. In particular for large m every Q_j is larger than every P_ij. Again PNT for fixed relative intervals supplies distinct Q_j even if some of their ranges overlap. Set
  T_j=Q_j L_j,    δ_j=(1−γ)m^(x_j).
Then T_j is a positive integer and
  m(1+τ)m^(x_j)≤T_j≤m(1+τ)^2 m^(x_j).                (4)
All prime factors are distinct across the intended incidences except for the unique P shared by exactly its two labels. Thus for i<j,
  gcd(T_i,T_j)=P_ij.
This conclusion follows directly from prime factorization: the incident-factor lists intersect at the one pair, unique Q primes are shared by none.

**Real width separation.** For i<j, δ_i/m^(x_j)=(1−γ)m^(x_i−x_j)→0. For all sufficiently large m (finite r), δ_i≤γ m^(x_j). Hence
  δ_i+δ_j≤m^(x_j)≤P_ij.
In fact choose m a little larger to make the first inequality strict, so strict separation can also be obtained. By (4), T_j/P_ij≥m.

**Arithmetic uniqueness.** If uT_i+vT_j=u′T_i+v′T_j for 0≤u,u′,v,v′<m, divide the equality by gcd=P_ij. The reduced coefficients are coprime, so u−u′ is a multiple of T_j/P_ij≥m. Since its magnitude<m, it is zero, then v−v′=0. Thus all m² integer sums are distinct, and any distinct sums differ by at least their common gcd P_ij. Their actual narrow sum guards have width δ_i+δ_j≤P_ij, so they form a globally disjoint open pack.

**Actual aspect and iid law.** For label j, place the m narrow guards at site pairs (uT_j,uT_j+δ_j), append k−2m additional sites at gap δ_j. All chosen guards are actual internal pair intervals of the single-tap kernel. For large m their aspect is at most T_j/δ_j−1, which by (4),(3) is ≤m(1+τ)^2/(1−γ)≤k/2. Thus every motif in the common label law obeys the exact budget C=1/2. Independently choose each of the two axes uniformly over the r labels. With probability 1−1/r the labels are distinct and in that event one of the m² full physical packs above exists; equal-label outcomes are simply neglected, not presumed disjoint. Hence
  G_2(1/2;k) ≥ (1−1/r)m²/k²
and on k→∞ its liminf is at least (1−1/r)(1−ζ)²/4. Now let ζ↓0 and r→∞ after that limit. Every budget was already exactly k/2, independent of the order in which fixed labels/tolerances were selected. This yields Γ_2^-(1/2)≥1/4 and the universal upper gives equality. Monotonicity extends to larger C, and (1) excludes equality below 1/2. This proves Theorem C.

The mechanism is not common-scale prime steps: each pair of labels gets its own common factor P_ij sized for the *larger* label's narrow width, while the larger step divided by that factor is at least m so the small-axis coefficient's possibilities are distinct. The small exponent spread leaves enough integer-factor budget for all pairs simultaneously. It exploits different absolute motif scales while the **individual aspect** stays the same critical bound. No axis is given a special heterogeneous role; the r-label mixture is common iid.

## 4. Arithmetic zero-conflict replication of any finite local law

For d=2 let π be a finite law of k_0>q sites, translated to start zero, all diameters≤D, gaps≥δ>0. Every sum-window of a Cartesian block pair lies in the open range (0,W) after local translation, with W=2D; endpoints may equal the range's endpoints but are open. Fix r≥2 label types and set Δ=r!. For a large stock size k, n=floor(k/k_0), take m=n−(r+2)Δ actual local blocks. Choose integer b≥m congruent one modulo Δ with b+(r−1)Δ≤n (e.g. largest b≡1 mod Δ not exceeding n−rΔ). For n sufficiently large these are positive. The r integers a_j=b+jΔ, j=0,...,r−1, are pairwise coprime: any prime dividing their difference divides Δ(j−i) and hence Δ, while each a_j≡1 mod Δ.

Independently each large motif chooses one uniform step label and m independent π-blocks placed at step W a_j. Remaining sites are appended at gap δ, leaving all chosen local guards unchanged. For n large, the step exceeds D+δ and the individual gap ratio is at most W n/δ≤(W/(δ k_0)) k=C_0 k.

For distinct labels a_i,a_j≥m are coprime, so all sums u a_i+v a_j of u,v∈{0,...,m−1} are distinct by the same modular argument, and differ by at least one. Multiplication by W separates every Cartesian block pair's open local enclosing range. Retain the local iid optimal packs in all of them; conditional on steps they have exactly the π-pair expected count g_π k_0². Linearity of expectation is enough, even though different pairs may share local blocks. Thus G_2(C_0;k)≥(1−1/r)(m k_0/k)² g_π. As k→∞, m/n→1 for fixed r. Then r→∞ while the critical constant C_0 is unchanged. It follows Γ_2^-(C_0)≥g_π. This deterministic arithmetic realization avoids the finite conflict loss of the previous random step argument; no computational-efficiency claim is made for finding local optimal packs.

For arbitrary d≥2 and fixed finite label count r≥d, use step code
  a_ℓ=Σ_(h=0)^(d−1) ℓ^h B^h,  ℓ=1,...,r,
  B=2d r^(d−1) n+1.
For d distinct labels chosen and different block index tuples, suppose Σ_j a_(ℓ_j)∆_j=0, |∆_j|≤n−1. The base-B coefficients Σ_jℓ_j^h ∆_j are integers of absolute value <B/2, so reducing modulo B and dividing successively by B gives all of them zero, beginning at h=0. The resulting Vandermonde system has determinant ∏_(i<j)(ℓ_j−ℓ_i)≠0, so all ∆_j=0, contradiction. Thus all sum block codes unique and integer-separated. Take actual step W a_ℓ for W=dD, with n local π-blocks. Their open local sum ranges are pairwise disjoint for distinct labels. Each a_ℓ=O_(d,r)(n^(d−1)), so the motif aspect is at most C_(d,r,π)k^(d−1) for some explicit finite constant, including residual appended sites. This gives normalized liminf at that C at least [r(r−1)...(r−d+1)/r^d]g_π. The arithmetic mechanism is different from the earlier random conflict deletion; its constant may grow with the number of labels and is not a better large-C convergence rate. It does not imply the singleton iid saturation threshold for d≥3.

## 5. Exact controls and scope

The native standard-library checker validates the occupied-slice bound on actual weighted physical stock boxes. It constructs genuine heterogeneous mixed-radix stocks and checks every actual sum-window and aspect at the exact threshold. It constructs concrete prime-factor labels at finite m using trial-division prime search, verifies all pair gcds and reduced coefficients, checks actual aspect at the claimed critical budget and disjoint open narrow sum-windows (concrete m and rational widths explicitly chosen to meet the finite inequalities); the analytic PNT argument provides arbitrary-size existence, not the small finite check alone. It also verifies pairwise-coprime near-equal step codes and the arbitrary-d Vandermonde zero-collision property exactly. No assertion about the all-d iid saturation threshold beyond d=2 is made.
