# Fullheight anchor obstruction for a single B-laced cap

Continuation of sector-laced-cap-induction-bridge.md. This strengthens the lifting analysis in the high-U case, without claiming that the required sector base or unrestricted pair induction is proved.

## 1. A single B-laced cap cannot avoid a preceding fullheight non-wide anchor

Suppose actual non-wide U has Bheight b and a K-cap C from s to top q_h is B-laced, with q_h strictly after U and C avoiding U.

If s follows U, then U, which has no C outgoing and is non-wide, prepends to C, exceeding K. If s precedes U and triangle s,U,q_h is a lower cup, add U. Otherwise this triangle is cap. Since U->q_h is B, its first edge cannot be C (C-B would be cup). Thus s below U. The prescribed edge s->U supports an actual Bcup2 because U has a full Bcap of length b, and a cap turn into that full path would exceed b. Every preceding turn into s->U is therefore cap by absence of the four-point cup.

The cap triangle s,U,q_h and non-wide U let us concatenate the prescribed Bcap(s,U) of length at least h+2 (continue via q_h's maximal Bcap h). Join an actual incoming Bcap of r_B(s) edges at s; the edge s->U supports Bcup2, so the joining turn is cap, or there is no prior edge if r=0. The total length is

    r_B(s)+h+2 >= b+1

by B-lacing, impossible. The same proof excludes U occurring internally: the lower cup alternative contradicts a strict subsequence of C, and the cap alternative gives the too-long Bcap. Thus a B-laced K-cap ending after U must have source U itself.

## 2. High-U top case: the omitted height can be bypassed if a smaller laced pair is given

Suppose U has c_P=K. As proved in the touching/anchor lemma, no other top label can have actual height b-1. Delete U and the last non-wide label of every actual height 0,...,b-2. This deletes at most b labels and kills every original K-cap: a retained K-cap endpoint of height below b-1 would append its same-height deleted C successor, higher height b-1 is absent at the top, and U itself is deleted. So P' has capmax<=K-1.

Assume P' contains an interweaved B-laced pair of (K-1)-caps. Their endpoints are non-wide in the original stock (c_P>=K-1>=b+1), B-related, and have distinct original Bheights. Since U is deleted, both heights are <b. At least one of the pair therefore has height <=b-2, not the omitted class b-1. Append the removed last label of its class by the actual C edge. This creates a B-laced K-cap in P (its outgoing full height at the new endpoint is no smaller than its old P' height). That endpoint is top with height <b, so follows U. Its source differs from U because U was deleted.

The single B-laced anchor obstruction of section 1 now gives an immediate contradiction to convex bound K. It is not necessary to lift both members of the pair or to handle the omitted height b-1 endpoint itself.

This shows that the U-top high-fullheight exception in the slack deletion step can be overcome **if the stronger smaller-stock laced pair existence assertion is available**. This is a conditional transfer only; it does not prove such existence for all smaller stocks and does not claim pair existence rather than contradiction in the restored stock.

## 3. High U below the top

If U has c_P<K, delete the usual last non-wide label of each height h<b. All maximal K-cap endpoints are removed, so P' has capmax<=K-1. Given an interweaved B-laced pair in P', if neither endpoint is U, the usual two lifts work.

If one endpoint is U, then c_P(U)=K-1 and it must be the earlier endpoint of the pair: otherwise the earlier original non-wide endpoint would be B-related and could prepend to U's full Bcap b. The other (lower-height) endpoint extends by its actual deleted same-height successor to a B-laced K-cap ending strictly after U. This is impossible by section 1 unless its source is exactly U.

Consequently the only remaining high-U exception in this conditional lifting strategy is the touching configuration in P': an actual (K-1)-cap ends at U while another B-laced (K-1)-cap starts at U. Lifting the latter gives a B-laced K-cap starting U, not avoiding it. Since c_P(U)=K-1 and not K, the previously proved **equal-length** touching obstruction does not directly apply. No claim that this unequal touching case is impossible is made here. If the smaller-strengthened hypothesis could furnish strictly interweaved endpoints (source s<first endpoint U), this exception would disappear, but strict lacing existence is not established.

## Scope

The single-lace fullheight anchor obstruction is an unrestricted complete geometric lemma. The lifting reductions explicitly condition on an interweaved B-laced pair in the smaller actual stock. They do not convert an arbitrary smaller convex K-gon into such a pair, do not solve the zero-slack strong existence base, and do not assert the full induction closed.
