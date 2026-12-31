# A1: subsequent bad-source searches need no ancestor lookup in weight-balanced full-band ANN

This short corollary refines the separately frozen weight-balanced full-band aspect-free ANN theorem. It preserves the same parameter A=ceil(64/α), approximate-min factor κ=sqrt(1+α/10), true score comparisons, fixed worst hop horizon, and shared candidate records. It does not improve the asymptotic metadata complexity to O(log n); sparse scale-key lookup still takes logarithmic time in a comparison model. It removes repeated ancestor-chain lookup in the physical route.

For clarity recall the nested actual nets N_j, shared T(c,j) records with band [(A−4)2^j,(2A+4)2^j], and initial query-dependent scale selection [A2^j,2A2^j] intersecting [d_x(1−1/λ),d_x(1+1/λ)]. A returned actual candidate y in any examined T(c_k(x),k) is a true label of N_k; remember one such generating scale k, regardless of whether the same label occurs in other lists. Its edge length from x is ≤(2A+6)2^k by the ancestor covering error.

Suppose a strict qualifying approximate-best move x→y has BOTH x and y bad for the fixed true query. The main theorem proved d_y<d_x/4 for this situation. Hence
    ||y−x||≥d_x−d_y>3d_x/4,
    (2A+6)2^k>3d_x/4.
For A≥64 we therefore have
    2A·2^k > [3A/(2(2A+6))] d_x > d_x/2.
On the other hand EVERY next-scale key j relevant at y must satisfy the lower-envelope condition
    A2^j ≤ d_y(1+1/λ) < d_x/2.
Combining gives A2^j < 2A2^k, and as j,k are integers this forces j≤k. Nestedness implies y∈N_k⊆N_j and, because surviving labels have identity parent steps, c_j(y)=y. Thus at any subsequent bad source all its relevant full-scan ancestry lookups resolve exactly to the current physical label itself. This holds for any used generating scale of the preceding move, even when a target occurs in multiple portal records.

An operational consequence: on the first row perform the usual ancestor lookup for each relevant scale. Remember one generating scale upon choosing a physical move. On all subsequent rows, **restrict the scan to scales at most the remembered preceding scale and fetch T(current label,j) directly**. If a later current y is still bad then its preceding x was bad as well, since strict descent cannot turn a good label into a bad one. By the lemma the restricted/direct row then contains exactly all candidates of the original full query-relevant row. If y is already good, the restricted row is merely a subset of the full row (since y survives every used smaller scale), and stopping or taking a further true strict improvement is harmless. The algorithm does not know which case applies; no true r, nearest label, or badness test is needed. The same approximation guarantee relative to the restricted row hence suffices, and the main nearest-ancestor charge proof remains valid verbatim for bad paths. At every step remember an actual generating scale of the chosen candidate. Keep the same 1+floor(log_2 n) horizon. No further ancestor-chain queries are required after the initial physical row. The total record storage is unchanged.

Each later source can retrieve only its own nonempty scale list, with two band endpoint searches and a preceding-scale cap, instead of searching globally then asking the parent tree repeatedly. Its candidate scoring bound remains unchanged; comparison bound remains O(log²(n+2)) metadata and O(log(n+2)) actual candidate distance evaluations at fixed dimension/λ. This is a strict reduction in the required kind of index traversal; it is not a measured performance improvement.

## Exact controls

The standalone replay extends the independent weighted-full-band control. For EVERY bad-to-bad qualifying approximate choice in the true geometric query banks, and EVERY actual generating scale of that target, it checks its membership in the generating net, actual physical length bound, that the entire next relevant scale list is ≤that generating scale, that every corresponding ancestor is the current original label, and that direct shared sets and full ancestor-based scanned rows are exactly equal. It then independently traverses a selected approximate choice (farthest qualifying candidate for the tested approximation factor) on the **direct-row algorithm** from every true query/source, doing first-row ancestry only, retaining its actual witness scale and imposing the same horizon. Every route returns an actual λ-good label. Its all-tie local equivalence checks cover all bad-step choices, even though the direct-route traversal selects one such choice per row; good-step restrictions do not affect correctness as proved above.

Relevant counts:
{
  "banks": 9,
  "sites": 262,
  "directGenerationChecks": 6948,
  "directScaleChecks": 10057,
  "directRowEquivalence": 6948,
  "directRoutes": 41058,
  "directRouteMoves": 39979,
  "directNonInitialRows": 39979,
  "directGoodHorizon": 41058,
  "directQueryProbes": 390186
}
The high-aspect 2^640 stock and binary-cluster 6-drop chain are included. Finite counts are mathematical controls, not measured optimization speedups.
