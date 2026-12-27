# Actual signed OR3 pairs beyond NAE: total binary cycle composition and gain-graphic dual provider matroid

2026-12-27. This broadens the true complementary-pair owner theorem to arbitrary same-scope pairs of distinct sign patterns at distance at least two (and gives a further guarded distance-one variant). The new tool is an actual rational gain-graphic matrix whose forbidden balanced cycles are precisely the disjoint potentially frustrated binary permutation cycles of the physical local pair relations. Dual column matroid plus actual external-row partition selects signed providers without touching these bad cycles; backfill is genuinely nonaffine. This is a direct synthesis of Boolean relation composition, graph gain algebra and Rado/weighted matroid intersection, not an assumed affine chart of all source solutions. The strongest simple case with all roots in two distance-at-least-two pairs and no forbidden 2-cycle is universally SAT, independent of physical width. An arbitrary exact-five source admits the explicit measured pair-deficiency bound proved below even with partial pairs. No assumption that general hard sources have useful pair banks.

## 1. Actual physical pair bank and total owner relation

Start with any actual proper ordinary signed OR3 formula on n variables of degree exactly five, m=5n/3. Choose any disjoint bank of p actual pairs of physical rows, each pair on the identical unordered triple of distinct actual variable IDs, with distinct sign patterns at Hamming distance either two or three. For example group by actual root triple and find maximum matching on physical row IDs allowing these sign distances. This is polynomial and target-free; if multiple banks attain maximum cardinality their later parameters may differ. No optimization guarantee over all such banks is asserted. All unmatched physical rows become external rows. Each pair factor owns exactly two physical rows and each external factor exactly one; all row IDs accounted.

Each actual variable v belongs to k_v<=2 pair factors (two physical occurrences per pair), and l_v=5-2k_v external literal positions. Thus sum k_v=3p, compressed outside row count m_ext=m-2p, total factor count m-p. Properness means each variable is in at most one position per physical row. No sign-balance prerequisite; for sign-balanced instances the same proof applies.

A distance-three pair is a complementary NAE relation. A distance-two pair has one common-sign root c and two differing-sign roots a,b, and its two actual rows can be written

  (ell_c OR ell_a OR ell_b),  (ell_c OR NOT ell_a OR NOT ell_b),

where ell are signed readouts of actual variable bits. If ell_c=1 both rows true; if ell_c=0 the other two actual signed values must be opposite.

Every root of either pair type is a universally feasible OWNER: given any values for the other two roots, the remaining bit can be set to satisfy both actual rows. For NAE the two already-fixed values either differ, or choose the remaining opposite. For distance-two:
- if owner is the common root, set its common literal true;
- if owner is a differing root, when the common literal is already true either assignment works, otherwise choose its differing signed literal opposite the other differing value.
Hence there is a total relation from arbitrary other bits to at least one actual owner bit. This fact is weaker than saying all three root vectors form an affine code; they generally do not.

We want distinct owners of pairs and a separate set S of actual external provider variables (each provider serves at most one external row), with all external chosen providers pinned to their selected actual signed true values. Any other root not chosen as a pair owner can be set arbitrarily. Every owner affects its own factor and at most one other pair factor, since k_v<=2, so directed dependency is functional exactly as in the preceding complementary-pair theorem. Tree vertices can be processed leaves toward sinks/cycles using the universal owner property; the only nontrivial issue is the real binary relation around a cycle.

## 2. Exact binary cycle fixed-point criterion

On a remaining directed owner cycle, each factor has its outgoing owner root and the incoming predecessor owner root unassigned; these are distinct actual variables. Its third root has a fixed value from tree/nonowner assignments. The physical pair factor now defines a binary relation R(input,output), where input is incoming owner's original Boolean bit and output its own owner's bit. The relation is TOTAL: for every input bit there is at least one output, by the universally feasible owner property. For the distance-two/three bank, both coordinate directions are total.

The following elementary two-state algebra is useful and extends to merely forward-total relations. For a list of forward-total binary relations R_1,...,R_s on {0,1}, their composition is forward-total. A cycle has a consistent assignment exactly when the composition contains a diagonal pair (a,a). If it does not, totality and the two-element domain force the composition to be precisely the swap permutation relation {(0,1),(1,0)}. If a composition of total relations is a permutation relation, EVERY factor is itself a permutation relation: suppose the first factor maps two distinct input bits to a common intermediate value. Any total suffix has at least one output from that value; this produces a common output for both initial bits, contradicting the final permutation. Thus the two nonempty first-factor row images are disjoint in a two-element set, hence singletons and the first factor a permutation. Cancel its invertible map; induct on the suffix. The one-factor case immediate. Consequently a composite has no fixed point if and only if every factor is a permutation and their composite is swap. This proves the needed **nonpermutation forces cycle feasibility**, even when a nonpermutation factor is constant rather than multi-valued.

For the actual distance-two/three pair factors with third root fixed, inspect the genuine two physical rows:
- If the two signs on the fixed third root differ, exactly one owned row is already satisfied by that root and the other reduces to proper OR2 on the remaining distinct cycle roots. Its relation has three feasible pairs, not a permutation.
- If the third root has common sign and its fixed literal is true, both owned rows satisfied, full two-bit relation, not a permutation.
- If third root has common sign and its fixed literal is false, we are at distance two and both cycle roots are its two differing-sign ports. The two owned OR2 rows enforce their first-row signed values opposite, giving a permutation input->output.

At a distance-two factor v with differing root edges e,f, write the first row's negation bits as a_{v,e},a_{v,f} (0 positive,1 negative). The last case gives exact permutation

  x_e XOR x_f = c_v,    c_v=1 XOR a_{v,e} XOR a_{v,f}.

The shift is independent of which of the two owned rows is taken first, since swapping them toggles both differing signs. It is also symmetric in e,f. A cycle whose every factor has such a permutation has composite shift XOR_v c_v, infeasible iff that bit is one. If any factor has a nonpermutation the preceding lemma gives feasibility independently of every other fixed third bit.

Form the undirected actual pair graph on the p factor vertices: actual variable with k=2 is an edge between its two distinct pair factors; with k=1 it is an actual half-edge incident to its unique pair factor; k=0 has no pair endpoint. No graph loop because a proper pair has only one occurrence of a given variable in each owned row and the two factor IDs are distinct. Parallel ordinary edges allowed.

Define the dangerous ordinary-edge subgraph: keep an edge only if at BOTH endpoints the pair is distance two and that actual edge is one of the two differing-sign ports. Each vertex now has degree at most two. Its ordinary cycles, including parallel-edge cycles of length two, are vertex-disjoint, since a connected max-degree-two multigraph containing a cycle consists exactly of the cycle. For each actual such cycle C compute XOR c_v over its vertices. Call it FORBIDDEN if this parity is one. They are precisely the potentially infeasible permutation-only cycles; all are vertex-disjoint. This test is independent of all unknown truth values, and includes cycles that would happen to be rescued by a true common literal (we forbid them anyway). Denote by b_2 the number of forbidden cycles of length two; let F be the whole forbidden cycle list. All mechanically obtained using original root signs/IDs.

Every other simple cycle of the actual pair graph is guaranteed feasible after arbitrary fixed third-bit assignments. If it is not a dangerous cycle then some local two-bit relation is nonpermutation. If it is dangerous but even, either some nonpermutation (common literal true) occurs or all permutations compose to identity. In both cases the exact lemma applies. Cycles can be solved with only two possible initial bits and ordinary Boolean relation propagation/backtracking; no exponential assignment search around a long cycle.

## 3. Actual rational gain-graphic matrix eliminating forbidden cycles

Construct a rational p-by-n matrix A, one actual column per root ID, one row per actual pair factor:
- If root e has two pair endpoints u,v, orient that ordinary edge arbitrarily and set its column e_u-g_e e_v, where e_u,e_v are standard unit columns.
- If k_e=1, use the unit column e_u at its single pair endpoint (half-edge).
- If k_e=0, use the zero column.

Set g_e=1 on every ordinary edge of a forbidden cycle in F. For every other ordinary edge choose a distinct positive prime as g_e. Deterministic acquisition: enumerate enough first primes by sieve/trial division using the standard elementary polynomial upper bound on the nth prime (the usual n-th prime O(n log n) bound suffices, or a larger polynomial cutoff). Thus entries have polynomial bit length, are positive nonzero rationals (in fact integers). Alternatively the exact graph rank characterization below is a polynomial independence oracle and avoids evaluating gains. No probabilistic numerical rank or generic-real assumption.

For a simple cycle, when traversing an edge along or against its chosen orientation multiply its gain or inverse according to the induced row dependence relation. Product equals one if and only if every edge gain is one: a distinct prime appears on an ordinary simple cycle at most once with exponent +1 or -1, so any nonunit gain leaves a nonzero prime valuation. A simple cycle wholly within the union of forbidden cycles is exactly one of them, since they are vertex-disjoint and no other edges of (g=1) exist. Therefore the balanced simple cycles of A are EXACTLY the actual forbidden cycles F, not all cycles in a guessed signed graph. Positive unit gains on a forbidden odd XOR cycle are an algebraic *penalty encoding*; they do not assert its physical permutation composition is even. Here "balanced" means gain product one, which deliberately encodes the cycles we avoid.

### Exact rank of arbitrary actual column subsets

For a subset U of actual root edges, take the spanning ordinary graph on all p pair vertices using ordinary edges in U, with retained half-edges from U attached to their actual endpoints. Zero columns have no effect. Call a connected component algebraically balanced if it contains no retained half-edge and every ordinary simple cycle in it is forbidden (acyclic components included).

A left row-null vector y satisfies y_u=g_e y_v along each retained oriented ordinary edge and y_u=0 at every retained half-edge. On a connected ordinary component, if one y value is nonzero then all are nonzero and determined by one scalar through a spanning tree. Such a nonzero scalar is consistent exactly when all ordinary cycle products equal one and no retained half-edge is present. Otherwise all entries zero. Thus the exact rational left nullity equals b(U), the number of algebraically balanced components including isolated vertices with no half-edge. Consequently

  rank_A(U)=p-b(U).                                         (1)

In particular A has full row rank p on the complete actual ground set. A component containing any half-edge has zero row nullity. A component with none is an ordinary cubic multigraph (all three actual pair ports present, no half-edges). If it were balanced, all its simple cycles would be vertex-disjoint forbidden cycles. Its cycle-space dimension is |E|-|V|+1=|V|/2+1 because cubic. Every cycle-space vector is a sum of simple cycles, and the forbidden simple cycles are vertex-disjoint independent vectors; hence this dimension would equal their number, at most |V|/2 (each length at least two). Contradiction. Isolated case with p=0 vacuously full row rank zero. Thus (1) applies with rank_A(E)=p generally.

A basis J of this actual column matroid has size p. Its components have zero balanced deficiency and independent columns. In each ordinary connected component C the number of retained columns must equal |C|, since rank full on that component and no dependent columns. If at least one retained half-edge, an ordinary spanning tree already needs |C|-1 ordinary edges, so exactly one half-edge and ordinary tree. If none, exactly |C| ordinary edges gives one ordinary cycle and it is NOT forbidden (otherwise balance). No zero columns in a basis. This characterizes exactly the permitted basis-component structure.

## 4. Dual matrix, actual external provider copies, and exact counted near bound

Let D be a rational matrix whose rows form a basis of the kernel of A (equivalently transpose of an n-by-(n-p) kernel basis matrix). Its columns are indexed by the same actual variables, and form the dual column matroid of A. The needed rank identity is immediate even without invoking matroid duality classification: projection of ker A onto actual coordinate set T has kernel ker A_{E\T}, hence

  rank_D(T)=(n-p)-[(n-|T|)-rank_A(E\T)]
           =|T|-b(E\T).                                     (2)

This is computable by exact rational Gaussian elimination, polynomial bit complexity via determinant bounds on the polynomial-bit A entries. In fact the rank oracle (1) suffices. D may have loops or parallel columns; we retain all actual IDs. Independence of selected provider variables S in D is equivalent to rank_A(E\S)=p, so their complement contains a full gain-column basis J. (For whole full-paired class, if |S|=m_ext=n-p then J=E\S itself.)

External factor rows may share actual roots because some variables are not in two pairs. Construct optimization ground set of every ACTUAL external literal occurrence as a separate option. Its linear matroid column is the D column of its original variable; copies of the same variable are identical columns, so an independent set can never choose it more than once (zero columns not selectable). Row partition matroid allows at most one actual occurrence per external row, including its correct sign. A maximum-cardinality common independent set gives distinct provider variables S, one for each represented physical external row; choose its actual signed literal true. This acquisition is polynomial ordinary linear/partition matroid intersection, not a new matroid primitive. If weighted preference needed, use ordinary weighted intersection; the count bound below applies to maximum cardinality.

To bound its deficiency, use the classical Rado criterion/minmax, equivalently the matroid intersection rank formula restricted to actual row subsets. For a subset R of external rows let T_R be the union of their actual variable IDs. The linear rank of all their options is rank_D(T_R). The maximum number of missing rows in this provider construction, minimized over common independent sets, equals

  d=max_{R subset external rows} (|R|-rank_D(T_R)).

This formula follows also from the standard two-matroid minmax: minimize rank_linear(U)+rank_partition(options\U). Let R be rows whose entire option set lies in U; the second term is m_ext-|R| and rank_linear(U)>=rank_D(T_R); equality attained by U equal to all options of R. Rearrange.

For any actual T, consider a balanced component C of A's retained columns E\T. No retained half-edge; all retained ordinary cycles are forbidden and vertex-disjoint. Let v_C=|C| and c_C be its cyclomatic number (= number of simple cycles since all such cycles are independent disjoint forbidden ones). Its retained number of ordinary edges is v_C-1+c_C, and c_C<=v_C/2. The number of removed original pair incidences at its vertices equals

  L_C=3v_C-2(v_C-1+c_C)=v_C+2-2c_C.

This counts actual removed edge HALF-incidences even if both endpoints belong to C; a removed half-edge contributes once. There is no retained half-edge in a balanced comp, and every factor originally has exactly3 actual variable ports. Thus L_C>=2. When L_C=2, equality v_C=2c_C implies all its vertices lie on forbidden cycles of length exactly two (and c_C>=1 since C nonempty). Distinct balanced components with L_C=2 use distinct members of the global b_2 list. Every other balanced comp has L_C>=3. Summing over balanced components charges removed actual incidence endpoints at most once, hence

  3 b(E\T) - b_2 <= sum_{e in T} k_e.                       (3)

This is a true endpoint-count bound even when deletion splits H and even when some roots occur as half-edges or no pair endpoints.

For R external rows, each has three actual literal positions. Since variable e occurs externally l_e=5-2k_e times, count repetitions to get

  3|R| <= sum_{e in T_R} (5-2k_e).

Combine with (2),(3):

  |R|-rank_D(T_R)
   = |R|-|T_R|+b(E\T_R)
   <= [sum_(e in T_R)(5-2k_e-3+k_e)+b_2]/3
   = [sum_(e in T_R)(2-k_e)+b_2]/3
   <= 2n/3-p+b_2/3,

since k_e<=2 and sum k_e=3p. Therefore

  d <= 2n/3-p+floor(b_2/3).                                  (4)

The first term is an integer because 5n=3m. Use actual measured deficiency if smaller. The bound can be trivial or large for sparse paired banks, but is explicit and holds without a YES premise. No assumption of small forbidden-cycle count in arbitrary sources.

## 5. Genuine physical backfill and consequence

Given a selected independent external provider set S, compute a gain-column basis J disjoint from S; it exists by (2), and can be found by greedy independence in the complement. Choose actual owner assignment on J: in each component with ordinary tree and one half-edge, orient all ordinary edges toward its half-edge endpoint and assign that endpoint its half-edge owner; in each unicyclic component orient its cycle cyclically and other edges toward it. Each pair factor receives exactly one distinct incident original variable as owner, and every J root serves exactly once. Thus every pair node's actual owner occurs in at most one additional pair node, or is private. Every actual owner cycle is the corresponding unicyclic component's single cycle, necessarily NOT forbidden. All other roots S pinned to make chosen external literals true; set remaining unowned roots arbitrarily. (They may occur in several external rows, which does not jeopardize the protected provider rows.)

Process functional trees leaves to sinks/cycles using universally feasible owner root; exact actual truth assignment for the two other signed values always possible by §1. On an owner cycle, the third physical variable in each factor fixed; by §2 its allowed cycle has a total binary composite with a fixed point. Use two-state propagation/backtracking to choose true cycle bits. All physical pair factors then satisfied, i.e. all 2p original paired rows. All matched external rows have protected true provider literals. Thus true original row defect B is at most the measured unmatched external count d from §4:

  B <= d <= 2n/3-p+floor(b_2/3).

This is deterministic polynomial arithmetic and actual Boolean backfill. All rows verified. No parity/cost relaxation, and no need to preserve every satisfying assignment inside the chosen provider domain.

In particular if every root participates in exactly two actual distance-two/three pairs and one external occurrence (p=2n/3), and b_2<=2, EVERY such formula is SAT. The common transparent case is loopless SIMPLE cubic pair graph, where b_2=0 automatically. The source may be sign-balanced as an independently checked additional property, but not needed. Arbitrary signed local readouts and noncomplementary distance-two pair relations supported. More generally if p=2n/3-o(n) and b_2=o(n), then every instance has vanishing defect fraction. As in the complementary-pair theorem, target classes with exact all-SAT or universal o(n) defect cannot contain a fixed positive-gap NO promise. This is an elementary emptiness statement, not a claim of a complexity assumption.

The original complementary-pair proof is recovered without the gain complications: there are no forbidden cycles, and the rank of A is the bicircular rank of the underlying graph (unit half-edges, graph edges with independent distinct prime gains). The ordinary compressed incidence owner matching suffices in that special case. This new gain choice precisely removes the additional parity-frustrated cycles of noncomplementary physical pairs.

## 6. Broader actual distance-one same-scope pairs with admissible owners (optional extension)

One can allow any distinct pair sign patterns, including distance one, at a measured additional charge. A distance-one pair shares the signs on two roots and reverses the third. It is logically the OR2 of its two common-sign literals: (a OR b OR c) AND (a OR b OR NOT c). Either COMMON root is a universally feasible owner (set its common literal true); the differing root is not admitted as owner. There is now one excluded candidate incidence per actual distance-one factor. Let q be their number. All original rows still owned and represented.

Modify A using only ADMISSIBLE owner endpoints: if a root has two admissible pair endpoints make its gain edge as above; if one, make a half-edge unit at that endpoint; if none zero. This is a *candidate-owner* graph. The true dependency of an owner variable may nevertheless enter another pair factor at its excluded differing-sign root. We must explicitly account for this below. Distance-two/three factors all three roots remain admissible. The dangerous graph and forbidden cycle list unchanged on distance-two nodes' differing ports (both admissible), so forbidden cycles still vertex-disjoint. Gains and (1),(2) remain exact on the candidate graph.

Full row rank still holds. In a connected component of the full candidate graph with no half-edge, let t be number of distance-two/three vertices (candidate degree3), q_C the number of distance-one vertices (candidate degree2). Its ordinary edge count is (3t+2q_C)/2 and cyclomatic number t/2+1. Every forbidden cycle consists solely of distinct distance-two vertices and has length>=2, hence all vertex-disjoint forbidden cycles number<=t/2. Thus not all cycles forbidden, so full row rank.

For any balanced component of the retained candidate graph E\T, no retained half-edge, and all its cycles forbidden, let t_C count non-distance-one nodes in it, q_C distance-one nodes. Its removed admissible endpoint incidences are

  L_C=3t_C+2q_C - 2(t_C+q_C-1+c_C)
     =t_C+2-2c_C >=2,

since cycles vertex-disjoint solely in non-distance-one nodes of length>=2. Boundary count 2 implies t_C=2c_C: if t_C>0 at least one forbidden 2-cycle belongs to this component; if t_C=0 the nonempty component contains a distance-one factor. Thus there are at most b_2+q such components, all others have >=3. Let a_e<=k_e be number of admissible pair endpoints of actual variable e. Then

  3b(E\T) <= sum_{e in T} a_e + b_2+q
            <= sum_{e in T} k_e + b_2+q.

Same actual external occurrence counting/dual parallel-copy intersection yields

  d <= 2n/3-p+floor((b_2+q)/3).                               (5)

This is a conservative bound; actual rank/provider deficiency may be much smaller.

A gain-column basis assigns exactly one distinct admissible owner per actual pair as before (orient candidate ordinary tree+half-edge or allowed cycle). FOR TRUE BACKFILL, form the full actual functional graph on pair factors based on where that owner REALLY occurs, INCLUDING its possible other inadmissible endpoint. All roots still have k_e<=2 actual pair occurrences, so true outdegree<=1. Some actual cycles can differ from the candidate-basis components because a candidate half-edge may go to an actual inadmissible endpoint. But every actual cycle involving such an excluded endpoint must contain a distance-one factor. At a distance-one factor on a true cycle its owner is a common root; once the third true bit is fixed, the input->owner relation is total and NONPERMUTATION:
- fixed third is the differing-sign root, one row reduces to OR2 on the two common roots (3 feasible pairs);
- fixed third is the other common root and its literal true, both true (full relation);
- fixed third is the other common root and literal false, owner common literal must be true regardless of differing incoming bit (constant relation).
Thus by the forward-total composition lemma, EVERY actual cycle through a distance-one factor is feasible, regardless of other local bits. An actual potentially infeasible cycle therefore consists only of distance-two factors traversing their differing ports, with odd XOR parity as before. All its edges have both endpoints admissible and are in the selected gain basis J, so that forbidden balanced cycle would be linearly dependent by itself, impossible. This argument covers true dependency cycles created by half-edges; it does NOT confuse candidate components with actual factor components. Tree vertices use only their actually admissible owners, so arbitrary fixed other bits feasible as above. Exact true cycle solve via composition, then every pair satisfied. Matched external providers protected, true original defect B<=d bounded by (5).

Thus one may mechanically pair all possible DISTINCT sign-pattern rows sharing their same actual root triple (rather than only complements or distance>=2), with explicit measured p,q,b_2. The additional q contribution may make this weaker than choosing a more conservative bank; there is no claim of an optimal joint pairing bank. For p=2n/3 and b_2+q<=2 it still gives exact universal satisfaction. Scope only proper rows, each variable degree exactly five, and actual disjoint pair bank; general formulas without such repeated scopes not assumed favorable.

## 7. Summary and limits

The earlier complementary-pair matching proof gave true source satisfaction via arbitrary owner maps because every NAE cycle had an OR2 rescue. General signed same-scope pairs have a real permutation-cycle parity obstruction. Its potentially frustrated cycles form a mechanically recovered vertex-disjoint subgraph, making it possible to encode EXACT cycle avoidance as rational gain-graphic column independence. Dual rank + actual row partition turns that algebraic restriction into a true signed external provider bank. The endpoint-count bound charges only actual missing pair incidence capacity and truly problematic short cycles (and optional restricted-owner nodes), not a made-up local cost.

This is a cross-domain positive theorem for a verified structural class, with complete actual owner proof and no hidden target. It neither assumes universal small paired deficiency nor proves arbitrary balanced exact-five/Petrank source solving. No NP inclusion follows. No new raw numerical run; independent mathematical audit requested. All standard matroid intersection/Rado and elementary graph rank facts used as established backends.
