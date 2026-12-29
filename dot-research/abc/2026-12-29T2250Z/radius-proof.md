# Explicit conservative radius for the new full-space insertion exclusion

The strict verifier in abc-c5-new15-open-neighborhood already establishes a positive perturbation neighborhood of the new fifteen-point stock, uniformly for every distinct insertion. The following elementary coefficient estimate makes that radius explicit (extremely conservative, not intended to be practically optimal):
\[
 \boxed{\epsilon=2^{-2048}}
\]
in the displayed integral-coordinate units of the new fifteen labels. Every coordinate of every old label may vary independently by at most this amount.

## 1. What requires stability

The strict independent verifier uses only exact integer sign comparisons after clearing denominators. Every required definite sign is strict, hence its integer margin is at least one. This includes the old affine and moment determinant signs, rational hybrid center affine and moment signs, all definite interval signs for regular and clone dynamic certificates, definite shallow-surface omission and inferred partition signs for hybrid leaves, and the strict containment of reserved boxes in the clone cubes. Originally uncertain signs in a hybrid upper catalogue need not become definite or be preserved as uncertain: keep the conservative original possible contributions. Old strict GP makes sparse side/interior sets stable. The clone factorizations use only contact identities; exactly-zero contact constants remain identically zero under old-coordinate perturbations, and other base constants are nonzero by GP. Keep the previously chosen planar projection coordinate pair whenever used: its old determinant is nonzero and can be kept nonzero, so other coordinate-axis choices need not be revisited.

With this fixed finite cover, all primitive box and center constants are fixed independently of the old-coordinate variables. The primary cube radius R and clone radii remain fixed positive integers. Moving the clone centers moves their charts, but the strict finite-box containment comparisons are among the signs to be preserved.

## 2. Size bounds on the finite certificate data

The attached metadata audit reads the complete proof data and obtains:
* largest absolute displayed old coordinate needs at most 34 binary bits;
* longest box path has depth 60, hence its dyadic denominator is at most 2^60;
* every stored rational center numerator/denominator needs at most 94 bits;
* primary and clone radii need at most 36 bits;
* every reconstructed cube endpoint numerator, bounded by R·2^60, needs at most 96 bits.

Thus every primitive fixed integer in the formulas below has absolute value <2^128. Under a sup-coordinate perturbation ≤1, all 45 old-coordinate variables have absolute value <2^40. These deliberately slack powers avoid delicate bit-level estimates.

## 3. Uniform polynomial arithmetic bound

Write ||f||_1 for the sum of the absolute values of the monomial coefficients of an integer polynomial f in the 45 old-coordinate variables. It is subadditive and submultiplicative. Each required integer sign bound of the verifier is a continuous piecewise integer-coefficient polynomial, with every branch of degree ≤16 and coefficient norm ≤2^1024. Here is a direct conservative accounting of those claims, including the hybrid and clone formulas.

An oriented four-point determinant is the sum of six products of three coordinate differences. Its degree is at most three and coefficient norm at most 6·2³=48<2^6. The barycentric numerator coefficient is obtained by evaluating this determinant with one row replaced by 0 or a coordinate unit vector and subtracting the constant; its coefficient norm is at most 96<2^8. The squared norm of one old point has degree two and norm three. Consequently any sphere linear coefficient C_j or constant b, a sum of four products of barycentric coefficients and squared old norms, has degree ≤5 and norm <4·2^8·3<2^12. The old five-site circuit moment has degree ≤5 and norm <5·2^6·3<2^11. Plane normals, their constant, projected barycentric coefficients and planar power coefficients are smaller than these same respective bounds (the projected area determinant has two products of two differences).

For a clone center p_i, the barycentric base x=A_j(p_i) has degree ≤4 and norm <2^10; the sphere base F_Q(p_i) has degree ≤6 and norm <2^15; and each component of g=2D p_i−C_Q has degree ≤5 and norm <2^13. These are obtained just by the three-coordinate products and sums in the displayed formulas.

For clarity, here is a conservative per-family bound on each fully expanded branch after the exact integer scalings in the verifier. Every factor from a primitive fixed endpoint, coordinate numerator, denominator, radius or center is bounded by 2^128 individually; products such as q^4 are counted as four such factors. Choosing an endpoint for a min/max expression contributes no degree and no extra coefficient factor.

| sign family | degree bound | coefficient-norm bound (very loose) |
|---|---:|---:|
| old orientations, old circuit moments, old plane normals and projected orientation | 6 | 2^20 |
| ordinary linear barycentric/plane bounds, including center tests | 6 | 2^300 |
| interior separable quadratic bounds after multiplying by 4D q² | 10 | 2^320 |
| infinity-chart homogeneous linear/quadratic bounds | 6 | 2^550 |
| clone nonzero-base linear and divided zero-base linear bounds | 6 | 2^420 |
| clone divided sphere quotient or nonzero-base sphere bound | 8 | 2^820 |
| fixed-box containment of moving clone / fixed rational center / relevant branch tests | 10 | 2^320 |

For the interior quadratic row, the integer branches are sums of at most four terms of forms 4D b q², 4D(D k²−C_j k q), and −C_j² q², where k is an interval endpoint. The determinant and sphere coefficient bounds above give, for example, <2^(2+6+13+256) and <2^(24+256) for the largest terms, well below 2^320 after summation. For infinity charts the highest constant product uses R² and two interval endpoints (four factors); its coefficient is at most the D or C/b bound. For clone general sphere bounds the highest product is D R_i² τ_num² ||u_num||² (six factors), degree ≤3 in D and coefficient contribution bounded by 2^(6+6·128) before fixed small summation, below 2^820. Terms involving the sphere base carry q^4 (four factors), and its mixed g term carries R_i, two parameter endpoints and q² (five factors); again smaller. Dividing out a vanishing contact factor in clone charts gives the exact quotient polynomial in the verifier, not a division by any variable coordinate. All other listed rows use only shorter sums/products from the same formulas. Thus the looser common bounds degree 16 and norm 2^1024 certainly dominate.

Interval min/max bounds are finite continuous piecewise polynomials. The clamped quadratic minimum is also continuous after the exact positive scaling 4D q²: at the boundary between endpoint and interior critical-point branches the endpoint term 4D(D k²−C_j kq) equals −(C_j q)². We keep D>0 by the orientation sign estimates. All these functions are therefore Lipschitz along a perturbation segment with the maximum derivative bound of their finitely many polynomial branches. A polynomial branch that ceases to be selected does not make the bound discontinuous. The verifier's discrete sign-side choices are kept fixed by the strict inequalities themselves (a noninferred hybrid sign remains safely treated as uncertain). Zero contact factors in clone charts are exact identities, not sign choices.

## 4. Explicit perturbation inequality

For a polynomial f of total degree at most 16 and coefficient norm at most 2^1024, on the coordinate box |x_i|≤2^40,
\[
 \sum_i|\partial_i f(x)|\le
 16\,2^{1024}\,(2^{40})^{15}=2^{1628}.
\]
This follows term by term: the sum of a monomial's derivative exponents is its total degree. It also bounds the Lipschitz constant along an old-coordinate segment in sup norm for the piecewise bounds above, by continuity and the branchwise derivative estimate. Apply it with the independent old-coordinate sup perturbation 2^-2048 (which is <1). Every required sign margin can change by at most 2^(1628−2048)=2^-420<1/2. Its original strict integer margin was at least one, so it retains its sign. All identities and the same finite tree cover therefore remain valid for these simultaneous perturbations.

This proves the advertised explicit radius in the displayed new integer coordinate units. It is chosen for a very transparent uniform arithmetic estimate rather than a maximal perturbation radius; no larger numerical radius is claimed.

Combined with the strict whole-space verifier and the persistence argument for nongeneric inserted points, this strengthens the new fixed-stock barrier to a genuinely uniform explicit coordinate neighborhood. It is still only a neighborhood of this new fifteen-stock, not a proof of the general H(16,3) value.
