# Monge uncertainty frontier for exact weighted top-K coverage

This supplements the exact independent score-interval candidate theorem. It derives a structural law for all recall targets and faster simultaneous frontier computation.

Use the same n interval labels and positive costs c_i. Rank the upper endpoint keys (value,ID) in increasing order, and write h=1,...,n for this upper rank (understanding h also as the corresponding label). Define

    A_h={i:U_i<U_h},      B_h={i:L_i≤U_h},      C_h={i:L_i≤U_h<U_i},
    b_h=|B_h|.

For a finite set S and integer j, let q_S(j) be the sum of its j cheapest positive costs, with q_S(0)=0. Order equal costs by ID if needed. In particular |A_h|=h−1 and |C_h|=b_h−h. The exact weighted certificate value for demanding at least L labels of true top K is

    F(L,K)=min_{L≤h≤K} M(h,L,K),
    M(h,L,K)=c_h + q_{A_h}(L−1) + q_{C_h}(max(0,b_h−K)).

This is the earlier enumeration rewritten by upper rank. The feasible threshold condition is exactly L≤h≤K: there are enough lower-upper labels A iff h≥L; the C requirement max(0,b_h−K)≤b_h−h iff h≤K (using b_h≥h). We always consider 1≤L≤K≤n. Set h*(L,K) to the largest upper rank attaining the minimum.

## 1. Two independent Monge directions

**Recall-coverage direction (fixed K).** The sets A_h grow by inclusion with h. For any j≥1 for which the corresponding order statistics exist, the jth cheapest element of A_h has nonincreasing cost as h increases. Accordingly, for feasible h₁<h₂ and L₁<L₂,

    q_{A_{h₁}}(L₂−1)−q_{A_{h₁}}(L₁−1)
      ≥ q_{A_{h₂}}(L₂−1)−q_{A_{h₂}}(L₁−1).

All other terms of M at fixed K are independent of L. Thus on its feasible staircase the cost matrix obeys the Monge inequality

    M(h₁,L₁,K)+M(h₂,L₂,K)
      ≤ M(h₁,L₂,K)+M(h₂,L₁,K).

Equivalently the difference between a later threshold and an earlier threshold is nonincreasing as the demanded coverage L increases.

**K-relaxation direction (fixed L).** Fix h₁<h₂. During the upper sweep from h₁ to h₂, suppose q=b_{h₂}−b_{h₁} new lower keys enter B. These are the only labels that can enter active C; other active labels may be removed when their upper key passes the threshold. Consequently

    |C_{h₂} \ C_{h₁}|≤q.

For fixed K≤n let d_h=max(0,b_h−K). The cost savings when replacing K by K+1 are

    q_{C_h}(d_h)−q_{C_h}(max(0,d_h−1))
      = the d_h-th cheapest active cost if d_h>0, else 0.

On common feasible thresholds h≤K this saving is nondecreasing with h. Indeed if d_{h₁}=0 it is immediate by nonnegative costs. Otherwise both d>0 and d_{h₂}=d_{h₁}+q. If the d_{h₂}-th cheapest cost in C_{h₂} were strictly smaller than the d_{h₁}-th cheapest in C_{h₁}, there would be at least d_{h₂} new-active costs strictly below this old quantile. At most d_{h₁}−1 such costs could be from C_{h₁}, and at most q are newly active, a contradiction. Removing old labels can only make the quantile higher. The same argument with sorted (cost,ID) keys handles ties, then projects to costs.

It follows by summing single-K changes that for feasible h₁<h₂, K₁<K₂,

    M(h₁,L,K₁)+M(h₂,L,K₂)
      ≤ M(h₁,L,K₂)+M(h₂,L,K₁).

So increasing the tolerated rank cutoff K also monotonically improves the relative desirability of later upper thresholds. These are genuine Monge inequalities on the finite feasible arrays, not statements about inaccessible ∞ entries.

## 2. Monotone optimal threshold and submodular cost frontier

By the first Monge inequality and the domain h∈[L,K], the largest minimizer h*(L,K) is nondecreasing as L increases at fixed K. Proof: if an earlier threshold h₁ could strictly become preferable to a later old minimizer h₂ at a larger L, both remain feasible at the old and new L (when h₁ is feasible at the larger L and h₂>h₁). The difference in cost of h₂ relative to h₁ cannot increase; thus h₂ remains no worse, contradicting the largest-minimizer convention if h₁ was chosen. The same argument for fixed L and increasing K works because the feasible interval expands only at its upper end; newly feasible rows are all later. Hence h*(L,K) is coordinatewise nondecreasing in both parameters on the triangular domain.

A stronger cost law for all corners L₁≤L₂≤K₁≤K₂ is

    F(L₁,K₁)+F(L₂,K₂) ≤ F(L₁,K₂)+F(L₂,K₁).

This is discrete submodularity of the exact optimal certificate cost in its two ordered parameters: relaxing K weakens the incremental cost of demanding additional true-top-K coverage L.

For proof, let a minimize M at (L₁,K₂), and b at (L₂,K₁). Then min(a,b) is feasible for (L₁,K₁) (b≤K₁ and both≥L₁), and max(a,b) feasible for (L₂,K₂) (b≥L₂ and both≤K₂). If a≤b, the h and L assignments are unchanged by moving to those min/max corners; only the K assignments are exchanged. The fixed-L second Monge inequality applies to the C terms, which do not depend on L, and yields

    M(a,L₁,K₂)+M(b,L₂,K₁)
      ≥ M(a,L₁,K₁)+M(b,L₂,K₂).

If a≥b, the h and K assignments stay unchanged and only L is exchanged; the first Monge inequality applies to the A terms independently of K, yielding the corresponding ≥ against M(b,L₁,K₁)+M(a,L₂,K₂). All required comparisons of a,b at both K (or both L) are feasible in each chosen case: e.g. a≤b≤K₁ in the first; b≤a with b≥L₂ in the second. The unused terms cancel. Taking the minima at the target corners proves the displayed submodularity.

There is no claim that the frontier is linear or globally convex when adding the artificial zero-coverage point F(0,K)=0. A startup overhead can immediately break that extension: with three fully ambiguous equal intervals [0,1] and costs 22,19,17, K=2, the exact positive-coverage costs are36 then58; adding zero gives increments36 and22. This does not contradict the two-coordinate submodularity.

## 3. Simultaneous fast frontier computation

The single-(L,K) weighted problem has the O(n log n) Fenwick sweep from the earlier theorem. The monotone threshold law permits computing every L for a fixed K, or every K for a fixed L, in O(n log²(2+n)) arithmetic/comparison operations, instead of running a fresh O(n log n) sweep per target.

For fixed K:
- In one sweep compute c_h+q_{C_h}(max(0,b_h−K)) for all h≤K, using active cost count/sum statistics.
- Build persistent versions of A_h keyed by sorted cost ranks. Each upper event inserts one label, copying O(log n) nodes in a segment tree carrying subtree counts and cost sums. A query for q_{A_h}(j) descends by prefix counts and sums in O(log n); all versions take O(n log n) space/time.
- Find h*(L,K) for all L=1,...,K by monotone divide-and-conquer: solve the middle column scanning its current feasible row interval; recurse on smaller L using only rows ≤that chosen h and on larger L using only rows ≥h. The staircase domain is enforced at each column. Choose the largest minimizer at every scan. At each recursion depth, scanned row interval lengths sum to O(n+number of subproblems) because neighboring subintervals overlap only at inherited endpoints. There are O(log n) depths and O(n log n) matrix evaluations. Each costs O(log n) via the persistent rank-sum query.

For fixed L, analogously compute the A terms by the sweep, store persistent active C_h versions (lower insert and upper delete, O(log n) per update), then apply the monotone K threshold to all K≥L. The same operation and space bounds hold. Candidate labels for an individual threshold can be reconstructed in cost order as in the earlier theorem; reporting all chosen label sets may itself require quadratic output and is not included in the near-linear cost-value frontier bound.

This is an exact mathematical frontier for one interval uncertainty information state and additive positive acquisition costs. It supplies a principled tunable recall-cost relation under independent completions, not a generic empirical ANN recall-latency curve. Correlated errors can make this conservative.

A stronger positive-coverage nonconvex example is also exact (so no need to rely on L=0 startup). Four intervals (lower,upper,cost) with IDs in displayed order: (8,13,84), (6,6,77), (5,14,69), (1,16,30), K=3. Upper order is 2,1,3,4. The formula gives F(1,3)=77 (threshold2), F(2,3)=176 (threshold3), F(3,3)=260 (threshold3). Marginal increases99 then84 disprove convexity even at positive L. This is entirely consistent with monotone threshold switching and two-coordinate submodularity.
