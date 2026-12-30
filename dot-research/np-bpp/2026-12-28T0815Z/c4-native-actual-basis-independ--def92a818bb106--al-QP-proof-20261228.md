# Basis-independent complete QP acquisition of profitable entropy quotient spans

2026-12-28 C4. Concise consequence of the earlier actual signed normal unnormalized Shannon entropy rank-budget theorem (16,035 bytes), independent-coordinate and diamond-product polynomial acquisition. This removes the supplied-bank condition on a *conditional QP* algorithm by a complete finite enumeration of actual collision generators. No generic profitable-span guarantee.

Let an actual nonempty odd affine chart V* have the exact physical selected-material objective
  W(t)=C₀−(1/2) Σ_{s≠0} c_s χ_s(t)
after actual signed aggregation, with nonzero integer weights w_s=|c_s|, C=Σ w_s≤N, μ=w/C when C>0, and support T of size M≤N. Use the verified canonical chart or true affine chart; retain the actual original physical parity constraints. Constant C=0 is a separate stopping case. For P≤V write
  F(P)=H₂(μ)−H₂(π_P*μ) ,      J=C H₂(μ).
By the earlier theorem, every actual affine phase on P causes J drop at least C F(P), before or after further actual affine conditioning. This bound does not require an exact target, but branching must include any target-compatible phase.

## 1. Actual collision generation removes hidden spans

For any P≤V, define
  P_col = span {s+s': s,s'∈T, s≠s', s+s'∈P}.
Then P_col⊂P. Two actual support labels s,s' have the same image in V/P precisely when s+s'∈P. If distinct and this holds, their difference belongs to P_col, so they also have the same image in V/P_col; if equal, equality holds in both. Conversely equality modulo P_col implies equality modulo P. Thus the two quotient *partitions of T* are identical, including all actual coset probabilities. Their entropy gains are exactly equal:
  F(P_col)=F(P),   dim P_col≤dim P.
No assertion is made about quotienting unsupported labels or all physical coordinate constraints; this equality concerns the weighted actual objective support. If F(P)>0, P_col is nonzero, because a zero span would leave the support partition into singletons and give zero gain.

Fix rational λ>0. If a nonzero subspace satisfies F(P)≥λ dim P, then
  dim P ≤ H₂(μ)/λ ≤ log₂ M/λ ≤ log₂ N/λ.
Thus a profitable arbitrary span has a no-higher-rank representative P_col spanned entirely by actual collision differences, of the same gain and at least as large gain per rank. Each such pair difference is an actual affine equation direction on some pair of physical readouts with those normals (restore offsets); both phases are allowed before actual necessary closure. A linear basis of P_col can be selected from the difference list itself.

## 2. Complete mechanical acquisition

Enumerate the at most M(M−1)/2 distinct nonzero actual pair differences in T. Enumerate all independent subsets of this list of size 1 to K= floor(log₂ M/λ), or a safe integer ceiling bound (using ceil(log₂ N) and rational division so no exact logarithm is needed for the cap). Compute their span quotient dictionary by Gaussian elimination and integer aggregation. Test
  F(P) ≥ λ dim P.
Every profitable arbitrary-span comparator is represented by at least one enumerated list of generators after §1. No preferred basis, direct-sum plane bank, source roles, or arbitrary modular-lattice submodular minimization is used.

For fixed positive rational λ=a/b the test can be exact even at equality. With integer quotient masses v_y=Σ_{s:π_P(s)=y} w_s,
  C F(P) = log₂[Π_{y:v_y>0} v_y^{v_y} / Π_{s:w_s>0} w_s^{w_s}].
Raise both positive products to b and compare by exact integer arithmetic against 2^{a C dim P} times the denominator product. All positive weights ≤N, total mass ≤N, so the bit lengths are polynomial for fixed a,b, or polynomial numerically bounded a,b. Alternatively for arbitrary rational λ with possibly large denominator but bounded value, use the preceding rational entropy evaluations to accuracy δ≤λ/16. The lower score Htilde(μ)−Htilde(π_P*μ)−2δ is an exact rational lower bound on F(P). In this case the acquisition is complete for a comparator whose profit F(P)−λ dim P≥λ (which P_col also preserves). The rational approximation as earlier is polynomial in N,1/λ and bit sizes, not in an arbitrarily large denominator. Failure of any test is not an exact solution NO.

There are at most N^{O(K)} enumerated lists, including repetitions of spans; one may stop at the first rigorous profitable nonzero query. For any fixed positive λ this costs N^{O(log N)} time at a node. Choosing the query by this complete arbitrary-span search, rather than a supplied basis/plane bank, is the new point. The prior SFM schemes can reduce this acquisition step to polynomial when their own measured comparators hold, but are not needed here for QP.

## 3. Conditional full fixed-gap search, no universal existence

Use the proven stopping rules from the preceding entropy notes: if N divisible by three and exact target in chart, uniform conditional expectation produces real odd W≤N/3+C/2, and legal trim yields D≤3C/2. If mean self-shift TV e≤ε/6, the earlier entropy span and conditional-expectation algorithm instead gives legal D≤3eC≤εN/2. One may also stop by a verified low signed-support rank and exact objective optimization. Unresolved means in particular C>εN/3. All output physical bits, exact weight, and D are checked. A legal D<εN witnesses the promised YES against a fixed-gap NO; it need not imply exact YES outside that promise.

At every unresolved chart apply §2; if no certified query is available, return UNKNOWN. Otherwise branch on all actual P phases, including necessary offset consistency, and apply only verified necessary affine/row closure in each phase. Regardless of selected phase the query decreases J by at least C λ dim P. The sum of queried ranks along any path, including the last query, is at most 3 log₂ N/(ελ) by initial J≤N log₂ N. The search can be expanded into a binary phase tree of that depth; there is no extra product of all acquired rank caps. Each node's arbitrary-span acquisition costs N^{O(log N/λ)}, so total runtime for fixed rational λ and fixed gap ε is N^{O(log N)}. Exhaustion without UNKNOWN and without accepted physical witness is promised NO; no one may reject merely because no entropy query was found. With variable λ^{-1}=O(log N) the same worst-case complete span scan gives log-cubed-exponent time, not the narrower N^{O(log N)} target; the prior favorable-bank polynomial acquisition can yield the narrower rate in that situation.

Hence an arbitrary margin-profitable entropy comparator at *every unresolved actual chart* is now enough for the target conditional deterministic QP algorithm. This is a strictly weaker comparator acquisition premise than assuming coordinate spans in a preselected basis or factors of a supplied rank-two bank. But it is still an actual additional structure premise, not a consequence of the native promise. The prior Hadamard actual canonical carrier gives uniformly tiny gain on all initial polylog-rank subspaces, defeating this certificate for fixed λ even though it is easy by the separate spectral-tail method. It proves no universal solver lower, only absence of this particular initial comparator. Establishing a productive dichotomy with other actual chart procedures or finding a universal structural alternative remains open. No new stock/high-girth run or NP inclusion.
