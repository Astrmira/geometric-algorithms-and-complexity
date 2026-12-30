# Noncommuting matrix-field hyperbolic banks: high multiplicity gives actual full affine image under arbitrary binary-linear perturbations

2026-12-27. C4. Pure finite mathematics. New extension of the independently audited commutative field symplectic affine-image theorem (40,927B) and extension-only reference descent (28,285B, NAV independently PASS). For a verified ACTUAL private hyperbolic matrix bank, even many noncommuting polar outputs can have their FULL attainable image proved affine, by a true matrix-rank count on a random control matrix and a verified Gaussian recourse. Arbitrary binary-linear perturbations on both control and response accepted. No exponential enumeration in field cardinality or total feature rank. Also give a sufficient mechanical bank construction from VERIFIED transpose-compatible matrix units of a selfadjoint noncommuting simple matrix-algebra factor, using the actual linear-quotient observation kernel and its multiplicity symplectic rank. Strict genuine connected bounded-occurrence ordinary OR3 D4 field carrier with full noncommuting Mat_r(K) factors, large local multiplicity and nonzero linear observations, actual polynomial equations and physical source counts. No general matrix-algebra recognition or favorable multiplicity theorem, no universal NP inclusion.

Credit: C4 earlier scalar field product slope recourse, C4/C3 exact quadratic/polar algebra decomposition, B4 prior independent Jacobian columns and generic isotropic random rank backfill. The novelty here is using the ACTUAL matrix hyperbolic bank structure to prove a uniform rank-success probability for arbitrary linear perturbations (rather than assume a good Jacobian), plus concrete transpose-compatible module multiplicity kernel test. All claims in true finite binary chart, not probabilistic relaxation.

## 1. Genuine matrix-product recourse lemma with arbitrary binary-linear corrections

Let K=GF(2^s), size Q=2^s, explicit field arithmetic. Let r>=1, h>=1. Control X and response Y range over actual r-by-h matrices over K. Let A,B:Mat_(r,h)(K)->Mat_r(K) be ANY binary-linear maps. They need not be K-linear, field-scalar, independent across columns, or small. For desired Z in Mat_r(K), consider

    X Y^T + A(X) + B(Y) = Z.                              (1)

For fixed X, the response map Y -> X Y^T+B(Y) is binary-linear. We will show that whenever h>=2r+3, a uniform random X makes it surjective onto the ENTIRE binary space Mat_r(K) with probability at least 11/15 (conservative universal lower), regardless of B. Then any requested Z is obtained by binary Gaussian response solve, with A(X) merely a known linear target correction. This single good X works for every desired Z, not a distribution-dependent expected error. Proof below.

Use nondegenerate binary trace pairing on rectangular or square matrices:

    <M,Z> = Tr_K/GF(2)(sum_(a,b) M_ab Z_ab).

Trace pairing of K nondegenerate (trace nonzero additive polynomial of degree<|K| followed by multiplication by nonzero field element permutes), and entrywise sum inherits nondegeneracy. Any binary-linear B has unique binary-linear adjoint B^*:Mat_r(K)->Mat_(r,h)(K) under these pairings, computable by Gram inversion. For fixed X the map Y->XY^T has adjoint M->M^T X because the ordinary coordinate sums satisfy

    <M, X Y^T> = Tr(sum_(a,b,l) M_ab X_al Y_bl)
               = <M^T X,Y>.

Thus failure of surjectivity of Y->XY^T+B(Y) is equivalent to some nonzero M in Mat_r(K) with

    M^T X + B^*(M)=0.                                     (2)

This uses annihilator of the actual binary image, not only field-linear rank (B can be genuinely non-field-linear). Let t=rank_K M>=1. Uniform X has h independent uniform columns in K^r. Multiplication by fixed M^T sends each to a uniform vector of its t-dimensional field image. Therefore probability of the specified matrix equation (2) is <=Q^(-ht) (zero if one specified column outside image), with no probabilistic assumption on B^*(M) beyond it being fixed for M. This is the key exact structural estimate.

Count nonzero dual matrices by field rank. For rank t, the exact number is

    N_t = prod_(i=0)^(t-1) (Q^r-Q^i)^2/(Q^t-Q^i).

Indeed factor rank-t matrix as full-column-rank r-by-t times full-row-rank t-by-r. There are the two ordered independent-vector counts, and precisely |GL_t(K)| changes of intermediate basis for each resulting matrix. Thus

    N_t <= Q^(2rt-t^2) / prod_(j=1)^t(1-Q^(-j))
         <= 4 Q^(2rt-t^2).                               (3)

For the last simple uniform constant: Q>=2, at t>=3 the first two factors >=(1/2)(3/4)=3/8, the remaining product >=1-sum_(j>=3)2^-j=3/4 (via elementary product lower >=1-sum for numbers in [0,1]), hence >=9/32>1/4. At t=1,2 also >=1/4. This avoids relying on an asymptotic Gaussian binomial estimate.

Union bound over ALL nonzero dual matrices (including the correlated conditions from arbitrary B) gives

    Pr_X[not onto] <= 4 sum_(t=1)^r Q^(-(h-2r)t-t^2).
                                                          (4)

If h>=2r+3, t^2>=t implies bound <=4 sum_(t>=1) Q^(-4t)=4/(Q^4-1)<=4/15. Thus uniform success >=11/15. The explicit h threshold is sufficient, not claimed necessary or sharp. It does not assume existence of any specially chosen full-rank X based on target Z. Indeed the success proof involves only B and true product shape.

### Constructive verified recourse and complexity

Sample X by uniform independent actual binary field-basis coordinates (polynomial rs h bits). Compute the true binary matrix of response map, dimensions r^2 s outputs and r h s inputs. Test surjectivity exactly by Gaussian; discard failing X. On accepted X solve

    X Y^T + B(Y)= Z+A(X)

by binary Gaussian. Return actual X,Y, verify (1). At most expected 15/11 trials; O(log(1/xi)) independent trials cap failure <=xi for any xi. This is one-sided verified finding of a preimage; on cap failure we say UNKNOWN, not no preimage. Mathematical existence of some preimage already follows from (4). All operations polynomial in r,h,s plus explicit map representations, no enumeration of Q or Q^(r^2), no assumption Q polynomial in physical input. Field multiplication in given basis and trace computed by polynomial binary arithmetic. This is different from enumerating slopes for the r=1 single-pair scalar case; many copies give uniform constant random success even with huge field.

Deterministic alternative when r^2 s measured small: enumerate all Q^(r^2)-1 nonzero actual dual matrices M. The expected number of satisfied equations (2) under uniform X is <1 by (4). Treat each binary coordinate of X as free bit, reveal sequentially. For fixed M and any prefix, (2) is an explicit binary affine linear system on remaining X bits; its conditional probability is zero if inconsistent or 2^(-rank) if consistent, computed exactly by Gaussian. Sum over dual matrices. Choosing next bit with conditional expectation nonincrease (average of two branches current) yields a full actual X with integer number of nonzero annihilators <1, hence zero. All power-of-two fractions polynomial bit length in explicit coordinate counts. Complexity 2^(r^2 s) polynomial, so deterministic polynomial if r^2 s=O(log N), QP if O(log^2 N). No need count matrix ranks during derandomization beyond the prior theoretical expectation. No generic small r^2 s.

## 2. Actual local image saturation from a VERIFIED private matrix hyperbolic bank

General direct sufficient condition independent of any algebra. Let actual quadratic map q_i:V_i->E over binary coordinates with q_i(0)=0. Suppose a binary subspace P_i<=E contains every actual polar output on V_i, so L_i(v)=q_i(v) mod P_i is true binary-linear. Suppose an actual binary-linear surjection pi_i:Mat_r(K)->P_i is given and verified, with arbitrary kernel allowed. We require an actual linear injection

    phi: Mat_(r,h)(K) × Mat_(r,h)(K) -> V_i

whose image W lies in ker L_i, and whose actual restricted quadratic polarization obeys

    pol_qi(phi(X,Y), phi(X',Y'))
         = pi_i( X (Y')^T + X' Y^T )                      (5)

for all actual matrix pairs. This is mechanically verified by actual binary basis bilinear tests (compare both sides on all basis pairs; polynomial number) and image-in-ker check. It is a genuine private hyperbolic bank on the actual block; not assumed every matrix-valued feature profile corresponds to a physical word. We require h>=2r+3. If P_i=0 then q_i linear and no bank needed. If nonzero and no such bank provided/derived, theorem may not apply and does not assert no affine image.

Then full actual image is exactly

    im q_i = { e in E : e mod P_i in im L_i }.             (6)

Proof necessity immediate. For given e in RHS solve actual linear equation L_i(v0)=e mod P_i. Shift along W, define g(X,Y)=q_i(v0+phi(X,Y))+q_i(v0), lying in P_i and zero at origin. Its polar by (5) equals pi_i of actual matrix bilinear polarization of XY^T; affine shift only adds a linear correction. Hence g(X,Y)+pi_i(XY^T) is a true P_i-valued binary-LINEAR function. Choose any binary-linear section of pi_i on P_i by Gaussian (injectivity not required). Lift this difference into Mat_r(K), split into arbitrary binary-linear A(X)+B(Y). Then

    g(X,Y)=pi_i( XY^T+A(X)+B(Y) ).

Choose actual matrix target Z preimage of e+q_i(v0) in P_i under pi_i. Lemma1 constructs X,Y with (1), so v0+phi(X,Y) yields actual desired e. Verified output. Thus (6) is TRUE full linear image, not convex/affine-hull outer relaxation. Compute its basis from P_i and lifts of im L_i (e.g. q_i on actual basis), as earlier field proof. This recourse permits arbitrary linear contributions from actual observations, origin shifts, source variables and polar transforms, as long as private bank lies in actual linear quotient kernel.

If actual global quadratic map q on a direct sum of actual blocks V_i has zero cross polars, then q(v)=q(0)+sum_i q_i(v_i) exactly. For each block satisfying (6) (or linear case), affine global image q(0)+sum im q_i is fully reachable. Gaussian either proves requested global target absent, or chooses per-block output values. Independently backfill each via verified random recourse, use per-block logarithmic repetitions for union failure <=desired xi. Combine actual direct-sum coordinates, verify actual global q and original physical target if q equates it. This is a conditional RP-style exact decision/backfill (true NO from affine image infeasibility, one-sided failure cap on YES), with no exponential dependence on dimension of global feature space E. No claim arbitrary outputs can be taken independently except through the actual direct sum and exact image-sum equation.

## 3. Sufficient actual bank construction from transpose-compatible matrix units

We now give one structural hypothesis under which the private bank (5) can be obtained mechanically, with measured multiplicity rank. It concerns verified simple MATRIX algebra factors, not all noncommuting algebras. Let actual q polars B_j on actual binary V and verified nonsingular alternating B0, relative operators T_j=B0^-1 B_j selfadjoint. Suppose V has a verified B0-orthogonal direct-sum block decomposition with T_j preserving each block (e.g. known verified selfadjoint central idempotents of their associative algebra). Different blocks then also orthogonal for each actual B_j and q decomposes exactly as above. On one block V_i suppose the acting algebra containing all restricted T_j is a genuine explicitly represented matrix algebra Mat_r(K) over field K, with identity e_i on block, and the following VERIFIED structural data:
* its central K acts on actual V_i by matrices, all selfadjoint relative restricted B0;
* actual matrix units E_ab, a,b=1,...,r satisfy E_ab E_cd=delta_bc E_ad, sum_a E_aa=identity on block, commute with the K action, all span with K coefficients the specified algebra and are faithfully represented; 
* their actual adjoints obey E_ab^*=E_ba relative B0 (transpose-compatible involution). Every actual T_j restricted to block has known coefficient matrix in these units.

All these are exact linear/matrix identity tests in actual binary free-coordinate space. This hypothesis is not automatic for arbitrary involution/simple algebra (e.g. other adjoint types), and we do NOT assert an oracle acquiring these units on arbitrary raw polynomial input. They may be supplied or derived by a verified structural chart. Their exact use below mechanically acquires the *hyperbolic multiplicity bank*, not a supplied good X/Y. A verifier can check faithfulness/dimension by linear independence of r^2 s matrices from K basis times units. No arbitrary field label hidden in physical solution.

Let U=E_11 V_i. Diagonal idempotents E_aa are actual selfadjoint projections, giving orthogonal direct summands. E_a1 maps U isomorphically to E_aa V_i with inverse E_1a. For u,v in U,

    B0(E_a1 u, E_b1 v)=B0(u,E_1a E_b1 v)
                      =delta_ab B0(u,v).                 (7)

Thus V_i identified with U^r by genuine actual K-linear isomorphism sum_a E_a1 u_a, and B0 direct sum of r copies of its actual restriction to U. That restriction is nonsingular alternating (orthogonality and overall B0 nonsingular). K-balanced by selfadjoint central action, so recover true K-valued nondegenerate alternating beta_U via trace: Tr(k beta_U(u,v))=B0(k u,v), exactly as prior field proof. Bilinear balanced and alternating because Tr(k^2 beta_U(u,u))=B0(k u,k u)=0 for all k, Frobenius onto. All actual K-linear amplitudes determined by explicit matrix units; no guessed multiplicity coordinate mixing.

Because T_j actual selfadjoint and units transpose compatible with central K selfadjoint, its coefficient matrix t_j=(t_(j,ab)) over K satisfies t_j^T=t_j. Verify by comparison of actual matrix entries/units (faithful representation). On arbitrary u=(u_a),v=(v_a) in U^r, actual B_j is

    B_j(u,v)=B0(T_j u,v)
            =Tr(sum_(a,b) t_(j,ab) beta_U(u_b,v_a)).        (8)

Define actual linear map

    pi_i: Mat_r(K) -> E,
    pi_i(Z)_j=Tr(sum_(a,b) t_(j,ab) Z_ab),
    P_i=im pi_i.                                         (9)

By (8) every actual polar output in P_i (choose Z_ab=beta_U(u_b,v_a)). Hence actual local quotient L_i=q_i mod P_i is binary-linear, computed on original actual basis of V_i. Note we do not require all matrices t_j commute; full Mat_r(K) can be noncommuting, only each individual generator symmetric as adjoint condition. P_i computed exactly and may be smaller than full matrix space, no nondegenerate pairing among feature outputs assumed.

Now compute the actual K-linear subspace

    C={ u in U : L_i(E_a1 (k u))=0
                   for all a=1,...,r and all k in K }.    (10)

It suffices k in fixed binary basis of K, giving stacked actual binary linear equations. It is K-linear by requiring all multiples (basis suffices by linearity). No assumptions about L_i factorization across matrix rows needed. Entire U^r built from C maps into ker L_i. Compute beta_U restricted to C using its actual basis and field arithmetic, or evaluate/row solve over K. If its alternating rank over K is >=2h with h>=2r+3, obtain h mutually orthogonal true hyperbolic pairs (p_l,q_l) within C by ordinary symplectic elimination: choose nonzero pairing in C, scale second to 1, subtract both pair components from remaining subspace to intersect its orthogonal, repeat; at each step nondegenerate pair splits and alternating rank decreases exactly two (even if original subspace degenerate). This uses no enumeration of field elements nor all vector states. If rank insufficient, this sufficient criterion fails and gives no contrary original result.

Map X,Y matrices to actual V_i by

    phi(X,Y)=sum_(a,l) E_a1 ( X_al p_l + Y_al q_l ).        (11)

Field lines of h pairs independent, actual E_a1 row maps independent, so this is injective binary-linear; lies in ker L_i by (10). Using (8) and normalized orthogonal pairs, polar value on phi(X,Y),phi(X',Y') equals
Tr sum_(a,b,l) t_ab (X_bl Y'_al + Y_bl X'_al).
Since t_j symmetric, swap a,b in first term; second already has X'_a Y_b. Therefore (5) holds with pi_i of (9). This is a mechanically constructed actual private bank from verified transpose-compatible simple-algebra units and measured true K-core symplectic rank. The input units themselves may be hard to acquire in generic algebra; the theorem makes that scope explicit. Actual cross-block output sum remains Gaussian by Section2. No small block dimension needed: matrix multiplicity rank is used positively to get universal random rank success.

## 4. Strict actual D4 source control: full noncommuting Mat_r(K) factors, large matrix multiplicities, real linear observations

Construct an explicit genuine connected proper bounded-occurrence ordinary OR3 source with verified arithmetic layout as in prior independently audited D4 encoding. Its exact actual center/quotient chart exhibits these noncommuting matrix recourse factors, not just scalar fields or synthetically declared polars. This is a structured easy-source control, not a hard reduction image or new raw replay.

Use an actual connected simple cubic graph G on m vertices (e.g. prism on two cycles length>=3 with a matching, |edges|=3m/2), matrix row dimension r>=2 (can grow), finite field K=GF(2^s) in explicit binary basis (s>=1), total multiplicity h>=2r+4. For each vertex i, independent actual free quotient matrices X_i,Y_i in K^(r×h). Define symmetric-output coordinates g_(i,aa) for each a and g_(i,ab) for each unordered distinct a<b:

    g_(i,aa)=sum_l X_(i,a,l)Y_(i,a,l)
               + A(X_(i,a,1))+B(Y_(i,a,1)),
    g_(i,ab)=sum_l (X_(i,a,l)Y_(i,b,l)
                     +X_(i,b,l)Y_(i,a,l)).

Choose actual invertible binary-linear A,B (e.g. identity and Frobenius squaring, allowing genuinely non-field-linear correction for s>=2). Observe also LAST multiplicity pair in every row,

    l_i=(X_(i,a,h),Y_(i,a,h))_(a=1,...,r).

It is a genuine 2r-field-coordinate linear observation, not a proxy for known target. Impose for each actual graph edge ij the field coordinate equalities

    g_i+g_j=c_ij,       l_i+l_j=d_ij                        (12)

with supplied constants, e.g. all zero or consistent vertex-label differences. Every output equation is quadratic or linear on true free bits. Let R_sym=r(r+1)/2. Global exact polynomial component span (for consistent constants) has rank s(R_sym+2r)(m-1): distinct vertex block polars of the symmetric-output coordinates independently span symmetric coefficient matrices (within one block nonzero symmetric matrix coefficient yields nonzero polar, trace nondegenerate), l coordinates independent linear, graph incidence rank m-1. This high rank is not assumed small. Free binary dimension 2m r h s grows independently.

On actual block take reference B0 direct sum over rows and multiplicity pairs of trace of standard K-hyperbolic form. K acts by central scalar multiplication, E_ab maps row b to row a, adjoint transpose by this B0. Actual relative operators for g diagonal coordinates are E_aa times dual trace scalar, offdiagonal E_ab+E_ba times such scalar, and l operators zero. Each field coordinate basis functional corresponds to one actual trace dual basis scalar. For a vertex, symmetric diagonal and offdiagonal units generate FULL Mat_r(K): E_aa(E_ab+E_ba)=E_ab for a!=b, dual trace scalars span K. Noncommuting for r>=2. On an edge, summing diagonal components with scalar1 gives its two-vertex incidence projector identity on endpoints. Distinct vertex incident-edge sets (simple cubic, at most one common incidence between two vertices, degree3) yield individual vertex idempotents by products of these commuting edge projectors and their complements. Multiplying these by incident edge symmetric operators and the generated products yields all actual Mat_r(K) supported at that vertex. Thus the generated algebra on true full chart is EXACT product of full noncommuting Mat_r(K) factors, not commuting block scalars. The explicit actual matrix units and transpose adjoints are directly verified from the known arithmetic chart even if coordinates then linearly reparametrized by a verified map; no generic blind matrix-unit acquisition asserted.

Here pi_i on matrix output (9) has image all actual symmetric-output incidence directions (matrix diagonal Z_aa and unordered offdiag Z_ab+Z_ba attain arbitrary independent values by choosing upper triangle), zero in l-coordinate observations. Modulo it true L_i is precisely incident l observation, because A/B linear perturbations of g contribute in P_i. In multiplicity space U the first h-1 complete K-hyperbolic pairs lie in C of (10): acting in any row and multiplying by field scalar leaves last pair observation untouched. Restricted beta_U on them rank2(h-1)>=2(2r+3), so Section3 mechanically acquires h-1 sufficient pairs and Section2 proves full affine output image of g and l together. Actual local preimages of any Gaussian-consistent edge profile obtained by verified matrix random control/backfill. This works even if r,s,h grow so global feature rank and each local binary dimension very large; field cardinality not enumerated by random solver. Unlike supplied local exhaustive truth tables, local solve cost polynomial in explicit matrix dimensions. This actual family is of course easy by its designed algebraic modules; the theorem is a new generic-if-bank affine-image mechanism for noncommuting factors, not arbitrary NP proof.

### Physical actual bounded-occurrence source encoding and exact counts

Use true group D4 generator quotient rotations/reflections and commutator encoding from prior independently verified class2 controls. We state actual counts and constraints, avoiding abstract fake multiplication labels. Each binary coordinate x of X a free rotation-axis group variable (four categories {1,r_D,r_D^2,r_D^3}), y of Y free reflection-axis variable ({1,s_D,r_D^2,r_D^2 s_D}). Their independent centers free. Two additional singleton fixed opposite-axis generators r_D,s_D. Let Fgen=2m r h s be number free generators, G0=Fgen+2 total. For each generator introduce distinct inverse and identity result, one genuine multiplication factor with identity pin. Group count3G0 and factors G0 for this stage.

For every ordered row pair a,b, each actual multiplicity l and all pairs of binary field basis positions u,v, introduce three fresh group intermediate/result variables and three true multiplication factors computing [X_(a,l,u),Y_(b,l,v)]. The true central result r_D^(2 x y) is independent of generator centers. There are m h r^2 s^2 such product monomial commutators. Each participates in its specified diagonal or unordered symmetric offdiagonal field output coordinate via nonzero field structure constants, no zero-field product basis pair. In addition use genuine commutators of each bit in X_(a,1),Y_(a,1) with fixed opposite axis to represent linear perturbation terms, and each bit in X_(a,h),Y_(a,h) for observations. These 4mrs further distinct unary commutators are nonoverlapping because h>=2. Both A,B invertible ensure each such intended perturbation bit participates in some output; observation bits direct. Total P=m h r^2 s^2+4mrs commutators, 3P fresh groups and 3P multiplication factors.

Let H0 be integer number of nonzero binary field multiplication structure constants in chosen basis (s<=H0<=s^3); H_A,H_B number of ones in fixed binary A/B coefficient matrices (each>=s when invertible). For each edge and each binary output coordinate in (12), aggregate the corresponding central commutators from the two endpoint vertices by true sequential group multiplications from a fresh pinned identity start, final result pinned to its actual target central bit. Nonempty chain for every output because field basis products span, and l coordinates supplied directly. Number J=s(R_sym+2r)|E_graph| of chains. Total aggregation factors

    H=3m( h r^2 H0 + r(H_A+H_B) + 2rs ).

Per vertex the ordered row pair products each contribute to one symmetric coordinate's structure constants (offdiagonal includes exactly both ordered orientations), linear perturbation r copies each A/B, observation2r field bits, repeated for its three incident edges. Each aggregation uses J fresh starts and H fresh result variables; no large physical variable fanout left unchecked. Total semantic group count g=3G0+3P+J+H, multiplication count M=G0+3P+H. Unary factors U_axis=Fgen four-category restrictions, U_single=2+G0+2J singleton restrictions (two fixed constants, inverse identities, aggregation starts/finals). Every semantic variable has a factor incidence. All true inverse and forward products have fresh unit center/quotient outputs; pinned final central outputs impose exactly (12). Quotient equations determine other group values' quotient coordinates automatically from free generators; commutator and aggregate outputs central, so final quotient pins impose no further generator bits. On actual center elimination each invert/forward product determines fresh center, free generator centers independent. Thus actual eliminated chart precisely those quadratic/linear polynomials, no outer relaxation.

Use prior fixed eight-state actual onehot packet for EACH multiplication/unary-factor occurrence, Kpkt=3M+U_axis+U_single packets, equality chains joining consecutive occurrences of same semantic group (Kpkt-g true equality factors). Packet belongs to one original factor and at most two clone equality factors. Actual proper OR3 encoding as previously verified: each packet 41 variables/62 rows; true D4 multiplication excludes448 tuples with one proper negative indicator clause per forbidden triple; equality excludes56 pairs each encoded by two proper clauses with private binary helper (56 helpers,112 rows); each axis unary four forbidden states has eight helpers/16 clauses and singleton seven forbidden has14 helpers/28 clauses via four proper signed helper rows per forbidden negative indicator. Thus exact Boolean variable count and physical row count

    n_bool=97Kpkt-56g+8U_axis+14U_single,
    n_rows=174Kpkt-112g+448M+16U_axis+28U_single.

Every indicator occurrence <=15+56+2*14=99 (unary ports less), private helpers <=4; all triples three distinct actual variables, signed rows distinct by packet/helper IDs. Every satisfying source word projects to the true categorical equations and every categorical solution has genuine Boolean backfill, not just satisfaction of feature equations absent packet consistency. Actual physical incidence connected: all local generator pairs and rows feed true product commutator chains into edge aggregations, each vertex's pair multiplicities share these chains, graph connected; linear observations/perturbation commutators and fixed axis constants attached, all inverses and intermediate products attached, clone chains and helper clauses connected within packets/factors. No disconnected dummy variables to inflate rank. Source size polynomial in m,r,h,s (field structure counts H0<=s^3), degree99 bounded, no exact5/highgirth claim. Its arithmetic relation layout is supplied/verified for explicit construction, not assumed blindly recognizable in arbitrary raw OR3. No new physical simulation asserted.

## 5. Scope and remaining acquisition

The uniform random rank lemma proves actual existence/verified preimages for arbitrary binary-linear perturbation of matrix product on a truly present private bank of large enough multiplicity; it is not an assumption random Jacobian generic. Its true image is full allowable affine space even for noncommuting polar factors, if measured bank lies in actual linear quotient kernel. Supplied/verified transpose-compatible matrix algebra units give one mechanical way to find the bank from kernel symplectic rank. No guarantee these units, enough multiplicity, reference, block decomposition or actual private bank exists on arbitrary input; no procedure claimed to recognize all possible simple matrix involutions or to obtain such units in generic raw/native macro supports. Exact conditional affine output solve with RP recourse; if cap fails, UNKNOWN. We did not construct a new NP-hard reduction into this favorable image class. The source control is actual arithmetic with many coupled matrix output components but readily solvable under this structure. A next independent problem is whether actual selected macro polar algebras (not just constructed carriers) permit such matrix-unit-and-multiplicity extraction, possibly by center decomposition and genuine representation theory. No universal BPP/QP inclusion.
