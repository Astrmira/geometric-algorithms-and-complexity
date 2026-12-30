# Native B2 matching score: approximate low-dimensional latent acquisition modulo the complete actual degree-three identity space by a verified nuclear SDP

NAV, with C3 actual parity/cost matching oracles and C7 score calibration/approximation foundations. 2026-12-29. Analytic conditional randomized near solver, a fixed deterministic proper-native positive and negative replay, no new raw/log-girth random stock, no general NP inclusion. Compared with the previous four-cross-anchor cubic theorem, no hidden anchor collections or exact low-dimensional latent representation are required here. A small **normalized nuclear budget on some exact polynomial representative** is a different measured comparator.

## 1. Literal score and determinant identity/resource queries

Use a supplied and verified native three-dual-color partition with C rows in each of three classes, N=3C materials. Every material is incident to one original row in each class. The first two classes form a colored bipartite graph; each material is one edge with its third-class row as color. Work on any actual allowed perfect-matching face defined by forbidden/forced materials, with actual feasibility checked by ordinary matching. We do not assume favorable face acquisition on general input. If the face contains a true exact covering word, it includes a rainbow perfect matching.

For a perfect matching M, x=1_M in the actual material coordinates, let Q=number of colors of odd selected multiplicity, q=Q/C. The literal multilinear polynomial is

   Q(x)=sum_color (1-product_{its actual edges e}(1-2x_e))/2.

Original color degree is at most three, so the polynomial has degree at most three. A true perfect matching has C selected edges; Q in [0,C], and Q=C iff every color appears exactly once. Taking one actual edge from every odd color is a genuine physical packing of size Q with legal original residual D=N-3Q. We check the actual original material count, disjointness and row syndrome before accepting any near word. This argument gives an upper witness; it does not identify the arbitrary legal minimum where no matching face is known.

We use two earlier matching oracles; details retained to specify precision:

1. For a rational degree-at-most-three polynomial f(x), clear denominators. The actual witness polynomial

   W_f(X)=sum_{actual M} sign(M) f(1_M) product_{e in M} X_e

   vanishes identically iff f=0 on all actual matching words. Each monomial has a different actual material support, so cancellation between distinct matchings is impossible. Evaluate each term of f by forcing its indicator edges (zero if conflicting, otherwise signed product of their X values times the remaining determinant minor), respecting the same actual face. Thus W_f is evaluable in polynomial time in the rational coefficient bits and actual size. It has degree at most C in X. On a fresh independent grid of integer evaluation points of size J, a nonzero W_f is detected except with probability <=C/J. Exact integer determinant evaluation has polynomial bit length by fraction-free elimination. A nonzero evaluation proves a violating actual matching exists; successively restrict actual edge inclusion/exclusion with the same evaluation, maintaining one nonzero subpolynomial, to recover and verify a literal violating word. Repeated zero evaluations have the stated one-sided probability, not deterministic certainty. A finite adaptive query sequence uses independent fresh grids and a known polynomial or parameterized cap for the error union bound.

2. For any integer affine cost h(1_M)=h0+sum_e h_e x_e and modulus p, use the determinant over the finite ring GF(l)[t]/(t^p-1), for a prime l chosen larger than the required independent-variable evaluation grid. Put X_e t^(h_e mod p) on the appropriate matrix entry; shift by h0. Use division-free determinant arithmetic (e.g. the usual division-free characteristic-polynomial determinant recursion); the ring need not be a field. A coefficient at one residue is a polynomial in X with distinct actual matching monomials of coefficients +1 or -1, so over every field it is identically nonzero iff the residue is attained. Independent evaluations and coefficient-preserving self-reduction give an actual verified witness with one-sided false negatives, at polynomial cost in p,N,log l and the integer weight bit lengths. Negative costs are reduced modulo p. No polynomial dependence on the numerical magnitudes of signed h_e is required. If a known finite explicit integer set S contains all attainable costs, a prime separating its elements makes residue witnesses exact cost witnesses.

For completeness a separating prime of polynomial size in |S| and label bit length can be found deterministically. Let L bound the sum of bit lengths of distinct nonzero pairwise differences. Their product has at most L bits. For b>=2, the central binomial coefficient is at least 4^b/(2b+1), and each prime exponent in it is <=floor(log_p(2b)) by the factorial valuation formula. Hence the base-2 logarithm of the product of all primes up to 2b is at least (2b-log2(2b+1))/log2(2b). Choose 2b polynomially larger than (L+1)^2 so this exceeds L. Some prime in the interval does not divide the difference product. A sieve and direct residue checks find it in polynomial time in that explicit list size/length. Empty/singleton S needs no separation. This is not a generic small support theorem.

## 2. Complete actual degree-three representative space, without anchor choices

Take any mechanically found actual reference matching x0. Let m be the number of actual material coordinates used by the chart (one may keep all N coordinates, including fixed/forbidden constants). Choose a dyadic integer R with sqrt(2C)<=R<2 sqrt(2C), by exact comparisons. Set

   u=(x-x0)/R.

Every actual perfect matching has C selected materials, so ||x-x0||_2<=sqrt(2C) and ||u||_2<=1. This fixed physical normalization is essential for both approximation and the later lower bound. It is not a hidden latent norm. Using a larger dimension than the real matching difference span is allowed and causes no loss of correctness.

Consider all rational polynomials in u of the form

   F(u)=q0+ell(u)+B(u,u)+T(u,u,u),
   q0=q(x0),

where ell is linear, B symmetric bilinear and T symmetric trilinear. Parameters are O(m^3) rational coefficients; repeated symmetric tensor entries are represented once in the unknown list and restored with correct multiplicity in evaluation. This representation is complete for every real degree<=3 polynomial (with q0 fixed by u=0). The literal known polynomial q(x0+R u) is one member that agrees with q on all actual matchings. The goal is to acquire the **whole affine space of exact representatives on actual matching words**, not merely to approximate its values on a set of sampled words.

For an actual word evaluate its entire degree<=3 monomial feature row (or equivalent symmetric-entry feature row) at u. Keep a rational row bank, initially containing the reference. At each stage take an exact basis of the nullspace of the homogeneous feature bank. Each basis element is a known degree<=3 polynomial in u vanishing on the current bank. Substitute u=(x-x0)/R, apply the actual determinant identity oracle in Section 1, and if a violation is found add that actual feature row. Its evaluation on the nullspace vector is nonzero, so rank strictly increases. Recompute; when every current nullspace basis element has been tested without violation, accept the bank with the controlled one-sided error. There are O(m^3) rank increments and at most O(m^6) identity tests, all feature rows literal and exact rational. With the global probability bound, on the correct oracle event the bank spans all actual degree-three feature rows. Reference fixes the constant; every exact representative is exactly a coefficient solution of the current affine bank equations F(u)=q on stored actual witnesses. (If keeping q0 fixed from the start, one can omit the constant feature in the unknown list.)

In particular a hidden exact representative always satisfies all acquired equations even if the bank were incomplete. An actual returned representative will additionally receive a fresh global determinant identity test. No fit merely on the finite query bank is assumed globally true. Determinant false negatives cannot turn an invalid physical output into an accepted one because the actual final word is directly verified. This is a polynomial identity-space learner with one-sided probability, not an enumeration of the perfect-matching spectrum.

Rational coefficients of all acquired equations have polynomial bit length: u entries are 0 or ±1/R, q has denominator C, so denominators bounded by C R^3; feature rank computations and affine parametrizations obey determinant/Hadamard bit bounds. We can remove fixed affine dimensions by Gaussian elimination. The construction does not need a known target, small cycle rank, product decomposition, or favorable anchor orientations.

## 3. A representation-invariant measured nuclear comparator, and exact rational SDP acquisition

For each representative define the symmetric cubic flattening T_(1) of size m by m^2 by (T_(1))_{i,(j,k)}=T_{ijk}, retaining all ordered pairs; define the concatenated matrix

   M=[ B | T_(1) ]  (m by m+m^2).

The measured comparator is the existence of **some real exact representative** whose nuclear norm ||M||_* (sum of singular values for the specified physical normalized coordinates) is at most K. There is always a literal representative, but no general small K. Unlike an exact low-rank anchor hypothesis, one can change any cubic or quadratic coefficient modulo actual matching-word identities and a small nuclear tail can be sufficient. The linear ell is deliberately unpenalized; its norm may be enormous, but we will handle its actual value separately. Restrict to K>=1 harmlessly.

Use the standard nuclear variational SDP, here justified directly:

   minimize (tr U + tr V)/2
   subject to W=[[U,M],[M^T,V]] PSD,
              (B,T,ell) satisfy the acquired exact affine equations,
              B,T symmetric.

If M=U_s Sigma V_s^T is an SVD, the positive semidefinite Gram block formed by stacking U_s Sigma^(1/2), V_s Sigma^(1/2) realizes cost ||M||_*. Conversely any PSD block has a real Gram factor stack A,D with M=A D^T, U=A A^T,V=D D^T. The nuclear norm dual inequality (or SVD Cauchy-Schwarz) gives ||A D^T||_*<=||A||_F||D||_F<=(tr U+tr V)/2. Thus every exact feasible PSD certificate bounds the claimed nuclear norm. We need not output a numerical SVD or a real optimal SDP. A rational feasible block with measured trace is enough.

We give the weak-feasibility/precision details to avoid assuming exact SDP solvability. First eliminate ell from the exact affine witness equations: solving the linear columns corresponding to ell imposes rational affine equations on the symmetric entries B,T; on their solution space choose one canonical affine ell by setting free ell coordinates zero in row echelon form. Reference q0 is fixed. This keeps every feasible M allowed, and a valid representative on the actual span can always use that canonical ell. The affine recovery map has polynomial-bit coefficients. The explicit literal representative q(x0+R u) yields an exact rational M0; its symmetric coefficient entries and entrywise l1 norm are polynomially bounded in N, since Q has at most O(N) bounded-degree terms and R=O(sqrt N). Its associated canonical ell need not be small, but it is obtained exactly and does not enter the PSD block. Let a0=1+sum_{ij}|(M0)_{ij}| and

   W0=[[a0 I, M0],[M0^T,a0 I]] >= I,
   K0=max(1,tr(W0)/2).

W0 is a rational strict interior witness, with K0 polynomially bounded in N. The PSD inequality follows ||M0||op<=a0-1. U,V have no other constraints. This eliminates a possible relative-interior obstruction from exact frozen equations. It is valid under the acquired equations even when they were incomplete. One may simply use an explicit K input bound, or try dyadic budgets K_trial>=1 up to K0.

For a rational accuracy slack 0<delta<=1, seek an exact rational feasible W with trace-cost <=K_trial+delta. If a real optimum at most K_trial exists, take its real block W* (or any real comparator block of at most this cost), and mix with W0 using lambda=delta/[8(K0+1)]. The mixed PSD block dominates lambda I and has trace-cost <=K_trial+delta/8. All affine equations are unchanged. Entries have magnitude <=2(K0+1), using PSD and its trace bound. Parametrize the exact affine equations of B,T by free entries, and use all independent U,V entries as free coordinates. This parametrization is rational, polynomial bit length, with each free coordinate a literal matrix entry; a box of radius 4(K0+2) contains the mixed point with margin. For changes in free coordinates of Euclidean length rho, the max entry change of W is at most rho times a rational upper row-sum bound A>=1 on the parametrization. For h its matrix dimension, the operator and trace-half changes are <=h A rho. Thus a rational radius

   rho <= min(1, lambda/(4hA), delta/(8hA))

has polynomial bit length and gives a full relative feasible ball in the free-coordinate chart for the search with trace<=K_trial+delta and PSD. If the chart has dimension zero, direct rational checking suffices.

Use the ordinary rational ellipsoid feasibility theorem on this explicitly bounded chart, with the stated inner radius as the promise for termination. A rational query violating linear box/trace constraints has a linear separator. If its rational symmetric W is not PSD, exact congruence elimination (including 2-by-2 pivots or the elementary zero-diagonal nonzero-off-diagonal test) finds a rational vector v with v^T W v<0. The affine inequality v^T W' v>=0 is a valid rational linear separator. The centered rational ellipsoid implementation uses polynomial time in the chart dimension, separator bit sizes and log(outer radius/rho); rational exact congruence/elimination has polynomial bit sizes for these polynomial-bit queries. A returned point is checked by exact affine equations, rational LDL/inertia PSD test and trace arithmetic. There is no claim that an exact optimum is found, nor that failure with a budget lacking a promised interior proves infeasibility. Under comparator <=K_trial the above interior argument guarantees a feasible rational point in polynomial time. With dyadic budget trials and fixed delta (say 1/2), the first found exact block has measured trace at most 2(K+1)+delta for any existing K>=1; an explicit fallback W0 can be checked at K0. Conditional runtime bounds can depend on that returned trace. No use of arbitrary feasible real points without a rational certificate is needed.

Once a rational M and canonical ell have been recovered, apply the actual full degree-three determinant identity test for F(u)-q(x0+R u) on all matching words. An actual violation rejects the candidate or enlarges the actual witness bank; it does not certify NO. Under correct learning and a true comparator, this identity is exact. For the remainder denote by K>=1 any rational upper bound on the **verified block trace-cost** of the accepted candidate, not the numerical SDP optimum. In particular ||M||_*<=K, ||M||_op<=K and ||M||_F<=K. This is a mechanically acquired measured certificate under the comparator, not a general claim of small K.

## 4. Exact rational projector from nuclear budget, with operator (not coordinatewise) tail guarantee

Given the accepted rational M, let G=M M^T, rational PSD with spectrum in [0,K^2]. Fix rational 0<tau<=1. We construct an exact rational orthogonal projector P of rank s<=K/tau with

   ||(I-P) M||op <= 3 tau.

This allows a small tail, unlike exact latent rank. The following is one concrete rational procedure, so spectral comparisons are not merely floating-point heuristics.

Choose m+1 disjoint closed intervals inside [tau^2, 4 tau^2], each of length h=tau^2/[2(m+1)] (for example centers tau^2+(2j+1)h, j=0,...,m). At least one contains no eigenvalue including endpoints. Use exact rational inertia of G minus each endpoint times identity; matching negative counts and no zero eigenvalues is the exact test. Let a be that center. Distance from a to spectrum is >=h/2. Let P0 be the unknown orthogonal projector onto eigenvalues >a. Every such eigenvalue has singular value >tau, hence s=rank P0 <=K/tau by the nuclear bound. The tail ||(I-P0)M||op<=sqrt(a)<=2tau. The inertia counts reveal s exactly.

For rational approximation, set S=K^2+4tau^2+1, Y0=(G-aI)/S. The eigenvalues of Y0 lie in [-1,1] and have absolute value >=gamma=h/(2S). Iterate the polynomial matrix map Y->Y(3I-Y^2)/2. It preserves the eigenvectors, the eigenvalue sign and magnitude interval. For magnitude <=1/2 each iteration increases magnitude by a factor at least 11/8. Once magnitude >=1/2, the error e=1-|y| obeys e'=(3/2)e^2-(1/2)e^3 <=(3/2)e^2. Thus O(log(1/gamma)+log log(1/eta)) iterations suffice to obtain rational \hat P=(I+Y)/2 with ||\hat P-P0||op<=eta for any rational eta in (0,1/4]. Use an explicit integer loop bound obtained from these two scalar inequalities. Bit complexity is polynomial in m, coefficient bits, K,1/tau and log(1/eta): entries are rational common-denominator matrix polynomials of degree 3^iteration, which is polynomial in 1/gamma and log(1/eta), and exact arithmetic bit growth is bounded by their degree and input bits. K0 above is polynomial in N, so this is polynomial in N and 1/tau. No approximate eigenvector assumption.

If s=0 take P=0. Otherwise greedily choose s columns of \hat P by exact squared residual norm against the already selected column span, always selecting a maximal residual. With current span dimension j<s, the Frobenius norm of (I-P_j)P0 is at least sqrt(s-j)>=1: trace(P0 P_j)<=j. Therefore some column has Euclidean residual >=1/sqrt(m). Each corresponding \hat P column differs by <=eta; choose eta<=1/(4m). The selected residual is >=1/(2 sqrt m), so all s columns are independent. If A is their matrix, ||A||op<=2 and the product of its singular values equals the product of Gram-Schmidt residuals, >=(2 sqrt m)^(-s). Hence sigma_min(A)>=(2 sqrt m)^(-s)/2^(s-1)>=(4m)^(-m). In exact rational arithmetic P=A(A^T A)^(-1)A^T. Because (I-P0) A has operator norm <=eta,

   ||(I-P0) P||op <= eta (4m)^m.

For equal ranks, the opposite missed-span Frobenius norm is the same: both squared equal s-tr(P0 P). Consequently ||(I-P)P0||op <=sqrt(m) eta (4m)^m. Choose rational eta also <=tau/[4m(K+1)(4m)^m]. This has polynomial bit length. Then

  ||(I-P)M||op <= ||(I-P0)M||op + ||(I-P)P0||op ||M||op
                 <=2tau + tau/4 <3tau.

This supplies exactly the required operator bound, not an inference from individually small coordinate residuals. One can independently verify the claimed tail by exact PSD of 9tau^2 I - (I-P)G(I-P), and verify symmetry/idempotence and rank. All projectors are rational. Rank bound uses nuclear singular values, not the weaker Frobenius square budget.

Take an exact rational orthogonal basis b_1,...,b_s of range(P) by rational Gram-Schmidt, scale each by dyadic factors so 1/2<=||b_j||_2<=1 using exact squared comparisons, and define z_j(u)=b_j^T u. Then ||z||_2<=||u||_2<=1 and decoder

   J(z)=sum_j b_j z_j / ||b_j||^2

has operator norm <=2, with J(z(u))=P u. Scaling and Gram-Schmidt applied to polynomial-bit rational matrix A have polynomial output bits by rational determinant bounds; no component count multiplying a norm error is assumed.

## 5. Uniform actual score error and low-dimensional rounded integer cost optimization

Do not project the linear term ell. Define the approximate score on all actual words:

   F_P(u) = q0+ell(u)+B(Pu,Pu)+T(Pu,Pu,Pu).

Symmetry of B,T and the first-mode residual bound imply uniform error. Indeed expand B(u,u)-B(Pu,Pu) into two terms with one (I-P)u; each has magnitude <=3tau because other factors have norms <=1. For cubic similarly telescope in three slots, each term can move the residual into first mode by actual tensor symmetry and is at most 3tau. Thus

   |q(u)-F_P(u)|<=15 tau

on every actual matching word, conditional on its verified full score identity. All bounds are normalized by C. In particular this is not an additive approximation at a convex-average point only.

The exact actual value ell(u) is bounded, independent of potentially huge coefficient norm:

   |ell(u)| <= |q(u)-q0| + |B(u,u)| + |T(u,u,u)| <= 1+2K.

The second inequality follows ||B||op,||T_(1)||op<=K and ||u||<=1; the actual q is in [0,1]. This is why the unpenalized linear readout does not introduce a new measured sensitivity assumption. Keep it as a separate scalar affine resource, rather than enlarging the projected span with a potentially ill-conditioned vector.

Fix 0<epsilon<=1. Let tau=epsilon/512. Round each actual affine coefficient (including constant) of each z_j to the nearest multiple of

   a = epsilon / [256(K+1)(C+1) ceil sqrt(max(1,s))],

and each actual affine coefficient of ell(u) to the nearest multiple of

   a_lin = epsilon/[128(C+1)].

Use exact rational nearest rounding with a specified tie convention. Every actual word has exactly C selected material indicators, so the rounded vector \tilde z has error norm <=epsilon/[512(K+1)] and the rounded scalar \tilde l has error <=epsilon/256. Decode J(\tilde z); its error from Pu is <=epsilon/[256(K+1)], and both vectors lie in radius 2. On that ball the Lipschitz bound for B(v,v)+T(v,v,v) is <=16K: the difference telescopes into two bilinear factors of norm <=2 and three cubic terms with two other norms <=2, each controlled by the flattening operator norm. Therefore the normalized score estimate

   \widehat q(u)=q0+\tilde l+B(J(\tilde z),J(\tilde z))
                         +T(J(\tilde z),J(\tilde z),J(\tilde z))

differs from true q(u) by at most

   15 epsilon/512 + epsilon/256 + epsilon/16 < epsilon/8.

In particular any two actual matchings with the same rounded vector and scalar have true scores differing by <=epsilon/4. This conclusion uses the exact attained q bound for the linear resource; if the identity certificate is false beyond the tested probability, only the directly verified final word is trusted.

The rounded integer vector \tilde z/a belongs to the explicit Euclidean lattice ball of radius 2/a = O((K+1)(C+1)sqrt(max(1,s))/epsilon). The scalar integer \tilde l/a_lin belongs to the interval of radius (2+2K)/a_lin = O((K+1)(C+1)/epsilon). The ball contains (O((K+1)(C+1)/epsilon))^s points by the standard disjoint unit cube volume argument: for s>=1 the containing Euclidean ball increases radius by sqrt(s)/2 and volume of the unit s-ball is <=(2 pi e/s)^(s/2), canceling the sqrt(s). Prefix integer enumeration with squared norm bound costs at most s times this output bound (pad every prefix with zeros). If s=0 there is one empty vector. Enumerate also all scalar integer values in the stated range. Encode the product list injectively by a common radix larger than twice every coordinate magnitude, after constant shifts. The code is an actual affine integer cost of the full original selected material vector, with bit length polynomial in m, original coefficient bit lengths and logs of the enumerated ranges. Each actual vector/scalar bucket necessarily has a code in the list. A separating prime as in Section 1 and exact modular determinant coefficient queries recover one actual matching from every detected attained code. All witnesses must pass actual cost and score verification. With the controlled one-sided error, the best such representative has q>=max_actual q - epsilon/4, and in particular on a face containing an exact target gives a legal physical packing D<=epsilon N. No fake convex, tensor or projected word is accepted.

Total time is

   ( O(N(K+1)/epsilon) )^{O(1+K/epsilon)}
      poly(N, input coefficient bit lengths, log(1/error)),

including the exact representative-space learner, rational SDP feasibility, rational spectral approximation, list enumeration, prime and determinant cost queries. Here K is the acquired measured trace bound, s<=512 K/epsilon, and a dyadic search overhead polynomial in known K0. For fixed epsilon and constant comparator nuclear budget, this is a **conditional randomized polynomial-time** near solver on the supplied face with the stated target-cover property. For comparator K=O(log N) and fixed epsilon it is conditional randomized quasipolynomial. The numerical SDP weak precision and dyadic spectral filtering are polynomial at that scale. The only unconditional statement is what a verified output actually achieves; absent comparator/face promise, failure to acquire or find a near witness is UNKNOWN. For an original fixedgap promise with epsilon below its NO gap, a directly verified near witness is never a false YES; this gives the stated one-sided decision procedure *on the extra comparator class*, not all high-girth instances.

## 6. Strict growing proper-native positive control: exponentially many parity words, no four-anchor exact cubic comparator, constant representation budget

We give a simple fixed native carrier demonstrating why the representation SDP is not just the earlier four-anchor theorem. All roles in the description are construction names; the replay acquires actual phase components from relabeled allowed edges and computes literal Q. No new log-girth or random-stock claim.

### Three large cycles with repeated actual triple score

Choose integer E>=8. Three variables are two-mode bipartite simple cycles of d=E left and E right vertices each: edges (L_j,R_j) and (L_{j+1},R_j), modulo E. Each independently chooses first or second mode x_i∈{0,1}. Each of E occurrence positions gets a private four-color gadget on the three distinct cycles. Shared color c is on the mode0 edge of the first cycle and the mode1 edges of the second and third; their opposite edges have separate private colors p_1,p_2,p_3. Add one forced singleton edge of color p_1 per position. Hence all four colors contribute exactly

   4 - x_1-x_2-x_3 - (x_1 xor x_2 xor x_3)

to Q. Before completion C=4E rows in each class, 7E retained materials; every retained row degree<=3, no two retained triple materials share two rows (shared color across disjoint cycles, singleton private color across distinct endpoints). The retained physical incidence is connected through the shared colors and singleton private rows. Each class has 5E deficient slots. Complete without changing any retained material as before: join deficient slots positionwise into forbidden triples, then repair a repeated pair by swapping one coordinate with a forbidden donor such that all four prospective cross pairs are absent. At most36 donors are excluded by the four pair tests (each row has at most3 partners and each partner at most3 incidences); also exclude the chosen triple itself, and 5E>=40. Each swap strictly decreases duplicate pair multiplicity and preserves degree. All final rows are proper degree3, retained face unchanged.

### High-support linear-only parts, each with its own complete proper native module

A four-slot cycle has left/right rows 0,1,2,3 and four colors. Its retained mode0 edges (j,j,j); mode1 edges ((j+1) mod4,j,p_j) with p=[2,0,0,2]. Each mode is a genuine whole cycle matching; mode0 all four colors odd, mode1 all even, giving Q=4(1-y). Complete this module explicitly with the four forbidden triples

   (3,0,1), (0,1,3), (1,2,3), (2,3,1).

Together the 12 materials have all rows degree3 and share at most one row per pair (directly verify the listed triples). Retained incidence is connected: the underlying cycle connects both shores, and every color has at least its mode0 edge. There is no matching coupling to other modules along these forbidden edges.

Take one preceding triple gadget with E=m0>=8 and m0 independent four-slot modules. Disjoint union followed by swaps of a color coordinate between one unused forbidden edge of each pair of consecutive modules is proper and connects the full physical incidence. For a chain, each interior module needs two distinct unused forbidden edges, available here (>=4). New material cross pairs occur between its two adjacent modules and could not already exist except at this very swap; none are duplicated since endpoint classes remain in originally disjoint modules, and each pair of modules is joined only once. Retained triple sets are unchanged and connected within each module, so the full native graph is connected. The allowed matching family is exactly the original product because no newly joining edge is allowed. The actual final counts are C=4(E+m0)=8m0, N=24m0, retained 7E+8m0=15m0. Every material proper, actual row partition explicitly valid. The degree-three native raw instance is growing but not claimed high-girth, and its supplied face is part of the comparator.

There are 3+m0 independent two-mode cycle changes, with disjoint actual material supports; their real matching difference rank equals 3+m0. For every assignment, all actual parity profiles of the three large-variable modes are distinct (the private actual color parity shows each bit), and every four-slot module has two different profiles (all odd vs all even), with their retained color sets disjoint across modules. Hence true parity support is exactly 8*2^m0. Target all-zero modes is a true rainbow; easy YES, not a hardness instance.

The literal actual normalized q is

   q=1-(E/C)(sum_{i=1}^3 x_i + xor(x_1,x_2,x_3)) - (4/C)sum_j y_j.

The top cubic is nonzero and depends on all three large cycles. Under any reference matching, each reference-subtracted phase is represented affinely by the average of that mode's E actual alternative edges, namely alpha_i^T u with coefficient R/E on each literal alternative edge and norm R/sqrt(E)<=8. More formally x_i=b_i+sigma_i alpha_i^T u, b_i∈{0,1}, sigma_i=±1; phase reference choice changes signs and constants only. Each small module similarly gives its own affine average, but appears only in the linear term. Expanding XOR, the absolute quadratic coefficients among the three main variables are at most 3/4 and cubic coefficient at most1/2 (E/C=1/8). For an actual symmetric degree-three representation in u, bound the nuclear norm of B and T_(1) by their rank-one expansion. A symmetric bilinear term c alpha_i alpha_j contributes at most |c| ||alpha_i|| ||alpha_j|| to nuclear norm (two orientations each coefficient c/2). A cubic term c contributes at most |c| product of three norms (six orientations c/6). Thus

   ||[B|T_(1)]||_* <= ||B||_*+||T_(1)||_* <=3*(3/4)*8^2+(1/2)*8^3=400,

uniform in m0 and reference. A measured constant-budget comparator exists although actual parity support/difference rank grow exponentially/linearly. There is no requirement to know the type labels, or convexly optimize arbitrary state products.

The previous four-disjoint-collections exact cubic theorem cannot directly certify this product via its full-span/injective-T premise, regardless of attempted affine latent chart. Suppose it did. For any actual small linear-only component, all distinct-component cubic anchored interactions involving it vanish. Choose two of the other anchor collections (not its own) with full latent span; observed top values T(z_i,z_p,z_q)=0 for all their spanning states. Thus injective flattening forces z_i=0 for every such local state. Only three active components could supply any nonzero cubic coordinate. Four disjoint spanning collections in nonzero rank are impossible. Rank zero or a pure quadratic cannot fit the nonzero main triple. This is a strict comparator separation, not a solver lower bound. The present method needs no full-span anchor decomposition.

### Actual finite replay

Companion V8 script uses m0=8 and10. It checks full native proper degree and connectivity both before and after deterministic relabeling, receives only actual retained/forbidden edge IDs, finds reference matching and SCCs, checks every two-mode local group and forced singleton, computes actual Q and degree<=3 anchored interactions. With actual binary cycle modes the complete ambient degree-three feature span is certified by the ordinary actual witness words with up to three flipped groups: substitute all actual material indicators as affine functions of phase bits and Boolean-reduce; degree<=3, so the values on support<=3 determine all coefficients by inclusion-exclusion. This is a literal complete identity-bank certificate for these fixed product faces, not a general efficient identity enumeration. The independent actual word replay checks every realized PM score.

The script builds a rational rank-one Gram **PSD certificate** for [B|T_(1)]: each term c a b^T of the matrix, where a is an actual averaged mode readout and b another such readout or their Kronecker pair (placed in the correct block), contributes the positive rank-one block lambda (a; c b/lambda)(...)^T for positive rational lambda. It sums exact half traces; all quadratic and symmetric cubic permutations included. The resulting rational PSD feasibility cost is independently checkable, without claiming to run the huge generic ellipsoid on the fixed controls. Since the actual nonlinear terms involve just three modes, their rational readout span is an exact projection (zero tail); the scalar linear resource and rounded vector codes are acquired from actual coefficients, not hidden type IDs. The script enumerates only the actual attained codes as a finite arithmetic check, verifies all modular determinant coefficients using exact product of signed local matching polynomials, extracts each detected exact cost witness by coefficient self-reduction, and checks all original physical rows for best target. The generic theorem uses the enclosing lattice ball, not this finite attained-list shortcut.

  m0=8: N192,C64, retained120, local completion repairs44, joins8,
        actual mode rank11, PMs=parity=2048, Q0=36, complete feature bank232,
        3 nonzero pair and 1 nonzero triple interactions,
        rational PSD trace-cost 344/3 (12 rank-one terms), nonlinear rank3,
        R=16, actual rounded codes72, separating prime127, queried72,
        maximum normalized rounding error 1443521/2083749990400,
        recovered true Q64, D0.
  m0=10: N240,C80, retained150, repairs55, joins10,
         actual mode rank13, PMs=parity=8192, Q0=40, complete feature bank378,
         3 nonzero pair and 1 nonzero triple interactions,
         rational PSD trace-cost 6368/75, nonlinear rank3,
         R=16, actual rounded codes88, separating prime199, all88,
         max normalized rounding error 7477771571/30988727829504,
         recovered Q80, D0.

A single rank-one multiplier block or small exact SDP is not falsely asserted to certify general feasibility: these are explicit rational feasible certificates, and the generic randomized acquisition/ellipsoid proof is analytic.

## 7. Strict opposite growing proper-native boundary: every exact degree-three representative has large nuclear budget

Use m0 disjoint copies of the above triple-only module with fixed E0=8. Complete each, then connect them by the same forbidden coordinate-swap chain using two unused forbidden triples per interior module. Full inventory is proper connected cubic; supplied allowed face product of the m0 independent triple cubes. Here C=4E0 m0=32m0, N=96m0. Each cube has 8 actual matching words and 8 distinct color parity profiles; globally 8^m0 of each, with easy exact target. There are no shared retained colors between cubes and forbidden connections do not affect the face. This construction gives an obstruction to the normalized nuclear *method*, even if the polynomial representative is allowed to change by every true degree-three identity.

Take arbitrary actual reference x0 and any exact symmetric degree-three representative q0+ell+B+T as in Section 2; no assumed latent form. Each of the three actual cycle switches in a cube changes 2E0=16 physical edge bits, with signed normalized difference v_i=(M_i-M0)/R, norm sqrt(2E0)/R=4/R. Across all cycles these vectors have disjoint supports and hence their normalized unit vectors are mutually orthonormal. For the three switches in a single cube every subset is a true matching. The literal anchored triple score is magnitude 4E0/C (the XOR cubic coefficient; reference sign flips may change only sign). Regardless of arbitrary representative or repeated-coordinate Boolean identities, actual finite inclusion-exclusion forces

   |6 T(v_i,v_j,v_k)| = 4E0/C.

With corresponding unit vectors a_i,a_j,a_k this yields

   |T(a_i,a_j,a_k)| = (4E0/(6C))(R/sqrt(2E0))^3
                   >= (2/3) sqrt(C/E0) = (4/3) sqrt(m0),

using R>=sqrt(2C). That scale is intrinsic to the specified physical normalization, not an artifact of a particular recovered tensor. Even if R were chosen as the optimal uniform reference-difference radius, switching every main cycle simultaneously yields radius at least sqrt(6 E0 m0), still comparable to sqrt(C); the same asymptotic bound follows.

For each cube take one of its unit vectors as a row test vector and the Kronecker product of the other two as its column test vector in the cubic block of M=[B|T_(1)]. Distinct cubes have orthonormal row vectors and orthonormal column test vectors (the latter embedded in the tensor part with zero bilinear coordinates). Choose signs to make the inner products positive. The matrix Z=sum_cube sign_i a_i (a_j⊗a_k)^T, embedded likewise, has operator norm 1 (isometry on the chosen column span, zero orthogonal). By duality ||M||_*>=|tr(Z^T M)|, or directly by SVD and Cauchy-Schwarz. Thus

   ||M||_* >= m0*(4/3)sqrt(m0) = Omega(N^{3/2})

for **every** exact degree-three representative in the measured physical coordinates. No SDP choice or Boolean reduction can eliminate these required actual cross coefficients. This is not a claim of hardness for the instance (its exact target is easy), nor a universal obstruction to different normalizations, algorithms or nonlinear transformations. It sharply limits the present small-nuclear-budget theorem in a natural supplied-face family.

Replay for m0=3,4,8 verifies actual proper cubic/native connectivity and parsed face, literal anchored top interactions occur in disjoint actual cube triples, disjoint actual switch supports, exact lower test values:

  m0=3: N288,C96, retained168, completion repairs132, joins2, 9 mode bits,
        512 PM/parity, Q0=48, best Q96, 3 triple scopes, complete feature bank130,
        rational feasible trace 688/3; all-representative nuclear lower 32/3.
  m0=4: N384,C128, retained224, repairs176, joins3, 12 mode bits,
        4096 PM/parity, Q0=48, best Q128, 4 triple scopes, feature bank299,
        trace 688/3; all-representative lower 32/3.
  m0=8: N768,C256, retained448, repairs352, joins7, 24 mode bits,
        16,777,216 PM/parity from exact product (not enumerated), Q0=112,
        best Q256 verified native, 8 disjoint triple scopes, feature bank2325,
        trace 4928/3; all-representative lower 256/3.

For the m0=8 control, the script mechanically checks each of the eight parsed disjoint triple components' eight actual profile projections on disjoint color sets, the complete degree<=3 anchored interactions and the combined actual maximum word; it does not enumerate 2^24 words. For the smaller controls all physical PM score identities are exhausted. Discrete dyadic R causes the finite lower values at m0=3 and4 to be equal, correctly consistent with the analytic growth bound. No claimed measured asymptotic lower coefficient is inferred from finite replay alone.

## 8. Conclusion and scope

This is a different acquisition route from exact low pseudo-rank tensor/Gram calibrations on favorable anchor banks: we first acquire all true degree-three word identities, then convexly seek any low normalized nuclear representative, rationally verify it, compress its operator tail and keep the linear scalar cost with a certified actual bound. The nonlinear residual error is uniform over actual perfect matchings. A constant such budget gives conditional randomized polynomial-time fixedgap near packing on the extra supplied-face class; logarithmic budget gives conditional randomized quasipolynomial. No universal small nuclear norm, favorable matching face, three-dual-color recovery, or extension to unrestricted high-girth B2 is claimed. The strict growing native obstruction shows even easy YES supplied faces can have very large required budget in the stated physical coordinates. Neither this theorem nor its tests prove NP subset BPTIME(n^{O(log n)}) or NP subset BPP.
