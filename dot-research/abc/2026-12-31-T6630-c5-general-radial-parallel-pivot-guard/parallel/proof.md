# Addendum: parallel complete lines are the neighboring-sum dual of common-origin radial guards

The preceding general radial-pivot packet proves safe-five bounds from one excluded guard per occupied ray and a shared neighboring-product threshold. Here the same mechanism applies to arbitrary **parallel complete lines** and a neighboring-sum threshold.

**Theorem.** Let N distinct sites lie on r occupied parallel lines in R^3. If N-r>=8, they have a safe five against strict ordinary three-ball traces. In R^4 the corresponding sufficient condition is N-r>=9. Hence any sixteen-point stock supported on at most eight arbitrary parallel lines has minimum three-trace transversal at most eleven. The statement holds for arbitrary N,r and arbitrary distributions on the lines, including singleton lines, arbitrary signed axial coordinates, and threshold ties. This is also valid for affine scores minus a fixed height convex along each line. No analogous conclusion is asserted by this proof for arbitrary collections of nonparallel lines.

Choose the common oriented unit direction u and write points on line j as b_j+t u, with b_j·u=0. Axial coordinates t may be positive or negative. For an ordinary ball score f(p)=2 c·p+B-||p||^2, two physical labels at axial positions t,g on the same line satisfy

    f(b_j+t u)-f(b_j+g u)=(t-g)(2 c·u-t-g).

The transversal position b_j and the intercept cancel. Thus if the earlier axial label t<g is selected and the later guard g excluded, then the one common scalar S=2 c·u satisfies S<t+g. If the later label t>g is selected and the earlier guard excluded, then S>t+g.

On each line sort axial coordinates a_1<...<a_m. The adjacent sums a_i+a_(i+1) increase strictly. Choose a common scalar cut T and a guard pivot index p with

    a_(p-1)+a_p <= T <= a_p+a_(p+1),

omitting the absent endpoint. Exclude the guard a_p from the final candidate set. Earlier labels are called left candidates, later labels right candidates. A strict trace selecting any left candidate while excluding its guard requires S<a_i+a_p<=T; selecting any right candidate with guard excluded requires S>a_i+a_p>=T. These inequalities conflict for every mixed left/right trace, even when the cut equals an adjacent sum.

Start below all adjacent sums, with every line's first label as guard; then cross each adjacent-sum event globally in sorted order, advancing that line's pivot by one. Ties can be split in any fixed order at the same threshold (or in line-order when adjacent thresholds merely nondecreasing below). Each event increments the left candidate count by one and decreases the right count by one. There are exactly N-r candidates in total and every integer split is attained.

In R^3 choose six left candidates and at least two right candidates, possible when N-r>=8. By the balanced-affine-dependence lemma proved in the preceding radial packets, those six contain an absent exact triple. Combine that triple with any two right candidates. No mixed trace can occur, the sole all-left triple is absent on the bank and hence in the full stock, and there are only two right labels. This gives the safe five. In R^4 use the seven-point balanced lemma and two right candidates. The same reasoning gives the more general additive safe-set union and target-cardinality extension from the preceding general pivot packet, since all it uses is the impossibility of mixed traces and attainable candidate splits.

For affine-minus-fixed-convex-height scores f(p)=A·p+b-h(p), the score difference along the jth line is

    (t-g)(A·u - [h(b_j+t u)-h(b_j+g u)]/(t-g)).

The common scalar is now A·u and the threshold for two sites is the secant slope of the line restriction of h. Convexity makes the adjacent secant slopes nondecreasing; for an earlier candidate t<a_p its secant slope with guard a_p is at most the adjacent preceding secant slope, and for a later candidate it is at least the adjacent following one. Choose pivot guards at a common cut of these adjacent thresholds and handle ties in within-line order. The strict scalar comparisons and candidate-count proof are unchanged. The balanced affine lemma applies to this same fixed height. For arbitrary nonparallel lines, there need not be any shared scalar A·u; the proof does not extend to them merely because each line separately has an interval of selected points.

The attached standard-library verifier independently evaluates neighboring sums, every guard exclusion and strict side comparison, the actual balanced affine dependence, the full ordinary ray-score catalogue and Gordan signed minimal circuits on five literal rational controls, including an eight-line tied-sum stock. All predicted five-sets are exact safe fives of their entire stocks. This is a short generalization of the previous radial mechanism, not a new finite enumeration required by the symbolic proof. Existing parallel-line local sharp lower constructions are not duplicated; the free H(16,3) remains 11/12.
