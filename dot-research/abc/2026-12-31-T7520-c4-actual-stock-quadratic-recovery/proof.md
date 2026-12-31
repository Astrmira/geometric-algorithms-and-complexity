# Closing the actual point-stock realization step for generic reciprocal-direction inventories

This is an elementary chart realization theorem, not a bound on the eight-point contrast. Unlike a direction-only metric check, its output consists of actual labeled planar points and two reciprocal metrics. It does not by itself enforce any desired ellipse ownership, separation margin, or a prescribed order type; those are separate tests on the restored points.

## Fixed physical edge as a gauge

Given n≥4 labeled sites, let their distinct projective chord directions be assigned in three indexed frames. Use one of the actual edges, say 01, as the common vertical angular anchor; every other base direction is represented by (1,−x_ij). The anchor pair is genuinely an edge. Normalize P₀=(0,0), P₁=(0,1), which is allowed by translation, scale, and alignment of the anchor. For each j≥2 put a_j=x_0j, b_j=x_1j, d_j=b_j−a_j. On the generic direction chart, all d_j are nonzero, all a_j distinct, and all remaining directions are nonvertical.

The two incident lines from P₀,P₁ uniquely force
P_j=(1/d_j, −a_j/d_j).
Thus the necessary and sufficient conditions for realizing the complete **base** inventory by one physical stock are the following binomial(n−2,2) quadratic identities, one independently for each 2≤j<l<n:

C_jl = d_j(x_jl−a_l)−d_l(x_jl−a_j)=0.

Indeed multiplying the coordinate difference P_l−P_j by d_j d_l gives (d_j−d_l, d_l a_j−d_j a_l). Its ordinary dot product with (x_jl,1) is exactly C_jl. The resulting vector cannot be zero because d_j≠0 and a_j≠a_l. If d_j=d_l its vertical component is nonzero, so C_jl cannot vanish; hence on the zero set, d_j≠d_l and the chord realizes precisely the asserted nonvertical slope. The root-star edges agree by construction. All admissible base stocks arise this way and are unique in this gauge. For physical directions only defined up to orientation the vertical anchor may be aligned to (0,1); a prescribed handed orientation type is independently checked by taking determinants of restored triples.

On its realizable generic open chart this is a rational graph on the 2(n−2) input star scalars. Its codimension among the binomial(n,2)−1 non-anchor slopes is binomial(n−2,2). The residual Jacobian in the nonstar variables is diagonal with nonzero entries d_j−d_l. No equation in this particular inventory is redundant: a sufficiently small independent change of just the corresponding x_jl violates that one identity and preserves all other identities and strict distinctness/order. This is an irredundant separated chart presentation, not a lower bound on arbitrary symbolic predicates. For eight sites there are 12 gauge-free star parameters, 15 independent quadratic identities and 27 non-anchor directions.

## All three frames and the physical points

Check the m=binomial(n,2)−1 anchor identities y_i+z_i=T x_i and any direction-domain exact tester for a common reciprocal metric. These force a,b,c real with a+c=T, ac−b²=1, a,c>0 and y_i=c x_i−b, z_i=a x_i+b for every non-anchor direction. Combining with the base quadratic identities produces an actual three-frame realization: the Plus and Minus point stocks are M₊P_i and M₋P_i, with
M₊=[[1,0],[b,c]],  M₋=[[1,0],[−b,a]].
Both preserve the anchor projectively, their determinant-normalized Gram matrices are [[a,b],[b,c]] and its inverse, and they send each physical chord to exactly the specified projective directions. Conversely a genuine common stock and reciprocal metrics aligned at edge 01 satisfy all these tests. The two auxiliary point configurations are images of the very same base points, not three separately reconstructed unrelated diagrams. In the isotropic T=2 case simply take y_i=z_i=x_i, a=c=1,b=0. Strict order type, angle-chart interval choices and ellipse trace/owner demands are not implicit consequences; evaluate each requested condition on the actual coordinates and transforms.

## Explicit small-noise repair with no extra horizontal gap assumption

Suppose |x_ij|≤M, M>0, and star data satisfy |d_j|≥s>0 and |a_j−a_l|≥s for j≠l. Require |C_jl|≤η<s² for all nonstar chords. Keep the two star banks and construct P_j exactly as above. There is no need to assume a separate lower bound on |d_j−d_l| or a numerical separation of restored abscissas: from
C_jl=(d_j−d_l)(x_jl−a_j)+d_j(a_j−a_l)
we get |d_j−d_l|≥(s²−η)/(2M). Hence, writing x*_jl for the actual restored chord cotangent,
x*_jl=(d_j a_l−d_l a_j)/(d_j−d_l),   |x*_jl−x_jl|=|C_jl|/|d_j−d_l|≤2Mη/(s²−η).
This is a simultaneous physical repair with no iterative matching and no dependence on the site count beyond feasibility of the stated chart.

For approximate three-frame data, obtain a reciprocal exact circle line fitting the originally supplied x,y,z with maximum y,z errors E. For instance the preceding chart theorem gives E≤C(F,M,s₀)(√(k²+ε)−k) when all tested radial residuals are ≤ε, anchor equations are exact, and the full base direction chart has minimum spacing s₀. Transform the restored P_i using this one line. Both transformed cot errors are ≤E+(q+k)·2Mη/(s²−η), because a,c≤q+k. Order is preserved if the relevant input direction spacings exceed twice their individual repair bounds. No assertion is made that a perturbed point stock obeys an additional user-specified order type or ellipse owner without its own margins/check. The explicit division gap and the independent quadratic checks are useful filters for G11, but the global solver has not used this filter in the reported certificate counts.