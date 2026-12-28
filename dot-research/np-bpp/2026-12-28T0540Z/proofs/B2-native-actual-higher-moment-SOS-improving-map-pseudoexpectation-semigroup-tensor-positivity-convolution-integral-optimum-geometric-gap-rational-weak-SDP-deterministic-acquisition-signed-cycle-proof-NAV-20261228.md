# Actual finite-cost SOS-certified map acquisition by pseudoexpectation convolution, exact rank integrality and rational weak-SDP rounding

NAV, 2026-12-28. Abstract finite mathematics, grounded in the already audited actual metric source energy and exact legal canonical physical backfill. No new raw inventory, source oracle, universal low degree, or general NP inclusion. This extends the earlier anchored and commuting/J-trivial LP map-bank notes and actual global ANOVA symmetry note. Global improving-map persistency relative to a relaxation is standard (Shekhovtsov, arXiv:1505.00571); we make no historical novelty claim for that framework or for PSD pseudoexpectations. The new self-contained argument here is the higher-degree truncated map-pseudoexpectation convolution, its exact deterministic optimum for commuting idempotent local monoids, and a rational weak-SDP route which certifies pointwise safe integral maps without needing exact semidefinite optimization at a degenerate boundary. A strict actual degree-three metric-source control separates level two from the true local-marginal LP even for fixed canonical zero anchors. The latter is only a method separation, not a hardness result.

## 1. True finite polynomial spaces and the measured semigroup

Let V be the actual finite variable inventory, with nonempty explicit finite domains D_v. The actual energy is F(x)=sum_e f_e(x_e), where an owner e has a genuine scope of distinct variables, an explicitly given rational table, and arity at most a. Repeated actual factors are allowed and are counted separately; any repeated coordinate of one factor is first restricted to consistent tuples. Signed adjusted costs are allowed. Write n=|V|, q=max_v |D_v|, and D for a positive integer common denominator of all table entries (the product of their input denominators suffices; its bit length is bounded by total input length). Every true F(x) belongs to (1/D)Z. Put B=1+sum_e (max f_e-min f_e)>0.

For each coordinate choose a finite explicit transformation monoid M_v on D_v, containing identity, every element idempotent, every two elements commuting. It is easy to supply these **local** candidate monoids without a safe map oracle: for example each coordinate has {id, constant to a fixed canonical label}; or use independently specified constant retractions on disjoint within-coordinate fibers. Verify closure, idempotence and pairwise commutation on the actual finite maps. They need not individually be improving, need not preserve any relation, and need not have any nontrivial globally safe choice. Let u=max_v |M_v|, P=sum_v |M_v| and Smax=sum_v |D_v|. The whole tuple m=(m_v)_v acts coordinatewise on a true word; we never give the algorithm a bank of globally safe map tuples.

For any finite product of domains use its real algebra of functions, with one-hot coordinate indicators. A_{<=d} is the space spanned by products of indicators on at most d distinct coordinates. Work in this actual quotient algebra: same-coordinate inconsistent products are zero, indicators are idempotent, and sum per coordinate is one. An explicit linearly independent basis is the constant plus monomials on distinct coordinates using only the nondefault labels of that coordinate. Independence follows by tensor product of each coordinate basis {1, indicators of nondefault labels}; the full tensor basis is independent, and the degree restriction takes a subset. Product reduction is exact. All polynomials below denote functions on the full finite product; equality in this space is actual pointwise equality, not a formal coefficient guess.

Fix an integer t>=max(1,a). Let Sigma_t denote the cone of sums of squares of real functions in A_{<=t} on the x-domain, in A_{<=2t}. Its members are pointwise nonnegative. A level-t pseudoexpectation Lambda on the full product of **map domains** M_v is a real linear functional on A_{<=2t}(M), normalized Lambda(1)=1 and satisfying Lambda(h^2)>=0 for every h in A_{<=t}(M). Equivalently its moment matrix in the stated independent degree-t basis is PSD. It need not be a probability distribution on complete map tuples. However every scope of size at most t has an actual marginal law: full assignment indicators on that scope have degree <=t, are their own squares, hence nonnegative expectations summing to 1; compatibility of marginals is exact. All moment coordinates in the independent degree-2t basis have magnitude <=1: split a monomial into two pieces of degree <=t, each 0/1 event with expectation between 0 and1, and use PSD Cauchy-Schwarz. Thus the normalized map-pseudoexpectation set is closed and bounded.

The operator T_Lambda on x-polynomials of degree <=2t is defined by

    (T_Lambda f)(x) = Lambda_m [ f(m(x)) ].

For each one-hot x indicator, its value after applying m_v is a sum of products of one actual x indicator and one actual map-choice indicator at coordinate v. Substituting a degree-d function accordingly gives a polynomial of degree <=d **separately** in x and m, even if the same variable repeats after expansion (the genuine function identities reduce it). Consequently this operator is well-defined on the quotient degree spaces, linear, preserves constants, and does not raise x degree.

We call Lambda degree-t improving if

    F - T_Lambda F belongs to Sigma_t.                                      (1)

A deterministic complete map tuple p gives a genuine pointwise map distribution and satisfies (1) simply when F-F∘p belongs to Sigma_t. This implies global energy nonincrease on every true x; it does not require ownerwise nonincrease and is not merely preservation of one optimum. The representation of (1) is a finite SDP: unknown map moments, PSD moment matrix, and a PSD Gram in x degree-t basis whose polynomial coefficient vector equals F-T_Lambda F. Coefficients are explicit rational table expansions. Its size is polynomial in the actual sizes of the two truncated bases and input bit length. For fixed t and bounded explicit q,u this is ordinary polynomial size; for growing t it is a measured n^{O(t)}(q+u)^{O(t)} construction, not an assumption that t is small.

## 2. Tensor positivity, true truncated convolution and exact integral optimality

Tensor product of two normalized pseudoexpectations on different finite products is positive on squares of functions of degree <=t in each bank separately: expand in the independent degree-t bases of the two banks, and its Gram matrix is their Kronecker product, which is PSD. This also proves normalization and consistency with actual function identities. We never ask either functional for a moment above degree 2t in its own bank.

**Operator SOS positivity.** If h(x) has degree <=t, then h(m(x)) has bidegree <=(t,t). Expand h(m(x))=sum_i b_i(x) h_i(m), with b_i from the x degree-t basis and h_i in map degree <=t. Then

    T_Lambda(h^2) = sum_ij b_i(x)b_j(x) Lambda(h_i h_j),

and the coefficient matrix is PSD by map moment positivity. Hence T_Lambda(Sigma_t) is contained in Sigma_t. This proof uses degree in each separate bank rather than total combined degree; no high-degree positivity is assumed for either bank separately.

**Convolution.** For two map pseudoexpectations Lambda_1,Lambda_2, independently take their tensor product and substitute the actual coordinatewise composition m_2∘m_1 into each map-choice indicator. For each v this is the sum of products of two actual map indicators whose composition is the given monoid element. A degree-d function of the composite maps then has degree <=d in each original map bank. Define

    Lambda_12(g)=(Lambda_1⊗Lambda_2)[g(m_2∘m_1)],   g in A_{<=2t}(M).

Its positivity for squares of degree <=t follows from the tensor PSD observation. It is a normalized level-t pseudoexpectation. On any scope of size <=t, its actual marginal is exactly the law of the product of independent locally drawn true map tuples from the two actual marginals (the indicator identity proves this without a global true joint law).

Operator composition is T_12=T_1 T_2, simply by applying the two independent functionals to the same bidegree polynomial. In particular, if Lambda_1,Lambda_2 satisfy (1), then

    F-T_12 F=(F-T_1F)+T_1(F-T_2F) belongs to Sigma_t.                         (2)

Thus the degree-t improving pseudoexpectations are closed under independent convolution. If instead F-T_iF+epsilon_i belongs to Sigma_t, the same argument gives F-T_12F+epsilon_1+epsilon_2 in Sigma_t. Iteration is mathematically legitimate for every integer k, even very large k; all composed pseudoexpectations remain truncated at the same t.

For an actual map m_v set r_v(m_v)=|D_v|-|im m_v|, and use the integer score r(m)=sum_v r_v(m_v). Extend linearly to pseudoexpectations by their nonnegative normalized unary map marginals nu_v. The identity map is improving and has score zero.

The cone Sigma_t is closed in its finite coefficient space. Indeed the genuine uniform independent law on the actual x product has positive definite Gram M_x on its independent degree-t basis (a nonzero basis combination is a nonzero function at some actual word). If f_j=b^T G_j b with G_j PSD and f_j coefficients converging, the uniform expectations tr(G_j M_x) are bounded. Thus tr G_j is bounded by the positive least eigenvalue of M_x, the G_j have a convergent subsequence, and the limit is a PSD Gram for the limit function. It follows that the feasible moment set of (1) is closed inside the compact normalized moment set. Its linear score attains a finite maximum S*.

For commuting idempotent transformations p,q on one actual domain, im(pq)=im p intersect im q. Inclusion in both follows from commutation; conversely each element of the intersection is fixed by both p,q, hence by pq. Moreover commuting idempotents with the same image are equal, because pq=q and qp=p. Therefore composition never decreases r, and for any distinct p,q at least one of r(pq)>r(p), r(pq)>r(q) holds.

If a maximizing Lambda has a non-point unary map marginal at some v, take two independent copies and convolve. At every coordinate r of their composite is at least the maximum of the two original scores. At that particular coordinate, the expected new score is **strictly larger** than the original expected score: a pair of distinct positive-probability maps has positive probability, and on that event r(pq) exceeds the average of their two scores. Other coordinates cannot lose score. This contradicts (2) and optimality. Hence every optimum has point unary marginals.

On each true owner scope size <=a<=t, the marginal law of such an optimum is concentrated on the tuple of its point unary maps (union of finitely many zero-probability exceptions). Thus its action on F is exactly the deterministic complete map p. In fact every moment agrees with that deterministic full word, by splitting monomials into events of degree <=t and using PSD Cauchy-Schwarz if an event includes a zero-marginal label; this stronger observation is not required. The optimum is attained by a deterministic degree-t SOS-certified p, so S* is a nonnegative integer. Since all deterministic degree-t certified maps are closed under composition, the maximum deletion map p has image contained coordinatewise in every other such map's image (otherwise p∘q would strictly increase its score). It is unique within these chosen commuting monoids by the equal-image fact. This greatest deletion assertion is only inside the actual selected monoids and the measured degree-t SOS certificate class; not for all globally safe transformations or all anchor choices.

The above exact optimum result is algebraic; exact SDP optimization on a degenerate boundary has not yet been asserted as a bit-polynomial operation. The next sections provide the stronger algorithmic consequence with explicit rational tolerances.

## 3. Weak SDP with exact rational witnesses and explicit interior bound

For epsilon>0 rational, replace (1) by

    F-T_Lambda F+epsilon belongs to Sigma_t.                                 (3)

All variables remain rational-coefficient linear equalities plus PSD constraints. We show that, in time polynomial in the explicit SDP dimensions, input bits and log(1/epsilon), one can find an exact rational feasible Lambda for (3) with score >=S*-1/4. We do not need the exact boundary optimizer.

The x uniform-law Gram M_x is positive definite as above, and the map uniform independent law U has a positive definite moment matrix M_U by the identical argument on its independent basis. Their entries are rational with polynomial bit length; a common denominator can be the product of all domain sizes, or all map-domain sizes respectively (a monomial evaluation cancels unused factors). For a positive definite d0-by-d0 rational matrix with common denominator Z and entries bounded by1, determinant >=Z^{-d0} and eigenvalues <=d0; hence least eigenvalue >=Z^{-d0} max(1,d0)^{-(d0-1)}. This is an explicit positive rational lower bound with bit length polynomial in dimensions and input length. Apply it to M_x and M_U; no eigenvalue estimation assumption is necessary.

There is also an explicit positive definite Gram G0 for the constant function1 in the independent degree-t x basis. For every subset S of variables of size <=t, sum the squares of all true full assignment indicators on S. This sum is1. Average these identities over all such S (include empty S). Each indicator is a vector in the independent basis, and the resulting Gram is the sum of their outer products divided by the number c_t of such subsets. These vectors include each independent basis monomial itself, so G0 >=I/c_t. All entries are exact rational and the list has size polynomial in the input explicit truncated dimensions (bounded q,t); it may equivalently be generated via the indicator basis expansion. For complexity with variable q,t, simply count these actual scope tables as part of the measured monomial/table dimensions.

For any pseudoexpectation whose true owner-scope marginals exist, every table of F-T_Lambda F is bounded in absolute value ownerwise by range(f_e). In particular P_U=F-T_U F has P_U+B in Sigma_t: add range(f_e) to each owner table and allocate the remaining scalar1. Each nonnegative adjusted owner table is a sum of its values times squares of the actual full assignment indicators of degree <=a<=t. This gives an explicit PSD Gram G_U for P_U+B.

Let Lambda* and G* be an exact optimum and some SOS Gram in (1). For small positive rational alpha, mix with the map uniform law:

    Lambda'=(1-alpha)Lambda*+alpha U,
    G'=(1-alpha)G*+alpha G_U+(epsilon-alpha B)G0.

Then G' represents exactly F-T_Lambda' F+epsilon. Choose alpha=min(1/2, epsilon/(2B), 1/[16(Smax+1)]). The moment matrix of Lambda' is >=alpha M_U, the Gram G' is >=(epsilon/2)G0, and its score is >=S*-1/16. Thus this point has an explicit PSD margin in both blocks. No rationality of Lambda* or G* is claimed or needed for the interior witness.

All feasible map moments are bounded by1. For any feasible Gram in (3), uniform x expectation gives tr(G M_x)<=B+epsilon, so tr G <=(B+epsilon)/lambda_min(M_x), and every matrix entry is bounded by this number in absolute value. These bounds have polynomial bit length, so an explicit outer box (with a factor two enlargement) contains all feasible points, while the mixed point is in its interior. Impose a score threshold r-1/4, for an integer r between 0 and Smax. When r<=S*, the mixed point has threshold margin >=3/16. In the affine solution space of the exact normalization, moment indexing and polynomial coefficient equalities, the stated PSD and score margins imply a relative Euclidean ball of radius at least 2^{-poly(input bits, explicit dimensions, log(1/epsilon))} inside the feasible set. One may take the minimum of the displayed matrix eigenvalue margins and score margin divided by twice the rational norm bound of the corresponding linear maps from the affine coordinates to the two matrices, objective and box coordinates. Such a bound is obtained from their matrix dimensions and largest coefficients. Eliminate the rational affine equalities by Gaussian elimination first; a rational particular point and rational basis have polynomial bit length by determinant bounds. Its coordinate inverse on the affine space also has polynomial bit-length norm bound. In dimension zero simply check its point. Hence the relative ball and outer-radius bounds have polynomial logarithms even when the feasible boundary of (1) was degenerate.

Use the standard rational ellipsoid feasibility method with exact separation. At a rational candidate, a non-PSD rational symmetric matrix has a rational negative quadratic direction, obtainable by symmetric elimination (including a 2-by-2 pivot if a diagonal zero has nonzero off-diagonal); the associated quadratic linear functional separates the PSD cone. Score and box tests are linear; coefficient equations have already been eliminated. All operations can use ordinary polynomial-bit rational ellipsoid arithmetic/separation; the explicit inner/outer radius bounds guarantee a polynomial iteration cap that must locate an exact rational feasible point whenever r<=S*. If no point is located at a larger r, simply record failure for that threshold, not exact infeasibility. Sweep the Smax+1 integer thresholds; Smax is bounded by total explicit domain size. Keep any exact rational feasible point for the largest threshold found. The threshold S* is guaranteed, so its score is >=S*-1/4. Exact PSD and coefficient equality of every retained point are verified. This is a weak (slack) optimization with a genuine rational certificate, not an appeal to exact arbitrary SDP decision. The construction remains polynomial in log(1/epsilon), even for exponentially small epsilon whose bit length is polynomial.

## 4. Deterministic finite-semigroup rounding without exact SDP decision

The goal now is a deterministic complete **globally safe** map, with score at least S*, using the rational point from section 3. Its rounded map may or may not itself have a degree-t exact SOS certificate; we certify actual pointwise nonincrease separately. This distinction is important.

Let gamma=1/[16 D (B+1)(a+1)], and let theta0=1/[16(n+1)(q+1)(u+1)]. Choose an integer H>=1 with 2^{-H}<=gamma/(4u), using exact rational comparisons. Choose integer R>=4u(H+1)/gamma+2, and define thresholds theta_j=theta0 R^{-j}, j=0,...,P+1. There are P+1 disjoint half-open bands [theta_{j+1},theta_j), j=0,...,P, but only P scalar unary probabilities in total. Some band contains no unary probability (choose the first by a fixed order), including exact rational tie handling. Define high maps at each coordinate by nu_v(m)>=theta_j and low maps by nu_v(m)<theta_{j+1}. The empty band guarantees there is no middle case. There is at least one high map in every variable, since otherwise its at most u probabilities would sum to less than u theta0<1. The deterministic chosen p_v is the product of all high maps in M_v; commutation makes order irrelevant. It is a true monoid element and idempotent.

For a hypothetical k=ceil(H/theta_j) independent repeated draws from the same unary marginal at v, the resulting composite equals p_v whenever every high map has appeared and no low map has appeared. By a union bound, the probability of exception is at most

    u (1-theta_j)^k + k u theta_{j+1}
      <= u exp(-H) + u(H+1)/R <= gamma/2.                                   (4)

This follows from k<=H/theta_j+1, theta_j<=1 and e^{-H}<=2^{-H}. We do **not** sample k draws or enumerate products of all map tuples. The deterministic high-map product is computable directly with at most u compositions per coordinate. The repeated convolution is proof-only.

Before running the weak SDP, choose K=ceil(H/theta_{P+1})+1 and epsilon=min(1,1/(16 D K)). These choices do not depend on the unknown gap index. They have polynomial bit length in the explicit instance dimensions and rational table bits: log K=O(log(H+1)+log(1/theta0)+(P+1)log R). Thus k<K and k epsilon<=1/(16D).

By section 2, the k-fold mathematical convolution of the weakly improving rational Lambda satisfies F-T^kF+k epsilon in Sigma_t. On every true word x,

    (T^k F)(x) <= F(x)+k epsilon.                                            (5)

For each actual owner e its map-scope marginal under repeated convolution is the law of k independent tuples drawn from its genuine <=t-coordinate marginal. The coordinate products have the unary laws used in (4), regardless of internal correlations. A union bound over its actual scope implies that the probability this product tuple differs from p_e is <=|e| gamma/2. Therefore

    |f_e(p_e(x_e))-(T^k f_e)(x)| <= range(f_e) |e| gamma/2.

Sum this actual owner bound, including each factor once. Using (5),

    F(p(x))-F(x) <= k epsilon + a B gamma/2 < 1/D.                          (6)

Both F(p(x)) and F(x) are integer multiples of 1/D on every actual complete assignment. Consequently F(p(x))<=F(x) for **every** actual complete assignment, exactly. The output is not just approximately improving. Its proof is the rational weak SDP witness, the true finite-map product and gap index, and the above rational upper bound. No exact higher-degree SOS certificate for the rounded map needs to be claimed and no exponential numerical precision is stored as unary data.

Score is also retained. Since p_v is the product of all high maps, r_v(p_v)>=r_v(m) for each high m. All low map mass at v is <u theta0. The total lost score compared with the weak-SDP expectation is at most n q u theta0<1/16. Thus

    r(p) >= r(Lambda)-1/16 >= S*-5/16.

Since r(p) and S* are integers, r(p)>=S*. This is a deterministic polynomial-bit construction of an actual safe retraction at least as compressive in total rank score as the greatest exactly degree-t certified retraction within the chosen local commuting idempotent monoids. It can be even more compressive because the rounding certificate uses a rational value gap on the true domain. Do not claim its coordinatewise image is the greatest among all globally safe or even among all SOS-certified maps unless exact SOS membership is separately established. The algebraic optimum of sections 1–2 has that stronger coordinatewise statement inside its SOS class.

For actually optimizing F, restrict all coordinate domains to im p_v. Every original true word maps to this Cartesian product with no cost increase, so its minimum is exactly the original minimum; conversely the product is a subset of the original true domain. The original owners/costs remain evaluated exactly. One can recompute local monoids/SDP on these images and repeat optional verified reductions, but there is no theorem that a nontrivial map exists at small t, nor that the final product or subsequent objective is easy.

## 5. Strict connected degree-three actual metric source control

Take any n>=3 Boolean variables x_1,...,x_n. Along a path put actual equality owners (x_i=x_{i+1}), i=1,...,n-1, and one closing actual inequality owner (x_n != x_1). For each variable add a full unary relation owner, cost zero. Every variable is in exactly three actual owners, all scopes proper and the incidence graph connected. For the two-label one-hot or bit metric source of the canonical energy note, the unit categorical Hamming distance to equality or inequality is exactly0 on its true allowed pairs and1 on its forbidden pairs; full unary has cost0. Thus with d(i,j)=1[x_i!=x_j]=x_i+x_j-2x_ix_j,

    F(x)=sum_{i=1}^{n-1} d(i,i+1)+1-d(1,n).

All-zero has value1, but no word has cost0, since the equalities propagate full equality and violate the closing inequality. So the true optimum is1. In the original local-marginal LP, value0 is feasible with every unary distributed 1/2, coupled equally along each path edge and oppositely on the closing edge. At value0 every owner marginal is supported on its actual allowed set, so the unary probability propagates unchanged along the equalities and complemented across the closing edge, forcing every unary to be exactly1/2. No integral unary anchor exists at any LP optimum.

Supply the local candidate monoids M_i={id,const0} (same canonical fixed zero at every coordinate, no target word or special source solution bank). For any nonempty proper set of coordinates pinned to zero, there is a cycle edge across the set and its complement. Applying that deterministic map to the displayed optimal LP marginals produces positive expected cost (exactly 1/2 on that boundary owner regardless of equality/inequality), as all true costs nonnegative. Pinning all variables instead gives the closing inequality cost1. Thus **no nonidentity member of this whole map-product monoid is weakly BLP-improving**, regardless of anchor selection on the original LP. This is not merely ownerwise failure.

At t=2, the constant-zero complete map p is SOS-certified:

    F-F∘p=F-1
       =sum_{i=2}^{n-1} [d(1,i)+d(i,i+1)-d(1,i+1)]
       =2 sum_{i=2}^{n-1} I_i^2,

where I_i=1[x_1=x_{i+1}!=x_i]. The first equality is the actual telescoping identity. The Boolean indicator has degree at most2 because

    I_i=x_1 x_{i+1}(1-x_i)+(1-x_1)(1-x_{i+1})x_i
       =x_1 x_{i+1}+x_i-x_1x_i-x_{i+1}x_i.

The cubic terms cancel, and I_i^2=I_i in the actual Boolean algebra. The triangle slack is exactly2I_i by its eight true assignments. Hence this is a genuine degree-4 SOS proof (moment level2), not a relaxation promise. The exact maximizing score S* is n, and the rational weak-SDP rounding above must obtain deletion score at least n, so actually produces the unique all-zero retraction within these monoids. It succeeds even though the entire original local-marginal LP optimum face has no integral unary labels and all its candidate maps were excluded.

A connected growing fixed-gap source version takes k copies of a fixed n>=3 cycle, and for each adjacent pair of cycles replaces one full unary owner on each of two distinct endpoint variables by a single full binary relation owner on those two variables. Use two distinct endpoints per interior cycle. These owners cost zero; every actual variable still has degree3, connectivity holds, and there are nk variables and 2nk-(k-1) actual owners. All constraints within each cycle are unchanged, true optimum exactly k, ratio at least 1/(2n) per owner. The local LP zero law still uses each unary at1/2 and any compatible product on the new full edges. Any nonempty nonidentity map pins a nonempty subset in at least one cycle and raises that cycle's LP cost as above. The degree-2 SOS certificates add over the actual cycle owners; the complete constant-zero map is certified. The previous proved finite-template canonical physical energy theorem applies to these explicit degree-three source tables, and the all-word gap compiler/lift transfer is separately scoped to its audited construction; no new raw lift is generated here. The conclusion is an actual conditional hierarchy/map-acquisition separation on this family, not a claim that arbitrary positive cubic instances have low-degree certificates or that their physical legal minima equal their canonical source energies.

## 6. Scope and next directions

The SDP uses no globally improving-map bank and no target. It chooses map pseudoexpectations on supplied verified local commuting idempotent finite monoids. The exact integrality mechanism is the strict score increase under convolution, not a general claim that higher moment matrices are integral. Quantitative extraction is a deterministic proof of true map safety from weak rational SOS and discrete rational cost values, not a generic polynomial algorithm for exact SDP feasibility. For noncommuting or arbitrary monoids the commutation/image-intersection strict score argument and concentration on the product of high maps can fail; we make no such integrality claim. Higher moment order t, number of explicit maps, and eventual image sizes are all measured. It is possible all chosen monoids admit only identity in the certificate class. General NP/QP/BPP inclusion remains open.

This opens a concrete bridge from moment degree growth to nonlocal target-free mergeability: already a degree-2 sum-of-squares certificate can force global safe deletion while every unary optimum of the BLP is fractional and every candidate BLP-improving map is identity. The algorithm acquires the map without knowing its global certificate, using exact actual owner costs, the finite local monoids and a measured moment degree. Combining with independent symmetry-gauge restrictions is optional; no symmetry is required for the proof.
