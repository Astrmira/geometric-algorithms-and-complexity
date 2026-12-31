# Exact second-order thin-ellipse asymptotics for an arbitrary fixed periodic stock

Let P be any fixed planar periodic stock with finitely many distinct motif residues, true maximal empty-strip width G>0 and period lattice area A. Define
 R_K(P)² = max_{c, u unit} min_{p∈P} [(n·(p−c))²+(u·(p−c))²/K²],
with n perpendicular to u. This is the exact squared minor radius necessary for all translations and rotations at aspect K. The preceding sign-directed Dirichlet theorem gives R_K(P)²=G²/4+O_P(K^−2), with a positive lower correction. Here we give its exact second-order coefficient using actual geometry, for every fixed periodic stock.

**Theorem.** For each primitive unoriented period direction producing a strip gap of width exactly G, examine every such maximal strip. Put l=length of its primitive period, and let P₊,P₋ be the two boundary rows' nonempty finite sets of tangent phases modulo l. In each of these two phase circles, list its consecutive circular gaps I₊,I₋ (including the wrap gap, and a single whole-circle gap if just one phase). Write g₊,g₋ for their physical lengths, m₊,m₋ for their midpoints modulo l, and dist_l for shortest circular distance. Define
 Λ(P)=max over all the above strip gaps and phase-gap pairs
           [(g₊²+g₋²)/8 − dist_l(m₊,m₋)²/4].          (1)
The maximum is finite, strictly positive, and
                     R_K(P)² = G²/4 + Λ(P)/K² + o_P(K^−2).       (2)
Only actual neighboring boundary rows are used. Under scale normalization, the corresponding normalized density rate for this one stock is
       (m/A) R_K(P)² = c(P) + mΛ(P)/(A K²) + o_P(K^−2).
The formula does not exchange asymptotics with optimization over motif positions or lattice shapes.

## 1. Localization near actual maximum-strip midlines

There are finitely many primitive period directions that can have strip gap G: in direction of period length l, its full row spacing is A/l, so any such direction has l≤A/G. A direction without a period has dense normal projections and no positive strip. For each direction there are finitely many maximal gaps modulo the period normal spacing. Together with tangent phase along their midlines, these are the critical pairs of center and angle (center modulo the period lattice).

For any K the displayed maximum defining R_K is attained because angle and center modulo the periods form a compact set, and for fixed K Euclidean coercivity makes only finitely many supplied sites relevant on it. Moreover R_K²≥G²/4 from any maximal strip centerline. Take any sequence K→∞ and actual maximizing centers/angles. Along a subsequence they tend to a limit center/angle after lifting centers continuously from the compact torus. That limit must be a critical pair: otherwise some actual supplied site has strictly smaller absolute normal projection than G/2 (dense projected directions, or any center not on the midline of a largest row gap), and by continuity its true ellipse power stays strictly below G²/4 eventually. This contradicts maximality. Choose local coordinates around the limiting critical gap, with tangent u₀, normal n₀, centerline y=0, two boundary rows y=±G/2, and tangent phase x modulo l. The actual center is (x,δ), and the actual tangent is u_θ=(cosθ,sinθ) in these coordinates. Then δ,θ→0.

We need a stronger rate than mere localization. At such a nearby center, select the nearer of its two boundary rows, whose vertical distance is d₀=G/2−|δ|. Along it there is an actual supplied site with tangent separation t in [l,2l] or [−2l,−l], whichever sign makes −t sinθ cancel rather than reinforce the signed vertical term in the desired normal projection. The period length gives a site in either closed interval even with only one phase. For sufficiently small θ and δ (uniformly near this fixed gap), no sign reversal occurs: d₀ cosθ≥G/4 and 2l|sinθ|<G/4. Its desired normal magnitude is therefore at most
                    G/2 − |δ| − l|sinθ|.
Its total displacement is uniformly bounded by a fixed D₀. For s=|δ|+l|sinθ| small enough, its true power is at most
          (G/2−s)² + D₀²/K² ≤ G²/4 − (G/2)s + D₀²/K².
Since the actual max is at least G²/4, any maximizing sequence in this neighborhood satisfies
                       |δ| + l|sinθ| = O_P(K^−2).
Hence both δ and θ are O_P(K^−2); the tangent phase x remains in a fixed compact circle. This estimate exploits true opposite-sign row sites rather than a crude angle sampling argument.

## 2. The actual second-order local functional

Fix a critical strip gap and use the coordinates above. Write a=K² δ, b=K² θ. For a boundary point at (p,σ G/2) with σ=±1, put t=p−x. Its exact desired normal and tangent components are
 N=cosθ(σ G/2−δ)−sinθ t,
 T=cosθ t+sinθ(σ G/2−δ).
For bounded a,b,t, Taylor expansion gives uniformly
    K² (N²+T²/K²−G²/4) = t²−σ G(a+b t)+o(1).          (3)

We justify that taking the minimum over actual sites preserves this expansion. For bounded scaled parameters a,b and x in one phase period, there is a boundary site with bounded t, hence an actual candidate power ≤G²/4+C/K². Every site able to beat that candidate has Euclidean displacement O(K), by the coercive quadratic form. Other than the two boundary rows, every supplied site has original absolute normal coordinate at least G/2+γ for some positive γ fixed by this particular periodic gap (finitely many residue rows, evenly repeated). Since |θ|=O(K^−2), even at displacement O(K) the rotation-induced change in its actual normal projection is O(1/K), excluding all these other rows for large K.

For a boundary site with possibly unbounded t, use the elementary inequality (u+v)²≥u²+2uv on its normal component, with u=σ G/2 and v=σ G(cosθ−1)/2−δ cosθ−t sinθ. It yields
                   K²(N²−G²/4) ≥ −C₁(1+|t|)
for uniformly bounded a,b. Also T²≥t²/4−C₂ for all sufficiently large K, from cosθ close to one and the bounded vertical coefficient. Thus such a site beating the candidate must have t²/4−C₁|t|−C₃ bounded above, forcing t=O(1) uniformly. Only finitely many actual sites are now relevant as x varies on its compact phase interval. The uniform expansion (3) legitimately passes through the minimum. In particular it applies to every finite a,b,x chosen as a test sequence and to the bounded scaled parameters of the maximizing subsequences of Section 1.

The resulting limit functional is
  M(x,a,b)=min { min_{p∈P₊+lZ} [(p−x)²−G b(p−x)−G a],
                 min_{p∈P₋+lZ} [(p−x)²+G b(p−x)+G a] }.
For fixed x,b, the maximum over a occurs at equality of the two bracketed minima, since their dependence on a has opposite nonzero slopes. Completing squares with y=Gb/2 yields
   max_a M(x,a,b)
        = 1/2 [d_l(x+y,P₊)² + d_l(x−y,P₋)²] − y²,     (4)
where d_l is physical Euclidean distance to the periodic phase set on the line (equivalently circular distance). Taking the supremum over x mod l and real y gives a finite maximum; distances are at most l/2 and the negative y² controls infinity. The maximum is strictly positive: set y=0 and choose x outside both finite phase sets.

## 3. Finite exact optimization of this limit

Let x₊=x+y, x₋=x−y. The right side of (4) equals
  1/2 [d_l(x₊,P₊)²+d_l(x₋,P₋)²] − (x₊−x₋)²/4.
On any product of two nearest-phase Voronoi intervals, with nearest fixed actual periodic phases p₊,p₋, this expression is
  1/2[(x₊−p₊)²+(x₋−p₋)²]−(x₊−x₋)²/4
  = (x₊+x₋)²/4 − p₊x₊−p₋x₋+(p₊²+p₋²)/2.
Its Hessian is positive semidefinite of rank one. All these Voronoi intervals are closed, bounded intervals (use periodic lifts, also for a single phase), and their endpoints are the midpoints of consecutive phase gaps. Therefore its maximum on each product rectangle is attained at some corner. At such a corner the two nearest-phase distances are exactly g₊/2 and g₋/2. For a given pair of midpoint phases modulo l, replaying their independent period shifts allows the smallest absolute difference |x₊−x₋| to equal dist_l(m₊,m₋), so the maximal corner value for this pair is precisely the expression in (1). Thus (1) is the exact fixed-gap second-order maximum, and is attained for finite choices of x,a,b.

Apply Section 2 to each such actual choice, with center δ=a/K² and angle θ=b/K², to obtain the lower limit of the global rescaled correction at least Λ(P). Conversely any subsequence realizing the upper limit of K²(R_K²−G²/4) is bounded by the earlier quadratic theorem; Section 1 localizes a further subsequence to a critical gap with bounded a,b and convergent phase x (using further subsequences). Section 2 then bounds its actual limiting power by that gap's maximum (1), hence by Λ(P). This proves (2), including existence of the limit. All statements are for a fixed actual stock. Near-optimizing stocks varying with K could have changing critical gaps or vanishing gaps to other rows, which would require a separate uniform analysis before optimizing the exact coefficient.

## 4. Exact examples and physical replay

For a stock whose two boundary rows each have only a single phase, the expression reduces to (l²−d²)/4, where d is the shortest circular distance between their phases (the midpoints have the same offset). The unit square Bravais lattice has G=1 and maximal gaps in its axes, l=1 and d=0. Therefore Λ=1/4.

For the earlier exact two-motif thin extremizer, use v=(1,0), w=(0,4/3), physical motif 0 and (1/3,2/3). Its maximal strip width is G=2/3, attained in the four primitive unoriented directions v,w,v+w,v−w. Every such maximal strip has single phases on both boundaries. Respectively their lengths l are 1,4/3,5/3,5/3; the corresponding shortest differences of phase positions d are 1/3,2/3,1/3,1/3. Thus the coefficients are 2/9,1/3,2/3,2/3. We obtain
           R_K²=1/9+(2/3)K^−2+o(K^−2),
           (2/A)R_K²=1/6+K^−2+o(K^−2).
This is the true fixed stock, not yet the second coefficient after optimizing over all two-motif stocks at finite K.

The same exact corner analysis gives Λ=1/2 for the global-optimal triangular three-motif stock, so its fixed-stock normalized density rate is c₃+sqrt3 K^(−2)+o(K^−2). The earlier rectangular four-motif stock has Λ=91/64 (its fixed-stock rate is 3/32+(91/24)K^(−2)+o(K^−2)); neither second-order statement claims optimization over varying motifs.

The independent replay obtains the complete maximal strip list from actual motif projections, reconstructs their genuine boundary-row phase circles, calculates every corner coefficient exactly, and for selected scales K constructs actual centers with δ=a/K² and actual rational half-angle tan(θ/2)=b/(2K²). In the rational and quadratic-field controls all original powers are exact. It computes the minimum over every physical site in the periodic stock: along each row the quadratic expression in the integer period shift is minimized by the nearest integer to its real minimum, and entire farther rows are excluded by the exact continuous minimum over their tangent coordinates. This verifies that the asymptotic worst-gap choices are not fictitious phase certificates. The full upper and lower limit proof is analytic, not inferred from these finite controls.
