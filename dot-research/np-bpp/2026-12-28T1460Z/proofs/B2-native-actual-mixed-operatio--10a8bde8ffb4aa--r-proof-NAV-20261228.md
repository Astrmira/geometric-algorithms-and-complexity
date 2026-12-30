# Graded physical defect-budget acquisition via nested tail mixed-tag constraints

2026-12-28. NAV improvement beyond paying entire original factor owners when a mixed tag fails their zero-cost menu. Uses the exact unknown mixed Boolean operation tag solver and the common genuine NU4 robust theorem proved earlier. Pure proof and actual analytic positive source; no new raw stock. The comparator is deliberately a verified graded structural budget, not the optimum original defect cost.

## 1. Actual local physical cost interpretation and budget levels

Let the verified complete semantic factor bank of an original proper cubic exact-one inventory have shared Boolean label IDs. For each factor e with scope J_e, suppose we have an explicit finite integer cost table f_e on EVERY Boolean assignment of its scope. We require a stored genuine local private witness for each profile, attaining or costing no more than f_e(profile) distinct bad original physical rows in its owned row set O_e. Let B_e=|O_e| be a known integer upper bound on f_e. The cost may be the exact minimum among a specified canonical private witness family; it need not be the true minimum among unrelated arbitrary raw material assignments. The requirement is a true constructive bound.

The actual original row owner sets must be disjoint for the main summed-cost statement, and backfill must be simultaneously valid for consistent shared labels: all private choices can be combined, shared material readouts and actual physical rows are respected, and any separate hard original rows outside the owned sets are always exact. Merely overlapping local necessary outer projections or duplicated owners do not suffice. A safe bounded-overlap version may sum per-owner charges and separately check actual union; no unproved additivity on overlapping private choices.

A true original YES must induce some actual shared label profile whose local costs are all zero for this representation. This is completeness of the zero-target cover, not automatic from the existence of locally generated witnesses. We will use no knowledge of such a target in the algorithm. Every profile is allowed at its maximum cost B_e, e.g. by a verified default private assignment. Fixed hard constraints which cannot be removed or witnessed at a maximum budget must be enforced separately; the theorem does not silently treat them as free.

Choose any increasing verified integer list of allowed budgets per factor
\[
0=d_{e,0}<d_{e,1}<\cdots<d_{e,\ell_e}=B_e.
\]
Using all integers is allowed, but not required. Zero-owner-cost factors must either be already verified exact for every realized word or maintained as actual hard backfill dependencies; they are not arbitrarily omitted for free. For B_e>0 let
\[
R_{e,j}=\{x\in\{0,1\}^{J_e}: f_e(x)\le d_{e,j}\}.
\]
These are actual nested explicit Boolean tables; R_{e,\ell_e} is full and R_{e,0} contains the factor's zero-cost local target menu. A true zero target belongs to EVERY listed sublevel table. Intermediate integer budgets not on this list are irrelevant; this flexibility is useful for discrete physical costs.

## 2. Tail tag relations, not an unsafe union of individual levels

As in the parent theorem let T(R) be the relation of variable-specific tags from P={A,O,M,X} preserving Boolean table R by the mixed coordinatewise ternary operation. Define, on the full scope of every factor,
\[
A_{e,j}=\bigcap_{h=j}^{\ell_e} T(R_{e,h}).
\]
Thus A_{e,j} requires the SAME tags to preserve the indicated budget table and every later table in the selected list. It is a nested increasing family of tag relations. A_{e,\ell_e} is full because every mixed operation preserves a full Boolean table. Empty hard Boolean tables impose no tag condition but cannot contain an actual target; this is harmless in the cost-comparator definition, and the true target premise ensures zero-sublevel nonempty as needed.

Every A_{e,j} is closed under the common superposition algebra \Phi and its genuine four-ary near-unanimity term, since it is an intersection of actual tag-admissibility tables. This remains true if one additionally intersects across every observed actual fixed-separator profile for a common strong tag test: condition each full cost table on its actual fixed labels, then impose preservation of every indicated sublevel fiber. Budget choices are then strong across the observed profiles, not adaptive unknown per-phase tags.

It is essential to use this TAIL, not to simply union all tags preserving at least one budget table. Even when Boolean sublevel tables are nested, their preservation relations need not be nested. A superposition of operations each preserving its own different sublevel need not preserve the desired common level. The increasing tail intersections avoid this issue and provide exact composition closure and monotone failure costs. This is a sufficient structural comparator; it can overtest the property of preserving one particular allowed sublevel.

For a global tag assignment p to the actual shared IDs, define j_e(p)=min{j:p|_{J_e}∈A_{e,j}}, well-defined since the last A is full. Its graded physical threshold is b_e(p)=d_{e,j_e(p)}. By nesting, exactly the thresholds with j<j_e(p) are violated. Therefore
\[
b_e(p)=\sum_{j=0}^{\ell_e-1}
    (d_{e,j+1}-d_{e,j})\,1[p|_{J_e}\notin A_{e,j}].
\]
This is an exact telescoping equality, including arbitrary gaps in the allowed budget grid. Let W=sum_e B_e and
\[
C_*=\min_{p\in P^{\text{shared labels}}}\sum_e b_e(p).
\]
The finite minimization is over unknown globally consistent variable-specific tags. It measures cost of selecting tail-preserved actual sublevels. It is NOT the minimum physical defect of an original material word. In particular even a true original YES may have positive C_*. Whole-owner deletion is the special two-level grid {0,B_e}: the tail condition at zero reduces to T(R_{e,0}) because the last level is full, and any incompatible factor is charged B_e. More intermediate verified levels can strictly improve that comparator.

## 3. Exact weighted tag instance and robust acquisition

Construct the weighted tag CSP with each A_{e,j}, j<\ell_e, of weight d_{e,j+1}-d_{e,j}. For original factor scope at most three, simply enumerate its constant-sized tag domain and intersect the checked preservation tables exactly. This is polynomial in the explicit actual input and cost levels. By the telescoping identity, the total violated weight of ANY tag assignment is exactly sum_e b_e, and the minimum is C_*. The total weight is W, at most N for disjoint physical owners.

All these tag relations are preserved by the previously proved genuine common NU4. Use the primary Dalmau–Kozik–Krokhin–K. Makarychev–Y. Makarychev–Opršal theorem on robust CSP with an NU, *Robust algorithms with polynomial loss for near-unanimity CSPs*, arXiv:1607.04787 v4, Theorem 2(1), https://arxiv.org/pdf/1607.04787. As verified previously, for fixed domain size q and maximum relation arity r this randomized polynomial algorithm has loss O(ε^(1/(6q^r+7))) on a weighted instance with optimum violated fraction at most ε. The proof uses the weighted formulation. Here q=4 and r=3, hence denominator 391. We invoke the established algorithm, not a new weighted exact optimum theorem. In the earlier binary-only scope its smaller denominator 31 is possible. The constants depend only on the fixed finite language of NU4-preserved ternary-or-smaller relations on P, not on the input.

For W>0 and C_*>0 the returned tags have expected sum_e b_e at most
\[
 C\,W(C_*/W)^{1/391}
\]
in the direct at-most-three-port case. The exact minimum need not be supplied to the primary algorithm; its optimization and rounding use its measured relaxation, or a small list of explicit comparator guesses can be run and the best observed result kept. If C_*=0 use the deterministic exact common-tag feasibility algorithm, which applies to the entire bank by closure. One need not approximate zero by the robust algorithm. If W=0 the physical costs and hard backfill must be checked separately.

For arbitrary original explicit factor scopes, each A_{e,j} may be represented as conjunction of the actual polynomial-size triple-fiber tag constructions for every sublevel table in its tail. Each such explicit small-in-listing tag table is then exactly ternary-projection decomposable by NU4, yielding a fixed arity-three language. This is polynomial in the given full explicit local cost tables and in the actual number of allowed levels, using the previous O(a m^10) naive construction per relation; no implicit menu enumeration claim is made. Let M_{e,j} be the number of nonvacuous final tests in the exact conjunction representing A_{e,j}, and omit tautological threshold relations (their violations are always zero). Divide the original threshold weight d_{e,j+1}-d_{e,j} equally among those tests. Any comparator violating original weighted thresholds totaling C_* violates derived weight at most C_*. Original threshold failure is equivalent to at least one derived test failure. Put M_max=max M_{e,j}; then sum_e b_e of the returned tags is at most M_max times the actual violated derived weight. Normalizing by W (or the smaller retained weight and using W as a conservative bound) gives expected true total graded threshold cost at most
\[
 C M_{\max}W(C_*/W)^{1/391}.
\]
This is a measured conjunction multiplier, not a harmless universal constant. For direct scopes<=3, use the original full intersections with M_max=1. Rational weights are exact; physical budget increments sum to W. Strong observed-fiber tails may have further genuine test multiplicity; the same accounting applies. For arbitrary overlaps, use the previous safe sum-of-owner-cost bound and actual union verification, not an asserted exact union objective.

Verify all original required tag-preservation conditions using the actual Boolean sublevel tables. Compute j_e(p) by exact checks of the selected budget tail and use the true b_e(p), regardless of reported optimizer values. Repetition and retaining the smallest exact graded payment amplifies success: by Markov the bound times 4 holds with probability at least 3/4 in one run, and independent repetitions raise this. No false physical witness is accepted from a numerical optimization report.

## 4. From acquired graded tags to actual legal near word

For returned tags p, keep the actual Boolean sublevel relation R_{e,j_e(p)} for every factor (rather than discarding the factor). It is preserved coordinatewise by p by the verified tail definition. By the zero-target cover premise each true original target's shared profile is still feasible for all these sublevels: every d_e is nonnegative. Thus on a genuine YES the mixed guard/majority/XOR solver finds a feasible shared assignment, using the exact self-contained prior theorem. With strong fixed-separator fibers, enumerate the actual complete phase bank; the true target's branch remains feasible for exactly the same reason. Failure of the structural comparator acquisition alone is not proof of original NO.

For the resulting profile, use each actual stored private witness. By simultaneous backfill and owner coverage assumptions, the total number U_bad of bad original physical rows is at most sum_e f_e(profile_e) <= sum_e b_e. This includes ALL genuine original rows; the hard separate owner rows were required exact. All shared values and each local witness are explicitly checked.

An arbitrary binary physical word can be too heavy. In a square 3-regular inventory let q_j be the number of original rows with j ones. If |x|<=floor(N/3), it is already legal and its native parity defect D=q_0+q_2 is at most U_bad. Otherwise remove |x|-floor(N/3) selected materials. The exact degree identity gives
\[
3(|x|-\lfloor N/3\rfloor)=q_2+2q_3-q_0+(N\bmod3).
\]
Each removed material changes at most three original parity defects. Consequently
\[
D_{\rm legal}\le q_0+q_2+3(|x|-\lfloor N/3\rfloor)
 \le 2q_2+2q_3+(N\bmod3)\le 2 U_{\rm bad}+(N\bmod3).
\]
This is the actual unrestricted physical trim, not a claim of staying in the semantic chart after trimming. The final word's legal weight and every original parity check are verified. The resulting randomized near guarantee, conditional on the actual zero-target cover and the graded comparator, is stronger than paying every tag-incompatible factor at full B_e. No favorable small C_* is proved for general inputs.

## 5. Strict growing actual source where graded compares much better than whole-owner payment

Use the analytic signed AND gate family of the previous comparator-boundary note: for any connected simple cubic graph G on t vertices, orient edges so each vertex indegree is 0,1,or3 using a maximal independent set (orient edges toward it, orient the remaining degree<=2 paths/cycles to indegree<=1). One actual logical Boolean label per edge, and a signed AND equation at each vertex whose zero-original port tuple is allowed. Signs at opposite endpoints prescribe opposite A/O tag types, and the signed AND graph's unique admissible mixed tag assignment is this exact prescription. Every graph is a known original Boolean YES (all shared edge labels zero). The previous proof gives a nine-positive-logical-row complete private selector gadget per gate, with the four allowed tuples as selectors, three port complements, a private selector complement pair, and fixed force-zero labels.

For a genuine growing-cost calibration choose an integer s>=1. Group vertices into pairs (t is even), and give each pair s additional Boolean port labels b_1,...,b_s shared by its two vertices and no others. These are real additional ports, not arbitrary owner weights. For every gate and every one of its s new ports b add ten distinct logical exact-one penalty rows
\[
(b,P_j,F_j),\quad j=1,\ldots,10,
\]
where for each j introduce fresh shared force motif
\[
(P_j,F_j,G_j),\ (P_j,F_j,H_j),\ (P_j,G_j,H_j).
\]
In the actual force pattern P_j=1, F_j=G_j=H_j=0. Use F_1 as the common forced zero in the nine gate rows. All penalty rows are true iff b=0, and if b=1 all ten have count two. These are genuine port-dependent failures; penalty rows are distinct by their distinct forced pair, their port, or their original gate ownership. Since the port b is shared by the two paired gates, using the same forced pair j in both would create duplicate logical rows. To keep the source proper, give the two endpoints of every paired gate group DISTINCT ten-index banks, using j=1,...,10 on one endpoint and j=11,...,20 on the other. Thus there are exactly TWENTY shared force motifs (sixty rows), and on a shared b the twenty penalty rows are distinct. A gate still has ten per penalty port. The source is connected (every gate has common F_1 in its core, its shared penalty ports connect both banks of force motifs), and every row has three distinct logical labels. Use these twenty force motifs throughout the count below.

The positive logical source has exactly
\[
 R=(9+10s)t+60,\qquad
 V=3t/2+9t+st/2+80
\]
rows and labels respectively: core edge labels, nine private gate labels each, one penalty label per pair and per index, eighty fresh force labels. Apply the previous explicit 21-fold degree-three occurrence-cloud compiler. Its physical material and row count is
\[
 N=21((9+10s)t+60).
\]
Use the previous actual partition of 21 physical rows per logical row (three payload rows plus both cloud occurrence groups). Each gate owner factor has B_e=21(9+10s) physical rows; force motifs are a separate 1260 physical rows with forced canonical private choices. All original physical rows are proper triples with degree-three materials, distinct and connected. This construction does NOT claim growing girth.

Under the canonical repeated logical assignment, all equality cloud groups can be made exact by choosing their private bits based only on the common logical bit. For a fixed original core port assignment, choose the best of the constant-size nine-row private selector assignments. Its actual physical bad-row cost is g_e=3 times its minimum number of bad logical gate rows, since each logical payload row is repeated three times and all cloud rows are true. Thus 0<=g_e<=27, and g_e=0 iff the three shared core port bits form a true signed AND tuple. This is an exact finite local canonical cost table, trivially computable by enumeration of the nine private Boolean labels. For any complete port profile the penalty cost is exactly 30 sum_k b_k (each selected penalty bit has ten bad logical rows, hence thirty physical payload rows). There is no ambiguity across gates because shared port bits are consistent and all force labels fixed; cloud witnesses combine canonically. The actual complete semantic cost is therefore
\[
 f_e(x_{\rm core},b)=g_e(x_{\rm core})+30\sum_{k=1}^s b_k.
\]
It is at most 30s+27 and at most B_e. All port profiles have verified private witnesses. The all-zero core and penalty labels give f_e=0 in every gate, so a genuine physical exact YES exists.

The zero sublevel R_{e,0} is exactly the signed AND relation on its three core ports times the all-zero penalty profile. Idempotence means constant penalty bits place no tag constraint. Hence its core tag conditions are unchanged from the previous comparator proof: a whole retained set of gate owners must be independent in G, and every independent set yields a common tag. The exact whole-owner deletion comparator for this DECLARED grouping is
\[
 P_* =21(9+10s)(t-\alpha(G)).
\]
Instead choose allowed budget levels
\[
0,\quad 27,\quad 57,\quad 87,\quad\ldots,\quad 30s+27,\quad B_e.
\]
They are strictly increasing (B_e is much larger than 30s+27 for s>=1). For d=30k+27 with 0<=k<=s, the exact sublevel is the full Boolean core scope times the at-most-k penalty relation. Indeed if sum b<=k then f<=30k+27, and if sum b>=k+1 then f>=30k+30>d. Every such relation is preserved by the uniform coordinatewise AND3: the output penalty vector is coordinatewise at most each input vector, so its sum is at most k; all core bits are unconstrained. The last sublevel B_e is full and preserved as well.

Thus a SINGLE common tag assignment (uniform AND3 on every shared core and penalty ID) belongs to the tail at level 27 in every factor, giving graded comparator C_*<=27t. This uniform tag is a witnessed analytic comparator, not an optimizer selected after sampling. The graded cost is proportional to the number of gates, not to their increasingly heavy real penalty ports.

In any cubic graph an independent set has at most t/2 vertices: its 3|S| incident edges to the complement are at most 3(t−|S|). Therefore P_*>=21(9+10s)t/2, and
\[
 C_*/P_* \le 54/[21(9+10s)] \longrightarrow 0
\]
as s grows. The strict saving uses genuine physical port-dependent defect rows and exact sublevel preservation, not arbitrary dummy numerical weights. It is a comparison of two verified structural acquisition objectives FOR THE SAME DECLARED semantic owner grouping. A finer decomposition splitting penalty factors could also avoid paying their whole group, and the original YES itself is easy; no lower bound against such alternative solvers or groupings is claimed. The grouped physical transfer is canonical and checked, not optimization over arbitrary noncanonical raw words. No high-girth lift or new sample is needed.

# Conclusion

Graded tail tag constraints give exact weighted physical budget encoding and a robust unknown-polymorphism acquisition algorithm that can preserve weakly widened whole factors at low real defect budgets instead of discarding their entire physical owners. It strictly improves the measured grouping comparator on a growing genuine proper cubic YES family. The theorem remains conditional on full explicit local cost/witness coverage, and on a sufficiently favorable graded structural comparator. It does not prove a universal such budget or any universal NP inclusion.
