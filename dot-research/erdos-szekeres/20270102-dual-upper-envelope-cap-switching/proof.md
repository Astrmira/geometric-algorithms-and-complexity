# Dual upper-envelope switching for actual maximum caps

This is a general real-geometric lemma about ordinary planar cap chains. It is independent of the signed sector and of the external interweaved-lacing existence theorem. It gives an exact sufficient condition to uncross a nested laced pair, not a claim that all such pairs meet it.

Let P be an actual planar GP stock with distinct x coordinates, ordinary cap length at most m edges. For each label p=(x_p,y_p), write its dual line

    L_p(t)=y_p-x_p t.

For an actual directed x-increasing cap C=(p_0,...,p_m) with strictly decreasing consecutive slopes t_i=slope(p_i,p_(i+1)), its convex piecewise-linear dual upper envelope is

    F_C(t)=max_{p∈C} L_p(t).

As t scans from +infinity to -infinity, its successive active lines are precisely p_0,...,p_m, switching at t_i. This follows because at t_i the two adjacent dual lines intersect, and the strict decreasing primal convex-chain slopes put every other label of that chain strictly below their common dual value. Conversely any such upper-switch path along actual dual lines with strictly decreasing switch abscissae and strictly increasing primal x labels is a genuine ordinary cap. General position ensures no three dual lines concur.

## 1. A transversal crossing gives a one-sided actual switch

Take two actual maximum m-edge caps A and B. At some t0 suppose their dual envelopes cross transversely, with neither switching active lines at t0. Write a=A_i and b=B_j for the active labels, and suppose A is upper immediately to the right of t0, B upper immediately to the left. Then x(a)<x(b), since their two lines intersect at t0 and L_a-L_b=(x_b-x_a)(t-t0).

The active-interval condition implies the last edge of the prefix A_0,...,a has slope strictly greater than t0 (unless the prefix has one vertex), while the first edge of the suffix b,...,B_m has slope strictly less than t0 (unless the suffix has one vertex). The actual primal edge a->b has slope exactly t0 and increasing x. Thus

    A_0,...,A_i=a,b=B_j,...,B_m

is a real strict cap, of i+1+(m-j) edges. There are no repeated labels because the new edge strictly increases x, all earlier labels of A are before a and all appended B labels after b.

By maximality of m, necessarily

    i+1 <= j.

If equality holds, the switched actual cap is itself maximum. The opposite crossing orientation gives the symmetric assertion. A strict index gap greater than one need not give a maximum cap; no replacement of the missing edges is assumed.

## 2. Sharing an active segment gives an exact bidirectional swap

Suppose the two envelopes share a nonempty open segment on the same actual line p, and p=A_i=B_j. Choose t0 strictly inside that common active interval. Each actual prefix into p has final slope >t0 and each actual suffix out of p has initial slope <t0, with empty prefix/suffix edges interpreted as vacuous. Consequently swapping their suffixes at p gives two genuine caps of lengths i+(m-j) and j+(m-i). Both are at most m, so i=j and both are exactly m. This handles genuine common-line overlap, rather than just two caps having a common vertex whose active slope intervals do not meet.

## 3. A real uncrossing criterion for nested ordinary laced caps

Now suppose ordinary cup length is at most 2 edges as well. For two distinct sources s1<s2 of actual maximal m-edge caps in P, the connecting edge cannot universally prepend, or it would extend the second cap. The no-four-cup property guarantees that it universally appends, so their actual incoming ordinary lengths satisfy r1<r2. For two distinct terminal labels q2<q1 of such maxcaps, their equal maximum incoming-rank row edge universally prepends, so their actual outgoing ordinary cap lengths satisfy t(q2)>t(q1).

Suppose both actual caps s1..q1 and s2..q2, with nested endpoint order s1<s2<=q2<q1, are ordinary laced (incoming(source)+outgoing(terminal)>=m-1). Either of the following additional genuine geometric circumstances suffices to produce actual maximum caps s1..q2 and s2..q1:

* Their dual envelopes share a nonempty active interval on the same actual line, as in §2.
* Their dual envelopes have two transversal crossings of opposite switch directions, one where the A-to-B switching inequality of §1 is tight and one where the B-to-A inequality is tight.

The two newly switched caps remain laced: the first receives q2 with strictly greater outgoing length than q1, and the second receives q1 but has strictly greater incoming source length than s1, whose original cap already satisfied the lacing condition. Thus they interweave in the ordering s1<s2<=q2<q1. The swaps use actual dual intersections, equivalently actual primal edges and witnessed strict slope turns. No assertion is made that arbitrary nested curves possess these tight crossings or a shared active segment, or that an arbitrary graph matching of laced caps is increasing.

## 4. Connection with the signed negative-tail lemma

The physical negative-tail uncrossing of negative-tail-monotone-uncrossing-and-reversed-filtration.md gives an independent stronger switch in an exact common original rank layer, because all negative edges universally append. The present dual condition applies to all actual cap edges including their positive prefixes without assuming their orientation. It distinguishes tight dual crossings from arbitrary intersection of polygonal cap chains. It may support a new attack on interweaving, but no full solution of Baek's conjectural general k-pair statement or of the signed arbitrary-b problem follows from these sufficient conditions alone.