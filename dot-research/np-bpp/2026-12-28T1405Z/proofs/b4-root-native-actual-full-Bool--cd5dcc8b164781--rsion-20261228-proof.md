# Full Boolean cube weighted parity-indicator proofs: stronger high-girth method boundary and exact transport conversion

A clean broader proof-system theorem from the dyadic local pseudo-moments. No affine chart, raw alias parser, concrete witness transport, bounded concrete basis support, or tracked pin assumption is needed for the direct boundary below. Any pointwise full-cube positive affine-indicator proof of a weighted actual parity-defect lower bound with a nonnegative multiplier on the legal linear score obeys the same high-girth rank/sparse-rank limitation. Earlier robust indicator witness transport/soft-pin proofs CONVERT EXACTLY into this broader system. Even atoms identically zero on the original odd chart cannot evade it, because normalization now uses the full Boolean uniform coefficient constant. Fixed/rank-weighted scope, NOT a general algorithm or complexity lower. No new raw run.

## 1. Define the full-cube weighted parity certificate system

Let A be an actual proper square cubic N by N incidence matrix. Physical word x is legal when W=sum x_i<=N/3, homogeneous h=1+x (GF(2)). Actual row parity defect indicator

    s_r(h)=(Ah)_r = (1-chi_(A_r)(h))/2,
    D(h)=sum_r s_r(h),  chi_u(h)=(-1)^(u.h).

Real legal score

    Qlin(h)=(3W-N)/2=N/4+(3/4) sum_i chi_(e_i)(h).

This score is <=0 on legal words, equal Q3 only when all parity equations hold. Row parity forms A_r are nonzero (three distinct material coordinates). All these functions are defined on the FULL independent physical Boolean cube, not on a restricted chart.

A concrete affine phase indicator I_(U,e) is the indicator that h's evaluation on an actual physical form subspace U≤GF(2)^N, dim r, equals a specified affine phase e. Here U can be spanned by arbitrarily dense XOR forms, no chart projection or virtual-label restriction. Its true Fourier expression over concrete characters is

    I_(U,e)=2^(-r) sum_(u in U)(-1)^e(u) chi_u.

Use the exact dim r of the concrete subspace. Such an indicator is genuine 0/1 pointwise nonnegative, has full-cube uniform mean 2^-r, and can be identically zero on a later odd chart (allowed here). Inconsistent affine predicates identically zero on the full cube can simply be removed; rank-zero consistent predicate is the constant one. Any nonnegative finite table of r independent concrete parity bits is equivalently a nonnegative sum of its phase indicators.

The proof system is any exact pointwise (equivalently full concrete Fourier coefficient) identity

    gamma Qlin(h) + sum_r B_r s_r(h)
       = beta + sum_j lambda_j I_j(h),                          (1)

where gamma>=0, beta>=0, B_r>=0, lambda_j>=0 and I_j concrete affine phase indicators. Normalize 0<=B_r<=1 (the usual max-row-charge bound; a supplied nonzero max charge can be divided out along with the other weights). For any LEGAL word, left hand side <=sum_r B_r s_r<=D, and right hand side >=beta. Thus (1) certifies the genuine allword LEGAL lower D>=beta, with no reliance on parity-chart exact completeness. This includes arbitrary row-specific penalties, dense physical XORs, and arbitrary finite nonnegative sums of local affine-bit indicator functions. It is a specific nonnegative coefficient proof system, not every possible proof of a legal gap.

Given any finite explicit atom bank on concrete material forms, maximize beta over gamma,B,lambda and exact coefficient equality (1) by ordinary rational LP; no witness flow or virtual phases required for this full-cube version. A zero certificate always feasible. No claim the relevant bank is small or that the optimizer is generally positive. Pointwise polynomial identity is verified by exact coefficients for all represented concrete forms, including required zero positions.

## 2. Full-cube constant mass cap and high-girth pseudo-moment obstruction

Test (1) on the legal selected-all-zero word x=0. Its h all ones, every s_r=1, Qlin=-N/2, and RHS>=beta. Thus

    (N/2) gamma + beta <= sum_r B_r <= N,

in particular gamma<=2. Independently average (1) over the TRUE uniform full N-bit cube. Every nonzero character has mean zero; each original row defect mean1/2; Qlin mean N/4; each concrete rank-r affine phase indicator mean2^-r (even if its restriction to odd chart would be identically zero). Therefore, defining c_j=lambda_j*2^(-r_j),

    beta + sum_j c_j = gamma N/4 + (1/2) sum_r B_r <= N.       (2)

This is an exact total positive constant-mass bound, global rank-independent. Crucially it bounds ALL truly nonzero concrete indicators' masses including ones vanishing on the odd chart; there is no uncharged mass hidden by chart coefficient zero. This uses the full-cube identity and uniform mean, rather than any assumption that each atom is independent on a chart.

Now apply the preceding independently audited high-girth dyadic pseudo-moment functional to this FULL Boolean identity. Recall the precise construction/scopes: incidence girth g→∞, k=floor(g^(1/3)), exact-one tree laws on unions of radius-R balls with R=floor((g-1)/(8k)); approximate consistency of local material moments with error epsilon_g=O(k^2*2^(-Omega(k))) via compressed path coupling. Random dyadic cutoff theta uniform among powers between sqrt(k) and k/4 (J=Theta(log g)); retain local moment of concrete chi_u if its support size <=theta, otherwise zero, then average. This functional E_m is linear on all concrete Fourier polynomials, not a global probability measure. Material mean E_m chi_(e_i)=-1/3, row character E_m chi_(A_r)=1 EXACTLY (local full row satisfies count-one). Hence

    E_m Qlin=0,   E_m s_r=0 for every row.                     (3)

For a concrete rank-r atom I_j on W_j (possibly arbitrarily dense basis), let d_j be the dimension of the span of those concrete vectors in W_j with Hamming support <=theta_max (largest cutoff). This is its sparse-character subspace rank, not total rank r. The prior sparse-rank refinement proved

    E_m I_j >= -2^(d_j-r_j) delta_(d_j),
    delta_d = epsilon_g + min(1, d*(ceil(log2 d)+1)/J) for d>=2,
    delta_0=delta_1=0.                                        (4)

Brief exact reason: in a good cutoff no low-span rank jump occurs between theta/d and theta, so low forms themselves form a subspace with basis union<=theta. Their partial Fourier sum is 2^(low_rank-r) times genuine phase indicator, nonnegative in its local law, with at most epsilon relative expectation error. At most d rank-jump thresholds can cause a bad cutoff, each spanning at most ceil(log2 d)+1 dyadic cutoff choices; even then at most 2^d retained characters, each bounded by one. Average yields (4). This uses arbitrary concrete subspace forms; no relation to original odd-chart normals is assumed. The case d<=1 has truncated sum either 2^-r or 2^-r*(1±m_u)>=0 exactly.

Evaluate (1) by E_m. Its left side exactly zero by (3), so

    beta <= sum_j c_j 2^(d_j) delta_(d_j).                    (5)

Together with (2), this is the direct measured weighted sparse-rank limitation

    beta/N <= sum_j w_j 2^(d_j) delta_(d_j),  w_j=c_j/N>=0, sum_j w_j<=1.

For fixed rank cap h on all concrete atoms, d_j<=r_j<=h, this yields

    beta <= N * 2^h [epsilon_g + h*(ceil(log2 h)+1)/J]
          = O_h(N/log g)=o(N).

If desired h may grow with g under 2^h h(log h+1)=o(log g). More generally TOTAL atom ranks may be huge: if every sparse-subspace rank d_j obeys that small-growth condition, same sublinear lower certificate; the weighted bound (5) is sharper for mixed ranks. The complementary localized-support case of the previous note also applies by choosing cutoff minimum larger than each local support union o(k) with polynomial gap to k, so truncated phase functions equal the full local ones and epsilon_g decay can handle growing local rank. No need to reprove its local tree lemma. Mathematically, to evade this measured barrier a proposed certificate must have adequate constant mass on atoms with sufficiently large sparse rank or leave the specified proof system. No claim that such mass is sufficient or can be efficiently found.

The result is strongest for the explicit full-cube proof system (1): arbitrary dense concrete parity forms, atoms that vanish on odd chart, arbitrary number of terms, no chosen phase chart or witness restrictions, all degrees/weights accurately included. It does not require actual input is NO, does not bound true min D, and does not rule out other proofs, nonlinear legal constraints, algorithms or generic complexity inclusions. It only says this normalized weighted positive affine-indicator proof cannot certify a FIXED positive legal gap on growing-girth native incidence at bounded atom rank (or the stated weighted sparse-rank regime). Fixed-girth finite controls and exact odd-chart LP successes not contradicted.

## 3. Exact embedding of robust concrete transport and tracked pin-chain proofs

The earlier robust indicator witness proof yields stage inequalities via full-word concrete character difference bounds. We now show these inequalities are themselves exact positive rank-two identities, so every resulting robust tracked-chain certificate is contained in (1), not just numerically dominated. Thus the broader method barrier applies automatically.

At tracked affine stage t with consistent reference h0, write centered concrete character f_C^t(h)=(-1)^(C.(h+h0)). Actual parity rows P have right-hand bit b=0, tracked earlier affine pin rows P right-hand bit b as declared, and h0 satisfies each. Put d_P=(1-(-1)^b chi_P)/2, their physical violation bit. Then f_P^t=(-1)^b chi_P=1-2d_P. For any successive witness XOR step C→C+P,

    f_C^t - f_(C+P)^t +2 d_P
       = f_C^t(1-f_P^t)+2d_P
       = 2 f_C^t d_P+2d_P
       = 4 I_{ d_P=1, f_C^t=+1 }.                         (6)

The event on the right is an intersection of two concrete affine unary predicates, a single affine phase indicator of rank <=2 when consistent, or identically zero otherwise. No inequality or approximation in (6). The sign from affine reference matters: f_P^t uses the actual pin RHS.

For a verified witness subset of actual or prior pin rows with XOR u+v, enumerate its rows in any order and telescope (6), starting C=u, ending v. Obtain

    f_u^t-f_v^t +2 sum_(P in witness) d_P
           = 4 sum_(witness steps) I_step.                (7)

Every step atom is genuine nonnegative rank <=2 full-cube indicator. It uses possibly dense current accumulated form C, allowed. Multiply (7) by each nonnegative transport/witness weight (including fractional mixtures). The concrete stage residual is exactly

    R_t=gamma_t Qlin-beta_t-sum_j lambda_(t,j) I_tilde_(t,j)
       = sum_f f (f_u^t-f_v^t),

where equal projected coset opposite masses paired, each difference has its verified witness, and I_tilde are the genuine concrete lifts of the chart indicators. Summing (7) gives the FULL pointwise identity

    gamma_t Qlin + sum_r B_(t,r) s_r + sum_(earlier j) C_(t,j)d_j
       = beta_t + sum_j lambda_(t,j) I_tilde_(t,j)
                 + sum_(step) 4 f_step I_step.            (8)

The row/prior-pin charge coefficients are exactly the ones from the robust transport theorem: twice transported weight per witness member. No loss or auxiliary new rows. A fixed separate canonical-anchor certificate also embeds by expressing each signed concrete-to-anchor replacement as a nonnegative-weight oriented character difference and applying the same (7) (or via the earlier exact transport domination). Every original lifted chart indicator I_tilde has its true concrete rank equal to independent chart basis rank, and all added step atoms rank<=2.

In a tracked positive-unary pin chain, at its introducing stage each selected pin's lifted indicator is EXACTLY its concrete defect d_j by the previously verified representative/RHS choice. Thus the corresponding positive indicator multiplier(s) P_j occur on the right as P_j*d_j. Sum identities (8) over stages with existing nonnegative stage scales already absorbed. Move all later charged prior-pin terms C_j*d_j from left to right. Pin dominance P_j>=C_j ensures leftover (P_j-C_j)*d_j is a nonnegative unary indicator term. All unselected indicators and step atoms remain nonnegative. Summed physical row charges B_r<=1 and gamma=sum gamma_t, beta=sum beta_t. The resulting identity is literally (1) over original full physical bits h, with no affine restrictions remaining. No need to track pseudo-moment pin satisfaction in this converted proof; the algebraic cancellation is exact.

Optional final inconsistent affine chart witness also converts. Its selected actual/pin affine equations have xor left side zero, rhs1. Let F_0=1 and successively multiply by each signed character (-1)^b chi_P; end F_end=-1. At each step

    2 d_P - (F_prev-F_next) = 2 d_P(1-F_prev)
                            = 4 I_{d_P=1,F_prev=-1}.

Sum steps and telescope F_0-F_end=2, divide by two:

    sum_witness d_P = 1 + 2 sum_step I_step.

This is the exact positive rank-two identity behind the earlier inconsistency inequality. Multiply by its nonnegative scale, add to (8), and compensate prior pins as before. No affine reference needed for the empty chart, and stage gamma=0 for this extra inconsistency identity. Again (1) results.

Thus every previous robust witness/transport certificate with actual row-charge cap one and properly tracked unary pin chain is contained EXACTLY in the broader full-cube weighted parity indicator system. Its concrete indicator rank is at most max(original lifted rank,2); arbitrary concrete supports covered. This independently recovers the earlier sublinear high-girth transport limits and sharpens their scope: a method trying to add high-mass predicates that vanish on the odd chart still must obey the full-cube constant-mass budget (2) if it ends in (1).

## 4. Scope and constructive interpretation

This theorem identifies a clean broader proof-system barrier rather than a failure of one particular witness selection. One can still build actual full-cube certificates with finite positive beta, as the prior short-girth bounded-core Fano examples did via conversion, with charge constants72 or32. Actual finite N40320 exact odd-chart lower and proof chains can be converted for their measured robust allword certificate, but no asymptotic guarantee on size/girth/quality. The high-girth pseudo-moment bound is an upper on the CERTIFIED legal lower beta after charge normalization, not an upper or lower on true legal minimum. It points to a genuine need for sufficient growing sparse-rank mass or a different proof system if one tries to prove fixedgap legal NO by nonnegative concrete affine indicator sums and a linear legal score with row parity penalties.

Outside scope: general algorithms, nonlinear treatment of legal weight beyond the specified scalar Qlin multiplier, negative-multiplier certificate systems, richer nonnegative functions whose affine rank/mass exceeds the measured bound, higher-rank methods with favorable sparse-rank escape, or use of actual syndrome structure rather than the weighted penalty identity (1). This is not a general rank hierarchy lower for unrestricted odd-chart optimization. Pure exact combinatorics and LP/character identities. No new raw scan, finite control or solver rerun.
