# C7: a two-threshold cubic grid automaton for equal-width pair candidates

This is a stronger necessary test than the acyclic two-word offset graph and pure ordinal dominance grid. It excludes the first six-label/seven-pair finite-module candidate found by the tail-compatible grid search. It does not claim all such six-label candidates are impossible or that acceptance implies cubic realizability.

## 1. A finite sign automaton from the cubic derivative

Fix a total order of the offsets, with labels ordered from largest offset to smallest. For labels i<j put q=p_j−p_i and Δ=d_i−d_j>0. Classify each real q(t) into ordered categories
\[
 0:\ q<0,\quad1:\ q=0,\quad2:\ 0<q<\Delta,\quad3:\ q=\Delta,\quad4:\ q>\Delta .
\]
Along any nondecreasing list of times, after deleting successive repetitions of category, the directions of the category changes can reverse at most twice. Indeed each increasing/decreasing category change gives a strictly increasing/decreasing actual polynomial value between the corresponding sample times. By the mean value theorem successive such changes of opposite sign require a zero of q' between the relevant derivative witnesses. These derivative witnesses are ordered because the sample intervals have disjoint interiors. A nonconstant cubic derivative has at most two distinct real roots; degree below three only strengthens the restriction, and a constant never changes categories. Repeated sample times cannot have distinct actual categories.

Thus keep a finite state consisting of last category, last nonzero direction (or none), and number of direction reversals so far (0,1,2). For a required subset of allowable categories at the next time, nondeterministically update to any allowed category without exceeding two reversals. It suffices to maintain the set of possible states. The categories are an abstraction of actual values; accepting sequences are only necessary, not generally realizable polynomials.

Old weak winner i forces category≤1, old weak winner j category≥1. For strict old winners these refine respectively to category 0 and category≥2. New weak winner i forces category≤3, new weak winner j category≥3, refining for strict new winners to category≤2 and category 4 respectively. A weak tie between i,j in the old list forces category 1, and in the new list forces category 3. These rules are immediate from the offset-adjusted comparison q−Δ. They can be imposed simultaneously for every pair of labels.

## 2. Necessary paths through the old/new word grid

Use the weak-tie encoding of c7-pair-two-word-cut. A symbol that is an actual marked owner position is a strict winning interval, never an inserted weak tie. In addition, a symbol at a tail or at a noncenter position (its preceding and succeeding labels differ) cannot be an inserted weak tie. Such a symbol comes from an open interval of a unique maximizing class. If all N labels occur in the encoded list, no identical original score class has been collapsed, because any two originally identical scores would leave at most N−1 representative labels. Thus a unique maximizing class interval in such a list is a genuine strict original winner interval. For this strict-symbol refinement we assume both encoded words use all N labels; without that assumption the weak-only version is still necessary, and actual marked owner intervals are always strict.

Construct a monotone grid path with states (i,j) for the two words' positions, allowing steps advancing old, new, or both. The order of marked endpoint events is imposed explicitly. For each marked old/new position pair (a,b), the four transition events entering old, entering new, leaving old, leaving new must occur in exactly that strict order. The next pair's first event follows the preceding pair's fourth, because closed spans are disjoint. A step that would process any marked event out of order, or two such strict events simultaneously, is forbidden.

At each step, for the list that changes consider both preceding and succeeding symbols as weak winners at the transition time; for the unchanged list consider its current symbol as weak winner. For a simultaneous step both pairs are weak winners. Apply the pair automata constraints from section 1 at that event, including the exact comparison ties implied by two weak winners in either list. Then impose the weak/strict winner constraints for a sample in the new grid state.

These stronger sample constraints are safe:
* If both current symbols are guaranteed strict (marked, tail, or noncenter) then there exists a choice of actual grid path that visits this state in a positive-time overlap, so both winners may be required strict.
* At the state consisting of an old marked position and the immediate predecessor of its corresponding new mark, the old owner is strict: the new entry time is strictly inside its old interval. At the state of an old mark's immediate successor and the corresponding new marked position, the new owner is strict for the same reason.

To justify the first assertion despite artificial weak symbols, construct the grid path by actual chronological transition events. At a simultaneous event where both lists make genuine single changes, use a diagonal step. If a list interrupts a strict winner by an isolated weak tied symbol and then returns to the same class, its two encoded steps occur at that same real time. Enter an artificial weak symbol first, complete any simultaneous change in the other list while some artificial weak symbol is present, then exit the last weak symbol. If both lists contain an artificial weak symbol at the time, enter one, enter the other, exit one, and then exit the last. Thus all extra intermediate zero-duration grid states include a symbol whose predecessor equals its successor and which is not a mark, so it is treated as potentially weak, and all combinations of weak winners at the event are valid simultaneously. All remaining states with two guaranteed strict symbols can be sampled in genuine positive-time overlap intervals. The forced marked events are distinct as required and do not interfere with this construction.

For each candidate path, carry the automaton state sets independently for all unordered label pairs. If at any event or sample some pair's state set becomes empty, the path cannot arise from the actual cubics. Enumerate all monotone paths respecting the endpoint order; if no path survives, the candidate is impossible. This is exact finite-state necessary reasoning, not a sufficiency claim about independent pair comparisons (the latter must also arise from one common coefficient bank).

## 3. Explicit cases

The replay accepts the known three-label two-pair module and the v5 seven-label seven-pair old/new words (04-paired-times), both genuine geometric positive controls. It excludes the two last four-label four-pair combinatorial survivors from c7-four-label-pair-root, consistently with the independent direct root-order proof.

It also excludes the following six-label seven-pair candidate obtained from same-tail/extreme-offset grid search, with labels ordered from largest offset 0 to smallest 5:
\[
\begin{array}{ll}
W_{\rm old}=0,1,0,3,4,0,2,3,1,5,1,5,3,5,2,5,4,5,&\text{marks }3,6,8,10,12,14,16;\\
W_{\rm new}=0,3,0,2,0,1,0,5,0,1,4,1,3,1,2,1,4,5,&\text{marks }1,3,5,9,12,14,16 .
\end{array}
\]
It passes the simple acyclic offset graph, ordinary rank grid, common-tail/extreme conditions, and the earlier special root-order pattern test; the richer cubic category automata reject every path. This is a concrete strengthening beyond the prior necessary tests. No conclusion about other six-label seven-pair candidates is drawn.
