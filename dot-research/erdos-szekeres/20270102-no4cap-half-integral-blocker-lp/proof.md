# Half-integral blocker-cover LP, exact complementary rounding and shared-capacity dual

Use the exact two-bit normal form and blocker graph of the preceding theorem. Let x_i=epsilon_S(i), y_i=epsilon_E(i) on each regular point, and w_i=2^{-d_i}. Integer pair weight is w_i 2^(-x_i-y_i). Blocker constraints are x_i+y_j>=1 for every actual maximal-cup/two-cap blocker; d_i=0 also requires x_i+y_i>=1; top row with v=2 fixes x_i=1. For nonfinal tail, x_i=lambda_i-D+v_i>=1 fixed and y_i a bit (outgoing blockers automatic), its objective is linear in y_i; final x/y fixed as in normal form. We optimize over legal bit assignments to a fixed realized state table. All rounded integer choices are legal actual labels by the exact blocker correspondence, even though arbitrary changes upward in fees may cause new backward states; legality does not require state invariance.

## Convex-envelope LP relaxation

For d_i>0 the positive fee constraint is automatic. Integer loss relative to w_i is 0 at (0,0), w_i/2 at (1,0) or (0,1), and 3w_i/4 at (1,1). Its convex envelope on the unit square is

    f_i(x,y)=w_i*max(x/2+y/4, x/4+y/2).

Both affine functions lie below all four vertex costs; for x>=y, barycentric mixture of (0,0),(1,0),(1,1) with weights 1-x,x-y,y realizes the first affine function, and the symmetric triangle realizes the second. This proves the envelope exactly. For d_i=0, the feasible triangle excludes (0,0), and the convex envelope is instead the single affine function

    f_i(x,y)=w_i*(1+x+y)/4, on x+y>=1.

The three allowed integer vertices determine this affine interpolation; using the square envelope here would be incorrect at the both-half point. When x_i=1 is fixed, the same formulas restrict linearly. Tail loss is linear because its x is fixed. Relax x,y to [0,1] with all blocker and local constraints and minimize total loss; total baseline minus that optimum is an upper bound on maximum integral W for this fixed table.

## Exact half-integrality

Partition the feasible polytope by the finitely many comparisons x_i>=y_i or x_i<=y_i at positive-offset regular vertices. On each closed region every f_i is linear and all constraints are:
* single-variable bounds/fixings to 0 or1 (including top fixes and substituted fixed tail values);
* signed two-variable inequalities z_p+z_q>=1 (blockers or a zero-offset local cover);
* signed two-variable inequalities z_p-z_q>=0 or <=0 (the region's comparisons).

Every vertex of such a region is half integral. To prove this, take all active equalities at a vertex and build an undirected graph joining variables that participate in each active two-variable equality ±z_p±z_q=c with integer c. In a component, pick a root variable z. Following a spanning tree expresses every variable as sigma_v z+k_v with sigma_v=±1 and integer k_v. A single-variable active bound fixes z to an integer. If no bound fixes it, every additional active pair equation either is automatically consistent or forces 2z to an integer (opposite signs upon eliminating the two endpoints). If neither occurs as a fixing, the component has a nonzero small signed perturbation preserving every active equation and, by strict slack, all inactive inequalities in both directions, contradicting extremality. Thus every root and propagated variable lies in (1/2)Z; bounds restrict them to 0,1/2,1. Since the overall LP has a minimizer, choose a region containing one and then a linear optimum at a vertex of that nonempty compact region. This proves existence of a half-integral optimum, not that all degenerately optimal LP points are half integral.

## Exact complementary rounding

Given any feasible half-integral point, keep all already integral coordinates. In round + replace x=1/2 by1 and y=1/2 by0; in round - replace x=1/2 by0 and y=1/2 by1. Both preserve every blocker and zero-offset cover: a half-entailing pair with one endpoint0 must have other endpoint1, both half endpoints become complementary, and a pair already having endpoint1 remains satisfied. Top fixed x=1 and other fixed coordinates are untouched. Tail y rounding is legal and objective affine.

At positive d, if both coordinates are half, the LP weight is 5w/8 (loss3w/8), whereas both rounded assignments have one bit1, weight w/2. The gap is exactly w/8. If at most one coordinate is fractional, the LP envelope is affine on that edge and equals average rounded weight. At d=0, the triangle envelope is affine (both-half weight w/2, both rounds also w/2), so no rounding gap. Thus

    (W_round+ + W_round-)/2 =
      W_LP(point) - (1/8) sum_{i regular: d_i>0, x_i=y_i=1/2} w_i.

In particular the integral optimum lies between this rounded lower bound from a half-integral LP optimum and the LP upper bound. The loss term is completely explicit; arbitrary actual geometry is not presumed to eliminate both-half points.

## Shared-capacity blocker-flow dual

After eliminating each fixed coordinate and already satisfied blocker, and handling any remaining single-arm requirement as a fixing, consider free regular positive-offset vertices with both copies variable. Minimize

    (w_i/4)(x_i+y_i+z_i),  z_i>=x_i, z_i>=y_i,

which is exactly the previous envelope. All variables nonnegative. Upper bounds1 can be omitted without changing the minimum: clipping x,y,z to1 preserves covers, z>=both, and cannot increase these monotone costs. Free d=0 vertices have cost constant w_i/4 plus w_i/4 each x,y, with an additional local cover edge x_i+y_i>=1. If a variable fixed to0 or1 is substituted, the remaining linear contribution and mandatory edge can be tracked directly; tail free y has coefficient w_i*2^{-fixed x_i}/2 and no outgoing S demand.

In the dual, let f_ij>=0 be weights on blocker cover edges. For each free positive-offset point, outgoing demand O_i=sum_j f_ij and incoming demand I_i=sum_h f_hi can use separate base budgets w_i/4, plus shared extra a_i,b_i>=0 with a_i+b_i<=w_i/4:

    O_i <= w_i/4+a_i,
    I_i <= w_i/4+b_i.

Eliminating a,b equivalently requires O_i<=w_i/2, I_i<=w_i/2 and O_i+I_i<=3w_i/4. This follows directly by dualizing z>=x,z>=y and its coefficient. Free d=0 vertices have independent budgets w_i/4 each, with local-cover dual demand consuming both arms; its constant loss w_i/4 is counted separately. The dual objective is total blocker (and zero-offset local-cover) flow plus the fixed/constant loss terms. This is an exact fractional shared-arm-capacity optimization, not ordinary linear weighted bipartite vertex cover and not asserted to be a min-cut.

## Scope for the full weighted inequality

To certify a fixed actual stock, one could use a sufficiently large feasible dual blocker flow, or use half-integral structure plus sharper geometric cuts compensating the explicit w/8 terms. Neither the universal LP upper W<=D+1 nor sufficient compensation for all half-half terms is proved here. The original weighted W remains open. The exact two-bit normalization, convex envelope, half-integrality, rounding identity and shared-capacity dual are rigorous structural tools.
