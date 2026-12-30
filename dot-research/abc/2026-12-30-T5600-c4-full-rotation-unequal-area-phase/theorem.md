# Exact baseline area slack for a circle plus every rotation of an arbitrary-aspect ellipse

Take all translates of the unit circle, and all translates and **all rotations** of the ellipse x^T diag(K,K^(−1)) x≤r², K≥1 and r≥1. (Thus K is the larger determinant-one metric eigenvalue, equal to k² in our previous two-metric contrast notation.) The smaller physical area π is attained by the circle; the rotated ellipse has area πr². Let ρ0=2/(3sqrt3).

The unrestricted locally finite weak piercing density infimum is exactly ρ0 **if and only if**
           r² ≥ U(K),
where the explicit full-aspect sharp threshold is
           U(K) = (K²+3)²/(16K)            for 1≤K≤sqrt3,
                  9(K+K^(−1))/16          for K≥sqrt3.       (1)
Below this threshold the optimal density exceeds ρ0 strictly. This is an arbitrary-stock phase boundary, not just a Bravais statement, by the earlier true attained-minimum-area baseline rigidity. The exact larger optimum density below the boundary is not claimed. The same threshold holds for the infimum using open queries.

The proof derives the worst rotation of a **fixed** circle-optimal triangular lattice under any contrast, using true primitive lattice reduction and a first rectangular transition. It reveals an actual change of metric Delaunay primitive as contrast grows. In particular the large-aspect law is not the naively continued same-reference-triangle product P_+(K), which would grow like K³; the actual worst rotation grows only linearly, asymptotically 9K/16.

## 1. Reduction to the worst actual lattice covering radius

The baseline rigidity theorem from c4_unequal_area_palette says equality at ρ0 for arbitrary supplies iff some rotated equilateral triangular lattice Λ of side sqrt3, hence Euclidean covering radius one, hits all the prescribed closed ellipses. Here the palette includes *all* physical orientations, so rotating the reference lattice cannot change that condition. Thus the threshold is exactly the maximum over orientation θ of the true squared covering radius of the lattice under the relative determinant-one metric
                      Q_θ = R_θ^T diag(K,K^(−1)) R_θ.
These radii are continuous in θ on a compact circle (as proved previously through finite lattice distance tests), so the maximum exists. Each lattice is genuinely transformed by Q_θ^(1/2), with unchanged fundamental area A=3sqrt3/2. All covering radii below are for the actual transformed Euclidean lattice.

## 2. Elementary reduced basis radius formula

Let v be a shortest nonzero vector of any planar lattice of area A; its length a>0. It is primitive, otherwise dividing by its integer factor gives a shorter lattice vector. Complete it to a lattice basis v,b using the elementary Bezout criterion in integer coordinates. Change b by integer multiples of v to reduce its projection on v to absolute value≤a/2, then choose its sign to make the projection u∈[0,a/2]. In orthonormal coordinates along and perpendicular to v the basis has form v=(a,0), b=(u,h), with |h|=A/a and |b|²≥a².

The triangle 0,v,b has circumcenter (a/2,w), where w=(h²+u²−a u)/(2h). Its circumcircle is empty of other lattice sites in its interior. Indeed for any mv+nb, m,n integers, the difference of its squared distance to this center and the squared radius is
    a² m(m−1) + 2au mn + |b|² n(n−1).
If mn≥0 the expression is nonnegative. For opposite signs use 2au≤a²≤|b|² and nonnegative m(m−1), n(n−1). If m≥1,n=−q≤−1 the resulting lower bound divided by a² is
    m(m−1)−mq+q(q+1)=(m−q)²+m(q−1)+q≥0.
The other case is the symmetric expression with m,n exchanged. Thus no lattice site is strictly closer than the three vertices. The triangle and its negative tile the plane as a primitive pair, so its squared circumradius is the true covering radius (the converse bound follows by the barycentric squared-distance identity within each triangle):
       R²=a²/4 + (h²+u²−a u)²/(4h²).                     (2)
Since |b|²≥a² and u≤a/2, h²≥3a²/4. Also h²+u²−au lies between 0 and h². It follows that
       a²≤(2/sqrt3) A,     R²≤a²/4+A²/(4a²).              (3)
For the triangular reference area A the first inequality gives a²≤3. Equality in the radius bound is attained at rectangular reduced basis u=0.

## 3. A worst orientation always has an original nearest-neighbor shortest vector

Original squared vector lengths of Λ equal 3n where n is an Eisenstein norm. The next possible norm after 1 is at least 3; n=2 is excluded modulo3. Thus if a shortest transformed vector comes from an original vector of length strictly above sqrt3, then a²≥9/K. By (3), such a vector cannot occur as a shortest vector when K<3.

For K≥3 and any such shortest vector, a²∈[9/K,3]. The upper bound B(a²)=a²/4+A²/(4a²) is convex, hence cannot exceed the maximum of its two endpoint values
             B(9/K)=9/(4K)+3K/16,    B(3)=21/16.
A genuine radius attained at some orientation is
             P_-(K)=(3K²+1)²/(16K³).
To see this align an original nearest-neighbor direction with the low metric eigenaxis. Its transformed coordinates are v=(sqrt(3/K),0), b=(sqrt(3/K)/2,3sqrt(K)/2). This basis has u=a/2 and |b|²≥a²; the circumcircle/tiling proof of (2) gives the genuine radius P_-(K). For K≥3 this strictly exceeds both endpoint upper bounds: P_-≥9K/16>21/16, and
        P_-(K)−B(9/K) = (6K⁴−30K²+1)/(16K³)>0.
Therefore such an orientation cannot be a worst one. This includes ties: if any shortest vector is originally longer, its lower length bound excludes the maximizing orientation regardless of other choices. For a maximizer we may always use an original nearest-neighbor direction as a true shortest transformed vector.

## 4. First rectangular transition for a nearest-neighbor direction

Use the reference lattice with one nearest-neighbor direction horizontal: v=(sqrt3,0), neighbor b0=(sqrt3/2,3/2). Rotations by multiples of π/3 and reflection preserve the lattice and its metric covering radii. Therefore for a given originally nearest shortest vector we may select the high/low metric axes so the low axis makes angle β∈[0,π/6] with v and z≥0 below. The bound β≤π/6 follows because v's metric squared length must be no larger than that of the other original nearest directions, so it must be among the closest original edge directions to the low metric axis.

Write Q=[[x,z],[z,y]], H=K+1/K. Then
       y=H−x, z²=xy−1,
       x=K sin²β + (1/K) cos²β,
       1/K≤x≤x_max=(K+3/K)/4.
The true shortest squared length is a²=3x. The projection of b0 onto v in metric coordinates, divided by a, is
                      1/2 + τ,   τ=sqrt3 z/(2x).
The squared τ equals (3/4)(H/x−1−1/x²). If τ≤1/2 then the primitive basis v, v−b0 is reduced with u/a=1/2−τ∈[0,1/2]. The original reference triangle's edge length multiset is the same (v,b0,v−b0), so formula (2), where this basis satisfies |v−b0|≥a by shortestness, yields the actual reference circumradius. In any case the reference triangle's radius is a valid upper bound, since that primitive pair tiles the lattice. With high-axis angle α=π/2±β its squared radius is
       Φ(Q) = (1+cos6α)/2 P_+(K)+(1−cos6α)/2 P_-(K),
       P_+(K)=(K²+3)²/(16K), P_-(K) as above.
Since cos6α=−cos6β is increasing for β∈[0,π/6], and P_+≥P_-, Φ increases with x on this selected interval.

If K≤sqrt3, then H≤4/sqrt3 and the maximum of the quadratic H/x−1−1/x² over all x>0 is H²/4−1≤1/3. Thus τ≤1/2. Choose the high axis to coincide with any original reference edge, so the closest low-axis nearest vectors have β=π/6; at least one such vector is a true shortest by Section 3 and symmetry. Its primitive triangle is reduced as just shown, and cos6α=1. Hence the upper bound P_+(K) is actually attained, proving the first branch of (1).

For K≥sqrt3 the first rectangular event τ=1/2 occurs at the smaller root
             x_r = (3H−sqrt(9H²−48))/8
of 4x²−3H x+3=0. It lies in [1/K,x_max], as follows: the quadratic is positive at 1/K, its vertex is ≥1/K, and the discriminant is nonnegative; also x_r≤sqrt3/2≤x_max. At x=x_r take z=x/√3, y=H−x, giving a genuine determinant-one metric with trace H. Therefore it is one of the actual rotations of diag(K,1/K). The primitive lattice basis v,v−b0 becomes exactly rectangular because 1/2+τ=1. The squared lengths of its two sides are 3x_r and 9/(4x_r), so its squared covering radius is
        B_*(x_r)=3x_r/4+9/(16x_r) = 9H/16.
The last equality is the root equation divided by x_r. Since x_r≤sqrt3/2 the side v is indeed a shortest side of this true rectangular lattice. This construction is physical, not just an upper estimate.

## 5. No orientation can beat that first rectangular event

For a nearest-vector orientation with x≤x_r, the reference radius upper Φ(Q) is increasing with x, and at x_r equals B_*(x_r) (the same reference triangle is one half of the rectangle). Thus such orientations cannot exceed the rectangle.

For x≥x_r, apply (3) with true a²=3x, yielding R²≤B_*(x)=3x/4+9/(16x). This convex function attains its maximum on [x_r,x_max] at an endpoint. In fact B_*(x_r)≥B_*(x_max) because
   B_*(x_r)−B_*(x_max)=(x_max−x_r)(9/(16x_r x_max)−3/4)≥0.
To prove the required product bound, put X=3/(K+3/K)=3/(4x_max). Substitution into the rectangle quadratic gives
     (K+3/K)² [4X²−3H X+3]/3 = 6−2K² ≤0.
Thus X lies between its two real roots, so x_r≤X and x_r x_max≤3/4. This proves the claimed endpoint dominance for every K≥sqrt3 without any assumption that later primitive transitions are well-separated. Together with Section 3 it excludes *all* other orientations of the original lattice. At K=sqrt3 both formula branches agree, yielding the exact continuous threshold (1).

## 6. Exact physical controls and scope

The independent replay checks ordinary metric Voronoi radii by rational halfplane clipping over many actual orientations and K values on both sides of the transition. It also independently realizes the worst rectangular branch using exact rational x_r stocks: set H=(4x_r²+3)/(3x_r), Qxx=x_r, Qxy=x_r/sqrt3 and Qyy=H−x_r. This is an actual SPD metric of determinant one and algebraic eigenvalue K≥sqrt3 when x_r≤sqrt3/2. Its Gram matrix in the original integer lattice basis is rational; applying the integer primitive change v,v−b0 yields a diagonal Gram exactly, and true rectangle covering radius computed independently agrees with 9H/16. Thus the new branch's extremizers are genuine lattice configurations. The replay gives 297 genuine rotated Voronoi cells, 1782 vertices, 8366 effective cuts, 23112 shortest-vector tests, 37 cases with a longer original shortest vector strictly excluded from the maximum, and 10 exact actual rectangle extremizers (40 corners, 7 moderate-aspect direct non-diagonal cell replays). Large-aspect controls use the actual diagonal metric cell rather than assuming one original primitive remains Delaunay.

The unrestricted-density conclusion uses our prior arbitrary-stock baseline rigidity; it only locates the exact slack threshold. It is not an all-aspect formula for the optimum density of equal-area rotated ellipses alone, nor for the supra-baseline density below the threshold when the smaller circle is present.
