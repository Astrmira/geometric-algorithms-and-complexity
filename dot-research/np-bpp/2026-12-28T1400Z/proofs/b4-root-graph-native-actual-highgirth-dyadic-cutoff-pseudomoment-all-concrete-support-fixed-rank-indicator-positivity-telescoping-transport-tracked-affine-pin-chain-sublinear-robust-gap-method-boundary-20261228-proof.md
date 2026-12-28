# High-girth robust transport method boundary even for dense concrete lifts and tracked affine pin chains

2026-12-28. Strong extension of the bounded-concrete-support high-girth transport barrier. A dyadic cutoff average of approximate local tree pseudo-moments gives approximate positivity on EVERY fixed-rank concrete phase predicate, even with arbitrarily dense physical XOR basis forms. Then telescope character differences along their row/pin XOR witnesses, using approximate positivity of rank-two predicates. This yields a sublinear bound on the max-row-charge legal-gap certificate even for an arbitrary tracked positive-unary pin chain and joint witness/transport LP of the previously verified robust theorem. This is a genuine asymptotic METHOD boundary, not a lower bound on true legal defects, not a generic solver/SOS/LP lower bound, and not a statement about fixed finite stock results. Atom rank fixed; other proof systems, larger rank, untracked restrictions, or using richer information on actual attainable syndromes instead of a max charge are outside.

## 1. Exact physical setting and previous local moment lemma

Actual proper square cubic incidence matrix A on N material bits, N rows, incidence bipartite graph girth g→infinity. On physical Boolean x put h=1+x. Character chi_u(h)=(-1)^(u.h) for EVERY concrete u in GF(2)^N. Actual row parity bit s_r=(Ah)_r=(1-chi_(A_r))/2. Physical legal W<=N/3 implies the true linear score Qlin=(3W-N)/2=N/4+(3/4)sum_i chi_(e_i)<=0. On odd words it is Q3, but offchart never identify those.

Use the exact elementary local-law construction of the preceding independently audited note b4-graph-c3-native-actual-highgirth-bounded-concrete-Fourier-indicator-transport-robust-charge-approximate-local-tree-law-pseudomoment-compressed-path-coupling-sublinear-gap-certificate-method-boundary-20261228-proof.md §§2--3. Recapitulate its constants and scope. Set k=floor(g^(1/3)), R=floor((g-1)/(8k)), L=floor(R/k). For each material subset S of size<=k take induced union of radius-R incidence balls; each connected component lies in a ball of radius at most (k-1)(2R+1)+R<=g/4+k (centers can connect by edges at distance 2R+1). For sufficiently large g this ball induces a tree since twice radius plus one<g. Assign independent tree Markov laws on those components: material selected bit marginal1/3; row state uniform chosen among its three actual slots, edge law is selected iff row chooses that slot. On any included full row exactly one selected. Consistency on connected subtrees exact (stationary root-independent edge conditional laws). Through a row, distinct material endpoint channel has Dobrushin coefficient1/2. Along path length ell the endpoint conditional TV from stationary at most tau(ell)=2^(-max(0,floor((ell-2)/2))).

For T⊆S compare laws on T. Each component of H_T is a connected subtree of an H_S component and its marginal is exact same local law. Within H_S, compress the minimal Steiner tree of marked T vertices to at most 2k edges (suppress unmarked degree2 nodes). Cut compressed paths of length>=L by replacing their transition kernels with independent stationary child laws. Cost in TV <=2k tau(L), and no remaining component contains marked T centers of different H_T components (any such path length<2kL<=2R, contradict their disconnected radius-R balls). Replaced law factors across H_T components, compare its marginals to original and sum <=k component TVs to obtain total marginal discrepancy at most 2k(k+1)tau(L). Thus for every concrete u with support<=k define m_local(u) as expectation of chi_u under the forest law for its support, with m_local(0)=1. For ANY S containing its support, |S|<=k, its difference from the chi_u expectation in the S-local law is at most

    epsilon_g = 4k(k+1) tau(L) = o(1).                 (1)

This follows from TV times two for sign-valued function. Earlier proof and independent audits give all root/orientation/channel and compressed-path details. Every unary m_local(e_i)=-1/3 (h=1+x), and every actual row-boundary m_local(A_r)=+1 EXACTLY: support is its three distinct material neighbors, their radius-R balls contain the row and all incidences, row exact-one in the local law gives homogeneous parity zero. These equalities hold for large g with k>=3,R>=1.

## 2. Dyadic cutoff averaging creates approximate positivity for arbitrarily dense concrete forms

Fix constant rank cap h>=2. Let cutoff indices j_min=ceil((log2 k)/2), j_max=floor(log2(k/4)), and choose theta uniformly from the powers of two 2^j for j_min<=j<=j_max. Number J=j_max-j_min+1=Theta(log g) tends to infinity. For sufficiently large g, theta_min>=sqrt(k)>3, theta_max<=k/4. Define a linear evaluation on ALL concrete characters, not just small support:

    m_theta(u) = m_local(u) if |supp u|<=theta, else 0,
    m(u) = (1/J) sum_theta m_theta(u).

The low support local mean is defined by §1 because theta<=k. Thus m(0)=1, |m(u)|<=1, material means m(e_i)=-1/3 and actual row means m(A_r)=1 remain EXACT, since their supports <=3 are below every cutoff. By unique Fourier expansion define a linear functional E_m on all Boolean functions of the full physical h, with E_m chi_u=m(u); no assertion of a true global probability law. In particular

    E_m Qlin = 0,    E_m s_r=0 for EVERY actual row.            (2)

We now prove approximate nonnegativity on EVERY concrete rank<=h phase indicator, WITH NO bound on support sizes of its XOR basis vectors. Such an indicator for a concrete binary form subspace W of dim r<=h and prescribed evaluation e has exact Fourier expression

    I_(W,e)(h) = 2^(-r) sum_(u in W) (-1)^e(u) chi_u(h).

This includes centered/shifted affine predicates after changing e, and rank0 constants. A product of compatible unary predicates is one such indicator on their concrete span (or identically zero if inconsistent). Projection of W to some chart need not be injective for this positivity lemma, though actual certificate atom choices later have independent projected basis as in the earlier theorem.

Call a cutoff theta bad for W if for any nonzero u in W, concrete weight w=|supp u| satisfies

    w <= theta < h*w.                                   (3)

For each fixed u this half-open interval contains at most ceil(log2 h)+1 distinct dyadic cutoffs. There are at most 2^h-1 nonzero vectors in W. Hence fraction of bad cutoffs is at most

    b_h=(2^h-1)(ceil(log2 h)+1)/J,

or one if this bound exceeds one. It tends to zero for fixed h. On a GOOD cutoff, consider the low set F={u in W: |supp u|<=theta}. Every nonzero member of F has weight <=theta/h, because it is low but fails (3). Choose an independent basis of span(F) from F, size<=h. Their TOTAL union of concrete material supports has size at most h*(theta/h)<=theta<=k. Every vector in their span is a sum of basis vectors with weight at most that union size, hence low; it also lies in W. Therefore F equals its span and is an actual linear subspace of W (including 0). This is the key closure, not an assumption that arbitrary low-weight truncations are linear.

Let S be that basis union. On this good cutoff, the E_{m_theta} indicator sum retains exactly the characters of F. For each such u use (1) to compare m_local(u) to its expectation in the SAME law L_S. Restricted signs (-1)^e(u) on F are a character, so the corresponding partial Fourier sum as an ordinary function is

    2^(-r) sum_(u in F) (-1)^e(u) chi_u
      = 2^(dim F-r) I_(F,e|F) >=0.

The sum of coefficient abs magnitudes of the partial sum is <=1, so E_{m_theta} I_(W,e)>=-epsilon_g. At a bad theta the trivial bound >=-1 holds since every |m_theta(u)|<=1 and absolute coefficient sum1. Average over all J cutoffs:

    E_m I_(W,e) >= -delta_(g,h),
    delta_(g,h)=epsilon_g + b_h = O_h(1/log g)=o(1).       (4)

No bound on concrete support, no assumption of small Hamming difference between dense forms, no local target state, no hidden global consistency claim. The low-set span argument is why rank cap, not support cap, appears in (4). Unary defect indicators are in fact exactly nonnegative under E_m by |m(u)|<=1; only higher predicate approximate positivity needs (4). If h grows, constants in b_h and atom mass below may invalidate the rate; fixed h is the stated scope.

## 3. Telescoping any actual XOR witness: charge error proportional to its length

This step removes even the need for a separate short-vs-long witness split. Fix any concrete affine parity equation P.h=b (an actual row has b=0; later a tracked pin). Its full-cube defect indicator is

    d_P(h)=(1-(-1)^b chi_P(h))/2.

For any concrete form C, with any fixed sign in its character, say f=±chi_C, the two Boolean functions d_P*(1+f)/2 and d_P*(1-f)/2 are intersections of two affine unary parity predicates. Each is a genuine concrete phase indicator of rank at most two if the predicates compatible, or identically zero if incompatible. Thus both expectations are >=-delta by (4), where delta=delta_(g,h) with h>=2. Their sum is d_P, whose expectation is exactly >=0 since |m(P)|<=1. Their difference is f*d_P, so

    |E_m[f*d_P]| <= E_m d_P + 2 delta.                   (5)

Indeed two real numbers each >=-delta with sum M>=0 have difference absolute at most M+2 delta.

In any consistent tracked chart stage with affine reference h0, write centered concrete character chi_C^t=(-1)^(C.(h+h0)). The witness equations' concrete forms P have reference evaluation P.h0=b (actual row b=0, previous tracked pin its right-hand bit). Therefore

    chi_C^t-chi_(C+P)^t = 2 chi_C^t d_P,

exact pointwise; note the reference sign (-1)^b in chi_P^t, no erroneous assumption that pins homogeneous in original h. From (5),

    | E_m chi_C^t - E_m chi_(C+P)^t |
        <= 2 E_m d_P + 4 delta.                        (6)

This applies with completely arbitrary dense C,P, because (4) controls concrete rank-two indicators independent of support. If u+v is a verified XOR sum of actual rows and previous tracked affine pin rows (same projected normal in stage), telescope along those forms from u to v, using (6) for each. Their centered sign factors already correct for affine RHS. Thus

    E_m [chi_u^t-chi_v^t] >=
       -2 sum_(witness equations P) E_m d_P - 4 delta * |witness|.      (7)

For physical rows E_m d_P=E_m s_r=0 exactly from (2). For prior pins E_m d_P>=0. No restriction on witness length, no global row-repair decoder, no alias assumption. More coefficients in witness simply multiply the charged error, precisely the resource measured by the robust certificate.

## 4. One-stage direct transport consequence: arbitrary concrete support

Take the preceding robust direct-transport certificate on the FULL odd chart, no tracked pins yet. Normalize gamma=1 if beta>0 (scale doesn't affect ratio). Every selected certificate atom is a genuine rank<=h independent CHART subspace phase indicator, so its on-chart constant exactly 2^-rank>0. Concrete lifts use ANY basis XOR forms, potentially dense, with independent projected normals; hence also independent concrete basis of same rank. The pointwise atom is covered by (4). Qlin chart constant C<=N (N/4 plus 3/4 per possible constant material term), exact coefficient identity implies beta+sum lambda_j/2^rank_j=C, so

    sum lambda_j <= 2^h N.

The full concrete residual R=Qlin-beta-sum lambda_j I_tilde_j expands via exact same-chart transport pairs with nonnegative weights f and verified actual row XOR witnesses as before. Row charges B_r=2 sum f over witnesses containing r. Evaluate this exact identity by E_m. On the left E Qlin=0 and each atom expectation >=-delta; on each pair use (7) with E s_r=0. Thus

    beta <= delta sum lambda_j + 2 delta sum_r B_r.       (8)

No need short-witness decomposition or bounded concrete support. If B_max=max_r B_r, testing the ACTUAL legal word x=0 in the pointwise robust inequality gives B_max>=1/2+beta/N>=1/2 (Qlin=-N/2, all s_r=1, lifted indicators nonnegative). Hence

    beta/B_max <= (2^(h+1)+2) delta N = O_h(N/log g)=o(N).

This bounds the certificate's returned max-charge legal-gap lower, even with arbitrary dense concrete XOR lifts, one stage, fixed rank, no alias assumption. The earlier bounded-concrete proof gives a sharper rate when that extra restriction holds; this broader rate removes the concrete support cap. A normalized beta proportional to N would require growing max charge, while very small beta cannot circumvent the ratio because B_max>=1/2. This does not bound actual legal defect or other ways of exploiting syndrome patterns beyond max charge.

## 5. Arbitrary tracked positive-unary pin chains, exact total scale cap

Now allow the entire earlier robust off-chart chart chain and direct concrete transport LP: stage t chart is the FULL affine solution of actual odd equations plus previously tracked pins U_j.h=b_j. No additional untracked restrictions. Each consistent stage has reference h0_t satisfying these equations. Stage coefficient identity

    gamma_t Qlin|chart_t = beta_t + sum_alpha lambda_(t,alpha) I_(t,alpha),

gamma_t,beta_t,lambda>=0. Each chosen atom is a genuine independent chart phase indicator of rank<=h, concrete lift with any dense XOR basis representatives. Thus each lifted atom is rank<=h concrete indicator (affine signs shifted by h0_t) and (4) applies. Its on-chart constant is 2^-rank. For selected positive unary pins, using the SAME concrete lifted form for the imposed physical affine equation ensures the lifted indicator equals d_j on the whole physical cube, as proved in the robust theorem. Let P_j be coefficient of its chosen unary atom(s) counted once; these are its introducing penalty, not arbitrary pin weights. The actual concrete residual transport pairs have verified XOR witnesses only in the actual rows and PRIOR tracked pin equations. In stage t let B_(t,r) charge actual rows and C_(t,j) charge earlier pins by 2 transported weight per witness member.

Using (7) pairwise and exact residual identity, E_m Qlin=0 gives

    beta_t + sum_alpha lambda_(t,alpha) E_m I_tilde_(t,alpha)
         <= sum_(earlier j) C_(t,j) E_m d_j
             + 2 delta [sum_r B_(t,r)+sum_(earlier j) C_(t,j)].

Selected unary atoms lift EXACTLY to their defects; for all nonselected atoms lower bound (4). Consequently

    beta_t + sum_(j introduced at t) P_j E_m d_j
      <= sum_(earlier j) C_(t,j) E_m d_j
           + delta sum_nonselected lambda_(t,alpha)
           + 2 delta [sum_r B_(t,r)+sum_(earlier j) C_(t,j)].          (9)

As before, E_m d_j>=0 for every affine unary pin (its character mean in [-1,1]). No assumption pseudo-law satisfies the pin, nor does it satisfy selected chart equations globally. All expressions are evaluated under the SAME full-cube linear functional valid for dense forms.

Normalize the joint robust LEGAL lower certificate by its max physical row charge, so B_r=sum_t B_(t,r)<=1 for every actual row. It enforces exact prior-pin compensation P_j>=C_j where C_j=sum_(t after j)C_(t,j). Sum (9); pin expectations cancel/bound nonnegatively on left by this dominance. Thus

    sum_t beta_t
      <= delta [sum_(t,alpha) lambda_(t,alpha)
                 +2 sum_r B_r +2 sum_j C_j]
      <= delta [3 sum_(t,alpha) lambda_(t,alpha)+2N],               (10)

because C_j<=P_j and total P_j<=total lambda (no multiple counting one atom for unrelated pins).

There may be arbitrarily many stages, so need exact global scale bound (not assume individually normalized gamma_t=1). Sum the ACTUAL pointwise robust transport inequalities, with the same pin dominance, at the legal word x=0. Then Qlin=-N/2, all s_r=1. All lifted indicators other than the compensated pins are nonnegative, and remaining pin defect weights nonnegative. Therefore

    (N/2) sum_t gamma_t + sum_t beta_t <= sum_r B_r <= N.

In particular sum gamma_t<=2. Every consistent chart's Qlin Fourier constant C_t is its average on the independent phase cube, between 0 and N since every chart word odd and total score formula. Each exact chart constant identity gives

    sum_alpha lambda_(t,alpha) <= 2^h gamma_t C_t <= 2^h gamma_t N.

Thus TOTAL multipliers over ALL stages <= 2^(h+1) N, regardless number of pins/stages. Insert in (10):

    certified legal lower sum_t beta_t <= (6*2^h+2) delta_(g,h) N = O_h(N/log g)=o(N).     (11)

This is the returned gap bound after row cap1, so rules out a fixed positive fraction for the entire specified robust joint LP, even if arbitrarily dense concrete lift forms and many tracked positive-unary stages are allowed. It assumes genuine independent chart indicators (on-chart positive mean) and fixed rank. Unscaled or fixed-choice witness certificates subjected to charge ratio can be put in the same normalized formulation by dividing all stage weights and charges by maximal total row charge; if positive bound then max charge nonzero by testing x=0. No restriction on choice of exact XOR witnesses or transport pairings, only that their weighted incidence charges are those of this method.

The optional final-affine-inconsistency inequality of the robust theorem also fits this barrier. Such a witness is an XOR set of actual rows and selected prior pin equations with left-hand homogeneous form zero, RHS sum1. On physical h it gives 1<=sum witness defect bits. To test with m, start constant character F=1 and successively multiply by (-1)^b chi_P for each witness equation. End character is -1 because total P=0, total b=1. Each successive difference is 2*(previous signed character)*d_P, bounded ABOVE by 2 E_m d_P+4 delta via (5). Telescoping from E1 to E(-1) gives

    1 <= sum_witness E_m d_P + 2 delta * |witness|.

If its nonnegative scaled coefficient is eta, this is the pseudo version of that final constant inequality with additional error 2delta times its actual row/prior pin charges (eta per witness member). It joins (9)--(10) with gamma=0, beta=eta, no atom multipliers. The same actual x=0 summed bound on other scales plus final beta applies, so (11) holds also for this explicit final contradiction certificate. No fake affine reference of an inconsistent chart.

## 6. Scope and distinctions

This strengthens the earlier bounded-concrete-support transport barrier (which has a faster sublinear rate in its narrower setting), and the earlier separate-material anchor alias/girth witness obstruction. Here no alias assumption, no concrete support bound, no bound on tracked pin count, no global parity repair decoder: dyadic averaging controls arbitrary dense concrete fixed-rank predicates approximately, and telescoping charges every actual/affine witness. The proof tests the specified exact actual-word certificate rather than constructing a real near-satisfying word. It therefore does NOT contradict true fixedgap NO sources (including the verified growing loggirth families), or prove a solver complexity lower. The concrete bounded-core short-girth transport charge example is not affected. Actual finite N40320 certificates can still give useful exact or measured bounds; g large limit is essential.

Outside scope: growing atom rank (the constants depend exponentially on h and cutoff probability), functions not representable by the tracked nonnegative fixed-rank chart atoms, arbitrary untracked canonical restrictions, other charge/proof systems, nonlinear or syndrome-specific use of the weighted defect inequality rather than max row normalization. A positive-beta odd exact certificate may be strong even while its robust max-charge transfer is weak. This is an honest method limitation of one particular fixedgap bridge, not a general statement about NP/QP/BPP.

No additional raw run, finite tuning or source experiment. The exact local tree laws and compressed path coupling were previously independently audited, and the dyadic low-subspace averaging and tracked telescoping extension here require separate independent proof review.
