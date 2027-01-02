# Actual 15-root counterexample to the six-orientation endpoint-choice conjecture

## Status

The previously recorded six-orientation endpoint-choice conjecture is **false**. This add-only packet supersedes that conjecture's open status; the prior 30,000-bank positive controls remain valid finite historical controls but do not imply universality.

The refuted statement concerned existence, in at least one of the six cyclic/reversed orientations, of a unit root-to-role2-critical-arc assignment satisfying all of:

1. each root assigned to an arc is below its actual output root in the role2 opposite poset;
2. each arc-port group is an antichain of increasing role2 order (an opposite-poset chain);
3. each group admits the exact nested role1 partner capacity H(x)≤L1(c'_x,d'_x), with c'_x=max(c_x,-a_x-D), d'_x=min(D,-A-c'_x) for its arc (D,A).

This was the full *flexible* assignment conjecture, not just the already refuted fixed ending-rank construction. The present negative shows no choice satisfying even the first three exact conditions jointly exists in any of the six orientations.

## 1. Actual coordinates and exact enumeration

The following are actual integer planar coordinates (a,b), labels 0..14 in the displayed order. Their stage scores are a,b-a,-b, and each of the three individual stage orders is strict.

    (22633,20555),(34143,87526),(38161,42834),(57829,37976),
    (72032,45344),(86102,35668),(29698,11526),(37170,13982),
    (41507,117030),(74762,46543),(9346,2709),(29949,11248),
    (8948,2447),(86617,36106),(86731,35455).

The original three orientations and the reversed stock coordinates (-a,b-a) (corresponding to stages (-a,-d,-c)) are all evaluated exactly, separately rotating the endpoint role.

There are TWO independent exhaustive finite assignment enumerators:

- **Incremental constraint enumerator.** Uses most-constrained unassigned root and prunes a partial group immediately if its role2-antichain or nested longest-chain capacity fails. Both tests are hereditary under removal of members, so this cannot prune a feasible full assignment. Its six exact search-node counts (three original orientations then three reversed) are 14,9,21,72,10,12, all exhausted with no feasible assignment and no node-cap hit.
- **Independent leaf enumeration and explicit conflict certificates.** Uses fixed root-label order and checks ONLY endpoint eligibility plus role2-antichain comparisons when extending partial assignments. It enumerates every complete assignment satisfying those first two conditions, without any nested capacity pruning. At each leaf, an explicit actual role1 chain starting at a root x is extracted whose cardinality exceeds the number of critical partner arc labels eligible at (c'_x,d'_x). It records the offending group, full root assignment, violating chain labels, exact cut pair, and the complete eligible partner arc label list. These data are an individually checkable certificate of condition 3's violation.

Independent leaf enumeration's respective nodes/leaves/valid counts are:

    original endpoint0: 145 /  8 / 0
    original endpoint1: 214 /  4 / 0
    original endpoint2: 333 / 40 / 0
    reversed endpoint0: 5163 / 60 / 0
    reversed endpoint1: 66 /  4 / 0
    reversed endpoint2: 54 /  1 / 0

Thus all 117 complete endpoint-dominated antichain assignments across the six orientations are explicitly rejected by actual partner chains, not optimization status. The full certificate file includes exact stage rank orders, critical arc endpoint labels, initial eligible root-to-arc lists, and all failing leaf assignments.

For each violating leaf, condition 3 is necessary, not merely a proxy sufficient condition: along a role1 chain in a fixed endpoint group, c'_x increases and d'_x=min(D,-A-c'_x) is nonincreasing, so every following root's eligible partner prefix is contained in that starting root's prefix. Distinct role1-comparable roots must use distinct partners if each partner slot is to form a role0 chain. A longer actual chain than the complete prefix prohibits any such second-stage assignment.

The first and second enumerators compute critical arcs independently from the actual exact rank-chain dynamic programs; the second checker then uses leaf-only explicit chain reconstruction rather than the first checker's incremental longest-chain pruning. Its output is an exhaustive certificate table with no timeout. Replaying either checker suffices for the stated finite negative; replaying both gives algorithmically different cross-checks.

## 2. Deletion-minimal scope, not a global minimum theorem

This bank was found by actual-coordinate variations of the earlier fixed-rank counterexample, then greedily deleting individual roots while retaining complete six-orientation infeasibility. The original discovered bank had 23 points; eight deletions gave the displayed 15-point bank.

For the displayed bank, deleting ANY one root restores at least one feasible endpoint-choice orientation. The independent full enumerator verifies all 15 such deletions, with the following first feasible orientation index in the order original 0,1,2 then reversed 0,1,2:

    removed root 0..14: 2,0,0,0,1,2,4,0,3,1,5,4,5,2,3.

Thus the displayed stock is deletion-minimal with respect to this exact negative property. This does NOT show that there is no smaller counterexample under other coordinates or under deletion followed by perturbation. The discovery/minimization history is kept in the control artifacts for reproducibility; no global minimum claim is made.

## 3. The actual plane-count inequality is NOT refuted

The independently enumerated actual plane body of the 15-root stock has 29 positive unit cells. One exact list of its maximal anchored box corners is

    (4,1,1),(3,1,3),(2,2,2),(1,6,1),
    (1,4,3),(1,1,5),(1,3,4),(2,4,1).

These give 29 distinct positive degree triples after downward closure, so the conjectured direct inequality holds strictly:

    15 < Vol D_Π = 29.

The only refuted statement is the universal six-orientation endpoint-chain assignment route. A more flexible joint pair-slot allocation does not have to come from a single endpoint role or its output-dominated antichain groups. It may still work on this stock and in general. The correct remaining goal is therefore truly mixed-slot or cross-role transport, not repeating the failed six-orientation restriction.

## 4. Artifacts

- check-incremental.js and incremental.json: actual coordinate deletion minimization and six exact dynamic constraint NO checks (plus minimality rechecks).
- check-leaves.js and certificate.json: independent fixed-order full leaf enumeration, the 117 complete assignment/chain-obstruction certificates, exact coordinates/stage orders, actual plane body and deletion tests.

All original valid all-loop/proxy sufficient theorems, exact boundary flux and critical rainbow identities remain unaffected.