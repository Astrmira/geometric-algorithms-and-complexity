# C4 eight-point contrast: a rigorously isolated strict local optimum of the class-4 physical stock

**Result.** In the ordinary two-coaxial-metric complete eight-point pair model, there is a nondegenerate class-4 stock whose local contrast infimum, modulo translations and independent positive scaling of the principal coordinates, is an isolated algebraically specified value
\[
39.8014705967588398852 < g_{\rm loc} < 39.8014705967588398853.
\]
The stock has four simultaneous extreme walls at each endpoint. The exact rational interval check proves existence and uniqueness of the displayed stationary root in its rational box, strict local minimality for the actual physical contrast infimum, and strict feasibility of every inactive wall. It does **not** establish the global minimum over class 4 or all seven classes. A separate nearby rational stock has two actual strict ellipse families covering all 28 pairs and contrast strictly less than 39.8014705967588398853. Thus it also improves the verified global upper bound. The lower-bound search at G=41/4 is separate; nothing here proves a global lower bound beyond ten.

The original rational class-4 witness (main A0927) suggested the eight contacts. The novelty is a fully checked local algebraic optimum, not merely additional digits of numerical optimization.

## 1. Physical coordinates, wall constraints, and the gauge

Write P_i=(X_i,Y_i), i=0,...,7, and set
\[
X_2=0,\quad X_1=1,\quad Y_0=0,\quad Y_7=1.
\]
In a neighborhood of the displayed stock these are the unique respective coordinate extrema and all other coordinates lie strictly between zero and one. Translation and independent positive scaling of the two principal coordinates let every sufficiently nearby stock be uniquely normalized this way. Such scaling changes each metric coefficient by the same positive factor, so it leaves the contrast ratio unchanged. We therefore have 12 free site coordinates, ordered by increasing label, then X before Y with the fixed entries omitted, and two positive endpoint coefficients L,H with L<H. These are the 14 variables z.

For a sorted quartet Q, define D_X(Q)=det[X,Y,X²,1]_Q, D_Y(Q)=det[X,Y,Y²,1]_Q. Its wall is τ_Q=-D_X(Q)/D_Y(Q). The exact interval verification below establishes that all these determinants are nonzero for the entire box of site coordinates. For a convex crossing quartet its wall is positive. Every strict complete-pair stock with the same orientation and rank-one signs must have L<τ_Q<H for all positive walls, because the two crossing diagonals must be covered by opposite endpoint metrics and the crossing-product (equivalently Delaunay determinant) sign reverses only at that wall. Thus the relaxed closed inequalities L≤τ_Q≤H are necessary. Their local minimizer supplies a local infimum, not a strictly attained cover at the exact contacts.

The active low quartets are
  2467, 0157, 0346, 3567,
and the active high quartets are
  2456, 0123, 1345, 1567.
These are precisely the four minimal and four maximal candidate walls in the previous class-4 wall/flip poset; this identity by itself does not assert they are necessarily all active at a global minimizer.

For each chosen low quartet let g_i(z)=-sgn(D_Y)(D_X+L D_Y). For each chosen high quartet let g_i(z)=sgn(D_Y)(D_X+H D_Y). Its required closed inequality is g_i≥0. The sign of D_Y is constant in the verified neighborhood. The g_i are explicit integer-coefficient polynomials in the free coordinates and endpoint coefficients.

The polynomial stationarity system has 23 unknowns: the 14 z variables, a number R=H/L, and eight multipliers λ_i. Put
\[
F_R(z)=H-RL,\qquad \mathcal L(z,R,\lambda)=F_R(z)-\sum_i \lambda_i g_i(z).
\]
The equations are the eight g_i=0, H-RL=0, and the 14 partial derivatives of ℒ with respect to z equal to zero. In differentiation R and the multipliers are held fixed. The square system is polynomial over Q. Its unique root in the specified rational box defines the candidate algebraically; no minimal polynomial or degree claim is made.

## 2. A fully rational existence and positivity certificate

The companion replay contains the exact decimal-rational center C for all 23 variables. Every variable is strictly positive on the box B=C+[-10^{-30},10^{-30}]^{23}. All polynomial interval evaluations use exact Fraction arithmetic. On positive intervals, each monomial has extrema at the corresponding endpoint products, and interval summation is outward-exact (no approximate floating rounding). SymPy expands the literal determinants and their polynomial derivatives.

Let P denote the 23-polynomial system, J its Jacobian. The replay uses mpmath only to propose a 60-digit rational preconditioner K approximating the inverse of J(C); none of its numerical values is accepted without exact verification. It verifies rational interval bounds
\[
\eta=\sup_B\|I-KJ\|_\infty<10^{-8},\quad
s=\|KP(C)\|_\infty,\quad s+\eta\,10^{-30}<10^{-30}.
\]
The diagnostic values are η about 6.6903624e-18 and s about 1.8188200e-65, not the trusted inequalities. The Newton fixed map u → u-KP(u) is therefore a contraction of the closed rational box into itself. The norm bound on I-KJ(C) implies KJ(C), and hence both square factors, are invertible. The fixed point is the unique zero of P in the box, and J at that zero is nonsingular. In particular the locally isolated polynomial root is not just a numerical stationary candidate.

For the active constraint gradient J_g, choose the eight dependent coordinate indices [3,4,6,7,8,9,10,12] in the zero-based z order, with free coordinates [0,1,2,5,11,13]. Write J_g=[A,B] in this order. The checker computes the exact rational inverse of A(C) and bounds its interval variation; ||A(C)^-1|| times the bound on ||A-A(C)|| is less than one (display about 6.95e-25). Thus the constraint gradients are independent at the stationary root. The six-dimensional tangent has graph basis T with dependent block V=-A^-1 B and free block identity. The perturbation identity
\[
A(V-V_0)=-(B-B_0)-(A-A_0)V_0
\]
gives a rigorous rational bound on every entry deviation (display about 2.20e-24), using the Neumann inverse estimate.

Let Z be the Hessian with respect to z of ℒ, with R and the multipliers frozen at each point. The checker evaluates it on the full 23-variable box, constructs the interval reduced matrix M=T^T Z T, and compares it with its exact rational center matrix M_0. All six exact LDL pivots of M_0 are positive. It verifies
\[
\|M_0^{-1}\|_\infty\sup\|M-M_0\|_\infty<10^{-8}.
\]
The diagnostic product is about 1.802e-16 and the smallest center pivot about 0.0084242. Every symmetric matrix on the straight segment from M_0 to any actual reduced matrix stays nonsingular by the norm bound, hence the positive-definite inertia persists. Thus the true constrained Hessian is positive definite. All eight true multipliers are strictly positive by the rational root box.

The exact interval signs of the determinants give the physical orientation code 30328992650626643 on all 56 triples, nonzero rank-one determinants on all 70 quartets, 30 positive walls, and 52 strictly inactive endpoint-wall inequalities. The remaining eight are exactly the defining contact equations. The rational interval for R lies strictly between the squares of the two displayed contrast decimals.

## 3. Why this is a strict local physical infimum

Write z_* and R_* for the root and its ratio. The multiplier signs and constrained Hessian positivity suffice by an elementary second-order argument. Suppose there were a sequence of different feasible nearby z with F_{R_*}(z)≤F_{R_*}(z_*)=0. Set h=z-z_* and take a convergent subsequence of h/||h|| to a unit vector d. Each active inequality g_i(z)≥0 implies grad g_i(z_*)·d≥0. The first-order inequality on F and its stationary identity grad F=Σ λ_i grad g_i, with all λ_i>0, implies every one of these directional derivatives is zero. Thus d is tangent to all eight active constraints. But the Lagrangian difference is nonpositive along the sequence. Its first derivative vanishes, and Taylor's formula divided by ||h||² gives a positive limit (one half of d^T Z d), a contradiction. Consequently F_{R_*}>0 for every different sufficiently nearby relaxed feasible z, equivalently H/L>R_* since L>0. This applies in particular to the necessary constraints of any actual strict two-metric complete-pair stock in that neighborhood.

For the reverse direction, the limiting stock is physically approached by strict covers. For a fixed pair a,b, write the center of an equal-power ellipse as
\[
c=(a+b)/2+t n,\quad n=(-\rho d_y,d_x),\quad d=b-a,
\]
where the metric is Qρ=diag(1,ρ). For outsider p its squared-power excess is g_p-h_p t with g_p=⟨p-a,p-b⟩_Q and h_p=2⟨p-a,n⟩_Q=2ρ det(d,p-a). The sign of h_p is fixed by the nonzero orientation. There is an empty strict ellipse through the two sites iff every lower endpoint g_p/h_p with h_p<0 lies below each upper endpoint with h_p>0 (an unbounded side is harmless).

For an ordered quartet (a,b,p,q), subtract the row of a from the other rows in D_ρ=det[X,Y,X²+ρY²,1]. Expanding along the constant column and subtracting the appropriate affine linear form from the third column leaves the negative of the three-row determinant whose rows have first two coordinates d,p-a,q-a and third coordinates 0,g_p,g_q. Hence
\[
g_p h_q-g_q h_p=2\rho D_\rho.
\]
When h_p<0<h_q the strict interval comparison g_p/h_p<g_q/h_q is therefore exactly D_ρ>0 in this ordered convention. All comparison signs below every positive wall are consequently the rank-one X signs; above every positive wall they are the rank-one Y signs. For the stationary stock these signs coincide with the exact rational witness checked below, as both stocks lie in the same sign box. Hence every strict pair traced at the rational low/high metrics is also traced on the stationary stock by any low coefficient just below its least positive wall and any high coefficient just above its greatest positive wall. By slightly expanding the squared radius one obtains ordinary strict inclusion of precisely the two points. Taking coefficients towards L_* and H_* proves the asserted local infimum. At the exact contacts no strictly covered crossing diagonal in the corresponding metric is implied, and the statement is intentionally an infimum.

The gauge removes the trivial invariant coordinate scalings. Hence strict local minimality is meant modulo these normalizations, not a claim of isolation in unnormalized Euclidean coordinates. Nor does stationarity rule out another class-4 contact pattern, a distant stock, or a degeneration giving a much smaller ratio.

## 4. Independent literal rational stock and reproducibility

The certificate also uses the site coordinates of the exact rational center C as a separate eight-point stock. It computes all 30 rational positive wall roots directly and takes the low metric to be min(root)*(1-10^{-40}) and the high metric max(root)*(1+10^{-40}). The ratio H/L is strictly less than the square of 39.8014705967588398853 by exact arithmetic.

For every pair and each endpoint it uses the direct equal-power center interval formula above, selects a rational parameter strictly inside the allowed interval, and expands the squared radius by one half the smallest outsider power excess. The native exact result is 17 strict endpoint pairs at each metric, union all 28, and 204 positive outsider power checks. This is a true physical upper witness, not an abstract wall feasibility result.

Run python3 replay.py with SymPy and mpmath. No numerical optimization or search is needed for replay: the center and dependent coordinate pivot set are frozen. mpmath only proposes the preconditioner, all trust-critical interval, contraction, Hessian, orientation, determinant, squared ratio and literal center/radius power checks are exact rational. The actual strict witness is also in witness.json. The exact native replay completed exit code 0.
