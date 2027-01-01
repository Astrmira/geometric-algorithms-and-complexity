# C4 class-4/order-123: exact isolated algebraic local infimum and a refined actual global upper witness

## Results, and strict scope

For the particular observed orientation class 4 and projection order 123 (under the original simultaneous 180-degree coordinate reversal convention) of the original eight-site problem, the physical wall-spread function has an isolated strict local minimizer at an actual nondegenerate stock. Its coordinates, active thresholds and multipliers are the unique solution of an explicitly specified rational algebraic system in a small verified box. At that stock the infimum of admissible strict two-metric contrast lies in the rigorously certified interval

**39.8014705967588398852416461277368721994523 < g_local < 39.8014705967588398852416461277368721994525.**

There is also an independent true rational eight-site stock, with the two actual metrics specified in the accompanying upper-witness file, giving the improved global strict upper bound

**g8* < 39.8014705967588398852416461277368721995.**

This is a precision-scale improvement of T2300, not evidence that the global extremum is this local algebraic value. The global lower-bound campaign across the seven orientation classes is separate. The local infimum is not attained by strict metric endpoints at the crossing thresholds themselves. The proof below treats the physical wall-spread and true pair traces, not an optimizer's numerical stationary claim.

## 1. Coordinate gauge and polynomial system

Use the actual class-4 stock from T2300 (exact rational coordinates included as stock.json). Its x-minimum is site 2, x-maximum site 1; y-minimum site 0, y-maximum site 7. Normalize their respective coordinates to 0 and 1, leaving 12 independent interior scalar coordinates, six for each axis. This removes exactly the diagonal scaling and translation gauge and is valid on an open neighborhood of the stock. Label the remaining coordinates in the fixed order XFREE=(0,3,4,5,6,7) and YFREE=(1,2,3,4,5,6).

For each four-site subset q in increasing label order, let U_q be the determinant with columns (1,x,y,x²) and V_q be that with (1,x,y,y²). Define positive polynomials A_q=sign(U_q(old stock)) U_q and B_q=sign(V_q(old stock)) V_q. In the 30 crossing quartets, U and V have opposite signs, so their unique positive metric wall has threshold rho_q=A_q/B_q. This remains true in the verified box because all 56 orientation determinants and all 140 signed rank-one determinants are strictly nonzero with their original signs throughout that box. For noncrossing quartets U,V have the same sign, so no positive wall occurs.

The physical wall-spread is exp((max_q phi_q-min_q phi_q)/2), where phi_q=log(A_q/B_q), the maximum and minimum being over these 30 true walls. The exact active sets are

L={(0,1,5,7),(0,3,4,6),(2,4,6,7),(3,5,6,7)},

H={(0,1,2,3),(1,3,4,5),(1,5,6,7),(2,4,5,6)}.

There are 22 unknowns: the 12 coordinates p, positive scalar thresholds rho_L,rho_H, four low multipliers mu, and four high multipliers lambda. The 22 equations are eight equations A_q-rho_group B_q=0 (q in L or H), twelve stationarity equations

sum_{q in H} lambda_q grad(phi_q)-sum_{q in L} mu_q grad(phi_q)=0,

and two multiplier sum equations sum mu=sum lambda=1. The gradients are rational functions (grad A/A-grad B/B), as are their derivatives. Their denominators are strictly positive in the verified neighborhood. All polynomial determinants are expanded directly with exact integer coefficients. The numerical Newton process merely proposed a rational center and approximate inverse; those are data, not trusted premises.

## 2. Exact root existence, uniqueness, and strict margins

The supplied rational center consists of 55-digit rounded decimal numbers. The box is the product of radius 10^-44 intervals around those coordinates. The checker uses only fixed-point rational interval arithmetic on a decimal grid of 10^-70. Every operation is rounded outward by integer floor and ceiling; signs, nonzero denominators, and all finite bounds are checked exactly. The supplied 22-by-22 rational matrix R is an approximate inverse of the Jacobian of the rational system F, but the proof uses only its literal entries and the computed exact enclosures.

Let c be the center, X the closed box, and J(X) the outward-rounded interval enclosure of the true Jacobian on X. Compute

E=I-R J(X),   Krel=-R F(c)+E(X-c).

The native verifier shows Krel is strictly contained in the relative interior of X-c; its maximum radius ratio is less than 3.46e-10. The infinity operator-norm bound of E is below 2.25e-36, in particular below 1. For every x in X, the mean value integral shows the map x ↦ x-RF(x) stays in X and is a contraction there. It has one unique fixed point in the interior. The bound also implies R is invertible (RJ is invertible since its distance to identity is less than 1), so that point is exactly a root of F. As the Jacobian there is invertible, after clearing the nonzero rational denominators this is an isolated root of a square rational polynomial system. In particular its coordinates, thresholds and multipliers are algebraic numbers. No specific algebraic degree or univariate polynomial is claimed.

The verifier shows every multiplier strictly positive, rho_H>rho_L>0, and all 22 nonactive walls strictly between these two thresholds throughout X. It also verifies all signed determinants against the old stock; there is no crossing of an orientation or rank-one sign hypersurface. Finally rational squaring of the displayed local g interval, compared with the interval rho_H/rho_L, proves both endpoints strictly enclose the exact root value.

## 3. Strict local minimality, including nonsmooth wall multiplicities

Consider the ordinary smooth epigraph formulation with variables (p,ell,h):

minimize h-ell subject to ell-phi_q(p)<=0 for all q, and phi_q(p)-h<=0 for all q.

At the exact root let ell=log rho_L and h=log rho_H. The eight active equations are precisely the chosen L,H. All nonactive inequalities are strict. The two multiplier sum equations and the 12 gradient equations are exactly full stationarity of the Lagrangian for this smooth constrained minimization; all eight active multipliers are strictly positive.

Let D be the six-by-twelve matrix of gradient differences within the low group (three contrasts against its first index) and within the high group (three contrasts against its first index). The native outward interval LDL factorization of D D^T has all six diagonal pivots strictly positive. Thus D has rank six and the eight active constraint gradients satisfy LICQ (the ell,h columns give the other two independent rows).

Let Hess be the coordinate block of the Lagrangian Hessian, namely sum lambda Hess(phi_H) minus sum mu Hess(phi_L). Its entries are the exact rational second derivatives

Hess(log A) = Hess(A)/A - grad(A) grad(A)^T/A²

and the symmetric formula for B. The interval verifier proves that the full twelve-by-twelve symmetric matrix Hess + D^T D is strictly positive definite by an outward interval LDL factorization, with all diagonal pivots strictly positive. Thus Hess is strictly positive definite on ker D. This argument certifies every point of the Krawczyk box under the stated interval evaluations, not merely a floating-point Hessian at the rounded center.

For completeness, strict second-order sufficiency follows directly. Suppose distinct feasible variables approach the root with objective no larger than its root value. Normalize their displacement vectors and take a subsequential limiting unit direction d. Feasibility makes every active first-order constraint derivative nonpositive; stationarity and strictly positive multipliers force all of them zero whenever the objective derivative is nonpositive. Thus d belongs to the active tangent space. Its p-component is in ker D and nonzero (if p'=0 then both ell' and h' must vanish). The Lagrangian has zero first derivative and strictly positive quadratic term along this nonzero limiting tangent direction. Taylor expansion yields strictly larger Lagrangian value for all sufficiently close vectors in that sequence, contradicting feasibility and the assumption on objective, since Lagrangian <= objective for feasible variables and they coincide at the root. This proves a strict isolated local minimizer of h-ell, hence also of g=exp((h-ell)/2), in the normalized shape coordinates.

## 4. Connection to actual strict empty-ellipse traces

This avoids the possible mistake of using crossing determinants only as a heuristic for real pair traces. For metric diag(1,rho), rho>0, consider a fixed pair a,b, d=b-a, n=(-rho d_y,d_x), m=(a+b)/2. Every center with equal power for a,b is c=m+t n. For outsider p, the power difference from a is G_p-H_p t with G_p=Q(p-a,p-b) and H_p=2Q(p-a,n)=2rho cross(d,p-a). General position makes all H_p nonzero. Hence the set of permissible t is the strict interval whose lower bounds are G_p/H_p when H_p<0, upper bounds when H_p>0. A strict pair trace exists if and only if every lower bound is below every upper bound (including the vacuous one-sided cases). Once such t exists, choose the squared radius strictly between the common pair power and the smallest outsider power; this yields an actual strict interior pair, not just a pair on the boundary.

For a lower-bound outsider p and upper-bound outsider q, multiplication by the negative product H_p H_q proves the inequality is equivalent to G_p H_q-G_q H_p>0. After translation a=0, subtracting the affine linear term Q(d,·) from the power column of the determinant with columns (1,x,y,x²+rho y²) gives exactly

G_p H_q-G_q H_p = -2rho det(a,b,p,q;1,x,y,x²+rho y²).

Therefore the trace graph at any nonwall metric depends only on orientation signs and the signs of these true rank-four affine-in-rho determinants. In the sign chamber of T2300, every positive wall is a crossing quartet, and the signs below all walls and above all walls are precisely the signs of U and V respectively. The new root has exactly the same signs on all orientations and U,V as the old rational stock. Consequently the extreme-side trace graphs are literally those of the old actual T2300 stock, whose union is complete. The same is true for every stock in this local open sign chamber.

In any crossing quartet, the two crossing diagonal pairs require opposite strict sides of their positive wall (the same determinant test, with permuted diagonal endpoints); a pair cannot have all outsiders strictly outside at the equality wall. For a complete two-metric pair cover, the two positive metrics must therefore straddle every crossing wall strictly. Their contrast exceeds sqrt(rho_max/rho_min). Conversely in our sign chamber, metrics arbitrarily close to the positive thresholds from outside have the complete union just proved. The fixed-stock infimum is exactly that wall-spread, though never attained strictly at wall equality. The theorem thus concerns a genuine strict local minimum of this fixed-stock physical contrast infimum relative to arbitrary sufficiently small normalized coordinate changes, not merely an abstract incircle relaxation.

## 5. Refined exact global upper witness and native replay

Independently take the rational coordinate portion of the Krawczyk center itself, as a real stock. Compute the 30 exact positive rational crossing thresholds and choose rho_low=min threshold*(1-10^-40), rho_high=max threshold*(1+10^-40). The included literal rational upper-witness packet records these exact coordinates and thresholds. The verifier regenerates all 30, checks the claimed bound by exact squaring, and traces every pair using the equal-power center interval test. It verifies 17 edges at each metric, union exactly all 28, and 204 strict outsider power inequalities with strict radius expansion. This is an actual global upper witness even without the existence proof of the nearby algebraic stationary point.

Run python3 -B check.py manifest.json. All arithmetic in root verification, strict sign, LDL and true trace checks is exact rational/integer. The numerical Newton discovery program is included separately only for reproducibility of the candidate data, not necessary for proof. No result of this packet closes the global lower-bound problem.
