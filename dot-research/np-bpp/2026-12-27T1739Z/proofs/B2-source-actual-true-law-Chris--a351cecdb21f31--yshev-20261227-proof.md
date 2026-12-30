# True-law spectral filtering of actual source defect: Krylov moment pencils, Walsh-Cayley Ritz packets, and additive-entropy limits

2026-12-27. This combines numerical spectral approximation (Rayleigh–Ritz/Krylov and polynomial filters), exact finite defect moments on actual combinatorial words, nonnegative-density conditional expectation, and Fourier-Cayley/additive entropy bounds. It is intentionally **not pseudo-SOS**: every expectation uses an explicitly sampleable law on genuine words in a verified chart, and every rounded word is evaluated on the actual source rows. A small spectral certificate gives a deterministic near solution without a known target or a small total rank. No universal low degree, near-optimum mass, packet boundary, or solver claimed. No new raw benchmark.

## 1. Actual true moment oracle and exact rational spectral certificate

Let a verified actual source chart have independent input bits a=(a_1,...,a_d) with rational product law (fix deterministic bits first), and an actual backfill of these coordinates to physical source variable bits. Let F(a)∈{0,...,M} be its true integer bad-row count, or another independently verified nonnegative integer physical objective with polynomial bit bounds. A source below may use the ordinary signed OR3 physical rows. We require an **exact conditional moment oracle** for F: for every fixed prefix of chart input bits, compute the moments E[F^j | prefix] needed by the algorithm. Examples, with no hidden target:

- For actual proper signed OR3 on independent source bits, F=sum of the actual row-false indicators. Expand F^j as the sum over j ordered row IDs of the simultaneous-failure indicator. For each tuple, merge the actual required falsifying literals; a contradiction gives zero, otherwise the probability is the product of the corresponding independent bit probabilities. Repeated row IDs are retained in the expansion. Work m^{O(j)} poly, not a guessed independence among rows.
- On a verified affine GF2 chart with baseline and independent latent bits, each row-false event pins at most three actual affine readouts. For a tuple of j rows, compute its joint event probability exactly by Gaussian elimination (uniform latent bits), or use indicator expansion of at most 3j binary affine equations into characters (nonuniform independent rational latent bits); each character expectation is the product of the actual input spin means on its support. Conditional prefixes preserve the same structure. Work m^{O(j)}2^{O(j)}poly.
- More general actual laws are allowed only with their supplied verified conditional moment oracle, not just unconditional moments or a feasible pseudo-moment matrix.

Moment denominators are controlled: for a rational independent product law a common denominator divides the product of the individual probability denominators (each coordinate sampled once). The numerator of E[F^j] with this denominator has bit length O(log D+j log(M+1)), where D is that denominator. Conditional laws replace the product by the remaining-coordinate denominator. Exact enumeration can use common denominators; the same bounds hold for character-weighted expectations. Thus the claimed runtimes account for rational arithmetic.

Fix a degree t and let p(z)=Σ_{i=0}^t v_i z^i with rational coefficients to be acquired. Use the true moment matrices

  H_ij=E F^{i+j},       G_ij=E F^{i+j+1},        0≤i,j≤t.

Then v^T H v=E[p(F)^2]≥0, and v^T G v=E[F p(F)^2]. H may be singular (e.g. F takes few values); any v∈ker H has p(F)=0 almost surely under the actual law and also Gv=0. Restrict by an exact rational basis to a complementary space where H is positive definite. The smallest generalized Rayleigh quotient is

  r_t = min_{p:E[p(F)^2]>0} E[F p(F)^2]/E[p(F)^2].

It is a **true upper bound** on min F, since p(F)^2 is a nonnegative density on the actual words. It is nonincreasing with t. No approximate eigenvalue need be trusted: for any rational threshold b, there is a strict certificate r_t<b iff the genuine rational symmetric pencil G−bH has a negative quadratic direction. Exact congruence/LDL decomposition, treating zero pivots by the usual signed two-coordinate pivot or rational basis change, detects such a direction and constructs a rational vector. A nonzero kernel direction on the positive-H space likewise certifies equality when appropriate. Gaussian/congruence arithmetic has polynomial bit complexity in the matrix size and rational input bits, by exact determinant/minor bounds; rational directions can be chosen with polynomially bounded bits. The moment work for degree t is m^{O(t)}poly.

For an acquired p with E[p(F)^2]>0, define the genuine biased probability law on input bits proportional to p(F(a))² times the original law. To turn its certified Rayleigh value into one actual word, fix chart input bits one at a time. On each candidate prefix evaluate the two conditional moments E[p(F)^2 | prefix] and E[F p(F)^2 | prefix] (expand the acquired polynomial). The current weighted expectation is the convex combination of the two next-prefix ratios with weights equal to their true original conditional probabilities times their nonnegative conditional density normalizers. Ignore zero-weight branches; at least one positive branch has ratio no larger than current. Follow such a branch by exact rational comparisons. At a full assignment the denominator remains positive and the ratio is its actual integer F. This proves deterministic true backfill F≤r for any certified Rayleigh r. For a desired integer F≤k, a strict rational certificate at threshold k+1 (or k+1/2) suffices. In particular F=0 is certified by a ratio <1. All original source rows can then be checked, and any previously verified native backfill used on this actual source word.

This is numerical linear algebra used as an exact search over a genuine law, not an SDP relaxation lower bound, fake expectation, or assuming conditioning preserves a pseudo-moment hierarchy. It can fail to find a useful threshold.

### A mechanically measured variance progress case

Under any current true weighted law on F∈[0,M], let mean μ and variance σ². If M>0, further reweight by (2M−F)². The new mean r obeys

  μ−r = −Cov(F,(2M−F)^2)/E[(2M−F)^2] ≥ σ²/(2M).

Indeed for an independent copy F', minus twice the covariance is E[(F−F')²(4M−F−F')], at least 2M E[(F−F')²]=4Mσ²; the denominator is ≤4M². Thus degree-one filtering gives strict actual weighted-mean improvement whenever variance positive, and the optimal degree-one Ritz step is no worse. Iterated polynomial filters remain a genuine law with squared product density; after t multiplications their moments are obtained from the original oracle of degree O(t). If measured variance stays ≥η M² while mean remains above a desired normalized threshold, at most O(1/η) such steps can continue before a linear mean drop. This is a measurable sufficient progress criterion, not a guarantee: an ordinary bounded-degree uniform source often has variance only O(M), and the process can stall at high mean with small variance.

## 2. Quantitative Chebyshev mass-to-near theorem (not a generic mass bound)

Suppose under the genuine law the event F≤a has probability at least ρ>0, where 0≤a<b<M. (This event/mass need not be known to run the spectral algorithm; it is a sufficient analysis of its performance.) Define the polynomial

  p_t(z)=T_t((M+b−2z)/(M−b)) /
          T_t(1+2(b−a)/(M−b)),

where T_t is the degree-t Chebyshev polynomial with T_t(cosh u)=cosh(tu). On z∈[b,M] its numerator modulus is ≤1; on z≤a the argument is ≥1+2(b−a)/(M−b) and monotonicity gives p_t(z)≥1. Thus E[p_t(F)^2]≥ρ, and

  r_t ≤ b + (M−b) / [ρ T_t(1+2(b−a)/(M−b))²].                       (1)

Indeed all F≤b contributions have quotient at most b, and the weighted tail excess is at most the displayed term. With λ=arcosh(1+2(b−a)/(M−b))>0, T_t≥e^(tλ)/2. Hence it suffices that

  t ≥ (1/(2λ)) ln[4(M−b)/(ρη)]

(ceiling and max with zero) to get r_t≤b+η. For a fixed positive normalized gap (b−a)/M and fixed normalized error η/M, if ρ≥N^(−C) for a fixed C, then t=O(log N). True objective moments and exact backfill give quasi-polynomial time m^{O(log N)}poly; no target. For small gap arcosh(1+2x)=Θ(sqrt x) as x→0, so the stated degree has the familiar square-root spectral-gap dependence. These are upper convergence estimates, not evidence that arbitrary source exact or near targets have inverse-polynomial mass.

If in addition the actual objective law has a genuine value gap (all values are ≤a or ≥b), use the same filter with numerator bound to get r_t≤a+(M−a)/[ρ T_t(...)²]. Then any certified r_t<b yields a word in the lower value class. Do not assume this value gap merely from a promise gap on the global optimum: a YES source may have many intermediate-defect physical words.

## 3. Sparse Walsh feature Ritz: a different nonlocal acquisition space

On a verified uniform affine GF2 chart (ordinary uniform source bits are the special case), let G0=GF2^d be the actual homogeneous frequency group. Write χ_h(a)=(-1)^{h·a}. The true objective has an exact Walsh expansion

  F(a)=Σ_{h∈G0} c_h χ_h(a).

For source OR3 each row indicator is a product of at most three actual affine-literal bits; expansion yields at most eight frequencies per row, including offsets with their correct signs. Aggregate actual equal normals and coefficients; no independent-readout assumption. More general verified sparse F allowed. Let S be any finite set of actual frequencies, and p(a)=Σ_{u∈S} v_u χ_u(a). Orthogonality under the true uniform law gives E p²=Σ v_u² and

  E[F p²]=Σ_{u,v∈S} v_u v_v c_{u+v}.

Thus the actual rational symmetric compression M_S[u,v]=c_{u+v} of multiplication by F is positive semidefinite if F≥0. Its smallest ordinary Rayleigh quotient is the minimum defect of all these true squared-density laws. Exact negative threshold detection and conditional expectation from §1 apply, using character moments of the actual remaining uniform bits after each pin; after conditioning, frequencies may coincide, but this is actual evaluation and does not break the density argument. Character products are exactly characters, so all conditional sums here can be obtained by explicit support convolution and tests for the remaining zero frequency, with polynomial work in |S| and |supp F| (and d). No small chart rank needed. An arbitrary rational nonuniform product law has the corresponding Gram H_{uv}=Eχ_{u+v} and G_{uv}=Σ c_h Eχ_{u+v+h}, with the same exact rational test.

If M_S is singular on the uniform chart, any nonzero kernel vector gives p not identically zero and E[F p²]=0. Since F≥0 this means its density is supported entirely on true zero-defect words. Conditional backfill finds one exactly. In algebraic terms p is a sparse Fourier zero-divisor annihilated by multiplication by the actual nonnegative defect. A positive small Ritz value similarly gives a true near word; this is not a pseudo-certificate.

Two mechanically generated packet candidates:
- energy Krylov: start with frequency 0, and generate frequencies of products of up to t factors from supp F (t-fold sums). This contains p(F) of §1 and may contain many more p, with size ≤(1+|supp F|)^t. Actual repeated frequencies collapse.
- arbitrary model-derived packets: e.g. actual low-rank frequency subspaces, unions of local packets, or bounded breadth growth in the true Cayley graph. Their Ritz values are exactly measurable and nonincreasing under packet inclusion. One may add actual negative-direction residual frequencies from multiplying the current packet vector by F, but no universal improvement from this heuristic is asserted.

## 4. Weighted Følner/Dirichlet bridge to the true global optimum

For any actual optimum a* (unknown) consider on S the unit trial vector v_u=χ_u(a*)/sqrt(|S|). Its exact Rayleigh value is

  Σ_h c_h χ_h(a*) ρ_S(h),   ρ_S(h)=|S∩(S+h)|/|S|.

Therefore

  λ_min(M_S) ≤ OPT + Bdry(S),
  Bdry(S)=Σ_h |c_h| [1−ρ_S(h)].                                      (2)

This is the weighted translation-boundary of S in the actual Walsh Cayley graph. Frequencies h=0 contribute zero. If a small genuine packet is sufficiently almost-invariant in this measured weighted sense, a polynomial-in-|S| Ritz calculation and true backfill obtain the corresponding additive near bound, without an optimum or chart rank. This is the finite Cayley analogue of a cutoff plane wave/Følner trial function in spectral analysis.

More generally for a nonnegative real envelope w supported on S, use trial v_u=w_u χ_u(a*)/||w||_2. The corresponding overlap is

  ρ_w(h)=⟨w,T_h w⟩/||w||_2² ∈[0,1],

where w is extended zero off S and T_h translates. The same derivation gives λ_min(M_S)≤OPT+Σ_h |c_h|(1−ρ_w(h)). The latter is the nonnegative quadratic Dirichlet energy

  [Σ_h |c_h| ||w−T_h w||²]/(2||w||²).

For a fixed packet S its minimum over nonzero real vectors is an explicit rational symmetric Laplacian compression test. Replacing w by |w| cannot increase this energy (pointwise triangle inequality), so a nonnegative minimizing envelope exists. Numerical eigenvectors are not certificates: any rational envelope gives an exactly computable bound, or threshold can be checked by the same rational pencil. This supplies a mechanically testable sufficient packet boundary beyond uniform packets.

The true signed-defect Ritz objective can be much lower than this absolute-weight upper estimate because it retains c_h χ_h(a*) signs, and its actual computed optimizing vector need not be a cut-off plane wave. The envelope estimate is only sufficient, not an equality or necessary condition.

## 5. Additive entropy limits the absolute-weight Følner strategy

We give an exact relation to low-rank capture, clarifying what (2) can and cannot buy.

Let U be uniform on S, and let B be any linearly independent set of frequencies h in G0. Extend B to a basis of G0 and express U in that basis. For h∈B, condition its coordinate bit on all other coordinate bits. Each such fiber of S has size one or two, and its conditional entropy in bits is respectively 0 or1. Thus

  H(U_h | all other basis bits)=ρ_S(h).

The chain rule and conditioning reducing entropy give

  Σ_{h∈B} ρ_S(h) ≤ H(U)=log_2|S|.                                    (3)

In particular for 0<τ<1, the span Hτ of all generators with ρ_S(h)≥τ has rank≤log_2|S|/τ (choose a basis from these actual generators). Every frequency outside Hτ has overlap<τ, hence

  Σ_{h∉Hτ}|c_h| ≤ Bdry(S)/(1−τ).

At τ=1/2, a packet of size s with absolute boundary Bdry gives a rank≤2log₂s subspace capturing all but at most 2Bdry absolute coefficient mass. Conversely a low-rank subgroup packet H has overlap1 on its elements and0 outside, so its boundary is exactly the omitted mass. Thus this absolute-weight near-optimality route, by itself, is within explicit constants of low-rank coefficient capture. It cannot generically evade a high-rank weighted frequency obstruction merely by using a clever non-subspace packet.

For the nonuniform envelope w, let U have law ν_u=w_u²/||w||² on its support S. In the same independent-coordinate basis, for each h, conditional on other bits its bit probability is q; directly summing the two-way translation overlap gives

  ρ_w(h) = E[2 sqrt(q(1−q))].

Concavity of binary entropy gives h_2(q)≥2 min(q,1−q)≥(2 sqrt(q(1−q)))²/2. Jensen therefore yields H(U_h|others)≥ρ_w(h)²/2. Chain rule now gives Σ_{h∈B}ρ_w(h)²/2≤H(U)≤log₂s. In particular the rank of generators with ρ_w≥1/2 is ≤8log₂s, and their span again misses at most twice the envelope's absolute boundary. This proves a corresponding limitation even for optimized envelopes. It does not limit the full signed Ritz optimization beyond the next independent uncertainty bound.

## 6. True density uncertainty, and an actual high-width parity control

For any packet S of size s and uniform chart, normalize E[p²]=1. Pointwise Cauchy-Schwarz gives p(a)²≤s because all characters have magnitude one. Therefore for any actual event E, the reweighted probability is at most s Pr_uniform(E). In particular if the true Rayleigh value r≤a<b, then its nonnegative density has probability at least 1−a/b on F<b (Markov), so

  Pr_uniform(F<b) ≥ (1−a/b)/s.                                       (4)

If the Ritz certificate is zero, actual satisfying mass must be at least 1/s. This is a simple support uncertainty principle for sparse Fourier zero-divisors, with a genuine near extension. A quasi-polynomial size sparse Fourier certificate cannot create a useful near expectation from an exponentially rare near set on the supplied uniform chart. It is a method/law limitation only: changing the chart, acquiring a strongly correlated true law by another solver, or highly non-sparse densities are not excluded.

A concrete actual proper bounded-occurrence source shows this rarity can occur even on easy YES with large structural width. Let H be any growing connected simple cubic graph of unbounded treewidth (e.g. the standard cubic split-torus graphs; any such supplied graph suffices). Introduce one actual root variable x_v per vertex and one private z_e per edge e={u,v}. Encode the GF2 relation x_u+x_v+z_e=0 by the four proper signed OR3 clauses forbidding its four odd patterns: for each forbidden assignment choose the clause whose three literals are all false precisely on that pattern. All actual clauses distinct (private z_e), each root variable occurs in 12 clauses, each z_e in 4. The source incidence contains the subdivided H connectivity and hence unbounded width (choose one physical clause node per edge and contract its path between x endpoints; remove private nodes). The formula is exact YES, easy by affine parity elimination, and not asserted balanced exact5 or high source girth.

Its actual defect F is precisely the number of violated parity equations: a forbidden odd pattern falsifies exactly one of its own four physical clauses, while an even pattern falsifies none. Under uniform independent x,z, the r=|E(H)| violation indicator bits are independent fair bits because every equation has its private z_e. Thus F∼Bin(r,1/2). For any ε<1/2, Pr(F≤εr)≤exp[−r(ln2−h(ε))] by the elementary binomial entropy bound (a polynomial factor would also suffice). Inequality (4) forbids any subexponential size sparse Fourier packet from certifying mean ≤a r for fixed 0<a<ε<1/2 on this **raw uniform law**. The same source is trivially solvable by its actual GF2 chart, so this is not a solver lower bound.

There is also a sharper direct Krylov degree obstruction on this control, via orthogonal polynomials rather than generic entropy. Write independent violation spins σ_i=1−2e_i, so F=(r−Σ σ_i)/2. The normalized symmetric Fourier level sums

  P_j = binom(r,j)^(-1/2) Σ_{|I|=j} Π_{i∈I} σ_i,     j=0,...,r,

are orthonormal, and span exactly the polynomials in F through their corresponding degree. To see the latter, the elementary recurrence from multiplying by Σ σ_i is

  (Σ σ_i) P_j
   = sqrt[(j+1)(r−j)] P_{j+1} + sqrt[j(r−j+1)] P_{j−1},

with absent endpoint terms zero (each monomial adds/removes one index, count the multiplicities). Starting P_0=1 yields triangular nonzero leading coefficients in the energy count up to r. Thus the degree-t Krylov compression of F has diagonal r/2 and off-diagonal magnitude (1/2)sqrt[(j+1)(r−j)] on j=0,...,t−1. The largest row-sum norm of the compressed spin-sum matrix is ≤2sqrt(tr); Rayleigh gives

  r_t ≥ r/2−sqrt(tr).

For a fixed target mean εr, ε<1/2, this forces t≥(1/2−ε)²r. So low-degree polynomial-only energy filtering is provably limited on an actual easy source with independent parity defects. This is the binomial Jacobi/Krawtchouk structure derived explicitly, no experimental tuning.

## 7. Present outcome

Actual conditional moments and rational spectral pencils give a new deterministic target-free acquisition mechanism for a genuine polynomially biased law. Finite Walsh packets allow signed cancellations, spectral variational certificates and zero-defect annihilators. Chebyshev, variance, and measured packet Dirichlet energy give sufficient positive bounds; additive entropy and uncertainty precisely identify two restrictions of the simple absolute-weight/small-support uniform-law approaches. The actual parity control demonstrates that one must change the chart or use additional source structure rather than expect a generic low-degree true-law filter. I do not assert a method to acquire favorable mass or signed Ritz packets on all fixed-gap Petrank/Feige sources. That remaining nonlocal acquisition is the real bottleneck.
