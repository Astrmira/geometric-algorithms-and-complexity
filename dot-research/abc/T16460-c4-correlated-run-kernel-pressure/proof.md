# Correlated adjacent-run arithmetic lower and a periodic homogenization conjecture for locality kernels

## 1. Main theorem

Let S be any fixed finite positive moving-average locality support with min S=0, positive normalized real weights, original site gap aspect C k^(d−1), and true open guard sums in d≥2 iid axes as before. A *periodic equal-run pattern* consists of:
- an integer period h≥2;
- p≥1 chosen run start residues A_0⊂Z_h, including 0;
- an integer run length ℓ≥1, with the ℓ-consecutive chosen guard index ranges from these starts disjoint cyclically;
- required narrow gap residues B=(A_0+[0,ℓ−1]+S) mod h, with n=|B|;
- a free-gap condition: in every cyclic interval from one chosen run start up to but excluding the next chosen run start there is at least one residue outside B.

Then the physical inferior iid capacity satisfies
  Γ^-_(d,S,w)(C) ≥ sup_(ν on [0,p/h])
                    E min(ℓ ∏ Q_i, C(1−(n/p) min Q_i)).     (1)
Here Q_i is a *run-start density*, not the total selected guard density (the latter is ℓ Q_i). The realizing laws are moderately spread on their original minimum-gap scales. The construction uses all ℓ adjacent guards inside each run but **does not** try to make them independently adjustable or pack their full Cartesian product: their d-fold full-window pack has ℓ correlated diagonal choices. This is the essential distinction from the previous multi-residue narrow patterns.

Consequently every such pattern gives the following small-C bound for the unrestricted inferior envelope:
  limsup_(C↓0) [C−Γ^-_(d,S,w)(C)]/C^(1+1/d)
       ≤ n/(p ℓ^(1/d)).                           (2)
In particular, choosing one finite run isolated per period gives the universal explicit upper bound on the second-order deficit
  inf_(ℓ≥1) |S+[0,ℓ−1]| / ℓ^(1/d).               (3)
This improves the previous tap-span or occupied-residue lower in many dense supports. For contiguous positive support of length q,
  limsup deficit coefficient ≤ min_(ℓ∈Z≥1) (q+ℓ−1)/ℓ^(1/d).
For fixed d and q→∞ its right side is asymptotic to
  [d/(d−1)^((d−1)/d)] (q−1)^((d−1)/d),            (4)
rather than q. No sharpness for general gcd-one kernels is claimed.

The last section puts forward a natural arithmetic homogenization conjecture, clearly separate from the lower theorems.

## 2. Actual local run geometry

Within a base original-gap period of length h set every residue in B to narrow gap δ>0, and every other residue to broad gap G≫δ. For each chosen run start index i (residue in A_0), all guard indices i,i+1,...,i+ℓ−1 have every tapped gap in B, so their actual widths are exactly δ. Since these are consecutive averaged-stock guard intervals, their actual starts are
  Y_i, Y_i+δ, ..., Y_i+(ℓ−1)δ
and their union has total length ℓδ. This equality follows directly from the moving-average endpoint identity; it is true even if the taps are far apart and unrequired original gaps between them are broad. No equal original spacing of the entire run's support interval is necessary.

Take a finite group of m0 whole periods of chosen run starts and enough full tail periods to contain every tap of the final run. For definiteness let u=floor((max S+ℓ−1)/h)+1 and take m0+u+1 full original gap periods; this certainly includes all indices because every last run start residue is <h. The group has
  s_group=p m0 designated runs,
  N_group=n(m0+u+1) original narrow gaps,
  P_group=(h−n)(m0+u+1) original broad gaps.
Its narrow overhead per run tends to n/p as m0→∞, with run-start density capacity approaching p/h when allowing one additional outside broad gap.

Enumerate only the chosen *run starts* increasingly as i_0,...,i_(s_group−1). Between each consecutive pair choose one adjustable free original gap index t_j in [i_j,i_(j+1)−1] (as allowed by the free-gap condition), distinct for different j. The true adjacent run-start differences are
  Y_(i_(j+1))−Y_(i_j)
    =Σ_(r=i_j)^(i_(j+1)−1) Σ_s w_s a_(r+s).
Its coefficient of the free variable a_(t_j) is at least w_0>0, from the r=t_j,s=0 contribution. Every earlier free variable t_l<i_j with l<j cannot appear because the support offsets are nonnegative. Hence the map from the chosen s_group−1 adjustable broad gaps to the consecutive run-start differences is upper triangular with nonzero diagonal. Any bounded real perturbations of all chosen run starts can be realized by bounded changes in these broad gaps and a common group-origin shift for the first start. The inverse and its bound are fixed for a given finite group and weights. All adjusted gaps are outside every selected guard's tap support, so none of its exact width-δ intervals changes width. Each actual run remains the ℓ consecutive intervals above, translated to its prescribed target start.

Thus we have exactly the same real controllability as in the independently adjustable single-guard case, but only one control per run, not one per each of its ℓ guards. This works for arbitrary real positive weights; the target starts may be integer CRT residues even though the origin and changed site gaps themselves are real.

## 3. Correlated local d-fold pack of ℓ intervals

For one choice of a run from each axis, let their prescribed true starts be Y_i and their actual narrow guard widths δ_i (positive, can differ greatly across axes). Choose only same-index diagonal combinations j=0,...,ℓ−1 inside these run tuples. The full open sums are exactly
  (Σ Y_i+j Σδ_i, ΣY_i+(j+1)Σδ_i).
They are ℓ pairwise disjoint open intervals in a total range of length ℓΣδ_i, including touching consecutive endpoints. No assumption of mutual independence of local coordinate choices is used; the common local index is the correlation that creates the multiplicity.

This supplies a fixed multiplicity ℓ for *every* run tuple, including different label widths. To separate distinct run tuples in the global arithmetic code it suffices to require common spacing P_J>ℓΣ_(i∈J)δ_i, which is a factor ℓ greater than in the single-guard construction. We account for that exactly in the aspect modulus selection next.

## 4. Arithmetic block realization with run-count resource budget

Fix finitely many labels with requested run densities v_i in (0,p/h), sorted nonincreasing as before. Choose the finite group repeat count m0 large enough that all those densities lie below
  cap_(m0)=p m0/[h(m0+u+1)+1].
Fix a large total original gap count L per block. In label i choose g_i groups with s_i=g_i p m0≈v_i L designated runs. Let
  N_i=g_i n(m0+u+1)   original narrow gaps,
  P_i=L−N_i         original broad gaps.
Distribute the broad gaps not internal to those groups among them as positive external counts (the strict cap ensures at least one per group). Let β_(m0)=n(m0+u+1)/(p m0)→n/p, so P_i/L→1−β_(m0) v_i along approximation stages.

For every distinct-label d-tuple J with largest label k choose its reserved prime B_J in the interval
  [(1−2ζ) C P_k L^(d−1)/ℓ, (1−ζ) C P_k L^(d−1)/ℓ],
with a fixed small ζ>0, all pairwise distinct and avoiding the finitely many exceptional primes. This is possible for large L by the same prime number theorem and finite-reservation argument in the previous tuple-reserved code. Use its interpolation lemma to obtain hierarchical c_i, common spacing factors P_J^space=P'_J/B_J, phase moduli coprime to reserved primes, and integer block steps T_i~c_i m^(d−1) for every sufficiently large admissible block prime m, with at least (1−η)m^d distinct ordinary block sums. Here η>0 is arbitrarily small at the fixed approximation stage. We distinguish P_J^space (spacing) from P_i (count of actual broad gaps). These exact code hypotheses are unchanged; only the target magnitude for B_J is divided by ℓ.

Let B_i^max be the largest B_J over tuples ending at i (appropriate analogous scale for initial labels never largest). Choose fixed γ<ζ and narrow widths
  δ_i=(1−γ)c_i/(ℓ B_i^max).
By the same strong finite hierarchy of c_i as before, all tuples J satisfy
  ℓ Σ_(i∈J) δ_i < P_J^space.
This follows because for largest label k its own ℓ δ_k≤(1−γ)c_k/B_J, all earlier contributions are arbitrarily small in relative terms, and P'_J≈c_k. The residual interpolation lemma allows precisely those arbitrary finite hierarchy constraints.

Use mixed-radix phase (now run) residues with digit ranges s_i separately for each tuple J modulo its reserved prime B_J. These have exactly min(∏_(i∈J) s_i,B_J) mutually distinct retained residue sums. Their CRT prescriptions for an individual run start, combined with common spacing divisibility A_i^phase, specify a fixed integer residue class (because all reserved primes are independent and coprime to phase spacing moduli).

Choose the base broad gap G_i=(T_i−N_iδ_i)/P_i→∞. Initially place each group of original gaps as in §2, all broad gaps G_i, and the allocated outside broad subdivisions also G_i, giving exact original length T_i per block. Choose integer CRT targets for every true run start within a fixed distance of its base averaged start. Apply the triangular inverse §2 within each group and shift its origin; adjust its external equal broad subdivisions to bridge the bounded origin/endpoint changes, including the last group's wrap to the next periodic block. All actual broad gaps remain G_i+O(1)>δ_i for large m; all original narrow gaps stay δ_i; all ℓ-guard runs have their exact target starts and adjacent width-δ_i internal intervals. The periodic pattern has exactly L original gaps per block and length T_i.

Concatenate m blocks, append minimum-gap sites to reach common k, choose m prime in a fixed padded relative interval of (k−1)/L. The individual original gap ratio is
  [T_i/P_i+O(1)]/δ_i
    = [1+o(1)] ℓ B_i^max m^(d−1)/[P_i(1−γ)]
    ≤ [(1−ζ)/(1−γ) C+o(1)] k^(d−1)<C k^(d−1).
Thus the factor ℓ needed for correlated run range has been paid exactly via the reserved modulus budget, not ignored. All selected guards depend only on their designated groups and are unchanged by site padding.

## 5. Aggregate packing and limiting coefficient

For a distinct-label tuple J, retain the min(∏ s_i,B_J) phase run tuples with distinct mixed-radix residues, and the (1−η)m^d distinct ordinary block tuples. Equal full run-start sums imply equal retained phases by reduction modulo B_J, then identical block tuples. All runs' full start sums are multiples of the common P_J^space by their CRT congruences, hence distinct ones at distance at least P_J^space. Within each run tuple use the ℓ correlated diagonal intervals of §3, lying in a total range of width ℓΣδ_i<P_J^space. All these intervals across all retained run tuples are truly pairwise disjoint.

Therefore the physical pack has at least
  ℓ(1−η)m^d min(∏ s_i,B_J)
windows. Normalize by k^d, take the fixed-data k-limit, and then let L grow, padding/residue errors tend to zero, and m0 grow. As s_i/L→v_i and P_i/L→1−(n/p)v_i, largest label has min v, this yields tuple coefficient
  min(ℓ∏v_i,C(1−(n/p) min v_i)).
Uniform common iid labeling with arbitrarily many labels makes repeated-label probability vanish, and finite uniform density multisets approximate any ν on [0,p/h], allowing boundary densities by limit from interior. At each fixed stage original minima δ_i are fixed independent of k, so slow diagonal gives the moderate-spread claim. This proves (1).

For C↓0 choose the homogeneous v solving
  ℓ v^d=C(1−(n/p)v),
which lies below p/h for sufficiently small C. Then v~(C/ℓ)^(1/d), and (1) attains
  ℓ v^d=C−[n/(pℓ^(1/d))](1+o(1)) C^(1+1/d).
This establishes (2).

## 6. Single-run and contiguous-support consequences

For any S and ℓ choose a period h=q_span+ℓ with one run start A_0={0}. Its required narrow set is exactly S+[0,ℓ−1] without wrap, and h−1 is a free residue (max of required set is q_span+ℓ−2). The free-interval condition is automatic. Thus n=|S+[0,ℓ−1]| and p=1, giving (3).

For contiguous S={0,...,q−1}, n=q+ℓ−1. The positive-real function (q+ℓ−1)/ℓ^(1/d) has derivative proportional to (d−1)ℓ−(q−1), so its continuous minimum for ℓ≥1 is at max(1,(q−1)/(d−1)). Taking the nearest appropriate positive integer gives the stated large-q asymptotic (4) for fixed d. This is a rigorous lower on capacity, i.e. upper on its second-order deficit coefficient; the previous gcd-one lower on deficit is independent. For q small this construction may reduce to ℓ=1 and provide no additional improvement.

## 7. An explicit conjectural homogenization principle (not proved)

Define the arithmetical run-pattern index
  R_d(S)=inf_{h,A_0,ℓ satisfying §1}
           |(A_0+[0,ℓ−1]+S) mod h| / [|A_0| ℓ^(1/d)].
It depends only on the finite positive support, not on the actual magnitudes of its positive weights. The theorems prove that every such pattern is physically realizable at the corresponding small-C deficit budget, so limsup deficit coefficient ≤R_d(S).

**Periodic support-only homogenization conjecture.** For every fixed finite positive support S, every set of positive normalized weights on that support, and every fixed d≥2, the unrestricted common iid small-C correction has a genuine limit coefficient and
  (C−Γ^±_(d,S,w)(C))/C^(1+1/d) → R_d(S).
This would assert a surprisingly strong universality: neither irrational or highly unequal positive weights, nor adversarial aperiodic site patterns, nor extreme scale hierarchies, nor varied-size local correlated blocks would improve on finite periodic equal-run resource patterns. It reduces a physical random multi-axis geometry to a discrete additive support optimization plus a local pack-size exponent.

This is deliberately a strong conjecture, not a consequence of the lower. Credible countermechanisms include unequal run lengths in the same motif interacting across dominant scales, local correlated guard packs not representable by equal runs, or nonperiodic tap-sharing patterns with a better resource-to-width ratio. The proved gcd dichotomy is consistent with it but does not prove it: for a gcd-one support the earlier Bézout bound gives a strict >1 lower, not the generally stronger lower R_d(S). For nontrivial common residue modulus R_d(S)=1 (single-residue construction and already exact physical correction), so the conjecture holds there. The difficult content concerns arbitrary gcd-one supports and possible new homogenization tools; no evidence threshold is assumed.

## 8. Independent exact controls

The checker validates real width-δ consecutive guard runs on rational holey and contiguous supports, the free-interval triangular start correction and original site gap counts, correlated local diagonal full sums on unequal widths, and the expanded phase/spacing modulus accounting on actual small physical CRT block banks. The analytic argument covers arbitrary real positive weights and the full asymptotic code.
