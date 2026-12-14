# Why the interleaved meridian fan expires: all-ball localization to one parent

Use exactly [the kinetic fan](../c1-kinetic-fan/README.md) without clones; keep its x,r,z unchanged. There are M=(d−l+2)2^d/4 points, l=ceil(d/2), in 2^{d−l} parents. Write D=4^d, B=4096D², U_i=B^i, V_i=4^{d−i}. For sufficiently small positive ε, simultaneously for **all** open three-dimensional balls,

    τ_k ≤ O(2^{d−l}+M/k)             for k≥200d.

Thus the cost is linear in M/k up to k≈d·2^l, even though **the same points** buy a full logarithm at k=floor(M/2^d) using tests that split many different parents. This excludes the simultaneous polynomial-band objective on this exact architecture. It is not an upper bound on arbitrary kinetic trajectories. No quantitative lower bound on allowable ε is needed.

## 1. A finite limiting argument

Guard the two endpoint children of every parent (smallest and largest T=T_w). We prove that a ball avoiding all guards and having H hits on its most-hit parent has at most

    100d+7H                                                       (1)

hits in total. If this fails for arbitrarily small ε, pass to a sequence with one fixed violating trace, possible since there are finitely many subsets. Write the ball power as K+u·p−||p||² (K arbitrary, u=(u₁,u₂,u₃)). Multiply by 1+x². Its leading terms are

    Q(x)+εu₃ z+2εr,   Q=(K−1)(1+x²)+u₁(1−x²)+2u₂x.

The error is −εr(u₁,u₂)·v−ε²(r²+z²)/(1+x²). Normalize by the maximum absolute coefficient among Q, εu₃ and 2ε. The error then tends uniformly to zero on this fixed finite sample, since |u₁| and |u₂| are bounded by this maximum. Pass to a nonzero limiting form Q(x)+b z+αr, α≥0. Actual hits have **nonnegative** limiting sign; actual misses have **nonpositive** sign. All assertions about actual counts below refer to that fixed trace.

For α=0 multiply at a parent by T²−V_i²/4. The expression is Q(x)(T²−V_i²/4)+b U_i², strictly monotone in T unless Q(x)=0. With nonpositive endpoints, an interior hit thus requires Q(x)=b=0, possible at most at two parents. Now let α>0 and divide through to make α=1.

## 2. The top parent forces quadratic curvature

Put P=−2D Q. After multiplication by 2D(T²−V_i²/4)/U_i², the expression at parent x of level i is

    f_x(T)=2D(T+b)−p_x(T²−V_i²/4),         p_x=P(x)/U_i².

Call a parent active if it has at least one actual hit. The two guarded endpoints imply at each active parent that f_x must be strictly concave with vertex c=D/p_x strictly between the endpoints (a linear f_x has slope 2D). Hence 3/4≤p_x≤1. Evaluating at the vertex gives b≥−c/2−V_i²/(8c)≥−.68D, since V_i≤D/16. If there is any hit, the guarded T=D at the unique top parent x_d=U_d/16 gives p_{x_d}≥.64, regardless of its activity.

Order active parents below d by increasing level. Suppose there are at least two, the first two having coordinates a,a' and levels i≤j. All lower parents lie in [0,2U_d/B]. At distinct levels i<j the separation is ≥U_j/17: the digit at position j of the level-j number is 1/16, versus 0 or 1, with lower digits totaling ≤2/(B−1) in these units. At equal levels the separation is ≥U_j. Thus the secant slope S=(P(a')−P(a))/(a'−a) has |S|≤34U_j. Write

    P(X)=P(a)+S(X−a)+λ(X−a)(X−a').

The top guard gives λ≥100: the first two terms at x_d are ≤U_d²/B²+34U_d²/B, and 0<(x_d−a)(x_d−a')≤U_d²/256. At any one level three active parents are impossible: their second divided difference, using pairwise separation ≥U_i, would have absolute value at most 3. If fewer than two parents below d are active, (1) is immediate.

## 3. Near-identical vertical bands, not independent kinetic cuts

For any active x at h>j put y=(x−a)/U_h, y'=(x−a')/U_h. We do not need to assume the lower parents are close. Both y and y' differ from an integer plus 1/16 by ≤2/(B−1), and have magnitude ≥1/17. The equation

    p_x=P(a)/U_h²+(S/U_h)y+λ y y'

gives 100 |y y'| ≤ 1+B^{-2}+34|y|/B. Thus |y|≤.18 and then |y'|≤.18. This forces both to be within 2/(B−1) of 1/16. Consequently λ≤400 and

    |p_x−λ/256| ≤ 200/B.

Indeed the product error is ≤(1/8)·2/(B−1)+4/(B−1)², and the linear error is ≤34·.18/B. In particular throughout D≤T≤4D/3,

    |f_x(T)−g(T)| ≤ 2 V_h²,      g(T)=2D(T+b)−(λ/256)T².

This uses 200(4D/3)²/B+V_h²/4<2V_h². Crucially g is the same for every active h>j.

Take the highest active level H₀>j, if any, with one chosen active parent there. For a lower active parent at h>j, if g has no real roots then g(T)≥−2V_h² forces distance ≤3V_h from its vertex, accounting for at most 7 children by spacing ≥V_h. Otherwise discard hits within 5V_h of either root, at most 22 children. Every remaining hit lies strictly between the roots, since outside them g would be at most −(100/256)25V_h². For each such hit extend its h **high** binary digits to H₀ digits with the last digit 0. This gives 2^{H₀−h−1} coordinates within V_h/3. All these child coordinates occur in the chosen top active parent, regardless of horizontal address. They have g>2V_{H₀}², hence are actual hits there by strict limiting sign. Different original hits have disjoint extensions.

Accordingly each lower active parent at h>j contributes at most 22+2^{1+h−H₀}H. At most two parents occur per level. Summing the geometric series costs ≤4H, the highest level costs ≤2H, and levels through j cost ≤3H (one at i if i<j and at most two at j). In fact the highest level h>j has at most one active parent: the common estimate |x−a−U_h/16|≤2U_h/(B−1) and spacing ≥U_h show uniqueness, at **every** such h. Thus the geometric series costs ≤2H, the highest ≤H and lower exceptions ≤3H, proving (1), with ample slack.

## 4. Actual nets

At fixed x the exact power after clearing the square of the positive denominator T²−V_i²/4 is a polynomial of degree at most four, hence the positive rows are at most five intervals in T-order (the zero polynomial gives none). In addition to the guards buy every max{1,floor(k/100)}-th site per parent. Missing these leaves H<k/20, contradicting (1) for k≥200d if there are k hits. Taking sufficiently small ε also maintains the earlier strict grid construction. The proof is qualitative in the separation size and makes no assumption about the bit height of the tested balls.
