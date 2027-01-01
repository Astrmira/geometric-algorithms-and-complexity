# Two exact mass-preserving split operations on actual no-four-cap weighted stocks

Let P be an x-ordered actual general-position stock with no four-cap. Write U_ab,C_ab for maximum cup/cap edge lengths between distinct points a<b, u_b=max_a U_ab and v_a=max_b C_ab. Empty individual maxima are zero. Let E,F,t,D be any legal nonnegative integer table, t=E+F−D, E_b>=u_b, F_a>=v_a, and F_a+E_b>=D+U_ab+C_ab−1.

Fix p. Replace p by two x-near consecutive clones p^-<p^+, with all triples containing at most one clone retaining the sign of the corresponding old triple (apart from vacuous duplicate projection). Give labels

    (E^-,F^-)=(E_p,F_p+1),
    (E^+,F^+)=(E_p+1,F_p).

Both new costs are exactly t_p+1, so weight 2^(−t_p) is conserved, with unchanged D. All other labels stay unchanged.

The internal slope can be made strictly larger than every cross slope (high split) or strictly smaller (low split), by taking p^-=p and p^+=p+(epsilon^2, ±epsilon) for sufficiently small positive epsilon. The clones remain consecutive in x; all cross triples retain their strict signs, and both-clone triples are noncollinear by the extreme slope. This gives actual geometry, not a rank-table substitution. For integer old points, multiply coordinates by S^2 and displace the positive clone by (1, ±S), with S>=4(M+1)+4 and M the maximum absolute coordinate difference of any old pair. Cross slopes have absolute value <M+1<S; determinant perturbation of a cross triple is bounded by S^2 M(S+1)<S^4 while an old nonzero integral determinant scaled by S^4 has magnitude at least S^4.

## A. High split: any p with v_p<=1, arbitrary cost and labels

Choose the internal slope larger than every cross slope. A cup cannot use both clones and then continue to an external point, because its internal last slope is maximal. A cap cannot enter p^- from an external point and then use p^+, because its incoming cross slope is smaller than the internal slope.

Consequently any cup or cap having both endpoints external cannot use both clones. Its projected old path (using at most one clone) is valid and has the identical length. Conversely every old external-endpoint path lifts by replacing p with either clone. Thus all external pair U,C remain exactly equal, and their pair legality remains unchanged.

For an external b, a cup ending at b cannot use both clones regardless of start (it could not continue from them to b); hence its maximum u_b cannot increase, and old paths lift, so u_b is unchanged. For an external a, a cap starting at a cannot use both clones regardless of end (it could not enter them), so v_a is unchanged. This verifies both individual external ranks, not merely cross-pair ranks.

Every path with one clone as endpoint projects to an old path, losing at most one edge. More specifically:
- For external a<p, paths ending at p^- cannot contain p^+. Their U,C equal old a,p. Paths ending at p^+ can use both only for cups, not caps, so U_(a,+)<=U_(a,p)+1, C_(a,+)=C_(a,p). The increment is paid by E^+=E_p+1.
- For external b>p, paths starting at p^+ cannot contain p^-. Their U,C equal old p,b. Paths starting at p^- can use both only for caps, not cups, so C_(-,b)<=C_(p,b)+1, U_(-,b)=U_(p,b). This increment is paid by F^-=F_p+1.
- The internal pair has U=C=1. Its legality requires E^++F^->=D+1, which follows from E_p+F_p=D+t_p with t_p>=0.
- Individual u^- =u_p, u^+<=u_p+1; v^+=v_p, v^-<=v_p+1. Empty path endpoints (p originally first or last) give the same bounds, since the internal edge contributes at most one. All four individual label inequalities hold.

Any new four-cap must contain both clones, since otherwise it projects identically to an old one. A cap containing both cannot have an external point before them, so the clones must be the first two points. Its remaining two edges would project to an old two-edge cap starting at p, excluded by v_p<=1. Thus the new stock still has no four-cap.

This operation is valid for any t_p>=0 and every legal table, including noncanonical E/F. In particular repeatedly split each cost-one point with v<=1. External v is preserved, so all other eligible original points keep eligibility; clones have cost two. The transformed stock has the same D and W, with every remaining cost-one point of v=2. For max cost three this preserves the same cost cap (only 1→2). In this normalized case any tail point y=lambda>=D cannot have cost one, because E>=y and F>=2 imply t>=2. The top regular row y=D−1 can contain at most one cost-one point: it must have E=y (and e=y), since F>=2.

## B. Low split: incoming cap rank<=1, S_p=E_p−t_p>=1, E_p<=D−1

Choose the internal slope smaller than every cross slope. Now a cup cannot enter p^- from outside and then use p^+, and a cap cannot use both clones and continue outside. Thus all external pair U,C remain exactly unchanged by the same projection/lifting argument.

For a<p, paths ending at p^- have their old U,C. Paths ending at p^+ can use both only for caps, so H_(a,+)<=H_(a,p)+1, paid by E^+. For b>p, paths starting at p^+ are unchanged; paths starting at p^- can use both only for cups, so H_(-,b)<=H_(p,b)+1, paid by F^-. The internal pair is legal exactly as above. Individual clone u and v are within old rank plus one, with increment only allowed at u^+ or v^-; indeed u^- =u_p, v^+=v_p. Thus their labels suffice.

Unlike the high split, an external u_b may increase because a new cup could start at p^- and use both clones before reaching b. Any such cup must start at p^- (it cannot enter from outside), and after projecting has length <=U_pb, so new length<=U_pb+1. Since S_p>=1 and C_pb>=1, original pair legality gives E_b>=S_p+U_pb+C_pb−1>=U_pb+1, sufficient for every such new path. Old/lifted paths remain legal.

An external v_a may increase because a cap can end at p^+ using both clones. Any such cap must terminate at p^+ (cannot leave to outside). Its projection has length<=C_ap<=1 by the incoming cap rank hypothesis, hence new length<=2. For every external a<p, original pair legality gives F_a>=D+U_ap+C_ap−1−E_p>=D+1−E_p>=2. Thus every such new path also respects external individual ranks. Other external individual paths project as before.

Any new four-cap containing both clones must end with them (cannot leave externally), and its first two edges would project to an old two-edge cap ending at p, excluded by incoming cap rank<=1. Hence no-four-cap is preserved.

For a cost-one point with outgoing cap rank v_p=2 and E_p>=2, we have S_p=E_p−1>=1 and E_p<=D−1 since F_p>=2. Thus if it also has incoming cap rank<=1, the low split is valid. Repeatedly split any currently eligible cost-one point by either operation, recomputing ranks after a low split. The process terminates because each split removes one cost-one point and creates only cost-two points. Every remaining cost-one point then has outgoing cap rank two, and either E<=1 or incoming cap rank two. This is a rigorous normalization of the general heterogeneous min-one problem; it does not by itself prove the full weighted bound. External ranks may increase under the low split, so eligibility of other points is not assumed invariant across low operations.
