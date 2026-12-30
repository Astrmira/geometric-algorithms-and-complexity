# C7: unrestricted equal-width paired runs with 2N-8 forward marks

## Theorem

For every integer m>=1, there is a stock of N=m+4 real cubic score functions and pairwise distinct real constant offsets such that the old and perturbed strict lower envelopes have 2m marked same-owner pairs of ordinary strict winner intervals (a,b), (c,d), satisfying

    a<c<b<d,   b-a=d-c>0,

and with all 2m closed spans [a,d] pairwise disjoint. All coefficients and offsets can be taken real algebraic. Hence the unrestricted maximum is at least 2N-8 for every N>=5, and its asymptotic lower coefficient is at least 2.

Each of the m child labels has two marks, in two disjoint time bands. The old entering and outgoing donor for either mark is a fixed guard for that band; both are replaced by a different lower-offset guard in the new envelope. Thus this does NOT satisfy the retained-entering-donor hypothesis of our exact common-span theorem, and does not contradict it. This result is for unrestricted marks, not a universal upper bound or proof of linearity.

## 1. Parameters, guard functions, and old child construction

Set

    h=1/[100(m+1)], r=2h, rho=h, ell=2h,
    delta=1/[10^17 (m+1)^6], epsilon=10^6 delta, eta=h/100.

In particular 4 epsilon < h²/50 and epsilon < eta. The two time bands have local coordinates t=delta s and t=1+delta u. We will only use the compact windows 0<=s<=1/3 and 2/3<=u<=1.

Write

    A(t)=0,
    L(t)=-t²(t-1), R(t)=-t(t-1)²,
    D(t)=L(t)+R(t)+delta/2,
    B(t)=A(t)+2 delta² + delta ell t(1-t),
    E(t)=D(t)+(3-3ell/4) delta² - delta ell t(1-t).

The old active guard in the left band will be A, replaced by B after offsets. In the right band D will be replaced by E. The normalized guard offsets (actual offsets are delta² times these) are

    e_A=0, e_D=1/10, e_B=-3, e_E=-4.

For child i in 1,...,m set x_i=10hi, and initially leave y_i variable in the real interval

    I_i=[x_i+3/4-eta, x_i+3/4+eta].

Given any y in I_i, let p_i(t;y) be the unique interpolating cubic at the four old tie times

    delta(x_i-r), delta(x_i+r),
    1+delta(y-r), 1+delta(y+r),

with respective heights A,A,D,D evaluated at those times. The times are distinct. Later we choose one y_i* in I_i and the child's normalized offset e_i* to satisfy both exact width equations. All children are independently specified; there is no coupled equation between different children.

## 2. Uniform normalized local well estimates

For all |s|,|u|<=2 and every y in I_i, define normalized old profiles

    P_L(s)=[p_i(delta s;y)-A(delta s)]/delta²,
    P_R(u)=[p_i(1+delta u;y)-D(1+delta u)]/delta².

They differ, in values and first and second derivatives in the local variable, by at most 3*10^5 delta from the respective quadratics

    q_L(s)=(s-x_i)^2-r²,
    q_R(u)=(u-y)^2-r².

Here is a full bound. Form the template p^0=L+delta H+delta² C with H the Hermite cubic

    H(0)=0, H'(0)=-2x_i, H(1)=1/2, H'(1)=-2y,

and C affine with C(0)=x_i²-r², C(1)=y²-r². As 0<x_i<1/10 and 2/3<y<1, the coefficient absolute bounds 5 for H and 2 for C hold by the usual Hermite formula.

Taylor expansion about 0 and 1 gives p^0(delta s)=delta² q_L(s)+delta³ F_L(s) and p^0(1+delta u)-D(1+delta u)=delta² q_R(u)+delta³ F_R(u), where

    F_L(s)=-s³+H_2 s²+C_1 s+delta H_3 s³,
    F_R(u)=u³+(H_2+3H_3)u²+C_1 u+delta H_3 u³.

These errors and their first two derivatives have absolute values at most 200 on the indicated local domains.

The correction K=p_i-p^0 has value residual bounded by 200 delta³ at each interpolation tie. Replace each close pair of interpolation rows by its first value and a divided difference over the exact gap 2r delta. The divided residual is bounded by 200 delta² by the mean-value theorem applied to F_L or F_R. Thus there is no factor 1/r loss. The matrix has rows (1,t,t²,t³) and (0,1,t+t',t²+tt'+t'²), tends to the Hermite value/derivative matrix at 0 and 1, and differs in infinity norm by at most 20 delta (all four times are within 2 delta of the respective endpoint). The Hermite inverse has infinity norm at most 9 from coefficients (v0,d0,3v1-3v0-2d0-d1,2v0-2v1+d0+d1). Hence the actual inverse norm is at most 18 by the Neumann estimate.

Each correction coefficient is at most 3600 delta². On |t|<=2 we have |K'|<=61200 delta² and |K''|<=50400 delta². Starting at an old tie, local value |K|<=200 delta³+4 delta*61200 delta²<=245000 delta³. Therefore the normalized value error contributed by K is <=245000 delta, the local derivative error <=61200 delta, and the local second derivative error <=50400 delta². Combine with the 200-delta template errors to get the claimed C² bound.

This proof applies uniformly to the ENTIRE y interval, not only its endpoints.

## 3. Exact equal-width equations via one-variable intermediate value

Temporarily subtract the replacement guard without its offset. Define normalized new profiles

    f_L(s;y)=[p_i(delta s;y)-B(delta s)]/delta²,
    f_R(u;y)=[p_i(1+delta u;y)-E(1+delta u)]/delta².

Let b_L=2, b_R=3-3ell/4. Their limiting comparison quadratics are

    f_{L,0}(s)=(s-x_i)^2-r²-b_L-ell s,
    f_{R,0}(u)=(u-y)^2-r²-b_R-ell u.

Indeed the extra guard errors are +/-delta ell times the squared local variable. The preceding C² estimates therefore give uniform value/first/second derivative deviations at most epsilon for both new profiles.

For each fixed y in I_i, choose an exact new center z_L(y) satisfying

    [f_L(z_L+r;y)-f_L(z_L-r;y)]/(2r)=0

in the bracket [x_i+rho-epsilon, x_i+rho+epsilon]. Such a center exists uniquely inside the bracket: the chord difference is the average derivative on [z-r,z+r], differs from the ideal 2(z-x_i-rho) by at most epsilon, and has derivative within epsilon of 2, because the true second derivative differs from 2 by at most epsilon. The strict signs at the bracket endpoints and strict monotonicity establish existence and uniqueness. The center is continuous in y, by these same strict derivative bounds and continuity of the interpolant in y. Similarly choose z_R(y) uniquely in [y+rho-epsilon,y+rho+epsilon] from the right chord equation.

The child offset that gives exactly two new roots at z_L +/- r is

    e_L(y)= e_B - [f_L(z_L+r;y)+f_L(z_L-r;y)]/2.

The right equation analogously defines e_R(y) using e_E. Chord equality ensures each individual endpoint value becomes zero after the single offset. Both offset functions are continuous. Completing the square in the comparison quadratics gives

    |e_L(y)-(-1+ell x_i+rho²)| <= epsilon+epsilon² <2 epsilon,
    |e_R(y)-(-1+ell(y-3/4)+rho²)| <2 epsilon.

The ideal e_L-e_R is -ell(y-x_i-3/4). At the two endpoints of I_i it has opposing signs and magnitude ell eta = h²/50 >4 epsilon. The actual continuous difference therefore has opposing strict signs there. By the intermediate value theorem there is an interior y_i* with e_L(y_i*)=e_R(y_i*)=e_i*. Fix this point and offset for each child.

All equations are algebraic over the rationals: interpolation is rational in y with no vanishing denominator on I_i; the chord and mean equations are polynomial after clearing those denominators. The bracket and support conditions are finite strict rational inequalities together with polynomial equalities. The proven nonempty semialgebraic solution set has a real algebraic point (e.g. by real-closed-field transfer). Thus this is an exact real algebraic existence construction, not a floating approximation to equal widths.

The normalized child offsets lie within 2 epsilon of -1+ell x_i+rho². For distinct children the ideal difference is at least 20 h²>4 epsilon. They are all strictly between -2 and 0 and distinct from e_D, e_B, e_E.

## 4. Physical lower envelope and disjoint spans

The guards have the asserted strict dominance on the ENTIRE local windows, old and new. Explicitly,

    D(delta s)=delta(1/2-s)+3delta²s²-2delta³s³ > delta/7
    for 0<=s<=1/3,
    D(1+delta u)=delta(1/2-u)-3delta²u²-2delta³u³ < -delta/6
    for 2/3<=u<=1.

In the left window B-A=delta²(2+ell s-delta ell s²)>delta², while the new B-A difference is delta²(-1+ell s-delta ell s²)<-delta²/2. On the right E-D=delta²(3-3ell/4+ell u+delta ell u²)>2delta², while the new E-D difference is delta²(-1-1/10-3ell/4+ell u+delta ell u²)<-delta²/2. The opposite-band guards differ from A or D by bounded multiples of delta², so the order-delta margin excludes both of them throughout each window. This is also checked directly by exact Bernstein signs in the attached replay.

For child i, both its old and new intervals in the left band lie in the local window [x_i-4h,x_i+4h], and both right intervals in [y_i*-4h,y_i*+4h]. These windows are subsets of the indicated parent domains. For j!=i, the old centers x_j and y_j* are at distance >=10h or >=10h-2eta respectively from the owner's old center. The corresponding ideal new centers move by rho=h (the actual root centers by an additional at most epsilon). Hence every other child's comparison profile against the active guard is strictly positive, by a leading quadratic gap exceeding 20h² throughout these owner neighborhoods (which includes both old and new endpoints); the uniform old error <=epsilon and new error <=3epsilon cannot change the sign. This follows directly from distance >=10h-2eta-4h-h-epsilon>4.9h and radius r=2h. More precisely the bound from 4.9h is >20 h²; all endpoint inequalities can be weakened to >19h² without affecting the conclusion.

For the owner itself, the relevant old comparison profile has exactly two prescribed zeros at x_i+-r or y_i*+-r, and the new profile exactly two at z_L+-r or z_R+-r. Each normalized second derivative is at least 2-epsilon>0 on the neighborhood. Thus each comparison is strictly negative in the open interval between its zeros, strictly positive immediately outside, and each zero is a simple crossing. With the other-child and other-guard strict signs established above, this proves that the intended child interval is an actual maximal strict winner run, not just a selected subinterval; its immediate entering/exiting donor is the old active guard or its new replacement.

Both widths are exactly 2r delta. Each new run is translated forward from its old counterpart by delta(rho+e), |e|<=epsilon, which lies strictly between 0 and 2r delta. So a<c<b<d. In either band, distinct x centers (or chosen y centers) are separated by at least 10h-2eta, whereas each closed span has length less than 2r+rho+epsilon <6h in local units. The spans are disjoint. The bands themselves are separated in time. We have obtained 2m actual marks.

## 5. Independent rational replay

Run python check.py. For eight stocks m=1,2,3,5,8,16,32,64 (N up to 68), it independently constructs exact rational interpolants at each y bracket endpoint and midpoint; verifies their actual old ties, local polynomial C² deviations, exact chord signs at both center-bracket endpoints, rational interval-Horner offset enclosures, and strict opposing signs of the exact offset difference at the two IVT endpoints. The analytic uniform C² proof above applies to all intermediate y, so the endpoint sign enclosure truly certifies an exact solution rather than a sampled approximation.

It also verifies all six old/new parent guard comparisons over each full local window using exact Bernstein coefficient positivity, plus all ordered other-child well and offset-spacing inequalities with full y brackets and exact center-error bounds. No numeric equality or floating tolerance is used. The exact replay certifies existence of the same real algebraic construction via IVT and uniform signs; it does not print a floating approximation or claim those rational test interpolants are the final equal-width coefficients.

Aggregate: 262 actual existence-certified marks, 352 parent guard Bernstein coefficients, 1,572 rational old tie checks, 4,716 profile value/derivative bounds, 1,572 chord bracket signs, 786 offset interval enclosures, 262 strict IVT endpoint signs, 21,392 other-well sign margins, 5,348 offset-order checks. SHA-256 c1d67694beaea5d34d95124836733752c54cbcd6043dcac44f45e9c29be50028.
