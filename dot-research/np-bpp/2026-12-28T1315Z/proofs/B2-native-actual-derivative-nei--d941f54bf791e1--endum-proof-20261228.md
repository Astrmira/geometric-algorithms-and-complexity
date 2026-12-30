# Measured non-submodular rounding excess from the exact greedy-slack identity

2026-12-28 C7. Addendum to derivative-neighborhood consistency exactness for globally submodular sums. The same pointwise identity holds without submodularity; its signed derivative contribution measures exact common-threshold excess over the local LP. Gives deterministic actual near rounding if this measured excess is small, no residual term drops and no generic small-excess assumption. No raw.

## 1. Actual row objective and measured local consistency LP

Use verified actual target-covering affine odd chart on independent bits b, possible sign gauge or target-safe restriction, for proper square cubic N divisible3. Actual original row count3 indicators delta_r with measured parameter scopes U_r, actual Q3(b)=sum_r delta_r(b), all original rows odd. Hence W=N/3+2Q3/3, exact iff Q3=0. No submodularity assumed in this addendum.

For each coordinate pair ij appearing in at least one original owner scope, build derivative neighborhood N_ij={i,j} union all scopes containing both (equivalently include context union N_ij\{i,j}). Include singleton scope laws. Solve exact rational local marginal LP with full probability tables μ_N and overlap marginal equality of all intersections, objective sum of actual delta_r expectations (scope contained in a neighborhood or singleton), exactly as previous proof. Or use its component-wise internal-overlap plus common unary variant; all statements below apply componentwise then sum. Measured max neighborhood size k gives explicit LP poly(number scopes,2^k,input), polynomial when k=O(log N); no universal k. Let L optimal LP objective and μ an exact optimal collection, p_i common unary marginals.

Actual assignments feasible, so 0≤L≤OPT_odd:=min_chart Q3. In particular on a true exact YES surviving this chart, L=0. L>0 rules out exact on chart (necessary target coverage for original decision). Without submodularity LP need not exact.

## 2. Signed identity gives exact common-threshold expectation

Reindex coordinates i=1,...,d by decreasing p_i (arbitrary deterministic tie order). Let F(b)=Q3(b), greedy increments s_i=F([i])−F([i−1]) on prefix sets. Write mixed derivative D_ijF(T)=F(T+i+j)−F(T+i)−F(T+j)+F(T). For j<i define context T_ij(b)={k:k<j} union {k:j<k<i,b_k=1}; i,j excluded. Previous pointwise telescoping identity, valid for ANY F as sum local functions and no sign hypothesis, states

    F(b)−F(empty)−sum_i s_i b_i
       = −sum_{j<i} b_i(1−b_j) D_ijF(T_ij(b)).                 (1)

Each summand supported entirely on N_ij: derivative depends only on original terms containing pair and hence their context neighborhoods; substitution T fixes or copies only those coordinates. Pairs absent all scopes derivative0. Actual local laws with overlap consistency define well-defined pseudoexpectation of all scope-supported functions via unique squarefree coefficient expansion (previous proof). In component-wise variant apply (1) separately to each pair-overlap component with induced sorted order, common p; every derivative and corresponding local summand stays within its own component's moment functional.

Compute measured rational signed excess

    E := sum_{j<i} pseudoE_mu[ b_i(1−b_j) D_ijF(T_ij(b)) ].      (2)

Use actual neighborhood marginal and explicit actual derivative table, not fabricated global joint distribution. Formula (1) gives EXACT equality

    L + E = F(empty)+sum_i p_i s_i
          = E_{T uniform[0,1]} F({i:p_i≥T}).                   (3)

Last equality standard sorted-prefix consecutive differences, true for arbitrary set function (chain expression, no convexity requirement). In component-wise case sum component chain expressions equals same global threshold expectation because all components share p. Thus E is exactly the expected actual threshold cost minus LP optimum. At an exact LP optimum, E≥0: every actual threshold subset is an attainable chart assignment of cost≥OPT_odd≥L. For nonoptimal arbitrary pseudo-laws equality (3) still holds with their objective value, but E need not be nonnegative.

Choose lowest TRUE F among sorted threshold chain candidates (d+1 prefix sets including empty and full). At least one has value≤expectation L+E, even when some chain intervals zero due to ties (can choose minimum of all prefixes; any minimizing prefix actual). Compute actual physical readouts/rows for returned word; no final approximate objective. Consequently

    Q3(output) ≤ L+E ≤ OPT_odd+E.                               (4)

This returns actual additive E approximation measured from LP laws themselves. If globally submodular, D_ij≤0 ⇒ E≤0, together with E≥0 gives E=0, reproducing exact previous theorem. If not submodular, E may be large; no generic small-excess or random typical bound.

## 3. Optional positive curvature/discordance bounds and certificate-aware choice

The signed E in (2) is exact, possibly smaller than dropping negative contributions. A nonnegative sufficient upper bound is

    E ≤ sum_{j<i} E_{μ_Nij}[ b_i(1−b_j) max(D_ijF(T_ij(b)),0) ].

If a verified uniform positive derivative bound lambda_ij≥max_context max(D_ij,0) known (exact table/maximization or conservative explicit absolute coefficient/table upper), then

    E ≤ sum_{j<i} lambda_ij μ_{ij}(b_i=1,b_j=0).

This uses actual pair marginal (scope N contains pair). Ordered p_j≥p_i, common threshold has no such inversions except tie intervals zero; pseudo-law inversion may be positive. Either direct exact context evaluation or these upper bounds provide an independently measured rounding certificate. No independence of pair laws assumed. Unlike worst-case high-support objective pay, a derivative can be large at contexts never massed by local laws or canceled signed in E, so the certificate sometimes much smaller; no uniform comparison guarantee.

If desired, after one optimal μ fixes a sorting order π, keep LP restricted to optimal objective L and p ordered according to π. For that FIXED order, the summands defining E in (2) are fixed explicit local tables, so minimize their total expectation by another exact rational LP on this nonempty face (the original μ feasible). This can only improve measured E within that order, no global optimal order claim. May also relabel by any verified coordinate gauge (bijection of chart and corresponding local law profiles, value L invariant), sort new marginals, evaluate true chain and E, choose best over tested options; no arbitrary efficient gauge search. Every resulting threshold candidate actual, independent of certificate success.

## 4. Actual legal near and decision scope

On true exact YES with target coverage, L=0, so actual odd returned chart word Q3≤E. Since all original physical rows odd, 3W=N+2Q3, W≥N/3 integer. Delete exactly W−N/3 selected actual material IDs; now legal W=N/3. Every deletion toggles at most3 original row parities, initial parity defect zero, so actual legal defect

    D_legal≤3(W−N/3)=2Q3≤2E.                                   (5)

Full original row counts and legal W verified. More generally D_legal≤2(L+E) for actual returned chart candidate. For fixed gap epsilon, if measured E<epsilon N/2 and true target coverage, algorithm with measured efficient neighborhood LP gives exact-YES vs all legal D≥epsilon N promise solver on such measured cases. If resulting actual legal D<epsilon N, excludes gap NO; if E bound and coverage hold but no near output possible, exact YES ruled out under promise. If L>0 exact NO independent of E. If L=0 and E too large, criterion may fail, not generic NO; actual output still a verified near/ordinary legal candidate whose defect can report. Outside promise no exact YES from near D>0.

This is a measured rounding-excess guarantee, not a new general dense/SA approximation theorem or arbitrary native solver. No generic small neighborhoods, small positive mixed derivatives, or small E. Standard chain threshold rounding and prior local consistency proof credited.
