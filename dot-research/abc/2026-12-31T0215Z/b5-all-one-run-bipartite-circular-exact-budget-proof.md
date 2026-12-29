# B5 exact paid budget for every feasible one-run bipartite circular disk demand

## 1. Setting and theorem

Use the original exact signed paid-pair model with every old label on the boundary of a disk in a specified cyclic order, private actual paid poles and open wires interior, and arbitrary direct permission subset D of the demanded edges. Assume H is bipartite and the old order is a single A run followed by a single B run. Delete isolated old labels for notation (they can be restored as unattached old boundary ports in their prescribed gaps). Write

    A_1,...,A_p,B_q,...,B_1

for that order, indexing B in reverse. Thus two demand chords A_i--B_j and A_k--B_l with i<k cross exactly when j>l. If there are no edges, cost is zero. Otherwise after deleting isolates every A and B label has at least one demanded neighbor.

The interleaving-rectangle closure theorem says H is physically feasible iff every such interleaving pair has both swapped edges. In this one-run order that condition is equivalent to a staircase interval matrix: for each A_i the neighbors are an interval [L_i,R_i] of B indices, and L_i and R_i are both nondecreasing with i. We prove this equivalence below.

Let

    F = { (L_k,R_i) : 1<=i<k<=p, L_k<R_i }

be the set of *distinct* ordered endpoint-value pairs, counting duplicate L/R values only once. Let H_0 be the spanning old graph consisting of precisely the demanded H edges that lie on NO simple four-cycle of H. Then the exact optimal physical paid count for the specified circular order is

    t_opt(H,D) = |F| + tau(H_0 \ D).                    (ONE)

If rectangle closure fails, no budget realizes H in this boundary order. This is a complete formula for this order class under arbitrary permissions D, not just an upper bound, a biclique-cover relaxation, or a restricted sign/rotation inventory. It includes the previously frozen sliding interval exact theorem and the six-group twin-multiplicity threshold as special cases. It is not asserted for arbitrary multi-run orders or unrestricted free positions.

## 2. One-run interval structure

Assume crossing-rectangle closure. If a row i contains B_j and B_l with j<t<l but not B_t, use the fact that B_t is nonisolated. Let A_h be one of its neighbors. If h<i, edges A_h--B_t and A_i--B_j interleave since t>j and h<i, hence closure forces A_i--B_t. If h>i, edges A_i--B_l and A_h--B_t interleave since l>t and i<h, with the same forced edge. The case h=i was already excluded by assumption. Thus every row is a full interval [L_i,R_i].

If i<k but L_i>L_k, the edges A_i--B_(L_i) and A_k--B_(L_k) interleave and force A_i--B_(L_k), contradicting its lower endpoint. Hence L_i<=L_k. If R_i>R_k, the two upper-end edges interleave and force A_k--B_(R_i), contradicting its upper endpoint. Thus R_i<=R_k as well.

Conversely for intervals with both endpoints nondecreasing, take any existing interleaving edges with i<k,j>l. We have key inequalities

    L_i<=L_k<=l<j<=R_i<=R_k.

Therefore both swapped entries (i,l) and (k,j) are demanded. This proves the equivalence. Isolated rows or columns may be removed and reindexed preserving their remaining boundary order; they have no effect on closure, paid requirements or exact permitted wires. At construction time they are simply inserted as isolated original old boundary labels in the omitted boundary gaps.

## 3. Forced physical coordinates and their maximal bank rectangles

For each (ell,r) in F choose one associated i<k with R_i=r,L_k=ell<r. The demanded extreme routes A_i -> bar B_r and A_k -> bar B_ell have alternating boundary endpoints. By the actual physical disk crossing theorem they meet at an actual paid coordinate, and their directed literals use the same sign because both origins lie in A (opposite signs would imply an unwanted same-part edge or self reach). Consequently some actual paid coordinate h_(ell,r) has an oriented predecessor/successor bank containing both A_i,A_k on one side and both B_ell,B_r on the other. Its two sides are nonstar.

Distinct pairs (ell,r) require distinct actual coordinates. If a single coordinate served (ell,r) and (ell',r') with r<r', it would have an old predecessor A_i of upper bound exactly R_i=r and a successor B_(r'), impossible. If ell<ell', it would have an old predecessor A_(k') of lower bound exactly L_(k')=ell' and a successor B_ell, impossible. Reversing comparisons gives equality of both endpoint values whenever the coordinate is shared. The comparison is between actual paid coordinate identities, not individual literal occurrences.

Moreover the complete predecessor bank of ANY coordinate serving (ell,r) is contained in the following maximal rectangle:

    M_(ell,r) = { A_s : L_s<=ell and R_s>=r } x { B_j : ell<=j<=r }.

Indeed every old predecessor on the A side must demand both forced extreme sinks B_ell,B_r, hence have an interval containing [ell,r]. Every reachable B sink must be demanded by both forced extreme origins A_i,A_k, whose interval intersection is exactly [L_k,R_i]=[ell,r] by monotonicity. No old B-positive origin can reach that same A-side literal (it would demand a same-part edge or self reach to one of its B successors), so no other side type escapes these bounds. Each maximal M_(ell,r) itself is a true demanded rectangle and has at least two A and two B labels (the chosen i,k and distinct ell,r).

Let E_F be the union of these maximal rectangles. Then exactly

    E_F = { demanded edges lying on at least one simple four-cycle of H }.

One inclusion follows from both rectangle sides having at least two: every member edge participates in a four-cycle within that rectangle. Conversely any four-cycle has two rows i<k and two columns j<l, all four corresponding edges demanded. Then ell=L_k<=j<l<=R_i=r, so (ell,r) is in F, both rows' intervals contain [ell,r], and both columns are in that interval. All four edges of that cycle lie in M_(ell,r). This exhausts every square edge, regardless of overlapping squares.

Thus no residual edge in H_0=H\E_F can be realized at any of the |F| required distinguished paid coordinates. Indeed more generally every paid bank containing a residual edge is a star or neutral: a nonstar complete bank would supply a four-cycle containing the edge, contrary to its residual definition. For every residual edge outside D a physical reach route must contain some paid coordinate, because a direct wire is not permitted. Choose the unique center of every such nontrivial star bank, or one endpoint of a neutral single-edge bank. These at most (number of coordinates distinct from all forced h_(ell,r)) old labels cover H_0\D. Therefore every actual plane realization has

    t >= |F| + tau(H_0\D).

The argument counts actual disjoint coordinates; an optional old direct wire on a crossing-required demand cannot avoid the forced private meeting, since interleaving actual paths cannot meet at distinct old endpoints or old internal vertices.

## 4. Compressed endpoint directed grid

For the matching upper bound build a logical directed grid directly on distinct endpoint values, rather than the larger row-interval grid.

Let r_1<...<r_R be the distinct upper endpoints R_i, and ell_1<...<ell_L the distinct lower endpoints L_i. Let

    I_x = min { i : R_i=r_x },
    K_y = max { i : L_i=ell_y }.

They are strictly increasing sequences of row-run boundary indices. Include the logical grid point (x,y) if and only if

    I_x <= K_y,     ell_y <= r_x.                      (G)

This is equivalent to at least one row interval-index pair i<=k having R_i=r_x,L_k=ell_y and a nonempty common column interval. Draw directed unit lattice arcs west (x,y)->(x-1,y) and north (x,y)->(x,y+1) whenever both endpoint grid points are present. Grid axes use ordinary increasing x,y directions. There are no other internal arcs. They form an acyclic directed lattice graph.

For old source A_i attach its input to

    s_i = (x(R_i), y(L_i)).

This point is valid by (G) using i itself. For old B_j attach the sink bar B_j from point

    b_j = ( min{x:r_x>=j}, max{y:ell_y<=j} ).

It exists and is valid: B_j is nonisolated, so some original A_i contains j; the minimal qualifying R-run is no later than that row and the maximal qualifying L-run is no earlier, proving I_x<=i<=K_y, and ell_y<=j<=r_x.

The directed reach of this grid is exact. In fact for any two valid grid points u=(x0,y0), v=(x1,y1), there is a west/north directed route u->v exactly when x1<=x0 and y1>=y0. Necessity is monotone unit directions. For sufficiency first move west all the way to x1 at fixed y0: along this segment I_x<=I_(x0)<=K_(y0), and ell_(y0)<=ell_(y1)<=r_(x1)<=r_x, so every intermediate lattice neighbor is valid. Then move north to y1 at fixed x1: I_(x1)<=K_(y0)<=K_y and ell_y<=ell_(y1)<=r_(x1), so every intermediate neighbor is again valid. Thus the whole route exists.

It follows that the positive predecessor set at grid vertex (x,y) is exactly

    {A_i : R_i>=r_x, L_i<=ell_y},

since precisely those source attachment coordinates have x(R_i)>=x and y(L_i)<=y. Its B-successor set is exactly

    {B_j : ell_y<=j<=r_x},

since b_j has x<=x and y>=y iff those value inequalities hold. In particular its bank rectangle is precisely the maximal possible interval rectangle of Section3. And an old source A_i reaches sink B_j exactly iff L_i<=j<=R_i, recovering the desired H.

## 5. Remove all nonforced grid points as actual old ports

Classify the valid points (x,y) with endpoint pair (ell_y,r_x).

* If ell_y<r_x and I_x<K_y, this pair belongs to F, choosing i=I_x,k=K_y. Retain exactly one paid coordinate at this point. Its bank is the maximal rectangle M above, with both sides at least two. Conversely every pair in F gives such a grid point, so these are exactly |F| private paid coordinates.
* If ell_y<r_x but I_x=K_y=i0, the nonforced group represents just one diagonal row: any i with R_i=r_x is >=I_x and any k with L_k=ell_y is <=K_y, so i<=k requires i=k=i0. That row has exactly L_i0=ell_y,R_i0=r_x and no other A source is attached to this point. There is no incoming internal grid arc. The possible east neighbor x+1 has I_(x+1)>i0=K_y and is invalid; the possible south neighbor y-1 has K_(y-1)<i0=I_x and is invalid. Thus replace this point by its actual old-positive source A_i0, eliminating the source attachment arc and retaining every outgoing arc. Its own old reaches are unchanged.
* If ell_y=r_x=j then the point has no outgoing internal grid arc: a west neighbor would have smaller r than ell, a north neighbor larger ell than r. It is exactly b_j because the value j occurs among both endpoint sets, and the only old B output attached to this point is B_j. Replace this point by that actual old sink B_j, retaining all incoming arcs, including any old A source attached directly to it (these may have singleton intervals [j,j]).

There are no remaining nonforced private grid vertices. Replacements of source/sink points preserve all directed reachabilities, as they respectively remove a unique source leaf input or a unique sink leaf output with no alternate internal predecessors/successors. All retained internal logical vertices are the |F| nonstar points, with the same predecessor/successor rectangles as before. Any directed path for an edge outside E_F therefore has no internal paid vertex: it is a direct old-to-old directed connection after the replacements. The direct edge may be duplicated by another logical arc or also implied by a path through a forced vertex; delete duplicate wires and all direct edges already in E_F. This cannot change hidden predecessor banks (old-to-old arcs start at old sources and end at old sinks, never internal to a hidden prefix/suffix), and cannot delete required demand reaches outside the retained direct H_0. The resulting logical skeleton has precisely E_F mediated by |F| paid vertices, and direct old wires precisely on H_0, temporarily permitted regardless of D.

## 6. Actual disk boundary embedding of the compressed endpoint grid

The compression grid itself is an ordinary integer lattice drawing with horizontal/vertical adjacent edges, so has no crossings. The issue is whether all old source and sink attachments lie in their correct boundary order even for repeated row/column endpoint values and arbitrary nonempty staircase rows. We give explicit disjoint ray corridors to an exterior disk to establish this, and then justify the physical sign split.

For a source attachment point s_i=(x_i,y_i), its strictly southeast quadrant x>x_i,y<y_i contains no valid grid point: a later upper-endpoint run has I_x>i, and an earlier lower-endpoint run has K_y<i, contradicting (G). No unit lattice edge lies across the interior of that strict southeast quadrant either (its endpoint index would have to lie there). Thus the open ray from s_i in direction (1,-1) lies outside all remaining grid drawing. Similarly for sink attachment point b_j=(x_j,y_j), its strict northwest quadrant x<x_j,y>y_j is empty: the definition of x_j gives r_x<j, and that of y_j gives ell_y>j, contradicting ell_y<=r_x. Its open ray in direction (-1,1) lies outside all grid edges.

Both sequences of attachment points s_i (in increasing i) and b_j (in increasing j) are coordinatewise nondecreasing. Parallel rays of the same type are disjoint unless their attachment points coincide: their invariant diagonal coordinate u=x+y is nondecreasing and can be equal only if both coordinates coincide. A source ray and a sink ray have opposite directions along parallel diagonal lines. If they share the same line, the sink point cannot be strictly southeast of the source point, since that quadrant of the source contains no valid grid node. Thus rays of the two types extend away from one another, or in opposite directions from the same attachment point, and have no open intersection. If several old labels attached at one point have identical ray direction, use a sufficiently narrow fan/parallel corridor about that ray, keeping their given order. Finitely many noncoincident rays and grid edges have positive separation from the chosen truncated open ray segments away from their designated starting vertices; near a starting point the empty quadrant supplies the required disjoint fan sector. Thus all these corridors can be chosen with open interiors pairwise disjoint except designated common starting vertices.

For a concrete exterior boundary, use the transformed coordinates u=x+y,v=x-y. The finite grid drawing lies inside a large rectangle in these coordinates. Extend A rays to the side v=large positive, their boundary u coordinates increasing with i; extend B rays to the opposite side v=large negative, their u coordinates increasing with j. Any coincident fan uses a small ordered interval along that side. Choose the other two rectangle sides beyond all these ray endpoints and grid vertices. In one boundary traversal the resulting old ports occur A_1,...,A_p followed by B_q,...,B_1, as required (choose the appropriate orientation of the disk). The rectangle is a topological disk and can be mapped to the circular disk; no numerical positions beyond the cyclic order were prescribed.

When a nonforced source point is replaced by its old A_i, move that actual old source along its own designated southeast ray corridor to the boundary port, extending all its outgoing edges within the thin corridor without crossings (fan strips ending at the same old). There are no other old source attachments to this point. When a nonforced singleton-column sink point is replaced by its actual old B_j, transfer all its incoming edges through its northwest ray corridor to that boundary port, again as a disjoint fan. Other A attachments ending at that sink point, if any, extend through their own southeast corridors to their boundary old sources and become direct old-old wires through the former grid point's small neighborhood. The corridors leave disjoint sectors, so this vertex stretching preserves planarity and the specified old boundary order. Multiple incoming wires to one actual old sink or outgoing wires from one actual old source may share their proper old endpoint but do not cross. For adjacent source/sink-replaced points extend the two ends of their old direct edge in the two corresponding disjoint corridors. Unused redundant direct wires can be deleted after this procedure. These are local disk/strip operations, not an assertion that a paid vertex at a boundary old point is itself permitted.

At each retained |F| paid logical point, all incoming grid directions are east and south, and any attached old A fan leaves the point into its southeast sector. All outgoing directions are west and north, and any attached B fan enters its northwest sector. Thus the incoming and outgoing half-darts form two contiguous groups in the full cyclic rotation (both nonempty for a nonstar bank). Replace the logical vertex in a tiny disk by one actual paid pair, incoming group attached to its negative pole, outgoing group to its positive pole, and join the two poles by their actual matching edge. Because the two groups occupy contiguous rotation blocks, this replacement fits the disk without crossings. A logical arc from one paid vertex to another is now the wire from the upstream positive pole to the downstream negative pole, giving the desired forward literal arc. Source attachments use actual old A to the negative pole, sink attachments use the positive pole to actual old B; any direct logical old-to-old wire is its usual actual old conflict. All private paid poles and open wires are in the disk interior.

The exact literal reaches of this actual network are the directed grid reaches of Section4, restricted to its old sources/sinks after the source/sink replacements, and their reverse-complementary counterpart. There are no forward-to-complement orientation arcs, since every paid comparison connects the outgoing physical sign of one coordinate to the incoming physical sign of the next. Hence exact continuous old projection is H by the original literal extension semantics.

## 7. Restore the direct permission set without moving old ports

The constructed plane skeleton uses exactly one paid pair for each (ell,r) in F, and has direct old wires precisely H_0. Choose a minimum vertex cover C of H_0\D. Use the boundary-preserving old-copy operation proved in the earlier circular chord-cost addendum: keep each selected original old at its original boundary port, put the new positive copy pole just inward in its small half-disk sector, transfer its entire incident fan to that positive pole in order, and attach the old original to its negative mate and physical matching edge as a local leaf path. This works at shared old sources or sinks and with already copied neighbors, since distinct old port neighborhoods are disjoint. It adds one paid pair per selected old, not per incident arc. It removes every forbidden direct residual edge, preserves all old boundary positions/order and the plane embedding, and leaves exact old projection H by the continuous designated-value argument.

The final paid count is |F|+tau(H_0\D). Together with Section3's arbitrary-realizer lower bound, this proves exact (ONE).

## 8. Consequences and finite controls

The formula directly explains two families already isolated:

* For sliding band L_i=i,R_i=i+w with w>=2, every distinct forced pair corresponds to i<k<i+w, and the only square-free demand edges are A_1B_1 and A_mB_(m+w). They have distinct endpoints for m>=2. Thus the general formula specializes to N(m,w) plus the two extreme-forbidden indicators.
* For the two-missing-corner twin family, the two outer forced rectangles always occur, the middle-source-size-two event creates one more, and the middle-sink-size-two event makes the other middle endpoint interval have positive width, creating the fourth. All edges are square edges. Hence the exact earlier threshold 2+1_{|M|>=2}+1_{|N|>=2} follows.

The abstract biclique lower bound may be much smaller because it does not count the distinct forced physical endpoint pairs. The formula tests an actual boundary-ordered disk geometry, not an unrestricted abstract biclique cover or general free-old placement.

The independent finite replay enumerates one-run closure inventories, independently reads their actual row intervals and endpoint runs, checks every logical grid node's full source/sink rectangle, constructs the actual paid skeleton using the forced/source/sink classification, and verifies exact literal reach and maximal-bank union equals all H square edges. It independently enumerates genuine four-cycles to check that identity. It verifies that source/sink-replaced points yield exactly the residual direct edges after removing redundancies, restores a finite minimum residual cover under varied D, and checks actual physical plane rotations including an auxiliary boundary cycle (which is not a physical demand wire). It also retains repeated endpoint values, isolated old ports, disconnected row intervals and arbitrary fan multiplicities. The universal proof above is independent of this finite replay.
