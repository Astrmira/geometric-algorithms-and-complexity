# C7 — Paired-pulse ear extension at arbitrary physical clocks

## General geometric construction

Let \(w\) be any adjacent-distinct sampled winner word with a label \(B\) occurring in exactly two runs (allow any number of repeated observations within each). Suppose there are two different old labels \(A,Z\), different from \(B\), with these properties:

1. Replace the first \(B\) run by \(A\) and the second by \(Z\), leaving the other requested winners unchanged. The resulting old word has a bank at **every** physical observation schedule, including its repeated observations after replacement.
2. In this old requested word, from the last observation of the early \(B\) run to the first observation of the late \(B\) run inclusive, the labels \(A,Z\) have the subsequence \(AZAZ\), beginning at the early replacement observation. The final \(Z\) may be inside the interval or at the late replacement observation.

**Theorem.** Under these conditions the original word has an actual simultaneous cubic bank at **every** increasing physical clock, including arbitrary repeat expansions. This is not simply a combinatorial low-cut or a partition selector: the old labels \(A,Z\) may themselves have many interactions with the other old labels. It is an insert-one-label operation that leaves all old scores unchanged.

Take such an old joint bank at the retained observation schedule and put \(Q=f_Z-f_A\). Its signs at the alternating four specified observations change three times, forcing three distinct real roots \(c_1<c_2<c_3\) strictly between the early and late replacement observations. It is a degree-three polynomial with positive leading coefficient, each root simple; all roots lie in those three disjoint gaps because a cubic has at most three roots. Thus \(Q(t)=\kappa\prod_{j=1}^3(t-c_j)\) for some \(\kappa>0\).

Choose \(b_1<b_2\) enclosing the entire early \(B\)-observation run, but no other observations, with \(b_2<c_1\); choose \(v<w'\) enclosing the entire late \(B\)-observation run, again with no other observations and now \(c_3<v\). These choices exist: there are strict positive gaps between observations and the three roots are strictly between the two runs. On tails one can choose the enclosing exterior endpoint arbitrarily far enough beyond the first or last observation. Put \(P=(t-b_1)(t-b_2)\), and on \([c_3,\infty)\) let \(H(t)=Q(t)/P(t)\). Take the affine line \(L(t)\) secant to \(H\) at \(v,w'\).

Set
\[
                 f_B(t)=f_A(t)+P(t)L(t).
\]
This is an actual cubic. Its comparison with both old anchors has the exact required pulse behavior. To see this, write \(u=t-c_3\) and \(H(t)=\kappa u r_1(u)r_2(u)\) for \({r_j}(u)=(u+a_j)/(u+e_j)\) with \(0<a_j<e_j\) as in the two-anchor arbitrary-clock theorem. It is strictly increasing and strictly convex on \(u\ge0\): \(r_j'>0,\ r_j''=-2r_j'/(u+e_j)\), and \(2r_j'+u r_j''>0\), with nonnegative cross term. The secant line's slope is positive and below \(\kappa\), its value at \(c_3\) strictly negative, and its unique root lies in \((c_3,v)\). Hence on \(t<c_3\), \(P L>0\) exactly on \((b_1,b_2)\), the early pulse, and elsewhere \(f_B\le f_A\). Since \(c_1>b_2\), its early pulse has \(f_Z<f_A\). On \(t\ge c_3\), \(P>0\); strict convexity yields \(L-H>0\) exactly on \((v,w')\), the late pulse, and negative elsewhere away from its endpoints. Here \(f_Z\ge f_A\). Consequently \(f_B\) is strictly below \(\max(f_A,f_Z)\) at **all** observations outside its windows, while it is strictly above the appropriate anchor at its own observations.

At every early observation of \(B\), the actual old bank had \(A\) winning strictly over **every** other old label, so \(f_B>f_A\) makes \(B\) the unique global winner there. Likewise with \(Z\) at the late observations. Elsewhere the old winner is unchanged because the new score is below one of the two anchors. The old bank may involve arbitrary nonwinning crossings; none is assumed away. The argument also applies with arbitrary repeated blocks, by enclosing each whole block between the two pulse endpoints as above.

## A combinatorial sufficient recognition test when the smaller language is complete

For each possible label \(B\) with exactly two runs and ordered candidate anchors \(A,Z\), form the replacement word. Compress adjacent repeats for DS3 membership testing, but keep all the actual observations for constructing the old bank. Confirm the \(AZAZ\) subsequence in the replacement within the specified early-to-late index range. If the smaller alphabet has a physically universal DS3 language including repeats, these finite conditions suffice. In particular this works for five-label words using the complete four-label theorem. It can be used recursively whenever the smaller word is known repeat-universal, without claiming that all arbitrary-five-label words are so.

The test differs from low-cut recognition: replacing the label by different anchors at its two occurrences is not an identification of entire label classes. This allows the new cubic to exploit two different existing winner profiles.

## Five-label classification leaves only six maximum-length words

Combine:
- the previous proper DS3 coarsening test (using the complete ≤4-label physical language),
- support-robust priority for additional arbitrary single-sample positives,
- true physical obstructions via renamed subsequence embeddings of \(012313040243\) and \(0120302414234\) (both have exact Farkas counterexamples), and
- this paired-pulse ear recognition.

The complete 17,421 canonical five-label DS3 word inventory now partitions as follows using these tests sequentially:
\[
 17189 \text{ macro coarsenings }+
 62 \text{ further priority positives }+
 47 \text{ physical negatives }+
 117 \text{ paired-pulse positives }+
 6 \text{ unknown }.
\]
For the negative count, a bad subsequence imposes a real bad clock on the target by fixing the selected observation times and filling other indices in the gaps (and relabeling actual comparison rows); this is an obstruction to all-clock universality. The two minimal short forbidden templates suffice for all 47 classified negatives. We do not claim that every rejected support-priority word is physically negative.

The only six unresolved words all have the maximal universal capacity length 16:
\[
\begin{split}
&0102021313242434,\quad0102021314143234,\quad0102030314143424,\\
&0102030324241434,\quad0102030324243414,\quad0121030313242434 .
\end{split}
\]
None is pronounced universal or nonuniversal here. Even if some of the six eventually fail, the previously proved sharp universal capacity 16 remains independently attained.

Run `node check.mjs` (Node 18+, no packages). It exactly regenerates the canonical candidate inventory and recognizes all 117 pulse-ear witnesses. For each it tests two concrete increasing clock schedules (one geometric, one quadratic-spacing): an exact fraction-free LP control constructs an actual old score bank; rational computations select pulse endpoints using the old cubic's signs, calculate the secant coefficients, append the actual new polynomial and verify **every** winner-rival score comparison. There are 234 actual rational banks and 14,224 strict comparisons. These finite controls complement, rather than replace, the general proof of arbitrary-physical-clock validity.
