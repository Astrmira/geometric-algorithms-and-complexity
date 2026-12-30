# A2 same-count parity-adjustment core B: both old residual port prices survive a reverse-row baseline exchange

## 1. Exact local result

For the old B parity-adjustment template and its two cuts at distance 800, main chapter 19-hardness.tex gives core residual inequalities charge>=17-d_0 and >=17-d_1, with P0/P1 integer feasible lists. We give explicit same-point-count physical perturbations and two exact 17-unit row dual certificates recovering both old inequalities, compatible with the old mandatory **baseline price** and outward-oriented adjacent straight-run rows.

A key difference from the earlier mandatory-mark-only certificate is that one unit of its baseline dual is moved from an old nearest marked row to a genuine reverse row that is not itself a nearest-singleton row. This preserves the full baseline objective M, while freeing a critical residual column. The old mandatory edge set still pays this exchanged baseline. The result is local to B and its outward interfaces; C and H and the full assembly remain to be proved.

## 2. The special reverse-row exchange in B

Let X=(-50,-140), Y=(50,-140), t=(0,-200), u=(-100,-100), v=(-100,-200). The old nearest set of t contains both X and Y; neither nearest relation is mutual (the old nearest neighbors of X and Y are respectively (-100,-100) and (100,-100)). Thus the old marked rows X->t and Y->t each had mandatory baseline weight one. The residual edge XY is a useful B core column. Under any generic resolution of their nearest tie it pays one of those two marked rows; with both marked weights fixed, the residual column has no capacity left. This explains a genuine obstruction to combining the unmodified marks and core duals.

Use the first-level B movements of the mandatory-mark baseline package at (-100,-200) and (100,-200), namely (-1,-1) and (1,-1), and additionally move X by (1,1), leaving Y,t fixed at that level. The exact old tie difference |X'-t'|^2-|Y'-t'|^2 has leading coefficient +20 in epsilon. Thus X is the farther source and XY would pay X->t, but does not pay Y->t.

Remove the dual weight one on X->t and put it instead on the genuine reverse row t->X. Its old strict helpers are exactly X and u. Its sole old tied competitor other than the source is v, and the prescribed first-level movements make |v'-X'|^2-|t'-X'|^2 have leading coefficient +420. Hence the reverse row's helper set stays exactly {X,u}. The column Xt retains direct baseline weight one, so the baseline objective is unchanged. The nonforced column tu has no common nearest target and no overlap with any of the chosen B residual core row columns below. XY now receives zero baseline charge. The old forced-edge set still pays the exchanged baseline directly via Xt.

This is an actual row replacement, not a decision to ignore a mandatory edge or a heuristic decrease in the old base price.

## 3. Freeing the mutual-upper-chain columns without losing the baseline

In addition to XY, the only old charged residual columns in B are adjacent tooth pairs on the upper T chain. Each such pair has exactly one common nearest target, the midpoint's lattice site on row y=100, and both nearest relations there are mutual. For every adjacent tooth pair s,u with this common target l, make their distances to l distinct. Give the farther source's mark towards l weight zero and its reciprocal mark weight one, retaining the closer source's original half weight and its reciprocal half. Then the tooth pair itself takes no mark charge. Direct weights on all old mutual edges still sum to one.

This reweighting is globally safe on the upper chain: every affected mark can only acquire a second use in a common-nearest-target pair at its own target. For tooth targets and row-100 lattice targets these common pairs have exactly one such target, never two. Their marked-column charge is at most one regardless of the chosen zero/one direction. None is an old mandatory edge. The only nonmutual-double-target defects near B are those already resolved by the older first-level moved sites.

Use the second-level outward ramp on both arms: at a left bottom site (x,-100), x<0 multiple of 100, v_2=(0,x/100); at a left tooth v_2=(0,(-x-50)/100). At a right bottom site v_2=(0,-x/100), at a right tooth v_2=(0,(x-50)/100) for positive x. Other sites have zero second-level movement. These resolve every relevant upper-chain tooth pair's distance comparison to its common row-100 target except the middle pair (-50,65),(50,65). Move that pair's target (0,100) by third-level vector (1,0), making the left tooth the farther one. Thus use actual coordinates p+epsilon v_1+epsilon^2 v_2+epsilon^3 v_3, followed by arbitrary sufficiently smaller generic perturbation. The mark directions defined by these strict signs remain fixed in that neighborhood.

The independent replay verifies the entire resulting baseline dual, including all affected nearest-pair columns, the reverse-row charge on tu, direct baseline cost one per old forced edge, and the absence of unresolved co-target charge overflow. There is no claim that the modified baseline consists only of old nearest marked rows; the earlier marked-only certificate exists independently, while this exchanged certificate is specifically used for compatibility with B's residual dual.

## 4. Explicit two residual duals

Each of the following seventeen source->target rows carries weight one. They are genuine original B residual rows. Under the above perturbation some acquire extra helper candidates; the certificate includes every added helper and every still-unresolved tie in its column check.
 For left port d_0:
   (-800,-100)->(-850,65)
   (-700,-100)->(-750,65)
   (-600,-100)->(-650,65)
   (-500,-100)->(-550,65)
   (-400,-100)->(-450,65)
   (-300,-100)->(-350,65)
   (-200,-100)->(-250,65)
   (-100,-100)->(-150,65)
   (-50,-140)->(150,65)
   (50,65)->(200,-100)
   (150,65)->(200,-100)
   (250,65)->(200,-100)
   (350,65)->(200,-100)
   (450,65)->(300,-100)
   (550,65)->(400,-100)
   (650,65)->(500,-100)
   (750,65)->(600,-100).

 For right port d_1:
   (-750,65)->(-900,-100)
   (-650,65)->(-800,-100)
   (-550,65)->(-700,-100)
   (-450,65)->(-600,-100)
   (-350,65)->(-500,-100)
   (-250,65)->(-400,-100)
   (-150,65)->(-300,-100)
   (-50,65)->(-200,-100)
   (50,-140)->(-250,65)
   (100,-100)->(100,100)
   (200,-100)->(200,100)
   (300,-100)->(300,100)
   (400,-100)->(400,100)
   (500,-100)->(500,100)
   (600,-100)->(600,100)
   (700,-100)->(700,100)
   (800,-100)->(800,100).

The exact independent replay regenerates the original B core geometry, computes all potential candidate helpers of every selected row after the hierarchical displacement, and checks:
* all columns have combined baseline plus this residual dual charge at most one;
* the designated port is charged once and the other not at all;
* every non-port column from a core row to an ordinary live site beyond the cut is absent from that exterior site's selected outward row. Thus no double charging occurs at the B interface, under the directional accounting used for the straight ramp.

Summing either of these seventeen row inequalities gives the corresponding local price inequality charge>=17-d_i, with baseline M simultaneously paid by its own adjusted dual. The original B P0/P1 lists still serve the old strict rows, which remain strict under the small displacement; the modified baseline is paid by those lists together with the old forced set. Hence the local residual prices are the original 17 or 16, not a reduced parity-block price. This preserves the role of B's old even-length core block at this geometric local step.

## 5. Exact independent replay and limitations

The standalone BigInt replay regenerates the original B template and its local nearest sets, all 34 core live sites, 116 old minimal rows, all 539 old columns and original port/external-column identities. It reconstructs the reverse row from actual distances (exact leading differences 20 and 420) and clears the special XY column. It checks 879 nearby old direct baseline weights, 1,766 baseline columns, 23 actual cleared mutual tooth pairs in the verification halo. For the two selected residual lists it verifies 34 real rows, 18 old tied competitors remain farther, 30 newly improving tied candidate inclusions, zero unresolved selected tie ambiguity in this explicit hierarchy, 430 combined baseline-residual column checks, designated port weights and fifteen exterior interface controls. No numerical LP solver is needed to replay these final two integer-weight row lists.

All local signs are strict where needed and all unchanged strict comparisons are stable, so a further generic small perturbation removes the remaining equalities without invalidating the certificates. This establishes the local B price in the same-point-count physical construction with outward interfaces. The C and H cores and the complete same-count global price still require independent compatible proofs; a full published integer or LP theorem is not inferred from this local result.
