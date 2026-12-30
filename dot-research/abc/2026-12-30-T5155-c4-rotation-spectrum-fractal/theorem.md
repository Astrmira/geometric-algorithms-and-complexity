# Rotation spectrum, isoperimetric deficit, and curvature-correlation powers of physical multicross translation area

Let A be any compact full-dimensional planar convex body. For each orientation φ, let W_{2m}(φ) be the area of actual translations z for which ∂A and ∂(R_φ A+z) have exactly 2m transverse crossings, up to the null exceptional set established in the nonsmooth crossing-area theorem. Define the weighted physical multicross area
F(φ)=Σ_{m≥2}(m−1)W_{2m}(φ).
This is a real geometric statistic in translation space, not a silhouette or support-crossing surrogate. All assertions are ordinary convex geometry; we make no historical priority claim about the classical Fourier support-function formulas.

## 1. Exact full rotation spectrum

The containment translation area is zero for two congruent bodies: any containment with equal positive area is equality, and the translation producing equality (if one exists) is unique. Thus the preceding arbitrary-convex-body theorem gives
F(φ)=2[V(A,R_φ A)−|A|].
This is unaffected by the choice of the center of rotation, since a different center changes only the translation variable.

Write the support function of A as
h(θ)=a_0+Σ_{k≥1}[a_k cos(kθ)+b_k sin(kθ)].
It is Lipschitz, hence in H¹ on the circle. The support formulas for mixed area follow from their smooth versions by convolution/positive constant approximation as in the earlier theorem. In particular the area form is (1/2)∫(h²−h′²), and the polarized form is (1/2)∫(h_A h_B−h_A′h_B′); H¹ convergence of convolutions gives the same formula in the limit. Orthogonality yields the absolutely uniformly convergent identity
`F(φ)=π Σ_{k≥2}(k²−1)(a_k²+b_k²)(1−cos(kφ)).`
The k=1 terms vanish because translations have precisely first-harmonic support functions.

A few exact consequences:

* F(φ)=0 iff cos(kφ)=1 for every nonzero higher support harmonic. This is exactly rotation symmetry of A modulo translation (h(θ−φ)−h(θ) then has only a first harmonic). For a circle F≡0.
* The orientation mean depends only on area and perimeter. Since perimeter L=2πa_0 and |A|=πa_0²−(π/2)Σ_{k≥2}(k²−1)(a_k²+b_k²),
`(1/(2π))∫_0^{2π} F(φ)dφ=(L²−4π|A|)/(2π).`
The maximum is at least that mean and at most twice it by 0≤1−cos≤2. Thus the ordinary isoperimetric deficit is a rotationally averaged, weighted physical crossing volume.
* If h∈H², then dominated convergence at small φ gives
F(φ)/φ² → (π/2)Σ_{k≥2} k²(k²−1)(a_k²+b_k²).
It is strictly positive for every noncircle. Conversely when h∉H², Fatou on the nonnegative series gives divergence of F(φ)/φ² to +∞ as φ→0. This does not imply any particular power in that case.

## 2. Curvature measure and an exact correlation integral

Let μ be the finite nonnegative surface-area measure on the normal-angle circle, equivalently h+h″ in the distributional sense. Its atom at θ has size equal to the length of the supporting straight edge with normal θ. The mixed-area identity gives
F(φ)=∫ h(θ−φ) μ(dθ)−2|A|.
For general convex bodies this follows by smooth convolution and weak measure convergence, with uniform support convergence; the same argument gives ∫h dμ=2|A|.

Let ν be the positive, even measure which is the pushforward of μ⊗μ under (θ,t)↦θ−t mod 2π. For all smooth periodic test functions ψ, substitution in the preceding expression and the distributional identity h+h″=μ give
`F″+F=ν−2|A| dφ`
as distributions. In particular F is Lipschitz and F′ has bounded variation locally; the one-sided derivatives at 0 exist. Since F is even and F(0)=0, the derivative jump is 2F′(0+)=ν({0})=Σ_θ μ({θ})². Solving the distributional scalar ODE on 0≤φ<π (or differentiating the integral with its initial right derivative directly) yields
`F(φ)=(1/2)∫_{[−φ,φ]} sin(φ−|t|) ν(dt)−2|A|(1−cosφ).`
Here local angles are represented in [−π,π); endpoints in the integral have zero kernel. This identity is exact for every such angle, including atom/edge cases.

Consequently
`lim_{φ→0} F(φ)/|φ|=(1/2) Σ_{ℓ straight-edge lengths} ℓ².`
Indeed on shrinking intervals the non-atomic correlation mass tends to zero, and the atom at 0 has the displayed total mass. Equivalently one can differentiate support functions from the two sides; the derivative jump at the support normal is exactly the edge length. A strictly convex body has no straight-edge atoms and therefore F=o(|φ|) even when it is not smooth.

For a polygon, let δ be the smallest positive circular gap between consecutive edge normals. For |φ|<δ only the atom of ν at 0 contributes. Thus one obtains the exact physical formula
`F(φ)=(1/2 Σ ℓ_i²)|sinφ|−2|A|(1−cosφ).`
No linearization or asymptotic approximation is needed in this neighborhood.

## 3. Genuine continuum bodies realizing every intermediate power

For each fixed 0<α<1 we construct a compact centrally symmetric, strictly convex body with a C^{1,1} boundary for which
`F(φ)=Θ_α(|φ|^{1+α})`
as φ→0 (constants may also depend on the chosen arc/background). These are actual convex bodies, not a sequence of axis palettes or a fixed discrete correlation profile.

Set q=2^{−1/α}<1/2. On a short angle arc I of length at most 1/4, retain the two extreme closed q-scaled subintervals at each step and assign equal probability to each branch. The resulting atomless Cantor probability τ is α-Ahlfors regular on its support: for r between two consecutive construction lengths Lq^{j+1}, Lq^j, a radius-r interval centered in the support contains its whole (j+1)-level cylinder and intersects only O_q(1) j-level cylinders (disjoint j-level intervals separated by gaps at least L(1−2q)q^{j−1}); their masses are 2^{−j−1},2^{−j}. So τ([t−r,t+r]) is bounded above and below by positive constant multiples of r^α, uniformly over t∈suppτ.

Define the measure μ=τ+R_π τ+c dθ, where c>0. It is atomless, π-periodic, positive on every normal-angle interval, and has zero first moment. It is an actual convex curvature measure; an elementary construction avoids assuming an abstract existence theorem. Set p(θ)=∫_{[0,θ]} τ_unit(t) μ(dt), where τ_unit(t)=(-sin t,cos t). This curve is continuous, periodic by the zero first moment, and for every angle θ_0 its point p(θ_0) is the unique maximizer of n(θ_0)·p(θ). Indeed on the forward half-circle the signed dot product difference is the integral of sin(θ_0−t)<0 against a measure positive on each interval; on the other half-circle use the negative of the complementary integral to the same full-period point, again strictly negative. The convex hull of p thus has this curve as its entire boundary, is strictly convex and full-dimensional. It is centrally symmetric up to translation because μ is π-periodic. Its arclength parameter is s(θ)=μ([0,θ]), since the vector measure dp has continuous unit direction τ_unit and total variation μ. The inverse θ(s) is Lipschitz with constant at most 1/c. The arclength-parametrized boundary has the unit tangent τ_unit(θ(s)), continuous and Lipschitz, hence is C^{1,1}. In particular its surface-area measure is exactly μ.

For small r the opposite Cantor arcs have no close cross pairs, and all terms in ν([−r,r]) involving the uniform background are O(r). The two same-arc Cantor contributions are Θ(r^α) by Ahlfors regularity. Since α<1,
ν([−r,r])=Θ(r^α).
For φ>0 small the correlation integral is bounded above by (φ/2)ν([−φ,φ]) and below by (sin(φ/2)/2)ν([−φ/2,φ/2]); these are both of order φ^{1+α}. The subtracted 2|A|(1−cosφ) is O(φ²), strictly lower order. This proves the claimed full asymptotic scale, without requiring convergence to an exact constant (self-similar correlations may have log-periodic variation).

Thus smooth positive-radius ellipses show a quadratic response, polygons show a linear response, and genuine strictly convex C^{1,1} bodies realize every intervening fixed exponent. This concerns translation-integrated weighted crossing areas; it does NOT itself prove a sharp zero-margin strong-net size or a pointwise intersection-count bound.

## 4. Independent exact controls

The replay uses the previous rational polygon full translation-plane slab sweep to compare F against the polygon small-angle formula, and independently compares both to the actual mixed area of the two rotated polygon hulls. Four real polygon types (including triangles, squares, hexagons and an asymmetric pentagon), at four nonzero rational tan-half-angle rotations each, give 16 banks, 804 exact slabs, 10562 exact area cells, and 176 independent physical segment-intersection tests. Every angle lies strictly within the nearest edge-normal gap and every formula matches exactly. Six, eight, ten and twelve crossing-region classes appear, so weighting is materially necessary.

For the fractal controls, take finite depth-six extreme-branch Cantor nodes in a rational stereographic parameter interval, with ratios q=1/4,1/3,2/5, give their rational unit normals equal weights, and concatenate the corresponding unit-tangent scaled edges and their negatives to form actual 128-sided centrally symmetric convex polygons. Both convexity and exact edge weights are checked. At each scale k=2,...,6 the ordered-pair proximity count in the rational Cantor parameter is tested against 2^{−k} through 3·2^{−k}; for q≤1/3 equality holds. These are 61440 exact pair tests. Evaluate the exact rotated mixed area by scanning actual vertex support values, independently evaluate the correlation integral by all rational pairs of unit normals (cos angular distance is their dot product, sine absolute distance is the absolute determinant), and match exactly for all 15 polygon/scale controls. The exact rescaled values F/(sinφ·2^{−k}) are between 1/10 and 10; decimal display is for readability only. Finite polygons alone are not the proof of the infinite limiting body; the uniform Cantor estimate and actual measure-to-body construction supply that proof.
