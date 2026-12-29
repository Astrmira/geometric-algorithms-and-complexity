# C7: excluding 134 runs at 26 letters by delayed-quota cut search

New finite upper bound: the abstract order-three maximum \(\lambda_3(26)\le133\), and hence the strict whole-axis cubic maximum \(M(26)\le133\). This extends the exclusion portion of v5 04-counts.tex beyond n=25. It does not assert a 133-run geometric lower witness.

## Why only a two-excess search is necessary

The established v5 table has \(\lambda_3(25)=127\). The deletion bound
\[
 (n-1)L\le n\lambda_3(n-1)+2n-2
\]
gives \(\lambda_3(26)\le\lfloor26\cdot127/25\rfloor+2=134\). If a 134-run word exists, deletion of any letter must lose at least 7 runs. For a letter x of multiplicity m_x the deletion loss is m_x plus its number of occurrences bracketed by the same neighboring letter. No intermediate occurrence (other than its first/last) can be so bracketed in an order-three word, since otherwise that neighboring letter and x would alternate five times. A global endpoint cannot be bracketed either.

Write e_x for the number (0,1,2) of global endpoints occupied by x. Thus m_x≥5+e_x. Define u_x=m_x−5−e_x≥0. The total excess is \(\sum_x u_x=134-5\cdot26-2=2\). Of the first/last occurrences that are internal positions, at most u_x may fail the equal-neighbor bracket condition. This is because there are 2−e_x eligible occurrences and at least 7−m_x=2−e_x−u_x actual bracket centers. In particular no singleton occurs.

As in v5 Lemma 'What survives a cut', at a prefix cut let r be the number of shared (started and unfinished) labels, p the number exclusive to the prefix, and u the number exclusive to the future. The total occurrences of the shared labels in prefix/future are at most 2r−1+p and 2r−1+u respectively, for r>0. This is the exact previous cut restriction; we do not introduce an unproved prune.

Also when appending an already started x, if an earlier-named still unfinished y has an occurrence later than x's most recent one, the first y, first x, recent y, proposed x, and future y produce five alternating positions. Such a prefix cannot extend to a full word with the currently declared quotas. This is the earlier-name restriction.

## Delaying decisions without loss

Instead of selecting all multiplicities and the final label before the prefix search, allocate each label's u_x only upon its first appearance, drawing from the remaining total excess budget (two for the target). Take quota 5+[x=initial label]+u_x. If u_x=0 require both internal first/last brackets; for u_x=1 select either first or last as allowed waiver, and for u_x≥2 allow both waivers. A waiver permits a bracket but does not require its absence. Thus every valid assignment and first/last pattern is covered, sometimes more than once.

The final label receives one extra occurrence beyond its currently assigned quota. Delay choosing it until some label uses its last ordinary quota occurrence. At that point search both choices: close it normally, or (if the final label is still undecided) reserve one extra occurrence and increase its quota by one. The latter label can then close only at the global final position; no other label can be the final occurrence. For any full word the true final label decision occurs precisely just after its penultimate appearance, so the corresponding search path is present. In a prefix before this reservation the lower bound on future shared occurrences may be smaller than its true value by one, which cannot cause a false cut rejection. Unused excess can likewise only weaken the future bound until assigned.

Maintain each started label's used/remaining quota, most recent position, and waiver mask. Name new labels in first-appearance order. Reject identical consecutive names, a candidate other than a forced return, and the earlier-name obstruction above. For every marked internal first/last occurrence enforce the next symbol to be the immediately previous symbol; reject if that required label has already used its final declared occurrence. A final reservation is not yet a last occurrence, so it does not trigger a last-occurrence bracket at the reservation position. Apply the shared-occurrence cut inequalities before each step, using quotas already allocated. At full target length require all labels used, all excess allocated, and the designated final label closed there.

Every actual 134-run order-three word, canonically renamed, has a surviving path under these rules. We need only the necessary direction for exclusion; the search reports zero completed paths, not merely zero full words surviving an additional heuristic.

## Exact control

The replay uses integer state and exact logical tests, no floating point. It separately reconstructs the published n=24, L=122 and n=25, L=128 exclusions, with the same deepest prefixes 45 and 53, then extends to n=26, L=134. All numbers visited are counts of delayed-quota search prefixes, not the old fixed-final enumeration's count. At n=26 it visits 10,673,714 nodes, with deepest surviving prefix 64 and zero complete paths. It also compares the delayed procedure with a direct five-alternation definition and deletion-loss computation on small alphabets. The replay may return duplicate paths because a waiver need not be used; deduplication in the small controls removes them. There are no completed paths in any of the large exclusions, so duplication does not affect their conclusions.

The new bound inherits only the independently proven v5 upper value λ3(25)=127 and the earlier elementary cut/deletion restrictions. A matching lower witness at 133 on 26 labels remains distinct from this upper result.
