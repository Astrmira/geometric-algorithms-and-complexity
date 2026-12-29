# Flat ellipse trace snapping and a common-scale-uniform finite-bit bound for the original affine primal problem

This strengthens the preceding stock-tail theorem: no normalization of the affine constant c is needed when the finite-bit cap is on physical point coordinates. For any fixed |λ|<3 and arbitrary real c, the original zero-margin affine law g(s)=λs+c has, on a stock of rational points whose coordinates have numerator/denominator at most B bits, primal strong-net cost
   O_λ(R[1+ln(1+min(B,R))]),                              (1)
with constant independent of c. In the opposing-axis case |λ|<1 the previous rounded balanced lower for B of order log R remains matching in the worst case (and for each fixed c for sufficiently large R). No assertion about arbitrary precision tight order follows.

The new ingredient is an exact disk realization of any sufficiently flat ellipse trace on a rational stock. This handles scales where both axes may be immense but their aspect or common scale need not be normalized.

## 1. Geometric small-quadratic snapping lemma

Let a finite distinct stock P⊂[−D,D]², D≥1, have minimum pair distance d_*>0. Let Δ_*>0 denote the minimum nonzero magnitude of a determinant det(v−u,p−u) among triples of stock sites, if there is any noncollinear triple; if the stock is collinear, the corresponding exclusion argument below is unnecessary. Let
   ℓ(p)=n⋅p+β,       ||n||=1,
and suppose a real query trace is the sign of ℓ(p)+q(p) for a quadratic perturbation with |q(p)|≤η on the stock. In the actual application the quadratic sublevel is a convex ellipse, so on any line its trace is an interval. Take η sufficiently small that
   2η/d_* ≤ 1/2,
   12D T < Δ_* when applicable,
   T=2η(1+12D/d_*).                                      (2)
Then this exact trace is realizable by a Euclidean disk on P (in either boundary convention by choosing strict disk signs).

Mark stock points with |ℓ(p)|≤η. If there are none, the trace is a halfplane trace. If there is one point p₀, shift the halfplane threshold infinitesimally on the appropriate side of its value ℓ(p₀) to match that point, preserving every other stock sign because their |ℓ| are strictly greater than η. Thus it is again a halfplane trace, which can itself be realized by a sufficiently large disk on a finite stock.

Otherwise choose distinct marked sites u,v, let w=(v−u)/||v−u||, and let L₀ be their full line. Since |ℓ(v)−ℓ(u)|≤2η, |n⋅w|≤2η/d_*. Let n₀ be the unit normal of L₀ with orientation agreeing with n, obtained by projecting n perpendicular to w and normalizing. The first inequality in (2) implies ||n−n₀||≤2|n⋅w|≤4η/d_*. Thus for ℓ₀(p)=n₀⋅(p−u),
   |ℓ(p)−ℓ₀(p)|≤η+4η||p−u||/d_*≤η(1+12D/d_*)=T/2.

Every point with |ℓ(p)|≤T lies on L₀. Indeed u,v themselves lie in this band; if such p were not collinear with them, its determinant with u,v would be bounded by 12DT by resolving coordinates along n and its perpendicular: both normal displacements are at most 2T, both perpendicular displacements at most 2sqrt(2)D<3D. This contradicts (2). If the stock is collinear the conclusion holds automatically.

Therefore for every stock site off L₀, |ℓ(p)|>T and the actual query sign agrees **exactly** with the strict halfplane sign ℓ₀(p)<0. The remaining incidence on L₀ is a contiguous interval (possibly empty or full), since the query here is a convex ellipse. This proves the trace is precisely a strict halfplane of L₀ plus an interval on its boundary line.

To realize it by a disk, use orthonormal coordinates (t,z) along L₀ with z<0 inside the desired halfplane. Choose a chord interval (t₀−r,t₀+r) containing exactly the desired line sites, using endpoints in the gaps, or a gap outside all sites for the empty trace. Take the disk centered at (t₀,−H) with squared radius H²+r². On z=0 its incidence is the chosen strict chord. For each off-line stock point its squared residual is
   2Hz + (t−t₀)² + z² − r².
For sufficiently large finite H the sign is exactly that of z at all these finitely many off-line points. All signs are strict. This gives the claimed exact disk realization. For a pure halfplane trace choose a separating line avoiding the stock and apply the same construction, with no chord constraints. All-empty and all-full traces are harmless.

## 2. Every sufficiently large tip-curvature-radius ellipse is in the snapping regime

Let the major and minor semiaxes be a≥b, in either coordinate order. First assume major horizontal. For a nontrivial ellipse trace (both an inside and outside stock site) write its equation as
   x²/a² + y²/b² + L⋅(x,y)+E <0 (or ≤0),
   L=(-2h/a²,-2v/b²),
where (h,v) is the center. Put the major-tip curvature radius K=b²/a. Assume K≥2sqrt(2)D. Since b≥K, at an excluded stock point the normalized distance to the center is at least one (for a closed ellipse greater than one). The triangle inequality then gives
   sqrt((h/a)²+(v/b)²) ≥ 1−sqrt(2)D/b ≥1/2,
so ||L||≥1/a. Normalize the linear part by ||L||. Its quadratic perturbation is bounded on the stock by
   (x²/a²+y²/b²)/||L|| ≤ (1/a²+1/b²) D² a ≤2D²/K.         (3)
Thus whenever K≥2D²/η with η as in (2), the exact trace is disk-realizable. The same holds with axes interchanged. The trace may originally be open or closed, arbitrarily close to tangency; this proof never assumes a preexisting clearance from its boundary. All-empty/full are trivial disk traces without the gradient estimate.

For B-bit rational stock coordinates take D=2^B≥1, d_*≥2^(−2B), and any nonzero determinant of a stock triple has magnitude≥2^(−8B); the last crude bound follows by clearing the denominators of the two products of coordinate differences. For η=2^(−16(B+1)), (2) and K≥2D²/η imply all required inequalities with ample slack. Consequently all ellipses with major-tip curvature radius at least
   K_hi=2D²/η
have traces contained in the class of ordinary disks on the stock. One linear-size disk strong net therefore hits all their heavy traces simultaneously. The classical disk strong ε-net theorem is also the monograph's one-ratio primal result after choosing circular shapes.

## 3. Uniform logarithmic-scale band for arbitrary affine constant c

The earlier stock-tail result says that for a horizontal major ellipse its whole trace is at most three intervals in the fixed (y,x) order whenever
   4D b²/a+5D²(b/a)² < δ_y²,
and the swapped statement holds for a vertical major ellipse in the (x,y) order. With B-bit stock use δ=2^(−2B) for both distinct-coordinate gaps (one-row/column cases only simplify). Put
   K_lo=δ²/(16D), 
   S=(1/4)ln(20D²/δ²).
If |s|≥S then the squared minor/major ratio e^(−4|s|)≤δ²/(20D²). If also the major-tip radius K≤K_lo, the displayed width bound is at most δ²/2, giving the three-interval trace theorem for the corresponding order. One O(R) equally-spaced net in each of the two coordinate lexicographic orders hits all heavy traces of this type.

For actual affine axes a=e^{c+(1+λ)s}, b=e^{c+(λ−1)s}, the horizontal axis is major when s≥0. In that half-line,
   ln K=ln(b²/a)=c+(λ−3)s.
In the other half-line the vertical axis is major and
   ln K=ln(a²/b)=c+(λ+3)s.
Both slopes are separated from zero for every fixed |λ|<3. The only ellipses not yet serviced by the two lexicographic nets or the common disk net have scales in
   |s|≤S,
   or s≥S with ln K_lo≤c+(λ−3)s≤ln K_hi,
   or s≤−S with ln K_lo≤c+(λ+3)s≤ln K_hi.
These are at most three intervals of total length O_λ(B+1), because S=O(B+1) and ln(K_hi/K_lo)=O(B+1). Crucially their positions can depend on c, but their total length does not. At most O_λ(B+1) unit s-bins therefore need general treatment.

Apply the exact per-bin low-overlap representative count and shared randomized VC repair from the preceding stock-tail theorem to this union of bins. It costs O_λ(R[1+ln(1+min(B,R))]) independently of the bin positions and c: the source affine local counting is uniform after diagonal normalization. Add the three O(R) nets already constructed. This proves (1).

The earlier balanced rounded lower for |λ|<1 took c=0 and O_λ(log R) bits, so it remains a matching worst-case lower when c is allowed to vary. For a fixed c, multiply its source stock by the fixed e^c factor before the dyadic rounding; the bit length changes only by O(|c|), giving the same asymptotic logarithmic-bit lower for sufficiently large R. This does not establish matching finite-bit lower for every instance-dependent c or the same regime for λ>1.

## 4. Independent exact physical controls

The companion checker constructs enormous rational ellipses with horizontal and tilted near-boundary halfplanes on integer stocks, including two-or-more near-line sites, one near site and no near sites. It independently computes the true physical ellipse trace, finds the snapped line/halfplane, explicitly chooses a finite rational squared-radius disk in equal-scale orthogonal coordinates, and verifies its entire strict trace against the original using Fraction arithmetic. All 102 nontrivial traces (29478 site comparisons) match; the near-line counts are 46,8,48 respectively. The exact log-radius window classification is also checked for seven slopes, five common log scales from −10⁶ through +10⁶, and both parameter directions, with 314 exact comparisons. No floating sign calculation is used. The upper proof is the exact stock-dependent snapping and source-backed packing argument above, not a numerical asymptotic claim.
