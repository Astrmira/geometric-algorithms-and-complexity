# Sparse-bin noisy-curvature crossing theorem: a precision-free transverse endpoint under polynomial local occupancy

This extends the exact-parabola chord-crossing theorem to **actual noisy projected curvature**, using the real graph error scale and bounded occupancy in short key bins. It applies to actual moving full-first-jet higher-type rank-two anchor groups, and to the repaired small-deformation horn subfamily, at all query directions. It does not yet cover arbitrarily dense narrow-key bins.

## 1. Abstract score and local occupancy assumptions

On a labeled stock take literal keys \((t,q,z)\) and a scalar error E. Suppose
\[
q=b(t)+e,\quad |e|\le C\epsilon,\quad |E|\le C\rho,\qquad \epsilon=\rho/s^2
\]
on a pointwise residual layer, where the fixed common t-interval is bounded and b is twice continuously differentiable with
\[
0<c_0\le b''\le C_0
\]
(or negative with magnitude bounded, after negating q). No uniform analyticity or precision assumption is made. Consider all scores
\[
 A t+Bq+C'z+D E-k,\quad |D|\le C_1,
\tag{1}
\]
with arbitrary other coefficients and thresholds and original absolute separation margin γ. These are exactly the signs after the physical radial-affine subtraction in the application below; E is not moved to its graph approximation. Fixed constants in the hypotheses enter all constants below.

Put \(U=2+\rho/\gamma\). Choose a sufficiently large fixed \(K_0\) and half-open t-bins of width \(K_0\sqrt\epsilon\). Suppose every bin contains at most M labels of the layer. This bound persists on every restriction. Equal keys are ordered by arbitrary consistent label order, not assumed absent.

We prove that for every fixed shallow depth L≥2 the number of co-hit pairs in tests of size at most L on any n-label restriction is
\[
O_L(n M U^c)\tag{2}
\]
for a fixed exponent c. The shallow-pair counting, packing and repair lemma of main \texttt{11-paired.tex} then gives test hitting cost
\[
O(R\ln(2+M U^c))=O(R[\ln(2+U)+\ln(2+M)]).
\tag{3}
\]
In particular polynomial occupancy in U makes the new logarithm summable under the bare first-moment budget.

## 2. True chord geometry for endpoints in separated bins

Use the total label order by increasing t. Call a pair of endpoints separated here if their t-bin indices differ by at least two, so their actual key separation is at least \(K_0\sqrt\epsilon\). Consider ordered endpoints
\[
t_1<t_2<t_3<t_4
\]
such that all four occupy pairwise separated bins. Write consecutive gaps a,b_0,c (the subscript distinguishes a gap from the graph function). The projected points are the true pairs \((t_i,q_i)\), not the approximating values \((t_i,b(t_i))\).

For any strongly convex scalar graph, chord height minus graph height at a middle point with left/right distances a,b_0 lies between \((c_0/2)ab_0\) and \((C_0/2)ab_0\), by comparing the second derivative against constant quadratics. Replacing both chord endpoint heights and the middle height by their actual values changes this by at most \(2C\epsilon\). Taking K_0 large, every such triple retains positive orientation, and the actual chord-height difference at \(t_2\) for edge (1,3) above point 2 is
\[
d_L\asymp a b_0.
\]
At \(t_3\), the actual chord for edge (2,4) lies above point 3 by \(d_R\asymp b_0c\). The two true projected segments intersect strictly inside both at \(t=t_2+\theta b_0\), with
\[
\theta=d_L/(d_L+d_R),\quad
\theta\lesssim a/(a+c),\quad 1-\theta\lesssim c/(a+c).
\]
Let \(\lambda_e,\lambda_f\) be the right-endpoint interpolation fractions of these crossing edges. Their difference is the exact identity
\[
\lambda_e-\lambda_f=(1-\theta)\frac{a}{a+b_0}+\theta\frac{c}{b_0+c}
\le C\frac{\min(a,c)}{b_0}.
\tag{4}
\]
Only the uniform separation relative to the actual error ε was used here. In particular arbitrary key-gap ratios and genuine noisy q heights are allowed.

## 3. Same-colour crossing trace obstruction

First form the graph of genuine separated two-label traces. Choose one witness (1) per edge, and colour it by sign of the coefficient C' (zero assigned to nonnegative) and by its left and right E values rounded into bins of width γ/(16 max(1,C_1)). There are O(U²) colours. For two crossing edges e,f of the same colour on four separated endpoints, interpolate all coordinates at the actual projected crossing in (t,q). Their first two affine features cancel exactly. If the two interpolated z values differ by Δz and E values by ΔE, the two opposite separated pair witnesses give
\[
C'_e\Delta z+D_e\Delta E\ge2\gamma,\qquad
C'_f\Delta z+D_f\Delta E\le-2\gamma .
\]
Because the C' coefficients have the same sign (including the zero case), this forces \(|\Delta E|\ge c\gamma\), with c depending only on C1. On the other hand their two endpoint E colours agree, so interpolation gives
\[
|\Delta E|\le\gamma/(16\max(1,C_1))+C\rho|\lambda_e-\lambda_f|.
\]
Therefore \(|\lambda_e-\lambda_f|\ge c'/U\). By (4),
\[
\min(a,c)\ge \eta b_0,\qquad \eta=c''/U\in(0,1/2].
\tag{5}
\]

A crossing clique of q edges on mutually separated endpoints has its left endpoints ordered before all its right endpoints: choose any common separator, and let L_i decrease and R_i increase as the left and right distances from this separator. For each adjacent pair of edges, (5) gives
\[
L_i-L_{i+1}\ge\eta(L_{i+1}+R_i),\qquad
R_{i+1}-R_i\ge\eta(L_{i+1}+R_i).
\]
In particular \(R_{i+1}/L_{i+1}\ge(1+\eta)^2 R_i/L_i\). Every interior ratio satisfies \(\eta\le R_i/L_i\le1/\eta\): use the preceding right-gap inequality and the following left-gap inequality respectively. Consequently every such clique has order at most \(C\eta^{-1}\ln(2/\eta)=O(U\ln(2U))\).

## 4. Remove the separation assumption on individual clique endpoints by the occupancy bound

Place all n labels in abstract strict convex position in their total t-order, including ties, and consider a same-colour pairwise crossing clique in this combinatorial order. Its edges have distinct endpoints. If any edge of the clique has both endpoints in the same or adjacent bins, then every other crossing edge has one of its endpoints strictly between that short edge's endpoints in the order. Those interior labels are in at most two bins of population at most M, so this clique has size at most 2M+1.

Otherwise each edge's own two endpoints are already in separated bins. Form a conflict graph on the clique edges, connecting two if any of their endpoint bins are equal or adjacent. Because all clique endpoints are distinct, a given edge has conflict degree at most 6M (each of its two endpoints sees three bins, each containing at most M labels). Greedy independent selection retains at least a \((6M+1)^{-1}\) fraction of the crossing clique. In this subclique all endpoints are mutually separated in their actual keys; in particular every combinatorial crossing is a true projected crossing by §2. Applying §3 bounds the original clique size by \(O(M U\ln(2U))\).

The Capoyleas--Pach theorem for chords of a convex polygon now gives O(n M U log(2U)) edges per colour, hence O(n M U^3 log(2U)) distinct two-trace edges. The theorem says a simple graph on n convex polygon vertices with no K+1 pairwise interior-crossing edges has at most 2Kn edges (both in the nontrivial extremal formula and when n is small). See V. Capoyleas and J. Pach, *A Turán-type theorem on chords of a convex polygon*, J. Combin. Theory Ser. B 56 (1992), 9--15, authors' paper https://www.renyi.hu/~pach/publications/chords.pdf. We use the theorem on the abstract order; actual crossings were needed only in the separated subclique proof, not assumed for every pair of edges. Shared vertices alone are not crossings.

For each co-hit pair of a trace of size at most fixed L, retain labels independently with probability 1/L. Its chosen witness becomes a genuine two-trace on the sample whenever both endpoints are retained and its at most L−2 other hits omitted, probability at least \(c/L^2\). This thinning preserves the occupancy bound and original margins. Apply the two-trace estimate to every sample restriction and take expectations, proving (2).

## 5. Bare first-moment endpoint in the polynomial-occupancy class

Use successive residual layers \(\rho_j=2^j\gamma\), with \(\epsilon_j=\rho_j/s^2\), and suppose at each layer the bin population obeys 
\[
M_j\le C(2+\rho_j/\gamma)^A
\]
for fixed C,A. Then (3) bounds its cost at absolute allocated threshold by \(O(R_j(1+j))\), using the main hereditary shallow-pair-to-packing theorem. If physical residual mean is \(\bar\delta\le C_0\gamma\), each positive dyadic layer has fraction \(p_j\le C2^{-j}\). Give absolute threshold shares proportional to \(2^{-j/2}\); each \(R_j\le C R2^{-j/2}\), and summing yields O(R). Boundedly many anchor groups may share thresholds equally, using their true fractions and the global mean, exactly as in the earlier moving-system assembly. Large residual groups relative to the local chart scale use their existing mean squared-distance payment. This conclusion has no precision/threshold relation or restriction on query directions; but the local polynomial occupancy hypothesis is substantive.

For actual moving full-first-jet rank-two cubic/quartic groups, the physical radial-affine construction of the previous higher-type anisotropic note gives E=O(δ) on the actual graph-anchor stock. Choose q as the curvature ordinate b'' direction that is uniformly nonzero and z the other actual tangent ordinate. Its hypotheses supply q=b(t)+O(δ/s²) and signed curvature bounded below on the common chart. Original normalized spherical queries become (1), with bounded E coefficient and completely unrestricted other coefficients; all original margins stay. Thus the theorem covers even the troublesome intermediate transverse direction in these local stocks when their t-bin populations meet the polynomial occupancy condition.

The exact real rank-one horn, or a repaired small-deformation horn sector, likewise has q=Z=T²+O(δ/s²), arbitrary other key U, and bounded affine radial residual. The same theorem applies to it with b(T)=T². It is not a statement that those geometries automatically have sparse bins: they can have arbitrarily dense clusters at nearly identical t, and the general endpoint cannot assume otherwise. The earlier four-point common-midpoint obstruction lives at the short-bin scale and is consistent with the occupancy-based clique extraction.

## 6. Independent exact controls

Run `node replay.js`. Four noisy-parabola algebra banks use extreme real scales down to \(2^{-400}\) and variable consecutive gap ratios, verifying the actual chord heights and fraction bounds without floating arithmetic. A strict synthetic example realizes both crossing pairs with identical endpoint-error bins and bounded noise coefficient, verifying the quantitative crossing mechanism is not vacuous.

Three literal moving quartic W_s sphere stocks at increasing precision have 36 actual distinct true sites, 36 independent exact Gram residual bounds, and sparse actual normalized tangent keys. Their actual projected Q differs from T² by the declared small ε, and their radial affine residual is bounded by ρ. Actual original unit-norm-bounded sphere normals, with positive n4+k hence genuine bounded stereographic balls, realize all 214 cross/other pair traces at the explicitly tested margins, at large enough U (not a constant-U lower). The replay verifies 2,936 original strict signs, 33 real key-spacing checks, 27 actual noisy projected crossing comparisons, and 12 shallow-witness sampling probability inequalities.

Independent combinatorial controls generate 420 ordered abstract crossing cliques with changing integer bin occupancy: 111 meet the short-edge case, 309 the separated-subclique conflict graph case, and 101,422 exact pairs in their greedy independent selections obey the separation condition. In total 108 true noisy-chord crossing fraction and 216 height-product checks pass. The universal count and mean theorem follow from the analytical proof, not finite clique enumeration.
