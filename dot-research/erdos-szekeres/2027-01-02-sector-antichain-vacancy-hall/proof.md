# Antichain duplicate closure, capacitated upward matching, and a new directed Hall conjecture

Assume GP d1 sector with extra whole ordinary cap≤b+1, directional cups a,b≥2 and convex size≤K=a+b. Full outgoing B ideals occupy the lattice L of all ideals of [a]×[b], size F=binom(a+b,a). Use the exact local and global debt theorems in sector-global-outer-vacancy-tax.

Let M be the set of missing types. For each duplicated small ideal D (multiplicity r_D≥2), define N(D) as the set of missing slots on its own-inner canonical cap and cup spines, counting the absent own outer only once if present as a hole. All elements of N(D) strictly contain D. The only source-spine intermediate types have full width a, height<b, and the only sink-spine intermediate types have full height b, width<a; these are disjoint, and the common start is outer. The exact local debt proved earlier gives
    e_D := r_D−1 ≤ |N(D)|.
This holds for arbitrary source/sink/mixed class endpoints.

## 1. Chain structure of vacancy incidence

For a fixed nonouter source slot M=(a,m_2,...,m_q,0), q=b−1, the set of every small D whose own-inner cap spine has this slot is a total chain under inclusion. This includes all combinatorially incident D, not merely the unavoidable plateau candidates of the single-hole reduction.

Indeed occurrence at index j fixes d_i=m_(i+1)−1 for i<j, d_i=m_i for i>j, and varies d_j over m_(j+1)≤d_j≤m_j−1. For fixed j these are totally ordered. If j<k are two possible indices, compare their endpoint types D^(j),D^(k). They agree before row j. At row j, D^(j)_j≥m_(j+1), while D^(k)_j=m_(j+1)−1. For j<i<k, D^(j)_i=m_i≥m_(i+1)>m_(i+1)−1=D^(k)_i. At row k, the former has m_k, the latter at most m_k−1. After row k they agree again. Hence D^(j) strictly contains D^(k). The j1 and jq endpoint conventions are included. By transposition every nonouter sink slot has the same property. Any outer slot is incident to just its unique small inner D. This type-chain relation is the earlier C5 shared-slot word-chain phenomenon in row notation; the new consequences below use the all-mixed and absent-outer debt theorem.

## 2. Sharp antichain closure and exact restricted Hall inequality

Suppose the set of duplicated outgoing types is an antichain in L. Then N(D) are pairwise disjoint: any shared missing slot would make the two incident D comparable by Section 1 (or equal for an outer slot). For each such D assign its e_D extra copies to any e_D distinct members of N(D), possible by local debt. Assign one representative of each occupied type to that type itself. Different N(D) are disjoint, missing and consist of supersets of D, so all assignments are distinct. This proves:

**Theorem A.** If the actual duplicated type set is an antichain, n≤F, and more strongly every actual label has an injective augmentation to an ideal containing its exact outgoing B ideal.

The same proof works inside any upset U of L (a family closed upward under inclusion) whose actual duplicated types form an antichain, because every hole in N(D) for D∈U remains in U. Thus the number of actual labels with exact outgoing type in U is at most |U| in that case.

## 3. Chain-height-dependent deficit bound and capacitated augmentation

More generally, let h be the largest cardinality of a chain of distinct duplicated types (h=0 if no duplicates). Each missing source slot is incident to at most min(a,h) duplicated types: Section 1 gives a chain, and its total incidence count is exactly a by the preceding theorem. Each missing sink slot is incident to at most min(b,h) duplicated types, and each outer slot at most one. Choose e_D distinct holes from N(D) independently for every D (always possible). The resulting use count of each missing source slot is at most min(a,h), and of each missing sink at most min(b,h). Thus there is a genuine upward assignment into a multiset of types, with unit capacity at occupied and outer missing types and respective capacities min(a,h),min(b,h) at nonouter source/sink missing types; small holes need not be used at all.

Equivalently for h≥1 the exact count bound is
    n−F ≤ (min(a,h)−1)δ_S + (min(b,h)−1)δ_V − δ_0.
The h=0 case is trivial since there are no extra copies. The outer-deficit tax remains zero. Restricting the same proof to any upset U gives the identical inequality with the missing-type counts and duplicate-chain height measured *inside U*, and n,F replaced by the number of labels with type in U and |U|. This is stronger than the whole-lattice deficit estimate and makes explicit when the bound is sharp.

For an additional structural reduction when every duplicated class has size two and the poset height of duplicate types is at most two, form the canonical vacancy graph: vertices are duplicated D, every missing slot incident to two such types is an edge between those vertices (multiple slots can give parallel edges), every slot incident to just one is a private option at that vertex, and other holes are irrelevant. An injective allocation of one hole per duplicate through these canonical options exists exactly when every connected component of the shared-edge graph either has a private option or contains a cycle (parallel edges count as a two-edge cycle). Necessity: a tree component with no private options has edge count vertices−1. Sufficiency: if there is a private option, assign it to a root and assign to every other vertex its own parent edge in a spanning tree; if there is a cycle, assign successive cycle edges to distinct cycle vertices and extend by a rooted forest to cover all remaining vertices. This graph criterion completely describes the canonical allocation feasibility in that scoped case. It does not assert that every physical component satisfies it; e.g. the prior one-hole two-comparable-type residual is exactly a two-vertex tree with no private option.

## 4. Directed augmentation conjecture (open)

The following strictly stronger natural statement survives the proved special cases but is not established:

**Conjecture UA.** Every actual GP d1 extra-cap sector stock admits an injection p↦T_p from its labels into the full rank-ideal lattice with O_p⊆T_p pointwise.

This is not merely another wording of n≤F: it is a monotone physical-label augmentation, and equivalently requires simultaneous occupancy inequalities
    Σ_(D∈U) m_D ≤ |U|
for **every upset U** in L. Indeed for the bipartite graph with a label adjacent to all supersets of its exact type, Hall's condition is equivalent to these inequalities: the neighbor union of any label subset is an upset, and conversely all labels whose types lie in an upset have their neighbor sets contained in it. The forward direction also follows directly by restricting an injection. The conjecture implies the desired cardinality bound by U=L. Theorem A verifies it for all antichain duplicated stocks; when only outer and/or small types are absent, it holds by the simpler own-inner outer assignment from the previous zero-tax theorem (r_D−1≤1 and only when that D's outer is absent).

Any inclusion-minimal violated upset U, if one exists, is generated by duplicated minimal types: removing a minimal D yields another upset, so if m_D≤1, deletion cannot repair the positive Hall deficit, contrary to minimality. Thus every minimal generator has m_D≥2, and the antichain theorem shows there must also be comparable duplicated labels inside U. This provides a sharper geometric obstruction to seek than an arbitrary overage. The abstract vacancy bank from the earlier packets is not a physical counterexample and shows why independent local debt is insufficient.

In the exact reference bank of 992 actual extra-cap GP stocks all directed upward matchings exist. The downward analogue is false already on the actual four-point stock x=0,...,3, y=(24545,16682,75392,37474), with a=b=2. It has two empty outgoing ideals, so no assignment of distinct subideals can accommodate them. The direction towards larger capacity labels is essential. Finite positive controls are evidence only and no conjecture proof is claimed.

The native verifier independently checks source/sink incidence chains and exact incidence counts, actual capacitated upward assignments, antichain unit allocations, and full upward/downward matching diagnostics on the reference bank. It does not enlarge the prior random bank or infer truth from the diagnostic pass.
