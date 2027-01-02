# Straight unlocked first gap strictly precedes every later same-row genuine lock expiry

## Lemma (actual geometry, no full-column assumption)

Take an actual GP no-four-cap legal two-bit weak-anchor stock. Let q be an independently unlocked exact of row y and absolute e_q=c, and its straight same-column path's first actual missing row be s<c. Let p be any actual genuinely locked exact of the same row with e_p>c, hence physically after q. For **every** chosen genuine tight weak expiry h_R of p satisfying y+2<=R<=e_p+1 and U(p,h_R)=R-y, necessarily

    s < R.

Thus the actual first gap of an earlier unlocked exact precedes every possible true weak expiry of every later locked exact in its row. No assumption about the width of c or e_p, lock lateness, or complete column of p is needed.

## Proof

If R>c, immediate from s<c. Suppose instead R<=c. Choose an ACTUAL tight cup

    p=v_0,v_1,...,v_k=h_R,     k=R-y

given by the true admissible expiry. Denote each actual backward edge score A_i=A_(v_(i-1),v_i). From the backward singleton minimum, A_1>=lambda_p+1=y+1. Every actual cup turn satisfies A_i<=A_(i+1)-1 because its real cup term is present in the backward minimum. Finally A_k<=E_(h_R)=R. Since k=R-y, all inequalities must be tight:

    A_i=y+i,  i=1,...,k.

Let j>=1 be the first path vertex with e_(v_j)<=c. Such vertex exists because e_p>c at start and e_(h_R)=R<=c at end.

For each of the first j actual steps, the preceding vertex has e>c. Its outgoing actual score A_i=y+i<=R<=c. If destination lambda did not increase, the actual edge would be true type2 and require A_i>=e_previous+1>c, impossible. Hence lambda strictly increases at each of these steps. Starting lambda_p=y, and using A_i>=lambda_(v_i), necessarily

    lambda_(v_i)=y+i,  i=1,...,j.

In particular the predecessor u=v_(j-1) has row y+j-1 and absolute e_u>c, while next vertex v=v_j has row y+j and e_v<=c.

Suppose q's actual straight column remains occupied through row y+j-1. Let z be its actual vertex at that row and e_z=c (z=q if j=1). Since z and u share row and c<e_u, their real physical order is z<u<v. The edge z→v is a genuine type1: row increases by one and absolute e does not increase. Concatenate q's authentic consecutive-row straight column prefix to z, this edge z→v, and the remaining actual cup suffix v→...→h_R of p's witness. The incoming last edge into v is real type1, so the next turn is cup (if present); all earlier prefix turns and later suffix turns also cup. Total cup length is

    (j-1) + 1 + (k-j) = k = R-y.

Its endpoint is the weak h_R, with y+2<=R<=c<c+1, a genuine admissible expiry for q. Contradiction to q independently unlocked.

Therefore a real first gap of q must occur no later than row y+j-1<=R-1, proving s<R. The case j=1 would already contradict q's own actual occupation in row y; so the proof also implicitly forbids a tight cup whose first successor lies at/below c under these hypotheses.

The argument uses actual geometry/actual backward A scores, not a relaxed signotope. It only needs q's straight column occupied up to the splice row, and so also proves the local strengthened form: every genuine tight weak lock of a later same-row exact must lie strictly after the first possible missing row of every earlier independently unlocked straight source.

## Consequence 1: the late-lock/simultaneous-suffix assumption is redundant

In dense-prelock-direct-straight, for every direct group paying actual first gap (r,c), all original contributing sources q of absolute c have that very first gap row r. Every selected locked anchor p after q in its own row has chosen actual expiry R_p>r by the lemma. Thus every native/effective virtual obligation of that contributing row, all of which originate from selected locks after q under the prelock hypothesis, starts strictly later than r. It cannot terminate at r (every schedule reroute is strictly advancing).

Hence for every adjacent direct group, its lower directly contributing rows have zero simultaneous native/effective virtual suffix mass at that row. The previously stipulated late-lock condition R_p>all earlier direct columns and the associated numerical residual test may be **deleted** from that theorem. Every genuine nonadjacent first gap was already proved payable, and for adjacent first gaps the physical prefix-order OR Efree-prefix-last condition suffices, with the previously proved additional unaligned E-gap shortened-deadline cases.

The same removes the upper row late-lock/numerical residual condition of dense-bottom-mixed-upper-prelock. Its bottom direct contribution hypothesis for adjacent upper-source groups (mass<=beta_(c-u), automatic bottom straight) still remains unless separately bounded. The finite omitted-bottom residual continues to cover arbitrary simultaneous bottom native suffix. No assumption about short locks is now needed for its upper contributing rows.

## Consequence 2: useful general straight mixed partition boundary

The lemma itself does not require that q lies before all genuinely locked anchors in its row. If one uses the alternative partition of each selected genuinely locked exact's base interval through the next selected exact **including an unlocked direct endpoint**, then every native/effective virtual duty of that row at absolute e>c, where q is a selected unlocked direct source of c, necessarily originates at a selected genuinely locked anchor later than q. By the lemma these duties cannot terminate at q's own actual first gap row r. The native2 at q itself may still occur (it belongs to an earlier lock); it is an e=c duty, not a suffix duty. This is useful for true direct first-gap competition in general mixed rows, but does not solve the independent full-virtual ordinary Hall problem when converted direct groups and earlier-native duties overlap.

The lemma concerns actual **straight** source paths. A bent path that has changed column before the splice row cannot simply be treated as occupied in its old original column; a separate adaptation is required for that case. No full arbitrary dense mixed or unaligned E-gap closure is being asserted.
