# C7: exact five-letter maximum on consecutive geometric ticks

Let \(R>1\) and define \(L_5(R)\) to be the largest \(L\) for which **some** word \(w_0,\ldots,w_{L-1}\) on at most five letters, with \(w_s\ne w_{s+1}\), is strictly realized by scores of degree at most three at the **consecutive** ticks \(1,R,\ldots,R^{L-1}\). Scores and the word are allowed to depend on \(R\); no restrictions are imposed in between the sampled times. Then
\[
              L_5(R)=\begin{cases}
                 17&1<R<\theta,\\
                 16&R\ge\theta,
              \end{cases}\qquad
              2.298803837469<\theta<2.298803837470.
\]
Here \(\theta\) is the isolated algebraic number from the complete one-sample phase classification of \(01020303214142434\). This corollary **ranges over all five-letter words**, but only for this consecutive-tick, changing-winner definition. If one discards arbitrary ticks or compresses arbitrarily long equal-winner runs from a trace, the retained tick indices need not be consecutive, so this is not an upper bound for that different model. It is also not an upper bound for unconstrained clock choices or the unrestricted original C7 problem.

## Two inputs and the lower side

The earlier sharp arbitrary-clock cubic theorem gives, for each \(n\ge2\), a fixed \(n\)-letter whole-axis word of length \(4n-4\) realizable at every strictly increasing switch schedule. Between successive observations place one switch, so there is a strict one-sample lower bound \(4n-4\) at every given increasing observation schedule. In particular \(L_5(R)\ge16\) for all \(R>1\).

The separate complete phase certificate supplies strict joint scores for the 17-letter-position word \(01020303214142434\) exactly for \(1<R<\theta\), and a nonnegative dependence of required strict comparisons excluding that same word also at the endpoint and for every larger ratio. These two earlier proofs include full reproducible square matrices, six parametric primal banks, and exact signed dual checks. They are not re-inferred from the finite word inventory.

## Independent finite combinatorial upper certificate

Any strictly sampled cubic score word is a 2-sparse order-three Davenport–Schinzel word: a subsequence \(a b a b a\) would force four distinct zeros of the nonzero cubic \(p_a-p_b\), one in each disjoint interval between successive selected observations. Normalize letters by their first-appearance order; this does not limit possible sample traces. The complete enumeration gives:

| effective letters | all canonical words | maximum length | number attaining the maximum |
|---:|---:|---:|---:|
| 1 | 1 | 1 | 1 |
| 2 | 3 | 4 | 1 |
| 3 | 27 | 8 | 1 |
| 4 | 525 | 12 | 5 |
| 5 | 17,421 | 17 | 1 |

The unique five-letter normalized maximum is precisely \(01020303214142434\). Consequently a feasible 17-position word at any given \(R\) must be that word up to relabeling, and no 18-position word can occur. The preceding one-word classification and the universal 16-position lower bound prove the two-case formula.

The first enumeration appends existing letters or the next new label and forbids immediate repeats; it maintains the run count and last symbol in each *unordered* two-letter projection and rejects a fifth run. Every legal normalized word has a unique parent (delete its last character); every rejected extension already contains a forbidden subsequence. Termination also follows directly since each adjacent change contributes a change in some two-letter projection and there can be at most \(3\binom n2\) such changes in total. A separate breadth-first dynamic program stores only the last letter, current alphabet size, and for every *ordered* pair \(a,b\) the longest greedily matched prefix of \(ababa\) in the word prefix. It rejects completion of any such automaton and merges identical states with exact multiplicity. For five labels the first search visits 17,978 prefixes including smaller alphabets; the second processes 3,940 aggregated automaton states. Their counts agree separately at every length. Run `node check.mjs` to reproduce the two enumerations, full histograms and maximal canonical words.

## An exact unrestricted-schedule implication at these small alphabet sizes

Let \(L^{\rm all\text{-}sample}_n\) be the maximum length of a **fixed** no-adjacent-repeat word on at most \(n\) letters feasible for **every** choice of strictly increasing one-observation-per-position times (scores may depend on the times). For \(2\le n\le5\), \(L^{\rm all\text{-}sample}_n=4n-4\). The lower bound is the arbitrary-clock construction. For \(n=2,3,4\) the inventory already bounds the length by \(4n-4\); for \(n=5\) the maximum over all words at, for example, the single particular schedule \(R=3\) is 16. With one letter the trivial value is one. No claim about exact single-observation capacity for larger alphabets follows from this finite computation.
