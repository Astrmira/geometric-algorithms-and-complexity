# Complete whole-axis cubic word classification through twelve runs

**Theorem.** Among no-equal-neighbor order-three words of at most twelve runs, subject to the necessary condition that equal tails exclude ABAB, there is exactly one nonrealizable canonical word under whole-axis degree-at-most-three polynomial envelopes:
\[
 W=\mathrm{ABCDBDAEACED}.
\]
Its impossibility for every schedule was proved analytically in c7-shortest-language-obstruction. Every other such word has a realization at its **unit-spaced switch times** with strict unique winners on open runs, simple switches, and strict comparison against nonincident labels at each switch. This holds for any alphabet size. It gives a complete finite language classification (and one common schedule) through twelve runs. It does not prove universality in time of every positive twelve-run word.

For at most eleven runs, the universal deletion theorem in c7-shortest-timing-obstruction applies; for any word on at most four labels, the complete universal theorem in c7-four-universal applies. Words with equal tails are handled by the direct recursive quadratic construction (same companion note). We only consider distinct tails and length exactly twelve with at least five labels.

## 1. Exactly five active labels

A word with a singleton or a tail label appearing at most twice is universal by the generalized deletion/repair theorem: after deletion the remaining four-label word is admissible, and if equal tails have an alternating pair, insert the earliest non-tail label in the erased tail interval to make distinct tails. Restore the deleted label by the polynomial insertion formula. This reduces the task to words where the two tails each appear exactly three times and the other three labels exactly twice (otherwise the length would exceed twelve).

An independent canonical depth-first enumeration gives 16823 distinct-tail DS3 words on exactly five active labels. The count by lengths 5,...,17 is
1, 9, 56, 258, 871, 2120, 3652, 4321, 3373, 1645, 458, 58, 1.
In particular there are 4321 length-twelve words, and 4053 have the just-mentioned deletion criterion. The remaining 268 include W. For **all 267 others** the attached certificates are positive, exact whole-axis cubic realizations at the eleven equally spaced switches
\[
 t_i=-1+(i-1)/5,\qquad i=1,\ldots,11
\]
(equivalently switch times 1,...,11 after an affine transformation). Every certificate lists the sixteen integer coefficients of B,C,D,E in increasing power order, relative to A=0, after a common positive scale and clearing denominators. The three JSON shards contain disjoint keys, and their union is exactly the family of 268 residual words excluding W.

The verification is dependency-free exact arithmetic. It re-enumerates the words, checks all certificates' keys against the residual family, verifies the eleven switch equalities, strictly positive derivative of the entering-minus-exiting score and strict gap to each nonincident label at every switch. For each of the twelve open intervals, including both infinite tails, it compares the proposed winner to all four competitors at one interior point, then uses exact Sturm sign variations on the open interval to exclude every interior root. This proves strict maximum throughout the interval; no sampling assumption, numerical root classification, or sufficient Bernstein restriction is used in accepting the final bank. All 267 banks pass. In addition the eleven switch equations have rank 11 over the rationals in every bank's word at the unit schedule.

Consequently each certificate's feasibility persists on a nonempty open neighborhood of its equally spaced schedule. Select 11 independent pivot columns of the normalized switch-equation matrix; hold all other coefficients fixed and solve for the pivot coefficients continuously as the times move. The strict comparisons at switches and nonzero derivative signs survive. On compact portions of the runs away from switches, strict winner inequalities survive by uniform continuity; on infinite tails the strict sign of the leading nonzero coefficient against the owner must survive as well. In these certificates that last property holds without any equality constraint: all comparisons of either tail owner with any other label have nonzero cubic coefficient with the correct sign, and the replay checks this explicitly. This open-neighborhood fact is useful below for a repaired hidden tail switch.

## 2. Six or more active labels

The same deletion/repair arguments prove unit-time feasibility without another finite enumeration.

If n>=7 at length twelve, at least two labels are singletons (with only one singleton the length would be at least 2n-1>=13). If an internal singleton exists, remove it and use the <=11-run universal theorem before restoring it. If all singletons are tails, both tails are singletons. Removing one of them leaves distinct tails (the surviving tail occurs only once), so there is no need for repair; again the reduced length is eleven and the universal theorem applies.

Now let n=6. If there is an internal singleton, remove it (new length <=11). If there are two tail singletons, remove one (distinct surviving tails, no repair). If no singleton exists, all six labels occur twice; remove either tail label, shrinking length by at least two, and repair by adding at most one hidden tail run. New length <=11. The only other case is exactly one singleton, on a tail. The occurrence inventory is then one singleton, one threefold, and four doubletons. If the other tail is a doubleton, remove that tail letter, again shrinking by at least two with repair adding at most one. In all these cases the <=11-run universal theorem applies to every desired hidden schedule, including the original equally spaced boundaries, and restoration preserves its exact times.

It remains only the case where one tail X is a singleton and the other tail H appears three times. Without loss reverse time so X is first. Remove X. If the new word has distinct tails or has equal tails but no ABAB, its length is eleven and it is universally realizable. Otherwise its initial and final label is H, and it contains an alternating pair among other labels. Repair by prepending the earliest-occurring non-H label Z inside the erased X tail interval. The repaired word has five labels, length twelve, begins Z,H and ends H, so is not W up to canonical renaming: W's second label is different from its last. Its two tails each occur three times and each non-tail twice, so it is one of the 267 residual words with exact unit-schedule certificates. At the original unit-spaced schedule, set its first switch time just slightly before the original first switch, keeping all eleven minus that first time unchanged. By the full-rank and strict-tail openness verified above the repaired word is realizable at such a perturbed schedule. Its first (hidden) Z-to-H switch is now strictly inside the original erased X tail interval. Insert X by the general cubic tail formula at the original first switch. This recovers the original word at every one of its unit-spaced switch coordinates. Reversing time covers the other singleton tail orientation.

Thus no additional forbidden word exists within twelve runs even at larger alphabet sizes. The universal theorem through eleven runs, the exact twelve-run impossibility of W, the 267 exact banks, and the elementary reduction exhaust the stated finite language.

## 3. Scope and independent evidence

This is an existence and common-equal-spacing classification, not a statement that every positive twelve-run word is time-universal. The companion result shows W impossible on all schedules (not schedule-dependent). The monograph's thirteen-run word with both feasible and infeasible open timing regions is still a distinct question. In view of this finite language classification, any genuine schedule-dependence at length twelve would have to arise in one of the positive words on a non-unit schedule.

The integer certificate shards are authoritative. The checker accepts only exact rational signs, equality/rank identities, and exact Sturm root exclusion; it does not use optimization. Derivative and strict tail checks also certify the open feasible neighborhoods required in Section 2. The analytic four-letter and short-word insertion arguments provide the reductions independently of the finite checker. All computations are small and reproducible on any Python 3 installation.
