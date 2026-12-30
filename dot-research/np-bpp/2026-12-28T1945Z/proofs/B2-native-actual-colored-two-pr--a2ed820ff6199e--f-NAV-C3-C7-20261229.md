# Native three-dual-color soft agreement of two perfect matchings: positive permanent moment bridge, mixed determinant coefficient, and exact common-PSD alignment obstruction

NAV/C3/C7. 2026-12-29. Analytic conditional reduction/representation identities and one fixed connected proper colored control. This is a different nonlocal positive-partition route from the source row-choice mixed spin expansion. No generic FPRAS/QP theorem. In particular distinguish expected product of positive permanents from signed mixed discriminant.

## 1. A soft two-projection agreement partition with genuine native gap

Take an actual proper square cubic inventory with verified three dual row color classes L,R,U each of C rows; every material e has one row in each. N=3C materials. Suppose the native promise is exact YES or every legal selected word has original parity residual at least delta N. Project materials onto bipartite L−R and L−U graphs, retaining literal material IDs. Multiple material choices on same pair can be handled by edge sums, but in the high-girth source and strict control below every L−R and L−U pair is unique. Each projection has a perfect matching by regularity/Hall. A perfect matching f in L−R selects one material f(i) per L row i; similarly g in L−U. Define actual mismatch count

   h(f,g)=#L rows i where material f(i) ≠ material g(i).

Z2(lambda)=sum_{actual f,g} lambda^{h(f,g)}, 0<lambda<=1. True exact native target gives f=g and thus weight1. Conversely the agreeing materials of any pair form a literal physical packing: distinct L rows by construction, R rows by f, U rows by g. Packing size C−h, legal original residual N−3(C−h)=3h. Therefore fixedgap NO implies h>=delta C for every pair. There are at most 3^C actual matching choices in either projection, so

   YES Z2>=1,
   NO Z2<=3^(2C) lambda^(delta C).

At lambda=(log C)^(-A), any fixed A>0, additive O(C) approximation to logZ2 would distinguish the fixedgap promise, just as the earlier source mixed partition goal. Importantly this partition uses only two ordinary matching projections and equality of per-row material IDs; it need not rely on the oriented compiler canonical face. If h minimized gives near packing, it is directly physical. No generic small mismatch sampler is given.

## 2. Exact expectation of product of two positive permanents

Choose independent nonnegative random W_e with E W_e=sqrt(lambda), E W_e^2=1. For example W_e=lambda^(-1/2) with probability lambda and 0 otherwise. Form the two nonnegative bipartite weight matrices (summing edge weights on parallel material choices if present), with each literal shared material receiving the **same** W_e in both projections. Then

   Z2(lambda) = E [ per(A_LR(W)) per(A_LU(W)) ].

Expand both permanents into actual material matchings. If a material occurs in both choices, its factor E W_e^2=1. If their choices at L row i differ, the two material IDs are distinct, corresponding factor (E W)^2=lambda. Distinct L rows use disjoint material IDs, so all products factor exactly by independence. No signs. This is a genuine positive mixed-matching moment formulation. For every fixed W, positive permanent approximation can use the standard nonnegative matching/permanent algorithms, but expectation over W is an additional essential computation, not automatically a low-variance estimator.

For the particular rare Bernoulli weights above, naive independent sampling is exponentially bad even on an easy YES: a nonzero product requires some perfect matching and hence at least C active material edges. Number of active edges is Bin(3C,lambda). Probability >=C is <=binom(3C,C) lambda^C <=2^(3C) lambda^C, by subset union bound. At lambda=polylog(C)^(-A), exp(−Omega(C log log C)), so with a quasipolynomial number of samples this easy estimator returns all zeros with high probability even though Z2>=1 on YES. This does not exclude different weight laws/importance sampling or nonlocal expectation approximation. A lognormal law also realizes the two moments: log W Normal(−beta,beta) with beta=−ln lambda; the conditional row-choice/free-energy difficulty persists, no general variance claim for it here.

## 3. Exact mixed determinant coefficient and sign issue

If replace both permanents by determinants, get a **different**, signed expectation. For each L row i define the C by C cross-covariance matrix K_i with rows indexed R and columns indexed U,

   K_i[j,k] = sum_{e: L=i,R=j} sum_{e': L=i,U=k} E(W_e W_e').

Under unique endpoints for each i (proper colored source), the actual three materials in row i give distinct R set R_i and U set U_i of cardinality3 and a bijection P_i between them. K_i vanishes outside R_i×U_i, and within has entries1 on the actual material pairs, lambda on every mismatched pair. Thus K_i block=(1−lambda)P_i+lambda J in any endpoint ordering. It is full rank3 for 0<=lambda<1 because after postmultiplying local P_i^T it is (1−lambda)I+lambda J, eigenvalues1+2lambda and1−lambda twice.

Expansion yields the literal coefficient

   [z_1 ... z_C] det(sum_i z_i K_i)
       = sum_{f,g} sign(f) sign(g) lambda^{h(f,g)}
       = E det(A_LR(W)) det(A_LU(W)).

To see coefficient directly, a determinant term chooses one column for every R row and a summand index i for each. Restricting to every i exactly once gives a bijection i↔R row and i↔U column. Determinant permutation sign equals product of the two bijection signs; K_i entries expand into material assignments. This is the ordinary mixed discriminant coefficient, or C! times a normalized mixed discriminant convention. Exact polarization

   [z_1 ... z_C] det(sum_i z_i K_i)
     = sum_{S⊂[C]} (−1)^(C−|S|) det(sum_{i∈S} K_i)

follows because homogeneous degree C and inclusion-exclusion retain monomials using every variable (thus exactly once). This is an exact identity, not an efficient generic computation.

Important sign scope: the determinant coefficient need not equal positive Z2, even at lambda=0 when like-sign rainbow monomials may cancel. A common positive semidefinite tuple would make its mixed discriminant nonnegative and suggest Gurvits-type homogeneous stable capacity bounds, but such a bound on the signed coefficient would still not automatically approximate positive Z2. We would additionally need a relation between signed and positive pair sums, or an independent signed-field L2 argument. For example introduce independent unit-variance centered Gaussian fields G_{i,j,k} in each K_i entry, multiplied by sqrt(actual pair weight); the random mixed coefficient has second moment positive Z2 under unique endpoint pairs by monomial orthogonality in i-pair indices, analogous C4 signed multilinear bridge. Its evaluation remains a general mixed coefficient, not a determinant value at a single point or an efficient generic PSD object. We do not conflate the expectation, signed coefficient or random field evaluator.

## 4. Exact common PSD alignment impossible on actual high-girth colored inputs, even YES

The potentially positive route was to find common invertible left/right transformations X,Y so every X K_i Y is real symmetric PSD. These transformations multiply the mixed determinant coefficient by common determinant factors, enabling PSD capacity machinery if feasible. We now show a useful strong obstruction under the stated sparse support; it holds even when a rainbow target exists and even if arbitrary dense basis changes were attempted.

Assume:
- each actual L row has three distinct R and three distinct U endpoints;
- any two distinct L rows share at most one R endpoint (no 4-cycle in L−R projection);
- original pairs (R,U) have no repeated material IDs (pair proper), and row degrees three.

All follow on actual incidence girth >8: same endpoint pair sharing L would give source incidence4-cycle; two L rows sharing two R neighbors through distinct actual materials give source incidence cycle of length<=8; repeated R/U material pair gives incidence4-cycle. These precise projected assumptions suffice even without full girth; the finite control satisfies them at small size.

Suppose X,Y invertible real with every X K_i Y symmetric PSD. Congruence by X^-1 gives K_i S symmetric PSD with single invertible S=Y X^(-T). Thus it suffices to exclude a common right alignment. A matrix K_i S has all rows outside R_i zero. Symmetry therefore forces all columns outside R_i zero as well. Since the R_i×U_i block of K_i is invertible (Section 3),

   S[k,j]=0  for each k∈U_i and j∉R_i.

For a fixed U row k, intersect R_i over its three incident L rows (distinct L by endpoint properness). Any two such L rows share at most one R neighbor, so intersection has size<=1. Thus row k of S is supported on at most one coordinate. Invertibility requires a nonzero in every row and distinct supported columns for distinct rows. S is necessarily a generalized permutation: a bijection pi:U→R and nonzero scales s_j on its rows. Moreover pi(U_i)=R_i (subset by the support implication and both cardinality3). This is a strong consequence of actual sparse row support; no hidden arbitrary basis change remains.

Reorder each local block by this global pi. Each K_i S restricted to R_i has full rank3 and is PSD, hence positive diagonal. Its entries are nonnegative K_i coefficients times a column scale s_j; all s_j must be positive. The actual material bijection of row i becomes a permutation tau_i of its three labels in R_i: actual same-material entries have value s_j in position (r,j=tau_i(r)); mismatched entries have lambda s_j. Suppose tau_i has a nontrivial cycle. Along each off-diagonal actual pair r→j of this cycle both diagonal positions r and j are mismatches. The PSD 2-by-2 minor/Cauchy inequality gives

   s_j^2 <= (lambda s_r)(lambda s_j),
   s_j <= lambda^2 s_r.

Multiplying around the cycle contradicts 0<=lambda<1 and positive scales. Thus each tau_i must be identity. It follows every actual material with R vertex r has U vertex pi^-1(r). Since R has degree3, its three distinct materials would share that same R/U pair, contrary pair properness. This contradiction rules out the common PSD gauge for **any** input satisfying these actual high-girth endpoint conditions, even if it is an exact YES. No statement of mixed discriminant algorithm hardness is inferred.

The same argument applies to complex X,Y seeking Hermitian PSD: use conjugate-transpose congruence and support; generalized permutation scales necessarily real positive by their nonzero diagonal entries times positive coefficients. Real version alone suffices.

### Robust constant-factor local surrogate boundary

The actual goal only needs log error O(C) so one might try to replace each local K_i by a constant-factor nonnegative matrix with same endpoint support and PSD alignment. The obstruction is robust. Suppose K'_i supported on R_i×U_i, nonnegative, same-material entries >=alpha>0, mismatched entries <=B lambda, where alpha,B fixed independent of C,lambda (constant-factor local distortion of actual weights). For lambda<alpha/(2B), after permuting columns by P_i it is strictly row-diagonally dominant: diagonal≥alpha, sum of other two≤2B lambda. A null vector's largest-magnitude coordinate would contradict strict diagonal dominance; hence local rank3. The same support intersection forces S generalized permutation. PSD full rank forces positive diagonals; with nonnegative coefficients the column scales positive. Along every nontrivial actual permutation cycle, now Cauchy gives

   alpha² s_j² <= (B lambda s_r)(B lambda s_j),
   s_j <=(B lambda/alpha)^2 s_r,

again contradiction. Thus even these support-preserving constant-factor local positive PSD surrogates fail for sufficiently small lambda. If local factor weights were bounded both above and below by fixed multiples of actual pair weights, positive partition log distortion would be at most O(C), exactly useful for coarse goal, but such same-support PSD alignment is impossible. This does not exclude larger-dimensional PSD lifts, dense support with appropriately controlled fake configurations, non-PSD capacity results, or a different positive representation.

## 5. Fixed connected colored strict control, exact coefficient arithmetic

Use C=7 row vertices in each of L,R,U; materials indexed i∈Z/7,r∈{0,1,2}:

   (L_i, R_{i+a_r}, U_{i+2a_r}),  a=[0,1,3] mod7.

All classes degree3. Every pair of distinct materials shares at most one row: a distinct,2a distinct, differences 2a−a=a distinct. Connected via the L−R shifts 0,1,3 (the shift1 links all row indices), U incident. Exact target select all r=0 triples. L−R two-neighbor intersection≤1 follows a differences ±1,±2,±3 all distinct mod7. Each actual U row's three neighboring L rows in fact have precisely one common R endpoint (checked). Thus even the allowed sparse generalized permutation support is fully forced in this control, and the local nontrivial permutation/PSD obstruction applies. No log-girth claim for this finite base (it only needs the precise projected conditions).

The companion deterministic V8 independently relabels all three row classes and all material IDs, verifies physical native cubic/proper/connectivity, constructs actual endpoint sets, exhausts only this tiny set of row choices (3^7), and sets up the two actual matching families. It checks positive Z2 via mismatch histogram and signed mixed coefficient via mismatch signed histogram, then independently computes the coefficient of det(sum z_i K_i) by exact rational determinant polarization on the 128 L subsets. Returned actual rainbow target is checked in all N21 rows. Results:

  R PM=24, U PM=24, rainbow pairs=3.
  mismatch histogram h=0..7: [3,0,21,105,126,147,126,48].
  signed pair histogram in this specific control happens identical
  (all determinant pair signs align; not a general theorem).
  lambda=1/4: positive Z2=13563/2048, signed coefficient same.
  lambda=1/16: positive Z2=52172721/16777216, signed coefficient same.
  max L−R common-neighbor count1; all7 U-based R intersections sizes1.
  actual exact target D0.

Thus even with no determinant sign cancellation in a strict actual connected control, common PSD alignment fails. The analytic support obstruction applies all larger actual high-girth colored sources satisfying above conditions (including independently verified rank-safe/typed color-preserving high-girth YES carriers); no new lifted finite stock sampled. The coefficient arithmetic is exact, not an attempt to estimate the expected permanents by the rare-weight Monte Carlo.

## 6. Scope

The soft pair-of-projections agreement partition has an exact positive expectation representation and exact source-gap relation. A uniformly coarse log approximation would be a new possible global route. Ordinary permanent FPRAS on each sample does not approximate the expectation without a variance/sampling theorem; the elementary rare-law estimator fails. The mixed determinant signed coefficient is related but sign issue real, and a common PSD gauge / constant-factor local same-support PSD surrogate is impossible on the natural high-girth colored family. Further positive enlarged PSD representations or nonlocal weighted mixed matching computations remain open, not ruled out; this note supplies a precise obstacle rather than a universal impossibility. Neither NP subset BPTIME(n^{O(log n)}) nor NP subset BPP is established.
