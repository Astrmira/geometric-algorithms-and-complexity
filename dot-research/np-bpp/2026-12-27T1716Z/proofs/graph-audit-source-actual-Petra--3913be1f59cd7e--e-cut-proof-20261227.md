# Actual source selector quadratization: exact roof-dual obstruction and cancellation-assisted nonlocal safe phase cut

2026-12-27. Pure ordinary source combinatorics. The classical quadratic roof-dual/QPBO improving map is used with explicit actual Petrank selector coordinates and verified local formulas. The new content is a precise all-undecided boundary for a true selector quadratization and a structural cancellation-assisted safe region retraction despite arbitrary hard residual clauses. This is not a general solver lower bound, generic QPBO improvement, or arbitrary native chart claim.

## 1. Exact true source objective and classical doubled submodular extension

For actual proper OR3 source clause j with three literal FALSE bits y_{ji} (Boolean source variable or its complement), let s_{ji} be its three actual Petrank occurrence selector bits. With M≥1 define the quadratic penalty surrogate on Boolean source and selector bits

Q_j(x,s)=sum_i s_{ji} y_{ji} + M (sum_i s_{ji}−1)^2.

For fixed actual source x, choosing one selector gives min among the three actual false bits, the true clause defect 0 or 1. Every non-onehot selector has penalty at least M≥1 and nonnegative first term. Thus min over Boolean selectors Q_j equals the exact actual clause violation indicator, whether satisfied or not. Summing actual weighted clauses (multiply each Q_j by its nonnegative owner weight) gives min_s Q(x,s)=F(x), the true source defect. Non-onehot selector assignments in this mathematical surrogate are NOT asserted to be legal native/source chart words; after optimizing source truth choose real onehot witnesses and use the separately verified physical backfill.

We recall the elementary quadratic roof improving-map proof. For any quadratic Boolean objective Q, introduce two independent Boolean coordinates (p_i,n_i) per bit x_i, with consistent states x_i=p_i=1−n_i. On the doubled cube define a symmetric submodular polynomial f agreeing with Q on consistent states. Each linear term a x_i becomes a(p_i+1−n_i)/2; a pair term b x_i x_j with b<0 becomes b[p_i p_j+(1−n_i)(1−n_j)]/2, while b>0 becomes b[p_i(1−n_j)+(1−n_i)p_j]/2. Constants unchanged. Each expanded pair coefficient is nonpositive, so f is submodular and exactly minimized by an ordinary source-sink cut (unary shifts and disagreement representation). Affine literal complements can be handled by swapping the corresponding p,n coordinates; this is consistent with applying the construction to Q expanded in actual source bits, because complement substitution preserves the roof expression of each pair after shifting its linear/constant terms. Alternatively directly build each displayed local factor's symmetric submodular extension in its own signed literal coordinates; sums remain symmetric submodular and exact on consistent assignments.

Define the order-reversing involution c(p,n)=(1−n,1−p) componentwise. The displayed f satisfies f(c(z))=f(z). If z is any global minimizer, c(z) is too. Submodularity implies z0=z AND c(z) and z OR c(z)=c(z0) are also global minimizers, since their cost sum is at most twice the optimum and neither cost can be below optimum. Thus normalize to z0≤c(z0) coordinatewise. Every pair of z0 is now (0,1) (decided x=0), (1,0) (decided 1), or (0,0) (unknown, denoted ?). A pair already consistent and decided in z remains unchanged in this meet, since c fixes that pair.

For any consistent full word u (including its auxiliary selector coordinates), form

u'=(u OR z0) AND c(z0).

This is consistent: decided pairs are clamped to the chosen consistent phase, unknown pairs leave u unchanged. Submodularity with the global minimizer z0 gives f(u OR z0)≤f(u); submodularity again with global minimizer c(z0) gives f(u')≤f(u OR z0). Thus Q(u')≤Q(u). Given any original truth word x, choose optimal Boolean selectors s first. Clamp both through this map, then minimize true selectors again to obtain

F(x')≤Q(x',s')≤Q(x,s)=F(x).

Hence any decided truth bits in a normalized global roof optimum are pointwise safe simultaneous pins for the actual source objective, not merely weakly optimal labels. This is the standard quadratic submodular roof-dual improving-map argument, explicitly applied to an exact selector minimization. The actual source assignment and original defects can always be checked directly; physical RAL witness/trim is separate.

## 2. Exact all-undecided limitation on actual selector penalty

Expand the selector penalty:

M(1−sum_i s_i+2 sum_{i<j}s_i s_j).

In a normalized doubled state for a clause, let A be the number of its selector bits decided 1 and C the number unknown, so 3−A−C are decided 0. A linear s_i term has roof value 1,1/2,0 on these states. A positive pair s_i s_j has roof value 1 if both decided1, 1/2 if one decided1 and one unknown, 0 otherwise (including both unknown). These values follow immediately from the positive-pair formula in section 1. Therefore the normalized selector penalty has exact value

M[1−A−C/2+2(binomial(A,2)+A C/2)]
  = M[(A−1)^2+(A−1/2)C].

For A=0, this is M(1−C/2), uniquely minimized at C=3 with value −M/2; for A≥1 it is nonnegative. Every other A,C combination gives nonnegative penalty. The additional positive pair terms s_i y_i have nonnegative roof values for every normalized literal state. When all selectors are unknown, each such term is 1/2 if its actual false literal y_i is decided1 (source literal fixed false), and zero if that y_i is decided0 or unknown. Complement literal polarity swaps the literal's doubled pair and leaves its unknown state unchanged.

Thus the minimum possible local normalized value is −M/2, attained exactly when all three selectors are unknown and no literal is decided false. For an actual weighted source using only these independent selector quadratizations, the all-unknown normalized state simultaneously achieves total lower bound −(M/2) sum_j w_j. Every normalized global minimum must attain every positive-weight clause's local bound. Consequently every selector is unknown, and a source variable can be decided only if its chosen phase makes ALL its positive-weight actual literal occurrences true. In a proper balanced exact5 source every occurring variable has both signs (all positive weights), so every source truth bit is unknown in every normalized optimum. Since the normalization meet preserves every already decided consistent pair of an arbitrary global doubled minimizer, NO mincut optimum of this particular roof extension can yield any source pin there. This holds for every M≥1 and all actual clause arrangements, not only some hard stock or a particular cut selection rule. It says nothing about different quadratizations, alternate aggregate cancellations, or arbitrary QPBO applications.

A common general positive-cubic quadratization exhibits an even stronger local boundary. For three false bits x,y,z and Boolean auxiliary w,

xyz=min_w [xy+xz+yz+w(1−x−y−z)],

verified by counting the number k of true bits: binomial(k,2)+min(0,1−k) is 0 for k=0,1,2 and 1 for k=3. Let A,C count decided1 and unknown among x,y,z. Their positive-pair sum in normalized roof states is P=binomial(A,2)+A C/2. The total normalized roof value when w is decided0, unknown, or decided1 respectively is

P,   P+1/2−(A+C)/2,   P+1−A−C/2.

The negative pair roof formula gives the last two expressions directly. At A=0, the unique value −1 occurs with C=3,w unknown; all other choices exceed −1. At A=1, the unknown/decided1 expressions are both zero, decided0 nonnegative. At A=2 the expressions are 1+C,1/2+C/2,C/2, all nonnegative. At A=3,C=0 they are 3,2,1. Thus a sum of these independent actual clause quadratizations has global normalized minimum −sum_j w_j, all source and clause auxiliary bits unknown for every positive-weight occurring clause. Again this is only this specified surrogate/roof extension, not generic persistency.

## 3. Aggregate real cancellation before quadratizing only actual residual clauses

Partition actual original row owners into two disjoint sets. Let G(x) be the exact total weighted violation objective of the first set, and require its actual aggregated Boolean Fourier/pseudo-Boolean polynomial to have degree at most two (mechanically compute coefficients; do not assume). Let H be all remaining actual proper OR3 clauses with objective H(x) and F=G+H. Apply the roof extension directly to exact quadratic G, and the actual selector surrogate only to H.

Take M≥3. For ANY normalized source partial-label word, minimize its local H clause roof over normalized selector states. If all selectors are unknown, its exact value is −M/2+f_j/2 where f_j is the number of that clause's literals decided false, in {0,1,2,3}. This is nonpositive. By section 2 every other normalized selector state has nonnegative total cost. Thus all-unknown selector states always attain a local optimum for these fixed source labels (ties allowed). No assumption about other source clauses.

Hence the exact normalized global roof minimization for this mixed surrogate reduces to

roof(G)(partial x) + (1/2) sum_{j∈H} w_j f_j − (M/2) sum_{j∈H}w_j.

The only contributions of the unmatched true ternary H rows in this specific roof algorithm are literal-level false-fixed unary costs plus the constant. The source partial-label objective plus that constant attains the true doubled global minimum because some global minimizer is normalized by section 1, and every normalized source word is an allowed doubled state with its minimizing selectors. One can thus use the ordinary doubled mincut to find simultaneous safe pins even with arbitrary H couplings, provided G has enough ACTUAL quadratic structure. This is a meaningful cancellation prerequisite; section 2 proves why quadratizing all source clauses without it cannot help balanced mixed variables. On any returned partial pin map the exact original F never increases; final onehot selectors and actual physical source-to-native backfill remain valid as previously established.

## 4. Direct original-objective safe phase region certificate

A useful concrete sufficient condition can be verified without even constructing the roof. Suppose an actual quadratic aggregate G has an internal vertex region R such that its internal pair terms can be written (after a tested signed gauge)

sum_{ij in E(R)} w_ij · 1[x_i⊕x_j ≠ t_i⊕t_j],    w_ij≥0,

up to constants and unary terms, for an explicit preferred phase vector t. This is ordinary signed pair consistency; for a connected balanced pair graph there are two complementary consistent phases. Let b_i be the actual unary cost at the undesired phase 1−t_i minus that at t_i, possibly negative. If G has pair terms joining R to its exterior, represent each arbitrary quadratic pair as a constant/unaries plus weight times equality or disagreement penalty (every binary spin product admits this representation). Include its unary parts in b_i at the internal endpoint, and conservatively include its nonnegative disagreement/equality weight in a crossing adverse allowance at that endpoint.

Let h_i be the sum of actual H owner weights of literal occurrences on variable i whose literal is false in desired phase t_i, plus that crossing allowance. This is an explicit upper bound on newly violated clause cost chargeable to changing i from undesired to desired while changing an arbitrary set of other variables. A newly violated H clause must have had some previously true literal that was changed to false; charging to any such changed owner occurrence is safe, even if several changed variables belong to that row. Actual H owner weight is never needed more than once for a newly violated clause; the occurrence sum may conservatively overcount.

For ANY original word x, map all variables in R to t, preserving every other truth bit. Let S={i∈R:x_i≠t_i} be the set actually changed. Every internal pair frustration is removed; initially an internal pair is frustrated exactly if it crosses S. Unary cost decreases b(S)=sum_{i∈S} b_i. Hard H cost and exterior G crossing penalties can increase by at most h(S). Therefore the true original objective change satisfies

F(new x)−F(x) ≤ h(S)−b(S)−cut_w(S).

The exact quantity

delta = max_{S⊆R} [h(S)−b(S)−cut_w(S)] ≥ 0

is computed by one ordinary mincut (minimize cut_w(S)+b(S)−h(S), shifting signed unaries into constant+nonnegative terminal capacities). The empty set gives zero. If delta=0, this is a genuine pointwise simultaneous whole-region safe phase pin, independent of an unknown target and of arbitrary hard clauses crossing the region. Otherwise it is a verified additive-loss map. Successive maps checked with actual current pins and original objective (never change previous pins) have total worst-case loss at most their summed measured deltas on an original optimum. No generic small delta or candidate region acquisition is implied. Whole balanced actual pair components and deterministically enumerated local regions supply concrete candidates; verify each exact gauge, h,b, and mincut. An arbitrary region with frustrated internal signs must be subdivided or differently handled, not called balanced.

For the case of an entire quadratic equality component, no exterior G pairs, desired all1, G consists of weighted disagreements plus unary b_i·1[x_i=0] with b_i≥0. Write p_i,n_i for total positive/negative H occurrence weights. Then h_i=n_i. Section 3's roof objective on a normalized partial phase relative to all1 can be written using nested sets A={variables decided0}⊆B={variables not decided1}. Twice its cost difference is exactly

cut_w(A)+sum_{i∈A}(b_i+p_i)
  + cut_w(B)+sum_{i∈B}(b_i−n_i).

Indeed a state ? has unary difference b_i/2−n_i/2, state0 has b_i+(p_i−n_i)/2, state1 unchanged; equality pair cost is w/2 per layer in which endpoints differ (0 versus ? or ? versus 1 costs w/2, 0 versus 1 costs w). Thus if cut_w(B)+sum_B(b_i−n_i)≥0 for every subset B, both layer terms are nonnegative, proving all1 is also a normalized roof minimum of that component. It can be chosen even if the cut optimum ties. The components of G coordinate through H only via unary false costs in section 3, so such a component can be set to this true roof-minimizing complete phase while other components take arbitrary roof minimizers. The improving map recovers the same original safe phase conclusion; the direct cut proof above is simpler and also handles crossing bounds and signed unary terms. No clause-level H interaction is silently omitted from the actual original objective.

## 5. Strict growing proper unweighted mixed source control, with no local individual pin guarantee

Take a path on 2L true original variables x_0,...,x_{2L−1}. Give each consecutive pair an actual four-clause padded XOR2 equality block (two forbidden unequal pair patterns, each padded by both signs of its own private dummy), whose exact aggregate is 1[x_i≠x_{i+1}]. For each even-index vertex introduce TWO actual unary padded blocks, each with two fresh private dummies and the four clauses x_i OR (dummy1 literal) OR (dummy2 literal) with all four sign combinations. Such a block contributes exactly 1[x_i=0] for every dummy assignment (exactly one false clause if x_i=0, otherwise none). Thus these actual owners produce G=path disagreement + sum_even 2·1[x_i=0] with no hidden weights; all dummies may be ignored only because their exact aggregate is independent of them.

For each path vertex include one actual residual proper clause (¬x_i OR u_i OR v_i) with distinct fresh non-path variables u_i,v_i (and allow any further actual H formula on non-path variables only). Each path variable now has h_i=n_i=1. Desired all1 has b_i=2 on even i and 0 on odd. For any subset S of path vertices group the disjoint pairs (2j,2j+1). If both are in S, total b_i−h_i=0; if neither, zero. If only the even member, its contribution is +1; if only the odd, its contribution is −1 but the actual equality edge of this pair crosses S and contributes +1 to cut_w(S). Hence every subset has cut_w(S)+(b−h)(S)≥0, using only these disjoint actual edges (other path edges nonnegative). The complete path can be pinned all1 by the exact cut certificate irrespective of the arbitrary exterior hard H constraints. All variables on the path occur in both literal signs from their equality anchors. Every odd vertex has zero unary bias and neither individual constant pin is pointwise safe: on an all0 path, set its own H clause's u_i=1 and change only that odd vertex to1, increasing at least one equality defect with zero local bias gain and unchanged H clause; similarly on an all1 path, pinning that odd bit0 creates equality defect while its H clause stays satisfied by u_i=1. Other H clauses do not involve that x_i. Thus simultaneous phase canonicalization is genuinely stronger than an individual permanent-pin dominance test. It is not a difficult-instance or runtime-separation claim.

All displayed clauses are proper and distinct (fresh dummies). A path variable participates in at most eight equality-block clauses, up to eight unary-block clauses, and one residual clause, at most 17 actual occurrences. Path dummies have occurrence four per own block, private residual neighbors can have arbitrary stated bounded external occurrence if desired. The path and its incident clauses are connected; any hard residual component attached through them preserves global connectivity. This is a bounded-occurrence ordinary source class, NOT exact5 regularity or native highgirth. The actual cancellation of the quadratic part is mechanically identifiable by its exact scope tables, not supplied hidden truth.

## 6. Scope and physical backfill

The pure selector-roof failure excludes a specific natural QPBO construction even before practical optimization. The mixed aggregate criterion is a positive nonlocal objective-preserving or measured-additive-loss map using actual rows, exact signed cuts, and honest occurrence bounds. There is no universal guarantee of large quadratic cancellation groups, useful balanced regions, small delta, or arbitrary raw native source recovery. In the actual verified Petrank/RAL image one uses the final original truth assignment, reselects genuine onehot witnesses, and applies that compiler's separately proved legal physical trim bound (main RAL D=12fL for f false witnesses chosen optimally; direct alternate compiler uses its own bound). No native validity is asserted for the unconstrained quadratic auxiliary word. No fixed source stock was rerun and no user-level NP inclusion is claimed.
