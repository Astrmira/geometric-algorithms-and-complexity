# No prescribed ordering or trajectory: a discrete curvature test

For a fixed D>0 write η=m^(−D). In the same q-ary table, suppose for ≥η of vertical fibres t there is a subset of ≥η of the horizontal labels at which the balls have one common radius R_t. Assume for **every triple** of their centres
```
 R_t / circumradius ≤ 1−η,
```
taking zero on collinear triples. Then query bits alone cost Ω_D(m²/log m). There is no given order or continuous interpolation, no diameter or arc length hypothesis and no compatibility across t. This condition is only sufficient. The conclusion still holds if the triple inequality is imposed only on triples of diameter ≤η R_t/100; in particular far triples may be arbitrary.

**Proof.** Fix an eligible t and write R=R_t. A single data point (height m, vertical leaf t) hits in every ball of this fibre, so the centres lie in a ball of radius R. By the singleton anchors the equal-radius centres are distinct. Subdivide a bounding cube into O(η^(−3)) boxes of diameter ≤δ R, δ=η/100, and keep a most populous box. A polynomial fraction remains. Let A,B be the ends of a longest chord of the selected set and e its unit direction.

Every chord line makes an angle ≤2δ with the unoriented line e. Indeed any two distinct chord lines sharing an endpoint have sine of their acute angle at most δ/2 by the triangle formula sin(angle)=opposite side/(2 circumradius). Collinear triples cause no problem. Join an arbitrary chord to AB via a chord from one of its endpoints to A, using only one comparison if the original chords already share an endpoint. Each angle is ≤δ. Hence scalar projection a onto e is injective and in that order the centres are c_i=a_i e+w_i with w_i perpendicular to e, and all transverse secant vectors v_ij=(w_j−w_i)/(a_j−a_i) have norm ≤3δ.

For a_i<a_j<a_k the usual second divided difference vector is W=(v_jk−v_ij)/(a_k−a_i). By the cross-product formula applied to e+v_ij and e+v_jk,
```
 |v_jk−v_ij| ≤ |(e+v_ij) × (e+v_jk)|
             ≤ (1+9δ²) |c_k−c_i| (1−η)/(2R),
 |W| ≤ (1+9δ²)^(3/2) (1−η)/(2R).
```
The first inequality holds because the transverse term e × (v_jk−v_ij) is perpendicular to v_ij × v_jk. For any data row x with a retained hit, |c_j−x|≤(1+δ)R. The second divided difference of F=|c−x|²−R² is exactly
```
 2(c_j−x)·W
 + ((a_k−a_j)|e+v_jk|² + (a_j−a_i)|e+v_ij|²)/(a_k−a_i).
```
The latter term is in [1,1+9δ²], the former has magnitude ≤(1+δ)(1+9δ²)^(3/2)(1−η)≤1−η/2. Thus the answer lies in [η/2,3]. Apply [the partial theorem](PATCH.md); its query-only reduction is valid because the common-hit bound holds for any realizing replacement data. This proves the assertion.

**Contrapositive.** For a sequence of equal-radius-per-fibre tables with b=o(m²/log m) query bits, all but <η of the fibres eventually have this property: **every** subset of ≥η of its labels contains a triple of diameter ≤η R_t/100 whose circumradius is <R_t/(1−η). In each such fibre, greedily removing these disjoint triples packs all but <η of the labels. This does not force near equality: much smaller circumradii are also possible. Nor does it prove the unrestricted bit lower bound.
