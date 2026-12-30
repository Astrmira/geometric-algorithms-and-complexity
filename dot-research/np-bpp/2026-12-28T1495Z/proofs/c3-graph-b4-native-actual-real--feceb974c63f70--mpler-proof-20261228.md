# Measured signed real owner-difference Gram bank: a one-log Gaussian normalization decoder for the circle energy

## Scope

This theorem supplies an actual geometric seed mechanism for the previous native real row-circle rounding, conditional on an acquired rational PSD Gram matrix and a measured residual / sign bank. It applies to any actual proper cubic positive incidence (no raw instance was used). It does NOT assert that a favorable Gram matrix or sign bank can always be acquired efficiently, and a feasible SDP trace law alone does not guarantee the required residual. B4's earlier true-Gaussian owner correlation and spectral stability are related; the distinctive ingredient here is the exact other-two-normal row norm identity and the normalized shared-port comparison giving a one-log modulus. Graph independently checked the probabilistic constants and rational sampling stem. No generic NP containment is claimed.

Recall that the actual N row owners and N material IDs all have degree three. A legal binary word has weight at most N/3 and physical parity residual D (rows of even selected count). We take N divisible by 3 in the fixed-gap formulation. The earlier real row-circle theorem gives the deterministic common-threshold decoding bound D<=3 sum_owner_pairs |a_(rv)-a_(sv)| for any measured real row circles, including rationally specified circles (or finite algebraic square-root normalization of rational vectors). The bound follows from the 9/2 coupled threshold disagreement and targeted legal trim D<=2C/3. This sharper L1 form, not only its Cauchy-Schwarz corollary, is used here.

## 1. Linear Gram data and measured projective difference residual

Let X be a rational symmetric PSD matrix indexed by actual material IDs, satisfying

    A X=0,    sum_{v in r} X_vv=3/2 for every actual row r.      (1)

These are linear constraints on a PSD matrix. In any real Gram factor X_uv=<s_u,s_v>, the row sum of its vectors s_v is exactly zero: its inner products with every s_u vanish by A X=0, and it belongs to their span. The row squared norms sum to 3/2. Summing over the cubic incidence gives Tr X=N/2. Each actual diagonal is at most 3/2.

For material v and its owner r, let the other two actual materials in r be i,j, and orient their difference arbitrarily and consistently in this local formula:

    w_(rv)=s_i-s_j.

Because s_i+s_j=-s_v, the row sum of squared norms yields the exact identity

    3||s_v||^2+||w_(rv)||^2 = 3.                              (2)

This is the scalar trace of the stronger outer-product identity sum_{u in r} s_u s_u^T = (3/2)s_v s_v^T+(1/2)w_(rv)w_(rv)^T; proof is the expansion of (s_i+s_j)(...)^T and (s_i-s_j)(...)^T. The same elementary formula will compare normalized owner ports.

For each of the 3N actual unordered owner pairs r,s at material v, give a measured sign sigma_(vrs) in {+1,-1}. Define

    Delta_(vrs)=w_(rv)-sigma_(vrs) w_(sv),
    R=sum_(vrs) ||Delta_(vrs)||^2.                              (3)

For a fixed sign bank the objective R is linear in X: the difference normals are known sparse real coefficient rows on material IDs, and each squared norm is a^T X a for the actual coefficient vector a. If only X is given, one can choose each sign mechanically to minimize its pair residual, by the sign of <w_(rv),w_(sv)> (zero tie arbitrary). Signs on different pairs need not be jointly consistent for the following bound, since it is a comparison of magnitudes. Simultaneous minimization over both X and signs is not asserted tractable. For a fixed sign bank (1) plus any desired upper bound on total residual (3), or individual linear residual inequalities, is an ordinary rational SDP feasibility problem; acquisition requires a verified solution to these constraints, not merely a nominal numerical optimum.

If there is an actual exact x, the real scalar h_x=(3x-1)/2 has row sumzero and squared row norm3/2. The rank-one matrix X=h_x h_x^T satisfies (1). Its actual differences w at each material are all zero (selected material) or all of magnitude 3/2 (unselected material), so the target-compatible sign bank has R=0. This shows feasibility of a favorable pair only on YES; it does not show an arbitrary supplied sign bank or arbitrary SDP solution has that property.

## 2. Gaussian scalar projection and exact normalized owner comparison

Choose one common standard real Gaussian vector g in the Gram factor space, and let h_v=<s_v,g>. The vector h is in the real homogeneous material kernel. For every actual row r normalize its three scalar values to have squared sum 3/2, keeping sum zero. With probability one its squared norm is positive: the underlying Gaussian 3-vector has covariance trace3/2 and rank at least1, so it is not identically zero. There are finitely many actual rows. On a shared material v the normalized local port is, by the scalar counterpart of (2),

    a_(rv) = sqrt(3) h_v /
             sqrt(3 h_v^2+<w_(rv),g>^2).                     (4)

This is exactly a row-circle port; it is not an independently rounded material bit. The choice of sign multiplying w_(sv) does not change (4).

For an owner pair in (3) put

    p=(sqrt(3) h_v,<w_(rv),g>),
    q=(sqrt(3) h_v,sigma <w_(sv),g>),
    s=||Delta_(vrs)||/sqrt(3).

The two normalized ports are the first coordinates of p/||p|| and q/||q||. For any nonzero p,q,

    ||p/||p||-q/||q|||| <= 2||p-q||/||p||.

This follows by inserting q/||p|| between them and using the reverse triangle inequality for their norms. Thus their port difference is at most

    min(2, 2 |<Delta,g>|/||p||).                               (5)

The two-dimensional Gaussian p has covariance trace3 by (2), so its largest covariance eigenvalue is at least 3/2. A principal unit direction of p gives ||p||>=sqrt(3/2)|Z| for a standard one-dimensional normal Z, which is a linear standard Gaussian functional of g. Decompose <Delta,g>=alpha Z+beta W by orthogonal projection onto that functional, with W a standard normal independent of Z (or dummy when beta=0), and |alpha|,|beta|<=||Delta||. Formula (5) is therefore bounded by

    min(2,2 sqrt(2) s (1+|W|/|Z|)).

This bound includes correlations between the numerator and denominator correctly; it does not assume the two owner-normal projections are independent. If s=0, the two actual normalized port values are identical almost surely.

For 0<s<=1 split at |Z|<s. That event has probability at most s, using the bounded standard-normal density. Outside it,

    E[1/|Z| ; |Z|>=s] <= 1+ln(1/s)

by integrating the density on s<=|Z|<=1 (its two-sided maximum is <1), and the tail where denominator at least one. Also E|W|<=1. Independence of W,Z now gives

    E |a_(rv)-a_(sv)| <= 8 s+3 s ln(1/s)
                      <= 12 s ln(2+1/s).

For the last inequality use 8<=9 ln(2+1/s) since s<=1, and ln(1/s)<=ln(2+1/s). For s>=1 the trivial upper bound 2 also satisfies the final inequality. Define psi(0)=0 and psi(s)=s ln(2+1/s) otherwise. We have the uniform one-log estimate

    E |a_(rv)-a_(sv)| <= 12 psi(s).                            (6)

The logarithm arises from the possible near-zero common scalar projection, not from input size or a global-rank assumption. In particular no inverse moment of an unregularized singular Gaussian is silently used.

## 3. Aggregate legal near-word bound

The function psi is increasing and concave on nonnegative reals. For s>0 its derivative is ln(2+1/s)-1/(2s+1)>0, and its second derivative is -1/[s(2s+1)^2]<0. The zero value is its continuous limit. Among the 3N actual owner pairs,

    average s^2 = R/(9N),   average s <= sqrt(R/(9N)).

Therefore Jensen and (6) give

    E sum_owner_pairs |a_(rv)-a_(sv)|
        <= 36 N psi(sqrt(R/(9N))).

Apply the earlier deterministic common threshold that minimizes owner disagreement on the sampled row circles, then the targeted legal trim. The prior bound D<=3 sum |port difference| holds for these very circles, so the physical expected residual satisfies

    E D <= 108 N psi(sqrt(R/(9N))).                            (7)

It is an actual legal word for every sampled and rounded assignment. This is a normalized one-log small-residual modulus, approximately N sqrt(R/N) log(2+sqrt(N/R)), with absolute constants. It needs neither low global dimension nor a hidden exact target used in the sampling. On a delta-gap promise, a verified sufficiently small normalized R making (7) less than a fixed fraction of delta N therefore gives a conditional randomized polynomial witness route. It is not a proof that such R is obtainable on all YES instances.

If R=0 the result is even deterministic. All Delta vectors vanish for the given signs, so any scalar factor-space projection h with nonzero row norm on every actual row has identical normalized port values across owners. Such an h can be chosen rational from the rational column space of X by linear avoidance: each row has positive covariance trace, hence its zero-coordinate kernel is a proper linear subspace of the image; a moment-curve vector in a rational basis avoids all finitely many row-zero constraints using polynomially many integer trial parameters. The resulting exact row-circle owner agreement yields an actual exact word by the previous decoder. This is a sufficient measured certificate. It does not claim every feasible trace Gram has zero residual.

## 4. Finite sampler and verification scope

For an explicit randomized polynomial algorithm at a fixed gap, no infinite-precision Gaussian oracle is needed. Here is a precise finite approximation argument.

A rational PSD X admits a rational LDL decomposition X=sum_j d_j l_j l_j^T with d_j>0 on its retained nonzero columns (permuting/eliminating zero pivots as necessary). The columns l_j span its image and are rational vectors in ker A, by A X=0. Their rational data have polynomial bit complexity in the rational input matrix by exact elimination. In law, h=sum_j sqrt(d_j) l_j Z_j with independent standard normals Z_j; this is exactly the covariance X used above. Approximate the individual scalar coefficients by rationals and form h' as this exact rational linear combination of the kernel columns. Therefore A h'=0 EXACTLY, rather than only up to a numerical residual.

For any fixed accuracy epsilon>0, these coefficients can be sampled with a finite polynomial-size rational grid so that there is a coupling with the Gaussian law having probability at least 1-O(epsilon) of ||h'-h||_infinity<=epsilon. One elementary construction is to truncate each standard normal at M=O(sqrt(N/epsilon)) (Chebyshev and a union bound suffice), quantize it to spacing O(epsilon/N), and approximate its finitely many bin probabilities by rationals with total variation error O(epsilon/N) per coordinate. The grid size is polynomial in N and 1/epsilon. The one-dimensional normal density can be integrated to this finite accuracy on the bounded interval by ordinary numerical integration with rigorous error (bounded derivative and rational approximations of the exponential); rational probability sampling can use a dyadic probability approximation with another arbitrarily small total variation error. Approximate sqrt(d_j) tightly enough that the sum of the finite coefficient errors times max entries of l_j is below the chosen epsilon. The rational elimination bit lengths bound the needed square-root precision polynomially. The original exact factor has row norms bounded by sqrt(X_vv)<=sqrt(3/2), so the standard-normal vector quantization error of spacing O(epsilon/N) per coordinate gives a uniform material approximation bound by Cauchy-Schwarz. All quantities can be selected explicitly from the rational input; no distribution depending on a hidden target is used.

Normalize each row of h' as before. If a sampled row is identically zero, choose any fixed valid real row circle there (e.g. the positive corner at its first slot). To transfer the expectation (7), the Gaussian h restricted to a row has covariance trace 3/2 and rank at most two, hence largest variance at least 3/4. Thus the probability its Euclidean norm is below tau is O(tau) uniformly in the actual row. On the good global coupling event and any row with norm>=tau, the error between the two normalized triples is O(epsilon/tau) by the same normalization inequality; the arbitrary zero-row convention does not arise there if epsilon is chosen sufficiently small relative to tau. On a low-norm row the two triples' distance is bounded by a universal constant. Consequently the expected sum of actual port errors over all rows is O(N(tau+epsilon/tau+epsilon)); the coupling failure costs at most O(N epsilon). Each port occurs in exactly two owner pairs, so this perturbs the owner L1 bound by at most twice the port error. Choosing tau=sqrt(epsilon), we obtain in the finite sampler

    E D_finite <= 108 N psi(sqrt(R/(9N))) + O(N sqrt(epsilon)).

The constants in the last term are universal. For a fixed positive promise gap one can make the term a sufficiently small fraction of delta N by the finite accuracy choice. Sorting the resulting exact algebraic row invariants and evaluating one threshold per cell is a polynomial computation: h' is rational, each nonzero row normalization is a single square root of a positive rational, and its individual port and Chebyshev invariant are rational multiples of such a square root (or reciprocal). Thus comparisons between two invariants reduce to exact sign/squared magnitude comparisons of bounded-degree algebraic numbers with polynomial bit length. There is no hidden expensive optimization in this rounding phase. The final legal bit word and its physical D are checked on the original rows.

If the verified R cap and accuracy are chosen so the expectation is <=delta N/2, Markov yields probability at least 1/2 of D<delta N (choose a strict slack if desired). Independent repeats give a one-sided physical witness search. A genuine fixed-gap NO cannot yield such a legal verified word. The need to acquire the measured Gram matrix and sign bank remains completely separate; this is not a generic algorithm for deciding the original promise.

## 5. Fixed exact Gram controls and limitations

The accompanying standalone finite replay uses two prior fixed abstract proper cubic stocks, no raw data. On the nine-material Latin base, take the rational Gram mixture of its three exact partition targets h_x. Every row trace is 3/2, A X=0 and the optimally signed difference residual R=0, so the measured Gram certificate suffices. On the forced-one 21-material base (three payload rows, connected a/b clone groups and private equality pairs), take instead the rational Gram average of all sixteen exact words. It STILL verifies (1), but its minimum residual over independent pair signs is R=81, contributed by 18 owner pairs on the six a-clones. On each a-clone the payload difference sign is fixed, while each of the two private-group difference signs is independently balanced across the exact words; their pair correlations are zero despite nonzero norms. An individual one-word rank-one Gram has R=0. The exact replay verifies every row trace, A X=0, and all signed residual counts. This demonstrates that a generic feasible Gram/averaging law need not supply a favorable sign bank, even on an easy analytic YES. It is a method-specific obstruction, not a lower bound for all SDP or Gaussian approaches.

The conditional result gives a concrete bridge from a verified signed real difference Gram optimization to the universal physical circle decoder. It uses actual row geometry and a one-log Gaussian ratio estimate, rather than low global rank or an unverified seed guarantee. Acquiring the signed projective bank, achieving a uniformly small residual for arbitrary YES, and escaping nonglobal continuous minima remain unresolved. No generic quasipolynomial or polynomial solver conclusion follows.
