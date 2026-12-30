# Supplement: unique algebraic child solution and narrow rational isolation

Use all notation from proof.md. The continuous scalar equation e_L(y)-e_R(y)=0 in the prescribed interval I_i has a unique solution, since its derivative is strictly negative. This permits independent exact rational root enclosures to arbitrary accuracy.

## Parameter derivative bounds

The interpolation matrix and right-hand sides are analytic in y, with nonzero determinant throughout I_i, so the interpolating cubic is differentiable there. In the template H_y has only coefficients 2,-2 at degrees 2,3, and C_y(t)=2yt. The error polynomials F_L,F_R in the main proof hence have y-partial and its first two local spatial derivatives bounded by 100 on the stated domains. Their spatial derivatives and second derivatives were bounded by 200.

In the divided-difference system M K = residual, differentiation in y gives M K_y = residual_y - M_y K. In the right pair both times move with derivative delta; the left pair is fixed. Thus the derivative of the value residual is <=300 delta³, and of the divided residual <=300 delta², by the mixed and second derivative bounds. The row norm of M_y is <=17 delta: the right evaluation row derivative has entries delta*(0,1,2t,3t²), and the right divided row derivative has entries (0,0,2delta,3delta(t+t')). Using ||M^-1||<=18 and correction coefficient bound 3600 delta²,

    ||coeff K_y|| <=18(300delta²+61200delta³) <7000delta².

On |t|<=2, |K_y'|<=119000delta². At a moving old right tie, |K_y|<=300delta³+delta|K'|<=61500delta³ (left no larger). Throughout either local domain, therefore |K_y|<=537500delta³.

After normalization and combination with the template bounds, we obtain

    |partial_y f_L|, |partial_s partial_y f_L| <= epsilon,
    |partial_y f_R +2(u-y)| <= epsilon,
    |partial_u partial_y f_R +2| <= epsilon.

The replacement guards are independent of y.

## Strict monotonicity of the matching equation

For each band define the chord function C(z,y)=(f(z+r;y)-f(z-r;y))/(2r). Its z derivative lies in [2-epsilon,2+epsilon]. By averaging the mixed derivatives above, the y derivative has |C_{L,y}|<=epsilon and |C_{R,y}+2|<=epsilon. Implicit differentiation of the exact chord roots yields

    |z_L'(y)|<=epsilon, |z_R'(y)-1|<=2epsilon.

The arithmetic mean of f' at z-r and z+r has magnitude <=3epsilon, because the ideal quadratic derivative has mean 2(z-center-rho), and the actual center is within epsilon of center+rho. Differentiating the exact offset function, minus the mean profile value, now gives

    |e_L'| <= epsilon+3epsilon² <2epsilon,
    |e_R'-ell| <= 3epsilon+6epsilon=9epsilon.

For the second inequality the ideal average of the y-partial is -2(z_R-y), within 2epsilon of -ell, and the profile partial error <=epsilon. Consequently (e_L-e_R)' <= -ell+11epsilon < -ell/2. Strict endpoint signs in the main proof imply precisely one root within I_i. This makes the chosen exact algebraic branch unambiguous.

## Independent exact replay and root isolation

Run python unique-check.py. It computes the exact cubic derivative p_y by its own interpolation identities: both left tie heights zero, both right tie heights delta*(D'(t)-p_i'(t)), obtained by differentiating the moving old tie. It checks actual normalized partial derivative and mixed derivative polynomial bounds at rational y endpoints and midpoint. The main analytic estimate applies uniformly.

It then uses exact rational bisection of the chord center roots and interval Horner enclosures for both offset functions. Two trisection candidates of each current y interval allow strict sign certification without assuming that a particular rational midpoint cannot be exactly the root. Each update retains the unique root, with opposing endpoint signs. After 24 refinements all 29 roots across m=1,4,8,16 were individually isolated to relative bracket width at most 1/282429536481 of the original I_i width. These are exact interval certificates for the algebraic stock, not approximate equalities.

Replay: 348 derivative bounds, 1,508 strict IVT signs, four stocks, 29 roots. SHA-256 81e6dee728aedb3b8d3ead3b0c07dce779701a741620d7568f1d5fe038deec1c. The main proof's physical guard/strict winner and width equalities remain unchanged.
