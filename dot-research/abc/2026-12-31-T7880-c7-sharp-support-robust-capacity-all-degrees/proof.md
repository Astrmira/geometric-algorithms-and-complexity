# C7 — Sharp capacity of support-robust divided-difference words in every degree

## Definitions and theorem

Consider a word \(w\) on \(n\) effective labels, with no equal adjacent labels. Fix polynomial degree \(d\ge1\) and put \(r=d+1\). For every ordered \(r+1\)-tuple of observation indices \(i_0<\cdots<i_r\), and every label \(a\) whose membership signs \(\chi_{i_j}^a\in\{+1,-1\}\) strictly alternate there, prescribe sign
\[
 s=-(-1)^r\chi_{i_0}^a
\]
to a strictly positive weighted sum of variables \(g_{i_0},\ldots,g_{i_r-r}\).

These interval supports and signs are precisely those in the exact physical-clock reduction `c7-moment-flow-spline-interval-reduction`; with the actual divided-difference weights, simultaneous feasibility is equivalent to existence of an actual degree-at-most-\(d\) score bank. Now consider the stronger, clock-free robustness requirement that this interval sign system is feasible for **every completely independent positive assignment of weights** to all its row-coordinate incidences. The previous reduction proved that this is exactly the following **priority** criterion: rank all coordinates \(g_k\), assign each a sign, and require every interval's highest-ranking coordinate to have the desired sign.

**Theorem.** For all \(n\ge2\), the sharp maximum length \(P_d(n)\) of words in this support-robust class is
\[
 P_d(n)=
 \begin{cases}
 n,&d=1,\\
 d(n-1)+1,&d\ \text{even},\\
 (d+1)(n-1),&d\ge3\ \text{odd}.
 \end{cases}
\]
For \(n=1\) the maximum is one. In particular \(P_3(n)=4n-4\) for **every** \(n\), with no finite alphabet extrapolation. The upper bounds are for the priority class, equivalently robustness to independently variable positive weights, not for all actual clock-induced divided-difference weights. All lower words are consequently realized by actual scores on every increasing observation schedule. A longer word might still be universally physically sampled if it exploits relations between the allowed weights.

## Priority is a hereditary property of subsequences

Take any selected observation subsequence and form its interval constraints. Its own consecutive order-\(r\) divided difference is a positive combination of the old consecutive order-\(r\) differences on its support interval. Give the new coordinate the rank and sign of the highest-ranking old coordinate in that interval. Equal copied ranks have the same sign, so break such ties arbitrarily.

For any local constraint in the subsequence, its sparse divided difference is a positive linear combination of those new consecutive differences in its support, and after substitution is a positive combination of old ones. The union of their supports is **exactly** the old consecutive interval for the original sparse selected tuple: this also follows from uniqueness of the expansion, since the old consecutive difference coordinates are independent and all expansion weights strictly positive on their support. The selected tuple is a constraint in the old word with the same owner and required sign. Thus the highest new rank in the interval inherits the same sign as the highest old rank. Every subsequence passes the priority criterion, and adjacent repeats may subsequently be compressed by taking another subsequence.

All priority words obey the order-\(d\) Davenport–Schinzel restriction: an alternating two-label subsequence of length \(d+2=r+1\) would require both opposite signs on the same selected tuple and hence the same interval. For two labels with no equal adjacent labels this gives length at most \(d+1=r\). For \(d=1\), any repeated label at separated positions would form a three-letter-observation alternating subsequence with some other label; the length is therefore at most \(n\), attained by listing each label once.

## Odd degree \(d\ge3\): upper bound by a highest-priority split

Write \(r=2m\) with \(m\ge2\). Induct on the number \(n\) of labels, with two labels handled by the DS bound \(r\). Deleting a label with at most \(m\) occurrences and compressing repeats loses at most \(2m=r\) observations: each removed occurrence can account for itself and at most one newly compressed boundary. By heredity the residual priority word on \(n-1\) labels is bounded inductively. This proves the claim unless every label occurs at least \(m+1\) times.

Assume this remaining case; in particular \(n\ge3\). Complete any priority order to all coordinates if necessary. Let \(k\) be highest priority. If its sign is negative, choose a label different from the first and last winner. Choose \(m\) of its occurrences separated by other labels, with those distinct intervening observations, and use the first and last observations as outside-label endpoints. The resulting length-\((2m+1)\) membership pattern begins and ends with minus and alternates. Its demanded divided-difference sign is positive (since \(r\) is even); its support contains \(k\) because its endpoints are the first and last observations. Contradiction.

Hence its sign is positive. A label appearing among positions \(\le k\) and also among positions \(\ge k+r\) would allow a length-\((2m+1)\) membership pattern beginning and ending with plus: choose its first and last occurrences, \(m-1\) others in between, and one different label between each chosen pair of occurrences, possible because there are at least \(m+1\) occurrences and the word has no adjacent repeats. This local constraint has required sign negative and support containing \(k\), again impossible.

So the two label sets
\[
 A=\{w_i:i\le k\},\qquad B=\{w_i:i\ge k+r\}
\]
are nonempty and disjoint. They cover the alphabet: a label not in either is supported within \(r-1=2m-1\) central positions, which can accommodate at most \(m\) pairwise nonadjacent occurrences, contrary to the assumption. Now all membership changes \(A\leftrightarrow B\) occur within the \(r\) steps from \(k\) to \(k+r\). Their number \(c\) is odd (start \(A\), finish \(B\)), hence \(c\le r-1\). The total shortening due to compressing adjacent repeats in the two separate projections is at most \(c-1\le r-2\): each possible merger uses a distinct boundary between consecutive blocks of the same group separated by another group's block, and those two counts sum to \(c-1\). Adjacent observations originally within a single group block cannot merge.

Let \(n_A+n_B=n\), and denote the compressed projected lengths by \(L_A,L_B\). Both inherit priority. If both groups have at least two labels, induction gives
\[
 L\le L_A+L_B+r-2
 \le r(n_A-1)+r(n_B-1)+r-2
 =r(n-1)-2 .
\]
If one group is singleton, use its exact length one, giving at most \(r(n-1)-1\) (the case both singletons is covered by the base). This finishes the induction. Notice that no assertion that a multi-label projection retains the uncompressed multiplicities was made; the bound explicitly charges every possible merger.

## Even degree \(d\ge2\): a stronger upper bound by endpoint deletion

Write \(r=2m+1\). Again use induction. Any label appearing at most \(m\) times may be removed and the word compressed at cost at most \(2m=d\), so suppose all labels occur at least \(m+1\) times.

By reversing the word if necessary, we may assume its highest-priority coordinate \(k\) has negative sign. Reversal preserves the class: reflection of indices reverses the consecutive interval positions, and when \(r\) is odd, the alternating \(r+1\)-tuple has opposite starting membership after reflection, so all required signs and assigned priority signs are simply negated. Negative top sign forbids a spanning alternating membership pattern of length \(2m+2\) starting with plus and ending with minus.

Let \(z\) be the last label. If any different label \(a\) occurs at an index \(\le k\), choose its first \(m+1\) occurrences, with one outside observation between each pair, and append the final observation of label \(z\). This is an alternating \(2m+2\)-tuple starting with plus and ending with minus, whose support contains \(k\). Its demanded sign is positive because \(r\) is odd. Contradiction. Therefore every index \(\le k\) is won by \(z\). Adjacent labels differ, so \(k=0\) and the first and last winners are both \(z\).

If \(z\) occurred at least \(m+2\) times, choose its first \(m+1\) occurrences with separating non-\(z\) observations, and append a different label between its \((m+1)\)-st and \((m+2)\)-nd occurrences. The same forbidden membership tuple starts at zero and ends at an index \(\ge r\), contradicting the highest coordinate's sign. Thus \(z\) occurs exactly \(m+1\) times. Delete it. Only its \(m-1\) non-endpoint occurrences can cause additional compression, so total shortening is at most
\[
 (m+1)+(m-1)=2m=d .
\]
The residual word inherits priority, and singleton base length one yields \(L\le d(n-1)+1\). If no coordinate exists, \(L\le r\), which already meets the claimed bound for \(n\ge2\).

## Actual lower word classes and explicit priorities in all degrees

For even \(d=2m\), begin with a fixed anchor \(A\), and for each of \(n-1\) distinct challengers append \(m\) repetitions of \(B_i A\). This has length \(d(n-1)+1\). A challenger has only \(m\) occurrences and cannot be the owner of an alternating \(r+1=2m+2\) tuple. Only \(A\) can be an owner; it occupies the even positions (starting at index zero). Rank consecutive coordinates by increasing index, with the smallest index highest, sign positive at even, negative at odd. A local constraint's highest coordinate is its first selected index, which has exactly the demanded sign.

For odd \(d\ge3\), write \(r=2m\), use anchor labels \(A,Z\) and \(n-2\) challengers \(B_i\). Start at \(A\). For each challenger append \(m-1\) repetitions of \(B_i A\) in one early group. Then alternate \(A,Z\) for \(d=r-1\) switches starting from the current \(A\), ending at \(Z\). Finally append \(B_i Z\) once per challenger, in any fixed order. The length is \(r(n-1)\). Put \(E=(r-2)(n-2)\). For \(n=2\) there are just \(r\) observations and no constraints. Otherwise give coordinate \(k=E-1\) the highest rank, with positive sign. Every constraint covering this coordinate requires positive sign: there cannot be a plus-starting and plus-ending alternating \(r+1\)-tuple over it, since each challenger has at most \(m\) occurrences, \(A\)'s last occurrence is \(E+r-2<k+r\), and \(Z\)'s first occurrence is \(E+1>k\).

For remaining intervals strictly left of \(k\), all selected indices are \(\le E+r-2\). Only \(A\) can own a local alternating tuple in that prefix: every challenger and \(Z\) appears just \(m-1\) times there. Give these coordinates ascending-index priority (smaller index higher), with even coordinates negative and odd positive, which matches the start membership of every local tuple. For intervals strictly right of \(k\) all selected indices are \(\ge E\). Only \(Z\) can be the owner: \(A\) appears \(m\) times, at the beginning of this suffix and hence cannot be the \(m\) positive inner observations of a minus-starting, minus-ending tuple; every challenger appears just once. As \(Z\) occupies odd positions, use ascending-index priority with even positive and odd negative in the right zone. The relative ranks of left and right below the central coordinate are immaterial. This verifies the explicit priorities, completing sharpness for all odd degrees.

## Fast support recognition and exact replay

There is no need to enumerate all \(r+1\)-subsets to extract the interval supports and demanded signs: for each potential owner and start index, greedily scan for the earliest possible alternating \(r\)-tuple starting there, then include every possible final index after it of the needed membership sign. Greedy minimizes the last chosen index, so these are exactly the realizable endpoint pairs. The simple method takes \(O(nL^2)\) operations and produces at most \(2L^2\) distinct signed intervals regardless of the number of actual divided differences. One can then perform the monochromatic-coordinate deletion algorithm from the original reduction. This faster enumeration is only for the support/priority class; it is not a replacement for the many different physical weights even on the same interval.

Run `node check.mjs` (Node 18+, no dependencies). Independent direct tuple enumeration checks the new interval extractor on 1,400 generated cases of degrees 1–7. Finite cubic inventories replay prior counts; 35 odd-degree and 35 even-degree explicit lower words are then checked on degrees through 11 and up to 25 labels without enumerating long DS words (largest constructed word lengths 288 and 241, respectively). The theorem itself is the structural upper and lower proof, independent of these finite controls.

This exact \(4n-4\) cubic capacity in the stronger support-only class explains why the seven-letter geometric-clock 25-word must rely on nontrivial compatibility of the *actual* divided-difference weights. That word's eventual geometric feasibility therefore does not challenge the present theorem, while its irregular-clock failure is a real physical obstruction beyond merely failing the priority test.
