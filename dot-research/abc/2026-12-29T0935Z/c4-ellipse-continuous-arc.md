# Complete continuous one-scale pseudodisk classification for connected shape sets

Let X be any compact connected set of determinant-one SPD two-by-two matrices; each S in X is a shape independently of its size. For each distinct shape S assign exactly one area E(S)>0, continuously in S. The physical ellipse covariance is E(S) S. Ask whether this continuous one-scale family is compatible under *all translates* (boundaries of any two noncoincident translated members meet at most twice).

Using the normalized Loewner result and shape-distance formula from `c4-ellipse-palette-scale.md`, this has a complete answer:

**Theorem.** If X is a singleton the answer is trivial with zero minimal area spread. Otherwise a continuous one-scale assignment exists if and only if X is a rectifiable simple arc in the metric d(S,T)=log lambda_max(S^(-1/2) T S^(-1/2)). The least possible span of ell=log E is exactly three times the metric arc length of X. In particular loops, branching continua, and simple arcs of infinite metric length do not admit such an assignment. This is a complete criterion for the *universal pseudodisk mechanism*, not a necessary classification of arbitrary families with linear strong-net sizes.

**Proof.** For every two shapes compatibility is exactly |ell(S)−ell(T)|≥3d(S,T), with the Loewner order arranged by the scalar ell. A continuous compatible ell is injective. Because X is compact connected, its image is a compact real interval [L,H], and the injection is a homeomorphism to that interval. Thus X is a simple arc with ordering by ell. For any increasing partition of [L,H] its inverse-image shape distance sum is at most (H−L)/3 by adding the adjacent inequalities. Taking the supremum gives finite arc length at most (H−L)/3. Conversely, for a rectifiable simple arc, the accumulated metric arc length from one end is continuous and strictly increasing (any two distinct shapes along the arc have positive distance). Assign ell to equal three times this length. The subarc length between each pair bounds their metric distance by definition, so compatibility holds for all pairs. Its span equals three times total arc length, attaining the lower bound. A repeated shape can be assigned multiple scales along an unwrapped path in a different model; the one-scale-per-shape requirement here matters.

## Differential shape law with arbitrary rotating axes

For a regular C¹ simple arc write

    S(s)=R(theta(s)) diag(exp(h(s)),exp(−h(s))) R(theta(s))^T,
    ell(s)=log E(s).

Here R is the planar rotation, h is log aspect ratio (can be signed if the choice of labeled axis varies), and d has infinitesimal speed

    speed(s)=sqrt( h'(s)^2 + 4 sinh^2(h(s)) theta'(s)^2 ).

Indeed S(s+ds)=S(s)+S' ds+o(ds), so its relative shape matrix is I+S^(-1/2)S'S^(-1/2) ds+o(ds). The symmetric differential has zero trace because det S=1; its eigenvalues are ±v. Taking the logarithm of the larger relative eigenvalue gives d=v|ds|+o(|ds|). In the principal rotating basis the differential is

    [[ h', (exp(h)−exp(−h)) theta' ],
     [ (exp(h)−exp(−h)) theta', −h' ]].

Its positive eigenvalue is the stated speed. The metric length is the integral of this speed (local uniform first-order expansion on compact C¹ arcs, with subdivision/Riemann sums). Thus the optimal log-area spread is

    3 ∫ sqrt(h'^2 + 4 sinh^2(h) theta'^2) ds.

For a C¹ continuous one-scale assignment along an injectively parametrized arc, ell must be strictly monotone; in either orientation its derivative must satisfy |ell'|≥3 speed pointwise by the infinitesimal distance inequality. Conversely, monotonic ell with this differential bound gives each pair the compatible gap by integrating speed along its intervening subarc. The arc-length assignment attains equality. The formula remains meaningful at isotropic points (h=0) when an eigenaxis may not be unique: rotational speed there costs nothing, and the intrinsic matrix differential formula does not depend on the selected axis convention.

For the source common-axis parameterization h=2s, ell=2g(s), theta constant, this reduces exactly to the original |g'|≥3 affine-law slope mechanism. For pure rotation at fixed aspect r=e^h, it gives log-area cost 3(r−1/r) times total angular excursion, matching the earlier whole-cycle seam result when unwrapped.

The exact rational control `c4-ellipse-continuous-arc-replay.py` verifies 160 identities for the differential speed without matrix square roots or trig exponentials: represent a rotation by rational unit vectors, put r=exp(h)>0 rational, and compute the similar trace-zero matrix M=S^(-1) S'. Then −det M=h'^2+(r−1/r)^2 theta'^2 exactly. The structural continuum theorem is analytic and not based on those finite controls.
