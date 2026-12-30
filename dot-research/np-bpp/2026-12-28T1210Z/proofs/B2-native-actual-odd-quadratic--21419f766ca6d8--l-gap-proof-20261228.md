# Condition rather than pay heavy split edges: actual GH hybrid separator mincut

2026-12-28 C7. Extends previous mechanically acquired weighted Gomory–Hu dense/low-width hybrid hierarchy by allowing a small global set of shared chart parameter bits to be conditioned across splits, instead of dropping every crossing pair objective term. Standard prize-collecting bipartite vertex cover/mincut and hierarchy DP credited. Measured branch/pay tradeoff, no generic small separator set or global-union approximation.

## 1. Actual objective and split-local cover

Keep verified actual odd affine chart, complete true physical selected weight W. As prior, group normals/offsets, drop only nonnegative high-support residual mass H_net, retained W_low consists of constant, unary and nonnegative binary pair residual terms w_e f_e on actual coordinate graph Q. Each f_e is parity or complement, each w_e actual residual count. Original material IDs/rows all retained through chart. Previous mechanically constructed weighted Gomory–Hu binary vertex hierarchy (or any independently measured fixed hierarchy) partitions each internal cluster C into children C1,C2. Terminal block choices have certified exact sparse width backend error0 or dense weighted sample backend additive error E_solve(C), infinity if not admitted to chosen runtime cap.

For a candidate split C, instead of paying all actual crossing pair terms between C1,C2, choose a set U_C of their incident coordinate vertices to condition later, and pay only cross edges with neither endpoint selected. If either endpoint phase fixed, the retained binary term becomes unary or constant for other endpoint, so no interface coupling remains for that term.

For any chosen tradeoff lambda>=0 (rational cost per conditioned vertex), solve EXACT local prize-collecting bipartite vertex-cover problem

    min_{U_C} lambda |U_C| + sum_{e crossing C1,C2: e ∩ U_C=empty} w_e.

This concerns actual objective edges crossing the split, not tree edges' cut capacity. Construct directed s-t mincut with one vertex per C1 and C2 endpoints, arcs s→u for u∈C1 capacity lambda, v→t for v∈C2 capacity lambda, and u→v for every actual crossing pair of weight w_e. Given a cut, take U_C=(left vertices on sink side) union (right vertices on source side). Then source or sink arcs charge exactly lambda per selected vertex; a crossing objective arc charges w_e exactly when left is source side and right sink side, i.e. NEITHER endpoint chosen. Conversely any U_C determines such cut side assignments with this cost. Exact rational/integer mincut yields minimizing U_C and paid cross edges. No arbitrary infinite arcs or sharing objective graph signs with capacities: capacities use nonnegative actual residual weights. Isolated split vertices needn't chosen; lambda=0 ties harmless measured afterwards.

## 2. Hierarchy dynamic tradeoff, conservative duplicate charges

For a fixed lambda compute every split's optimum local cover cost c_lambda(C) and stored endpoint set. Then bottom-up hierarchy DP

    E_lambda(C)=min{ E_solve(C), c_lambda(C)+E_lambda(C1)+E_lambda(C2) }

with singleton unary exact. This minimizes certified block errors PLUS paid cross mass PLUS lambda times SUM of local selected endpoint counts, over hierarchy frontiers and split-local covers. It is not exact optimization of global UNION endpoint count (same coordinate may chosen at multiple ancestor levels). Additive DP valid for conservative per-split cost; no claim global-union optimality. Backtrack terminal blocks and all split cover choices. This mechanically finds a tradeoff frontier from exact cut graph hierarchy, no supplied partition/conditioned endpoints. Enumerate lambda values of interest, actual measured outputs compared; not guaranteed any value meets desired bounds.

Let U be UNION of all selected U_C, and P_actual total weight of all cross edges BETWEEN chosen terminal blocks whose neither endpoint belongs to U. Each such edge is assigned to unique split separating its endpoints (least common ancestor of their terminal blocks). If it has neither endpoint in global U, then neither in that split's U_C, so it was counted in that split's paid sum. Therefore

    |U| <= sum_split |U_C|,
    P_actual <= sum_split local_paid_C.

Other selected-at-another-level endpoints may cover some locally paid edges; retain these and recompute actual residual cross payment, never pay edge twice. Pure actual graph edge ownership here, not virtual cuts or tree capacity. Thus actual lambda*|U|+P_actual+sum terminal error <=certified DP conservative score. Duplicate endpoint charges only increase this stored score/time estimate. No approximation factor for global optimal separator selection claimed.

## 3. Enumerate actual UNION phases, convert all retained interblock edges

Enumerate every assignment of actual chart coordinates in U (2^|U| branches). True optimum chart vector, including exact target if exists, has one branch. In each branch, keep all original unary terms/constants and all internal pair terms of chosen terminal blocks; retain ALL actual cross pair terms with >=1 conditioned endpoint, drop only uncovered cross edges of total P_actual. Convert terms:
* both endpoints in U: known constant, count ONCE globally;
* exactly one endpoint in U: unary function of the remaining unconditioned endpoint, assign ONCE to its terminal block;
* neither endpoint in U: must be uncovered cross term if in different blocks, omitted at measured nonnegative cost;
* internal pair terms in each block handle conditioned endpoints analogously; unconditioned internal pairs unchanged.

Thus for fixed branch, retained objective separates into terminal block optimizations on UNCONDITIONED coordinates, plus known actual constants. No coupling hidden through selected endpoints (their one global bit fixed for all appearances). Block solutions concatenate with fixed U bits into ONE original affine chart assignment. Original physical rows never dropped; all readouts evaluated on actual global basis phases, always odd.

Backend guarantees remain valid AFTER conditioning, with previously certified absolute additive errors:
* exact low-width block: residual unconditioned pair graph is induced subgraph, treewidth cannot increase; any additional converted unary coefficients harmless to ordinary exact TD.
* dense signed quadratic backend: remaining quadratic coefficients are SUBMATRIX (some variables removed) of originally measured internal coefficients, same values; converted cross/internal terms alter only constants/unaries, never any remaining pair coefficient. Thus active variable count/each squared derivative row sum/sum norm/total Frobenius do not increase. The previous derivative sampler for same ABSOLUTE tolerance E_solve(C) has no larger required exponent; keep this absolute error, do NOT rescale to possibly smaller remaining edge mass. New unary/constants exact, no extra sampling variance. If block all conditioned, evaluate exactly. This proves runtime/error compatibility rather than assuming it.

For each branch run these verified local backends, choose their assignments; evaluate exact retained objective including constants. Keep minimum measured result over ALL branches. Comparing to true chart optimum branch and its local restrictions gives

    W_full(output) <= min_chart W
                        + H_net + P_actual + sum_terminal E_solve(C).

Proof: dropped terms nonnegative, each at most actual residual weight, branch-specific retained optimum no greater than true full optimum in its branch, additive local solver errors sum; selected best retained assignment no worse than that branch, add back omitted mass. This is a true full actual selected-material weight bound, not merely local objective approximation.

## 4. Actual legal promise and limitations

Full chart output odd. If original exact target exists and chart preserves it, min_chart W=N/3. Therefore actual Q3=(3W−N)/2, monotone delete W−N/3 selected actual materials, legal true

    D <= 3(H_net+P_actual+sum_terminal E_solve).

Always verify original physical row counts and final weight. If measured |U|=O(log N) and selected terminal backend times polynomial, total polynomial; polylog branch and QP block times QP. If measured error bound <epsilon N/3, deterministic exact-YES vs legal D>=epsilon N fixedgap promise solver by previous logic. For other measurements no generic efficiency/NO claim. Outside promise small D only near unless physical exact checked.

Potential improvement over pure GH paid splits: heavy cross terms incident to few variables can be retained at cost exponential in a few conditioned bits, while dense/width blocks still solved separately. Tradeoff chosen by exact local mincut and hierarchy DP, not assumed favorable. Lambda choices only measured; conservative endpoint sum may overestimate branch count, global union recomputation permitted above. If graph hierarchy misses useful vertex partitions, or separator/pay mass too large, no universal conclusion. This is standard local bipartite cover mincut with actual chart objective/physical verifier integration; no new stock or NP claim.
