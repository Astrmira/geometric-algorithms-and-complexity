# Common-(1,1,2): exact order-convex critical-prefix cut dual and jump-debt budget

## 1. Scope and geometric reduction

Use a finite general-position planar stock with strictly ordered x coordinates and two slope thresholds l<h, neither met by a segment. L, M, H are slopes below l, between l and h, and above h. Orient H comparisons left to right. Their physical reach relation is transitive: in the coordinates (x,y-hx), H is strict two-coordinate dominance. Write H(u,w) for the maximum number of edges of an H chain from u to w (zero at u=w, minus infinity if unreachable). In the stated window every H-only two-edge cup is prohibited, so the slopes of any H chain strictly decrease. These chains are descending-slope angular caps; the recurrence used here is the same H-chain recurrence as in the common-(1,1,2) window. In the actual window under consideration the six directional bounds are (3,3,b,1,1,2), and maximum convex polygon size is K=b+2. A strict increase in a chain's number of H edges gives the corresponding increase in the H part of its directional path.

The critical-prefix collection comprises all pairs (u,w) with either

* rank score H(u,w)+Lcupout(u)+Mcapout(w)=b;
* polygon score H(u,w)+max_z[U(u,z)+LM(w,z)]=K,

where U is maximum ordinary increasing-slope lower chain with designated endpoints, LM is maximum decreasing-slope chain of L/M edges with designated endpoints, and Lcupout and Mcapout are the corresponding one-sector directional ranks from a root. In the polygon formula the upper chain has its H prefix then LM tail. The usual empty chain conventions apply. Include EVERY maximum H chain for each such pair, not one representative. The endpoint score must be a genuinely possible physical maximum, not a generic abstract score surrogate. All paths discussed below refer to these true H prefixes.

This packet's cut theorem is actually valid for an arbitrary finite transitive directed poset H and arbitrary given family of critical pairs with their complete longest-chain paths. Its application to directional geometry uses the exact critical-prefix characterization above. If a deletion hits every original critical prefix, every originally maximal directional b-path or convex K-polygon loses a vertex. Conversely a remaining maximum witness would have been an original maximum witness; thus the residual bounds are b-1 and K-1. In this proof no auxiliary L/M tail deletion is needed. Hitting all prefixes is sufficient, not necessary, for general geometric deletion: deleting an auxiliary tail may work much more cheaply. In particular, a lower bound on the restricted prefix problem is NOT a lower bound on all possible geometric deletions.

An active physical vertex belongs to at least one critical prefix. V is their set. An actual edge p->q is critical if it belongs to at least one such prefix. It is an H cover: inserting an intermediate H vertex would contradict maximality of the critical path. A vertex or edge is tested exactly by H(u,v)+H(v,w)=H(u,w), or H(u,p)+1+H(q,w)=H(u,w), with all distances finite. Let S and T be the sets of critical sources and terminals.

## 2. Exact order-convex state criterion

Given allowed active physical vertices W and nonnegative integer costs w_v, minimize the cost of C subset W hitting all critical prefixes, subject to H-order convexity on V:

    p,q in C and p <_H v <_H q, v in V => v in C.

This is a relaxation of the earlier H-antichain separator: comparable selected vertices are permitted, and all active vertices between them must also be selected. It is not the completely unrestricted hitting problem. Crucially an order-convex C need not have size at most six. The separate debt bound in Section 5 is needed for that conclusion.

Encode each active vertex by state 0 (before the selected block), 1 (selected), or 2 (after), and Boolean a_v=[state>=1], b_v=[state>=2]. Here logical b_v is not the global geometric b. Introduce the hard implications

    b_v -> a_v                         local
    a_p -> a_q, b_p -> b_q              for all p <_H q in V
    b_q -> a_p                         for every actual critical edge p->q
    a_v -> b_v                         if v is not allowed.

Force b_s=0 for every s in S and a_t=1 for every t in T. The selected set is exactly a_v=1,b_v=0.

Necessity. Let an order-convex C hit all the specified paths. Every unselected active v lies on a critical path. On that path there is a selected vertex either before or after v, strictly in the H order. Both alternatives cannot hold, even if witnessed on different critical paths: then v would lie between two selected vertices, contrary to order convexity. Its state is therefore well defined independently of path choice. For p<_H q with states decreasing, either p is selected and q is before a selected successor, p is after a selected predecessor and q is selected, or p is after a selected predecessor and q is before a selected successor. The two selected vertices in the respective cases enclose the unselected vertex or vertices; order convexity forbids each case. Thus both monotone implications hold. A critical edge lies on a true critical path and cannot go from before directly to after: monotonicity would mean no selected vertex on the entire path. Source and terminal force conditions follow on a path that begins/ends there. Local and permission implications are immediate.

Sufficiency. Along every H chain the states are nondecreasing. A path starts in 0 or 1 and ends in 1 or 2. A path avoiding state 1 must contain an actual critical edge 0->2, which is prohibited. This includes a length-zero path, whose single vertex is forced selected. Selected vertices between two other selected vertices are forced state 1 by monotonicity. Thus the assignments and feasible physical order-convex separators are equivalent. A vertex can be selected at most once regardless of how many critical paths contain it.

For comparison the stronger antichain problem is given by replacing both same-layer H implications by a_p -> b_q for all p<_H q. Together with the local implication it enforces strict separation of selected vertices while preserving the analogous exact path-state proof.

## 3. Direct physical-capacity maxflow dual

Build a directed network on the two logical nodes a_v,b_v for each active physical vertex plus sigma,tau. Hard implications have capacity INF=1+sum_{v in W}w_v. Add sigma->a_t and b_s->tau of capacity INF for every forced terminal/source respectively. For each allowed v add the single paid arc a_v->b_v, capacity w_v. Forbidden vertices already have this arc as a hard implication.

A hard-only directed sigma-tau path is an exact impossibility certificate: the implications force a forbidden true/false clash. If there is no such path, the hard reach closure of sigma defines a finite cut (all its outgoing crossing arcs are paid). A minimum cut costs less than INF and hence crosses no hard arc. Its source-side truth assignment obeys all hard constraints. Paid arcs cross precisely at selected physical vertices; the cut value is their exact cost. Conversely each satisfying truth assignment gives this cut. This proves equality of min-cut and optimum physical order-convex separator, including costs zero and unequal positive costs. The same construction works for the antichain implication graph.

This is a direct mincut, not the earlier offset-flow representation requiring subtracting a baseline. Integral maximum flow decomposes into sigma-tau unit paths after removing any flow cycles; capacities are checked on ORIGINAL directed arcs, not raw residual arcs. Each path yields an implication chain using at least one allowed paid arc. If a feasible separator chose none of those paid vertices, all paid implications along that path would hold (a_v<=b_v for an unchosen v), giving a hard contradiction. Thus every feasible separator must intersect the paid physical labels of each packed path.

There is exactly ONE paid arc per physical vertex. With unit weights its capacity is one, so the packed paths' paid vertex sets are disjoint, even if they share unpaid vertices, hard implication edges, or endpoint logical nodes. A path can be chosen simple, hence its own paid labels have no repetition. With integer w_v, v is used by at most w_v packed paths, giving the exact weighted certificate. The path decomposition is a packing of reverse implication certificates, NOT necessarily a collection of disjoint original critical H prefixes: hard forward H implications are legal inside the dual. Consequently it does not purport to prove a Menger theorem for unrestricted geometric deletions.

In the physical six-rank window, an internal H vertex has a strict H predecessor and successor. Every H-antichain of such vertices has at most six points. Its comparisons all lie in L/M. A three-edge increasing-slope chain in that antichain followed by the rightmost vertex's H successor would be a prohibited four-edge ordinary cup. A three-edge decreasing-slope L/M chain, traversed in reverse starting from its rightmost vertex, can be preceded by an H-forward edge from an H predecessor of that vertex; this is a prohibited four-edge path in the second directional window (H forward, L reverse, M reverse). The predecessor cannot coincide with another antichain member. Hence induced ordinary cup/cap ranks are at most 2 each; the standard cup-cap bound (binomial(4,2)) gives 6. Thus any one integral level of a strictly H-increasing potential on internal points contains at most six physical vertices. If a finite optimal order-convex separator actually has unit cost at most six, or any other certificate proves a feasible unit-cost cut that small, then the physical rank and polygon maximum truly decrease as in Section 1. No such size conclusion follows from order convexity alone.

## 4. Exact phase packing certificate

Here is a particular useful labelled certificate in the previously constructed stationary two-phase banks. The following argument concerns their labelled critical graph: each displayed comparison is a true critical edge; the relevant actual critical source set is X, Btop, B0:0, B0:1, XA:0. The upper cut on those five source vertices is order convex, since all active vertices in any open H interval between two of those sources are themselves source vertices in this list. For the internal-only cut the antichain B0:0,1,2 plus XA:0,1,2 is sufficient; X and B_m:0 have no H predecessor/successor, respectively. These are the exact phase-table conditions used by this certificate. The accompanying replay verifies each of them directly from the actual integer phase coordinates for the listed parameter values, without assuming abstract paths are geometric.

For m>=4 the following five forward-labelled union-critical walks certify unrestricted active cost >=5 by reversing them and using the paid arcs at their physical vertices:

1. B_0:0 -> B_1:0 -> ... -> B_(m-1):0.
2. B_0:1 -> B_1:1 -> ... -> B_(m-1):1.
3. Btop -> B_0:2 -> ... -> B_(m-1):2 -> B_m:0.
4. XA:0 -> A_0:0 -> ... -> A_(m-2):0 -> B_m:1.
5. X -> XA:1 -> A_0:1 -> ... -> A_(m-2):1 -> B_m:2.

Every walk begins at a forced source and ends at a forced terminal; the paid vertices of the five walks are pairwise disjoint. Its reversal is a valid implication certificate (paid a->b, then reverse critical b->a, until the source's b). Thus cost is exactly 5 in this phase table. The displayed walks need not each coincide with a single original maximum prefix.

For the internal-only lower bound of six, the following six walks suffice; all have terminal B_m:0, so share an unpaid endpoint. X is another shared unpaid endpoint. Ranges in A begin at A_1 where indicated.

1. B0:0 -> B1:0 -> ... -> B_(m-1):0 -> B_m:0.
2. B0:1 -> B1:1 -> ... -> B_(m-1):1 -> B_m:0.
3. Btop -> B0:2 -> A1:2 -> ... -> A_(m-2):2 -> B_m:0.
4. XA:0 -> B1:2 -> ... -> B_(m-1):2 -> B_m:0.
5. X -> XA:1 -> A0:0 -> A1:0 -> ... -> A_(m-2):0 -> B_m:0.
6. X -> XA:2 -> A0:1 -> A1:1 -> ... -> A_(m-2):1 -> B_m:0.

Their internal paid labels are disjoint. Again the six-bank antichain upper cut attains six. This is a combinatorial all-m certificate conditional only on the displayed phase-table hypotheses; the native replay verifies the actual geometric hypotheses at m=4,6,10,14 (small mode 6,8). The replay further finds strictly central separator cost 9 in the stationary phase controls tested, with exact dual packing, showing that order-convex relaxation does not automatically repair the central obstruction. We do not use finite controls to assert a universal geometric stationary-table theorem beyond the established phase family.

## 5. Quantitative jump-debt certificate for sparse positive jumps

Let f:V->Z be any strictly H-increasing integer potential. Suppose every actual critical edge p->q satisfies

    1 <= f(q)-f(p) <= 1+g

for some nonnegative integer g. Let L<=U be integer boundaries with all forced sources below L and all forced terminals above U. Allow precisely the active vertices at levels L through U, inclusive, and suppose the band is internal (it is automatically so if no critical endpoints lie inside it). Define for every band vertex v its nonnegative jump debt

    pi(v)=max{0, f(v)-f(p)-1 :
       (p,q) is an actual critical edge,
       both p,q are in the band,
       and v=q or v<_H q}.

The maximum of the empty set is zero. Since f(v)<=f(q), each pi(v)<=g. This is a geometry-dependent local charge to a physical paid vertex, not to a separately counted edge occurrence. Let B=sum_{band v}(1+pi(v)) and D=U-L-2g+1. If D>0, then

                 exact min order-convex prefix cut <= floor(B/D).           (1)

In particular, since each internal level has at most six physical points, writing h=U-L+1,

    sum pi(v) < h - 14g

is a sufficient condition for a real deletion of at most six points reducing both maxima. This is useful when positive jumps exist but their actual physical influence is sparse; it does not require stationarity, a common endpoint offset, or absence of projected positive cycles.

Proof. The band is itself a feasible order-convex separator: every path starts below and ends above, and its critical jumps are at most g+1; D>0 implies U-L>=2g, preventing a single jump from below to above. The previous integral-flow dual is therefore finite. Choose any simple unit sigma-tau certificate path in its decomposition. Regard each logical node of v as carrying potential f(v). Initial forced terminal a has f>U, final forced source b has f<L. Among occurrences before the first level <L, take the last node with level >U; the intervening segment after that occurrence and before the first <L stays entirely within the band. No paid, local, or forward H arc can decrease f. Each of its two boundary-crossing arcs must therefore be an actual reverse critical arc b_q->a_p. Entry into the band is an a-node of level >=U-g; exit from the band is from a b-node of level <=L+g. A direct jump from above to below is impossible by D>0 and the critical jump bound.

Inside the segment all a->b arcs are paid, since the only free same-layer forward arcs are H arcs and all vertices inside are allowed. Starting at an a-node and ending at a b-node requires at least one paid arc. The first paid arc a_v1->b_v1 is reached by only forward a-layer H arcs (possibly none); f(v1)>=U-g. After the last paid arc a_vk->b_vk, the path follows only forward b-layer H arcs to the exit; f(vk)<=L+g.

Between consecutive paid arcs at v_i and v_(i+1), the path starts in the b-layer, follows zero or more forward b-layer H arcs to q, leaves that layer by one local b_q->a_q or actual reverse critical b_q->a_p, and then follows zero or more forward a-layer H arcs to v_(i+1). There cannot be a second b->a transition without another intervening a->b paid arc. H transitivity gives either q=v_i or v_i<_H q; likewise p=v_(i+1) or p<_H v_(i+1) (use p=q for the local case). In the local case f(v_i)-f(v_(i+1))<=0. For a reverse critical arc both p and q lie within the band, and

    f(v_i)-f(v_(i+1)) <= f(v_i)-f(p) <= 1+pi(v_i).

Telescoping these inequalities and adding the last paid unit yields

    sum_{i=1}^k (1+pi(v_i))
       >= f(v1)-f(vk)+1 >= U-L-2g+1 = D.

A certificate may have paid arcs elsewhere in the band before/after this chosen segment; they only increase its total charge. Each physical v can occur at most once on this simple path and at most once over all packed paths because of the unique unit-capacity paid arc. Summing the charge over the entire decomposition gives maxflow times D <= B; (1) follows by integral mincut duality. Since B<=6h+sum pi, the strict stated inequality gives B<7(h-2g)=7D, hence integer cut cost <=6. The old H-antichain bound alone would not yield this result since the computed cut may include comparable vertices.

## 6. Actual exact replay

The accompanying replay uses only exact BigInt geometric determinants/comparisons and integer ranks, plus direct integral maxflow. It regenerates every indicated critical pair/edge and all active vertices, verifies physical maxflow/mincut equality, the admissibility and convexity of the selected set, original-arc path certificate validity and unit/weighted physical usage, and independently recomputes all longest H distances on the depleted stock. It also recomputes both full directional and maximum convex-polygon ranks after deletion rather than trusting the cut objective. At <=16 active vertices it independently enumerates all physical subsets, with and without the relevant order restriction. Native tests use the full rank, H-in length, reverse-beta length, and averaged integer potentials, with g measured from the actual edge table.

A genuine seven-point serial window has no antichain separator even when all active vertices are allowed, but has order-convex optimum two; the independent subset check and weighted variants certify this difference. The phase controls distinguish unrestricted active, internal-only, central-only and antichain costs. The hybrid and actual canonical rank banks give full six-cut controls. The original sparse-jump polygon-only counterexample is stretched at its two source parents and two terminal parents with H-cap microclusters: the replay verifies the actual physical coordinates, general position, six directional bounds, and convex size. These are nonstationary positive-jump controls, not abstract graph examples: g=1 and a single positive unit of pi across the selected band, yielding exact cost two and a valid debt bound two. They demonstrate that the estimate can be useful even in the presence of genuine source offset inconsistency. See machine-readable native output for all the exact finite sizes and certificates.

Run:

    node replay.js small
    node replay.js default

No conclusion that the full common-(1,1,2) extremal problem is closed is made. The debt budget is a new sufficient condition. Bounding debt or finding an appropriate band/potential for every physical stock remains an open direction. The stationary positive-cycle banks are explicit obstructions to a universal central-only reduction.
