# Deterministic conditional-expectation rounding of the measured signed Gram seed

Scope: given a verified rational PSD Gram and its measured signed owner-difference residual, deterministic polynomial actual legal near rounding. This strengthens C3's preceding randomized one-log Gaussian seed. It does not acquire a favorable Gram/sign bank on arbitrary YES instances, and is not a general promise solver. Independent C3 conceptual peer PASS. No raw data accessed.

## 1. Input and a regularized pointwise upper objective

Use the actual degree-three proper square incidence A, with N rows and N material IDs, N divisible by three. A legal binary word has weight <=N/3 and parity defect D. The prior circle decoder, for any actual independent row circle triples (zero sum, squared norm 3/2), deterministically gives a legal word with

    D <= 3 sum_{actual owner pairs at v} |a_(rv)-a_(sv)|.

We use C3's independently audited measured Gram theorem. The input is a rational symmetric PSD X with AX=0 and each actual row diagonal trace 3/2. Its real Gram factor rows s_v have row sums zero. For each actual owner pair r,s at their shared material v, let w_(rv)=s_i−s_j on the other two row slots, and let the supplied sign sigma_(vrs) be +/-1. Put R=sum_pairs ||w_(rv)−sigma w_(sv)||², verified exactly from X and the sign bank. C3's Gaussian scalar projection h_v=<s_v,g> with g standard independent normals, followed by separate row normalization, gives

    E L(h) <= 36 N psi(sqrt(R/(9N))),
    psi(z)=z ln(2+1/z), psi(0)=0,

where L is the owner-pair L1 disagreement of the normalized row ports. Row norm is positive almost surely. We need a bounded uniformly Lipschitz pointwise upper objective to use conditional expectation even for degenerate conditioned Gaussians.

Fix rational 0<tau<=1. For any real scalar h in ker A, write h_r for its actual length-three row restriction. Define regularized ports and penalty

    a'_(rv)=sqrt(3/2) h_v / max(||h_r||,tau),
    P_r=1−min(1,||h_r||/tau),
    F_tau(h)=sum_pairs |a'_(rv)−a'_(sv)|+6 sum_r P_r.

At a nonzero row let a_(rv)=sqrt(3/2)h_v/||h_r|| be the actual normalized circle port; at a zero row choose any fixed actual circle (positive corner at first slot). Every circle port has absolute value <=1, since a zero-sum vector of row squared norm 3/2 has each coordinate square <=1. Thus |a'_(rv)−a_(rv)|<=P_r, also at zero row (a'=0,P=1). Each row has three ports and each port appears in two owner-pair comparisons, so

    L(h) <= F_tau(h) <= L(h)+12 sum_r P_r.                    (1)

This is pointwise, including all degenerate rows. F_tau on ker A is bounded between 0 and 12N, because regularized ports also have magnitude <=1, there are 3N pairs, and 0<=P<=1. The same formula is defined on arbitrary local arrays for numerical integration; even without row sum zero it is bounded by 14N by |a'|<=sqrt(3/2).

Under the original Gaussian, the three-dimensional actual h_r covariance has trace 3/2 and rank at most two (row sum zero). Its largest eigenvalue is at least 3/4. A one-dimensional projection therefore gives P(||h_r||<tau)<=sqrt(2/pi) tau/sqrt(3/4)<tau, by the standard normal density bound. Thus E P_r<=tau. Combining (1) with C3's one-log estimate yields

    E F_tau(h) <= 36N psi(sqrt(R/(9N)))+12 N tau.           (2)

No conditional small-ball estimate will be needed below.

## 2. Global Lipschitz bound and exact rational kernel factor

For any vectors x,y in a Euclidean row space, x/max(||x||,tau) is 2/tau-Lipschitz (insert the other numerator over the first denominator and use reverse triangle inequality; equivalently it is scaled projection onto the closed unit ball, which is even nonexpansive). Hence each regularized port changes by at most 3||x-y||/tau, since 2 sqrt(3/2)<3. The penalty P is 1/tau-Lipschitz. Summing actual row contributions in the pair objective (six per row) and the penalty term gives

    |F_tau(h)−F_tau(k)| <= (24/tau) sum_actual rows ||h_r−k_r||.    (3)

This holds for arbitrary arrays, and when two rows share a material their coordinates are consistently treated as one scalar. It is independent of absolute conditional means and of covariance singularity.

Take rational exact LDL decomposition X=sum_j d_j l_j l_j^T, d_j>0 on nonzero columns. There are at most N independent Gaussian coordinates. Each rational vector l_j lies in ker A because the columns span the image of X and AX=0. True factor columns b_j=sqrt(d_j)l_j have material row norms <=sqrt(3/2). To keep the final scalar vector in the exact rational kernel, approximate each sqrt(d_j) by rational values, defining rational matrix B with columns scalar multiples of l_j. Choose enough precision that each material row of B differs in Euclidean norm from the original real factor row by <=eta*tau/128, with fixed rational 0<eta<=1. This is mechanically achieved via exact rational LDL data and sufficiently tight rational square-root approximations; their bit complexity is polynomial in the rational X data, N, and log(1/(eta*tau)), as the nonzero LDL factors and their inverses have polynomial bit length by elimination/determinant bounds. The row norms of B are then <=2.

Couple the original real h and h^B=B g via the same standard normal g. The expected Euclidean difference of each actual three-slot row is at most sqrt(3) eta*tau/128 by the second-moment identity and Cauchy-Schwarz. Using (3),

    E F_tau(Bg) <= E F_tau(h)+eta N/2.                     (4)

Every vector Bz with rational z belongs EXACTLY to ker A, not merely a numerical approximation.

## 3. Conditional expectations are constant-dimensional Gaussian integrals

We choose the coordinates of g deterministically one at a time. At a rational prefix z_1,...,z_{j-1}, the remaining coordinates are still independent real standard normals in the conditional expectation we compute. Conditional on a candidate rational value for z_j, each summand of F_tau(Bz) depends on at most two actual length-three row restrictions: an owner-pair term uses those two rows (at most six scalar slots), and a penalty term one row. Its conditional law is an affine Gaussian in dimension <=6, with exact rational mean and covariance computed from B, the prefix, and the suffix columns. No dependence between different summands need be modeled jointly: expectation is linear.

For clarity, this constant-dimensional integration can be performed to any inverse-polynomial absolute accuracy by a fully deterministic polynomial procedure, even with singular covariance.

* Compute a rational LDL for the local covariance (dimension at most six); approximate its nonnegative square-root coefficients rationally so the expected local Euclidean perturbation is sufficiently small. The local covariance entries are bounded by a constant, because each full material factor row of B has norm <=2; suffix column removal cannot increase variance. A zero covariance direction is simply omitted. Lipschitz bound (3), or the per-term version, controls this approximation independent of the conditional mean and without dividing by vanishing norms.
* Represent the local Gaussian with at most six independent standard scalar normals and these rational coefficients. Truncate them to a bounded interval [-M0,M0]. Chebyshev and a union bound give tail probability O(1/M0²); the summand is globally bounded by an absolute constant, so the discarded tail contributes a controlled additive error. Quantize scalar coordinates to a mesh proportional to desired accuracy times tau; the bounded local factor norms and global Lipschitz property bound the error of replacing continuous inputs by grid representatives. The number of grid points is polynomial in inverse accuracy and 1/tau because dimension at most six.
* Approximate each one-dimensional Gaussian bin probability rationally with sufficiently small total variation error, by elementary integration of the smooth normal density on the bounded interval. Rational approximations to exp and its normalization and uniform derivative bounds give a polynomial grid quadrature at these inverse-polynomial tolerances (equivalently compute the usual normal CDF with certified rational error). Products of at most six probabilities preserve the total error bound. Evaluate the summand at each rational grid point with certified rational square-root approximation; max, absolute values and penalty preserve the requested additive accuracy. No near-zero normalization instability is present in F_tau, because its denominator is at least tau.
* Sum these weighted finite values. Tail, factor, grid, probability and evaluation errors can be split into fixed fractions of the requested tolerance. All arithmetic is polynomial in the input bit lengths and inverse tolerance/tau; the degree of this polynomial is a universal constant independent of N.

Consequently the conditional expectation of total F_tau at any rational prefix can be evaluated to absolute error <=eta/8, by evaluating its 4N local terms each to <=eta/(32N). The same proof works when the prefix consumes nearly all normal coordinates, including fully deterministic suffix. This is a deterministic approximation algorithm, not an assumption of an exact Gaussian integration oracle.

## 4. Deterministic selection of each coordinate and total error

At a current rational prefix define g_j(z) to be the conditional expectation of F_tau when the next coordinate is fixed to real value z and remaining ones stay independent standard normals. The current conditional value is E_Z g_j(Z), Z standard normal. Since Bz always belongs to ker A even for real z, 0<=g_j<=12N.

Changing that one coordinate by amount |z-z'| changes each actual row h_r by the corresponding local column of B, of norm at most 2 sqrt(3)<4. Therefore (3) gives

    |g_j(z)−g_j(z')| <= (96N/tau)|z-z'|.                   (5)

Choose integer M>=sqrt(128N/eta) and enumerate a rational grid on [-M,M] of maximum spacing eta*tau/(384N), including endpoints. There are polynomially many grid points. The standard normal tail probability p=Pr(|Z|>M)<=1/M²<=eta/(128N), by Chebyshev. The conditional average inside [-M,M] is at most

    E g_j(Z)/(1-p) <= E g_j(Z)+24N p
                   <= E g_j(Z)+3eta/16,

since p<=1/2 and g_j<=12N. Some point of this compact interval minimizes g_j (Lipschitz continuity) and does no worse than that average. A nearest grid point has value at most another eta/4 larger by (5). Evaluate conditional expectations to eta/8 at all candidate grid points as in Section 3, and choose a candidate with minimum approximate value. Its actual conditional expectation is at most the best grid value plus eta/4 (two approximation errors). Thus each fixed coordinate raises the actual conditional expectation by strictly less than eta. This is an exact bound on the true conditional objective, not a substitution of estimated values for its expectation.

There are at most N Gaussian coordinates; after all fixed, the law is a single rational vector h_out=Bz in the exact kernel. Combining the conditional increments with (2) and (4),

    F_tau(h_out) <= 36N psi(sqrt(R/(9N)))+12N tau+2eta N.

Normalize each nonzero row to the exact real circle; zero rows use the fixed circle. Invoke the previous deterministic common-threshold selection and legal trim. Since actual circle L1<=F_tau pointwise, the returned actual physical word has

    D <= 108N psi(sqrt(R/(9N)))+36N tau+6eta N.             (6)

The row circle algebraic coordinates use a single positive square root of rational values; Chebyshev thresholds can be sorted and compared exactly as in the previous proof. Verify actual weight and every original physical row. The runtime of all grid enumeration/integrations, rational kernel arithmetic and threshold rounding is polynomial in N, input rational bit lengths, 1/tau and 1/eta. In particular for a fixed positive promise gap choose fixed sufficiently small tau,eta; inverse-polynomial tolerances are also allowed. No random choices are used.

The conclusion is stronger than existence with positive sampling probability: on a VERIFIED favorable Gram/sign bank satisfying (6) below the promise threshold, a deterministic polynomial procedure produces an actual legal near witness. A genuine fixedgap NO cannot produce such a witness. But an arbitrary YES need not supply that verified bank via any known efficient method; the C3 examples explicitly showed feasible Gram laws with large residual. Thus this is a derandomization of a measured conditional route only, not a general deterministic polynomial separator for NP-complete problems.

Independent C3 conceptual FULL PASS of regularization bounds, Gaussian constant-dimensional evaluation even singular, exact rational kernel factor, bounded conditional tail and cumulative grid/estimation error, final physical verifier. No raw data accessed.