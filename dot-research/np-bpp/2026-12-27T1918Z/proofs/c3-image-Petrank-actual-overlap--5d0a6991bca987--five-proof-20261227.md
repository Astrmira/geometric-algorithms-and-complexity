# General overlapping total-owner port regions: dangerous permutation slices, gain-graphic dual Hall, and guarded-parity physical exact-five carrier

2026-12-27. This extends the overlapping OR/NAE owner theorem to genuine nonlinear menus that DO have binary permutation slices. A verified safe-port graph condition controls all potentially permutation-only cycles; an actual gain-graphic dual matroid selects distinct signed external providers while avoiding them. The strict local relation is a guarded parity equation on four real ports, twelve allowed states, where plain factor Hall matching can yield a genuinely inconsistent true owner cycle. A private equality-clone and forced-false encoding realizes those regions with exactly one positive and one negative physical occurrence of each exposed root per region, every private variable balanced exact-five, and growing physical graph width. No claim of arbitrary region discovery, no universal favorable dangerous graph or general source solver. Standard matroid intersection and exact gate encodings credited.

## 1. Actual region relation and true dangerous-port graph

Use verified actual regions with disjoint private roots and disjoint ownership of physical internal rows. Each has a set P_i of k_i>=3 distinct actual exposed roots and exact true exposed relation R_i subset {0,1}^{P_i}, with genuine private witnesses/backfill for every allowed exposed profile. Shared roots remain the SAME actual Boolean variables and may belong to at most two regions. Outside are actual external proper OR clauses of width>=3 (in the physical carrier they are OR3). No hidden target, no invented independent port state. The encoding/owner theorem must verify all original rows eventually.

Assume the universal owner property: fixing arbitrary values of all but one actual exposed root in a region leaves at least one true value for the remaining root with all of its region satisfied after actual private backfill. This can be checked from an explicit actual port menu by testing its finite projections, or proved from a real relation encoding. It implies EVERY two-port slice after fixing other ports is total in each direction. It DOES NOT imply every such binary slice is nonpermutation (the old OR/NAE theorem assumed that stronger fact). A two-bit relation here is called permutation if it is exactly identity or exactly swap on the two bit values.

Call an exposed port dangerous at its region if there exist another distinct exposed port and fixed values of all other ports such that the resulting exact true two-port slice is a permutation. This is mechanically testable on an explicit local relation table or a proved symbolic truth description. Call a region saturated-danger if ALL its ports are dangerous. If a port is not dangerous, its slice with ANY other port and ANY fixed other values is total nonpermutation.

Form the actual ordinary region graph: vertices regions, an actual root with two region endpoints is an edge between those distinct regions (no loop); a root with one region is a half-edge at it; with zero regions, no endpoint. In this theorem assume ordinary graph SIMPLE (no parallel ordinary edges), a directly verified condition. An ordinary edge is dangerous if both actual endpoint port incidences are dangerous. We require that saturated-danger vertices form an INDEPENDENT set in this dangerous graph. This permits edges between those regions that are not dangerous, although a saturated region of course has dangerous ports everywhere. It is a graph test, not an assumption of a global consistent sign/polarity. A region which is not saturated-danger has at least one true nondangerous port and therefore dangerous ordinary incidence degree <=k_i-1. A saturated-danger vertex may have dangerous degree k_i.

As before, assign distinct actual owner roots to regions and pin other selected external providers, with unselected nonowners fixed arbitrarily. Owner dependency actual outdegree<=1, since each owned root occurs in at most one other region. Trees can be processed leaves->sinks/cycles using universal owner property. On each remaining directed owner cycle, two unassigned distinct actual ports per region (its outgoing owner and incoming predecessor owner), other port values fixed. If the cycle includes a nondangerous ordinary edge, one endpoint region has a nondangerous participating port, so its true two-bit relation is NONPERMUTATION. The preceding elementary composition lemma applies: a forward-total composition with no fixed point must be the two-state swap; a permutation composition requires each factor permutation because the first factor's two nonempty row-image sets otherwise overlap, violating final injectivity by total suffix, and induction after cancellation. Hence any cycle with a nondangerous edge is guaranteed truly feasible regardless of every fixed other bit. This remains true under arbitrary local readout signs because binary slice classification is on original bits. We will conservatively forbid ALL cycles entirely dangerous, not pretend they are all actually infeasible.

## 2. Gain matrix, exact rank and balanced incidence-deficit bound

Construct actual rational p-by-n gain matrix A, where p number of regions and n number of actual exposed roots (include external-only roots); columns keyed by actual root ID:
- ordinary edge e between u,v, oriented any way, column e_u-g_e e_v;
- half-edge at u, unit column e_u;
- root outside every region, zero column.
Here g_e=1 if dangerous; for nondangerous ordinary edges choose pairwise distinct positive primes as gains, polynomial-bit generated deterministically via standard polynomial nth-prime bound and sieve. Alternatively the exact graph rank test below implements the same independence oracle.

A simple ordinary cycle has gain product one iff every one of its edges is dangerous: any nonunit gain's distinct prime occurs only once with exponent +1 or -1 depending orientation and cannot cancel. Thus the artificial gain-balanced simple cycles are precisely all-dangerous cycles, encoding the conservative true owner-cycle filter.

For any retained root subset U, connected components of its ordinary graph include isolated region vertices; retained half-edges attached. A component is balanced if it contains no retained half-edge and every ordinary simple cycle lies entirely in dangerous edges (trees included). Let b(U) count these. Left row-null equations y_u=g_e y_v along ordinary edges and y_u=0 at half-edges imply exactly one scalar degree of freedom per balanced component and zero otherwise: on a connected component nonzero values propagate via spanning tree, then every cycle product must be one; any half-edge forces zero. Hence

  rank_A(U)=p-b(U).

We prove a true endpoint deficit for every balanced component, using the local dangerous-port graph assumption.

In a connected ordinary component C all of whose cycles are dangerous, deleting every nondangerous edge leaves c connected dangerous components Q (isolated vertices included). Such deleted nondangerous edges are BRIDGES (otherwise belong to a nondangerous simple cycle); they connect the Q into a tree and number c-1. Define degree deficit of a part on original region port arities,

  L_C = sum_{i in C} k_i - 2|E_C|
      = sum_Q (sum_{i in Q} k_i - 2|E_Q|) - 2(c-1).

Within Q, call low each non-saturated-danger region, high each saturated-danger region. The high set independent by verified premise. Every low vertex contributes at least one to its port deficit (danger degree<=k_i-1). If Q has at least three low vertices their contribution gives L_Q>=3. If no low vertices, independence implies Q singleton, L_Q=k_i>=3. If exactly one low vertex, any other vertices (high) link only to that one by simplicity, so each high has degree<=1 and deficit>=k_i-1>=2; if any high exists together with low deficit>=3, and if none low singleton deficit>=3. If exactly two low vertices, each high has degree<=2 in Q because only two possible neighbors, hence deficit>=1 (k_i>=3). If |Q|>=3 total deficit>=3; if just the two low vertices a single edge gives L_Q=k_i+k_j-2>=4. This exhausts every case, and uses k_i actual arity (not artificial regular-degree assumption). Thus L_Q>=3 uniformly. Combining with bridge equation gives L_C>=3c-2(c-1)=c+2>=3.

If C is balanced among retained roots U=E\T, no retained half-edge, and L_C exactly counts removed true port incidences at its vertices, since all original P_i root positions occur either as ordinary endpoint or half-edge. In particular C cannot be balanced for U=E (full original root ground set), as then L_C=0. Therefore rank_A(E)=p. For any T, sum over balanced components charges removed actual root incidences at most once per actual endpoint and gives

  3 b(E\T) <= sum_{e in T} k_e,

where k_e∈{0,1,2} is the number of actual regions containing root e. This remains valid when removed edge has both endpoints in C (count twice), half-edge once, and zero endpoint outside. No hidden bound on region arities beyond >=3 and measured graph conditions. The simple-graph assumption is explicit; arbitrary parallel-edge generalization not asserted here.

A basis J of A has p columns and full row rank. Its connected ordinary components have exactly one column per region vertex overall (independent rank sum). If a component contains a retained half-edge then it consists of an ordinary tree and exactly one half-edge (connectivity needs v-1 ordinary edges). Otherwise contains exactly v ordinary edges, a unicyclic component and its cycle is NOT all-dangerous (would be balanced). No zero columns in basis. Orient each tree toward its half-edge endpoint, assigning that endpoint the half-edge owner; orient each unicyclic cycle cyclically and other edges toward it. Every region receives exactly one distinct actual outgoing owner. Actual owner dependency is exactly this ordinary oriented structure because every port is admissible by total-owner property; there are no excluded-endpoint fake half-edges.

## 3. Dual actual provider acquisition and exact/near theorem

Use D as kernel-basis matrix of A (rows a basis of ker A, columns actual roots) so

  rank_D(T)=|T|+rank_A(E\T)-p=|T|-b(E\T)

by exact coordinate projection dimension of the true linear kernel. Polynomial rational arithmetic bit complexity follows from polynomial gain bits and determinant bounds, or use the graph rank oracle. No assumption of independence of arbitrary unknown physical targets.

Take ground set of actual external literal occurrences, each copy assigned its original root's D column; row partition allows at most one per external physical clause (or genuine projected OR with actual backfill). Independent columns prohibit repeated root copies, so selected providers can all be pinned to their real signed true values without conflict. Ordinary linear/partition matroid intersection gives maximum number of represented external rows, with actual root set S independent in D. Thus rank_A(E\S)=p, complement contains a gain-column basis J for actual region owners, acquire greedily. This uses no hidden satisfying word and no arbitrary composition of private assignments.

Let l_e be number of actual external literal positions of exposed root e. Every external clause width>=3 with no repeated root positions (collapse duplicates, tautologies may be dropped). For any subset R of external rows, T their root union, 3|R|<=sum_{e∈T} l_e. With preceding rank and balance bound,

  |R|-rank_D(T)
    <= [sum_{e∈T}(l_e+k_e-3)]/3
    <= (1/3)sum_e max(0,l_e+k_e-3).

The ordinary Rado/matroid intersection deficiency formula over row subsets gives unmatched external count

  d <= floor((sum_e max(0,l_e+k_e-3))/3).

(Precisely d=max_R[|R|-rank_D(T_R)], as in the preceding true group theorem.) So if each exposed root has total compressed degree l_e+k_e<=3, acquisition represents ALL external rows. In particular each root in two true regions and one external clause suffices. This matches the plain Hall compressed-degree condition but now works with local permutation slices due to the gain-cycle constraint.

Set selected provider variables to their signed literal-true values (all distinct), all roots outside S∪J arbitrary. Use J's actual owner directions: orient tree and cycle as just shown, process actual tree owners by total-owner truth relation, and on each actual remaining allowed cycle the composed total binary relations have a fixed point because it contains a nondangerous edge. Compute a true returning assignment by two-state propagation/backtracking. Every region profile now genuinely allowed, privately reconstruct its original physical witness (private sets disjoint), verify all original rows. All matched external rows protected. If d>0, at most d of the external actual rows can be false; if outer factors represent previous exact weighted private projections use their verified actual cost and protect chosen rows, measured sum, not pretend unit physical rows. Internal region rows all true. In the full degree<=3 case the algorithm universally finds an exact actual SAT word on this verified region class, without a YES promise.

Complexity polynomial in actual acquired input/menu/backfill complexity, exact rational graph/matrix/matroid computation. It does not claim cheap verification of arbitrary exponentially described menus or automatic region acquisition. The explicit graph and local slice conditions can be checked on this known structural format, not an arbitrary guessed source chart.

## 4. Genuine strict nonlinear local relation: guarded parity

On four distinct exposed Boolean roots s,x,y,z define

  R_b(s,x,y,z) := [s=1] OR [x XOR y XOR z=b],  b in GF2.

It has twelve allowed profiles (s=1 all eight parity triples, s=0 four), genuinely nonaffine (cardinality12 not a power of two). Any port can be the owner for arbitrary other bits: if s owner choose1; if x/y/z owner, s1 makes free and s0 uniquely solve parity. For any pair among x,y,z, choose s0 and fix third parity bit; the resulting two-bit slice is an actual identity or swap permutation. Thus these three ports truly dangerous. For any pair s and one parity port, fixing other two parity bits leaves three feasible pairs (s=1 both, s=0 one), so NEVER permutation. The escape s is a genuine nondangerous port. Every such region is nonsaturated, hence the independent saturated-vertex condition auto holds on any simple ordinary region graph. Wider guarded parity s OR XOR(x1,...,x_{k-1})=b has analogous property, but explicit physical carrier below uses k=4.

This is a strict extension of OR/NAE regions with all slices nonpermutation. Guarded parity is not in that class, and ignoring its permutation cycles can fail despite a full factor owner matching. Here is a constructed actual failure mode in the common topology:
- Take a simple 4-regular toroidal square grid H, t-by-t with t>=6 a multiple of3, h=t^2 vertices, n_port=2h exposed actual edge roots.
- At vertex i use north vertical port as escape s, and east/west/south ports as parity x,y,z; choose b_i so their XOR along one fixed horizontal grid cycle (one row of vertices) is odd.
- Partition actual exposed roots into 2h/3 external triples with at least one vertical edge in each: there are h vertical edges, so pick 2h/3 distinct vertical providers first, partition remaining 4h/3 root IDs into pairs, make a triple with each selected vertical provider. Set chosen provider literal NEGATIVE in each external row; their other signs arbitrary. This is a predetermined actual external partition, not chosen from a satisfying word.
- Plain factor Hall matching CAN pick each region's EAST horizontal edge as owner (these are distinct on torus), and each external row's designated vertical provider (distinct and not horizontal). It covers every factor. All nonowner port bits set zero, including external providers (makes those external literals true). Region edges on each horizontal row now form a directed owner cycle. On chosen odd row, escape north and third south parity port fixed0. Thus all cycle relations are permutations requiring each consecutive pair of horizontal bits XOR=b_i. Summing around odd-shift cycle gives contradiction. There is no true backfill with these fixed owner choices and vertical bits. The ordinary Hall cardinality condition alone does not ensure arbitrary-provider safe cycle structure for these real menus.

Our actual gain filter excludes a dangerous cycle such as that horizontal one (both endpoints of every horizontal edge see its dangerous parity port). It acquires a **different** actual independent provider/owner bank guaranteed to backfill for arbitrary fixed other bits, by §§2--3. Every formula of this structured guarded-parity family is exact SAT, yet the naive Hall chart above is inconsistent on that particular legal bank. This is a precise method comparison, not a NO source or claim every plain matching fails.

## 5. Actual proper bounded-occurrence private realization with exactly one+/one− per exposed root

We now realize R_b by a true proper physical OR3 region in which each exposed root appears exactly once positive and once negative, so it can be shared by two regions plus one external row to give balanced exact five. Private occurrence completion is explicit and leaves exposed-root counts unchanged. No arbitrary relation model assertion needed.

### 5.1 Guarded parity core and occurrence clones

R_b on four roots has exactly four forbidden exposed tuples: s=0 and parity xyz not b. Each such tuple is forbidden by the genuine OR4 clause which is false exactly on it (literal signs opposite the tuple), and these four clauses exactly enforce R_b. Encode each OR4 by the actual two-row chain (L1 OR L2 OR t),(NOT t OR L3 OR L4) on its four literal positions, with a fresh private t each. Existential equivalence proved in the OR-chain theorem (if all four false forces t1 then second false; if some true choose correct t). This uses 8 proper physical semantic rows and 4 true chain auxiliaries, each occurs twice with opposite signs. Every exposed semantic symbol appears once in each of the four OR4 clauses, hence four physical semantic occurrences, not allowed directly on shared ports.

For each exposed root r make four distinct private occurrence clones c_{r,1},...,c_{r,4}, replace its four occurrences by these in the semantic rows (preserve actual signs). Tie the actual root and its clones along a path r--c1--c2--c3--c4 by true equality links. There are 16 clone variables and 16 equality links per region. An equality on real variables u,v is enforced by two proper physical rows

  (NOT u OR v OR f), (u OR NOT v OR f'),

where f,f' are separate fresh private variables forced false. Thus each equality endpoint occurs once positive and once negative, and equality holds exactly when both guard variables false. The original exposed root is in ONE link only, so has exactly two actual physical occurrences (one of each sign). A private interior clone has two links (4 occurrences, 2+/2-) plus its one semantic literal (degree5 sign balance 3/2), last clone degree3 (one link plus semantic occurrence). No other semantic port occurrences remain direct. There are 32 proper equality rows and 32 distinct f guards.

### 5.2 True forced-false guard and local balanced completion

For each guard f use fresh private a,b,c and exactly five physical rows

  (NOT f OR a OR b),
  (NOT f OR NOT a OR NOT b),
  (NOT f OR a OR NOT b),
  (NOT a OR b OR c),
  (NOT a OR b OR NOT c).

If f=1, first three imply a=1,b=0: (a OR b), (NOT a OR NOT b), (a OR NOT b), whose sole common pattern is (1,0); final two then force c and NOT c, contradiction. If f=0, choose a=0 and all five rows true, remaining b,c arbitrary. Thus genuine forced f0 with explicit witness, not a fake constant. f occurs 3 negative guard rows and its one positive equality occurrence (4 total); a 2+/3-, b 3+/2-, c 1+/1-. All degrees <=5 and fit a sign budget (3,2) or (2,3). Each f gadget has four actual private variables including f and 5 proper rows. With 32 guards gives 128 private variables, 160 forcing rows, all distinct and separate.

Before final padding, actual private variables per region:
- 16 clones, 4 semantic chain t, 128 guard-packet variables, total 148.
Physical rows: 8 semantic + 32 equality +160 forcing = 200.
Exposed actual positions: 4 roots times2 equality occurrences =8. Private current positions=3*200-8=592. Desired 5*148=740, missing 148 actual occurrences. Independently choose for every private root a 3/2 sign count dominating its actual signs (interior clones, a,b already exact; endpoint clones/chain t/f/c allow completion). Missing counts also check directly: four last clones degree3 give8; four t degree2 give12; 32 f degree4 give32; 32 c degree2 give96; total148. Add ONE fresh private dummy variable of degree0 (no semantic role), assign desired sign budget, so total private old roots149 and missing q=153 divisible3. This ensures local padding can remain fully inside the region without touching shared ports.

For every missing actual signed occurrence ell add one actual proper pad row (ell OR NOT g OR NOT h) with two fresh distinct variables g,h, all fresh across all pads. Partition the resulting 306 fresh roots into 102 triples. For each triple (u,v,w) add four actual proper filler rows with positive sets {u,v},{v,w},{u},{w} and all other positions negative, exactly as preceding validated padding. Each fresh appears one negative pad occurrence and four filler occurrences (2+/2-), so 2+/3-. All old private roots receive exactly their missing signs. All fresh assigned zero satisfies every pad and filler row regardless of old values, including private dummy. Thus the complete region keeps precisely the true R_b relation on its four exposed roots, with explicit private truth backfill: for valid port tuple choose all equal clones, true semantic OR-chain t, all guards0 and a=0,b=c=0, dummy arbitrary, all fresh0. Conversely any true physical word forces all guards0, clone equalities and exact semantic OR chain projection, hence R_b. No latent target fed in.

Final private physical count per region 149+306=455, physical rows 200+153+4*102=761. Check 5*455+8=2283=3*761. Every private variable exactly-five balanced, every exposed root exactly one positive and one negative occurrence **within this region**. All actual rows proper and distinct: semantic chains have private clone/chain IDs; equality rows have distinct fresh guard ID; forcing gadgets own distinct private a,b,c; pad/filler labels unique to completion. No arbitrary overwriting source variables.

### 5.3 Actual growing balanced exact-five torus carrier and genuine width

Use H from §4, one local region of this explicit encoding per H vertex, each exposed edge root shared by its two actual endpoint regions; external OR3 partition as §4 or arbitrary other actual external signs/partition. Each port now has 2+/2- internal physical occurrences + its ONE external occurrence; balanced exact5. All private roots disjoint between regions, complete local ownership verified, exactly the true nonlinear menu R_{b_i} with one safe escape port. Ordinary region graph simple, no saturated-danger nodes. Hence exact provider gain theorem applies for all signing/offset choices. Physical counts over h vertices:

  n=455h+2h=457h,
  m=761h+2h/3=2285h/3=5n/3.

All actual variables sign-balanced exact-five, all physical rows proper. This is a true constructed source family, not arbitrary raw parser: the region layout comes from its deterministic explicit compiler, or may be supplied and verified by checking actual row ownership, guard/clone encodings and ports. No assertion a blind solver always finds such regions in arbitrary hard input.

Genuine growing physical width: retain each region's core semantic rows, actual private clone chains with their equality row nodes and private attached guards/forcing gadgets, and the actual exposed roots; discard padding/dummy if convenient. The core branch in each region is connected without including exposed roots: every semantic OR4 chain connects its four private clone literals through its one private t and real row nodes; clone paths across their four occurrences connect these chains. Equality links to exposed roots have private clone and guard in the branch, so their row nodes can be included while leaving exposed root outside. Guard gadgets attach through f. Distinct region branches disjoint on private variable/owned row IDs. Every exposed edge root then touches true equality rows in its two own branches, acting as subdivision point of H. Contract private branches and then these exposed subdivisions to recover the actual toroidal H minor, hence unbounded physical width. No high-source-girth claim (local guards and padding contain short cycles). Also no direct same-unsigned-scope port group covers any exposed root: its two equality clauses use distinct f guards, and no other physical internal row uses it; two regions' private clones and guard IDs distinct and its one external row has exposed-root triple. Thus the old same-scope bank cannot serve these port positions, although numerous repeated filler scopes exist among private roots.

The strict inconsistent plain Hall ownership of §4 remains a genuine failure on this physical encoding: fixed boundary assignment with odd permutation cycle violates at least one actual region relation, and by exact converse encoding cannot be backfilled into true physical rows. The gain-acquired alternative succeeds exactly without external-boundary target knowledge.

## 6. Scope and conceptual advance

The theorem applies to actual shared-port total-owner menus with verified dangerous-port graph condition, not just direct physical pairs or OR/NAE. It combines local finite relation theory (detect all potentially permutation slices), exact graph-gain column rank and dual independent providers, with actual nonaffine region backfill. Guarded parity proves the nonpermutation assumption can be genuinely relaxed while retaining arbitrary signed port assignment safety. The explicit balanced-five physical realization verifies this is a true ordinary OR3 source class, not a high-level alphabet model without row accounting. It does not assert arbitrary relation banks, simple overlap graphs, low degree or low Hall deficiency for hard generic exact-five/Petrank inputs; all exact carrier instances proved YES, so no nonempty fixed-gap NO class can be inferred from this construction. No NP inclusion follows. Independent proof audit requested; pure math, no new raw numerical trial.
