# Rigidity of the radial Abel method on unweighted cyclic polygons

The preceding A4-regular-Abel-positive-unbounded-winding theorem gives explicit positive radial carving for regular polygons and an angular-weighted cyclic variant. Can the same type of rotationally invariant nonnegative measure be retuned to the original unweighted vertex-count shaving for arbitrary cyclic polygons? The following complete rigidity result answers that particular method question negatively; it does not refute nonradial positive solutions.

Let P be a strictly convex m-gon on a circle, with all successive angular gaps Δ_i>0 summing 2π. Fix 1≤r<m/2 and consider the unweighted higher step-r carving target (ordinary r=1, original A4 r=2) with total m−2r and directed cap load max(0,min(ℓ−r,m−2r)) for a boundary arc of ℓ edges. Suppose a nonnegative line-null measure supported in P, invariant under arbitrary rotations about the circumcenter, realizes those exact loads. Then:

* If m≥2r+3, the polygon must be regular. Conversely every regular polygon admits the radial Abel measure.
* If m=2r+2, existence is equivalent to central symmetry of the cyclic polygon (not necessarily regular).
* If m=2r+1, existence is equivalent to the circumcenter being strictly in K_r, or every r-step boundary arc having angular size strictly less than π.

Consequently for original r=2 and all m≥7, the radial ansatz about the circumscribed center works **iff regular**. Even allowing a projective disk automorphism before applying a radial density, the unweighted method on a cyclic stock of size m≥7 works iff the polygon is projectively equivalent to a regular cyclic polygon (with the enclosing conic transformed accordingly). An anisotropic construction or a non-projectively-regular new method is necessary for arbitrary cyclic unweighted stocks.

## 1. Exact strict monotonicity of positive radial caps

Normalize circumcircle to the unit circle centered at O. Rotation invariance means the positive measure can be disintegrated as a nonnegative radial distribution, each positive radius having uniform angle (a possible atom at O can be included). For a directed cyclic arc of angle β∈(0,2π), the chord's signed central distance outward from O into that cap is c=cos(β/2); the cap is on the side through the arc midpoint beyond distance c. If c>0, its mass is
              C(c)=∫_{ρ>c} arccos(c/ρ)/π dν(ρ).
For 0<c_1<c_2 with C(c_2)>0 this is strictly decreasing: ν has positive mass on radii >c_2, and for all such radii the angular fraction is strictly greater at c_1 than at c_2. Thus no two distinct positive signed distances can have equal strictly positive cap mass even if the radial law has gaps or atoms. The strictness depends only on positive mass in the farther cap, not positive density everywhere.

A chord cap with c>0 always has mass strictly less than half total (every positive radius angular fraction <1/2 and center mass contributes zero). A cap with c<0 contains strictly more than half by rotation/reflection of the complementary positive-distance cap (the line-null condition makes their sum total). If c=0, line-nullness on that original chord excludes a center atom, so the cap mass is exactly half by symmetry. Therefore every target positive load below half total implies c>0 and determines that offset uniquely among all equal-load actual chords. A half-total load implies c=0.

## 2. Polygon rigidity from successive arc sums

When m≥2r+3, every (r+1)-step arc has target load 1 strictly below half total. Hence all these arcs have equal positive signed distances and equal angular lengths, by Section1. The angular sums Δ_i+...+Δ_{i+r} being independent of i imply Δ_i=Δ_{i+r+1}, by subtracting adjacent sums in the cyclic list.

For m=2r+3, gcd(m,r+1)=1, so all Δ equal immediately. For m≥2r+4 also consider every (r+2)-step arc. If m=2r+4 its target 2 is half total, so all these chords pass through O and their angular arcs are exactly π. If m>2r+4, their positive load2 is strictly below half total, so all their angular sums equal again by strict monotonicity. In either case the additional cyclic equality implies Δ_i=Δ_{i+r+2}. Together the two periods differ by one, hence all Δ_i equal (compose one step and the inverse of the other). Thus P regular for all m≥2r+3. The Abel theorem gives sufficiency.

If m=2r+2, the only positive nonfull cap loads occur at (r+1)-step arcs and are exactly half total1. Hence all such chords are diameters, v_{i+r+1} antipodal to v_i. This is exactly central symmetry. Conversely for such cyclic symmetry every shorter arc of ℓ≤r edges is strictly shorter than π, so all its cap distances are strictly positive. Take a uniform Euclidean disk of sufficiently small radius centered at O and total mass2, lying inside the polygon and all these forbidden cap complements. Every short-cap load is zero, every diametric half-cap load is1, and every longer cap is full2. This realizes the exact target (hence line-null ordinary A4 when r=2 and m=6). Central symmetry allows quite unequal successive angular gaps.

If m=2r+1, total is1. Every r-step cap has target zero; by the radial halfspace property it must have strictly positive offset, i.e. its angular arc <π. This is exactly O in strict K_r (center also inside P, since each shorter hull edge excluded cap has likewise positive distance). Conversely if all those distances >0, a sufficiently small positive-density centered disk of total1 in their complements gives every short cap zero and every complementary long cap full1, exactly the target. The case r=2,m=5 follows.

For a projective disk automorphism, its boundary remains cyclic and all chord triangle/arc incidences are preserved (finite projective action with no pole inside disk). If an arbitrary cyclic unweighted stock is solvable by first such a transform and then a radial measure, its transformed stock must be regular whenever m≥2r+3 by the preceding theorem. Conversely transform of a projectively regular stock to regular and pull back the Abel measure. This is a method-specific rigidity statement, not an obstruction to general anisotropic measures.

## 3. Exact controls

The standard-library verifier checks the periodicity implications using exact cyclic index connectivity for 493 (r,m) parameter pairs. It also gives literal rational circle coordinates for a nonregular centrally symmetric cyclic hexagon with every forbidden short-cap chord distance >1/100, and a nonregular cyclic pentagon with circumcenter in strict K₂ and the same small disk guarantee; all points lie on the unit circle by exact squares and all convexity/chord signed distance tests are rational. A second explicit cyclic pentagon is clustered in a small arc and has a forbidden ear with center on the wrong side, as exact signs verify. These are independent algebraic controls of the radius method boundaries.

The negative radial-method statement for nonregular m≥7 does not contradict any previous positive small perturbation solutions to A4: those transferred finite chamber weights need not be rotationally invariant. It makes precise why the weighted angular Abel density cannot by itself solve arbitrary unweighted cyclic arrangements.