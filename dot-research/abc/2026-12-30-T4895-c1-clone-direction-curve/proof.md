# Compatible straight-clone direction fields of bounded curve complexity have linear rich-contact nets

This is a restriction on a natural proposed bridge from rich empty sphere contact gadgets (C6) to simultaneous prefix/refinement gadgets (C1). It applies even to arbitrary physical point precision and arbitrary circle positions. In contrast to the preceding noncoplanarity obstruction, it treats base rows that are already coplanar and have genuine compatible straight clone directions, but whose global direction field has bounded one-dimensional algebraic complexity.

## 1. Setup and theorem

Let P⊂R³ be N distinct actual labels, with a family of empty sphere contact rows: every row is the set of all stock labels on an actual sphere, there are no stock labels strictly inside the sphere, and all other labels are strictly outside. For each label p suppose a nonzero shared clone velocity v_p is chosen. For every row F with center c_F, suppose there exist d_F≠0, L_F>0 and κ_F satisfying, for all p∈F,

    (p−c_F)·v_p = 0,       ||v_p||² = L_F,
    d_F·v_p = L_F,         d_F·(p−c_F) = κ_F.

These are precisely the sufficient straight-line coherent interval-clone conditions of the previous contact dichotomy packet. In particular all physical contacts of this row are coplanar normal to d_F. The conclusion below also holds under the weaker direct assumptions of tangency, a common physical plane, and the stated unit-direction plane relation; we phrase it in the natural clone-compatibility form.

Suppose the unit directions v_p/||v_p|| are covered by the images of at most g fixed-complexity one-dimensional rational parametrized curves on S², allowing constant point curves. Each nonconstant curve is defined on an arbitrary fixed real parameter interval with nonvanishing denominator, of the form

    t ↦ (f_1(t),f_2(t),f_3(t))/f_0(t),

where all displayed polynomials have degree at most b. No bound on the real coefficients, curve parameter intervals, location of the label stock, or ball radii is imposed. Neither injectivity of the parametrization nor disjointness of the curves is required. For the finite-direction-palette case take constant curves and b=1.

**Theorem.** The contact-row family of all rows of richness at least k has an actual strong transversal of size

    O(g(b+1) N/k).

The factor g(b+1) is absolute up to numerical constants. In particular if g,b are fixed and k→∞ this type of base contact gadget cannot have transversal Ω(N), as would be needed to transfer a rich full-log gadget across clone prefix scales. The theorem does not assert such an upper for arbitrary direction stocks, nor any upper for contact families with no compatible velocity field.

## 2. Planar empty-disk counting fact

For any n distinct planar stock points, consider exact boundary-contact sets of genuine empty disks (no point strictly inside and all other labels strictly outside). The sum of the sizes of distinct contact sets of size≥3 is at most 6n.

Indeed lift the planar stock to (x,y,x²+y²). An empty disk becomes a supporting plane from below; its ≥3 distinct circle contacts are noncollinear and determine a two-dimensional face of the three-dimensional convex hull. If the lifted hull is full dimensional, each such support is an actual facet, and the sum of vertex counts over all facets is twice the number of edges, at most 6n−12 by the planar polytope boundary graph. If the affine dimension drops, either all planar points are collinear (no ≥3 distinct circle contacts), or they are all on a common circle; any other circle meets it at at most two points, so at most one such full contact set needs counting. Small stock sizes satisfy the same weaker 6n bound. This counts distinct exact contact sets, not duplicated empty spheres. Thus choosing one actual label from every contact set having at least t≥3 points gives a transversal of size at most 6n/t.

The same fact applies to any affine physical plane in space: a true sphere intersects it in a circle, point or empty set, and a sphere empty of a three-dimensional stock induces an empty planar disk on its restriction to that plane. Even if the sphere center lies outside that plane, the projected-center disk radius is the usual sphere-plane section radius and the exact contact statement remains true.

## 3. Every row uses only boundedly many useful groups

Define unit velocity u_p=v_p/||v_p||. Along a particular row F, since ||v_p||²=L_F and d_F·v_p=L_F,

    d_F·u_p = sqrt(L_F)

holds for every contact p. Hence all these directions lie on one affine plane Π_F in velocity space (a latitude circle on S² or a tangent point); its normal d_F is also the normal to the true physical contact plane of F.

Assign each label in advance to one covering curve component that contains its unit velocity; overlaps between image curves cause no difficulty. For a component not entirely contained in Π_F, the defining plane equation in the rational parameter is one nonzero polynomial of degree≤b,

    d_F·(f_1,f_2,f_3) − sqrt(L_F) f_0 =0.

It has at most b distinct parameter roots and hence at most b distinct velocity values relevant to F. Constant curves of one point contribute at most one velocity value and are handled with this direction-class case, whether or not that point lies on Π_F. Thus the part of F assigned to all non-contained and constant components involves at most g max{1,b} distinct unit velocities.

If a nonconstant component is entirely contained in Π_F, then it has a unique fixed affine containing plane Π_C: its infinitely many unit directions cannot be contained in an affine line (a line meets S² in at most two points), so their affine span is two-dimensional. The row's velocity plane Π_F must equal Π_C. Consequently d_F has the fixed normal direction n_C of that component's plane, and every actual physical contact of the row is in a plane parallel to n_C-perpendicular. There are at most g such component cases.

Partition each actual row into at most H=g(max{1,b}+1) groups of these two types: one per distinct relevant velocity class in the non-contained/constant part, or one per contained nonconstant component. If row richness≥k, some group has at least k/H contacts.

## 4. A common transversal for both group types

For the first type of group, a single unit velocity u is shared by its labels. The tangent condition in Section 1 says

    (p−c_F)·u=0,

so all row contacts in this class lie in the same affine plane u·p=u·c_F. Partition the **whole** original stock by its actual normalized velocity u and, within each class, by the actual physical height u·p. This is a disjoint partition, regardless of the number of velocity values or height levels. In each planar subgroup choose a strong transversal of all rich empty-disk contact sets of size≥t=ceil(k/H), using Section 2. If some row has at least t contacts in one of these subgroups, its intersection with that subgroup is precisely an actual planar empty-disk contact set: every other point strictly outside the original sphere is outside the induced disk, and every subgroup label on the disk circle belongs to the original row. Our selected label therefore hits that genuine original row. Summing the planar-subgroup cost gives at most 6N/t for this first mechanism.

For the other type, take every nonconstant component whose directions lie in a fixed plane Π_C, with its fixed normal n_C; assign only labels in that component's chosen stock class. Partition this stock class by its physical height n_C·p. A row containing the entire velocity component in its Π_F has all its physical contacts in a plane parallel to these height planes. Its portion in the relevant component subgroup is again an exact planar empty-disk contact set (the actual sphere center may be out of the physical plane, which still gives a genuine disk section). Apply the same per-planar-subgroup transversal at size t. Summing over disjoint assigned components adds at most another 6N/t. Every rich row has a group of size at least t of one of the two types, hence is hit.

For t≥3, the union costs O(N/t)=O(HN/k). For t<3, taking all original labels already costs N≤3HN/k. This proves the theorem. Crucially the bound does not multiply by the **total number of distinct unit velocities**: a row uses at most the bounded number of velocity classes outside contained components, and all the stock classes are disjoint in the counting argument. Even a curve with enormously varying precision or parameter scale does not lose this property.

## 5. Consequences and limitations

The direction field in any compatible straight-clone rich gadget achieving τ≥cN at richness k→∞ must have growing one-dimensional complexity in the above sense: in particular it cannot take only finitely many directions or lie on any fixed finite collection of bounded-degree rational direction curves. Since the preceding contact theorem showed noncoplanar rows obstruct fixed tame interval clones, this is a further nontrivial restriction even among genuinely coplanar rich empty-sphere rows with coherent tangent motions.

The proof requires exact empty boundary contact sets (all other stock points strictly outside); it cannot replace ordinary thick or approximately circular traces by exact planar empty disks. It also does not cover arbitrary nonlinear shared clone curves merely from their first-order derivatives unless the displayed row direction-plane/coplanarity relations are known. A general two-dimensional direction stock on S², or growing-degree direction supports, need not obey this counting. The result is an independently useful method restriction, not a solution of either unrestricted C1 or C6.

## 6. True physical controls

The rational replay constructs three genuine 48-point stocks, each with eight empty ordinary spheres through six actual labels and 336 strict outsider misses. In every row the supplied shared clone velocities are tangent with equal norm and the unit velocities explicitly checked.

* A constant velocity palette gives physical planar height layers.
* A nonconstant rational unit-velocity circle is entirely contained in each relevant row's velocity plane; the physical row planes are parallel to its fixed normal.
* Three different fixed great-circle meridians are not contained in the row latitude, and each meets its six designated velocity labels in exactly two directions.

The planar subgroup routine independently enumerates exact rational circles through triples, checks every subgroup outsider sign, totals the actual empty-circle contact incidences, and chooses real labels to hit all rich contact sets. In the last small case the row richness is below the general k/H threshold, so it uses the theorem's trivial all-label branch rather than claiming a nontrivial rich bound. These controls verify the two grouping mechanisms on actual sphere-contact geometry, while the planar-lift and univariate root-count arguments prove the general result.