# C7: a DS2 block followed by a partial permutation is always weakly cubic

## Theorem

Let \(W=L\,R\) be a DS(3) word on \(n\) labels. Suppose \(L\) is DS(2) (no \(ABAB\) subsequence of two distinct labels) and \(R\) is a partial permutation (no repeated label). Either block may be empty, and labels need not appear in both. Then \(W\) has a strict rational cubic sampled realization, with the two blocks lying in arbitrarily small disjoint neighborhoods of any prescribed two increasing rational centers. One can use \(O(\log(n+1))\)-bit coefficients and sample times for fixed centers. The time-reversed statement (permutation prefix and DS2 suffix) follows by reversing time.

Unlike the four-partial-permutation theorem this allows a label to occur arbitrarily many times, even \(n+1\), and covers a separate natural linear-complexity word class. It permits physical local clone substitution at two sample occurrences of an old label. It does not assert realizability of all words split into two DS(2) blocks, nor of all DS(3) words.

## 1. Laminar DS2 spans and completion

For each label in \(L\), let its span be its first-to-last position interval. Two such intervals are either disjoint or properly nested: a crossing would exhibit \(ABAB\). Moreover, if \(B\)'s span lies strictly inside the span of \(A\), \(B\)'s span lies between two successive occurrences of \(A\); an intervening \(A\) would give \(ABAB\) using the first \(A\) preceding the span of \(B\). Thus the spans form a laminar rooted forest with labels as its nodes. Descendant labels are nested inside their ancestor's span.

When both \(A,B\) appear in \(R\) and \(A\)'s span in \(L\) contains \(B\)'s, their first block projection is \(ABA\). Their order in the right permutation must be \(A\) before \(B\); otherwise concatenating with \(BA\) yields \(ABABA\), forbidden.

Complete the left word by placing every label found only in \(R\) once at its beginning as a new singleton root. Complete the right permutation by inserting any label only in \(L\), obtaining a full permutation that respects both the old right order and every laminar ancestor-before-descendant relation. Such a linear extension exists: the ancestor relation is a partial order, and no two old right labels related by ancestry have opposite prescribed right order, as just proved. More explicitly, the union of directed parent-before-child edges and the chain on original right labels is acyclic, since each parent-path between two original right labels agrees with their chain; a cycle containing a chain edge would require some parent-path jumping backward between two chain labels. A cycle without chain edges is impossible in a forest.

Denote the augmented words by \(L^*,R^*\). If desired, the completed word also satisfies DS(3): a pair in \(L^*\) has either disjoint spans (two-run projection), or nested spans (three-run projection, ancestor outside); the completed right order agrees with ancestor-first and adds at most one run in the latter case. But the proof below only needs the ancestor-first order. At the end delete the extra sample times, keeping every actual polynomial. All retained strict winners remain strict.

Assign each label a distinct integer \(\alpha_i\in\{1,\ldots,n\}\) in the increasing order of the completed right permutation. Then every strict descendant has larger \(\alpha\) than its ancestor.

## 2. A quadratic lemma with prescribed curvatures

**Lemma.** For any DS(2) word \(S\) with distinct rational curvatures \(\alpha_i\) increasing along strict ancestry in its laminar-span forest, there are rational quadratics \(q_i(s)=\alpha_i s^2+\beta_i s+\gamma_i\) that strictly realize \(S\) at the uniformly spaced samples \(s_h=(h+1)/(m+1)\), \(h=0,\ldots,m-1\), where \(m=|S|\).

Choose first the root quadratics. Order roots by their disjoint span intervals from left to right. Choose affine lines with strictly decreasing unit-spaced slopes and adjacent intersections exactly halfway between the last sample of one root span and the first sample of the next. The root order line comparison at every sample in a given root's interval is strict, with gap at least \(1/[2(m+1)]\) against every other root, by telescoping adjacent line comparisons. Let the preliminary root quadratic be \(\alpha_i s^2\) plus a sufficiently large common positive multiple of its line. The bounded curvature differences over \(s\in[0,1]\) are overwhelmed by the line margin, so each root wins strictly at all samples of its entire span against the other roots. For integer \(\alpha_i\in[1,n]\) the explicit multiplier \(4(n+1)(m+1)\) suffices.

For a nonroot label \(i\) with parent \(p\), choose its span interval boundaries at half a sample gap before the first occurrence and half a sample gap after its last. Write the midpoint as \(b_i\) and half-width as \(\rho_i\). The child quadratic is
\[
 q_i(s)=q_p(s)+(\alpha_i-\alpha_p)\big((s-b_i)^2-\rho_i^2\big).
\]
It has the exact requested leading coefficient, is strictly below its parent at every sample within its span, and strictly above its parent at every sample outside its span. Its descendants have span intervals contained in this interval. The polynomial differences on a path of descendants telescope.

For a sample belonging to label \(i\), each strict ancestor loses by summing the negative well differences on the path from that ancestor to \(i\). Each strict descendant has a sum of positive wells, as its span excludes the sample. Comparing in two different subtrees below a lowest common ancestor, the path to \(i\) uses only negative wells, the other path only positive wells. For labels in different root trees, compare the strict root inequalities first; the corresponding path increments have the same appropriate signs. Thus every original sample has its required unique quadratic winner. This proves the lemma for arbitrary leaf/forest sizes, not only a recursive heuristic.

In the integer curvature case, every nonzero well difference at any of the stock samples has magnitude at least \(1/[4(m+1)^2]\), because both distances to the interval boundaries are at least half a sample gap and \(\alpha_i-\alpha_p\ge1\). The strict root gap is larger. Hence the minimum actual quadratic winner gap is at least \(1/[4(m+1)^2]\). All sample coordinates, well parameters, and root-line intercepts have common polynomial denominator; the coefficients have polynomial magnitudes when the curvatures are integers in \([1,n]\), since parent curvature jumps telescope along paths. This gives \(O(\log(n+m))\)-bit data. Applied to \(L^*\), \(m\le2n-1\) after compressing adjacent repeats (the standard elementary DS2 bound by its laminar forest); with artificial singleton roots the same bound holds. If a word includes intentional adjacent duplicate samples, they can be supplied by arbitrarily close rational copies inside the strict interval; the theorem's usual compressed-word bit statement is unchanged.

## 3. Actual cubic gluing of one quadratic and one linear band

Let the quadratics from the lemma for \(L^*\) be \(q_i(s)=\alpha_i s^2+\beta_i s+\gamma_i\). Put \(a_i=-\alpha_i\). In the completed right permutation the \(a_i\) are strictly decreasing. Choose affine intercepts \(h_i\) so that the lines \(a_i s+h_i\) have successive intersections at \(1,2,\ldots,n-1\); e.g. if \(i\) is the zero-based position its intercept is \(i(i+1)/2\). Their strict sampled winners in that order are at \(u_i=i+1/2\), with minimum gap \(1/2\).

Define
\[
 B_i(t)=\beta_i t+(h_i-\beta_i)t^2,\qquad
 P_i(t)=a_i t^2(t-1)+\delta B_i(t)+\delta^2\gamma_i .
\]
These actual polynomials have degree at most three. For the left samples \(t=\delta s\), exactly
\[
 \delta^{-2}P_i(\delta s)
 =q_i(s)+\delta\left[a_i s^3+(h_i-\beta_i)s^2\right].
\]
For the right samples \(t=1+\delta u\), exactly
\[
 \delta^{-1}P_i(1+\delta u)
 =a_i u+h_i
 +\delta\left[2a_i u^2+(2h_i-\beta_i)u+\gamma_i\right]
 +\delta^2\left[a_i u^3+(h_i-\beta_i)u^2\right].
\]
Thus for sufficiently small positive rational \(\delta\), every left quadratic sample and every right affine sample remains the unique winner of the genuine cubic bank. The bands are disjoint and ordered. Removing the artificial left/right samples leaves exactly the requested word. No requirement that unseen portions between sampled times already be the desired word is imposed.

A finite explicit precision follows from the displays. Let \(M\ge1\) bound all \(|a_i|,|\beta_i|,|\gamma_i|,|h_i|\), and \(G\) denote the minimum strict quadratic winner gap (use 1 if there is no comparison). One may take
\[
 \delta=\frac1{\left\lceil\max\{4(n+1),\,100M(n+1)^3/\min(1,G)\}\right\rceil}.
\]
The left scaled error per polynomial is at most \(3M\delta\). The right scaled error for \(0<u<n\) and \(\delta\le1\) is at most \(10M(n+1)^3\delta\). Comparing two polynomials cannot close a strict quadratic gap of size at least \(G\) or a line gap at least \(1/2\). Since all \(M,G^{-1}\) are polynomially bounded in \(n\) for the preceding explicit quadratics, the integer denominator for \(\delta\) is polynomial; similarly all rational polynomial data and the sample times have \(O(\log(n+1))\) bits. Arbitrary increasing rational centers follow by an affine change of the time variable, and arbitrarily small bands by further decreasing \(\delta\).

For local substitution into an existing weak cubic word in which label \(X\) has at most two specified strict sample occurrences and no other retained occurrences, place these two bands near the old sample centers, and replace \(p_X\) by \(p_X+\epsilon P_i\) on a fresh alphabet. With the band widths sufficiently small the original \(X\)-margin comparison remains strict throughout each narrow band. Then a sufficiently small positive rational \(\epsilon\) preserves all old-other strict sample victories elsewhere and all comparisons against the fresh family at its intended samples; inside the fresh family the common \(p_X\) cancels. The operation is exact weak cubic replacement, even when \(L\) contains many repeats of a fresh label.

## 4. Replay

The companion check.py enumerates all canonical DS3 words through four labels and every cut satisfying the DS2/permutation requirement. It completes the laminar word and the right permutation, constructs the rational root lines and nested wells, and independently verifies all quadratic winner gaps. Then it uses the displayed finite scale for literal cubics and evaluates all strict comparisons as homogeneous integer powers with a common positive coefficient denominator. Additional random forest words and stars through 128 labels test much larger repetition counts (a single label appears \(n+1\) times in the star plus permutation).

For insertion-maximal DS3 words covered by this theorem, the earlier general maximal weak-to-literal bridge transfers the weak construction to the exact whole-axis word after tiny generic rational perturbation. No upper bound on all possible words or all marked-pair schedules is asserted.
