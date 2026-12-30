# A2 same-count side-change core A: both old residual port inequalities survive

## 1. Geometric result

For the original A (tooth-side change) template and its two cuts at longitudinal distance 800, the old core contains 34 live sites and has residual cost 17 or 16 according to the two port bits. Main chapter 19-hardness.tex proves the two lower inequalities charge>=17-d_i and gives the upper lists P0/P1.

The following same-point-count perturbation preserves both lower inequalities as real strict-row dual certificates **on top of** the old mandatory-edge marked-price M certificate, and is compatible with ordinary selected rows oriented away from the core on both arms. The original P0/P1 feasible purchases need not change, since all old strict comparisons persist. This solves the local A residual price and the actual interface with outward-selected straight rows. It does not prove the B,C,H core prices or full same-count assembly.

## 2. Explicit hierarchical perturbation

Use the original A coordinates and orientation: the left arm points west with teeth north, the right arm east with teeth south. Let the first displacement field be
      v_1(0,-100)=(-4,-1),       v_1(100,100)=(4,1),
and zero at every other site. These are the two source moves needed to preserve the mandatory-mark dual of the earlier A2-same-count-mandatory-mark-baseline package, with the horizontal component increased from one to four. The two old nonmutual-mark defect pairs are still resolved in the required direction (each moved source is brought closer to both of its diagonal square's common targets). All other mark-capacity columns are valid with unresolved ties allowed; this is checked afresh exactly.

At a smaller level apply the ordinary outward straight-chain ramps to the normal live sites on the left and right arms (and their outside continuations). In the global coordinates the second displacement field is:
 * left bottom (x,-100), x<0 a multiple of 100: v_2=(0,x/100);
 * left tooth (x,65), x<0 a half-odd multiple of 100: v_2=(0,(-x-50)/100);
 * right bottom (x,100), x>=200 a multiple of 100: v_2=(0,x/100);
 * right tooth (x,-65), x>=150 a half-odd multiple of 100: v_2=(0,-(x-50)/100).
Other sites have v_2=0 within this local prescription. Use actual coordinates p+epsilon v_1+epsilon^2 v_2 for sufficiently small positive epsilon on the finite patch/run, followed by a still smaller arbitrary generic rational perturbation. Old strict comparisons persist, the first-level marked-capacity signs remain intact, and the second-level ramp resolves selected ordinary right/left row ties as in the straight-ramp theorem.

For core A this also handles the two special one-row stations: the first-level move at (0,-100) makes it strictly closer than (-100,-100) to target (-50,65), and the move at (100,100) makes it strictly closer than (200,100) to target (150,-65). In each case the exact first-order squared-distance difference of the competitor minus the source is +70. These are the rows which would have been lost by the weaker diagonal unit displacement, despite the mandatory marks staying paid.

## 3. One true residual row per actual core station

Order the 34 original core live stations by increasing x (the longitudinal live order). On ordinary left arm sites use the adjacent outward-left target (x-50, opposite live height). On ordinary right arm sites use the adjacent outward-right target (x+50, opposite live height). At the four central special stations choose the following original rows:
  (0,-100) -> (-50,65);
  (25,65) -> (75,-65);
  (75,-65) -> (100,100);
  (100,100) -> (150,-65).

Each selected row is one genuine original inclusion-minimal residual row in the main A template. Every old strict helper remains a helper. All its old tied competitors become strictly farther than its source under the hierarchical displacement. For normal rows the sole tied competitor resolves by the outward ramp; the special rows just noted have first-order coefficient +70, and the other two have no tied competitor. Thus the complete candidate set of each chosen row is unchanged under the subsequent generic perturbation.

The actual geometric certificate has three exact incidence properties:
1. Every core-live helper in a chosen row has opposite parity from the source in the ordered 34-site list. Hence no column is paid twice by choosing all selected rows of one parity.
2. No edge in any of the 34 chosen rows is an old mandatory edge or a pair with a common nearest target. Thus the old nearest-mark dual consumes zero capacity on every such residual column.
3. For each candidate edge to an ordinary live site outside the core, either it is one of the two distinguished ports, or that exterior site's own outward-selected straight row does not contain the core endpoint. Consequently no nondistinguished exterior edge receives overlapping charge from the ordinary outward rows and the core rows.

These properties are finite geometric comparisons in the actual A patch; the independent replay regenerates all 115 old minimal rows and all 487 old columns, then checks the chosen rows and their ties, live parity, common-nearest geometry and exterior row incidence. In particular this is not an abstract path matching imposed on the stock.

## 4. Both port inequalities with full residual column capacities

Give weight one to each selected row at one of the two parities, zero to the other parity. There are exactly 17 rows at each parity. Every nondistinguished column has total residual charge at most one, and by property 2 it is disjoint from any old nearest-mark charge. By property 3 it is also disjoint from all non-port charges of the neighboring outward straight-run rows. Exactly one distinguished port is charged once and the other not at all (the first/last live site belong to opposite parities). Thus the two dual sums give
             residual charge to A >= 17-d_0,
             residual charge to A >= 17-d_1.
Here the charge may include full cost of the nondistinguished exterior columns that only this core's chosen rows use. It is not the old symmetric half-column convention, and no simultaneous assignment of those columns to another part is presumed.

For integral port bits the main A core lists P0 and P1 remain feasible with respective costs 17 and 16, since the old mandatory edges can still be purchased and every originally strict comparison is preserved. P0 also works for mixed port states. Hence the local same-count residual price above the marked mandatory baseline is exactly the old A price. This is a local geometry/price statement with the prescribed outward interfaces, not a full result for the other three cores or the entire drawing.

## 5. Independent exact geometric replay

The replay reads no incidence certificate: it directly generates the original A coordinates, reconstructs the old local nearest neighborhoods and residual rows from squared distances, recovers the exact counts of main A (34 core sites, 115 minimal rows, 487 columns, 24 external columns and the documented port indices), and constructs the 34 chosen rows just described.

It checks 32 exact hierarchical tie signs using the integer coefficients of epsilon,epsilon^2,epsilon^3,epsilon^4, 97 live helper opposite-parity checks, 257 zero-old-nearest-mark candidate checks, eight actual exterior-live incidence checks, and all 257 charged-column capacities across the two parity choices (131 and 126 respectively). It also independently checks 1,771 relevant mandatory-mark capacities after changing the A first-level displacement, including the four strictly resolved dangerous mark comparisons. The result is valid under any sufficiently smaller generic perturbation preserving the finite resolved signs. The old feasible upper lists are the ones proved in main chapter 19-hardness.tex/planar-assembly.tex; no new claim about B,C,H is made.
