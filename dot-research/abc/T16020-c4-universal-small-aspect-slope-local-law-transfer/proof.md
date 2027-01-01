# Universal exact small-critical-aspect slope via guard clusters and physical gap subdivision

This is a direct real-geometry consequence of the all-arity exact iid saturation construction for the singleton kernel. It extends a new quantitative conclusion to **every** finite moving-average locality kernel, even though their unrestricted coefficients and larger-budget capacity curves can differ significantly.

Let S be any fixed finite positive support with normalized weights w_s, min S=0, and declared span q=1+max S. Let Γ_{d,S,w}^-(C),Γ_{d,S,w}^+(C) be the lower and upper large-k normalized iid packing envelopes under the individual motif aspect budget C k^(d−1), as before. All d≥2. Write t=d−1.

**Theorem.** For every C>0 and every integer p≥1,
  Γ_{d,S,w}^-(C) ≥ min{ (p+q)^(−d), (p C)^(d/(d−1)) }. (1)
In particular, at the explicitly spaced constants
  C_p(q)=1/[p(p+q)^(d−1)],
one has the lower Γ^-_d(C_p)≥(p+q)^(−d). Consequently
  lim_(C↓0) Γ_{d,S,w}^-(C)/C
   =lim_(C↓0) Γ_{d,S,w}^+(C)/C=1.                     (2)
This is the **exact universal leading slope one**, replacing the earlier order-only Θ(C) statement. It holds even for kernels whose locality support has many holes or tiny coefficients; the lower constant in (1) uses only span q, not coefficient values. The prior sharper occupied-slice upper min{2^(−d),C/[1+2^(d−1)C]} is compatible with (2).

More uniformly, for any sequence of finite kernels with spans q_j and C_j↓0 such that q_j C_j^(1/d)→0 (d fixed, each constrained k-limit taken separately), both ratios Γ^±_{d,S_j,w_j}(C_j)/C_j tend to one. This does not contradict the earlier weak-topology zero lower-envelope theorem: there the support spans may diverge too fast relative to the aspect constant.

**Supplementary theorem (lossless replication of every finite local iid law at a finite critical constant).** Fix any d≥2 and finite iid local law π on k_0>q sites, translated to start zero, with largest local diameter D and smallest positive gap δ. Write g_π=E_π[b_d]/k_0^d. Then with
  C_0=dD/(δ k_0^(d−1))
one has
  Γ^-_{d,S,w}(C) ≥ g_π min{1,(C/C_0)^(d/(d−1))}       (3)
for every C>0. In particular Γ^-(C_0)≥g_π *without* a residual finite conflict loss, and the aspect constant C_0 is independent of the number of iid step labels used. Unlike the arithmetic singleton saturation scheme, this replication preserves the physical absolute scale of every local motif, so the original g_π is not altered by label-dependent rescaling. For general kernels we do not assert that a finite local law attains unrestricted Γ, hence not that some finite C_0 necessarily saturates the entire coefficient.

For the singleton q=1, (1) at p=1 also recovers the exact saturation threshold C_*=2^(−(d−1)), already established. For general q, we do not infer exact saturation or the whole finite-C curve.

## 1. The source arithmetic family with m chosen narrow guards

The all-d iid saturation proof establishes the following explicit family, not merely a numerical equality of coefficients. Fix any finite r≥d of motif labels and an arbitrarily small fixed packing error ε>0 and width slack γ>0. It constructs positive fixed widths δ_i and integer steps T_i(m) for every sufficiently large prime m, satisfying
  T_i(m)/δ_i = [1+o(1)] m^(d−1)/(1−γ),
and for every d-subset of distinct labels there are at least (1−ε)m^d distinct starts Σ u_i T_i, u_i∈{0,...,m−1}, separated by strictly more than Σ δ_i (because of their common spacing factor P_J). The error and width slack can be independently tightened after the m-limit, and the same finite set of labels/steps works simultaneously for all tuples. This is precisely the arithmetic construction proved earlier using scaled low columns, interpolation CRT and the common torus orbit.

We use these steps and widths unchanged, substituting a different physical local guard cluster into each copy. No arbitrary equality of the unrestricted coefficient for a non-singleton kernel is assumed.

## 2. Replace one narrow guard by a q+1-site physical cluster

For each label i and each u=0,...,m−1, place the consecutive cluster of q+1 sites
  x_(u,j)=u T_i+j δ_i,   j=0,...,q.
For large m, T_i>q δ_i, so these clusters are strictly ordered. In each choose only the first available full-span moving-average guard, whose needed site indices are the first through q-th successor (all within that one cluster).

Write ŝ=Σ_(s∈S)w_s s. The actual endpoints of this guard are
  Σ_s w_s (u T_i+s δ_i) = u T_i+ŝ δ_i,
  Σ_s w_s (u T_i+(s+1)δ_i) = u T_i+(ŝ+1)δ_i.
Thus its physical width is exactly δ_i, and its start differs from the singleton narrow guard by a constant ŝδ_i independent of u. The weights' positivity and normalization, not the individual magnitudes, are enough. For any d-axis label tuple the sum of these constant shifts is the same for every chosen request, so the full actual sum-window separations from the arithmetic family remain unchanged. This is a literal moving-average interval identity, not a surrogate projection using incomplete support offsets.

## 3. Split every large intercluster gap into p pieces

The intercluster gap in label i has length T_i−qδ_i. Replace it by p consecutive equal positive gaps, inserting p−1 extra sites strictly between the last site of one cluster and the first site of the next. Every internal q+1-site cluster is untouched, so all its designated guard endpoints remain literally unchanged. The resulting site count is
  (q+1)m + (p−1)(m−1) = (p+q)m−p+1.
For fixed q,p and large m the split gap (T_i−qδ_i)/p is at least δ_i (because T_i/δ_i grows like m^(d−1), d≥2). Thus the minimum site gap stays δ_i and the maximum is at most T_i/p, giving the actual aspect bound
  A_i^phys ≤ T_i/(p δ_i)
             = [1+o(1)] m^(d−1)/[p(1−γ)].
Appending any leftover sites at gap δ_i after the last cluster to reach the common target k does not alter this bound or affect the chosen guards. This gap subdivision is the geometric mechanism: one arbitrarily long jump is physically replaced by several capped jumps with the same total displacement, while the narrow request is preserved.

## 4. Critical budget, common iid law and limits

Fix C>0,p≥1 and choose any positive real a strictly smaller than
  a_* = min{1/(p+q), (p C)^(1/(d−1))}.
Choose γ>0 small enough that a^(d−1)/[p(1−γ)]<C. For every sufficiently large target k choose a prime m in [ (a−s)k, a k] with fixed small 0<s<a; the classical Prime Number Theorem gives this fixed relative interval (all arithmetic-family constants are fixed first). The site count above is at most k, and the aspect is at most C k^(d−1) for every label once k is large, by the strict a margin and T_i/(pδ_i) estimate. Append the residual as in §3.

Use the finite common iid law uniform over the r arithmetic labels with these clustered/subdivided site motifs. The probability of d distinct labels is (r)_d/r^d. Every such tuple has at least (1−ε)m^d strictly disjoint **actual moving-average** sum guards because §2 only translated the existing real intervals by a fixed constant; §3 did not change them. Normalize and take k→∞:
  Γ^-_{d,S,w}(C) ≥ [(r)_d/r^d](1−ε)(a−s)^d.
Let r→∞, ε↓0, s↓0, then a↑a_* with the corresponding γ chosen before each k-limit. This establishes (1). No claimed simultaneous limit involves p,q or arithmetic label count while k is growing.

## 5. Exact slope and a uniform multi-parameter consequence

Write C_p=1/[p(p+q)^(d−1)]. These decrease to zero as p→∞, and the two branches of (1) agree at C_p in giving (p+q)^(-d). Therefore Γ^-(C_p)/C_p≥p/(p+q).

For arbitrary small C choose the integer p so that C_(p+1)≤C≤C_p. Monotonicity and (1) give
  Γ^-(C)/C ≥ (p+1+q)^(-d)/C_p
            = p(p+q)^(d−1)/(p+q+1)^d.
At fixed q this tends to one as C↓0,p→∞. The general upper Γ^+(C)≤C follows from exact widths and enclosing length (the stronger occupied-slice upper was also proved). Since Γ^-≤Γ^+, the displayed lower establishes both ratios in (2).

For the uniform sequence q=q_j, C=C_j with q C^(1/d)→0, take the corresponding p satisfying C_(p+1)≤C≤C_p. We show q/p→0. If p is bounded along a subsequence, then C≥1/[(p+1)(p+1+q)^(d−1)] implies q C^(1/d)≥q/[(p+1)^(1/d)(p+1+q)^((d−1)/d)], bounded away from zero for bounded q or divergent for unbounded q. This contradicts the hypothesis; hence p→∞. If q/p≥u>0 on a subsequence, the same inequality yields
  q C^(1/d) ≥ (q/(p+1)) /
                 [1+q/(p+1)]^((d−1)/d),
bounded below by a positive function of u for large p (the function x/(1+x)^((d−1)/d) is increasing for x≥0). Contradiction. Thus q/p→0. The displayed lower ratio then tends to one uniformly along the sequence, and the same upper gives the asserted uniform limiting slope. All arithmetic constants for each d,q,w are chosen before that kernel's k-limit; the theorem does not assert a joint finite-size rate.

This shows the exact leading response to a vanishing critical-aspect budget is universal across fixed locality kernels, even though coefficient topology at unrestricted aspect has severe boundary discontinuities. The overhead of the kernel's finite support becomes negligible compared to the number of physical subdivisions. Long-support perturbations with q comparable to or larger than C^(-1/d) can still be singular, fully consistent with the earlier maximal local oscillation and zero lower envelopes. No new exact finite-C expression is claimed.

## 6. Lossless arithmetic replication at a fixed local-law constant

For the supplemental statement choose finite r≥d, an arbitrarily small positive relative prime interval tolerance τ, and integer m large. By the classical Prime Number Theorem choose r distinct primes p_1,...,p_r in [m,(1+τ)m]. All r and τ parameters remain fixed in this limit. Let W=dD, where D is the largest diameter of the local law (every ordinary local sum-window lies in an open interval of total range at most W).

Define a step for each label i by
  T_i = [W/m^(r−d)] ∏_(j≠i)p_j.
For any d distinct labels J, the gcd of their unscaled integer products B_i=∏_(j≠i)p_j is exactly G_J=∏_(j∉J)p_j≥m^(r−d). The normalized coefficients are ∏_(j∈J\{i})p_j. If two different block tuples u,u′∈{0,...,m−1}^d have equal normalized center sum, then reducing modulo p_i for each selected label i in turn gives p_i | (u_i−u′_i), because every other normalized coefficient contains p_i and the i-th does not. As p_i≥m, all differences zero; thus all m^d integer center sums are distinct. Before normalization their spacing is at least G_J. After the displayed common real scaling it is at least W. This is the ordinary CRT isolation of every coordinate, now used at the appropriate local replication budget rather than claimed optimal for singleton saturation.

For each large motif choose one uniform label i and m independent local π-motifs, translated to starts uT_i for u=0,...,m−1, all with their original physical scales (local origins shifted only by translation). Every local block lies in [0,D] relative to origin. For large m the steps exceed D+δ, and their maximum is at most W(1+τ)^(r−1)m^(d−1). Append leftover sites at gap δ to reach the common target k. All actual local guards that depended only on a local block's own sites are literally unchanged, their endpoints shifted by the block origin due normalized weights. Every full local sum window for a Cartesian block tuple is contained in the open range of length W starting at its center (endpoints are open). Thus for distinct step labels all m^d block tuples' local ranges are pairwise disjoint, even when touching at an endpoint. The aggregate physical pack contains all their local optimal packs.

The individual aspect is at most W(1+τ)^(r−1)m^(d−1)/δ for large m. Take m=floor(b k/k_0) with any fixed b<min{1,(C/C_0)^(1/(d−1))}. Then choose τ small enough that C_0(1+τ)^(r−1)b^(d−1)<C. Appending to k sites is permitted, and the exact aspect cap Ck^(d−1) holds for all large k. Conditional on distinct labels (probability (r)_d/r^d), each specified local block tuple has exactly the original iid law π, since label choice is independent and no absolute scale change occurs. Linearity of expectation gives aggregate expected count m^d k_0^d g_π. Thus
  Γ^-(C)≥[(r)_d/r^d] b^d g_π.
Now let r→∞ and b approach its allowed upper (choosing τ at each fixed r,b before the k-limit). This proves (3) with the advertised C_0. No condition on g_π's optimality or on the sizes of individual support coefficients enters.

For d=2 the above exact constant coincides with the earlier elementary pairwise-coprime step theorem; in higher arity it eliminates the nonzero conflict penalty of the previously proved random-step lower at any chosen local-law budget. No efficiency claim about computing the local optimal packs is needed.

## 7. Controls

The native standard-library checker performs exact rational cluster substitutions for several support spans and positive weights (including very small coefficients), verifies each designated guard's actual endpoints and width after subdivision, verifies the complete site count and padding, checks aspect bounds and compares all resulting real sum intervals against their corresponding singleton starts. It also verifies the exact envelope identities and slope inequalities at finite rational C_p and intermediate ranges. The checker also constructs actual coprime-prime-product block centers, verifies exact distinct-label gcd spacing and local pack concatenation, and checks the padding aspect bound. These are exact transformation controls; the arithmetic family and limiting argument prove the all-k asymptotic result.
