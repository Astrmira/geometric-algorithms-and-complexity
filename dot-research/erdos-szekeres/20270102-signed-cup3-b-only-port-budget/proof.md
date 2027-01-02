# B-only port budget and exact equal-height witness order

This is a further analytic special case of the critical-source cover problem, focusing on actual B-ports. It provides a full deletion budget when no high B-port and no K-only port exist, and characterizes the only extra-cost pattern for this simple deletion.

Assume the original signed sector at zero slack K=b+2, true convex maximum <=K and all the rank notions of critical-source-ports-and-monotone-row-implications.md. A B-port has h=b-1 and incoming ideal I=(r,1). A K-port has a b-edge outgoing ordinary cap; throughout this note, the term eligible means either of those. A mixed root has h=b-1 and a C successor. The first-x point is a0.

## 1. An actual cap through all labels of any fixed Bheight

Fix h and consider two labels p<q of actual Bheight h. If their edge is C then any preceding triangle ending with that edge is cap, by B->C and C->C slope rules. If their edge is B, take a true Bcap of h edges starting q. When h=0 a B-edge is impossible at p. When h>=1, the turn from p->q to the first edge of the chosen Bcap must be cup, otherwise it would give h+1 Bcap edges at p. Thus this B edge itself supports an actual outgoing cup2; every preceding turn into it must be cap, to avoid four-point cup.

It follows that every edge between two equal-height labels is a universal terminal cap extension. In particular the chain of **all** labels of any fixed actual Bheight h in x order is a genuine ordinary cap. It can moreover be prepended by any point earlier than its first member: the first joining turn into the first internal edge is cap by the same universal extension property. Their actual incoming cap cardinalities are strictly increasing along the chain, so each cap-rank row contains at most one label of each height. This conclusion includes wide labels and does not assume pairwise B comparability.

## 2. Full deletion budget when every eligible port is B-type and no such port is high

Assume every K-port among T1 labels is also a B-port, i.e. there are no K-only eligible ports. Delete all B-ports, all mixed roots, and the first label a0. All maximum ordinary caps and pure Bcaps are hit: a cap from a0 is hit at its source, while any nonfirst maximal cap uses an eligible second label by the earlier dual-record argument, and hence a deleted B-port. Every actual mixed rotated b-cup has its root removed.

Except possibly a0, all deleted labels have actual height b-1, so by section 1 their incoming cap cardinalities are pairwise distinct. Every mixed root is low (it has a C successor, so cannot have incoming cardinality K). If no B-port is high either, every deleted label is in a low row. There are b+1 low rows of incoming cap cardinality 1,...,b+1. The first row contains only a0 (every later label has an incoming pair); thus even if a0 has another height, there is at most one deleted label there. Every other row has at most one deleted equal-height label. The whole deletion therefore costs at most b+1 labels.

It reduces the ordinary cap maximum to K-1 and the rotated cup maximum to b-1, with the other cup bounds inherited. In an originally overfull stock the remainder stays over the reduced central target. In particular this class reaches the desired smaller-parameter reduction without any matching or one-record-per-row assumptions in other classes. It is a deletion theorem, not an induction whose unresolved classes may be omitted.

## 3. The sole extra-cost pattern with a high B-port

Under the same no-K-only assumption, if a high B-port exists it lies in the unique high cap row c=K, and is unique there by fixed height. The simple deletion cost is thus at most b+2. If it costs b+2 rather than the target b+1, the equal-height labels selected by this deletion must occupy each of the low cap rows except possibly row one (when a0 has another height), and the high row K. There cannot be additional labels of their height because section 1 gives pairwise distinct row levels.

Consequently the equal-height h=b-1 chain ends at the high B-port q and either has K vertices including a0, or K-1 vertices with a0 before all of them. In the latter case prepend a0 by section 1. In either case there is an actual K-cap from a0 to q. It is mixed-laced because c(a0)-1=0 and h(q)=b-1.

If the no-high-fullheight condition holds, q is the earliest top label: any earlier top is non-wide, B-related in that row, and prepends q's (b-1)-edge Bcap to get height b, forcing a high non-wide fullheight root. Such a root is excluded. In fact even without that auxiliary condition an earlier top with height b would preclude a later top of height b-1 by the earlier true-convex cap-source argument.

For any later top label r of height j and any K-cap from s different from a0 ending there, its source lies before q by the true-convex touching lemma and cap-source record order. Hence the K-cap from a0 to q and the one from s to r are strictly interweaved. The actual mixed-lacing conflict of mixed-lacing-row-minimum-transfer.md (section 2, unaffected by its section-3 erratum) implies

    c(s)-1+j < b-1,   hence c(s) <= b-j-1.

This is a new restrictive source spectrum specifically at the sole extra-cost pattern of this simple deletion. For example if a top height b-2 follows q, its K-caps can only start at a0. Such a start necessarily has actual Bheight b: triangle a0,q,r must be cap to avoid q as a lower vertex for the cap ending r. Since q->r is B and h(r)=b-2, the first edge a0->q must also be B (a C-B turn would cup), and the two edges followed by r's Bcap give b edges; the joining at r is cap by non-wideness of q. Thus in this case a0 cannot itself be one of the height-(b-1) chain labels.

This constrains but does not eliminate the high B-port extra-cost case.

## 4. Mixed roots versus nonmixed wide B-ports

A nonmixed B-port has height b-1 with no C successor. If it is non-wide it is unique of this kind and must be the last label of height b-1: any later equal-height label cannot have a C edge from it (no C successor) and a B edge into that latter full-height-(b-1) Bcap would prepend by non-wideness and exceed its own actual height.

Let q be a nonmixed **wide** B-port, and p a mixed root of height b-1 preceding q. Since q is wide, p.y<q.y; since q has no C out, every later label lies above q. For any C successor w of p, one has w.y<p.y<q.y, so w must precede q. Its C predecessor p makes it non-wide. The edge w->q is B (q is wide). Prepend w to q's witnessed Bcap of b-1 edges by non-wideness of w, obtaining a full Bcap of b edges. Thus every C successor w of p is a non-wide fullheight root.

There is at most one such root U by equal-type B-rank separation and the absence of any C out from a fullheight root. Therefore all mixed roots preceding this q must have the **same unique C successor U**, with p<U<q and c(p)<c(U) (the C edge appends any cap). In particular if no such U exists, every wide nonmixed B-port precedes every mixed root. These are actual successor and relative-position facts, not just counts.

## Remaining scope

The preceding simple deletion fully handles the no-K-only/no-high-B-port graph subcase. The high-port saturation spectrum and mixed-root order may help charge the single extra unit or understand the K-only transitions in the general critical-port matching. They are not a proof that every signed sector stock has one of the solved graph patterns. All deleted objects here are actual labels and all budget claims are witnessed by actual chain arguments.
