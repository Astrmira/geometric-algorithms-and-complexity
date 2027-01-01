# A1 — sharp exterior-query graph sparsity phase transition for every fixed approximation factor

This theorem strengthens the preceding exterior curvature/ordered-index packet. It concerns actual undirected greedy-navigation graphs on a finite planar convex stock, with strict progress for arbitrary queries outside its ambient convex body. For λ≥1, define a λ-exterior navigator to mean that every exterior query z and every stock source s with

    |s−z| > λ min_{p in S}|p−z|

has at least one incident stock neighbor strictly closer to z than s. Thus any strict descent ending at a sink returns a λ-nearest label. This is the local progress model, not a bound on HNSW search latency or beam search.

Let Γ be the regular C² strictly convex closed boundary of a compact convex body K with nonempty interior. As before, κ(q)≥0 is curvature and L(q)>0 is the inward normal chord to the second boundary intersection. For every fixed finite λ≥1 and every integer n≥3, consider two worst-stock measures:

    E_λ(Γ,n) = max over |S|=n, S⊂Γ of (minimum number of edges in a λ-exterior navigator on S),
    Δ_λ(Γ,n) = max over |S|=n, S⊂Γ of (minimum possible max degree in such a navigator).

Then the exact phase laws are

    If κ(q)L(q)≥1 for every q:
        E_λ(Γ,n)=n,        Δ_λ(Γ,n)=2.
    If κ(q)L(q)<1 for some q:
        E_λ(Γ,n)=2n−3,    Δ_λ(Γ,n)=n−1.

For n=3 the values of both phases agree as expected. For λ=1 in the first phase the rim itself is the unique minimum-edge graph on EVERY finite stock. For arbitrary fixed λ>1 the displayed edge count is a worst-stock statement; some individual stocks can admit a smaller approximate graph. In the second phase the edge-count and degree lower bounds are realized simultaneously by a true n-site stock with all its fan triangulation edges compulsory even for λ-approximate progress, although the query can vary independently for each forced edge. No uniform minimum query-to-body clearance is assumed; queries may approach the boundary arbitrarily closely.

## 1. General upper bound and the subcritical degree bound

Every finite strictly convex planar stock admits a Delaunay triangulation with 2n−3 edges, and this graph strictly navigates toward every Euclidean query, not just queries outside K. Indeed at any source s its Voronoi cell is the intersection of the halfspaces corresponding to its true Voronoi facets. A point where s is not nearest lies outside that cell and strictly violates at least one facet inequality, whose corresponding strong Delaunay neighbor is strictly closer. Such facet edges occur in any Delaunay triangulation, including cases where some unused weak diagonals are cocircular. This is the standard true Delaunay navigation fact, already used in the previous A1 and A3 results. Thus E_λ≤2n−3, and trivially Δ_λ≤n−1.

Under κL≥1, the previous exact exterior theorem proves the rim graph itself navigates every exterior query, so E_λ≤n and Δ_λ≤2.

Any graph that is a λ-exterior navigator for all outside queries is connected. For each stock label s take an exterior query tending to s along its outward normal ray. For sufficiently small positive query offset ε, that label is the unique λ-nearest one because every other stock label has a positive limiting distance while |z−s|=ε. Starting from any component not containing s would require strict improving steps from every non-λ-nearest source in that finite component until entering a sink, impossible without an edge leaving the component. Thus connectedness holds. For n≥3 maximum degree at least two follows. This proves Δ_λ=2 in the first phase.

## 2. In the first phase, an equilateral stock forces all n rim edges even at finite approximation factor

We need an existence tool from continuous curve geometry, not a new assertion that arbitrary curves have inscribed equiangular regular polygons. Theorem 5 of Ying-Qing Wu, *Inscribing smooth knots with regular polygons*, Bull. London Math. Soc. 36 (2004), 176–180, DOI 10.1112/S0024609303002662, primary preprint https://arxiv.org/pdf/math/0610867 (Theorem 5, p.4), gives for each n an inscribed polygon with equal consecutive Euclidean edge lengths and vertices in cyclic curve order. Its hypotheses require a unique base-point image and nonzero continuous derivative locally there; our regular simple C² boundary satisfies these. Wu uses “regular” to mean equal edges, not equal angles. The existence theorem is credited as prior work. We use it only to choose the finite stock of n equal-sided consecutive hull edges.

Under κL≥1, even if the inward normal map has constant intervals, distance from any boundary point p along Γ has a weakly unimodal profile: it strictly increases to a possible flat maximum plateau and strictly decreases afterward. Here is the precise reason, needed to handle ties. The prior A3 continuous proof derived for the arclength lift a(s) of the other inward normal intersection

    a'(s)=[1−κ(s)L(s)]/[t(a(s))·t(s)] ≥0,

with negative denominator and degree-one lift. Thus a is nondecreasing and surjective; a preimage of any p is a nonempty connected interval (possibly a single point) in the cyclic order, not containing p itself because the two normal endpoints are distinct. The stationary points of the distance function from p in the open cyclic interval after p are exactly that preimage interval (a stationary nonself chord points inward by strict convexity). Its derivative is positive just after p and negative just before returning to p, and nonzero outside the preimage. Therefore distance has the stated profile, without any strict no-flat hypothesis.

Take Wu's inscribed equal-sided stock, with common side length ℓ>0. For every source/site p, its two adjacent rim vertices are both at distance ℓ from it, and the weakly unimodal distance profile gives all other labels distance at least ℓ. That is, its first and last labels in the cyclic order after p are nearest-other labels. There can be additional equal-distance labels if the equal level is the flat maximum; our forcing argument does not require their absence.

Fix either of these rim neighbors q of p. All other boundary labels lie in the strict inward supporting halfplane at p, and their rays from p occur in strict angular order from the forward tangent direction toward the reverse tangent (strict convexity ensures no collinear triples). Among labels at the tied nearest-other distance ℓ, the forward neighbor has strictly largest projection of its displacement onto the forward unit tangent t(p); the backward neighbor has strictly smallest projection, because their angles are the two extremes of the stock ray order and cosine is strictly decreasing on the intervening open half-circle. Choose the sign τ=t(p) or −t(p) corresponding to the desired neighbor, and take query

    z=p+ε τ

for small positive ε. This tangent-line point is strictly outside K (the supporting line meets the strictly convex body only at p). Distances to all tied nearest-other labels have identical base squared distance ℓ² and are made strictly ordered by the perturbation −2ε τ·(q−p). Thus the chosen desired neighbor is the unique closest among the tied labels. All previously farther labels remain farther for sufficiently small ε by finiteness. The site p is unique nearest to z (distance ε); the chosen neighbor q is unique second-nearest, with limiting distance ℓ, so q's distance is greater than λ ε for sufficiently small ε, regardless of fixed finite λ. At q the only strictly improving stock label is p. This exterior λ-progress row forces the rim edge pq.

Every consecutive rim edge is forced by some such tangent query. Consequently E_λ≥n for this true n-site equal-sided stock. Together with the rim upper capacity this proves E_λ=n in the first phase for every finite λ≥1. This does not invoke strict distance distinctness, which Wu's symmetric stock may lack.

## 3. In the supercritical case one small curved arc plus one opposite point yields a complete forced fan

Suppose q∈Γ satisfies κ(q)L(q)<1. Let p=a(q), the other inward normal endpoint. Choose ε>0 sufficiently small that both κ(q)(L(q)+ε)<1 and (L(q)+ε)/ε>λ, with strict slack. If κ(q)=0 the first condition is automatic.

For any site s in a sufficiently small open arc around q consider its own exterior query

    z(s)=s+[L(s)+ε] n(s).

It lies beyond its own second inward normal intersection, hence strictly outside K. The maps n,L,a are continuous (the earlier normal-chord implicit-function proof gives this). For the reference s=q, z(q) is ε from p and L(q)+ε from q, which is greater than λ ε. The squared distance from z(q) has positive arclength second derivative at q, by the chosen strict curvature slack. By continuity of this second derivative jointly in the curve parameter and ambient query, shrink the arc once so that for every s in it, the squared distance to z(s), as a function of every curve point of the same arc, is strictly convex in arclength. Also shrink so for every two sites s,t in that arc,

    |t−z(s)| > λ |p−z(s)|,

using the strict slack at the reference pair (q,q). The arc is disjoint from p. These are uniform open conditions, independent of how many subsequently selected finite points are in it.

The derivative of the squared distance to z(s) vanishes at s because z(s) lies on its normal. Strict convexity on the entire small arc therefore makes s the unique nearest point of that arc to its own query z(s).

Now select n−1 distinct points q_0,...,q_(n−2) on the small arc in arclength order, together with the single opposite stock point p. For every i, the exterior query z(q_i) has unique nearest stock label p, unique second-nearest q_i, and q_i is not λ-nearest by the uniform inequality. Thus q_i's only possible strict improvement is directly to p. In every λ-exterior navigator all n−1 star edges pq_i are forced. This already proves Δ_λ≥n−1. Every stock has maximum degree ≤n−1, so this proves the exact supercritical degree result.

### The additional top-arc edges are also compulsory

Choose the n−1 small-arc sample's consecutive arclength gaps to be a strictly geometrically increasing list with ratio two, after scaling their sum small enough to fit in the uniform arc above. Shrink the arc further if needed so the chord length of any two points in it lies between 0.9 and 1 times their intervening arclength: the upper bound follows from arc integration and the lower bound follows from all unit tangent directions having dot product at least 0.9 with one fixed tangent, by continuity. This is valid for a C² regular curve and all chosen subgaps at once.

For each i≥1, q_(i−1) is the unique nearest-other stock point to q_i. Its left consecutive gap g has chord ≤g. Any later point to the right is separated by at least a gap 2g, with chord≥1.8g. Any earlier point beyond q_(i−1) lies at arclength at least g+g/2, with chord≥1.35g. The opposite p is macroscopically separated from this small arc, and cannot be closer. Thus the claimed unique nearest-other comparison is strict.

Take an exterior query approaching q_i along its outward normal ray. The label q_i is nearest (indeed continuous convex projection); q_(i−1)'s unique nearest-other ranking persists for a sufficiently small positive offset, so it is the unique second-nearest label. Its distance is much greater than λ times the query offset for small enough offset. Its required improving edge must go directly to q_i. This forces every one of the n−2 consecutive edges of the small top arc. These purchases are different from the n−1 opposite star edges.

Hence any λ-exterior navigator on this actual stock buys at least 2n−3 edges. They form the full fan triangulation of the convex stock, and the general exact Delaunay upper bound already gives a navigator with no more than 2n−3 edges. The two bounds match. In particular this mandatory fan is itself an exact navigator (some exact plane Delaunay choice must contain every compulsory edge, and its entire edge count is exhausted), though the proof did not assume planarity of the minimizing λ-graph. This closes both sharp extremal quantities.

## 4. Interpretation and controls

The phase law is a discrete index-topology consequence of the continuous normal-chord curvature condition. The exterior query class is genuinely all outside points, with arbitrary approaching-boundary queries; if query clearance is fixed positive or a distribution is imposed, these force witnesses may disappear and the theorem's lower bounds do not automatically apply. All edge and degree results are for undirected navigation; we have not inferred a directed out-degree necessity at the central hub merely from incoming forced edges. The phase law gives worst-stock size, not a claim about typical sampling, observed ANN recall or physical latency.

For an ellipse the curvature threshold is exactly a/b=sqrt(2), so the worst exact/approximate edge count for all outside queries jumps from n to 2n−3 and the degree from 2 to n−1 at precisely the same geometric transition as the independent A3 universal length theorem. The positive bound remains true at equality. The topological inscribed equilateral tool is credited to Wu; no priority claim is made for that older theorem.

The verifier uses exact rational stereographic angular offsets at the ellipse minor tip, with metric scaling by sqrt(K), including K=2.000001. Every fan query uses the exact other normal-endpoint formula and a small positive outward continuation along that inward ray, verifies actual exteriority, strict nearest/second-nearest ranking and λ-separation. It separately forces every adjacent arc edge by a literal exterior query near the unique nearest-other pair. Five finite stock sizes up to n=64, four K and three λ up to 10^6 are tested. Independent subcritical exact equal-sided stocks use a square and symmetric equilateral hexagon on the actual ellipse (algebraic horizontal scale, rational squared metric) and exact tangent queries breaking the tied nearest-other labels with λ=10^6. These controls do not replace either the analytic uniform-arclength argument or Wu's general all-n existence theorem.
