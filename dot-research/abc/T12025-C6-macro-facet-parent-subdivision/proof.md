# C6 exact parent subdivision over a nonsimplex macro facet; sharp quadratic transversal fiber in 4D

This generalizes the exactly-one transversal simplex result T1950 from an old simplex facet to an arbitrary old facet in relative general position. It is a local fiber theorem, not a bound on unrestricted four-polytope weak coloring or independence.

## 1. Uniform subdivision theorem

Let P be a full-dimensional convex d-polytope, old sites exactly its distinct vertices, d≥2. Let F be one facet with vertex set U={u_1,...,u_k}, k≥d. Assume every d vertices of F are affinely independent in its hyperplane H (hence every smaller subset also independent). F need not be a simplex. Replace every old vertex, including outside F, by a nonempty arbitrary finite cluster within Euclidean radius ρ, and take their convex hull P'. No restriction on cluster size, shape, scale ratios, sphere membership or genericity. For sufficiently small ρ (threshold depends only on old P,F), form one **parent cell** for each actual facet G of P' that contains members of a spanning collection of old F parents:
C_G = conv {u_i in U : G intersects Q_i nontrivially}, with dim C_G = d−1.
Then:
1. Such G has no members from old parents outside F, and its outward normal is near that of F and points positively toward its old outward direction.
2. Distinct such G give distinct full-dimensional cells with pairwise disjoint interiors in H.
3. The cells cover F exactly, and their pairwise intersections are common faces (convex hulls of their common old parents). Thus their face complex is a genuine face-to-face polytopal subdivision of F using exactly its original vertices; no inserted parent vertices.
4. If P' is simplicial, these cells are all (d−1)-simplices and give a geometric triangulation of F, exactly one actual all-distinct-parent daughter facet per tetrahedral/simplex cell. For arbitrary nonsimplicial P' the cells may be nonsimplex.

The conclusion holds uniformly in number and shapes of descendants. It imposes no regularity/coherence claim on the parent subdivision itself: fine-scale regularity of actual projected daughters does not automatically imply regularity on the old coordinates.

## 2. Normal control and pairwise interior separation

Use projection π along outward unit normal n onto H={x:n·x=h}. For any actual facet having d affinely independent old parents from F, the old simplex differences span H's direction. Uniformly over choices of such parents/actual representatives, as ρ→0 the unit facet normal approaches either n or −n by the old affine independence and compactness of unit sphere. The negative direction impossible because some old vertex outside F strictly lower for n would violate its support inequality; any outside parent excluded by uniform strict old support gap. All actual qualifying facets thus project affinely bijectively from their hyperplanes onto H and lie on the upper envelope P' along n.

For a full parent cell C_G, its actual projected facet π(G) is within Hausdorff distance ρ of C_G: every actual touching member near its parent and every appearing old parent has some actual member in G. This holds even if an included member is not an actual extreme vertex. If two possible parent cells have overlapping interior, choose a definite q in that interior intersection. Both contain a fixed-radius ball around q in H. For sufficiently small ρ, the projected actual faces also contain q in their relative interiors (support-function/inner erosion inequality for Hausdorff distance of convex bodies). There are only finitely many possible parent subsets, hence a uniform finite choice of q and positive erosion bounds over all overlapping pairs, including identical cells.

Two different upper facets cannot both have q interior to their projections: the unique maximum n-height of P' on the fiber π^{-1}(q) would lie in the relative interior of both actual facets (projection bijective), impossible. Hence pairwise disjoint interiors and distinct cells uniformly.

## 3. Coverage is exact, not only up to lost volume

The set of possible full-dimensional parent convex hulls of subsets of U is finite. Suppose arbitrarily small ρ permit failure of coverage by qualifying parent cells. Pass to ρ_j→0 with an identical family of selected parent hulls (finite). Their union is a closed proper subset of F. Some relatively open subset of int F is uncovered, and one can choose q there avoiding every convex hull of lower-dimensional parent subsets. (Finite union of lower-dimensional closed sets has empty interior.)

For all sufficiently small ρ_j, the upper point p_j at projection q exists and converges to q: convex hull of the projections of any nearby representatives from all F clusters approximates F, so q remains interior. A convex combination at q of those representatives has height at least h−ρ_j, and every P' point height≤h+ρ_j. Take an actual facet G_j containing this upper point. By Carathéodory in its (d−1)-dimensional hyperplane, express p_j by ≤d actual touching vertices (pad zero weights), pass to subsequence of fixed parent indices and convergent weights. In limit, q is their old parent convex combination; strict old support gap forces all outside-F weights zero. Since q avoids every lower-rank parent hull, the F parents present must span H. Thus G_j is qualifying and q lies in its actual fixed parent cell in the supposedly uncovered family, contradiction. This gives uniform exact coverage by the finite family.

## 4. Intersections are face-to-face in relative GP

For any two distinct full-dimensional parent convex cells with disjoint interiors, if they meet there is a weak separating hyperplane in H containing their intersection. Each cell lies in one closed halfspace, and its part in the separator is an exposed proper face. By old relative GP, that separator contains at most d−1 old vertices altogether (dimension d−2), and these are affinely independent. The two cell-face convex hulls of subsets of this independent stock meet exactly in the convex hull of their common vertices by uniqueness of barycentric coordinates. This common subset is a simplex face of each exposed face, hence a face of both full cells. No boundary overlap of unrelated coplanar parent diagonals can occur under this GP hypothesis. Coverage ensures each original extreme vertex of F belongs to a cell (cannot be generated by other old vertices). Taking all faces of the cells now gives the claimed geometric subdivision.

If old relative GP is dropped, §§2–3 still prove full-rank parent convex cells tile F with disjoint interiors, but face-to-face intersections and the sharp count below are not asserted for that nonconforming situation. If P' is simplicial, each actual qualifying facet has exactly d vertices and uses d distinct parents; conversely each corresponding simplex cell labeled by those parents occurs once.

## 5. Exact sharp upper bound in dimension 4

For old 3-dimensional facet F with k vertices and every four affinely independent, any geometric triangulation by these original vertices has t tetrahedra. Boundary of F already simplicial, with f1^b=3k−6 edges and f2^b=2k−4 triangles (Euler sphere triangulation). Let e_i,f_i be interior edges and triangles. Euler formula on 3-ball:
k−(3k−6+e_i)+(2k−4+f_i)−t=1.
Tetrahedral triangle incidence gives 4t=2f_i+2k−4. Therefore
t=e_i+k−3≤binom(k,2)−(3k−6)+k−3=(k−2)(k−3)/2.
Equality iff triangulation contains all unordered pairs of old vertices as edges.

For arbitrary nonsimplicial P' our parent cells form a polytopal subdivision as above. It admits a triangulation without new vertices, compatible on all faces, for example the standard pulling construction with common total order of old vertices: recursively cone the minimum vertex of each cell to consistently pulled facets not containing it; by induction restrictions on shared faces use the same order and agree. Each full parent cell contributes at least one tetrahedron. Therefore number of qualifying actual facets is at most the same sharp bound even for nonsimplicial replacements. For k=d=4, result is exactly one, agreeing with T1950; for larger macros the possible multiplicity is genuinely quadratic in parent count, independent of how many descendants each receives.

## 6. Sharp bound attained with actual rational INSCRIBED stocks

For every k≥4 take k distinct positive rational parameters t_1<...<t_k, and set
D(t)=1+t²+t⁴,
u(t)=(2t,2t²,1−t²−t⁴)/D(t)∈S²,
h(t)=t³/D(t).
These are rational. Every four distinct positive-parameter u points affinely independent: if affine hyperplane contained four, its equation multiplied by D is a nonzero linear combination of 1,t,t²,t⁴ (these span constant and three coordinate numerators). Degree≤2 cannot have four roots, and degree4 with four positive roots cannot have its t³ coefficient zero because that coefficient is minus leading times positive root sum. Thus old F=conv u_i is full-dimensional in R³, every site extreme on unit sphere, boundary simplicial. Embed as (u_i,0) on S³ and add guard (0,0,0,−1); old full-dimensional inscribed 4-polytope, F its equatorial upper facet.

First examine ordinary scalar upper lifting h(t_i) over u_i. For four selected indices i<j<r<s, their unique affine interpolation L(x) in R³ satisfies
D(t)[L(u(t))−h(t)] = [1/(t_i+t_j+t_r+t_s)] (t−t_i)(t−t_j)(t−t_r)(t−t_s).
Indeed left side is a polynomial in span {1,t,t²,t³,t⁴} with t³ coefficient −1 and zeros at the four selected t, forcing nonzero degree4 and shown positive leading coefficient. For upper support, all other heights must be strictly below affine interpolation, i.e. polynomial positive at all other t. Since the quartic product is negative precisely in intervals (t_i,t_j) and (t_r,t_s), exactly those quadruples with indices
(i,i+1,j,j+1), j≥i+2
give strict upper tetrahedral facets. Count = (k−2)(k−3)/2. This shows all pairs triangulation size sharp.

To keep actual refined stock on S³, use one rational daughter per old parent via sphere chart
p_i=( (1−δ_i²)u_i/(1+δ_i²), 2δ_i/(1+δ_i²) ),  δ_i=ε h(t_i)/2
for small positive rational ε. Exact norm one. Spatial projection u_i+O(ε²), new height ε h(t_i)+O(ε³). Scale last coordinate by1/ε for support tests; actual refined parent data converge to previous strictly lifted stock. Every indicated strict upper tetrahedron and its affine rank persist by continuity of interpolation and finitely many strict outsider margins. A supporting hyperplane in actual 4D through these four has near equatorial normal and excludes fixed guard below (strict). Thus all indicated tetrahedra are actual strict facets of rational inscribed 4-polytope. For arbitrarily small ε, parent subdivision theorem gives upper count and no extras beyond this catalogue. Hence sharp k bound valid even under actual rational inscribed perturbation of an inscribed old nonsimplicial facet. This construction uses only singleton daughter clusters, showing multiplicity here originates old facet complexity, not daughter cloud count.

## 7. Native exact controls

check.js uses fraction-free Bareiss homogeneous determinants and integer rational sphere charts, independent physical facet tests (no symbolic leading-error numerical tolerance). Nine sharp banks k=4,5,6,7,8,10,12,16,20, each ε=1/10000, exact all-parent upper facet counts 1,3,6,10,15,28,45,91,153. 7,496 candidate tetra sets, 42,784 actual outsider determinant signs, 88 exact sphere norms, every sharp triangulation contains all old pairs. Twenty arbitrary different-size cluster banks (k=5..9, one/two rational daughters each, distinct random small four-coordinate perturbations), 608 actual facets and 122 full-rank parent tetrahedra, exact parent coverage in each. Five intentionally nonsimplicial cofacial stocks give one full parent cell with all k parents. For every parent tetra triangulation (29 banks), independent exact volume sum equals old F volume, pairwise interior separation by actual tetrahedron separating axes (17,668 pair tests), each old facet boundary triangle once and internal triangle twice, Euler relation and upper bound verified. 7,747 exact old relative GP determinants checked. All arbitrary banks succeed at fixed K=100000, no claim of asymptotic optimal perturbation threshold. The theorem is uniform analytically; finite controls merely independently verify physical instances.

## 8. C6 significance and limits

A recursive perturbation of an old arbitrary GP facet does not permit arbitrary proliferation of full-rank transversal incidences: they must tile one actual geometric parent facet, sharp count controlled by its old vertex count. For old simplicial polytope, this reduces to exactly T1950. This constrains only full-rank parent contacts. Repeated-parent facets supported by old lower-dimensional faces remain capable of genuine high multiplicity (earlier T1995/T2735), and nothing here closes the original unrestricted inscribed 4D independence-rate question or four/five-dimensional no-simplex-facet conjecture.
