# Quadratic all-scale net energy for weighted whole-child hierarchies

This is a genuine all-threshold structural energy theorem for a precisely defined range-space model. It rules out proving a free 3D all-scale full-log result by using only bounded-width whole-child local banks in a hierarchy, even with extreme mass imbalance. The theorem itself is combinatorial and geometric-realization independent. It applies to supplied actual ball families when they have the stated trace structure, but does NOT assert that every ordinary 3D ball on a hierarchically placed stock has this structure. Arbitrary balls can combine partial child subtrees across levels; those remain outside scope.

## 1. Model and exact statements

Let a finite rooted tree have N leaves as the distinct original selectable labels. Write n_v for the number of descendant leaves of a node v, including itself if a leaf. Thus n_root=N, n_leaf=1, and every internal node has n_v equal to the sum of the child masses. The branching can vary arbitrarily, including unary nodes and strongly unequal child masses.

At each internal node v fix a set system on its child labels, with VC dimension at most a fixed d_0. Each member selects at most D_v children, where D_v≥1 can depend on v. The corresponding original range is the union of ALL descendant leaves of those selected children. The full bank F is the union of these local whole-child ranges over every v. There is no assumed geometric ordering, equal child mass, equal depth, balance or consistent local range choice. Arbitrary additional individual subtrees can be allowed for free because a minimal-heavy sentinel used below hits them.

For each integer threshold 1≤k≤N, let τ_k be the minimum hitting subset of original leaves for ranges in this same F of size at least k. Enumerate ONLY dyadic thresholds k_j=2^j, j=0,…,floor(log_2 N), and R_j=N/k_j. The theorem is the exact normalized squared-excess bound (no multiplicative factor of k_j in the sum):
              Σ_j (τ_{k_j}/R_j − 1)_+²
                 ≤ C_{d_0} (1/N) Σ_(internal v) n_v D_v².     (1)
If in addition D_v ≤ A ln(2+n_v) for an absolute fixed A, then the stronger universal bound is
              Σ_j (τ_{k_j}/R_j − 1)_+²
                 ≤ C_{d_0,A} [ln(2+N)]².                     (2)
One may take the minimum of the two bounds when both available. The baseline 1 is explicit. The coefficient on the right is absolute once the indicated fixed model constants are chosen, independent of tree shape.

If cumulative local width-squared budgets on every root-to-leaf path are ≤B, (1) yields energy O(B); more generally its right side is exactly the average of those width-squared budgets over uniformly random original leaves. This is a rigorous conditional energy analogy to an additive local precision cost, not proof that actual coordinate precision of arbitrary balls supplies that path budget.

The consequence of (2) is especially direct: within any polynomial R-window, at most O(1) dyadic scales can have τ_k≥c R_k ln R_k for a fixed c>0. If this whole-child model were used to furnish lower witnesses at Θ(ln N) scales on one stock, the resulting energy would be Ω((ln N)^3), contradiction. It allows arbitrary unequal-child recursive composition, not just regular trees. It thus excludes many natural hierarchical constructions as the sole mechanism for an all-scale C1 success, while leaving unrestricted physical balls completely open.

## 2. Minimal-heavy sentinels and the globally disjoint active frontier

Fix one threshold k. Let a minimal heavy node be one with n_v≥k and all its children of mass <k (leaves included for k=1). They are disjoint as leaf subtrees, so there are at most R=N/k. Choose one arbitrary original leaf from each. This sentinel set of size ≤R hits every subtree of mass ≥k because such a subtree contains at least one minimal heavy descendant.

Consequently any still missed k-heavy local range at a node v has n_v≥k and selects ONLY children of mass <k. Define its active frontier children by
                   n_c<k,       n_c≥k/(2D_v),     c child of v.
Every such missed range, which uses at most D_v children, retains ≥k/2 original leaf mass among the active children: all discarded small children together have mass <D_v·k/(2D_v)=k/2.

Across ALL heavy nodes v, their active children form pairwise disjoint original subtrees. Indeed each is a maximal child subtree with mass <k but parent mass ≥k; if one were an ancestor of another active child, the other's parent would also have mass <k. Thus at each fixed k the cumulative masses of the active children across every level are ≤N. This is crucial; simply summing simultaneous contributions at all parent levels would be wrong.

## 3. A weighted VC net charges selected children only once

Let A_v(k) be these active child labels at node v and M_v their total descendant mass. If M_v<k/2 nothing to hit there. Otherwise replicate each active child c into n_c formal identical labels for the local VC range system (this is just a weighted counting device, and does not increase VC dimension). Standard bounded-VC random epsilon-net sampling on this M_v-element multiset, at relative threshold k/(2M_v), has success probability at least 1/2 with independent probability
                p = min{1,C_{d_0}[1+ln(2+M_v/k)]/k}
per clone for sufficiently large C_{d_0}. This follows also by conditioning on the Bernoulli sample size and using the standard uniform high-probability ε-net estimate. For p=1 it is immediate.

The expected number of DISTINCT child source labels in the sample is
          Σ_{c∈A_v} [1−(1−p)^{n_c}] ≤ Σ_c min(1,p n_c).
Conditional on successful weighted net sampling this expectation is at most twice its unconditional value. Hence there exists a successful set of child labels of at most twice that last sum. Choose one original descendant leaf from each selected child. Any original remaining local range of mass ≥k hits this leaf set because its active restricted child range had mass≥k/2. Repeated formal clones were only a way of choosing a weighted child distribution; the output remains a genuine strong net of original leaves.

Using M_v≤n_v and summing over all active parents, the normalized cost beyond the ≤R sentinel satisfies
  (τ_k/R−1)_+ ≤ C_{d_0} Σ_{active children c at k} (n_c/N)
                    min{k/n_c,1+ln(2+n_parent(c)/k)}.          (3)
This individual weighted min is essential for unequal masses; taking a min only after summing would lose the following energy estimate.

At any fixed k the weights n_c/N on the active frontier sum to at most one, by §2. Weighted Cauchy/Jensen on (3) gives
  (τ_k/R−1)_+² ≤ C_{d_0} Σ_{active c at k} (n_c/N)
                    min{k/n_c,1+ln(2+n_parent(c)/k)}².         (4)

## 4. Sum the actual dyadic crossing charges

For a fixed child c and parent v, it is active only at dyadic k with n_c<k≤n_v and k≤2D_v n_c. Thus in the sum over dyadic k its squared factor in (4) is bounded by
               Σ_{1<k/n_c≤2D_v} (k/n_c)² = O(D_v²),
by the geometric series (the dyadic values of k/n_c differ by factors of two). This proves (1) after summing child mass weights over the parent. Equivalently
   (1/N)Σ_v n_v D_v²=(1/N)Σ_leaf ℓ Σ_{v ancestor of ℓ} D_v²
by exchanging finite sums.

For the stronger (2), write x=ln(2+n_v) and u=ln(n_v/n_c). For u≥1, throughout this child crossing window,
   1+ln(2+n_v/k) ≤ C(1+u) ≤ C' u,
and the active dyadic variable t=k/n_c satisfies 1<t≤min{2D_v,e^u}. Split at t=u. The sum of squared min factors for t≤u is O(u²). For t>u each factor is O(u²), and there are at most O(1+ln(2+D_v/u)) such dyadic values. Since D_v≤A x and 1≤u≤x, the total for this child is
      O_A(u²[1+ln(2+x/u)]) = O_A(xu).
Moreover ln(2+n_v)−ln(2+n_c)≥(1/3)ln(n_v/n_c)=u/3, integrating d ln(2+n)/d ln n ≥1/3 for n≥1. Therefore
      xu ≤3[(ln(2+n_v))²−(ln(2+n_c))²].                      (5)

For u<1 simply bound each active factor by (n_v/n_c)²≤e². The total weighted crossing count for all edges at all dyadic k is at most floor(log_2 N): for each individual leaf and each dyadic k>1 there is exactly one parent-child edge on its ancestral path with n_child<k≤n_parent, independently of arbitrary imbalance/unary repetitions. Average this count over the leaves. This handles even comb chains with thousands of near-equal adjacent masses without incorrectly charging them thousands of entropy costs.

Multiply (5) by n_c/N and sum over all child edges. Its upper right side telescopes EXACTLY as
       Σ_(c child v) (n_c/N) [(ln(2+n_v))²−(ln(2+n_c))²]
                  = (ln(2+N))²−(ln 3)²,
since a parent's child masses sum to its own mass. Adding the small-u O(ln N) dyadic crossing term and using (4) gives (2).

This potential is the actual logarithm of leaf mass, not an edge-count estimate or a heuristic balance assumption. It explains the quadratic energy through disjoint threshold frontiers and unequal branching entropy.

## 5. Scope and bounded unions

For any bounded S, if a supplied family of actual physical traces is contained in unions of at most S original local whole-child *ranges* from this same model and those sets are themselves subsets of the actual trace (i.e. exact union, not arbitrary outside-adding proxies), hitting all local ranges at threshold k/S suffices for every such k-heavy trace. Dyadic rounding to 2^(floor(log_2(k/S))) costs at most 2S in normalized factor; the energy statement remains O_S of (1)/(2) with baseline changed by that constant. No consequence holds merely from a query being covered by large supersets not necessarily inside it.

Actual ordinary balls on separated physical cluster trees may produce a complicated union of partial child pieces along many levels. The theorem above addresses the genuine local whole-child query banks often used in recursive lower constructions. It does not reduce all actual balls to them, does not restrict the general prescribed dyadic table, and does not settle unrestricted C1–C3. A geometry-specific proof that true near-contact/conflict atoms admit such a disjoint or bounded-union representation would be a separate advance.

## 6. Independent checks

check.js generates five actual leaf hierarchies of sizes 80,127,140,170,199 (long combs, balanced, multiple medium children plus many singleton side pieces, and random variable arities), 514 internal nodes. Local test banks are all intervals of child order of lengths ≤D (fixed VC). Across 38 dyadic thresholds and 12,322 actual local range checks, it verifies 3,356 heavy ranges hit by the minimal-heavy sentinel and 1,049 remaining heavy ranges retaining at least half mass on their actual active frontier labels. All frontier child labels are pairwise disjoint at each threshold. It checks 38 exact rational weighted Jensen inequalities, all five exact total leaf-path dyadic crossing identities, 1,225 exact support-square summation bounds and all five exact averaged-path support budget identities. It also tests the logarithmic potential telescope numerically in each bank; that analytic identity is proved algebraically above, not inferred from floating evaluations. The controls certify the structural charging interface, not an empirical search for an optimal weighted VC net.
