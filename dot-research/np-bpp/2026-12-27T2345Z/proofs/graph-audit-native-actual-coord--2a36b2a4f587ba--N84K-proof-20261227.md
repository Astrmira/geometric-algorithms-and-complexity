# Actual coordinate-flat scalable projector acquisition, exact affine secant replacement, and empty-menu gap

## 1. Actual chart and always-available scalar baseline

Take a square positive proper cubic native inventory with N actual materials and N original rows. Let a nonempty verified necessary integer affine chart be

    L = a + B Z^d ⊆ {x : Ax=1},

with a genuine full independent integer direction basis B, and containing every actual binary exact target. These targets might not exist. This is an integer-affine chart, not a global restriction that all physical coordinates are already Boolean. If L is empty, exact infeasibility is immediate by its necessary status. The original physical coordinate weights are one; no physical material is replaced by its abstract readout.

Let K=span_R(B), G=B^T B, μ=(1/3)1, c the true Euclidean orthogonal projection of μ onto a+K, and r=x−c. Each actual homogeneous direction sums zero by column degree three, hence 1 and μ are perpendicular to K. Since c−μ is perpendicular to K as well, c is perpendicular to K. Every physical integer point has sum x_i=N/3 (similarly c), and

    E(x)=sum_i x_i(x_i−1)
        = ||r||² − R_target,
    R_target=2N/9−||c−μ||².

E is an even nonnegative integer and is zero exactly for a binary exact word. This is the exact-chart integer energy objective, not a lower bound on arbitrary defective physical words outside Ax=1.

For each actual physical coordinate choose its true rational dual q_i=P_K e_i, with integer coefficient normal m_i=B^T e_i. Then q_i^T r=x_i−c_i, and the actual integer-coordinate adjacent secant is

    (q_i^T r)² >= (1−2c_i)(q_i^T r)+c_i(1−c_i),

whose difference is exactly x_i(x_i−1) ≥0. This uses the adjacent integer values x_i=0,1, whether or not c_i itself lies strictly between them. Summing these lines with unit weights gives resource sum_i q_i q_i^T=P_K, and full slope sum_i (1−2c_i)q_i=P_K(1−2c)=0. Their total intercept is sum_i c_i(1−c_i)=R_target. Thus the physical coordinate secants provide an always available exact-radius baseline frame on every such current chart. A constant-coordinate q_i=0 is treated separately: x_i=c_i is an actual integer constant, and if outside {0,1} there is immediate exact infeasibility. Boolean constants have zero resource and need not be included in the scalable-flat calculations.

## 2. Mechanical exact LP for scalable actual flat support

Let U be any nonzero subspace spanned by selected actual coordinate dual normals, of rank t. Its full coordinate flat C consists of all actual nonzero q_i lying in U (or a separately chosen spanning support I⊆C may be tested). Raw current coordinate normal closure is a finite exact linear-algebra operation, using the equivalent m_i chart. The preceding general whole-flat integer Boolean hull method can be acquired directly WITHOUT a scalable metric; this note determines when it has a particularly concrete orthogonal projected-energy certificate.

Choose a full independent column basis M for the coefficient normals of U, and write Q=B G^-1 M, D_Q=Q^TQ=M^T G^-1 M. Q spans U and consists of true dual columns. The physical projector onto U is P_U=Q D_Q^-1 Q^T. To ask whether selected normals positively scale to this projector, solve the rational linear system of matrix entries

    sum_{i∈I} w_i m_i m_i^T = M D_Q^-1 M^T,
    w_i >= 0.

This is equivalent to sum w_i q_i q_i^T=P_U: restrict the physical quadratic forms to K and substitute the full basis B, using B^T q_i=m_i and B^T Q=M. Every nonzero q_i has a positive norm; trace of the resource identity implies w_i<=t/||q_i||², so the LP is bounded. Maximize tau subject additionally to each w_i>=tau and tau>=0. A verified rational feasible solution of positive tau is exactly a positive scaling of ALL the selected support. Exact rational LP is polynomial in the actual matrix/bit encoding. A failed feasibility or tau=0 certifies no all-positive scaling under the tested support, NOT physical infeasibility or absence of a useful integer flat hull.

If it is desirable to acquire the largest possible positive support of this normalized projector, independently maximize each w_i in the nonnegative feasible LP. A coordinate can be positive in some scaling iff its attained maximum is positive. If there is at least one feasible scaling, average one verified feasible witness with positive value for each such coordinate; averaging preserves resource equality and nonnegativity and makes all achievable coordinates positive simultaneously. Drop exactly the always-zero coordinates. This gives the unique maximal support by inclusion among feasible scalings, not a maximal integer-hull shrink or global optimum across unrelated subspaces. The remaining positive support still spans U by its projector resource. If the normalized LP is infeasible no such support exists.

For a positive chosen scaling, rescale all weights by any rational lambda>0 small enough that lambda w_i<=1 for every actual coordinate (e.g. min(1,1/max_i w_i)). Rename these rescaled weights w_i, so

    0<w_i<=1,     sum_{i∈I} w_i q_i q_i^T=lambda P_U.

Only these fractions of the unit physical baseline resources will be removed. This uses actual per-coordinate support, respecting physical multiplicity; equal normal labels occurring in different material copies remain genuine distinct terms and can be aggregated computationally only with exact weight accounting.

## 3. Exact affine joint envelope replacement; nonzero slope accounted

Define the removed slope vector and intercept, respectively,

    ell = sum_{i∈I} w_i(1−2c_i) q_i ∈ U,
    b = sum_{i∈I} w_i c_i(1−c_i).

Neither ell=0 nor balanced individual flat slopes is assumed. The joint profile p=Q^T r, where Q's independent columns are the true duals chosen above, has actual squared projector norm p^T D_Q^-1 p. Since ell∈U, there is a unique rational slope s in profile coordinates such that lambda Q s=ell (explicitly s=D_Q^-1 Q^T ell / lambda). Let beta=b/lambda. For every current actual integer word the exact identity is

    lambda (p^T D_Q^-1 p − s^T p − beta)
      = sum_{i∈I} w_i x_i(x_i−1) >= 0.

Indeed the quadratic on the left comes from the scaled projector resource, the linear term from the actual removed coordinate slopes, and the intercept from their actual coordinate chords. This is a true affine lower line on the full projected INTEGER lattice, not just an arbitrary Euclidean quadratic norm approximation. Every projected lattice point is the image of a current integer word by the definition of this true profile image; the equation does not require silently replacing its possibly nonprimitive projected lattice with Z^t.

Replace the fractions w_i of the coordinate scalar baseline terms by ONE joint affine-envelope block of projector multiplier lambda, slope s and intercept beta. Keep all other physical coordinate terms (selected remaining fraction 1−w_i). The total resource is still exactly P_K. Crucially, removed slope ell is EXACTLY reinstated by lambda Qs, including when it is nonzero; total slope remains zero. Removed intercept b is exactly reinstated by lambda beta, so the whole frame remains at actual target radius R_target. This is not using a constant joint intercept while discarding the removed linear slope. If a constant joint line is desired specifically, it requires ell=0 or a separate certified compensation.

Now consider the exact full simultaneous Boolean menu of the positive support I in the current integer chart. Choose t independent actual coordinate normals from I; their original physical coordinate bits determine every other support coordinate affinely on L. Thus the menu can be computed by at most 2^t actual basis-bit assignments, testing exact projected integer lattice membership and every dependent actual coordinate Boolean condition. This is the previous rank-flat menu procedure; no CVP search is needed.

If this menu is NONEMPTY, choose an actual integer point realizing one of its profiles. Every support coordinate there is Boolean and every weighted slack on the right is zero. Hence beta is the exact best affine intercept at the chosen slope, not merely valid. Conversely because all weights are strictly positive and integer-coordinate slacks nonnegative, equality at an actual joint profile occurs iff every support coordinate is Boolean. The exact minimizing joint profile menu therefore corresponds precisely to the simultaneous Boolean menu of I under the invertible affine chart between the independent actual coordinates and p. Its integer affine hull refinement is exactly the whole-support Boolean hull refinement, in the correct integer projection coordinates (account for rational center offset). Since the full baseline frame reaches exact binary radius, any true binary exact target must attain equality in the positive joint term. The resulting inverse-image integer affine hull is necessary. This yields the explicit scalable projector justification for a flat-hull refinement; direct flat hull validity itself does not require the LP.

If this menu is EMPTY, every current integer word has at least one nonbinary integer coordinate among I. Its x_i(x_i−1) is at least 2, so the exact identity gives a stronger valid joint affine intercept

    beta' = beta + 2 min_{i∈I} w_i / lambda.

Replace the baseline fractions by this strengthened line with the SAME slope and multiplier. The resource and full slope cancellation are unchanged and total intercept increases by 2 min_i w_i>0. Thus

    E(x) >= 2 min_{i∈I} w_i > 0

throughout the genuine current integer chart, proving exact NO because all true targets were retained. Since E is even integer this can also be rounded to the next even nonnegative integer. No minimizer or unverified CVP oracle is invoked. In fact emptiness of the exact Boolean menu alone already proves NO; the point here is its explicit positive joint-envelope certificate on the same physical resource budget. If all physical constants were Boolean and no positive scalable support is found, this particular projector replacement is unavailable, not a proof of infeasibility.

## 4. Strict actual non-scalable rank-two coordinate flat

Scalability is not automatic for actual full native coordinate projections. Reuse the already frozen actual connected N84K twin-cloud integer-feasible NO family based on the scalar N12 aggregate chart, no new stock. Its true homogeneous physical space decomposes orthogonally into private pair anti-directions b_j=e_{u_j}−e_{v_j} with norm²2, and one aggregate direction g' with ||g'||²=240K. Every old aggregate derivative k_v is one of 1,−2,4 and hence nonzero. The exact actual physical duals for a member u of pair j of cloud v, and its counterpart v_j, are respectively

    q_u = b_j/2 − k_v g'/(2·240K),
    q_(v_j) = −b_j/2 − k_v g'/(2·240K).

All singleton duals lie in span(g'), and each other pair uses its own distinct orthogonal anti-direction. These identities were verified on the actual scalar/split integer lattice, not a guessed abstract Parseval frame.

Choose one member u_j from each of TWO distinct actual private pair nodes j,k. Their q vectors are independent by distinct anti components. Their two-dimensional span U contains exactly these two actual physical coordinate readouts among all nonzero coordinate duals: no singleton can belong because it has no anti part; a member of any third pair has an anti direction not in U; the opposite member of pair j would require the coefficient of q_u_j to be −1 and that of q_u_k zero from anti components, but then the aggregate sign is opposite to the required unchanged nonzero aggregate component. Likewise for the opposite member of pair k. Thus its full actual coordinate flat has exactly these two labels. Their inner product is k_(cloud j) k_(cloud k)/(4·240K), nonzero. This is a genuine actual rank-two flat, not an arbitrary chosen subset missing other directions in its span.

Two independent nonorthogonal vectors in a two-dimensional Euclidean plane cannot have positive outer-product weights summing to its identity: in an orthonormal coordinate chart, writing the two weighted columns as a square invertible matrix C, projector equality is C C^T=I, implying C orthogonal and its columns orthogonal, a contradiction. Hence the normalized positive-support LP is infeasible on this actual flat. This shows that the direct actual rank-flat Boolean hull operation is structurally broader than the projector/scalable-frame representation, even in an existing proper connected cubic physical integer chart. It does NOT assert this particular two-label flat has a useful strict hull loss or new NO certificate, and no new physical stock or highgirth statement is made.

## 5. Acquisition scope

One can enumerate actual coordinate normal flats of rank at most t by generating subsets and exact closure/rank tests, as in the separate whole-flat hull proof, and run the scalable projector LP on each full closure or its maximal scalable support. This yields a mechanical search for E7-type joint projector certificates and exact minimizer hulls within an actual existing scalar resource budget. No small list of favorable flats, scalability probability, useful hull shrink or universal progress is assumed. Flat/LP cost, projected integer menu enumeration and any later chart refinements must be explicitly accounted for. The method proves actual exact-chart integer lower certificates, not arbitrary physical near-gap lower bounds, a generic solver or NP inclusion. Credit standard frame scalability via linear equations/LP and the prior actual residue secants and rank-flat hull algorithms. No raw rerun.
