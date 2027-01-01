# Subquadratic strict-neighborly dimensions also with isometry and fixed sphere/ball radius

## Theorem
Let (M,g) admit a smooth Riemannian isometric embedding q:M→R^D. For any order r≥1 and ambient spherical radius bound ε>0 there is a bounded strictly r-neighborly smooth Riemannian isometric embedding of M onto a subset of a sphere of radius less than ε, in a dimension at most
   |H_{D,r}| + 2D_1,
where H_{D,r}={α≥0 : ∏(α_i+1)≤3·2^{D−1}r}, and D_1 is any smooth Nash embedding dimension of M for the metric correction used below. A universal choice of D_1 depends only on the intrinsic dimension and smoothness class of M, not on r or ε. Consequently, for standard R^k choose D=k to obtain
   O_k(r(1+log r)^{k−1})
ambient dimension independently of ε, still strictly r-neighborly and exactly isometric in the Riemannian sense. For the standard torus/sphere one can take D=2k/k+1, respectively; one may alternatively take the better of this bound and the earlier O(r²k) explicit phase construction. This is an existence theorem invoking Nash metric correction, not a lower bound or an efficient numerical construction.

Moreover, for any prescribed ordinary-ball radius R>0 choose ε<R; every finite stock on the resulting image admits every at-most-r selection as an exact strict radius-R ordinary ball trace, by the previously proved real cap-to-sphere identity. All selected finite labels are included in strict interiors after a small center adjustment, and all others strictly exterior; on the full continuous image use closed support-ball contacts.

Dependencies: the hierarchical Hermite hyperbolic-cross correction lemma T14795 and the fixed-radius contact identity T14760. This theorem improves the dimension-order of that isometric result in fixed coordinate dimensions (particularly flat R² O(r log r)). No statement about ambient Euclidean chord-distance preservation or finite H(16,3) is made.

## Proof

1. Start with the given isometric q. Apply coordinatewise tanh to send its image into the open cube (−1,1)^D; call the compressed embedding z. The derivative of coordinatewise tanh has operator norm ≤1, so z^*g_E≤g. It is a smooth topological embedding, since each scalar tanh has a smooth inverse on its range.

2. Let Y be the vector of all nonconstant hyperbolic-cross monomials z^α indexed by H_{D,r}. Its dimension is |H_{D,r}|−1, and it is a smooth embedding because the ordinary linear coordinates z appear. The hyperbolic-cross correction theorem on the entire compact cube gives, for every selected set of at most r distinct z sites, a polynomial in that fixed monomial space vanishing exactly at the selected sites and positive at every other cube point. Consequently Y is strictly r-neighborly. Its differential is globally bounded relative to g: evaluate its finite polynomial-coordinate Jacobian on the compact cube and compose with dz, whose operator norm relative to g is at most one.

3. Normalize this embedding onto a unit sphere via inverse stereographic projection
   p=(2Y/(1+||Y||²), (||Y||²−1)/(1+||Y||²)).
This is a topological smooth embedding of constant norm one in dimension |H_{D,r}|, with bounded pullback metric g_p≤C_r g for a finite constant C_r, since the derivative norm of inverse stereographic projection is at most 2 and the derivative of Y was bounded. Strict supporting forms also transfer exactly: if a(Y)=b+u·Y is a strictly supporting affine form, on the stereographic image its value multiplied by the strictly positive denominator 1−p_last=2/(1+||Y||²) is
   b(1−p_last)+u·p_first,
an ordinary affine form in the new coordinates. Thus p remains strictly r-neighborly on the entire image, including the noncompact case.

4. Choose β>0 sufficiently small that β² C_r <1/2 and β²<ε²/2. The residual metric g₁=g−β²g_p is smooth positive definite. By Nash's smooth Riemannian isometric embedding theorem choose q₁:(M,g₁)→R^{D₁}; a finite universal D₁ depending only on intrinsic dimension is sufficient, compact and noncompact versions. Primary: John Nash, The Imbedding Problem for Riemannian Manifolds, Ann. Math. 63 (1956), 20–63, DOI 10.2307/1969989, https://sites.math.rutgers.edu/~feehan/teaching/math866/nash.pdf, Theorems 2–3.

5. From q₁ construct a constant-norm real coordinate block
   H_L(x) = L^{−1}(cos(L (q₁)_j(x)), sin(L(q₁)_j(x)))_{j=1}^{D₁}.
Its induced (possibly noninjective as a map) metric is exactly g₁, and its squared norm is D₁/L². No neighborliness or topological injectivity of this correction block is needed. Choose L large so D₁/L²<ε²/2. The combined map
   F(x)=(βp(x), H_L(x))
has constant squared norm β²+D₁/L²<ε², and its induced metric is β²g_p+g₁=g. It is a smooth embedding because βp is a smooth topological embedding and the differential metric is positive definite; its global inverse on the image is recovered from that first block. Every strict supporting affine form uses only the p block with its known scale, so neighborliness is preserved regardless of the correction block.

6. For prescribed ordinary-ball radius R>ε use the previously proved literal sphere power identity: if the supporting form is b−u·F(x) (||u||=1) and the ambient image radius is ρ'<R, center αu for α=b+sqrt(b²+R²−ρ'²)>0 gives power 2α(b−u·F(x)), zero exactly at selected manifold labels. For finite stocks a slight decrease of α makes selected labels strictly inside while all other finite labels remain strictly outside, with radius R unchanged.

Thus the upper dimension growth from the hyperbolic-cross correction theorem survives normalization onto an arbitrarily small sphere, exact metric recovery, and actual fixed-radius trace realization. The embedding is bounded and, for noncompact M, deliberately need not be proper. This does not claim any dimension-uniform metric condition number or finite-frequency cap, and is not an exact strict-neighborly minimum-dimension theorem.
