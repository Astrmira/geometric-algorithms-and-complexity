# Optimal Bravais lattice for arbitrary rotations of a fixed planar ellipse, all aspects

Let a≥b>0. Consider weak piercing of **all open ellipses** with semiaxes a,b, arbitrary center and arbitrary rotation, by the points of one planar Bravais lattice (translated by any phase). Among all such lattices the exact infimal point density is achieved as a limit by the triangular lattice, and is

    ab · density_inf = (κ²+3)²/(24√3 κ),   1≤κ=a/b≤√3,
    ab · density_inf = √3(κ+κ⁻¹)/8,        κ≥√3.

The maximal lattice-spacing threshold for the triangular lattice is

    s_*²=48 a² b⁴/(a²+3b²)²,               1≤κ≤√3,
    s_*²=16 b²/[3(1+κ⁻²)],                 κ≥√3.

For closed ellipses this threshold is allowed; in the open model the lattice with spacing exactly s_* has a real uncovered boundary center, and s<s_* is required. The equality lattice shape in the worst-rotation density bound is uniquely triangular up to Euclidean similarities. No claim is made about optimality among unions of lattices or arbitrary point patterns: e.g. for thin ellipses the earlier honeycomb samples have much smaller order 1/(ab), whereas these single-lattice densities are Θ(1/b²). This statement is a self-contained result; no historical priority claim is made.

We use normalized Q-metrics with eigenvalues 1,q=(b/a)² and multiply physical squared distances by 1/b² at the end. Write T=1+q, A=T/2, B=(1−q)/2. A lattice has covolume d>0, i.e. absolute determinant of any basis.

## 1. Exact lattice triangle radius and trace invariant

For any metric positive definite Q one may Gauss-reduce a lattice basis e,f so E=||e||_Q²≤F=||f||_Q² and 0≤C=<e,f>_Q≤E/2. To see termination, swap if necessary and replace f by f−ne for an integer n nearest C/E whenever |C|>E/2; this strictly decreases the sum of squared metric lengths. The lattice has finitely many vectors in each bounded ellipsoid, so this process terminates. Flip f's sign if needed. More generally any basis with 0≤C≤min(E,F) defines a nonobtuse triangle 0,e,f. Let o be its circumcenter in the metric. Then 2<o,e>=E, 2<o,f>=F and for all integer i,j,

    ||ie+jf−o||_Q²−||o||_Q²
       =(E−C)i(i−1)+(F−C)j(j−1)+C(i+j)(i+j−1) ≥0.

Thus there are no interior points of the lattice in that metric circumcircle. The triangle 0,e,f and its central-reflected translate e+f,e,f tile the plane. The barycentric identity sum_i λ_i ||x−x_i||_Q² = R²−||x−o||_Q² for x in one triangle shows some vertex is within R from x, so the actual lattice covering radius is exactly R. This works at right-angle ties too.

Set x=F−C,y=E−C,z=C, all nonnegative. The squared radius and determinant identity yield

    R²=(x+y)(x+z)(y+z)/(4(xy+xz+yz))
       = (x+y+z−xyz/(xy+xz+yz))/4.

Let k=|e|²,l=|f|²,m=|e−f|² be physical Euclidean side squares. Expressing Q in the basis matrix [e f] gives the invariant

    d² tr Q = l E + k F − 2(e·f) C = kx+ly+mz.      (1)

If λ is the lattice's shortest Euclidean nonzero vector length, then k,l,m≥λ², and therefore **every** planar lattice has its Q-covering radius bounded above by

    R² ≤ d² tr(Q)/(4 λ²).                           (2)

This upper bound permits arbitrarily many basis reductions in the Q-metric. It will be sharp for the thin-ellipse triangular-lattice worst rotation, and for square lattices (align Q with two Euclidean shortest perpendicular axes). This also independently recovers the previous square-grid density (a²+b²)/(4a²b²).

## 2. Triangular lattice: exact sup over rotations

Take the unit nearest-neighbor triangular lattice, so λ=1,d²=3/4. If q≥1/3, select the original equilateral basis triangle whose longest Q-side u makes angle θ∈[0,π/6] with the high-norm axis. Its third two sides v,w=u−v make angles ±π/3 relative to u. With t=cos 2θ, their squared metric norms are

    U=A+Bt,  V=A−Bt/2+(√3/2)B sin 2θ,
    W=A−Bt/2−(√3/2)B sin 2θ.

As U≤V+W iff Bt≤A/2 and B≤A/2, the original triangle is nonobtuse for all rotations. Its squared metric circumradius equals

    UVW/(3q) = [A³−3AB²/4+(B³/4)cos 6θ]/(3q).

This is maximal at θ=0 with U=1,V=W=(1+3q)/4, giving R_max²=(1+3q)²/(48q).

If q≤1/3, apply (2) to any Q and any of its reduced bases: R²≤3(1+q)/16. Moreover there is an actual orientation θ∈[0,π/6] with cos 2θ=A/(2B); at q=1/3 take θ=0. Its original equilateral triangle satisfies U=V+W, hence is right and the basis empty-circle lemma gives actual radius squared U/4=3A/8=3(1+q)/16. The bound is attained for every q>0 in this second branch, with no limit or unproved flip sequence. Multiplying radius squared by s²/b² proves the displayed spacing formulas and triangular-lattice infimal densities. At s_* the circumcenter of the maximizing orientation proves failure for open ellipses exactly.

## 3. Lower bound for arbitrary lattices: the orthogonalization mechanism

Take any lattice and Euclidean Gauss-reduce its basis. Its basis triangle 0,e,f is nonobtuse with e·f≥0, e·f≤|e|²/2, and |e|≤|f|. Every triangle vertex defines another basis by its two incident edge vectors. For such a pair of incident vectors e',f', let k,l be their squared lengths and α∈(0,π/2] their Euclidean angle, so d²=kl sin²α. A rotation of a prescribed Q can make them Q-perpendicular iff

    cos α ≤ (1−q)/(1+q)=B/A.

Indeed as the high-norm axis rotates, their Q-dot product has average A√(kl)cosα and oscillation amplitude B√(kl). This condition is equivalent to the nonnegative discriminant below.

When orthogonalizable, the two positive solutions of

    lE+kF=d²T,    EF=d²q

are

    E=(d²T±sqrt(d⁴T²−4kl d²q))/(2l),
    F=(d²T∓sqrt(d⁴T²−4kl d²q))/(2k).

Both are actual orientations: Q=[e' f']^(-T) diag(E,F)[e' f']^(-1) is positive definite with trace T and determinant q, hence has the prescribed eigenvalues. Positivity follows since the discriminant's square root is strictly smaller than d²T. This right basis triangle has exact empty-circle radius R²=(E+F)/4 by §1. Choose the branch with the larger sum, at least the average. If α≥π/3, then kl=d²/sin²α≤4d²/3, and

    max_rotation R² ≥ d² T (k+l)/(8kl) ≥ √3 d T/8.  (3)

The last inequality uses (k+l)/kl ≥2/√(kl)≥√3/d, with equality only k=l and α=π/3. This forces the lattice shape itself triangular.

For q≤1/3 choose the Euclidean Gauss-basis angle itself; its cosine is ≤1/2 ≤B/A, so it meets the condition and α≥π/3. Thus (3) proves the sharp triangular bound for this entire branch, even for very skew lattices and tiny q.

For q≥1/3, if **any vertex** of the Euclidean Gauss triangle is orthogonalizable, its angle α≥arccos(B/A)≥π/3; applying (3) is no smaller than the triangular target since

    √3(1+q)/8 − (1+3q)²/(24√3 q) = (3q−1)/(24√3 q) ≥0.

It is strictly larger for q>1/3. It remains to treat the case where no vertex can be made right.

## 4. Lower bound for q≥1/3: triangle shape when no vertex can be orthogonalized

All three angles of the Euclidean Gauss triangle are then strictly acute and remain strictly acute for every Q rotation: the oscillation formula in §3 makes their Q-dot products positive. Select its physically longest side of Euclidean length L and put its endpoints at (0,0),(L,0), with third vertex L(ξ,η), η>0, after a Euclidean isometry. Since the base is a longest side, 0≤ξ≤1 and η≤√3/2 (both remaining side lengths are ≤L). Put u=ξ(1−ξ)∈[0,1/4]; the covolume d=L²η. Rotate Q so the base is the high-norm axis. Its triangle is nonobtuse by the assumption, so it has actual exact lattice circumradius. The metric squared side lengths in units L² are 1, ξ²+qη² and (1−ξ)²+qη². The area/circumradius formula gives

    R²/d = (ξ²+qη²)((1−ξ)²+qη²)/(4qη³)
          = [qη+(1−2u)/η+u²/(qη³)]/4.             (4)

For any fixed η the quadratic in u on [0,1/4] is minimized at min(qη²,1/4). If qη²≥1/4, the resulting expression as a function of η is

    g(η)=[qη+1/(2η)+1/(16qη³)]/4.

Its derivative sign equals the sign of (qη²−3/4)(qη²+1/4), so g is decreasing for η≤√3/2 since q≤1. Its minimum is g(√3/2)=(1+3q)²/(24√3 q). If qη²<1/4, the minimum in (4) is 1/(4η)>√q/2=g(1/(2√q)). Because q≥1/3, the latter argument is ≤√3/2, so again g(1/(2√q))≥g(√3/2). Thus in all cases the triangular target is attained only when η=√3/2, which forces the actual longest-side triangle to be Euclidean equilateral. This proves the remaining lower bound.

Combining §§2–4, for each prescribed fundamental area d and aspect q the triangular lattice minimizes the worst covering radius over true rotations, uniquely as a lattice shape. A scale change of the lattice multiplies radius squared and d by the same factor. For physical ellipses divide the metric radius squared by b²; universal open coverage requires the actual worst radius squared strictly below 1. Hence the infimal density is precisely the displayed two-branch formula.

## 5. Finite domains and limitation

For any compact center region D, a triangular lattice at spacing below its threshold hits every actual open ellipse irrespective of translation or rotation. Only those lattice points in D+aB are needed. Averaging over the translation phase bounds their number by floor(density(s) area(D+aB)); taking s→s_* from below gives the floor of the limiting density bound. The infimum is not asserted optimal for finite regions of restricted centers or for non-Bravais patterns. In particular the narrow-domain projection result and elongated honeycomb construction can be much better, and this theorem does not imply strong ε-net optimality.

## 6. Exact physical controls

The reference replay checks actual metric circumcenters, full lattice-basis integer factorization, arbitrary Q-Gauss reductions (including high aspect), and equality orientations for the triangular lattice. A separate arbitrary-basis bank tests both lower-bound cases, uses actual quadratic positive eigenmetrics for each of two real orthogonalization branches via independent trace/determinant reconstruction, verifies their empty circumcircles against genuine lattice points, and verifies the longest-side inequality on nonorthogonalizable triangles. Coordinates are rational or in explicit real quadratic fields; no angular or near-boundary signs are decided by floating-point tolerances. We make no claim about historical novelty.
