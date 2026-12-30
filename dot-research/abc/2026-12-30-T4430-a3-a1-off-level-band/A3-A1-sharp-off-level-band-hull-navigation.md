# A3/A1: sharp off-level (near-normalized) band tolerance for hull-graph navigation

## 1. The theorem

Extend the preceding common-level Hessian-ratio result to actual off-level finite stocks. Let f be C² on an open convex neighborhood of conv(P), with μ I≼∇²f≼L I, 0<μ≤L. Let P contain distinct Euclidean sites and write

    h = min_{x≠y in P} ||x−y|| >0,
    δ = max_P f − min_P f,
    K = L / (μ−2δ/h²),      provided 2δ<μ h².

Then every site is an exposed vertex of its convex hull. For the graph of its actual incident hull edges, the following hold:
- If K<2, it strictly navigates every ordered site pair. Some incident neighbor y of source x for target p≠x has squared progress at least (2/K−1)||x−y||².
- Every external-query strict greedy sink has actual nearest-distance approximation factor at most K/(2−K). In particular if ||q−p||<h(2−K)/2 for some site p, all strict greedy runs end at its unique true nearest station p.
- If K=2 and L>μ, site-to-site progress remains STRICT at every wrong source, though external-query factors are universally unbounded. If K=2 and L=μ, the off-level endpoint can fail by a genuine distance-tie dead end.
- For any fixed μ,L and 0≤δ<h²μ/2, the progress coefficient and external factor of K<2 are sharp over this band class. If K>2 there exist genuine strictly convex four-site counterexamples to site navigation, with strict failure to progress over both hull neighbors. These statements use actual band width and true minimum separation in the examples.

The condition 2δ<μh² is only the domain of this formula and the all-exposed conclusion. The navigation threshold is δ/h²<(2μ−L)/4 when L<2μ, with the just-stated endpoint distinction. No guarantee near a large band, or for arbitrary graph neighbor pruning, is asserted.

In particular for actual near-normalized Euclidean embeddings, f(v)=||v||²/2, put
    ρ = (max_P||v||²−min_P||v||²)/h².
If 0≤ρ<1/2 then K=1/(1−ρ), so the sharp squared-progress coefficient is 1−2ρ and the sharp exact-greedy external approximation factor is
    1/(1−2ρ).
At ρ=1/2 a four-site convex hull already permits a dead end to an actual site (ties); for ρ>1/2 strict failures are possible. Thus “near a unit sphere” alone is insufficient—the squared-norm spread must be compared with the minimum intersite distance SQUARED. This is a statement about the original physical Euclidean distances, not about renormalized points or transformed ranks.

## 2. Source-dependent positive cone transfer

For each source x define its actual upward/downward level gaps
    δ_+(x)=max_P f−f(x),    δ_−(x)=f(x)−min_P f,
so δ_++δ_−=δ, and set
    μ_x=μ−2δ_+(x)/h² >0,
    L_x=L+2δ_−(x)/h²,
    K_x=L_x/μ_x.

Using the actual Bregman quantity B_x(v)=f(v)−f(x)−∇f(x)·(v−x), which still obeys μ||v−x||²/2≤B_x(v)≤L||v−x||²/2, consider the LINEAR chord functional
    H_x(v−x)=−∇f(x)·(v−x)=B_x(v)−(f(v)−f(x)).
Because every nonzero site chord has squared length at least h²,
    (μ_x/2)||v−x||² ≤ H_x(v−x) ≤ (L_x/2)||v−x||².       (1)
The left bound is positive. Thus ∇f(x) uniquely exposes x, all sites are hull vertices, and as in the preceding packet the convex hull edge cone at x writes p−x as a positive linear combination Σα_y(y−x) of actual incident edge directions. The cone argument does not depend on a common level—it only uses exposed vertices and H_x positive on other-site rays. No two other sites lie along the same ray from an exposed x if all sites are vertices: the nearer one would be interior to the segment from x to the farther one.

Linearity of H_x and (1) give
    S=Σα_y||y−x||² ≤ (2/μ_x)H_x(p−x) ≤ K_x||p−x||².
Moreover
    K_x = (L+2(δ−δ_+)/h²)/(μ−2δ_+/h²)
       ≤ L/(μ−2δ/h²)=K,
since the fraction is nondecreasing in δ_+ on [0,δ] (its derivative has the sign of L−μ+2δ/h²≥0). This is the precise replacement of the common-level Bregman identity. Bounding upward and downward gaps independently by the full δ would unnecessarily worsen the threshold.

Thus a source-dependent improvement is available: when K_x<2, all stated guarantees at x hold with K_x in place of global K. If the actual target p level is used, the sharper inequality
    S ≤ [L+2(f(x)−f(p))/||p−x||²] ||p−x||² / μ_x
also follows directly from H_x. We do not assume every level/target gap must be worst simultaneously.

Now the previous progress and sink proofs require only S≤K||p−x||², so go through word-for-word with K in place of κ. Explicitly ΣαΔ_p=2||p−x||²−S≥(2/K−1)S; and at a query sink summing the no-progress inequalities yields 2(q−x)·(p−x)≤K||p−x||². Expansion and triangle inequality give (2−K)||x−q||≤K||p−q|| (for K<2). The same sink inequality forces ||q−p||≥(2−K)||p−x||/2 for x≠p, proving the near-site claim. For a quantitative near-site progress, the positive numerator proof extends too:
    Δ_q(y) ≥ [(2−K−2||q−p||/h)/K] ||y−x||²
for some incident neighbor whenever the displayed coefficient is positive.

## 3. Strict endpoint K=2 if L>μ

If no neighbor of x strictly progresses to p, then S≥2||p−x||². Combined with S≤K_x||p−x||²≤2||p−x||² every inequality here is equality, so K_x=2 and both inequalities bounding S are equality. In (1) with positive α_y, equality of the lower H bound forces B_x(y)=μ||y−x||²/2: the two constituent slack terms (the Bregman lower slack and the adjustment δ_+||y−x||²/h²−[f(y)−f(x)]) are individually nonnegative. Similarly equality at the target's upper bound forces B_x(p)=L||p−x||²/2. These integral equalities along chords imply at x
    ∇²f(x)(y−x)=μ(y−x) for every positively used edge,
    ∇²f(x)(p−x)=L(p−x)
by Hessian continuity and semidefiniteness, just as in the common-level proof. The positive representation would force μ=L, contradiction if L>μ. Hence strict progress at K=2 for L>μ. If L=μ and δ>0, these eigenspace conditions no longer contradict one another; actual failure below shows the endpoint cannot be included.

## 4. Sharp genuine four-point band for every parameter tuple

Rescale lengths to h=1 (the band ratio δ/h² is the scale-invariant quantity). For fixed μ,L,δ with 0≤δ<μ/2 put A=μ−2δ>0, K=L/A. Take the exact quadratic
    f(u,z)=(μu²+Lz²)/2.
For any sufficiently small v>0 let u=√(1−v²) and
    b = [A+(L−μ)v²]/(2 L v) >0.
Define the four actual points
    x=(0,−b), p=(0,b), y±=(±u,−b+v).
As v→0, b→∞, so for small v their order is a strictly convex quadrilateral, x's only hull neighbors are y± (p is opposite), the two x-neighbor distances are exactly 1, and every other pair distance is ≥1: y+−y− has norm 2u>1, x−p has norm 2b>1, and p−y± tends to infinity. Thus the true h is exactly one. All level values are exact:
    f(x)=f(p)=Lb²/2,
    f(y±)−f(x) = (μ/2)+(L−μ)v²/2−Lbv = δ.
Consequently the actual band width is δ, with original Hessian bounds μ,L.

The actual squared progress from x to either neighbor for target p is
    ||x−p||²−||y−p||² = 4bv−1
                          = (2/K−1)+2(L−μ)v²/L.           (2)
For K<2, since the neighbor squared edge length is one, this tends to the claimed sharp coefficient. For K>2 choose v sufficiently small so (2)<0, an actual strict dead end. At K=2 and L=μ, (2)=0 exactly for both incident neighbors, a genuine tie dead end to p (which exists as another station but is not adjacent). At K=2 and L>μ, (2)>0 but tends to zero, in agreement with strict endpoint and no positive uniform margin.

For external sharpness take q=(0,βb) with
    β+1 = 1/(2bv) = L/[A+(L−μ)v²].
Then both actual neighbor scores equal x's, so x is a strict-descent sink. For 1<K<2 and sufficiently small v, 0<β<1; p is uniquely nearest because its distance is smaller than x's while both other distances equal x's. The ratio is exactly (1+β)/(1−β), tending to K/(2−K). We may decrease β by an arbitrarily small positive amount to make both neighbor inequalities strict, without changing the limiting ratio. For K=2 and L>μ this ratio diverges as v→0; for K=2 and L=μ, β=1 and the actual target p itself gives a tie sink. External q approaching p strictly from below then gives positive denominator and arbitrarily large ratio even for this fixed stock. For K=1 (μ=L and δ=0) exactness is already sharp.

In the isotropic near-normalized case μ=L=1, δ=ρ/2, the coefficients are EXACT, without needing the limit v→0: b=(1−ρ)/(2v), v=(1−ρ)/(2b), and (2)=1−2ρ. With β=ρ/(1−ρ), the external ratio is exactly 1/(1−2ρ) for 0<ρ<1/2. Ties at the sink are permitted by the strict navigation model, or a small downward q perturbation gives strict-sink approximation arbitrarily close to the same factor. This realizes every desired ρ with 0≤ρ<1 and h=1 (choose v sufficiently small), including the actual ρ=1/2 endpoint and strict failures for ρ>1/2.

At δ≥μ/2 (h=1) the theorem's exposed-cone domain is not claimed. The failed instances already below earlier universal thresholds show that merely allowing a band that large cannot give a universal navigation guarantee.

## 5. Scope and practical bridge

Unlike the previous equal-level result, this covers actual unequal squared norms and tells an index designer which norm deviation scale can safely be tolerated without changing the intended Euclidean metric. It still applies only when using the true convex-hull skeleton of the physical sites. It is not a general high-dimensional index size bound; hull graphs may be large, and arbitrary interior sites beyond the band can invalidate the all-exposed conclusion. Separate nearest-neighbor normalizations can change ranks and are not justified by this theorem.

The accompanying exact replay tests genuine rational-normalized off-level ellipsoid samples with exact weighted Euclidean geometry, including actual hull facets and actual source-specific band ratios, and the sharp true four-point band constructions using rational half-angle u,v. It checks all site rows, quantitative progress, external-query sinks, and strict near-site controls within the proved domain, as well as real tie/strict failures and unbounded endpoint sequences. Analytical sharpness follows from (2) and the explicit beta formula, not finite search.

Default exact replay: {"asserts":15502,"stocks":132,"facets":783,"edges":939,"GPchecks":4380,"rows":1968,"quantProgress":1824,"externalQueries":465,"externalSinks":500,"nearRows":432,"sharpRatio":45,"siteFailures":57,"endpointUnbounded":15,"bandStocks":36,"bandSharp":96,"sourceSpecific":1878,"tieFailures":3,"actualBandChecks":96,"isotropicExact":3}. 36 actual general-position off-level ellipsoid stocks and 96 real sharp four-point stocks. The random coordinates represent genuine physical ellipsoids by rational normalized points and exact squared-axis weights; the sharp bank uses rational Euclidean coordinates directly.
