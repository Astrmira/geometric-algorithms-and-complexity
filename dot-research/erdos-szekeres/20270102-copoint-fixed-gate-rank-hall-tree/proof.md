# Fixed-c chain-rank Hall supports and robust spanning-tree necessities

Use the canonical third-degree slice notation of the proven full-deletion flux formula. For each q>0 in S and every old role1 critical arc exit c_t = r_q(g) that exists, form one event, retaining equal exit values with their multiplicity. Put m=U_q^S(c_t). An event contributes m unit slots, one for each p=1,...,m; thus there are exactly V(S) slots.

At the exact old canonical cut (a_q^S(c_t),c_t,d_q^S(c_t)), form its ordinary0 eligible rectangle of S. In its ordinary0 poset define E(x) as the longest ordinary chain ending at x and F(x) as the longest ordinary chain starting at x, both INCLUDING x. Choose for the whole event either all ending rank classes or all starting rank classes. For each slot p let R_{q,t,p} be the corresponding class of actual roots of rank p. Every slot group is nonempty, because a maximum chain realizes all ranks 1,...,m in either orientation. Every group is an F0-chain: if two roots are ordinary0 comparable, the later has strictly greater ending rank and the earlier strictly greater starting rank. No artificial representatives are introduced.

## 1. Exact universal rank-group Hall lower bound

For B subset S, let U_B(c_t) be its full third-q canonical role0 profile, or zero if q is absent. A witnessing ordinary0 chain of length U_B(c_t) uses roots of B and is contained in the **old** S canonical role0 rectangle: a_q^B(c_t)>=a_q^S(c_t), with the same c_t. Along this chain the old ending ranks are distinct and the old starting ranks are distinct. Therefore at least U_B(c_t) of the old event's rank groups intersect B, whichever of the two conventions is chosen for that complete event. Sum over old exits with multiplicity to get

    # old slot rank groups intersecting B
       >= sum_q sum_{old role1 exits t} U_q^B(c_t)
       >= V(B).

The second inequality follows immediately from the nonnegative full-deletion flux identity: the quantity on the middle line equals V(S) minus the first (old exit) flux term over q, while V(B) subtracts both nonnegative terms. This proof permits an INDEPENDENT rank-orientation choice for each entire old exit event, and applies to arbitrary actual B, not only a crown. It does not permit arbitrary orientation choices among the individual ranks of a single event.

There is the reflected version with old role0 entry events, role1 chain ranks in their canonical rectangle, and independent convention per whole event. Both are genuine fixed-cut support graphs, not the broader endpoint replacement graph.

## 2. Consequences for a hypothetical least-cardinality unit counterexample

Assume V(S)<|S|=n and all proper substocks satisfy V(B)>=|B|. Monotonicity forces V(S)=n-1. Fix ANY whole-event convention assignment above. Let the n-1 slots be indexed by e and their nonempty root sets R_e. Every proper root subset B hits at least |B| slot groups by Section 1. Hence for every nonempty slot family J,

    |union_{e in J} R_e| >= |J|+1.

If the union is all S this holds because |J|<=n-1. Otherwise take its nonempty proper complement B. At most n-1-|J| slots hit B, so the Hall bound rearranges to the displayed inequality.

An elementary hyperforest selection chooses two distinct actual roots from each R_e so that the n-1 pairs form a spanning tree. Proof by induction: if a proper nonempty J has union exactly |J|+1, recursively build its tree and contract that union; the remaining support inequalities hold by applying the original inequality to J union each remaining subfamily. If no proper nonempty J is tight, choose any two roots of one slot (both exist), contract their pair, and delete that slot. All remaining proper families had at least one unit of slack and lose at most one distinct vertex. The full remaining family also has this slack in the original problem unless it is empty. This gives the induction, lifting the selected endpoints through the connected contraction tree. Each selected pair is genuinely F0-comparable, since its two roots have the same old poset rank. The reflected version gives role1 trees.

In particular, for ANY partition of the actual roots into b nonempty blocks, let an event's crossing count for a convention be the number of its rank groups that meet at least two distinct blocks. Then

    sum_{old events} min(crossing count in ending, crossing count in starting) >= b-1.

Choose each complete event's minimizing convention independently. Its spanning tree must contain at least b-1 actual edges crossing blocks, and a slot whose group is wholly in one block cannot supply one. This is a valid robust partition constraint using fixed real gate rectangles. For any singleton stage gap the condition implies that some event has a crossing group in BOTH rank conventions. No arbitrary per-slot mixed-role or mixed-rank guarantee follows.

## 3. Old exit witness units and a sharper deletion budget

At a fixed old exit event (q,c_t), the assertion U_B(c_t)>=p has a finite useful gate interpretation. It is equivalent to the existence of a role2 increasing chain Y of length q and a role0 increasing chain Z of length p in B, where if b is the first root of Z then

    a_last(Y)<=a_b,   d_first(Y)>=-a_b-c_t,    every c_z of Z is <=c_t.

Necessity follows from a common cut; sufficiency uses the actual cut a=a_b,d=-a_b-c_t. The two chains can share a root at the boundary a=a_b; no unrestricted vertex-disjoint path interpretation is asserted.

For a least-cardinality counterexample, deleting k<n roots leaves V(B)>=n-k, so the exact full flux loss is <=k-1. Its first term says that the total number of destroyed old exit witness units (q,c_t,p) is at most k-1. In particular deletion of one root preserves U at EVERY old exit event of each rotation, with c_t held fixed; this is stronger in its explicit witness location than merely noting the total volume is unchanged. Deletion of two roots can destroy at most one old exit witness unit. At an old exit of multiplicity at least two the U profile thus cannot decrease after deleting any two roots. This argument counts distinct real event occurrences even at equal c_t.

## 4. A simultaneous rank mixing overclaim fails even for an actual crown

The valid result permits independent conventions across complete events and reflection across complete collections, not arbitrary mixtures of the two role0/role1 rank-group systems at the same degree slice. In fact even requiring the role0 ending rank1 group on the first row and the role1 starting rank1 group on the first column to both hit B, while leaving all other cells unrestricted, can remove too many cells. Take (a,y) coordinates

    (95573,62680),(32736,2808),(31775,38472),
    (63286,70968),(17190,3660),(78149,95893).

For cyclic role r=1, actual crown complement B consists of roots {2,4}. At third degree q=2 the old slice has two cells, the new slice one. The single old entry is -81030, old exits -23887 and -40418. The respective role0 ending rank1 root sets are {2,3,5} and {3,5}. At the single entry the role1 starting rank1 set is {1,3} (rank2 is {2,4}). The first-row condition fails in the second cell, the first-column condition fails in the first cell, leaving zero. Thus this natural simultaneous first-row/column matching does not dominate actual volume. It is NOT a counterexample to full crown deletion or the direct global count.

The universal Hall lower bound of Section 1 and its conditional spanning tree and partition consequences are proven. Turning them into an impossibility for a least counterexample remains open.

## Replay

check.js builds the exact old fixed-c rank groups (both conventions) from counted critical arc thresholds and direct longest-chain ranks, verifies pairwise F-comparability in each class, then checks every actual subset's hit lower bound for 100 small real integer stocks (all rotations). The explicit crown first-row/column negative control is replayed independently. No universal original-count claim is used.
