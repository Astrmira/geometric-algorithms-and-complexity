# Three exact forbidden subsets in the ten-feature physical threshold architecture

In the genuine 54-path threshold-vector construction, with the fixed ten feature rays/slope order and their exact hull gates, vary the ten large-base power priorities arbitrarily. We prove that no admissible convexity-six selected label stock within this architecture can contain any of the three listed label subsets in cores.json. In particular the five-label set {6,7,8,15,21} (lexicographic four-tuples of vertical-before-horizontal counts in the 54-path universe) is impossible for **every priority permutation**, independently of how all other labels are selected. This is an architecture-specific exclusion, not an assertion that these labels are forbidden in the unrestricted physical gate model. The remaining two independently certified sets have 14 and16 labels.

## 1. Exact physical priority geometry

The prior real large-base threshold-vector construction and the ten-feature trace theorem give the following exact geometry. For each label, its ten feature bits record whether X(s) reaches the corresponding threshold. Highest-priority differing feature determines pair forward orientation (bit 0→1) and true direction among the ordered feature slopes. For three inner labels, the highest feature varying across them separates the label with the odd bit from the equal-bit pair; the highest feature differing within that equal pair determines its edge slope. Their two exact oriented slopes determine the triple sign, with alternating permutation sign as usual. Pair/hull signs follow the fixed gate type of the controlling feature and bit direction. One-inner/two-hull signs are the signs at the origin, with the true sufficiently large hull; hull rays are rational and no pair antipodal. Hull-only alignments are fixed.

The source geometry.py independently reconstructs all ten feature indicators, the rational hull rays of the known construction, and all these exact chirotope rules.

## 2. Robust conditional convex-seven witnesses

A witness consists of seven label/outer indices and a finite set E of strict feature-priority comparisons. Every listed inner label must be present, while any outer vertex is already present. Its certificate is valid if for every total priority order extending E, the seven points are in convex position. The checker proves this universally, not by sampling priorities.

First choose any topological ordering of the comparison DAG and compute the exact convex hull cycle of the seven vertices under that ordering; require all seven on the hull. Consider its CCW directed edge and every other witness vertex. Their orientation is positive. To ensure this support sign remains positive for all total orders extending E, test all relevant possible maxima:
* for two inner and one outer, enumerate every differing feature f and add constraints making it outrank all other differing features. If the enlarged comparison graph is acyclic, some total order realizes this maximum. Compute its exact signed bit direction and outer side; require the same support sign.
* for three inner, enumerate every varying feature f, adding constraints making it the highest varying feature. If possible, determine the equal-bit pair at f. Enumerate every differing feature g of that pair and add constraints making it highest in that pair. If the combined DAG is acyclic, compute the exact orientation from the bit directions of the equal pair and the odd label, and the sign of the slope difference f−g; require the same support sign (after the usual orientation permutation). This covers every possible total order because its actual two highest relevant features occur among the enumerated feasible pairs.
* for fewer than two inner labels the orientation is fixed.

A finite strict comparison system extends to a total priority order exactly when it is acyclic, so these tests exhaust the relevant maxima logically. Thus every listed witness remains a true convex seven for all priority extensions of its stated comparisons. The checker reconstructs these universal tests independently of the discovery procedure that suggested the comparison sets.

Accordingly each witness implies the necessary Boolean clause that at least one of its required comparisons must fail whenever all its inner labels are included. For any fixed core containing those inner labels, this becomes an unconditional clause on the 45 pairwise feature-priority variables.

## 3. Exact priority exclusion

The 45 priority variables encode a strict total order by the standard two directed-cycle prohibition clauses on each of the C(10,3)=120 triples of features. For each fixed label core, add the verified conditional convex-seven witness clauses. No feature commutation symmetry restriction is needed for these three small proofs. The all-priority order formulas and their exact CNF SHA-256 are independently rebuilt. Each included packed proof stream is then checked by the native complete RUP/RAT verifier through the empty clause, not merely a SAT solver result. All three checks use only RUP (zero non-RUP RAT additions). The five-label core remarkably requires only fourteen witness clauses in addition to the order constraints, and its proof has eleven records, eight RUP additions and three deletions.

The conclusion is hereditary within this same architecture: if any larger selected label set contained one of these cores, its actual priority order would have to satisfy every witness condition, which the complete checked priority contradiction forbids. The overall 26 upper threshold in this architecture, and the unrestricted opposite-gate upper threshold, both remain open at the time of this packet.

Replay python check.py (standard library and C++17 only).
