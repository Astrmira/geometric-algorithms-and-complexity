# C6: Linear actual facet independence for the common translated crossed-quadratic architecture

This is a scoped negative theorem for the actual four-dimensional macro-lift, not merely for its designated edge-pair family. It explains why one simple way of using the new crossed palettes cannot yield polynomial suppression of facet independence.

## Statement and architecture

Fix m,k≥8 distinct ordered x_a,y_b such that all X_ab=x_a+y_b are distinct. Use the prescribed-abscissa quadratic palettes of the previous packet, with sufficiently large geometric Q-separation and arbitrary positive time scalings:
    h^X_a(v)=x_a²v²+B^X_a v+C^X_a,
    h^Y_b(v)=y_b²v²+B^Y_b v+C^Y_b.
For L large set
    g_L(d)=−2L(d−L)d,
    H_ab(d)=h^Y_b(d−L−x_a)+h^X_a(d−y_b)−x_a² y_b²+g_L(d)x_a.
Fix a real constant κ independent of L. At each of M≥3 distinct positive macro coordinates u_i, prescribe exactly this common local coefficient bank translated in partner time:
    H^i_ab(v)=H_ab((L+κ)/2+v−u_i).
Apply the arbitrary-partner quadratic macro lift with sufficiently small λ>0. We may take u_i>(L+|κ|)/2 to make all local positive-time pair activations accessible to positive partner coordinates and thereby guarantee vertexhood with helper groups, subsequently deleted as in that lift theorem.

Then the full actual facet hypergraph has an independent set of size at least
    M floor(ceil((m−2)/2)/2) floor(ceil((k−2)/2)/2)
    ≥ M(m−4)(k−4)/16
    ≥ Mmk/64.
In particular the independent ratio is bounded away from zero for this entire common-translation architecture. The stronger asymptotic local selection proportion is 1/16. We count all original points when the optional actual-vertex condition is used. There is no assertion here about independently designed group-specific palettes or general four-polytopes. All smallness conditions on λ are finite-stock-dependent; all largeness conditions on L depend on the fixed local data and κ.

## 1. Uniform confinement of all exposed INTERIOR local labels

Call (a,b) interior if a is neither first nor last x index and b is neither first nor last y index. It is in particular interior in the total abscissa order. Suppose such a label weakly minimizes H_ab(d)−ℓ X_ab for some real d,ℓ. Comparing to the two extremal y labels within its own row bounds ℓ above and below by their chord slopes. In a fixed row a the profile as a function of y is
    h^Y_b(d−L−x_a) + [−2d x_a²−B^X_a] y_b + constant.
The coefficients and abscissa gaps are fixed; thus both chord slopes have magnitude at most
    C[(d−L)²+|d|+1]
for an absolute C depending only on the local data. Likewise comparison to the two extremal x labels in its own column gives
    |ℓ−g_L(d)| ≤ C[d²+|d−L|+1].
These are necessary even for a weak exposed vertex (ties permitted). Consequently
    2L|d(d−L)| = |g_L(d)|
      ≤ C'[(d−L)²+d²+|d|+|d−L|+1].
Writing a0=min(|d|,|d−L|), b0=max(|d|,|d−L|), we have b0≥L/2 and b0≤a0+L. For L≥2 and a fixed larger constant, the right side is at most C'' b0². Hence a0≤C'' b0/(2L)≤C''(a0+L)/(2L), which for sufficiently large L bounds a0 by a fixed constant independent of d,L. Every exposed interior label is therefore in one of two uniformly bounded neighborhoods:
    d=L+Δ with |Δ|≤C0, or d=Δ' with |Δ'|≤C0.
This conclusion is for the full continuous real trajectory and all local lower hull vertices, not merely the marked activation times.

## 2. Nearest-coordinate Voronoi localization and absence of reflected mutual vertices

In the first neighborhood d=L+Δ, the within-row slope bound gives ℓ=O(L) uniformly for bounded Δ. Divide the full tilted profile by L². For every label (i,j) its limit is
    x_i²−2Δ x_i = (x_i−Δ)²−Δ²,
uniformly on any bounded Δ interval. Thus if a fixed interior label in row a remains weakly exposed along a sequence L→∞, Δ→Δ0, then x_a is a nearest x coordinate to Δ0. Let I_a be the closed one-dimensional Voronoi interval of x_a among the x coordinates. In particular, for any fixed positive separation η, sufficiently large L excludes exposing row a at any bounded Δ whose distance to I_a is ≥η. This follows by compactness, with a finite number of labels.

In the second neighborhood d=Δ', the column slope bound gives ℓ−g_L(d)=O(L) uniformly. Dividing H−ℓX by L², the gate exactly cancels in its x component and has leading remaining term −2Δ' y_j. Thus the limit is
    y_j²−2Δ' y_j,
and exposure likewise requires Δ' to lie arbitrarily close to the Voronoi interval J_b of y_b as L grows. Both conclusions hold for weak lower hull vertices.

Take alternate interior x indices A0 (1,3,5,... up to m−2 in zero-based indexing) and similarly B0. They have cardinalities ceil((m−2)/2), ceil((k−2)/2), and no two cyclically adjacent indices. Their closed Voronoi intervals are bounded and separated by positive gaps between any neighboring selected intervals (because at least one index is skipped). Choose a cut c in a gap between the two middle selected x intervals, so at least floor(|A0|/2) selected intervals are wholly on either side. Reflect the chosen y Voronoi intervals by Δ↦κ−Δ. At most one reflected selected interval meets c; of the rest at least ceil((|B0|−1)/2)=floor(|B0|/2) lie entirely on one side. Select those columns B and the opposite-side rows A. All retained respective intervals have a strictly positive distance from c (choose c in an open row gap, and discard a col interval if c is its endpoint). Let S=A×B.

For large common L, no selected interior label can be weakly exposed at BOTH partner times d and its reflection d'=L+κ−d, in the following precise sense: there do not exist a selected label exposed at d and another selected label exposed at d'. If both were exposed, Section 1 confines each to a bounded neighborhood of 0 or L. Since d+d'=L+κ, one is d=L+Δ, the other d'=κ−Δ bounded. By Section 2, Δ must be arbitrarily close both to a retained row Voronoi interval and to one of the retained reflected column intervals, impossible because those families lie strictly on opposite sides of c. The case with d,d' interchanged is identical. This excludes even pairs of selected vertices, hence every possible reciprocal exposed-edge activation, regardless of which particular edges occur.

## 3. Full local coefficient-stock independence on the alternate subgrid

Write H_ab(d)=A_ab d²+B_ab d+C_ab (uppercase A,B,C here are coefficient features). The actual local coefficient stock (X_ab,A_ab,B_ab,C_ab) has, after the invertible linear change
    (X,A,B,C) ↦ (X, −A/(2L), (B+L A)/L, C/L²),
the limit
    (x_a+y_b,x_a,x_a²−y_b²,y_b²).
Indeed A=x²+y²−2Lx,
    B=2L²x−2L y²−2x y²−2y x²+B^X+B^Y,
    C=L² y²+2L x y²+x² y²−L B^Y−x B^Y+C^Y−y B^X+C^X.
The limiting stock is affinely equivalent to the full Cartesian product of the two convex planar parabola polygons (x,x²),(y,y²).

For any candidate four labels in A0×B0 occupying at least two distinct rows AND at least two distinct columns, there cannot be a weak supporting hyperplane for the actual local stock when L is sufficiently large. Otherwise pass to fixed labels and convergent unit normals of the transformed stock; the limit is a nonzero support of the full-dimensional product, whose face is a product of factor faces, at least one factor proper. A proper face of either planar polygon is a vertex or a cyclic adjacent boundary edge. The chosen alternate labels contain neither a coinciding factor vertex across all those labels nor any adjacent pair, contradiction.

For a pure row, the local coefficient stock on that row is EXACTLY affinely equivalent, at every L, to
    (y_b,y_b²,B^Y_b,C^Y_b).
This follows by successive affine elimination: X gives y, A gives y² up to constant, B gives B^Y after subtracting y and y² terms, and C gives C^Y after subtracting y,y²,B^Y terms. For a pure column, the same elimination gives (x_a,x_a²,B^X_a,C^X_a) (A includes a linear −2Lx term). The reciprocal palette has B_b a negative multiple of Q_b^−1 and C_b a positive multiple of Q_b^−2, even after positive time scaling. With Q_b=S0^(k−1−b), an invertible feature scaling gives the homogeneous rows
    (1,y_b,y_b²,S0^b,S0^(2b)).
Every ordered five-row determinant has the same strictly positive sign for sufficiently large S0: expansion in the last two columns has unique highest power 2b5+b4, using the largest index in the last column and the second-largest in the penultimate column; its coefficient is the positive Vandermonde determinant of the first three y's with positive cofactor orientation. Only finitely many five-subsets are involved. We are free to enlarge S0 beyond the palette support threshold. Thus the row has the strict oriented matroid of the cyclic 4-polytope, and similarly the column. Every genuine supporting four-set of a cyclic 4-polytope consists of two cyclically adjacent pairs (Gale evenness); our selected alternating indices contain no such pair. General position also excludes any weak larger support. Consequently there is no weak support containing four selected labels in either pure row or pure column. Combining with the product limit, the set A0×B0, and in particular S⊂A0×B0, is independent against all actual full local-stock facets (in fact weak four-label supports).

## 4. All mixed facets excluded in the actual macro lift, not just designated 2+2

Use the exact macro lift of the preceding arbitrary-partner quadratic packet at fixed large L. For each macro group i its points have the form
    P_ib=P_i+λ X_b T_i+λ² W_ib,
where P_i=(u_i,F(u_i),u_i²), T_i=(1,V(u_i),2u_i), W_ib=(0,Y1_ib,Y2_ib,C_ib), and the local features encode H^i_b(v) through the invertible quadratic conversion. All selected labels from S have X strictly between the minimum and maximum X of this group.

Suppose for arbitrarily small λ>0 there is a supporting hyperplane of the full actual stock containing four distinct selected labels in at least two different macro groups. Pass to fixed labels, unit minimum support normals n_λ→n0 and intercepts c_λ→c0. Then its limiting macro support polynomial is
    f(u)=n0·(u,F(u),u²)−c0,
nonzero of degree≤4 (the four coordinate monomials have distinct degrees 1,3,4,2, n0≠0). Every occupied macro group is a zero. For any one selected label in that group, compare its actual support value with the labels at the two extremal local X's. Dividing the differences
    λ(X_b'−X_b)n_λ·T_i+λ² n_λ·(W_ib'−W_ib) ≥0
by λ and passing to the limit forces n0·T_i=f'(u_i)=0 by the two opposite strict X signs. This holds even for a SINGLE selected label in the group, because it is interior. Thus every occupied macro coordinate is a double root of f, and at most two groups are occupied.

There are exactly two groups i,j. The limiting macro support normal is necessarily the unique bitangent minimum normal of the earlier macro theorem: f is a nonzero multiple of (u−u_i)²(u−u_j)². The multiple is positive because M≥3 and the macro limiting support is a minimum at all third macro coordinates. Hence n0 is a positive multiple of the macro functional with Z coefficient +1 and with the specified (p,q). Now divide the same local comparisons by λ². Because the selected local X is interior, the quantity n_λ·T_i/λ is bounded by the comparisons with its two local extremes. Pass to a convergent subsequence. The result is that the selected label weakly minimizes the limiting local feature profile C−[w,B] after subtracting a linear slope in X. By the invertible partner conversion this is precisely the profile H^i_b(u_j) up to a positive scalar, and similarly each chosen label at j is weakly exposed for H^j_b(u_i). Their translated trajectory times sum to L+κ. This contradicts Section 2, since there can be no selected weak vertex at both reflected times. This excludes ALL actual mixed-label supporting four-sets, including 3+1 and 1+3, not only the 2+2 combinations guaranteed in the positive macro theorem.

A pure-group supporting four-set is also impossible: the finite λ>0 stock in that group is affinely equivalent to its local feature stock (X,Y1,Y2,C) via the invertible tangent-coordinate rescaling, and that stock is in turn linearly equivalent to the original local quadratic coefficient stock. The latter equivalence holds because both the time translation d=(L+κ)/2+v−u_i and the bitangent quadratic feature conversion are invertible linear maps on the three coefficient features, leaving X unchanged. The four local labels therefore cannot admit a weak support by Section 3. Finiteness establishes simultaneous exclusion of every candidate for sufficiently small λ.

Taking S identically in every group gives full actual independence of size M|S|, with |S|≥floor(|A0|/2)floor(|B0|/2)≥(m−4)(k−4)/16≥mk/64 for m,k≥8. The helper-then-delete argument if needed ensures all mk labels in each group really are extreme vertices; deletion does not change their coordinates if helpers are introduced before choosing small λ, and the mixed-facet argument is on the original stock, so applies after deletion.

## Scope

This theorem concerns a common crossed palette and partner-time translations with the reflected relation d_i(u_j)+d_j(u_i)=L+κ. It addresses the full true facet hypergraph of the associated thin finite macro lift, with local palette Q-separation and L chosen sufficiently large before λ sufficiently small. It does not rule out a finite intermediate parameter regime beyond those asymptotic requirements, independent per-group quadratic coefficients, different macro geometry, or the unrestricted original C6 conjecture.
