# C7: endpoint-flank and multi-label deletion cut constraints

These are exact combinatorial lemmas for DS3 words, supporting stricter near-extremal quota searches. They do not assert the exclusion of the hypothetical 31/163 word, which remains open in this packet.

## 1. General joint-deletion ledger

Let W be an adjacency-distinct word, S a nonempty subset of labels, d_S the length loss upon deleting all S labels and compressing adjacent equal entries, and d_x=d_{ {x} }. Let I_S count internal equal-neighbor flanks y x y in the original W with both x,y∈S. Let E_S count maximal contiguous blocks of S-letters of length at least two that have two immediately outside neighbors equal to the same surviving label (outside S). Then exactly

    d_S = Σ_{x∈S} d_x − I_S + E_S.                  (1)

Each single deletion loses its own occurrences plus one merge for each equal-neighbor flank centered on that label. A centered flank whose neighbors are deleted also is internal (counted by I_S) and disappears under joint deletion. A centered flank whose neighbors survive is a length-one maximal deleted block, and its single merge persists. Every maximal deleted block of length at least two contributes its new merge precisely when bracketed by equal surviving labels (E_S). Compression counts one per bridge between consecutive equal surviving entries, even if several consecutive bridges share a surviving entry. These exhaust all losses.

A hypothetical word on 31 labels of length 163 has d_x≥7, because lambda_3(30)=156, and d_S≥19 for every three-label S because lambda_3(28)=144. If the quota encoding gives each zero-surplus label exactly d_x=7 as in the previous 30/157 search, each three-element subset S of such labels necessarily satisfies I_S−E_S≤2. This is stronger than just treating a consecutive two-label alternating block with equal exterior neighbors.

## 2. Prefix lower bound for the ledger's deficit

At a cut W=P Q, let I_P count the internal flanks of S already complete in P. Let E_P count the E_S blocks already completely bracketed inside P. Let O be 1 only if P ends in a nonempty block of S-letters whose preceding outside label exists and appears again in Q, and 0 otherwise. Let A be the S-labels occurring in Q. For each pair a,b∈A, let t_P(a,b) be the number of changes in the compressed two-label projection of P (zero if it sees fewer than two runs). DS3 implies there are at most three changes total in W. Put

    R_P = Σ_{ {a,b}⊆A } (3−t_P(a,b)).

Then necessarily

    E_S ≤ E_P+O+R_P,
    I_S−E_S ≥ I_P−E_P−O−R_P.                       (2)

Proof. A future compensated S-block is either the one already open at the cut (at most O, by the equal exterior neighbor requirement), or entirely inside Q. In the latter case it has length at least two, hence contains at least one adjacent pair of distinct labels a,b∈S in Q. Such an adjacency necessarily creates a new change of the a,b projection, consuming one of its remaining at most 3−t_P changes. Choose any such internal adjacency in each block. Distinct blocks choose distinct adjacencies and hence distinct projection-change events. This gives (2); I_S≥I_P is immediate.

For the 31/163 search, any zero-surplus three-label set with I_P−E_P−O−R_P>2 can therefore be pruned. On a genuine tracked quota branch the actual future-active known labels, including the global final label, are exactly the labels with positive tracked quota, except that the final label's tracked quantity may be one smaller before reservation (which does not turn it inactive). Thus the active test in R_P and O is safe with the earlier reservation scheme. If an S label has not been introduced yet, include it in the upper-bound future set. The particularly cheap practical guard need only track S with I_P≥3. Whenever a completed internal flank raises some triple's I_P from 2 to 3, begin tracking that triple until that append is undone. A DS3 pair by itself has at most two internal flanks, so every such relevant triple has appeared by then. This is a necessary-state prune, not a heuristic.

## 3. Mandatory death flank has a strictly later-introduced parent

Let x occur at least twice and have its last occurrence flanked by the same other label y (so there is a block y x y ending at this last x). Then the first occurrence of y must be strictly after the penultimate occurrence of x.

If y had an occurrence before the penultimate x, concatenate that y, the penultimate x, the immediately preceding y at the final flank, final x, and the immediately following y. This is a prohibited five-alternation. Therefore, for a label x obligated to have a death flank, if its penultimate occurrence is still in the future at the current cut, its eventual death parent is a not-yet-introduced label. If the penultimate occurrence is the latest current x (one future x remains), its eventual death parent must have first appeared after that latest x.

Each death flank uses one distinct adjacency gap between two consecutive occurrences of its parent y. A parent y with f_y future occurrences can have at most max(0,f_y−1) such future gaps, plus one if it is exactly the preceding label at the current cut and still has a future occurrence. No gap serves two distinct death flanks (both would require its content to be exactly one distinct label).

Consequently these future death obligations satisfy a nested-threshold capacitated Hall inequality: assign x's death obligation to a parent with first-position strictly after the stated threshold (current latest x, or the cut if x's penultimate is future). For any threshold, the number of obligations with at least that threshold cannot exceed the sum of available parent capacities of labels introduced later. Unknown first positions of unintroduced labels may safely be overestimated by treating all their gap capacities as available to every obligation. In the native quota encoding with base b, u unintroduced labels and unallocated surplus e, their total future-gap capacity is at most (b−1)u+e plus one possible global final endpoint extra. If the final label is unreserved, credit one extra parent gap globally and exempt at most one mandatory death demand (the eventual final label). Once the final label is reserved, exempt it precisely and use actual remaining quotas. Thus for an already used active x with ≥2 tracked remaining occurrences and no late waiver, x needs a fresh parent unless it is the global final label. If u=0 this immediately rules out all but at most one such demand.

There is also a simple global prune: if u>0, all remaining surplus is zero, and the global final label is already reserved among introduced labels, the last new label must have its mandatory death flank but cannot have a later-introduced parent. This is impossible. These conditions account for the extra unreserved final endpoint, which must not be forgotten in the total capacity upper.

The death-Hall conditions are necessary only. Parent gaps may have extra constraints, including the precise active DS2 endpoint order and compatibility of mandatory singleton leaf children; no sufficiency is claimed.

## 4. Exact controls

The standalone direct checker enumerates every canonical DS3 word on n≤4 labels and tests every nonempty deletion subset at every possible cut. It verifies the exact global ledger, its prefix lower bound, the mandatory death-parent order, unique parent gap capacities, and all nested death Hall threshold inequalities. It separately checks the long real 30/156 bank, real 31/161 bank, and abstract 31/162 word with 400 deterministic deletion subsets per bank and all cuts. In total: 559 words, 9,274 subset ledgers, 270,170 subset cuts, 667 mandatory death flanks, 5,748 death cut banks, 619,013 exact assertions.

An auxiliary development quota comparison on n=8, base=3, surplus=2 using the surrogate triple-deficit bound I−E≤2 produced 573 terminal branches before the dynamic triple bound; full postfilter gave 388, exactly the 388 retained branches in the same order under the dynamic guard. This tests state update and pruning, not an extremal theorem at n=8. At n=31 early bounded-prefix trials confirm triggers but do not establish a complete exclusion of 163; no such claim is made.

Run `node check.mjs data.json`. All proof inequalities concern actual or abstract DS3 words, not any presumed cubic realizability.
