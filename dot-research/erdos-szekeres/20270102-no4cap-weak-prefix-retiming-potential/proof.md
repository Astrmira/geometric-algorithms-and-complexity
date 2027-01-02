# Exact legal prefix truncation in the weak-anchor family, and retiming potential

Status: rigorous structural reduction and explicit nonnegative candidate potential for an induction on budget. Not a completed global debt bound.

## Prefix closure

Consider actual finite GP no-four-cap stock with weak fee-one zero h_y (E=lambda=e=y) in every regular row y=0,...,D-1, optionally an additional fee-one peak p_y, and saturated tail h_D,f of E=D,D+1, fees1. Every high has lambda<D. For any 1<=r<D, retain all points strictly before h_r and additionally the actual h_r,h_(r+1) (if r=D-1 these are the actual final zero h_D and prior zero h_(D-1); f is discarded). The retained latter two vertices will be the new tail. Set D'=r, E'=E,t'=t, F'=F-(D-r), so S'=S. Pair margins are unchanged and true U,C and individual u cannot increase by deletion. All retained regular points have lambda<=r-1, because a point of lambda>=r before h_r would have a nonincreasing-lambda edge to h_r and force e<e_h_r=r, impossible. Hence S<=r-1.

For S<=r-2, new F=r-S>=2 covers all actual cap ranks. For S=r-1, necessarily lambda=r-1. Such a point s is after h_(r-1), since same row offset is nonzero (h_(r-1) has S=r-2); its e>=r. No later retained regular point q before h_r is possible: lambda_q<=r-1, so s→q type2, A>=e_s+1>=r+1>e_h_r, forcing cap s,q,h_r in contradiction with pair margin r-(r-1)=1. Thus after s only the two retained weak zeros remain. Edge s→h_r is actual type1 (nonincreasing e) and s,h_r,h_(r+1) cups, so new v_s<=1, covered by F'=1. The new two tail zeros satisfy F'=1,0 and are penultimate/final (actual cap ranks1,0). Hence all labels are legal.

The backward recurrence on retained points only loses terms (by backward induction A' and lambda' cannot decrease). Each retained old weak zero had lambda=E, so its lambda,e remain fixed. The two new tail vertices have lambda=e=E=r,r+1 directly. Any other retained point has lambda'<r since otherwise type2 to h_r again demands e<r. If an old peak p_y is retained, it precedes h_(y+1) (equal e with lower lambda); monotonicity gives lambda'_p>=y and any value >=y+1 would force type2 into h_(y+1), impossible since e_p'>=lambda'_p>=y+1. So lambda'_p=y, e'_p=y+1. These are exactly the weak-anchor family conditions with budget r and saturated new tail. This proves closure under actual prefix truncation, not merely a numerical support inequality.

## Independent retiming potential at cut r

For each retained high point i, define

    S_i^* = min(r-v_i^prefix,
                min_{j>i retained}(E_j-U_ij^prefix-C_ij^prefix+1),
                E_i-1).

All terms are integral. Original S_i is <= this maximum by prefix legality. Independently replace each high's S_i by S_i^*, keep E, set t_i^*=E_i-S_i^* and F_i^*=r-S_i^*. Positive fees, individual bounds and every pair legality hold directly. The weak fee-one zero anchors and both tail fees remain unchanged. More strongly, every simultaneous **legal fixed-E fee decrease preserves all actual backward states A,lambda,e exactly**. Proof: decreasing fees only decreases cap penalties, so the new A and lambda are <= old by backward induction. Since new labels are legal, S'_i<=lambda'_i<=old lambda_i. Hence t'_i>=E_i-old lambda_i and t'_i>=1. Reverse-inductively assuming all downstream A unchanged, every cap candidate at i is A_ij-1+t'_i>=old lambda_i+E_i-old lambda_i=E_i>=old A_hi; every other candidate is unchanged. Thus A'_hi>=A_hi, while monotonicity gives the reverse inequality. All A and therefore lambda,e remain unchanged. This proof also handles the zero-offset case, whose t>=1 is required separately. Equivalently the direct state-preservation threshold L_i=max(1,max over cap turns h,i,j of A_hi-A_ij+1) is always <=max(1,E_i-lambda_i), so every legal reduction automatically satisfies it. In particular retimed zero anchors and tail are still weak, and any high made fee-one has offset1 (the row's unique zero already occupied), so the retimed prefix remains in the larger weak-anchor family, possibly with new full rows.

Define the exact gain

    G_r = sum_{old high i before h_r}(2^(S_i^*-E_i)-2^(S_i-E_i)) >= 0.

Under a valid lower-budget W<=r+1 induction for the weak-anchor family, the ordinary prefix mass deficit relative to r+1 is >=G_r, since the retimed prefix remains in that family by the preceding state-stability lemma. This is an explicit cumulative potential rather than assuming every consecutive weak-zero gap has mass<=1/2.

If s is the last high before h_r and no other regular point follows it before h_r, then S_s^*=r-1 (unless E_s-1 is smaller, but e_s>=r if s is in final gap). Indeed prefix e_s>=r, both outgoing edges to the only two retained terminal zeros h_r,h_(r+1) are actually type1 (the latter has no cap successor at all). Thus new lambda_s=r-1 from that min recurrence, s→h_r actual type1 and cup to next h has length2; every pair/v constraint to these terminal points permits r-1. The above state-stability result applies. This gives a concrete positive gain whenever s was unsaturated. We do not assert the same for a last high if a fee-one peak or other regular point lies between it and h_r.

One additional rank bridge: if a later carry q has lambda_q<=lambda_s, actual s→q type2 forces every incoming cup ending at s to extend to q. Thus for every i<s, U_iq>=U_is+1; C_iq>=C_is-1 because nontrivial forward cap counts are 1 or 2, and u_q>=u_s+1. Consequently E_q is at least the minimum feasible incoming value for E_s computed from those preceding original S_i and prefix ranks. This can relate a prefix retiming gain to later carry price, but does not supply a complete multi-point Hall inequality.

## Remaining work

The exact prefix legality enables an induction in weak-anchor stocks without assuming gap independence. The cumulative prefix deficit ought to pay the excess of a later gap with delayed carry; a saturated native point before the boundary gives the already proved direct reset and no excess. Without such a reset, one must bound a whole suffix of nonsaturated gaps and multiple carry points. No universal such bound is claimed here.
