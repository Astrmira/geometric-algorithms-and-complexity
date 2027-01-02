# All-up arbitrary-cut paths without rising gaps: descending stacks of ascending runs

## Exact statement

In the ordinary planar full-column ETV rank setting, actual points are in general position, first-edge cup/cap lengths U<=p,C<=q count edges, and no convex (p+q)-gon. For valid middle ideals D (width<=p-1 and last width zero) write

    W(D)=(p,D_1+1,...,D_(q-1)+1),
    A_j(D)=W(D) first j rows, D remaining rows.

Actual doubles have both D,W(D) present. Full column-only labels give their actual p-cup; a q-cap between them is forbidden.

Consider a same-cut family T of actual doubles whose row-hole graph is a true tree with globally distinct cuts, each hole joining exactly two doubles and each family double's canonical holes exactly its incident edges. For each connected cut-value cluster [a,b] required below, its ordinary selector must be a cap of b-a+2 actual edges

    A_(b+1)(D*) -> A_(a-1)(D*)

at some actual cluster vertex D*, with first U>=D*_(b+1)+1 and last U<=D*_(a-1)+1 where those bounds participate in an exterior join. A selector is a partial cluster window, not an assertion of a completed exterior cap.

The new architecture is a path of distinct doubles traversed with **all width changes upward**, with arbitrary distinct cut order j_1,...,j_r, subject only to the following no-rising-gap condition:

    whenever j_(i+1)>j_i, we have j_(i+1)=j_i+1
    and h_(j_(i+1)) >= l_(j_i)+1,

where l_j,h_j are the two smaller/larger widths at each changed coordinate. (All-down traversal is equivalent by reversing the list, not changing geometric projection.) This assumption follows in particular if the path has no consecutive qualifying inward pair from the earlier gap theorem. It excludes increasing cut jumps and strict upward separation; those can instead admit the earlier one-sided or nonlocal bypass selectors under their own hypotheses.

Partition its edge cut values into maximal consecutive intervals. We show that each is a connected subpath of the original path and admits an ordinary selector. Require no exterior row hole on any mixed row label used below (automatic if the tree holes are all row holes). For every cluster wholly in the interior a>1,b<q-1, all required mixed bank boundaries are row-only; at a=1 or b=q-1 explicitly require any mixed inner/outer preimages used in the appropriate stack banks to be actual. No virtual mixed preimage is inserted. In a larger tree, the same selector theorem applies to a connected cluster that has this path architecture, under the stated outside-hole/preimage hypotheses.

**Theorem.** These clusters have ordinary selectors with no additional restriction on reversed adjacent numeric runs, strict-overlap links, or the number of runs/blocks. Hence if every cluster of a distinct-cut degree-two-hole tree has this architecture, or another established ordinary/P/S selector, the previous incidence-sink argument gives a contradiction whenever these real selections all exist. If another cluster instead supplies a genuine old-local missing resource, the rooted tree matching gives the original strict local SDR; nonlocal missing resources retain the separate counting scope. In particular a single all-up no-rising-gap arbitrary-cut path of actual doubles with the stated bank availability is impossible in the no-convex stock: selecting and joining the cluster windows gives the prohibited full q-cap. This does not address arbitrary mixed signs along nonmonotone cut paths, repeated cuts, unoccupied grid-end bank preimages, or arbitrary incidence cycles.

## 1. Actual edge ranks, run decomposition, and global availability

For actual i<j, its true rank cell (U,C) belongs to the source ideal but not the later ideal. Strict label inclusion therefore forces x-order. Nondecreasing U strips on successive actual edges force strict cap turns, since a cup would strictly decrease its first-edge U rank. The canonical slot j of D has U in [D_j+1,W(D)_j].

We use the box-support lemma of the nonlocal Ferrers bypass packet: inside the coordinate box of a globally distinct-cut tree, a label A_t(G) can equal a tree row hole H_j only at t=j. Indeed different cuts would force G_j strictly outside the two endpoint widths of that edge, by choosing its high or low support endpoint. At equal cuts the entire context except coordinate j must agree with the edge's context. All formal mixed middle shapes below stay inside this box; availability is proved by that lemma and explicit context differences when a bank cut equals a different cluster/path-edge cut. No rank statement is inferred from a missing point.

By the no-rising-gap hypothesis, each maximal rising run of the cut traversal is an interval of consecutive integer cuts listed in increasing order. Consecutive runs are separated by a descent. Numeric intervals of the runs must be strictly decreasing in traversal order: after a descent from a completed consecutive interval, the next increasing run cannot enter that previous interval without repeating one of its already-used cuts. By induction every later run is strictly below the immediately preceding one. Thus maximal consecutive value clusters consist of contiguous lists of runs with no gaps between their numeric intervals, so each is a connected subpath.

Within an ascending run, call a consecutive internal link at j,j+1 equal when h_(j+1)=l_j+1 and strict-overlap when h_(j+1)>l_j+1. Call the whole run an **equal run** if all its links equal (a singleton is equal), and a **complex run** otherwise. A complex run has at least two maximal equal blocks and length at least two. Partition each value cluster into units in traversal order: every complex run is one unit; every maximal consecutive list of equal runs is one **stack** unit. Because their value intervals strictly descend and the cluster itself has no inactive cut, the units have adjacent numeric intervals in reverse order (higher-value unit traversed first). Two neighboring units cannot both be stacks.

For a stack unit [a,b], all active coordinates in that interval change from their own l_j to h_j once, but its equal runs are traversed in descending numeric intervals. At every numeric internal adjacent pair j-1,j we have

    h_j <= l_(j-1)+1.

Inside an equal run there is equality. Across a reversed run boundary, row j already takes h_j at the actual path state before row j-1 is raised, so validity of that shape gives h_j<=l_(j-1). This distinction is responsible for the new connector theorem.

## 2. Arbitrarily many reversed equal runs: one true connector

Let E,F be the actual initial and final doubles of a stack [a,b]. They differ only in this interval, with E all low, F all high there. Consider the **single** connector

    R=A_(b+1)(E),     L=A_(a-1)(F).

Outside rows a,...,b+1 they agree. At the two outer rows the difference is strict by middle validity:
* row a has widths E_(a-1)+1 (or p at a=1) and h_a;
* row b+1 has widths l_b+1 and the common D_(b+1) (zero at b+1=q).
At every internal row j in [a+1,b] their widths are l_(j-1)+1 and h_j. These are equal inside an equal run and strictly ordered at the first row of a higher numeric run following a reversed run boundary. Thus R strictly contains L. The real connector's rank row z is one of the starts of those numeric runs (including a) or b+1. Its U range is

    [h_z+1,l_(z-1)+1]

at an internal run boundary, with the analogous fixed width or p at z=a and lower fixed width plus one at z=b+1.

For any such z there is an actual stack double D_z: the traversal vertex after all runs with values >=z have finished their changes, before those below z begin. Its active coordinates are high at z,...,b and low at a,...,z-1. At z=a it is F; at z=b+1 it is E. We construct the true cap selected by the actual rank row z, not a freely chosen favorable connector.

**Upper fixed-cut bank.** Starting from A_(b+1)(D_z), lower the active coordinates b,b-1,...,z one at a time to their E-values, staying at the same cut b+1. This has b-z+1 edges and reaches R. The successive U strips are [l_j+2,h_j+1]. They fit in nondecreasing order as j descends, precisely because h_j<=l_(j-1)+1. Its last U, if present, is <=h_z+1 and therefore <=the connector's first possible U.

**Lower fixed-cut bank.** From L=A_(a-1)(F), lower coordinates z-1,z-2,...,a to their E-values, at the fixed cut a-1. This has z-a edges and reaches A_(a-1)(D_z). The strips [l_j+1,h_j] again fit since h_j<=l_(j-1)+1. Its first U, if present, is >=l_(z-1)+1 and therefore >=the connector's largest possible U. Thus the true connector joins the two actual banks into a cap of

    (b-z+1)+1+(z-a)=b-a+2

edges. Empty upper/lower bank cases just use R/L as the respective endpoint. The first U satisfies the ordinary upper boundary lower bound D_z(b+1)+1 (upper first edge >=l_b+2 if present; otherwise the connector at b+1). The last U satisfies the lower boundary upper bound D_z(a-1)+1 when a>1 (lower final edge <=h_a if present; otherwise the connector at a). Hence this is the required ordinary stack selector.

**Validity and actual labels of both banks.** All middle mixtures used in lowering are valid: to lower any coordinate to its smaller target, its affected lower neighbors have already been lowered in numerical descending order (or were fixed to the valid target); its upper neighbor is not decreased at that instant. The target shapes E and D_z are valid. Each mixture stays in the tree box. Its bank cut is a-1 or b+1, outside the stack interval, so it cannot equal any stack hole by the box-support lemma. At a value cluster boundary there is no tree edge at the immediately adjacent exterior cut. At an adjacent unit within the cluster, maximality of the stacks means that unit is a complex ascending run. If its upper-side interval begins at b+1, that complex run preceded the stack in traversal and has at least two cuts. The tree hole at b+1 occurs before its next coordinate was increased; every stack mixture has that next coordinate already high, so it cannot support this same-cut hole. If the lower complex interval ends at a-1, that run follows the stack in traversal and its hole at a-1 occurs after one preceding coordinate of that run was increased; every stack mixture still has that coordinate low. Again same-cut equality impossible. All other outside-cluster/path holes at different cuts are excluded by the box-support lemma. The explicit no-exterior-row-hole hypothesis handles holes outside the tree. Thus in the grid interior both banks consist of actual row-only labels; if the fixed bank cut is 0 or q, their mixed actual inner/outer preimages are the explicitly required extra hypothesis. This is not an occupancy deduction merely from a missing row hole.

This one connector handles stacks of any number and widths of reversed ascending equal runs, including two reversed adjacent equal blocks and a single ordinary ascending equal block.

## 3. A complex ascending run has a selector with one optional exterior truncation

Let an individual complex run cover numeric interval [a,b]. It has at least two ascending equal blocks, separated by strict overlaps. For a block [c,d], with its actual initial and final doubles E,F, put R=A_(d+1)(E), L=A_(c-1)(F). Its equal links cancel all internal rows; the actual R -> L rank has just HIGH row c or LOW row d+1. Both connector endpoints are actual. At an internal block boundary neither respective endpoint's incident hole is there. At the first block of a complex run, its top cut d+1<=b is internal rather than the potentially problematic outer upper cut; at the last block its lower cut c-1>=a is internal. Their prior/following actual doubles cannot have a tree hole at these connector cuts except the designated canonical neighboring-cut positions, which are not at these endpoint choices.

The standard equal-block paths are:
* HIGH selects the block's right endpoint F; the reverse upper bank A_(d+1)(F),...,A_(d+1)(E) then the connector to L forms the cap. If the next block inside this ascending run is adjacent, its first cut d+1 is a hole on F; omit the first bank label, so the truncated path begins at A_(d+1)(last double before F). Its first U>=h_d+1.
* LOW selects the block's left endpoint E; the connector then reverse lower bank A_(c-1)(F),...,A_(c-1)(E). If a preceding block inside the ascending run is adjacent, omit the last lower-bank label (its hole on E), so the truncated path ends at A_(c-1)(first double after E). Its last U<=l_c+1.

The upper strips [l_j+2,h_j+1] and lower strips [l_j+1,h_j] descend numerically by j and fit by equal links. These paths are actual by their endpoint incidences. If successive blocks choose HIGH then LOW, at their common boundary cut d,d+1 the strict overlap h_(d+1)>l_d+1 gives the strict single-row difference between the higher block's truncated lower endpoint and lower block's truncated upper endpoint. Its U strip is [l_d+2,h_(d+1)], between the preceding U<=l_(d+1)+1<=l_d+1 and following U>=h_d+1>=h_(d+1)+1. Inserting that actual edge joins the two truncated block caps into the ordinary repaired window at their shared internal double, exactly preserving the total slot count.

It follows as before that a first-block LOW selects the run's left endpoint, a last-block HIGH selects its right endpoint, or an adjacent HIGH/LOW collision selects an internal double. Pad its already constructed actual repaired window through the canonical slots of this selected double within the run; an internal double has only its two incident holes already repaired, so no exterior padding inside the entire cluster is blocked.

There is one extra precaution for an endpoint selection at a run belonging to the new reversed-run architecture. The first-block LOW window starts at A_(d+1)(E) with d<b (there is at least one later block). To reach the run's upper boundary A_(b+1)(E) it has a canonical upper padding which contains A_b(E). If A_(b+1)(E) is a hole from the preceding reverse-ordered unit, omit just that first canonical padding edge and start at A_b(E). This label is actual since E's own first run cut is a<b, and its other (preceding) incident cut is above b. The truncated cap has the same rank boundary fit at A_b(E), first U>=E_b+1. Similarly a last-block HIGH selects F and has canonical lower padding containing A_a(F), because the last block starts above a. If A_(a-1)(F) is the following reverse-unit hole, omit its last padding edge and stop at A_a(F), actual, with last U<=F_a+1. If those outer canonical labels are occupied, keep the full padding. A complex run cannot be length one, so these truncations always remove a genuine canonical pressure-free edge, never its repaired connector and never an unproved virtual label.

Thus an endpoint selection by a complex unit has a genuine ordinary window, or the indicated one-slot exterior truncation at its shared-unit end. A run's left selection always contains its upper canonical boundary overlap slot when occupied, and right selection contains its lower canonical overlap slot when occupied. We use this actual property in the next step; we do not assume a stack has the same padding property.

## 4. Resolve every neighboring-unit collision

Take a value cluster with its units in traversal order, descending numerically. Each stack has its actual selector from Section 2; each complex run its actual selector from Section 3. If any selects an internal double, all other canonical padding on that double is occupied within the cluster. It gives an ordinary full cluster window. If the first unit selects its left endpoint or the last unit selects its right endpoint, the same padding is legitimate because this is the whole cluster endpoint with no other incident hole inside the cluster. In these endpoint cases the optional complex truncation is unnecessary on the relevant outer side (there is no immediately adjacent value cut outside the cluster there).

Otherwise some adjacent pair of units selects RIGHT, LEFT in traversal order. Let their respective numeric intervals be upper [c,d] and lower [a,b], with c=b+1. They share the actual double D. Their two ordinary windows have one overlapping canonical slot: upper ends at A_b(D), lower begins at A_c(D). At least one of the units is complex, because neighboring stacks would have been merged in Section 1.

* If the upper unit is complex, its right selection's lower canonical padding contains A_c(D) followed by A_b(D), unless that last edge was already omitted by the truncation. A_c(D) is actual because this complex unit has last incident cut d>c, and D's other incident cut is in the lower interval, <c. Remove the last canonical edge if present, stopping the upper cap at A_c(D). The lower left selection begins at that exact actual label (it is not a missing start). Join once at A_c(D). The upper cap's last U<=D_c+1 and lower first U>=D_c+1, giving the true cap turn.
* If the lower unit is complex (when upper is not, or either choice when both complex), its left selection's upper canonical padding contains A_c(D) then A_b(D), unless that first edge was already omitted. A_b(D) is actual because its first run cut a<b and D's other incident cut is in the upper interval, >b. Remove the first canonical edge if still present, starting the lower cap at A_b(D). The upper right selection ends at that exact actual label, not a missing end. Join once there, with upper last U<=D_b+1 and lower first U>=D_b+1.

In either case the unchanged outer endpoints are A_(d+1)(D), A_(a-1)(D). The total number of actual edges is exactly

    (d-c+2)+(b-a+2)-1 = d-a+2,

one overlapping slot removed, with all other rank intervals and outer boundary bounds preserved. If D's canonical label at the discarded endpoint was absent, the complex cap was already one edge shorter, so the same count holds without deleting another edge. All remaining actual canonical slots of D inside the larger value cluster are present; its only two incident cluster holes lie in these two repaired windows. Pad to the full cluster. This finishes the selector theorem for arbitrary numbers of reversed equal stacks and complex runs, including the case of adjacent numeric intervals that the earlier separated-run theorem did not handle.

## 5. Full path or tree lifting

The maximal consecutive cut-value clusters are genuine connected subpaths in this all-up no-rising-gap architecture. Their value intervals are separated by at least one inactive cut. Each ordinary selector above uses actual points and exact window length, so the earlier incidence-sink theorem applies: replace each connected edge-cluster subtree by its cluster vertex adjacent to all its actual doubles, obtaining a bipartite tree. Orient every other double towards the selected double of its cluster. There is a sink double selected by every incident cluster; concatenate its ordinary repaired windows in numeric descending order with actual canonical gaps, preserving rank bounds and total q edges. If two windows meet at a single common actual boundary point, use it once. Actual full-column cup completes the forbidden convex (p+q)-gon. Other established one-sided selectors can be combined by the prior hybrid sink theorem when present in other clusters, with their precise hypotheses.

For the standalone all-up path every cluster is handled, so this gives the desired contradiction in a no-convex stock. In the strict local vacancy problem this excludes the no-resource inventory, not a claim that an arbitrary outside missing middle has become an old local neighbor. The result does not require actual occupancy of any mixed boundary preimage outside the stated grid/end hypotheses. In particular the result is not a solution of unrestricted ETV/ES.

## Exact controls

Run `node verify.js`. Formal controls construct arbitrary-cut all-up paths under the no-rising-gap condition, including descending multiple equal-run stacks, complex runs, grid boundaries with required formal preimages explicitly permitted, and separated value clusters. They verify every stack's possible connector row, valid mixed middle shapes and non-hole bank labels, all complex left/right/internal alternatives, both actual-type overlap truncation joins, exact rank strip bounds and the incidence-sink window counts. These rank-choice controls are formal necessary branch checks, not physical realizability claims.

Independent full Pascal stocks use integer separated-slope recursion and recompute all actual edge ranks using exact BigInt determinants. They verify all connectors' true rows, chosen partial cap paths, rank monotonicity, two truncation directions, and the joined actual q-cap/p-cup. Forced stocks test both orders of a complex run next to a singleton and multi-run equal stacks. In these sampled recursive full Pascal physical banks the selected complex-unit overlaps did not occur; their possible branches are checked symbolically and proved above, not asserted as physical examples. Marked row holes in the physical replay are labels avoided by the tested paths, not removed points whose original ranks are assumed unchanged. Full Pascal banks deliberately contain the resulting forbidden convex polygon.
