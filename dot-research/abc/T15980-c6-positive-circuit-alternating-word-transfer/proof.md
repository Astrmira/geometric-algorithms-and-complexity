# Exact alternating-word matching transfer for rank-two positive circuits and signed moment banks

## 1. All GP rank-two real banks reduce exactly to binary sign words

Take any d nonzero real rows in R² with every pair independent. Choose a generic line through zero not containing any row, and individually reorient each row into a common open halfplane. By an invertible linear map and positive scaling, these rows can be written as (1,t_a) with all real t_a distinct. Sort labels by increasing t. The initial orientation of each original row is then its binary sign σ_a∈{−1,1}; positive scaling and the common invertible linear transform do not change positive circuit incidences.

For any three sorted labels a<b<c, the unique dependence of (1,t_a),(1,t_b),(1,t_c) has alternating nonzero coefficient signs (+,−,+), up to common reversal (the middle point is an interior affine convex combination of the endpoints). Hence the three original rows form a positive spanning circuit iff their three signs alternate. Conversely any binary sign word is realized by the rational rows σ_a(1,a). Therefore for the full arbitrary real GP rank-two case, counting partitions into positive spanning triples is exactly counting complete partitions of a binary word into disjoint alternating length-three subsequences.

More generally for signed moment rows σ_a(1,t_a,...,t_a^(m−2)) in R^(m−1), the Lagrange dependence on every m-set has alternating signs in sorted order; the same combinatorial word equivalence holds for length m. For m>3 this is a particular actual vector class, not a reduction of arbitrary GP vector banks. The previously proved positive-circuit core-atom and quadratic hyperplane chart constructions realize these circuit/partition families as actual rational convex facets.

## 2. Exact polynomial-size dynamic states for fixed m

Let a binary sign word have length d=mk. A full partition has k unlabeled blocks of m positions, each alternating in the induced increasing label order. Scan positions from left to right. Each partially formed block has length l=1,...,m−1 and last sign s∈{0,1}. Record the 2(m−1) counters u_(l,s) of such blocks, and let t be the number of processed positions. The number of completed blocks is forced by
 c=[t−Σ_(l,s) l u_(l,s)]/m.
 In each exact partial history all blocks have a unique identity given by their first position, even though no artificial labels are assigned to completed blocks.

For a next sign s there are exactly two kinds of transition:
* If c+Σu<k, start a new singleton, increment u_(1,s), multiplicity 1.
* For each l with u_(l,1−s)>0, append the new position to one of the u_(l,1−s) eligible distinct existing blocks; decrement that counter. If l+1<m, increment u_(l+1,s); otherwise complete this block. Multiplicity is exactly u_(l,1−s).

Every alternating partition induces one such history and conversely every history with no unfinished blocks at t=d, exactly k blocks started and completed, defines one alternating partition. In counting histories with the same counters, the multiplicities above depend only on those counters, hence can be aggregated without loss or overcount. The answer is the final weight of the all-zero tuple. There are at most (k+1)^(2(m−1)) states per step and O(m) transitions per state. Thus for fixed m the exact count is computable in O(d*m*(k+1)^(2(m−1))) elementary integer arithmetic operations, with exact arbitrary-length integer weights. This is a counting transfer for the ordinary C6 positive-circuit family and not a general feasibility algorithm for unrelated geometry problems.

## 3. Direct run-compressed exact transfer with combinatorial multiplicity

A maximal run of L identical new signs s may be processed as a single transfer. A partially formed old block ending in 1−s can receive at most one label of the run; once it receives that label its new final sign is s. A new singleton started inside the run cannot receive a second same-sign label. Hence choose numbers x_l, 0≤x_l≤u_(l,1−s), of old blocks of each length l to be extended, and let y=L−Σ_l x_l≥0 be the number of new singletons. Require c+Σu+y≤k. Decrement the selected old counters by x_l, advance them to the corresponding (l+1,s) counters or complete if l+1=m, and add y to u_(1,s).

The multiplicity is exactly
      L!/y! · Π_(l=1,...,m−1) binom(u_(l,1−s), x_l).
 Indeed choose the specific old blocks of each type; these blocks are distinct. Inject one distinct run position into each chosen old block, for L!/(L−Σx_l)!=L!/y! possibilities. The remaining y positions each start a new singleton, uniquely distinguished by their own first position. No further permutation factor is needed. This jump therefore agrees exactly with the individual-position recurrence, and is particularly concise for the run-structured sign architectures.

## 4. Genuine architecture crossover: cyclic-Gale alternation versus m balanced macro-runs

Two natural sign classes have different local/global incidence features. If the d labels have exactly m alternating sign runs of length k each, every positive circuit chooses one label per run. Consequently the whole partition count is exactly (k!)^(m−1), and the matchable block count k^m, as previously proved for the common monic hyperplane chart.

In contrast, the completely alternating sign word on the d increasing moment rows realizes the classical alternating Gale bank: its signed rows are positive rescalings of
 (1,t_a,...,t_a^(m−2))/Π_(b≠a)(t_a−t_b),
 up to one common global sign. Thus it attains the maximum possible number F(d,m) of local positive circuits (via the reverse cyclic Gale construction). This DOES NOT always maximize the count of full partitions. In rank two the exact recurrence detects a genuine crossover between these two concrete actual geometric families.

For m=3 and k=2,...,22 the three balanced macro-runs have more whole partitions than the fully alternating word (exact controls). At k=23 the fully alternating word overtakes:
 fully alternating = 734319534083842256200734652232193741267402752,
 three macro-runs  = 668326769467589022464821184293345689600000000.
 At k=24 and each k through the checked 30, the alternating word remains ahead. This is an explicit rational vector bank with 69 core labels in the first witnessed crossover. The exact positive-circuit lift gives actual convex atom facets; no numeric feasibility assumption underlies these whole partition counts. For k=23 the literal signed moment row word is simply σ_a=(-1)^a, t_a=a, with the global orientation of the word irrelevant.

This crossover compares two specified families, not a proof either is the global optimizer of arbitrary binary sign words. In particular the first k=23 is the first crossover *between these families*, not the first k at which any other sign word surpasses the macro-run family.

The preceding signed random average predicts that some sign bank must eventually exceed (k!)^(m−1) for m≥3 in various regimes, since the two sharp exponential factors differ; the explicit recurrence supplies a concrete repeated sign architecture and a much smaller exact crossover for m=3. The general parity entropy prefactor conjecture is separate and unproved; these counts do not establish its continuous-asymptotic upper.

## 5. Exact controls

check.js independently enumerates every partition for every possible sign word in five small (m,k) banks (1920 words total; m=2,k=3; m=3,k=2,3; m=4,k=2; m=5,k=2). It compares the literal partition count with both the individual-position and run-compressed transfers exactly. It then runs the fully alternating vs balanced-run phase table for every k=2,...,30 at m=3, retaining exact arbitrary-size integer counts and peak state widths. The balanced-run recurrence agrees with (k!)² throughout. The first crossover k=23 and the exact integers above are independently asserted. No approximate arithmetic or sign oracle is used.

## Scope

This gives a complete exact computational model for any fixed rank-two GP positive circuit bank and any signed moment bank in higher rank, plus an explicit actual family crossover. It does not solve the maximum over all binary sign words, the odd/even entropy-prefactor conjecture, or arbitrary higher-dimensional positive circuit optimization; it does not alter the unresolved original general C6 4D independence scaling question.
