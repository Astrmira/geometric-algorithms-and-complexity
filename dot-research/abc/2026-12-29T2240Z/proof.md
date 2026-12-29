# C7: the remaining four-label four-pair candidates are impossible by root order

The predecessor two-word-cut package excluded five pairs on four labels but allowed a few necessary-combinatorial candidates for four. This stronger result excludes four as well:
\[
 M_{\rm pair}(4)\le3.
\]
As before, this is an upper bound only, with arbitrary real cubic coefficients and arbitrary real distinct offsets, including isolated maximum ties.

## 1. Tail equality and a monotone grid condition

Use the two encoded order-three words from c7-pair-two-word-cut, including weak representative symbols if a same-class maximum is interrupted by a tie. Four marks require each word to have length at least nine, exceeding λ_3(3)=8; hence all four labels occur in both encoded words. Therefore the left tails coincide between old and new, and the right tails also coincide. Indeed if old tail A and new tail B differ, their polynomial difference must be constant, since a nonconstant polynomial's eventual sign on that tail is unchanged by an offset. If the old difference is positive constant then B never even weakly maximizes the old list. If it is zero, only one old representative of that identical class is used. Either case contradicts all four labels occurring in the old encoded word. The symmetric argument covers whichever tail sign is needed.

Fix a total offset ordering satisfying the directed necessary inequalities. Whenever old weak winner A and new weak winner B occur at the same real time,
\[
 p_A\ge p_B,\qquad p_B+d_B\ge p_A+d_A
 \quad\Rightarrow\quad d_B\ge d_A .
\]
Thus a monotone path through the grid of positions (i,j) of the old and new words is necessary, allowing increments (1,0),(0,1),(1,1), visiting only states with new winner offset at least old winner offset. It starts and ends at the pair of tail positions.

This path is still necessary with the zero-time weak symbols used for isolated maximum ties. At a real time when either list changes maximal class or passes through such an artificial tied symbol, every combination of the weak old winners and weak new winners at that time satisfies the same offset inequality. Simultaneous transitions can therefore be ordered arbitrarily through those grid states. Between events strict-region representatives give the usual monotone path. This is only a necessary combinatorial test and does not assert realizability from a grid path.

For a marked pair at old position i and new position j, the path visits (i,j−1), then (i,j), then (i+1,j): at the new left boundary c the old winner A is strict; after the old right boundary b the new winner A is strict. If the immediate predecessor or successor symbol is an artificial weak tie, the corresponding grid state occurs at the actual boundary time, still in the strictly overlapping other interval. The strict time inequalities a<c<b<d ensure these required steps are in the given order. Successive closed spans being disjoint requires the previous new run to have exited before the next old run begins. In the grid this means that between a previous state (i_prev+1,j_prev) and the next required state (i,j−1) there is a state (r,j_prev+1) with r<i. The replay tests ordinary monotone grid reachability between these milestones, which is equivalent to this necessary ordering condition.

## 2. Exhaustive survivors at N=4

Retain the exact old/new word and marked-position record, not only its directed inequality mask. Enumerate all canonical DS3 words of length at most twelve with four internal nonadjacent marks and all relative unmarked-label alignments as in the predecessor. For every pair whose combined offset graph is acyclic, enumerate each total ordering of the four offsets and apply the tail and grid tests above. There are 557 canonical prefixes, 296 words of length at least nine, and 2,042 marking-alignment records. Of the 279,156 paired acyclic-side records, 10 have acyclic combined offset mask; 4 also have matching tails; exactly 2 pass the grid test for some rank ordering. These two records are identical up to interchanging the names C,D.

One representative, with positions numbered from zero, is
\[
\begin{array}{ll}
 W_{\rm old}=\texttt{CABCBDADBD},&\text{marks }1,4,6,8,\\
 W_{\rm new}=\texttt{CACBCADABD},&\text{marks }1,3,5,8 .
\end{array}
\]
The ordered marked owners are A,B,A,B. The inequalities force \(d_C>d_A>d_B>d_D\).

## 3. Cubic root order excludes the final candidate

Consider the comparison \(q=p_B-p_C\). In the old encoded word, the second marked owner B, at position 4, has old left endpoint a and predecessor C (position 3). Therefore q(a)=0 and q>0 just to the right inside that strict B run. Before it, the word has C, B, C at positions 0,2,3 respectively. Their samples satisfy weak signs −,+,− for q, with strictly increasing times, the last of these times at most a. The inequality “at most” includes the case where predecessor C is an inserted weak tie exactly at a rather than a whole C interval.

Thus C,B,C followed by a strict B sample immediately after a forces at least three real roots counted with multiplicity no later than a. More formally choose the final positive sample arbitrarily close to a within the marked interval; the weak-sign alternation lemma from c7-pair-two-word-cut gives root multiplicity at least three between the first and last samples. Since q is strictly positive immediately after a, by choosing the last sample there and using q(a)=0 these roots all lie at or before a. A nonzero cubic has at most three roots counted with multiplicity. Hence q has degree exactly three, all its three roots \(r_1,r_2,r_3\le a\), and positive leading coefficient because q is positive immediately after the last of these roots. Consequently
\[
 q(t)=K(t-r_1)(t-r_2)(t-r_3),\qquad K>0,
\]
is strictly increasing on t>a: each of the three product factors is strictly positive and strictly increasing there (equivalently differentiate).

In the new encoded word the second marked owner B, position 3, is bracketed on both sides by C. Its endpoints c,d therefore satisfy
\[
 q(c)=q(d)=d_C-d_B>0 .
\]
But positive displacement and positive width give a<c<d. This contradicts strict increase on t>a. The same argument applies after swapping the names C,D to the second enumerated candidate.

Both remaining records are excluded, completing the upper bound for four labels. The proof needs no assumption of simple switches; it uses actual endpoint equality, strict overlap, and the weak-symbol root multiplicity control.

## 4. Scope

This analysis also identifies a reusable forbidden marked pattern: if a marked old run of A is entered from B after a weak projected B,A,B subsequence, its comparison p_A−p_B has all three roots at or before this marked left endpoint; it cannot support a later positively shifted matched run bracketed by B on both sides. Time reflection combined with exchanging old/new yields the complementary statement for the other endpoint. This is a root-order obstruction, not merely the direction-of-offset condition.
