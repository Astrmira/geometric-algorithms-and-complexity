# Original-row union paid metric acquisition for overlapping derived factor supports

NAV, 2026-12-28. Refinement of the joint pin/paid rank and neighborhood occurrence-spreading LPs and the recursive original-owner dependency accounting. C7's earlier physical proof-load/owner accounting credited; this is specifically the OR of ACTUAL original row IDs affected by paying derived factors, not a proof-multiplier loss that could require multiplicities. Derived transfer factor owner sets may overlap enormously. We replace the sum of their support weights by an original-row union LP and round the union event through each original row's actual residual interaction union graph. A measured graph-diameter multiplicity remains; no universal bounded owner propagation.

## 1. Input, overlapping original support ownership, incremental comparator

Use the previously verified explicit nonlinear table model at a measured reduction level, with actual remaining binary affine normal-label IDs and the exact fixed coefficient-bucket witness bank (f,i,j,W) for every local factor owner ID f. Conditioning all labels whose normals lie in a selected H gives the exact observed-fiber interaction graph: edge ij of f active iff at least one stored support W including its endpoints is disjoint from the actual pinned coordinate set. Every surviving local factor condition factors across its interaction graph components, including additive single recorded costs when the corresponding weighted graph is used. These are the independently proved exact support/conditional table conclusions.

For each current derived factor f let O_f be its conservative set of ORIGINAL physical row IDs whose actual owner semantics may be lost if f is paid. These support sets are from the verified recursive owner dependency/backfill proof (or disjoint original owner sets at level zero), not arbitrary inferred semantic owners. They may overlap and need not form a partition. Paying a derived factor adds all O_f to the conservative original paid union. The recursive theorem separately proved that final actual inactive original-row owners are contained in the union of these chosen supports across all levels; nonnegative surplus/default backfill yields legal physical weight without assuming global phase glue. This note changes only the STRUCTURAL acquisition/paid objective, not that physical implication.

Let U be the accumulated already-paid original-row union from earlier decisions (possibly empty), and consider only NEW original row IDs outside U for incremental payment. Define the comparator's cost P_* to be the cardinality of the UNION of its chosen derived factors' original support sets outside U, NOT the sum of their possibly huge support cardinalities. Use the previous measured comparator H_* rank≤k and either residual quotient-rank cap r or stronger neighborhood cap b, with comparator paid derived factor set J_*. No H_*, J_* or globally favorable comparator is supplied. Exact original row-union proof remains necessary for the actual gap acceptance; if O_f are only arbitrary signed proof coefficients rather than physical possible owner rows this union accounting would not apply.

## 2. Union-paid LP with unchanged rank-spreading and witness constraints

Keep the joint pin/paid metric LP variables y_v∈[0,1] fractional pin scores, x_f∈[0,1] fractional derived owner activation, symmetric pseudometric d_{uv}∈[0,1]; all triangle and box constraints, exact independent-set pin-rank inequalities Σ_{v∈I} y_v≤k, and the per-witness constraints

d_{ij} ≤ x_f+Σ_{v∈W} y_v.

Keep the appropriate spreading inequalities: either original-normal rank-spreading cap k+r, or the stronger occurrence-neighborhood rows of the preceding interface theorem. All exact linear matroid greedy separation oracles and rational encoding remain unchanged. For the occurrence version the weights were 1−d−x−y on actual original normal occurrences; nothing about physical support prices affects their rank proof.

Introduce one new fractional variable p_a∈[0,1] for each ORIGINAL row ID a outside U (those occurring in current support sets suffice). Add constraints

x_f ≤ p_a   for every a∈O_f minus U.

Minimize

L = Σ_{a outside U} p_a,

rather than Σ_f |O_f| x_f. If a current factor has no new original support outside U it may be structurally paid for free. Actual original row IDs, not per-factor copies, index the objective and the p coordinates. These extra rows are an explicit polynomial bank in the known support incidence encoding, so the same exact rational separation–optimization algorithm applies. Feasibility/rank details are the prior LP's, with p=1 if needed.

For any feasible comparator assign the previous integral metric/pin point: pin indicators y from H_*, x_f=1 for comparator paid derived factors, zero otherwise, d zero within comparator unpinned components and pinned part, one across. Its rank/witness/occurrence feasibility has been independently proved (pinned ambient rank and retained neighborhood bounds etc). Put p_a=1 exactly for ORIGINAL rows in the comparator's new paid support union, else zero. Every x_f≤p_a constraint for affected new row IDs now holds: a paid derived factor adds all its support, and an unpaid f has x_f=0. Thus L≤P_*. Multiplicity of one original row in many current derived supports is irrelevant to this integral objective bound.

The union LP is a relaxation; p may fractional and does not itself mark a physical row paid. We acquire an actual paid derived factor set below and deduplicate its true original support union.

## 3. Pin threshold and free/high-fractional derived factor pay

Use the previous exact threshold H=span{ell_v:y_v≥τ} with rational 0<τ≤1/8 for neighborhood version (same threshold works in simpler rank version). Its rank ≤k/τ by an actual independent basis of high-score normals. Pin all actual labels in H, including those with lower y reached by span closure.

Pay upfront all derived factors with x_f≥1/8, adding their original support sets to U (one may also pay all factors with no original support outside the new union at no extra cost, conservatively, but this is optional). Let U_high be the newly paid original union from this high-x step. For every a∈U_high there is some high-x derived f with a in O_f outside prior U, hence p_a≥x_f≥1/8. Therefore

|U_high| ≤ 8 Σ_{a outside U} p_a = 8L.

This is the actual original union cost, not a sum over high-x factors. Repeated supports do not hurt it.

For factors not yet paid, recompute their exact conditional interaction graphs after C(H) from the witness bank. Every residual active edge ij of such a factor has a surviving W disjoint from the pinned set, so all its witness labels y_v<τ. Its LP distance obeys

d_{ij} ≤ x_f+hτ ≤ p_a+hτ    for EACH a∈O_f minus U,

where h=max actual witness support size (constant for literal bounded scopes). The last bound follows from the original shared p_a inequality for that factor. We will use the same distance edge on all its relevant original-owner graphs without separately charging a factor.

## 4. Per-original-row residual UNION interaction graph and exact split event

For each original row a that is not in the prior or high-x paid union U union U_high, construct an ordinary graph G_a on remaining actual label IDs, taking the union of all active interaction edges of every not-yet-paid current factor f with a∈O_f. Deduplicate its edge IDs as ordinary endpoint pairs (retain a witness source for verification if desired). Some such graphs may be empty; discard isolated vertices for the following nontrivial component count. For each of its connected components K with at least two vertices, let diam_G(K) be its usual unweighted shortest-path diameter, an integer at most |K|−1. Define the measured original-owner responsibility diameter sum

λ_a = Σ_{nontrivial components K of G_a} diam_G(K).

Compute it by ordinary graph distances on these explicit union graphs. One may also use a simpler bound κ_a=Σ_K(|K|−1) from spanning forests; λ_a≤κ_a. These parameters depend on the actual acquired pin/high-pay state and owner support overlaps. They need not be uniformly bounded. No abstract physical row can be assumed to have small G_a merely because it originally had three material slots; current derived dependencies may replicate its support.

Partition the remaining actual labels into regions. As in the preceding metric rounding theorem, pay a remaining DERIVED factor f iff any of its residual conditional interaction components is split by this partition (equivalently some active edge of that factor crosses). This guarantees every retained factor's local fiber products respect the regions, with actual owner support recorded.

For the fixed original row a not already paid, it joins the new ORIGINAL support union iff at least one such split factor f has a∈O_f. This happens iff some active edge of G_a crosses, by its exact union construction. Equivalently at least one connected component K of G_a is split between different regions. Indeed if all component vertices lie in a single region all its edges stay inside; if a connected component has vertices in different regions, any path between them has a crossing edge. Thus the original row's payment event is an EXACT OR of its union-component split events. This identity is the key to avoiding any duplicated current derived-factor charge. It remains valid even when one original row appears in many derived owner atoms.

For every edge of G_a a surviving witness from some such factor supplies the LP bound d_edge≤p_a+hτ. Along a shortest graph path, the pseudometric triangle inequalities then imply for each union component

diam_d(K) ≤ diam_G(K)(p_a+hτ).

Metric distance may be smaller; we can use its measured actual diameter in the rounding surrogate. This uses actual union graph connectivity for each original row, not an unjustified assumption that all of its different disconnected responsibility groups lie close. Distinct disconnected union components are kept separate, exactly reflected in λ_a.

## 5. Exact deterministic ORIGINAL union rounding bound

Apply the preceding radius/priority partition to the remaining actual labels using their exact restricted LP pseudometric: radius R∈[1/4,1/2], each label assigned to earliest center whose ball covers it. Its cluster rank bound (ambient ≤2(k+r) in ordinary rank version or retained neighborhood ≤4b after our high-x/threshold reductions in occurrence version) was already proved independently of which surrogate is used to choose the permutation. It holds for EVERY such partition; in the neighborhood proof only actual retained touching owners with x<1/8 and unpinned anchors with y<τ are used, exactly our present conditions. Therefore we may choose the deterministic radius/permutation by a different exact surrogate focused on original row IDs.

Use the sum, over ORIGINAL a not already paid and its nontrivial union components K above, of the indicator that K is split. This counts each original row at most its number of split union components and is thus an upper bound on its one actual payment event. It does not count each current factor copy or each graph edge. For the fixed set K, the exact previous padding proof gives split probability ≤4H_n diam_d(K) (with n original current labels, a safe upper bound on remaining centers): earliest center whose ball intersects K splits it iff partial, radius interval integration over sorted minimum distances gives the entire-set diameter bound, not a pairwise union bound.

It follows that the expected surrogate, and hence an existence upper on additional original union pay, is at most

4 H_n Σ_{a not already paid} Σ_{K⊂G_a} diam_d(K)
 ≤ 4 H_n Σ_{a not already paid} λ_a (p_a+hτ).

Derandomize this SAME surrogate by the exact previous finite procedure: enumerate rational radius midpoints between actual distance breakpoints in [1/4,1/2], choose the one minimizing the sum of conditional split probabilities |partial centers|/|intersecting centers| for the actual union components K of each original a, then choose a permutation by minimizing conditional expectation of the same sum at every next-center prefix. If a first intersecting center already fixed, the event is known; else the remaining partial/intersect fraction is exact. All counts, midpoints, rank checks and costs rational/integer; no continuous sampling or independence between owner events is presumed. The resulting actual surrogate is at most the proven average. Compute actual paid derived factor IDs from their split local components and deduplicate the original support union, checking its count.

Combine the high-x union and rounding union to obtain the exact measured original new pay bound

** P_new ≤ 8L + 4 H_n Σ_{a not already paid} Σ_{K⊂G_a} diam_d(K)
             ≤ 8L + 4 H_n Σ_{a not already paid} λ_a(p_a+hτ). **

The first term can instead be its actual measured |U_high| if smaller. This is strictly more informative than summing all current factor weights or even their repeated tree-edge counts. A safe coarser bound with Λ=max remaining λ_a is

P_new ≤ (8+4H_n Λ)L + 4H_n hτ Σ_a λ_a
      ≤ (8+4H_n Λ)P_* + 4H_n hτ Λ N.

Since a indexes DISTINCT original rows, Σ λ_a≤ΛN even if the current support bank sum Σ_f|O_f| is huge. The measured λ_max may itself be huge; no generic guarantee. One can replace λ by exact metric diameters or by spanning forest counts κ if computing simpler. The neighborhood ambient rank/interface bound and true reduced-table backfill from the earlier proofs are unchanged. This objective/rounding change only improves payment accounting, not global phase gluing.

For a desired incremental budget εN and supplied/measured bound Λ≤Λ_0 with Λ_0≥1, choose τ=ε/(16H_n hΛ_0)≤1/8 (for fixed gap fraction 0<ε≤1) and require comparator union price P_*<εN/[2(8+4H_n Λ_0)]. Then P_new<3εN/4, threshold pin rank≤k/τ, while the stipulated ambient/neighborhood regional rank cap is retained. If actual Λ exceeds the chosen bound, this quantitative conclusion is not established; use the actually computed bound/pay instead. No hidden fixed bound on Λ under repeated elimination. One may sweep the finitely many high-y threshold sets (within the allowed τ range) to compute their actual ranks, union graphs, metric surrogates and paid counts, choosing a favorable measured tradeoff. Rank costs for that chosen threshold are checked directly. This does not assert a universal threshold or favorable comparator.

## 6. Abstract overlap controls and scope of the improvement

A simple overlap arithmetic control illustrates why the union objective can matter. Suppose m derived factors have the same original support singleton {a}, and all their residual nontrivial interactions concern the same pair of actual labels. At a fixed proposed split of that pair, paying all such affected derived atoms costs m in the old SUM-of-support-weights comparator, but exactly one original row in the conservative support union. The new LP's shared p_a correctly bounds x for every copy while charging p_a once. The residual G_a has one edge and λ_a=1, independent of m. One may also merge such identical structures in special cases; the point is the general acquisition does not require doing so or treat overlaps as disjoint rows. This is an abstract derived-support accounting control, not a new physical stock/hardness claim.

A second abstract control explains the diameter improvement over deduplicated endpoint edges. If all remaining factors owning one original row a have residual interaction edges forming a star with m leaves, G_a is that star: a spanning forest has m edges, whereas its single connected component has graph diameter two. Distances along each star edge at most p_a+hτ imply the component metric diameter at most 2(p_a+hτ), so the entire-set split bound charges at most 8H_n(p_a+hτ), independent of m's scope replication. The correct event is whether this connected union component splits, not a separate charge for every star edge or factor copy. Conversely if responsibility graphs consist of many disconnected independent edge components, their diameter sum can grow with their number, and this bound does not remove that genuine measured multiplicity. We assert no universal constant owner diameter.

The preceding recursive surplus/default/owner-DAG theorem remains the final physical semantics: an inactive derived factor propagates its full conservative ORIGINAL owner support, nonnegative conditional cost pieces ensure backwards reconstructed weight is no greater than the measured legal threshold plus original baseline, and every original hard row not in the final inactive support union is actually enforced. Our original union LP does not prove stronger witness independence or local splitting of a factor's physical owner set. It simply accounts for overlapping original responsibility once in the objective, and controls the actual union split event after partition. Additional original hard rows, unmodeled global/virtual phase consistency or private default semantics still require their existing independent checks.

At repeated paid reductions track U as actual row-ID union across ALL levels, and increment it by the actual support union of new split/high paid derived factors. The LP prices only rows outside U, so there is no artificial re-payment in later objectives. Total physical acceptance requires final measured |U| (including any final inactive support) below the stipulated gap and a verified legal actual word from the recursive backfill. Favorable diameter/rank/shrink budgets remain measured prerequisites. No generic small paid comparator, arbitrary multi-profile exactness, raw rerun, or NP inclusion.