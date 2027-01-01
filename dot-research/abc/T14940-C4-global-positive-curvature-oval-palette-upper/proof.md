# Global 1/8 upper for ordinary ellipse metric palettes on smooth positively curved ovals

**Theorem.** Let Γ be a fixed C⁴ regular strictly convex closed plane curve with everywhere nonzero Euclidean curvature. For every n-site distinct stock on Γ, let E(P) be the smallest number of common SPD metrics whose ordinary ellipses, with independent centers/radii, can strictly support every unordered site pair with all other stock sites outside. Then
[
E(P)≤n²/8+O_Γ(n^{3/2})
]
uniformly over all stocks. In particular limsup max E(P)/n²≤1/8. Here the constant depends on Γ, and there is no uniform over-curve regularity assumption.

For a real-analytic such Γ, our already-proved microscopic universal coefficient and finite genericification give
C ≤ liminf max E(P)/n² ≤ limsup max E(P)/n² ≤ 1/8,
with the conic/microscopic coefficient 11/162≤C≤3/25. The stronger global oval universality assertion (exact common coefficient C) is still open; no rate or limit existence is claimed for the left inequality.

The new upper is not just a fixed-stock Taylor argument. It covers arbitrary hierarchies of site gaps on Γ, including coalescing pairs and near-identical local parameters. The mechanism is a uniformly local one-dimensional family of **rank-one metric strict pair supports**, converted to actual SPD palettes, and a saturated two-arc/one-arc monotone window grid. This avoids a uniform fixed generic jet hypothesis.

## 1. Preliminaries: singular strict support, guard tests, and virtual neighbors

In affine plane coordinates (x,y), a rank-one quadratic form Q with nonzero projection direction can have an affine correction F(x,y)=x_vecᵀQ x_vec+linear+constant that vanishes at a pair and is strictly positive at every other site. This is sufficient for the actual problem: add a small εI to Q and subtract an affine correction that matches its additional values at the two distinct selected points (e.g. linear interpolation along their chord). The zeros remain exact and all finitely many strict outside margins remain positive for sufficiently small ε>0. The resulting form is SPD and has a genuine ellipse zero set, since its value at the midpoint of its two zeros is negative by strict convexity of the quadratic. For any finite family of pairs served by the same rank-one Q, choose a single ε below all their thresholds, using separate affine corrections per pair. Hence rank-one metric banks with strict supports may be counted as actual SPD banks without increasing their size.

For a selected pair p,q with different x coordinates, write ℓ_y,ℓ_G for affine functions of x interpolating their y and G values, where G=x_vecᵀQ x_vec. The general quadratic restriction vanishing at p,q is
F(x,y)=G(x,y)−ℓ_G(x)+c[y−ℓ_y(x)].
For an outsider off their chord define
R(a)=[G(a)−ℓ_G(x_a)]/[y_a−ℓ_y(x_a)].
All positive-denominator sites require −c<R(a), all negative-denominator sites require −c>R(a). Thus strict support over a finite set is equivalent to every R(positive site)>R(negative site). This is valid for rank-one as well as SPD Q.

An affine-invariant equivalent test on four cyclic convex points A,B,C,D uses the two crossing diagonals A-C and B-D. At their intersection, with fractions t,s respectively, for a projection ξ along the rank-one direction, the difference of their interpolated quadratic heights is
t(1−t)[ξ(C)−ξ(A)]²−s(1−s)[ξ(D)−ξ(B)]².
The first diagonal admits strict supporting affine correction on these four points exactly when its interpolation value is the smaller one. Indeed any supporting affine plane agreeing with the first two endpoints has that interpolation value at the crossing. Positivity at both other endpoints implies the strict ordering; conversely the four-affine-dependence relation, or the preceding ratio test on the two opposite-side outsiders, gives sufficiency. These tests allow precisely the true outsider inequalities needed below.

When using consecutive cores of sites, pad each core at its left and right ends by *virtual guard points* on Γ sitting strictly between its boundary site and the actual neighboring stock site outside the core, chosen arbitrarily close to the core boundary. If two adjacent cores use the same intersite gap, choose their virtual guards on opposite sides of the gap midpoint. Thus padded cores are pairwise disjoint as point sets and in their relative order. They add no actual requests. For an endpoint inside a core its two immediate padded neighbors are either actual consecutive sites or virtual points no farther along the curve than the actual nearest outsider. Guaranteeing positivity at the virtual guards and farther outside their bracketed intervals therefore suffices for all actual outsiders.

## 2. Near one point: exact monotone four-node rank-one threshold with uniform coalescence

Fix p on Γ. By an invertible local affine chart with p at the origin and tangent line y=0, write the curve locally as (t,f(t)), with f(0)=f'(0)=0, f''(0)=2, f'''(0)=0. The cubic can be removed by the shear described in our previous affine curvature theorem; using it here is merely convenient. Nonzero curvature ensures the local graph exists and is strictly convex. Orient t in its increasing boundary direction (reflecting coordinates as needed). Work in a small fixed graph interval W about zero.

For the rank-one form G_b(t)=(f(t)+b t)² and four distinct nodes t_1,...,t_4, form the determinant of columns (1,t,f,G_b), divided by the Vandermonde product ∏_{i<j}(t_j−t_i). Newton divided-difference elimination writes this normalized determinant as
D_b = f[t_1,t_2,t_3] G_b[t_1,t_2,t_3,t_4]
      − f[t_1,t_2,t_3,t_4] G_b[t_1,t_2,t_3].
Brackets denote divided differences of order one less than the node count. The expression extends symmetrically and C¹ in all four nodes and b to all collisions in a neighborhood: the standard integral formula for divided differences of a C⁴ function is the simplex average of its corresponding derivative divided by the order factorial, so derivatives in a node up to order one exist continuously for the order-three differences. Symmetry follows from the original normalized determinant on the dense set of distinct nodes.

At all nodes zero, f[2]=1, f[3]=0; G_b[3]=2b; and G_b[2]=b², so D_b(0,0,0,0)=2b. At b=0 the derivative with respect to each node equals 1, because G_0=f²=t⁴+o(t⁴), hence its order-three divided difference has first derivative 1 with respect to each node there; the other product's factors vanish at the origin. Thus ∂D/∂b=2 there, and the implicit function theorem produces one root b=β(t_1,...,t_4), C¹ and symmetric, with ∂β/∂t_i=−1/2 at zero. On a sufficiently small interval W, this root is unique in a fixed small b interval, D_b strictly increases with b, and the function
Z(t_1,t_2,t_3,t_4)=−2β(t_1,t_2,t_3,t_4)
is strictly increasing in *each* node. These are uniform neighborhoods including arbitrary coalescence of parameters; no minimum gap or aspect ratio is required.

Write z=−2b so the rank-one form is (y−z x/2)². For ordered four nodes a<b_node<c<d, the diagonal request (a,c) has its strict guard inequality positive exactly when the normalized determinant is positive, i.e. z<Z(a,b_node,c,d). For the other diagonal (b_node,d) the orientation is opposite, so z>Z. To verify the determinant sign directly, subtract the chord affine interpolation at a,c from columns f and G in the two other rows. The residual f at b_node is negative and at d positive. The determinant is minus (c−a) times their 2-by-2 determinant, hence a positive multiple of R(d)−R(b_node), as asserted. This argument is unchanged for the rank-one metric.

Now choose selected endpoints P<Q and four guard points near zero with strict parameter order
P^- < P < P^+ < Q^- < Q < Q^+.
Any rank-one parameter z in the open interval
(Z(P^-,P,Q^-,Q), Z(P,P^+,Q,Q^+))                  (2)
supports the pair strictly against these four guard points. Indeed their two outside-vs-inside lower/upper constraints on z are most restrictive at precisely the displayed quadruples, by monotonicity and symmetry of Z in each node; all four inequalities follow. The window is nonempty by strict coordinate increase. This proves exact local four-guard feasibility for all parameters, even if some gaps are unimaginably smaller than others.

## 3. One-arc four-guard feasibility implies true full-stock support

We now shrink the chosen endpoint-and-guard neighborhood U within W so the construction from (2) is positive on every actual outsider of the entire oval, provided no outsider lies between a selected point and either of its designated guards.

Write δ for an upper bound on the absolute six local parameters in U. Then z,b=O(δ), independently of their individual gaps by the C¹ root function. All four ratios in §1, now using the graph f, are ratios of second divided differences G_b/f. The denominator is bounded below because f'' stays positive and the numerator is O(δ²): G_b''=2(f'+b)²+2(f+b t)f''=O(δ²) on the convex hull of those local parameters. Choose c making all strict guards positive; one can choose |c|=O(δ²) because the ratio bounds have that size. The additional affine-in-x coefficient needed to keep both selected endpoints zero has size O(δ³), by the derivative bound on G_b+c f; the constant coefficient is O(δ⁴). These estimates involve no division by a small gap, because they use divided differences or the mean value theorem.

On the **fixed larger** graph interval W, the resulting F(t)=(f(t)+b t)²+c f(t)+linear+constant has fourth derivative strictly positive: at t=0,b=c=0 the derivative is 24, and (after choosing W small enough) it remains uniformly positive for sufficiently small U, by continuity and bounded f''''. Each selected zero is bracketed by two positive guards in a disjoint open subinterval of W. Such a bracket contributes at least two zeros counting multiplicity: a zero with vanishing first derivative counts twice for Rolle's theorem, and a zero with nonzero derivative changes sign locally and has an additional zero before its positive guard on the negative side. Consequently the two disjoint brackets contribute at least four zeros counted this way. A fifth zero anywhere else in W would force some zero of F'''' by repeated Rolle's theorem (including the counted derivative zeros), contradiction. Therefore F is strictly positive at every point of W outside those two open guard brackets. In particular all actual outsider sites in W are positive if the guards were immediate or virtual as in §1.

Finally Γ outside W is a compact set separated from the tangent line y=0: strict convexity means that line contains only p from Γ. In the affine coordinates, the F functions converge uniformly on that compact set to y² as U shrinks to p, using the small-coefficient estimates above. This gives strict positivity on all remaining actual outsider sites as well.

Thus for a fixed sufficiently small endpoint-and-guard neighborhood U of p, formula (2) is a valid true rank-one support window for **any finite full-oval stock**, provided selected endpoints and their immediate or virtual guards lie in U. No hypothesis is imposed on other outsider positions or on any hierarchy of gaps. In particular this is a uniform theorem near the diagonal of Γ×Γ, not a fixed-stock specialization.

## 4. Near two distinct centers: exact monotone weighted crossing threshold

Fix now distinct p,q ∈ Γ, put p=(0,0), q=(1,0) in affine chord coordinates, chosen with positive orientation. Strict convexity makes each endpoint's tangent transverse to the chord and, in the positive boundary orientation, y decreases near p and increases near q. Thus write the two local arcs, with increasing oriented scalar parameters, as
P(a)=(X(a),−a),     Q(b)=(Y(b),b),
X(0)=0,Y(0)=1,
with C² functions X,Y. Choose fixed small disjoint arc neighborhoods W_p,W_q. We first consider a<a', b<b' in smaller such neighborhoods. The cyclic four-site order is P(a),P(a'),Q(b),Q(b'); diagonals
U=Q(b)−P(a),  W=Q(b')−P(a')
cross. Put A=P(a')−P(a), B=Q(b')−Q(b), Δa=a'−a>0, Δb=b'−b>0, and define
Abar=A/Δa, Bbar=B/Δb,
α=−det(U,Abar)>0, β=det(U,Bbar)>0, Δ=det(Abar,Bbar).
The divided differences Abar,Bbar extend C¹ to equal parameters because the local curves are C². At the centers α=β=1. Let L=U_x and L'=W_x; both approach 1. The intersection P(a)+t U=P(a')+s W has fractions
s=Δa α/(Δa α+Δb β),
t=(Δa α+Δa Δb Δ)/(Δa α+Δb β).
This follows by taking determinants of tU−sW=A with U and with W. All are true interior fractions for crossing diagonals.

Their variance-weight ratio has the nonsingular exact form
ρ=√[t(1−t)/(s(1−s))]
 =√[(1+Δb Δ/α)(1−Δa Δ/β)].
In particular it extends C¹ to arbitrary coalescence of either local gap in a sufficiently small rectangular neighborhood, where factors stay positive. Moreover ρ=1+O(Δa+Δb) uniformly, even for one local gap many orders of magnitude smaller than the other.

For the rank-one form (y−zx)², the two diagonal projection differences are a+b−z L and a'+b'−z L'. Their anchors c=(a+b)/L and c'=(a'+b')/L' satisfy c<c', because chord slope is strictly increasing in each parameter within the neighborhood (its first derivatives approach 1). The between-anchor root of the interpolation variance equality is
Z(a,a',b,b')=[ρ(a+b)+(a'+b')]/[ρ L+L'].           (3)
At the four-node origin each partial derivative of this C¹ expression is 1/2: numerator zero, denominator 2, and every node contributes derivative 1 to the numerator. Hence Z is strictly increasing in each oriented node throughout a sufficiently small neighborhood, uniformly including arbitrary small gaps.

There is at most one other equality root in z, obtained with a difference in place of the sums in (3). If its denominator is nonzero, the absolute numerator
|ρ(a+b)−(a'+b')|
is at least (Δa+Δb)/2 for sufficiently small endpoints, since |ρ−1|=O(Δa+Δb). Its denominator |ρ L−L'| is at most a constant times Δa+Δb. Thus any other finite equality root has absolute value bounded below by a positive fixed constant; if the denominator vanishes there is no other finite root. Choose our small metric parameter range around zero below that constant. In this range the variance comparison changes sign only at (3). At c the first diagonal has zero projected difference, wins strictly; at c' the second wins strictly. Consequently the first diagonal is strictly preferred iff z<Z, the second iff z>Z in the near-zero range.

For selected local endpoints with respective immediate or virtual guards a^-<a<a^+, b^-<b<b^+, the cross-diagonal conditions therefore give
z∈(Z(a^-,a,b^-,b), Z(a,a^+,b,b^+)),               (4)
a strictly nonempty interval by the monotonicity. This is the desired exact near-two-arc window; next we check all four outsider bounds, not merely the cross comparisons.

## 5. Same-arc guards and full-stock support in the near-two-arc chart

Use the ratio test of §1 with ℓ_y,ℓ_G interpolating the two selected endpoints. The chord slope m_y is O(δ) and its quadratic-height interpolant slope m_G is O(δ²) for all endpoint/guard parameters in a neighborhood of radius δ and z satisfying (4), hence z=O(δ).

On either local arc regard its x coordinate as a function x(y) of the actual vertical coordinate y. At its selected site y_0, the ratio expression for an adjacent outsider extends to y=y_0 as
R_z(y)=
[∫_0^1 G_z'(y_0+s(y−y_0)) ds − m_G ∫_0^1 x'(y_0+s(y−y_0)) ds] /
[1 − m_y ∫_0^1 x'(y_0+s(y−y_0)) ds],
where G_z(y)=(y−z x(y))². The denominator is positive near the centers, and its derivative stays bounded, with the deviation from 1 bounded by O(δ). The ratio itself is O(δ), and its derivative in y approaches 1 uniformly: the derivative of the first integral in the numerator is ∫_0^1 s G_z''(...) ds→1, and all remaining terms in the quotient derivative are small using bounded x',x'' and m_G,m_y. This gives R'_z(y)>0 uniformly even when the outsider approaches arbitrarily close to the selected site.

On the p-arc, earlier guard has larger y and positive denominator, later guard lower y and negative denominator. On the q-arc, the later guard has larger y and positive denominator, earlier guard lower y and negative denominator. Thus each same-arc positive-side ratio strictly exceeds its same-arc negative-side ratio. The other two needed inequalities are exactly the two crossing comparisons from (4), by the four-site ratio/interpolated-variance equivalence. All four guards are therefore served strictly by one rank-one metric at any z in (4).

Choose c from the nonempty strict ratio interval. By the uniform bound |R_z|=O(δ), choose |c|=O(δ). The affine-in-x coefficient needed for exact zeros is O(δ²) (the selected chord x-span is bounded away from zero), as is the constant. Write F in world coordinates as (y−zx)²+c y+d_1 x+d_0. On each fixed larger arc W_p,W_q, its second derivative in the local vertical parameter y is
2(1−z x')²−2z(y−z x)x''+d_1 x'',
which approaches 2 uniformly as the endpoint/guard neighborhoods shrink. Hence it is strictly positive there. Convexity and strict positivity at the two local guards imply positivity at every point farther on the same side of the selected root within that arc. All actual outsiders there are therefore strictly positive. Outside the two fixed neighborhoods the compact curve has |y| bounded away from zero, since a line intersects a strictly convex boundary in at most these two points. The F functions converge uniformly there to y² as δ→0, proving strict positivity of all remaining outsiders as well.

Thus a fixed product of small arcs at any distinct p,q yields a rank-one window of the form (4) for every full-oval stock whose selected endpoints and immediate/virtual guards lie in those arcs, with strict coordinate monotonicity of its endpoint function. In contrast to a gradient approximation, this is uniform over arbitrary small or extremely asymmetric local gaps.

## 6. Pure monotone-grid packing bound and the global compact-cover argument

We use the following easy generalization of the diagonal-run square packing theorem: if any real array S_ij, 0≤i≤m,0≤j≤n, is strictly increasing along both coordinate directions, then the family of nonempty intervals
W_ij=(S_{i−1,j−1},S_ij),   1≤i≤m,1≤j≤n,
has maximum disjoint packing at most (m+1)(n+1)/4. Indeed group a selected pack into maximal consecutive diagonal runs; their union hulls are contiguous open intervals minus finitely many touching endpoints. Different run hulls cannot overlap in open interior. Associate a length-ℓ run to its integer index square [i−1,i+ℓ−1]×[j−1,j+ℓ−1]. If distinct squares intersect, both pairs of opposed corners are coordinatewise ordered, so the corresponding S-value comparisons force hull overlap, except if one upper corner equals the other's lower corner in both coordinates; then the two runs are consecutive and not distinct. Thus closed index squares are disjoint. Extend each by half a unit on every side (integer coordinates imply their enlarged interiors are disjoint); all fit in the (m+1)×(n+1) index rectangle. Its area is at least Σ(ℓ+1)²≥4Σℓ. This proves the packing bound without any assumption that S separates additively into two index functions. Open real interval transversal equals disjoint packing, so the same number of real parameter hits covers the entire grid family.

For every pair (p,q)∈Γ×Γ we now have a safe product neighborhood of the kind in §3 if p=q or §5 if p≠q. These form an open cover of the compact product Γ×Γ. Fix a Lebesgue number δ>0 with respect to the product arclength metric. A product of two arcs of arclength span less than δ/4 (and their sufficiently close virtual guards) is contained in one of these safe patches. Each patch coordinate increases with the chosen corresponding boundary orientation; within a one-arc patch the two disjoint groups may be ordered cyclically within that chart before applying the theorem.

Partition an arbitrary n-stock in cyclic order into full consecutive cores of size k (and fewer than k residual sites). The sum of the arclength spans of the cores from first to last site is at most the length of Γ. Hence at most O_Γ(1) cores have span ≥δ/8; their entire incident request set has size O_Γ(nk). Buy those requests individual metrics, as well as requests incident to residual sites and within any single core, for a total of O_Γ(nk) metrics. One strict ellipse per arbitrary pair is always possible: choose rank-one projection perpendicular to its chord, whose squared signed normal distance to the chord vanishes at the pair and is strictly positive at every other point on a strictly convex boundary, and perturb to SPD as in §1.

Pad every remaining good core by its two virtual guard points as described in §1, sufficiently near its ends to keep small span. For any two distinct good cores of sizes k,k, their padded product lies in a safe patch. After ordering the two groups in the chart, their true rank-one support windows have exactly the form (S_{i−1,j−1},S_ij) for the array of four-neighbor threshold values from (2) or (4). Each adjacent increase in i or j strictly increases S by the strict node monotonicity. Every one of the k² requests is covered by the window theorem for the **original complete stock**, not just the two padded core subfamilies. The virtual padding is essential here: every endpoint is an interior site of its padded group and the guards never skip closer actual outside sites. In a one-arc chart the two guarded brackets are disjoint, even for neighboring core groups, due the separated virtual endpoints. Thus their interval hitting count is at most (k+1)²/4 by the monotone-grid lemma. Convert its parameter hits to actual common SPD forms as in §1.

There are at most n/k full good cores. Summing all cross-core palette counts and discarded costs gives
E(P) ≤ (n²/8)(1+1/k)² + O_Γ(n k).
All constants are uniform over the stock since the compact-cover neighborhoods were fixed for Γ, and the local lemmas had no gap-ratio assumptions. Take k=floor(√n) (at least 1) to obtain
E(P)≤ n²/8 + O_Γ(n^{3/2}).
This proves the theorem. The analytic lower by microscopic construction follows from the preceding exact local classification and genericification equality C_gen=C: every fixed generic extremal model stock can be realized at sufficiently small scale inside any one local arc, giving the stated C lower. This does not require a uniform scale as k or n grows.

## 7. Independent physical exact controls on a nonconic analytic oval

Use the true closed real-analytic radial oval r(θ)=1+(1/100) cos(3θ). Its curvature numerator r²+2(r')²−r r'' is strictly positive: r²≥(0.99)² and |r r''|≤1.01·0.09, giving a uniform positive margin. Stereographic rational circle coordinates x=(1−t²)/(1+t²), y=2t/(1+t²), scaled by 1+(4x³−3x)/100, give rational sites on this nonconic oval.

The independent checker builds three one-arc and three two-arc full stocks, including far outsiders and, in the last two cases, very uneven local gap ratios and additional closer outsiders beyond the padded neighbors. For every one of the 228 exact crossing rank-one boundary roots, it constructs the actual quadratic variance-difference polynomial from the two diagonal intersection fractions, checks the near-root derivative sign and isolates the root by 180 exact rational bisections. It verifies all neighboring grid root orders and all distinct root brackets in these literal examples. It then chooses exact rational common rank-one parameters by earliest upper-endpoint hitting, verifies every covered pair against every full-stock outsider, and converts each whole hit-family into one common SPD metric by actual positive identity perturbation and exact strict guard tests. Across six stocks the total is 160 actual requests covered by 35 metric hits, with 3,145 actual rank-one outsider tests and the same 3,145 SPD outsider tests. The two last cases have local gap ratios exceeding 10^20; no floating calculation or minimum gap assumption is used.

The checker tests finite examples; the uniform proof is §§1–6. This theorem is for strict pair support with arbitrary common SPD palette, not all higher-cardinality range traces. The exact C global bound, stronger than this 1/8 upper, remains unresolved. No external-priority claim is made.
