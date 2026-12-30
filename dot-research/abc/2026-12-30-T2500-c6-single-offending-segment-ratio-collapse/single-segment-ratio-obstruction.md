# Ratio obstruction for the single genuine offending-edge Minkowski repair

This strengthens selective-duplication-transfer.md for Minkowski addition of the single verified offending same-row segment direction w to the whole Q. Not only are most original vertices duplicated: the resulting facet transversal ratio is bounded above arbitrarily close to \(1/2\), hence this simple one-edge whole-polytope repair destroys near-one ratio. No corresponding ratio claim is made for adding a larger zonotope simultaneously, since it can introduce additional facets.

Let Q be a high-transversal transferred instance, original label count \(nM=k^HM\), k=6, selected full-coordinate varying line direction e, and auxiliary actual vertex count A bounded independently of M. Orient w so its leading ss quadratic tensor coefficient is positive. Let \(Q^+=Q+[-\mu w,\mu w]\), \(\mu>0\) arbitrary.

## 1. Original-only old facets in the negative-normal chamber
For an affine supporting score q with nonnegative orientation on Q, any original contact is interior in its suffix polynomial by the endpoint guard centers. Thus \(d^THd\ge0\). If it is zero, every contacted macro exposes its entire suffix fiber and its polynomial is identically zero. In particular \(q(p_i)=0\) and \(\partial_dq(p_i)=0\) at any contacted macro. Two different contacted macros would then have midpoint/cross inequalities in the edge-blocker addendum forcing \(e_{ij}^THe_{ij}=e_{ij}^THn_{ij}'=0\) exactly. In dimension two this means H is a scalar rank-one square perpendicular to their direction; since d is not parallel to that direction, \(d^THd=0\) forces H=0. The remaining affine q has \(\partial_dq=0\) and zeros at two macros not joined parallel to d, forcing q identically zero, impossible. Thus in the zero-Hdd case all original contacts belong to one macro. Its entire suffix fiber has affine dimension at most two (quadratic polynomial curve in t), so it cannot be an original-only facet of dimension four.

Therefore any original-only facet has \(d^THd>0\) and can be normalized to 1. Its suffix polynomials have at most two zeros per macro, so at least five original vertices of a facet involve at least three macros. The endpoint/midpoint/cross proof in the addendum applies without a simplex assumption in this positive-leading case: all contacted macro parents lie on one old line for sufficiently small δ, and q tends to the normalized square of that line. At least three macros implies a rich combinatorial line.

For any such line not parallel to e, \(q(w)>0\) for δ sufficiently small. Indeed the leading quadratic tensor of the chosen same-row w is a strictly positive scalar multiple of \(ee^T\), the remaining scaled mixed term lower order in δ. The limiting normal's quadratic part is a nonzero positive rank-one square with normal not perpendicular to e, hence evaluates strictly positively at the leading tensor. The finite original tuple inventory for each fixed M makes this conclusion uniform. This is a strict limiting sign argument, not a claim that every original label's full normal cone lies in the positive chamber.

Consequently every original-only old facet with \(q(w)<0\) has all macro parents on a line parallel to the selected full-coordinate direction e. As proved in selective-duplication-transfer.md, such a macro word must have all H letters equal. There are only k such macros, giving a set R of \(kM\) rare original vertices.

## 2. A cheap transversal after adding just this segment

Every vertex of the Minkowski sum is a sum of a vertex of Q and one endpoint of the segment; this follows by taking a generic uniquely exposing normal at that sum vertex. Each sum vertex has a unique such pair of summands unless the segment is trivial, because the exposing normal uniquely selects its two component supports.

Select the following actual vertices of \(Q^+\) (ignore any listed points which are not vertices):
* the preferred translation \(p-\mu w\) of every original p;
* the opposite translation \(p+\mu w\) for all rare original vertices \(p\in R\);
* both translations of every actual auxiliary vertex of Q.

This uses at most \((n+k)M+2A\) vertices. To verify it hits every facet, use the nonnegative supporting orientation of q.
* If \(q(w)>0\), the exposed segment face is its negative endpoint. Pick any original or auxiliary vertex of the corresponding Q face; its translated point is a vertex of the sum facet and is selected. If \(q(w)<0\), the exposed endpoint is positive. An old face containing an auxiliary vertex is hit by its selected positive translation. Otherwise it is an original-only old facet (since the segment contributes no dimension), and §1 says all its original macros are rare; their positive translation is selected.
* If \(q(w)=0\), the segment face is the entire segment. Within this exposed face of the sum, choose a generic perturbing linear score with positive evaluation on w, so it uniquely minimizes at the negative endpoint and at some vertex p of the old Q face. Such a perturbation exists: the open halfspace of positive evaluations avoids the finite pair-equality hyperplanes. It yields an actual vertex \(p-\mu w\) of the sum facet, selected whether p is original or auxiliary. This does not assume both translated endpoints of all old face vertices remain extreme.

Thus the displayed selection is a valid transversal.

## 3. Lower vertex count and ratio

The strict exposing normal annihilating w from the selective-duplication proof exists at each of the \((n-k)M\) nonrare original vertices. Small perturbations to either sign expose two distinct extreme copies in \(Q^+\). Every remaining original has at least one extreme copy, by choosing a generic uniquely exposing old normal. Copies of different old vertices cannot coincide (unique exposed pair decomposition). Thus
\[
|V(Q^+)|\ge(2n-k)M.
\]
Combining,
\[
\rho(Q^+) \le
\frac{(n+k)M+2A}{(2n-k)M}.
\]
For large H and large M (so the fixed auxiliary vertex bound is negligible), this tends to \(1/2\). The original ratio can tend to one by DHJ. This remains an obstruction to the single-segment whole-polytope step, not to a different local operation on G or to all ways of building a nonsimplicial-facet 5D polytope.