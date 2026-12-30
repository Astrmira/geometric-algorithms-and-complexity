# C7: common-anchor insertion in any four permutation-block DS3 word

## Theorem

Let a DS(3) word be partitioned into four consecutive blocks, each a partial permutation of its alphabet. Empty blocks are allowed. There is at most one label appearing in all four. If no such label exists, one can insert one fresh label \(A\) once in each of the four blocks, preserving DS(3) and keeping every block repetition-free.

This is purely a word theorem. In particular it does not by itself prove arbitrary four-block cubic realizability. It makes every such stock an anchored four-block problem. Under the physical narrow-band Lagrange construction, the new label can be represented by the zero preliminary cubic, separating positive from negative actual local slopes. The remaining ratio inequalities still need to be satisfied.

## 1. Relative sign rules

Number blocks \(0,1,2,3\). For any old label \(B\), at a block containing it use a sign \(+\) if \(B\) is put before the new anchor \(A\), and \(-\) if after \(A\). At a block not containing \(B\), only the anchor remains in its pair projection. Deleting equal adjacent letters, the projection must have at most four runs.

The complete relative-sign table for a two-appearance label follows by the four choices of the pair orders in its two shared blocks:

| Active pair | Allowed signs in increasing block order |
|---|---|
| 01 | \(+-, -+, ++\) |
| 02 | \(+-, ++\) |
| 03 | \(--,+-,++\) |
| 12 | \(-+\) |
| 13 | \(--,+-\) |
| 23 | \(--,+-,-+\) |

For a three-appearance label of missing type \(l=0,1,2,3\), the unique allowed signs in its three active blocks are respectively \(-,+,-\), \(+,-,+\), \(-,+,-\), \(+,-,+\). A singleton admits either sign. (For a label present four times, no sign pattern is possible: with the new \(A\) the compressed pair projection has length at least five.) These tables can be checked just by concatenating AB or BA in the indicated active blocks and A in the others.

Call a sign forced if every allowed pattern for that label has it. The forced signs by block are as follows; \(T_l\) means three-appearance type missing block \(l\), and \(D_{jk}\) means only active in blocks \(j,k\).

| Block | Forced positive labels | Forced negative labels |
|---|---|---|
| 0 | \(T_1,T_3,D_{02}\) | \(T_2\) |
| 1 | \(T_2\) | \(T_0,T_3,D_{12}\) |
| 2 | \(T_0,T_3,D_{12}\) | \(T_1\) |
| 3 | \(T_1\) | \(T_0,T_2,D_{13}\) |

In every block any forced positive label precedes any forced negative label. For block 0, suppose a forced negative \(C\) of type \(T_2\) precedes a forced positive \(B\). If \(B\) has type \(D_{02}\), their pair projection already has \(CBCBC\) (one C in block1, B in block2, C in block3). If \(B\) has type \(T_1\), the same alternating subsequence remains regardless of the order in their last common block. If \(B\) has type \(T_3\), the pair projection of blocks 0,1,2,3 contains \(CBCBC\) regardless of the order in block1. All violate DS(3). For block 1, the forced positive is \(B\) of type \(T_2\). If an earlier forced negative \(C\) is \(D_{12}\), the projection contains \(BCBCB\): B in block0, CB in block1, C in block2, B in block3. If \(C\) is \(T_0\), the same alternation survives whichever order occurs in block3; if \(C\) is \(T_3\), it survives whichever order occurs in block0. This handles every block 1 inversion. Blocks 2 and 3 follow by reversing the entire word and complementing the signs: under reversal the time block order reverses and before/after order reverses, exactly exchanging the corresponding forced sign tables.

## 2. Choose four cuts

Insert \(A\) at the latest cut consistent with all forced signs in blocks 0 and 1: just before the first forced negative (or at the end if none). Insert \(A\) at the earliest cut consistent with forced signs in blocks 2 and 3: just after the last forced positive (or at the start if none). The preceding no-inversion result makes each cut well-defined.

For singleton and three-appearance labels the chosen signs automatically obey the table. For two-appearance labels \(D_{02},D_{12},D_{13}\) the forced signs alone ensure their allowed combinations. There are just three possible forbidden patterns remaining.

* \(D_{01}\) cannot receive --. If such a label \(B\) receives negative in block 0, it is after an earlier forced negative \(C\) of type \(T_2\). In block 1 it must precede \(C\), for otherwise their old pair projection is \(CBCBC\) (C is also present in block 3). But \(C\) is forced positive in block 1, so \(B\) necessarily positive there.
* \(D_{23}\) cannot receive ++. This is the reversal and sign complement of the preceding argument. Explicitly, if \(B\) is positive in block 3, it precedes a later forced positive \(C\) of type \(T_1\). In block 2 it must follow \(C\), since C also occurs in block 0 and the opposite order would give \(CBCBC\). Here C is forced negative, so B receives negative at block 2.
* \(D_{03}\) cannot receive -+. If \(B\) is negative at block 0, it follows an earlier forced negative \(C\) of type \(T_2\). Since C occurs also in block 1, B cannot precede C in block 3 (that would give \(CBCBC\)). Thus B follows C there. C is forced negative at block 3, so B cannot receive positive.

Every old label-anchored projection now obeys DS(3), and no old-old projection changes. This proves the theorem for all alphabet sizes. There cannot already have been two all-four labels: four blocks each containing both have at least five alternating runs, regardless of the orders.

## 3. Exact control

The companion independent check.py derives the relative sign options by explicitly concatenating/compressing each possible active-mask pair projection with a full anchor. It checks all 450 ordered two-label occupancy/order cases (366 valid cases, 448 common-block comparisons), verifying the forced sign noninversion without any reliance on the above inspection. It then enumerates all canonical four-block partial-permutation stocks up to three labels, adds 50,000 independent random attempts through 16 labels, and executes the four-cut construction exactly for every valid stock. It verifies all signs from the independent mask table and checks the complete resulting DS condition. The stored hash includes every input/output word pair.

The numerical narrow-band cubic LP is separate and exploratory: 19,579 valid random DS3 stocks up to 12 labels had no failure in the fixed-center Lagrange derivative-order feasibility test, but a general analytic magnitude argument is not asserted here. The present theorem only establishes insertion of the common anchor and compatibility of all relative signs.
