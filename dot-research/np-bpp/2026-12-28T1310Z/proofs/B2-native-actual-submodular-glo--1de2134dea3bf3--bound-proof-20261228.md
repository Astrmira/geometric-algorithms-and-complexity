# Derivative-neighborhood marginal consistency is exact for globally submodular actual scope sums

2026-12-28 C7. Strengthens pair-overlap cancellation component grouping with a finer exact local LP certificate. Greedy-base slack has a pointwise decomposition into nonnegative functions supported only on pair derivative neighborhoods. Intersection-consistent neighborhood laws preserve that identity without assuming a global joint law. Standard submodular base/Lovász ideas credited. No faster-than-SFM claim; no generic small derivative neighborhood, no arbitrary non-submodular exactness, no raw.

## 1. Actual row scopes, derivative neighborhoods and local marginal LP

On verified actual affine odd chart with independent binary coordinates b (possible fixed common sign gauge), each actual original physical row has true count3 indicator delta_r with actual scope U_r determined by union of its three readout normal supports. All actual rows odd on every chart word; Q3=sum delta_r, W=N/3+2Q3/3. More generally explicit real/rational f_r on same local scopes, sum F, not individually submodular but assume TOTAL F verified submodular when applying exactness. Each actual owner counted once.

For each unordered coordinate pair ij contained in at least one owner scope define derivative neighborhood

    N_ij = {i,j} union union_{r: {i,j}⊆U_r} (U_r\{i,j}).

The full mixed second difference D_ijF(context) is sum of only those terms containing pair ij, hence depends only on context coordinates N_ij\{i,j}. Pairs in no scope have identically zero derivative. Include singleton scopes for every actual parameter coordinate (including any isolated). Every nonempty original scope U_r is contained in at least one neighborhood: if |U_r|≥2 pick any pair inside it; if singleton use singleton. Constants handled exactly.

Build local marginal LP with a full local probability law μ_N on each distinct neighborhood/singleton N, nonnegative and total1. Require for each pair of such scopes that their laws have IDENTICAL marginal distributions on their entire intersection. This is full overlap consistency (may be much stronger than unary BLP), not existence of a global joint probability. Common unary marginal p_i well-defined. For every original owner, define its expected local energy by marginalizing any neighborhood containing U_r; equality on intersections ensures independent of this choice. Objective sum these actual local expectations. Actual full binary assignments give feasible Dirac laws, so LP optimum ≤true discrete minimum. General local laws may be globally incompatible.

Measured max neighborhood size k gives explicit LP O(poly(number of scopes) 2^k) variables/constraints (full intersection tables ≤2^k), exact rational bit complexity polynomial in explicit objective/table data. For k=O(log N) polynomial. No generic small k, no assumption whole pair-overlap components small.

## 2. Pointwise greedy-base slack is a sum of nonnegative neighborhood functions

Fix arbitrary total coordinate order, reindex i=1,...,d. For set X={i:b_i=1}, let A_i={1,...,i−1}, and define greedy increments

    s_i = F(A_i∪{i})−F(A_i).

For a set T not containing i, denote Delta_iF(T)=F(T+i)−F(T). For T not containing i,j, mixed difference

    D_ijF(T) = F(T+i+j)−F(T+i)−F(T+j)+F(T)
             = Delta_iF(T+j)−Delta_iF(T).

Submodularity exactly D_ij≤0 all such contexts.

Telescoping along selected coordinates,

    F(X)−F(empty) = sum_{i∈X} Delta_iF(X∩A_i).

For fixed selected i, start T=X∩A_i and add all missing j∈A_i\X in INCREASING order to reach A_i. Just before adding missing j, T consists of all k<j (either selected initially or already added), and selected k with j<k<i; no j or i or k≥i. For every b define this context regardless of membership of i,j by

    T_ij(b) = {k:k<j} union {k:j<k<i and b_k=1},   j<i.

Then telescoping the Delta_i changes gives exact pointwise Boolean identity

    F(X)−F(empty)−sum_i s_i b_i
      = sum_{j<i} b_i(1−b_j) [−D_ijF(T_ij(b))].                (1)

Check signs: adding a missing predecessor j changes Delta_i by D_ij≤0, so Delta_i(X∩A_i)−Delta_i(A_i) is minus their sum. Factor b_i selects i, (1−b_j) selects missing predecessor; otherwise term0. No assumption on individual local terms submodular.

Every summand on right is nonnegative at ALL binary assignments because global F submodular. Further, if pair absent from all scopes, its derivative identically0. Otherwise evaluation of D_ij depends only on context N_ij\{i,j}; under T_ij some coordinates fixed constants (earlier than j selected, later/equal i absent), the others read their actual b bits. Multipliers b_i,(1−b_j) also in N_ij. Hence each nonnegative summand is an explicit function supported RECOVERABLY entirely in N_ij, irrespective large global dimension, other owner scopes, or global order. This is the key identity; no global joint distribution assumed.

## 3. Local pseudoexpectation preserves identity and proves exactness

For any feasible intersection-consistent local laws from §1, define pseudoexpectation as a linear functional on all functions expressible as sums of functions supported in these scopes. To see well-definedness rigorously, every function on a scope has a unique real multilinear expansion in ordinary binary squarefree monomials prod_{i∈A} b_i. For each subset A contained in any scope, define its expected monomial as actual expectation in that scope. If A also contained in another scope, equality of laws on their intersection implies same value. Thus assign a unique value per monomial and extend linearly; every local function's pseudoexpectation equals its actual local law expectation. Two sums of local functions equal pointwise on full Boolean cube have equal unique global multilinear coefficients, hence equal pseudoexpectation. This argument does not conflate pairwise law consistency with global realizability.

Apply to (1). Left includes original local F=sum f_r, all supported in stored scopes; right nonnegative local summands whose pseudoexpectations nonnegative. Therefore for ANY feasible local laws and ANY order,

    pseudoE F ≥ F(empty)+sum_i s_i p_i.                          (2)

Choose order sorting common unary marginals p decreasing (ties arbitrary). The right of (2) is exact Lovász chain expression

    F(empty)+sum_i p_i[F(A_i+i)−F(A_i)]
        = E_{T uniform[0,1]} F({i:p_i≥T}).

This telescopes to convex combination of chain set F values with coefficients consecutive p gaps (empty weight1−p_max, full p_min), so ≥min_actual F. Thus every feasible LP objective ≥true minimum. Actual assignments feasible give reverse inequality; LP OPT=exact min globally submodular F. One can recover actual minimizer even from optimal pseudo-laws: compute sorted chain of p; expected chain F≤pseudoE F=minimum ⇒ some chain set attains min. Verify actual original chart readouts and rows. No SFM needed for this proof of LP exactness, but SFM itself already polynomial once global submod verified; not claiming this LP faster.

For general non-submodular F, identity (1) still algebraically holds but summands may negative; no exactness follows. Full intersection consistency limited to derivative neighborhoods, not all arbitrary global subsets.

## 4. Applied lower-cone boundary, component-wise version and measured complexity

Suppose choose local signed minorants f_r≤delta_r pointwise, TOTAL F=submodular (global cancellation cone previous note). For any feasible neighborhood laws on true delta_r tables, pseudoE F≤pseudoE Q3 termwise. By §3, min F≤pseudoE F. Thus optimized global minorant lower bound ≤optimum of this derivative-neighborhood marginal LP for true Q3 (a measured stronger local consistency certificate). If true global Q3 itself submodular after checked gauge, equality exact by §3, recover true odd min; Q3=0 iff chart exact target, physical coverage needed for original decision. Outside chart or arbitrary legal near no direct LP distance claim.

There is a useful **component-wise** weaker consistency variant giving an exact sandwich with earlier merged unary-marginal BLP. Build pair-overlap owner graph (two owners share ≥2 parameter coords), components C. Each derivative neighborhood N_ij belongs to one component (all scopes containing its pair); component union V_C. Give separate local laws for neighborhoods within each component; require full intersection consistency ONLY between those belonging to same component, plus common unary marginals p_i across ALL components/singletons. For isolated unary/constant owner handle by its singleton law/constant. If a neighborhood set appears in different components, laws may be separate (common unary only). No cross-component higher moments presumed.

By previous scope theorem, global F submodular iff each component sum F_C submodular. Apply §2–3 identity/pseudoexpectation separately within each component, using order on V_C induced by global order sorted common p. Then pseudoE F_C≥Lovasz(F_C)(p|V_C). Sum equals expectation under one common threshold of global F, hence ≥min F. Thus component-wise weaker LP also exact for true globally submodular sums, and upper-bounds global minorant cone. In contrast to full cross-neighborhood overlap consistency, this precise variant has relaxation sandwich

    L_singleton-unary ≤ L_component-neighborhood ≤ L_merged-component-unary.

First: local neighborhood laws restrict to actual original owner scopes consistently in unary p. Second: any merged component profile law on V_C restricts to consistent neighborhoods inside C, all components need share only unary p as assumed. Full cross-component intersection consistency is stronger than this neighborhood variant; it can be incomparable with unary-only merged-component BLP because different component UNION scopes can overlap on >1 coordinate even though no original owner pair overlap across components. No mistaken inclusion asserted for that case.

This can require much smaller explicit neighborhoods than whole component union even when pair-overlap graph connected. E.g. chain of bounded-size overlapping factor pairs gives large component but local derivative contexts of bounded size; no universal structure claimed. If k measured small, exact table LP polynomial; if huge, direct verified SFM remains appropriate for global submodular case. This is a structural local consistency theorem identifying which nonnegative greedy-slack certificates need which actual neighborhoods, not generic faster SFM or arbitrary CSP tractability.

All actual parent strict controls remain valid: unary BLP can fail in reverse cancellation example because neighborhoods contain disputed pair {a,b} and consistency would detect; this theorem does not claim otherwise. No new raw stock or highgirth claim.
