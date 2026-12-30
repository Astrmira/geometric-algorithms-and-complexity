# Measured gauge acquisition for local-LP threshold rounding, and zero excess without global submodularity

2026-12-28 C7. Extends previous exact signed greedy-slack rounding certificate. Mechanically converts a verified LP law's positive-derivative upper bound into an explicit nonnegative pairwise objective on gauge bits, eligible for prior measured Ising/graph backends. Gives strict analytic actual canonical-chart YES where no sign gauge makes true objective submodular yet measured law yields zero rounding-excess certificate with every free marginal half. No generic favorable law/gauge/excess or raw/girth claim.

## 1. Actual measured LP laws and derivative extrema

Use verified actual affine odd chart (target coverage/existence-safe separately justified), independent original chart bits b∈{0,1}^d. Actual physical count3 objective F=Q3=sum original row indicators, all chart words odd. Actual scopes U_r and derivative neighborhoods N_ij from previous theorem. Solve exact measured neighborhood local-consistency LP (full overlaps or component-wise internal overlap + common unary), obtain optimum L and local laws μ, common unary p_i, pair joint q_ij=Pr_μ[b_i=b_j=1] for every pair ij occurring in an actual owner scope. Pair law available in actual N_ij. For nonoccurring pair derivative identically0, omit. L≤min_chart Q3 and L=0 on actual exact YES; no generic local exactness assumed.

For each interacting pair define actual mixed derivative function D_ijF(context). Obtain VERIFIED nonnegative bounds on its positive and negative ranges

    lambda_ij^+ ≥ max(0,max_context D_ijF),
    lambda_ij^− ≥ max(0,−min_context D_ijF).

Can compute exact extrema by enumeration of its measured derivative context N_ij\{i,j} (explicit neighborhood LP already has these scopes), or other safe conservative bound. No arbitrary efficient derivative extrema claimed when neighborhoods large. Gauge g∈{0,1}^d replaces actual original b by b'=b+g mod2, bijective chart; map all local laws by coordinate complement, preserving overlap consistency, TRUE objective values under corresponding relabel and same optimum L. Mixed derivative after gauge satisfies

    D_ij F^g(context') = (−1)^{g_i+g_j} D_ij F(original context).

Because flipping one of the pair exchanges its two finite-difference phases, sign flips; complementing other coordinates only bijects contexts. Thus valid positive derivative upper bound is lambda^+ for same gauge bits, lambda^− for different bits.

## 2. Exact pair inversion formula and nonnegative gauge objective

For any gauge, sort its unary marginals decreasing as in threshold rounding. The pair inversion probability entering the previous positive derivative upper certificate is probability that the smaller-marginal of the pair is1 while earlier larger-marginal bit is0. It equals

    min(p'_i,p'_j) − q'_{ij},

regardless tie order (same expression). Here p',q' actual complemented local law. In ORIGINAL pair law define nonnegative numbers

    A_ij = min(p_i,p_j) − q_ij,
    B_ij = q_ij − max(0,p_i+p_j−1).

Nonnegative by Fréchet bounds for binary pair law. If neither bit complemented, inversion probability A. If both complemented, p'=(1−p_i,1−p_j), q'=Pr[00]=1−p_i−p_j+q, hence

    min(1−p_i,1−p_j)−q'
      =1−max(p_i,p_j)−(1−p_i−p_j+q)
      =min(p_i,p_j)−q=A.

If only i complemented, p'=(1−p_i,p_j), q'=Pr[01]=p_j−q, hence

    min(1−p_i,p_j)−q' = q−max(0,p_i+p_j−1)=B.

Complement only j similarly. Thus inversion probability depends ONLY on relative gauge parity g_i+g_j, not all other gauge bits or sorted marginal order. A+B=min(p_i,p_j)−max(0,p_i+p_j−1) (pair ambiguity width).

For mapped law in gauge g, previous exact signed greedy-slack excess E(g) is measured, nonnegative on optimum LP, and obeys

    E(g)≤ U(g) :=
       sum_{interacting pairs ij}
        { lambda_ij^+ A_ij   if g_i=g_j,
          lambda_ij^− B_ij   if g_i≠g_j } .                      (1)

Proof: E sum of expected b'_later (1−b'_earlier) D_ij^g at fixed order contexts; each derivative upper bounded by corresponding lambda, multiplier nonnegative, pair law expectation exactly A/B above. Negative true derivative contributions may make E smaller, so U sufficient not exact.

(1) is explicit NONNEGATIVE binary pair objective on gauge variables. All coefficients measured rational from actual local pair laws and verified derivative bounds. Take per-edge minimum constant and residual nonnegative difference weight preferring equality or inequality; standard signed Ising/weighted Max2LIN objective. Prior measured exact treewidth/planar/graphic/signed graph or dense approximation backend applies where separately verified, no generic poly optimizer of arbitrary signed graph. Any computed gauge remains valid; recompute actual U and preferably exact E and actual chain output. Approximate gauge optimizer only changes what measured upper bound achieved; no target loss.

Zero optimum U can be tested simply: every edge must have min(same,different) cost0; if one phase only zero, impose its equality/inequality by signed DSU; both zero unrestricted. If consistent choose gauge achieving U=0. If all zero-cost phase equations contradictory or edge positive minimum, method cannot certify zero; NOT native NO. Positive weights need not be solved generically. Note A=0 iff maximal positive pair correlation q=min, B=0 iff minimal q=max(0,p_i+p_j−1); so local inversion structure can yield zero bound even with positive curvature in chosen gauge or no globally submodular gauge.

## 3. Measured rounding result and actual legal trim

For chosen gauge g, map actual optimum LP laws, sort transformed p, use previous exact threshold identity: global true Q3 chain expectation = L+E(g), select best actual prefix assignment, undo gauge, physically verify. Then

    Q3(output) ≤ L+E(g) ≤ L+U(g),
    E(g)≥0.

If U=0, E=0 and LP L equals actual optimum chart Q3 (even without globally submodular function); exact chain recovery by certificate. If true YES, L=0, so Q3≤U. Since original actual chart outputs fully odd, 3W=N+2Q3, arbitrary trim deleting W−N/3 actual materials makes legal and toggles ≤3 original row parities per deletion. Thus

    D_legal ≤2Q3 ≤2U(g)   on true YES

(or 2[L+U] generally measured). Under target coverage and verified U<epsilon N/2, measured efficient LP/gauge stages yield promise near solver on those cases. No generic small U, favorable gauge/LP solution, or signed graph property. If criterion fails, only method failure, not native NO. L>0 already excludes exact under coverage independently.

## 4. Strict actual zero-U control with all marginals half and no global submodular gauge

Analytic positive logical source for t≥1. Shared F,G,H,P and force rows (F,G,P),(F,H,P),(G,H,P) fix F=G=H=0,P=1 at every exact target; odd force permits equal FGH but exact needs zero, so pin necessary. For each module fresh a,b,c,bbar,u,v and three proper distinct rows

    (b,bbar,F), (a,bbar,u), (u,c,v).

Every label occurs, connected via F, M=3t+3 logical rows. Force-pinned odd equations give independent a,b,c, bbar=1+b, u=1+a+bbar=a+b, v=1+u+c over GF2. Actual logical count3 energy per module

    E_log = a(1−b) + (a xor b)c.                                (2)

Complement row and force exact; defining row bad iff a=bbar=1, last iff u=c=1. Both assignments (a,b,c)=000 and111 give E_log=0 (explicit true row counts exact), so easy YES. In spins,

    a(1−b)=(1−z_a)(1+z_b)/4,
    (a xor b)c=(1−z_a z_b)(1−z_c)/4.

Thus sum has nonzero pair ab coefficient −1/2, nonzero cubic abc coefficient +1/4, and NO pair ac or bc coefficient. For either missing pair, its cubic derivative is nonzero mean-zero character of remaining bit, both signs. By previous exact mixed derivative sign theorem, NO coordinate gauge can make module energy (2) submodular. Sum modules independent after force pins, same obstruction persists in global objective. This is a true no-global-sign-gauge condition, not just dominance failure.

Compile source by previous explicit 21× occurrence-cloud compiler: 3 clones per original occurrence, A_i/B_i private split groups each pair, clone j in occurrence i two internal rows on A_i and B_{i+j mod degree}, one actual payload copy. Groups connected via j0,1; proper distinct physical rows, all degree3, connected source→connected physical. N=21M=63t+63. Odd internal common-pair equations force all logical-variable clones same phase. For each phase X, canonical affine private pair (1−X,0) minimizes group pair count under required parity, internal rows exact, payloads reproduce logical odd counts. Every physical exact target projects to logical exact and necessary force pins, every logical exact assignment canonical lift; selected subchart existence-safe, objective-preserving split elimination per phase, independent rank3t. True physical

    Q3_phys=3 sum_i E_log,i,    W=N/3+2 sum_i E_log,i.

No growing-girth claim or arbitrary raw parser; explicit analytic chart.

Give actual local LP laws by product across modules of the fair mixture of the TWO logical exact states 000 and111, restricting to each actual parameter neighborhood; all actual chart material readings via canonical affine formulas. This is even a genuine global law on exact chart words, hence LP objective L=0. Every parameter unary marginal1/2 (no deterministic free bits), every interacting pair lies in one module and q_ij=1/2 (both selected exactly in state111). Thus A_ij=min(1/2,1/2)−1/2=0 for every interacting pair, B=1/2. Identity gauge g=0 yields U=0 regardless positive derivative ranges. Common threshold at p allhalf gives all modules simultaneously000 or111, both physically exact. Measured rounding certificate zero even though NO globally submodular gauge exists on this chosen chart.

If desired mechanically acquire such law by fixing p_i=1/2 and q_ij=1/2 in exact neighborhood LP optimum face (linear equalities; feasibility witnessed analytically here, no target word used as algorithm input). Any such feasible optimum law meets A=0. This is a measured law acquisition condition for this specific family, not generic guarantee these constraints feasible, not claim arbitrary LP optimizer returns that law. Easy YES, no solver hardness; strict method distinction of zero-rounding certificate from global sign-gauge criterion.

No new raw stock or generic small bound. Earlier signed graph optimization and threshold rounding credited.
