# C7 — The globally shortest physically nonuniversal cubic DS3 word has 12 observations and defeats no geometric clock

## Exact statements

A DS3 word has distinct adjacent labels and excludes a length-five alternating subsequence on any two distinct labels. Physical clock universality means that for **every increasing real observation schedule** there is a simultaneous real degree-at-most-three score bank with the prescribed unique winners (unobserved winners unrestricted).

**Theorem.**
- Across **all alphabet sizes**, every DS3 word of length at most eleven is physically clock-universal, even with arbitrary adjacent repeated observations of each prescribed run.
- At length twelve there is exactly one canonical DS3 exception, up to injective label renaming:
\[
                         W=012313040243 .
\]
It has five effective labels. All other DS3 words of that length also tolerate arbitrary repeated observations.
- With five effective labels the complete list of minimal forbidden subsequences of length at most thirteen consists of \(W\) and \(0120302414234\). Here minimal means not physically universal but all proper nonrepeating compressed subsequences are physically universal; both templates are invariant under reflection and renaming. The seven nonuniversal five-label words through length thirteen are listed in the replay. This assertion about thirteen is on five labels; the global twelve-length assertion has no alphabet-size bound.
- Despite being the shortest physical exception, the **same** \(W\) can be realized at the consecutive geometric observations \(1,R,\ldots,R^{11}\) for **every real \(R>1\)**. However it is infeasible at the irregular clock \(t_0=0,\ t_{i+1}-t_i=B^{e_i}\), with
\[
             (e_i)=(10,8,4,5,6,1,7,3,2,9,0)
\]
for **every real \(B\ge4\)**.

Thus even the entire continuum of consecutive geometric clocks, not just arbitrarily large ratios or one numerical test, cannot decide physical universality. The shortest actual obstruction is strictly smaller than the seven-letter 25-observation example. We restrict to DS3 words because violations of the pairwise DS3 condition are the trivial shorter impossibilities.

## Five-label small-length completeness via actual selector reductions

Use the preceding complete four-label physical language theorem: every ordered DS3 word with at most four labels is realizable at any increasing real clocks, including adjacent repeated observations of any requested run.

Given a five-label DS3 word, partition its labels into between two and four nonempty groups. If after mapping labels to group names and compressing adjacent repeats the macro word is DS3, the physical bank exists at all requested times, even after repeat expansions. Indeed the macro word has at most four groups. Each group's projected child word also has at most four labels and is DS3 after compressing; discarding all other labels cannot introduce an alternating subsequence not present in the original. Choose actual macro polynomials \(P_g\) and within-group polynomials \(q_{g,a}\) at their respective complete observation stocks, including all repeats. Set \(F_a=P_g+\epsilon q_{g,a}\). A sufficiently small positive \(\epsilon\) preserves the finite collection of strict macro margins while realizing the child comparisons exactly. This is a true common-bank construction. The resulting polynomial degree stays at most three, and \(\epsilon\) can depend on the clocks. This test needs no numerical synchronization of macro and child clocks.

A complete canonical five-label DS3 DFS (pair projection run counts at most four) regenerates 17,421 words. Independently explore all restricted-growth partitions of these five labels into two through four groups; for each group macro projection check the defining DS3 pair condition. This suffices for 17,189 words. A further 62 are accepted by the support-robust interval-priority criterion of the moment-flow reduction; this second criterion guarantees arbitrary single-observation schedules without needing repeat robustness. The remainder has 170 words, but the magic of the finite short-length classification is that the shortest is precisely \(W\) of length twelve. For length thirteen there are six further residuals; there are also four priority-only length-thirteen words. In particular **every** five-label word of length at most eleven, and every other length-twelve word, passes the physical selector construction itself. No use of priority-only robustness under repeat expansions is needed there.

For each of the seven residual words through length thirteen a real integer-clock positive Farkas certificate is embedded in the checker. Thus the classification through that length is exact, not a failure to find a group partition. Each of the six length-thirteen residuals except \(0120302414234\) contains a renamed copy of \(W\) as a subsequence; the replay explicitly verifies the embeddings and shows both minimal patterns. For the latter, no proper compressed subsequence can be a shorter exception because \(W\) does not embed. The 163 longer words left outside the two positive recognition criteria are not generally classified here.

## Why no other alphabet size can produce a shorter or second same-length exception

At most four labels are handled by the independent complete four-label theorem, including repeats. If a compressed adjacent-distinct word of length at most eleven has at least six labels, some occurs only once. Separate that label from all the other labels; the resulting binary membership word has at most two switches, even after expanding any run by repeated observations. The exact low-cut decomposition therefore reduces the problem to a single-label bank and a shorter projected/compressed DS3 word at the original retained times. Induction on the compressed length proves physical universality, using the five-label short cases and retaining repeats throughout.

At length twelve and at least seven labels there is again a singleton. With six labels either there is a singleton or all labels occur exactly twice. In the latter case take the label of the first winner. Its two runs occupy the beginning and at most one other position, so the binary group membership changes at most three times. The remaining compressed projection has length at most ten. The same separator plus induction proves physical universality even with repeated observations. This leaves precisely the five-label residual \(W\). This argument is structural, not an enumeration over alphabet sizes.

## Exact obstruction on a whole irregular gap family

Gauge label 0's polynomial to zero; the other four cubic coefficient blocks give sixteen columns. A comparison row at observation \(i\) consists of plus and minus copies of \((1,t_i,t_i^2,t_i^3)\) for the winner and one rival, omitting the gauge block. Enumerate rivals in increasing label order and observations in increasing index order.

For \(W\), use the seventeen row IDs (zero based) embedded in the manifest. With \(t_i=\sum_{j<i}B^{e_j}\), the signed maximal minors of this \(17\times16\) matrix form a polynomial dependence. To reconstruct the cofactors exactly, evaluate at the integer \(Q=2^{256}\) and decode balanced base-\(Q\) digits. A polynomial entry at \(B=1\) has coefficient absolute sum at most \(11^3\), so each order-at-most-17 determinant's coefficient absolute sum is bounded by \(17!(11^3)^{17}<Q/2\). This bounds every coefficient even in all relevant bordered dependence checks. Hence the polynomial reconstruction is injective and exact. Orient the cofactors by a common sign at \(B=4\), divide each by powers of \(B\) and \(B-1\) (strictly positive here), and shift \(B=4+u\). Every resulting coefficient is nonnegative and each constant strictly positive. The checker verifies all 1,695 shifted coefficients, with raw determinant degree at most 177, and directly checks annihilation of **all** sixteen coefficient columns. Therefore the resulting strictly positive weights give a genuine contradiction to simultaneous strict comparisons for every real \(B\ge4\), not merely for the integer clock used to discover them. The other six small bad words use independently checked explicit integer-clock supports.

## Positive geometric clocks for the very same word

At \(t_i=R^i\) choose two actual 16-row bases of the \(48\times16\) strict comparison matrix, specified by row IDs. For a basis matrix \(M\), set the score coefficient vector to the signed Cramer determinants \(\sigma\det M_j\), replacing column \(j\) by ones. Choose a common \(\sigma\) by the determinant sign at a rational representative. No division is needed. Every desired strict margin, including all the comparisons outside the basis, is a bordered signed monomial determinant of order at most 17. Balanced-base reconstruction at \(2^{80}>2\cdot17!\) is therefore exact (as in the earlier geometric-clock packages).

For the first basis, strip powers of \(R\) and \(R-1\), and check positive endpoint coefficients and nonnegative interior coefficients after the Bernstein transform on \([1,3/2]\). A possible removed \(R-1\) factor only omits \(R=1\) itself. All 48 margins are strictly positive on \(1<R\le3/2\) (2,557 transformed coefficient checks, after identical polynomials are deduplicated). For the second basis, strip the same positive factors and shift \(R=(3+u)/2\), clearing positive denominators. All 48 margin polynomials have nonnegative shifted coefficients and positive constants, giving every real \(R\ge3/2\) (3,263 coefficients). Thus a single prescribed sequence of winner labels admits an actual polynomial bank at *every* consecutive geometric-clock ratio. The two real time families in this theorem are not interchangeable by simple increases of their common ratio.

Run `node check.mjs` (Node 18+, no packages). `results.jsonl` records the full small inventory, exact literal negative witnesses, interval-wide negative family, and interval-wide positive geometric families. The proof intentionally does not claim all long five-label words classified, or that a common actual irregular clock must destroy all long words.
