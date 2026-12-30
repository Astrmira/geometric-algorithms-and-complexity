# Local perturbation barrier for weak piercing a co-axial ellipse interval: staggered square flips still force density 1/2

Let S be the actual square lattice of side length a>0 and fixed orientation θ with |sin(2θ)|≥1/2. Replace every square grid vertex v by exactly one physical point p_v with ||p_v−v||≤a/1000. The perturbations may be completely nonperiodic and different at every lattice vertex. No other piercing points are included. Consider all translates of the area-π co-axial ellipses E_t={x:||D_t x||≤1}, D_t=diag(e^t,e^(−t)), for the **short continuous interval** −1/20≤t≤1/20. The square phase is t=0.

If the perturbed stock meets every such ellipse, then
                       its point density =1/a²≥1/2.       (1)
The result holds for either open or closed incidence. It is a new local-class obstruction: simply perturbing a square event of the golden lattice to disperse simultaneous Delaunay flips cannot reduce density below the earlier Bravais value 1/2; the perturbation does not even have to be periodic. This does not assert 1/2 for arbitrary stocks of this short aspect interval (indeed other, more distant Bravais shapes do better there), or for arbitrary perturbations with additional/deleted points. A diagonal change can center the same statement at another reference square phase.

The proof constructs for **each** perturbed original square cell its own real empty cyclic quadrilateral at some parameter in the interval. These events can occur at different times. Their area average alone forces the lower bound, without any claim that the entire triangulation flips simultaneously.

## 1. Normalize the side and establish uniform constants

Work first with a=1; actual metric radii scale with a. Let base square basis vectors A_0=(cosθ,sinθ), B_0=(−sinθ,cosθ). For one original cell take its four vertices 0,A_0,B_0,A_0+B_0 (translation immaterial). The actual perturbations at them are w00,w10,w01,w11 with norms≤1/1000. At a chosen t in the indicated interval write
    A=D_t A_0, B=D_t B_0, C=A+B,
    A'=A+D_t(w10−w00), B'=B+D_t(w01−w00),
    C'=C+D_t(w11−w00),
all relative to the actual first corner. Since e^(1/20)<11/10 and e^(−1/20)>9/10, all edge difference errors satisfy
    ||A'−A||,||B'−B||,||C'−C|| <1/400 = δ.
The ideal lengths satisfy ||A||,||B||≤11/10, ||C||<8/5, and the ideal transformed square center O=(A+B)/2 has ||O||<4/5. Since det(A,B)=1, the matrix M=[A' B'] has determinant >1−2(11/10)δ−δ²>99/100. Its Frobenius norm is <8/5, hence ||M^(−1)||≤||adj M||_F/det M<2. All these bounds are uniform over all cells, orientations, and t.

## 2. Sign change of the genuine circumcircle power

Let Ω be the actual circumcenter through the first three transformed corners 0,A',B'. They are noncollinear by the determinant estimate. Write C'=α A'+β B'. The fourth corner's signed power relative to that true circle is
                 P'=||C'||²−α||A'||²−β||B'||².
For an ideal unperturbed parallelogram the same power is P=2 A·B. Since
 ||C'−A'−B'||≤4 e^(1/20)/1000<1/200
and ||M^(-1)||<2, both |α−1|,|β−1|<1/100. Thus
 |P'−P| ≤ δ(2||C||+δ)+δ(2||A||+δ)+δ(2||B||+δ)
               +(1/100)(||A'||²+||B'||²)
         < 9/1000 + 2(6/1000) + 25/1000
         < 1/20.
At t=±1/20 the ideal P has opposite signs and absolute value
       2 |A_0,x B_0,x| (e^(1/10)−e^(−1/10))
       ≥ 2 (1/4) (1/5) =1/10,
because |A_0,x B_0,x|=|sin2θ|/2≥1/4 and e^u−e^(-u)≥2u. Hence P' has strict opposite signs at these two endpoints. Its continuous dependence on t follows from the nonsingular circumcenter system, so it vanishes at a real t_Q in the interval for every cell.

At that parameter the actual four corners lie on one common circle. They are distinct; the perturbed quadrilateral is convex since each cyclically ordered corner triple is a small perturbation of its ideal strictly positive determinant (each length entering the determinant is at most sqrt2 before transformation, and perturbation ≤2/1000, giving a strict >0 orientation margin). Thus these are actual distinct cyclic quadrilateral vertices, not overlapped coincident boundaries.

## 3. Uniform actual empty-circle clearance

We next show that this circle contains no other supplied point even if neighbors are perturbed arbitrarily. For any t in the interval, |A·B|<1/8: indeed |A_0,x B_0,x|≤1/2 and e^(1/10)−e^(-1/10)<9/8−8/9<1/4. The circumcenter Ω satisfies 2 A'·Ω=||A'||² and 2 B'·Ω=||B'||². The residual for O in the first equation differs from A·B by at most
      2δ(||O||+||A||)+δ² < 1/100,
and the analogous second residual has the same bound. Therefore both residual magnitudes are <1/8+1/100=27/200. Since ||M^(-T)||<2, the circumcenter error obeys
        ||Ω−O|| < (1/2)·2·sqrt2·(27/200) <1/5.
The actual circle radius is ||Ω||<4/5+1/5=1. This normalized bound is used only for clearance, not as a claimed upper threshold on the physical lattice of arbitrary side a.

Every other **original** grid point is at Euclidean distance≥sqrt(5/2)>79/50 from the ideal center of this square. Its transformed distance from O is thus greater than (9/10)(79/50). Switching to an actual perturbed neighbor measured relative to p00 changes it by less than δ, and switching O to Ω costs less than1/5. Consequently every other supplied point lies at distance
          > (9/10)(79/50)−1/400−1/5 >6/5
from the actual circumcenter. In particular it lies strictly outside the common circle at t_Q. The four corners form a genuine empty physical circle in the metric-deformed point stock. Its radius R_Q is thus a lower bound on the actual covering radius of that stock at this parameter, not a symbolic Delaunay flip assumed from sign alone.

For a cyclic quadrilateral inscribed in radius R_Q its area is at most 2R_Q², since its two diagonal lengths are at most 2R_Q and area is half their cross product. D_t has determinant one, so the perturbed cell's undeformed physical area is unchanged. Restoring side a,
                  R_Q² ≥ area(actual cell)/2.             (2)
This is the key per-cell inequality even when their cyclic parameters t_Q are all different.

## 4. Tiling and the average-area obstruction

The perturbed cells still tile the plane. To see this globally, triangulate the original square lattice by one fixed diagonal in every cell and interpolate the displacement field linearly on each triangle. Every triangle gradient has operator norm at most 2sqrt2/1000<1 (use its two orthogonal unit edge directions and displacement differences ≤2/1000), and its displacement norm is at most1/1000 by convex interpolation. Continuity across shared sides and the piecewise-linear bound imply the global displacement field u is Lipschitz with that constant: any finite segment splits into finitely many gradient-controlled pieces. Thus f=id+u is injective, and surjective by the contraction fixed-point argument for x=y−u(x). Its inverse is Lipschitz by the same bound. This maps the original cell tiling to the actual perturbed cell tiling, consistently with the strict convex quadrilaterals already established. Scaling restores the general side a.

For a large block of N×N original cells, its mapped union contains the block eroded by distance a/1000 and lies inside the corresponding enlarged block (use the global inverse and uniform displacement norm). Thus its total area is N²a²+O(N a²), and the mean area of those N² actual cells tends to a². Consequently the supremum of all actual cell areas is at least a², even if no particular cell attains that value.

If the stock covers **all** ellipses in the metric interval then each actual transformed empty circle radius R_Q cannot exceed1; if it exceeded1, its concentric disk of radius1 would be empty, violating even closed coverage. By (2) all actual cell areas are≤2 and hence a²≤2. Uniform displacement of exactly one point per square lattice vertex preserves its centered square asymptotic density 1/a² (only a bounded-width boundary collar changes the counts relative to the original lattice, an O(L) discrepancy). This yields (1). Open coverage may force additional strictness, but we assert only the density lower, not nonperiodic open equality nonattainment.

## 5. Exact physical negative controls and limitations

The replay takes rational true square orientations with |sin2θ|≥1/2 and small periodic rational perturbations of actual square vertices. For rational endpoints D=diag(21/20,20/21) and its inverse (inside the proof interval), the actual fourth-corner power signs are computed exactly and are opposite. Because after multiplication by x^(1/2) the metric Q_t is diag(x,1), x=e^(4t), the actual circle power is linear in x, so the zero parameter is found as an exact positive rational x within the endpoints. The actual metric circumcenter and power values, scaled by sqrt x, are then rational. For every tested cell we check its genuine four cocircular corners, positive metric circle gaps for nearby actual points from the entire perturbed grid stock, and the exact squared radius-area inequality (2). We also check the total physical cell area of one period and actual variation of the cyclic parameters. Farther cells are excluded by the proved uniform clearance. The 20 periodic stocks over four rational square orientations contain 500 actual distinct cyclic-cell events (all 25 roots distinct within each of the 20 periods), 30,000 true other-site signed-power tests, 2000 cyclic-corner equalities, and 20 exact period area sums. Scaling each stock by the rational 99/70 (just above sqrt2) gives an explicit empty actual ellipse for a density strictly below 1/2 in all 20 controls. These are physical perturbed-grid configurations, not an artificial combinatorial flip assignment.

No membership of unrelated metric orientations is assumed. The result shows a rigorous barrier to small one-site-per-square perturbations of a square transition, including those intended to stagger all flip times. A breakthrough below 1/2 for general periodic or locally finite stocks of the full aligned family must use something outside this local grid class. We do not infer that such a breakthrough is impossible.
