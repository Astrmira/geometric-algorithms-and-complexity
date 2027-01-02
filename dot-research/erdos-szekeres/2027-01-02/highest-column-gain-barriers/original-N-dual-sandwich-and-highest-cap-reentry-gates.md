# Tighter original N dual sandwich and general actual highest-cap reentry gates

This is an independent extension of the extreme low-R-W highest-cap reentry proof and the general rank-restoration laws. It holds with arbitrary d2. Its final all-onecolumn consequence is a strong genuine highest-column restriction, not an unconditional whole-sector count.

## 1. The original incoming / retained-N outgoing dual sandwich uses B, not b

Use the actual original signed sector, N={c_P<=b}, B=b-1. All actual ordinary incoming ideals of N labels in P and all ordinary outgoing ideals within N fit [2]x[B]. Let

    D_N(v) = complement-rotation in [2]x[B] of I_N(v),
    D_P^B(v) = complement-rotation in [2]x[B] of I_P(v).

Then the **stronger exact sandwich** is

    O_N(v) subset D_P^B(v) subset D_N(v).

The second containment is ordinary incoming witness retention. For the first, suppose there were a complementary pair of actual cells in I_P(v) and O_N(v): incoming ranks (u,c), outgoing ranks (3-u,B+1-c). Choose common prescribed edges witnessing the respective two ranks, as in the ordinary rank ideal definition. At the true joining turn, if cup the two actual cup witnesses concatenate to at least three edges, impossible. If cap the two true cap witnesses concatenate to at least B+1 edges. The entire latter suffix including its endpoint lies in N, even though its initial incoming prefix may include external labels. This contradicts the original endpoint's cap cardinality <=b=B+1. Prefix and suffix orders are disjoint on opposite sides of v. Thus the tighter B-rectangle is valid: one must not use the larger b-rectangle merely because the incoming witnesses come from P.

In particular every dual-fixed O_N(v)=D_N(v) label has unchanged original incoming ideal, without any assumption about the number of holes.

If **all** missing ordinary outgoing N types are one-column (positive hybrid deficiency d2 arbitrary), every strict O_N->D_N type transport path terminates at a one-column vacancy. Since its arrows increase inclusion, the whole path consists of one-column types. All positive outgoing types are therefore dual-fixed and retain exactly their N incoming ideal in P. Further, for every surviving one-column type T_e=(e,0), both D_N and D_P^B are one-column by the sandwich, so its actual N and original incoming firstheight are exactly B. Thus in this all-onecolumn missing-type family **no original firstheight gain can occur at any label**, even at arbitrarily large d2. All possible original changes are secondheight changes on one-column labels. This is a separate structural restriction from the unrestricted sharp square-root law.

Finally every nonempty actual N has its last point of outgoing type (0,0). Hence outgoing-hole patterns omitting (0,0) are physically impossible, although any earlier overinclusive case proof about that pattern remains harmless.

More generally if every missing outgoing ideal has secondheight at most k, a changing D_N type lies below one of those vacancy endpoints and has secondheight <=k. The sandwich therefore bounds each original firstheight gain by k, independently of the total d2. This complements the unrestricted square-root bound.

## 2. General actual highest-cap N reentry gate

Suppose now W is the original nonwide fullheight-b label lying in R={c=b+1}, and the highest ordinary height-B high column is complete. Let z_B be its first high label c=b+2. Every actual maximum cap C ending z_B has b+1 edges and starts W (append its actual full column and use the original highest anchor threshold zero). No high label precedes z_B by the same reverse-rank and highest-height argument: such a label's positive L edge into z_B would create a second nonwide fullheight point; a negative edge cannot reverse/equal incoming c.

Let v be any N vertex on C such that its actual immediately preceding edge can universally prepend **N** caps starting at v. This includes every actual reentry from outside N, because the preceding edge then reverses original incoming c and is L in P. It also includes a true edge within N from a one-column outgoing type, whose outgoing cup rank is one inside N.

Let ell be the actual prefix length of C ending v, and e=O_N(v).first. Append a genuine N maximum outgoing cap from v to that selected prefix. The assumed universal prepending edge preserves the joining turn into the N suffix. All resulting suffix labels follow v; the true cap ends N and hence has length at most B. Therefore

    ell+e <= B.

If I_N(v).second>=ell, replace the entire actual W-prefix ending v by a real N incoming cap of length at least ell with final edge supporting incomingcup2 (ell>=1 for a vertex after W). Its final edge forces the joining cap turn with C's unchanged suffix. This makes an actual cap ending z_B of at least the original b+1 edges, with no W. A longer one violates c(z_B); an equal-length one violates the highest complete-column source requirement. Hence

    I_N(v).second < ell.

Together with the sandwich and the interval-volume jump bound (size of any strict O_N->D_N arrow <=d2 cells), this gives

    D_N(v).first >= B-ell+1 > O_N(v).first,
    B-ell+1-d2 <= e <= B-ell.

Thus each such actual N point must occupy a genuine firstheight-changing outgoing-to-dual transport arrow, not a fixed type.

At an actual outside->N reentry, the entering edge also has incomingcup2 in P (reverse c prohibits universal appending). The selected prefix gives I_P(v).second>=ell. Consequently this same physical vertex also belongs to a genuine original incoming transport secondheight gain, at least ell-I_N(v).second>=1. In terms of the nonnegative slack g=B-ell-e, its outgoing-to-dual firstheight enlargement is at least g+1 and its original secondheight gain is at least D_N.first-e-g. This is a specific actual witness along the true highest cap, rather than an assertion that every rank vacancy contributes an external label.

## 3. All-onecolumn outgoing holes: every N label on such a cap is itself one-column

Under the family of §1, no positive outgoing type changes in the O_N->D_N transport. Therefore any first N reentry on C must be one-column by §2. Every real edge from such a one-column type to a subsequent N label universally prepends within N (its outgoing cup rank is one), so §2 applies again at the next label. By induction every actual N vertex on C is one-column, in each contiguous N segment.

All these actual one-column N labels have original c=b. All R labels on C have c=b+1. Every real edge into an N label on C is either reverse-c from R or same-c from another N one-column label; in either case it supports incomingcup2 in P. Thus at each such N vertex with prefix length ell,

    I_P(v).second >= ell > I_N(v).second,

and its original incoming secondheight genuinely increases. This last condition holds throughout every contiguous N segment, not only the first reentry.

## 4. Highest-column exclusion except a concrete positive last-edge case

Continue with all N outgoing holes one-column, W in R, and highest high column assumed complete. The actual cap C to its first high label z_B must have all prior vertices in low N/R, and all its N vertices are now known to be T types of original c=b. Its last predecessor must belong to R: otherwise its b-edge prefix would end N. No ordinary R_B label exists, by the original highest matched-column exclusion. Therefore the final edge from the ordinary R predecessor p to z_B is C: a positive edge from this nonwide smaller-height p would prepend the true height-B Bcap, exceeding h(p).

There can be no earlier negative edge except perhaps the immediately preceding edge from a T label into this last R label. Indeed after the first negative edge all later cap edges are negative; any low negative edge must increase c, here only from b (T) to b+1 (R), so the next negative cannot end at another low label. Thus distinguish:

**Two final negative edges.** Write the ending T_e,p,z_B. The selected cap prefix to T_e has B edges, and its preceding edge universally prepends in P (same-c T or reverse-c R). Appending its real e-edge maximal N cap would yield B+e edges ending N. Hence e=0, so this pivot is T0. Its actual I_N.first=B (all-onecolumn dual result), so take any true maximum N cap into T0 and append the two actual negative edges. They universally append. This gives a true W-avoiding maximum cap to z_B, contradiction.

**Only final edge negative.** The positive prefix from W to the last ordinary R label p has b edges. If p has true h(p)>0, the preceding vertex cannot be R: its same-row L edge would allow the b-edge positive prefix to continue along p's positive h-cap and exceed b. Hence the preceding label is T_e. Its prefix length is B, so the same universal-prepend argument forces e=0. Furthermore I_P(T0).second>=B by §3, so its actual positive height is at most b-B=1 by the ordinary-incoming/B-outgoing complement in the original b-rectangle. The positive edge T0->p, with h(p)>0, cannot universally prepend p's Bcap because T0's height is at most one. It is therefore universally appending (it has an outgoingcup2 witness; no-four-cup). Append it to an actual maximum N cap into T0, then the final negative p->z_B. Again this is a W-avoiding maximum cap to z_B, contradiction.

Only p=R0 can remain. This actual label follows all N (otherwise its reverse-c positive edge would exceed height zero), so T0<R0. If T0->R0 is C, appending it and R0->z_B to a true maximum N cap into T0 again contradicts the highest-column condition. If T0->R0 is positive but universally appending, the same proof works.

We have proved the following exact necessary condition: **if W lies in R, all outgoing N holes are one-column, and the highest ordinary high column is complete, then an actual R0 must exist, T0->R0 is positive and not universally appending, and every real maximal cap into z_B has only its last edge negative and therefore has the genuine W-source positive b-edge prefix ending R0.** In particular if R0 is absent or if actual T0 has Bheight zero, the highest column must be incomplete, at arbitrary d2 and without imposing any low deficiency value.

For low-R-W extreme delta=b-1, overage forces all ordinary high columns complete. Thus the two explicit listed subfamilies are independently closed at arbitrary d2 when the outgoing N holes are entirely one-column. The remaining all-onecolumn positive edge T0->R0 that is not universally appending is NOT excluded here. No general multi-hole or unconditional sector count is asserted.