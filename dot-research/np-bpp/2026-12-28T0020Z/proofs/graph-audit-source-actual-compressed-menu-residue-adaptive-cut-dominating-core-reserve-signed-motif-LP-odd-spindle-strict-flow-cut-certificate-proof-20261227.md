# Adaptive graph-cut reserve for residue-period rounding; strict odd-spindle motif certificate

This refines the basis-free distributed reserve for complete-coin exact bank queries. The actual verified enlarged period matrix here must be a reduced oriented incidence matrix after its exact lattice-coordinate normalization (or have an explicitly verified equivalent flow-coordinate chart). It is not a generic TU or source solver, and does not assert that graph-cut reserve is always available.

## 1. Exact adaptive reserve for a whole perturbation cube

Keep the previous exact bounded integer query, actual core lattice K0, exception orders δ_j and full/partial residue acquisition. Suppose in K0 coordinates the core columns B_e and period columns p_j=δ_jv_j are exactly graph-node incidence directions, with one chosen coordinate removed per connected component. Restore the removed row by zero total divergence within that component. The core need not be simple; edges and actual capacities count with multiplicity. A core full-real-rank image is already required, so every exception period direction belongs to the core's divergence space.

Let q* be any verified real feasible point of the original bounded query. For each core edge e let s_e=min(q*_e,S_e−q*_e) be its actual symmetric reserve. For signed intervals replace this by the distance to its actual endpoints. After picking any permitted actual residue tuple, round each exceptional q_j* to a closest allowed integer q'_j in that residue. As before α_j=(q'_j−q*_j)/δ_j satisfies |α_j|<1. The required core correction in K0 coordinates has divergence −Σ_j α_j p_j. We seek a real signed edge correction f with B f equal to that divergence and |f_e|≤s_e. All variables here represent actual grouped query directions, not invented physical edges.

Consider the stronger simultaneous requirement for every α∈[-1,1]^{exceptions}. Such a correction exists for every α **if and only if** for every vertex cut X,

    Σ_{e∈δ_core(X)} s_e ≥ |δ_exception(X)|.          (1)

More generally if measured |α_j|≤a_j, replace unit exception counts by weights a_j. Necessity: choose α_j on each exception edge crossing X with the sign making all contributions point outward; the demanded cut net then equals the right-hand side and any feasible core correction has outward net at most the left-hand side. Sufficiency: for any α the absolute demanded net over X is at most the right-hand side, so (1) implies every bidirectional capacity-cut inequality for the demanded divergence. The standard max-flow/min-cut reduction of transshipment with both directed arcs of capacity s_e on each core edge gives a feasible real directed flow: add a supersource and supersink with capacities given by positive and negative divergence, require total supply to be routed; the cut inequalities are exactly its feasibility conditions. Cancel opposite directions to obtain a signed correction in [-s_e,s_e]. This works componentwise and retains zero-total divergence. Rational input gives exact polynomial-bit flow construction.

After finding this one actual correction for the chosen residue tuple, set q'_core=q*_core+f. The reserve ensures original boxes remain valid, and the exact actual query equation is preserved. All exception counts already have fixed residue. The fixed-residue enlarged period LP now has a feasible real point with integral right-hand side in K0 coordinates. Its actual incidence matrix is TU, so recover an integral feasible point and then original counts and old Boolean evaluation bits by the established complete-coin backfill. Only one adaptive core flow is needed after residue acquisition, not one flow per exception.

This theorem certifies robustness for an entire real cube of perturbations, stronger than the particular rounded residuals actually encountered. Failure of (1) only excludes that whole-cube certificate, not the original integer query. Checking arbitrary signed cut domination by unstructured minimization is not claimed polynomial.

## 2. Mechanical sufficient verification of cut domination

Two exact sufficient certificates can be used in the actual reserve LP or checked separately.

**Signed motif packing.** An actual motif is a specified collection of nonnegative core-edge use coefficients c^M_e and demand-edge coverage coefficients w^M_j on a bounded vertex set such that for every cut of that set, Σ crossing c^M≥Σ crossing w^M. The property is verified by enumerating all local cuts, not assumptions about the global graph. Given a supplied or mechanically enumerated finite motif bank, solve the LP in nonnegative motif weights t_M and original real feasible q* with

    Σ_M t_M c^M_e ≤ q*_e,  Σ_M t_M c^M_e ≤ S_e−q*_e,
    Σ_M t_M w^M_j ≥ 1 for each exception j.

For signed intervals use their shifted zero-based variables. Summing actual local cut inequalities, extended by intersection of each global cut with the motif vertex set, proves (1) because total available core reserve dominates used core amounts and total motif coverage dominates demand. Overlap is safe through the explicit resource constraints. Any fixed finite family of patterns of bounded size can be enumerated over actual vertices and edges in polynomial time (with degree/exponent depending on fixed pattern size); then the rational LP is polynomial size and exact. This is a conditional acquisition theorem, not existence of a universally sufficient bounded motif bank.

Path routing motifs are the earlier distributed lift certificate: each path core-edge use can dominate the demand between its endpoints; their weighted combination corresponds to ordinary multicommodity fractional routing. But cut-dominating motifs need not admit simultaneous path routing, as the next section proves.

**PSD sufficient test.** With actual full incidence vectors b_e,p_j define the symmetric weighted Laplacians L_core=Σ s_e b_e b_e^T, L_dem=Σ p_jp_j^T. If L_core−L_dem is positive semidefinite, evaluating its quadratic form at every indicator 1_X proves (1). An exact rational PSD check is mechanical for a supplied rational reserve. This is sufficient only, and does not characterize all cut domination; the same strict control below fails this PSD test.

## 3. Strict odd-spindle graph control

The classical odd-spindle pattern has core the complete bipartite graph K_{2,3}, with hub set size two and leaf set size three, all six core edge reserves one. Demand/exception period edges are the triangle joining the three leaves and the edge joining the two hubs, all four unit demands.

For any vertex cut, write a∈{0,1,2} for the number of hubs and b∈{0,1,2,3} for the number of leaves on its chosen side. Core capacity is 3a+2b−2ab. Demand crossing count is b(3−b)+a(2−a). If a=0, domination follows from 2b≥b(3−b), since b is an integer0..3; a=2 follows by complement. If a=1, core capacity is3 and demand count at most3. All cuts satisfy (1). This five-vertex motif has a directly verified unit-weight cut domination certificate.

However, no distributed simultaneous fractional reserve lifts can exist: each period demand joins two vertices on the same bipartition shore of the core, so any signed real lift of one unit of that divergence has L1 norm at least two. Indeed the graph distance to one endpoint is a 1-Lipschitz potential with endpoint difference2; pair with the divergence to lower-bound total absolute edge values. Four independent lifts therefore require Σ_{j,e}|f^j_e|≥8. The total available core reserve is six, contradiction. This is independent of selected core basis and of flow orientations. Thus whole-cube adaptive reserve strictly exceeds the prior distributed lift sufficient certificate.

The PSD sufficient test also fails: take a nonzero vector supported on the three leaves with coordinate sum zero, hubs zero. Its core Laplacian energy is 2||x||², since each leaf has two unit core edges and no hub values. Demand triangle Laplacian gives 3||x||², with hub edge contribution zero. Hence the difference is negative. The signed motif certifies a genuine case outside both PSD and simultaneous path-lift tests.

## 4. Actual supplied simplex realization and scope

Use potentials on the five graph vertices, pin one potential to zero. For each of the six core edges take two distinct old coordinates ±2(t_u−t_v). For each of the four exception edges take two distinct old coordinates ±(t_u−t_v). All twenty coordinate labels are actual distinct coordinates of the stable simplex P={0,e_1,…,e_20}. The supplied current integer subchart is their image on Z^4, injective by connected core graph. Opposite pairs cancel, so λ_0=1−Σ y_i restricts to constant1.

Each core pair and exception pair is a complete signed-coin group with signed count interval [−1,1]. The core image lattice in potential covector coordinates is twice the reduced integer incidence lattice, of rank four; connectedness gives a unimodular spanning-tree reduced incidence basis. Every exception direction has order exactly two modulo that core lattice. Its doubled period, like the core directions, becomes precisely the ordinary graph incidence column in those lattice coordinates. Thus the enlarged period system is TU, with actual interval backfill. The zero-offset zero-normal query has real feasible q*=0, with every core reserve one. It possesses the exact robust motif certificate of Section 3. Every distributed lift certificate using these capacities is impossible, since signed range [-1,1] gives maximum symmetric reserve1 for any q*, not just the chosen center. The strict comparison is therefore robust under varying the reserve center. This is an explicit abstract simplex restriction, not a native physical inventory or a hard target query (zero is easy). The distinction is between measured sufficient certificate classes and gives no arbitrary solver lower.

No universal favorable motif bank, graph representation, small residue rank or fixed-gap implication is asserted. The useful mechanism is exact adaptive graph recourse after modular residue acquisition, where a local cut-domination certificate can exploit flow sharing beyond fixed individual real lifts.
