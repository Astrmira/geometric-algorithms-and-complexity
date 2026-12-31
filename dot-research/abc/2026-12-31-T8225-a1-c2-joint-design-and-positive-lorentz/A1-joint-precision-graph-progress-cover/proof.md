# A1: a joint graph-augmentation and layered-precision progress-certificate design theorem

## What is optimized

The setting is a finite workload of true normalized vector queries. For each workload query q and database vertex s, decide whether s is an unacceptable sink, for example ||q−s||>λ min_x||q−x|| for fixed λ≥1. Include an ordered row (s,q) for every such source-query pair. A design chooses directed candidate edges to add (existing edges can have price zero) and stored/preloaded precision levels for database vertices. Each candidate level has reliable, nested score bounds L_{q,v,ℓ}≤q·v≤U_{q,v,ℓ}; at higher levels lower bounds do not decrease, upper bounds do not increase. Vertex v's level ℓ has nonnegative nondecreasing cumulative tariff p_{v,ℓ} (pay once for that level or a higher final level); each directed edge s→v has a fixed nonnegative tariff c_sv.

A direct reliable Euclidean adapter is available: for exact unit query q and level decoder xhat_{v,ℓ} with trustworthy coordinate errors |x_{v,j}−xhat_{v,ℓ,j}|≤e_{v,ℓ,j}, the exact score lies in q·xhat ±Σ_j |q_j|e_{v,ℓ,j}. Intersect with all cheaper-level intervals and [−1,1] to obtain nested sound bounds. If the query itself is approximated, its error must also be included; this formula assumes exact q. Secant/displacement-specific quantization can instead certify q·(x_v−x_s) directly with the same error inequality, but an edge-specific precision tariff makes that certificate an edge option rather than the shared vertex level here. Candidate edge tariffs may, for example, be measured adjacency storage or fixed amortized computation prices, and level tariffs may be measured cumulative stored bytes; the proof concerns whichever fixed nonnegative tariff is supplied.

This is a fixed design-cost model on a finite workload, not a model of dynamic caching or per-query physical disk I/O. Its explicit optimization is to ensure every included row has at least one actual installed, **certified positive-progress** edge:

    L_{q,v,ℓ_v} > U_{q,s,ℓ_s},

or the stronger inequality with an arbitrary specified nonnegative row margin on the right. Sound bounds are assumed at their actual arithmetic semantics. In the one-sided form the source upper bound is fixed in advance and does not depend on chosen stored levels, for example because the current source score has already been evaluated exactly. In the shared two-sided form both bounds depend on the chosen vertex levels.

## Theorems

Let m be the number of rows and H_m=1+1/2+…+1/m.

1. **Known-source-upper one-sided precision:** the joint minimum design tariff is *exactly* a weighted set-cover optimum over a (potentially exponential) family of destination bundles. Its greedy maximum-new-rows-per-cost oracle is polynomial: for each candidate destination/level sort its source edges by independent cost/new-row ratios and test prefixes. Consequently a deterministic polynomial-time H_m-approximation to the true joint optimum is available without enumerating all bundles.
2. **Both-sided shared precision:** an explicit polynomial bundle oracle using a per-source multiple-choice DP yields a (D+1)H_m-approximation relative to a true optimal shared-level design having maximum selected outgoing degree D. In particular D may be bounded by the allowed directed candidate graph out-degree. The output itself is not asserted degree-capped by D when D bounds only an optimum. This approximation pays for duplicated source upgrades in its analysis, then merges all corresponding levels to their maxima.
3. If workload rows include every unacceptable source for each q, any such cover guarantees the resulting graph and selected levels have no unacceptable certified sink: a greedy procedure that takes any certified strictly improving edge must reach a λ-acceptable result from every start on each workload q. This is a query-specific progress guarantee, **not** preservation of any pre-existing exact search transcript; after augmenting the graph, the separate exact transcript-recheck theorem may be applied if that is the chosen semantics.

No new approximation generality is claimed if levels or edges have stateful costs, if the workload is infinite without a valid uniform-region certificate, or if exact interval soundness is not present.

## 1. One-sided precision as an exponential bundle set cover

Partition the row universe ℱ into disjoint sets ℱ_s, one per source s. Given a destination v and level ℓ, let C_{svℓ}⊆ℱ_s be exactly the rows certified by that directed edge at that level, using each row's already fixed source upper bound and margin. These sets are computable by known interval comparisons, and monotone in ℓ.

For any subset T of allowed sources with edges to v define a bundle (v,ℓ,T):

    cost = p_{v,ℓ}+sum_{s∈T} c_sv,
    coverage = union_{s∈T} C_{svℓ}.

This entire family is finite, potentially exponential in a destination's number of incident edges.

Every feasible joint design can be represented by at most one bundle per destination: select its final level and all its installed incident source edges. Bundle tariff equals the design tariff (unused upgrades/edges can be omitted since costs are nonnegative). Conversely any collection of covering bundles can be physically merged: for each v choose the maximum of all levels in its bundles and install the union of their directed edges. Monotone level coverage ensures every represented row remains certified. The cumulative precision tariff at the maximum is ≤the sum of the nonnegative tariffs paid by these bundles, and the union edge tariff similarly cannot exceed the sum. Thus the bundle cover optimum equals the true joint optimum, not just a relaxation.

Zero-cost levels/edges are included naturally. A row with no possible witness even at maximal levels is a genuine infeasibility; the oracle can detect it by checking all allowed edges and levels.

## 2. Exact polynomial greedy density oracle

At any greedy iteration let X be the currently uncovered rows. Fix v,ℓ. For each incident source s let

    b_s=|C_{svℓ}∩X|.

Because row sets across distinct sources are disjoint, a bundle's new-row count is exactly sum_{s∈T} b_s. Ignore b_s=0. We need a nonempty T minimizing

    [p_{v,ℓ}+sum_{s∈T} c_sv] / sum_{s∈T} b_s.

Sort incident edges by c_sv/b_s, breaking equal ratios arbitrarily. An optimal T can be chosen as a prefix of this order. To see this, if its overall ratio is R, any excluded edge of individual ratio <R would improve the bundle upon addition. Any included edge of ratio >R would improve it upon removal, unless it were the only edge; that exception cannot occur because nonnegative p gives the overall singleton ratio ≥its individual ratio. Equal-ratio edges can be included without worsening. Hence evaluating each nonempty prefix yields the exact optimum for this (v,ℓ), and checking all v,ℓ gives the exact globally best bundle density. No heuristic search is needed.

At most m greedy iterations suffice (each selected bundle must add a row); benefit counts are ordinary finite coverage arithmetic, sorting uses exact cost ratio comparisons when costs are rational. For the approximation, if r rows remain uncovered and a true optimal bundle cover costs C*, then some bundle of that cover has cost/new-row≤C*/r: their remaining coverage counts sum to at least r. The greedy oracle does at least as well. Charge newly covered rows the chosen cost divided by their count. Summing charges gives ≤C* H_m, the usual weighted-cover argument. Merge chosen bundles physically to obtain no greater cost. No degree bound or density simplification is hidden in this guarantee.

## 3. Two-sided shared precision: explicit polynomial approximate design

Now both source upper bound and destination lower bound depend on final vertex levels. Let C_{sv,k,ℓ}⊆ℱ_s consist of the rows certified at source level k and destination level ℓ. Nested reliable intervals make these sets nondecreasing in either level (a fixed margin remains unchanged).

Build a new bundle family centered at v,ℓ. For every allowed source s optionally choose one level k_s and install edge s→v. Charge

    p_{v,ℓ} + sum_{chosen sources s} (c_sv+p_{s,k_s}).

The source upgrade tariff is deliberately **duplicated across bundles** in this surrogate set cover, while the physical design still shares upgrades. Within each bundle a source appears at most once, and benefits are disjoint across sources. To find the best greedy density for fixed v,ℓ and current uncovered X:

- for each source s its options are "none" with benefit/price zero, or a level k with benefit |C_{sv,k,ℓ}∩X| and price c_sv+p_{s,k};
- a multiple-choice DP over the sources and total integer benefit b=0,...,m finds min sum price for each exact b;
- minimize (p_{v,ℓ}+minimum sum price[b])/b over positive attained b, then try every v,ℓ.

The DP dimensions are polynomial because b counts actual workload rows rather than a tariff written in binary. This is an exact density oracle for the surrogate bundle family. The same greedy proof gives H_m times its optimum.

Merge every chosen bundle physically: take for each vertex the maximum level appearing in any of its source or destination roles, and the union of all edges. Bounds remain monotone, so the cover survives and real tariff cannot exceed the surrogate paid total.

Take a true optimal joint design. Represent every selected edge in a bundle of its destination with the design's destination and source levels. Each vertex upgrade is counted at most once as a destination, and at most once per selected outgoing edge as source, hence at most D+1 times if that design has out-degree ≤D. Edges themselves are counted only once. Therefore surrogate optimum ≤(D+1) times true optimum. This proves the stated approximation, and also the more detailed bound in terms of an optimum's actual precision payments:

    surrogate optimum ≤ sum optimal edge costs
                         + sum_v (1_{v has incoming}+outdegree(v)) p_{v,ℓ_v}.

For role-separated precision costs (source and destination storage paid separately), the same construction counts each destination upgrade once and each source upgrade at most its outgoing degree. The theorem is still not a degree-constrained output guarantee: it bounds cost relative to an optimal design of the stated degree, or in a catalogue whose allowed out-degree is itself bounded.

## 4. Why the one-sided assumption matters; directed edge caveat

The true shared two-sided coverage is not generally submodular in independent upgrade actions. A genuine unit-vector example uses q=e1, source x_s=e2 and destination x_v=r e1+sqrt(1−r²)e2 with 0<r<1/2. Their true scores are 0 and r. A fixed candidate edge is present. At low level use reliable source bound U_s=r and reliable destination L_v=0; high precision is exact. Upgrading source alone makes both endpoints' comparison bounds zero (not strict); upgrading destination alone makes them both r (also not strict). Both upgrades together certify r>0. Marginal row gain for a destination upgrade grows from zero to one after the source upgrade, violating diminishing returns. An independent precision greedy assumption would be incorrect.

Even one-sided, optimizing augmentation as if all data were exact and only then paying for its precision can be arbitrarily worse than integrating the decisions: a single row with two true improving edges, cost 1 to a highly uncertain destination needing an upgrade costing H, cost 2 to an already precise destination, has joint optimum 2, whereas the graph-only least-edge-first plan costs H+1. Actual nested reliable score intervals can realize those two available witnesses; this is why the optimization uses certification coverage rather than just true geometric improvement.

Directed edges make the destination bundles exact. If edges are physically undirected, one may charge each allowed orientation separately and merge orientations to an actual undirected edge afterward; any optimal undirected design can be represented with at most twice its edge tariff (precision prices unchanged), so the respective guarantees transfer with at most another factor 2. This is a scope-safe bound, not a claim of exact bundle equivalence under shared undirected edge prices.

## 5. Certified progress and relationship to exact transcript

For unit vectors x and q, squared Euclidean distance equals 2−2q·x. Each certified inequality at a row gives a truly higher score at its installed neighbor, hence a true strictly smaller distance. On each included finite query, if every λ-unacceptable source is represented, the resulting graph has at least one certifiably improving edge from every such source. A deterministic traversal that uses any strictly certified improvement and stops only when none exists is finite (scores strictly increase on a finite vertex set), and may stop only at a λ-acceptable label. Exact rechecks are not required merely to witness these installed progress rows; scanning costs and any other search operations are outside the storage/edge tariff unless explicitly included as fixed prices.

The design can change exact search trajectories, as intended in augmentation for improved progress. If exact ranking among available neighbors or a particular beam/greedy algorithm is desired, perform the earlier lazy interval transcript certificate for the **chosen augmented graph**: this is independent of the existence of a progress witness. Do not claim that a new edge preserves the old graph's transcript or that finite-workload coverage automatically extends to unconstrained queries. A continuous query-region certificate can be supplied separately as the coverage test (each row may stand for a certified region rather than a sample), but its construction and complexity are outside this finite theorem.

## 6. Stronger contraction rows and certified regions

The row predicate need not be merely strict progress. For a fixed β∈(0,1), choose the certified multiplicative squared-distance contraction

    L_{q,v,ℓ_v} ≥ β+(1−β)U_{q,s,ℓ_s}.

Because the true scores are sandwiched, this implies ||q−v||²≤(1−β)||q−s||² for unit vectors. At a bad source the distance is positive, so contraction gives strict progress. Coverage remains monotone in both precision levels and is still disjoint by source; the same cost approximation theorems apply verbatim. If d_*(q)>0, a greedy traversal choosing such a witness on every bad row reaches λ-acceptability in at most

    max(0, ceil[ log(d_start(q)²/(λ² d_*(q)²))/(-log(1−β)) ])

successful moves before reaching an acceptable source. This is a path-length guarantee on the covered workload under the contraction policy. If d_*(q)=0, the finite-stock strict bound is at most n−1 moves; alternatively use the minimum positive distance of that fixed stock for a finite contraction-step bound plus one move. Contraction rows are stronger and can be infeasible even if ordinary progress is feasible.

A row may also stand for a deterministic certified continuum region rather than one sample. For a center query q0 and region q−q0∈{A w:||w||≤ρ} (unit q within it), a lower true score gap at the center extends by

    q·(x_v−x_s) ≥ L_{q0,v}−U_{q0,s}−ρ||A^T(x_v−x_s)||.

Thus a positive right side is a genuine uniform region-progress certificate. With A the identity this is an ordinary Euclidean query ball; an anisotropic A may come from a covariance-guided geometry only if the region actually contains the queries being certified. Knowing a covariance matrix alone is not a deterministic drift bound. The analogous contraction certificate uses linear form q·(x_v−(1−β)x_s)−β and robust loss ρ||A^T(x_v−(1−β)x_s)||. If the required secant norm is not available exactly, a trustworthy upper bound suffices: for a coordinatewise decoded secant d̂ with errors e_j, ||A^T d||≤||A^T d̂||+Σ_j e_j||A^T e_j(axis)||.

To guarantee all bad sources on a covered query region, enumerate a row for every source that might be unacceptable there, or certify acceptance throughout separately. For a radius-ρ Euclidean ball, one safe acceptance check is d_s(q0)+ρ≤λ max(0,d_*(q0)−ρ), using exact center distances or sound corresponding upper/lower bounds, by distance Lipschitz. If that check fails it does not mean every q in the ball is bad: including a full-region progress row can overconstrain the design, and refinement may be needed. No finite sample or fitted covariance is silently treated as such a region proof.

## 7. Greedy, beam, exact transcript and original A1 goals

For one-current-vertex greedy descent, the certified source-to-edge condition has the literal semantics used in the path theorem. For a multilayer HNSW-style traversal the final-layer coverage guarantees greedy descent on that layer from its actual entry point; it does not independently prove correct layer transitions. For accepted-beam search, a candidate may not be expanded or may be evicted, and an improving neighbor need not be admitted under the beam's threshold or stopping rule. A single-source progress row therefore **does not prove** beam trajectory correctness or beam λ-approximation. A beam-specific row must instead name a fixed expansion state/source and true admission/eviction/extrema condition at its threshold. If such rows have a unique fixed source and coverage remains nested with precision, the finite bundle-cost theorem still applies to those certified transitions, but their reachable-state completeness must be established for the chosen graph; adding edges can change them. A beam stopping fallback that performs the certified greedy descent from a retained incumbent can recover the workload λ-sink guarantee without asserting anything about the beam's own path.

For the original A1 questions, separate two design goals: (i) improve true external-query reachability/progress/path length by augmenting the graph, potentially changing first divergence and reunion; (ii) preserve the exact selected graph's algorithmic actions under layered quantization and exact rechecks by the earlier semantic transcript certificate. Adding edges does not preserve a previous graph's exact trajectory automatically, and this theorem does not set the original adaptive first-divergence/reunion distribution. Covariance/region selection, bit widths and recheck thresholds may be fitted on training queries; the fixed finite design cost theorem applies to the supplied workload/regions, and performance on separately held-out real queries must be measured or certified separately. The approximation ratio concerns the modeled storage/augmentation tariff, not Recall@k, latency, production cache misses, or an optimized runtime objective.

## 8. Native reproduction and precise engineering scope

The verifier uses actual integer Pythagorean unit vectors and true normalized queries, with nested reliable score intervals represented as integer numerator bounds. It builds finite workloads consisting of every non-best source for each query, considers directed candidate edges and cumulative precision levels, brute-forces true shared joint optima by the finite level assignments and exact set-cover masks, and independently enumerates all exponential bundles for tiny instances. It cross-checks the polynomial prefix/DP density oracle at each greedy iteration, the exact one-sided optimum equivalence, the two-sided duplication cost inequality, final merged coverage and true certified-progress traversals from every start. These are reproducible controls of the abstract design theorem; no production graph code, actual preprocessing time, Recall@k, latency or measured physical I/O is changed or claimed.

Native controls: 139 feasible actual unit stocks from 320 attempts (181 infeasible catalogues rejected), 817 bad rows, 15,606 precision assignments, 1,389,180 true-design mask states, 30,023 exhaustive bundles, 791,238 independent bundle-cover DP transitions, 6,473 one-sided prefix checks and 27,177 two-sided DP choices over 1,245 greedy iterations, 2,352 true traversal starts/2,147 steps. Additional 95,790 true quantized-coordinate bounds from 16,000 region controls; 165 true ball and 311 ellipsoid progress certificates, 1,002 contractions and 87 region contractions checked. Total 114,294 exact assertions. Observed max joint-cost ratio 4/3 in these tiny controls is not the proven worst-case approximation factor.
