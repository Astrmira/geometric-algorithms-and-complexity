# Exact negative-cap cloning on B-only sector stocks

This gives a genuine physical rank-preserving construction for testing sector vacancy matching, not an abstract type inventory. It is independent of the full sector closure. Base stock P=(p_1,...,p_n) is GP with both coordinates strictly increasing, so all edges are B. It may be an arbitrary positive stock, or an induced substock of a sharp B-only Pascal construction after arbitrary actual label deletions. In the latter case all base rank types are recomputed rather than presumed unchanged.

Choose integers m_i≥1, and replace p_i by m_i sufficiently close GP points with strictly increasing X, decreasing Y, all local triples cap. Write e_i=m_i−1. Every cross-parent edge remains B, and all triples with three distinct parent indices retain their original orientation. Such actual clusters exist: use rational local coordinates (εt,−εt²), t=0,...,m_i−1, translated to p_i, with sufficiently small rational ε>0. The local negative slopes strictly decrease along a chain. Strict positive cross edges and strict three-parent orientations are stable under that perturbation; mixed triples with two same-parent labels have one negative internal edge and a positive cross edge, hence are automatically strictly cap/cup according to their endpoint order. All intra-parent triples are strictly cap, so GP is maintained.

## 1. Exact B rank preservation and fixed-endpoint ranks

Every B chain uses at most one label from each parent cluster, and every pure Bcup/Bcap path projects to an actual base cup/cap of unchanged length because all its triples are from distinct parents. Conversely any such base path can be lifted through arbitrary selected representatives. Thus the exact pure B outgoing edge-rank pair for a cross-parent edge equals the base one (both coordinates), and every clone of p_i has exactly the same outgoing B ideal as p_i. Every C edge is intra-parent, with all C chains strictly cap, so C-only cup length≤1.

Let U_ij,C_ij be the base longest cup and cap lengths in edges with fixed endpoints i<j (all B in base). Choose actual endpoints α-th clone of i and β-th clone of j, indexing from one. Then

    U'_(iα,jβ) = U_ij + 1[α<m_i],
    C'_(iα,jβ) = C_ij + β−1.                      (1)

For a cup, an intra-parent negative edge cannot follow a positive edge. It can occur only at the start, and at most one such edge can occur because all intra-parent negative triples are strict caps. Projection drops at most this one edge and preserves all remaining parent orientations. Conversely if α is not last, insert a later clone of i before the first cross-parent positive edge of a longest base cup: all cup turns remain strict, establishing equality. For a cap, a negative edge cannot precede any later positive edge and hence intra-parent edges can appear only in the final cluster; append every clone from its first to β-th after the final positive edge of a longest base cap. All subsequent negative slopes strictly decrease, giving equality. Within the same parent between α<β, U'=1 and C'=β−α.

In particular for different parent groups, the largest attainable convex size with those extreme parent indices is exactly

    H_ij + 1[e_i>0] + e_j,      H_ij=U_ij+C_ij.   (2)

The independent maxima in (1) use the same extreme clones α=1,β=m_j and are the actual fixed-endpoint cup/cap, so their opposite-side union is a convex polygon; no compatibility issue between maximizing paths is assumed.

## 2. Exact feasibility criterion

Suppose the base stock fits pure Bcup≤a, Bcap≤b. Clone only small types (outgoing Bcup max≤a−1 and Bcap max≤b−1). Then the resulting stock automatically has Xcup≤a and rotated cup≤b: the cup extra in (1) appears only at a cloned start, and rotated cup is Bcap-out plus Ccup-out (at most one for cloned starts); pure B ranks are unchanged. It also has d1 as established above.

The remaining original whole Xcap≤b+1 and convex size≤K=a+b are equivalent to the following finite conditions:
* For every i<j, C_ij+e_j≤b+1, and each e_i≤b+1.
* For every i<j, H_ij+1[e_i>0]+e_j≤a+b, and each m_i≤a+b.

Necessity and sufficiency follow from exact (1), (2), including same-parent cases. No hidden asymptotics, unspecified small perturbation inequalities, or mere abstract rank table is needed: the rational clone construction exists for any such finite multiplicity vector.

This makes clone feasibility on a positive stock an exact finite combinatorial resource problem. In particular for binary e_i∈{0,1}, labels with incident H_ij=K cannot be cloned, and two otherwise eligible clone labels conflict if H_ij=K−1. Larger multiplicities have the directed extra-cost rule (2). This is a geometric construction model, not an algorithm for arbitrary sectors.

## 3. Strong canonical vacancy-matching conjecture and tests

The already proposed UA asks for a distinct ideal containing each actual label's exact O_B. A strictly stronger natural statement is:

**Conjecture Canonical Vacancy Matching (open).** For every actual GP d1 extra-cap sector stock, one can fix one representative of each occupied outgoing ideal to itself, and assign every duplicate excess to a distinct missing boundary type on that repeated type's OWN canonical source/sink spine pair (including its own outer once).

This is stronger than arbitrary upward assignment and stronger than the local debt condition. It is natural because the canonical paths are uniquely determined by the rank shape, independent of coordinates or alternate choices. It would make the sector count a discrete matching theorem. Abstract census/local debt restrictions alone do not prove it; earlier relaxed occupancy examples can fail canonical matching, but those were not physical sector stocks.

As independent diagnostics, the fixed reference bank of 992 exact GP extra-cap sector stocks has a canonical matching in every case (computed directly for all duplicate units, not only antichain or two-level cases). To seek actual failures more aggressively, start with classical all-positive recursively low-slope Pascal stocks at (a,b)=(2,3),(3,2),(3,3),(3,4),(4,3). Delete all subsets of up to four old boundary labels for sizes≤20, and up to two for the larger two Pascal stocks, recompute exact base ranks, then exhaust every feasible negative-clone choice by the criterion above. This includes varying multiplicity, not merely one extra per label. Across 2,316 distinct base deletions and 7,981 feasible enumeration nodes, every feasible cloned stock has canonical matching. The search is exhaustive only for these stated base/deletion/clone families, not arbitrary positive stocks or arbitrary sectors.

The exact rational replay also builds actual coordinates for a set of base/clone configurations and checks (1) for every pair, the B ideal invariance for every clone, and equality of the predicted and physical Xcup, Xcap, rotated cup and convex maxima. The main theorem is analytic; positive finite evidence is not stated as a proof of Canonical Vacancy Matching.

This construction and conjecture are independent of the earlier erosion-graph matching proof and are useful for finding physically realizable hard rank inventories rather than treating abstract Hall deficiencies as sector witnesses.
