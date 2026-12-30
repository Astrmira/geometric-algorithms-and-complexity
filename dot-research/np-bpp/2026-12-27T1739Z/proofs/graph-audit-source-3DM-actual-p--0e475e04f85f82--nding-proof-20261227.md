# Actual planar color cochain, discrete Stokes unit-cycle gain, and constructive M-convex matching-count rounding

2026-12-27. Pure tripartite source/matching combinatorics. New cross-domain direction: planar face cohomology gives a mechanically verified root-system unit exchange property; disjoint actual matching cycles yield symmetric discrete-convex exchange; a constructive weighted-matching procedure rounds an exact feasible fractional count vector. No universal structural property, arbitrary native source recovery, or NP inclusion.

## 1. Actual color projection and unit cycle assumption

Let the actual source be tripartite triples (a,b,c), a∈A,b∈B,c∈C, |A|=|B|=m. In its AB projection keep one separate actual edge e for every triple, with its true color c(e)∈C. Parallel AB edges permitted if they are distinct actual triples. A perfect matching M picks actual edge IDs, n(M)∈Z_{>=0}^C its color count vector, sum_c n_c(M)=m. Exact 3DM with |C|=m means n(M)=1.

Assume the following conditional property:

For EVERY two actual AB perfect matchings M,N, each individual alternating cycle of their symmetric edge-set difference has color gain either zero or one unit exchange e_d−e_c (distinct colors c,d), oriented as switching that cycle from M to N.

Distinct actual edge identities are essential; alternating parallel-edge digons allowed. The symmetric difference is a disjoint union of even alternating cycles (each participating graph vertex has degree exactly two in the multigraph difference); switching any subset of these cycles produces a real perfect matching. No statement that all individual color count differences are unit, only each cycle. Section 4 gives a genuinely mechanical planar sufficient certificate. For the abstract algorithm it is enough to check all actual cycles used; if a nonunit cycle is encountered return UNKNOWN or invoke a different method, not ordinary source NO.

## 2. Symmetric exchange and transitivity, with actual matching witnesses

Take two actual matchings M,N with p=n(M), q=n(N). For each nonzero gain cycle orient a formal color arc c→d for its gain e_d−e_c. Distinct arcs retain their own distinct actual alternating-cycle witnesses (parallel color arcs allowed). These arcs form a directed multigraph on colors with net outdegree minus indegree p−q. For any c with p_c>q_c, some d with p_d<q_d is reachable from c. Indeed if the reachable set U has no such deficit, every p_i−q_i for i∈U is≥0 and at c strictly positive. But U has no outgoing arc, so sum_U(out−in)≤0, contradiction.

Take a simple directed path from c to a deficit d and simultaneously switch its associated actual cycles from M to N. The physical cycles are vertex-disjoint because they belong to this one actual symmetric difference, so the result is a true matching M' with count p−e_c+e_d. Simultaneously switch those same cycles in the opposite direction in N, yielding true N' with q+e_c−e_d. Zero cycles irrelevant. This is the symmetric discrete-convex exchange axiom (M-convex color count set), with an explicit witness routine, not just an abstract polytope property. All operations polynomial in the actual graph given M,N and their unit cycles.

A further useful transitivity follows with actual backfill. At a fixed actual count vector p, suppose known matchings with counts p−e_c+e_i and p−e_i+e_j, for three distinct colors. Between these two matching counts, i has surplus 2 and the only deficits are c,j. Apply the just-proved symmetric exchange at i. If the reached deficit is c, the first output has count p and the second count p−e_c+e_j; if the deficit is j, the first output has p−e_c+e_j and the second p. Thus at least one actual returned matching realizes p−e_c+e_j, no need for the original two moves' cycle witnesses to be physically compatible or disjoint. Use their NEW true matching symmetric difference, which has its own disjoint cycles. Degenerate same-color cases are unnecessary below; any zero-length move uses the original matching.

This construction connects actual alternating-cycle homology and discrete convex exchange. We do NOT need to invoke the general theorem that M-convex sets are exactly lattice bases of integral polymatroids, nor assume their convex hull integer points are representable without proof. Section 3 gives direct exact rounding.

## 3. Constructive rounding of any integral feasible fractional color target

Let b∈Z_{>=0}^C,sum b=m be the intended counts (all1 for ordinary balanced 3DM). Solve the ordinary actual fractional AB assignment LP with exact aggregate color counts b. If infeasible there is no true matching with these exact counts (exact NO only, no fixed-gap claim). If feasible, b is in the convex hull of actual matching color vectors: the AB assignment polytope is integral, including parallel edge variables, by usual integral bipartite flow/assignment; linear color projection preserves convex combinations. We only use this implication and can avoid explicit decomposition. In particular for any actual color weights, the minimum weighted perfect matching has weighted count at most the fractional b cost.

Start with any actual AB perfect matching M,p=n(M). If p=b stop. Otherwise let P={c:p_c>b_c}, D={d:p_d<b_d}; both nonempty by equal total. Seek an actual one-unit exchange from a color in P to a color in D, reducing actual L1 discrepancy by exactly two.

Maintain a color reachable set R, initially P. For each i∈R remember an origin c_i∈P and an actual matching realizing p−e_{c_i}+e_i (initial origins i themselves use current M, zero move). Throughout this search p and current original matching M remain fixed; auxiliary witness matchings do not update p.

If R reaches D, the recorded witness already gives the required move. Otherwise R contains all strict surpluses and no deficit, so p(R)>b(R). Find an actual min-weight perfect matching N with edge weight one iff its true color is in R. Fractional feasibility implies

n(N)(R) ≤ b(R) < p(R).

Decompose M XOR N into its actual disjoint alternating cycles and check their gains. Since the total count on R strictly decreases, at least one gain cycle must be a unit arc i→j with i∈R, j outside R. Flip that single actual cycle on original M to produce an actual matching with count p−e_i+e_j. If i is an initial surplus color, record origin i for j directly. Otherwise compose this actual witness with the recorded p−e_{c_i}+e_i witness by the transitivity routine of section 2, using their own actual symmetric difference, and obtain p−e_{c_i}+e_j. Distinctness c_i,i,j holds in this case because origin c_i∈P⊆R, i not initial P, j outside R. Add j to R and record the resulting actual witness. No moved cycles from different matchings are naively combined.

Each iteration adds a new color. As long as D has not been reached the strict weighted inequality continues, so in at most |C| iterations a deficit is reached. Update M to its recorded witness, p changes by the intended surplus-to-deficit unit, and discrepancy sum |p−b| falls by two. Repeat. Initial discrepancy≤2m, so at most m successful updates. At each update there are at most |C| ordinary weighted PM calls and at most that many symmetric-exchange witness compositions, each with polynomial actual graph work. Thus deterministic polynomial exact construction given the condition (or if every encountered required actual cycle passes the unit check). If any required cycle is nonunit, this algorithmic attempt returns UNKNOWN; nonunit is an actual witness against the sufficient property, not against source feasibility. A returned matching is always verified on all true A/B endpoints and all true color counts.

This is state-dependent exchange, unlike an assumed fixed directed transfer arc executable under every current PM or every surplus. The witness N is acquired by current actual weighted cut-in-color-space minimization. It handles arbitrary integral feasible color targets within this cycle regime and supplies a direct convex-hull saturation/backfill theorem without generic fractional rounding for all 3DM.

## 4. Mechanical planar face cochain certificate for all simple cycles

Suppose the actual AB multigraph has a verified plane embedding (standard planarity and rotation algorithms can supply a candidate embedding; check the property on that embedding, not presume every embedding works). Treat connected AB components separately, embedding each without other components nested; a cycle lies in one component. Orient each actual AB edge from A to B and attach the vector-valued integral 1-cochain f(e)=e_{c(e)}. For each bounded actual face, compute its clockwise boundary circulation lambda_f by summing f(e) with plus sign if traversed A→B, minus if B→A. Repeated boundary incidences (e.g. bridges) counted with orientation, cancel if opposite. Parallel digon faces handled by their true separate edge IDs. The weak dual is the graph on bounded faces alone, with adjacency across shared actual primal edges, deleting the outer face.

A discrete Stokes identity: for any actual simple cycle in the plane, with one of its two orientations, its signed color cochain sum equals (up to overall sign) the sum of lambda_f of all bounded faces inside its simple closed curve. Proof: sum their consistently oriented boundary chains; every interior edge cancels between opposite traversals, leaving precisely the oriented simple cycle boundary. Bridges/interior repetitions likewise cancel. The set of interior faces is connected in the weak dual: choose points inside any two such faces in the interior disk of the simple cycle, join them by a curve staying inside, perturb to cross graph edges transversely and avoid its finite graph vertices. The resulting face sequence stays among bounded interior faces and moves only across shared edges. This also works for a parallel-edge simple digon in a plane multigraph.

Let f_1,...,f_L be ALL bounded faces with nonzero lambda_f. Verify an order with these two explicit conditions:

(i) Each intermediate f_i (1<i<L) separates earlier charged faces from later charged faces in the weak dual: in the weak dual after removing that vertex, no earlier charged face connects to a later one. This is a graph reachability check for each such i.

(ii) Their exact nonzero color circulations telescope along a directed color walk: lambda_{f_i}=e_{gamma_{i+1}}−e_{gamma_i} for some actual color sequence gamma_1,...,gamma_{L+1}. Each is a genuine unit vector difference, and consecutive endpoints match, directly verified. Colors may repeat. No nonzero charges outside this list.

The zero-list case gives all cycle gains zero; the singleton case only requires its unit-difference check. If the list has length≥2, one can mechanically find an order when this separator property exists: enumerate ordered pairs of charged endpoint candidates, find a shortest weak-dual path between them if any, extract its charged faces, and test that ALL charged faces occur and conditions (i),(ii) hold. If a true order exists take its first/last endpoints; each intermediate separates them, and a simple path between endpoints must contain each in the correct order (to reach a later charged face it must first pass the earlier separator). Thus this polynomial test finds a qualifying order on the fixed embedding whenever one exists. If weak dual charged faces disconnect or tests fail, simply no such certified order on this embedding; not general source NO.

Now any connected set of bounded faces meets the ordered charged set in a contiguous interval if it meets it at all: a path within that connected set between two included charged faces must contain every intermediate separator. In particular the interior of any simple cycle has this interval property. By Stokes its signed color gain equals ± sum of the interval's charges, namely zero or ±(e_{gamma_{right+1}}−e_{gamma_left}). An alternating matching-switch cycle orients its added edges A→B and removed edges B→A consistently around the cycle, so its true matching color gain is exactly that signed cochain sum. This proves the unit-cycle assumption of section 1 for every possible actual pair of perfect matchings in this verified embedded graph. No need to enumerate matchings or cycles. This is an honest homological/dual-separator sufficient condition, not a claim every planar AB projection satisfies it.

## 5. Strict growing connected actual degree≤3 ladder carrier

Use a plane ladder with 2s columns indexed i=0,...,2s−1 (s≥2), two vertices per column top/bottom, all vertical rungs, and horizontal top and bottom edges between consecutive columns. Bipartition alternates along rows and opposite within each column, with the top of column 0 in side A. Each AB side has m=2s vertices. Let actual colors be a_j,d_j, j=0,...,s−1 (m distinct colors). Assign exactly:

- rung in even column 2j color a_j; rung in odd column 2j+1 color d_j;
- top horizontal in face i (between columns i,i+1) color a_floor(i/2);
- bottom horizontal in face i color d_floor(i/2).

Only existing faces i=0,...,2s−2 are used. This defines one actual proper triple for each of the 3m−2 distinct AB edges; AB endpoints and C labels are in different parts. Every A/B vertex has actual degree 2 or 3, every color a_j,d_j has actual degree3 except each final color degree2. The triple incidence is connected already through the ladder projection. This is a genuine connected bounded-degree 3DM source, not a collection of isolated cycle phases. The source may share other projected pairs; no pair-linearity or native logarithmic girth claimed.

Its weak dual is exactly the path of consecutive square faces. With clockwise orientation, face i has charge

lambda_i=(−1)^i ( e_{top_i}+e_{bottom_i}−e_{rung_i}−e_{rung_{i+1}} ).

For even i=2j this is zero, as the horizontal colors equal the two rung colors. For odd i=2j+1, it is e_{a_{j+1}}−e_{a_j}: the negative sign reverses the bracket from (a_j+d_j)−(d_j+a_{j+1}). Thus the charged odd-index square faces occur in weak-dual separator order and telescope exactly. Every simple AB alternating cycle has verified unit or zero gain by section 4. The all-rung actual matching selects each color once, a true exact 3DM cover. This is a strict structural positive control, not an algorithmic hardness example.

Moreover the actual color variation dimension is at least s−1: from the all-rung matching, toggle the two rungs of any odd square to its two horizontals (actual alternating 4-cycle), yielding count gain e_{a_j}−e_{a_{j+1}}. These s−1 adjacent differences are linearly independent over any field (path incidence columns). The full AB projection is one connected graph and contains many overlapping alternating cycles across neighboring faces, so this is not the earlier decomposition into independent AB cycle components or tiny global color rank. The constructive discrete-convex algorithm nevertheless rounds every integral fractional target for this genuine color system.

The certificate also allows zero-charge face subgraphs off the charged separator path, of arbitrary topology permitted by a verified plane embedding; it does not assert small overall AB width. The ladder is only an explicit strict control of the sufficient condition.

## 6. Scope

All comparison/cycle moves use actual triple edge identities and actual color counts. The planar cochain criterion is fully mechanically verifiable from a candidate embedding and scope, and the weighted matching procedure gives exact constructive rounding within it. Outside the criterion a nonunit encountered cycle may defeat this attempt, without any general lower or claim on NP inclusion. No hidden satisfying word entered the algorithm; the ladder's known exact all-rung witness is only an analytic test of the structural family. No new numerical stock sampled.
