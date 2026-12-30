# Quadratic critical-point guards on the sphere: sharp metric palettes for every 2<=k<=d

Fix dimension d>=2. On suitably chosen N-point rational spherical stocks, every k-subset for 2<=k<=d is a genuine strict ellipsoid trace, even by forms arbitrarily close to identity. Yet the worst-case minimal metric-shape palette to realize all k-subsets is Theta_{d,k}(N^k). More strongly, use n distinguished spherical cores and d nearby guards per core, N=(d+1)n. Any single SPD shape realizes at most binom(d,k) designated core-only k-sets; hence at least binom(n,k)/binom(d,k) shapes are necessary. For fixed d,k and fixed rational eta>0 all site coordinates and near-I witness coefficients/centers/squared radii can have O(log N) bits. The argument differs from the earlier unrestricted-stock Euclidean simplex guards: all guards here lie on the unit sphere, and their critical-point constraints force every selected core chord to be an eigenvector of the shared shape. This establishes the sharp worst-case spherical palette exponent for the small range 2<=k<=d. Combined with the sphere Chebyshev sunflower theorem for d<k<=K, all feasible spherical k>=2 have worst-case palette Theta(N^k). This does not contradict the special *same curve stock* where the low sizes have one fixed shape: worst-case stocks may differ.

## 1. Rational generic sphere cores with forest and dot-product conditions

Pick n distinct rational cores p_i on S^(d-1), affinely in general position, satisfying:

(i) every d distinct chord edges forming a forest on core labels have linearly independent difference vectors;
(ii) every two distinct unordered core chords have nonzero dot product (arbitrary orientations).

These simultaneous conditions are generic and admit polynomial-bit rational cores for fixed d. Use ordinary rational stereographic coordinates in R^(d-1) for each core and clear denominators in the relevant determinant or dot-product polynomial. The d-forest determinant is not identically zero: root each tree component, assign root sites arbitrarily on the sphere, then traverse the d forest edges. For each new child choose a spherical point so its chord from the assigned parent is outside the span of the already assigned at most d-1 chords. The forbidden affine subspace is contained in a proper affine hyperplane, and no open spherical patch lies in such a hyperplane. The chosen new chord therefore increases rank each time. Distinctness and avoiding the stereographic pole can be arranged as well. A dot-product polynomial for two specified distinct edges is nonzero, for example choose their limiting endpoints so the two difference vectors are the same nonzero chord (if they share an endpoint, choose the two other endpoints the same); small distinct perturbations preserve nonzero dot. Affine-general-position determinant polynomials are nonzero because the sphere affinely spans R^d. There are polynomially many such polynomials at fixed d, each of bounded degree. Their nonzero product is avoided by a rational Cartesian grid of polynomial cardinality in a fixed open chart box (polynomial interpolation). Thus the claim and O_d(log n) bit cores follow.

## 2. Rational simplex guard directions in each tangent plane

At each p use a rational orthogonal basis of its tangent hyperplane p^perp. Such a basis comes from the rational Householder reflection mapping e_d to p: for p!=e_d use I-2 vv^T/(v^Tv), v=e_d-p; for p=e_d use identity. In the (d-1)-dimensional tangent coordinates pick the d nominal simplex vectors e_1,...,e_(d-1),-sum e_i. By the same facet-normal calculation in the companion simplex guard theorem, the nominal simplex contains a centered tangent ball of radius at least 1/d. Perturb each vector rationally by at most 1/(2d) in Euclidean norm; their convex hull still contains a centered tangent ball of radius at least c=1/(2d), and their norms are <=d. Thus for any tangent vector b one of the actual guard vectors u satisfies b dot u <= -c||b||.

For small positive rational epsilon put the actual spherical guard at

    g_p(u,epsilon) = [(1-epsilon^2 ||u||^2)p + 2 epsilon u] /
                        [1+epsilon^2 ||u||^2].

Because u is tangent, this is a rational unit point, and

    g_p(u,epsilon)-p = 2 epsilon u + O_d(epsilon^2),

uniformly over the allowed perturbed vectors and unit cores. At a fixed epsilon>0 the map from tangent coordinates to the sphere is stereographic, and its image of any open permitted perturbation neighborhood is an open spherical patch. Hence each new guard can be chosen rational and generic, avoiding all affine hyperplanes through d earlier stock sites by the same nonzero-polynomial rational grid argument (each hyperplane pullback nonzero on the neighborhood). This preserves full affine general position of the whole stock, with d nearby noncoincident guards at each core. For inverse-polynomial epsilon the guards too have O_d(log n) bits. The guard neighborhood constants stay uniform during this generic selection.

## 3. A surrounded strict spherical core is an approximate zero critical point

Represent a restricted quadratic by its canonical rational coefficient coordinates in the basis constant, all linear, all quadratic monomials except x_d^2; this removes the scalar sphere relation. Thus f(x)=x^T A x+B dot x+C, with A symmetric and A_dd=0. Its shape quotient pi(f) extracts the quadratic coefficients, and omitting a scalar identity term from a physical Q does not change its tangent derivatives or powers on the sphere after adjusting C. For fixed physical Q up to positive scalar, quotient vectors of all its actual restricted powers have the same ray (or are all zero if Q is scalar).

Let the coefficient infinity norm of f be M_f. On the unit sphere and its neighborhood the first and second derivatives are bounded by dimension-dependent constants times M_f. Suppose f(p)<0 at a core and all its spherical guards have f(g)>0. Write b=(I-pp^T)grad f(p) for its tangent gradient. The exact stereographic expansion and Taylor's formula give

    f(g)-f(p) = 2 epsilon b dot u + O_d(epsilon^2 M_f),

uniformly. Choose the permitted guard u with b dot u<=-c||b||. Since f(g)-f(p)>0, this implies ||b||<=C_d epsilon M_f for a uniform constant C_d. The same guard gives -f(p)<f(g)-f(p)<=C_d epsilon^2 M_f. Thus the value and every tangent gradient component satisfy

    ||critical_p(f)||_infty <= C'_d epsilon M_f,

where critical_p is the rational linear matrix consisting of the value row and all d components of (I-pp^T)(2Ap+B). The argument is uniform in f, epsilon<=1, cores and allowed guard perturbations. In particular for normalized limit witnesses as epsilon->0, every selected core becomes an actual zero tangent-critical point. Unlike ambient Euclidean guards this does not bound the normal gradient.

## 4. Two zero critical points force their chord to be an eigenvector

Suppose a restricted quadratic f has two distinct zero tangent-critical points p,q on the unit sphere. Write

    2Ap+B=lambda_p p,   2Aq+B=lambda_q q.

Average these equations and dot by p-q. Since the quadratic power difference has exactly that expression,

    0=f(p)-f(q)=[A(p+q)+B] dot(p-q)
      = (lambda_p-lambda_q)(1-p dot q)/2.

Because p!=q are unit points, 1-p dot q>0, so lambda_p=lambda_q=lambda. Subtract the two gradient equations to obtain

    2A(p-q)=lambda(p-q).

Hence their chord is a genuine eigenvector of the shared quadratic coefficient matrix (adding any scalar identity preserves eigenvectors). This holds even if the two sites are antipodal. In particular, if the restriction is affine (A=0 in the canonical coordinates), lambda=0 and B=0, and the zero value gives C=0. Thus a nonzero restriction with two actual zero tangent-critical points has nonzero quotient.

Now consider d forest edges and, for each one, a quadratic with zero tangent-critical at its two endpoints; assume that the d quadratic restrictions have a common quotient vector. In canonical coordinates their A matrices are identical. Every chosen chord is an eigenvector of A. By core condition (ii) no two are orthogonal, and real symmetric A has orthogonal eigenvectors for different eigenvalues. Thus all d chord eigenvalues agree. Core condition (i) makes the chords a basis, so A is scalar. The canonical A_dd=0 forces A=0, and the individual affine restrictions are all zero by the preceding paragraph. Consequently the joint homogeneous linear system (two critical matrices per pair, quotient differences between witnesses) has zero kernel. Also the single-pair matrix stacking its two critical matrices and pi has zero kernel. These full-column ranks are EXACT linear-algebraic consequences, not numerical eigenvalue tests.

## 5. Quantitative same-shape exclusion

For every core pair, stack its two rational critical matrices and pi; for every d-edge forest, stack its d pair-critical matrices on separate f_i coefficient vectors and quotient differences pi(f_i)-pi(f_1). By section 4 these matrices have full column rank. They have fixed dimension depending on d and rational entries of O_d(log n) bits from the generic cores. For each choose a square nonsingular row submatrix; clearing denominators gives a nonzero integer determinant and polynomially bounded cofactors at fixed dimension. Thus there are uniform inverse row-sum bounds K1,K2>=1 polynomial in n, respectively satisfying

    ||f||_infty <= K1 max(||critical_p(f)||,||critical_q(f)||,||pi(f)||),
    max_i||f_i||_infty <= K2 max(all critical residuals, all quotient differences),

for every pair and every d forest system. This is an ordinary rational matrix inverse bound, independent of actual ellipsoid centers or metric eccentricity.

Take positive rational epsilon<1/(4 C'_d K1 K2), also small enough for guard placement. Suppose one metric shape realizes several designated core k-sets (k>=2). Each chosen target includes only cores, so every guard at every included core is a strict outsider. For any edge within a target, its actual witness has two small critical residuals by section 3. The first inverse inequality gives nonzero pi(f) and ||f||<=K1||pi(f)||. If this shape's union graph of designated included pairs contains d forest edges, take one realizing witness f_i for each. Scale each positively so their common quotient is identical of infinity norm one; this is possible because the shape is the same and none of its projections is zero. Then all coefficient norms <=K1 and all >=1. Apply the common forest inverse bound to obtain

    1 <= K2 C'_d epsilon K1 < 1/4,

contradiction, since every quotient difference is zero. Therefore the union graph of all core k-sets realized by one fixed SPD shape has forest rank at most d-1. As in the previous guard theorem, every actual k-set lies in one component, and with component sizes s_i, sum(s_i-1)<=d-1. The number of such k-sets is at most sum binom(s_i,k)<=binom(d,k): represent each component by its s_i-1 private vertices plus a common anchor, and inject its k-subsets (k>=2) into k-subsets of the union of size <=d. This is the desired cap, valid for every actual SPD shape, scalar shapes included by exclusion.

The quantitative argument also shows epsilon can be inverse polynomial in n, with uniform constants depending only on d and polynomial-size rational grid cores. Additional small separation/placement requirements are inverse polynomial for these distinct rational cores; alternatively choose generic guard vectors avoiding coincidences, which suffices. Thus the actual stock rational bit bound holds.

## 6. All actual k-subsets up to d are feasible, even near identity

Because the whole spherical stock is in full affine general position, any k<=d sites have a (k-1)-dimensional affine hull containing no outsider. Use the thin-flat positive-definite metric of the original guarded-stock theorem: Q0=tau P_L+P_perp with positive small rational tau, center the selected centroid, and choose a strictly separating positive squared radius. This is an actual strict ellipsoid power G on the whole stock; its arithmetic is rational polynomial-bit at fixed dimension. Now, on a unit spherical stock, for any rational small alpha>0 the physical power

    F(x)=||x||^2-1 + alpha G(x)

has exactly the same strict signs because the baseline vanishes at every stock site. Its SPD matrix is I+alpha Q0, as close to I as desired, and its squared radius is positive since at least one strict hit is present. This also shows, more generally, that every actual strict ellipsoid trace on *any* unit spherical stock can be witnessed by forms arbitrarily close to identity. It does not imply one fixed near-I shape suffices for all traces, because the perturbation shape depends on G.

Since all binom(n,k) designated core-only sets are actual feasible traces, the cap gives at least binom(n,k)/binom(d,k) shape classes. The trivial upper binom(N,k) is valid for the whole stock because all k-subsets genuinely are feasible. For N not a multiple of d+1 add finitely many extra generic rational spherical points; the guard restriction remains and full affinely general position still ensures every k<=d subset is feasible. This proves Theta(N^k). Combined with the sunflower theorem for d<k<=K, the worst-case complete spherical k-trace palette exponent is k for every fixed feasible k>=2 (k=1 always one), and the sharp all-subset feasibility threshold is K for large stocks. These worst-case statements may use different stocks for low and high k; they do not replace the earlier simultaneous-spectrum theorem about one special common stock.

## 7. Independent controls

The replay independently checks generic spherical core forest determinants and pairwise chord dot products, exact full ranks of the single-pair and every d-forest joint critical/shape matrix, including via nonzero maximal minor modulo a prime as an exact rational rank certificate, and rational tangent guards using a Householder tangent basis. For small stocks it computes exact rational inverse bounds and an explicit guard epsilon, verifies full affine general position, and independently verifies every actual whole-stock k-subset ellipsoid power by Gram projection arithmetic with the near-identity sphere-baseline conversion. The theorem does not rely on numerical eigenvalue or tangent tests.
