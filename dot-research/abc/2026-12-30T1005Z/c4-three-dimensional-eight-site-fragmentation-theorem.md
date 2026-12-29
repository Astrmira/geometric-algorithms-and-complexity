# Unbounded trace fragmentation on a single strict ellipsoid chain in R³ with only eight sites

The explicit dimension-sharp obstruction admits a substantially stronger version: for every integer m≥1, a stock of exactly eight rational sites has a strict trace whose support has at least m+1 connected components along one continuous strictly Minkowski-ordered chain of co-axial ellipsoids in R³. All shape matrices and tested centers are rational at 2m+1 sampled parameters. The shape aspect/scales stay uniformly bounded, and the strict sign margin decreases only polynomially in m. In contrast, in the plane every finite strict trace support is an interval on any compact convex Minkowski chain.

## A whole continuous strictly increasing curve of shapes through the same contacts

Use the original four rational common contact points
    b±=(±u,0,z), d±=(0,±v,w),
    u=899/901, z=60/901, v=399/401, w=40/401,
    u²+z²=v²+w²=1.
For a parameter c∈[3,4], set t=(c−3)/100, s=z−t, h=w−t. Let K(c) be centered ellipsoid of squared semiaxes
    A(c)=u² c²/[s(2c−s)],
    B(c)=v² c²/[h(2c−h)],
    C(c)=c².
The translate centered at H(c)=(0,0,c+t) passes exactly through all four contacts. This follows directly from
    u²/A(c)+(z−c−t)²/c²=1
and the analogous y equation. All coordinates and shape matrices are rational for rational c.

Crucially the entire curve is strictly ordered by Minkowski summand, not merely coordinatewise growth. Both s and h are in (1/20,1/10). For either horizontal semiaxis a(c)=sqrt(A(c)) or sqrt(B(c)), with s replaced by h in the second,
    dlog(a)/dlog(c)=1+c/(200s)−201c/[200(2c−s)].
Using c∈[3,4], 1/20<s<1/10, this lies strictly between 3/5 and 1: the positive second term is greater than 3/20, while the final term is less than 201·30/(200·59)<0.512; for the upper bound the second term is less than 2/5 and the final term greater than 201/400. The vertical semiaxis has logarithmic rate 1.

For any c_a<c_b, let R=c_b/c_a. Each relative semiaxis ratio is greater than R^(3/5) and at most R (the vertical ratio exactly R). After an invertible diagonal normalization of K(c_a) to the unit ball, the relative ellipsoid therefore has smallest radius of curvature at least min(relative axes)²/max(relative axes)>R^(1/5)>1. The Hessian lower bound in c4-three-dimensional-sandwich-obstruction-theorem.md is dimension-independent and proves that this strictly exceeds the curvature of the normalized inner ball. Hence K(c_a) is strictly a Minkowski summand of K(c_b).

## Interleave strictly comparable bad shapes

Take 2m+1 parameters c_i=3+i/(2m), i=0,...,2m. At the even indices retain K(c_i). At each odd index replace it by q K(c_i), q=1+1/(1000m). The preceding even shape is a strict summand of this bigger one, by summand transitivity. For the next even shape, the normalized relative axes are divided by q, so their minimum curvature lower bound is greater than R^(1/5)/q with R=c_(i+1)/c_i≥1+1/(8m). Since 1≤R≤4/3, the derivative of R^(1/5) is at least 3/20 on this interval, giving
    R^(1/5)≥1+3/(160m)>q.
Thus the enlarged odd shape remains a strict Minkowski summand of the subsequent even shape.

To get a continuous shape chain through precisely these samples, connect each adjacent pair by straight interpolation of the three log-semi-axis coordinates. The actual endpoint ratio inequality min(relative axes)²>max(relative axes) holds for every adjacent pair by the previous construction. Any nonzero subinterval of the log-linear interpolation obeys the same strict inequality, because its relative ratios are the endpoint relative ratios raised to the same positive fractional power. Summand transitivity across intervals yields a strictly ordered continuous, piecewise smooth ellipsoid chain. No axis or angle changes are needed.

## The same eight-site target trace

At each of the four fixed contacts b=(b_x,b_y,b_z), use an in-site and an out-site
    p=((1−δ)b_x,(1−δ)b_y,b_z),
    q_out=((1+δ)b_x,(1+δ)b_y,b_z),
    δ=1/(10^6 m).
This stock does not vary with the shape parameter. At every even index the translate H(c_i) realizes precisely the four in-sites, strictly: the horizontal quadratic term shrinks/grows and the vertical term is unchanged.

At any odd index K'=q K(c), suppose some center X realizes that trace even weakly. Write e=X−H(c) and use the S-weighted norm for S=diag(A,B,c²). Since each perturbed site is within δ of its original contact in this norm (all semiaxes exceed 1), the required signs imply
    q−δ < ||b−X||_S < q+δ.
Here ||v||_S²=vᵀS^(-1)v. The width of the resulting squared-distance interval is 4qδ. Subtract the ±x and ±y paired squared distances to obtain
    |e_x| < qδ A/u,    |e_y| < qδ B/v.
Taking pair averages, the original contact values all have squared S-norm 1 about H(c). Subtracting the two pair averages gives
    |e_z| < 2qδ c²/(w−z).
Consequently the S-norm of the center displacement is at most
    ||e||_S < qδ(sqrt(A)/u + sqrt(B)/v + 2c/(w−z)).
All A,B,c² are below 64: use s,h>1/20, 2c−s,2c−h>5, and c²≤16. Also u,v>0.99, w−z>0.03 and q<2. Thus the displayed bound is less than 600δ. But the original contacts have norm exactly 1 about H(c), so
    ||b−X||_S ≤1+||e||_S < 1+600δ < q−δ,
where q−1=1000δ. This contradicts the required sign-derived distance. Hence none of the odd shapes can realize the trace in any translation, even with weak inside/outside inequalities.

The m+1 successful even positions are separated by m provably unsuccessful odd positions. On the continuous linearly parameterized chain they belong to at least m+1 distinct connected components of strict trace support. The same conclusion applies to closed/open point tests.

## Exact finite replay and scope

The standard-library Fraction replay checks the real endpoint signs and exact strict adjacent relative-curvature inequalities for m=1,2,5,13,40,100. It verifies every contact equation, every actual even in/out sign and the exact quantitative odd center contradiction. The largest replay has 201 actual ordered shapes, 101 successful samples, 100 globally impossible samples, 200 strict summand comparisons and 808 strict endpoint site signs.

No result about NP, general algorithm lower bounds, or unbounded VC dimension of ellipsoids is implied. This is a geometric failure of interval stabbing beyond two dimensions with a *fixed eight-site cardinality*, a bounded metric family and O(log m)-bit rational perturbations and shape matrices. The polynomial shrinking sign margin makes arbitrarily many components compatible with fixed VC dimension.
