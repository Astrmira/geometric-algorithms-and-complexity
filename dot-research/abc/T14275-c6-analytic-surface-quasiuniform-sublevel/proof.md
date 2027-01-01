# Analytic surface quasiuniform extremal obstruction via tangent-plane determinant sublevels

## Theorem A (every fixed compact analytic nonumbilic sphere surface)

Let M⊂S³ be a fixed compact connected real-analytic embedded two-dimensional surface without boundary, with at least one nonumbilic point. On M take a δ-net P in its intrinsic distance, also cδ-separated for a fixed c>0. Let N=|P|. Then there is some η=η(M)>0 for which the actual inscribed hull satisfies, as δ→0,
f_1,f_3=O(N^{2−η}),  alpha=Ω(N^{2/3+η/3}).
The constants and η may depend on the fixed surface and separation constant, not on N. The hull is full-dimensional for sufficiently small δ. The independence conclusion holds even for nonsimplicial hulls (full facet hypergraph).

Thus no fixed compact connected analytic nonumbilic sphere surface can attain the universal proposed sharp independence exponent 2/3 on quasiuniform area samples. This is substantially broader than the special diagonal and Clifford model calculations (which gave the sharper 5/6 exponent there). It does NOT cover arbitrary concentrated, hierarchical, or otherwise non-quasiuniform stocks on a fixed surface. The full two-dimensional intrinsic threshold conjecture therefore remains open.

## 1. Global analytic tangent-plane determinant

Let P_T(p) be the ambient orthogonal projector onto the tangent 2-plane of M at p. It is a globally defined real-analytic matrix function: in any analytic regular chart q, write it as Dq(Dq^T Dq)^{-1}Dq^T, and the chart-independent expression is analytic. Define the global nonnegative analytic function on M×M
g(p,q)=det(P_T(p)+P_T(q)).
The sum is positive semidefinite and has norm at most two. Its determinant is strictly positive precisely when the two tangent planes together span R⁴, or equivalently when no nonzero ambient vector is normal to both.

This analytic function is not identically zero. Choose a nonumbilic point p, with orthonormal principal tangent directions e_1,e_2, sphere-internal surface normal n, and radial p. In a local tangent-projection chart (s,t), the normal components of q(s,t)−p begin at quadratic order with
−(s²+t²)p/2 + (k_1 s²+k_2 t²)n/2,
k_1≠k_2. Thus the tangent direction q_s(s,t), reduced modulo the original tangent plane, is −s p + k_1 s n + o(sqrt(s²+t²)), and q_t is −t p+k_2 t n+o(sqrt(s²+t²)). At s=t=r→0, their determinant in the two-dimensional ambient-normal space is ±(k_1−k_2)r²+o(r²), which is nonzero for sufficiently small nonzero r. Hence the original tangent plane and this nearby tangent plane span R⁴. The product M×M is connected, so by analytic identity the nonzero g cannot vanish identically on any nonempty open subset.

## 2. Elementary uniform analytic sublevel measure bound

We use only standard real-analytic local expansions, compactness, and elementary one-variable divided differences. For any real-analytic function g not identically zero on a connected compact analytic manifold (or on an analytic neighborhood of it), there exist C,η>0 such that for all sufficiently small τ>0 its volume sublevel set obeys
vol{ |g|≤τ } ≤ C τ^η.
Here volume is the ordinary smooth local volume.

At every point some finite Taylor coefficient is nonzero, otherwise analyticity would force g zero on a neighborhood and hence identically zero on the connected manifold. In a chart, if a derivative of order k is nonzero, some repeated directional derivative of that order is nonzero (evaluate its nonzero homogeneous polynomial on a real direction). By continuity, it remains bounded away from zero on a small chart box in coordinates aligned with that direction. If g itself nonzero, the sufficiently small sublevels are empty on a smaller box. By compactness finitely many such boxes cover the manifold. Their derivative orders are bounded by some finite integer m; the nontrivial cases occur with k≥1.

For completeness suppose f∈C^k on a bounded interval and |f^{(k)}|≥b>0 throughout. If E={t:|f(t)|≤τ} has measure L>0, take k+1 distinct points of E with consecutive spacings at least L/(2k). One way is to choose points of the closed sublevel set by quantiles of its Lebesgue measure (approximating endpoints if necessary); an interval containing measure L/k must itself have length at least L/k, so a factor-two margin is harmless. Their divided difference equals
f[t_0,...,t_k] = sum_i f(t_i)/∏_{j≠i}(t_i−t_j),
whose magnitude is at most (k+1) τ (2k/L)^k. The generalized mean-value theorem for divided differences gives f^{(k)}(ξ)/k! for some ξ between the endpoints, magnitude at least b/k!. Thus L≤C_k(τ/b)^{1/k}. This proves a uniform one-dimensional measure estimate.

Apply it along parallel lines in each of the chart boxes above, integrate the remaining coordinates by Fubini, and absorb the bounded smooth chart volume factor. Because 1/k≥1/m and 0<τ≤1, summing finitely many boxes yields the desired estimate with η=1/m. No explicit global bound on this analytic exponent is asserted here. Apply this result to the specific nonzero analytic g from Section 1 on the compact connected product M×M, with its product area measure.

## 3. A quasiuniform support maximizer has small tangent gradient

A support-maximizing sample point p for a unit ambient normal n on a δ-net of M satisfies
||P_T(p)n||≤C_M δ.
This follows from the same elementary gradient estimate as for the diagonal and torus models, with uniform local charts. Here is a precise version.

Choose a finite family of regular C² charts, each with smaller compact subdomains covering M and positive distance to the larger chart parameter boundaries. On those compact neighborhoods their differential matrices are bounded and have singular values bounded away from zero, their second derivatives bounded, and their inverses are locally Lipschitz with respect to the intrinsic metric with a uniform constant. Fix a point p in a smaller domain, and let s be its parameter coordinate. For the chart-composed linear support f(v)=n·q(v), if gradient at s is nonzero choose its unit direction e. Set target coordinate s+K δ e for a fixed K greater than the local inverse Lipschitz constant plus one (possible within the larger chart for sufficiently small δ). The net gives a point of M's stock within intrinsic δ of that target; it lies in the larger chart and its parameter coordinate t differs from target by at most Cδ. Thus the linear gain from s to t is at least (K−C)δ||∇f(s)||, while the Taylor remainder is bounded by a fixed C'δ². Support maximality makes this impossible unless ||∇f(s)||=O(δ). The zero-gradient case is immediate. Because ∇f(s)=Dq(s)^T n and the chart singular values have uniform lower bounds, the ambient tangent projection norm is O(δ). All constants are uniform on the compact manifold and for unit n.

## 4. Count actual hull edges by a power sublevel tube

Any actual edge of the convex hull has two endpoints p_i,p_j and a common unit outward supporting normal n. By Section 3 both tangent projection norms are O(δ). Hence
n^T(P_T(p_i)+P_T(p_j))n = ||P_T(p_i)n||²+||P_T(p_j)n||² = O(δ²).
Since this sum is positive semidefinite with other eigenvalues≤2, its smallest eigenvalue is at most the displayed Rayleigh quotient and its determinant is O(δ²).

This quadratic smallness is stable throughout product balls of radius a δ around each endpoint, for a fixed small a depending on the separation constant. The tangent projector is uniformly Lipschitz in intrinsic distance on compact C² M; evaluating the **same support normal** n at any p',q' in those two balls again gives both projection norms O(δ). Thus all such product-ball pairs lie in {g≤C δ²}, without losing an exponent by directly using the weaker Lipschitz bound on the determinant.

By cδ-separation, balls of radii cδ/4 about the N labels are disjoint. Each has area at least c' δ² for sufficiently small δ by local smooth chart comparability. Their product pairs for distinct ordered edge endpoint pairs are disjoint, each of volume at least c'^2 δ⁴. Combining with Section 2:
f_1 δ⁴ ≤ C vol{g≤C δ²} ≤ C' δ^{2η}.
Therefore f_1=O(δ^{−4+2η}). Compactness and smooth local area comparability give N=Theta(δ^{−2}) by the packing and net coverage assumptions, so
f_1=O(N^{2−η}).

The parameters are fixed within M; η is allowed to be as small as necessary for this analytic function's finite-order sublevel bound. In particular the exponent remains meaningful even at complicated tangency degeneracies where the pairwise tangent determinant has high vanishing order.

## 5. Facets and independence

A nonumbilic sphere point ensures M has full affine span in R⁴ (indeed no proper hyperplane can contain a nonempty open nonumbilic patch, by its two independent normal second forms). Choose five affinely independent points; a sufficiently fine intrinsic net supplies nearby distinct labels preserving their nonzero determinant. Thus the sample hull is full-dimensional and all its distinct spherical points are vertices.

For any full-dimensional convex 4-polytope, f_3≤f_1−f_0 by Euler and the fact each 3D facet has at least four 2-faces, each shared by two facets. Thus at most O(N^{2−η}) facets. Every facet has at least four vertices. Randomly retain each label with probability p=c N^{−(1−η)/3}, taking η≤1 if necessary and a sufficiently small constant c. Delete one retained label from every wholly retained facet. Expected remaining size≥pN−C N^{2−η}p⁴≥pN/2. This is Ω(N^{2/3+η/3}), establishing Theorem A even if some facets nonsimplicial.

The analytic nonzero condition is important for this quantitative proof. It holds for the stated connected nonumbilic sphere class by Section 1. More generally the same argument applies to a compact connected real-analytic immersed/embedded surface in R⁴ having at least one pair of transverse tangents and a full-dimensional stock of actual vertices. For disconnected surfaces one may restrict to a component of positive sample weight that satisfies the assumptions, but no universal cross-component rate is asserted here. For merely smooth nonanalytic charts arbitrary flat degeneracies of g need not give a polynomial sublevel estimate.

## Theorem B (explicit degree-dependent rational patch bound)

Let q:[a,b]×[c,d]→R⁴ be a fixed regular rational embedding of a nondegenerate rectangle, given by a common homogeneous polynomial denominator Q with no zeros on a neighborhood of the compact rectangle, and polynomial numerators P_1,...,P_4, all degrees at most D. Suppose some pair of its tangent planes are transverse. Consider δ-net/cδ-separated **parameter** stocks P of this rectangle with actual image points comprising the vertex set of their convex hull (automatic for spherical images and in particular for diagonal surface). Let M_0=8D−4, where D≥1. Then the actual full-dimensional hull obeys
f_1,f_3=O(N^{2−1/(2M_0)}),  alpha=Ω(N^{2/3+1/(6M_0)}).
This degree bound is coarse but explicit, with constants depending on the fixed chart. If the tangent determinant numerator is a nonzero constant the stronger O(N^{3/2}) edge bound holds instead.

Proof: for two parameters U,V consider the ambient determinant
D(U,V)=det(q_x(U),q_y(U),q_x(V),q_y(V)).
Its numerator after clearing denominators is a polynomial P(U,V) of total degree at most 4(2D−1)=8D−4: each derivative numerator is (∂P_j)Q−P_j∂Q of degree≤2D−1, and each column has denominator Q² at the corresponding parameter. Transversality gives a nonzero polynomial. All derivatives and denominators are uniformly bounded on a fixed neighborhood of the compact domain.

For every edge whose parameter endpoints have distance at least 2δ from the rectangle boundary, the direct parameter gradient-net argument shows each tangent derivative dot the common unit support normal is O(δ). Therefore the above determinant is O(δ) by decomposing its four bounded columns into their normal components along that unit vector and their perpendicular components: the determinant of four perpendicular components is zero, and any nonzero multilinear term has one O(δ) normal component (terms with two parallel normal components are zero). Clearing bounded denominators gives |P(U,V)|≤Cδ. On product parameter balls of radius cδ/4 around the endpoints, the polynomial remains O(δ) by its bounded derivative, and these product balls are disjoint with volumes Omega(δ⁴) for distinct ordered pairs.

For a nonconstant polynomial P of total degree m≤M_0 choose a direction z∈R⁴ where its top homogeneous form is nonzero. Then its m-th repeated directional derivative is a nonzero constant. The same one-dimensional divided difference estimate on lines parallel to z, integrated over a bounded box containing the domain, gives
vol{|P|≤τ} = O(τ^{1/m}) = O(τ^{1/M_0}).
Thus the number of interior-interior edges is O(δ^{−4+1/M_0}). Boundary strip labels number O(δ^{-1}) by separation, contributing at most O(Nδ^{-1})=O(N^{3/2}) edges. This is dominated by the displayed rate (M_0≥1). If P constant nonzero, no sufficiently small δ interior-interior edge is possible, giving the stronger boundary bound. With N=Theta(δ^{-2}) the claimed f_1 estimate follows, and the same Euler and random deletion argument yields the stated exponent of alpha. The actual hull is full-dimensional for small δ whenever the chart spans R⁴; transversality already implies full affine span because a common proper affine ambient subspace would contain both tangent planes. The sphere model with a nonumbilic chart point automatically supplies a transverse pair by Section 1.

## Exact physical illustration of the rational patch condition

The standalone checker uses the rational stereographic sphere chart of the genuine nonumbilic paraboloid graph p(u,v)=(u,v,u²+2v²):
q=(2u,2v,2(u²+2v²), ||p||²−1)/(1+||p||²).
Common homogeneous degree is at most 4. Exact rational evaluation of the four tangent rows at (0,0) and (1/10,1/10) gives after positive row denominator clearing a determinant −6533760000000000≠0, establishing the transverse pair premise directly. Two actual rational sphere grid banks on [−1/2,1/2]², with N=16 and N=25 and one label jittered within one twentieth of its cell width from each cell center, are quasiuniform. All homogeneous sphere norm identities, all 4,368 and 53,130 five-point determinants respectively, and all facet support predicates are checked exactly. They are full-dimensional simplicial physical stocks with edges/facets 79/63 and 138/113. For this degree-four chart Theorem B yields the coarse explicit exponent gap 1/168 above 2/3; no assertion is made that this formula is sharp for the surface.

The mathematical power-sublevel proof is independent of these finite controls. Run node check.js to reproduce them. This remains a quasiuniform architecture restriction; it does not refute the fixed-surface extremal conjecture for arbitrary concentrated stocks.
