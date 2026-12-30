# Target-free conditional native seed acquisition: rational low-rank real kernel tail mask, actual partial-word completion, and verified fractional-projector rounding

Frozen 2026-12-28. C3. Pure theorem combining the earlier actual real kernel spectral net ideas (NAV credited) with deterministic verified partial seed acquisition and exact completion. No supplied near word, no known target, no raw run. Exact conditional backend; no generic small-rank or favorable mask assumption established.

## 1. Actual chart and a measured high-tail erasure mask

Let A be the actual square cubic incidence matrix, K=ker_R A, and P_K its rational orthogonal projector. Its whole affine real solution space is (1/3)1+K. Every true exact Boolean target x* has physical weight N/3 and hence its centered direction h*=x*-(1/3)1 satisfies

    h* in K, ||h*||_2^2 = (N/3)*(2/3)^2+(2N/3)*(1/3)^2
                       = 2N/9.                            (1)

Choose any MEASURED rational subspace U of K of dimension k, not assumed to contain any target. Verify it by the actual A times a rational basis equal to zero. Let W=K intersect U^perp, and P_U,P_W denote the actual orthogonal projectors, with P_W=P_K-P_U. These are exact rational matrices (compute from full-column-rank rational bases). Decompose h*=P_U h*+P_W h*. For each actual material v,

    |(P_W h*)_v| <= sqrt((2N/9)*P_W(v,v)),                 (2)

by Cauchy-Schwarz and the projector identity ||P_W e_v||_2^2=P_W(v,v).

Define the basic high-tail mask B to consist exactly of actual material coordinates with

    P_W(v,v) >= beta, beta=(9/(64))*9/(2N)=81/(128N).

Thus outside B the square root in (2) is strictly less than 3/8. The mask is known to the algorithm and its comparisons are exact rational; no unknown error support is being guessed. This is a target-independent guarantee uniform across every possible exact solution.

A stronger optional mask uses actual affine box optimization rather than the uniform norm bound. Set Q_box={x: Ax=1, 0<=x<=1}; it is nonempty by the uniform 1/3 vector, and contains every true target. For each actual coordinate v compute

    M_v=max_{x in Q_box} |(P_W(x-(1/3)1))_v|

by two exact rational LPs, one for each sign of the linear functional. This is still target-independent and no larger than the bound in (2): for any x in Q_box, sum x_i=N/3 and x_i^2<=x_i give ||x-(1/3)1||^2<=2N/9. Replace B by {v:M_v>=3/8} to obtain a possibly smaller mask. If even sharper known uniform bounds are available, they can likewise be verified and used, but no false target exclusion is allowed.

## 2. Exact rational net and verified partial predictor

We need approximate P_U h* in U for every potential exact target, not enumerate the whole original affine chart. Construct orthogonal nonzero rational basis vectors q_1,...,q_k of U by exact Gram-Schmidt without dividing by square roots. Multiply each by a dyadic rational so that 1/2<||q_i||_2<=1; this needs only comparisons of integer powers against the exact rational squared norms. Standard fraction-free elimination and determinant bounds give polynomial bit sizes for these bases and projectors. For k=0 use U={0} and the singleton zero net.

Represent P_U h* by coefficients a_i on this basis. By (1) and orthogonality,

    |a_i| <= ||h*||_2/||q_i||_2 <= 2 sqrt(N).

Choose a rational coefficient grid with step 1/(16 max(1,k)) and endpoints covering [-2N,2N]. Its number of combinations is (O(k N))^k=N^{O(k)} for k<=N. For any h* there is a net point u=sum a'_i q_i with each coefficient discrepancy at most one grid step, and therefore

    ||u-P_U h*||_infty <= ||u-P_U h*||_2
                           <= sum_i |a'_i-a_i| ||q_i||_2
                           <= 1/16 < 1/8.

At any net point define a binary predictor b(u) by thresholding (1/3)1+u at 1/2 (either stipulated exact tie rule). Then if this net point approximates the true target's U component as above, for every material v outside the measured B,

    |1/3+u_v-x*_v| <= |u_v-(P_U h*)_v|+|(P_W h*)_v|
                     < 1/8+3/8=1/2.

Consequently b(u)_v=x*_v for EVERY observed material outside B. No assertion is made about its other coordinates. Thus the net gives a true conditional partial predictor for some candidate despite no true target or near word being supplied. This is stronger than merely a global mean squared approximation for legal near output: the marked erasure mask is known and the unmarked bits are guaranteed EXACT on the matching candidate.

## 3. Actual exact completion and full conditional decision

Put C=materials outside B, and compute r_B=dim_R ker(A[:,B]), where A[:,B] is the actual row by erased-material column submatrix. If r_B=0, the erased coordinates are uniquely determined by the known outside bits whenever a completion exists. Equivalently the actual material-normal rows on C span the full kernel dual: the restriction K->R^C is injective exactly when no nonzero homogeneous vector is supported in B. This rank check is polynomial and applies to arbitrary actual matrices, not only high girth.

A sufficient simpler completion certificate is actual one-unknown row peeling from C (simulate the unknown mask independent of values); if it clears, the remaining exact coordinate values can be filled by the actual row equations. Likewise a verified mask with no all-erased skinny tree of suitable depth guarantees peeling by the prior theorem. Strict l1 local/path/tree support certificates also imply full-column rank on the erased mask because a nonzero kernel direction entirely inside B would contradict their nullspace inequality. But since B is KNOWN here, exact linear rank/Gaussian completion is more general and simpler than invoking an unknown-error decoder.

More generally small nonzero r_B is allowed. For each net point take its predicted bits on C and solve

    A[:,B] x_B = 1 - A[:,C] b(u)_C

over the rationals. Reject inconsistent systems. Otherwise their affine dimension is exactly r_B. Choose r_B actual erased coordinate indices on which the homogeneous restriction is injective and surjective onto R^{r_B} (an ordinary free-coordinate basis obtained by Gaussian elimination). Enumerate all 2^{r_B} binary assignments to these actual coordinates, solve the full affine system uniquely for each, and check ALL original physical values are Boolean and ALL actual row counts exactly one. Return any verified exact target. If no net candidate has any verified binary completion, return exact NO on this verified measured chart class: every possible true target supplies a matching U-net point and is then one of the explicitly enumerated erased-coordinate fibers. Its outside bits are exactly correct by Section 2, so it could not have been missed. Direct exact row verification ensures sound YES in all cases.

This is deterministic time N^{O(k)} 2^{r_B} poly(N,input bit sizes), with no use of an unknown target in the algorithm. For measured k log N + r_B=O(log^2 N) it is quasipolynomial, and for k=O(1), r_B=O(log N) polynomial. A supplied bad U is not a global negative certificate from failing the small-parameter criterion: the exhaustive algorithm is always theoretically exact for its actual parameters, but if an intended time cap is exceeded one returns UNKNOWN. No generic low-rank U or favorable mask bound is proved on all high-girth YES/NO inputs.

Mechanical elementary candidates include U=0, a supplied rational actual subspace, or measured subspaces obtained from actual coordinate normals and restricting them to a chosen actual basis C. A target-independent actual material-normal basis is acquired by Gaussian elimination; one can also choose the basis minimizing summed nonnegative diagonal leverage by matroid greedy. Whether any such basis has small residual tail is a separate verified condition, not inferred from minimum sum alone.

## 4. Verified fractional-projector acquisition for a given candidate observed set C

This section gives an exact rounding algorithm IF a rational fractional spectral certificate is available, and a precise SDP search formulation; it does not claim generic favorable feasibility.

Fix any measured set C of actual observed material indices (e.g. an actual normal basis or another candidate set with small residual nullity on its complement). Seek a rational symmetric matrix Q with

    0 <= Q <= P_K in the PSD order,
    tr Q <= q,
    (P_K-Q)(v,v) <= beta/8 for each v in C.                 (3)

Here beta=81/(128N) as above, and q is the intended nonnegative budget. These are linear constraints and PSD constraints, a standard convex semidefinite certificate for the fixed actual set C. We only require a supplied or acquired EXACTLY verified rational Q; if a weak numerical SDP search is used, its claimed output must be rationalized and checked against (3). All these comparisons, including PSD, can be verified with exact rational inertia/linear algebra. No assumption of efficient exact SDP feasibility at a boundary, searching unknown C, or existence of such Q is made. A candidate with slack may be sought by conventional approximate SDP and exact verification; a failed search is UNKNOWN for this acquisition criterion.

We now prove a deterministic polynomial-bit rational subspace rounding of any such rational Q, avoiding the assumption that eigenspaces are rational.

First, 0<=Q<=P_K implies Q vanishes on K^perp: for h there, 0<=h^T Q h<=h^T P_K h=0, and PSD implies Qh=0. By symmetry its range lies in K and its eigenvalues lie in [0,1]. Choose a rational threshold t strictly between 1/3 and 1/2 separated by gamma=Omega(1/N) from all eigenvalues of Q. To do so test N+1 equally spaced interior rational points in this interval and take disjoint surrounding intervals of radius one third the spacing. At most N eigenvalues counted with multiplicity can meet these N+1 disjoint intervals, including endpoints. At least one interval contains none. It can be found by exact rational inertia counts at the endpoints of the intervals (and excluding any endpoint zero eigenvalue); equivalently exact polynomial characteristic-root isolation suffices. Exact symmetric rational inertia via congruence elimination is standard polynomial bit arithmetic. Let U0 be the real eigenspace of eigenvalues greater than t, and r0 its dimension. Since t>1/3 and Q>=0,

    r0 <= 3 q.

It is contained in K. Let P0 be its orthogonal projector. On each eigenvector in K not selected into U0, its Q eigenvalue is less than 1/2, so as PSD operators

    P_K-P0 <= 2(P_K-Q).

For v in C, the residual diagonal is therefore at most beta/4. This is the ideal (possibly irrational) subspace.

Here is an explicit elementary rational approximation algorithm. Pick epsilon=2^(-b) where b=10N*ceil(log_2(N+1))+30, of polynomial bit size. For integer m>=b/(2 gamma^2), use the polynomial

    f_m(z)=sum_{j=ceil(m t)}^m binom(m,j) z^j (1-z)^(m-j).

Since each eigenvalue is at distance at least gamma from t, the usual binomial Hoeffding bound shows that f_m on eigenvalues in U0 is at least 1-exp(-2m gamma^2) and on the other eigenvalues at most exp(-2m gamma^2). More explicitly the upper tail threshold ceil(mt) is at least mt on the low side, and failure of that threshold on the high side is below mt, so the gap is always at least gamma. Since ln2<=1 the chosen m makes these errors at most epsilon. All eigenvalues of F=f_m(Q) lie in [0,1], F is rational symmetric, ||F-P0||_op<=epsilon, and its range is contained in K since f_m(0)=0. Evaluating this polynomial with rational matrix arithmetic has polynomial bit complexity: m=O(N^2 b) is polynomial, common denominators of the powers grow by at most m times the input denominator bit length, and binomial coefficients, matrix factors and polynomially many additions add polynomial bits. No numerical eigenvectors are needed.

If r0=0 set U={0}. Otherwise select r0 columns of F by exact Gram-Schmidt greedy maximum residual squared norm, constructing their rational span U. At each current subspace S of selected dimension j<r0, some unit v in U0 is orthogonal to S. Then

    ||(I-P_S)F v||_2 >= 1-epsilon,

so an actual column of (I-P_S)F has norm at least (1-epsilon)/sqrt(N). The chosen maximal residual column obeys that bound, hence is independent of its predecessors. Denote the selected-column matrix F_J. It has operator norm at most 1 because F does, and its thin QR diagonal magnitudes are all at least 1/(2 sqrt(N)). Their absolute product is the product of its r0 singular values. Since every singular value is at most 1,

    sigma_min(F_J) >= (2 sqrt(N))^(-r0).

For any unit u in U write u=F_J a with ||a||<= (2 sqrt(N))^r0. As ||(I-P0)F_J||<=epsilon,

    dist(u,U0) = ||(I-P0)u||_2 <= epsilon(2 sqrt(N))^N =:delta0.

The two subspaces have equal dimension r0. For delta0<1, restriction P0:U->U0 is invertible, and its inverse norm is at most 1/sqrt(1-delta0^2). Thus every unit vector of U0 has distance at most delta0/sqrt(1-delta0^2) from U, by choosing its inverse image. These two directional projector bounds give ||P_U-P0||_op<=delta0+delta0/sqrt(1-delta0^2)<=3delta0 for delta0<=1/2 (use P_U-P0=(I-P0)P_U-P0(I-P_U)). With the specified b, this error is less than beta/4. The selected rational span is contained in K. Exact Gram-Schmidt/rank verifications retain polynomial bit complexity by the rational determinant bounds, even though the inverse condition number may be exponentially small: its logarithm is polynomial, already covered by the chosen polynomial precision. Finally for v in C,

    (P_K-P_U)(v,v) <= (P_K-P0)(v,v)+||P_U-P0||_op
                    < beta/4+beta/4=beta/2<beta.

Thus the actual rational U of dimension at most 3q passes the exact low-tail comparisons at every observed index in C. Independently recompute P_U and its actual diagonal mask and check this outcome; in the exact construction above it necessarily holds. Since the resulting B is contained in C^c, r_B<=dim ker A[:,C^c] (extend a homogeneous vector by zeros), so a previously measured residual nullity on C^c remains an upper bound. Apply Sections 2-3 now with this U.

This constructive certificate acquisition conditional on fixed C/Q combines genuine low-rank residual compression with known exact partial observations and actual completion. It is a scoped rational rounding application, not a claim of a new general SDP eigenvalue rounding algorithm.

## 5. Provenance and limits

The prior NAV actual effective spectral nets and joint local spectral mark tools supply the adjacent low-rank approximation approach, primarily to legal near words and mean/projection tail costs; NAV confirms the present row-specific zero-error observed mask plus actual affine completion exact solver is distinct from those near objectives. Here the essential new bridge is to guarantee exact bits outside a known mask from an approximating net point, then use rank/erasure completion, or enumerate the measured residual nullity. No assumption that the noisy output of an arbitrary seed generator is independent. The skinny-tree and local Hamming decoders provide additional sufficient mask conditions, but known erasures do not require their stronger unknown-support condition.

No generic bound of k=O(log N) or small r_B, no universal good observed set C or fractional projector, and no implication from high girth alone is established. The exact conditional complexity statements are as above, not a proof of NP in quasipolynomial time or BPP.
