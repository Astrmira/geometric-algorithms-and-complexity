# Exact private failure-function rank, low-dimensional weighted interaction menus, and mechanical boundary/pay acquisition

2026-12-27, NAV. Pure finite ordinary signed source mathematics. Builds on the actual private-region weighted exterior prefix chain/grid and exact opposite-pair projection theorems. The new parameter is the exact affine dimension of the PRIVATE CLAUSE FAILURE VECTORS, not the affine dimension of satisfying raw words, not a real coordinate chart of original B2, and not a guessed low-rank moment. It is mechanically computable by exact rational covariance under the entire private Boolean cube. Gives exact true internal profile menus, exterior summary compression independent of number of chains, optional actual selector substitution, and monotone boundary/pay rank acquisition. Also a grouped version conditional on actual private component menu oracles. Explicit full-rank and low-rank limitations. No stock rerun, no general NP inclusion. Per root direction save this proof in shared local research notes only; no Space or external publication action.

## 1. Actual region and private failure functions

Fix a set R of actual normalized ordinary signed clauses, with nonnegative actual row weights w_i. For a local region in a larger actual source, let I be private raw variable IDs whose occurrences are wholly within the region (possibly choose a subset of such labels), and let X denote every other label occurring there, exterior. There is exactly one real shared raw bit for every exterior label. Normalize repeated literal signs, delete tautological rows as always satisfied, and record empty full rows as constant failure. Keep distinct row IDs, including identical clauses, unless explicitly aggregating their weights with true ownership. Initially proper OR3 or after earlier exact row/component projections, arbitrary finite arity.

Split each row C_i = A_i ∨ D_i into its actual private and exterior literal disjunctions. Empty disjunction is identically false. Define on actual private Boolean words h∈{0,1}^I
    a_i(h)=1[A_i(h) false],
and on actual exterior words y
    b_i(y)=1[D_i(y) false].
Then the genuine weighted failure of row i under the two words is w_i a_i(h)b_i(y). Thus the exact local response is
    f(y)=min_{h} Σ_i w_i a_i(h)b_i(y).
No requirement of internal satisfiability, no known target, and no restriction to one reference assignment. Every possible private word is allowed; the minimization itself returns its real witness when needed.

The same objective is well-defined for ANY formal row activation vector b∈{0,1}^R, as in previous exterior prefix grids. Those formal vectors may not all be realized by an exterior word. We retain this distinction throughout.

## 2. Exact affine rank of the PRIVATE FAILURE PROFILE, by rational covariance

Let a(h)=(a_i(h)) over all actual private rows. Define
    P = {a(h): h∈{0,1}^I} ⊆ {0,1}^s,
    r = dim_Q aff(P),            s=|R|.
The dimension is the true actual profile affine dimension, NOT the dimension of raw assignments satisfying all private clauses. We are describing cost interaction, including infeasible/failed private clauses.

Compute this rank without enumerating any private word. Use uniform independent raw private bits. For each normalized non-tautological private disjunction A_i, failure occurs iff its ACTUAL literal-falsity pins all hold, hence
    μ_i=E a_i = 2^{−|vars(A_i)|}.
An empty private clause has μ_i=1; a tautology, if retained, has identically zero feature. For two actual rows i,j, their joint failure moment is
    E[a_i a_j] = 0 if their combined real falsity pins conflict,
                2^{−|vars(A_i)∪vars(A_j)|} otherwise.
This is mechanically checked by literal IDs/signs, even for wide clauses. Let
    Q_ij = E[a_i a_j] − μ_i μ_j.
Exact rational matrix, bit lengths polynomial in total private-label count and input clause size; denominators powers of two.

Claim rank_Q(Q)=r. Indeed for any rational vector c,
    c^T Q c = E[(c·(a(h)−μ))²] ≥0,
and because the uniform cube has FULL support, equality iff c·(a(h)−μ)=0 for EVERY actual h. Thus ker Q is exactly the annihilator of the entire tangent span of true profile differences (μ is an actual affine combination of the profiles). This proves equality of ranks over Q (equivalently R). No numerical eigenvalue threshold or low-rank approximation. Exact Gaussian elimination suffices.

Choose r actual row coordinate indices J with Q[J,J] nonsingular, e.g. by independent-column pivots (PSD covariance guarantees the corresponding Gram principal submatrix of independent centered coordinate functions is positive definite). Then for each actual row i there exist exact rational coefficients α_i, β_i such that for every private word
    a_i(h)= α_i + Σ_{j∈J} β_{ij} a_j(h).
For example β_i = Q[i,J] Q[J,J]^{-1}, α_i=μ_i−β_i μ_J. The centered residual variance is zero by exact rank (or its coefficient functional annihilates the covariance range); full support yields pointwise equality. Therefore the r BINARY actual basis failure coordinates determine the entire actual failure vector. In rank-zero case every coordinate is constant, choose any real private word; there is exactly one profile.

This is a mechanical exact low-dimensional interaction certificate for the actual private failure functions, including arbitrary long disjunctions after projection. It does not require knowing a satisfying word or any optimal exterior state.

## 3. Complete feasible profile menu, without enumerating all private variables

The 2^r nominal binary basis patterns may not all be realizable. Do not replace actual support by its affine hull. We can certify the EXACT feasible menu with real positive witnesses in 2^{O(r)}poly(s+|I|) time.

For a proposed pattern t∈{0,1}^J:
* Each t_j=1 means A_j is false: impose its complete actual signed literal-falsity pins on private raw variables. If contradictory, impossible.
* Each t_j=0 means A_j is true: require its genuine ordinary private clause. Substitute the previously imposed pins, drop satisfied clauses, remove false literals. If an empty required-true clause remains, impossible.

There are at most r remaining required-true clauses on unpinned private bits, of any arity. Decide exactly and construct one real word by inclusion-exclusion. Count all assignments satisfying the required clauses: start with 2^d for d remaining private bits, and for every subset T of the at most r required clauses subtract/add the number of assignments falsifying all its clauses. This latter event just imposes their actual combined literal-falsity pins; count is zero if contradictory, otherwise 2^{d−number newly fixed labels}. Thus exact signed integer inclusion-exclusion over ≤2^r subsets, counts have O(|I|+r) bits (or smaller bound if reducing intermediate sums). A positive exact count certifies feasibility. Construct a witness by self-reduction: for each still-unfixed actual private label, test bit0 with the same exact counting procedure, choose it if positive, otherwise choose bit1; at least one extension exists. This is polynomially many 2^r queries. Each witness is checked on the actual basis clauses and ALL private failure rows. No false negative parity query or numerical assumption.

Enumerate all 2^r patterns. For each feasible one record its actual witness h_t and entire actual profile a(h_t), either evaluating all rows or reconstructing via the verified affine formulas and checking. The menu `M` contains EXACTLY all distinct real private failure profiles: any genuine word has its own basis pattern, and injectivity of that projection was proved. Different witnesses with same profile need not be saved. Total time 4^r poly(s+|I|, input bit length). There is always at least one real private word (cube nonempty), even if no private word satisfies all rows, so menu nonempty.

The exact conditional local cost and backfill now are:
    f(y) = min_{a∈M} Σ_i w_i a_i b_i(y),
choose its saved private word. This holds for any exterior word or formal row activation subset. It is an exact finite menu of actual internal responses; no rank-based acceptance of nonexistent internal patterns.

## 4. Exemplar summary compression of arbitrarily many exterior chains

Choose r+1 affinely independent actual profiles a^0,...,a^r from the exact menu (Gaussian rank test), with their actual private witnesses h^0,...,h^r. Every profile a∈M is an affine combination
    a = Σ_{j=0}^r λ_j(a) a^j,   Σ_j λ_j(a)=1,
with mechanically computed exact rational coefficients (solve in r basis coordinates plus constant). Coefficients can be negative; they are just identities of true finite profile vectors, not probabilities. Do not infer convex realizability from them.

For any actual exterior word y, or formal subset of active rows, define the INTEGER exemplar objective sums for integer original row weights:
    C_j(b) = Σ_i w_i a_i^j b_i,   j=0,...,r.
Each uses actual binary failures from ONE genuine private word, not large rational rank coefficients. Let W_total=Σ_i w_i. Then 0≤C_j≤W_total. For every possible active vector,
    min_{a∈M} Σ_i w_i a_i b_i
      = min_{a∈M} Σ_j λ_j(a) C_j(b).
This is exact cost compression to r+1 count coordinates even if the number of distinct exterior scopes/chains is enormous. The affine combinations may evaluate negative on fabricated summary coordinates, but on any genuine active row vector their values equal true nonnegative cost for the corresponding actual private word. We use summaries only from actual rows/formal subsets, and save the realizing private witness for the minimum.

If exterior scopes happen to have a chain partition of size b_ext (not assumed small), each chain prefix contributes its vector of r+1 exemplar sums, computed by straightforward cumulative actual row weights. Across ALL chains, formal grid summaries are sums of one vector per chain. A deterministic integer-sum DP computes their entire attainable summary set and exact local optimum/witness per summary in time
    2^{O(r)} · poly(s,n) · (W_total+1)^{r+1}
(up to polynomial per-chain transitions and coefficient arithmetic). Indeed there are at most (W_total+1)^{r+1} integer coordinate tuples; start zero and convolve the actual finite prefix-vector list for each chain. Each stored sum is witnessed by some formal grid prefix vector, which may not be induced by any single exterior word. It is NOT accepted as an exterior assignment. Given a real y, calculate its actual r+1 exemplar sums, lookup or directly evaluate the menu min, and backfill genuine internal witness. This provides exact cost-table compression independent of b_ext, unlike explicit grid of ∏_ell(s_ell+1) states. One can also store only on-demand private response for queried actual exterior words; the count-summary is sufficient for any outer backend able to maintain actual values.

For bounded nonnegative integer weights (unit physical rows especially), W_total polynomial in input, so r=O(log N) gives time N^{O(log N)} for this count table, irrespective of chain antichain width. Arbitrary enormous binary weights yield pseudopolynomial range; rational weights can be scaled with explicit resulting W_total bound. No hidden bound on rational coefficient numerators is needed for state count because coordinates are true exemplar costs, not a chosen rational coefficient basis of rows. Their exact affine coefficients can be computed with polynomial rational bit complexity on 0/1 basis profiles, standard finite determinants.

This does NOT by itself optimize the exterior source: formal grid summaries may be unrealizable by one global exterior bit assignment, and exterior labels can interact with arbitrary other regions. It is an exact compact response/feature law for use in a suitable actual exterior solver. In particular do not take the minimum over all nominal summaries and call it a satisfying source word. If a small exact outer enumeration or other verified outer DP is available, evaluating these exact local response costs and saving actual internal witnesses yields correct global weighted optimum.

## 5. Explicit exact selector replacement (ordinary clauses with actual small menu)

A separate use of the complete menu requires no exterior chain structure. Replace the private variables of this region by r fresh selector bits z indexed by the actual chosen basis failure rows. They represent the r-bit pattern only, not copied raw labels. For each INFEASIBLE t∉T, add a hard clause (z≠t), meaning OR of the r bit-difference literals, false exactly on that pattern. For each feasible t with actual stored profile a(t), and each row i with a_i(t)=1, add weighted guarded exterior clause
    (z≠t) ∨ D_i
of weight w_i. Rows with a_i(t)=0 need no guard term. Normalize tautologies/empty rows exactly. This is ordinary signed clause representation, size at most O(2^r s) rows, arity can be r+|D_i|. On a feasible actual selector t, only its own guarded terms can fail and exactly reproduce the true original cost of saved private word h_t; every other pattern guard true. Thus exact region optimization equivalence, including exact SAT for positive weights. Standard truth-table selector encoding, but menu here is mechanically acquired from true low-rank actual functions, not given by a hidden target or inferred from an overapproximate affine chart.

For finite weighted optimization (rather than separate logical hard constraints), give invalid-pattern clause weight Λ>W_total. Any invalid selector value fails exactly its own pattern-exclusion clause and no feasible-profile guards; replacing that selector locally by ANY feasible profile leaves all exterior bits unchanged and costs ≤W_total instead. Thus any invalid selector can be repaired independently with NONINCREASE of projected cost before actual private backfill. No false low-cost acceptance. With unit original weights use actual integer weights or explicit tracked multiplicities; weighted output is not automatically the original fixed occurrence promise. The exact original row failures are checked after reconstruction.

This eliminates all private raw variables from the outer problem, replacing them by r selector bits plus the explicit menu guards. It may increase symbolic row count and arity, and selector choices across MANY regions may still be globally difficult. No generic fast solver claim. Use if private variation rank small and actual exterior solver can exploit resulting structure. If r=0 no selector needed, one constant true profile.

## 6. Genuine monotone rank acquisition by exterior moves and actual paid row deletions

Fixed region R with its true private label set I, but one may choose to MOVE some private actual raw labels into the exterior interface (not pin their values), and may pay/delete some actual rows. This replaces an internal high-rank response by more exterior variables and/or a relaxed region. We prove exact rank monotonicity and a mechanical multicover witness acquisition.

### Rank monotonicity under moving labels outward

Let Z⊆I be moved to exterior; remaining private domain I'=I\Z. For retained row i, new internal failure indicator a'_i(h') is the product of falsity pins only of the literals whose labels remain internal. Let d_i=number of that old private clause's actual literal labels in Z (normalized distinct). Under uniform independent raw bits z of moved labels, for EVERY fixed h'
    E_z a_i(h',z) = 2^{−d_i} a'_i(h').
Therefore
    a'(h') = D E_z a(h',z),   D=diag(2^{d_i}).
Each conditional average is a true affine/convex combination of actual original profiles, lying in old aff(P). Multiplication by this fixed invertible diagonal map cannot raise affine dimension. Thus new raw-profile affine rank is ≤old rank. Deleting actual row coordinates also cannot raise rank. Repeated exterior moves/deletions preserve monotonicity, irrespective of unknown outer values; this is a fact of private PROFILE functions before external costs, not of satisfying affine charts. No recomputing a guessed target subspace.

This argument applies to the raw individual-row failure coordinates; do not automatically extend it to grouped cost functions below, since grouping can split or cancel terms.

### Independent actual row witness with variable/row token coverage

Assume original maximum row arity a and raw variable occurrence cap d≥1 in this region (proper OR3 a=3, exact-five d≤5; after wide projections use the actual measured bounds). A hidden comparator moves some actual private variables to exterior and deletes some actual rows, achieving raw private profile affine rank ≤r. Assign nonnegative costs to each variable move token and row deletion token, with optional protected tokens (cannot choose). Start from actual region and no additional moves/deletions. Set integers r≥0, ℓ≥1, K=r+ℓ−1.

At a current state, if exact covariance rank exceeds K, take B of r+ℓ actual independent centered failure function rows, by Gaussian on current Q. Let witness W consist of:
* those actual row deletion tokens in B;
* every still-private actual label move token occurring in those rows' CURRENT private literal scopes.
Then |W|≤(a+1)(r+ℓ).

Every hidden comparator must hit at least ceil(ℓ/d) distinct tokens of W. Proof: apply its moves/deletions in UNION with those already selected by our current state. By monotonicity this union still has rank≤r (because it is an additional restriction of comparator's rank≤r state). If an independent row in B is neither deleted by the comparator nor has any of its still-private labels moved by it, that row's current private failure function is literally unchanged by the additional moves/deletions. Removing other unused coordinates from the private cube does not change any linear independence of that collection of functions (they depend only on their own scopes; every assignment of those scopes still exists). Hence at most r of B can remain unaffected, so comparator affects at least ℓ actual rows of B. Each selected row token affects just its own row, and each selected label token hits at most d actual B rows by true occurrence count. Therefore ≥ceil(ℓ/d) comparator tokens from W. This is valid against an ORIGINAL comparator, not just one extending our choices; monotonic union justified that distinction. An independent row could lose more than one occurrence, but it is counted as affected once, giving the necessary lower bound. It is not claimed that affecting ℓ rows is sufficient for low rank.

### Deterministic bicriteria acquisition

Standard priced witness primal-dual:
remove allowed zero-cost tokens immediately (monotonicity makes this safe structurally), maintain residual token costs. On any rank-violating independent witness W, raise dual y_W by minimum residual cost of an allowed token in W, subtract from those allowed W tokens, perform at least one now-tight actual row deletion or exterior move. If there is no allowed token, comparator impossible with stated protection (not source SAT NO). A zero raise still deletes a token. Rank recalculated mechanically by covariance of current true scopes, repeat at most n+s token events.

Each allowed token pays at most its input cost across all prices; if performed it is tight and absent from later witnesses. Final total cost ≤(a+1)(r+ℓ) Σ_W y_W. Every rank-r comparator incurs ≥ceil(ℓ/d) Σ_W y_W, because it hits that many actual tokens of each witnessed set and per-token prices feasible. Thus
    cost ≤ [(a+1)(r+ℓ) / ceil(ℓ/d)] OPT_r,
and final exact measured rank ≤K. For r≥1, choose ℓ=r: rank≤2r−1 and factor ≤2d(a+1). For r=0, ℓ=1 gives rank0 and factor≤a+1. All row payments and label moves are actual unique token IDs, not counted once per occurrence or repeated witness. Costs nonnegative and protected allowed-token scope explicit. Exact calculation polynomial (polynomially many true rank oracles). No known target or minimum comparison set needed.

Concrete conditional bicriterion: if a hidden comparator moves ≤k labels and deletes≤q unit physical rows to achieve rank≤r, choose row cost1 and move cost q/k (k,q>0). With C=2d(a+1) for ℓ=r≥1, output moves≤2Ck, paid rows≤2Cq, rank≤2r−1. For k=0 protect move tokens; for q=0 protect row tokens; use corresponding one-type bounds. Under fixed bounded a,d, rank budget O(log²N) yields exact private profile menu QP via §3; outer problem contains just actual moved labels plus prior exterior, no unknown fixed values. If those remaining exterior raw labels total O(log²N), enumerate them and evaluate exact menu cost to produce true near word, on original YES with U≤paid rows. More generally actual outer backend required; exact selector/summary projection retains all genuine solutions of retained formula in the existential sense. No blanket low r,k,q claim.

### Limitation of this rank as a variable-size measure on raw proper3

For each non-tautological private disjunction, its failure indicator genuinely depends on each actual label in its private scope (set other literals false and flip that one bit). Since every failure function is affine combination of r basis actual row functions, any relevant private label must occur in at least one of their scopes. Otherwise all basis functions and every affine combination would be independent of that label, contradiction. Thus if every private scope length≤a, there are at most a·r relevant private raw labels in a rank-r region. In a raw proper3 region, low exact individual-row profile rank does not magically encode arbitrarily many relevant internal variables beyond this simple coverage bound. The benefits there are mechanical acquisition and exterior interaction/menu compression, including high exterior antichain width. After prior exact pair component projections yield WIDE clauses, small r may cover arbitrarily many private variables, and the inclusion-exclusion menu algorithm truly avoids enumerating their bits. The grouped variant below also avoids this particular count bound.

## 7. Grouped exterior-scope cost rank, with actual private component menus

Different actual rows may have exactly the same normalized exterior literal disjunction D. Aggregate at COST-FUNCTION level, not by changing raw row truth or owner identities:
    g_D(h) = Σ_{i:D_i=D} w_i a_i(h).
Then
    f(y)=min_h Σ_D g_D(h)·1[D(y) false].
The true group profile g(h) has nonnegative integer coordinates for integer weights. Its exact affine rank r_g is mechanically acquired from the same raw covariance Q: if B is the row-weight grouping matrix (B_{D,i}=w_i when D_i equals D), grouped covariance Q_g=B Q B^T, with corresponding mean. Rank equals true grouped-profile affine dimension by identical full-support variance proof. Choose r_g actual group coordinates J_g determining all other grouped values by affine formulas. This rank can be small even when raw row profile rank and private-label count are large.

However the grouped basis features are COUNTS, not binary clause failure bits, so inclusion-exclusion over a few required clauses no longer tests arbitrary target counts. We need a genuine grouped-menu oracle. One clean conditional scope uses actual PRIVATE incidence components. Split the row-variable incidence graph by internal labels (exterior nodes ignored), so distinct components have disjoint private labels; rows with empty private scopes are deterministic contributions. Within each component compute ALL local actual private profiles by any verified small menu backend: e.g. enumerate its at most b private labels, or apply the raw low-profile-rank algorithm §3 to that component when its actual rank small. Save a genuine local private assignment for each attainable local cost contribution to the chosen r_g grouped basis coordinates. Every global private word is a product of these genuine component assignments.

Now global attainable basis-count support is exactly the integer Minkowski sum of these finite local menus, plus deterministic constants. A DP over components stores all reachable basis sum vectors and one actual collection of component witnesses for each; each coordinate ranges [0,W_total] for integer nonnegative weights. Explicit complexity (W_total+1)^{r_g} times polynomial input and total local menu work. Every stored vector corresponds to a real whole private word; no projected-word coupling fiction. Since grouped basis coordinates uniquely determine all g_D profiles, we get the complete true grouped-profile menu without enumerating all private bits, even with arbitrarily many components. For each vector, recover group costs by actual affine formula and check its saved private word if desired. This gives exact local minimum for any exterior word via min over actual grouped menu. If r_g=O(logN), W_total polynomial and local menu bound poly/QP, total QP. Huge binary weights/rational scaling pseudopolynomial range explicit.

The exemplar summary construction §4 applies unchanged using r_g+1 affinely independent ACTUAL grouped profiles: each exemplar cost is sum of true exterior group failure weights and lies [0,W_total]. Obtain actual affine basis by scanning grouped menu, or from a baseline local word in each independent component and actual switches within a single component (their difference spans combine to global tangent). Thus exact exterior response compression independent of #chains and #components. Selector substitution now can index the at most (W_total+1)^{r_g} actual feasible grouped profiles using O(r_g log(W_total+1)) fresh bits. For each feasible index guard every actual exterior scope D with its true grouped weight g_D; invalid index penalty corrected locally as in §5. Exact weighted cost and actual component-word backfill. Larger count menu than raw binary rank, but may eliminate many private vars. No global solver guarantee.

IMPORTANT grouped failure rank need not be monotone under row deletion or moving labels into exterior. Example two actual private residual clauses (x) and (¬x) with same exterior disjunction D and equal unit weights: their group sum is constantly1 (rank0); deleting one row makes remaining group count variable (rank1). Moving a label exterior may also split previously identical exterior scopes and cancel less. Thus the rank-pay theorem §6 applies ONLY to RAW ungrouped profile rank (or a separately proved monotone rank), not to arbitrary grouped covariance. Grouped rank tested on actual chosen region, recompute if changes. Nor does small grouped rank alone give feasible-profile menu: with just one exterior scope empty and arbitrary private CNF, grouped count rank≤1 but computing its attainable minimum is exactly the original private optimization. Disjoint genuine local component menus or another verified exact backend are required.

A strict simple grouped positive: take t disjoint private variables x_i, and SAME three exterior disjunction scopes D_A,D_B,D_C (e.g. distinct two-label disjunctions), with their respective actual rows
    (x_i∨D_A), (x_i∨D_B), (¬x_i∨D_C)
unit. Each private x_i is genuinely mixed 2+/1−, number of repeated mixed private labels t, raw profile rank t (independent coordinate choices). With external scopes of size2 this is a proper3 source, actual signed rows distinct for different x_i; across copies rows of same scope share two exterior vars, so no linearity claim. Group counts are (s_false,s_false,t−s_false), where s_false is number of x_i=0. Grouped rank1 exact, actual components each one private variable, feasible group menu exactly t+1 counts, all with genuine witnesses. More exterior groups of identical sign pattern per component likewise rank1 even with high antichain width. This is a straightforward strict count-compression control, not a hard SAT stock or a claim earlier orientation tricks cannot simplify it.

## 8. Strict limitations and positive distinctions

### (i) Raw full-profile rank obstruction on actual proper linear source

Take any proper OR3 source with distinct unordered triple supports (e.g. any linear proper3 source), initially all raw labels internal. Each actual clause failure function is its product of three signed falsity literals as a multilinear polynomial in Boolean raw variables. The coefficient of the full three-variable monomial for that exact support is ±1, nonzero, and no other row function includes that monomial because different triple supports of same size. Subtracting uniform mean only changes constant term. Uniqueness of multilinear representation of Boolean-cube functions (elementary induction on variables) proves all m centered row failure functions linearly independent. Thus exact raw PRIVATE FAILURE profile rank=m for ANY literal signs. This is not the raw satisfying word affine rank; different object.

If we move k actual labels to exterior and pay q rows, with actual occurrence cap d, at most d k rows contain moved labels, and q rows deleted. At least m−dk−q originally untouched full triples remain with functions unchanged on still-private labels; their centered polynomials remain independent by the same distinct degree3 monomial proof. Therefore
    r_new ≥ max(0,m−dk−q).
Achieving r_new=o(m) forces dk+q≥m−o(m). For true proper exact5 linear sources, d=5. Choose all-positive signs for an easy exact YES (all-one target), preserving any genuine high-girth incidence of the supplied stock. The rank-pay strategy cannot have a universal sublinear move/pay comparator even on this easy class. This is an honest method-specific obstruction, not a solver lower bound.

### (ii) Low profile rank does not bound ordinary clause projection count or outer difficulty

The prior exact ordinary projection count lower bound with one x in p positive and q negative rows and independent exterior residual pairs has raw private profile rank1: its entire failure vector depends on the one bit x, and two profiles. Yet exact ordinary CNF projection without auxiliary variables can require pq distinct clauses, as previously proved by maximal false exterior assignments. Low profile rank gives compact menu/selector, not automatic nonincreasing ordinary row count.

A still clearer outer limitation: for ANY exterior proper3 formula with actual clauses E_i, construct a wider private region consisting of (E_i∨x) and (E_i∨¬x) for each i, one shared genuinely private x and all others exterior. Each pair's true conditional failure count is exactly 1 iff E_i false, independent of x, so exact local projection is precisely the arbitrary original exterior MAXSAT cost function. Raw internal failure profile dimension is 1 (depends on only x); complete menu has two actual patterns, but exterior problem can be arbitrary. This wider region can be realized by the previous exact private-pair path modules (each four-literal disjunction becomes two proper3 rows with a fresh opposite-polarity private edge), and after that audited projection the rank-one presentation emerges. No global linearity/highgirth claim. Thus local exact interaction compression alone does not settle outer source.

Even formal grid summary feasibility matters: with exterior singleton clauses (v), (¬v), two separate inclusion chains, their prefixes are not independent. The nominal zero-zero failure pattern is unrealizable by any raw v. A formal summary minimum cannot be declared an exterior word, whether internal rank is zero, one or larger. Always evaluate actual y or use a genuine outer consistency backend.

### (iii) Positive wide private clauses can genuinely benefit

After exact component projection, private disjunctions may be very wide. For an analytic example take arbitrarily many private labels h_1,...,h_t and z. Repeat among many rows the four private predicates OR(h_i), OR(¬h_i), z, ¬z, each with arbitrary exterior disjunctions. All h_i genuinely mixed when both wide predicates occur, z mixed, so many internal repeated labels. Raw private failure profiles have affine rank≤4 (indeed fewer if dependencies), while the private label count t+1 grows unbounded. Exact menu acquisition tests just these bounded basis truth/falsity clauses by inclusion-exclusion, not 2^t words; the z/¬z pair ensures local costs can be genuinely nonzero under certain exterior assignments. Each wide row may be realized by the previous actual proper3 private-pair path projection device (wide exterior literal list distributed among a private-edge tree), yielding a proper3 origin with exact cost trace. This is an analytic structural contrast, not a highgirth/exact5 or hard benchmark claim. The arity-bound limitation of §6 explains why the high-width clause stage is essential for this raw-rank private-variable compression.

## 9. Summary and scope

Exact rational covariance of actual clause FAILURE functions gives provable low-dimensional binary profile coordinates. Inclusion-exclusion/true unit pins yield the entire actual feasible menu, exact cost oracle, optional small selector encoding, and exemplar count summaries that avoid enumerating all exterior chain tuples. Raw rank monotone under actual label externalization (conditional cube average + diagonal scaling) and row deletion, enabling independent-row witness priced selection with constant factor at bounded occurrence/arity. Grouped cost rank can be far smaller with actual independent private components and exact local menus, but lacks this monotonicity and requires its own feasible-count oracle. Full-rank proper linear and rank-one arbitrary-outer examples strictly mark the method's boundaries. No generic low rank, low boundary mass, or unrestricted NP⊆QP/BPP claim.

