# Common actual minimum pins and shared-context minimax regret game: adaptive true OPT budget, sharp tree-region obstruction

2026-12-27, NAV. Constructive extension to the actual directed minimum-response SCC pin/recompute and overlap heat-bath acquisition theorems. A uniform-common minimum state may exist even when its full minimizing law depends on other atoms. A shared-context LP can choose an irreversible randomized block/state pin and charge a verified worst-context REGRET, giving a near optimum bound through adaptive pins. Crucially, a clean genuine satisfying row-law lower bound certifies that this regret method cannot start at arbitrarily small rate on any small tree-like region of a fresh balanced exact-five high-SOURCE-girth inventory, EVEN with mixed overlapping block choices. No universal solver or generic hardness claim.

## 1. True common-minimum state and irreversible local regret

Maintain actual source rows with nonnegative rational weights, earlier fixed actual bits p, remaining Cartesian bit variables, and actual global failure objective U on completions of those pins. Let OPT(p) be its true minimum (unknown to algorithm). A candidate nonempty actual unpinned block B has exterior E_B consisting of the other unpinned variables in all ORIGINAL rows touching B. Evaluate exact local cost C_B(s;z) on every actual inside state s and every true exterior bit context z, with prior pins substituted as constants. Only rows touching B are included, so changing the inside state of any global word from s' to s changes U by exactly C_B(s;z)-C_B(s';z). Include ALL touched original physical rows; do not assume a row owner or omit crossing rows. Each local objective change charges the actual affected rows once, not a sum of multiple overlapping figures.

Write

    m_B(z)=min_s C_B(s;z),   R_{B,s}(z)=C_B(s;z)-m_B(z) >=0.

If some actual state s has R_{B,s}(z)=0 for EVERY exterior assignment z, safely pin s. This preserves at least one genuine global optimum: take any such optimum of the current residual problem, hold its actual exterior fixed, and replace B by s, another local minimizer. Untouched row cost constant, so still optimal. This criterion only requires membership in the INTERSECTION of all actual argmin menus. The menus themselves and their uniform laws may vary strongly with the exterior. Thus it is broader than an independent singleton response, and can be applied anywhere in the source dependency graph, not only a source SCC. It can bypass failure of uniform-law contraction. Exact zero tests on rational row costs are required; a floating small value is not claimed zero.

For the near version, choose a law p_s on actual inside words to minimize the worst-context expected regret:

    p_s>=0, sum_s p_s=1,
    sum_s p_s R_{B,s}(z) <= r    for every actual z.

This is an ordinary finite rational LP from genuine cost tables. Sample s exactly from p and irreversibly pin B=s. The law depends on actual source data and prior pins, never on a hidden target. Conditional on the actual pin history, choose for the PROOF any global optimum x* of the current residual problem (for example its lexicographically least optimum, a mathematical choice not computed). Its actual exterior context z*=x*|E_B satisfies every LP bound. In x*, the inside state is a true local minimizer, since otherwise global cost could decrease. After fixing sampled s,

    0 <= OPT(p extended by B=s)-OPT(p)
       <= U(x* with B replaced by s)-U(x*) = R_{B,s}(z*).

Taking the conditional expectation over sampled s gives expected OPT increase <=r. This proves an existence-safe exact operation at r=0 and an objective-specific approximate guarantee at r>0. It does NOT preserve every exact target, and the guarantee concerns the true global residual optimum not a guessed target distribution or surrogate expectation.

## 2. Shared-context game for automatic mixtures of alternative block/state pins

The preceding LP can also mechanically compare and couple alternative (possibly overlapping) block choices. Take any finite actual region U of currently unpinned variables and a bank of nonempty candidate blocks B subset U (they need not be disjoint; only ONE B is pinned on this step). Let E_U be the actual unpinned exterior variables in original rows touching U. Enumerate every bit word y on U union E_U. It gives the entire real exterior needed by each B, by restriction to E_B; use the corresponding R_{B,s}(y)=R_{B,s}(y|E_B). In particular contexts for different B arise from the SAME word y, not independent adversarial maximizers for unrelated blocks.

Introduce unknown nonnegative q_(B,s) for each actual candidate B and its actual inside state s, and solve

    sum_(B,s) q_(B,s) |B| = 1,
    sum_(B,s) q_(B,s) R_{B,s}(y) <= r      for every actual y,
    minimize r.                                                     (1)

All |B| are actual numbers of newly pinned variables, positive integers. Since each regret nonnegative, r>=0. Let Q=sum_(B,s) q_(B,s)>0 and sample the block/state pair with normalized probability p_(B,s)=q_(B,s)/Q. Thus E_p |B|=1/Q; for every SAME real exterior/surrounding word y, E_p R(y)<=r/Q=r E_p |B|. This normalization is not replacing a maximum by an average over unrelated hypothetical contexts.

For an unknown optimum of the current true residual problem, use its actual word y* on U union E_U as proof comparator. For any sampled (B,s), replacement of ONLY its B bits gives a legal completion of the new pins. Its cost increase is exactly R_(B,s)(y*) as in §1. Therefore conditional on the current history H of previous source pins,

    E[OPT_after-OPT_before | H] <= r * E[|B| | H].                    (2)

This can be strictly stronger than choosing one block's worst-context law, because regret events of competing pin choices can have disjoint contexts on the same surrounding bits. It does not assume simultaneous overlapping pins: only sampled B is fixed, then all others remain free for recomputation.

On a proper max5 source the actual variable co-occurrence graph has max degree <=10. Enumerate connected regions U of size<=k by spanning-tree traversal walks (n*10^{O(k)} candidates), all desired nonempty subsets B within each U, all true contexts on U union E_U (size<=11k) and actual block words. Thus local cost computation, explicit normalized LP (1) and context comparisons for all such regions cost n*2^{O(k)} with ordinary rational arithmetic, polynomial for k=O(log n), QP for k=O(log² n). Additional verified compact actual menu/cost backends may be used only when the relevant worst-context inequalities can be certified. Choose a region/rate from actual LP results, sample exact rational distribution, pin, recompute. A zero-rate positive q entry must have R=0 for every y because all summands nonnegative: the mixed game cannot manufacture exact common-minimum pins from cancellation of positive regrets. It can improve the positive regret rate.

## 3. Adaptive cumulative actual optimum budget; exact versus near

At each stage t, from the observed earlier pins and any earlier randomness, mechanically choose a block/region, law and a verified regret-rate bound r_t as above. Each actual sample pins a nonempty set B_t of currently unpinned variables; there are at most n stages. Earlier pins persist. Let OPT_t be the true minimum under those actual pins at stage t, unknown to algorithm. Inequality (2) holds CONDITIONAL on the entire earlier history, choosing a current optimum proof-only for that history. No single comparator is assumed to respect all future random pins. By conditional expectation and telescoping,

    E[OPT_final-OPT_0] <= E[sum_t r_t |B_t|].                         (3)

One can extend a stopped run by zero-update steps for the finite bound; if it has not completed or some later certificate is missing, report UNKNOWN rather than treating a prefix as a full solution. For a fully completed algorithm all bits fixed, OPT_final is exactly its returned word's actual original row failure cost U.

A uniform verified per-variable rate r_t<=r gives sum_t r_t|B_t|<=rn on every complete run. More generally one can enforce any explicit pathwise budget beta by admitting only choices whose possible next mass keeps the spent r_t|B_t| budget under beta (or any independently justified expected budget). Mixtures of exact common-min pins, the earlier SCC/overlapping minimum-law solver pins, and positive-regret pins may be used: exact safe pins charge zero; if an approximate SCC sampling failure is possible, keep its separate union failure budget or use an actual bounded regret for it. When all approximate steps have total certified expected budget beta and full completion, E[U-OPT_0]<=beta. For any gap epsilon W with W=sum original row weights, Markov gives

    P[U>OPT_0+epsilon W] <= beta/(epsilon W).

For satisfiable input OPT_0=0, accept a near-solver result only after checking the actual original U threshold. If some runs abort on missing certificates, account for their probability separately; do not state a success bound without a full completion condition. Exact-zero-only deterministic common-min pins preserve optimum exactly. Nonzero regret bound however small does NOT establish exact SAT. These statements concern the original physical source objective throughout, and no padding/goalpost change is used.

This is an actual adaptive acquisition procedure starting at raw variables. It may find common-min states that collapse heavily dependent SCCs; a stalled high-regret region can instead be handled by a measured internal SCC mixing/common-stationary-law certificate or exact local projection. There is no general guaranteed low-regret covering or success probability on arbitrary sources.

## 4. Strict actual non-unate exact-five control for common-min pins beyond cyclic dependence

For any integer t>=7, introduce actual triples (a_i,b_i,c_i), indices modulo t. Include the TWO distinct proper rows

    (a_i OR b_i OR c_i),   (NOT a_i OR b_i OR c_i)

for each i. Add three entirely positive transversal matching layers

    (a_i OR b_(i+s) OR c_(i+2s)),   i mod t, s=1,2,3.

Every variable occurs once per layer plus twice in its private triple pair, hence exactly5. n=3t,m=5t. All signed rows distinct and proper; transversal layers involve three distinct group indices since 1<=s<=3 and t>=7. Their supports are pair-linear: a/b common determines i,s, a/c determines 2s (distinct modulo t since differences at most4), b/c determines s by index difference. Thus distinct positive-layer rows share at most one actual variable. They connect the whole source: a_i linked via b_(i+1) to a_(i-1) in the next layer, and every b,c appears in some layer. Source physical incidence connected. Distinguished a_i genuinely has both signs (one negative, four positive); no balanced sign or high-girth assertion.

For each paired two-row group its exact total failure cost is 1 if b_i=c_i=0, otherwise0, independently of a_i. Thus the true objective equals a sum of positive OR2 failure costs on these pairs plus the positive OR3 transversal rows. It is coordinatewise nonincreasing when any actual bit rises to 1, despite the physical mixed a signs. Every actual singleton therefore has common minimum state1 in EVERY true exterior context. This is mechanically verified by the exact local objective table, and successive safe pins yield all ones optimum.

In contrast the initial uniform singleton minimum-law dependency is strongly cyclic and cannot satisfy any positive weighted global row contraction. For any variable v in a transversal row with other actual variables j,k, make all exterior vars1 except k=0 and vary j from0 to1. Because the transversal rows are linear, no other positive layer through v can have both its exterior literals0 in either context. The paired-group cost cannot change v's preference: if v=b/c, its same-group mate is distinct from j,k and fixed1; if v=a the pair cost independent of v. Thus varying j moves its local menu from unique1 to uniform {0,1}, actual TV=1/2. Same for k. Every v appears in three transversal rows with six DISTINCT neighboring variables, so measured row sum >=3. This also gives bidirectional positive dependency on every actual transversal co-occurrence edge, hence strongly connected since those rows connect. A positive weighted strict row margin impossible by choosing smallest atom weight. The common-min safe pin test succeeds even with no source singleton independent-law atom of that initial graph and with that global singleton contraction failure. This is an easy YES strict capability control, not source hardness. Other methods (including objective-neutral pseudometric or larger blocks) may also solve it.

## 5. Strict finite shared-context rate improvement with real weighted exact-five backfill

Consider actual core bits x,y,z with effective costs

    U1(x,z)=2[NOT z AND x] + [z AND NOT x],
    U2(y,z)=[NOT z AND y] + 2[z AND NOT y].

These are weighted failure costs of binary equality implications, weights 2/1 and1/2 respectively. Realize them as proper weighted OR3 rows by adding a distinct auxiliary h_r to each of the four corresponding binary rows, with the same weight. Force h_r=0 by its private four clauses (NOT h_r OR ±u OR ±v), as in previous guard controls; each h_r has five occurrences. Core x,y each has two occurrences, z four. Fill their missing 3+3+1=7 slots with two new forced-positive guards per slot and their private four-clause guard patterns, as in previous exact-five controls. All helpers (eight from four zero guards plus 28 from the fourteen padding guards =36) grouped in disjoint positive triples, one extra row per triple. Give all guard, pad, helper rows unit weight. The resulting actual source has 3+4+14+36=57 variables and 4+16+7+56+12=95 proper distinct actual rows, each variable exactly5 occurrences, connected via core and its private attachments. No sign-balance/high-girth claim.

The actual guard patterns force their guard values in any exact satisfying word; sound private pins h_r=0, positive guards1, helpers1 make every non-core row true and the original weighted objective exactly U1+U2 for EVERY remaining core word. Both core common phases (x=y=z) have zero original cost. This control is only about the stated pinned proper exact-five residual, not a claim arbitrary original objective minima respect gadget pins in unrelated sources.

Use candidate bank consisting of the singleton pin x and singleton pin y (not z). With shared exterior z, pin x=0 has regrets (0,1) at z=0,1; pin x=1 regrets (2,0). Alone, minimax distribution p(x=0)=2/3 has worst regret2/3 (minimize max(p,2(1-p))). Similarly y=1 has regrets (1,0), y=0 regrets (0,2), standalone minimax2/3. But choose pin action (x=0) with probability1/2 and (y=1) with probability1/2: on EVERY common context z expected regret exactly1/2, and one bit pinned. This value is tight for this action bank since the uniform z law gives expected regret >=1/2 for every possible individual pin action. Thus the normalized shared-context LP achieves exact strict rate 1/2 vs separate best2/3. Other larger banks may do better; no general conclusion. A finite analytic strict control, not a hard-stock experiment.

## 6. Natural rigorous lower on fresh balanced exact-five small tree-like regions, INCLUDING shared-context mixed action LP

The minimax pin scheme has a substantive structural obstruction, not just the easy positive controls. Let the ACTUAL ORIGINAL source be proper balanced exact-five (every actual variable occurs five times with sign multiplicities 3 and2), and let its SOURCE incidence graph have Berge girth g (ordinary incidence length twice Berge length). Do not infer source high girth from a high-girth native compiler output.

Choose a nonempty U of k original variables CONNECTED in the induced actual variable co-occurrence graph (two variables adjacent if sharing an actual original row), with k+1<g. No prior pins for this statement. Let the touched incidence subgraph first contain U and all actual rows having at least one variable in U, with incidences only to U. It is connected by the chosen co-occurrence connectivity; any cycle would involve at most k inside variables, contradict g>k. Hence a tree. If a single exterior variable occurred in two distinct touched rows, the tree path joining those row nodes (length at most 2k) plus its two exterior incidences forms a simple incidence cycle of length at most 2(k+1), contradict g>k+1. Proper rows forbid duplicate within one row. Consequently after adding ALL exterior variables of the touched rows, those exterior nodes are separate leaves, and the FULL actual touched-row incidence graph is a tree. More generally the proof works for any actual region U with this full touched incidence graph a forest, as verified directly, not just the given girth condition.

Construct ONE genuine law on actual bits of U union E_U satisfying EVERY touched original clause. For each row use uniform distribution on its six nonconstant literal truth triples (001,010,100,011,101,110). Each literal and hence each actual underlying bit has marginal1/2, independent of its sign. On the full touched incidence forest these real row laws glue exactly: root each tree at an actual variable with uniform bit, traverse rows, at a row with one previously assigned parent variable sample other two according to the row law conditional on the parent's actual bit. There are exactly three such nonconstant patterns per parent value, so exact sampling; parent has correct marginal, hence unconditional full row law as specified and newly assigned children also uniform. Acyclicity ensures no already assigned child conflict. This yields a true global distribution y on the region and exterior leaves, not pseudo-moments or independent row copies. Every row touched by U is true under y.

Now take ANY nonempty candidate B subset U, possibly disconnected, and ANY actual pin state s on it. Under y's exterior context the true local minimum m_B(y|E_B)=0 because y itself satisfies all touched rows. Let b=|B|. Each original B variable has at least TWO false literal occurrences under its pinned bit, by genuine sign balance 3/2. All five occurrences are counted in actual rows touching B. Hence total false INSIDE literal incidences >=2b.

For d=1,2,3 let r_d be the number of actual rows touching B with exactly d variables in B. Let c>=1 be the number of components of the incidence subgraph on B and touched row nodes, with edges only to B. It is a forest (subgraph of the full touched incidence forest); all touched row vertices included and every variable has its original 5 incident rows. Edge count minus vertex count gives

    r_2+2r_3 = sum_d (d-1)r_d = b-c.

Let J be the actual touched rows ALL of whose inside B literals are false under s. Each touched row not in J contributes at most d-1 inside false incidences, while a row in J contributes exactly d. Thus

    2b <= total inside false incidences <= (b-c)+|J|,
    |J| >= b+c.

For every row in J, after replacing B by s at the actual outside bits drawn from y, the entire physical clause is false with probability at least1/6:
- d=1: both genuine outside literal bits false has row-law probability1/6 (the one nonconstant pattern with those two zero and the inside literal one);
- d=2: sole remaining outside literal false with probability1/2;
- d=3: no outside literal, row always false.
No independence between different rows is needed; use linearity of expectation, and s fixed independent of y. With unit original row weights this proves the strong single-law lower

    E_y R_{B,s}(y|E_B) = E_y C_B(s;y|E_B)
                        >= (b+c)/6 >= b/6.                         (4)

In particular every deterministic or correlated randomized pin of a fixed small connected B (indeed any such B in a tree region) has worst expected regret at least |B|/6. More importantly the SAME law y works for EVERY candidate B and every state s in the shared-context mixed LP on U. Average the actual context inequalities (1) over this one true law. Using q>=0 and normalization,

    r >= sum_(B,s) q_(B,s) E_y R_{B,s}(y)
      >= (1/6) sum_(B,s) q_(B,s)|B| = 1/6.

Thus EVEN a completely optimized shared-context mixture of overlapping candidate pin choices inside any such tree-like region cannot obtain a worst-context regret rate less than 1/6 for the fresh unit-weight balanced exact-five source. This is stronger and simpler than attempting to lower bound each block's independent adversary separately; the true common NAE-forest law is an exact dual game witness, and violations are physical original rows.

This also gives a useful mechanically verifiable generalization beyond forests. On any actual region U for which one has a genuine law supported on full assignments satisfying all touched rows, with each actual row's every ONEHOT literal state having probability at least eta>0, the row-failure argument in (4) replaces 1/6 by eta (for d=2 there is at least one such state with exterior literal false, d=3 automatic). If the restricted B-incidence graph has cycle rank beta_B, incidence counting is

    sum_d(d-1)r_d = b-c+beta_B,
    |J| >= (b+c-beta_B)_+.

Consequently E R_{B,s} >= eta (b+c-beta_B)_+, and using the same law in any normalized mixed game gives the corresponding minimum per-mass lower over its candidate blocks. For small U such a law/eta can itself be sought by exact LP on the explicitly enumerated actually satisfying local contexts, requiring the indicated true row-pattern marginal lower bounds; the actual beta_B is ordinary forest/cycle count. This is a target-free structural certificate, not an assumption such genuine laws exist for arbitrary regions. For the forest case above the explicit law is known and the exact constant follows.

Scope essential:
- Lower is on INITIAL unpinned, balanced sign, exact-five original SOURCE stock and actual tree-like regions. Fresh high-source-girth permits all connected regions k<=g-2, not arbitrary larger ones.
- It is a worst-context minimax pin budget obstruction even for satisfiable source families; the source itself need not be hard. It is NOT a lower bound on expected failure of actual chosen pins relative unknown optimum on the true source, nor a generic runtime lower.
- After earlier genuine pins the exterior contexts shrink, row costs may be constant, sign balance/useful occurrence counts can change; this does not lower bound subsequent adaptive stages, and a method can pay some expensive seed pins. A uniform per-stage small-rate greedy requirement r<1/6 cannot even start on these fresh small-region banks, but total accumulated budget of a trajectory is not lower bounded here.
- A bank spanning multiple unrelated large regions with cycles in their shared context graph need not share this NAE law. Other optimum acquisition mechanisms (including SCC/common stationary laws, objective pseudometric transport, global reconstruction, conditional reductions) may bypass. Native compiler's high Berge girth alone gives no such SOURCE girth/sign condition.

Conclusion: actual common-minimum intersections and shared-context minimax regret LP yield deterministic safe or randomized budgeted pinning with exact physical optimum comparison. The true NAE-forest dual law rigorously excludes arbitrary tiny robust pin rates on a natural fresh high-source-girth balanced inventory, motivating larger or closure-aware global mechanisms rather than mistaking trivial local regret control for universal near solving.

### Independent exact finite controls for the local forest law (parent)

The parent independently constructed actual balanced exact-five completions with full physical source variable counts 102,177,219,369,561, and designated true local incidence-tree regions of size |U|=1,2,3,5,8 respectively. Across these fixed controls it enumerated 6,838 nonempty actual block-pin profiles, checking the true row-law pattern marginals exactly 1/6 and the minimum averaged regret rates respectively 1/3,1/4,5/18,5/24,5/24 (all at least 1/6). These completions establish a local physical incidence tree, NOT growing global source girth or a hard distribution. No further stock scan or seed tuning; the general lower proof above uses only the actual local forest and original balanced degree-five counts. The earlier weaker 3/49 counting route is superseded by the single common-law 1/6 bound, which also covers shared-context mixtures.
