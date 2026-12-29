# C7: directed Davenport–Schinzel charge by cubic leading families, exact sharp run bound for two leading classes

This is a new structural result for the equal-width-pair problem, different from c7-bulk-family-run-bound (which groups by both cubic and quadratic coefficients). This time only the cubic coefficient matters, and quadratic coefficients can all differ within a group. The result handles weak top ties and tangential strict-run interruptions.

## 1. Statement

Let N be the number of old real cubic scores of degree at most three, and let g count their distinct cubic coefficients (coefficient zero is allowed). Then the number of maximal strict-winning intervals on the whole axis satisfies
\[
\boxed{L_{\rm strict}\le(g+1)N-g.}
\]
In particular if there are exactly two cubic leading coefficient values,
\[
\boxed{L_{\rm strict}\le3N-2,\qquad M_{\rm pair}\le\lceil(3N-4)/2\rceil.}
\]
The latter uses only the requirement of disjoint closed spans of the selected finite old runs and thus holds for all real constant offsets, equal-width displacements, and even without requiring equal widths.

The old-run bound for two leading classes is sharp for every N>=2, realized by rational cubics, as proved constructively in section 5. This is not a sharpness claim about the pairing bound. It shows that more than two distinct cubic coefficients are needed to exceed asymptotically 3/2 pairs per label, if such a construction exists. When g=1 the elementary quadratic-class word bound gives 2N−1, coinciding with the first formula.

## 2. Directed alternation law, including tangencies

Remove exact duplicate score functions for the purpose of an upper bound. An originally strict winner could not be one of multiple identical copies, so merging duplicates cannot delete an originally strict winning interval. Let N'<=N denote the number of distinct functions.

Construct an auxiliary sparse word W as follows. Use one label sample from the interior of each maximal strict-winning interval. For a strict-winning interval followed by the same label's next strict interval separated solely by a tangential top tie at an isolated time, insert one other label which attains the common maximum at that time. This is possible because the strict interval was interrupted. Choose the corresponding real times in strictly increasing order. All chosen labels are weak upper winners at their sampled times, and the inserted ones ensure W has no equal neighbors. Distinct polynomial functions have only finitely many pair ties, so these are all possible interruptions. Hence \(L_{\rm strict}\le|W|\).

For any two distinct labels, their polynomial difference has a finite sign pattern. Replace each real root of multiplicity r conceptually by r successive sign flips at that same parameter, with the correct actual sign before and after (even multiplicity returns to the initial sign). This expanded alternating binary sign word has at most deg(q)+1 runs. A weak sign assignment at a sampled root can choose either sign among the microstates of that root, since at least one flip occurs. At strictly increasing sampled times there is at most one entry per root, so the weak pair-projection sequence embeds, in order, into the expanded sign word. Consequently after contracting equal neighbors it has at most deg(q)+1 runs. If the difference has degree three and the pair projection has length four, it must use all three available flips and have the actual signs at the two infinite tails.

In particular:

* Within one group of equal cubic coefficient the difference has degree at most two; the projected word has no ABAB.
* For two labels a,b with cubic coefficient of a strictly greater than that of b, their difference is positive far to the right and negative far to the left. Thus a four-run pair projection must be exactly b,a,b,a. The projected subsequence a,b,a,b is forbidden. This **directed** condition is stronger than merely the order-three alternating bound.

The argument accounts explicitly for all possible tangential interruptions and weak inserted labels; no generic perturbation or simple-switch assumption is used.

## 3. Charge all extra suppressed occurrences to distinct endpoints

For each leading-coefficient group G of size n_G, project W to G and suppress repeats; call the resulting sparse word W_G. Its two-label projections satisfy the order-two condition, so
\[
|W_G|\le2n_G-1.
\]
An elementary proof of this standard bound is by induction: if the first letter occurs k times, every other letter occurs in at most one of the k gaps following its consecutive occurrences, including the final suffix (otherwise first-letter,other,first-letter,other occurs). The k−1 internal gaps are nonempty. Summing the inductive bounds 2m−1 over their disjoint alphabets gives at most 2(n_G−1)−(k−1) other entries; adding k gives 2n_G−1.

Let E_G be the number of occurrences suppressed when projecting W to G. Each such suppression corresponds to a consecutive equal pair a,a of entries in the uncontracted group projection, enclosing a nonempty contiguous gap of labels from outside G in W. These gaps are disjoint for the one specified group G.

Choose any label b in such a gap. If its cubic coefficient is lower than a's, b can have no occurrence after the closing a, since that would exhibit forbidden a,b,a,b. Thus this gap contains b's last occurrence. If b's cubic coefficient is higher than a's, b can have no occurrence before the opening a, again by forbidden b,a,b,a with the higher-leading letter first; the gap contains b's first occurrence. For fixed G and fixed b the relevant endpoint type (first or last) is fixed.

Hence distinct suppressed gaps for G may be charged to distinct labels outside G: if the same b were chosen for two of its disjoint gaps, both would have to contain the same fixed first or last occurrence. Therefore
\[
E_G\le N'-n_G.
\]
Summing over all groups,
\[
\begin{split}
|W|&=\sum_G(|W_G|+E_G)\\
&\le2N'-g+\sum_G(N'-n_G)\\
&=(g+1)N'-g\le(g+1)N-g,
\end{split}
\]
as required.

For two leading groups A (higher) and B (lower), the extras in the A projection are charged specifically to distinct last occurrences of B labels, and those in the B projection to distinct first occurrences of A labels. This gives \(|W|\le (2N_A-1)+(2N_B-1)+N_A+N_B=3N-2\).

## 4. From runs to disjoint paired windows

After merging duplicates, the two infinite tails belong to actual (distinct-class) global winner runs. All finite old runs selected for pairs are among the bounded strict-winning runs in this merged bank. Originally coincident labels cannot be strict winners, so they cannot create additional candidates. Consecutive selected strict intervals sharing an endpoint cannot have disjoint closed union spans. With L runs on the whole axis, at most \(\lceil(L-2)/2\rceil\) finite runs can be selected in this way. Any intervals where the original bank has no strict winner because of coincident scores can only remove candidates from the merged bank. Thus the displayed bound for g=2 follows, independent of the new offset envelope.

## 5. Exact sharp old-run construction for two leading classes

Let k=N−1>=1. Take one background label B=0 (cubic coefficient zero) and k foreground scores, all with the same positive cubic coefficient,
\[
A_i(t)=\varepsilon t^3-s_i^2(t-3i)^2+1/4,\quad i=1,\ldots,k,
\qquad
\varepsilon=\frac1{1000(k+1)^4},\quad
\delta=\frac{\varepsilon}{100(k+1)},\quad
s_i=1+\delta i^2.
\]
These are rational and have exactly two distinct cubic coefficients.

At each t=3i, A_i is strictly above B and every other foreground score; the latter have the same cubic and constant bump height but quadratic losses at least nine. At t=2, at each midpoint between consecutive 3i, and at t=3k+1, the closest center distance is at least one, the foreground quadratic loss is at least one, and the common cubic term is less than \(27(k+1)^3/[1000(k+1)^4]<1/10\). Thus B is strictly winning at all these probes. The early sequence already contains
\[
 B,A_1,B,A_2,\ldots,B,A_k,B
\]
as a strict-winner subsequence, of length 2k+1.

For t>=3/epsilon all foreground scores are strictly positive (s_i²<2, 0<3i<t, so the cubic term is at least 3t² and each quadratic loss is less than 2t²). Their common cubic and bump constants mean the winner is exactly the minimizer of the positive affine line scores \(s_i(t-3i)\). Adjacent line crossings for i,i+1 occur at
\[
T_i=3i+\frac{3s_{i+1}}{\delta(2i+1)}.
\]
For i=1,...,k−2 these are strictly decreasing as i increases. Indeed
\[
(T_i-T_{i+1})/3=\frac{2}{\delta(2i+1)(2i+3)}-1+
\frac{(i+1)^2}{2i+1}-\frac{(i+2)^2}{2i+3}>0,
\]
because the last two terms' fractional difference is greater than −1/2 and the first term is greater than 3/2 with the displayed tiny delta. If k>=2 the smallest crossing T_{k−1} is greater than \(3/(\delta(2k-1))>3/\varepsilon\). For t between 3/epsilon and T_{k−1}, every line with successively larger index is lower, so k wins. Between T_j and T_{j−1} for j=k−1,...,2, the lines decrease until index j and increase thereafter, by their adjacent crossing order; hence j is the unique minimizer. Beyond T_1 the unique minimizer is 1. For k=1 the single foreground is already strictly winning in the large-t tail.

Thus the early strict winner sequence can be followed at strictly increasing times by the k tail winners A_k,A_{k−1},...,A_1, yielding at least \(2k+1+k=3k+1=3N-2\) strict intervals. The proved upper bound gives exact equality and in particular shows no additional strict intervals are hidden. This construction has rational coefficients and does not rely on infinitesimal limiting polynomials.

All its tail switches lie far to the right of the early bumps; the coefficient precision is polynomially bounded in k, as are the root scales from these formulas. No equal-width shifting assertion is made for this sharp-run family.

## 6. Exact finite control

The replay independently isolates all pair-polynomial roots by irreducible rational factors and disjoint rational root intervals (the same arithmetic technique as c7-bulk-family-run-bound). It computes strict winners on all complementary cells and inserts a literal other tied upper winner at each tangential top interruption. It checks every contracted projected pair's order-two or directed-order-three restriction, every group-projected word bound, and every individual endpoint charge for a suppressed repeated group occurrence. It includes random multi-leading banks, deliberately constructed weak tie examples (including multiple ties at the same root), and verifies all whole-axis runs of the exact sharp two-leading construction for a range of N.

The theorem restricts the old envelope using only the number of distinct cubic coefficients. The known unrestricted cubic-envelope superlinear word length necessarily involves a growing number of distinct cubic coefficients, consistent with this result.
