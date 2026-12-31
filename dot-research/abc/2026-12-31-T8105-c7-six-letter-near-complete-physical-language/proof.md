# C7 — Complete six-label length-20 exact-switch language; two remaining shorter physical patterns

## Precise results

This package studies actual cubic score banks for DS3 winner-observation words, with adjacent repeated observations compressed for naming a word but retained in construction. It uses the previously proved complete physical language at at most five labels and the exact 49 length-16 five-label primitives.

1. There are 862,663 canonical DS3 words on exactly six effective labels. From the certificates here and earlier packets, **850,188** are physically universal (even with arbitrary adjacent repeat expansions), and **12,473** are physically nonuniversal. The only two not classified are the length-19 words
\[
                0102030324215153545,\qquad0102030341425254535
\]
which are reflection/relabeling partners. They are not declared either positive or negative here.
2. The entire length-20 language is classified: among its 1,315 canonical DS3 words, **726 are exact arbitrary-switch cubic primitives** (for every nineteen increasing prescribed real switch instants; full-axis strict winners, simple two-way switches, strict leading tail gaps, full-row-rank switch matrix), while 589 have an actual physically bad observation clock. This supplies the positive word classification at the previously established six-label universal capacity 20. It is not an upper bound on free-clock envelope length.
3. In addition to the previously established five-label minimal bad subsequences \(012313040243,0120302414234\), the following five new forbidden patterns and their reflected/relabelled copies have explicit physical positive-Farkas obstructions:
\[
\begin{array}{ll}
\text{length 14:}&01231304054253,\quad01231342050453;\\
\text{length 15:}&012030241545235,\quad012030414252354;\\
\text{length 16:}&0120302414525435.
\end{array}
\]
All known negative six-label words match one of these seven templates up to reflection and injective label renaming. Every other six-label word, except the two named length-19 residuals, is positively classified. Thus the seven templates are the complete minimal obstruction list on at most six labels **through length eighteen**, up to reflection/relabeling. The shortest *new* templates relative to the two five-label patterns have length fourteen. The two length-19 residuals could still change the unrestricted six-label classification.
4. Globally across all alphabet sizes, the shortest additional minimal bad patterns beyond the two original five-label templates are precisely the two length-14 reflection classes above; the complete global minimal obstruction list **through length fifteen** is the two five-label patterns and four length-14/15 six-label patterns, up to reflection/relabeling. This follows from a structural end-gap reduction below, not from larger-alphabet word enumeration.

## The exact positive reductions used for the inventory

Let a target word avoid the two old five-label bad patterns. Every projection to at most five labels still avoids those patterns, so is physically repeat-universal by the five-label theorem.

- **Single-label separator.** A label occurring once, or twice with one occurrence at an endpoint of the compressed word, has binary membership switching at most three times. Split it off and apply the actual low-cut decomposition theorem; the remaining five-label child is positive.
- **Macro coarsening.** Find a nontrivial partition into two through five groups whose compressed group word satisfies DS3 and, if it has five groups, avoids the two old patterns. All children contain at most five labels and inherit the old-pattern avoidance. Their real cubic banks and the macro bank may be chosen on their retained schedules including repeated observations. The macro polynomial plus a sufficiently small common positive multiple of the child polynomial preserves each finite strict macro margin and realizes every child winner. The checker tests first simple pair mergers (other pairs retain their DS3 property), then all partitions into at most four groups. 
- **Ordinary two-pulse ear.** A twice-occurring label can be replaced by different anchors \(A,Z\) in its respective two runs. If the old replacement word is DS3, avoids the old forbidden patterns, and contains an alternating \(AZAZ\) subsequence from the first through the last replacement run, the general paired-pulse ear creates one actual new cubic. This proves physical universality even with arbitrary repeated observations.

After eliminating 12,046 words containing the old bad patterns, the exact finite DFS inventory partitions as 718,833 single-label cuts, 117,355 macro coarsenings, 13,863 ordinary paired-pulse ears and 566 residual words (testing the sufficient priority class on those finds no further positives). All these reductions are actual common-bank constructions, not merely necessary consistency tests. We classify the residual by additional physical bad templates and renamed subsequence embedding in the new length-20 exact primitives. The resulting counts are 427 further negatives, 137 further positives, and the two unresolved words.

## Exact maximum-length extension by an ordered chain of anchors

The old five-label complete maximum-language theorem supplies exactly 49 positive length-16 exact-switch primitives. Consider a new length-20 target word having a label \(K\) twice, both times flanked by equal old label winners, the first time by \(A\), the second by a different \(Z\). Replace \(K\) by the two corresponding anchors and compress. If this is one of the old 49 full-clock primitives, both desired pulse windows lie in genuine old winning intervals of \(A,Z\), and old clocks may be held fixed exactly at the remaining target switch instants.

For the usual one-edge paired ear, require the old pair \(A,Z\) to have an alternating \(AZAZ\) subsequence inside the time range from the early through the late pulse replacement. Then \(Q=f_Z-f_A\) has three simple roots inside that range, positive cubic leading coefficient, and the standard secant construction inserts both new exact pulses without altering old winners. Its four independent equations preserve the one-dimensional switch kernel, as in the earlier proof.

A stronger sufficient exact recognition is an **ordered chain of distinct anchor labels**
\[
             A=S_0,S_1,\ldots,S_m=Z .
\]
Within the same observation-index range, each ordered pair \(S_{j-1},S_j\) has the alternating four-run projection \(S_{j-1} S_j S_{j-1} S_j\), so its actual difference \(Q_j=f_{S_j}-f_{S_{j-1}}\) has three simple roots and positive leading coefficient. The third root lies strictly between the last observation of its third pair run and the first observation of its fourth pair run. Require these last-root brackets in index order to be nonoverlapping and increasing along the chain (the endpoint indices of adjacent brackets may coincide, but actual roots are in their open intervals). All the earliest roots are after the early inserted pulse and all the last roots before the late inserted pulse: at the replaced anchor observations within the old run one can choose observations at the two pulse boundaries and between any required intervening old winning runs. The old anchor winner intervals contain the whole pulse windows because the original new label occurrences were flanked by the corresponding anchor on both sides.

The stacked secant ear theorem now applies to the prefix differences \(Q_j\): use the two specified early endpoints in \(P\), and on the late window add the individual secants of \(Q_j/P\). At any time outside both pulses, the components whose last roots have passed contribute less than their actual \(Q_j\), and the remaining contributions are negative outside the early window; because last roots are ordered the new polynomial is strictly below the corresponding old prefix-anchor score. Within the two windows it beats the designated old winner; it ties simply with that anchor at each prescribed endpoint. The old and new leading gaps and full row rank are preserved. This converts a chain of actual pair sign constraints into one **coherent common new score**, not separate pairwise candidate differences.

The checker implements direct pair recognition and the ordered-bracket path search separately. Of the 742 length-20 old-pattern-free candidates it obtains respectively 588 ordinary one-edge ears and 41 additional stacked-chain ears, after removing terminal ears and excluding all known new bad patterns.

## Excursion terminal ear: a generalization of the exact triple visit

The previous terminal triple ear replaced the old suffix \(H Z\) by \(H K H K Z K\), using an adjustable old \(H\to Z\) switch \(s\) in \([c_3,v]\) and \(K=H+\lambda T\), where \(T(t)=\prod_{j=1}^3(t-c_j)\). The old actual pair gap \(G_s=Z-H\) has its first two roots before \(c_1\), its final root at \(s\), and a positive leading coefficient, because the old word has an alternating \(HZHZ\) pair projection.

We may allow **any fixed sequence of old winner excursions beginning and ending at \(Z\)** after that adjustable switch, provided all its internal old switches occur strictly inside the new designated interval \((v,w)\). Up to \(v\) after the old \(H\)-run starts, the old winner is \(H\) until \(s\) and \(Z\) thereafter; after \(w\), the old winner is \(Z\) forever. Every previously fixed switch is retained exactly. Assume the old primitive supplies exact switches everywhere, full rank and leading gaps as before.

The same continuous cofactor family argument applies: at \(s=c_3\), \(G_s/T\) is the product of two positive decreasing ratios times a positive constant at \(v,w\); at \(s=v\), it is zero at \(v\) and positive at \(w\). Thus for some \(c_3<s<v\), both ratios equal \(\lambda>0\). The same third-root sign check gives \(Z-K<0\) on \((c_3,v)\) and \((w,\infty)\), and \(Z-K>0\) throughout \((v,w)\). Before \(c_1\) the new score stays below \(H\); the first three specified \(H/K\) switches are simple while the old winner is \(H\). On \((c_3,v)\), the old bank selects only \(H\) or \(Z\), so \(K\) wins; on \((v,w)\), \(K<Z\) and therefore every old excursion winner and switch is unaffected. After \(w\) the new \(K\) wins the tail. Exactly at \(v,w\) the old \(Z\) is the unique winner, hence the new two-way simple crossings have no third-party ties. All strict tail coefficient gaps follow exactly as in the original terminal ear.

Rank is the same proof: omit only the adjustable \(s\) row of the old full-rank switch matrix, leaving a two-dimensional old kernel. Three prescribed \(H/K\) root equations leave one further scalar \(\lambda\). The two equations at \(v,w\) are independent there because otherwise their ratios would agree for every old bank in the reduced kernel, contrary to the strict decreasing ratio at the actual old \(s=c_3\) bank. Thus this is again a full-row-rank exact-clock extension by four switches, with rational banks at rational prescribed clocks.

The four last positive maximum-length templates are obtained by this extension. There are three representatives:
\[
 01020303242415154345,\quad
 01210303132425254345,\quad
 01210303141425254345 .
\]
Replacing the two early visits of label 5 in these words by their surrounding anchor \(H\), and its last visit by \(Z\), then compressing, gives respectively the old exact sixteen-run primitives
\[
 0102030324241434,\quad
 0121030313242434,\quad
 0121030314142434 .
\]
Each old tail has the form \(H Z D Z\) with one different-label excursion \(D\) in the interior of the new \((v,w)\) window, and its pair \(HZ\) has the required alternating four-run projection. The target final \(H/5\) three switches are prescribed as usual; the old two \(Z/D/Z\) excursion switches remain prescribed. Applying the excursion terminal ear gives those three actual whole-axis arbitrary-clock banks. Reflecting the first word and canonically relabeling gives \(01210303141425254535\), the fourth.

Altogether the 726 exact maximum-word count partitions as: 93 terminal (or reversed-terminal) ears, 588 ordinary ears, 41 stacked chain ears, and four excursion ears. No sign condition of the six-letter exact primitives is inferred merely from a numerical score bank.

## Genuine short new negative templates and the global reduction

Each of the five new forbidden patterns has an explicit 21-row positive comparison dependence at a family of actual irregular clocks. With gauge first score zero, the comparison matrix has 20 cubic coefficient columns. Use the manifest's successive-gap exponent order and set \(t_0=0,\ t_{i+1}-t_i=B^{e_i}\) for real \(B\) at least the listed endpoint (respectively 11,11,5,3,4).

Reconstruct all signed cofactors by evaluation at the integer \(Q=2^{384}\) and balanced digit decoding. Each matrix entry has polynomial coefficient absolute sum at most \((L-1)^3\le15^3\), because \(t_i\) is a sum of at most \(L-1\) unit monomials and the degree of time is at most three. Every determinant or relevant bordered annihilation test of order at most 21 has individual coefficient magnitude at most \(21!(15^3)^{21}<Q/2\). Therefore the reconstruction has no aliasing. After a common sign, stripping powers \(B,B-1\), and shifting from the indicated endpoint, all remaining coefficients are nonnegative and constants positive. The checker verifies actual annihilation of the twenty columns and all shifted cofactor signs. The respective transformed coefficient counts are 3,708; 3,900; 4,647; 3,911; and 4,675. These are rigorous unbounded irregular-clock families, not only isolated sample obstructions. A subsequence occurrence transports a genuine counterexample schedule by assigning its bad times to those observations and filling other observations between or outside them. Reflection is allowed with real-time reversal and canonical label renaming.

The finite six-label inventory through length 15 has just 25 residual words after the old-pattern-free positive reductions, all containing the four new length-14 and length-15 templates or their reversals. The new length-14 minimum is two reflection classes as listed. Each of the length-15 new templates avoids both length-14 classes and the old five-label templates, making them each minimal. Likewise the length-16 template avoids all shorter bad templates; since the classification proves all lower-length avoiding words universal, it is a new minimal physical obstruction.

To extend the shortest-new classification through length fifteen to arbitrary alphabets, suppose there are more than six effective labels. At length at most fourteen, either there is a singleton or there are exactly seven labels at length fourteen with each occurring twice. Both cases allow the previous one-label cut (in the second case use the first label). For length fifteen, eight or more labels again force a singleton. With seven labels and no singleton, one label \(X\) occurs three times and all others exactly twice. If either endpoint label occurs twice, split off that endpoint label by its at-most-three-switch cut. Otherwise both endpoints must be \(X\), and its middle occurrence divides the other observations into two nonempty contiguous gaps. No other label can appear in both gaps, because that forms the forbidden \(XaXaX\) DS3 alternating subsequence. Thus the two gap-label sets are disjoint; isolate the labels of one gap with a binary membership word containing exactly two switches. Both projected subproblems have at most six labels, preserve absence of all forbidden templates, and are already positively classified at smaller lengths with repeat expansion. The same exact low-cut decomposition constructs the full bank. This proves the claimed global minimal-pattern classification through fifteen without enumerating words of larger alphabets.

## Replay and limitations

Run `node check.mjs` (Node 18+, no dependencies). It regenerates the full six-letter inventory, verifies all coverage partitions and the two literal residuals, proves the five real irregular gap half-line obstacles by exact integer polynomial reconstruction, and checks one independent full-rank rational cofactor bank on each of the 726 positively classified maximum words. Each actual bank is checked by rational Sturm tests for strict dominance throughout every **entire** open winner interval, exact switch equality and derivative sign, third-party gaps, and extreme cubic coefficient strictness. The four excursion templates also have 96 additional unrelated arbitrary rational switch banks checked. The main bank controls count 141,570 exact interval/switch comparisons and the extra excursions 18,720. No assertion depends on random plots or skipped hidden winners.

The two unresolved length-19 residuals have many tested positive sample schedules, but that is not an all-clock proof. No asymptotic claim is made about arbitrary \(n\), and the actual universal-language classification at six labels is not silently asserted complete.
