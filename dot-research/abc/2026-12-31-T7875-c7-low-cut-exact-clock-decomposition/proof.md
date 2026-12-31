# C7 — Exact low-transition cut decomposition for simultaneous polynomial winners

## General theorem

Let \(w_0,\ldots,w_{L-1}\) be any word on \(n\) labels (repeats allowed), and let \(t_0<\cdots<t_{L-1}\) be arbitrary real observation times. We ask for real polynomial scores of degree at most \(d\), \(d\ge1\), whose unique winner at each \(t_i\) is \(w_i\).

For any nontrivial partition of labels into \(A,B\), count the number \(c\) of changes of membership \(A\leftrightarrow B\) between consecutive observations. **If \(c\le d\), full feasibility is equivalent to the two independent restricted feasibility problems**, on the observations won by labels of \(A\) and of \(B\). Crucially these projections retain **all** their original observations, including adjacent equal winner labels. No assertion is made that one may arbitrarily drop repeated observations from a subproblem.

Necessity is restriction. For sufficiency, suppose each group has a simultaneous valid bank at its own times. Let \(h\) have one simple real root in each of the \(c\) gaps where group membership changes, with a common orientation so \(h(t_i)>0\) on group \(A\) observations and \(h(t_i)<0\) on group \(B\). This has degree at most \(d\). Add \(Mh\) to all the scores in group \(A\), leaving group \(B\)'s scores unchanged. This preserves intra-group comparisons, and for sufficiently large \(M>0\) gives every prescribed observation to the appropriate group. The maximum of finitely many ratios of required score differences to \(|h(t_i)|>0\) is finite. Thus no geometric relationship among the clocks can obstruct such a split. Rational clocks permit rational scores; for integer clocks roots at midpoints can be encoded by the integer factors \(2t-(t_i+t_{i+1})\).

## Graph-theoretic decomposition, with no backtracking

Form the weighted undirected transition multigraph whose vertices are labels, and each adjacent unequal pair in the word contributes one unit to their edge count. For any label bipartition, its cut weight is **exactly** the count of group changes. Compute a minimum nontrivial cut. If it has weight at most \(d\), split the word and recursively project to the two groups; otherwise stop at an irreducible core. A single-label subproblem is immediately solved.

This is an exact factorization of the original feasibility question for the given clock. It reduces it to the feasibility questions on the terminal cores, by induction. In particular the class of words fully split into singletons is realizable for **every** increasing clock tuple, constructively.

There is no need to optimize split order to decide if a full split is possible. Suppose a word admits some recursive low-cut split tree. Project that tree onto any subset of the labels and discard empty branches. In a surviving split, the projected group bit word is a subsequence of the original bit word and hence has at most the original number of changes. Thus the split-tree property is hereditary under every projection. Consequently taking **any** available low cut at each step preserves the property of being fully decomposable. Greedy deterministic minimum cuts decide that property in polynomial time; for example ordinary weighted Stoer–Wagner is \(O(n^3)\) per subproblem, and rebuilding projected graphs and clocks gives the simple overall bound \(O(n^4+nL)\) arithmetic operations. This recognition complexity is not an algorithm for residual arbitrary cubic feasibility at all clocks.

The same reasoning applies directly to every nonnegative dependence of joint winner-minus-rival comparison rows. Restore the gauge block (its equation follows from all the others), and sum the moment equations over \(A\). The crossing rows carry plus signs at \(A\)-winner positions and minus signs at \(B\)-winner positions. Dot with the coefficient vector of the separator polynomial \(h\) above. Every crossing term with nonzero mass is strictly positive, impossible for a zero dependence. Thus **all crossing weights vanish**; a support-minimal nonnegative certificate is located in one of the projected groups. Every obstruction has a nontrivial irreducible core under this decomposition.

## Sharp capacity of this entirely combinatorial class

Let \(\ell(w)\) count runs after adjacent equal labels have been compressed. Suppose a split yields \(\ell_A,\ell_B\) runs in the respective projections, and let \(c\le d\) be the number of cross-group switches. Every within-group switch in the original word survives as one distinct within-group switch in the projection, while projection may create further changes across excised groups. Therefore
\[
 \ell(w)-1\le (\ell_A-1)+(\ell_B-1)+c.
\]
Inductively every fully low-cut-decomposable word on \(n\) effective labels has \(\ell(w)\le d(n-1)+1\). This is exact. Start with one label \(x\). Introduce each new label \(a\) by replacing the first old observation \(x\) with a length-\(d+1\) alternating string ending in \(x\): it starts in \(a\) if \(d\) is odd and in \(x\) if \(d\) is even. On deleting \(a\) and compressing, the old word is recovered; singleton versus all old labels changes membership exactly \(d\) times. The split property persists even with the uncompressed duplicate \(x\)'s because repetition never creates a new membership change. Every step adds exactly \(d\) winner runs. Applying the constructive theorem to the resulting words realizes the bound at arbitrary actual observation times, including irregular integer clocks.

For cubic scores, this gives the exact value \(3n-2\) **within the low-cut-decomposition class**. It is not the universal capacity of all words, previously at least \(4n-4\) by the two-anchor secant construction. The latter construction is a genuine mechanism beyond this cut theorem.

## Seven-label controls and replay

At degree three the terminal cores have all nontrivial undirected transition cuts of weight at least four (in the projected word); this is stronger than merely retaining labels that appear many times. Among the previously independently inventoried 3,887 canonical seven-label DS3 words of length at least 25, 3,843 have a full seven-label core and the other 44 have largest core size six in this deterministic decomposition. The geometric-clock 25-word \(0102324205052543161636465\) has a full seven-label core. The particularly useful 13-observation partial forbidden word \(0120302414234\) also has a full five-label core. These are meaningful restrictions for a residual method, not a claim that all core words are bad.

Run `node check.mjs` (Node 18+, no dependencies). The first line verifies the explicit constructive proof on degrees 1–7, up to 14 labels. The checker uses literal BigInt polynomial scores, verifies every rival comparison, and cross-checks the mincut algorithm against all bipartitions on each small graph (\(n\le10\)). The second line regenerates the seven-label DS3 candidates and verifies the core sizes. All finite controls are subordinate to the general split theorem.
