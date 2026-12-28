# Small polynomial sheet high-RAW-girth gap lifts, with SoS degree exponent arbitrarily close to one
## Statement and scope

This is a strengthening of the prior actual fixed-gap OR3 positive cubic native image and its SoS method-boundary, not a new reduction from arbitrary NP instances. It uses only repeated base-type polynomial assignments and an all-word gap, so the earlier stronger separated-block repair or ranklight recovery events are NOT needed. We prove a simpler nonseparated same-incidence switch repair whose donor availability holds with high probability for an arbitrarily small fixed positive polynomial sheet exponent.

Prior actual ingredients (already independently audited) are:

- B2-native-actual-positive-cubic-fixedgap-NO-random-high-source-girth-OR3-selector-private-force-cloud-physical-counting-normal-flat-rank-obstruction-proof-20261228.md (actual proper connected positive square cubic base N_0=42m_0=Θ(n), n actual source roots, all-word count-one failure fraction β_0≥1/5754728448).
- B2-native-generic-iid-typed-cubic-integer-defect-gap-entropy-transfer-seven-Fano-mode-highgirth-two-sided-raw-root-packing-proof-20261227.md (NAV generic all-word iid typed lift entropy transfer; use its pre-repair estimate).
- B2-native-actual-high-RAW-girth-fixedgap-NO-OR3-selector-source-repeated-stable-subchart-typed-iid-lift-logrank-method-obstruction-proof-20261228.md (prior actual large-sheet highraw image, repeated type preservation and gap counting).
- B2-native-actual-highRAWgirth-fixedgap-OR3-XOR-short-boundary-Fourier-SoS-equivalence-pseudo-polydegree-positive-cubic-selector-pair-cloud-typed-lift-method-obstruction-proof-20261228.md (actual source small-row parity expansion, linear-in-source-degree pseudoexpectation and explicit local degree-three physical substitution; applies to ANY same-type lift/repair).

Fix any constant ε>0, taking L=ceil(N_0^ε) sheets. We prove on the prior connected proper square cubic base family of growing N_0, with probability tending to one over the iid typed lift, there exists a polynomial-time observed same-type repair giving actual connected proper square cubic raw N=N_0 L, incidence girth at least

    g_raw = 2 floor(log_2 L / 20),

so g_raw=Ω(log N) with positive constant depending on ε; all-word count-one defect remains a fixed positive fraction of N. The prior source small-row expansion event gives a genuine native degree-2R SoS pseudoexpectation at R=Ω(n)=Ω(N^(1/(1+ε))) on this exact repaired fixed-gap NO family. In particular for every fixed a<1, choose ε>0 with 1/(1+ε)>a, obtaining a degree Ω(N^a) obstruction. The hidden constant depends on the fixed ε and source construction expansion constants; this is NOT a linear-in-N bound at a=1. The result is for the stated raw polynomial encoding, no arbitrary algorithm/runtime lower bound, no NP containment or hardness reduction claim. No fresh raw inventory has been generated or tuned.

## 1. Exact lift model and total short-cycle bound

The actual base incidence graph has N_0 material vertices, N_0 row vertices, degree3 on both shores, connected and proper: each base row has three distinct base material labels, each material has three distinct row incidences with actual row IDs. Each base incidence edge is an explicit type e between its base material a and base row r. Form L copies of every base vertex, and independently for each of the 3N_0 types choose a uniform permutation matching the L material copies of a to the L row copies of r at that type. Thus the lifted incidence graph is an actual L-cover of the labeled base, simple bipartite cubic, possibly disconnected. An endpoint has exactly one incidence of each of its three actual base-neighbor edge types. Every allowed switch just changes one of these type permutations and preserves these properties.

Call a simple incidence cycle short if its length is <g_raw. All lengths here count actual incidence edges, not source clauses. For sufficiently large L, g_raw≥6 and g_raw≤(log_2 L)/10, and 2^(g_raw)≤L^(1/10). A lazy exposure of any specified nonbacktracking walk from an actual lifted start queries at most its length matching endpoints. Conditioned on prior valid exposure, a new matching entry is uniform among unmatched opposite slots of that type. For a simple cycle's final return to its specified start vertex, the departure incidence is unexposed (apart from the incoming incidence, which is different); the desired closing stub is either available with conditional probability ≤1/(L−g_raw), or unavailable, giving probability zero. We can terminate any walk on a repeated intermediate vertex, since a simple cycle is required. The base proper cubic cover has no parallel incidence and no loop; simple cycles automatically have length at least4.

There are 2N_0 L possible actual starting vertices and at most 3·2^(g_raw) nonbacktracking labeled choice words of lengths <g_raw from each. This overcounts each actual short cycle at least once. Thus the expected number C_0 of actual short cycles is

    E C_0 ≤ (2N_0 L)·3·2^(g_raw)/(L−g_raw) = O(N_0 2^(g_raw)).

By Markov, with probability 1−O(L^(−2/5)),

    C_0 ≤ N_0 L^(1/2).                              (1)

This suffices for the eventual o(N) row-edit budget. Global separation between these cycles is neither asserted nor required.

## 2. Uniform safe donor capacity for every actual base incidence type

We prove the following stronger local-tail event independently of (1): with probability 1−o(1), for EVERY one of the 3N_0 base incidence types, fewer than L/2 of its actual lifted edges lie on ANY short cycle in the initial lift.

Fix one actual type e. Its L lifted edges are uniquely indexed by their material-side copy of the base material label. Suppose at least L/2 such edges lie on short cycles. For each such material-side starting vertex, choose one witnessed short simple cycle containing its incident lift edge of type e. By a greedy packing of these starting vertices in the actual initial graph metric, select q giving pairwise distance >2g_raw, with

    q = floor( L / (12·2^(2g_raw)) ).

Indeed every degree-three graph ball of radius 2g_raw contains at most 1+3(2^(2g_raw)−1)≤3·2^(2g_raw) vertices. Greedy select a candidate and remove all candidate starts in this ball. Starting with ≥L/2 candidates yields at least L/(6·2^(2g_raw)) selections (rounding safely down); taking the displayed q is conservative. Infinite distances between disconnected components only help. The short cycles chosen for these q starts are pairwise vertex-disjoint: every vertex on a chosen cycle lies within distance <g_raw from that start, so a shared vertex would give a path between their starts of length <2g_raw. Thus the assumed bad event implies existence of q distinct fixed-type starts with pairwise vertex-disjoint short cycles beginning with the type-e edge.

We now union count this witnessed event using the true iid type permutations. Choose the q starting material copy labels in at most binom(L,q) ways. Order them deterministically, e.g. by their copy IDs. For each start specify a nonbacktracking choice word of length<g_raw beginning with its type-e incidence. After that first choice, each step has at most two choices (fix an ordering of available base-neck incidences at each type); thus there are at most 2^(g_raw) possible words per start, even when allowing invalid/repeating walks. A word together with an actual start label specifies a unique lift walk during endpoint exposure, without guessing any hidden intermediate copy label.

For a fixed such family of q words, bound the probability that they all form the required vertex-disjoint simple cycles. Expose the walks in the deterministic start order, each by querying successive uniform unrevealed matching endpoints. If an intermediate vertex repeats within its own walk or intersects a previously exposed cycle, the specified event fails; condition only on the successive valid partial histories. At the intended final step of a valid simple walk, its departure incidence is previously unqueried: the last vertex has not been visited by any earlier walked vertex except its just-revealed arrival, a different incidence type by nonbacktracking. If the required start vertex closing incidence is already matched to a different entry, closure is impossible; otherwise the newly queried endpoint in this matching list is uniform among at least L−q g_raw unrevealed opposite slots. This uses only the independence of the base-type permutations and lazy conditional uniformity after seeing their partial entries; repeated types within a walk are allowed. Throughout all q walks there are at most q g_raw total queries, hence also at most q g_raw in any one type. For sufficiently large L,

    q g_raw ≤ L/2.

Indeed q≤L/(12·2^(2g_raw)) and g_raw/2^(2g_raw)≤1. Thus conditional probability of each closing return is at most 2/L, given the previous shared exposure history and the validity of the current prefix. Multiplying these q bounds gives total probability at most (2/L)^q of the specified disjoint cycle family (invalid prefixes already fail and cannot increase it). This does not assume independent closures after conditioning, only their uniform conditional bound.

The union probability for the fixed type is therefore at most

    binom(L,q) · 2^(q g_raw) · (2/L)^q
      ≤ [ 2e·2^(g_raw)/q ]^q.                        (2)

For large L, q≥L/(24·2^(2g_raw))≥(1/24)L^(4/5) because 2^(2g_raw)≤L^(1/5). Also 2^(g_raw)/q≤24·2^(3g_raw)/L≤24 L^(−7/10). Hence (2) is exp(−Ω(L^(4/5) log L)). Union over all 3N_0 actual base incidence types tends to zero for EVERY fixed ε>0, because L=ceil(N_0^ε), so N_0≤L^(1/ε). No requirement L≫N_0, no cutoff on repeated type patterns and no independently separated short-cycle starts across different base types is used. The argument explicitly needed many disjoint witnessed cycles only within one bad type's lift-start set.

This proves that, simultaneously for every type, at least L/2 of its initial lift edges are on no short cycle (strict inequality on the bad count improves the integer rounding). We have not asserted anything about rank increments caused by switches or uniform local expansion of private gadgets; only donor capacity is needed for the repeated-polynomial SoS transfer.

## 3. Greedy same-type repair using those capacities

Work on a lift satisfying (1) and the safe donor event. If a current short cycle remains, take any edge (a,r) on it, of actual base incidence type e. Choose a donor edge (a',r') of that SAME e on no current short cycle and with both endpoints at current graph distance at least g_raw from both target endpoints a,r. All four endpoints then distinct.

We justify donor existence inductively. The switch below creates no new short cycles. Hence every current short cycle is an initial short cycle on the same physical vertex/edge IDs surviving from the initial graph, since a cycle that uses any genuinely changed edge was absent before its creating switch and no such new short cycle is allowed. In particular the number of current type-e edges lying on short cycles is at most the original type-e count <L/2. There remain >L/2 type-e edges on no current short cycle, even if some of these are newly switched edges. The balls of radius <g_raw around a and r together contain O(2^(g_raw)) actual vertices; each physical vertex is incident to at most ONE lift edge of type e. Thus at most O(2^(g_raw)) type-e edges have an endpoint too near the target. Since 2^(g_raw)≤L^(1/10)=o(L), a safe far donor exists for all sufficiently large L. This proof is not a claim that the original donor choices can be made mutually far; we use the current graph at every step.

Switch the two matched incidence edges into (a,r'),(a',r). All edge types, degrees and local cover properties are preserved. The target short cycle is destroyed. To verify no new short cycle exists, any newly created simple cycle must use at least one of the two new crossed edges.

If it uses just one, its remaining old-edge path connects one of the formerly far endpoint pairs, contradicting the prior distance≥g_raw for a cycle shorter than g_raw.

If it uses both, deleting the two crossed edges leaves two disjoint old-edge paths pairing their four endpoints, each path joining one endpoint of each crossed edge because the original was one simple cycle. One possibility connects a with a' and r with r', again formerly distant pairs (impossible for a short cycle). The other connects a with r and a' with r'. The latter is an alternate old-edge path avoiding the original donor edge (which was removed). The donor was on no current short cycle, so any such path has length at least g_raw−1; otherwise adjoining the old donor creates a short simple cycle. Adding the two new crossed edges already gives length≥g_raw+1, impossible for a short cycle. Thus no new short cycle is created in any case.

Each switch strictly decreases the number of remaining short cycles and preserves the donor-count invariant established above. Hence after at most C_0≤N_0 L^(1/2) switches no short cycles remain and the actual girth is ≥g_raw. Every actual row is still proper, because the lift of a proper base row uses distinct base material types; different physical rows cannot be identical triples once girth≥6 (sharing two materials would make a length4 cycle). All actual degree counts are unchanged.

Connectivity during repair need not initially hold. The final cover components will be merged separately. For completeness, a cubic bipartite graph (even if disconnected) has no bridge inside any component: a cut with exactly one cross edge would give 3(|left shore vertices of side|−|right shore vertices of side|)=±1 by degree counting, impossible. Within a component, deleting the donor does not disconnect; the target still lies on its chosen short cycle because the far donor cannot be on it, so deleting the target afterwards still keeps connected. If donor and target lie in distinct components, deleting each leaves its component connected, and the crossed edges merge the two. Component count never increases, although we do not need this strengthening for the gap bound.

The procedure is polynomial in the actual input/output size: enumerate all nonbacktracking walks of lengths <g_raw (O(N 2^(g_raw))), recognize simple cycles, find a current donor by scanning its known type list and checking actual cycle membership and distances, perform a single switch, and repeat at most (1) times. A conservative recomputation from scratch after each step is still polynomial because 2^(g_raw)≤L^(1/10)≤N^(1/10). Abort if observed cycle budget, donor availability or final degree/girth verification fails; on the proved good event no such abort occurs. This is a repair/building procedure on the specified labeled lift, not a generic unlabeled native solver.

## 4. Connect the repaired cover without reintroducing short cycles

A component of a genuine lift of a connected base contains at least one copy of EVERY base vertex type: from any copy, following its unique incidences of each base-neighbor type reaches copies of all vertices along base paths. More strongly the number of copies of each base type within a fixed component is equal to some L_comp≥1: the bijection along any base incidence type restricts to a bijection between material and row copies in that component, and connectivity propagates equal cardinalities across all base vertex types. The cover has total L copies per type, so there are at most L components. This holds after every type switch because the labeled lift cover properties persist.

If two distinct components remain, choose an actual edge of the SAME base type in each (exists by the previous argument). Switch their endpoints across components. Each old edge is a nonbridge in its own cubic bipartite component, by the degree proof above, so removing it leaves that component connected. The crossed edges merge them. A new cycle crossing the old components must use BOTH new cross edges; its two alternate internal paths, one in each old component, each have length≥g_raw−1 because every old cycle had length≥g_raw. Thus no new cycle of length<g_raw can appear (total length at least 2g_raw). Old interior cycles unaffected by new edges are already long enough. Repeat at most L−1 times to obtain a connected actual cover, still all degree and girth conditions.

Overall number of switches for short-cycle elimination and merging is at most

    N_0 L^(1/2) + L = o(N_0 L)=o(N).

Every switch changes at most two actual physical row lists. This bound applies directly to the row objective for ALL words simultaneously; no hidden target or inferred gadget behavior enters.

## 5. Genuine fixedgap and SoS transfer at arbitrary small polynomial sheet scale

The audited generic iid typed lift entropy gap theorem for a connected proper square cubic base with all-word count-one failure fraction ≥β_0>0 bounds the probability that ANY lifted binary word has too small physical defect, before repair, by

    P[exists word with Q_lift < η N]
       ≤ (L+1)^(11N_0) exp(−β_0 N_0 L / 24000),
    η=(β_0/100000)^2,

using its stated conservative constants. This pre-repair estimate is an iid profile counting bound for the arbitrary sheet size L, not dependent on the large-sheet separation or ranklight event used in its subsequent repair applications. At L=ceil(N_0^ε)→∞, the logarithmic prefactor is 11N_0 ln(L+1), while the negative exponent is proportional to N_0 L. For every fixed ε>0 and fixed β_0>0 it tends to zero (asymptotically; β_0 is very small, no practical threshold claim). Combine this event with Sections 1–2 by union bound.

For any actual word on the unchanged material IDs, a switch changes at most two physical row evaluations, so its true count-one failed row number decreases by at most twice the switch count. The final repaired connected cover thus has for ALL actual binary words

    Q_final ≥ η N − 2(N_0 L^(1/2)+L) ≥ η N/2

for all sufficiently large N_0. This is a fixed positive physical gap independent of N. On legal native parity/weight words the previous actual legal conversion gives at least the corresponding fixed positive legal defect (one may conservatively use Q≤2D to infer D≥η N/4; the stronger prior stated conversion only improves this). No claim that any special exact-one target exists in these NO instances; the all-word gap forbids one. For a separate exact YES base, every repeated true exact type word would remain exact under all these switches, but this note only needs the fixed-gap NO family.

The previous actual source Fourier-SoS theorem applies: the signed OR3 source family with the added small-row expansion event supports root degree linear in its actual source-root count n. Its explicit true-auxiliary-trit selector formula, private force/complement and private pair split polynomials have root degree≤3 for each actual base physical coordinate. Repeating each same actual base coordinate polynomial over all its lift copies (with its same auxiliary variables) preserves the actual local row polynomial identity or one-source-row parity defect for EVERY row after every same-type switch. Thus the prior degree bookkeeping remains identical and gives a true native degree-2R pseudoexpectation at R=Ω(n) on this exact final NO cover, even though its true count-one defect is ≥ηN/2. No unknown rank or singular spectrum of the lift needs checking for this repeated subchart/polynomial assignment.

Since N_0=Θ(n) and L=ceil(N_0^ε), raw N=N_0 L=Θ(n^(1+ε)) and R=Ω(n)=Ω(N^(1/(1+ε))). Meanwhile

    g_raw = 2 floor((log_2 L)/20)
          = (ε/(10(1+ε))) log_2 N − O(1)

up to the fixed proportional base-size constants and ceiling, so this is genuinely logarithmic RAW incidence girth. Choose ε arbitrarily small but fixed to achieve any preassigned degree exponent below 1. This does NOT establish R=Ω(N) or a single universal girth coefficient independent of ε; decreasing ε decreases the girth constant. The exact row degree, properness and connectedness have all been preserved.

The result is a strict proof/relaxation-method obstruction on a verified physical gap family and shows that a very large raw lift blowup is not intrinsically needed for this particular repeated SoS transfer. It deliberately lacks the stronger separated-switch geometry and ranklight properties needed by other earlier raw parser/robust coherency theorems; none should be inferred. It is not an arbitrary solver lower bound, and there is no new hardness reduction/NP result. No new physical stock was tested. Independent audit is requested for the per-type disjoint-cycle union bound and the small-sheet use of the pre-repair entropy estimate.
