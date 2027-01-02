# Proxy-chain compensation for nonloop endpoint transport: direct weighted plane-count theorem

## Result and scope

Use the previously proved weighted critical-arc transport and exact canonical pair-rectangle formula. The present theorem enlarges the all-loop structural class by allowing genuine nonloop arcs in every role. It provides sufficient geometric proxy-capacity conditions that ensure the full all-weight lower bound for a particular actual weighted stock,

    Vol D_Π(S) ≥ Σ_x w_0(x)w_1(x)w_2(x).

There is no a priori bound on its size. The condition is on weighted chain capacities and the constructed endpoint-rank assignment, not a guarantee for arbitrary stocks.

By cyclic relabeling, let role2=(d,a) be the proposed endpoint transport role, role1=(c,d) the partner role and role0=(a,c) the final chain role. For any positive role2 critical arc e=(D,A), let u be its in-root (d_u=D), v its out-root (a_v=A). Critical endpoint dominance gives a_u≤A, d_v≥D, hence c_u≥-D-A. We use the general output-ranked endpoint transport from the preceding theorem: each root x takes its weighted longest-ending role2 layer interval, and layer slots are labeled by critical arcs sorted by output score. For every fixed slot of e the assigned set G is a role2-antichain (F-chain), and every x∈G has

    a_x ≥ A,  d_x ≤ d_v.

One may replace this canonical assignment by ANY measurable piecewise-constant endpoint-antichain assignment with these guarantees and exactly w2(x) assigned slot mass per root.

Write c0=-D-A, and divide the assigned roots into early E={x∈G:d_x≤D} and late B={x∈G:d_x>D}. Every late root satisfies c_x=-a_x-d_x<c0. The original all-loop case has no late suffix.

Define the late-chain capacity K as the maximum w1 weight of any role1 chain in B. Define the actual proxy family

    P={z∈S: c_z≥c0, d_z≤D}.

For any t let J(t) be the maximum w1 weight of a role1 chain in {z∈P:d_z>t}, including J(-∞) as the full proxy capacity. For early x with c_x<c0, let K(x) be the maximum w1 weight of a role1 chain in B whose first c score is strictly greater than c_x (equivalently all its c scores are). All these are ordinary actual role1 chain capacities; P need not belong to the endpoint group.

**Adaptive proxy condition.** For each positive-mass role2 slot, require

    K ≤ J(-∞), and K(x) ≤ J(d_x) for every early x with c_x<c0.

If there is a role (after cyclic relabeling) whose endpoint assignment satisfies these conditions at every slot, the full weighted plane-count inequality holds. No conditions are imposed at slots with no late roots. Two stronger, easy-to-check sufficient variants are:

- **Uniform proxy:** K≤J(max{d_x: early x with c_x<c0}), using -∞ if the set is empty.
- **Single in-root proxy:** K≤w1(u), where u is the in-root of its arc. In the unit case this means the late suffix has no comparable role1 pair and thus is a role0 chain. A yet stronger assignment-independent unit sufficient test is that the whole opposite-order downset of out-root v, restricted to d>D, is a role0 chain for every positive nonloop arc of this role.

These variants imply the adaptive condition. In particular the uniform maximum early d is strictly less than D whenever relevant: if an early root with c<c0 had d=D it would be the unique in-root u, which has c_u≥c0, impossible. So u itself is eligible in every such proxy rectangle, yielding the single-in-root implication, including when its weight is zero.

## 1. Exact canonical partner eligibility, even for nonactive slots

For role1 arc f=(c_1,d_1) and fixed role2 arc e=(D,A), the pair is possible iff d_1≤D; its canonical role0 rectangle has

    a_0=max(A,-c_1-D),   c_out=min(c_1,-A-d_1).

This follows from shared cut box and the sum-zero plane, as established in the exact pair-rectangle theorem. Its contribution per unit pair mass is L0(a_0,c_out).

For arbitrary x with a_x≥A (not necessarily d_x≤D), put

    c'_x=max(c_x,-a_x-D),
    d'_x=min(D,-A-c_x)=min(D,-A-c'_x).

The second equality holds because if d_x≤D then c'_x=c_x; if d_x>D then both c_x<c0 and c'_x=-a_x-D≤c0, so each minimum equals D. The conditions for x to lie in this canonical rectangle are exactly

    c_1≥c'_x,   d_1≤d'_x.

Indeed a_0≤a_x requires a_x≥A and c_1≥-a_x-D, while c_out≥c_x requires c_1≥c_x and d_1≤-A-c_x, in addition to pair compatibility d_1≤D. Therefore, among arcs with d_1≤D, order all mass intervals by decreasing κ(f)=min(c_1,-A-d_1). Every root's eligible labels form an initial mass prefix of length

    L1(c'_x,d'_x),

because c'_x≤κ is the equivalent criterion and the critical rectangle identity sums the masses. This holds even for late x where e is not active at its own two scores.

## 2. Actual proxy-chain replacement supplies the needed prefix lengths

For each x∈G let H(x) be the maximum w1 weight of a role1 chain within G starting at x. We claim under the adaptive conditions that

    H(x) ≤ L1(c'_x,d'_x).

If x is late, any role1 chain starting at x stays late (its d increases). Thus H(x)≤K≤J(-∞). The proxy rectangle defining J(-∞) has c≥c0≥c'_x and d≤D=d'_x, so it is entirely eligible for L1(c'_x,d'_x).

If x is early, then c'_x=c_x and d'_x=min(D,-A-c_x). Consider a role1 chain starting at x inside G. If all members are early, each member y has c_y≥c_x, d_y≤D and a_y≥A, hence d_y=-a_y-c_y≤-A-c_x, so it is already eligible.

If the chain has a late member, it consists of an early prefix followed by a late suffix because d strictly increases along role1. Every late member has c<c0, so all early prefix c scores, including its last root p, are also strictly below c0. Thus d'_x=D and d_p<D (strict, since the in-root at score D has c≥c0). The actual late suffix has weight at most K(p) by its first c>c_p. By the adaptive assumption replace it with a maximizing actual proxy role1 chain of weight J(d_p)≥K(p), whose every c≥c0>c_p and every d>d_p, d≤D. The replacement concatenates strictly to the real early prefix and does not overlap it (strict d separation). If the late weight is zero the replacement can also be empty without harming the inequality. The resulting actual role1 chain is inside the required L1(c_x,D) and has no less weight than the original chain from G. This proves the claim for every early root and hence all G.

This proxy uses real roots and real chain concatenation, not a surrogate partner color. The in-root singleton is an especially simple valid proxy when its weight dominates the total late-chain capacity. Under unit weights that condition permits arbitrarily many late roots as long as they form a role0 chain.

## 3. Constructive integration (arbitrary real weights)

With the exact ordered role1 partner mass axis from Section 1, assign each x∈G the interval

    (H(x)-w1(x),H(x)].

It fits in its eligible prefix by Section 2. Distinct role1-comparable roots in G have disjoint intervals, because H(x)≥w1(x)+H(y) whenever x precedes y in role1. G itself is a role2-antichain; accordingly the roots in any joint slot (one role2 mass coordinate and one role1 partner mass coordinate) are comparable pairwise in role0, since distinct strict additive stage differences have exactly one same-sign adjacent pair of coordinate changes. They form an actual role0 chain inside that pair's canonical rectangle. Their total w0 weight is at most its exact L0 capacity.

For each root the total joint mass area is w2(x)w1(x). The constructions are piecewise constant on finitely many endpoint-slot intervals; hence finite Fubini applies with arbitrary nonnegative real weights. Integrate the L0 charge over all pairs of compatible arc mass slots. By the exact critical rainbow volume formula this proves Σ_x w0w1w2≤Vol D_Π. Neither the role2 endpoint assignment nor its partner allocation had to be own-cut-active in the presence of nonloops; the proxy proof is precisely what repairs its late-cut deficit.

The same result may be applied after reversing all chain directions and cyclic order by the real stage transformation (a,c,d)↦(-a,-d,-c) with corresponding role permutation (weights (w0,w1,w2)↦(w2,w1,w0)). Reversal maps increasing chains and shared cut compatibility to the reversed ones by negation, preserves the actual zero-sum cut plane, and only permutes degree-body coordinates, hence preserves the target volume and root products. This provides additional sufficient orientations beyond the three cyclic choices.

## 4. Genuine new range, not a universal coverage percentage

The independent replay builds actual strict integer-coordinate stocks and all weighted critical arcs, performs weighted endpoint layer allocation, checks each proposed proxy variant by actual chain maxima, and for every adaptively eligible role carries out the full nested partner slot allocation. It checks per-root received mass exactly w1*w2, every assigned joint slot's true role0 chain compatibility and exact charged root-product total, and independently verifies the actual plane volume is at least this total.

In one bank of 5,000 actual stocks, half unit and half general zero-allowed integer weights, 2,475 had at least one all-loop weighted role. The single-in-root proxy succeeded in at least one role in 4,197 banks, uniform proxy in 4,763, adaptive proxy in 4,831. There were 11,271 eligible rotations, 18,838 late-bearing slot groups and 455,331 actually constructed joint slots, with 304,985 unit root-slot assignments and exact total weighted charge 535,766. These counts establish substantial genuine extension of the *tested* structural class, not guarantees about a distribution of all actual stocks.

A separate all-unit sample at larger n already found many stocks with nonloops in all three roles yet satisfying the simple proxy condition. For example actual coordinate stock (a,b)

    (95893,83078),(49193,98104),(21662,70988),(85901,64594),
    (21049,83019),(5419,12291),(6987,96942),(63776,13504),
    (45442,13717),(44809,96680),(35285,10709),(52637,27635),
    (73406,19839),(54653,57642),(62191,78873)

has positive nonloop arcs in all three roles, but role1 used as the endpoint role satisfies the assignment-independent simple late-downset condition (with cyclic rotation of the notation). Thus this is not a disguised all-loop criterion.

## 5. Natural proxy and fixed-rank conditions are not universal

The adaptive proxy conditions themselves fail in all three cyclic orientations on some actual weighted stocks (the control includes a specific seven-root bank). More strongly, there are actual unit stocks where the **exact** needed nested capacities H(x)≤L1(c'_x,d'_x), with no proxy restriction at all, fail in all three fixed output-ranked endpoint assignments. One 15-root example in label order is

    (79240,33505),(18034,96813),(8687,37197),(9472,37875),
    (63684,31),(7316,21786),(50392,85375),(13832,43991),
    (35401,25146),(36841,58499),(67257,72989),(86204,9573),
    (20283,71681),(77480,77755),(56974,62684).

The (zero-based endpoint slot,root label,required H,available L) failing rows for the respective endpoint roles 0,1,2 are (3,1,2,1), (1,8,3,2), (1,6,2,1). Thus even the exact fixed-endpoint-rank local partner criterion is a genuine restriction.

Even allowing the global reversal described in Section 3 as well as cyclic rotations does not make these particular rank assignments universally sufficient. An actual 22-root counterexample to all six fixed-rank conditions has coordinates

    (21322,96844),(46682,60154),(91959,25777),(34143,87526),
    (38161,42834),(43743,99284),(6474,21425),(57829,37976),
    (60823,88503),(89500,63145),(29397,65152),(72113,45303),
    (98233,25334),(86102,35668),(29698,11526),(76139,25933),
    (37170,13982),(41507,69103),(4941,23502),(74762,46543),
    (38121,80764),(9346,2709).

Its exact failures for original cyclic endpoint roles are (2,3,4,3), (2,16,2,1), (5,19,3,2); after reversal they are (4,1,2,1),(4,8,3,1) in role0, (3,12,4,3) in role1, and (1,7,3,2),(3,21,3,2) in role2. The attached extra negative-control checker reconstructs these role-layer groups from the integer coordinates and verifies the exact chain capacities.

These are not counterexamples to the direct plane-count conjecture. They refute simple universal claims about these six fixed assignments, and leave genuine multi-slot exchanges, mixed primary roles or other nonlocal charge methods as the necessary general extension.