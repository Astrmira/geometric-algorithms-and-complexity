# Explicit rational sharp stock with saturated low rank grid (all b,s)

Companion lower realization for saturated-low-sharp.md and sharp-cap-census.md. The deterministic exact control is saturated-low-control.js; its output is saturated-low-control.json. The code was executed once via an isolated JS BigInt evaluator, not a search. All 20 parameter pairs b=2,...,6 and s=0,...,3 passed full general-position, directional cup, cap-rank census and true convexity checks. The theorem below applies to every b>=2,s>=0 independently of those finite controls.

## 1. Integer positive parent stock

Construct an increasing-coordinate stock with b+1 consecutive blocks of sizes b+1,b,...,2,1. Each block is a strict B cap. For instance local block size m uses points (j,2mj-j^2), j=0,...,m-1, whose adjacent slopes are positive and strictly decreasing.

Build recursively from the final singleton. To prepend the next block, translate the already-built right stock so every point lies right of and above the new left block, and all cross slopes are strictly larger than every slope internal to either left block or entire right stock. Integer coordinates suffice: if X shifts min right x to max left x+1 and D is the largest resulting cross horizontal distance, choose an integer Y exceeding D times one plus the maximal internal slope (rounded upward) plus the difference between max left y and min right y. This is the construction in the verifier.

All mixed-parent triples are in general position by the strict cross/internal separation. On any cup, a cross edge can only occur as the last step: all subsequent right-internal edges have smaller slope. A left block is a cap, so at most one edge can precede the cross in a cup. Induction gives ordinary cup length <=2.

On a cap, after leaving a block its preceding internal edge (if any) would have smaller slope than the outgoing cross edge, impossible. Thus at most one point from each non-final block is included. Conversely any cap of this form with one point in each earlier block and a cap-prefix in the final block is valid: each earlier cross slope exceeds all later internal slopes recursively. For a parent in block i (zero based), local position j (zero based), its incoming ordinary cap cardinality is exactly i+j+1. The total maximum is b+1.

The parent stock is all B, with M=(b+1)(b+2)/2 points. It has ordinary cup length 2 and B-cap length b, so its ordinary and B outgoing ideals fill the entire [2]x[b] lattice.

For a point in block i<b, its outgoing Bcap maximum is b-i: choose a cross edge then maximal cap in the right substock, or a shorter cap within its own block. The last point of the block has no Bcup2: any successor lies in the right substock and every subsequent slope is smaller than its cross edge. All earlier points in the block have Bcup2, using an internal edge followed by a cross edge. Therefore last points of blocks i=1,...,b are exactly the b one-column types of heights b-1,...,0, with the final singleton height 0.

## 2. Tiny negative clones of the b interior parent labels

Replace each last point p of blocks i=1,...,b by s+1 points

    p_j=(x_p+epsilon*j, y_p-epsilon*j^2), j=0,...,s,

leaving all other parents singletons. This gives strict descending C caps within each cloned group. Distinct groups keep the original x/y orders and every original triple sign on distinct parents.

For a direct rational choice, let R=1+maximum absolute parent coordinate, Q=128 R (s+1)^2, epsilon=1/Q. Parents are integers. Each perturbed coordinate changes by at most delta=1/(128R); all parent projection gaps are integers at least 1, so projection signs persist across groups. For triples with distinct parents, the determinant changes in magnitude by at most 16R*delta+8delta^2<1, by bilinearity with difference vectors of original magnitude at most 2R and errors at most 2delta. The parent determinant is a nonzero integer, so its sign persists. A triple with two members in one cloned group and one from another has consecutive edge signs C,B or B,C and is automatically strict. Triples within one group are strict negative caps. Thus the complete realized stock has distinct projections and no three collinear.

Any original-coordinate cup using a C edge must use it at the start (only C then B gives a mixed cup, and C-C is cap). The remaining B-only cup starts at a cloned parent whose Bcup maximum is 1, so its total length is <=2. A cup without C edges comes from the parent stock and also obeys the bound.

In rotated coordinates, B edges in reverse order become negative slopes; a B cap becomes a rotated cup. Any rotated cup can use B-derived negative edges, followed by at most one C-derived positive edge. If it uses the final C-derived edge, its original Bcap ran from a cloned parent of outgoing Bcap height <=b-1, giving total <=b. Without that edge the cap budget is already <=b.

Any upper cap in the new stock can include multiple points of a cloned group only in its final group, because a C intragroup edge followed by a B cross edge is a cup turn. On distinct parents it projects to a genuine parent cap, hence visits at most b+1 distinct groups. It can add at most s extra vertices in its final group, so every cap has size <=b+1+s=K-1, where K=b+s+2. The lower cup of any convex polygon has at most one internal vertex by the ordinary cup length bound. Thus every convex subset has size <=K.

An actual convex subset of size K exists: choose an ordinary parent cap of b+1 vertices ending at any last point of a block i>=1, with first point in block 0. Use its chosen representatives, append all s further clones of its last point, and include one additional earlier-block point as the lower cup internal vertex. Explicitly take the first point of block 0, then one point from every intervening block 1,...,i-1, then the whole final block i cap through its last cloned group. This is a cap of b+1+s points. Take the second point of block 0 as the lower cup internal vertex: its first edge is within block 0 with small positive slope, and its edge to the right endpoint has the larger cross slope. The resulting strict lower cup shares the upper endpoints and contributes one distinct point. Thus convex maximum is exactly K.

The count is M+bs=M+b(K-b-2), as claimed.

## 3. Exact incoming cap census after cloning

For a parent at block i/local position j, its old maximum incoming cap size is i+j+1, as shown in section 1.

For a new point whose parent is p and clone index is l=0,...,s, the new maximum incoming cap size is exactly c_old(p)+l. The lower bound follows from a maximizing old cap ending at the first clone, followed by the actual intragroup C cap. For the upper bound, a new cap cannot contain two points in an earlier group: a subsequent intergroup B edge would yield a C-to-B cup turn. Before entering its final group, its distinct-parent part maps to an old cap ending p; and at most l earlier clone vertices are available in the final group.

Every cloned parent is a last block point, hence c_old(p)=b+1. Thus all M original-parent representatives have caprank <=b+1, and precisely the b*s additional clone points have caprank above b+1, in rows b+2,...,b+s+1=K-1. There are exactly M low labels, so the low grid is saturated. Every high row except the final impossible K row has b labels. The construction attains both the saturated-low theorem and the cap-only census.

## 4. Independent finite replay

The standalone saturated-low-control.js constructs integer-scaled coordinates with BigInt arithmetic for all b=2,...,6 and s=0,...,3. It verifies every triple determinant is nonzero, every required distinct coordinate pair, the two directional maximum cup lengths and C-only cup length, the full incoming ordinary cap rank of every label, and the largest actual convex polygon size.

For the latter, for each pair of x-extremes i,j it computes actual longest cap and cup with prescribed common endpoints by exact turn dynamic propagation. Their maximal interiors are disjoint because the cap lies strictly above the chord and the cup strictly below it, so the sum of cardinalities minus two gives the exact largest convex size with those endpoints. The complete replay output in saturated-low-control.json has n=M+bs, low=M, convex=K, cap=K-1 for all 20 cases.

The finite replay is a reproducible physical control, not the basis of the general sharp theorem.
