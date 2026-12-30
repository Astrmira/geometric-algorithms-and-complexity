# Explicit tangent-guard residual constant used by the exact replay

For the canonical quadratic basis in the tangent-guard theorem, let M be the maximum absolute coefficient. Since each symmetric matrix entry has magnitude <=M, ||A||_op<=d M by the maximum absolute row sum; ||B||<=d M. At a unit core p this yields ||grad f(p)||<=3d M.

For a guard direction ||u||<=d, put s=||u||^2 and Delta=g_p(u,epsilon)-p. The exact stereographic formula gives

    Delta = (2 epsilon u - 2 epsilon^2 s p)/(1+epsilon^2 s),
    ||Delta||^2 = 4 epsilon^2 s/(1+epsilon^2 s) <= 4 d^2 epsilon^2,
    ||Delta-2epsilon u|| <= 2epsilon^2 d^2 + 2epsilon^3 d^3
                          <= 2epsilon^2(d^2+d^3)  for epsilon<=1.

The exact quadratic Taylor formula therefore bounds the remainder in
f(g)-f(p)=2epsilon grad f(p) dot u + remainder by

    3d M * 2epsilon^2(d^2+d^3) + d M * 4d^2 epsilon^2
      <= 16 d^4 M epsilon^2.

The perturbation simplex contains a tangent ball of radius 1/(2d). For tangent gradient b choose a guard with b dot u <=-||b||/(2d). Since its power is positive and the core power negative,

    0 < f(g)-f(p) <= -epsilon ||b||/d + 16 d^4 M epsilon^2.

Thus ||b||<16 d^5 M epsilon. Also -f(p)<f(g)-f(p)<=16d^4 M epsilon^2<=16d^5 M epsilon. The infinity norm of the critical rows (value and d components of tangent gradient) is therefore bounded by C M epsilon with the explicit C=16 d^5 used in the quantitative replay. Every inequality remains uniform over the allowed tangent simplex perturbations; no derivative direction is inferred numerically.
