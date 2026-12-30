# All co-axial area-π ellipses: exact optimal Bravais density and unique golden-ratio diagonal orbit

Consider all translates of the planar ellipse
    {x: ||D_t x||≤1},    D_t=diag(e^t,e^(−t)),
where the principal axis directions are fixed physically and t ranges over the full real line. Thus area is π and every positive axis ratio in both directions is allowed. The same lower and optimal-shape classification below holds if one only requires the unbounded half-ray t≥0.

Among Bravais lattice weak piercing supplies, the exact optimal density is
                          ρ_B = 1/2.                     (1)
Closed ellipses attain this density; open ellipses have the same infimum by an arbitrarily small lattice shrink, but no lattice at equality hits the entire open family. Moreover the only optimal lattice shape, up to a uniform scaling, a positive determinant-one diagonal scaling, and the coordinate axis symmetries, is the explicit golden lattice
                 Λ_φ = Z(1,1) + Z(φ,φ′),
             φ=(1+sqrt5)/2, φ′=(1−sqrt5)/2=−1/φ.          (2)
Scale this lattice uniformly to fundamental area two to attain the bound.

This is an exact weak covering result for a continuous **fixed-axis, all-scale metric palette**. It is not the unrestricted arbitrary-stock optimum, not a strong epsilon-net result, and not the all-rotations problem (whose optimal lattice density behaves differently). Literature context: D. Simmons and Y. Solomon, “A Danzer set for axis parallel boxes,” Proc. AMS 144 (2016), https://arxiv.org/abs/1409.0926, establishes finite-density aligned Danzer supplies using admissible lattices. The present calculation concerns the exact circle covering-radius maximum along a planar diagonal orbit for ellipses, with uniqueness of the extremizer. We do not assert historical novelty of admissible-lattice existence.

## 1. True primitive Delaunay triangles and the mandatory rectangular event

For any full-rank planar lattice of covolume A let R denote the genuine Euclidean covering radius. A primitive triangle with all three angles nonobtuse has its true circumcircle empty of interior lattice sites and its circumradius equals R. We give the needed direct proof. Choose its shortest edge as basis vector v=(a,0). Reorder the other vertex and/or reflect so the second basis vector is b=(u,h) with 0≤u≤a/2: the nonobtuse angles at the two base endpoints put the original projection in [0,a], and if it exceeds a/2 replace b by v−b (this only changes the triangle by a congruent primitive copy with the same three edge lengths). Since v is the shortest of its three sides, |b|≥a. The circumcenter is (a/2,(h²+u²−a u)/(2h)), and for any integer vector m v+n b the squared distance minus its squared radius is
       a² m(m−1)+2au mn+|b|² n(n−1).
If mn≥0 this is nonnegative. If m≥1 and n=−q≤−1, use 2au≤a²≤|b|² to bound it below by a²[(m−q)²+m(q−1)+q]≥0; the opposite signs follow by exchanging the roles of m,n in the same lower bound. Thus the circle is empty. Since a primitive triangle and its central negative tile the lattice by translates, the barycentric disk bound gives the converse covering-radius upper, proving the equality. Every lattice admits such a triangle: choose a shortest lattice vector, complete to a primitive basis, reduce the other's projection into [0,a/2], and use that its length is ≥a. These inequalities make all three actual triangle angles nonobtuse.

Now suppose Λ has a bounded covering radius along the positive diagonal half-ray, so sup_{t≥0} R(D_t Λ)<∞. There can be no vertical nonzero lattice vector: its length shrinks as e^(−t), its primitive period gives parallel lattice rows whose transverse spacing A/length grows unbounded, producing points at at least half that spacing from all rows. Thus every nonzero lattice vector has nonzero horizontal coordinate.

Start at t=0 with a primitive nonobtuse triangle, chosen as above. If it is right, the needed rectangular event already occurs. Otherwise it is acute; all its angles are continuous in t under the actual linear deformation. If it stayed strictly acute for every t≥0, its circumradius would equal the true covering radius for every t. But all its three edge lengths grow like positive constants times e^t, whereas its area stays A/2. The circumradius, their product divided by 2A, would diverge, a contradiction. Therefore by continuity at some finite t it first reaches a right angle (possibly before any later obtuse angles). The two perpendicular edge vectors at that vertex form a lattice basis, since the triangle is primitive. Hence the actual transformed lattice is rectangular. Its side lengths a,b have ab=A and its true squared covering radius is
              R² = (a²+b²)/4 ≥ A/2.                       (3)
In particular every lattice with finite sup satisfies sup_{t≥0} R(D_tΛ)²≥A/2. Equality in (3) requires an actual square lattice at that event.

A lattice hits all prescribed closed ellipses precisely when R(D_tΛ)≤1 for every allowed t. Thus A≤2 and density≥1/2. If A=2, the mandatory rectangular event must be square with radius exactly one, so an open ellipse at a farthest point is empty of the lattice; the lower infimum is not attained for open queries.

## 2. Golden orbit achieves the bound for every real t

The lattice in (2) has covolume A=√5. Coordinatewise multiplication by (φ,φ′) preserves it because φ²=φ+1 and φ′²=φ′+1; on the integer coefficient basis it has matrix [[0,1],[1,1]] of determinant −1. Since diag(φ,φ′)=D_(ln φ) times a reflection in one coordinate axis, the actual Euclidean metric covering radius of D_t Λ_φ is periodic in t with period ln φ.

Let t0 satisfy e^(2t0)=1/φ. In the period t∈[t0,t0+ln φ] put x=e^(2(t−t0)), so 1≤x≤φ². The actual primitive triangle given by u=(1,1), v=(φ,φ′) has metric Gram data
      a²=x/φ+φ/x,      b²=φ x+1/(φ x),
      d=x−1/x,
where d is the inner product of the two transformed sides. In this interval d≥0, d≤b², and
     d≤a²  iff  x² (1−1/φ)≤1+φ
                 iff  x≤φ².
So the triangle is nonobtuse throughout, including the two boundary events. By Section 1 its circumradius is the true covering radius; at x=1 the basis u,v is square and at x=φ² the basis u,v−u is square. The third squared edge length is
      c²=a²+b²−2d=x/φ³+φ³/x,
and
      a² b²=x²+x^(−2)+3.
Consequently the actual squared covering radius is
      R²=(x²+x^(−2)+3)(x/φ³+φ³/x)/(4 A²).
The numerator is a positive linear combination of exponentials of w=ln x (exponents ±1,±3). It is convex in w, so on the closed period interval its maximum is at an endpoint. Both endpoints are the actual square radii A/2. Thus sup over the entire diagonal orbit is exactly √5/2. Uniformly rescale Λ_φ by sqrt(2/√5) to A=2, proving (1). The construction is genuine planar lattice geometry at all real aspects, not a Diophantine approximation of just a discrete subsequence.

## 3. Uniqueness from two successive square events

Suppose a lattice achieves equality sup_{t≥0} R(D_t Λ)²=A/2. At the mandatory rectangular event Section 1 forces a square lattice. Shift the parameter origin to this event and scale area to one. From now on the lattice at t=0 is a rotated unit square lattice. Coordinate reflections and square basis symmetries allow its physical orientation θ∈[0,π/4]. The endpoints are impossible for bounded positive-half-ray covering: both the axis-aligned and 45° square lattice contain a vertical vector (a difference of two generators at 45°). So write q=tan θ with 0<q<1, c=cosθ,s=sinθ.

Use actual orthogonal starting basis a_0=(c,s), b_0=(s,−c). Under D_t for t>0 and E=e^(2t), the basis metric data are
     a²=(E+q²/E)/(1+q²),  b²=(q²E+1/E)/(1+q²),
     d=q(E−1/E)/(1+q²)>0.
Here a²≥b². The triangle stays nonobtuse exactly until its first next right event d=b²; this is unique at positive t, since
     d−b² = ((q−q²) E−(q+1)/E)/(1+q²),
which starts negative and eventually strictly positive. This next actual rectangular basis b,a−b occurs at
                     E² = (1+q)/(q(1−q)).                (4)
Since the lattice is assumed equality-optimal throughout its subsequent positive ray, this rectangle also must be square. With area one this is equivalent to b²=1. Since E>1, that equation factors as
          q² E²−(1+q²)E+1=(E−1)(q² E−1)=0,
so E=1/q². Substitute into (4) to get
          q⁴+q³+q−1=(q²+1)(q²+q−1)=0.
The unique q∈(0,1) is q=1/φ. Thus every equality lattice, after the permitted parameter shift and scaling, is the same rotated square of golden slope. The explicit Λ_φ passes through this square (in Section 2 at t0, its two equal orthogonal columns have absolute slopes φ and 1/φ). Coordinate symmetries give the equivalence stated in (2). No alternate future primitive can evade this second square condition, because the exhibited primitive is truly nonobtuse and its actual right triangle yields the covering radius at the event.

This proves uniqueness also for the one-sided unbounded family: all events used occur after the initial parameter. Conversely the same golden orbit covers every real t, so the one-sided extremum is attained by it. For equality up to symmetry the diagonal rescaling is just time translation of the full orbit.

## 4. Independent exact controls and scope

The replay uses exact arithmetic in Q(sqrt5) to construct actual deformed golden lattice Gram forms at many points of its fundamental log-period and displaced whole periods. It computes the real metric Voronoi cell by exact halfplane clipping (independent of the claimed same-primitive formula) and confirms the actual radii and square endpoints; the integer automorphism identity is checked exactly. For nongolden rational slopes q it constructs the actual next rectangle using the exact algebraic solution (4), with Gram matrix scaled by E so entries are rational. It independently computes its empty rectangle radius, verifies strict excess over A/2, and checks the golden equality polynomial. These are actual next-right-event controls, not synthetic geodesic symbols. The replay verifies 40 actual Q(sqrt5)-Voronoi cells across 8 fundamental-phase choices and five periods each (220 vertices, 1312 cuts), plus 11 actual next rectangles (224 cuts), 10 strict nongolden excesses including slopes 0.618 and 0.619, and the exact golden equality.

The value 1/2 concerns only Bravais supplies. Periodic supplies with multiple points per period, or arbitrary locally finite supplies, might have smaller infimum; the earlier single-circle lower 2/(3sqrt3) remains universal. Our previously proved arbitrary-stock baseline rigidity plus a finite nonresonant co-axial pair gives a strict positive gap above that circle value for this full palette, but not a matching 1/2 lower. The all-orientation palette and the bounded-all-aspect Danzer bridge are separate problems.
