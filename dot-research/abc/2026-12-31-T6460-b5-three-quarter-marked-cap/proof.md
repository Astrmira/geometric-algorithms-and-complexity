# Further relative-rim cap: use direct-nonbridge outer darts and charge direct bridges separately

## Statement

For any feasible common-marked-rim polar matching-extension demand graph on m old roots (arbitrary permitted direct edge subset D), there exists a realization on the SAME marked rim with no direct old-old wires and with at most

     g(1)=0, g(2)=1, g(3)=3, g(4)=6,
     g(m)=floor((3m²−7m+2)/4) for m>=5
     (and g(0)=0)

actual paid matching pairs. This improves the previous general relative-rim outer-face cap m(m−2) to leading coefficient 3/4, for arbitrary signed nonbipartite as well as bipartite demands. It does not claim a sharp asymptotic coefficient or a free-placement analogue. It uses the already audited general relative-rim original free-compression reductions, followed by two additional counting observations: the outer face length includes at least twice its old occurrences minus its old-old dart occurrences, and physical direct-old BRIDGES can be removed for counting at price one each. No new logical contraction or unrestricted old reembedding is introduced. This gives a sharper finite bound for all-cell fixed-rim enumeration, not a polynomial-in-cell-size minimization.

## 1. Remove only physical direct-old bridges for counting

Reduce an arbitrary feasible physical input to the folded signed graph of the general relative-rim compression theorem. This graph is simple, with productive literal DAG, hidden signs all indegree and outdegree >=2, strict old predecessor-set growth along each hidden-hidden arc, and every old root still a pure logical source/sink at its prescribed disk rim mark.

In the ACTUAL FOLDED COMPARISON graph, ignoring artificial rim edges and ignoring orientation only for determining connectivity, identify old-old direct comparator edges that are BRIDGES of their connected component. These are physical graph bridges, not bridges of the abstract old demand graph H. Temporarily delete them for the numerical count; each will eventually be replaced along its original edge by one actual matched pair to recover its original direct demand. Hidden comparator sites remain at the original fixed marked geometry.

Deleting these direct wires cannot change the degrees of any hidden sign. Nor can it change any hidden literal's old predecessor or successor set: a direct old comparison arc runs from a pure old positive SOURCE to a pure old negative SINK, so it cannot be an internal passage of a directed path to or from a hidden literal. The paired arcs of a removed direct wire are just two isolated old-to-old reach mechanisms. Thus every surviving hidden literal remains productive with the same old reaches to/from the old vertices in its remaining physical connected component. Strict predecessor-set growth along hidden arcs, literal acyclicity, mate exclusion, paired sign degree conditions and nonredundancy of their physical comparators persist. In particular there is no newly redundant comparator created by deleting arcs. Each resulting component's old roots still occur on its actual exterior face, since the whole drawing stayed in the fixed disk with all old marks on the boundary.

Every remaining direct old edge is NOT a bridge of its remaining physical connected component: an edge that was nonbridge before deletion belonged to a simple physical cycle, which cannot contain any original bridge. Its witness cycle is therefore untouched. This holds even when its cycle uses hidden sites. Thus each such direct edge lies on at most ONE boundary-walk dart occurrence of the unbounded face (a plane nonbridge separates two distinct faces; the two darts of a bridge alone can border the same face). This concerns the actual reduced simple plane graph, without adding rim scaffold edges to its connectivity count. No assumption that a direct wire is nonbridge in H is relevant.

We can keep these designated bridge comparators in the actual final reconstruction (for converting to a pair) and simply separate their components for the proof. Removed direct bridges of a connected component form a forest between the remaining components, one bridge per increase in component count. Each remaining component contains at least one old site: every productive hidden site's old precursor/suffix paths avoided removed direct arcs, hence are still connected to old roots. Isolated old roots allowed.

## 2. Stronger length/degree budget on a bridge-separated component

Consider a remaining connected component with l old roots, h hidden folded sites, e physical comparison edges, f faces and at least three total vertices. Let d be its number of remaining direct old-old comparison edges (all physical nonbridges within this piece). Artificial rim edges are again omitted. All sites and cyclic sign rotations are those of the reduced embedding.

Let L be length of its unbounded FACE WALK, s_0 its number of same-sign corner breaks, O its number of old-root corner OCCURRENCES, and d_out its number of direct-old dart occurrences on that walk. Since all old roots lie on the prescribed rim, O>=l and s_0>=O: every old occurrence is a break and at least one distinct exterior occurrence belongs to each old root. Since no retained direct old edge is a physical bridge, each contributes at most one dart to the exterior walk, so d_out<=d.

The exterior walk has as many old→hidden transitions as hidden→old transitions (cyclic walk). Its outgoing darts at old sites count O, with exactly d_out of them old→old. Hence there are O−d_out old→hidden transitions and at least that many hidden-site occurrences. Therefore

                    L >= 2O−d_out >= 2l−d_out.

No whole-face simplicity is needed; repeated old or hidden visits and bridge comparisons involving hidden sites are counted as occurrences.

Let a(v) be the sign-alternation count at hidden site v, and s(f) the break count on an individual facial occurrence walk. The prior Euler identity remains

     sum_f(s(f)−2) + sum_hidden(a(v)−2) = 2l−4.

Every face has at least two breaks, triangles at least three, and hidden sites have a(v)>=2 (both signs occur). Let T_in count INNER triangles, excluding the exterior. Since its own break contribution is at least s_0−2>=l−2,

     T_in <= l−2,     sum_hidden(a(v)−2) <= l−2.

Thus splitting adds at most (l−2)/2 pairs beyond one per folded hidden site. All other inner faces have length >=4, so as before

     2e−4h <= 4l−4−L+T_in
            <= 4l−4−(2l−d_out)+(l−2)
            = 3l−6+d_out.

This is the stronger physical degree excess bound achieved by measuring old-to-hidden exterior transitions, rather than only L>=l.

## 3. Hidden-containing path budget and actual paid reconstruction

Pair incoming and outgoing arcs at every hidden sign of the reduced DAG. The total number of directed paths after pairing is at most the physical degree excess 2e−4h (hidden sign imbalance ≤degree−4, old pure source/sink ends counted twice), by the earlier proof. Every one of the d retained direct old-old comparisons is exactly two paths with no hidden sign, because its arcs go from a pure old source to a pure old sink. They cannot join any other path. Subtract them before counting hidden occurrences, obtaining

     P_hidden <= 3l−6+d_out−2d <= 3l−6−d.

Productive hidden signs have disjoint nonempty old predecessor and successor label sets. With strict growth of predecessor set on successive hidden literals along a path, each path contains at most l−1 hidden signs. Each folded hidden site occurs at least four times in this path stock (each sign at least twice, by its two indegrees/outdegrees lower). Thus

                    4h <= (3l−6−d)(l−1).

Perform the actual local sign-block split, costing at most h+(l−2)/2 pairs. Replace all d retained direct old comparators on their actual embedded edges by independent matched pairs. The resulting real pair count in this part is at most

  (3l−6−d)(l−1)/4 + (l−2)/2 + d
    = (3l²−7l+2)/4 + d(5−l)/4.

For l>=5, the coefficient of d is nonpositive, and the count is integral, yielding g(l)=floor((3l²−7l+2)/4). For l=3, use d<=2l−3=3 (simple noncrossing old direct stock), making the right side <=3.5, hence <=3. For l=4 use d<=5, giving <=6.75, hence <=6. For a part without hidden sites the same cap holds by direct-edge counting (d<=2l−3 and g(l) at least this for l>=3). The small l=2 case cannot have productive retained hidden sites by the earlier compression proof/Euler degree bound; it needs at most its one old wire conversion. In fact a single surviving direct edge between just two old sites would have been deleted as a bridge, but the upper g(2)=1 suffices. An isolated old root costs g(1)=0. No part with zero old roots remains productive.

This counts actual reconstructed pairs. A prior direct bridge, deleted only for counting, is replaced independently by one matched edge on its old actual physical edge, preserving the original pair relation as in the earlier cap. No final direct permissions are needed. All exact old reaches, full continuous projection and old rim positions are preserved.

## 4. Sum over bridge-separated parts

For any positive integers a,b,

                        g(a+b) >= g(a)+g(b)+1.

One quick proof writes q(x)=(3x²−7x+2)/4. For all integers x>=1, q(x)−3/4 <= g(x) <= q(x)+1, including x=1..4 by direct inspection. Then

     g(a+b)−g(a)−g(b)
        >= q(a+b)−q(a)−q(b)−11/4
        = (3/2)ab−1/2−11/4
        = (3/2)ab−13/4.

For ab>=3 this is greater than or equal to 1.25 and the difference integral, in particular at least one. For ab=1,2 check g(2)=1 and g(3)=3 directly. Thus the claimed inequality holds all sizes.

If removing direct bridges from one original connected reduced component leaves q parts of old-root sizes l_1,...,l_q (sum l), precisely q−1 such bridges were removed. Add one real matching pair for each removed bridge when reconstructing. Their total cost is bounded by sum_i g(l_i)+(q−1) <= g(l) by the above superadditivity. The old-root counts are disjoint between parts; no old root is duplicated by bridge deletion. Sum over originally disconnected components as well, including isolated old roots with zero cost; superadditivity implies total <=g(m). This proves the universal bound for all m. Notice that the proof does not treat the direct bridge as an articulating demand pair in H; only its actual physical edge and old-source/sink transit properties matter.

## 5. Independent additional native checks

The companion uses the same 608 actual marked stock inputs, full signed relative-rim compression and reconstruction as the preceding degree-first cap replay, and adds ONLY counting/verification of physical direct-old bridge decomposition. It detects a direct bridge by ordinary edge-deletion reachability in the actual reduced comparison-site graph (without artificial rim or orientations), deletes them only in the numerical decomposition, and verifies every remaining part's exact outer face using its retained old outward corner dart after this deletion. It counts old corner occurrences O, actual unbounded walk length L, breaks, and direct-old dart occurrences d_out; checks L>=2O−d_out and d_out<=d. It checks degree/path budget and productive strict predecessor growth in each remaining part, subtracts 2d zero-hidden paths, and compares all reconstructed component paid bounds plus original bridges to g(m). The final actual reconstructed networks still explicitly replace every original temporary direct old comparator along its genuine physical edge; no purely abstract cost estimate substitutes for the physical check.

There were 1,127 actual direct-old bridges across the 608 reduced graphs, leaving 3,756 counted components/parts (including many isolated old roots); 75 parts containing hidden folded sites. Those measured hidden parts have aggregate exterior length 760, exterior breaks 533, 35 inner triangular faces, 42 outer direct-old dart occurrences and 86 direct zero-hidden paths (so measured d=43). All inequalities hold componentwise, including d_out<=d. The sum of per-input bridge-plus-part g caps was 2,778; actual output reused the same physical reduction/expansion, 1,591 paid pairs total. All 608 actual rim networks, 1,940 actual successive rotation checks and 14,306 complete original/new old pair relations (also full truth-table) agree. This is an independent validation of the added outer-transition/bridge counting on the prior actual reductions; no new case exhaustion or capped search. The digest of the actual output rotations is unchanged from the preceding degree-first replay because bridge removal is only a numerical decomposition, while actual output always converted all temporary direct wires.

This refinement addresses the finite universal marked cap for local enumeration; no claim here of an asymptotically tight 3/4 coefficient or a general price algorithm without bounded cell sizes.
