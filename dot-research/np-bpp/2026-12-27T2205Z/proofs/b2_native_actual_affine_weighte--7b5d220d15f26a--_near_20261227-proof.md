# Actual coordinate support multicover: deterministic submodular greedy acquisition of a parity-pin prefix
2026-12-27 | B4 | Pure mathematics | Target-free hybrid weighted-basis pin acquisition

The preceding hybrid theorem pins an actual normal bank to rescue many former paid rows, accounting for possible coordinate-pivot damage. When the pins are restricted to evaluation bits of the already acquired genuine global basis, there is no such damage: every row's actual coordinate SUPPORT simply shrinks by the pinned coordinates. This gives a useful target-free submodular acquisition of a whole coordinate-pin bank. The combinatorial greedy bound is standard submodular cover/maximum coverage; the new scope is the exact actual affine-readout physical support parameter, with true parity-sign backfill. A comparator's residual paid cost controls the certified surrogate, not a generic claimed source defect bound.

## 1. Actual basis supports and parity pins

Take a verified affine truth chart \(x=x_0+L t\) containing a true exact target for the main YES comparison, with actual selected normal basis \(\mathcal B=(b_1,\ldots,b_d)\) of its free dual (e.g. the actual weighted-basis greedy previously proved). Evaluations \(z_i=b_i(t)\) are independent Boolean coordinates and the basis map is a genuine bijection. For each original physical row express all its literal linear normals in these actual basis coordinates with their true affine offsets. Let
\[
 S_r\subseteq[d]
\]
be the UNION of the coordinate supports of those actual linear expressions. This is NOT the abstract dimension of their linear span; a rank-two local span can have several nonzero basis-coordinate positions. All original physical row IDs/weights \(w_r\ge0\) retained, except rows already verified identically true on the entire chart may be recorded as true at no structural cost (still physically checked).

Choose a subset P of actual basis indices to PIN. Enumerate their Boolean evaluation values when solving. Because these are independent actual basis covectors, every sign assignment defines a nonempty affine slice with the remaining coordinates independent, and an original exact target lies in one of the branches. Substituting the selected actual bits as constants deletes their positions from every literal expression and changes only the true affine offsets. Thus the genuine remaining row support is EXACTLY \(S_r\setminus P\), before any optional table simplifications. In particular a row originally depending on at most two coordinates can NEVER be structurally damaged by such coordinate pins. Unlike general dense parity pins, there is no pivot-remapping of remaining covectors. A conservative “row hit” charge for an arbitrary parity pivot is nonnecessary for these specific coordinate pins.

If \(|S_r\setminus P|\le2\), the row's exact true table in that slice is an at-most-two-bit Boolean predicate and can be encoded as ordinary unary/binary clauses forbidding its actual false assignments. If support remains larger, conservatively pay this physical row (may still be true and is verified). Let the measured total support-paid weight be
\[
 A(P)=\sum_r w_r\,1[|S_r\setminus P|>2].
\]
This structural quantity is independent of the actual parity VALUES and uses exact actual basis/readout supports. For any fixed pin set, exhaustive \(2^{|P|}\) true bit branches and exact retained 2SAT give an actual physical word of defect <=A(P) on the original target-in-chart YES hypothesis. Every output is independently evaluated on all physical rows. A failed capped branch search or large paid bound is not a generic source NO. Local table simplification may further reduce actual defect, but the selection rule below doesn't assume it.

## 2. Submodular support-deficit gain

Define the nonnegative weighted residual support deficit
\[
 \Phi(P)=\sum_r w_r (|S_r\setminus P|-2)_+,\qquad
 d_r=(|S_r|-2)_+,\quad L=\max_r d_r .
\]
For any pin set P with positive live weights,
\[
 A(P)\le\Phi(P)\le L A(P)
\]
(with the trivial allzero case handled). The surrogate gain is exactly
\[
 G(P)=\Phi(\varnothing)-\Phi(P)
      =\sum_r w_r\min(d_r,|P\cap S_r|).
\]
Each truncated cardinality summand is monotone submodular, as its marginal decreases from w_r to zero after reaching its row demand. Hence G is an actual monotone submodular set function on the d original basis-coordinate indices, with explicitly computable nonnegative marginals. No hidden solution or chart sign used.

The deterministic greedy algorithm starts P empty and repeatedly adds the unpinned actual coordinate maximizing the true marginal reduction of \(\Phi\) (tie by actual basis index, or other fixed documented rule). This is the standard cardinality greedy submodular coverage mechanism. Here its objective is actual literal support-deficit, not the rank of a captured normal subspace, not weighted Fourier coefficient mass or an approximate surrogate of physical truth. Every physical row cost is included with its true weight once per remaining support deficit. The pin choices are made BEFORE sign feasibility tests and can be frozen as a reproducible order.

## 3. Conditional comparator guarantee and actual greedy prefix complexity

Suppose some (unknown) coordinate-pin comparator \(P_*\) on this SAME actual basis has size k>0 and residual support-paid weight A(P*)=R*. The comparator need not supply true bit values; we do not know P* or assume it can be found. Let \(P_\ell\) be the first ell greedy pins (if ell>d use all indices). The standard diminishing-returns argument gives the true gap recurrence: since adding P* can give at least \(G(P_*)-G(P_\ell)=\Phi(P_\ell)-\Phi(P_*)\) improvement by monotonicity, the sum of its individual current marginals is at least that improvement by submodularity. If this gap is positive, one of at most k coordinates in P* has marginal at least gap/k, so greedy has at least that much. If the gap is nonpositive the desired bound already holds by monotonicity. Therefore
\[
 \Phi(P_\ell)\le \Phi(P_*)+(1-1/k)^\ell\Phi(\varnothing)
 \le L R_*+e^{-\ell/k}\Phi(\varnothing).
\]
For k=1 the first positive-gap recurrence reaches the comparator immediately; the exponential weaker bound is valid. If k=0 the comparator is the starting set, handled directly.

In particular to ensure additive surrogate slack \(\eta>0\), use \(\ell\ge k\ln(\Phi(\varnothing)/\eta)\) whenever this is positive (or all available d coordinates), giving actual paid weight <=\(L R_*+\eta\). For a comparator rescuing every row (R*=0) and integer weights, eta<1 yields zero measured support-paid weight; for a near comparator the measured factor L records possible row-support complexity, not an assumed constant. Since local support size is at most d, for polynomial input weights and dimensions \(\Phi(\varnothing)\) is polynomial in N (or keep its bit-log explicitly). If k=O(log N) and eta fixed positive for unit rows, ell=O(log²N): enumerating the actual chosen parity signs then true retained 2SAT is strict deterministic QP, under the stated hidden comparator and measured physical gap budget. If k and initial supports are smaller, retain the explicit complexity \(2^\ell\operatorname{poly}(N)\). The algorithm need not be told k or R*: run a predetermined greedy prefix cap and report the actual measured A and \(\Phi\), then use exact retained-branch solver as authorized.

A true exact original target in the initial chart lies in one of those actual parity branches; no sign guessing probability. If no branch is feasible, or the measured paid/physical output remains too large for the required gap, report the actual outcome/UNKNOWN within the scoped conditions. In particular if the starting chart is exact NO there may be no satisfying retained 2SAT even when many structural rows are rescued. There is no generic bound on small comparator k, residual R*, source rank or required sign enumeration.

## Scope

This is a direct target-free acquisition of a coordinate-pin hybrid using a standard monotone submodular objective on TRUE actual basis-coordinate supports. It differs from rank-density row-hit/flat cover methods by requiring the actual post-pin literal expressions to involve at most two remaining independent coordinates, so final true offset 2SAT is immediate. It also differs from arbitrary parity-pin hybrid because coordinate pins cannot disrupt previously coordinate rows. No generic small coordinate-backdoor comparator or near defect bound is asserted; actual chart target-preservation and final physical row verification remain essential. The independent fixed N40320 structural support scan and subsequent explicitly predeclared greedy-prefix diagnostic are separate measured evidence, not a proof of a universal favorable condition.
