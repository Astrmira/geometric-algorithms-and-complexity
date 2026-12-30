# Bounded feedback and bounded forest attachments: exact quasiconvex-path compression and FPTAS

Formal abstract combinatorics. This note gives a verifiable sufficient class for the earlier exact small-boundary difference-zone response DP. It replaces a measured intermediate threshold cap by physical graph conditions: a verified small feedback vertex set, a bound on the attachment count of each remaining forest component, and quasiconvex aggregate costs along attachment-free forest paths. It is not a theorem for arbitrary feedback graphs.

## 1. Input and hypotheses

Integer vertex potentials φ_v have original edge differences d=φ_v−φ_u. Each oriented edge has a finite integer hard interval and a nonnegative integer step cost on that interval, specified by constant-cost integer pieces. Widths and weights are binary encoded. Translation-invariant differences are the only interactions. Parallel original costs on one forest support edge can be aggregated: take their common hard interval and sum costs via endpoint sweep. Test the quasiconvexity assumption on this ACTUAL aggregate function, not on each constituent individually. Reverse signs of interval orientations when traversing a path in reverse; this preserves quasiconvexity.

A supplied vertex set X, |X|=k, is verified by graph traversal to leave an undirected forest after deletion. Call every actual edge cost factor from one tree component T to X an attachment. For each component, let its attachment count be r_T, and assume

    r_T ≤ r.

Distinct attachments may meet the same forest vertex or the same X vertex; count them all (or aggregate identical-endpoint costs first). Edges entirely inside X can have arbitrary finite piece lists. Attachment factors themselves may also be arbitrary piecewise constant; only forest path aggregate factors will need quasiconvexity. Every such factor on a used path has all integer sublevel sets empty or consecutive intervals, mechanically testable from its aggregate piece list. We may impose this for all forest factors as a simpler sufficient test. Hanging factors not used by the compressed paths do not need quasiconvexity.

The hard feasibility of the original gradient constraints is checked by the standard difference-constraint negative-cycle algorithm (integer feasibility is exact, by shortest-path potentials). If some aggregate hard interval is empty, the instance is infeasible. Absolute unary bounds/costs are permitted only via the earlier bridge: introduce an anchor a, express these on φ_v−φ_a, include a in X, count all new attachments and use k+1. At the end translate all potentials so φ_a=0. Any other absolute or higher-arity interaction is outside this model.

In a pure-difference connected component with no X attachment, all its forest factors can be minimized independently, so no profiling variable is needed. Similar isolated-coordinate cases cause no difficulty. We treat k≥1 for the boundary arrangement, and r≥1 unless explicitly trivial.

## 2. Steiner-tree reduction inside each forest component

Let A_T be the distinct forest vertices incident to at least one attachment, so |A_T|≤r_T. If A_T=∅, choose an arbitrary potential for one tree vertex and minimize each edge factor independently, propagating integer differences outward. Its cost is a constant. If |A_T|=1, the minimal subtree connecting A_T is just that vertex.

For |A_T|≥2, take the unique minimal subtree S_T spanning A_T (delete leaves that are not in A_T). Every branch outside S_T has no attachment and meets S_T in exactly one vertex. For any fixed potential of this vertex, its attached branch can be optimized at a constant cost by choosing independently an integer minimum-cost difference on each tree edge, then propagating potentials. The constant is independent of the fixed attachment potential because all costs and hard bounds concern differences only. Store the minimizing differences for exact translated backfill. This also handles branches off a trivial one-vertex S_T. No absolute-coordinate restriction is secretly discarded; such a restriction would have to be an attachment to the counted anchor.

Inside S_T, define special vertices to be all A_T and all remaining vertices of degree at least 3 in S_T. Every leaf lies in A_T. For a tree with at least two vertices, the number of degree≥3 vertices is at most the number of leaves minus 2, by summing deg(v)−2 over vertices. Hence if a=|A_T|≥2, the number of special vertices is at most 2a−2, at most 2r−2. Suppress every nonspecial degree-2 vertex into its path. The compressed skeleton is a tree on the special vertices, with at most 2r−3 paths. Each path has no attachment at its internal vertices, no overlap of interiors with any other path, and may be arbitrarily long. The discarded hanging-branch constants are separate.

If a=1 there is one special vertex and no paths. Thus in all cases the total number of compact interactions to enumerate within any attached component is at most

    (#compressed paths) + (#attachment factors) ≤ 3r,

and the number of compact interior vertices is at most max(1,2r−2). This bound follows solely from the verified actual attachment topology, not a heuristic approximation.

## 3. Compress each long path exactly, without enumerating numeric coordinates

Fix an integer cap M>0. Extend any cost outside its hard interval by M and replace all costs ≥M by M; hard attainable intervals are stored separately. We will compute exact costs below M, and use M=1+sum of all maximum original aggregate costs for the ordinary exact solver.

A path between two special vertices has terminal difference equal to the sum of consistently oriented edge differences. Its hard attainable interval is the Minkowski sum of its edge intervals. With no internal attachments, its exact response is the series min-plus convolution of the individual edge responses. By the earlier coarea theorem for one quasiconvex operand, series composition preserves integer quasiconvexity: at any budget, each term in the sublevel union meets the base term formed using a minimum-cost interval of one operand, because both interval sublevel families are nested. Thus every nonempty sublevel of the compressed path is an interval. A capped nonnegative integer quasiconvex function has at most M nonempty levels below M, so discrete coarea gives variation ≤2M and at most 2M+1 constant runs on its hard domain.

Compute this response by the exact scalar interval-offer endpoint sweep: every pair of child pieces [a,b]:c and [p,q]:d offers the entire integer interval [a+p,b+q] at cost c+d (cap at M). Keep the componentwise minimum by sweep. For any selected integer terminal difference t in an offer, an integer split is x=max(a,t−q), with y=t−x; stored provenance backfills the actual edges. Path response computation takes polynomial time in input size and M, because every intermediate capped response has ≤2M+1 runs. Endpoint arithmetic is in binary, independent of the numeric potential interval width. Below-cap pieces suffice for later valid candidates; saturated paths cannot occur in a complete cost<M solution. Hanging branch minima are stored as described above, using the original scaled/non-scaled costs appropriate to the current run.

The quasiconvexity assumption concerns actual aggregate inputs before any monotone scaling. If physical parallel edge factors are present, it is their aggregate that must be scaled as a single factor in the FPTAS below; scaling constituents separately might destroy aggregate quasiconvexity.

## 4. Enumerate the compact component response as projected integer zones

In a fixed attached component T, choose one below-cap constant-cost piece of each compressed path and one piece of each attachment factor. A path piece imposes an integer lower/upper interval on the difference of its two special endpoints. An attachment piece imposes such an interval between its actual special forest vertex and its actual X endpoint. These are a single system of integer difference constraints on

    X ∪ {special vertices of T}.

The cost of this choice is the sum of its selected constant costs plus the hanging-branch minimum. Discard choices of cost ≥M if only below-cap values are requested. Check the difference system for negative cycles; discard infeasible choices.

Project a feasible choice onto X by all-pairs shortest-path closure and restriction of the bounds to X. This projection is exact over INTEGER potentials by the previous difference-zone proof: fixing any integer X values satisfying the retained closure bounds cannot create a new negative cycle when a reference vertex with pin arcs is added, because each possible X-to-X path is implied. Shortest-path integers then extend the fixed X values. Each such projection is one constant-cost offer zone on X. For every point in this projected zone, the selected compact constraints extend to integer special potentials, all path pieces backfill by interval convolution, and every hanging branch backfills by its stored differences. So the offer value is truly attained everywhere in its own zone.

Taking the minimum over these offers is precisely the component's true response below M. Every actual feasible assignment of cost<M induces one piece choice on every compact interaction; the attainable path costs can only improve the assignment's cost, giving a covering offer of no greater cost. Conversely every covering offer has a backfill of its stated cost. Therefore no lower/upper relaxation gap is introduced.

Let L_input denote the size of the input piece description, at least the number of cost factors. A compressed path has at most 2M+1 runs, an attachment has at most L_input pieces. The number of offers explored per component is bounded by

    (L_input+2M+1)^(3r).

Tests on at most k+max(1,2r−2) coordinates use ordinary polynomial-time shortest-path algorithms. This is a certified bound, independent of the length of each original forest path or the numeric coordinate widths. An unattached component contributes only its computed constant cost.

## 5. One global boundary arrangement, not repeated envelope multiplication

Every component now has its actual projected zone offer list on the SAME boundary X. The entire objective at a fixed integer X configuration is the sum of independent component response minima, the costs of all original X-internal edge factors, and the constants from unattached trees. The original edge sets are disjoint.

Gather a single bank of all finite pair-difference thresholds from every projected zone (lower L and upper U+1, in a fixed orientation per unordered X pair), together with all thresholds from X-internal factor piece/hard intervals. No need to enumerate combinations of choices from different components. Use the earlier difference-zone arrangement algorithm: split integer cells by d≤b−1 or d≥b at each threshold b; discard infeasible cells via exact shortest-path testing. The resulting zones partition all possible integer X assignments. Integer points avoid the real hyperplanes d=b−1/2 in the translation quotient of dimension k−1, so the number of nonempty cells is at most sum_{i=0}^{k−1} binom(H,i), for H total distinct thresholds. (For k=1 no difference threshold is needed; there is one translation class.) This standard elementary region bound follows from the hyperplane insertion recurrence, and empty integer cells are removed by genuine difference-constraint feasibility.

On each cell, membership in every projected offer is constant, as is eligibility/cost of every X-internal piece. Compute componentwise minimum cost offer, rejecting a cell if some component is infeasible, an internal hard interval fails, or total cost is ≥M in a below-cap run. The sum gives the actual optimum for all integer points in the cell. Choose the least-cost feasible cell; obtain an integer X point and independently backfill each component using its chosen offer. Set an absolute anchor to zero by translation if included. Recompute all original edge differences and costs to verify the output. There is no gluing issue because compact interiors from different components are disjoint, and their common X values are fixed.

Let n be the graph description size in ordinary units, and put B=L_input+n+M+1. The threshold count is at most

    H ≤ O(k²)·n·(L_input+2M+1)^(3r) + O(L_input).

The factor k² accounts for all pair bounds per projected offer, and n bounds the number of components. Thus exact capped computation, including evaluating every cell against all offers and reconstructing a minimum, takes time/storage bounded by

    poly(input bit size,k,r) · B^{O((k+1)(r+1))}.

For k,r≥1 this is B^{O(kr)} with polynomial overhead. The bound includes path convolution, compact zone generation, and arrangement construction. Ordinary bit complexity is polynomial in input bits and the measured computation size: every shortest-path closure multiplies magnitude of finite bounds by at most its vertex count, path endpoints are sums of input endpoints, and only a polynomial number of closure/threshold operations in each chain is used. The arrangement stores original split constraints, not iterated redundant closures as new thresholds. Cost sums and caps are binary integers. For an exact uncapped run use M=1+W, W=sum of maximum original aggregate costs. The result is therefore exact polynomial time for fixed k,r and polynomial numerical total weight W; for arbitrary binary-encoded weights it is a pseudopolynomial algorithm. It uses no measured small intermediate threshold assertion.

## 6. Bit-polynomial FPTAS for fixed k and r

Assume original costs are nonnegative integers and the hard constraints are feasible. Any original feasible total cost is at most W. Count each aggregate forest edge factor as ONE cost function (parallel costs on it already summed). Count attachments/internal factors according to the fixed input representation; let m be the total number of cost functions after this fixed aggregation.

First test zero optimum exactly by replacing each aggregate factor cost c by 0 if c=0 and 1 otherwise, using cap M=1. This monotone rescaling preserves forest path quasiconvexity, and a successful below-cap result has original cost 0. If no cost-0 result exists, OPT≥1.

For powers-of-two guesses G up to W and a rational 0<ε<1, set K=εG/m and U=floor(2G/K)+1. Replace each complete factor cost by

    min(U, floor(c/K)),

monotonically, with cap M=U in the full algorithm. Scale the entire aggregate forest-edge cost, not separately its physical constituents. The fixed topology, attachment bound, and forest quasiconvexity remain valid under every such scaling. Hanging forest branches are optimized for the scaled costs of that run and backfilled as before.

The correct guess has G≤OPT<2G. An optimal original word has scaled sum ≤floor(OPT/K)<U. Thus the exact below-cap scaled solver finds a scaled minimum <U. Every original factor chosen in this output has uncapped scaled cost<U; for that factor c<K(c'+1). Summing gives original output cost

    < K OPT_scaled + m K ≤ OPT + εG ≤ (1+ε)OPT.

Return the least actual verified original cost among all successful guesses. The correct guess succeeds; other guesses with no below-cap response are simply ignored. If W=0 or there are no cost factors, zero-test/hard-feasibility already settles the instance. The cap U=O(m/ε), number of guesses logarithmic in W, and exponent O(kr) fixed under the hypotheses, so this is a bit-polynomial FPTAS. It is conditional on the verified topology and actual aggregate quasiconvexity, with no requirement for additional favorable measured threshold counts.

## 7. Boundaries and a strict fixed-feedback limitation without quasiconvexity

The attachment condition is genuinely an extra structural assumption. Bounded feedback count alone does not bound the number of attachments of a forest component, and the compact enumeration could then be exponential. Section 5 uses translation invariance critically when removing hanging branches; an absolute unary not represented as a counted anchor attachment invalidates that step.

Moreover a constant number of original interval pieces is NOT a replacement for the quasiconvex forest-path assumption. Take positive integers a_1,...,a_n (n≥2). A simple path has edge i with hard increment [0,a_i], cost 0 at the two endpoints {0,a_i}, and cost 1 at all interior integers (at most three constant pieces, generally not quasiconvex). Close the path to a simple cycle by an edge oriented from its end to its start with hard increment [−T,−T] and cost 0, for an input integer 0≤T≤sum a_i. The support graph has feedback-vertex count 1. All hard constraints are feasible, since every integer total in [0,sum a_i] can be realized. Zero total cost is possible iff T is a subset sum of the a_i. The equality follows exactly from each path edge being at an endpoint or not. This is a formal polynomial-description subset-sum reduction; an unrestricted exact solver or FPTAS (which must return a zero-cost solution when OPT=0) for this broader model would give a polynomial subset-sum algorithm. No unconditional complexity separation is claimed.

Choosing a_i=2·3^(i−1) on the open path moreover gives 2^n isolated zero-cost terminal differences, by distinct ternary sums and even spacing. Thus even a small-interface path can have exponential interval response pieces when original edge functions have two wells. This does not contradict the earlier exact tree/apex-forest quasiconvex theorem, nor the present bounded-attachment result, because the original forest-path costs in this example are nonquasiconvex. The earlier different counterexample with all original edge costs quasiconvex used a chain of TTSP diamonds and growing feedback count. These limitations do not show that fixed k and unrestricted r with quasiconvex aggregate forest edges is intractable; that broader case remains open in this note.

The positive content here is a direct polynomial-description combination of interval compression, exact integer lattice projection, and low-dimensional geometric arrangement, with a uniform structural sufficient condition under scaling. It is not asserted for other gradient charts or arbitrary separable objectives.
