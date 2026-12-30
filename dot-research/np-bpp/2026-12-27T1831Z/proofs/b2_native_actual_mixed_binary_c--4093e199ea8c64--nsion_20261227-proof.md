# Actual bundled cross-event scheduling after binary component contraction
2026-12-27 | B4 | Pure mathematics | Conditional nonlocal acquisition extension

This is a separate extension of b2_native_actual_mixed_binary_ternary_recenter_shifted_selector_artifact_cancellation_binary_component_contraction_ancestral_meeting_CE_signed_unit_physical_progress_20261227-proof.md. It replaces the capacity-two assignment of individual ternary cross events by actual parallel **bundles**, with an explicit XOR compatibility check. It is particularly relevant to replicated physical source rows connecting the same contracted components. No generic small bundle deficit or parity deletion cost is asserted.

## 1. Actual event bundles and weighted endpoint assignment

Use the verified mixed proper binary/ternary source, current word, selected witnesses, and shifted metric of the mother theorem. Contract the deterministic binary mandatory graph into base nodes (every binary two-ended mandatory switch is present in both layers). Ternary mandatory cross events have distinct base endpoints; internal events remain internal and do not need assignment. For a cross event e define gamma_e=w_g(selected owner)/2 as before, charged at most once if that event is cut.

Partition the actual cross events into bundles satisfying:
1. Every event in a bundle has the same unordered pair of distinct base endpoints.
2. No two events in a bundle belong to the same actual physical clause.

Every event retains its physical clause and head-position ID, even if its endpoints and readout classes coincide with others. A mechanically acquired partition is always possible (singleton bundles), and a simple grouping is by unordered pair and chosen head's ordinal among the two alternative positions. The latter prevents row self-conflicts. One can also merge groups whenever their clause sets are disjoint. Grouping is a design choice, not an unverified alias claim: all members have a verified same pair of actual binary-contracted endpoints. In the special case of three distinct base nodes in every ternary clause, maximal grouping by unordered pair already satisfies condition 2.

Give a bundle the exact weight sum of the gamma weights of ALL its physical events. Assign a maximum-weight subset of bundles to one of their two endpoints with capacity two bundles per endpoint. This is ordinary bipartite b-matching (one node per bundle). Let C0 be total weight of unassigned bundles. Every actual event of an unassigned bundle remains to be scheduled later, but its mandatory connection is not retained as a candidate edge; the whole bundle's weight is an upper bound on all its physical cuts. All bundle edges are oriented toward their assigned endpoint. These orientations are choices for pseudoforest acquisition, not the original owner/head orientation.

Compared with assigning separate physical events, this can remove a spurious high-degree multiplicity obstacle. It does not automatically improve a bound: grouping introduces additional schedule correlations and compatibility constraints, handled next.

## 2. Exact physical XOR conditions and paid odd-cycle deletion

For each assigned retained bundle introduce a Boolean layer variable t_B: every physical switch belonging to it is required to take the same layer. Build the following graph of inequality/XOR constraints between the assigned bundles:
* Whenever a physical ternary clause has two assigned cross events (necessarily in different bundles by condition 2), impose t_B XOR t_D=1. The two heads of any physical clause must go in opposite layers.
* Whenever two distinct assigned bundles use the same endpoint slot owner (there are at most two by the matching), impose their layer variables' XOR to be one. Then at most one retained bundle oriented into that actual endpoint can occur in a layer.

Duplicate constraints are harmless. This is exactly a standard graph bipartiteness test. If the constraint graph is bipartite, take a deterministic proper two-coloring on every connected component. If it is not, a BFS supplies an actual odd cycle of retained bundle vertices. Remove at least one bundle from that cycle; a deterministic implementation can choose the bundle of least actual weight on the witnessed cycle. Charge the FULL sum of its physical gamma weights to P0, and exclude all its events from the retained connection graph. Recompute the constraint graph among the remaining assigned bundles (the old assignment of surviving bundles is retained). Continue until bipartite; at most the initial bundle count of iterations. Every constraint destroyed by a removed bundle can safely disappear because its physical switches will be scheduled separately; the two-head condition at each clause is still imposed at the final extension step below.

This is a verified, finite paid construction, not an approximation algorithm for minimum odd-cycle deletion or proof the removed cost is small. The measured total P0 may be large. C0 and P0 charge disjoint actual physical event sets, each event only once.

Choose one independent fair orientation bit per connected component of the final bipartite constraint graph, and optionally invert its base proper coloring according to that bit. Thus every retained bundle has an actual layer given by an affine literal of one bit. Every physical event of the bundle gets that same layer.

Extend to ALL real switches in every ternary physical row:
* If two events are retained, their layers are opposite by the first XOR condition.
* If exactly one is retained, put the other head's switch in the other layer, whether it was an unassigned event, a paid removed event, an internal mandatory event, or an optional one-ended switch.
* If none is retained, choose a fresh independent fair bit for that row's two opposite head layers.

Thus every physical ternary switch is assigned exactly one layer, with its two heads in opposite layers. The layer of every such switch is again affine in one independent bit. A physical binary switch is in both layers as in the mother theorem. An unretained bundle need not have all its members in one layer, since no simultaneous retained connectivity is claimed for it and every member's charge was counted.

## 3. Actual retained connectivity and ancestry acquisition

In a layer put ONE compressed directed edge for each retained bundle whose chosen layer is that layer, oriented toward its assigned endpoint. This compressed edge represents its actual set of parallel physical mandatory events between exactly those endpoints. Their presence connects the same actual two binary components as the compressed edge; there is no extra connectivity created by bundling. Distinct bundles with the same pair may occur (e.g. when splitting to avoid a same-clause self-conflict). Parallel directed edges of opposite directions are allowed and correspond to a possible two-edge directed cycle. The endpoint XOR condition ensures at most one bundle edge oriented into any base node per layer, so indegree <=1. Before layer coloring the candidate graph has indegree <=2, by the assigned bundle capacity. This is the graph to use in the preceding ancestry-meeting witness proof. Its outgoing degree can be large.

For each actual optional one-ended switch e, use its actual base endpoints and eta_e weight exactly as in the mixed mother theorem. If both endpoints are the same base node, the collision is inevitable whenever the switch occurs in that layer. Otherwise enumerate pairs of directed predecessor walks of lengths <=L-1 ending at the two endpoints with common starting base node, and long ending predecessor walks of length L. A walk uses retained bundle edges; its demand that an edge be present is exactly the layer literal of the bundle. Whenever a walk event is met, those retained actual physical events are present in that layer. Therefore the same ancestry implication is exact: common actual weak connectivity either admits a long walk at one endpoint or two shorter ancestral walks with common root. Parallel directed cycles are handled by allowing repeated walk vertices/edges. There are <=2^r candidate backward walks of length r, so total witnesses O(m 4^L) as before.

Include the actual optional switch's layer literal (or no demand for a binary switch present in both layers). Contradictory bit conjunctions are discarded; consistent events have exactly 2^{-number of distinct bits} probability. Compare each witness sum with the trivial occurrence indicator in advance, keep the smaller-expectation pointwise bound fixed, and apply exact dyadic conditional expectation to the independent XOR-component/row bits. This constructs a schedule with actual total optional collision weight at most its computed U. It uses the true bit correlations from both physical-clause and endpoint-layer constraints; treating bundle colors as independent would in general be wrong.

## 4. Physical atom charge and gain

After choosing the schedule, form actual connected components by joining binary base components with retained bundle connectivity. Every physical event in a retained bundle has both endpoints in the same final component in its layer. Each internal mandatory switch likewise is automatically within one component. Assign separated unretained mandatory switches to their false-head components, losing at most their owner gamma charge; all such physical events were counted in C0 or P0. Detach the actual optional collisions, losing at most U. There may be many events with the same component endpoints, but every physical row has one actual switch in a layer, so the original per-readout truth-plus-switch argument is unchanged: every resulting integer component direction is signed-unit, with actual preimage.

The atom cancellation therefore satisfies the genuine physical bound
\[
 C\le C_0+P_0+U
\]
where C0/P0 include every dropped event with its own gamma weight, not one weight per bundle representative. No multiplicity of binary switches is lost; their two layer optional charges are included separately.

Apply the mixed shifted-center proof verbatim, including the fact that each shifted selected witness departs twice across both layers and each shifted unselected binary head is switched into twice. The artificial selector penalties cancel exactly in the sum of actual gains. Thus
\[
 \sum_C (h-h_C)\ge4h-C_0-P_0-U.
\]
In particular 4h>C0+P0+U gives a strict physical improvement by evaluating the actual component truth flips. The same independent physical batch proof applies to their measured conflict footprints. No generic K penalty, no generic small bundle deletion or probability estimate, and no universal iterative claim.

This bundled algorithm is polynomial for L=O(log n), quasipolynomial for L=O(log^2 n) with the same exact probability arithmetic. It may be run alongside singleton grouping and use whichever verified bound or actual output is better. The computation of partitions and XOR odd-cycle deletion above is mechanical and polynomial; no difficult optimal grouping is assumed.

## 5. Genuine replicated-image relevance and limitation

In the actual random clone-block equality image after safe guard contraction, suppose a current word is **semantically aligned**, meaning every original variable's full clone fiber has one common bit. On the good expansion event the equality digraph is strongly connected within each fiber. All binary equality rows then have exactly one true literal, so their mandatory graph contracts each whole original variable fiber into a single base node. Payload rows are repeated L times with identical reduced semantic endpoints and signs. Choose their selected good witnesses consistently among repeated row types (actual base-node IDs and literal signs suffice to group them). Each physical clause properness gives three distinct variable fibers, so its two alternative mandatory heads, if both present, have different unordered endpoint pairs. Bundling by endpoint pair is legitimate. The L replicated events from a repeated original row/position can be treated as one bundle with their full summed weights rather than artificially demanding L endpoint slots. Their physical clause layer-compatibility constraints also repeat the same bundle-pair constraint.

This is a genuine nonlocal multiplicity acquisition, and the same mechanism works when arbitrary binary regions, rather than designated clone fibers, cause repeated physical contact pairs. But after semantic alignment the remaining payload constraints still express the original SAT instance. The actual bundled b-matching deficit, XOR deletion weight and collision CE bound may all be large relative to h. This note does not claim semantic alignment is generic or that bundling solves the original residual. The source's preserved fixed gap and exact all-word guard retraction remain separate prerequisites for that interpretation.

Pure mathematics; no experiment or tuned instance. This is conditional on the actual chosen grouping and its verified paid compatibility construction, not an unobserved favorable grouping.
