# Sparse quantitative reciprocal direction consistency, including imperfect anchor identities

This extends the exact 4n−10 direction-consistency test and the full-pair linear stability result. It preserves the ordinary Euclidean direction-only scope (no actual multi-site point-stock or global contrast conclusion).

Let m≥4 non-anchor cotangent triples (x_i,y_i,z_i), fixed trace T>2, q=T/2, k=sqrt(q²−1), |x_i|≤M (M≥1), pairwise base separation |x_i−x_j|≥s>0. Initially assume z_i=T x_i−y_i exactly. Select any four reference labels, check their six non-anchor pair conditions, and for every other label check pairs to any three distinct references. Thus together with the m anchor conditions, the inventory has exactly 4(m+1)−10=4n−10 checks and no required pairs between two nonreference directions. For each tested nonanchor pair let c_ij,b_ij be the affine line y=c_ij x−b_ij through its two points. Assume only these tested pairs satisfy the approximate circle condition

| (c_ij−q)²+b_ij²−k² |≤ε.

Then a common exact reciprocal SPD circle line c,b (with a=T−c) fits the entire direction bank with maximum y and z cotangent error ≤L_s ε. Explicit constants:

A=24 M³/s²+M+1,
A_s=max(A, (6M²+4MA)/s),
D_s=4(1+M²)A_s²/s², K_s=M(1+D_s),
γ=k/(1+2(M+1)/s),
L_s=(K_s/γ)[1+k(M+1)/γ]+(M+1)k A_s²/(2γ²).

The exponent is linear at fixed nonisotropic T and separated x. This is genuinely sparse, and does not require small errors on the omitted pairs.

## 1. Square-root initialization with sparse contacts

Apply Step 1 of the full-pair quantitative circle-incidence theorem (with the clarified distinct-side selection) just to the four reference points. Their complete six tested pairs give an exact circle line c',b', and reference vertical errors ≤A sqrt(ε).

For any remaining point D, let the slopes of its three tested contacts to references be c_i,c_j,c_l. The same completed-square argument at D for f_D(c)=(c−q)²+(cx_D−y_D)²−k² implies at least two slopes differ by ≤τ=sqrt(2ε). Use their two reference endpoints i,j. The interpolation/extrapolation line L_ij through them satisfies the literal identity

L_ij(x_D)−y_D = (c_j−c_i)(x_D−x_i)(x_j−x_D)/(x_j−x_i).

Thus its error at D is ≤4M²τ/s. The deviation of L_ij from the reference exact circle line at D is a linear combination of the two reference errors with coefficients (x_j−x_D)/(x_j−x_i), (x_D−x_i)/(x_j−x_i). The sum of their absolute magnitudes is ≤4M/s, even outside the reference interval. Hence the exact reference circle line now has error at D ≤4M²τ/s+4MA sqrt(ε)/s ≤A_s sqrt(ε). All reference and nonreference points therefore share the same approximate exact circle line with E≤A_s sqrt(ε).

## 2. Linear refinement using only the tested graph

Write d=c'−q, b'=b, d²+b'²=k², e_i=y_i−(c'x_i−b'), g_i=d+b'x_i. From any two separated reference x values, at least one has |g_i|≥γ, because max G on those two gives |b'|≤2G/s, |d|≤G+2MG/s and k≤|d|+|b'|. This also applies to any selected three-contact reference subset.

For every **tested** pair w=x_i−x_j the exact tangent identity is

(c_ij−q)²+b_ij²−k² = 2(g_j e_i−g_i e_j)/w + [(e_i−e_j)/w]² + [(x_j e_i−x_i e_j)/w]².

By the initialization the squared part is ≤D_s ε, hence |g_j e_i−g_i e_j|≤K_s ε. Select a reference h with |g_h|≥γ, set η=e_h/g_h. The complete reference K4 permits |e_i−η g_i|≤K_s ε/γ for all four references (trivial for h). For any remaining label j, choose one of its three tested reference contacts i with |g_i|≥γ. Applying the explicit tested-pair identity just to that edge and then the existing bound at i gives

|e_j−η g_j| ≤ K_s ε/γ + (|g_j|/γ)(K_s ε/γ)
             ≤ (K_s ε/γ)(1+k(M+1)/γ).

Thus every point is close to the affine tangent-modified line c_t=c'+η b', b_t=b'−η d, with |η|≤A_s sqrt(ε)/γ. Its circle radial vector (d+η b',b'−η d) has norm k sqrt(1+η²). Projecting to the exact radius k changes the parameters by at most kη²/2, and evaluation on |x|≤M by at most (M+1) times this. This proves the displayed L_s bound. The opposite z error follows from the exact anchor sum. No omitted pair was used.

## 3. Literal cotangent errors and imperfect anchor conditions

If the anchor sum is exact with distinct consistently ordered x,y,z, the previous identity for a tested pair gives

R_ij=cot δ_+ +cot δ_-−T cot δ_0
    = T[(c_ij−q)²+b_ij²−k²]/(a_ij c_ij (x_i−x_j)),

where a_ij=y-minus slope complement T−c_ij, with a_ij,c_ij>0. Thus |R_ij|≤ξ on the tested pairs implies ε≤TM ξ/2, since a_ij c_ij≤T²/4 and |x_i−x_j|≤2M.

More generally suppose each anchor defect satisfies |y_i+z_i−T x_i|≤η_0, the original z_i are bounded by M_z and separated by s_z>0, with consistent order and η_0≤s_z/4. Correct z_i to z'_i=T x_i−y_i, changing each by at most η_0. Along the straight correction path the z separation remains ≥s_z/2 and all |z|≤M_z+η_0. For H(u,v)=(1+uv)/(u−v), the two partial derivative magnitudes are (1+v²)/(u−v)² and (1+u²)/(u−v)². Therefore any tested literal pair residual changes by at most

C_0 = 8[1+(M_z+η_0)²]η_0/s_z².

If the original tested literal residuals are bounded by ξ, the corrected direction bank satisfies the sparse circle assumptions with ε≤TM(ξ+C_0)/2. It follows that an exact common reciprocal metric fits y with error ≤L_s TM(ξ+C_0)/2 and the original z with that bound plus η_0. This does not require any omitted literal residual checks.

The previous exact two-reference rational-ray obstruction still applies: replacing three contacts by only two cannot guarantee even vanishing fit error at zero residual. The previous separated fixed-T exponent and collapsing separation/nonisotropy obstructions apply here as well (a full-pair counter is also a sparse-pair counter). No stronger claim of a minimum graph sparsity or origin-coordinate feasibility is made.

## Independent replay

Standalone exact rational control constructs 48 noisy stocks with the sparse graph, independent true reciprocal reference parameters, and arbitrary three-reference contact selection. It checks 192 reference triangle bounds, 420 actual two-contact interpolation errors and 1548 exact tested tangent identities. In 25 stocks an omitted pair has strictly larger residual than the maximum tested residual (the sparse test is not a disguised full test). Independently perturb the literal anchor equations: 1548 exact cotangent correction bounds, then 612 outward rational enclosures of actual fitted common-circle errors (including original perturbed z) all pass. The exact circle tangent radial projection is enclosed by rational integer square-root brackets, never a floating acceptance. The proof is analytic and the controls independently check the stated algebra and fit.
