# C5 — saturated signed-cap unlockers force facet matchings; universal 242 signed triples for 16 convex 4D points

**Scope.** Convex-position ordinary affine geometry in R^d, all (d+1)-tuples affinely independent. A cap means a strict affine halfspace trace. Results also apply to the signed-cap family of actual GP paraboloid lifts of 3D points, which contains every bounded-ball trace. No general safe-five theorem, no H(16,3) resolution asserted.

## 1. Equality characterization of sharp minimal-nonface unlocking

Let T be an affinely independent minimal nonface of k vertices, 2≤k≤d, and |P|≥d+3. Set q=d−k+1. The preceding sharp projection theorem proves that single-vertex strict cap unlockers are exactly the essential projected vertices after collapsing aff(T) to 0, and at most q of them exist. Call T **saturated** if it has exactly q unlockers E. The affine general position condition now supplies a complete equality structure.

Choose a minimal support B for 0 in the convex hull of exterior projected points. Every essential element E belongs to B. Carathéodory gives at most q+1 support size. Every support of size ≤q would yield a nontrivial affine dependence among at most k+q=d+1 original labels (a point of the exterior convex hull on aff(T)), impossible by GP. Thus B=E∪{b}, a full-dimensional q-simplex in the quotient with 0 strictly interior. Its q essential vectors E form a linear basis: a dependence among them would be a dependence among k+q original labels; equivalently a q-simplex containing origin in its interior has linearly independent q proper generating vectors. In this basis the remaining support point b has strictly negative coordinates β_i.

**Claim.** Every exterior point y not in E has all quotient coordinates strictly negative in this E-basis. If its coordinate vector α has some positive coordinate, set t=min_{i:α_i>0}(-β_i/α_i)>0. Then β+tα has all entries nonpositive and at least one zero. Thus 0 is a nonnegative linear combination of the projected b, projected y and those E vectors having negative residual coefficients, omitting at least one E vertex; normalize the positive coefficients to obtain a convex combination. This contradicts that every E vertex is essential. If α has no positive coordinate but some zero, cancel α using only E vectors with negative coordinates; this too omits a required E vertex. So all coordinates must be negative. Conversely if all exterior points not in E have strictly negative coordinates in that basis, each E vertex is essential: without it the corresponding coordinate is strictly negative for every non-E point and zero for the other E points; neither a mixture with a non-E point nor one using the remaining positive basis vectors can yield 0. The q elements E therefore exactly saturate the sharp bound.

Lift back to original affine coordinates. C=T∪E has d+1 affinely independent vertices. Each y outside C has projected expression −Σ_{e∈E} μ_e π(e), all μ_e>0. Hence 
    x=(y+Σ μ_e e)/(1+Σ μ_e) ∈ aff(T)∩conv(P\T).
The minimal-nonface property forces this intersection into conv(T) (otherwise some proper subset of T would fail being a face). In fact x lies strictly in the relative interior of conv(T), since an intersection on a proper subface would also contradict that proper subset being a face. Rearranging x's strictly positive T barycentric coefficients gives:
    every y∈P\C has, in the affine basis C,
    strictly positive coefficients on every t∈T,
    strictly negative coefficients on every e∈E.
The converse follows from quotient-coordinate characterization. Thus a saturated core has a completely fixed affine sign pattern for all outside labels. In 4D for k=2, it says precisely that every other sixth label completes a six-point affine circuit whose 2-side is the missing endpoint pair and whose 4-side is E plus that label.

## 2. Facet clique structure, and disjointness for noncomplementary types

For each t∈T, the d labels C\{t} form a facet. Indeed the barycentric coordinate for t vanishes there, is positive at all other vertices (including t itself), and the d labels are affinely independent. For distinct t these facets share d−1 labels, hence a ridge. They form a k-clique in the facet-adjacency graph. These are genuine facets, not just abstract admissible contact sets.

Now suppose two saturated minimal-nonface cores share any facet F. Name the old core C=T∪E, F=C\{t0}, t0∈T. The other core has form F∪{y}; since F is one of its saturation facets, y is one of its positive minimal-nonface vertices. If y=t0 the two cores coincide, and their classification is identical: choose any point outside C (one exists since n≥d+3); its nonzero barycentric coefficient signs specify the unique positive subset. Otherwise y∉C. By the old saturation sign pattern, in the unique expansion of y relative C the coefficients on T are positive and those on E negative. Solving that expansion for t0 expresses the old t0 (now outside the other core) relative to the other core F∪{y}. Its coefficient on y is positive, on every member of T\{t0} negative, and on every member of E positive. The new saturation sign characterization therefore forces its positive minimal nonface to be exactly E∪{y}, of size q+1=d−k+2; its negative unlocker set is exactly T\{t0}.

Consequently distinct saturated cores of the same size k cannot share a facet unless 2k=d+2. More generally, cores of distinct types can share a facet only if their minimal-nonface sizes add to d+2. In particular for k=2 and any d≥3, the two facets belonging to each saturated missing pair form a matching in the dual facet graph: no two such pairs use a common facet. If p_k counts saturated minimal nonfaces of a fixed noncomplementary type, then k p_k≤f_{d−1}. No analogous disjointness is claimed in the balanced case 2k=d+2 (involving the complementary type itself).

## 3. Consequence for strict 3-cap counts in convex GP R⁴

For n≥7 convex GP points in R⁴, write r for the number of nonedges and p for the number of saturated nonedges, meaning exactly three strict-three-cap unlockers. The preceding minimal-nonface theorem and connected-cap lemma establish:
* Strict two-caps coincide with hull edges.
* Every strict three-cap is either a triangular face or has exactly one nonedge pair.
* Every nonedge contributes at most three such nonfacial triples; if not saturated, at most two.

The simplicial 4-polytope relations are f_3=f_1−n=n(n−3)/2−r and f_2=2f_3. Let W count nonfacial strict three-caps and s_3 all strict three-caps. Thus
    W ≤ 2r+p,
    s_3=f_2+W≤n(n−3)+p.
The facet-matching theorem gives 2p≤f_3 as well as p≤r, so
    3p ≤ 2p+r ≤ n(n−3)/2.
It follows that
    s_3 ≤ n(n−3)+min{r, floor((n(n−3)/2−r)/2)}
        ≤ n(n−3)+floor(n(n−3)/6).
In particular for 16 vertices the exact signed-cap triangle count is universally at most 242 (208+34). This sharpens the previous elementary n(n−3)+r bound when r is large. It does not assert that 242 is achievable, and a count bound alone is not a safe-five theorem. The number f_3 is the actual tetrahedron facet count of the lifted convex hull, not a count of ordinary 3D Delaunay tetrahedra alone.

## 4. Exact physical controls

For each of the four integer physical 16-stocks' paraboloid lifts and the separate free 4D rational relaxation, reconstruct every true cap pair/triple and every tetrahedron facet by exact four-dimensional hyperplane determinant arithmetic (the independent signed structure source). Identify every missing edge with exactly three unlockers, then independently compute every outside point's affine barycentric coefficient sign in the five-label saturated core by BigInt five-row determinants (replace one row at a time). For each core test both actual facets belong to the hull facet inventory and do not occur in any other such core. The complete control results are:
| Stock | r | s_3 | p saturated | matched facets | outside points checked | barycentric signs |
|--|--:|--:|--:|--:|--:|--:|
|32-hole physical|33|201|11|22|121|605|
|22-hole physical|33|206|13|26|143|715|
|16-hole physical|32|208|13|26|143|715|
|14-hole physical|33|209|13|26|143|715|
|Free R⁴ relaxation|34|210|14|28|154|770|

All 64 saturation cores, 128 distinct actual facets, 704 outside points and 3520 exact affine barycentric signs pass, with 3584 exact determinants including each core orientation. The five structure inventories use actual integer coordinates and no numerical sign choices. For each, the computed nonfacial-triple count also satisfies W≤2r+p. The free R⁴ record is not claimed inscribed or a 3D physical ball stock.

Run node replay.js input.json. The checker reconstructs the hull/sign cap structure and verifies every saturation core independently; exact core and facet masks are recorded. The results constrain only the upper signed-cap family for ordinary ball triples, not arbitrary hypergraph traces. H(16,3) remains open.
