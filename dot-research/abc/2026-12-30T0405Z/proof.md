# C7: the 27-label geometric witness has a unique maximal one-label DS3 insertion

The already certified 27-label, 138-run whole-axis cubic word in c7-max27-cut/witness138.json is

```
ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ[Z[KJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY
```

This finite result concerns abstract sparse order-three insertions of one new symbol into **that fixed word**, not arbitrary modifications of its order or all 27-label extremizers. The maximum gain is exactly six, and the unique maximal insertion is the existing 144-run abstract word. No geometric realizability of its resulting 28-label word is asserted.

## A complete insertion criterion

Let W have length L, with positions i=0,...,L−1. Every sparse DS3 word that reduces to W upon deleting the new label X and suppressing repeated equal neighbors is represented uniquely by a set of slots s=0,...,2L:

- even slot 2i is insertion of X just before old position i (also the two tails, i=0 and i=L), gaining one run;
- odd slot 2i+1 splits old occurrence i into its original label, X, the original label again, gaining two runs.

There cannot be two X's in an identical gap because the word is sparse. If an old same-label occurrence were split into more than two copies by multiple X's, the literal alternating block would contain at least A X A X A, violating order three. Conversely any slot subset produces a sparse word, with gain equal to number of even slots plus twice number of odd slots, and deleting X recovers W. Odd slots adjacent to even slots retain at least one old occurrence between the X's. The representation is unique because the old occurrences correspond to the maximal equal-symbol groups remaining upon deletion.

For a nonempty slot sequence \(s_1<\cdots<s_r\), let P be the set of labels in the old prefix up to but not after the first inserted X, S the corresponding old suffix after the last inserted X, and \(G_j\) the sets of labels of old occurrences lying between successive inserted X's. Thus with half-open old interval index ranges, prefix is [0,floor((s_1+1)/2)), suffix [floor(s_r/2),L), and gap j is [floor(s_j/2),floor((s_{j+1}+1)/2)). Odd slots intentionally include their split label in both its left and right adjoining intervals.

For any original label a, the contracted two-letter projection to X,a has length exactly
\[
1+\mathbf1_{a\in P}+\mathbf1_{a\in S}+2\sum_{j=1}^{r-1}\mathbf1_{a\in G_j}.
\]
Indeed all X's contract to one run unless separated by an a occurrence, each such internal separation adding an a and a new X run; each exterior nonempty a segment adds one run. All projections on pairs of original labels remain those of W. Hence the resulting word is DS3 iff:

1. The internal gap label sets \(G_j\) are pairwise disjoint.
2. Their union is disjoint from \(P\cap S\).

These conditions are finite purely combinatorial and independent of geometric timing.

## Exact exhaustive search and independent oracle

Precompute the bitmask of every old interval. For each first slot, perform a DFS adding later slots. Maintain the union of the internal gap masks and immediately reject if the next gap intersects it. At each prefix that can be the complete slot sequence, additionally test the prefix/suffix intersection condition. We search **all feasible extension depths**, without assuming a target gain cap or the prior abstract upper bound. Collect every valid sequence of gain at least six. This is exhaustive by the criterion.

An independently implemented oracle instead keeps the actual contracted projection run length of every original label versus X after the last inserted X. Append the literal intervening old substring then a new X: for each label appearing in that segment add two to its length, rejecting if any exceeds four. On a possible final suffix add one for each occurring label. Initialization uses the literal old prefix followed by X. This computes the same necessary and sufficient conditions by direct projected-word updates, not by the gap-mask intersection test.

Both exhaustive methods visit 662619 surviving partial slot sequences, each reports exactly one complete slot sequence with gain at least six, namely
\[
[79,86,196,209].
\]
The four slots have types split, gap, gap, split, so the gain is 2+1+1+2=6. In particular no gain-seven or higher insertion exists into this fixed 27-label word. The resulting 144-run word (using backslash for the new ASCII label) is exactly the earlier abstract144.json word. All 378 pair projections are literally checked, and deleting the backslash returns the original witness word after suppression.

The replay also enumerates all 15 canonical nonempty DS3 words on at most three labels of length at most five, tests all 16665 nonempty slot subsets directly against the five-alternation condition, and verifies both optimized oracles produce exactly those slot sets.

## Geometric status

Attempts to realize this unique abstract insertion with independent scheduled LPs and free-time numerical optimization did not establish a positive strict margin. These are not impossibility certificates. The established geometric lower bound remains 143 at 28 labels and the abstract upper bound remains 145. The present result rules out alternative gain-six or larger single-label insertion locations for **this one fixed predecessor word**, so future geometric improvements along different combinatorial branches should not repeatedly search its nonexistent alternative insertions.

