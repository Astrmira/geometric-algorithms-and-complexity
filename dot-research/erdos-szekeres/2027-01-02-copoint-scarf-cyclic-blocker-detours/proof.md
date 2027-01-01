# Cyclic blockers and exact Scarf detours for inflated copoint cliques

**Status: proved structural bridge, valid for actual tropical stocks and the broader pairwise-consistent rank-antichain model.** Every missing monochromatic consecutive edge in an inflated clique has a unique possible blocker role, a contiguous blocker run, a clean terminal endpoint, and an actual directed Scarf detour through that run. At least roughly half the consecutive chain edges are already genuine Scarf edges. This gives a concrete translation to orthogonal-surface/Schnyder path systems, but does not prove the unrestricted count conjecture. A genuine three-root example shows that demanding three completely unblocked monochromatic chains would change the maximum inflated clique problem.

## 1. Orthogonal antichain coordinates and join visibility

For normalized tropical ranks a,b,c=a−b, map the roots to
  (X,Y,Z)=(a,−b,−c).
For actual stocks these lie in the plane X+Y+Z=0. More generally the abstract pairwise-consistent strict three orders of the weak interval model describe a generic antichain in (X,Y,Z): no distinct point dominates another, exactly because an increase in a cannot accompany decreases in both b and c. Conversely any such coordinate-distinct antichain induces a pairwise-consistent order triple. This embeds both our physical and abstract rank models in the classical orthogonal-surface geometry. For the standard terminology see S. Felsner and F. Zickfeld, *Schnyder Woods and Orthogonal Surfaces* (notably the join/elbow definitions and coplanar face-count discussion), https://page.math.tu-berlin.de/~felsner/Paper/swaos-llncs.pdf ; also their orthogonal-surface/CP-order work, https://arxiv.org/abs/math/0602063 .

Fix an actual inflated role-copy clique. Let S be its set of selected distinct roots, discarding any zero-copy roots. Let L_r be the ordered chain of selected copies in role r, r=0,1,2. The same root may occur in several L_r. Order each chain in increasing **minority coordinate**: role0 increasing Y (original b decreasing, a decreasing, c increasing); role1 increasing X (a,b,c increasing); role2 increasing Z (c decreasing, a decreasing, b increasing). Every pair of elements in the same-role chain has this sign pattern: its minority coordinate increases and its other two decrease. The generated orthogonal surface is the boundary of the upward filter of the selected antichain S. A join of two distinct roots is on that surface exactly when no other selected root is strictly below it in all three coordinates. In the coordinate-generic case this is exactly the rigid visible Scarf edge condition; the pair has a directed elbow arc from the endpoint whose single minority coordinate increases toward the join. When needed one can add the standard suspended axis anchors beyond the entire finite stock to view these same visible pair edges inside the planar orthogonal-surface/Scarf triangulation. No assumption about unselected blockers is made: throughout we use the selected-root substock S.

A **blocked consecutive edge** is a pair of consecutive roots in L_r whose join is strictly dominated by a root z∈S. Such z is called a blocker. This is a true join condition in the rank-antichain coordinates, independent of the numerical distances. We will prove precise restrictions and detours.

The always-valid cross-role clique comparisons are
   a_2≤a_0, b_2≤b_1, c_1≤c_0
between any selected copies of the indicated roles. Same-root overlaps are permitted but never create equality for a distinct blocker.

## 2. The cyclic blocker theorem

For an edge of role r the blockers belong exclusively to role r−1 modulo3, and to no additional role. Moreover, they occur within a contiguous interval of that preceding role's chain, and any given selected root can block at most one consecutive edge over all three chains.

It suffices to prove the role0 case because cyclically permuting the homogeneous tropical coordinates rotates the three transformed antichain axes with unchanged signs, rotates the max/min class labels and preserves the cross-role compatibility. This symmetry also holds for the abstract order-language model directly by the corresponding cyclic relabel of ranks (the antichain sign conditions are symmetric).

Write the role0 consecutive roots x,y in their chain direction, so
   a_x>a_y, b_x>b_y, c_x<c_y.
Their join in transformed coordinates is (a_x,−b_y,−c_x). Hence a blocker z satisfies
   a_z<a_x, b_z>b_y, c_z>c_x.                 (1)
It cannot itself occur in L_0: a role0 chain element before x has a≥a_x, one after y has b≤b_y, and no element lies strictly between consecutive x,y. It cannot occur in L_1 because the cross comparison to x gives c_z≤c_x, contrary (1). Thus, since z is in S, it occurs only in role2. The role2-to-role0 comparison gives a_z≤a_y, strict as the roots are distinct (blockers are not endpoints). From a_z<a_y and b_z>b_y, pairwise consistency of a,b,c forces c_z<c_y. From a_z<a_x and c_z>c_x, consistency forces b_z<b_x. Therefore
   b_y<b_z<b_x,    c_x<c_z<c_y,    a_z<a_y.       (2)
Conversely a role2 root with b_z>b_y and c_z>c_x satisfies (1) automatically because all role2 a coordinates are below both selected role0 endpoints. Consequently the blockers are exactly the intersection of a suffix of the role2 chain (b increasing in its chain direction) and a prefix of that chain (c decreasing), hence a contiguous run. This uses only pairwise order consistency beyond the elementary cross-role constraints: it does not require numerical additivity. Since the b intervals between distinct consecutive pairs of the role0 chain are pairwise disjoint, a role2 root blocks at most one of these edges. Cyclically the same statements hold for the others: a role0 blocker of role1 has coordinates a,b strictly between the endpoints while c lies above the role1 chain; a role1 blocker of role2 has a,c strictly between the endpoints while b lies above the role2 chain. Thus each blocker is a single-role root and blocks only one edge in the entire clique.

**Clean terminal endpoint lemma.** The later endpoint y of any blocked edge (in the minority-increasing chain direction) is never itself a blocker of any edge. For role0, choose its role2 blocker z. By (2), b_y<b_z≤min_{w∈L_1}b_w if L_1 is nonempty. But a role0 blocker of a role1 edge must have b strictly between that edge's two role1 b coordinates, hence greater than the minimum role1 b. Contradiction. If there is no role1 chain it cannot block its edge anyway. Cyclic relabeling proves the other cases. If y already occurs in multiple roles it was excluded as a blocker directly. Thus assigning each blocker to the terminal endpoint of the edge it blocks yields a functional dependency graph in which every nontrivial arrow ends at a non-blocker, so no chains of two successive blocker arrows or cycles are possible in this orientation. Assigning the initial endpoints instead lacks this property; the checker includes the earlier cyclic phenomenon as exploratory context but the proof here uses only the terminal endpoints.

A useful corollary: if g is the total number of role copies in this clique, B the number of distinct blocker roots, and M the number of blocked consecutive edges, then M≤B (every blocked edge has a blocker unique to that edge), and M+B≤g. Indeed the M terminal endpoint role copies are distinct in their respective chains and none of them is one of the B single-role blocker copies. Consequently M≤floor(g/2). If k≤3 chains are nonempty, their total number of consecutive edges is g−k. At least g−k−floor(g/2)≥ceil(g/2)−3 of them are already true visible Scarf edges; edges from different roles are distinct because every pair has a unique omitted role. This quantitative statement concerns each individual feasible clique, not just a maximizer.

## 3. Exact directed Scarf detour for every blocked edge

Again consider a blocked role0 edge x→y as above. Its contiguous nonempty role2 blocker run is (z_1,...,z_m), ordered in increasing b/decreasing c. We show the following are all **genuine visible edges of the selected S surface**:
   x→z_m, of role0;
   y→z_1, of role2;
   z_j→z_{j+1}, of role2, 1≤j<m.

For x,z_m, relation (2) gives a_z<a_x, b_z<b_x, c_z>c_x so they form a role0 pair, oriented x→z_m. Their join is (a_x,−b_{z_m},−c_x). A strictly dominated third root would have
   a_w<a_x, b_w>b_{z_m}, c_w>c_x.
A role0 vertex is excluded by consecutiveness of x,y: earlier roots have a≥a_x and later ones b≤b_y<b_{z_m}. A role1 vertex is excluded by c_w≤c_x. A role2 vertex with these strict inequalities would be an original blocker (since b_{z_m}>b_y) having b>b_{z_m}, contrary to the definition of the last blocker. Thus no third root exists.

For y,z_1, (2) gives a_z<a_y, b_z>b_y, c_z<c_y. They form a role2 pair in direction y→z_1, with join (a_y,−b_y,−c_{z_1}). A strictly dominated third root would have a_w<a_y,b_w>b_y,c_w>c_{z_1}. A role0 root with a_w<a_y is later in its chain and has b_w≤b_y; role1 has c_w≤c_x<c_{z_1}. A role2 root satisfying the inequalities is an original blocker with c greater than that of z_1 (which is the largest c in the run by ordering), impossible. Thus this second edge is also visible.

The internal run pairs are consecutive in the entire L_2 chain since the run is contiguous. Each of their later endpoints is itself a blocker of the original role0 edge. By the clean terminal endpoint lemma such a vertex cannot be the terminal endpoint of any blocked edge of its own chain. Hence every internal run pair is already a genuine visible role2 edge.

The required detour is therefore
   x → z_m → z_{m−1} → ... → z_1 → y,
where the initial edge is forward role0, and all remaining edges are successive **reversals** of genuine role2 edges. Cyclically every blocked role r edge has one forward role-r Scarf edge followed by a reverse preceding-color Scarf path. This does not assume any extra root, perturbation, or selected edge not verified visible in the same stock S.

Replace every blocked consecutive edge of each role chain by its detour, keeping visible consecutive edges unchanged. The resulting concatenated Scarf walk for each role r is in fact a simple path. In the forward edges of its own color its minority coordinate strictly increases; in the reversed edges of preceding color, the two nonminority coordinates of that preceding color strictly increase, including the original role-r minority coordinate. Thus the latter coordinate strictly increases at every step, preventing any repeated vertex. Exactly |L_r|−1 edges of that path are forward of color r; every additional edge is reversed of color r−1. The total number of these extra reverse edges across the three paths is precisely B, since a run of m blockers contributes m reverse edges and the blocker vertices are unique across original chain edges. Paths of different roles may share edges or vertices, so this is a precise joint path certificate, not a disjoint path theorem. It gives a concrete interface to planar Schnyder-directed path methods and possible Greene-type chain/path inequalities, without assuming such a result already solves our count problem.

## 4. Minimal counterexample to just unblocked chains

One cannot replace the inflated clique optimum by the largest triple of completely unblocked monochromatic Scarf chains. Take actual normalized integer tropical roots (a,b)=(131,745),(548,309),(66,733). Their directed class matrix is
    — 0 2
    1 — 1
    0 0 — .
The full selected set of three roots has all unblocked role copies R0={1}, R1={0,2}, R2={1,2}, totaling G=5. An at-most-two-root subset has at most four inflated copies, since on a selected distinct pair each root loses one role. Thus every maximizing selected set must contain all three labels and every available role copy. But the role2 consecutive edge between roots1,2 is blocked by the single-role1 root0, whose transformed antichain point is strictly below their join. There is no alternative maximal role-copy selection with no blocked edge. Three roots are the minimum possible size of such a failure since a blocker must be a distinct third root. The correct exact structure is the preceding detour, not an unjustified equivalence to unblocked monochromatic paths.

## 5. Independent exact controls

Run node check.js and compare control.json. The code constructs 1,509 actual random integer tropical stocks on 3..10 roots and enumerates 366,091 nonempty selected subsets, retaining every available inflated role at each selected root. The minimal counterexample contributes seven more exact subsets. It forms the transformed antichain, computes every consecutive same-role chain join, and identifies all strict blockers directly. It verifies the one-role and one-edge conditions, the contiguous blocker runs, all clean terminal endpoints, every claimed detour's actual third-root-free visibility and exact color orientation, and each concatenated path's strictly increasing minority coordinate and vertex distinctness. The totals are 1,888,620 role copies, 790,326 consecutive edges, 59,646 blocked edges with 65,176 distinct blocker occurrences, 730,680 unblocked edges, 59,646 interval and clean-endpoint checks each, 124,822 visible detour-edge checks, and 855,502 path-step checks (790,326 forward, 65,176 reverse). The upper bound M≤floor(g/2) and the path-count identities hold in every subset. The exact three-root maximum counterexample is checked separately. These finite controls replay the analytic obstruction and detour theorem; the proof itself applies to every compatible clique of any pairwise-consistent rank stock.

The result creates a direct ordinary geometric/topological structure for our count problem on orthogonal surfaces. Further research must develop a true joint capacity or counting inequality over these cyclic detour paths; neither visibility alone nor conventional single-color tree depths establish the unrestricted Erdős–Szekeres bound.
