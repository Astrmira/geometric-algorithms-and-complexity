# Mechanical phase-separator acquisition by physical 2SAT equality witnesses: nonlocal coherent source flips

2026-12-27, C4. Actual proper signed OR3 source after raw recovery, baseline x arbitrary. Target-free conditional exact search that can recover simultaneous phase switches across large private regions, with no assumption of private perfectness, low treewidth, or a supplied phase partition. No generic small separator or NP inclusion.

## 1. Actual phase chart of any chosen boundary B

Let z be flip bits relative to baseline x, so the sole forbidden pattern of clause r is f_r, the indicator of its currently TRUE literals (nonzero for initially good rows and zero for bad rows). Let Bad be the actual initially failed owner set, size D. Choose a boundary variable set B hitting every bad clause, and a fixed flip value beta for each v in B. This boundary is a search state, not presumed compatible with an unknown target.

All clauses disjoint from B are initially good (by hitting); call them private. Every other row is active and after substituting actual beta becomes length <=2 (possibly tautology or constant false). For a private good row, require its three flip bits to be equal. If its initial truth pattern is mixed (one or two true), both uniform flips 0 and 1 preserve its true clause. If initially all three true, additionally require the common flip zero. These constraints guarantee actual private clause satisfaction.

Equivalently the connected components of the actual private variable-clause hypergraph each have one common flip phase. A component containing an initially alltrue private row has phase fixed zero; every other component is free. Isolated outside-B variables are singleton phases. For fixed beta, the actual phase chart on all remaining variables is exactly a 2CNF:
- for every PRIVATE row (a,b,c), add z_a=z_b and z_b=z_c, each as two ordinary implications, all four CNF clauses carrying that actual original row owner ID;
- if that private row was alltrue, add unit not z_a, same actual owner;
- for every ACTIVE row, substitute beta on its actual B variables, simplify its remaining OR of actual signed flip literals to at most two (or unit, true, false), and add it with its actual row owner.

This direct physical-variable 2SAT representation is crucial: equality paths that enforce a private component phase are themselves actual labeled implication paths. There is no need to guess a compressed graph, expand arbitrary semantic messages, or infer that a large component remains connected after deleting rows. Every actual satisfying assignment of this 2CNF extends beta to a verified true original source satisfying assignment. The converse is not claimed for all source assignments; the added equalities are sufficient phase restrictions.

## 2. Definition of compatible phase separator and target-cut sufficient condition

A phase-separator witness of size k means an actual set B* of <=k variables hitting every initially bad clause, and a TRUE original satisfying assignment whose flip vector t relative to x is constant on every connected component of the private hypergraph of clauses disjoint from B*. Equivalently t satisfies the above explicit 2CNF with B=B*, beta=t restricted to B*: every private row uniform, and alltrue private rows of a true satisfying target automatically have common flip zero. The search is not told B* or t.

A concrete sufficient condition is a true satisfying target t for which at most h actual original clauses have heterogeneous flip values among their three variables (some flipped and some unflipped). Choose one variable from each of those h owners and from each initially bad owner not already hit. Then B* size <=D+h (overlap can only reduce) and every private row is uniform in target flips. As components are linked by such rows, target is componentwise uniform; an alltrue initial private row cannot have common flip1 in a satisfying target. This is a genuine large nonlocal phase condition: t may differ from x on arbitrarily many variables (whole source regions), not a Hamming-distance bound. Neither D nor h is asserted small generically on YES.

## 3. Exact physical contradiction witness and safe branching

Maintain B,beta in a recursive search, initially empty. If an actual initially bad owner has all its variables outside B, branch adding one of those three actual variable IDs to B and assigning either flip bit (at most six children), preserving beta on old B. Any compatible comparator B* extending current B must contain at least one of the row's variables, and the corresponding target bit is one of the two children. Continue until B hits every bad row (or depth k exhausted).

Now construct the labeled physical 2CNF of §1. If satisfiable, return actual true original source solution, checking every row. If a fully substituted active row is false constant, all its variables already lie in B, so no original solution extending beta exists: prune that branch. There can also be a constant false active row after explicit pin simplification only when all its unfixed terms removed by constants; here direct construction keeps private variables as proper 2SAT variables, so a false constant is genuinely all-B (no mistaken phase substitution). Tautologies are omitted.

Otherwise, if 2CNF unsatisfiable, ordinary implication graph has a bit v and its opposite in the same strongly connected component. Extract actual directed paths v→not v and not v→v. Every implication edge comes from a concrete unit/2-clause and carries the actual ORIGINAL clause owner supplying it, including equality implications and alltrue units from private rows. Let R be the union of all these owner IDs and T the union of ALL three original variable IDs of rows in R, discarding those already in B. Note we include all row variables, not just endpoints of a used implication: adding its third variable could remove a private row from the equality chart and matters.

**Witness persistence.** Suppose B* contains B and has NO extra variable in T, and beta* extends beta. Each original private row owner in R remains disjoint from B* (it was disjoint B, and any new endpoint would be in T). Thus its 2SAT equality implications and any alltrue unit still present in the enlarged private chart. Each original active owner in R already touched B, and no previously private variable of that row is newly in B*. Hence its substitution under beta* is identical to that under beta, yielding identical active binary/unit implication clauses. Thus both actual contradiction paths still exist in the 2SAT chart of B*, a contradiction to any compatible phase target with those B values.

This is the precise split-safe argument: enlarging B may split or remove entire other private components, but a physical equality path used by the witness cannot break unless a variable of one of its actual owner rows enters B*. No equality inferred merely from compressed component membership has been assumed to survive. Newly fixed variables elsewhere do not change these retained actual implications. The same proof is valid for fixed zero phases via their actual alltrue owner units.

Therefore for any compatible comparator B* and target t agreeing with current beta, B*∖ B must intersect T. Branch adding one actual variable v in T and its true unknown flip bit (both possibilities). If T empty, no compatible extension; a purely all-B actual contradiction is in fact an ordinary safe prune. If |B|=k and no solution, discard. By induction along any comparator witness, there is always a live child contained in B* with matching target values, until its phase chart is satisfiable. Thus the entire search is complete for the existence of a compatible phase separator of size at most k. It is not complete for source SAT with no such separator budget. If all branches fail, report only no compatible small phase-separator (unless separately all source assignments ruled out, e.g. all variables fully enumerated), not unconditional source NO.

A satisfying output is always genuine original SAT, so correctness of a positive answer never depends on comparator existence or a claimed probability.

## 4. Complexity and mechanical witness shortening

Let w be the maximum number of distinct outside-B variables in the actual contradiction witness at any reached branch (or a verified cap, returning UNKNOWN if exceeded). Each expansion has at most 2 max(3,w) children, and adds one new actual variable. A node only performs polynomial-size 2SAT construction, SCC, and witness extraction on actual source rows. Thus time

        (2 max(3,w))^{O(k)} poly(n+m),

default w<=n. In particular general k=O(log N) gives deterministic target quasipolynomial N^{O(log N)}; for fixed k polynomial. If measured w=polylog N, the bound allows k=O(log² N/loglog N) for the same target QP; constant w allows k=O(log² N). No bound on w or k is claimed for arbitrary source. The algorithm uses actual phase uniformity, not a hidden linear low-width decomposition or an external target oracle.

The direct physical implication graph gives a useful mechanical witness acquisition/shortening: choose shortest contradictory paths inside the SCC, with unit edge length or a nonnegative edge charge equal to number of outside-B actual variables in that implication's owner. The sum of these charges upper bounds the union branch size (possibly overcounting repeated owners). One can evaluate several contradictory root literals and retain the smallest verified actual owner-variable union. More strongly, given the owner list of any contradiction, repeatedly tentatively remove one of its owners and rebuild ONLY the corresponding restricted 2CNF (same B,beta and correct private equality/row units) to test if contradiction remains. Keep deletions that preserve UNSAT. The inclusion-minimal remaining actual owner set is still a valid persistent witness; this is polynomial by 2SAT, and cannot enlarge its branch variable union. It need not be globally shortest. Because witness equalities and active implications are on physical variables and carry owner IDs, this tests genuine paths and avoids charging long arbitrary phase-component decomposition trees. This is a mechanical local certificate selection, not a guarantee of small cores.

The old global phase correction with fixed B=all-bad or its hitting set is recovered as one successful branch/chart. Here B is ACQUIRED by actual bad-row and 2SAT contradiction witnesses and its values simultaneously explored, not fixed by a guessed target. This can handle arbitrarily many private regions and arbitrary active interactions from a small actual separator, even when private components themselves have large treewidth and no exact SAT oracle. It is a nonlocal coherent-target condition, not general SAT.

## 5. Near-source scope and analytic positive connection

On the previously verified balanced exact-five high-width source phase family (c4-benign-source-actual-gf2-pro--bbfce3492cfd58--ction-20261227-proof.md), B*={three distinguished variables}, t sets them1 and flips the six demanded large flexible groups, leaves fixed groups0. This is a compatible phase witness of size3, regardless of private group size/width and large total Hamming change. The present mechanical witness search thus finds a true exact source solution in polynomial time on that family, without receiving the three variables or their target values. (No new raw run; follows from the proven family certificate.)

A true returned source satisfying assignment has exact native odd canonical backfill and all original physical rows are verified on the accepted rank-light reduction. The mechanism does not establish that every arbitrary proper exact-five source YES admits a small heterogeneous-cut phase separator relative to any mechanically found baseline. In particular h can be linear even when target and baseline have a balanced cut in an expanding incidence graph. No universal sublinear-error, fixed-gap solver, algorithmic lower bound or NP inclusion asserted.

## 6. Stronger h-only exact chart (no initially bad-owner hitting requirement), optimized owner encoding

The initially bad-owner hitting prerequisite in §§1–3 is unnecessary. This strictly strengthens the compatible phase-separator condition without changing the proof of physical witness persistence. For arbitrary B (including empty), a private row, disjoint from B, has any one of the three actual initial truth types:
- mixed (one or two currently true): uniform flips 0 or 1 keep it satisfied;
- alltrue: uniform flip0 required;
- allfalse (initially bad): uniform flip1 required, which makes all its literals true.

Therefore encode each private mixed row's uniformity by the three cyclic implications
        z_a -> z_b, z_b -> z_c, z_c -> z_a
on its distinct flip bits, logically equivalent to equality of all three. Encode each private alltrue row by the three units z_a=z_b=z_c=0, each private allfalse row by the three units z_a=z_b=z_c=1. All are labeled by their one actual physical owner. This is exactly the desired uniform component-phase chart with any monochromatic private row pinning its component to the required phase (conflicting alltrue/allfalse rows yield a real contradiction). Every touched active owner still simplifies after B values to ordinary OR<=2. Start the branch search directly at B=empty, beta empty, without first hitting initially bad owners. All physical 2SAT contradiction persistence arguments in §3 remain verbatim: any comparator B* avoiding the outside-B variables of a witness leaves those private mixed implication owners or mono units private and unchanged, and active substitutions identical. Branch on actual witness variables and their flip values as before.

For a true satisfying target, let h be number of actual source clauses HETEROGENEOUS in its flip pattern relative to baseline. Choose B* to hit JUST these h owners, one actual variable per heterogeneous row. No extra initially bad-row condition: a private initially bad homogeneous row necessarily has target common flip1 (otherwise still bad), which we now encode; a private alltrue homogeneous row must flip0. All private mixed rows are homogeneous by comparator construction. Thus a compatible phase separator of size <=h exists, even when the initial number D of bad rows is linear. The exact search time is N^{O(h+1)} in general (or measured witness bound below), not N^{O(D+h)}. This is still conditional on h small, not claimed from existence of a target alone.

### Actual shortest-witness constant approximation

Use the direct physical implication graph, retaining owner labels for duplicate implications (parallel actual origins may have different branch variables). Within one row, identical implications may be deduplicated, but never merge different owner IDs without preserving a chosen actual origin. A mixed row's three cyclic implications are three binary clauses, each yields at most two directed implication edges, so <=6. A mono row's three units each yields one directed edge (even if a two-identical-literal implementation emits both, deduplicate per owner or retain <=6). An active row contributes <=2. Thus every actual original owner contributes at most SIX directed edge occurrences to this physical graph.

Assign each implication edge nonnegative additive cost equal to the number of actual owner variables outside B (at most 3). For every contradictory root literal v in its SCC, compute shortest weighted path v→not v and shortest reverse path; choose smallest total cost over all contradictory roots. Paths can be simple (cost nonnegative), retaining each traversed edge's exact owner. Their union of actual outside-B variables yields a branch witness as in §3.

If R* is any set of actual owner rows whose restricted physical 2CNF already produces contradiction, and T* is its union of outside-B variables, occurrence bound at most five gives
        sum_{r in R*} |scope(r) minus B| <= 5 |T*|.
Within its restricted graph there are two simple contradictory paths for some root, and their combined weighted edge cost is at most
        2 * 6 * sum_{r in R*} |scope(r) minus B| <= 60 |T*|.
Indeed no edge used twice within one simple path, an owner has <=6 edges, and the factor two accounts for separate paths. Our globally chosen shortest pair in the full physical graph has cost at most that, and union branch variable count at most its additive cost. Hence this is a deterministic 60-factor approximation to the smallest actual physical owner-variable contradiction witness (for proper source degree<=5), regardless of duplicate origins. In the earlier two-equalities plus single-unit encoding the analogous safe constant is 2*9*5=90. Pure all-B false constant is handled exactly before implication graph; no zero-cost missing owner problem. The optional owner deletion minimization by repeated restricted-2SAT tests can only shrink the returned union further.

The algorithm of §§2–4 thus has measured time (2 max(3,w))^{O(k)} poly(N), and now k<=h for the target heterogeneous-row parameter alone. If w is polylogarithmic, k=O(log²N/loglogN) suffices for strict N^{O(logN)}; general w<=N requires k=O(logN); both conditional, no generic small witness.

## 7. Polynomial global h-near correction by baseline-tight weighted cut surrogate

The same heterogeneous-row parameter gives an even simpler POLYNOMIAL near solver, without exact phase-separator search or any guessed target. Use weighted soft uniform-phase penalties rather than hard equalities. For each row with actual baseline literal truth pattern f:
- if mixed (one or two true), put charge 1 when z is heterogeneous on that row, 0 when uniform. This equals (1/2) sum over its THREE unordered physical pairs |z_i-z_j|, because a nonuniform binary triple has exactly two differing pairs;
- if initially allfalse, put charge (1/3)sum_i(1-z_i) (desired uniform phase1);
- if initially alltrue, put charge (1/3)sum_i z_i (desired uniform phase0).

The weighted sum of these physical row charges (owner unit weights for unweighted defect; optional actual nonnegative weights) is a globally valid upper bound on actual OR3 failed-row count. For a mixed row failure occurs only at its unique false flip tuple f, which is heterogeneous, hence charged1. For allfalse failure occurs exactly at all z=0, all three unary wrong charges sum1. For alltrue failure exactly all z=1, likewise1. At incumbent z=0, mixed charges0 and alltrue charges0, and each initially allfalse owner charge1, so the surrogate is EXACTLY incumbent defect. Every term is a graph-cut submodular pair term or unary; minimize globally by ordinary weighted mincut with rational capacities scaled by3/6 if needed. The returned actual source defect is no larger than the optimal surrogate and no greater than incumbent D.

For ANY true satisfying target with h heterogeneous rows, a homogeneous target row has charge0 (mono target necessarily takes desired common phase). Each heterogeneous mixed row charge1 and heterogeneous mono row charge<=2/3 because at least one literal now satisfies. Therefore optimum surrogate<=h, and this deterministic polynomial correction returns an actual word with

        U_new <= min(D,h)

(or weighted heterogeneous owner mass in weighted case). This is a genuinely nonlocal simultaneous phase switch guarantee, even for large Hamming distance from baseline; if h<D strict improvement. No claim h<D or h small on arbitrary YES.

A sharper equally simple directed version: on a mixed row let T be its one/two initially true literal indices and F the other(s). Replace its uniform-pair charge by

        (1/(|T||F|)) sum_{i in T,j in F} z_i (1-z_j)

(two actual directed cut terms; |T||F|=2). If that row actually fails, its flip tuple is exactly z_i=1 for i in T, z_j=0 for j in F, so both terms1 and charge1. Otherwise charge nonnegative. At z=0 it is zero, preserving baseline tightness. For any true satisfying target row at most one of those two terms can equal1, otherwise the false tuple attained; hence heterogeneous mixed target charge<=1/2, and homogeneous mixed charge0. Mono charges unchanged. Ordinary directed mincut now gives the sharper actual bound

        U_new <= min(D, (1/2) h_mixed + (2/3) h_mono),

where h_mixed and h_mono count actual heterogeneous target rows in the corresponding initial classes (weighted masses if weighted). This is a baseline-tight cut upper bound, not an exact expression for source objective or a general submodularity claim about OR3. It may have plateaus. Verify the actual output on every original row, iterate only if strict measured improvement; unweighted strict decreases at most m times. This section concerns ordinary source OR failure, not native exact-one row F_abs or legal parity D, and no false transfer to those is made.

For completeness, there is also a standard discrete deletion interpretation. The hard cyclic-uniform 2CNF of §6 has three clauses per row. A heterogeneous mixed target violates exactly one cyclic implication; a heterogeneous mono target violates at most two desired units; homogeneous targets satisfy all. Thus if a true target has h heterogeneous rows, at most 2h encoding clauses need deletion to make this 2CNF satisfiable. Standard Almost 2-SAT (Razgon and O'Sullivan, *Almost 2-SAT is fixed-parameter tractable*, JCSS 75 (2009), 435–450, primary https://arxiv.org/abs/0801.1300, time O(15^k k M³)) can find such a deletion for budget 2h in 2^{O(h)}poly(N). Treat units as repeated-literal binary clauses and preserve all actual owner IDs; a returned set of encoding deletions is measured, and only owners losing some encoding can fail in a satisfying residual word. Thus actual original defect<=2h. The weighted global cut surrogate just proved is preferable here (polynomial independent of h, stronger weighted bound); this deletion interpretation is included only to explain the precise physical violation accounting of the uniform chart and is not a new FPT result.

Any exact source output can use the verified native canonical backfill. The h-only near bound does NOT itself give the native ultranear L/log N error unless the actual source defect is zero (one repeated failed source owner already scales by the lift factor). No padding argument, fixed-gap solver, or universal target cut bound asserted.
