# A5: Natural positive-radius interval packing controls the dimension overhead

## Statement
For a finite designated candidate-target strict improvement table at a source, let d0 be its unconstrained incidence dimension. Prescribe positive candidate lengths r_i, target lengths s_j, and put a_i=r_i/2, b_j=s_j. Assume a_i<b_j for all positive entries, the exact feasibility condition established before.

Take the family of open real intervals
  I={(a_i,b_j): entry (i,j) is positive}.
Let kappa be the minimum number of real points stabbing these intervals, equivalently the maximum cardinality of pairwise disjoint intervals in I. Empty family has kappa=0. Intervals that only touch at an endpoint are disjoint because the intervals are OPEN.

There is always a strict realization in dimension
  d <= d0+kappa+2.
This improves the previous bound in distinct radius counts and does not require uniform positive slack. The earlier near-equal-price-linear-dimension.md family has kappa=m and exact prescribed dimension m with d0=2, proving that linear growth in kappa is necessary in general, even for radii approaching identical within each side. Thus the coefficient one in the upper bound's dependence on kappa is asymptotically sharp (the fixed additive constant may not be).

## 1. Exact interval stabbing and disjoint packing
Choose a remaining interval with smallest right endpoint B. Consider all remaining intervals with left endpoint <B, take A to be their maximum left endpoint, and stab at X=(A+B)/2. Every such interval contains X, since A<B, and every remaining right endpoint is >=B. Remove all stabbed intervals. The residual intervals have left endpoints >=B, and are disjoint from the chosen first interval. Repeat. The recorded minimum-right-endpoint intervals are pairwise disjoint; each iteration also produces a stabbing point. Therefore the number of iterations equals both maximum disjoint packing and minimum hitting size. Rational interval endpoints produce rational hitting points. This argument handles coincident endpoints and repeated copies without treating open intervals as closed.

## 2. The finite kernel with exactly the needed number of levels
Let L_1<...<L_kappa be an optimal set of stabbing points. Choose
  x_i=min{L:L>a_i}, if such a level exists;
  y_j=max{L:L<b_j}, if such a level exists.
If a row has a positive entry, some stabbing point lies strictly between a_i and its positive b_j, so x_i exists. Similarly positive-column y_j exists. Moreover every positive pair has x_i<=y_j.

For kappa>0, realize unit vectors G(L) in R^kappa for the selected levels with dot min(x,y)/max(x,y), via the simple orthogonal exponential recursion used in earlier A5 notes. Define partial baselines
  U_i=(a_i/x_i)G(x_i) if level exists, otherwise zero;
  W_j=(y_j/b_j)G(y_j) if level exists, otherwise zero.
Every norm is STRICTLY less than one by choosing strictly beyond/before the prescribed endpoint. For any pair with both levels, the dot K equals theta_ij=a_i/b_j when x_i<=y_j, and theta_ij(y_j/x_i)² otherwise. If a level is missing, K=0. Thus K<=theta for every pair, with equality on every positive.

The empty interval family uses zero-dimensional zero baselines; that is consistent with all-negative tables.

## 3. Append the original incidence witness
For strict unconstrained witness v_i,t_j after candidate inversion, append scaled witness as in the previous A5 results:
  u'_i=(sqrt(1-delta) U_i,sqrt(delta) a_i v_i),
  w'_j=(sqrt(1-delta) W_j,sqrt(delta) t_j/b_j).
Take sufficiently small delta>0 so all these partial norms are less than one, and append two orthogonal private norm-completing coordinates. The final unit cross dot is
  (1-delta)K_ij+delta theta_ij(v_i dot t_j).
Since K=theta at all positives and K<=theta for negatives, this produces every required positive and strictly negative comparison. Multiplying directions by the prescribed radii, using distinct finite witnesses, and independent sufficiently close rational sphere retractions give the same distinctness and rationality properties as the other A5 price theorems. Witnesses with weak equality negatives may be strictly contracted first. Hence the promised dimension bound d0+kappa+2.

If one uses the exact rank of K rather than the selected number of levels, the dimension bound can only improve. The stated result is explicit without rank compression.

## 4. Consequences
- For the prefix+singleton near-equal exact m-dimensional family, the m diagonal intervals (a_j,b_j) are pairwise disjoint since b_j<a_(j+1). Conversely a stabbing point inside each diagonal interval also lies in every positive prefix interval ending at that b_j, so kappa=m. This proves quantitative sharpness with fixed d0=2 and arbitrarily small within-side spread, not merely failure of a particular construction.
- If all positive logarithmic widths log(b_j/a_i)>=Delta>0 and L is minimum of the two individual logarithmic radius spreads, then any ordered disjoint chain has consecutive left endpoints separated in log by at least Delta and likewise for right endpoints. Therefore (kappa-1)Delta<=L and d<=d0+floor(L/Delta)+3. This improves the earlier factor-two margin-grid bound. It also covers L=0 by kappa<=1. If only a few positive intervals are narrow/disjoint, the exact kappa bound can be far sharper than using minimum width.
- If combined length spread R<2, all a<b with a common interval interior, so kappa<=1. If R<=2, max a<=min b; no three positive intervals can be pairwise disjoint. Indeed for an ordered hypothetical three, b_1<=a_2 and b_2<=a_3, but every a<=L<=b where L between max a,min b; so a_2=b_1=L and positivity forces b_2>L>=a_3, contradiction. Thus kappa<=2, recovering the sharp threshold theorem.
- No assertion is made about minimal ambient dimension as a function of kappa beyond the sharp linear worst-case growth; some tables with large kappa (including the earlier identity-only bounded-spread family) can have much smaller dimension.

## 5. Independent exact controls
Companion -replay.js/-data.json contains 56 banks, including 32 small heterogeneous and all-negative controls, 12 larger heterogeneous banks, and 12 structured near-equal/endpoint-touching prefix+singleton inventories. The interval hitting size agrees with independently computed longest disjoint-chain DP in every bank, and with independent exhaustive midpoint-cell subset stabbing for 40 banks. The full disjoint chains and selected levels are retained. Open endpoint-touching chains at kappa up to 32 are explicitly covered. Across the 56 banks:
- 58,368 exact rational kernel-plus-lift signs (20,949 positives; 37,419 negatives).
- 25,993 kernel comparisons equal threshold; 32,375 strictly below, including 11,011 with a missing row or column level and zero kernel entry.
- 3,080 physical comparisons from independently constructed/retracted rational directions, checked both as directions and actual physical dot inequalities; 656 exact unit norms and corresponding physical squared radii, 6,218 distinct-label comparisons.
- The witness for each all-negative bank is a literal negative incidence feature with kappa=0, not a skipped case. The near-equal and touching families reach the predicted kappa=m.

These are independent finite controls of a purely finite geometric incidence realization theorem. No complexity-class implication or full graph extension is claimed.
