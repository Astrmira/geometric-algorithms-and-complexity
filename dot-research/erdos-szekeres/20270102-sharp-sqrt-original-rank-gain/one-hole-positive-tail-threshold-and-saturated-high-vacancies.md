# A positive-tail threshold forces complete high vacancy saturation in the one-column residual

This is a genuine all-b, all-deficiency necessary geometry theorem, following the actual ordinary maxcap repair. It does not assert every remaining saturated signature is geometrically possible. Also included is a strengthening of the small-diagonal positive-tail theorem.

Use B=b-1>=2, actual original signed low N of size binom(B+2,2)-1 (d2=1), original R and a fullheight anchor W high or in R. Write s0 for the number of absent ordinary R heights 0,...,B. Thus delta=s0+2 if W is high, and delta=s0+1 if W lies in R. Use the known original anchor count: under overage there are at least s0+2 complete ordinary high columns, and at least two matched-complete ordinary R heights.

## 1. One-column hole and actual positive-tail threshold

Suppose the absent ordinary outgoing N type is H=(a,0), 0<=a<B, with a non-top index. Assume the final existing one-column label L has h_P(L)=0 (all other cases were already closed). Define an exceptional index e=a if a>0 and e=1 if a=0.

Consider the following actual positive-height condition:

* for a>0, h_P(T_(a+1))>=a+1;
* for a=0, h_P(T2)>=2.

The new ordinary maxcap repair shows that either condition is guaranteed if Q1 has any actual positive successor in P. Indeed its repaired path from T_(a+1) (or T2) to L has just its final edge after Q1; every preceding edge is positive, with its final pre-Q1 edge globally L: a Q-row edge has equal original c, or the crossing from T has reverse original c. Replacing the final edge by the actual positive successor yields an equally long positive cap. All its vertices are in actual increasing order, since the chosen successor follows Q1.

For a>0, all existing T_h with h>=a+1 have actual h_P(T_h)>=h: prepend the genuine positive equal-original-c T prefix from T_h to T_(a+1) to its witnessed positive tail. All h<a have the entire genuine lower T ladder to T0, hence actual height at least h. For a=0, the condition similarly gives positive height>=h of every T_h for h>=2 by the actual equal-c prefix. The only exception e=1 is the final T1. Thus in both cases, for every nonexceptional h>=1 the corresponding actual T_h exists and has original positive height at least h.

A nonexceptional matched-complete R_h therefore follows T_h, since otherwise its reverse-c positive L edge prepends that existing h-edge Bcap beyond its own height. Its last earlier existing T_d then satisfies d<=h. This is exactly the certified insertion circumstance of one-column-hole-multiple-R-insertion-and-top-closure.md. R0 is certified at the end independently, even if the hole is the index 0 itself.

The two-real-insertion contradiction proves that there is at most one matched-complete height apart from the single exceptional e. It follows that under a hypothetical overage and the stated positive-tail condition there are **exactly two matched-complete ordinary R heights, one of which must be e**.

## 2. Global exact high-row saturation forced by this result

Let f count complete ordinary high columns, and L_H count actual missing ordinary high slots. In high W, overage gives L_H<=b-delta=b-s0-2. In low W in R it gives L_H<=b-delta-1=b-s0-2. There are b ordinary high heights. Thus in either case f>=b-L_H>=s0+2.

Every complete column height is either one of the matched actual R heights or one of the s0 absent ordinary R heights. Section 1 gives at most two matched heights. Hence f<=s0+2, forcing equality. In particular:

* all s0 absent ordinary R heights themselves have complete high columns;
* the only two other complete columns have actual matched R labels, one at e;
* the total number of ordinary high missing slots equals b-s0-2, precisely the number of incomplete ordinary columns;
* each incomplete ordinary column has exactly one missing high-row slot.

If W is high, its established strictly later highest-gap theorem says the ordinary height-B column is incomplete. Since no absent ordinary R height can have an incomplete column, R_B is actually present in this residual family. If R0 is present, the repaired source into L and its zero h forbid height0 from being complete, as already proved.

These conclusions retain the actual positive-tail premise. In particular they do not claim the threshold follows automatically or that the saturated pattern is sufficient for physical realizability. At s0=1 they force exactly three complete ordinary high heights and exactly one gap in each other ordinary column, independently of the size of b.

## 3. Strengthened small-diagonal theorem

For the small diagonal H=(1,1), the proof of small-diagonal-one-hole-positive-last-successor-closure.md only uses the positive-successor premise to deduce true original h_P(T_d)>=d for all d>=2. This is already implied by the weaker/direct condition h_P(T2)>=2: prepend the true equal-original-c positive T_d,...,T2 prefix to a genuine two-edge positive cap from T2. The identical argument then forces all matched R_h for h>=2 after T_h. Its exclusions for h>=3 and its three actual pair contradictions among 0,1,2 use no further positive-successor assumption.

In particular in the pair p0,p1 case, failure of the original full T cap appending p0 itself gives the actual positive edge T0->p0, so p1 follows T0 even without the original positive-successor premise. The other pair arguments only need T2 before p2 (provided by the new condition), the actual equal/ reverse-c L edges and the actual incomingcup2 witnesses already proved.

Therefore the entire small-diagonal high-W or low-R-W one-positive-hole overage is excluded as soon as h_P(T2)>=2. The remaining small-diagonal residual necessarily has h_P(T2)=1 (the actual positive edge T2->T0 exists), h_P(T1)=h_P(T0)=0, and nonempty outgoing-to-dual transport.

No conclusion about no-W, W in N, multiple positive holes, or unconditional sector count is made here.