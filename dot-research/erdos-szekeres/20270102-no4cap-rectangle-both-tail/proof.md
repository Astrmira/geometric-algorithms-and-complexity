# Rectangle-credit unit extension to oversized tails in both rows

This extends the rectangle-credit mixed-unit theorem: **remove the previous requirement that a two-row unit's first row have no oversized tail**. Keep its tight zero first anchor, second zero anchor, native source/activation witness conditions, and all singleton conditions. If a nonterminal two-row unit has any oversized point in either row and M>=2, require actual outgoing rectangle flag sigma'=1 at the next unit. Terminal pairs need no outgoing rectangle. M=1 has a separate unconditional argument below. Thus arbitrary-size admitted zero blocks (plus sparse separators) still satisfy W<=D+1. Full unrestricted arbitrary-fee theorem remains open.

Use the earlier notation B, b=max(0,B-y), M=max(1,b,L_y-y,L_(y+1)-y), Phi(b)=1/2-2^(-b-1), rectangle credit c(b)=2^(-b-2), Psi=Phi+sigma*c(b). A strongly activated max rectangle A=B<e covers all current complete prefix columns through e even though its lifetime is only through row B.

## 1. Both tail combs and ordinary/rectangular prefix accounting

For M>=2 put alpha=2^(-M-1). The first row's oversized points (offset d>M) except their last are non-tight: otherwise outgoing tight same-row A to another oversized point exceeds combined maximum. Their ordinary half/full comb mass is <=alpha. In the second row, oversized points have offset j>=M and likewise weigh <=2*alpha.

Restrict the first row envelope to occupied slots <=M. This preserves the previous pair proof exactly: with s=b for sigma=0, s=min(M,b+1) for sigma=1, the source envelope through M is U1=1+2^(-s-1)-2^-M. Its oversized mass is accounted separately by the additional alpha bound, so all unused upper-band source slots remain available for the target's prefix charges; no vacancy spent twice. Use the previous target nominal U2=1-2^-M and exact matching-charge proof for target columns through M, including the old active rectangle's stronger coverage where relevant.

If the target has a positive prefix hole j0<=M-1, its charged prefix weighs at most 1-2^-j0, the remaining slots through M-1 at most 2^-j0-2^(-(M-1)), and its entire oversized tail <=2^-M. Thus its effective mass including tail is <=U2. If no prefix hole, with nonempty oversized tail, last prefix point at j=M-1 is non-tight. Exactly as in the prior rectangle-credit unit proof, its actual surcharge (old barrier or occupied same-column source point), or the unused matching source vacancy, gives >=alpha of spare target accounting. Thus any remaining target excess over U2 is at most alpha. Source excess is <=alpha, so combined oversized error above U1+U2 is <=2alpha=2^-M.

For M>=2 the unflagged base envelope is 2+Phi(b')-Phi(b), b'=M-2. If old sigma=0, the demanded next rectangle supplies c(b')=2^-M=2alpha, exactly pays the oversized error. If old sigma=1 and M>=b+1, source envelope has further gain c(b), clearing the old credit before the identical new flag payment. If no oversized points, the ordinary already proved unit pays without requiring a new flag.

## 2. Special unchanged active rectangle M=b>=2

Here old sigma=1 and the new relative barrier drops by two, so the old active flag persists: c(b')-c(b)=3*2^(-M-2)=3alpha/2. We need reduce the coarse combined oversized error from 2alpha to 3alpha/2, supplied by the old rectangle's extra column in the second row. Its lifetime includes the second row (y+1<=B), and covers absolute column B+1=y+M+1, the first possible target oversized slot j=M.

If target has a prefix hole through M-1, its oversized error was already zero. Otherwise target first high slot at j=M, when occupied, has the real surcharge because the prefix through it is complete. If it is not last, its non-tight fee>=M+2 yields mass<=alpha/2, while all subsequent tail points' comb mass<=alpha. If it is last its weight<=alpha. If slot M is absent, the latter comb bound <=alpha applies to all later points. Thus entire target high tail weighs at most 3alpha/2 rather than 2alpha. Its non-tight last-prefix slot reserve alpha remains available by actual surcharge there. Hence target residual <=alpha/2, first-row oversized mass <=alpha, sum<=3alpha/2, exactly the existing credit increase. No additional activation is needed (old flag persists).

## 3. Terminal pair with both oversized tails

The previous terminal top accounting gives effective target mass <=1/2+alpha even with oversized tail, because the complete prefix nonlast quarter-weight sum through M-1 is 1/2-alpha and the ordinary tail <=2alpha. If a prefix hole occurs, the top suffix comb pays it and effective mass <=1/2. Source has oversized excess at most alpha as above. Therefore pair mass

    <= U1 + alpha + 1/2 + alpha
     = 2-Phi(b)  (minus c(b) when old sigma=1,M>=b+1).

This clears all incoming potential except potentially old sigma=1,M=b. In that case the same active rectangle surcharge through target oversized offset M reduces the top tail to at most 3alpha/2 (top nonlast S<=y-1 evaluated in its own row as usual; last S<=lambda). Effective target mass <=1/2+alpha/2. The combined pair retains spare alpha/2=c(b), precisely clearing the expiring rectangle credit. No outgoing flag is needed.

All target matching source vacancy charges are identical to the earlier terminal-pair proof, and source tail mass is now explicitly added rather than silently using these capacities.

## 4. M=1, including source oversized tail

Here no tight nonlast point can occur in the second row, since its same-row tight edge to a later point would have A>=y+2>combined maximum. Ordinary target mass<=1. In the first row, if slot one is occupied and there is an oversized tail, its point must be non-tight (a tight outgoing edge to a later same-row point would yield A>=y+2). Thus it weighs at most 1/4; first-row tail comb at offsets>=2 is <=1/4 and the tight zero anchor <=1/2, so first-row mass <=1. If no tail, first row also <=1; if slot one absent first row <=3/4. This proves the pair <=2 for b=0,sigma=0, with outgoing barrier expired.

If b=1 or old sigma=1,b=0, the old coverage surcharges first-row complete slot one. With an oversized tail its non-tight point now weighs <=1/8, so first-row mass <=7/8; without tail <=3/4; if slot one absent <=3/4. If b=1, old active barrier surcharges the target zero point. Since all target nonlast are non-tight, target zero point if nonlast weighs <=1/4, the remaining ordinary comb <=1/2, so target mass<=3/4 (a lone zero point weighs <=1/2). Pair <=13/8, sufficient for either incoming Phi(1)=1/4 or Psi(1,1)=3/8. If b=0,sigma=1, the old rectangle expires before target; if source slot one exists, its same-column cap surcharges target zero, giving the same <=13/8 pair bound; if absent, source <=3/4 and target <=1, pair <=7/4. This clears the incoming 1/4 credit. All M=1 arguments apply also to a terminal pair. No outgoing flag is necessary.

## 5. Actual both-oversized fixture and replay

The following true integer GP no-four-cap stock has both rows oversized, with a newly available rectangle that admits the extension. Coordinates:

    (0,0),(200,1),(400,4),(600,-1000),(780,-999),(802,1000),
    (804,-10),(805,6000),(806,5000),(200000,-1010),
    (200200,399796),(200406,199585040),(200600,1000000000000).

Legal labels E=(1,1,2,2,3,3,4,4,5,3,4,5,5), t=(1,1,2,1,2,4,4,4,4,1,1,1,1), D=5. Recomputed lambda=(0,0,0,1,1,0,1,0,1,2,3,4,5), e=(0,1,2,1,2,3,3,4,4,2,3,4,5). Both origin-row zero and origin-row one contain absolute e=4>M=3. Their tight-edge maxima are each 3, and the second-row native tight point index 4 to index 8 has actual A=3,e_8=4, yielding an activated rectangle for the next unit. All ordinary legality and no-four-cap conditions hold. This is not a weighted counterexample; it exercises the newly permitted source tail.

Exact independent native-compatible replay extends the previous rectangle-unit program with both-row tail conditions and the real above fixture, up to eight consecutive true cup-shear concatenations of it, and mixed concatenations with the previous oversized-target motif. Across 1,836 actual random stocks at three modes plus 144 constructed tables (5,652 tables total), all 4,948 zero blocks admit a valid partition, 113 genuinely require pair units. Chosen units: 1,667 pairs, 446 terminal pairs, 327 late activations, 586 with old barrier, 266 oversized-second pairs, 74 oversized-first pairs (73 oversized in both), 200 active rectangle entries, 400 rectangle-related pairs. Every exact inequality and final bound passes. These are controls of the analytic sufficient subfamily, not a proof every stock has such a partition.

Remaining obstacles include genuinely longer delayed maximum barriers without available native source/witness, and dense missing-zero rows not handled by separator resets.
