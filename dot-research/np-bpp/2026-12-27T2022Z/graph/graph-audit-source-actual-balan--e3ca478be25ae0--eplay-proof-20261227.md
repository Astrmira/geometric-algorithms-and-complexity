# Blind verified contiguous signal runs in balanced-five alias completions: exact clone-cheating MinSAT by graph cut

## 1. Why this differs from an ordinary consistent alias projection

The earlier actual signal-network source has private marked-Fano modules with exact conditional physical cost 1-s (or signed YES cost s), pin gadgets cost s, and equality-edge gadgets cost [s_u!=s_v]. Given common semantic signals these tables yield exact mincut. The earlier balanced-five completion preserved that optimum on one strict P-M-M path carrier by variable-disjoint contradiction supports. In general completion equality paths may themselves be paid, so consistent quotient MinSAT need not equal the completed physical optimum. This theorem gives a real raw-chart check and exact cost mechanism that ALLOWS inconsistent occurrence clones, rather than presuming aliases remain true.

It uses classical graph-cut composition and the earlier C3 balanced-five alias parser, actual signal modules and their physical conditional tables. The new requirement is a verified contiguous-run layout and safe endpoints in the actual clone paths. No arbitrary source/alias compiler cost preservation assertion, no generic NP claim.

## 2. Actual completion format and link conditional cost

Use the existing actual occurrence-clone/equality/forced-false/filler compiler. Each original physical row becomes a semantic row on separate occurrence-copy roots. Every original variable's copies are tied by an actual path of guarded equality links, each link containing two physical rows

    (NOT u OR v OR f), (u OR NOT v OR f')

and separately owned five-row forced-false guard packets of f,f'. Their exact conditional cost on u,v is [u!=v], allowing guard cheating: if equal all rows true with guards zero; if unequal, if all link inventory rows true both guards would be zero and the true equality would hold, contradiction. Conversely guards zero and true private helpers leave exactly one equality row false. Thus conditional optimum one for unequal endpoints. All guard rows private to link. Balanced-five padding/filler is independently verified allzero-safe on ANY assignments of old variables, so it costs zero in a completion optimum and can be restored at the end. Guard/link cost is proved for the actual full owner packet, not a hard-relation inference.

Use the previous blind raw parser to identify true filler groups and pads by actual occurrence lists, then recognize guard packets and exact binary equality links with their ORIGINAL row owners. This supplies a semantic alias quotient as a chart, but we do NOT pin these equalities true in the optimization; retain every actual clone root and every complete physical link owner packet. This theorem requires each alias component to be an ordinary **path with all equality (not opposite) links**, and each clone exactly one original semantic occurrence. Verify actual path endpoints/order, no extra link cycles, alias signs, semantic-owner coverage. Opposite-affine aliases could require a separate gauge extension; not assumed here.

On the semantic quotient recognize the true original signal network of the previous source theorem: marked Fano modules (with one signal in its marked XOR block), unary pin gadgets, equality-edge gadgets. Verify conditional local private ownership, actual row patterns and actual source incidence. Each original shared signal occurs exactly FOUR times inside each gadget that uses it. All non-signal original variables belong privately to one local gadget. No original row or semantic occurrence missing.

## 3. Verified contiguous runs and safe-end condition

For each original signal alias path, group its actual occurrence copies by their original semantic gadget owner. Require the four copies belonging to each incident gadget to form a CONTIGUOUS run on this actual path (not interleaved). Every such run of four actual copies has two distinct endpoint clones, first and last. These endpoints are the only possible external physical links of that run; its three internal path links and their true guard owner rows are assigned to its local gadget. Consecutive runs of the same original signal are connected by one actual inter-run equality link; own those link packets separately. The original non-signal private variable's entire clone path is owned by its one gadget. This partitions all nonpadding original physical rows into true local gadgets and inter-run equality-link packets, with shared variables only at run endpoints. Verify this partition mechanically on the actual row IDs; no repeated charge.

For a unary pin or marked-Fano module run, there is an actual good signal value b (pin b=0, monotone marked module b=1, signed YES marked module b=0). Its original true conditional physical/source table is 0 at b and 1 at 1-b as established previously, even with arbitrary original local XOR cheating in the bad case. In addition require a true compatible semantic word at b such that changing JUST the signal literal bit of either endpoint occurrence (one endpoint at a time, keeping all other original occurrence readouts fixed) leaves every original gadget semantic row true. This is the **safe-end condition**, explicitly checked using actual original row IDs and literal positions. It does NOT require changing both endpoint occurrences simultaneously leave true. The good witness may be acquired by the preceding actual conditional graphic/owner solver or given with direct original row verification; in our marked Fano source it is the explicit good masked colouring after verified chart reconstruction.

Such placement is possible in the intended gadgets:
- Pin source gadget has the four proper rows (NOT s OR ±a OR ±b) with all four sign choices of its two private bits. Given any good s=0 word, exactly one of those four actual rows would become false if its one s occurrence were flipped to1. Place any two of the other three occurrences at endpoints, remaining two inside.
- Marked module's four signal occurrences are exactly the four original OR3 rows of its one marked final XOR equation p+h+s=0. Under a good local true word all four are true. Flipping s while holding p,h fixed turns correct parity into wrong and would falsify exactly ONE of these four original rows. Changing only an occurrence in any of the other three keeps every original semantic row true. Place two such safe occurrences at the ends; same reasoning for signed YES good signal zero. Every other original module row has no s occurrence. This is a real source local check, not a general compiler-order assertion. If an actual raw run endpoint order fails safe-end, this theorem does not license its unary table (return UNKNOWN or verify a different true table separately).

For equality source gadgets no special order of their two four-occurrence signal runs is needed, as shown next.

## 4. Exact local conditional physical cost tables including clone cheating

All following minima are over EVERY private actual clone, private guard packet and local real row truth, with the stated actual boundary endpoint clone bits fixed. Padding/filler rows can be restored zero-cost. Lower proofs do not rely on respecting the internal alias paths; upper witnesses set all private non-signal variable copies consistently and pay explicit internal links as needed.

### Unary gadget with one run endpoints a,b'

Let g be its good signal bit. Exact table is

    U_g(a,b') = 0 if a=b'=g, and 1 otherwise.

Proof lower: if endpoints differ, the run's actual chain of internal equality links cannot all be true at its clone values; at least one real row in its disjoint link inventory violated. If endpoints both bad and the local physical rows were all true, every alias link in the gadget (both signal run and private paths) would enforce genuine equality; original semantic gadget then has the bad signal and is intrinsically unsatisfiable by its proven 0/1 conditional table. Thus physical lower one. Both good lower zero.

Upper: both fixed endpoints equal, set all port clones to that signal and use the original exact table witness (cost zero or one); all private and internal alias links true. If endpoints differ, use the computed good original word and set all signal clones good except the one bad fixed endpoint. Exactly one adjacent internal link then has unequal endpoints, physical cost one. Safe-end verification guarantees the one changed semantic literal occurrence leaves all original semantic rows true. All other links and guard inventories can be satisfied, so local cost exactly one. This proves the full continuous-domain exact table on actual binary boundary values, including inconsistent signal clones.

Graph-cut representation using one auxiliary binary centre h:

    U_g(a,b') = min_h ([a!=h]+[b'!=h]+[h!=g]).

If both good choose h=g cost0; if one bad choose g cost1; if both bad choose h=bad cost1. These are ordinary unit equality edge costs between centre and endpoint, and its one unary bad-bit cost. This is exact table identity, not physical assertion that the auxiliary centre is an original clone.

### Original equality gadget with two signal runs endpoints (a,b),(c,d)

The exact physical table is

    E(a,b,c,d) = [a!=b]+[c!=d]
                 +[a=b and c=d and a!=c].

Lower: each mixed run forces at least one actual false row in its own independent internal alias link set. These row inventories disjoint. If both runs uniform but distinct, zero defect would enforce all their copies equal within their runs and all private clone paths equal, then true original semantic equality rows imply the two original signals equal, contradiction. Otherwise zero lower when both uniform same.

Upper: if both runs uniform, set their original signal bits consistently to those endpoint values, private guards consistent; the original equality gadget has true conditional cost exactly their disagreement. If at least one run mixed, choose one common interior target bit h_0: if the other run uniform, its value, otherwise choose arbitrary zero. Set every occurrence in both runs to h_0 except each mixed run's one fixed bad endpoint. Each mixed run then pays exactly one adjacent internal alias link. The two affected endpoint literal occurrences do not prevent all four original equality rows being satisfied with some common private guard g,h:
- At common bit0, a flipped u occurrence can harm only the implication NOT u OR v group, and a flipped v occurrence only the implication u OR NOT v group. At common bit1 the roles reverse. Each signal has at most one altered occurrence. Thus each two-row implication group has at most one harmful altered row; simultaneous changes in a row can only remove this harm when both original signals remain equal there. Any single potentially false two-literal implication row is made true by choosing its guard bit for that literal; the other row of the pair has true implication and imposes no conflicting guard. The guards of the two groups are independent. Set their whole private clone paths consistently. This works for ANY ordering of the four signal occurrences in either run.
All semantic rows thus true, and exactly number-of-mixed-runs link defects. This matches lower.

Graph-cut representation using two auxiliary binary centres u,v:

    E(a,b,c,d)=min_{u,v}([a!=u]+[b!=u]+[c!=v]+[d!=v]+[u!=v]).

For a uniform run its centre equal value costs zero, opposite value two; mixed run costs exactly one for either centre. If both uniform same, choose common centres, zero; both uniform different, choose their respective values, centre-edge cost one (changing one costs at least two). If mixed, choose its centre to agree with the other centre, paying only mixed-run unit costs. This proves exact identity. No unsafe use of one representative clone to stand for both possibly inconsistent run endpoints.

## 5. Whole completed source exact cut and backfill

Create one optimization vertex per original actual run endpoint clone, plus local auxiliary centre(s) as in §4. Unary table: two unit edges joining both endpoints to its centre, and centre unary bad-bit cost; equality table: its two centres joined by unit edge and each connected by two unit edges to its own endpoints. Every original inter-run alias packet is a unit disagreement edge between last endpoint of one run and first endpoint of next. This graph uses actual endpoint IDs once; local private vars and internal nonendpoint clones eliminated via true table minima, not silently hard-pinned. All resulting costs nonnegative submodular equality/unary cut costs. Terminal arcs implement unary preferred values, classical mincut.

For every actual physical word, conditioning on endpoint clones, its total row count is at least sum of the exact local minimum tables plus inter-run link costs, by disjoint owner partition. The minimum of this expression over endpoint bits is exactly the graph cut optimum (auxiliary centres can be optimized per gadget independently). Conversely retrieve cut endpoint values and use the verified local table witnesses to set all original occurrence clones, private helpers and guard links; inter-run links individually attain their exact disagreement table, all padding/filler bits zero. Row ownership ensures these choices have no inconsistent shared variables except fixed endpoints. Every actual physical row verified, and total defect exactly cut value. This proves true PHYSICAL MinSAT including arbitrary inconsistent compiler clone assignments, not merely the consistent semantic quotient optimum. The auxiliary cut centres need not coincide with any original clone, and the proof does not assert row-disjoint contradiction path packing for arbitrary completed networks (cut edges across a single local table could share physical owner rows). Exact local cost lower and upper suffice.

The parser is polynomial: verified blind clone/guard/filler extraction as above, actual semantic signal gadget recognition (private implication guards, pin scopes and conditional graphic Fano module checks), actual clone path order/run contiguity, safe-end truth tests with acquired local good witnesses, row-owner validation, graph cut and actual backfill. If unsupported clone chart/order or gadget truth checks fail, UNKNOWN; no arbitrary raw exact-five source parser or universal chart condition.

## 6. Strict actual balanced-five source where consistent signal optimum is larger

Take a path of L original signal bits. At each vertex attach TWO local pin gadgets and TWO monotone marked Fano modules, plus original equality gadget for each adjacent path edge. Original true physical signal objective is exactly 2 at each vertex irrespective of its bit (two pins if1, two modules if0), plus equality edge disagreements. Therefore actual uncompleted original source optimum 2L, attained with common bit. Signed YES comparison uses the two signed module variants, yielding original allzero source true.

Original counts: L signal bits +4L pin private variables +72L module private +2(L-1) equality guards =79L-2 variables; 8L pin rows +204L module rows +4(L-1) equality rows =216L-4. Bounded occurrence (signals up to24, all others bounded), connected true proper source.

Apply the actual balanced-five completion with each shared signal's occurrence runs ordered: all incident equality-edge runs first, then both pin runs, then both module runs. In pin/module runs choose the verified safe endpoint occurrences above. Private paths arbitrary. A definite completed assignment: all signal clones in equality edge and pin runs zero, all module runs one. All own semantic gadgets true (choose their good local witnesses), all within-run signal links true, every private clone path consistent. There is exactly one inter-run signal equality link of unequal endpoints per original signal (between second pin and first module); each costs one actual physical row, and all others true. Padding/filler zero-safe. Thus actual completed defect L, strictly below original consistent semantic optimum 2L.

Lower: for each original signal vertex take one of its pin gadgets and one monotone marked module, whose original rows together intrinsically contradictory for any common semantic signal. Their original variable sets (one signal, two pin private bits, 36 module private bits =39) disjoint across vertices. Lift each to its semantic occurrence-copy rows plus ALL complete alias-link/guard rows of every original variable in that support. These supports remain row-disjoint because variable sets disjoint, each intrinsically contradictory regardless of other clone cheating. Hence every physical word pays at least L actual rows. Exact completed optimum L. Unlike the original P-M-M special carrier, here each original signal intrinsically owns both opposing unary preferences; the completed true objective STRICTLY improves even on the original source's own exact mincut. Our actual run-cut parser captures this, rather than presuming consistent aliases optimal.

Use the previously proved completion counts n'=75m-16n+11a, m'=5n'/3 with a∈{0,1,2} making missing slot count divisible3. Here n=79L-2, m=216L-4, hence

    N'=14936L-268+11a,
    M'=5N'/3,          a ≡ -L-1 mod3.

All-NO actual fixed gap L/M' >=1/24900; signed YES set all signal clones zero and true local witnesses, all links/rows true. Balanced five proper source, connected via actual original path and local core, with safe filler mixing if needed. No native highgirth assertion. This example is a genuine restricted class where arbitrary cheating changes original semantic optimum, and the physically exact run chart succeeds. It does not assert cost preservation for arbitrary clone layouts or modules; contiguity and safe ends necessary to this proof.

## 7. Deterministic independent truth-table and actual physical replay

Portable graph_signal_run_cut_replay.py and graph_signal_run_cut_result.json. No outcome tuning. The script:
- exhausts all binary forcing-helper settings and the precise guarded equality link endpoint table, verifying guard costs0/1 and alias link [u!=v];
- for source equality gadgets checks all 24×24 permutations of the two four-occurrence runs and all 16 endpoint masks (9,216 conditional table cases), minimizing EXACT semantic false-row count plus internal alias disagreement over every internal occurrence clone choice, including private guard clones;
- for source pin safe-end permutations checks all 12 safe run orders and four endpoint masks (48 cases), exact minimum over all private spare clones and internal signal clones;
- for every actual marked module in the carrier computes safe actual endpoint row IDs from the true good local witness, checks all four boundary assignments' constructive semantic+alias table costs (the nozero/mixed lower is the preceding structural proof, not exhaustive 36-variable enumeration);
- builds the actual auxiliary mincut chart and solves its integral cut, restores real local occurrence-copy bit assignments, compiles actual balanced-five copies/guard packets/padding/filler with verified contiguous signal runs and safe endpoints. Checks all physical rows, proper distinct actual source, exact balanced degree per variable, connected incidence and disjoint original-variable lifted contradiction supports.

Predeclared L1/L2 NO and signed YES:
- L1 original exact opt2 NO,0 YES; completed N14679,M24465, mincut and actual physical defect1 NO,0 YES; support size3550. Returned NO word has one inconsistent original signal clone group, one actual signal alias disagreement, with local-run cost1/inter-run0 (a different but equally optimal physical cheating witness from the analytic inter-run assignment above).
- L2 original exact opt4 NO,0 YES; completed N29604,M49340, cut and actual physical defect2 NO,0 YES; disjoint supports3598 each. NO word has TWO inconsistent signal groups and TWO actual alias disagreements, local-run cost2/inter-run0. All YES groups consistent. All four actual stocks balanced proper distinct connected, exact original physical row checks. Normalized raw hashes in result. Lower comes from real disjoint lifted support proof, not exhaustive full-size brute force.

No external stock retuning, no arbitrary fixed-gap/NP claim. This is a genuine physically exact raw-chart cost solver for verified contiguous safe-end signal runs, permitting actual inconsistent alias assignments.
