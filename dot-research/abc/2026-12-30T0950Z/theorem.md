# The planar Minkowski-chain interpolation theorem is dimension-sharp

Even a strict Minkowski chain of smooth positive-curvature ellipsoids in three dimensions can have disconnected finite strict trace support. This establishes that the sandwich theorem above genuinely uses planar geometry. In every dimension d≥3 there are comparable ellipsoids K1≺K2≺K3 and a finite strict target trace realized by translates of the two endpoints, but by no translate of the middle shape.

## Explicit three-dimensional bodies and common contacts

Let K1 be the Euclidean unit ball, K2 the Euclidean ball of radius r=3/2. Define rational coordinates
    u=899/901, z=60/901, v=399/401, w=40/401.
These have u²+z²=v²+w²=1 and 0<z<w. Take K3 to be the centered ellipsoid with positive diagonal squared semiaxes
    A=u²/[1−(z−3)²/9]=808201/35640,
    B=v²/[1−(w−3)²/9]=204687/13520,
    C=9.
Use endpoints E1=K1 and E3=K3+(0,0,3). Their common boundary contains the four distinct rational points
    p±=(±u,0,z), q±=(0,±v,w).
The equations are exact by construction, and these four affinely independent points have determinant in absolute value 4uv(w−z)>0. Each point also lies on the boundary of the endpoint union: a small horizontal outward move increases both endpoint quadratic forms strictly above one, while its inward counterpart lies strictly inside both.

The shape chain is strict. The unit ball is a strict Minkowski summand of the radius-r ball. Write S=diag(A,B,9), h(n)=sqrt(nᵀSn) for ellipsoid support. For every unit normal n and tangent vector t perpendicular to n,
    tᵀ Hess(h)(n)t
    = [tᵀSt − (tᵀSn)²/(nᵀSn)] / h(n)
    = min_c (t−cn)ᵀS(t−cn)/h(n)
    ≥ λ_min(S)||t||²/sqrt(λ_max(S)).
The rational calculation λ_min(S)²−r²λ_max(S)=474839/15840>0 proves h−r is itself a smooth positive-curvature support function. Indeed its positively homogeneous extension has nonnegative Hessian on every tangent hyperplane and hence is convex (along any line avoiding the origin, and through it by continuity/approximation). Thus it is the support function of a compact convex summand, and K2 is strictly a Minkowski summand of K3. This does not rely on any numerical curvature approximation.

## No intermediate sandwich, even as closed sets

Any proposed translate E2 of the radius-r ball satisfying E1∩E3⊆E2⊆E1∪E3 must have all four p±,q± on its boundary: each belongs to the intersection but to no interior of the union. They already lie on the unit sphere. Distinct Euclidean spheres intersect in a single affine hyperplane, determined by subtracting their squared-distance equations. Since r≠1, the spheres are distinct. The four affinely independent common points contradict the required hyperplane. Thus no sandwich exists.

## Eight actual rational sites give strict disconnected trace support

This obstruction survives strict signs with a small explicit perturbation and is not merely a boundary artifact. For each of the four common points b=(b_x,b_y,b_z), introduce two rational sites
    b_in=((1−δ)b_x,(1−δ)b_y,b_z),
    b_out=((1+δ)b_x,(1+δ)b_y,b_z),
where δ=1/1000. The target trace consists of the four in-sites and excludes the four out-sites. Every endpoint sign is strict, since each factor changes its positively weighted horizontal quadratic term while leaving the vertical term unchanged.

Suppose a translate of K2 with center c realizes that trace, even just with weak inside/outside tests. Each paired site moves by less than δ from its original boundary point b. The triangle inequality therefore forces
    r−δ < ||b−c|| < r+δ
at each of the four original contacts (strict inequalities hold even for weak endpoint tests since actual displacements are strictly less than δ). Their squared distances lie in an interval of width 4rδ. Subtracting the squared equations for the x-pair and y-pair yields
    |c_x| < rδ/u,    |c_y| < rδ/v.
Taking the average across each pair and subtracting uses the common unit norm of all b and gives
    |c_z| < 2rδ/(w−z).
Consequently ||c||_1 < δ(r/u+r/v+2r/(w−z)) = 133911818021/1432412660000 < 0.094.
But each base point has unit norm, so ||b−c|| ≤ 1+||c||_1 < r−δ, contradicting the required lower bound. The exact positive gap is 580862099319/1432412660000. Therefore no translate of K2 realizes the same trace under any of the strict, closed, or open point-membership conventions. Both endpoint configurations realize it strictly.

## Every higher dimension

In dimension d≥3, use coordinates (x_1,...,x_{d−1},z). Let the horizontal squared ellipsoid semiaxis be A for every coordinate except x_2 where it is B; the last squared semiaxis is 9. The endpoint translate is shifted by 3 in the final coordinate. At each of d−1 horizontal axes take the two unit sphere/ellipsoid common points with horizontal value ±u, final coordinate z except for axis 2 with respective values ±v,w. These 2(d−1) points affinely span R^d, and they are union-boundary points by horizontal outward displacement. The same min/max eigenvalues guarantee strict summand order. Use the same pair construction with δ=1/(1000d). The horizontal-coordinate bounds are |c_i|<rδ/u_i. The two distinct vertical heights yield |c_d|<2rδ/(w−z). Hence the center L1 bound is less than 1/10 for all d≥3 (u,v>0.99, w−z>0.03 and d≥3). The same contradiction follows for 4(d−1) rational sites. This proves the planar threshold without invoking nonsmooth examples or a high-dimensional general existence theorem.

The explicit three-dimensional eight-point proof independently checks all rational quantities and endpoint strict signs with Python's standard Fraction library; no optimization or floating-point tolerance.
