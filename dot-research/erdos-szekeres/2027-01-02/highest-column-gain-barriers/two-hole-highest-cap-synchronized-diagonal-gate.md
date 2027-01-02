# Two positive holes: synchronized actual incoming/outgoing mixed diagonal on a highest-column cap

This is a necessary structural theorem for original low-W-in-R highest complete columns, d2=2. It combines the new general causal gain and ideal-volume laws with an actual maximum cap witness. It does not claim the residual two-hole overage is impossible.

Use B=b-1, W the low R fullheight b label, and suppose the highest ordinary high column B is complete. Let z_B be its first high label. Every actual maximum cap to z_B has b+1 edges and starts W as established. By lowR-highest-column-negative-pivot-firstgain-barrier.md its positive prefix has at most B edges, its negative tail contains an N block including its pivot and the last N vertex n_* of actual c=b, and every vertex of that negative-tail N block has a strict original firstheight increase.

Choose any such true maxcap and its prefix ending n_*; this prefix has B edges. The vertex n_* has old incoming firstheight <B by the barrier. Take the last actual outside-N vertex before n_* on the chosen cap, then the subsequent all-N segment ending n_*. Applying the strong causal mixed-gain lemma to this prefix (which is maximum originally into n_*) produces an actual u on that final N segment, whose selected prefix has ell edges, and whose original first and second incoming heights have both gained at least one.

## 1. Exact simultaneous diagonal transfer at u

With d2=2 the interval-volume theorem says any mixed original incoming arrow is necessarily a consecutive diagonal jump of one unit in both heights. Hence, for some i,

    I_N(u)=(i,i),    I_P(u)=(i+1,i+1).

The selected cap prefix has length ell=i+1: the causal construction chooses it strictly longer than the old firstheight i, while its original actual maximum has length i+1. In particular ell>=2 (the source W and its first ordinary R successor precede any N reentry).

Put d=B-ell>=0. All the selected suffix from u to n_* consists of N labels and has exactly d edges, so the true O_N(u).first is at least d. By the stronger original N dual sandwich,

    O_N(u) subset D_P^B(u)=(d,d) subset D_N(u)=(d+1,d+1).

It follows that O_N(u).first=d. Again using the interval-volume bound, the O_N->D_N arrow can add at most two ideal cells. The last target already increases firstheight from d to d+1 and its secondheight is d+1. Consequently O_N(u).second must be d too (any smaller would require at least three cells). Thus the witnessed physical label simultaneously satisfies

    O_N(u)=(d,d)=D_P^B(u),      D_N(u)=(d+1,d+1).

The genuine selected d-edge N subcap from it to n_* is maximum from u in the actual N stock. This is a synchronized pair of mixed jumps in opposite incoming/complement-outgoing directions on one actual label. It is stronger than separate existence of some changing diagonal in each transport.

For every other actual negative-tail N label its firstheight gain is one (by the exact two-hole bound and the highest negative-tail barrier). The statement says nothing about any positive-prefix N labels not reaching the causal threshold.

## 2. Precise endpoint subcase d=0

If d=0, u=n_* and its ordinary outgoing type is T0, so it is the actual last N label. The original incoming mixed jump is

    (B-1,B-1) -> (B,B).

Both (B,B-1) and (B,B) must be missing old incoming N types. Indeed the top target (B,B) cannot be old-occupied with a further strict increase, while a present strict intermediate (B,B-1) would have to make an arrow escaping the lower ideal of the target, which is the whole lattice. These are the two old holes.

The strict path of u consists only of this single arrow at the top (there may be an earlier path prefix; however any earlier source leading to old type (B-1,B-1) would have to have new type equal to that old source type, hence its firstheight may be B-1, not B). For the useful stronger statement about earlier firstheight gain it is enough to reason as follows.

Any earlier mixed arrow (k,k)->(k+1,k+1) has unique strict intermediate Z=(k+1,k). Its charged old terminal vacancy distinct from its own path's terminal must be (B,B) or (B,B-1). If the arrow lies on the other strict path ending (B,B-1), its intermediate cannot be a source in the u path unless that u path has earlier labels with off-diagonal old types below (B-1,B-1). Therefore this possibility is not ruled out merely from the two old holes. Conversely an earlier mixed arrow on the u path could in principle charge the other path. Without additional type-order constraints one must not assert this u arrow is the only original changing label, or that no other labels have firstheight gain.

The rigorous endpoint conclusion here is only the exact pair of old missing incoming ideals (B,B-1),(B,B), plus the simultaneous outgoing jump from T0=(0,0) to D_N(T0)=(1,1), whose intermediate outgoing type T1=(1,0), if present, must belong to the other outgoing-to-dual path. These are usable structural necessities, not a d=0 exclusion.

## 3. Optional further diagonal witness along the actual selected N subcap

If the final N endpoint n_* has strictly positive true ordinary outgoing firstheight, then the selected maximum N subcap from u to n_* starts with maximum remaining cap length d and ends with remaining length zero strictly less than the actual outgoing firstheight there. Let w be its first nonmaximum remaining-suffix vertex and v its predecessor. If the remaining length at v is i, the actual O_N(v).first equals i. Its actual first edge v->w cannot universally prepend a maximum N cap from w (else extend beyond i), so it supports an outgoing two-edge cup. It also supports the selected i-edge cap. Thus v is a genuine positive ordinary outgoing diagonal (i,i).

Its selected original W-prefix length is B-i. If D_N(v).first=i (no firstheight enlargement), its actual N incoming secondheight is B-i. Replacing the prefix by a true N incomingcup2 cap of that length and concatenating the unchanged remaining tail would give a W-avoiding maximum cap to z_B, as in the previous reentry proof. Therefore D_N(v).first>i: this second physical diagonal witness must also be an actual dual firstheight-changing type. It may coincide with the first diagonal u and no distinctness is claimed. If v belongs to the actual negative-tail N block, its original firstheight gain one forces D_N.second>=i+1 in the sandwich. The two-cell volume bound then forces the same mixed outgoing-to-dual diagonal jump (i,i)->(i+1,i+1) there as well.

These restrictions distinguish original incoming gain, outgoing-to-dual change, actual positive vs negative tail, and the possibility that an endpoint N still has outgoing ordinary rank. They do not imply that every two-hole family is excluded, nor supply an unrestricted finite-CSP closure.