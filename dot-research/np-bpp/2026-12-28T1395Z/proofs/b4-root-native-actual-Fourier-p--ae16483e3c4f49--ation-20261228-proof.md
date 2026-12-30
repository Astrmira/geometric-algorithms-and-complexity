# Robust lift of actual Fourier-indicator certificates off the odd chart: row-span witness charges, nested soft-pin compensation, and joint exact load optimization

2026-12-28. New fixed-gap-facing theorem. Earlier indicator LP certificates establish exact NO or affine pins on a verified odd/canonical affine chart, but arbitrary legal words need not be odd and existence-safe pins cannot simply be assumed on them. This theorem charges each character identity to explicit ACTUAL parity-row witnesses, and compensates violations of previously derived soft unary pins. It converts a sufficiently robust exact coefficient certificate into a genuine allword LEGAL defect lower bound without a global parity repair decoder. A finite bank of valid XOR witnesses admits an exact target-free joint LP minimizing charge and optimizing coefficients across a pin chain. No generic bounded charge or polynomial-size favorable witness bank. No new raw optimization or measurement.

## 1. Actual physical bits, odd linear score, and tracked affine equations

Let A be the actual proper square cubic N by N incidence matrix (three per row and column), considered over GF(2) for parity identities. A physical Boolean selected word x is LEGAL if W=sum x_i<=N/3. Put h=1+x in GF(2)^N. For every actual row r, its parity defect bit is s_r=(Ah)_r because each row has three ones. Thus B2 parity defect D=sum_r s_r on every physical word. Define the REAL linear selected-weight score

    Qlin(x)=(3W-N)/2 = N/4+(3/4) sum_i (-1)^(h_i).           (1)

On an odd word (all s_r=0), every actual row counts one or three selected entries, and Qlin is exactly its count-three row number Q3. For an arbitrary nonodd word Qlin is NOT that number. But for every legal word Qlin<=0. This inequality rather than any off-chart count-three interpretation is used below.

Consider a finite tracked chart chain. Stage t begins with the FULL affine solution set

    A h=0,   U_j.h=b_j for every previously imposed tracked pin j.     (2)

All equations over GF(2), with concrete row vectors U_j in the original physical material-coordinate space GF(2)^N and actual right-hand bits b_j. No additional untracked affine restriction is allowed for an allword bound: e.g. an arbitrary existence-safe canonical chart is NOT automatically covered. Each previous pin must have a tracked penalty certificate as below (or a separately verified robust bound). Initially there are no pins, so the first chart is the full actual odd kernel. On a consistent stage, compute a concrete affine reference h0 satisfying (2) and a homogeneous kernel basis G, so h=h0+G z for independent chart phase z. For each prior pin define on any physical word its off-chart violation bit

    d_j(h)=U_j.h+b_j in GF(2),

viewed as the real value 0 or1. Evaluating equation (2) on h+h0 yields exactly the defects s_r and d_j. These are NOT presumed zero on arbitrary legal words.

The projected normal map pi(u)=G^T u maps physical linear forms u to independent chart normals. Its kernel is EXACTLY the binary row span of the equations' homogeneous left sides in (2), since G spans the complete homogeneous kernel. Thus any two concrete forms with equal projected normal have a mechanically verified XOR witness of their difference as a subset of actual parity rows and the previously tracked pin rows. Find one by exact GF(2) Gaussian elimination; store each distinct actual row ID/previous pin index and verify the homogeneous sum. All RHS/phase signs are accounted via h0, not assumed equal after restriction.

Basic off-chart character inequality: if pi(u)=pi(v) and witness sets R,J give u+v = XOR_(r in R) A_r + XOR_(j in J) U_j, then for EVERY physical h,

    |(-1)^(u.(h+h0)) - (-1)^(v.(h+h0))|
       <= 2 [ sum_(r in R) s_r + sum_(j in J) d_j ].        (3)

Indeed the two signs differ iff the XOR of witness defect bits is one; its indicator is bounded by their integer sum. This is a local charge of the exact row-span identity, no global syndrome repair or independence assumption.

## 2. Lift the exact coefficient identity to a robust inequality

At a consistent stage, choose one concrete representative u_a with pi(u_a)=a for every independent chart normal label appearing in the coefficient dictionary or certificate atoms, actual or virtual (pi surjective; exact linear solve). u_0=0. Every projected actual normal from material i has a_i=pi(e_i) for its physical unit form e_i; choose sign sigma_i=(-1)^(h0_i). Define canonical character functions on ANY full physical h by f_a(h)=(-1)^(u_a.(h+h0)), with f_0=1. On the chart they equal chi_a(z). Replace each material term in (1) by sigma_i*f_(a_i)(h) to obtain its canonical polynomial Q_can; on-chart this is exact. For each material identity e_i+u_(a_i) store a witness as in (3), including a_i=0 (constant on chart not necessarily constant off it). Then

    |Qlin-Q_can| <= sum_i (3/2) [sum_(r in R_i) s_r + sum_(j in J_i) d_j].    (4)

Use all actual physical material occurrences here, even those whose signed chart coefficients cancel after grouping: off-chart cancellation cannot be inferred without these equality witnesses. One may group terms with independently verified identical concrete forms, but not drop actual signed material terms solely because their projected coefficient cancels.

For a selected indicator atom I_(U,e) on a rank-r normal subspace U, choose an explicit independent basis a_1,...,a_r of U and its concrete representatives u_(a_l). On ANY physical h these concrete linear evaluations u_(a_l).(h+h0) define a genuine evaluation functional on U (extend linearly from this basis). Let I_tilde_(U,e)(h) be the indicator that this evaluation equals e. It is pointwise 0 or1 and nonnegative on the entire full physical Boolean cube, not merely odd chart. For a∈U let w_(U,a) be the XOR of basis representatives expressing a. Fourier inversion holds on ANY h:

    I_tilde_(U,e) = 2^(-r) sum_(a in U) (-1)^e(a) (-1)^(w_(U,a).(h+h0)).

Its on-chart canonical polynomial I_can is obtained by replacing the concrete form w_(U,a) with u_a in each term; w_(U,a)+u_a lies in the row span (2). For every such identity store a verified witness R_(U,a),J_(U,a). The zero term uses zero representative/empty witness. Applying (3),

    |I_tilde_(U,e)-I_can_(U,e)|
      <= 2^(1-r) sum_(a in U)
            [sum_(r' in R_(U,a)) s_(r') + sum_(j in J_(U,a)) d_j].         (5)

Now an exact chart coefficient identity is given, with nonnegative multipliers,

    gamma * Qlin|chart = beta + sum_alpha lambda_alpha I_alpha ,
    gamma>=0, beta>=0, lambda_alpha>=0.                   (6)

(Ordinary certificate gamma=1.) All Fourier coefficient positions matched exactly, including zero-required virtual labels. Because Q_can and every I_can use the SAME canonical concrete function for each label, coefficient equality on the independent chart makes gamma Q_can=beta+sum lambda I_can an exact identity of these canonical expressions on ANY h, regardless of their off-chart linear dependence. Combine (4)--(5) with nonnegativity of lifted indicators:

    gamma Qlin(x) >= beta + sum_alpha lambda_alpha I_tilde_alpha(h)
                      - sum_r B_r s_r - sum_(previous j) C_j d_j.       (7)

Here the exact rational nonnegative per-row and per-prior-pin charges B,C sum each term's witness weights:

* each physical material i contributes weight (3/2) gamma to every actual row/previous pin in its chosen witness for e_i+u_(a_i);
* each Fourier term at a∈U_alpha contributes weight 2^(1-rank U_alpha) lambda_alpha to every row/pin in its chosen witness for w_(U_alpha,a)+u_a.

All sums finite, independently verifiable by actual row-span witnesses. These are mathematically charged parity constraints, not hidden material flips. If several atoms share the same basis identities one can reuse witness computation; weights still sum with their actual lambda. Formula (7) is a true full-word inequality even though (6) was exact only on the chart. No probabilistic assumption.

For the full raw odd chart without prior pins, legal Qlin<=0 implies

    beta <= sum_r B_r s_r <= (max_r B_r) D.                (8)

Thus any measured positive beta and bounded charge certify a LEGAL allword lower D>=beta/max B_r, unlike a bare odd-objective bound. If beta scales linearly with N and max B_r bounded independently of N, this is a fixed positive legal-gap certificate. No generic scaling/congestion assertion. A finite positive beta with huge charge can give a weak bound, possibly weaker than the trivial integral lower of one.

## 3. Tracked positive unary pin chain: compensate every off-chart pin violation

At each stage t select distinct positive unary atoms from its certificate (6) to impose necessary pins. A chosen atom I_(<a>,e_bad) with lambda_j>0 excludes that phase at any exact target. Use the SAME concrete representative u_a used for its lifted unary indicator to define new tracked equation in original h:

    U_j=u_a,    b_j=(1-e_bad)+u_a.h0  over GF(2).

Then on ANY physical h its lifted unary indicator is exactly the new pin violation d_j(h)=U_j.h+b_j: if evaluation e_bad then d_j=1, otherwise d_j=0. This concrete choice is essential; a different on-chart-equivalent representative need not have identical off-chart defect. If duplicate atoms give identical lifted indicator they may be grouped; do not count one atom weight for multiple unrelated pins. These selected pins preserve exact existence and indeed are necessary for all exact words in the current chart. However for robust lower proof they are allowed to be VIOLATED and paid, not silently imposed. Recompute the next full affine chart (2) with these added equations and verify its consistency/reference.

For stage t let J_t be its newly selected pins and S_t= sum_(j in J_t) lambda_j d_j. For EVERY legal x, gamma_t Qlin<=0. Discard nonselected nonnegative lifted atoms in (7) to obtain the actual full-word inequalities

    beta_t + S_t <= sum_r B_(t,r) s_r + sum_(j introduced before t) C_(t,j) d_j.        (9)

For a final chart certificate with beta_T>0, take J_T empty if desired. There are no previous pin charges at stage zero. This gives several exact ways to compensate them.

**Elementary induction.** Let L_0(r)=B_(0,r). For t>0 and an earlier stage u, put rho_(t,u)=max_(j∈J_u) C_(t,j)/lambda_j (zero if J_u empty). All selected lambda_j positive. Since sum_(j∈J_u) C_(t,j) d_j<=rho_(t,u) S_u, induction dropping nonnegative beta_t gives

    S_t <= sum_r L_t(r) s_r,
    L_t(r)=B_(t,r)+sum_(u<t) rho_(t,u) L_u(r).

For final stage use beta_T<=sum_r L_T(r) s_r <= max_r L_T(r) D. This is exact rational, but may overcharge. If pins are numerous/small coefficient, charge may be huge. It is valid from actual full odd-stage-zero plus only tracked pins; no blanket theorem for arbitrary existence-safe canonical chart.

**Weighted-chain cancellation.** More flexibly multiply inequalities (9) by nonnegative eta_t and choose them so for every pin j introduced at u,

    eta_u lambda_j >= sum_(t>u) eta_t C_(t,j).              (10)

Summing (9) and subtracting right-side pin charges leaves only nonnegative pin terms on left, hence

    sum_t eta_t beta_t <= sum_r [sum_t eta_t B_(t,r)] s_r.

Choose exact rational eta≥0 with every row charge sum_t eta_t B_(t,r)<=1; maximize sum eta_t beta_t by a finite LP. Any feasible result gives certified D>=sum eta_t beta_t on EVERY legal word. This avoids an arbitrary max-ratio recursion and is target-free. Initial certificate coefficients fixed here. If final beta positive, a backwards choice eta_T>0 and sufficiently large earlier eta meets pin cancellation (then rescale all row charges). It recovers an explicit positive lower for consistent finite chains, not a generic useful size.

**Inconsistent tracked chart case.** If adding the tracked equations makes (2) inconsistent, exact binary elimination gives an XOR combination of actual rows and selected pin rows with left side zero and RHS1. For EVERY h the same combination of s_r and d_j has XOR1, hence 1<=sum_(selected rows) s_r+sum_(selected pins) d_j. This valid actual-word inequality can be appended as a final positive-constant stage in the same weighted cancellation scheme. No fake affine reference of an empty chart.

As a weak odd-only corollary independent of witness charges, a threshold T-safe chain can impose only positive unary pins with individual multiplier >T: any odd word with Q3<=T satisfies such pins inductively. If final beta>T, all full odd words have Q3>T. This does not itself say arbitrary legal nonodd gap; (7)--(10) are the stronger off-chart remedy.

## 4. Target-free optimization of witness congestion by exact mixtures

For every required row-span identity (material replacement or atom Fourier term), one can generate a finite list of candidate XOR witnesses whose exact equality is individually verified in the relevant stage equation system. At least one from Gaussian elimination always exists because projected normals agree; additional ones may use different row bases, xor an actual dependency of the augmented equation rows, or any measured special structure. No need know a target or its defects. Reps and atom bases fixed for now. For ANY chosen valid witness, (3) holds pointwise; therefore a convex mixture over witnesses is ALSO a valid upper bound on the same character error. Its charges are expected row incidence, not a random output word. Exact rational fractional witness allocation is permitted, and all resulting inequalities deterministic.

For a single stage with fixed gamma,lambda, give each term nonnegative probabilities p_(term,R), sum over its candidate witness list equal one. Replace each per-row charge by the weighted sum of its witness inclusion probabilities. Minimize maximum actual row charge via a trivial exact rational LP; pin charge can likewise be constrained when prior stages present. This is exact best congestion among mixtures of this explicit witness bank, not over all possible XOR proofs. A common row-basis representation can be included as fallback without assuming it low-congestion.

Stronger joint optimization removes the arbitrary choice of primal atom weights and chain multipliers. For each consistent tracked stage t fix its candidate normal atom bank, canonical representatives/bases, and witness lists. The pin equations (2) and the concrete unary atom representing each new tracked pin are fixed choices, verified as above. Optimize variables gamma_t>=0, beta_t>=0, lambda_(t,alpha)>=0 subject to exact chart coefficient equations

    gamma_t Q_t = beta_t + sum_alpha lambda_(t,alpha) I_(t,alpha),

where Q_t is Qlin restricted to that actual stage. Introduce nonnegative witness-flow variables:

* for material term i at stage t and each valid witness R, f_(t,i,R)>=0, sum_R f_(t,i,R)=gamma_t. Charge each row/pin in that witness (3/2) f_(t,i,R);
* for atom Fourier term (t,alpha,a) each valid witness R, g_(t,alpha,a,R)>=0, sum_R g_(t,alpha,a,R)=lambda_(t,alpha). Charge each row/pin in that witness 2^(1-rank U_alpha) g_(t,alpha,a,R).

Thus all fractional mixture products are already linear witness flows, including zero multiplier cases (then all that term's flows zero). Coefficients signs are handled in the exact chart identity, witness charges use their absolute magnitude. Let B_r be sum actual row charges across stages, and C_j sum all charges of previously tracked pin j in later stages. Let P_j be coefficient(s) of its chosen lifted unary atom(s) at its introducing stage, counted once as in §3. Impose the LINEAR inequalities

    B_r <= 1 for every actual row r,
    C_j <= P_j for every tracked pin j.

Maximize sum_t beta_t over these variables. This finite rational LP jointly optimizes positive indicator certificates, fractional exact witness choices, scaling of each stage score and compensation of earlier violated pins. Any feasible nonnegative solution verifies, by summation of the robust stage inequalities, the actual legal lower

    D >= sum_t beta_t.

The zero solution always feasible; useful positive/linear-scale optimum is not generic. The exact raw score on each stage is the SAME physical Qlin evaluated on its affine restriction, so multiplying by arbitrary gamma_t≥0 preserves the sign inequality for legal words; no hidden change of objective. This LP generalizes the simpler eta_t cancellation in §3 when stage certificates fixed. With fixed finite witness and atom lists it is polynomial in their explicit encoded size by standard exact rational LP; not a proof they are small or that generating all best witnesses is efficient. All material multiplicities, constants, and affine phase RHS retained in verification. If a final affine inconsistency witness is used, add its nonnegative scaled inequality as another fixed type of stage (same charges, positive constant).

One cannot in general assume minimum-cost XOR witness for a relation vector is easily found: pricing over all such binary row combinations is a separate measured problem. In verified tractable special structures (e.g. the earlier native rooted regular-matroid/graphic circulation criterion) one can use an appropriate exact weighted witness oracle; otherwise restrict to explicit candidate lists or independently verified local alternatives. No target-dependent choices required. This theorem also applies to active virtual-cancellation circuit polynomials by lifting their constituent indicators.

## 5. Scope

This is a genuine arbitrary-legal soundness bridge for positive Fourier indicator certificates with explicit row-span witnesses and tracked soft pins, unlike earlier odd-only exact lower bounds. It does not establish a low-congestion witness bank for general native instances, a fixedgap for the prior actual N40320 negative stock, or any new stock run. In particular prior exact rank-two/virtual certificates after untracked necessary/existence-safe canonical restrictions cannot simply be used here; confirm full original odd starting chart and charge every extra affine restriction as above. The robust LP is exact target-free but can have very small bound or zero. Positive answer large enough relative to N would be a real legal fixedgap certificate; failed charge optimization is a measured method boundary. No universal NP/QP/BPP implication.

No new finite controls or raw work. Standard rational LP/row-span arithmetic credited. This theorem supports potential certificate-driven optimization on independently retained actual proof chains, only if their full original row-span provenance is available.

## 6. Explicit bounded-core analytic fixed-gap certificate with max row charge 72

This controlled NO family demonstrates the desired bounded-charge situation of the theorem, not a new hard source or evidence of a general bound. It differs from the preceding growing single projective all-lines + expanding cloud construction: here many FIXED Fano cores are connected by sparse bridges and ordinary constant-size occurrence clouds suffice. No new raw run.

Take m>=2 independent logical Fano cores. Each core i has the seven nonzero labels of its own GF(2)^3, one material per label, and all seven projective line triples (each pair sum plus its two labels). Logical core odd nullity exactly three by the earlier additive functional proof. Each label has degree three in its core. Designate one nonzero label a_i in each. Add one proper row (a_i,a_(i+1),s_i) between consecutive cores, i=1,...,m-1, with fresh distinct bridge material s_i. Logical incidence connected, M=7m+(m-1)=8m-1 rows, degrees at most five (a_i gets at most two extra, s_i degree one). Odd equations uniquely determine bridge normal s_i=a_i+a_(i+1) on the independent 3m-dimensional sum of core duals; all logical labels have distinct nonzero projected normals, because pure core supports independent and each bridge spans its adjacent distinct pair.

Use the 21x proper connected square cubic occurrence completion with three payload copies per row and per-label connected cyclic shift-0/1/2 clouds of 3d clones, d<=5. Clouds have 2d fresh private pairs and 6d actual rows per logical label; parallel clone-edge IDs, if any, distinct. Every clone degree3, every private material degree3, all physical rows proper distinct as in prior proofs. N=21(8m-1)<=168m. In the FULL actual homogeneous odd chart all clones of each label equal, with one independent private split direction per cloud pair. Thus high logical chart exactly as above, all private actual normal signatures distinct from each other and high normals, since their independent group direction is unique and a private partner differs by nonzero high normal. No canonical pins used for this certificate.

For each logical Fano core its all-one odd Q_log polynomial is Q_core=1+6 I_(V_i,0): constant is seven/4, all seven nonzero coefficients three/4, while rank-three phase-zero indicator has constant and all seven coefficients 1/8. Hence three physical payload copies per core give 3+18 I_(V_i,0). All other actual rows (bridge payload copies and cloud rows) have rank-two forbidden phase-zero count-three indicators: a bridge's three distinct nonzero normals sum zero as declared; a cloud's private direction and high normal are independent and its three normals are p,a,p+a. Full physical odd coefficient identity is therefore

    Q3 = 3m + 18 sum_i I_(V_i,0) + sum_(actual noncore row r) I_(plane_r,0).

All multipliers positive and gamma=1. This is a full original odd-chart identity; no uncharged preliminary phase assumptions. We now exhibit explicit witnesses and a bound on the off-chart charges of §2.

Choose one canonical concrete representative e_clone per high logical normal (arbitrary occurrence clone of that label) and for each private normal its actual private material unit form. For actual clone identity e_clone+u_label, use an equality path within its own connected cloud graph: XOR the two group rows (clone_e,p,q),(clone_f,p,q) for adjacent edge-ID clones at a shared cloud vertex, yielding e_clone_e+e_clone_f. Connectedness of cloud implies connected clone-edge adjacency and gives a path (at most 3d-1 links). Sum these actual row pairs along a path; witness remains entirely within that logical label's cloud rows, repetitions cancel mod2. Private normal material identities have empty witnesses by choice of representative.

Core rank-three indicator basis choose its three independent high normals and canonical concrete forms. Each Fourier term relation to the desired canonical high representative is a true logical core relation. The seven core line rows generate its full binary relation kernel (by the previous additive proof); solve it as a subset of those seven rows. Lift each chosen logical relation row by one of its physical payload copies, then replace each occurrence clone in that row by its canonical label representative using the equality path above. This XOR witness lies only in that core's seven logical label cloud families and its own payload rows. No global support is used. Any repeated actual row cancels in the witness subset.

For a cloud count-three indicator choose the independent private p normal and the high normal as basis, with their canonical concrete forms. Basis terms themselves agree with the reps. Its sum term needs u_p+u_high+u_q, witnessed by that actual cloud row (p,q,clone) plus the label-local clone equality path to u_high. Thus only one possibly nonempty term witness and it lies entirely in that label's cloud rows. For each actual bridge payload indicator, basis the two endpoint high normals; the sum term relation to bridge normal is witnessed by this actual bridge row plus equality paths of its three labels (endpoint a_i,a_(i+1), private bridge slack s_i). Again only one possibly nonempty term, and uses no other payload row. This also verifies the exact physical coefficient identities and relation choices without hidden logical row dependencies.

Bound each actual row charge using these witness families. A cloud row of a label with degree d<=5 is used by at most 3d<=15 material equality terms of weight3/2 each; at most 6d<=30 cloud indicator sum terms of weight 1/2 each; at most seven Fourier terms of its single core rank-three indicator (if a core label), each weight 2*18/8=4.5; and at most six bridge indicator sum terms (two adjacent logical bridges times three copies) of weight1/2 each. Bridge slack labels have only fewer of these. Thus its charge is at most

    15*(3/2) + 30*(1/2) + 7*(4.5) + 6*(1/2) = 72.

A core payload row appears only in its own core indicator witnesses, charge<=7*4.5=31.5. A bridge payload row appears only in its own bridge indicator's witness (choose its own row as above), charge<=1/2. Equality material witnesses are entirely cloud-local, never payload. These bounds count each term's witness subset incidence at most once per actual row, so path length/row cancellation cannot increase them. Every actual row's charge <=72, uniformly in m, and all constants explicit.

By (8), EVERY legal physical word therefore has

    D >= (3m)/72 = m/24 >= N/4032.

This is a genuine fixed positive legal-gap bound via explicit robust lifted Fourier certificate, with no generic parity-repair assumption, no expansion cloud theorem needed for these constant-degree cores, no canonical pins, and no new raw lift. The constructed source is connected proper cubic but its base is short-girth; any high-girth conclusion would separately invoke the prior jointly accepted fixedgap/rank lift theorem, not assume the specific local witness congestion survives lifts. It is an easy structured NO control of the robust method, not a claim about arbitrary sources or hardness.
