# Exact convex support bounds for reciprocal raw angular displacements

Let b be the reciprocal endpoint slope factor in the principal geometric mean frame, 1<=b<=R where R>1 is a verified rational bound. For a nonnegative absolute slope t, the raw displacement magnitudes are

    alpha = [atan(b t)-atan(t)]/pi,
    beta  = [atan(t)-atan(t/b)]/pi.

The actual signed displacements D_+,D_- have opposite sign (both vanish at a principal direction or b=1), so |lambda D_+-mu D_-|=lambda alpha+mu beta for any lambda,mu>=0. Each magnitude is nondecreasing in b for fixed t. Thus every actual direction obeys

    |lambda D_+-mu D_-| <= H_R(lambda,mu),

where H_R is the maximum over t>=0 at b=R of

    [lambda atan(Rt)+(mu-lambda)atan(t)-mu atan(t/R)]/pi.

For fixed lambda,mu nonnegative, not both zero, multiply the derivative by the positive denominators and divide by R-1. Its sign is the sign of the following quadratic in u=t²:

    -R(lambda+mu R)u² + (mu-lambda)(R³-1)u + R(lambda R+mu).

Its leading coefficient is strictly negative and its constant term strictly positive; the two real roots have negative product, so exactly one root is positive. The derivative is positive before and negative after that positive root. The maximum thus occurs at the unique stationary t>0, with boundary values zero.

For rational R,lambda,mu an exact upper support value can be computed without numerical optimization. Bracket the stationary t rationally by doubling a positive high endpoint until the derivative-sign polynomial is nonpositive, then bisect using exact rational polynomial signs. If lower,upper bracket the maximum t, monotonicity of atan gives the upper estimate

    [lambda (atan(R upper)-atan(lower))
       + mu (atan(upper)-atan(lower/R))]/pi.

Use exact rational alternating atan bounds (with argument reduction), lower bound for pi, and round upward. The supplied pure-Python routine uses 72 bisections and 1/10^6 upward rounding, producing verified rational constants. Hence two linear inequalities for each direction can be added **universally**, without a search branch. The D_+,D_- are already affine in the original 84 angular and two shift variables.

The symmetric case lambda=mu=1 has exact H_R=atan((R-1/R)/2)/pi, from stationary t=1. This tightens the bound on |D_+-D_-| relative to just summing individual displacement bounds. More asymmetric weights approximate the positive support boundary of the reciprocal displacement cone; they supplement (not replace) the separately proved raw ratio wedge and existing raw sum bound.

Independent exact replay checks 3,960 rational angular support comparisons over six R values (including 8101/2500 used in G=10.5), 11 nonnegative weight pairs, and actual rational b<=R and huge/ordinary slopes, with all checks passing. The support function itself is an analytical global maximum bound proved above, not a sampled claim. The numerical pilot on G=11 class-3 angular LP candidates found a violation of at least one of nine nontrivial support pairs in 7/12 base points and 53/54 tightened old-leaf positive-margin points (median strongest violation about .0242). This is evidence for usefulness only; any global G improvement needs a complete exact replay.

Recommended deterministic support inventory for a checker: weights (1,1),(1,2),(2,1),(1,4),(4,1),(1,8),(8,1),(2,3),(3,2), both signs for all 28 directions. These 504 new rows may be appended to a fresh base or at a universal one-child node. Appending to a base preserves old row identities but shifts all later branch-row indices; old certificates must be remapped or left with their original base.

