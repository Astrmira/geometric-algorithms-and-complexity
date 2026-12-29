# C7: the abstract maxima at 26 and 27 are exactly 133 and 139

Combining the upper exclusions in c7-max26-cut and c7-max27-cut with the explicit new DS3 words in words.json gives
\[
 \lambda_3(26)=133,\qquad \lambda_3(27)=139.
\]
These are exact abstract Davenport–Schinzel order-three maxima. They are distinguished from geometric M(26), M(27): the geometric lower witnesses currently realize 132 and 138, respectively, so one extra geometric run remains to be attained in each.

## Constructive search and independent validity

Starting from the v5 canonical 104-run extremal word on 21 letters, use only legal insertions of one new label: increase length by five for n=22 and by six at every subsequent level through 27. The seed is recorded literally in the replay and checked directly. Canonically rename each resulting word and deduplicate. This produces the counts
\[
\begin{array}{c|rrrrrrr}
n&21&22&23&24&25&26&27\\
\text{words in this insertion family}&1&275&76&42&10&4&1.
\end{array}
\]
The four 26-letter words have 133 runs and the one 27-letter word has 139 runs. Every resulting word is checked directly from the five-alternation definition, without relying on the insertion necessary conditions. Consequently any of the four and the sole final word are sufficient explicit lower certificates. We do not claim this insertion family is the exhaustive catalog of extremal words on those alphabets.

For clarity the finite insertion mechanism is as follows. Number slots in an old word of length L by 0 through 2L inclusive. Even slot 2i inserts z between runs i−1 and i (possibly at a global endpoint); odd slot 2i+1 splits the old run i into its old letter, z, its old letter. Choose m strictly increasing slots; length gain is m plus the number of odd slots. For any old letter x, let g_x count internal gaps between consecutive z's whose alphabet contains x, and \(\ell_x,r_x\) indicate presence in the left/right exterior. The two-letter projection on x,z has \(1+2g_x+\ell_x+r_x\) runs. Therefore internal gaps must use pairwise disjoint old alphabets; no label present in an internal gap can occur in both exteriors. These constraints are sufficient as old-old projections are unchanged. A split at an internal z occurrence would put the old label in both adjacent internal gaps and is prohibited; only the first and last z occurrence may split.

The search explicitly chooses m in {gain−2,gain−1,gain}, uses even-only internal slots, and maintains the union of old alphabets of internal gaps. When adding a gap, reject intersection with the preceding gap union. There is another safe prune: if a label in this new gap also occurs in the left exterior, and still occurs somewhere to the right of this gap, any completion is invalid. That remaining occurrence would either appear in another internal gap (violating disjointness) or in the right exterior (violating the exterior condition). This speeds the enumeration and does not remove a legal full insertion. Finally check the actual exterior condition and length gain. Every accepted resulting word is independently checked for sparse adjacency, exact length, all active labels, and all pairwise projected run counts.

The explicit lower certificates plus independently verified upper exclusions prove the two equalities whether or not any extremal word is missing from this family.

## A further near-extremal restriction

The same unguarded delayed-quota search also excludes the subclass of 25-label length127, 26-label length133 and 27-label length139 words in which every single-label deletion loses at least 7. These targets have base quota 5 plus global endpoints, excess respectively 0,1,2. Exact visits are 77,110; 2,544,330; 42,213,821, deepest prefixes 53,64,70 and zero complete paths. For each target the prior abstract maximum implies every deletion loses at least 6. Hence any actual extremizer at 25,26,27 has a deletion of exactly 6 to the preceding abstract extremal length. At n=23 and 24 the deletion averaging bound already implies such a deletion, since the average is below 7 and the minimum is 6. This explains why the +6 insertion mechanism is structurally natural; it is not by itself a proof that every 22-label extremizer descends from a 21-label maximum (the latter requires some loss-5 deletion, which remains unproved in general).

This package does not claim geometric realizability of the abstract extremal words without separate strict cubic certificates.
