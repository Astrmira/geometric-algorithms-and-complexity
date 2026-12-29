# Reciprocal regular upper-cap triangulations and a pure rank-five sign criterion for C5 double unlockers

This is an exact structural characterization of ordinary Euclidean missing pairs with two specified single-deletion unlockers. It applies to distinct 3D general-position physical stocks (no four coplanar, no five cospherical), not arbitrary abstract realizations. It strengthens the previous noncrossing-chord description to a concrete coupled regular-weight system and a directly testable oriented-lift sign criterion. It does not settle H(16,3) or improve the 7/6 leading bound.

## 1. Two cap hulls from a shared planar projected point set

Fix two different original labels a,b with ab a true Delaunay pair. As in the previous inverted-facet package, invert about a, sending a to north and old north to a finite origin. In that chart b is a vertex of the ordinary convex hull Q_a. Translate this chart so b is the origin. Denote by y_i the remaining finite points, including old north; the label set has n−1 members, omitting a,b. Choose a strict supporting direction d at b, so d·y_i>0. Define
\[
 \lambda_i=d\cdot y_i>0,\qquad r_i=y_i/\lambda_i,\qquad w_i=\lambda_i^{-1}.
\]
All projected points r_i lie in the plane d·r=1. No three distinct r_i are collinear because b and those three original finite chart points would then be coplanar. The convex hull of the projected points is the section of the tangent cone of conv(Q_a) at b. Its vertices are exactly the extreme rays along the incident hull edges of b, hence its boundary cyclic order is exactly the link cycle of b (equivalently the link of ab in the augmented lifted Delaunay 3-sphere). There is no other projected point on the boundary between its vertices, by the three-point noncollinearity.

The new hull cap of conv(Q_a\{b}) visible from the deleted origin is described by supporting facet planes of form l·y=1 with l·y_i≥1 at all remaining points. The scaling is possible precisely because origin is strictly outside the support. Rewriting gives l·r_i≥w_i. On the planar domain each l·r is an affine height function and every affine height can be written this way. Thus the visible new cap is exactly the ordinary upper regular triangulation of the planar projected points r_i lifted to heights w_i. Each triangular upper facet corresponds bijectively to a true new visible cap triangle of the ordinary 3D deletion hull. General position means equality can hold at at most three finite chart sites for any such support; hence the upper triangulation is simplicial.

Now instead send old b to north: perform a second inversion about the translated origin in the a-chart. Old a becomes the new finite origin, the other finite chart points become y'_i=y_i/||y_i||². This is a Euclidean similarity of the direct original b-chart, and consequently ordinary convex hull facets and their visibility from old a are preserved. To check explicitly, first translate original a to 0 and write original b=v. For original x≠0,v, after the first inversion, translation by −v/||v||² and second inversion, its new point is
\[
 \frac{\|v\|^2x-\|x\|^2v}{\|x-v\|^2}
 =\|v\|^2\left(I-\frac{2vv^{\mathsf T}}{\|v\|^2}\right)
       \frac{x-v}{\|x-v\|^2}-v.
\]
The matrix in parentheses is an orthogonal reflection. The same formula extends to the old north label and the finite old a by their exact homogeneous images. This justifies using either chart without assuming their different coordinate frames coincide pointwise.

The planar direction projection after the second inversion remains exactly the same r_i because inversion scales along the positive ray from origin. The new heights for the second cap are
\[
 w'_i=(d\cdot y'_i)^{-1}=\lambda_i\|r_i\|^2=\frac{\|r_i\|^2}{w_i}.
\]
Hence both true visible caps are upper regular triangulations of the SAME planar point set, with the specific reciprocal constraint w_i w'_i=||r_i||² and positive weights. They are not a pair of arbitrary independent regular triangulations.

## 2. Exact equivalence with all double-unlocker chords

For a missing original pair pq with distinct endpoints from a,b, the previous general double-unlocker theorem says if both a,b unlock pq, its endpoints are actual link vertices and pq is a new hull edge after deleting b in Q_a, and also after deleting a in Q_b. Hence it is an edge of both upper regular triangulations just constructed. Conversely if missing pq belongs to both upper regular edge graphs, the corresponding edges are actual cap edges after each deletion. Each gives an affine support taking higher values at the two endpoints than at the other finite remaining sites; add a sufficiently small negative quadratic coefficient so that the old pole is strictly outside while all those finite separations remain. Inverse transformation gives a true original pair upon deleting the other blocker. The same argument in the exchanged chart gives the other single deletion. Thus both a,b unlock.

The precise result is
\[
\boxed{F_{a,b}=\{\text{old missing pairs that are common edges of the two upper regular triangulations}\}.}
\]
Here neither endpoint may equal old north; old north remains in the chart as a finite outside site. A missing pair cannot be an old Q_a convex hull edge, since an affine cap selecting it would become an ordinary old ball by adding a small negative quadratic coefficient. Therefore when a missing pq belongs to the new visible cap, it is a genuine newly created hull edge and not a retained boundary edge. All these chords lie on actual link vertices, as already proved.

A useful extra property is that the two upper triangulations share no projected INTERIOR vertices. Suppose r_i is nonextreme, so r_i=Σ_j μ_j r_j is a convex combination of other projected points with nonnegative weights summing to one. Since d·r_j=1 and the combination has distinct positively weighted points, the Euclidean triangle inequality is strict:
\(\|r_i\|<\sum\mu_j\|r_j\|\).
If i appeared as a vertex on BOTH upper hulls, upper supporting planes through its lift would give w_i≥Σμ_j w_j and w'_i≥Σμ_j w'_j. Multiplying and applying Cauchy–Schwarz to the positive reciprocal weights gives
\[
 \|r_i\|^2=w_iw'_i\ge(\sum\mu_j w_j)(\sum\mu_j\|r_j\|^2/w_j)
 \ge(\sum\mu_j\|r_j\|)^2>\|r_i\|^2,
\]
a contradiction. Every extreme planar vertex appears on both upper hulls, so their shared vertex set is exactly the link polygon's vertices. Also any edge common to the two upper regular triangulations survives in the upper subdivision for every convex interpolation t w+(1−t)w', t∈[0,1]: choose upper supports exposing that edge in each weight column and combine them, preserving strict outside gaps. This does not assert the interpolated upper subdivisions remain simplicial at every intermediate t.

## 3. A crossing-only characterization with full metric and sign versions

Let pq be an old missing pair whose endpoints are actual link vertices, and consider either single one of the upper weighted triangulations. For any segment uv on projected sites with both endpoints distinct from p,q and whose relative interior crosses the relative interior of pq, define the common crossing projection
\[
 r_*=\alpha r_p+(1-\alpha)r_q=\beta r_u+(1-\beta)r_v,\quad 0<\alpha,\beta<1.
\]
The edge pq occurs in that particular upper regular triangulation iff, for EVERY such crossing segment uv,
\[
 \alpha w_p+(1-\alpha)w_q>\beta w_u+(1-\beta)w_v.
\]
Necessity: an upper supporting plane exposing precisely the edge pq gives equality at those endpoints and strict gaps to all other lifts. At the crossing, its affine height therefore strictly exceeds the linear interpolation on uv. Such a supporting plane exists for an interior triangulation edge (combine supports of its adjacent facets; a boundary edge also admits a strict exposing upper support). Sufficiency: if a diagonal joining two planar boundary vertices is absent from a triangulation of the polygon, its relative interior passes across some actual edge uv of that triangulation. It cannot pass through another vertex, or follow some other edge, because of projected general position. The upper piecewise-linear concave envelope is at least the interpolated height on pq along the diagonal, because p,q are both exposed upper vertices. At its intersection with the actual upper edge uv, equality of those two heights would make the four lifted points coplanar (their two lifted segments would intersect). This is excluded by chart general position. Thus uv has strictly higher interpolated height at this crossing, violating the given condition. This proves the iff even in the presence of interior projected points that do or do not themselves appear on the upper hull.

Apply the criterion to w and w' simultaneously. By Section 2, pq is a double-unlocker chord exactly when both strict crossing constraints always hold. A missing pair cannot be a polygon boundary edge, so the diagonal criterion is the relevant case.

For a *necessary* scalar energy formulation, if both weight inequalities hold at a crossing, their positive interpolants on pq have larger product. Since
\[
 \begin{aligned}
 (\alpha w_p+(1-\alpha)w_q)(\alpha w'_p+(1-\alpha)w'_q)
 &=\|r_*\|^2+\alpha(1-\alpha)w_p w_q\|y_p-y_q\|^2 ,
 \end{aligned}
\]
the corresponding positive weighted segment variance of pq must exceed the analogous variance of uv at that crossing. The separate two inequalities are stronger; this scalar product test alone is not asserted sufficient.

## 4. Pure original rank-five oriented signs: no new metric arithmetic for crossing decisions

Let \(\chi(i,j,k,l,m)\) be the sign of the ordered five-row determinant of original homogeneous lift rows (1,x,||x||²), with the old north row included as one label. All these signs are nonzero by physical general position. Write \(\chi_{ab}(i,j,k)=\chi(a,b,i,j,k)\). Up to one common orientation sign, this is the planar projected triangle orientation of r_i,r_j,r_k: send a to the new north and b to finite origin, quotient by their two lift rows, and respectively retain the three spatial coordinates. All radial normalization scales are positive. Thus proper crossing of pq and uv is exactly
\[
 \chi_{ab}(p,q,u)\chi_{ab}(p,q,v)<0,\qquad
 \chi_{ab}(u,v,p)\chi_{ab}(u,v,q)<0.
\]
For every quadruple satisfying these two tests, the two upper-height crossing inequalities of Section 3 are equivalent to
\[
\boxed{\begin{aligned}
\chi(a,p,q,u,v)&=\chi(a,b,q,u,v),\\
\chi(b,p,q,u,v)&=-\chi(a,b,q,u,v).
\end{aligned}}
\]
Together with p,q being actual link vertices and pq an old missing pair, these finitely many sign tests are both necessary and sufficient for a,b to be unlockers in a real general-position physical configuration.

For exact sign bookkeeping, after swapping the first and last homogeneous coordinates to invert about a (determinant sign −1), translate b to finite origin (orientation preserving), and normalize finite lifts positively. The new a row is north, b row is (1,0,0,0,0). Expanding their ordered determinant gives the spatial 3×3 determinant of the three y rows; thus its sign is −χ_{ab}(i,j,k). Project into two Cartesian components of plane d·r=1, omitting a nonzero component of d. Let ω be the sign of the 3×3 change from spatial coordinates to the ordered triple (d·r,r_1,r_2). Then the homogeneous planar determinant D3(i,j,k) has sign −ωχ_{ab}(i,j,k). The first weighted determinant D4 on rows (1,r_1,r_2,w) becomes, after multiplying each row by positive λ, the matrix with rows (d·y,y_1,y_2,1); moving first coordinate of (1,y) to the last contributes sign −1, and choosing d·y plus two components contributes ω. The sign of det(1,y) on the four rows is −χ(a,p,q,u,v) by expanding the original a=north row. Therefore sign D4=ωχ(a,p,q,u,v). After the second inversion the two homogeneous swaps have total orientation sign +1, and projected directions unchanged; the corresponding w' D4 sign is −ωχ(b,p,q,u,v). The coefficient at p in the expansion of each D4 along its last column has sign −D3(q,u,v)=ωχ(a,b,q,u,v). Under proper crossing, the normalized affine dependence has the same signs at p,q and opposite signs at u,v. Multiplying the D4 sign by this coefficient sign exactly tests whether interpolated height pq is larger. Cancelling ω² proves the two displayed χ equalities.

A much shorter necessity-only proof follows directly from the old pair-glue lemma and a six-row circuit. In the ordered dependency on (a,b,p,q,u,v), quotienting by a,b yields positive coefficients on p,q and negative ones on u,v (reverse all signs if needed). If a positive and b negative, the positive side is exactly the known exact triple a p q; if b positive and a negative, the positive side is b p q. Either contradicts strict separation of intersecting convex hulls by the exact trace. If both a,b are positive, the positive side is the known exact four-set a b p q (old pair-glue since two completions), likewise impossible. Hence both are negative. The standard cofactors of a,b,p give the two stated χ signs immediately. If crossing uv were also a double-unlocker chord, the analogous argument with the roles reversed would force both a,b to have the opposite signs, impossible. Thus the new sign criterion's necessary part is a derived local consequence of the old exact four-set lemma plus full rank-five circuit separability, not a logically independent axiom of a complete oriented-matroid model. It is nevertheless a directly usable local sign clause and an iff test, which avoids a full regular triangulation construction when enough signs are known.

The ear version has no converse from link order alone: actual double-unlocker chords may skip a single link vertex without it being a third unlocker. In the 33 earlier stocks, 144 unordered two-blocker incidences have exactly two unlockers; 104 of these are single-ear shortcuts in their actual link cycle and 40 are not. Thus the third blocker conclusion specifically requires strong status or another valid criterion, not just consecutive p,c,q.

## 5. Two genuinely different exact replays

Use the same five data input groups in this order: blocker-planar-convex-cycle cycle-input.json (two stocks), ring-input.json (seven controls), then inverted-facet-strong input-1/2/3 (eight stocks each). All are literal physical integer stocks; no free weights or numerical-only configurations are used.

replay.js reconstructs the old complete inverted convex hull facets, and for each of ALL 2,707 unordered true pair edges a,b computes a strictly supporting direction d, exact integer homogeneous projected rows and the two lifted weight rows. In the relative chart let y_i=Z_i/E_i with E_i>0 and D_i=d·Z_i>0. Then the two weighted lifts have positive homogeneous rows
\[
 (D_i,Z_{i,1},Z_{i,2},E_i),\qquad
 (E_iD_i,E_iZ_{i,1},E_iZ_{i,2},\|Z_i\|^2).
\]
These encode w w'=||r||² exactly. It independently constructs each weighted upper triangle inventory and compares it with the actual visible deletion-cap triangles in the two original inversion charts. It separately checks projected polygon hull edges against the actual Delaunay edge link, verifies exact common upper edges against the original geometric deletion exposure sets, verifies interior upper-cap vertex sets disjoint, and checks the crossing-only condition for every missing pair of link boundary vertices. Thus it is an exact mathematical replay, not a numerical diagram optimizer or an algorithm performance benchmark.

Across the 33 stocks there are 481 inverted charts, 1,362,451 affine chart orientations, 44,447 strict supporting-direction and 44,447 reciprocal-product checks, 2,065,345 projected planar orientation determinants, 17,308,418 exact lifted weight determinants, 11,033,811 upper-facet side checks, 369,682 planar hull tests, 20,738 actual cap facet comparisons, and 13,554 exact link vertices/edges each. Interior-cap disjointness passes for all 2,707 true edges, with 900 and 1,329 interior-vertex incidences on the respective two sides. There are 4,073 missing link-boundary pairs tested by 118,789 actual proper projected crossings and 237,578 separate weight sign tests. The exact common upper-edge rule gives 759 unordered double-unlocker chord incidences across 553 nonempty blocker-pair groups; 2,154 other true-edge groups are correctly empty. All results equal the independently established original physical unlocker lists; not a single false positive or negative.

chi-replay.js does NOT construct inverted charts, rational weights or even either planar triangulation. It constructs old original empty Delaunay tetrahedra and exact pairs/triples directly by four-contact spheres, adds the cone from old north over the old triangular hull, recovers every true-edge link from the actual augmented tetrahedron list, caches the original ordered lift χ signs, and checks only the formulas of Section 4. Across the 33 stocks it computes 69,614 old affine orientations, 1,083,995 strict old sphere powers, 286,413 original lifted determinants, 1,921 physical Delaunay tetrahedra and 2,597 augmented facets. On all 2,707 true edges and again 4,073 missing link-boundary candidates, it computes exactly the same 118,789 crossings and 237,578 χ tests. The complete ambient double-unlocker lists match exactly: 759 accepted incidences, 3,314 rejected candidates, 553 nonempty and 2,154 empty groups. This verifies the pure-sign reduction independently of the two projected-weights constructions.

Run node replay.js and node chi-replay.js on each of the five input groups to regenerate results-1/2/3/4/5.json and chi-results-1/2/3/4/5.json respectively. All underlying predicates are exact BigInt determinants. The same inputs already have independent old physical catalogues and localized inversion deletion checks.
