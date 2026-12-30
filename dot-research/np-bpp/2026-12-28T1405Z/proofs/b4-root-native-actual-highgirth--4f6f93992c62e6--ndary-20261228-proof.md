# High-girth obstruction also for nonnegative affine-predicate multipliers of legal weight and state-dependent parity penalties

A broader but still precisely scoped full-cube proof-system method boundary. Earlier theorem treats scalar multiplier of legal linear weight score and constant weighted row parity defects. Here the proof may use state-dependent nonnegative parity weights bounded pointwise by one, and nonnegative bounded-affine-rank functions multiplying the global legal slack, even its fixed positive integer powers. A low-density genuine product distribution bounds all coefficient masses; the high-girth dyadic local pseudo-moment controls the nonlinear products through exact invalid-row marginal zeros. No chart or virtual-concrete support cap, no target supplied, no new raw. Not a general SOS/SA/solver lower bound; nonnegative multiplier/rank and fixed degree hypotheses essential.

## 1. Concrete full-cube proof system

Actual proper square cubic incidence A, N Boolean selected material bits x; h=1+x over GF(2). Physical legal W=sum x_i<=N/3, true row parity defect s_r=(Ah)_r=(1-chi_(A_r))/2, D=sum s_r. Let

    Qlin=(3W-N)/2 = N/4+(3/4) sum_i chi_(e_i)(h),
    S_legal = -Qlin.

S_legal>=0 on every legal word; on nonodd words Qlin is only the real linear score, not count-three. A concrete affine phase indicator is any 0/1 predicate specifying an evaluation of a concrete GF(2) subspace of physical XOR forms; rank is its independent form count, arbitrary dense support permitted. A nonnegative table of bounded rank expands exactly as a nonnegative sum of its phase indicators. Inconsistent full-cube affine predicates identically zero can be omitted.

Fix a rank bound h0 and a degree bound K, both constants. Consider the exact full-Boolean-cube coefficient proof

    sum_r s_r(h) B_r(h)
       = beta + sum_j lambda_j I_j(h)
                 + sum_(ell=1,...,K) S_legal(h)^ell
                                       sum_j mu_(ell,j) J_(ell,j)(h),       (1)

with beta,lambda,mu>=0, every I,J concrete affine phase indicator of rank<=h0. State-dependent row coefficients themselves are nonnegative combinations

    B_r(h)=sum_j tau_(r,j) K_(r,j)(h), tau>=0,

of concrete affine phase indicators K_(r,j) of rank<=h0, and satisfy verified POINTWISE caps 0<=B_r(h)<=1 on the full cube. These caps are an explicit hypothesis (a sufficient easy coefficient cap is sum tau<=1, not assumed necessary). This proof system uses nonnegative local multipliers; no assumption that all legal multiplier expressions whatsoever admit this form. Its varying row caps cannot be replaced by average caps.

Every term in (1) is a real full-cube function, all coefficients exact. For legal words right-side terms nonnegative since S_legal>=0, even for odd/even fixed powers. Left side<=D by row caps. Hence every such identity certifies true legal D>=beta. Previous scalar legal-score full-cube system is the special case K=1 with constant J and constant B_r. The higher fixed powers are an optional additional positive-slack multiplier family. No generic small bank or proof existence asserted.

We show beta=o(N) on growing incidence girth g for every such fixed-h0,K certificate. This bounds the METHOD'S reported lower on legal defects, not actual minimum D or a general solver complexity lower. It applies even though the local predicates use dense XORs with arbitrary support.

## 2. Genuine biased product test bounds all coefficient masses

Use a TRUE independent product distribution on material x bits with Pr(x_i=1)=p=1/6 (h bits accordingly complemented). For any nonzero affine predicate I of concrete rank r<=h0, fix r pivot material coordinates whose coefficient columns form an invertible basis in its r independent affine equations. Conditional on all other material bits, there is exactly one assignment of those r bits that realizes the predicate. Its conditional product probability is >=min(p,1-p)^r=p^r since independent; hence

    E_prod I >= 6^(-h0)                              (2)

for every such nonzero predicate, independent of concrete dense support, signs and offsets. Constant-one predicate also satisfies (2); drop the truly zero predicates from all sums. This is a genuine probability bound, not a pseudo assertion.

W is Binomial(N,1/6). Hoeffding gives Pr(W>N/4)<=exp(-N/72), because W-N/6>N/12. On W<=N/4, S_legal=(N-3W)/2>=N/8; always |S_legal|<=N (range [-N,N/2]). Thus for any concrete phase indicator J of rank<=h0 and any fixed positive integer ell<=K,

    E_prod [J*S_legal^ell]
     >= (N/8)^ell (E_prod J - Pr(W>N/4))
                       - N^ell Pr(W>N/4)
     >= N^ell * [8^(-ell)6^(-h0) -
                   (1+8^(-ell))*exp(-N/72)].

For all sufficiently large N depending only on h0,K, this is at least

    N^ell /(2 * 8^ell * 6^h0).                       (3)

The negative tail bound valid even if ell odd; for even powers dropping its positive contribution would only improve. No unjustified conditioning on a dense affine event: the unconditional tail estimate and pivot lower on its probability suffice.

Take E_prod of exact identity (1). Left side<=N pointwise by row caps. Beta>=0 and every term on right has the positive expectation lower just proved, hence

    sum_j lambda_j <= 6^h0 N,
    sum_(ell,j) mu_(ell,j) N^ell <= 2*8^K*6^h0 N.           (4)

For the second inequality (3) has common lower of N^ell/(2*8^K*6^h0) on every term. This is weighted by its global slack degree, not unnormalized multiplier count. Separately use the uniform FULL-cube averaging of each row cap: E_uniform B_r<=1, each concrete rank-r indicator mean2^-r>=2^-h0. Thus

    sum_(r,j) tau_(r,j) <= 2^h0 N.                         (5)

These bounds avoid any assumption on coefficient signs after restricting odd chart, and work even for indicators vanishing there. They are why large unconstrained multiplier weights cannot escape the forthcoming pseudo-moment bound. Constants in (4),(5) depend on the rank/degree caps but not N.

## 3. Exact local row-pattern zeros and approximate conditioned expectations

Use the independently audited dyadic high-girth full-cube pseudo-moment functional E_m of the previous notes. For incidence girth g→∞, let k=floor(g^(1/3)); local forest law consistency error epsilon_g=O(k^2 2^(-Omega(k))), dyadic cutoff average over Theta(log g) thresholds between sqrt(k) and k/4. For all concrete affine indicators of rank at most r, arbitrary dense forms, we have

    E_m I >= -delta_r,
    delta_r = epsilon_g + min(1, r*(ceil(log2 r)+1)/J) for r>=2,
    delta_0=delta_1=0.

For fixed r, delta_r=o(1). This was proved via rank-jump good cutoffs, low vectors forming a subspace whose basis union has support <=theta, truncated Fourier sum of a scaled genuine local indicator. All actual material means exactly -1/3, row parity character means1, hence E_m Qlin=0 and E_m s_r=0 EXACTLY. This is a linear functional on full concrete Boolean characters, not assumed to be a genuine global measure.

We additionally have exact ZERO pseudo-expectation for every invalid complete row bit pattern (one of the 3-bit patterns whose total selected count is NOT one). Indeed for that actual row let S be its three material vertex IDs. All its Fourier subset supports have weight<=3, hence retained below every dyadic cutoff for large g. For any nonempty subset T⊆S the unions of incidence balls around T are connected: its centers pairwise distance two through the common actual row, and radius>=1. It is a connected subtree of H_S, which is itself a tree by the earlier high-girth radius proof. The earlier exact connected-subtree marginal property of the row-slot/material stationary tree law therefore gives EXACT consistency of these few local subset means, not merely approximate consistency (empty subset trivial). Their three-bit Fourier inverse is precisely the genuine uniform row one-hot law, with all invalid patterns probability zero. Thus the complete actual row pattern probabilities under E_m match that true law exactly. This use of row-local zeros is not a claim of arbitrary global pseudo consistency.

Two useful consequences for products with affine predicates (all ranks below fixed constants).

**Parity row defect times a predicate.** For any rank<=h0 concrete affine indicator K, s_r is itself a rank-one affine indicator, so the product s_r K is either zero or an affine indicator of rank<=h0+1. Its pseudo-expectation is >=-delta_(h0+1). Complete the phases of K's subspace to all of its at most 2^h0 evaluation indicators K_e. The products s_r K_e sum pointwise to s_r, whose pseudo-mean is zero. Each product has the same nonnegativity lower or zero, so the chosen one also has upper bound (2^h0-1) delta_(h0+1). In particular

    |E_m(s_r K)| <= 2^h0 delta_(h0+1).                 (6)

No independence between row defect and distant predicate assumed.

**Actual invalid pattern times any selected conjunction.** Let P be any invalid complete row pattern (rank3 material coordinate predicate, E_m P=0). Let J' specify an evaluation on any concrete span of rank q. The same partition argument using all phase indicators on that span shows P J' has rank<=q+3 or zero, and

    |E_m(P J')| <= 2^q delta_(q+3).                   (7)

All affine sign and dependence cases handled: if constraints incompatible the product zero; otherwise it's the unique evaluation predicate on their concrete span (dimension at most sum), so approximate positivity holds. Its expectation upper comes from the COMPLETE partition of P and the exact local mean zero. No conditioning on pseudo-probability zero or division by a marginal.

## 4. Nonlinear global legal-slack powers times local predicates

The linear global score is exactly a sum of local row scores:

    Qlin = sum_r q_r,
    q_r=(count of selected materials in row r - 1)/2
       = (1+sum_(i in r) chi_(e_i))/4.

This identity holds on the FULL concrete cube because every material has exactly three incidences. Each q_r is zero on every valid (count-one) row pattern. On invalid patterns count0 has score -1/2, count2 has score1/2 (three patterns), count3 has score1. Thus q_r is an exact signed sum of those FIVE invalid pattern indicators with total absolute coefficient weight 3.

For rank<=h0 phase predicate J and integer ell>=1, expand

    S_legal^ell J = (-1)^ell sum_(r_1,...,r_ell) q_(r_1)...q_(r_ell) J.

There are N^ell ORDERED tuples of actual rows (repetition allowed). For each row tuple, expand its score product by the invalid row patterns; coefficient absolute sum <=3^ell. Every resulting term contains the first invalid pattern indicator P_(r1). The other ell-1 invalid patterns and J jointly specify affine linear constraints spanning at most 3(ell-1)+h0 concrete form directions. If inconsistent their product zero; otherwise exactly one affine evaluation indicator J' on that span. This holds equally with repeated rows/overlapping material supports, no independence. By (7), each individual term expectation abs<=2^(h0+3(ell-1)) delta_(h0+3ell). Hence

    |E_m (S_legal^ell J)|
       <= 3^ell * 2^(h0+3(ell-1)) N^ell delta_(h0+3ell).        (8)

For fixed h0,K, use C_(h0,K)=3^K * 2^(h0+3(K-1)) and monotonic larger error cap delta_(h0+3K). This does not require a global pseudo concentration of W or treating the legal slack as deterministic at its zero mean. It is a full finite polynomial expansion using exact local invalid-pattern zeros. For ell=1 it gives the earlier first-power bound 3*2^h0*N*delta_(h0+3).

## 5. Evaluate the certificate and conclude method boundary

Apply E_m to the exact full-cube identity (1). Left side is at most

    2^h0 delta_(h0+1) sum_(r,j) tau_(r,j)
     <= 4^h0 N delta_(h0+1)

by (5),(6), even if some individual product evaluations negative (only upper bound used). On the right, every nonnegative atom multiplier's expectation bounded below by -delta_h0 times its coefficient, and legal-slack product lower by negative absolute bound (8). Combine with (4) to obtain

    beta <= N [
        4^h0 delta_(h0+1) + 6^h0 delta_h0
        + 2*8^K*6^h0*C_(h0,K)*delta_(h0+3K)
      ].

For fixed rank bound h0 and degree bound K each delta tends to zero as incidence girth grows, at rate O_(h0,K)(1/log g) by the audited dyadic construction. Thus every such nonnegative full-cube weighted proof certifies beta=o(N). In the common K=1 case the third constant simplifies to 48*12^h0 delta_(h0+3). This includes, and strictly broadens, the scalar legal weight penalty of the previous full-cube theorem. It need not apply if affine predicate ranks or legal-slack degree grow, if signed multipliers with no nonnegative representation are used, if pointwise row caps fail, or if one uses different constraints/nonlinear terms than this explicitly defined proof system. Growing-rank analysis would need the quantitative exponential constants and concrete sparse-rank control separately; no blanket growing-rank claim here.

This is an upper bound on a particular system's **certified legal lower beta**, not an upper on true legal min defect, not a generic proof of infeasibility, not a proof-complexity lower for arbitrary SOS or cutting planes, and not a universal NP/QP/BPP barrier. True actual highgirth fixedgap NO families remain consistent with it: this system merely cannot certify their fixed positive gap using bounded affine-rank nonnegative local multipliers and bounded-degree global legal-slack powers. It closes an explicit nonlinear extension of the previous robust certificate approach, helping identify which proof features must change to escape. All probability arguments elementary tree consistency, product Bernoulli pivot conditioning, Hoeffding and finite phase partitions. No raw measurement or new stock run.
