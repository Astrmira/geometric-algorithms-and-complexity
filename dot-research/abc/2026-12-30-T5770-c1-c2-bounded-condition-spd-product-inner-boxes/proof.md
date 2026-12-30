# C1/C2/C4. Bounded-condition arbitrary quadratic balls on porous Cartesian laws: gap-endpoint recursion and local margin reserves

## Main theorem

Fix dimension d, and compactly supported real-line probability marginals ν_i doubling on their respective supports S_i (arbitrary gaps and atoms are allowed). Put ν=∏ν_i and S=∏S_i. For a real symmetric positive definite Q of condition number at most κ, consider an arbitrary actual open ellipsoid
       E={x:(x-c)^T Q(x-c)<H},  H>0.
Its center, size, principal directions and axis ratios subject only to κ are free. There is a constant C=C(d,κ,D_1,...,D_d) such that whenever ν(E)>0, there is a closed **actual** axis-parallel box I strictly inside E with
       ν(I) ≥ ν(E)/C.                                      (A)

This is uniform over all support gaps, coordinate precision, absolute aspect or diameter of the support, arbitrary tiny clearances, and the number of sites or support components. The dependence on κ can be bounded by a fixed power of 1+κ, for fixed d and doubling constants. Metric coordinates may be changed separately for each component of a fixed finite mixture by pulling the query back into its product coordinates.

The consequence is stronger than the preceding orthant/capped-digital packet: its conclusions about the ideal O(R) strong net, the **actual iid O(R) on every polynomial threshold window** with simultaneous polynomial offsets and erasures, and the logarithmic-threshold low-overlap bound O(R(1+lnR)^{d−1}) now apply to every **bounded-condition ellipsoid** on these product laws, with κ-dependent constants. In particular any fixed invertible affine image of such a product law, even an extremely skew Cantor product, has the same actual and ideal upper bounds for ordinary free Euclidean ball queries. The density-comparable, fixed finite mixture, and countable-mixture sublog variants of that packet also transfer with their stated quantifiers.

For fixed d, the VC dimension for arbitrary ellipsoids is bounded by the dimension of the lift to all degree ≤2 monomials, so replacing balls with bounded-condition ellipsoids does not affect the relative concentration, occupancy union bounds, or the sample-selection proof. The physical inner boxes are in the latent product coordinates before any fixed affine map; their images lie entirely inside the actual query.

There is a real obstruction to making the inner-box constant independent of κ: even uniformly doubling, atomless marginal pairs can give optimal ratio ν(I)/ν(E)=O(κ^{-1/2}). The construction in section 5 also shows growing exact empty-ball contact arity when κ grows. Conversely exact nearest support contact arity for fixed κ is bounded independently of precision (section 4).

These results do not solve the full unrestricted C1/C2/C3 questions. The product assumption is essential to the present proof. Allowing arbitrary variable condition without quantitative loss is not justified by it.

## 1. A stronger recursive assertion with **patch-specific** margin bounds

Normalize each positive form by its smallest eigenvalue (and scale H accordingly), so that I_d≤Q≤κ I_d as quadratic forms. Put
       g(x)=(x-c)^T Q(x-c),        E={g<H}.
If E∩S is empty there is nothing to cover. Otherwise choose a minimum point p∈S and put
       M=H−min_S g>0.
Compactness ensures p exists. Here H is the actual squared radius in the normalized metric, and M may be arbitrarily small.

We prove by dimension that there is a collection of at most J_d(κ) pairs of closed axis boxes (O_j,I_j) and numbers 0<t_j≤H with:

* For every real support hit x∈S∩E there is at least one pair j such that x∈O_j and its actual squared surplus H−g(x)≤t_j.
* For every real point z∈I_j (not merely support points),
       H−g(z)≥η_d t_j,    η_d=2^{-d}.
* ν(I_j)≥b_d ν(O_j), with b_d>0 depending only on dimension, κ and the marginal doubling constants.

It is not necessary that every support point in an outer box be a hit; only the actual-cover and associated depth upper bound above are needed. Nor is it claimed that the inner boxes all reserve a fixed fraction of the **global** maximum depth M. A patch can have a much smaller t_j. This distinction is crucial for unequal gaps and different face clearances.

Once the stronger statement is proved, ν(E)≤Σ_jν(O_j); some j has ν(O_j)≥ν(E)/J_d, and its I_j satisfies (A) with strict positive surplus. No logarithmic sum over the possible margin scales is incurred.

For d=0 the product consists of its single empty-coordinate tuple, of measure 1. A nonempty query has surplus H, and take O=I to be this point, t=H, J₀=b₀=η₀=1.

For exact algebraic convenience choose any dyadic (power-of-two) positive R with
       H≤R²<4H.
All actual support hits then satisfy ||x−c||≤R. This R is a local Euclidean scale proxy, not the inverse mass R=N/k used in the net discussion.

Set constants
       a=1/(4d),  c₀=a²/(4κ).
They are independent of the support, center and clearance.

## 2. Deep margin or a large gap endpoint in an actual descending coordinate

### Deep case

If M≥c₀H, take one outer box centered at the minimizing support point p with each coordinate radius 2R. It contains every actual support hit. Take an inner box centered there with each coordinate radius αR, α=c₀/(64κd). Give the pair t=M.

For z=p+u in the inner box, u^T Q u≤κd α²R² and by Cauchy–Schwarz in the Q inner product,
       g(z)−g(p)≤2R√(κd)αR+κdα²R²
                ≤(c₀/32+c₀²/(4096κd)) R²
                < c₀H/2 ≤ M/2.
Thus I reserves at least M/2≥η_d M throughout the real box. All hit depths are ≤M. The two centered intervals in every coordinate have fixed radius ratio 2/α. Since their center is a genuine support point p_i, iterated marginal doubling compares inner and outer masses. This proves the recursive assertion for this case with a single pair.

### Shallow case: isolate a coordinate gap

Assume M<c₀H. For any actual hit x in S, we have g(x)≥H−M>(1−c₀)H. Its vector v=Q(x−c) satisfies ||v||²≥g(x), because Q²≥Q. Hence at least one coordinate i satisfies
       |v_i|≥a R.
Indeed √((1−c₀)H)>R/3 and a=1/(4d) is smaller than 1/(3√d).

Choose the coordinate descent sign σ opposite to v_i. For a move x+σ t e_i, t≥0, the exact quadratic change is
       g(x)−g(x+σ t e_i)=2|v_i|t−Q_ii t².
For all 0≤t≤L₀:=aR/κ this is at least a R t. As x lies within global maximum depth M of the minimum, there can be **no** feasible coordinate replacement by a point of S_i at distance
       W:=M/(aR) < t ≤ L₀
in this descent direction. Such a replacement would be a genuine point of the Cartesian product S and would beat its global minimum. This is the only exclusion argument; it does not use a smooth convex hull or pretend the support fills its gaps. By the shallow condition W<L₀/4.

Choose p_i to be the furthest real support point in the descent direction at distance at most W from x_i. It exists by compactness, including x_i itself. There are no support points on its subsequent descent interval of lengths 0<t≤L₀−W: while the combined distance from x_i is ≤W, maximality of p_i excludes them; for larger combined distance at most L₀ the already proved forbidden interval excludes them. Thus p_i is the endpoint of a **true support gap** of length at least
       L₀−W>3aR/(4κ).
It lies in [c_i−2R,c_i+2R] since its distance from x_i is at most W<R. For one fixed coordinate and descent sign, different such endpoints in this bounded interval must be separated by more than L₀−W. There are at most 1+ceil(8κ/a) of them. Over all coordinates and signs the number of candidate faces x_i=p_i is at most
       A_d(κ)=2d(1+ceil(8κ/a)).
In particular this number is independent of how tiny M is or how many microscopic support gaps there are.

Replace the chosen hit by its true product point y=(p_i,x_{−i}), in that face. The descent move length t=|p_i−x_i|≤W≤L₀ decreases g by at least aRt. It follows that y is a genuine strict hit and, writing m_p(x_{−i})=H−g(p_i,x_{−i}),
       |x_i−p_i|≤m_p(x_{−i})/(aR),   H−g(x)≤m_p(x_{−i}).    (1)

We may assign each original hit to any one of its finitely many chosen candidate faces (if more than one choice exists), without making any measurability assumption about this assignment. The final finite covering property is pointwise and does not need a measurable partition.

## 3. Recurse in one dimension less and recover the actual box

Fix a candidate face used by at least one hit. Restrict g to x_i=p_i. Complete its square in the other d−1 coordinates:
       g(p_i,y)=g₀+(y-c')^T Q' (y-c'),   Q'=Q_{−i,−i}.
The principal submatrix still has eigenvalues in [1,κ], by the Rayleigh quotient extension with a zero i coordinate. The constant g₀ is the unconstrained minimum of a nonnegative quadratic on that full real face, hence g₀≥0. There is an actual strict hit on the face, so H'=H−g₀>0. Its surplus is exactly H'−(y-c')^TQ'(y-c')=m_p(y).

Apply the recursive assertion to the product of the other d−1 marginals, the restricted positive form and threshold H'. It supplies at most J_{d-1}(κ) pairs (O'_j,I'_j) with depths t_j≤H'≤H and margin reserve η_{d-1}t_j. For each pair construct in the original coordinates:
       O_j=O'_j × [p_i−t_j/(aR),p_i+t_j/(aR)],
       I_j=I'_j × [p_i−β t_j/R,p_i+β t_j/R],
       β=η_{d-1}/(8κ),
where insertion is in coordinate i. The depths are the child depths t_j themselves, not the original global M or a fixed multiple of H.

Every original support hit assigned to this face has y_rest in the cover of the child recursion. Choose a child pair for which it is in O'_j and its face margin m_p(y_rest)≤t_j. Equation (1) then gives its membership in O_j and original hit surplus ≤t_j, as required.

Take now any real y_rest∈I'_j. By the child margin assertion, g(p_i,y_rest)≤H−η_{d-1}t_j. For z formed by changing its i coordinate from p_i by u with |u|≤βt_j/R, write v_i=(Q((p_i,y_rest)−c))_i. Q-inner-product Cauchy–Schwarz gives
       |v_i| ≤ √Q_ii √g(p_i,y_rest) ≤ √κ R.
Therefore the increase in g is bounded by
       2√κ R (βt_j/R)+κ (βt_j/R)²
          ≤ (2√κ β+κβ²)t_j
          ≤ (η_{d-1}/4+η_{d-1}²/64)t_j
          ≤ (η_{d-1}/2)t_j.
Here t_j≤H≤R². Thus every real point of I_j retains at least η_d t_j margin, and the closed inner box is strictly in the full original ellipsoid. This check uses the child-specific margin reserve, so even widely unequal cross-section margins are handled with the same constants.

The new coordinate's centered outer/inner radius ratio is 1/(aβ), constant once d and κ are fixed. The center p_i is a genuine support point (not the continuous projection into a gap). Therefore marginal doubling compares its masses; multiply with the child mass comparison. This establishes the third recursive property uniformly for every generated pair. There are at most A_d(κ) faces, each contributing at most J_{d-1}(κ) pairs. Combining with the deep case gives, for example,
       J_d(κ)≤A_d(κ) J_{d-1}(κ).
This proves the assertion by finite induction. No iterative process can revisit a coordinate: each face restriction literally removes one independent product coordinate and the dimension falls by one.

The quantitative condition dependence is polynomial. The number of pairs is ≤C_d κ^d for κ≥1. The deep comparison ratio 2/α is O_d(κ²), the shallow comparison ratio 1/(aβ) is O_d(κ), and the recursion has at most d levels. Iterating the fixed marginal doubling constants over O_d(1+ln κ) doublings per coordinate gives a lower mass ratio b_d≥C_{d,D}^{−1} κ^{-C'_{d,D}}. Including J_d yields the claimed polynomial lower bound on the mass constant in (A). The actual exponent here is not asserted sharp.

### Uniform statistical corollaries

Apply the companion product-law capped digital theorem to (A), replacing the inner mass constant by this C^{-1}. For a fixed κ, the same countable union of concentration and occupancy events treats **all** Q of cond≤κ and all ellipsoid positions at once, by the finite-dimensional quadratic lift VC bound. No discretization of Q is used. For actual free balls on an affine product A S, pull back by A; Q=A^T A has fixed finite condition (translations are harmless). Finite mixtures of different fixed invertible affine maps are handled in their corresponding component coordinates just as in that companion proof. An arbitrary countable mixture of such fixed affine product components is sublog on polynomial windows, with no common κ required across all components, because the finite-component constants are used before the tail mass tends to zero.

For precision-free low-overlap incidence packing, the same elementary latent box count uses constants depending on κ, and thus obtains the stated O(R(1+lnR)^{d−1}) at logarithmic thresholds. If κ is allowed to depend on N, the displayed polynomial bound describes the deterioration of the needed true mass threshold, overlap fraction and constants; it does not imply a uniform constant for arbitrary degenerating metrics.

## 4. Corollary for exact empty-ellipsoid contact arity

Let S_i be any nonempty compact sets in R; no measures or doubling are needed in this section. The number of points of S=∏S_i realizing the exact minimum of g is bounded by a constant F_d(κ) uniformly in c, the gaps and precision. If the minimum is zero it is attained only at c. Otherwise use the positive minimum as squared threshold H and set M=0, with the same R and a as above. Every minimizer has a coordinate |v_i|≥aR. All positive descents of length at most L₀=aR/κ are impossible, since they decrease g strictly. Thus each minimizer already has a coordinate at an actual gap endpoint of length ≥L₀ in a coordinate interval of length 2R. There are at most A_d(κ) choices of this coordinate, direction and endpoint as before. Fix one face with contact points; its positive form restriction by completing the square has the same bounded condition by its principal submatrix. The contact points in this face are exactly its product minimum points, since a global minimum is attained there. Induction with F₀=1 gives F_d≤A_d F_{d−1}.

Thus an actual empty Euclidean sphere on a fixed invertible affine image of an entire Cartesian stock (or compact product support) can have only O_{d,κ}(1) exact contact labels, independent of the number of support points. If its radius is below the min distance there are zero contacts; if equal, use the theorem. This is distinct from general free rich-contact facets or approximate contacts, and is not a global C6 obstruction outside such product architectures.

## 5. Necessity of condition dependence: actual atomless boxes and sharp-order lower witness for this method

For simplicity take dimension two. Put ε=2^{-e}, e≥8, and
       A(x,y)=(x−y, ε(x+y)),
       g(x,y)=(x−y)²+ε²(x+y)².
The two eigenvalues of Q=A^T A are 2 and 2ε², so κ=ε^{-2}.

Choose m=1+1/(64ε) rational parameters t_i=1/4+16ε i, i=0,...,m−1, in [1/4,1/2]. Their rational unit-circle coordinates are
       u_i=(1−t_i²)/(1+t_i²),  v_i=2t_i/(1+t_i²).
Define
       x_i=(v_i/ε+u_i)/2,  y_i=(v_i/ε−u_i)/2.
Each diagonal (x_i,y_i) is an exact contact of the true unit ball in the physical A-image, since A(x_i,y_i)=(u_i,v_i) on the unit circle. For all i≠j,
       x_i−y_j=(v_i−v_j)/(2ε)+(u_i+u_j)/2.
On the specified parameter interval v'(t)≥0.96, so distinct v-values differ by at least 15ε for successive parameters, while each u lies in [-1,1]. Hence |x_i−y_j|>2, and every off-diagonal Cartesian label lies strictly outside the actual unit sphere. This realizes m=Ω(√κ) actual empty-ball contacts on a product stock of m² labels. The exact contact upper bound from section 4 therefore cannot be made independent of κ. It does not establish a matching upper exponent.

We can also make the marginals **atomless uniformly doubling** and prove a lower bound on the best possible inner-box mass ratio. Replace every x_i and y_i by an interval of the same small halfwidth q=2^{-12}, with uniform weight 1/m on each interval of its marginal. The two one-dimensional center lists are increasing with spacings between absolute constants (in fact between 6 and 21). This follows from the same derivative bounds on v and the bounded derivative of u; the exact replay verifies the rational finite spacings. Their marginal doubling constants are therefore bounded by a universal constant, independent of ε and m: at very small radius one intersects only the home interval and its uniform density gives the comparison; at larger scales the number of intervals within radius r is bounded below by a fixed multiple of min(m,1+r/21), once r≥2q, and the count within 2r is bounded above by min(m,1+4r/6+O(1)). At the intermediate r∈[q,2q] the home interval itself has at least a fixed fraction of its mass and comparison remains bounded. This proves uniform doubling also at support endpoints.

Take squared radius 9/8 in the physical A-image. Every full diagonal Cartesian rectangle is a strict hit: the linear-image perturbation from the unit contact has norm at most √((2q)²+(2εq)²)<1/512, too small to escape this larger ball. Every full off-diagonal rectangle strictly misses, because |x−y| remains >2−2q, already exceeding the radius. The true query mass on the atomless product law is exactly m/m²=1/m.

Any closed physical axis box in the **original product coordinates** that is wholly inside this ellipsoid can meet the support in at most one diagonal rectangle. If it met two, using one x coordinate from a hit of the first and one y coordinate from a hit of the second gives a real mixed support point in the same axis box, because the whole Cartesian combination is in that box. But this point misses the ellipsoid, a contradiction. Therefore its measure is at most 1/m², and the ratio to query mass at most 1/m=O(κ^{-1/2}). This is an actual continuous product-law obstruction, not an abstract low-rank score table or a comparison only between point contacts. It concerns the inner-axis-box method, **not** a lower bound on the strong net for balls in this planar image (which has independent planar linear bounds). Additional constant-coordinate or separated tiny-interval factors embed these examples in higher dimension, but no unrestricted rich-contact or full-log claim follows from them.

## 6. Independent exact recursive and contact controls

The accompanying check uses rational fractions and positive matrices of the form scaled A^T A, with known λ_min≥1 and λ_max bounded by the product of squared Frobenius norms of A and A^{-1}. It tests true affine-image Euclidean spheres, not arbitrary unconstrained halfspace rows.

The 56 root queries include identity, nonparallel integer shear, extremely ill-conditioned rational shear with ε=2^-40, products with gaps, exterior centers, and margins as small as 2^-247 in normalized coordinates. There is a separate family with two different near-symmetric coordinates and distinct tiny face clearances, ensuring actual *unequal* local t_j values. Exact results:

* 158 recursive calls, of which 87 are shallow gap/face branches, 43 deep branches, and 28 zero-dimensional faces.
* 12,591 actual support powers within recursive calls; 588 genuine gap-endpoint checks, 112 true descent inequalities, 112 completed-square face controls, 112 local centered marginal doubling comparisons, and 4 gap-spacing checks.
* 776 whole real-box corner margin checks (convexity certifies the entire box), 256 actual hit-to-patch margin coverage checks, and 155 outer/inner product mass controls. There are 9 calls whose outer/inner pairs carry distinct actual margin t_j values; this exercises the key local-depth rather than global-depth recursion.
* Independent at roots: 11,657 actual transformed Euclidean sphere powers, 172 strict-hit margin cover checks, and 532 true sphere inner-box corner comparisons.
* Four exact rational contact banks with condition κ=2^16,2^20,2^24,2^28 give 5,17,65,257 genuine diagonal contacts, and respectively 20,272,4160,65792 strict mixed misses. Enlarged-radius atomless rectangle controls check all diagonal corners (20,68,260,1028) and every mixed rectangle via its exact |x-y| lower bound. The uniform gap inequalities 6<spacing<21 are exact; printed approximate extrema are diagnostics only.

The replay uses finite equal-weight support stocks to check the general doubling comparisons, and analytic interval replacement for the atomless lower example. The stochastic net results follow from the exact geometry and the independent CRT/capped occupancy proof in the companion packet, not from these finite simulations.
