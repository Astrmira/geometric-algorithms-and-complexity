# Exact threshold decomposition of the inflated three-role capacity for arbitrary actual tropical stocks

**Status: proved exact structural formula and polynomial-time computation for all genuine pair-generic tropical three-class stocks, without any hierarchy/decomposability hypothesis.** This is not yet the global cardinality bound N≤binom(G0,3); that bound is still conjectural outside the previously proved binary/ternary hierarchy. The obvious injection by evaluating thresholds at each root is rigorously false even for two roots.

## 1. Inflated role graph and all exact pair relations

Let a pair-generic tropical stock be normalized to z=(a,b,0) and put c=a−b. The class of y at x is the unique maximum coordinate of z(y)−z(x); the reciprocal class is its unique minimum. The exact physical realization as actual ordinary GP triangular-hull three-copoint stocks is the earlier exponential-barycentric theorem.

For each root x introduce three abstract role vertices (x,r), r=0,1,2. These are copies representing the choice of an unblocked class; they are not extra physical points. Declare roles at the same root pairwise adjacent, and at two different roots x,y declare (x,r),(y,s) adjacent iff r differs from class_x(y) and s differs from class_y(x). Then a clique selects a set of roots and some of their available (unblocked) classes, and conversely any simultaneous selection of roles obeying the external class rule is a clique. For external forbidden classes B, delete all role vertices with r∈B. Its maximum clique size equals the inflated capacity G(B). In fact for any selected root set, every role not blocked by that external B or classes of other selected roots can be selected, all pairwise adjacent. A root with zero available roles may be omitted, which only relaxes other constraints; it does not generate a fictitious positive contribution. This proves the equivalence including degenerate empty-role choices.

The following pair relation descriptions are exact. For a<ordered roots x,y (a_x<a_y), the three possible slope bands of Δb relative to Δa are:
- Δb<0: left forbidden class 0, right forbidden class 1;
- 0<Δb<Δa: left forbidden class 0, right forbidden class 2;
- Δb>Δa: left forbidden class 1, right forbidden class 2.
All statements follow immediately by ranking (Δa,Δb,0); pair-genericity excludes equalities. The same-role adjacency is:
- role 2: omitted-2 chain, a strictly increasing and b strictly decreasing;
- role 1: omitted-1 chain, b strictly increasing and c strictly increasing (then a=b+c increasing);
- role 0: omitted-0 chain, a strictly increasing and c strictly decreasing.
Thus a same-role clique is precisely a chain of its displayed type; the roles are labeled by the omitted (middle) coordinate of each pair.

For two *different* roles the six ordered possibilities simplify to three coordinate comparisons and their reordering:
- a role-2 root u and role-0 root v are adjacent iff a_u≤a_v;
- a role-2 root u and role-1 root v are adjacent iff b_u≤b_v;
- a role-1 root u and role-0 root v are adjacent iff c_u≤c_v.
Here equality is allowed only for the same root, because the coordinate lists are pair-generic, and then the inflated within-root adjacency holds. Verification using the three slope bands:
For roles 2,0, if role2 comes earlier in a-order its left role 2 is never forbidden and the later role 0 is never forbidden. If role0 comes earlier, in the first two bands the left role0 is forbidden and in the third band the right role2 is forbidden. Thus precisely the a order. For roles 2,1, if role2 comes earlier in a-order, the only bad band is Δb<0 (later role1 forbidden); if role2 comes later, the only good band is Δb<0 (earlier role1 allowed and later role2 not the forbidden min), which in both orders says b_2<b_1. For roles 1,0, if role1 comes earlier, the only bad band is Δb>Δa (earlier role1 forbidden), equivalently c decreases; if role1 comes later, the only good band is Δb>Δa. Both orders say c_1<c_0. These comparisons cover all six ordered distinct-role interactions, not just one orientation.

## 2. Exact independent-threshold formula

For arbitrary real thresholds A,B,C (allow extended endpoints), define:
    L_2(A,B) = largest omitted-2 chain among roots with a≤A and b≤B;
    L_1(B,C) = largest omitted-1 chain among roots with b≥B and c≤C;
    L_0(A,C) = largest omitted-0 chain among roots with a≥A and c≥C.
An empty domain has chain length zero.

Then for every genuine tropical stock,
    G(∅) = max_(A,B,C) [L_2(A,B)+L_1(B,C)+L_0(A,C)].
More generally external forbidden role set E replaces the sum by only those L_r with r∉E, with the same maximum over thresholds. (The letter E avoids confusion with threshold B.)

Proof. In any clique let S_r be roots whose role r is chosen. By the exact cross-role relations all a-coordinates of S2 are≤all a-coordinates of S0, all b of S2 are≤all b of S1, and all c of S1 are≤all c of S0. Choose independent thresholds between the respective maxima/minima. Empty role sets impose no constraint; the other condition can always be satisfied by choosing a sufficiently small/large threshold. The S_r then lie in the displayed domains and form their same-role chains, so clique size≤the corresponding sum of chain lengths. Conversely choose longest chains independently from the three threshold domains. Every within-role pair is adjacent by its chain condition. Every across-role pair is adjacent by the matching coordinate threshold, and if a root belongs to more than one role both copies are adjacent by definition. Their union of role copies is therefore a valid clique of exactly the sum of their lengths. This also works if any role is externally forbidden or empty. Taking maxima proves equality, including both directions and shared-root equalities.

In particular this is a true global solution of the *inflated maximum-clique computation* for arbitrary true tropical stocks, even arbitrarily large prime common-interval templates. It does not rely on perfectness of the role graph (which is not assumed), on a binary or ternary decomposition, or on approximation of convex subsets.

## 3. Exact finite threshold calculation in polynomial time

Only the order ranks of a,b,c matter. For each threshold, it suffices to consider the exact rank of some label, or either infinite endpoint. A value between two ranks can be moved to either adjacent rank without removing eligible roots from either of its paired domains: at an endpoint it adds a possible boundary root to one side while the other remains eligible, because both inequalities are non-strict. Thus there are at most N+2 choices in each coordinate; store thresholds as integers 0,...,N+1 with label ranks 1,...,N.

All three chain tables can be obtained in O(N² log N) time, O(N²) space by the usual longest-chain prefix dynamic programming with a Fenwick maximum tree (or directly O(N³) time with pair scans):
- For L2 fix B-rank (filter b≤B), sweep roots in increasing a, computing longest decreasing b chain ending at each accepted root and its prefix maximum for A.
- For L1 fix lower B-rank, sweep roots in increasing c, computing longest increasing b chain (then c increasing too), storing the prefix maximum for C.
- For L0 fix lower C-rank, sweep roots in decreasing a, computing longest increasing c chain for this reversed a order, storing maxima for the suffix threshold a≥A.
The recurrence for a new chain endpoint is one plus the maximum previously computed length among the strictly comparable previous roots in that filtered domain. Coordinate distinctness eliminates tie issues. Empty intervals and rank 0/N+1 are included explicitly.

With these tables the final optimization is a maximum-weight triangle in a complete three-partite threshold graph. Sum the three pair weights and maximize over O(N³) triples (for external E skip the excluded weights). Thus naive exact total time O(N³) and O(N²) memory is available for the whole inflated table, in contrast to the naïve subset enumeration. The checker uses the simpler exact O(N³) precomputation, independently brute-forcing all root subsets on small stocks. No timing/performance benchmark beyond this algorithmic complexity proof is claimed.

The same exact formula can be used to investigate the universal proposed bound N_inner≤binom(G(∅),3), which if true would via the actual globally bounded inflation gap G0≤F0+3≤K+3 give a sharp leading cubic coefficient for all triangular-hull true three-copoint stocks, not just binary/ternary hierarchy. That cardinality bound is not proved here.

## 4. A direct threshold-rank injection fails already at two roots

Do not infer that assigning root x the triple of three chain lengths at its own thresholds,
    (L_0(a_x,c_x), L_1(b_x,c_x), L_2(a_x,b_x)),
is injective. It is false. For example the pair-generic tropical vectors
    (4910,2517,0), (3381,3265,0)
both have triple (1,1,1), while their exact inflated table is [4,3,3,2,2,1,1,0]. Both points are genuine in the tropical bridge, and the failure is already a pair. One can compress the example further to (2,0,0),(0,1,0) by translating/rescaling the two relevant differences while preserving their sector (the third comparison remains strict), but retain the exact discovered integer witnesses in control.json. A successful global occupancy proof must use richer ordinal/multiplicity information than the three threshold values at one root.

## 5. Exact controls

Run node check.js. It builds 1,309 deterministic pair-generic integer tropical stocks of sizes 2..12 and computes all 8 capacity values by the exact threshold algorithm and an independent brute enumeration of actual class masks for every root subset. All 10,472 values agree exactly. It also records the simple threshold-value duplicate above and checks that naive root coding fails in 1,295 of these stocks. This is a negative control on a particular injection, not a contradiction to the proposed cardinality bound. The algorithmic threshold equality and complexity argument are proved in the preceding sections; the finite replay is not used to extrapolate the still-open global occupancy inequality.
