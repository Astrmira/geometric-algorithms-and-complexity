# Non-anchor rational multi-view spectral acquisition of actual signed coefficient product mixtures

C4. Another nondeterministic latent model acquisition, WITHOUT exclusive supports/anchors. Applies classical multi-view observable-operator method of moments to exact sparse ACTUAL Fourier coefficient probability laws, deterministic separating test and rational exact recovery, verifies full sparse coefficient L1 and optimizes via compact rounded product-response DP. Conditional small product-mixture rank and measured full-rank views / distinct separator; no general existence/rank guarantee, no raw/new actual data. Primary technique credit: A. Anandkumar, D. Hsu, S. M. Kakade, *A Method of Moments for Mixture Models and Hidden Markov Models*, COLT 2012, https://proceedings.mlr.press/v23/anandkumar12.html. Exact rational factoring backend: A. K. Lenstra, H. W. Lenstra Jr., L. Lovász, *Factoring Polynomials with Rational Coefficients*, Math. Ann. 261, 515–534 (1982), https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1982f/art.pdf , deterministic polynomial bit algorithm. The following exact observable identities and sparse near solver proved independently; no sampling/estimation theorem assumed.

## 1. Actual sparse coefficient law and hidden product-mixture comparator

Use prior verified actual independent phase-block Cartesian mode chart and exact signed integer T=2W. Coalesce true physical readouts; split signs into positive sparse probability laws mu^sigma on actual local normal-label tuples v=(v_i), masses M_sigma integers sum M<=N (constant separate). Original objective
    T(a)=C+sum_sigma sign_sigma M_sigma E_(v~mu^sigma) prod_i chi_(v_i)(a_i).
Every tuple of modes backfills actual odd word, menus contain every exact target if exact YES comparator required. One sign law at a time (omit empty side). These probabilities are known exact coefficient weights, not target distribution or random sample.

Hidden comparator:
    mu(v)=sum_(z=1)^r w_z prod_i p_(i,z)(v_i),
w_z>0, sum1, p_(i,z) local categorical probability distributions, all rational. No anchors or exclusive label states. Known rank not required. Assume there are THREE distinct blocks (views) A,B,C such that the conditional distribution matrices A,B each full column rank r, and C's r columns pairwise DISTINCT (full rank sufficient but not necessary). More generally supplied disjoint groups of blocks can serve as views (local label alphabet is actual projected joint patterns, still sparse), then recover constituent local marginals/other blocks as below under global product hypothesis. Mechanical scan all ordered triples of INDIVIDUAL blocks polynomial in block count; no acquisition guarantee if only unknown large grouped views distinguish components. Component rationality assumed for exact rational spectral recovery. No generic low r or such triple.

All observed single,pair,three-view moments known exactly from original sparse coefficient counts: aggregate by affected projected local label patterns. Alphabets restrict to positive marginal observed labels (under exact positive mixture every positive component label appears). Dimensions <=explicit support size. For arbitrary proposed law not exactly mixture, algorithm below may fail spectrum/nonnegativity; if succeeds, treat as PROPOSAL and explicitly verify full sparse L1 before any near guarantee.

## 2. Exact observable operator and deterministic separating test

Let A,B,C denote matrices whose z-th column is conditional probability vector on each view. Let D=diag(w). Observed pair marginal matrix
    P = mu_(A,B) = A D B^T.
Under hidden comparator full column rank A,B, D invertible ⇒ rank P=r, so acquire r exactly by Gaussian. Choose actual r row indices I and r column indices J giving invertible submatrix P[I,J] (ordinary rank pivots), hence A_I and B_J both invertible. For any real/rational test phi on third-view label alphabet, compute weighted pair moment
    P_phi[a,b] = sum_c phi(c) mu_(A,B,C)(a,b,c)
               = [A D diag(lambda_z) B^T]_(a,b),
    lambda_z=sum_c phi(c) C[c,z].
All empirical entries exact rational. Form r×r observable
    O_phi=P_phi[I,J] (P[I,J])^(-1)
          = A_I diag(lambda_z) A_I^(-1).
If eigenvalues distinct, 1D right eigenspaces exactly columns of A_I up to nonzero scalar, permutation. No PSD assumption, rational linear algebra.

Choose phi deterministically to separate hidden C columns, unknown to algorithm. Order third-view labels 0,...,s−1, take phi_t=(1,t,t²,...,t^(s−1)) for integer t. For any pair z≠z', lambda_z(t)−lambda_z'(t) is nonzero polynomial in t of degree<=s−1 because columns distinct. It has ≤s−1 roots (char0). Thus at most binomial(r,2)(s−1) bad integers; scan t=0,...,binomial(r,2)(s−1) inclusive (if r=1 any; if s=1 and r>1 cannot satisfy distinct comparator). At least one separates. Coefficient powers have polynomial bit lengths O(s log(max t+1)), observed moment arithmetic exact. For each t compute exact characteristic polynomial of O_phi via rational algebra; factor over Q with Lenstra–Lenstra–Lovász polynomial algorithm, require all r roots distinct rational (linear factors, multiplicity1). Under rational comparator they are rational. For each root solve rational nullspace (O_phi−lambda I)e=0, require dimension exactly1, choose deterministic nonzero rational eigenvector. Verify eigen-equations and full independent eigenvectors. If t fails no conclusion about actual target; continue candidates. Exact rational characteristic polynomial coeff, eigenvalue and matrix inverse bit lengths polynomial by usual determinant bounds; rational hidden components under success recovered with polynomial bits from these operations, no unbounded supplied precision. Do not use floating point spectra, numerical separation guesses or approximate eigenspaces. Irrational hidden components not covered by this exact acquisition; no generic algebraic spectral claim.

Recover view A's full probability columns: measured
    L=P[:,J] (P[I,J])^(-1) = A A_I^(-1).
Then L e_z is proportional to true A[:,z]. Normalize by total sum (nonzero under comparator; if zero reject); require each entry nonnegative and full column sum1. Sign of eigenvector irrelevant after normalization. Columns recovered up to permutation, agree exact. Verify assembled A full rank r.

## 3. Recover weights and remaining local factors, full verification

Observed first-view marginal m_A=A w. Solve using actual A_I inverse: w=A_I^(-1) m_A[I], require all positive, sum1, verify full equality. For every other block i, observed pair P_(A,i)=A D P_i^T; using same left inverse recover
    P_i^T = D^(-1) A_I^(-1) P_(A,i)[I,:].
All exact rational, normalize-check nonnegative each conditional column probability, verify full pair moment equalities. For i=A use recovered columns. With supplied grouped views, recover local conditional distributions of blocks inside A by marginalizing each recovered A conditional distribution on actual grouped patterns; blocks outside A via pair with grouped A. Under true global product comparator these agree. Even when not true, full law validation mandatory. No arbitrary independence conclusion from just pair moments.

Candidate product-mixture law nu(v)=sum_z w_z prod_i p_(i,z)(v_i) is actual normalized nonnegative probability (verified p,w). Compute exact sparse full L1 discrepancy as all previous coefficient law models:
    E=sum_(v∈supp mu)|mu(v)−nu(v)| + 1−sum_(v∈supp mu)nu(v).
For each explicit original label tuple evaluate mixture of products exact rational; no dense expansion. Missing law mass counted by normalization. If E=0 full equality, NOT only matching low moments. Under true hidden rational product comparator with good views some scan succeeds exact and E0 (observable derivation). If only moments suggest mixture, candidate may have E>0; verify actual small enough for near or reject. Any simple rational spectrum/nonnegative recovery failing validation is proposal not theorem. No approximate eigendecomposition guarantee for noisy mixtures assumed.

For one sign can scan all eligible triples and t values, retain verified candidate with small measured discrepancy and component count (polynomial candidate bank); exact comparator ensures one passes. If exact sparse mu is nonnegative mixture, any positive-weight product component's support contained in original sparse support (no cancellation between components), so no hidden exponential positive support materialization required; but evaluation above works even approximate mixture generating many absent labels. Each sign may recover different mixture/component count and different separating views. Unlike tree-law common topology, product mixtures can always combine via same sequential block ordering; same mode choices still required across all components/signs.

## 4. Compact rounded response DP for joint signed mixture

Given verified candidate mixtures nu^sigma (exact or approximate), side L1 E_sigma measured fully, eta=sum M_sigma E_sigma exact sign-separated discrepancy upper on net signed T. For each component z and block i compute actual finite local response
    f_(sigma,z,i)(a_i)=sum_v p_(i,z)^sigma(v) chi_v(a_i) ∈[-1,1].
Then
    T_mix(a)=C+sum_(sigma,z) sign_sigma M_sigma w_z^sigma prod_i f_(sigma,z,i)(a_i).
This is a compact actual coefficient-law response even if dense product expansion enormous. No latent tree needed, because each component product across independent blocks. Choose SAME local phase modes a_i across all mixture components and signs.

Process blocks sequentially; accumulator state one product coordinate per component of both signs (total r_tot), initial ones. For each actual mode of next block, multiply each component accumulator by its exact local response, round nearest grid G_K={j/K:−K<=j<=K}, store one representative partial mode tuple per paired rounded product vector. Every deterministic rounded outcome retained; later computation depends only on rounded state, local phases independent. Range [-1,1]. Per component each multiplication by |f|<=1 nonexpansive, each rounding error<=1/(2K); after n blocks coordinate error<=n/(2K) for every tuple. Thus approximate scalar hat T error to T_mix <=e=M n/(2K) (mixture weights within sides sum1). Choose min rounded scalar across final states exactly rational, reconstruct actual modes. Uniform actual T−T_mix<=eta by coefficient character modulus1. For any actual comparator a*,
    T(a_hat)<=T(a*)+2eta+2e.
Max state capacity (2K+1)^(r_tot), per block transition all explicit modes. Time poly(input,n,K)*(2K+1)^{O(r_tot)}. K polynomial for fixed desired physical fraction of N rounding loss since M<=N. Constant total components gives deterministic P near, O(log N) QP, conditional small discrepancy/observable premise. If exact mixture E0 still rounded approximation unless using additional exact optimization; no general exact min/count claim. Actual odd W excess relative retained true YES <=eta+e, legal row parity residual after physical weight trim <=3(eta+e)+(N mod3), verify actual original physical output. No raw run, no generic favorable latent rank or triple and no NP inclusion. This non-anchor mixture acquisition complements deterministic profile tree, anchored prototype tree, count/Chow–Liu models; none dominates always.

## 5. Pure rational replay

`../replay/c4-synthetic-fully-positive-nonanchor-rational-multiview-mixture-pivot-observable-spectral-recovery-replay-20261228.js` checks four small positive product-mixture coefficient laws (r2 and r3, two fixed variants each), four blocks of 3 label categories, ALL local component probabilities positive (no exclusive anchor). Actual sparse pair/third moments acquired, r rank/pivots, deterministic phi tries, rational eigenvectors and full local probabilities recovered, verify entire joint law on all81 label tuples per case. Separating choice after 3 attempts in each. Pure replay searches bounded rational eigenvalues for these tiny known-denominator control cases only; general theorem uses standard polynomial rational factorization, NOT that bounded search. All exact rational identities/nonnegativity verified, 324 full probability checks. No raw or actual measured mixture claim.
