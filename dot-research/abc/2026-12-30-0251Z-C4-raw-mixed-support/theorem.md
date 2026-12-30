# Mixed-weight exact raw angular supports: further universal linear bounds

Continue the reciprocal principal-frame setup of raw-support theorem. With t>=0 the raw displacement magnitudes alpha, beta are nonnegative, exchange under t->1/t, and alpha>=beta exactly for t<=1 when b>=1. For nonnegative weights lambda>=nu>=0, lambda>0, the maximum of

    |lambda D_+ + nu D_-| = |lambda alpha - nu beta|

over all directions and b<=R equals the maximum of lambda alpha-nu beta at b=R and t in [0,1]. Indeed the value after swapping alpha,beta is lambda beta-nu alpha, and the maximum of these two dominates the absolute value because lambda>=nu. On t<=1, alpha>=beta, and lambda alpha-nu beta=(lambda-nu) beta+lambda(alpha-beta). Beta is nondecreasing in b, and differentiating alpha-beta with respect to log b gives the nonnegative factor b*t*(b²-1)*(1-t²)/[(1+b²t²)(b²+t²)] (divided by pi), hence it too is nondecreasing. Thus worst b=R.

The univariate support function is

    [lambda atan(Rt) - (lambda+nu) atan(t) + nu atan(t/R)]/pi,

for t in [0,1]. Multiplying its derivative by the positive denominators and dividing by R-1 gives sign polynomial in u=t²

    -R(lambda-nu R)u² - (lambda+nu)(R³-1)u + R(lambda R-nu).

It is strictly positive at u=0 and strictly negative at u=1 (the latter follows directly from derivative at t=1, (lambda+nu)*(R/(1+R²)-1/2)<0). Thus it has one unique root in (0,1); a quadratic cannot have two sign-crossing roots within an interval with opposite endpoint signs. This root maximizes the support. Rational bisection and exact alternating atan intervals give an upper-rounded maximum H just as in the positive-support theorem, subtracting a rigorous *lower* beta bound for the negative coefficient nu. In particular

    |lambda D_+ + nu D_-| <= H,
    |nu D_+ + lambda D_-| <= H

are universal linear rows (both signs), no branch. The case lambda=nu=1 yields the sharp raw displacement sum bound, e.g. at R=8101/2500 the rational upper H=90053/10^6, materially stronger than the original source's 58803/500000. These new bounds supplement the 504 positive-weight support rows; they need not be used to validate any old proof.

Independent exact control: six rational R values through 100, eight mixed-weight pairs, both coefficient orders and actual reciprocal metrics b<=R provide 5,760 exact arctangent interval comparisons, all pass. Numerical G=11 pilot: all 12 base and all 54 tightened positive-margin class-3 LP candidate points violate at least one of seven mixed nontrivial supports (median strongest violation about .09 in both banks). This is a promising next search strengthening but no contrast theorem follows before full exact certificate closure.

