# Horizon-transversal complexity, hereditary gate cores, and weak-three coloring of arbitrary classical sewing

## 1. Actual insertion horizon and gate parameter

Let d≥3 and P be the convex hull of N distinct vertices in affine GP in R^d (every d+1 independent). Thus every subset of at least d+1 vertices spans a simplicial d-polytope, and vertices remain extreme in every substock containing them. Write α(P) for the maximum set of labels containing no whole facet of P.

Consider any insertion order of these vertices, starting with a d-simplex seed on the first d+1 labels, then P_i=conv(first i labels). Each new point p_i is strictly outside P_(i−1). Call an old facet visible if p_i is strictly beyond its supporting hyperplane, and beneath otherwise; no equality by GP. The facets of P_i consist of exactly the beneath old facets and the facets {p_i}∪R for horizon ridges R of P_(i−1) with one visible and one beneath incident facet. Here a ridge is the (d−2)-dimensional simplex with d−1 old vertex labels.

For completeness the horizon assertion has a direct support proof. A new facet containing p_i has d−1 independent old labels on its exposing hyperplane, defining an old exposed ridge R (there cannot be one more old label there by affine GP). In the old normal cone at R, its exposing form is a positive combination of the two old incident facet support forms (strictly positive coefficients because its old zero set is exactly R). Since its value at p_i is zero and both original signs are nonzero, those signs must oppose. Conversely any such visible/beneath ridge admits a positive combination of the two incident support forms vanishing at p_i, strict at every old nonridge vertex. This produces exactly the new facet; old beneath facets survive and visible facets do not. Equivalently the new facet link of p_i is exactly this horizon ridge family.

Let τ_i be the minimum number of preceding vertex labels required to hit every horizon ridge. Thus τ_i is the transversal number of the facet hypergraph of the actual vertex figure at p_i in P_i. (The figure is (d−1)-dimensional; its facets correspond to full facets containing p_i.) For the d+1 initial seed labels assign a bookkeeping value τ_i=1, not an assertion about their literal earlier figure. This artificial finite prefix makes the following exact bounds uniform. A d-simplex for d≥3 admits a weak two-coloring by splitting its d+1 vertices into two parts of sizes between 2 and d−1.

## Theorem A. Gate counting and universal low-complexity insertion bound

For every integer g≥1 and every such insertion order,
           #{i:τ_i≤g} ≤ (g+1) α(P).                          (1)
 In particular if all actual insertions have τ_i≤g, the entire final polytope is weakly (g+1)-colorable, with the explicit coloring preserving all older vertex colors.

Proof: call a vertex regular if included in the set τ_i≤g; exclude all other vertices. Initially weakly two-color the seed. Inductively maintain that every current facet whose vertices are all regular is not monochromatic in a palette of g+1 colors. For an exceptional insertion, every genuinely new facet contains that excluded vertex, and any retained old facet already satisfies the invariant. For a regular insertion choose a set H of at most g earlier labels meeting every horizon ridge. Choose the new color different from all colors of the regular earlier labels in H; a spare color exists because there are at most g. A newly formed facet with only regular vertices must contain some regular H-label on its old horizon ridge and hence is nonmonochromatic. Retained facets preserve the invariant. No old color is changed.

At the final hull each of the g+1 color classes of regular vertices is a true independent set in its facet hypergraph. Each size ≤α(P), proving (1).

If τ_(1)≤...≤τ_(N) are the sorted parameters, the artificial seed values are also ≥1, so apply (1) at g=τ_(i) to obtain i≤(τ_(i)+1)α(P), i.e.
 τ_(i) ≥ i/α(P)−1.
 In particular
 Σ_(i>d+1) τ_i ≥ N(N+1)/(2α(P)) − N − (d+1).
 Thus the total actual horizon-transversal complexity over **every** insertion ordering is Ω(N²/α(P)) whenever α(P)=o(N) and d is fixed. For a fixed g, if α(P)=o(N), only o(N) steps of any order can have small horizon transversal ≤g; for a polynomially small independence ratio this imposes a corresponding polynomial scale of horizon complexity. No assumption about near-neighborliness, facet count, or a preferred insertion order enters this theorem.

## Theorem B. Genuine hereditary high-gate core

Fix g≥1. Starting from P, repeatedly remove any vertex whose current link facet hypergraph has transversal number at most g, while the current hull has more than d+1 vertices. Stop when none remains or at a d-simplex. The number of removed labels is at most (g+1)α(P) for **any** such removal choices.

Proof: reverse the removal order to obtain a sequence of actual insertions starting from the final nonremoved convex hull. Exclude every seed label in this hull, without any requirement to color those labels. Every insertion is now a removed vertex and its horizon ridges are exactly its vertex-link facets in the corresponding pre-deletion hull. Each has gate number ≤g by hypothesis. The same spare-color induction as in Theorem A colors the removed labels with g+1 colors, with every facet consisting entirely of removed labels nonmonochromatic. This proves the asserted count.

Consequently if N−(d+1)>(g+1)α(P), the deletion process must stop before the simplex. It leaves an actual GP subpolytope P' on at least N−(g+1)α(P) vertices in which the link facet hypergraph of **every** vertex has transversal number strictly greater than g. Furthermore α(P')≤α(P): each original strict facet whose d vertices all survive remains a strict facet of the full-dimensional subhull, so an independent set of P' is also independent in P. This is a real large-core necessary condition on high-transversal stocks, independent of their combinatorial presentation.

## Theorem C. Arbitrary classical sewing in every even dimension is weakly three-colorable

More generally, for any actual simplicial convex insertion in which every visible old facet contains the same two distinct old labels u,v, the entire horizon ridge family is hit by {u,v}. A horizon ridge is a codimension-one simplex face of a visible simplex facet and removes only one of its labels, so cannot omit both u and v. Thus τ_i≤2, without requiring u,v to be universal, or even requiring the surrounding hull to be neighborly.

Classical Shemer sewing of a neighborly even-dimensional 2m-polytope, m≥2, through a universal tower F_1⊂...⊂F_m with |F_j|=2j has exactly this property. Its visible facet set is an alternating nested difference of the stars of the F_j, in particular a subset of the facets containing the first universal edge F_1={u,v}. This follows from the classical construction: Ido Shemer, Neighborly polytopes, Israel Journal of Mathematics 43 (1982), 291–314, Theorem 4.6, https://doi.org/10.1007/BF02761235 ; see also Ryan Trelford and Viktor Vígh, How to sew in practice?, arXiv:1102.4862, https://arxiv.org/abs/1102.4862 , §2 and the facet construction in §4. The latter explicitly derives that every new facet contains at least one vertex of the sewing edge. This old face-update fact is the input, not claimed as new mathematics.

Therefore starting from any weak-three-colorable seed, ANY sequence of classical sewing insertions (with completely arbitrary different universal towers at different steps) stays weakly three-colorable: choose for each added vertex a color different from those of the two gate endpoints, keep every earlier color, and apply the horizon property. A cyclic even-dimensional seed has such a coloring by properly coloring the cycle on its ordered vertices with at most three colors; its facets consist of disjoint adjacent pairs by Gale evenness. A simplex seed also does. Hence the entire classical-sewn family in all even dimensions ≥4 satisfies
                      α(P) ≥ |V(P)|/3.
 This is an exact structural architecture obstruction, not contingent on using one common lexicographic order or one fixed sewing edge/tower throughout.

Even mixtures of many gate-two steps with a small exceptional set cannot give small independence: by Theorem A, or by the excluded-core coloring argument, if b of the nonseed insertions are arbitrary exceptions and the seed is weak-three-colorable, then α(P)≥(N−b)/3. In particular to obtain α=o(N) one must use N−o(N) genuinely non-gate-two insertion steps, in any ordered presentation from a simplex seed. This does not assert that all generalized/extended sewing flags starting at singleton vertices have the gate-two property: such a horizon ridge can omit the sole common visible vertex, and the above simple proof does not cover them.

## 4. Exact rational physical controls

The standalone checker builds two entirely actual four-dimensional rational sewing stocks, six steps each from the five-vertex cyclic simplex seed, and one six-dimensional rational stock with three steps. At every step it enumerates actual facets by exact homogeneous determinant signs, enumerates all possible universal towers, chooses a deterministic tower (not the same at each step), and constructs the real new point as an affine-normalized rational lexicographic combination of the 2m tower vertices plus one spare vertex. Signs in successive tower groups of two alternate +,−,+,..., with the next spare sign continuing the alternation. For every old d-row subset the lexicographic first nonzero support coefficient is computed exactly, then a sufficiently small rational scale is chosen by exact finite sign comparisons. This yields an actual general-position point beyond precisely the classical sewing visibility set. The checker compares every actual new facet to the independent horizon-update enumeration, checks all old and new labels remain extreme, checks every horizon includes a gate endpoint, and checks the actual full facet coloring at every prefix. The two 4D tower sequences have first edges respectively
 (0,1),(0,2),(0,6),(1,5),(5,8),(5,9)
 and
 (0,2),(0,3),(1,2),(2,7),(3,4),(7,8).
 All six prefix facet counts are respectively 9,14,20,27,35,44. The 6D sequence has 16,30,50 facets. Literal rational homogeneous rows and all tower choices are archived.

A separate actual 13-point rational S³ GP bank is constructed by inverse stereographic coordinates; eight deterministic different insertion orders are tested. For every prefix the exact facet list is recomputed; the minimum horizon transversal is found by exhaustive finite enumeration of preceding labels; the final actual independent number is independently enumerated (8 for this fixed bank); and each threshold g=1,...,5's excluded-vertex color induction is verified on every prefix and the final hull. Several orders contain actual non-gate-two steps of gate size 3 or 4, guarding the exceptional-step logic rather than testing only successful classical sewing. The uniform sorted-sum bound is tested including the seed bookkeeping ones.

Run node check.js > replay.json and compare exact compact JSON with control.json. No numerical geometry assumptions or claims about arbitrary extended sewing are used.

## Scope and significance

Theorem C applies to completely arbitrary classical universal-edge sewing sequences, and Theorems A/B are more general actual geometry implications not requiring sewing. The main C6 monograph's first-divergence branching construction is a different architecture and can achieve independence ratio tending to zero; our bound does not contradict it. The original stronger polynomial-scale independence suppression remains open. The new theorem says any successful small-independence stock must have a large genuinely high-horizon core and cannot be produced mostly by classical local edge sewing, however its tower choices are varied.
