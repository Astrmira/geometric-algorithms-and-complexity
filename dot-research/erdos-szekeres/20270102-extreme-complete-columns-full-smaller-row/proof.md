# Extreme complete-column conflict from a full smaller top row

An additional actual geometric obstruction in the hybrid low-deficiency approach. It handles a many-deficiency subfamily where a smaller top row is complete without requiring its entire smaller ordinary grid to be saturated. In particular it gives a further exact small b=3 branch.

Use the established sector notation S,R,N,delta,d1,d2, K>=b+2. Put B=b-1, and let c_N be ordinary incoming cap cardinality computed in the actual stock N alone. Every N point has original c_P<=b=B+1.

## 1. Extreme-height two-column conflict

Suppose high columns h=0 and j=B=b-1 are complete. Suppose their retained low prefixes give actual K-caps C0 and CB with respective sources s,a, where a strictly precedes s in x. Suppose further that either s is non-wide, or its actual incoming ordinary cap length is at least b-1 and s is wide. In the latter case this incoming cap is entirely B, as any wide label has no C incoming and an ordinary cap cannot switch C to B.

Then these two caps cannot coexist.

Write q0,qB for their top endpoints. The equal top c=K row is B, non-wide and ordered by decreasing actual height, so qB precedes and is below q0. If qB precedes s, its edge to lower-cap-rank s must be B, and non-wide qB can prepend to C0, exceeding K. Otherwise if s is above qB, or if the actual triple s,qB,q0 is cup, add qB as a strict lower cup to C0 (if already internal, contradiction). Thus s is before and below qB and their triple is cap. In particular the prescribed Bcap starting with s->qB has length at least two.

If s is non-wide, it can directly prepend to qB's actual Bcap of B edges, so the prescribed cap has length at least b.

If s is wide, take its actual incoming Bcap of length at least b-1. Its last turn into s->qB cannot be cap since the prescribed Bcap length at least two would concatenate to at least b+1. It must be cup. Thus s->qB cannot begin any Bcup2, or its prepended last predecessor makes a four-point cup. Therefore s can again prepend to qB's actual Bcap of B edges. The prescribed length is at least b.

Now a precedes s. If a lies above s, the triple a,s,qB is a C-B cup. If a is below s, a,s,qB cannot be cap since it would prepend one more positive edge to the prescribed b-edge Bcap from s. Thus it is again a strict cup. In either case its endpoints are exactly those of CB, since a is the latter source. If s is already on CB it contradicts strict cap subsequences; otherwise adding it yields K+1 convex points. This proves the extreme pair conflict. No assumption about existence of a fullheight anchor elsewhere is needed.

## 2. Full smaller top row, with no saturation assumed elsewhere

Suppose the N top row c_N=B+1 contains all B+1 possible labels. Its ordinary outgoing ideals in the [2]x[B] rectangle are all one-column: concatenate complementary incoming and outgoing actual ranks inside N, as before. Write them T_d=(d,0), d=0,...,B. Their ordinary incoming ideals must be

    I_N(T_d)=(B,B-d).

Indeed the full top row has all possible incoming firstheight-B types and the x order of those is increasing second height. The outgoing one-column types are ordered by decreasing height. Equal c_N rows are B-related (a C edge increases ordinary cap cardinality), so T_B,...,T0 is an actual Bcap in N; the one-column types force all its turns cap. In particular each T_d has actual full-stock Bheight >=d.

Its full-stock Bheight is also at most d+1. To see this, I_P(T_d) contains I_N(T_d), and its first height cannot exceed B because T_d belongs to N. The complementary ordinary-incoming/B-outgoing inclusion in the full [2]x[b] rectangle gives

    actual Bheight(T_d) <= b - second_height(I_P(T_d))
                         <= b-(B-d)=d+1.

Thus the full T ladder and this exact height range hold even if the remaining smaller N ideal census has arbitrary missing types. In particular this does not need I_P(T_d)=I_N(T_d) as an equality.

Assume low row R contains the actual non-wide matching heights 0 and B, denoted p0,pB.

The point T0 precedes p0, because a putative p0->T0 could not be C by original c_P and could not be B by actual height zero. The cap T_B,...,T0 has B edges. Its final edge T1->T0 has exact incoming last-edge ranks (2,B) in N, by the singleton difference of the two incoming ideals I_N(T0), I_N(T1). Appending p0 must be a cap turn, or it extends an actual incoming cup2 to a forbidden four-point cup. This constructs the actual b-edge low prefix to p0 with source s=T_B. Its original incoming cap length is B=b-1 because T_B has c_N=B+1 and lies in N. Thus it meets the lower-source condition of section 1.

We next construct a b-edge prefix to pB using some maximal N cap.

The label T_B must precede pB: if pB precedes T_B, their edge is B by original caprank and non-wide pB could prepend to T_B's ladder Bcap of length B, exceeding its own height B.

If T_(B-1) also precedes pB, take any maximal N cap ending T_(B-1). Its length is B. If the next edge to pB is C, the joining turn is cap. If B, the full Bheight bound of T_(B-1) is B. The turn from that prescribed first edge to pB's actual Bcap of B edges must be cup (otherwise its height exceeds B). Thus the edge starts an actual Bcup2. Every preceding turn into this prescribed edge is cap to avoid a four-point cup. In either sign append pB to the maximal N cap.

If T_(B-1) follows pB, its edge from pB is B by original c_P and non-wide pB can prepend to the shorter T ladder, giving an actual Bcap

    pB,T_(B-1),...,T0

of length B. Use any maximal N cap ending T_B. If its next turn into pB were cup, the prescribed last edge T_B->pB would support an actual incoming ordinary cup2. Moreover its exact incoming cap rank is at least one (any edge), and its incoming rank2 witness can be combined through that same last edge with the actual cap of B edges from pB to T0: the joining turn must be cap, or extend the incoming cup2 to a four-point cup. This gives an ordinary cap of length at least B+1 ending T0, inconsistent with T0 in N (c_P<=B+1 vertices). Therefore append pB to the maximal N cap as a cap turn.

This establishes the b-edge prefix to pB in both cases. Notice that in this special highest matched height case only the trivial last-edge cap rank at least one is needed in the second branch.

## 3. Consecutive first two smaller-top labels give the extreme conflict

Assume B>=2 and T_B and T_(B-1) are consecutive in actual N x order. Then any maximal N cap to T_B starts strictly before it, and any maximal N cap of B>=2 edges ending T_(B-1) also starts strictly before T_B, because the only label from T_B inclusive before the endpoint is T_B itself.

Hence in the construction to pB above, its source a strictly precedes the source s=T_B of the constructed p0 prefix. If both extreme high columns are complete, append their actual high C columns to get K-caps exactly as in section 1. The source conditions established there apply and give a contradiction.

This is a full actual extreme-column exclusion for arbitrary deficiency outside the full N top row condition, with no requirement that all N positive-second-column ideals be present.

## 4. Concrete exact b=3 consequence

Let b=3 and suppose no non-wide actual height-3 label exists, delta=2, d2=1. Then d1=1 and its sole missing low height is 3, so all low R heights 0,1,2 are present. Here B=2 and |N|=5, since its full smaller ordinary grid has six types and its deficiency is one.

If the N top row c_N=3 is full, it contains T2,T1,T0. The earliest T2 has a genuine two-edge cap ending it, requiring two earlier N labels. Those are precisely the two nonrow labels of N; consequently T2,T1,T0 occur consecutively after them, in particular T2,T1 are consecutive. The general extreme conflict applies.

Were the desired bound violated in these parameters, the high count f+e<=... would require f>=delta+1=3, since e=0. All three h=0,1,2 columns would be complete, including the two extreme matched ones. Impossible. Therefore the sharp bound is established in this entire b=3 subcase.

The residual b=3 branch where this smaller top row is not full is not claimed closed; nor are other arbitrary-deficiency cases where the extreme columns are not both complete or the alternate source condition fails.
