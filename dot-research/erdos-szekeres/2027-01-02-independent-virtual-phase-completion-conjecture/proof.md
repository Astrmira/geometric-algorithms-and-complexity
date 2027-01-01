# Independent virtual-phase completion Hall conjecture (all h≤K), and sharp failure of mere phase copies

**Status: new conjecture, unproved; its finite geometry controls are not a proof.** It directly generalizes the previous full-hull h=K phase-majority Hall conjecture to the unrestricted planar happy-ending problem. A simpler seemingly natural model using only copies of extant hull phase labels is rigorously falsified below. We preserve that failure instead of presenting virtual duplication as a solved extension.

## 1. Exact seven-point obstruction to existing-phase copies

Let P be the ordinary integer GP stock
    (0,0), (0,1000), (1000,0),
    (85,269), (395,240), (407,463), (665,9).
Its actual hull has h=3 and its largest convex-position subset K=4. All four nonhull roots have exactly three copoints. These facts are checked by exact orientation/hull, longest cup/cap paths with common endpoints, and actual copoint maxima, with no numerical tolerance. The three phase classes on H are the three singletons for every inner root.

Try to extend the earlier h=K Hall construction by duplicating δ=K−h=1 actual hull label into its existing phase, using K labels in total. Any such choice leaves common phase class sizes (2,1,1) at the four roots, regardless of which hull label was duplicated. A permitted size-three odd code must choose one label of each phase, so there are only 2 candidate triples. No higher-grade code exists because K=4 (also all m_x=3). Even granting one additional virtual singleton code, freely assignable to any one inner root, gives at most 3 distinct codes for four roots. Thus this entire global existing-phase copy architecture fails on seven actual integer points. The obstruction is stronger than failure of a particular matching or choice of copy.

This does not contradict the earlier m3 cap interval multicover theorem using potentially h+3δ slots, nor the full-hull phase Hall conjecture when δ=0. It shows that a sharp K-label completion needs new phase structure, not simply extra multiplicity inside the existing hull phases.

## 2. New independent virtual-phase Hall conjecture

Let P be any finite planar GP stock, H its true hull of size h, K its largest convex-position size, δ=K−h≥0. For every inner root x, let m_x be its odd number of actual copoints, and G_x the actual contiguous cyclic hull phase partition defined earlier by the first excluded copoint index (equivalently homogeneous loss runs). It has at least three nonempty classes. Introduce a common abstract set V of δ distinct virtual labels, disjoint from H. These are combinatorial slots, not presumed actual points or simultaneous new geometric anchors.

Give each actual hull label its own dedicated singleton code. For each inner root x permit:
- Any singleton {v} with v∈V (at most δ roots in total may use these).
- Any odd subset S⊆H∪V with 3≤s=|S|≤m_x whose actual phase intersections satisfy |S∩G|≤(s−1)/2 for every G∈G_x. Each virtual label behaves as an independent singleton phase; there is no requirement that it be a copy of a real hue, no geometric position, and no additional balancing restriction for s≥3.

**Independent virtual-phase completion Hall conjecture:** every inner root admits a distinct permitted code, simultaneously for the whole stock P.

A positive answer gives an injective odd-subset assignment on K labels for all N points and hence N≤2^(K−1), the unrestricted Erdős–Szekeres conjecture. It also simultaneously proves the stronger exact graded bounds
    #{x∈P:m_x≤t} ≤ K + Σ_(3≤s≤min(t,K), s odd) binom(K,s)
for every odd t≥3, since an inner root's only possible smaller exceptional code is one of the common δ singletons. (For t=1 the actual count is h≤K.) When δ=0 this is exactly the previous h=K conjecture, not a weaker unrelated question. The seven-point copy obstruction has a valid assignment in this new model (three independent permitted triples plus one virtual singleton, for instance). The new model remains conjectural.

## 3. Exact hereditary reduction and virtual symmetry compression

Retain H and any subset U of inner labels, forming Q. Its actual hull is still H and K(Q)≤K(P), so introduce its virtual set as the initial δ(Q)=K(Q)−h labels of the original V under a fixed global ordering. Actual copoint counts cannot increase after deletion of other inner labels, and the actual phase classes on H only merge or remain unchanged (the deleted pairs of angular events cannot introduce a new cut). Therefore every Q-permitted code of x∈U remains P-permitted: the size cap relaxes, the virtual label pool only grows, and balancing each merged phase implies balancing each constituent phase. Singleton permissions are also preserved.

Consequently, just as in the h=K case, the conjecture is equivalent to proving the simpler union-capacity inequality
    | ⋃_(inner x of P) Allowed_P(x)| ≥ N−h
for each individual stock. Necessity is immediate. For sufficiency apply it to every Q=H∪U, then use heredity to obtain Hall's condition for every U in P.

There is a useful exact compression of this Hall problem, not a proof of Hall. Write a nonsingleton code as A∪B with A⊆H and B⊆V, j=|B|. At any root all j-element sets B are equivalent: permission depends only on A and j. A capacity slot (A,j) stands for exactly binom(δ,j) distinct codes. Retain it only if |A|+j is odd and at least three; allow x to use it iff |A|+j≤m_x and every actual phase meets A in at most (|A|+j−1)/2 labels. Treat all virtual singletons as one universal slot of capacity δ. An injection into concrete codes exists iff a capacitated matching into these slots exists: map each code to its slot in one direction; conversely for each used slot independently choose distinct concrete B labels among its binomial capacity. Different slots are disjoint code collections, so these choices never collide. This reduces the right-side representation from up to 2^(K−1) individual odd codes to at most (δ+1)2^h+1 slot types with exact integer multiplicities. Binomial weights, not merely the number of slot types, are essential.

The earlier odd-layer exterior matroid support bridge also extends at the level of abstract support: for fixed odd grade s, impose cap (s−1)/2 on the true phase blocks and the usual one per virtual label; the allowed s-sets are bases of the corresponding truncated partition matroid. No common cyclic order of the virtual slots or simultaneous total-positive Grassmann charts is asserted.

## 4. Triangular hull: exact equivalence to the graded ES bound

If h=3, the actual phase partition at every inner root necessarily has exactly three nonempty singleton classes. Thus the class inequalities impose no further restriction for s≥3 (all labels, real and virtual, are independent singleton phases). All nonhull allowed-code families are nested by their odd grade cap m_x, with the same pool of δ virtual singletons. Hall is then exactly equivalent to the cumulative graded inequalities above: for any subset of inner roots, its union is the largest allowed family present in that subset; the strongest test at each grade is to take all roots with cap at most that grade. This proves that for triangular-hull stocks the new completion conjecture is equal in strength to the proposed exact graded ES bound, not a geometric matching condition beyond it.

In particular the conjecture is not made easy merely by using independent virtual labels; it contains a sharp global convexity problem even for a triangular hull. The separate h=K full-hull theorem work remains central for the phase-dependent cases.

## 5. Exact positive controls, not proof

Run node check.js. Besides the explicit seven-point obstruction/positive completion, it generates uniform integer banks with 6..18 points and banks of random integer points strictly inside an actual fixed integer triangle. A rational shear chooses strict x order; no float geometry is used. It computes full hull size h, largest convex subset K by exact slope-order path DP, actual copoint maxima/angle order and phase partitions, all permitted literal virtual codes, and an exact bipartite augmenting-path matching. It tests only banks with δ>0 (the δ=0 case has the previous extensive controls). Every eligible bank validates all actual roots; no favorable samples are kept selectively beyond the explicit GP and δ>0 hypotheses.

Observed 5,450 physical h<K banks, 44,763 inner roots, 3,097,464 candidate code edges. Deficits range 1..8. All matched. The seven-point counterexample to copies has H size3, K4, all four inner m3 with singleton real phases; each has four permitted triples and one virtual singleton, and the checker produces a full matching. These are evidence only. No argument here proves that arbitrary stocks satisfy the new union-capacity inequality, and there is no release claim for the general ES problem.
