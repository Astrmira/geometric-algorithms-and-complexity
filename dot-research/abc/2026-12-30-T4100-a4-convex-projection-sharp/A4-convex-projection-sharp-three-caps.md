# A4: sharp three-cap pair count for fully convex horizontal projections, all n≥6

## Main result

A downward cap means a closed halfspace z≤a x+b y+d with common vertical orientation. Let N_3^↓ count unordered pairs contained in some cap of at most three labels. Consider actual generic three-dimensional stocks whose horizontal projections are in strictly convex position (all are projection-hull vertices, no three collinear), and no four lifted points coplanar.

For **every n≥6**, the exact maximum in this subclass is

    max N_3^↓ = 4n−9.

The preceding directional counting packet A4-directional-three-cap-pair-bound gave the universal upper 4n−9 in this subclass, without sharpness beyond a six-point bank. The new proof constructs a sharp stock at every size by an ear insertion preserving all previously shallow pairs and adding exactly four. Coordinates can be rational, hence integer after common scaling. No assertion about arbitrary projections, weighted downward depth δ↓, or the original K=3 LP gap value follows.

For n=5 and n=4 the count cannot exceed the number of pairs, so the formula is not asserted. The proof starts at n=6 where 4n−9=15 is feasible.

A separate small refinement to the general direction-sensitive count is also obtained: for n≥5 and exactly b=4 horizontal hull vertices (with generic projections), N_3^↓≤6n−19, rather than merely the global 6n−18; see §5.

## 1. Equivalent lower-triangulation union in convex projection

All labels are visible on the lower hull when their horizontal projections are convex-position vertices. The same is true after deleting any one label. Let T be the lower triangulation on the original convex polygon, and T_-j on deleting j. Then N_3^↓ counts exactly the union of the undirected edge sets of T and all T_-j.

Proof: a strict two-cap pair is a lower edge when both endpoints are lower-visible, by the slope-segment argument in the previous directional count. A strict first-three cap containing pair p,q becomes a strict first-two cap on deleting its third label, so p,q is a lower edge in that deletion stock. Conversely every original or singly-deleted lower edge has a slope exposing those two endpoints ahead of the rest of that stock; restoring the one deleted label gives a cap of size at most three. Strictification preserves finite closed cap traces, hence does not change the conclusion. The same argument proves this equivalence in the stated generic boundary conditions without assuming any particular metric in the projected plane.

The count upper can in this subclass also be verified directly: T has 2n−3 edges. On deletion j, T_-j has 2n−5 edges and retains all original edges except the deg_T(j) incident to j. Thus the number of edges newly added to the union by that deletion is at most deg_T(j)−2, and summing gives

    N_3^↓ ≤ (2n−3) + Σ_j(deg_T(j)−2) = 4n−9.

All statements here refer to actual regular/lower triangulations, not an arbitrary abstract triangulation assigned independently to each deletion.

## 2. Explicit six-label base

Take integer points in their cyclic projection order

    (1,1,−29874),
    (4,16,20245),
    (7,49,11344),
    (10,100,36399),
    (13,169,6082),
    (16,256,43993).

The horizontal parabolic projections are strictly convex, and the six lifted sites have no four coplanar. Exact lower-triangulation facets and independent strict two-/three-cap enumeration for these coordinates give all 15 pairs shallow at threshold three. The base lower facets, numbered 0 through 5 in the displayed order, are {0,1,2}, {0,2,4}, {0,4,5}, {2,3,4}. An independently certified list of strict top-three label sets at suitable slopes is 012,014,015,023,024,045,123,234,245,345; their pair union is all 15. The companion replay prints every deletion-edge set and checks every one of the 15 pairs by a direct affine feasibility test. Thus this is an explicit actual integer six-label base, not a generic claim about possible triangulation combinatorics.

## 3. Ear insertion lemma

Suppose P has n≥6 sites in the required generic convex-projection model. Every triangulation of a convex polygon has an ear vertex i of degree two (e.g. the dual tree of its n−2 triangles has a leaf, whose triangle has two boundary sides). Choose such an ear of the ACTUAL lower triangulation T. Denote its two projection hull neighbors by l,r in cyclic counterclockwise order l,i,r, and let s be the next label after r in that order. Since n≥6 these are four distinct labels.

Write u,v for the projected coordinates of i,r, H_i for the height of i, d=v−u, and N for the clockwise 90-degree rotation of d. Insert a new projection

    u_new = u + ε d + ε² N,

and height

    H_new = H_i + K ε,

where ε>0 is sufficiently small and K is chosen as follows. For every plane through i and two other labels of P, let L(x,y) be its affine height function (projection noncollinearity ensures it is defined). There are finitely many. Pick a rational K strictly larger than all directional derivatives ∇L·d plus one; for example an integer strictly greater than the maximum of their absolute values plus one works.

### 3a. Actual convexity and general position

In projection cyclic order insert new label immediately after i and before r. Triples not containing new label are unchanged. Triples containing new but not i converge as ε→0 to strict old oriented triples, so stay strictly positive in cyclic orientation. For a triple containing i,new and another projected vertex w, the orientation from i through new toward w is

    ε det(d,w−u)+ε² det(N,w−u).

For w≠r the first coefficient is strictly positive by convex hull edge i→r. For w=r the first is zero and the second is ε² det(N,d)=ε²||d||²>0. Thus every cyclic triple is strictly positive for sufficiently small ε and the enlarged stock remains strictly convex in horizontal projection. In particular the new projection is outside the old edge i→r and fills a single triangular ear region. Deleting any original j≠i leaves the new projection inserted on the corresponding side of i's surviving successor (r if it survives, s if r is deleted); the new projection polygon is still the convex old deletion polygon plus that triangular region. This follows also from the strict cyclic orientation already proved.

For lifted quadruples containing new but not i, the limiting old quadruple is noncoplanar, hence remains so. For quadruples containing both i,new and two other old labels, the new point's height above the plane through i and those two labels is

    ε(K−∇L·d) − ε² ∇L·N.

Its leading coefficient is strictly positive by the choice of K, so it is nonzero for sufficiently small ε. All other old quadruples unchanged. Taking ε small enough for finitely many such conditions gives the required generic enlarged stock. Rational ε gives rational actual coordinates.

### 3b. Preserve every old lower triangulation for deletions except i

Consider any of the old stocks P or P\{j} with j≠i, so it contains i. For every actual lower facet plane L of that stock:

- If it does not contain i, L(u)<H_i strictly by genericity and the lower-facet sign. At the nearby new projection the new height remains above this plane.
- If it contains i, the same displayed height difference with leading coefficient K−∇L·d is strictly positive. This K applies since such a facet uses i and two other original labels.

A single sufficiently small ε works for the finite family of all these facets. Every old lower facet therefore remains an actual strict lower facet in the augmented version of its stock; no other old coordinate has moved. Conversely, in convex projection the lower triangulation covers the enlarged polygon. The old triangles already cover the original stock's projection polygon. The only newly uncovered portion is the triangle from inserting the new point along the successor edge of i. Thus exactly one new lower triangle is added, and all old lower edges persist. Equivalently, triangle counts rise by one, since both projection polygons are fully convex. This reasoning works for any old single deletion j≠i, including the deletion of r which changes i's successor to s.

After deleting i from the enlarged stock, the new label tends to the old i in all three coordinates as ε→0. The original stock has all projection orientation and lifted coplanarity signs strict, so for small ε the stock with i replaced by new has exactly the original lower triangulation T, under that relabeling. No limit equality is used as a comparison.

## 4. Preserve all old shallow pairs and add four

First, every old edge of T stays a lower edge of the enlarged stock. Every old pair made shallow by deletion of j≠i stays shallow because that deletion lower triangulation is preserved in the enlarged stock. Deletion of i was not needed for any additional original pair: its ear has degree two, so deleting i from T retains all other lower edges and adds exactly deg_T(i)−2=0 new edges. Therefore all intervals in the union description of §1 give all previously shallow pairs in the enlarged stock.

The following four actual NEW shallow pairs are distinct:

1. new with i, and new with r: boundary edges of the full enlarged lower triangulation.
2. new with l: after deleting i, the triangulation is T with i replaced by new. In particular l–new is a boundary edge.
3. new with s: after deleting r, this is the new projection boundary edge between the inserted label and r's surviving successor.

All are lower edges either with no deletion or with one allowed deletion, so each is a three-cap pair. None existed before the insertion. Hence

    N_3^↓(P_new) ≥ N_3^↓(P)+4.

If P attains 4n−9, the general upper for n+1 forces equality 4(n+1)−9. Use the six-label base and repeat. This proves existence of sharp rational stocks for every n≥6. One common integer scaling per finite stock preserves projection convexity, all lower comparisons and cap traces. The proof does not assert bounded coordinate magnitude across n or optimized bit complexity.

## 5. Separate refinement when projection hull has exactly four vertices

Use the earlier general upper

    N_3^↓≤6n−3b−9+Σ_(i∈H)(b−b_i).

If b=4 and n≥5, choose ANY one interior projection point p. It lies off both diagonals by projection general position. In a convex quadrilateral, deleting either opposite vertex leaves one of the two triangles separated by the other diagonal. Therefore on each opposite pair of vertex deletions, p lies outside exactly one of the remaining triangles. These give two distinct original-extreme deletions for which the projection hull of the surviving stock includes an additional vertex outside the remaining three, hence b_i≥4. For the other two deletions b_i≥3. For all non-projection-extreme deletions b_i=b. Thus the sum is at most 2, giving

    N_3^↓ ≤ 6n−12−9+2 = 6n−19.

This improves the generic bound by one already at b=4, whereas for b≥5 the previous 6n−2b−9 bound applies. This is a local finite counting refinement, not a global weighted-depth numeric result.

## 6. Independent replay

The replay starts with the explicit integer n=6 stock and performs exact rational ear insertions, scaling the entire stock by the positive denominator squared at each step so all coordinates remain integers. It chooses K above all exact rational plane slopes through the ear, and finds a sufficiently small dyadic ε by checking strict projection orientation, lifted noncoplanarity and the actual facet-preservation conditions across all one-deletion stocks. The analytic proof guarantees existence of such ε; the replay records actual successful scales and lower-hull certificates.

For each resulting stock, it enumerates all actual lower facets and single-deletion lower edges by exact orientation/height signs; it also directly computes all first-three cap traces by independent two-variable strict Fourier–Motzkin feasibility on several of the actual enlarged integer stocks. It checks that all old shallow pairs persist, the four named new pairs enter, and the total count is 4n−9. Separate quadrilateral-projection banks certify the two distinct boundary-deletion exposure events in §5. The replay does not rely on an abstract target triangulation guessed to be realizable. Coordinate heights and chosen dyadic scales may be large; they are actual exact witnesses rather than a claimed efficient asymptotic construction.

### Replay output

Run `node A4-convex-projection-sharp-three-caps-replay.js` and compare compact JSON. There are 13 actual nested stocks covering EVERY n=6,...,18, with exact pair counts 15,19,23,...,63. All 444 old-pair preservations across the 12 insertion steps and each named four new pair incidences are checked. The replay tests 83 candidate dyadic scales (successful k=7 for the first and k=8 for each subsequent actual insertion; this is only a finite bank observation), 1,362 old-facet preservation signs, 53,394 candidate lower-facet checks, and 1,516 independent true first-three slope feasibility instances with 142,786 exact strict one-variable eliminations (full direct cap check at sizes 6–12 and 18). Largest coordinate magnitude bit length in these controls is 206. It also checks 18 generic quadrilateral-projection stocks (sizes 5,6,8,11,14,18) for the boundary deletion refinement. Total 598 exact assertions plus the enumerated facet/feasibility sign checks. All coordinates are deterministically reconstructed from the explicit base and recorded insertion parameters; no floating search or guessed abstract realization is used.
