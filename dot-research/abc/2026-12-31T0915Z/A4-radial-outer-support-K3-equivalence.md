# A4: intrinsic radial criterion for K3 low-gap supports, equivalent to unions of source-containing balls

## 1. The coordinate-independent refinement

Consider the actual strict Euclidean R³ single-source problem, source 0, physical stock V of distinct nonzero sites serving both candidate and target roles. Candidate u covers target t iff 2u·t>||u||². Let x be a feasible fractional cover of total weight W, positive physical support S, normalized support weights μ=x/W. Denote its inverted support by S*= { b_u=u/||u||² : u∈S }, and K*=conv(S*∪{0}).

Call b∈S* **radially extreme** if no λ>1 satisfies λb∈K*. Otherwise call it **radially buried**. This definition uses the origin and convex hull alone, not a projective chart or chosen hemisphere. It does *not* require b to be a vertex or even an exposed point in the usual sense; a flat face can contain many radially extreme supported labels.

**Theorem.** If every positive inverted support site is radially extreme and integer optimum K≥3, then W≥3/2. For K=3 the ratio bound 2 is sharp in the supremum. Moreover, whenever K=3 and 3/W>2, the normalized total radially buried probability θ satisfies
                          3/W < 2+θ.
For ratio 3/W≥33/14 there must be at least four radially buried positive support labels; if the support is uniformly weighted on N labels there must be at least ceil(5N/14+3). These are now necessary statements without any *additional* hemisphere assumption for the indicated high-ratio regime.

An exact natural geometric characterization is:

A finite physical set S has all inverted sites radially extreme in K* if and only if there exists a finite union of closed Euclidean balls, each containing the source 0, such that all sites of S lie on the boundary of that union. In the forward direction at most |S| balls are needed and they can all pass through 0 (source on their spheres). Accordingly any literal K3 stock admitting a fractional support on the boundary of one sphere enclosing the source, or more generally a finite union of source-containing balls, satisfies ratio≤2. For the support-class claim the radius may be strictly larger than the sphere center's distance to the source; sharpness even in that narrower one-sphere support class is shown below. We do not claim that every outer target must lie on that sphere in the sharp example, or that the full-stock-on-one-sphere subclass has the same supremum.

## 2. Why the high-ratio hemisphere is automatic

The previous refined lower-graph theorem had a chart hypothesis: inverted positive support in some open hemisphere. For the regime W<3/2 in R³ this is already furnished by the main monograph, Section G21 (paper/geometric-transversals/chapters/17-depth.tex, small-value theorem proof), which actually proves 0 is outside the convex hull of the *full inverted stock*, before using Helly to obtain K≤3. Here is the relevant argument to make the dependence explicit and scope-check it.

After inversion of both candidates and targets, the coverage condition is 2y·u>||u||², where y is inverted candidate and u inverted target. Since each row misses normalized mass at most δ=1−1/W<1/3, any three demands have a common positively supported covering site (strict). In particular the convex hull of any at most three inverted target sites excludes 0: if their positive convex combination gave 0, dotting their strict coverage inequalities with the corresponding convex weights would yield 0>0.

Suppose for contradiction 0 belongs to the convex hull of the inverted stock. Among probability measures with at most four stock labels and barycenter 0, choose one maximizing its second moment R (finite support choices and compact coefficient sets; nonempty by Carathéodory). It has four affinely independent sites u_j with weights λ_j>0, since at most three cannot contain the origin. For each j choose y_j from the positive support covering the other three sites. By finitely many strict inequalities pick r>1 with 2y_i·u_j>r||u_j||² for every i≠j. Set affine coordinates
 b_j(z)=λ_j(r||u_j||²−2u_j·z).
Their sum is rR; b_j(y_i)<0 for i≠j. The convex hull of the four coordinate vectors b(y_i) contains every rR e_i: for a linear functional with coefficients c_j choose an index i maximizing c_i, and its value on b(y_i) is at least rR c_i since
 c·b(y_i)=rR c_i+∑_{j≠i}(c_j−c_i)b_j(y_i)≥rR c_i.
Separation proves containment. Thus find z_i∈conv{y_j} with b(z_i)=rR e_i. Put β_i=λ_i||u_i||²/R, a probability distribution. We have ∑β_i b(z_i)=b(0); the u_j span R³ (affine independence with zero interior), so ∑β_i z_i=0. The elementary square inequality plus Cauchy yields
 β_i||z_i||² ≥ −2λ_i u_i·z_i−λ_i R
              = r(R−λ_i||u_i||²)−λ_i R.
After summing, the second moment is at least (3r−1)R>R. Replace each z_i by its convex combination of the same four y_j; barycenter preserved, second moment weakly increases by convexity, and the distribution still uses at most four stock labels. This contradicts maximality. Hence the inverted stock lies in a strict separating open hemisphere.

Thus for K=3 and ratio>2 (W<3/2), or any feasible W<3/2, we can invoke the earlier chart theorem without assuming a hemisphere separately. This hemisphere fact is an existing main proof, not claimed as new in this note.

## 3. Projective lower graph is exactly radial extremality

Let positive inverted support lie in an open hemisphere with coordinates b=(X,Y,Z), X>0, and projective chart p=Φ(b)=(y,h)=(Y/X,Z/X,1/X). This map sends conv(S*) bijectively to conv(Φ(S*)). For a convex combination b=∑ a_i b_i with a_i≥0 and ∑a_i=1, its chart is the convex combination of chart sites with weights
                       λ_i=a_i X_i/X.
They are nonnegative and sum to one; each of the two projected coordinates and height follows by substitution, including ∑ λ_i /X_i=1/X. Conversely for a chart convex combination p=∑ λ_i p_i with h=∑λ_i h_i>0, its inverse b=(1,y)/h equals the combination of b_i with weights a_i=λ_i h_i/h. Thus the two convex hulls correspond exactly.

Along the ray through b, multiplying b by λ>0 leaves chart projection y fixed and changes h to h/λ. It follows that a support label lies on the lower graph of the chart convex hull if and only if there is no λ>1 with λb∈conv(S*). Adding the origin does not change this condition: every nonzero point of conv(S*∪{0}) is t c with c∈conv(S*) and 0<t≤1. If λb=t c with λ>1, then c=(λ/t)b is a still farther point of conv(S*). Consequently the genuinely above-lower-graph labels of the previous refined triangulation theorem are **exactly** the radially buried labels, in every allowed hemisphere chart. This is not merely an implication about counts; individual classifications agree.

Now if K≥3 and W<3/2, the automatic hemisphere allows the refined lower graph theorem. If all labels radially extreme, every chart label lies on its lower graph, contradiction. This proves W≥3/2 under the radial condition. For general support in the interesting W<3/2 regime, choose its common refined triangle. Its interior buried mass B is at most θ, and the earlier overlap-refined bound gives 3/W≤2+B−T<2+θ since T>0. Its finite buried-label conditions apply as well: ratio≥33/14 forces q≥4 inside this one projected triangle (and uniform support q≥ceil(5N/14+3)), so at least that many radially buried support labels globally. These statements do not assert sufficiency of the count for a given ratio.

## 4. Exact union-of-balls characterization

First characterize a radially extreme point b∈K*. It is radially extreme if and only if an affine supporting inequality of K* can be written
                          a·z≤1,    a·b=1.                       (1)
The backward direction is immediate on λb, λ>1. For the forward direction consider the polytope K* in its linear span (0 belongs to it) and its finite relative facet inequalities. Every facet right-hand side is nonnegative because 0 is included. If all facets active at b had right-hand side zero, then for λ>1 sufficiently near 1 all such inequalities remain equalities on λb and all finitely many other initially strict inequalities remain strict. Since λb also stays within the linear span, this would put λb∈K*, contradiction. Therefore some active relative facet has strictly positive support value at b; divide by it and extend its normal in the ambient space to obtain (1). The one-dimensional case follows by the endpoint interval inequalities, and the zero-dimensional case cannot contain nonzero b.

Assume now all inverted sites are radially extreme. For each b_i choose such an inequality a_i·z≤1 tight at b_i. Make the physical ball with center c_i=a_i/2 and radius ||c_i||: it passes through 0. For any physical u_j nonzero, with inverted b_j, we have the identity
 ||u_j−c_i||²−||c_i||² = ||u_j||² (1−a_i·b_j) ≥0,
with equality for its own ball. Thus each site is on at least one sphere and outside every ball interior. To verify boundary of the union (rather than incorrectly infer it for arbitrary finite unions of closed sets), move u_j slightly outward along its ray: its inverse is b_j/λ for λ>1, satisfying every a_i·(b_j/λ)≤1/λ<1. The outward point is strictly outside all balls. Moving u_j slightly inward makes its own inequality fail, hence puts it strictly inside its own ball. Both happen arbitrarily near u_j, proving it lies in the boundary of the union of these at most |S| balls.

Conversely suppose a finite physical S lies on boundary of a finite union of closed balls B(c_i,r_i), each with source 0 in the ball (r_i≥||c_i||). Every physical site is outside every ball interior, otherwise interior of the union; it lies in at least one ball since the union is closed and finite, and for that ball it satisfies equality. Let d_i=r_i²−||c_i||²≥0. Under inversion, the outside inequalities become
                          d_i||b||²+2c_i·b≤1,                    (2)
and at least one is tight at each b. Each such inequality gives a convex set containing 0 (ball if d_i>0, otherwise halfspace or a vacuous constraint for the degenerate ball {0}). Their intersection contains K*. At a tight site b and λ>1,
 d_i||λb||²+2c_i·λb = λ[1+(λ−1)d_i||b||²]>1.
So no λb belongs to K*. Every supported inverted site is radially extreme, proving equivalence. This proof in fact shows any finite subset of the boundary of such a union inherits its condition.

This is a geometric sufficient class regardless of whether a hemisphere exists; the hemisphere is needed only in the K3 contradiction and was shown automatic there. In particular if the *whole stock* lies on such a union boundary, any fractional support inherits the condition. If only its optimum positive support does, the K3 bound still applies.

## 5. Sharpness even for support on a single sphere strictly enclosing source

Use the original A4 three-cluster literal rational family: cores U(p)=2(1,p/100)/(1+||p||²/10000), all strict physical comparisons, K=3 and exactly W=3m/(2m−1), optimum weight solely on the cores. For c=(1,0,0) the cores satisfy ||U−c||=1, so their support lies on a sphere passing through 0. Already this proves ratio supremum 2 in the ball-boundary support class.

To require the source strictly *inside* that sphere, for each m take rational ε=1/(10^8 m²), change each core to U'=c+(1+ε)(U−c), leave all outer sites unchanged. Then the new supported cores lie on sphere centered c of radius 1+ε>||c||. Every core moves by exactly ε. All original physical site norms are <120 (outer transverse coordinates have norm ≤50 max||n||<116 and axial coordinate <2; cores ≤2). The old critical core-to-outer physical score is ||U||²(n·p−β)/2: ||U||²>3, and the smallest absolute affine test margin is at least h² where h=1/(100m), from the same-group expression ||q_i||²[(t−t_j)²−h²/2] and ||q_i||²≥2. Other-group signs have margin >0.85, and all other types of physical scores have absolute margin bounded below by a fixed constant >1, by the already stated original core/outer bounds. Thus every absolute physical score exceeds (3/2)h². Perturbing both endpoints by vectors of norm≤ε changes 2u·t−||u||² by at most
 2ε||t||+4ε||u||+3ε² <800 ε
using the original norm bound and ε≤10⁻⁸. This is strictly below (3/2)h² with the chosen ε, for every m. All strict signs, distinctness (already implied by their distinct cover patterns), integer optimum and literal primal/dual witness remain unchanged. Coordinates stay rational, and the supported sphere strictly encloses the source. The gap 2−1/m still tends to 2.

The statement concerns this support class (outer target/candidate sites remain part of the actual stock, but their fractional weight zero). No unrestricted lower bound improves on main 33/14.

## 6. Independent exact controls

The first replay recomputes the actual four-cluster literal physical stock, inverses, lower-plane and barycentric geometry for m=1,2,3,4,5,8,12. Its three lower triangle points satisfy a rational supporting inequality a·b=1, all other sites a·b<1. For each genuinely buried label it constructs the exact outward witness λb, λ=h/h_min>1, as a convex combination of the three actual inverted sites with weights λ_i h_i/h_min from §3. It verifies exactly 21 radial outer points and 119 radially buried sites across the seven banks (4m−3 each). The lower plane becomes a real ball through the source under (1), and exact squared distances verify all positive support sites outside it, with equality precisely those three. All 26,300 physical strict signs and 13,325 failed candidate-pair certificates from these banks are rerun. Separate rational controls on the 5×5 two-face lower graph h=3+max(y₁,0) verify all 25 actual transformed sites lie on the boundary union of two source-through balls (one/two tight inequalities as appropriate), and 121 rational points on a sphere strictly enclosing 0 verify (2) and strict failure on outward λb.

The second independent replay constructs all original and slightly enlarged-sphere three-cluster cores rationally over m=1,2,3,4,5,8,16,32,64,100, checks exact original and enlarged sphere identities and compares the entire physical score-sign matrix before and after perturbation: 1,410 actual sites, 557,820 comparisons per stock family pair, exact primal/dual and 279,615 failed-pair witnesses. Thus the strictly enclosing single-sphere support class has genuine asymptotic sharpness within actual shared-site coverage, not an incidence-only limit.

Files A4-radial-outer-support-K3-equivalence-replay.js and -data.json, plus A4-radial-outer-support-sphere-sharp-replay.js and -data.json. Dependencies: main Section G21 for automatic hemisphere (restated above), A4-lower-graph-support-refinement.md, A4-lower-triangle-overlap-refined.md, and the original sharp three-cluster stock. The main arbitrary convex-boundary support theorem is broader in another direction: merely being on convex hull boundary of inverted sites does not entail radial extremality after adding source 0, so it does not contradict the present bound.
