# The paired-table deletion obstruction survives restriction to genuinely heavy traces

This is an addendum to the rank-seven global distinct-nonempty-trace deletion barrier. It addresses the natural concern that an exact-representation obstruction might be evaded by simply discarding all the light query traces, which are irrelevant to the strong-net lower bound.

## 1. Heavy traces in the full paired address stock

At fixed precision j each effective query chooses a hit block of exactly 2^j labels in layer i iff s_(i+2j)=t_(i+j), and otherwise the layer is empty. Under a uniform effective query address the k equalities involve disjoint fair pairs of bits, so the number of hit layers is binomial Bin(k,1/2). Therefore for any fixed 0<η<1/2 the designated family
    H_j^η = {distinct nonempty traces of size at least (1/2−η) k 2^j}
contains all but an exponentially small fraction of effective addresses; by the usual binomial Chernoff inequality the probability of fewer than (1/2−η)k hit layers is at most exp(−2η²k). The previous exact injectivity theorem makes nonempty effective addresses and distinct nonempty traces equal counts.

## 2. A uniform orbit concentration improvement

Take any layer shift and interval of nine consecutive precision levels in the rank-seven bit-flip construction. The flip subspace G has equality graph with 51 incident bit vertices, 54 equality edges, seven nontrivial components and rank 44. All witness query effective orbits are images of uniform G.

The general codimension estimate immediately gives
    P_g(a single flipped witness query is not in H_j^η)
        ≤ 2^44 exp(−2η²k).
There is an even sharper elementary observation. At a fixed j the k hit-layer equality tests use pairwise disjoint horizontal/vertical bit positions. At most floor(51/2)=25 layers can have **both** positions incident to the flip-constraint graph. Every remaining layer contains at least one isolated bit, whose flip is an independent fair bit unique to that layer. Conditional on the seven shared component flip bits, the hit-layer indicators for these remaining at least k−25 layers are independent Bernoulli(1/2); the possible remaining at most 25 hits only increase the total. Thus, uniformly in the original query's bits and all shifts,
    #hit layers stochastically dominates Bin(k−25,1/2).
For k≥25/η the difference between its mean and (1/2−η)k is at least ηk/2, so another elementary binomial tail bound gives
    P_g(not heavy) ≤ exp(−η² k/2).
For example, k≥max(25/η,2 ln(126)/η²), with a harmless ceiling, ensures that the union over the 63 nontrivial witness rows has unheavy probability at most 1/2. No independence between different witness rows is needed.

## 3. Deleting all light rows is not sufficient

Let δ_i be the fraction of original layer-i labels deleted; let ε_j^heavy be the fraction of original **distinct heavy trace types H_j^η** deleted at precision j. Suppose the retained labels and retained heavy traces, with their original incidences, have an exact 4D ball representation (or 3D balls, or affine halfspaces in dimension five).

For fixed shifts, the uniform flip produces a rank-seven obstruction using the same seven witness labels and 63 nontrivial complementary query types, even when the empty type is omitted, because actual affine/ball point features include the constant 1 (the dependence must have both signs). If all 63 queries land in the heavy family and none of their resulting distinct heavy traces or labels are deleted, the representation is impossible. Hence for every flip at least one of these failures occurs. With k as in §2, probability of the first failure (some witness unheavy) is ≤1/2. The earlier exact orbit bound and nonempty trace injectivity give row deletion probability at most 2^44 ε_j^heavy per witness: the number of deleted heavy trace types is at most ε_j^heavy · #effective addresses at that precision. The same upper bound 2^44 δ_i holds for label deletion. Union bounding yields
    sum_over_7_witness_labels δ_(layer) +
    sum_over_63_witness_rows ε_(precision)^heavy ≥ 2^(−45).          (1)
Average over every layer shift and nine-level precision window exactly as before:
    7 k/(k−13) δ̄ + 63 (m+1)/(m−7) ε̄^heavy ≥ 2^(−45).
Thus even permitting free deletion of all light designated ranges, retaining an asymptotically vanishing deleted fraction of labels and heavy distinct trace types (averaged per precision) cannot make the original paired address table exactly representable by 4D or smaller balls. This conclusion is about the full original designated table with these uniform-weight heavy thresholds; it does not establish that the remaining rows after a fixed nonzero deletion no longer prove the old transversal lower bound.

For uniform clone multiplicities the conclusion holds at the same heavy fraction with all trace sizes scaled accordingly, by selecting a single actual representative per nonempty original address group. More generally if every nonempty block at precision j carries descendant mass at least W_j, a witness with q hit layers has mass≥q W_j. The same argument bounds deletion of distinct designated traces of mass≥(1/2−η)k W_j; zero/missing address groups must themselves be counted as deleted labels in δ_i, even if other groups make their blocks heavy. This does not assert small deleted-label fraction in sparse-retention constructions, nor a universal guarantee for arbitrary nonuniform weights.

## 4. Exact orbit distribution controls

The independent replay computes the exact distribution of the number of hit layers for every witness row under the equality-constrained flip orbit on several larger shifted address banks. It enumerates the seven shared component signs. For each assignment the layers with both bits constrained have a deterministic hit contribution; the other layers have an exact independent binomial distribution. It sums the resulting nonheavy probabilities as integer fractions with powers-of-two denominators, independently verifies that the number of possibly correlated layers is at most 25, and proves the 63-row union failure bound below 1/2 for the tested η=1/4 banks. Four shifted banks k=128,192,256,512 give 252 exact witness distributions, 32,256 shared-component assignments, 63,096 integer binomial coefficient checks, and four exact 63-row union bounds below 1/2; the maximum observed correlated layer count is 22. These are direct finite distribution calculations, not simulation. The analytical probability argument in §2 proves the general large-k result.
