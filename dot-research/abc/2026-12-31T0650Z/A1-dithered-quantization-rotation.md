# A1: subtractively dithered physical-query quantization, exact leading rotation in two dimensions

## 1. Model and reduction to bounded independent physical noise
The quantizer acts on the actual query only. Let R be orthogonal, σ a cell spacing, and D independent uniform on the unit torus [-1/2,1/2)^d. Define subtractively dithered rotated rounding
                  Q_{σ,R,D}(X)= σ R(round(RᵀX/σ+D)−D).
Ties occur with conditional probability zero. For every fixed X the fractional part modulo one of RᵀX/σ+D is uniform, coordinatewise independently. Thus the rounding error
Q_{σ,R,D}(X)−X = σ R(round(RᵀX/σ+D)−(RᵀX/σ+D))
has exactly the law σ R U, U uniform on [-1/2,1/2]^d, independent of X. This is one common physical query error at every decision. This statement does not apply unchanged to deterministic undithered rounding, a fixed unrepeated dither depending on query, or quantizing the database/comparison arrangement itself.

For a fixed finite comparison arrangement, any Gaussian full-density base X and any equality-valued or ordered path-pair feature, the recursive flat-kernel theorem of A1-recursive-flat-kernels-all-orders applies to this bounded additive error law, with |RU|≤√d/2. In particular its exact short-displacement identity holds for **every** error realization whenever σ√d/2<δ (the fixed geometry's short-displacement cutoff). There is no Gaussian long-tail remainder in this case. The resulting finite rank integral is holomorphic for all complex σ (entire): on any bounded complex disk, the Gaussian continuation has an integrable Gaussian envelope in tangential surface coordinates and the normal kernel/velocity supports are bounded. Thus for sufficiently small positive σ actual feature loss equals its convergent local series, not merely an asymptotic expansion with an exponentially small ambiguity. The physical loss for large σ need not equal that same entire continuation.

## 2. Exact leading coefficient for a rotated box
Let active facet normals n_i have positive Gaussian surface weights w_i. Their first physical feature loss coefficient is
                  Φ(R)=∑_i w_i E|n_i·R U|.
This follows by the earlier exact crossing Jacobian and the O(σ²) bound on multi-plane crossings; it does not require Gaussian error. Equivalently it is rank-one of the recursive local kernel.

For any normal's vector of absolute coordinate coefficients A=(a_1,...,a_r), after discarding zero coordinates (all-zero gives zero), define h=∑a_j/2. For positive a_j,
E|∑_j a_j U_j| =
   2/[(r+1)!∏ a_j] · ∑_{S⊂[r]} (−1)^{|S|}
                    (h−∑_{j∈S}a_j)_+^{r+1}.                    (1)
Indeed write a_j U_j=Y_j−a_j/2 with Y_j uniform on [0,a_j], and use symmetry to double E[(h−∑Y_j)_+]. Integrate over the positive orthant, exclude each upper-bound violation by inclusion-exclusion with a coordinate translation, and use the simplex integral ∫_{x≥0}(t−∑x)_+ dx=t_+^{r+1}/(r+1)!. This is exact finite arithmetic for rational coefficients and applies also across zero-coordinate limits by discarding them.

For d=2 and a≥b≥0, an elementary simpler expression is
                       E|a U+b V|=a/4+b²/(12a).                 (2)
Condition on V: since |b V|≤a/2, the uniform U integral of |a U+bV| is a/4+(bV)²/a, and E V²=1/12. For a unit normal (a²+b²=1), this becomes g(a)=a/6+1/(12a), with a the larger absolute coordinate in [1/√2,1].

Already a literal two-site nearest-neighbor graph with one active line proves covariance alone cannot choose the physical quantizer orientation: all rotations of U have the same covariance I/12, but a normal along a grid axis gives mean absolute projection 1/4, whereas at 45° it gives √2/6<1/4. The leading Gaussian covariance surrogate is completely indifferent to rotation, yet actual dithered query disagreement strictly prefers the diagonal at sufficiently small positive σ (the leading difference is strict).

## 3. Exact polynomial stationary characterization for arbitrary 2D normals and weights
The square quantizer is invariant under rotations by π/2. Parametrize one period by θ∈[−π/4,π/4], t=tanθ∈[−1,1]. For n_i=(a_i,b_i) unit, its two projection magnitudes are |a_i+b_i t|/sqrt(1+t²) and |b_i−a_i t|/sqrt(1+t²). The active larger one changes only at the linear switch equations
                    a_i+b_i t = ±(b_i−a_i t).
Split the interval at all such switch points. In each open subinterval choose l_i(t)=p_i+q_i t, the signed positive larger linear expression. It never vanishes. The leading objective is exactly
  Φ(t) = R(t)/(12 sqrt(1+t²)),
  R(t)=∑_i w_i [2 l_i(t)+(1+t²)/l_i(t)].
Its derivative vanishes iff (1+t²)R'(t)−t R(t)=0. Direct simplification and positive denominator clearing give a polynomial
N(t)=∑_i w_i(q_i−p_i t)[2l_i(t)²−(1+t²)]∏_{j≠i}l_j(t)²,        (3)
of degree at most 2m+1 for m normals. At a switch the function is continuous (indeed first derivative agrees because the derivative of g vanishes at a=1/√2), but the switches are included as candidates regardless. All global minima lie at chart endpoints, switches, stationary roots of (3) within the intervals, or a constant interval on which N identically vanishes (its endpoints suffice).

For rational unit normals and rational positive weights these are O(m) intervals and polynomials of O(m) degree and polynomial coefficient bit lengths. Exact real-root isolation by Sturm polynomials and real algebraic value comparisons (compare positive Φ²=R²/[144(1+t²)]) give a deterministic polynomial bit-time minimization in this leading 2D model. If the weights are supplied as general real Gaussian surface integrals, the same finite characterization holds but the rational exact-bit computational conclusion requires rational or suitably represented algebraic weights; no exact complexity for arbitrary real inputs or finite σ is asserted. Selection here concerns the leading coefficient, not necessarily an optimum for every finite cell spacing.

## 4. Literal three-site example whose optimum aligns with neither single face's preferred diagonal
Use sites s=(−399,0), a=(0,40), b=(399,0), undirected path s-a-b, start s. Strict navigation for every ordered database pair holds: each short path edge has length 401, less than 798 between endpoints, so the intermediate site strictly approaches either far database target. For continuous queries, the first line separates stop at s from moving to a; on the latter side, the second line decides whether to continue to b. The first line is a whole active line, the second an active half-line. Their normals are
n_1=(399,40)/401, n_2=(399,−40)/401,
with directions ±α around the horizontal, α=atan(40/399). Their comparison lines intersect at q0=(0,(40²−399²)/(2·40)).
Choose a standard-covariance Gaussian base mean μ=q0+T e_2 where e_2=(sin α,cos α) is the direction of the second line ray into the a-reaching side. Then the first entire line weight is φ(0)exp(−(T sin(2α))²/2), strictly decreasing for T>0, and the second active half-line weight is φ(0)Pr[N(T,1)>0], strictly increasing. At T=0 the first is twice the second; as T→∞ it is zero while the second tends to φ(0). Hence one unique positive T makes the two real Gaussian facet weights equal.

The one-interface function on angular distance from its grid-axis normal is f(t)=cos t/6+1/(12 cos t), for |t|≤π/4. Its unique minimum in one square period is diagonal alignment. On the circle of orientations of period π/2, the two individual preferred orientations of this example are π/4±α, separated by 2α<π/4. Every point on their complementary long arc is strictly dominated in at least one of the two distances-to-preferred-orientation, weakly in both, by some point on the shorter connecting arc: the two distances sum to ≥ their mutual distance, and equality occurs only along that unique shorter geodesic. Because the one-face cost strictly increases with distance from its preferred diagonal on [0,π/4], a global minimum lies on the short arc.

Throughout that arc both distances to individual minima are ≤2α. The angular second derivative of f is
                  f''(t)=(2−cos²t−2cos⁴t)/(12 cos³t).
On this short arc the maximum cos²t is cos²(π/4−2α); the exact rational evaluation in the replay proves 2−a²−2a⁴>0 there. Thus both costs strictly convex on the arc; equal weights and reflection symmetry give their unique minimum at its midpoint π/4 (mod square symmetry), **not** either individual normal's diagonal orientation. This is a genuine physical query terminal/path comparison geometry rather than an arbitrary weight bank. The midpoint and candidate values are independently verified algebraically for normalized equal weights.

## 5. Independent exact controls
The main standalone replay checks (1) on 126 rational banks in dimensions 1,...,7 (zero coefficients allowed). It independently constructs the convolution density of the weighted sum by piecewise polynomial antiderivatives and shifted interval convolutions (2157 resulting density intervals), integrates |sum−h| exactly, and compares to the inclusion-exclusion formula. Both computations use rationals.

It also generates 49 rational-normal/weight rotation banks (m=1,...,8 and the symmetric two-face example). It explicitly forms each polynomial (3), independently differentiates the rational expression R(t) at rational interior test points and checks equality after clearing denominators (216 intervals, 864 exact derivative checks). It performs primitive-rational Sturm root counts and dyadic isolation, 99 stationary roots verified. The symmetric example's root on the chart interior is t=0, while the global optimum is the common period endpoint ±1; the other candidate switches are ±359/439. A second standalone rational replay certifies convexity radius and compares squared objective at all five candidate values, finding strictly lower common endpoint value. The latter also controls the literal three-site path distances.
The result does not claim an optimal high-dimensional rotation algorithm, nor tie-free global uniqueness for arbitrary normals and weights. It supplies an exact criterion and practical two-dimensional leading optimizer for the genuinely dithered physical-query law.
