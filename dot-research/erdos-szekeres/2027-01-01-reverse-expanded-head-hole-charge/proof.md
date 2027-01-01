# Reverse rank code: all artificial-head variants are usable; forward charge counterexample

## Forward counterexample (exact scope)

The conjecture that the total actual natural-pair cup/cap deficits are bounded by the number of missing virtual words is false for the **forward** max-rank scan. It remains an open conjecture for the reverse min-rank scan of feasible stretch tables.

Take the eight actual integer points with distinct x = 0,...,7 and y = (0,1,10,1,9,8,9,11). Every triple is noncollinear. Use H=1, V=0. The forward words at the consecutive points are

    000, 0100, 0011, 100, 011, 101, 110, 111,

with u=(0,1,2,1,2,2,2,3), v=(3,3,2,2,1,1,1,0). At common length K=4 only 0010 and 0101 are missing; both start V. Over the eight same-tail pairs (0w,1w), the occupied pairs, with actual labels zero based, are:

| tail w | actual i,j | u_j-U_ij | v_i-C_ij |
|---|---|---:|---:|
| 000 | 0,3 | 0 | 1 |
| 001 | 0,3 | 0 | 1 |
| 010 | absent,5 | -- | -- |
| 011 | 2,5 | 0 | 0 |
| 100 | 1,6 | 0 | 1 |
| 101 | absent,6 | -- | -- |
| 110 | 4,7 | 0 | 0 |
| 111 | 4,7 | 0 | 0 |

Thus the sum of deficits is 3 > 2 actual missing words; the cap-side conjecture alone fails. This is a genuine multi-gap obstruction: for tail 001 the canonical cap chain passes through missing 0101 (flip position 2 of 0001), and for tail 100 the cap chain passes through the same missing 0101 (flip position 4 of 0100); these are different gaps between the V positions of 0101. The actual endpoint cap ranks prove both deficits really persist, not merely that the canonical chains have holes. This does not refute a globally repaired transport, the reverse code conjecture, the path-dual inequality, or ES.

For comparison, on the very same points with reverse table E=u,F=v (maximal legal D=1), the reverse heads are r=(0,0,0,1,0,1,2,3), s=(3,2,2,1,1,0,0,0). Choose initial H-before-V heads. The words change to 000,0010,0011,100,011,101,110,111. The cap total is now 2, exactly the number of holes. Thus arbitrary physical event-grid path conditions alone are insufficient for the reverse side conjecture: the reverse min-update structure is an additional property that matters.

## Theorem: use all allowed head permutations in genuine reverse chains

Let W_i be the chosen reverse-scan words of any genuine general-position stock with E_i>=u_i,F_i>=v_i, each length l_i=E_i+F_i. As usual the reverse scan decreases X_i,Y_j at edge i<j; its final values r_i,s_i are nonnegative. A reverse head consists of any permutation of r_i H and s_i V. Fix one such permutation per label. Let K>=max l_i, with nonempty chosen words, and define S_i to comprise **all** virtual length-K words extending any allowed head permutation followed by the label's fixed actual reverse event suffix. All S_i are disjoint: every allowed path includes the identical true event-state vertices after its head, so the true mutual incomparable pre-event states exclude a shared virtual extension. Write S*=union S_i and S for the union of fixed chosen prefix cylinders (S subset S*). A truly missing word is outside S*.

For each chosen occupied natural pair A=Vw,B=Hw with actual labels i<j, let d_U=E_j-U_ij,d_C=F_i-C_ij. Let t_U,t_C count truly missing words in the canonical cup and cap virtual chains, respectively (all intermediates, even irrelevant ones can be counted safely). Then

    d_U <= r_i+t_U,    d_C <= s_j+t_C.                  (1)

Moreover the synthetic charges r_i at all paired V endpoints can be assigned injectively to distinct words in S* minus S starting H, and s_j symmetrically to distinct such words starting V. Hence writing B* for the shortest missing prefix cylinders of the complete allowed family S* and c(b) for the number of positions after the first in b which differ from its first bit,

    sum_pairs d_U <= |(S* minus S) intersect H...| + sum_{b in B*, first H} c(b) 2^(K-|b|),
    sum_pairs d_C <= |(S* minus S) intersect V...| + sum_{b in B*, first V} c(b) 2^(K-|b|).   (2)

This is a strictly stronger method than treating every nonchosen head variant as an unavailable label, though not the full one-unit-per-hole conjecture. In particular when every true shortest missing prefix has c(b)<=1, the desired one-unit per side bound is certified for **all fixed head choices**. This includes S*=the full cube without requiring the chosen code itself to be complete.

### Proof

The canonical cup sequence for A=Vw and B=Hw starts A, then consists of B with one H at position p>=2 replaced by V, in increasing order of the H positions p of B, then B. Every step interval is strictly increasing; we may skip truly unavailable intermediates because the net differing interval is the union of skipped step intervals. For an intermediate z_p in S_k, use its actual label k, even if z_p is not in its chosen cylinder. The actual event states and their step indices are invariant under all permutations of a head of the same length. Consequently for two consecutive distinct labels, their true event indices lie in the difference interval of the chosen virtual words, and consecutive strictly increasing intervals give a genuine strict physical cup. Dominance gives nondecreasing x order. Repetitions can only be contiguous.

We must count all possible collapsed steps. A relevant intermediate has p<=l_j, so z_p cannot be in S_j: if p is in j's head, changing exactly one H to V changes the head's required count, while if p is after the head and no later than l_j it changes the fixed actual suffix. After reaching p>l_j, the words extend B's actual endpoint and are irrelevant. There are exactly E_j relevant cup steps, by the same virtual-path argument as the earlier complete-code theorem.

Suppose two distinct intermediate words z_p,z_q with relevant p<q lie in the same S_k. They differ by exchanging H/V at p,q, so if q is after k's head but at most l_k, they cannot both share the same fixed suffix; if p is after k's head but at most l_k the same applies. The alternative where both differences are past l_k is also impossible for a relevant intermediate: then z_p and z_q share the same *full allowed prefix* of k with B, since their only deviations from B are at p,q, and B would also be in S_k. Since B belongs to j, this would mean k=j, which was excluded. The case p in head, q past l_k is impossible because one changes head count relative to the other. Thus both p,q must lie within k's head. In that case A has the same fixed actual suffix and extension as z_p,z_q and the same head count: A is obtained by swapping first H with V at p. (A's first symbol is V, while all z_p begin H.) Hence A in S_k, and k=i by disjointness. Similarly one intermediate z_p can lie in S_i only for p in i's head: if p is within actual fixed suffix changing it is invalid; if p>l_i then the first head bit changes its count or the fixed event prefix, not allowed. Since A starts V, all its head H positions are at p>=2. These r_i positions correspond to relevant intermediates, because if p>l_j then that variant also has B_j as a prefix, contradicting S_i and S_j disjoint. Exactly these r_i intermediates share the source actual label and are consecutive at the start of the canonical sequence (all H head positions before all actual suffix positions). No other duplicate losses are possible. This proves d_U<=r_i+t_U. Reverse the order and exchange H,V for the cap bound; the s_j synthetic V positions are the identical phenomenon at the final target.

For each chosen A extending i whose first symbol is V, and each H in its head, swap positions 1,p. This produces an H-starting virtual word in S_i but not the chosen cylinder of i. Any other chosen cylinder belongs to another S_k and is disjoint. Distinct chosen A extensions and positions produce distinct swapped words for each i, since their variable extension tails differ only beyond l_i and each changed head position is identifiable from the fixed chosen head. Across actual labels sets S_i are disjoint. Thus all synthetic r_i charges across paired endpoints inject into these extra allowed H words. The cap uses the analogous swaps from chosen B targets.

A truly missing z_p begins H, and flipping its V at p to H recovers an occupied B. If z_p extends the unique shortest truly missing prefix b, then p<=|b|, since otherwise B would remain truly unavailable. Its multiplicity as a cup intermediate is therefore at most c(b), just as in the previous shortest-prefix theorem but now using the enlarged disjoint head family. There are exactly 2^(K-|b|) virtual words in its cylinder. Sum these bounds with the synthetic injections; this proves (2).

### Consequence for feasible D tables

Let mu=|S|/2^K, mu*=|S*|/2^K. For the original stretch condition F_i+E_j>=D+H_ij-1, the dual pair deficit is at least D-1. At least (2mu-1)_+ of natural pairs are doubly occupied as a fraction of all 2^(K-1) pairs. Thus for D>=2,

    (D-1)(2mu-1)_+ <= 2[(mu*-mu)+sum_{b in B*} c(b)2^(-|b|)].

When all true minimal holes have c(b)<=1, the right side is <=2(1-mu). In particular D=2 then gives mu<=3/4 and sum_i 2^(-t_i)<=3. This condition is stronger than the prior chosen-head entropy condition because missing head variants are now chargeable only once, whether or not their ordinary shortest-hole prefix has many opposite symbols. It is still not a general proof.

## Scope

All virtual words represent actual labels or absence; no synthetic head steps are used as geometric edge events. The expanded family is not a new stock, and the true-hole congestion can still exceed one. The forward counterexample shows a naïve extension to every family of physical rank paths is false. The reverse all-head theorem is a partial exact improvement and does not settle the conjectured stronger reverse side inequality or general ES.
