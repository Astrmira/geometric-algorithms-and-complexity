# Rank-one projection-order disjunction coupled to reciprocal angular displacement

This is an additional exact necessary branch mechanism for the eight-site C4 complete two-metric pair cover. It concerns ordinary strict ellipse geometry. It does not by itself close a chart or improve a global contrast bound.

## 1. Signs at the two rank-one endpoints

For a complete strict pair cover by a determinant-one reciprocal metric pair Q,Q^{-1} in the geometric mean plane, use orthonormal axes X,Y with X the major eigenaxis of Q, Y its +90-degree rotation. The first metric favors the old color of every crossing pair, the second the new color, with one connected crossing component in every pinned eight-site chart. In these axes the crossing comparison is affine in the squared relative axis weight. Strict opposite preferences at two positive weights force the same preferences at the corresponding rank-one extremes (only X squared and only Y squared). This is precisely the crossing-product criterion already proved independently in the flip-schedule theorem.

The 70 four-label determinant signs `D_X=det[X,Y,X²,1]`, `D_Y=det[X,Y,Y²,1]` are consequently fixed by the oriented order type and by the chart's selected coloring. For a convex crossing (a,b)/(c,d), old edge ab, `s=ori(a,b,c)`, the signs in the ordered rows a,b,c,d are `D_X=-s`, `D_Y=s`. This follows either from the weighted square crossing identity or the incircle determinant: with c above ab, d below, a positive determinant means d is inside the circle through a,b,c. For a nonconvex four-set, put its unique interior site d last and outer triangle a,b,c first. Strict Jensen for the rank-one squared projection (generic all projected coordinates distinct) gives the same sign `ori(a,b,c)` for both determinants. Reordering rows changes sign by the permutation parity. No numerical lifting or choice of intercept is involved.

## 2. Necessary permutation conditions from divided differences

Consider any candidate increasing X projection order P of the eight labels. The second divided difference of Y on three increasing X nodes has the sign of their oriented triangle (its determinant is the positive Vandermonde times that divided difference). On four increasing X nodes, the third divided difference has sign D_X with the row permutation parity: `det[X,Y,X²,1]=det[1,X,X²,Y]`. For increasing Y order the corresponding two signs both reverse, since orientation is reversed and `det[X,Y,Y²,1]=-det[1,Y,Y²,X]`; therefore identical sign tests apply using the original triangle sign and D_Y.

For four increasing knots, interpolate the projected heights by `a_0+a_1 x+a_2 x²+a_3 x³`. On a three-subset T the second divided difference equals `a_2+a_3 sum_{i in T} x_i`, while on the four-set it equals a_3 at third order. In omit-descending order the sum increases strictly. Hence the four triple signs are nondecreasing if the four-set D sign is positive, and nonincreasing if negative. On a five-set, interpolate by degree four; each third divided difference on a four-subset S equals `a_3+a_4 sum_{i in S} x_i`. Thus those five signs have at most one switch. These are necessary for arbitrary distinct knot spacings, not a uniform-grid assumption. Their exact elementary proof follows by reducing the highest-degree monomials modulo the product of the subset's linear factors, or directly from the standard divided-difference recurrence.

Check all increasing projection permutations under these finite sign constraints. Reversal symmetry holds (second divided difference unchanged by reversing the independent coordinate; third reversed with corresponding row orientation); we retain only orders with first label smaller than last. A simultaneously oriented pair X,Y is compatible only if, for every triple a,b,c occurring in increasing X order, a middle Y maximum gives negative orientation and a middle Y minimum positive orientation. Include both Y reversals, and then both simultaneous reversals of X,Y. This condition is merely necessary, not a coordinate-realization algorithm. For the seven pinned charts the resulting counts are respectively (X orders,Y orders,normalized pairs): (12,10,119), (10,12,119), (10,12,119), (10,12,119), (15,15,221), (13,14,180), (14,13,180).

## 3. Eliminating the common perpendicular-axis phase

In the existing chart, base-frame oriented edge differences (i<j) point into the closed right half-plane, with their normalized directions θ_i in [0,1]; θ=0 means downward vertical, θ=1 upward vertical, and d/|d|=(sin πθ,−cos πθ). The one distinguished vertical edge takes its pinned endpoint b. Other directions are strictly in (0,1). Triangle signs give the same strict direction order used by the source atlas.

Orient the major eigenaxis into the right half-plane, write u=(sin πα,−cos πα), v=(cos πα,sin πα), and simultaneously reverse X,Y if necessary. For a generic stock and axes all projection differences are nonzero, hence 0<α<1 and α≠1/2 (the distinguished vertical edge would otherwise have a zero projection). Then

    sign(d·u)=sign cos π(θ−α),
    sign(d·v)=sign sin π(θ−α).

For a candidate X,Y permutation pair, the sign of each projection difference is determined by its inversions. Let N_X,N_Y be negative edges, P_X,P_Y the complements. If α∈(0,1/2), a generic actual bank must have

    max(0, {θ_i : i in N_Y}, {θ_i−1/2 : i in P_X})
      < α <
    min(1/2, {θ_i : i in P_Y}, {θ_i−1/2 : i in N_X}).

If α∈(1/2,1), the analogous lower/upper lists are

    max(1/2, {θ_i : i in N_Y}, {θ_i+1/2 : i in N_X})
      < α <
    min(1, {θ_i : i in P_Y}, {θ_i+1/2 : i in P_X}).

Eliminate α: every lower expression must be strictly less than every upper expression. The constraints are of form θ_i−θ_j<a/2, integer a, with a dummy constant θ_C=0. Substitute the pinned vertical angle. Reject a case only if a row already contradicts the exact direction-order transitive closure or the strict open (0,1) bounds; remove only rows implied by those same bounds. E.g. if θ_i<θ_j is forced then θ_i−θ_j<0 is automatic and θ_i−θ_j>0 impossible. All arithmetic is in integer half-periods. No optimization routine is trusted for this reduction.

After these reductions exactly 119,119,119,119,221,180,180 cases remain, respectively. This alone is sometimes restrictive but was weak on the hard classes 2,3 in preliminary angle-only controls.

## 4. Link each candidate projection order to raw displacements

The physical chart aligns each endpoint frame by rotating its distinguished vertical direction back to vertical. As in the earlier raw-amplitude theorem, its raw normalized displacements are U_i=θ_{+,i}−θ_i+1−s_+, V_i=θ_{−,i}−θ_i+1−s_−, and

    D_i=U_i−V_i=θ_{+,i}−θ_{−,i}−s_++s_−.

Let the principal components of edge d be A=ΔX, B=ΔY. Up to positive common scales the actual reciprocal transformed vectors are d_+=(r A,B), d_-=(A,r B), r>1. Their cross product `cross(d_-,d_+)=(1−r²) A B` and their dot product `r(A²+B²)>0`. The raw endpoint difference is therefore in (-1/2,1/2) in π units, with exact sign `−sign(A B)`. This uses the actual reciprocal metric maps Q^{±1/2}; the two alignment rotations have already been canceled by s_+,s_−. Hence every candidate orientation pair adds 28 necessary constraints `s_i D_i≥0` with s_i = + if that edge is inverted in exactly one projection order, and − otherwise. The chart's plus color is the old color of the selected crossing component, so X is indeed its favored (major) axis, as in section 1.

The branch disjunction is entirely in the existing raw chart variables, no extra unknown phase or metric fitting. The 7 joint row banks respectively contain 505,599,569,566,740,636,636 distinct rows. All generic actual banks satisfy one candidate conjunction; any strict cover can be perturbed without losing its strict endpoint traces and fixed chart orientation code, avoiding finitely many equal projection hyperplanes and other vertical coincidences. With the distinguished chart alignment recomputed continuously, any original limiting bank belongs to the finite union of CLOSED conjunctions obtained with the weak forms of the above rows. Thus ties and boundary equalities are not lost. The strict case elimination was applied before taking this closure, not by claiming a strict inequality remains strict at degeneracy. The contrast/r can be held fixed during perturbation.

## 5. Exact disjunction certificate and replay

A chooser may examine an LP candidate and select some violated rows. The checker accepts only if each surviving candidate conjunction contains at least one selected row (exact finite set membership); any real bank must satisfy at least one selected weak row. Prefix-splitting `q_1<=0`, `q_1>=0,q_2<=0`, etc. through that selected list covers all real configurations, including equality. No numerical candidate value or set-cover heuristic is used in the proof of validity. For an angle row q=θ_i−θ_j−a/2; for a raw sign row q=−s_i(θ_{+,i}−θ_{−,i}−s_++s_−). The checker regenerates these integer-normalized chart rows independently. A single meta-generator may suggest a small common hitting set but does not supply the candidate conjunctions to the trusted checker.

`axis_order_cone.py`, `joint_axis_order.py` are standalone local modules; run `python replay.py` and `python joint-replay.py`. The first independently verifies 196000 literal divided-difference identities using exact Fractions on actual arbitrary stocks, all 72763 strict half-period inequalities from 100 true orthogonal axis choices, and all 140 rank-one determinant signs of the previous actual complete K8 witness normalized into chart 4. It then checks 560 synthetic rational order-compatible midpoint banks: angle-only excluded 130, with ≤5 selected rows. The second checks 1199 actual reciprocal-vector signs and 840 synthetic order-compatible midpoint banks with raw sign patterns of rational hypothetical principal-axis positions; 689 are excluded by the joint conditions but not by the angle-only test, all with at most three selected rows. Hard classes 2 and 3 respectively 107/120 and 105/120. These are controls of the finite disjunction mechanism, not realizability measurements, not new mathematical global exclusions. Unlike the earlier interval-box heuristics, each strong separation uses only one to three distinct rows in these controls. The actual physical K8 stock and actual chart row conversion are separately tested in `joint-physical-replay.py`.

The `*-axisjoint.py` native search/checker files preserve all existing row indices and branch formats, adding only this new branch. Their utility on the remaining true LP tree must be measured from independently replayed saved search checkpoints, not inferred from artificial controls.
