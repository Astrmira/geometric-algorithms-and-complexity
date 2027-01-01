# No affine reorientation can extend the explicit nonrigid 20-stock to the central 21-point sector

Let P be the exact 20-point integer counterexample to complementary linear-projection saturation rigidity in the companion packet. We show that no additional finite planar point q can produce a genuine general-position stock P∪{q} which, after **any invertible affine transformation**, satisfies a=b=3, d≤1, χ≤6. This is stronger than insertion failure in a fixed coordinate frame, but still concerns just this fixed physical 20-stock. It neither proves T(6;3,3,1)=20 globally nor excludes nonaffine/projective changes.

## 1. Complete geometric insertion regions

Use the 190 pair-chord lines of P, plus its 20 vertical and 20 horizontal label lines. An added q in an open arrangement cell has constant orientation signs for all original-pair/q triples and constant old-coordinate x/y insertion order. Hence all convex/axis-rank predicates are constant there.

A possible q on an old coordinate label line is not missed by working with open cells: if it satisfies the problem after some new invertible affine transformation, there are no new-axis projection ties and all actual orientation signs are nonzero. These finitely many strict sign conditions continue to hold in a neighborhood of q. Choose q' in that neighborhood outside the finite original pair and old-axis line arrangement. This preserves every required predicate in the proposed new axes. Thus any valid extension has an open-cell representative.

The exact line-arrangement count is 1+#lines+Σ_v(m_v−1), where m_v is the number of lines through a finite intersection vertex v. Enumerate rational intersections via integer cross products, and all incident angular sectors around each vertex. For adjacent primitive integer rays d1,d2, set d=d1+d2. If V=(X,Y,W), W>0, use [XT+d_x,YT+d_y,WT] for integer T greater than every absolute directional linear evaluation |a d_x+b d_y| among the lines. Every nonzero homogeneous integer line evaluation at V remains its original sign and every through-V line obtains the sign of the chosen direction. Because the presence of vertical and horizontal lines makes every cell closure pointed, every open cell has a finite vertex. Dedup by line-sign sequence and verify exact Euler count. All arithmetic is arbitrary precision integers.

There are 230 distinct lines, 21,775 vertices, 87,860 sector samples, and 22,386 distinct open cells. The fixed-axis test gives zero extension. The stronger test only checks χ≤6 and ignores all original coordinate restrictions. This leaves 6,628 open cells. Their 190 original-pair/q orientation signs collapse to 4,390 distinct actual insertion chirotope classes. The ordered sign bank is deterministically regenerated, with exact SHA-256 in the manifest. 

The convex-size test is exact: for each common left/right endpoint pair, compute the maximal lower cup and upper cap between them by endpoint DP. The two interior chains are strictly on opposite sides of the chord, hence their union is convex (and they share exactly their endpoints). Conversely every convex subset splits into such two chains. The maximum sum of their edge lengths is the convex size. No assumption about x/y direction bounds enters this test.

## 2. Necessary axis-order pairs, before inserting q

Existence of the desired pair of affine axes may be tested with positive determinant: if the axes have negative determinant, swapping their roles preserves equal bounds a=b and preserves the negative cup condition (orientation sign reversal and reversal of the order of every negative chain cancel). 

For positive-determinant coordinates, let α be the directed order of increasing new x and β that of decreasing new y. The first cup bound is ordinary cup length ≤3 in α. The swapped-coordinate cup bound is precisely ordinary cup length ≤3 in β, because swapping axes reverses orientation and reversing the order again reverses it. The common negative-slope cup bound d≤1 says there is no ordered triple of positive orientation appearing in both α and β. These are necessary; we need not prove that every such pair is geometrically achievable.

For the fixed P, restrict both orders to its old 20 labels. Their projections are strict, because the full 21-point projections would be strict. Every such order occurs in the exact 380 open angular cells cut out by old chord normals. These cells have 113 directed orders with ordinary cup limit ≤3. For each, encode the positive-ordered triples. Each old unordered triple has three possible positive cyclic orders, uniquely identified by its first label. Two masks disjoint means no common ordered positive triple. There are 910 compatible unordered pairs of distinct old cells with 79 active cells. A single cell cannot be paired with itself: it has a positive triple, for otherwise all 20 labels in that order form a cap, contrary to χ=6.

## 3. Abstract insertion relaxation is complete

In each of the 4,390 actual insertion chirotope classes, for every active old order, allow q at **every** one of its 21 insertion slots. This deliberately ignores all linear-projection feasibility inequalities. Any actual new projection giving that restricted old order has one of these slots; thus the relaxed test contains every genuine affine-axis possibility, including any angle cell variation caused by q.

A slot preserves the cup bound iff no 5-point cup can be created; because the old order has maximal cup ≤3, any forbidden new cup must contain q. In a fixed old order O_0,...,O_(n−1), precompute U_ij the longest cup in edges ending at old edge O_i,O_j, and R_ij the longest cup starting with it. For this new q, set
```
L_i=max(1,1+U_ji : j<i, orient(O_j,O_i,q)>0),
M_i=max(1,1+R_ij : i<j, orient(q,O_i,O_j)>0).
```
These are longest cups ending with O_i,q and starting with q,O_i respectively, provided the insertion slot k places O_i on its required side. Since every preceding label in the first case occurs before O_i, and every following label in the second case after O_i, neither value depends on k otherwise.

A forbidden cup of more than three edges is therefore equivalent to at least one of:
* L_i>3 and k∈[i+1,n];
* M_i>3 and k∈[0,i];
* i<j, orient(O_i,q,O_j)>0, L_i+M_j>3 and k∈[i+1,j].

For the third case both chains are disjoint except q and their concatenation is a strict cup exactly when the intervening triple is positive. This proves the interval test. Range additions followed by a prefix sum mark precisely all bad slots. For every surviving slot form the new q-involving ordered-positive-triple mask, again using the first label of each unordered triple to encode its positive cyclic order. Compare every allowed slot pair for each previously compatible old pair. They must be disjoint for d≤1. 

An independent literal DP and orientation mask construction checks all slots for a deterministic spread of 65 insertion classes (107,835 literal slot checks). It uses the full 21-label order rather than the interval formulas. All match exactly.

## 4. Result

Among all 4,390 insertion chirotope classes satisfying χ≤6, 4,188 retain at least two active old projection cells with some cup-admissible slots (maximum total surviving active slots 525). Yet **zero** have even one compatible pair of abstract inserted orders. In particular none can have a genuine pair of projected axes satisfying d≤1. The finite relaxation is therefore an exact exclusion of every real insertion q and every subsequent invertible affine reorientation, not just a numerical sample. The original arbitrary point order type and any possible exact old chord parallelism involving q do not matter: the old restricted orders must still be strict, and all slots were allowed without geometric feasibility.

The authoritative replay regenerates every arrangement cell and orientation-class bank, then proves this stronger exclusion. The proof deliberately does not claim projective-orbit extension exclusion, arbitrary 20-stock extension exclusion, or universal ES.
