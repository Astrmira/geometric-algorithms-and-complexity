# A4 — higher-depth shaving obstruction and sharp uniform first-layer peel

## 1. Definitions and result

Use the preceding polygon-shaving definitions. For a convex m-gon V and its chord cap D_{j,L} hitting L consecutive vertices starting at j (maximal cap bounded by the chord v_{j−1}v_{j+L}), ordinary shaving asks for mass m−4 with upper cap capacity L−1. The stronger continuous version, proved on regular polygons and all m≤8 earlier, has equality for 1≤L≤m−3. It is still conjectural for unrestricted polygons; integer shaving is now false even at m=13.

A natural attempted recursion is to require deeper shaving at parameter z: total mass M_z=m−2z−2>0, and cap capacity max(0,L−z), clipped to M_z for large L. In the line-null version these are equalities on all chord caps (complementary cap capacities add to M_z). The ordinary problem is z=1. The z=2 problem uses total m−6, zero mass on all singleton and length-two caps, and the length-three cap mass 1 if nontrivial. Regular polygons admit such measures whenever z+1<m/2 by the earlier Abel/Radon law at θ₀=(z+1)π/m; the projection tail at a maximal cap of arc half-width (L+1)π/m is (L−z)/(m−2z−2), with truncation.

We prove two exact negative/positive facts for the following actual 9-vertex polygon: take x-coordinates

                    −48, −47, −32, −30, 10, 22, 28, 42, 45

and v_i=(x_i,x_i²) in increasing order (indices zero-based). Strict convexity is immediate or follows from all increasing-triple Vandermonde determinants.

* There is **no** z=2 shaving measure, even allowing arbitrary atoms. This is independent of the basic z=1 conjecture.
* The ordinary z=1 shaving measure **does** exist on this actual polygon. Among line-null ordinary measures that assign at least t mass to each of the nine specific inner-ear corner cells (defined below), the maximum possible common t is exactly 1/4. Thus the regular-polygon recursion of peeling 1/3 at every such corner is genuinely impossible here, despite feasibility of the original ordinary measure.

## 2. Universal first corner incidence geometry and the tempting but false recursion

Let K₂ be the core obtained by removing open singleton ear caps from K. Its boundary has E_i, the line between v_{i−1},v_{i+1}, with retained segment endpoints x_{i−1},x_i, where x_i=E_i∩E_{i+1}; this was proved for every strict convex V in the preceding m≤8 theorem. For m≥7 and 2≤L≤m−4, the maximal cap D_{j,L} contains corner x_i strictly if and only if its vertex block intersects the pair {v_i,v_{i+1}}.

Indeed if it contains v_i, a length≥2 consecutive block contains at least one of its two neighbors, and the other either also lies in the block or is an adjacent excluded chord endpoint. Along [v_{i−1},v_{i+1}], every interior point is then strictly contained. The analogous reasoning uses v_{i+1} and [v_i,v_{i+2}]. Conversely, if neither anchor v_i nor v_{i+1} is contained, a cap containing x_i would have to contain one endpoint of each of the two crossing segments (by convexity of the complement), hence both v_{i−1},v_{i+2}. A consecutive block excluding the two anchors and including both outer endpoints would have to traverse all m−2 other vertices, impossible for L≤m−4. In fact the corner is strictly outside in that case: one segment has both endpoints excluded, and cannot be the very boundary line unless that boundary is an ear chord (whose two cap sizes are 1 and m−3, outside this range). So the segment's interior has strictly negative sign toward the stated open cap.

A sufficiently small displacement of x_i into int K₂ preserves these strict signs, and lies in a full-dimensional eligible cell. In our actual generic stock no third chord passes through x_i, so this is a uniquely defined cell of the chord arrangement adjacent to x_i on its K₂ side. The nine cells are distinct (each has its own triple of consecutive length-two caps); all chord signs are fixed within each cell. For every nontrivial length L≥2, the block intersects exactly L+1 of the cyclic neighboring anchor pairs, so exactly L+1 such cells are included. For L=1 none are included; for L=m−3 all included because they lie strictly outside the complementary singleton cap.

Consequently if one puts common mass 1/3 in every corner cell, the residual ordinary cap requirement at lengths 2≤L≤m−4 is

                 (L−1)−(L+1)/3 = (2/3)(L−2),

and its residual total is (m−4)−m/3=(2/3)(m−6). Thus z=2 shaving would suffice for this simple uniform peel construction, and conversely a line-null ordinary solution containing that much common corner mass implies a z=2 solution by subtracting and multiplying the remaining mass by 3/2. This is exact also on the zero singleton caps and the clipped large complement cap L=m−3. But z=2 is not generally feasible, as the following concrete obstruction shows.

## 3. A sparse geometric dual and the sharp peel obstruction

On the actual parabola stock define the signed cap indicators

 D=1_{D_{4,3}}+1_{D_{6,3}}−1_{D_{3,3}}−1_{D_{5,3}}−1_{D_{7,3}},
 F=1_{D_{0,2}}+1_{D_{2,2}}+1_{D_{4,2}}+1_{D_{7,2}}.

Two pointwise inequalities have exact complete geometric certificates:

             D ≥0 on every full-dimensional cell of K₃,
             D+F ≥0 on every full-dimensional cell of K₂,            (A)

where K₃ is the further core excluding all length-two open caps. We use the inequalities off the chord lines; this is sufficient for line-null measures. verify.py enumerates every cell by the same complete procedure as the preceding integer-gap packet: inspect all 126 alternating diagonal crossings; every full-dimensional K₂ cell has a closure vertex of this type. Enumerate both rays and side perturbations of all incident lines at each crossing, with explicitly chosen integer multipliers making true rational signs exactly the intended infinitesimal signs. Exclude singleton ears and hull boundaries; deduplicate full cap bit patterns. There are 100 actual K₂ cells, 28 in K₃, and pointwise minima in (A) exactly zero. These finite tests are exhaustive rational geometric certificates, not sampled coordinates or approximate signs. All 126 crossings also have distinct normalized homogeneous triples, so there is no interior triple concurrence.

If a z=2 shaving measure is line-null, it lies in K₃ and places mass exactly 1 in each length-three maximal cap (its complementary length-four capacity is 2, total 3). Hence ∫D=2−3=−1 contradicts (A). For an arbitrary atomic or other feasible measure, first use the exact finite atom reduction to arrangement vertices and the simple-crossing fractional smoothing lemma from the preceding packet. That lemma applies here with the clipped capacities max(0,min(M_z,L−z)): for each pair of opposite chord caps with r and m−2−r vertices, these capacities sum to M_z, so their deficits split precisely the mass on the chord; independent local binary side assignments for at most two incident chords realize all deficits. The zero-cap constraints preserve the inner core. Thus any such measure yields a line-null one, contradiction. This proves full z=2 impossibility for this actual simple-crossing stock.

For any line-null ordinary shaving measure, ∫D=−2 and ∫F=4, since all length-three cap masses are 2 and all length-two cap masses 1. If every corner cell has mass at least t, subtract mass t from each (a proportional restriction, for example) to obtain a nonnegative residual. Each length-three cap originally includes four corner cells and each length-two includes three. Therefore the residual integrals are

             ∫D=−2+4t,  ∫F=4−12t,
             ∫(D+F)=2−8t≥0.

This proves t≤1/4, strictly less than the tempting uniform 1/3. The result concerns the specified equal minimum corner allocation, not every nonuniform allocation or every possible recursive scheme.

## 4. Exact attainability of the primary and the uniform 1/4 bound

The finite certificate.json supplies ten rational homogeneous representative points of full-dimensional K₂ cells with nonnegative rational residual masses. The verifier evaluates every point's exact cap and hull signs and checks all 54 maximal cap equalities after adding mass t=1/4 in each of the nine corner cells (using the preceding incidence identity whose nine resulting patterns are also verified actually realized in the arrangement). The total is M=5. Replace each residual representative and each corner representative by a sufficiently small positive area disk within the corresponding cell. This yields a line-null absolutely continuous ordinary shaving measure and achieves at least t=1/4 in every corner cell. Combined with the upper inequality, the maximum common t is exactly 1/4.

This is a physical convex polygon, not just circular interval incidences or a numerical LP. In particular it demonstrates that the failure of the uniform first-layer recursion does not entail failure of the underlying ordinary fractional shaving conjecture. All halfplane traces follow from the earlier maximal-cap reduction.

## 5. Controls

Pure standard-library verify.py enumerates 126 distinct rational alternating intersections, 1620 verified local sector visits, 100 K₂ patterns and 28 K₃ patterns; verifies both complete incidence inequalities; all nine corner patterns; ten exact positive residual support points (630 strict chord/hull signs) and all 54 rational cap equalities at sharp t=1/4. Data coordinates are large integers; preserve certificate.json raw decimal text. The original numerical candidate search is not relied on for either proof or acceptance.
