# Residual-aware row presplitting for any exact-weight real vector: mixed extremes, exact marginal expectation, and legal L1/L2 bounds

2026-12-28. Graph with C3. Extends C3 disjoint exact-one row prerounding and our paid crossing-row local-radius theorem. Any real unit-box vector of exact physical weight; original rows may have arbitrary real sums. New measured row residual expression; no generic low residual.

## 1. Fixed row-sum convex extremes

Let x be any actual physical vector in [0,1]^N with sum_i x_i=N/3 integral, on a square cubic proper positive incidence inventory. For each original actual row r define s_r=sum_{i in r} x_i in [0,3], e_r=s_r-1, q_r=sum_{i<i' in r} x_i x_i', and E=sum_i x_i(1-x_i), U=sum_r q_r. Original row degree 3 and exact global material sum give sum_r e_r=0. Thus as prior paid theorem,
  U=(3/2)E+(1/2) sum_r e_r².
No assumption any individual row exact.

For a single s in [0,3] consider the convex polytope C_s={u in [0,1]^3: sum u=s}. A vertex has at most one fractional coordinate, because two could be perturbed with opposing increments preserving sum and bounds. Conversely the coordinates fixed to 0/1 determine at most one remaining by sum, so each such feasible configuration is a vertex. If h=floor(s), theta=s-h, these vertices are precisely permutations of h ones, theta if nonzero, and zeros. Every vertex has same pair product sum
  q_min(s)=h(h-1)/2+h theta.
This is the minimum pair sum on C_s: q=(s²-||u||²)/2, squared norm convex and maximized at some vertex (every point is a convex combination, Jensen), all vertices equal squared norm. In particular q_r-q_min(s_r)>=0. At integer s the formula remains exact including s=3.

For rational actual x, each row triple is a convex combination of these at most six rational extreme patterns, found by tiny exact LP on their coefficients imposing sum probabilities1 and all three coordinate expectations equal to original row values. Feasible because C_s convex hull of its vertices; exact rational coefficients polynomial bit length. This constructs random mixed extreme row with EXPECTATION of each coordinate its original value, and row sum exactly s for EVERY outcome (it need not be a binary row yet). Example s=3/2 and triple (1/2,1/2,1/2) is mean of the six permutations of (1,1/2,0), reducing q from 3/4 to 1/2 while preserving row sum and marginals.

## 2. Disjoint actual row presplit and legal bound

Color the actual simple row-intersection graph with b<=7 colors (max degree6), or b<=6 by constructive Brooks if actual incidence girth>6, as in previous C3 theorem. Weight each row by its nonnegative saving q_r-q_min(s_r). Choose a color class with total saving at least 1/b of total. Its row scopes are disjoint; independently sample the fixed-sum extreme pattern above on each chosen row, leave every other material unchanged. Every realization preserves TOTAL physical weight exactly N/3 even when individual chosen row sums noninteger or unequal1.

Within each chosen block pair products now sum q_min for that row. Every actual cooccurring pair whose two variables are in distinct blocks has unchanged expected product by independent marginal preservation; a mixed block/untouched or untouched pair likewise. A pair appearing in any other original row but within a chosen block contributes an extra change: its expectation is at most its original product if one uses a within-row randomized pair-transfer construction with conditional marginals and negative pair correlation. To avoid assuming this property of an arbitrary convex decomposition, one can use that construction explicitly as follows. Repeatedly select two fractional entries of the chosen triple, move to either endpoint of their fixed-sum feasible interval with probabilities giving mean-zero transfer. Their mutual product has expected decrease because of the negative squared transfer term; any pair involving at most one changed entry has unchanged conditional expectation. Iterating until at most one fractional gives a random extreme pattern with every coordinate marginal preserved and EACH distinct pair product expected no larger than original (tower property). With only three variables there are at most two transfer steps, rational probabilities and at most four leaves; thus exact finite rational distribution with the required stronger pairwise property. This works whether or not original incidence has repeated pairs across different rows. Use this distribution for presplitting. In highgirth linear case arbitrary convex decomposition also suffices because no other row repeats a chosen pair.

Consequently expected total U of mixed vector decreases by at least the selected row-class savings, possibly more. Conditional expectation chooses one actual outcome per independent block using original physical pair list (all pair occurrences counted), keeping expected U nonincreasing. Since every possible outcome preserves total weight, the selected mixed vector has exact global sum and
  U_after <= (1-1/b) U + (1/b) sum_r q_min(s_r).
Then ordinary deterministic exact-weight pair pipage of all remaining fractional materials yields binary legal weight N/3 and U_final<=U_after. As earlier, actual histogram gives parity defect D and all-bad defect both <=2U_final. Therefore
  D <= C E + (1-1/b) S2 + (2/b) Qmin,
  C=3(1-1/b), S2=sum e_r², Qmin=sum q_min(s_r).
One can independently run ordinary pair pipage from original x (no pre-round), giving D<=3E+S2; return the better verified actual output or choose smaller certified bound. All rational operations have polynomial bit growth: each transfer replaces a coordinate by boundary and leaves other at previous pair sum minus integer, and probabilities are rational ratios from current row triple; exact expected pair objective over independent unprocessed blocks computed with known marginals and within-block expected pair products. Three-member block at most two transfers so distribution trivial finite. No arbitrary real sampling assumption.

## 3. Explicit residual form and sharp paid-row consistency

Writing e=s-1 in [-1,2], case analysis h=0,1,2,3 gives q_min(s)=e_+ + (e-1)_+, where a_+=max(a,0). Thus, since sum e=0,
  Qmin = (1/2)||e||_1 + sum (e_r-1)_+
       <= (1/2)||e||_1+(1/4)||e||_2²,
using (e-2)^2>=0 for e>=1. Accordingly a convenient measured bound is
  D <= min {3E+||e||_2²,
             C E+(1-1/(2b))||e||_2²+||e||_1/b}.
The piecewise-exact Qmin formula is sharper when known.

If only P actual rows can violate count one, e outside paid rows zero, and exact global weight implies sum_paid s_r=P and sum_paid e=0. Then S2<=2P by e²<=e+2, and q_min(s)<=s on [0,3] gives Qmin<=P (zero on retained s=1). Thus mixed presplit theorem recovers sharp D<=C E+2P, with C=18/7 or5/2 highgirth, exactly as previous paid crossing-row theorem. When residual measured small it can improve paid-count bound substantially even if many rows deviate slightly. For exact feasible Ax=1 all e=0, gives original C E. Actual original legal word and row defects must be verified; if its D<delta N it certifies YES only under fixed-gap promise. No generic method to obtain low E/low residual x or solve all inputs.

This is a robust extension of actual C3 energy rounding to arbitrary smooth residual profiles at exact global weight. In particular a local-factor approximate solution need not preserve original retained row equations to use the measured residual certificate. No universal width, gap optimizer, or complexity theorem.
