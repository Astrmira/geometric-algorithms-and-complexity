# A1: jointly optimal continuous rotation and precision allocation in geometric noise susceptibility; deterministic 1.12417 integer rounding

## Result and exact model

Use the regular-interface first-order output-instability objective proved earlier, for a fixed graph/query law and either full-path or terminal labels. In a centered Gaussian common-query perturbation of a unit-vector score problem, that coefficient, apart from sqrt(2/π), is

    F(P)=sum_i w_i ||P n_i||,

where n_i are unit normals of the **actual output-changing interfaces**, w_i their nonnegative query-density surface weights, and the Gaussian noise covariance is P². This is equally a weighted integral if the interface normal measure is not written as a finite sum. Here P is symmetric positive definite. Assume a uniform base standard deviation σ>0 and a high-rate bit/covariance model: a chosen orthogonal rotation R and real nonnegative per-axis bits b_j produce

    P=R diag(σ 2^(−b_j)) R^T,
    sum_j b_j≤B.

This is a specified first-order noise-design model, not an assertion that a given decoder's actual errors are Gaussian or that covariance can be rotated independently of the stock. We optimize the coefficient of small-error terminal/path disagreement, not Recall@k or latency.

Then:

1. **Joint continuous global optimum** over orthogonal rotation and continuous bit allocation is exactly a convex program in P:

    minimize F(P)
    subject to 0≺P≼σ I,
               log det P ≥ d log σ−B log 2.

If the weighted direction measure is not identically zero, the SPD optimum P is unique and uses all B bits.
2. If no eigencap P≼σI is active at the optimum, its transformed weighted directions obey the isotropic equation

    sum_i w_i (P n_i)(P n_i)^T/||P n_i|| = (F(P)/d) I,

a genuine matrix stationarity law for the output-changing geometry. The same integral formula holds for a continuous measure.
3. For integer total bit budget B there is a **deterministic integer allocation at the continuous-optimal rotation** with coefficient at most

    sqrt(r_*) F(P_cont) ≤ sqrt(r_*) integer_opt,

    r_* = 3·4^(4/3)/(4 e ln 4), sqrt(r_*)≈1.12416223.

The rounding is a single selection of largest marginal coefficients (or dependent rounding), not a generic greedy incremental bit heuristic. This also applies to any fixed rotation with unequal pre-axis base scales, and to the block-independent covariance extension below.
4. The same convexity/rounding principles cover independent Gaussian candidate embedding errors with a shared uniform-scale covariance or with separate freely rotatable covariance blocks and one total bit budget. A compulsory common rotation across different freely chosen block spectra, general cross-block error correlation, stateful precision/page costs, and the coincident-interface split-profile objective are **not automatically convex under this formulation**.

The distinction between path-changing and terminal-changing interface measures must be retained. These two weights can produce different optimal rotations/edit policies; training-estimated measures require held-out validation or sound measure bounds.

## 1. Exact geometric reparameterization and uniqueness

The covariance eigenvalues are σ²4^(−b_j). Because σ is uniform within this block, every orthogonal spectral decomposition of a positive definite P with eigenvalues ≤σ gives exactly such nonnegative b_j=log₂(σ/λ_j(P)). The total bit constraint is precisely

    det P = σ^d 2^(−sum b_j) ≥ σ^d 2^(−B).

Thus the P formulation is equivalent to the stipulated joint rotation/bit model, not a relaxation. Equal eigenvalues allow several rotations but they represent the same covariance P².

Each norm ||P n_i|| is a convex function of the entries of P, so their nonnegative weighted sum or integral is convex. Log determinant is concave on SPD matrices (its second derivative in any nonzero symmetric direction H is −tr(P^(-1)H P^(-1)H)<0); its superlevel set is convex. The spectral upper cap is a linear matrix inequality. Feasibility is compact: the positive determinant floor together with upper eigenvalue bounds gives min eigenvalue at least σ 2^(−B). Therefore there is a minimum.

If the objective is nonzero (some nonzero direction of positive weight), any feasible P with strict determinant slack can be scaled down uniformly to the determinant floor, preserving the cap and decreasing the homogeneous objective. Hence all optima use the full budget. If two distinct SPD optima existed, their average would have strictly greater log determinant than the floor by strict concavity, and convex objective no greater than the common optimum. Scale that average down to equality to contradict optimality. Thus P* is unique. If every contributing weight or vector vanishes, the objective is identically zero and uniqueness/all-bit-use need not hold; this trivial case is excluded.

This yields a true logdet-constrained convex program (norms can be epigraphed by second-order constraints). We do not claim a particular exact numerical solver's performance; approximate optimizers/weights can be handled with explicit tolerances.

## 2. Isotropic transformed interface measure, and symmetry consequences

At an optimum whose upper cap is inactive, vary its square-root factor by A_t=exp(tX)P for any real symmetric trace-zero X. The determinant is unchanged. Although A_t is not generally symmetric, its polar decomposition has an SPD factor P_t=(A_t^T A_t)^{1/2}, and ||A_t n||=||P_t n||; the singular-value cap remains inactive for small |t| by continuity. Thus this is a legitimate two-sided feasible variation in the convex model.

Put u_i=P n_i. Differentiating at zero gives

    dF/dt = sum_i w_i (u_i^T X u_i)/||u_i||
          = tr[X sum_i w_i u_i u_i^T/||u_i||].

The derivative vanishes for every symmetric trace-zero X, forcing the matrix in brackets to be a scalar identity. Its trace is F(P), proving the displayed isotropic equation. Terms of zero vector may be omitted. This is a stationarity law in the transformed **decision-interface measure**, not the unweighted raw data covariance.

A useful symmetry consequence follows from uniqueness. If the weighted direction measure is invariant under a group of orthogonal transformations, conjugation by that group preserves both objective and feasible set. Hence unique P* commutes with the group. If the group's real orthogonal action on the space is irreducible, every invariant eigenspace of the symmetric P* must be the full space, so P*=σ2^(−B/d)I. In this case no rotation or axis-unequal bit allocation can improve the first-order coefficient. If the measure is invariant under independent coordinate sign flips, P* is diagonal in that basis.

For example if the direction measure is concentrated on coordinate axes with weights w_j, the problem becomes minimize Σ_j σ w_j 2^(−b_j) with nonnegative bits and fixed sum. Its one-dimensional KKT marginal rule is exact: on active positive-bit axes w_j 2^(−b_j) is the same level, and zero-bit axes with smaller initial weight stay capped. This is a useful special water-fill, now derived from actual interface weighting.

## 3. Tight form of the rounding analysis

Let b_j^* be continuous-optimal bits, a_j=floor(b_j^*), f_j=b_j^*−a_j∈[0,1). For integer total budget B fully used, k=Σ_j f_j is an integer. Choose z_j∈{0,1} with Σ z_j=k; integer bits a_j+z_j then have exactly budget B and are nonnegative. Keep the same eigenvectors R.

For term i in this basis define A_ij=w-independent coefficient σ² 4^(−a_j) (R^T n_i)_j² ≥0. The continuous squared transformed norm is Σ_j A_ij 4^(−f_j). For candidate fractional rounding z in [0,1]^d with sum k, define the surrogate

    S_i(z)=Σ_j A_ij (1−3z_j/4),
    G(z)=Σ_i w_i sqrt(S_i(z)).

At integer z this is precisely the real integer-bit objective. At z=f, for each coordinate,

    (1−3 f/4) / 4^(−f) = 4^f(1−3f/4) ≤ r_*.

An elementary derivative calculation gives the unique interior maximizer f=4/3−1/ln 4 in [0,1] and the exact maximum

    r_* = (3/(4 ln 4)) exp((4/3)ln 4−1)
        = 3·4^(4/3)/(4 e ln 4) ≈1.2637407212.

Therefore G(f)≤sqrt(r_*) F(P_cont). This may also be read as an expectation bound: dependent rounding with sum k and marginal Pr[z_j=1]=f_j gives E S_i(z)=S_i(f), then Jensen gives E G(z)≤G(f).

There is an explicit deterministic rounding with no worse bound. Each sqrt of a nonnegative affine S_i is concave in z. Ignore zero direction terms; S_i(f)>0 for every remaining term. Its tangent upper bound at f gives

    G(z) ≤ G(f) −Σ_j c_j(z_j−f_j),
    c_j = Σ_i w_i [3 A_ij/(8 sqrt(S_i(f)))].

Select the k largest coefficients c_j for z_j=1. This maximizes the linear sum over the hypersimplex and hence Σ c_j z_j≥Σ c_j f_j. Consequently G(z)≤G(f)≤sqrt(r_*) F(P_cont). This is a single sorting rule, not an iterative bit-gain greedy claim. Equivalently one can move any two fractional coords in opposite directions until one hits an endpoint, choosing the endpoint with no greater G by concavity, until all are integral.

The exact ordering is in real arithmetic. If numerical coefficient estimates produce a selected set with loss at most e in the linear sum relative to the fractional point, the same tangent bound gives G(z)≤sqrt(r_*)F(P_cont)+e, a clean certificate for approximate rounding. No unrealistic exact sum-of-radicals bit-complexity claim is made.

Since the continuous problem relaxes integer bits at arbitrary rotations, F(P_cont)≤true integer global optimum. Thus the rounded allocation is a global sqrt(r_*)≈1.12416223 approximation for this modeled first-order objective, not only relative to integer bits at the chosen rotation. The rounding proof itself does not require uniform base scales when R is fixed: replace A_ij by any nonnegative squared coordinate contribution. Uniform bases were needed for the preceding joint spectral convexification.

If B is supplied in integer bit units, this argument applies directly. If one physical bit purchase has a heterogeneous coordinate-dependent byte weight, the simple sum-k hypersimplex is no longer the budget and this rounding proof does not directly transfer.

## 4. Candidate-vector Gaussian errors and independent blocks

The preceding interface susceptibility theorem also covers affine score perturbations from candidate embedding errors. Suppose the error vector of candidate i has centered Gaussian covariance P_i² and different candidate error vectors are independent. At a regular score interface H_{ij}, the score perturbation difference at a true query x is x·(e_i−e_j), of variance

    ||P_i x||²+||P_j x||².

The first-order coefficient is therefore the weighted integral of

    ||(P_i x, P_j x)||

over actual output-changing interfaces, with weight sqrt(2/π)ρ(x)/||b_i−b_j||. This is again a convex function of all the SPD factors P_i jointly. With a *shared* uniform-scale covariance P_i=P, it reduces to the same weighted-norm form (vectors x instead of the interface normals, and a sqrt(2) factor). With independently rotatable per-candidate or per-group blocks of base scales σ_i uniform *within each block*, a total continuous bit budget is exactly

    0≺P_i≼σ_i I for every block,
    sum_i log det(P_i/σ_i) ≥−B log 2.

This remains convex (sum logdet superlevel). The determinant-saturation and uniqueness proof extends to the tuple by uniformly scaling all blocks if strict slack (provided a positive objective); compactness follows from each normalized eigenvalue ≤1 and product floor 2^(−B). Some blocks may end up at their cap, e.g. if they do not participate in any relevant interface. For inactive caps the multiplicative trace-zero variation across blocks gives stationarity with equal scalar traces per dimension: the blockwise transformed outer-product contributions, divided by each pair's concatenated norm, must each equal F/(total block dimension) times identity. With shared P this reduces to the earlier single-block result.

For integer rounding, flatten all blocks' eigenbits into one vector of total sum B. Each interface norm contains contributions only from its participating block(s), but is still sqrt of a nonnegative sum of squared per-axis terms. The same surrogate tangent sorting and r_* factor bound apply unchanged.

If a single rotation is required across all blocks with freely different spectra, simultaneous diagonalizability is an additional nonconvex restriction; the freely rotatable multi-block optimum can serve as a lower reference but does not solve the shared-rotation constrained design. Correlated candidate errors can introduce cross terms depending on their joint factors; only when the resulting standard deviation is a norm of a linear function of the chosen factors does the same convex argument follow. Further, when comparison surfaces coincide and perturbations split them, the required susceptibility is the earlier one-dimensional split-decision profile, not a sum of individual absolute comparison shifts; the present simple-norm objective is accordingly restricted to the regular noncoincident interface law (or a common-shift coincident case where that law reduces exactly).

## 5. Quantization caution and controls

This provides a mathematical rotation/bit allocation method based on true decision-interface weights under a precisely specified covariance family. It is not a justification that actual low-bit residuals independently match Gaussian error variances, nor that minimizing this first-order coefficient optimizes measured Recall@k, tail latency, or exact-read work. One must estimate or certify the relevant path/terminal interface measure on training data, fit the error model, and test on separate true workload samples; changes to the graph require recomputing its decision interfaces. Actual shared quantizer rotations, storage budgets and exact rechecks can impose other constraints.

The independent replay checks the exact rounding surrogate on rational fractional-bit banks, including sparse two-block interface terms, with outward rational intervals for square roots. It verifies the one-sort selected set's linear gain certificate and direct rounded-versus-fractional surrogate inequality, and the scalar exponential rounding factor at rational residual fractions by exact integer powers. It also checks water-fill/isotropy identities on orthogonal normal examples. The continuum convexity, isotropy, global rounding factor and block extension are analytical; the replay is not a numerical optimizer benchmark.

Native replay: 3,320 exact rational-exponent scalar checks, 1,000 fractional-bit rounding banks (500 single blocks with actual unit-score secant coordinates, 500 two-block actual circular query-coordinate terms), 22,399 weighted terms; all 1,000 integer roundings have both a certified linear-gain interval and an independent outward square-root sum bound. Two exact orthogonal water-fill/isotropy examples; 7,322 exact rational/integer assertions. The scalar sample bound 1.26375 is only a control of the analytical global maximum formula, and no numerical convex optimizer or product runtime is claimed.
