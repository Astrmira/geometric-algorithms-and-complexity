# Exact circuit separation margins, optimal witness centers, and ordinary affine-orbit search

This is an ordinary Euclidean ball-trace refinement of the earlier extreme-support/circuit criterion (abc-c5-sharp-triple-unlockers-proof.md). It supplies a continuous exact separation margin, its locally exact derivative, and a completely exact rational positive-metric line search with independent finite replay. It also records new actual 16-point stocks reducing one known-seed line from 32 to 23 to 22 safe fives. The 22-hole result is not a claim to solve H(16,3) or a claim of globally best known hole count.

## 1. Separation margin is an exact circuit maximum

For nonempty proper T⊂P in R^d, set
\[
 m_P(T)=\inf_{c∈\mathbb R^d}\left[
 \max_{t∈T}(\|t\|^2-2c\cdot t)
 -\min_{o∈P\setminus T}(\|o\|^2-2c\cdot o)\right].
\]
Then T is a true exact ball trace iff m<0. If conv(T) is disjoint from conv(P\T), a strict affine separator gives m=−∞ by scaling its direction. Otherwise
\[
 \boxed{m_P(T)=\max_{\alpha,\beta}
   \left(\sum_t\alpha_t\|t\|^2-\sum_o\beta_o\|o\|^2\right)}
 \tag{1}
\]
with nonnegative weights, each side of mass one, and the two weighted physical means equal. The maximum is attained on this compact equality polytope. This is also the ordinary finite-dimensional linear-programming dual of minimizing the maximum of the affine differences across the selected/excluded pairs.

For completeness the strict separation alternative gives (1) without any delicate minimax exchange: for a prescribed real γ the strict inequalities requiring every selected-minus-excluded affine score <γ are feasible exactly when no common-mean weight certificate has norm gap ≥γ (apply the same compact-convex-hull and downward-ray separation proof as in the unlocker theorem, shifting the constants by γ). Thus for every γ larger than the right-hand maximum a center with gap strictly below γ exists; every certificate gives a lower bound on every center's gap by averaging. Taking the infimum proves equality. When the dual feasible set is nonempty the primal is a finite linear program with a finite optimal value and attains that value (projection of a polyhedron in this finite LP, or ordinary LP attainment).

Choose an extreme maximizing weight pair; its combined positive support has size at most d+2 by the d+2 equality rows. In strict physical GP it must consist of exactly d+2 labels whenever there is physical convex-hull overlap, since their common mean is a nontrivial affine dependence and no smaller support is dependent. For such a circuit C with signed physical affine relation λ, a selected side S⊂T and excluded side B disjoint from T, orient λ_i positive on S and negative on B. Let M=Σ_{i∈S}λ_i>0. The associated candidate in (1) is
\[
 g_C=\frac{\sum_{i∈C}\lambda_i\|p_i\|^2}{M}.
\]
The margin is exactly the maximum over all these relevant oriented physical circuits (including their **negative** candidates, unlike a mere feasibility obstruction test), or −∞ if none exists. In sphere GP all circuit gaps are nonzero, so in this case a missing triple has strictly positive margin.

For any five-set F in a GP sixteen-point stock, put μ(F)=min_{T⊂F,|T|=3}m(T). Then F is safe exactly when μ(F)>0. This gives a continuous local objective on each physical oriented-matroid chamber, not just an integer count of safe fives. It is not an assertion that minimizing a soft surrogate solves the extremal problem.

## 2. Recover the optimal geometric center from one maximizing circuit

For finite margin in GP, take any maximizing circuit and its oriented signed weights w_i=λ_i/M. At a primal optimal c, each selected support site must attain the largest selected affine score and each excluded support site the smallest excluded score: their positive weighted averages achieve the maximum possible gap, so any strict slack would contradict (1). Thus scores are equal within each of the two support sides. Subtract the score of a chosen base label from the other labels on each side. This provides d linear equations for c,
\[
 2c\cdot(p_i-p_b)=\|p_i\|^2-\|p_b\|^2,
\]
with |S|−1 + |B|−1=d row differences. They are linearly independent: a dependence among the within-side difference rows would be an affine dependence on the d+2 support labels with coefficients summing to zero separately on each side, impossible because their affine-dependence space is one-dimensional and the actual circuit relation has nonzero side masses. Hence these equations solve uniquely for c*. LP attainment and (1) imply this c* is the actual minimizing center for the whole stock, not merely its support circuit. If there are multiple maximizing circuits, they give the same optimal c*. The exact replay directly checks the primal optimum inequalities on every label.

In particular, for m(T)>0 let r be the farthest selected ordinary distance from c*. Move any excluded label at distance at most r radially away from c* to slightly beyond r, leaving T fixed. Each needs displacement at most sqrt(m(T)) plus the chosen small margin, since r²−distance² ≤ m(T) and r−distance ≤ sqrt(r²−distance²). This repairs the targeted exact trace geometrically. The number of moved points need not be minimal, and repairing one trace may destroy others. No use of artificial weighted balls is needed.

## 3. Analytic derivative

On a neighborhood where the same physical circuit remains the selected maximizer and its affine rank/signs stay fixed, its normalized signed weight vector w satisfies Σ_{S} w=1, Σ_{B}w=−1, Σ_i w_i p_i=0. With each side's scores equal at c*, differentiation of the margin cancels the weight derivatives:
\[
 dm=\sum_i\|p_i\|^2dw_i+2\sum_i w_i p_i\cdot dp_i
    =2\sum_i w_i(p_i-c^*)\cdot dp_i.
\]
Indeed write ||p_i||²=2c*·p_i+q_S or q_B, the two mass derivatives vanish, and d(Σw_i p_i)=0. Thus the gradient of that circuit term is exactly 2w_i(p_i−c*) on each of its support labels and zero elsewhere. At a switch of maximizer the margin is a maximum of locally smooth circuit functions and need not be differentiable; no smoothness assertion across changes of physical orientation type is made. The replay verifies individual circuit-term derivatives using exact rational polynomial differentiation of cofactors and compares with this expression.

## 4. Exact affine orbit and rational metric lines

Fix a physical point configuration P and let A be any invertible linear transform. Its physical affine circuit coefficients do not change except a common nonzero factor (cancelled by normalization). Squared norms transform by Q=AᵀA, an arbitrary positive definite symmetric matrix. Hence for every relevant circuit,
\[
 g_{C,Q}=\frac{\langle Q,\sum_i\lambda_i p_ip_i^\top\rangle}{M},
\]
a linear function of Q, and the transformed-stock margin is the maximum of those functions. Normalizing trace(Q)=1 leaves the five-dimensional positive-definite metric slice. The affine orbit's exact ball-trace table is constant within each cell of its finite circuit-sign hyperplane arrangement. This is a fact about transformed ordinary Euclidean coordinates. For any strictly feasible rational Q found, one can factor Q=AᵀA and approximate A by a rational matrix closely enough to preserve all finitely many nonzero circuit signs, obtaining actual rational Euclidean points.

For a rational line Q(t)=Q0+tR, t∈[−1,1], with both endpoints positive definite (Sylvester's principal minors give an exact test), the whole line segment is positive definite by convexity. Traceless R keeps normalization. Each circuit's signed moment is a single affine polynomial a+bt in t; all event roots are rational. Sort roots strictly inside the interval by cross multiplication and quotient coincident roots as one group. Between successive roots every circuit direction and every exact trace is constant.

Let blocker-count[t] count currently directed circuits obstructing each physical triple t. A circuit sign switch subtracts the old contribution and adds the other side's contribution to each affected triple (all C's outside labels can extend a 2-side; a 3-side contributes to just itself; larger sides contribute none). A triple is true iff its count is zero. For each five-set keep the number of its true triples; safe iff zero. Initialize directly at a rational midpoint of the first open interval, then update counts incrementally group by group. This proves the exact optimum among all open intervals on that metric line; at a coincident root report only the state after the whole group. The procedure does not evaluate degenerate root metrics, does not establish an optimum over the entire SPD slice, and is not a substitute for geometric verification of any reported realization.

## 5. Actual C5 search results and limits

Using the known main fifteen-label witness, a deterministic discovery search of 12,000 new-label positions followed by 3,000 local insertion trials found an actual sixteen-point seed with 32 safe fives (87 exact pairs, 200 triples, h=5 convex hull). This does not contradict the established all-space insertion obstruction: there remain safe fives. No minimality for the insertion search is claimed.

A 48-coordinate joint optimization used the continuous positive margin of each five-set, with softplus smoothing and exact active-circuit gradient formula. Center and RMS radius were kept fixed to avoid improving the dimensional margin by merely shrinking the entire stock. A nonconvex numerical search accepted decreasing soft objective, occasionally tried small deterministic perturbations, and tracked actual-looking hole count. Over 500 iterations (8,921 evaluations) its best numerical candidate had 23 safe fives. Integerize at scale 10^10, then reconstruct the exact actual ball-trace catalogue from signed sphere powers: 23 safe fives, 89 true pairs, 203 true triples, h=5, strict GP.

The new target-ball repair took that stock, prioritized triples contained in safe fives by potential coverage/displacement, computed their center from the maximizing circuit, and tested radial repairs (also splitting movement between selected/excluded sites), followed by actual geometrical re-evaluation. Five rounds and 3,297 evaluations found a 22-hole candidate then stalled. Integerization and independent exact geometry confirm 22 safe fives, 87 true pairs, 205 true triples, h=5, strict GP. The normalized sum of positive five-set margins decreased from 0.3133845985055589 at the optimization start to 0.10188888105068289 at the best 23-hole candidate, then to 0.10077672566736551 in the repair run. These are numerical discovery objective values; exact integer counts are the certified results. The later two steps moved multiple original labels and left the known single-insertion neighborhood. No assertion of best known general H16 stock is made.

On the fixed 22-hole integer stock run 180 exact positive metric lines through the identity normalization. Every line has endpoint Sylvester positivity and complete rational root ordering. The 180 lines cover 51,243 open line cells, 51,063 root groups, all singleton. None has fewer than 22 safe fives or equal count with more than 205 triples. Ten selected lines are independently replayed from scratch at each interval midpoint, reconstructing all blocker counts via signed metric second moments from the individual site quadratic forms instead of incremental matrix-moment updates. Their 4,383 cells agree with the incremental result exactly. This is a finite negative line search only: neither an exclusion of the entire five-dimensional affine orbit nor a universal H16 result.

## 6. Replays and sharpness of the analytic validation

The exact margin audit tests 20 actual strict-GP integer stocks (the three new seeds plus the existing controls), including all triple margins. It reconstructs exact sphere-power trace catalogues separately, enumerates physical affine circuits, compares margin sign with true triples, recovers the exact rational primal center from the maximal circuit, and verifies all score inequalities. It checks μ(F) against the exact safe-five catalogue. Totals: 68,592 circuits, 8,308 finite triple margins and primal-center checks, and 23,490 exact rational per-coordinate polynomial derivative identities on the three new seeds. All agree. On each sixteen-point seed: 522 finite margins, 38 physically separated triples with margin −∞, 7,830 derivative checks; the exact safe-five counts are 32,23,22.

The numerical scripts for gradient optimization and targeted repair are retained for reproducibility, but are discovery code, with no universality or convergence claim and possible last-bit numerical variation across JS engines. The exact seed coordinates and independent margin checks are decisive evidence. The rational metric line scans and the independent direct ten-line verification are deterministic exact finite replays.

Run Node.js:
* margin-audit.js margin-input.json: complete exact LP/circuit-margin/center/derivative validations on all 20 stocks.
* metric-search.js metric-input.json: deterministic 180 complete rational metric line scans.
* metric-independent.js metric-independent-input.json: direct recomputation on ten archived line inputs.
* numeric-repair.js numeric-input.json: optional numerical joint optimization then target repair from the 32-hole starting stock. The retained integer examples are exact independently of numerical repeatability.

H(16,3) remains in {11,12}; no unrestricted 16-label no-safe-five witness has been obtained.
