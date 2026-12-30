# A1: exact worst-case convex relaxation gap for arbitrary prescribed Gaussian covariance spectrum

## 1. Model and result

Use the original A1 fixed actual strict greedy baseline transcript and first-divergence event, as in the preceding rank-one covariance orientation theorem. The true comparison vectors a_i are obtained by normalizing actual squared-distance comparison margins. For a nondegenerate Gaussian query error σZ with covariance Σ before the σ² scale, the exact small-noise exponential rate is 1/(2 F(Σ)), where
    F(Σ)=max_i a_i^T Σ a_i.
This is the objective optimized below. It concerns the rare-event exponential rate, not the exact finite-σ probability or the remainder of the path after divergence.

Prescribe ANY positive covariance eigenvalues λ_1≥λ_2≥…≥λ_d>0; the exact orientation problem is
    OPT=min_{orthogonal Q} F(Q diag(λ) Q^T).
Consider its ordinary convex-matrix relaxation to the convex hull of this real orthogonal orbit, with optimum SDP. Let
    t_i = (Σ_{j=i}^d λ_j)/(d−i+1),
    C(λ)=max_{1≤i≤d} λ_i/t_i.
Then

    1 ≤ OPT/SDP ≤ C(λ),

and C(λ) is the EXACT supremum of this ratio over all nonempty finite sets of true first-divergence comparison normals in dimension d. Sharpness holds even for genuine source-zero Euclidean neighbor stocks with all actual comparison normals rational and spanning the entire ambient space. This is a sharp worst-case relaxation factor, not an assertion of optimal orientation for arbitrary fixed spectra.

A simple deterministic rounding attains the stated factor: diagonalize any feasible relaxed matrix M, sort its eigenvalues in decreasing order, replace them by the prescribed sorted λ_i in the same eigenvectors, and preserve the resulting actual orthogonal orientation. No further random rounding or station modifications are required. Thus using an exact optimum of the convex relaxation yields a C(λ)-approximate orientation for F, equivalently at least 1/C(λ) times the optimal first-divergence exponential rate. It also gives a corresponding bound when a feasible approximate matrix from a numerical SDP solver is available (the cost guarantee scales with its actual objective). No particular finite-precision solver runtime or exact SDP optimization bit complexity is claimed.

For a two-level spectrum with k high eigenvalues λ_hi and d−k low eigenvalues λ_lo, 1≤k≤d, the factor specializes to
    C = λ_hi/[λ_lo+(λ_hi−λ_lo)/(d−k+1)]
when k<d, and C=1 if all eigenvalues coincide (including k=d); indeed the worst tail starting point among high eigenvalues is the last such eigenvalue. The general formula is often sharper than a coarse bound by d or by the full anisotropy ratio λ_1/λ_d.

## 2. Exact convex hull description and an SDP

For a real symmetric M write μ_1≥…≥μ_d for its eigenvalues. The orbit hull is exactly
    K(λ) = {M symmetric: tr M=Σ λ_j,
                          Σ_{i≤k} μ_i ≤ Σ_{i≤k} λ_i for 1≤k<d}.
In this set μ_d≥λ_d>0 follows from the last prefix inequality and trace, so every M is automatically positive definite.

We recall an elementary self-contained justification. For a symmetric matrix with ordered eigenvalues μ, the trace of its restriction to any k-dimensional orthogonal projection is at most Σ_{i≤k} μ_i: in its eigenbasis the projection's diagonal lies in [0,1] and sums to k, so the maximum weighted sum places all k units on the largest μ. Conversely selecting their eigenvectors realizes equality. The maximum of these linear trace functionals is convex, so taking convex combinations of orbit matrices gives the stated prefix inequalities.

For the reverse inclusion, take any symmetric linear functional matrix B with ordered eigenvalues b_1≥…≥b_d, and express M in B's eigenbasis. If its diagonal entries there are z_i, then every prefix sum Σ_{i≤k} z_i≤Σ_{i≤k} μ_i by the projection trace bound. Total sums agree. Summation by parts therefore gives
    tr(BM)=Σ b_i z_i≤Σ b_i μ_i≤Σ b_i λ_i,
the second step by the given majorization of μ. The last expression is actually attained by the orbit matrix whose sorted eigenvectors align with those of B. Thus every linear functional has on M a value at most its maximum on the compact orbit hull. Separation proves M lies in that hull. No assumption on commutativity of M and orbit elements is used.

This is an ordinary semidefinite relaxation, not merely a formal convex set. For 1≤k<d the largest k-eigenvalue sum of M admits the variational formula
    Σ_{i≤k} μ_i = min_t [k t+tr(M−t I)_+].
For each t, the positive-part trace is min{tr Z: Z⪰0, Z⪰M−tI}; the spectral positive part attains the lower bound obtained by tracing over the positive eigenspace. Choosing t between μ_k and μ_{k+1} yields equality in the first formula. Hence each prefix inequality has an SDP representation via variables t_k,Z_k with
    Z_k⪰0, Z_k⪰M−t_k I, k t_k+tr Z_k≤Σ_{i≤k} λ_i.
Add trace, and M⪰0 (redundant here); objective epigraph is the linear family a_i^T M a_i≤T. This realizes the convex relaxation. Compactness in M gives the exact mathematical optimum. All eigenvalues stay in [λ_d,λ_1], so no isotropic singular covariance approximation is hidden in it.

## 3. Rounding upper bound

For any M∈K(λ) with ordered eigenvalues μ_i, the tail sum satisfies
    Σ_{j=i}^d μ_j ≥ Σ_{j=i}^d λ_j
(by trace equality minus the i−1 prefix). Its largest eigenvalue within that tail is μ_i, hence
    μ_i ≥ t_i.
Let Q be an orthonormal eigenbasis of M in decreasing eigenvalue order, and return the actual prescribed-spectrum covariance
    Σ_round = Q diag(λ) Q^T.
Because λ_i≤C(λ)t_i≤C(λ)μ_i for every i, their common eigenbasis proves the PSD inequality
    Σ_round ⪯ C(λ) M.
Therefore a_i^TΣ_round a_i≤C(λ) a_i^T M a_i for EVERY actual normalized comparison vector, and F(Σ_round)≤C(λ) F(M). In particular take an optimal relaxed M. The convex relaxation contains every true orientation, so SDP≤OPT≤F(Σ_round)≤C(λ) SDP. No norm bound or geometric-position hypothesis on the comparison vectors is needed.

This rounding proof works also for repeated eigenvalues and arbitrary choice of a sorted basis within an eigenspace. If the relaxed matrix is only approximately feasible, the PSD comparison needs corresponding spectral slack; the stated theorem uses matrices satisfying the specified convex constraints.

## 4. Matching sharpness on actual Euclidean comparison stocks

Fix any i attaining the maximum C(λ), let n=d−i+1, and choose a fixed n-dimensional coordinate subspace E. Include in the comparison set a finite δ-net of rational unit directions on S(E), together with all n coordinate axis directions of E. All these normals are realized by a true source-zero Euclidean query graph that has one outgoing neighbor p=2a/||a||² for each such a. At baseline query zero the source is the strict stop winner, and its normalized comparison vector against p is exactly a. If desired, add nonzero rational comparison normals in the orthogonal complement E⊥ along each of its coordinate directions with a sufficiently small common rational norm ε so λ_1 ε²≤t_i. This ensures full-span comparison normals without affecting the sharpness upper/lower below. Such additional normals likewise correspond to distinct physical outgoing sites. Duplicates in the finite direction net are removed.

The relaxed optimum on this stock is EXACTLY t_i. For any M in the orbit hull, the trace of its restriction to E⊥ is≤Σ_{j<i} λ_j by the projection bound, so the trace on E is≥Σ_{j≥i} λ_j. As the stock includes all n unit coordinate axes of E, some such normal has quadratic value≥their average≥t_i. Conversely take the actual orbit-hull matrix M0 equal to diag(λ_1,…,λ_{i−1}) on E⊥, and t_i times the identity on E. This is the average of the prescribed eigenvalue permutations within the tail, so belongs to K(λ). Every E-normal has value exactly t_i, and the added complement normals have value≤t_i. Thus SDP=t_i exactly.

For any true covariance Σ with the prescribed spectrum, its top i-dimensional eigenspace intersects E nontrivially, since their dimensions sum to d+1. Therefore the restriction/compression of Σ to E has largest eigenvalue L_E≥λ_i. Choose an actual unit eigenvector y of this restriction with eigenvalue L_E. Pick a rational net label a∈S(E) within δ of y, so (a·y)²≥1−δ² for δ sufficiently small (by the unit chord identity). Every other eigenvalue of the restriction is at least λ_d. Hence
    a^T Σ a ≥ λ_d+(L_E−λ_d)(a·y)²
             ≥ λ_i−(λ_i−λ_d)δ².
This is a uniform lower bound for every true covariance orientation, including the exact optimum. Conversely aligning the top i−1 eigenvectors with E⊥ gives F≤λ_i on the actual normal set (the small complement normals also satisfy this bound). We conclude for the genuine finite physical comparison stocks
    [λ_i−(λ_i−λ_d)δ²]/t_i ≤ OPT/SDP ≤ λ_i/t_i.
As δ decreases to zero, this approaches C(λ), proving exact worst-case sharpness. There is no assumption of an infinite direction set or an attainable supremum at a finite stock. If n=1 the required unit direction exists already; if the covariance is isotropic the factor is one everywhere.

A finite rational δ-net in E is explicit: for every coordinate axis with either sign, use the inverse stereographic chart with the other n−1 free parameters in [-1,1], and enumerate a rational grid of spacing 1/M. Every unit direction selects a signed axis of nonnegative coordinate, then has such chart parameters. Rounding those parameters to the nearest grid vector changes the true spherical direction by at most √(n−1)/M because the squared chord is
    4||s−t||²/[(1+||s||²)(1+||t||²)].
All generated directions are exactly rational unit vectors. This gives independent finite sharpness banks at controlled δ.

## 5. Scope

The exact worst relaxation factor applies to arbitrary prescribed positive Gaussian spectra and arbitrary actual first-divergence normal sets. It measures only this particular convex-orbit relaxation, so does not exclude better orientation algorithms that solve or avoid it. In the rank-one-anisotropic case the preceding theorem gives an exact fixed-dimensional algebraic solver as an alternative. Neither the rounding nor the sharp examples assert anything about optimal finite-σ probability, where earlier actual counterexamples separate the objectives.

## 6. Exact controls

Native replay constructs rational full comparison-normal stocks and actual Euclidean source-zero neighbors realizing those normals. For spectra with different maximizing tail indices, explicit rational stereographic net stocks have an exactly proved relaxed optimum from coordinate-axis trace averaging; the replay verifies all unit normals, all complement constraints, the feasible tail-averaged spectrum and exact lower/upper ratio bounds using the spherical chord net radius. Independent feasible relaxed matrices formed by explicit convex mixtures of eigenvalue permutations are tested under rational orthogonal changes of basis, followed by sorted spectral replacement. Each test checks prefix majorization, tail-mean inequality and the exact PSD factor in the common eigenbasis, then all true normal quadratic objectives. These physical controls exercise both interior tail-index sharpness and the actual rounding rather than only computing a spectral formula on abstract numbers.


Default native replay stats: {"asserts":15964281,"sharpBanks":30,"sphereLabels":157252,"physicalNormals":157284,"axisChecks":110,"netChordChecks":2400,"interiorTailBanks":4,"roundingBanks":70,"majorizationChecks":700,"orthogonalChecks":2030,"roundingPSDChecks":350,"roundingNormalChecks":1120,"relaxedObjectives":70}. Thirty genuine finite sharpness stocks have a total of 157,252 rational sphere labels and 32 complement labels (157,284 actual source-zero comparisons), including four spectral examples whose worst tail index is strictly interior. 2,400 exact independent stereographic chord checks verify the stated rational grid rule. Seventy actual relaxed mixtures and rationally rotated spectra satisfy 700 prefix/tail inequalities, 350 exact PSD factor checks, 2,030 orthogonal-matrix coefficient checks and 1,120 direct-matrix quadratic checks against original basis arithmetic. The large assertion count includes exact rational arithmetic, not that many independent instances. Data sharp holds parameters and exact deterministic normal-set digests; the native replay regenerates actual full finite direction grids without storing huge arrays. Four rounding data parts hold complete rational matrices/banks in native order, with common stats. No numerical SDP solve is needed for the sharp-stock certificate because the trace lower and explicit tail-averaged convex mixture give the exact optimum.
