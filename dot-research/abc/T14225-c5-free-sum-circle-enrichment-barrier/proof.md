# Arbitrary inscribed augmentation of free sums of fixed circles: no leading-order nonsimplicial enrichment

## Statement

Fix m>=2 and any direct decomposition R^{2m}=V_1⊕...⊕V_m into two-dimensional linear subspaces. Orthogonality between subspaces is NOT required, but physical Euclidean norm is fixed. Let a_j(theta) be the unit circle in V_j with an orthonormal basis *inside* that plane. For each j sample n_j distinct old vertices from its circle, ordered cyclically. Assume:
- max consecutive angular gap in every circle tends to zero (thus eventually every gap<π and origin strictly inside each factor polygon);
- n_j=Theta(N) for each fixed j, as N→infinity; more generally added count O(min_j n_j) suffices;
- empirical laws of consecutive edge-midpoint angles tend weakly to nonatomic Borel probabilities μ_j on the corresponding circles (no assumption of uniform angular sampling or densities).

The convex hull P of all old sites is a free sum of the factor polygons, with exactly product_j n_j original exposed simplex facets, each join of one consecutive edge from each factor.

Add ANY O(N) further distinct inscribed vertices on the same physical S^{2m-1} (none coinciding with old vertices), with arbitrary changing support or positions. An original facet is retained if its original supporting hyperplane still supports all added points (no new point strictly beyond it); it is enriched if retained and at least one additional point lies on that same hyperplane. Then

 #retained enriched original facets = o(product_j n_j) = o(N^m).

This imposes no upper limit on how many original facets may be discarded. It rules out leading-order nonsimplicial facet enrichment of the fixed free-sum circle architecture by linear extra vertices, including m=2 strict five-vertex contacts in an inscribed 4-polytope, but says nothing about new facets whose old hyperplanes are not retained, or arbitrary moving old vertices, or all free inscribed polytopes. It is a negative architecture relevant to the cyclic shallow-spectrum conjecture and C6, not a global facet upper bound or H(16,3) closure.

## 1. Original free-sum facets and their limiting support family

Use orthonormal coordinates within each V_j, and write C_j for the jth component of any p under the unique linear direct-sum decomposition p=sum C_j. This decomposition is linear continuous with fixed bounded operator norms, even when subspaces are not orthogonal to one another. If an old circle edge has midpoint angle theta and angular gap delta∈(0,π), its exact normalized planar supporting normal is

 u_{j,i} = a_j(theta)/cos(delta/2).

The endpoints are exactly the two old labels with u·a=1, all other old factor labels strictly below1. Concatenate these m factor functionals via the direct-sum coordinates to a physical linear functional ell(p)=sum_j u_{j,i_j}·C_j. Its supporting hyperplane is ell=1, contacting the 2m designated old vertices, exactly. The two endpoint vectors in every factor are linearly independent (nonzero angular gap <π), so all 2m contact vertices are linearly independent across the direct sum and hence affinely independent in the support hyperplane. Every such hyperplane is therefore a true simplex facet.

Conversely old origin lies interior of P because each factor polygon contains a disk about zero in its plane and the direct sum spans full R^{2m}. Any supporting facet hyperplane can normalize its strictly positive supporting level to 1; its restrictions contact at most two vertices per factor (polygon of distinct circle vertices, with edges exactly consecutive). A facet needs at least 2m affinely independent labels, so exactly two from each factor, and it is one of these product facets. Thus count is exactly product n_j, not just lower bound.

For fixed p, gap function of original facet is

 F_grid(i,p)=1-sum_j u_{j,i_j}·C_j.

Retained iff all added labels give nonnegative gap, enriched iff additionally a zero. Let δ_n max all angular gaps→0. Uniformly for physical p on unit sphere the decomposition norms are bounded, and cos denominator differs from1 by O(δ_n²). Hence F_grid equals its limiting support family at midpoint angles up to uniform O(δ_n²):
 F(theta,p)=1-sum_j a_j(theta_j)·C_j.
This is a true hyperplane support gap, not ordinary-ball power; it applies to inscribed polytopes directly.

## 2. Second-order measured envelope, and the role of physical strict convexity

Let K be ANY nonempty compact subset of physical unit sphere, φ(theta)=min_{p∈K} F(theta,p), and product μ_j nonatomic on fixed circles. Lift angles to [0,2π] consistently (seam is a point of zero μ_j mass). F uniformly separately semiconcave and smooth in these coordinates; its pure second derivative in theta_j is a_j(theta_j)·C_j bounded on compact K.

Use the general measured envelope lemma proved in our separate arbitrary-compact package; short self-contained argument: subtract a large constant times theta_j², each F concave on coordinate lines; infimum preserves concavity. Each 1D slice of φ differentiable except countably many points, and isolated zeros countable. Product Fubini/non-atomicity yields at almost every φ=0 point for each coordinate both differentiability and nonisolated zeros, hence derivative0. For any minimizer p, along that coordinate F(·,p)-φ≥0 equality at the point so F_j=0. Since F≥φ=0 at a sequence of nearby distinct coordinate-slice zeros, Taylor expansion at F=F_j=0 also forces F_jj>=0. This yields all first and second pure conditions for every minimizer. No differentiability of full φ or support K required.

For our circle family, F_j=-a_j'(theta_j)·C_j=0 means C_j=α_j a_j(theta_j) for scalar α_j. Second pure derivative F_jj=α_j>=0. F=0 implies sum α_j=1. Thus p=sum α_j a_j(theta_j) is a convex combination of unit vectors, but p itself has norm1. Strict convexity of physical Euclidean unit sphere forces all positively weighted vectors identical; since distinct factor subspaces of a direct sum intersect only at zero and chosen vectors have norm1, exactly one α_j is1 and all others0. Therefore at product-almost-every zero of φ every minimizer lies on some original circle at that coordinate angle.

When subspaces are orthogonal, this is also immediate from sum α=1, sum α²=1 and α>=0. The **second-order non-isolated-slice condition is essential to this argument for m>=3**: first-order alone in the orthogonal case allows e.g. α=(2/3,2/3,-1/3,0,...), sum1 and sum squares1, so mixed-sign envelope points off all base circles. But the negative entry gives a strictly negative second pure derivative; such a parameter zero is isolated in that coordinate slice and cannot carry positive product nonatomic mass. The precise measure theorem is thus stronger than a pointwise first-order envelope classification.

In particular, for any compact K on S^{2m-1} disjoint from all original factor circles the set {min_K F=0} has product μ-measure zero. More exactly, writing T_j={theta:a_j(theta)∈K}, measure of zero set is at most 1-product_j(1-μ_j(T_j)), sharp for compact nonempty K included in union of base circles (then F(theta,a_l(phi))=1-cos(theta_l-phi)≥0 and minimum is zero exactly on the union event). This does not require K definable or smooth.

## 3. Arbitrary far-changing added points: compact limit

Let L_n extra labels total, with L_n/n_j bounded for all j. For fixed ε>0 split them into far labels with physical distance >=ε from union of factor circles, and near labels. All physical points are on compact unit sphere. Suppose the fraction of retained original facets with a far boundary contact does not vanish. Take positive-fraction subsequence with nonempty far stocks, then by Hausdorff compactness pass to K_n^far→K nonempty compact, still distance >=ε from original circles. Removing near labels from this compactness argument does not change the necessary sign fact: every retained facet avoids all extras, hence all far extras, with equality for at least one of them.

Take any limiting target midpoint-angle tuple and a corresponding convergent far contact. Uniform F_grid→F and Hausdorff approximation give F(theta,p)>=0 for every p in K and equality for one. Thus limit lies in closed set Z_K={min_K F=0}, product-null by section2. Every far-target tuple eventually in any fixed neighborhood of Z_K by compactness (otherwise subsequence contradicts). Empirical product midpoint-angle laws converge weakly to product μ_j on compact circle product. Portmanteau for closed shrinking neighborhoods shows far target fraction→0, contradiction. This is valid for arbitrary changing finite supports, including fractal Hausdorff limits, with no assumption of dense usual sampling by the extras.

## 4. Near-circle additions: local angular windows and convex polar fiber bound

Let new inscribed point p have distance <=ε to circle j; pick q=a_j(phi) nearest, or any such q with norm distance <=ε. Factor decomposition has bounded norm, and F linear in physical p with uniformly bounded coefficients on angle product. For any zero-contact original facet of p (whether retained or discarded), F_grid(i,p)=0 implies

 1-cos(theta_j-phi)=F(theta,q) <= C epsilon + C δ_n².

Here F(theta,q) exact because q lies in one factor, and difference derives by uniform support convergence plus physical proximity. For circular angular distance dist_{S^1}∈[0,π], the left side >=const*dist². Thus allowed j-index midpoint angles lie within circular arc radius O(sqrt ε+δ_n) of phi.

Now use a **second nonzero component** to bound all other coordinate combinations. If p has no nonzero component except j, then it lies on the original j-circle by unit physical norm, and no original facet hyperplane can contact p at all unless p equals one of its two old j-edge endpoints (intersection of circle with its supporting line), prohibited by distinctness. So any potential new contact has some other factor k≠j with C_k!=0. At any fixed choices of every index except k, the equality F_grid(i,p)=0 is a single affine line condition on the vector u_{k,i_k} in its planar factor. The full family of u vectors is the vertex set of the polar polygon of the old factor polygon, since origin interior; all vertices are distinct extreme points. A line contains at most two of these vertices (three collinear extreme points impossible). Thus there are at most two k-index choices. This exact argument does not assume generic angular gaps beyond eventual gaps<π, and counts all contact facets including possibly discarded ones.

Consequently number of original zero facets for a given p near j is at most
 2 [number of j midpoints in window] * product_{h != j,k} n_h.
Divide by product n_h, multiply by all O(N) extra labels: near-j target fraction bounded by 2 max_k(L_n/n_k) times maximal local interval mass of empirical μ_{j,n} in a window of radius O(sqrt ε+δ_n). Constants bounded by hypothesis. Sum over finite m circles; multiple boundary labels overcount harmless.

Uniform local mass from weak→nonatomic on circle: if r_n→0 and some shrinking arc centers carry empirical mass bounded away from0, extract convergent centers on compact circle, then for any δ>0 these arcs eventually lie in the closed δ-arc about limit center. Portmanteau bounds mass by μ_j of that closed arc, tending to μ_j singleton=0 as δ↓0. This proves lim_{r↓0} limsup_n sup_{arc radius≤r} μ_{j,n}(arc)=0 (diagonal contradiction), handling seam by circular metric rather than endpoint choice. For fixed ε, eventually window radius<=C sqrt ε. Thus near contributions give limsup bounded by a quantity tending to0 as ε↓0, whereas far contributions independently tend to0 as n→∞ for every fixed ε. Taking limits in that order proves theorem. Assumptions only on fixed factor circles, old angular samples, distinct inscribed extras, and their linear count.

## 5. Reproducible exact physical controls

verify-orthogonal.py: rational unit circle samples in orthogonal direct-sum factors, all true simplex facet normals checked against old factor labels. Added physical unit-sphere points constructed by exact rational reflections of old facet contacts, using reflecting directions orthogonal to that facet's full normal; some directions designed to make additions near a base circle, others far. All original facet power gaps tested, discarded/retained/enriched counts, actual equality on at least the chosen original facet, exact two-zero polar-line-fiber bound for every nonzero factor and zero-impossible single-factor duplicate case. Exact rational near-index endpoint distance bounds also checked. Native PASS 6 stocks m=2..5, 9,900 original true simplex facets, 124 old labels, 80 extras, 7,866 discarded facets, 11 retained enriched, 121,104 exact support powers and 248 convex-polar fiber checks.

verify-nonorthogonal.py: actual nonorthogonal direct sums using first plane span e1,e2 and later planes orthonormal within themselves but basis (3/5)e1+(4/5)e_{2j-1}, (3/5)e2+(4/5)e_{2j}; the decomposition inverse and dual linear functional exact rational. Added points generated by reflection in physical Euclidean coordinates, true norm1; independently compare original physical hyperplane gap to decomposed factor expression, check two-zero fiber. Native PASS 4 stocks m=2..4, 1,612 true facets, 70 old labels, 52 extras, 1,350 discarded, 6 retained enriched,19,600 physical powers,140 fiber checks. The theorem is exact analytical argument; finite controls are not evidence asserting a measured asymptotic rate.

Run Python scripts, compare respective first JSON output line to replay, check PASS. This is cross-C6 consequence of general measured minimum-envelope theorem, not an all-polytopes facet result.
