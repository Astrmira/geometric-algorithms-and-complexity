# C6: permuted exponential-scale local banks with uniform abscissas, complete exposures, and full guarded linear obstruction

This generalizes c6-geometric-kinetic-complete and c6-guarded-kinetic-full. Even arbitrary independently permuted large-scale labels at each macro, with uniformly spaced horizontal coordinates, produce a positive-fraction independent set in the resulting complete guarded four-dimensional polytope. The local kinetic graph can nevertheless expose every pair. No universal obstruction for all quadratic kinetic banks or arbitrary four-polytopes is claimed.

## 1. Arbitrary scale permutation still exposes every pair

Fix k≥5, horizontal abscissas b_i=k+i, i=1,...,k, a permutation of distinct scale ranks r_i∈{1,...,k}, and an integer R≥10^8 k^8. Set T_i=R^{r_i} and
\[
 H_i(z)=b_i^2(z-T_i)^2.
\]
For any two labels select A for the horizontal abscissa of the smaller-scale one and H for the larger-scale one, whose scale is M. These are horizontal values, not necessarily in increasing order. Since k+1≤A,H≤2k and A≠H,
\[
 0<2AH-A^2<H^2,\qquad
 s=\sqrt{2AH-A^2}/H\in(0,1).
\]
Choose z=M/(1−s), so M<z≤8k²M. On dividing all heights by the positive z², the height of H is exactly 2AH−A², the tangent-line value at H of the parabola b² tangent at A. Every strictly smaller-scale label i has T_i/z≤1/R and normalized height within 8k²/R of b_i². Therefore the actual chord through A,H is within 8k³/R of the tangent line at A at every sampled horizontal coordinate: both interpolation/extrapolation weights have absolute value at most k, and H's error is zero. Every smaller-scale label distinct from A is at least (b_i−A)²≥1 above this tangent line before the small perturbation, so remains strictly above the actual chord. Every larger-scale label has T_i/z≥R/(8k²), hence normalized height ≥(k+1)²(R/(8k²)−1)², far above the line, whose height in the whole horizontal sample is at most 8k²+1. Thus A,H is a strict lower hull edge.

All exposure parameters can be rational with a uniform explicit precision. Replace s by its lower rational approximation on denominator Q=10^4 k^4, error below 1/Q (using an integer square root of Q²(2AH−A²) followed by division by H and taking the integer part). It remains strictly between zero and one, and z≤8k²M. H's normalized height changes by at most 8k²/Q; the chord error is at most 8k³/R+8k³/Q. The same strict comparison proof works. This gives O(k log k)-bit rational data and times; arbitrary scale permutations and uniform b are permitted.

## 2. A one-sided large subset for every cut

Fix a real parameter cut z_0. Put L=1000 k³. If z_0>0, call a label early if T_i≤z_0/L and late if T_i≥L z_0. At most one scale is neither: their strict geometric ratios R>L² exclude two scales in the ambiguous interval. If z_0≤0 call every label late. This classification may be restricted to any prescribed subset S of the labels; the following selection yields at least \(\lceil(|S|-1)/5\rceil\) labels whose exposed pairs all lie strictly on one side of z_0.

For early labels retain every other in their horizontal order *within S*. Any pair among the retained early labels has an intermediate early label in S. At z≥z_0 each of these three normalized heights differs from b² by at most 8k²/L. The secant residual at the intermediate b is at most
\[
 -(b-a)(c-b)+16k²/L<0 .
\]
Therefore such a pair is never a strict lower edge for z≥z_0. We keep at least ceil(e/2) early labels, where e is the number of early labels in S.

For late labels in S, form a visibility graph in their horizontal order: join two labels if every strictly intermediate late label has scale larger than the maximum of the two endpoint scales (vacuously true for neighbors). This graph is noncrossing. In a horizontal crossing a<b<c<d of edges ac,bd, the first implies T_b>T_c and the second T_c>T_b. Thus it is outerplanar and three-colorable. Keep one largest independent color class, of at least ceil(l/3) late labels. For any pair a<c in this class there is a late intermediate b with T_b<M=max(T_a,T_c); in fact T_b≤M/R, and the other endpoint scale is at most M/R.

Consider its actual (not normalized) secant residual g(z). The leading coefficient of g is \(-(b-a)(c-b)<0\). In the chord interpolation the endpoint with scale M has weight at least 1/k (horizontal integer differences). Every abscissa is between k+1 and 2k. Consequently
\[
 g(0)\le 4k^2 M^2/R^2-k M^2<0,\quad
 g'(0)\ge -8k^2 M/R+2kM>0.
\]
It follows that g(z)<0 for every z≤0. For 0<z≤z_0≤M/L the intermediate height is at most \(4k² M²(1/L+1/R)^2\le16k²M²/L²\), whereas the contribution to the chord from the endpoint of scale M alone is at least \(kM²(1-1/L)^2\). The latter is strictly larger. Thus g(z)<0 for all z≤z_0 and these late retained pairs, proving exposure only on the right of the cut. This also handles z_0≤0.

Choose the larger of the early and late retained sets. If its cardinality is r, then e≤2r and l≤3r, so r≥ceil((e+l)/5)≥ceil((|S|−1)/5). This is the asserted one-sided subset. It allows arbitrary horizontal scale permutations and arbitrary initial subset S.

## 3. Local full hull facets all contain a sparse incremental-cycle edge

Consider the local four-dimensional coefficient bank
\[
 W_i=(b_i,b_i^2,b_i^2T_i,b_i^2T_i^2).
\]
Every affine determinant of five distinct labels is nonzero and its sign is determined by a simple scale-dominant term. In the five-row matrix with columns 1,b,b²,b²R^r,b²R^{2r}, group the determinant by the two distinct rows assigned the last two columns. There are at most 20 terms. Their coefficients in absolute value are at most \((2k)^4 k^3=16k^7\), by the three remaining row Vandermonde determinant. The unique largest exponent of R assigns the largest scale rank to the last column and the second largest rank to the preceding column. Its integer coefficient is nonzero, of absolute value at least one. Every other exponent is at least one lower. Since \(20\cdot16k^7<R\), the leading term gives the exact sign. Thus W is four-dimensional and simplicial; the signs hold uniformly for all five-sets.

Let a local facet have four labels t_1,t_2,t_3,t_4 listed in increasing **scale** order. For any other label x with T_x<T_{t_3}, the two dominant rows in the determinant of these four fixed rows followed by x are t_3,t_4. Removing those rows and the two exponential columns leaves the ordinary Vandermonde on horizontal labels t_1,t_2,x, with the same fixed sign multiplier for every such x. Therefore support nonnegativity requires all other labels in the low-scale prefix {T<T_{t_3}} to have their horizontal abscissas on the same sign side of the chord residual: either all strictly between the horizontal positions of t_1,t_2, or all strictly outside. If there are no other labels there, the conclusion is vacuous. In both cases t_1,t_2 are cyclically consecutive in that low-scale prefix (endpoints are considered neighbors around the cyclic horizontal order).

Insert the labels in increasing scale order into their cyclic horizontal order, and accumulate the cyclic consecutive pairs of all prefixes of size at least two. The resulting graph is noncrossing outerplanar: each insertion subdivides exactly one current cyclic edge, creating only edges in that edge's empty arc; future insertions refine arcs without crossings. The initial two-label edge and the first three-label cycle also satisfy this property. Equivalently, if two accumulated chords crossed, the earlier one would separate the endpoints of the later chord, impossible for a later consecutive pair with both earlier endpoints still present. Every facet of W contains an edge of this graph by the preceding paragraph. Hence its largest independent color class in a three-coloring, of size at least ceil(k/3), is a local vertex set containing no full facet.

## 4. Full guarded polytope consequence

At each distinct positive macro u use its own rank permutation and nonconstant affine reparameterization z=α_u v+β_u. The local complete kinetic schedule is realized exactly by the same B coefficient construction as c6-geometric-kinetic-complete, replacing the old scale b by T_b in the target h_b: explicitly
\[
 B_1=(4u b^2-2b^2(\beta_u-T_b)/\alpha_u)/3,\quad
 B_2=(b^2(\beta_u-T_b)^2/\alpha_u^2-u^2b^2+3uB_1)/6 .
\]
For each macro-pair parameter the local height, multiplied by D>0, is \(\alpha_u^{-2} H_b(z)\). Generic no-three-collinearity at all finite macro pairs follows by rational shifts β_u avoiding finitely many quadratic residual roots, whose leading term is the nonzero chord residual of b².

Use two guard sites per macro at u±δ and λ=δ⁴ as in the full guarded classification. That proof applies unchanged: every guard-free facet is either a local three-dimensional support face within one macro or a strict reciprocal 2+2 facet; all designated reciprocal facets survive. Within a macro the affine-normalized local lift tends to \((b,B_1,B_2,b²)\), which is an invertible affine transform of W because B_1 has nonzero coefficient of b² T and B_2 nonzero coefficient of b² T². The nonzero five-row determinant signs from section 3 persist for sufficiently small δ. Thus single-macro facets are excluded by taking its incremental-cycle independent color class S, |S|≥ceil(k/3).

On S apply section 2 at local cut z_0=α_u u+β_u. Each macro retains at least
\[
 r_k=\left\lceil(\lceil k/3\rceil-1)/5\right\rceil
\]
labels with all exposed pairs pointing toward one side of its own macro coordinate (reverse side for α_u<0). Keep at least ceil(m/2) macros sharing one directional choice. No reciprocal 2+2 facet is fully selected. No local facet is fully selected by the initial color classes. Select no guards, so every facet containing a guard is also avoided. Therefore for the *full* N=m(k+2)-vertex polytope
\[
 \alpha(Q)\ge \lceil m/2\rceil r_k = (1/30-o(1))N
\]
as m,k grow.

This is a genuine full-model limitation under completely independent scale permutations, not merely an argument on same-edge pairings or on a fixed geometric progression of horizontal coordinates. It does not rule out a different arbitrary quadratic bank or a different macroscopic geometry obtaining a polynomial saving.
