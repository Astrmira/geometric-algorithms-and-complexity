# Maximal gain B-1 forces a canonical initial actual N order type in two-column geometry

A simple rigidity consequence of the exact rank-restoration law, not an additional sector count. It describes the physical low prefix at the largest possible gain, independent of the arrangement or number of external labels.

Fix B>=2, an actual GP stock of ordinary cup maximum two edges, and N={c_P<=B+1}. Suppose a retained label w has original firstheight gain B-1. A positive gain requires an external label before w; the first external label has a genuine cap of at least B+1 edges, all its predecessors lying in N, so at least B+1 actual N labels precede w.

Since c_P(w)<=B+1, its original incoming edge rank is at most B, while its N incoming rank is at least one (there is a preceding N label). A gain B-1 therefore forces exactly I_N(w).first=1 and I_P(w).first=B. Every triple of two N labels earlier than w followed by w must consequently be a strict cup: an earlier cap triple ending w would give N incoming rank at least two.

No ordinary cup of two edges can occur among those earlier N labels. If x,y,z there formed a cup, then y,z,w would be a cup by the preceding sentence, producing a forbidden ordinary three-edge cup x,y,z,w. Thus every triple on the earlier N labels is a strict cap. Their whole actual sequence is a cap of length at most B (by the N cap bound); there can be at most B+1 such labels. Combined with the external-prefix argument there are **exactly B+1 earlier N labels**.

Hence the target w is the (B+2)-th actual N label, and the order type of the initial N block of B+2 labels is completely determined: every triple among its first B+1 vertices is cap; every triple ending its last vertex is cup. In particular the old incoming ideal at w is (1,1). No other N label has this maximal gain, since it would have to occupy that same actual position.

Under the two-column fixed-parameter law the gain B-1 also forces the deficiency to equal theta(B-1)=binom(B+2,2)-(B+2), the maximum possible deficiency for any nonzero gain. Therefore there are no later N labels in this extremal case. The entire actual N order type, not just an initial block, is uniquely forced up to those coordinate choices preserving its strict triple signs. Its actual outgoing missing-type set is exactly

    (i,0), 2<=i<=B,
    and (i,j), 1<=j<i<=B,

as in the explicit sharp physical construction: each of the first B labels has a positive diagonal type (B-i,B-i) using the internal cap and last-point cup; the (B+1)-th has (1,0); the final target w has (0,0).

This rigidity does not force the entire original P order type or the signs of all edges; only the actual N restriction. For higher ordinary cup budget A>2, an analogous whole-N order-type conclusion holds if the gain B-1 is attained with the **minimal possible size** |N|=B+2: the earliest external maxcap uses all B+1 earlier N labels, so they form a cap, and the same old rank-one argument gives all terminal cups. At other larger N sizes with A>2 the stronger two-column uniqueness argument is not asserted.