# Explicit strictly neighborly Riemannian isometric embeddings and arbitrary fixed-radius ball traces

## Theorem and external question

For every intrinsic dimension k≥1 and neighborliness order r≥1, there is a concrete finite-dimensional smooth **Riemannian isometric embedding** of each of R^k, the standard flat torus T^k, and the unit round sphere S^k that is strictly r-neighborly. The embedding of R^k can be made either bounded on a round ambient sphere or proper (with an additional linear coordinate block).

More strongly, for any prescribed ordinary-ball radius R>0, each of these three manifolds admits a bounded isometric embedding whose image lies on a sphere of radius ρ'<R, such that every at-most-r selected distinct manifold sites are exactly the boundary contacts of a real closed radius-R ordinary ball, and every other manifold site is strictly outside. Consequently on every finite stock drawn from the image, every chosen at-most-r labels are the exact strict open trace of an ordinary ball of this **same fixed radius R**. The last conclusion refers to actual real balls, not generalized caps, though their construction comes from supporting affine forms. The proper R^k variant is not asserted to have the same bounded spherical property.

This gives a positive constructive answer to Kalai–Wigderson Problem 4 in the Riemannian meaning of isometric embedding, DOI 10.1007/s00454-008-9065-y, Neighborly Embedded Manifolds, Discrete Comput. Geom. (2008), PDF https://www.math.ias.edu/~avi/PUBLICATIONS/MYPAPERS/KALAIWI07/KALAIWI07.pdf, p5 rendered lines 164–172. Their problem asks for neighborly isometric embeddings of Euclidean spaces, standard flat tori and round spheres, without an additional target-dimension or equivariance restriction. Their ensuing convex hull volume problem and reference to trigonometric moment curves are consistent with the usual induced Riemannian metric convention. We explicitly distinguish this interpretation from preservation of **straight ambient Euclidean chord distances** between all pairs. The constructed maps preserve the first fundamental form, hence lengths and the intrinsic Riemannian/geodesic distance measured along the image. They do not generally preserve ambient chord distances. In the latter interpretation distance-preserving R^k→R^D is affine and cannot be strictly neighborly even of order one, so the distinction matters. No minimal dimension or novelty priority is asserted.

## 1. Constant-norm isometric base embeddings

For S^k, use the unit sphere inclusion q:S^k→R^{k+1}. It is a smooth embedding with ||q||=1 and induced first fundamental form the usual round metric.

For the standard flat T^k=(R/2πZ)^k, use q(x)=(cos x_i,sin x_i)_{i=1}^k in R^{2k}. It is a smooth embedding, ||q||²=k, and derivative norms are exactly the flat product metric.

For the real line, set a(t)=(1/4)tanh t, b(t)=sqrt(1−a(t)²), and choose a smooth θ by
   θ'(t)=sqrt(1−a'(t)²/(1−a(t)²))/sqrt(1−a(t)²),
   θ(0)=0.
The quantity inside the square root is strictly positive since |a|≤1/4 and |a'|≤1/4, giving a'^2/(1−a²)≤1/15. Thus θ exists smoothly on all of R by integration. Define
   q_1(t)=(a(t), b(t)cosθ(t), b(t)sinθ(t))∈S²⊂R³.
This curve is a smooth isometric embedding of the real line in the induced metric. Indeed its first coordinate is strictly monotone and determines t=artanh(4a) continuously and smoothly on the image, hence it is injective and is a homeomorphism onto its image. It is an immersion because its calculated speed is one:
   ||q_1'(t)||² = a'^2+b'^2+b² θ'^2
               = a'^2/(1−a²)+(1−a²) θ'^2 = 1.
It is bounded and not proper; neither properness nor a closed image is needed in the definition of topological/smooth embedding. The product q(x)=(q_1(x_1),…,q_1(x_k)) in R^{3k} is a smooth isometric embedding of the entire Euclidean space with constant norm √k, continuous global inverse given coordinatewise by a. It has the same intrinsic metric as its domain.

Thus in all three cases we have an explicit smooth isometric base embedding q:M→R^{D₀} of constant norm ρ>0.

## 2. Tensor powers preserve the induced metric up to an explicit scalar

For each j≥1 use the full real tensor power q^{⊗j}; its ambient Euclidean scalar product is that on (R^{D₀})^{⊗j} making product basis orthonormal. The full tensor powers suffice, and one can remove redundant symmetric coordinates without changing these formulas using the corresponding induced metric on the symmetric subspace.

Since ||q|| is constant, ⟨q,dq(v)⟩=0 for every tangent vector. The derivative of q^{⊗j} is the sum of j terms with dq in one slot and q in all other slots. For tangent vectors v,w, the same-slot pairings give jρ^{2j−2}⟨dq(v),dq(w)⟩ and every cross-slot pairing vanishes by the orthogonality just noted. Therefore
   ⟨d(q^{⊗j})(v),d(q^{⊗j})(w)⟩
      = jρ^{2j−2} g_M(v,w),
   ||q^{⊗j}||²=ρ^{2j}.
This is an exact pointwise metric statement.

Choose a finite index set J of positive integers containing 1,…,r, and positive coefficients a_j for j∈J. Put
   M₀ = ∑_{j∈J} a_j² jρ^{2j−2},
   F(x)= M₀^{−1/2} (a_j q(x)^{⊗j})_{j∈J}.
The derivative metric is exactly g_M and the squared norm is constant
   ρ_F² = [∑_{j∈J} a_j² ρ^{2j}]/[∑_{j∈J} a_j² jρ^{2j−2}].       (1)
The first tensor block is a nonzero scalar multiple of q, so F remains a smooth embedding, not just an immersion. The ambient dimension is at most ∑_{j∈J} D₀^j.

## 3. Strict neighborliness

Given s≤r distinct sites x_1,…,x_s of M, consider the real polynomial in a variable z∈R^{D₀}
   p(z)=∏_{i=1}^s (ρ²−⟨z,q(x_i)⟩).
On the constant-norm image of q each factor is nonnegative by Cauchy–Schwarz. A factor vanishes exactly when z=q(x_i), since both vectors have norm ρ. The whole product therefore vanishes precisely on those chosen sites, by injectivity of q, and is strictly positive at every other site of the manifold.

The polynomial has degree ≤s≤r. Its homogeneous degree-j terms are linear functionals on q^{⊗j}, and its constant term is affine. Since all blocks 1,…,r occur in F with nonzero coefficients, there is an affine functional A on its ambient Euclidean space satisfying A(F(x))=p(q(x)) for every x. This functional is nontrivial (there are other manifold sites and its value is positive there); its zero hyperplane supports the embedded manifold exactly at the selected s sites. This proves strict r-neighborliness irrespective of the other tensor blocks.

For R^k, if a proper smooth embedding is desired instead, take any β∈(0,1) and define
   F_proper(x)=(sqrt(1−β²) x, β F(x)).
Its derivative metric is (1−β²)I+β² I=I. The first coordinate block is a nonzero linear multiple of x, making it injective, a homeomorphism onto its image, and proper. The supporting form for any selected sites ignores that block and uses the previous supporting affine form on the rescaled second block; it is still positive at every other site. Thus properness, isometry and strict r-neighborliness all hold globally. No bounded-sphere or fixed-radius claim is made for this proper alternative.

## 4. Arbitrarily small ambient spherical radius without loss of isometry

In the bounded construction choose J={1,…,r}∪{L}, where L>r. Put a_L=1 and a_j=δ>0 for j≤r. For fixed L, as δ→0 formula (1) tends to ρ²/L. Given any positive target radius R, choose L strictly greater than both r and 4ρ²/R²; then the limit is less than R²/4. Choose sufficiently small positive δ, keeping every low-degree block, so that ρ_F²<R². Metric normalization remains exact and strict support is unaffected. Thus an isometric strictly r-neighborly embedding into an ambient sphere of radius ρ'<R is available for any R>0, at the cost of a finite (possibly large) ambient dimension.

## 5. True balls of ANY prescribed radius

Let the manifold image F(M) lie on the sphere of radius ρ'<R about the origin. For the selected finite set, its supporting form can be taken as b−u·y, with ||u||=1, such that every y∈F(M) satisfies u·y≤b and equality is exactly at the selected sites. The supporting linear coefficient is nonzero because the form has zero at selected sites and positive value elsewhere, so this normalization is valid.

Define
   α = b + sqrt(b²+R²−ρ'²) >0.
The strict inequality follows from R>ρ'. The ordinary Euclidean sphere centered at αu with radius R intersects the ambient support sphere in the prescribed plane, because for any y of norm ρ',
   ||y−αu||²−R²
       = ρ'²+α²−R²−2α u·y
       = 2α(b−u·y).
Thus the *closed* ordinary radius-R ball has precisely the selected manifold sites as contacts; every other manifold site is strictly exterior.

For a finite stock containing those selected sites, an exact strict open-ball trace of the same fixed radius is obtained by decreasing α by a sufficiently small positive amount while keeping α>0. Indeed the cap threshold on the support sphere is
   t(α)=[ρ'²+α²−R²]/(2α),
whose derivative is 1/2+(R²−ρ'²)/(2α²)>0. At the original α, t=b, and all selected sites have u·y=b. Decreasing α decreases the threshold, moving all selected strictly inside. Every unselected finite label had a strict gap and remains outside for a sufficiently small decrease. This is a genuine fixed-radius sphere center adjustment, not a change of radius. For the entire continuous manifold, an open ball containing a selected point also contains a neighborhood of it, so exact finite contact requires the closed supporting-ball formulation; we keep this distinction explicit.

The physical radius result establishes complete exact-r-subset trace families for any finite stock in these high-dimensional isometric embedded manifolds (with dimension depending on r,R,k). It is unrelated to the fixed low-dimensional H(16,3) sharp finite problem and does not assert a dimension-optimal construction.

## Boundaries and relation to other questions

The theorem supplies explicit positive existence for the Riemannian interpretation of the requested standard spaces, plus the stronger bounded/fixed-radius trace construction. It does not settle Kalai–Wigderson Problem 5 (maximum convex hull volume under isometric embeddings), an ambient dimension optimum, or any statement requiring both properness and a bounded image. The general all-Riemannian-manifold existence via Nash metric completion, if desired, is a separate extension and is not needed here.
