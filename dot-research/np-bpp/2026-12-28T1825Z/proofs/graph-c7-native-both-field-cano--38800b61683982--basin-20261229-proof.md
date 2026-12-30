# A universal short-seed PRG for BOTH-field canonical legal quadratic phases

New combination of Root/C7's audited group-cut damping and symmetric low-rank completion with the primary Fourier-shape generator of Gopalan, Kane, Meka. C7 independent conceptual FULL PASS, including the sharper approximate-partition seed. This is a generator fooling **all** verified mixed canonical quadratic phases on legal binary/ternary independent groups, not merely an algorithm evaluating one phase expectation. It does not establish a universal favorable actual basin, exact support compression, or NP containment.

## 1. Primary product-test generator and legal alphabet

Use the explicit generator of Parikshit Gopalan, Daniel M. Kane, Raghu Meka, *Pseudorandomness via the discrete Fourier transform* (2015), Definition1 and Theorem1.1, primary author PDF [cseweb.ucsd.edu/~dakane/CShapes.pdf](https://cseweb.ucsd.edu/~dakane/CShapes.pdf), independently verified also by Root. It fools every product of local complex unit-disk-valued functions on uniform [a]^n with additive error ε, seed length O(log(an/ε) · (log log(an/ε))²). Its notion of explicit output is computable in polynomial time (as discussed in their Definition2 context). We invoke this established theorem, not reprove or claim to implement its internal construction.

Our legal groups have size2 or3, canonical independent actual mode encodings 0/1 or 00,10,01 in BOTH F2 and F3. Use uniform alphabet [6], map each coordinate modulo its group size (even fibers). A product of arbitrary bounded functions of legal modes is a Fourier shape on [6]^n by composition. Hence one such generator gives legal mode distribution D fooling every product of local functions to ε, including arbitrary subsets of local groups (set omitted local factors equal1). Different group sizes require no nonuniform generator or illegal output.

The target phase is ζ(x)=(-1)^{Q_2(x_{F2})} ω^{Q_3(x_{F3})}, with field-specific verified quadratic polynomials in canonical indicator coordinates and primitive ω of order3. Both fields encode the SAME legal modes. Goal additive |E_G ζ−E_uniform ζ|≤τ by a single phase-independent generator.

## 2. Partition mixture and approximate Gram damping

Choose a random partition of legal groups into shores A,B using a distribution to be specified below. Independently choose two GKM Fourier-shape seeds (full n-coordinate outputs allowed). Use first seed's legal modes on A, second seed's on B. Thus conditional on the partition, D_A and D_B are independent distributions, each fools every local product on its own shore to ε. They need not be internally product distributions. This distribution is independent of Q_2,Q_3.

Fix a partition and one field cross matrix rank r (or any rank-r independent cross subminor). Split each field quadratic into self phases on A/B and cross bilinear phase K(x,y). Under normalized weighted ℓ2(D_A), ℓ2(D_B), both self phase vectors have norm1, so
 |E_{D_A×D_B} ζ| ≤ ||K||.
The operator kernel K uses the cross phase only; Gram kernel
 L_D(x,x')=E_{y∼D_B} K(x,y) conjugate(K(x',y)).
For fixed x,x', this integrand is a product of one local linear mixed characters at each right legal group, hence GKM error≤ε. Its uniform right expectation L_U has absolute value≤0.9^{w}, where w is number of right groups with nonzero chosen-field frequency difference; this follows from prior local sixth-root bound and foreign field cannot cancel (coprime orders). So |L_D|≤0.9^w+ε pointwise, regardless x,x' distribution.

Choose r independent output coordinate pivot linear forms of the chosen-field cross map on left feature coordinates. For each fixed x, let z_l(x') be its pivot difference frequency; group count w≥#nonzero pivot coords/2. With c'=√0.9<0.95,
 0.9^w ≤ ∏_{l=1}^r [c'+(1−c') 1[z_l(x')=0]].
Expand the product over subsets S of independent pivot conditions, nonnegative coefficients adding to1. For any S, the affine event z_l=0 all l∈S has uniform legal probability≤(2/3)^|S| by previously proved group rank-atom bound. Its indicator is normalized average of the selected-field linear characters over |S|-dimensional coefficient combinations (constant shifts as phases), character absolute coefficient l1=1. Each such linear character is a Fourier shape across legal groups (even when the legal canonical coordinates are nonnative to that field). Therefore probability under D_A differs from uniform by at most ε for any S, even with many conditions, without enumeration. This conclusion follows by linearity and l1 bound, not by assuming D_A independent or full rank.

Hence for each fixed x the weighted row sum is
 E_{x'∼D_A}|L_D(x,x')|
 ≤ [c'+(1−c')·2/3]^r+2ε
 ≤ (59/60)^r+2ε.
The Gram is Hermitian with respect to D_A probability weights. Schur bound applies in weighted ℓ2: both row and column integrals of absolute kernel bounded by same constant (Hermitian symmetry). Equivalently Cauchy–Schwarz in integral form. Thus
 |E_{D_A×D_B} ζ| ≤ ||K|| ≤ sqrt((59/60)^r+2ε)
 ≤ (199/200)^r + sqrt(2ε).
This is the crucial strengthening of the uniform additive oracle: high cross rank also damps under two independent shore **product-test pseudodistributions**, even with arbitrary quadratic self phases and mixed foreign cross phase. No conditioning inside a generator's correlated output is used.

## 3. High global minor survives most random partitions

Take conservative integer R0 divisible by8, R0=O(1+log1/τ), large enough that (199/200)^{R0/8}≤τ/8 and exp(−R0/64)≤τ/16. Constants can be chosen via exact rational power bounds (e^{-1/64}≤127/128, for example); no numerical branch uncertainty.

If either field's greedy group-disjoint minor acquisition reaches rank R0, it supplies invertible R0×R0 submatrix on R0 row indices I and R0 column indices J, with all 2R0 indices in distinct actual groups. Under fully independent fair partition bits on these specific groups, retain row subset I_A (those groups put in A) and col subset J_B (those put in B). R=rank of this submatrix is a lower bound on that field's full partition cross rank. Condition on retained row subset of size s. Being rows of invertible matrix, they are linearly independent over the complete columns; choose any s independent columns of this row restriction. Each retained in J_B independently with prob1/2, so E R conditioned rows≥s/2. Average s has mean R0/2, giving E R≥R0/4. Changing one partition bit on these 2R0 groups toggles exactly one submatrix row or column, rank changes by≤1. Bounded differences lower tail:
 Pr(R<R0/8) ≤ exp(−2(R0/8)^2/(2R0))=exp(−R0/64).
This proof crucially uses actual distinct selected groups; even if a full cross matrix has 2 coordinates per group, this chosen minor uses at most one coordinate in each distinct group.

Two explicit partition distributions:

* Exact baseline: 2R0-wise independent fair bits across n groups via polynomial evaluation in GF(2^s) with 2^s≥n, degree<2R0, distinct group labels, take one fixed output bit. Restriction to selected distinct groups exactly uniform by Vandermonde. Seed O(R0 log n). If n<2R0 use all independent n bits; high minor impossible then.
* Sharper: a δ-biased bit distribution on n groups. Any marginal on k≤2R0 coordinates has total variation from uniform at most ½ sqrt(2^k−1)δ by Walsh Parseval on relative density and Cauchy–Schwarz (all nonzero marginal Walsh coefficients ≤δ). The bad rank event depends ONLY on those selected 2R0 groups. Choose δ≤(τ/8)·2^{-R0}, so additional bad-partition probability≤τ/16. Explicit trace source over GF(2^s), field size≥n/δ, choose uniform a,b and output Tr(a b^i): nonzero parity expectation killed by averaging a unless nonzero polynomial in b vanishes, probability≤(n−1)/2^s. Seed O(log n+log1/δ)=O(log n+log1/τ). Thus bad partition probability≤τ/8. No claim exact k-wise independence for this sharper source, merely proved TV sufficient.

On a good partition full chosen-field cross rank≥R0/8, §2 gives phase bias≤τ/8+sqrt(2ε). On bad partitions bound1. If ε≤τ²/128, sample mixture phase expectation magnitude≤τ/4+τ/8=3τ/8. Uniform phase expectation already bounded by (199/200)^R0≤τ/8 using original high group-disjoint cut and uniform damping. Difference≤τ/2. This addresses high branch without knowing which minor/field during generation, since the distribution fools each phase by its own proof; no union bound over all phases needed.

## 4. Low global completion fools under every partition

If neither field's greedy group-disjoint acquisition reaches R0, previous exact Schur completion theorem gives symmetric polar matrix S_p of rank≤10r_p<10R0, differing from original B_p only within legal groups. The proof and GF2 mod4 lift are fully audited in adjacent oracle note: unused offblock Schur matrix rank≤r, GF3 half-symmetrization or GF2 local skew-block patch rank≤2r, restore touched rows/cols adds≤8r. Correct within-group quadratics/mod4 diagonal terms locally, extend away radical linear derivative, get corrected phase on rank(S_p) linear quotient coordinates plus linear-character shift. Expand quotient function into ordinary finite-field characters. It has unit magnitude, hence normalized Fourier coefficient l1≤sqrt(p^{rank(S_p)}) by Parseval. Combined mixed phase expansion l1≤2^{5r_2}3^{5r_3}≤6^{5R0}. Each summand (linear frequencies, inverse local correction phases, possible constant/unit shifts) is a product of complex unit-disk functions of each *actual legal group*. This includes GF2 mod4/i local phases; GKM supports arbitrary complex unit-disk local factors, not only sixth roots.

On any fixed partition, independent D_A,D_B fool a full local product to ≤2ε: split intended product into independent two averages and telescope, each modulus≤1. Therefore expectation difference between sample and uniform for low phase ≤2ε·6^{5R0}. Choose ε≤τ/(4·6^{5R0}), giving ≤τ/2. Average over partition source (either baseline or sharper) preserves error. No assumption low-rank Fourier expansion is supplied or explicitly computed by generator; it is mathematical proof of fooling and uses phase-specific low completion only in analysis.

## 5. Seed, exact scope, and positive-basin application

Take ε=min(τ²/128, τ/(4·6^{5R0})) (positive rational; log1/ε=O(1+log1/τ)). The generator uses two independent GKM seeds on alphabet6 length n, and one independent partition seed. Exact baseline total length
 O(log n·log(1/τ)+log(n/τ)(loglog(n/τ))²).
Sharper approximate partition total length
 O(log(n/τ)(loglog(n/τ))²).
All fixed constants may be large, no practical runtime claim. Enumerating all seeds fools every verified both-field canonical quadratic phase to additive τ, as shown. In particular for inverse-polynomial τ and n≤poly(N), exact baseline sample N^{O(logN)}, sharper sample N^{O((loglogN)²)}. For τ inverse-quasipolynomial these bounds grow accordingly; do not silently claim target N^{O(logN)} if needed precision is exp(−log² N) (exact baseline partition can become log³; sharper has extra loglog² factor). This theorem is a mathematical generator construction relying on verified primary GKM, not an implementation or a new Fourier-shape generator.

Actual basin sampler: suppose verified actual risk q∈[0,1] has expansion into mixed canonical quadratic phases with total absolute coefficient mass S constant (or separately measured; e.g. a local original owner bad event is any function of a bounded number of same actual profile readouts, char l1 bounded by sqrt(profile domain), normalized weighted sum, terminal triple product still constant). Products of such phases remain both-field canonical quadratics. For fixed thresholds 0≤a<b and inverse-poly good basin Pr(q≤a)≥γ, tilt T=(b−q)(1−q)^k has positive mean margin inverse-poly at k=O(logN), l1 ≤(b+S)(1+S)^k polynomial. Choose phase error τ inverse-poly small enough to preserve positivity; sample has q<b. Enumerate generator seeds and evaluate actual physical risk directly, no expansion into N^k moments, verify actual legal backfill and required defect. This complements C7 additive phase oracle (which could evaluate moments explicitly) and native fixed-degree Viola (pure native F3 fresh-first already polynomial under basin). It addresses nonnative mixed both-field quadratic phases with QP sample. No universal actual basin or uniform NP solver; low q good event existence alone can have exponentially small basin as prior actual schedule lower. Also no generic constant S.

## 6. Independent stress controls and limits of empirical evidence

Primary GKM definition/theorem verified directly; its full generator not implemented or exhaustively enumerated here. Verified the mathematical composition components independently.

80 fixed random invertible square minors of sizes2..6 over GF2/GF3, constructed by elementary row operations. Enumerate **all** independent row/column mask selections, exact rank, verify E≥r/4 (tight min observed .25·r), and 1-Lipschitz rank across every single mask bit neighbor:
{
  "matrices": 80,
  "partitions": 87296,
  "maxR": 6,
  "minMeanRatio": 0.25,
  "rankLipschitzChecks": 990208
}

Additional toy nonuniform shore distributions D=(256/257)U+(1/257)point-mass, which by construction fool every bounded product to ε≤2/257; not an implementation of GKM. Random both-field cross phases on canonical legal groups. Independent exact rational pivot-moment upper bounds using c'=19/20 and integer inequality against (59/60)^r+ε; exact cyclotomic norm checks of local product perturbation error against 2/257 for every tested pair. This stresses only approximate Gram algebra, not seed complexity:
{
  "banks": 59,
  "pivotMomentChecks": 658,
  "localProductErrorChecks": 9640,
  "maxRank": 4
}

Trace partition-source finite control GF64,n12,4096 sample multiset, verify field multiplication inverses, all nonzero Walsh parities, exact max bias, and every marginal on ≤4 coordinates satisfies Parseval TV bound:
{
  "fieldQ": 64,
  "n": 12,
  "samples": 4096,
  "maxBiasNumerator": 704,
  "bias": 0.171875,
  "traceBound": 0.171875,
  "marginalTests": 793,
  "maxMarginalTV": 0.123046875
}

Independent uniform mixed phase completion/atom/high-rank stress controls already frozen in adjacent Root/C7 audit (120 mixed phases, 197 rank atom cases, high rank r8..128 exact product). No raw external inventory accessed. All generator guarantees above are analytic; finite controls deliberately do not claim actual GKM seed enumeration.
