# A symmetric block-of-two DHJ tangent architecture

This packet develops a genuinely nonalternating two-level tangent stock for the established five-dimensional auxiliary-edge blocker. It preserves the original density-Hales--Jewett designated facets and the exclusion of original-only five-vertex supports. The alphabet has controlled additional collinear macro lines, including short four-point lines, rather than assuming the old generic-letter collinearity property survives the new symmetries. It does not eliminate all residual mixed triangle-plus-auxiliary-edge simplex facets; the unrestricted five-dimensional problem remains open.

A monotone contiguous assignment of the two tangent levels does not suffice: a concrete exact counterexample to that attempted modification is included below.

## 1. Constrained alphabet, and its exact ratio rigidity

Let \(k=4m\) with \(m\ge6\); write \(b=2m\) for the number of letter blocks of size two. Choose positive real parameters \(g,h_1,\ldots,h_m\), and extend the gap list by \(h_\ell=h_{b-\ell}\) for \(m<\ell<b\). Define
\[
 S_0=0,\quad S_{j+1}=S_j+g+h_{j+1},\qquad
 \theta_{2j+\varepsilon}=S_j+\varepsilon g
 \quad(0\le j<b,\ \varepsilon=0,1).
\]
The alphabet is increasing. Give its letters the bit
\[
 f(2j+\varepsilon)=(j+\varepsilon)\bmod2 .
\]
The bit sequence is \(0,1,1,0,0,1,1,0,\ldots,1,1,0\): a symmetric block-of-two pattern, with single endpoint zeros, not the alternating pattern. Reflection of the alphabet about its midpoint sends index \(i\) to \(k-1-i\), preserves the bit (since both block and within-block parity flip), and preserves the gap list.

First treat \(g,h_1,\ldots,h_m\) as algebraically independent parameters. Each positive letter interval difference is a nonnegative integral linear form in them. It is primitive: if its gap interval includes the unique central gap \(h_m\), that coefficient is one; otherwise every internal-gap variable has coefficient at most one, since the repeated occurrences of an \(h_\ell\) are on opposite sides of \(h_m\). An interval with no internal gap is exactly one \(g\), within a block. Also any two adjacent nonempty interval differences, corresponding to a strictly increasing triple of letters, are not proportional. If their union crosses the central gap, exactly one contains its unique variable \(h_m\). Otherwise their internal-gap variable supports on the same half of the alphabet are disjoint; both could have no internal gap only if two consecutive alphabet gaps were both \(g\), which is impossible.

If two increasing letter triples have the same ratio of successive positive differences \(L/R=L'/R'\), unique factorization of linear polynomials gives \(L'=\lambda L,\ R'=\lambda R\), because \(L,R\) are not proportional. Primitivity and positivity imply \(\lambda=1\). Thus the two interval-difference linear forms agree individually.

For letters in different blocks \(i<j\), the coefficient of \(g\) in their difference is \(j-i+\varepsilon_j-\varepsilon_i\), and their multiset of internal gaps is \(h_{i+1},\ldots,h_j\). This multiset determines the block interval \((i,j)\) up to reflection \((b-1-j,b-1-i)\). Indeed if it does not include the central gap, the unique internal indices on one side are a consecutive interval determining its endpoints, with the only ambiguity a reflection to the other side. If it includes the central gap, the counts two and one of the successive symmetric internal variables determine the two reach lengths on either side, as an unordered pair, so again only reflection is possible.

Now consider three strictly increasing letters in different blocks \(i<j<l\), so both consecutive differences cross block boundaries. Each of the two block intervals is determined by the respective gap coefficient multiset up to reflection. The shared middle block forces the same three block indices in the other triple. In detail, the first interval reflected and the second unchanged can have a common middle block only if \(b-1-i=j\), in which case reflecting the first interval did not change it; the symmetric argument treats only the second reflected. Both reflected would require \(i=l\), impossible. The \(g\) coefficient agreement then says all three within-block bits have changed by one common additive amount. This amount is zero, or is \(+1\) if all three original positions are first-in-block, or \(-1\) if all are second-in-block. Thus the other triple consists of identical positions, or of the corresponding translate by \(g\) or \(-g\) across the blocks.

If a triple uses only two blocks, exactly one successive interval is pure \(g\) (the two positions of one block); the other interval crosses block boundaries. The corresponding other triple must contain the analogous same-side double-block pair and one position in another block. The cross-block interval can be identical or have its block indices reflected, by the preceding multiset argument. Its \(g\) coefficient fixes the within-block position of the single letter, because the double-block pair already fixes both of its positions. Consequently the triple can be extended to four positions by including the missing second letter of its other block. The extension uses the same translation of all four letter values as the original three: the distance between the block starts was identical, and the within-block gap is \(g\) everywhere.

All these ratio assertions are about polynomial identities in the independent variables. There are only finitely many possible triples and pairs of triples. We may choose positive rational values of the parameters outside all the nonzero polynomial zero sets for their unintended ratio equalities, and also outside any unintended equality of a letter interval difference to \(g\). This preserves every asserted equality and excludes all accidental others. In particular the only distinct letters differing by exactly \(g\) are the two positions in a block.

## 2. Every rich macro line in the actual DHJ stock

Take the standard word stock \([k]^H\) with coordinates given by these real (or chosen rational) letter values. Project generically linearly into the plane. There are finitely many pairs and triples: the projection can be chosen to give distinct points and to preserve noncollinearity of every original noncollinear triple, by avoiding the corresponding nonzero polynomial zero sets. Thus every projected line through at least three macro labels comes from the intersection of an actual affine line in the original word-coordinate space with the word stock.

Choose one varying coordinate as line parameter. All other varying coordinates are affine functions of this parameter. Reflect any coordinate with decreasing dependence, using the alphabet's exact reflection, so they become increasing; the reflection preserves \(f\). The ratios of successive differences on any three collinear word labels are identical across the varying coordinates. By Section 1 these difference lengths actually agree (after reflection), so each varying coordinate is a translate of the parameter coordinate.

There are precisely three kinds of lines with at least three macro labels.

* If three parameter letters occupy three distinct blocks, the triple rigidity says each varying coordinate has the same three block indices and either the identical positions or one common within-block change. Thus all translations are zero if that triple includes both within-block positions. If all translations are zero, the line extends to the full \(k\) letters. Otherwise the parameter letters are all in the same within-block position, and at least one other coordinate translates by \(g\) or by \(-g\); the allowed parameter domain then consists of exactly all letters of that one within-block parity, since those are precisely the letters for which that translation stays in the alphabet. This gives a line of exactly \(k/2\) macro labels.
* If the selected three parameter letters occupy only two blocks, the preceding extension argument applies in each varying coordinate, including any that reflect its block interval. Consequently the missing fourth letter position of the two parameter blocks gives another actual word on the very same affine line. If the line contains a parameter letter of a third block, use the first case with a three-block triple; the existing double-block pair has both within-block positions, so it cannot be the parity-subset case. Otherwise the line consists of exactly the four letters of the two blocks.

Thus no macro line of exactly three labels remains. All lines through at least three macro labels have length \(k,k/2\), or four. Standard combinatorial lines are of the full \(k\) kind; there can be additional full lines with reflected coordinates.

Choose positive rational weights \(\lambda_j\) with sum below \(1/4\) such that every signed nonempty subset sum is nonzero, for example sufficiently scaled distinct powers of \(1/3\). Set \(u_w=\sum_j\lambda_j f(w_j)\). Along any classified line, a varying coordinate's bit sequence is either the parameter bit sequence or its complement: in a full line reflection preserves the bit, in a parity line a within-block translation complements the bit, and in a four-label line reflection of the block interval either preserves both block parities or complements both (according as the two block indices differ in parity or not), while preserving within-block positions. Fixed coordinates contribute constants. The total varying signed sum of weights is nonzero. Consequently the line has exactly two tangent levels \(U<V\) in \([0,1/4)\). They occur in these patterns, up to interchanging the two names or reversing the order along the line:

* full \(k\): the symmetric block-of-two pattern \(0,1,1,0,0,1,1,0,\ldots,1,1,0\), with \(k/2\ge12\) labels of each level;
* half \(k/2\): alternating bits with \(k/4=m\ge6\) labels of each level;
* short four: alternating bits \(0,1,0,1\), or the symmetric two-block pattern \(0,1,1,0\), with two labels of each level. The first and last gaps of a short line are equal to \(g\) up to the common affine line-coordinate scale.

Two elementary geometric features will be used: for every adjacent same-level pair in the *complete* ordered line, the nearest labels of the opposite level on its left and right are both present and equidistant from that pair's endpoints. (These adjacent pairs in a full line are the two equal bits across a block boundary, and their exterior neighboring gaps are both \(g\); in an alternating line there are none.) Also, if the two extremes of a complete line belong to one level, the opposite-level positions are invariant under reflection about their midpoint. For the full line this follows from the alphabet reflection; for the short nonalternating line the two outside gaps agree; alternating even-length lines have extremes of different levels.

## 3. The established geometric guard model

Use the same physical tangent-Veronese sites and endpoint/midpoint/covariance guards as in the preceding T2335 and two-level alternating blocker packets. A macro site \(p_i\) with tangent parameter \(u_i\) supplies suffix layers \(1,\ldots,M\), \(M\ge6\), in the common transverse direction \(d\) and small scale \(\delta>0\). Choose \(d\) nonparallel to all macro differences, and choose \(\delta\) sufficiently small after all finite macro/level data.

We recall only the already proved pair-guard consequences used here. A supporting functional having original contacts has nonnegative transverse quadratic coefficient \(C\); if zero, it exposes every suffix of some contacted macro, giving at least six original vertices. Otherwise normalize \(C=1\). Every two original contacts have suffix difference at most one, and if at least three distinct contacted macros occur, they lie on a common rich macro line. In adapted scaled coordinates \((s,t)\) for such a line with transverse step \(\delta d\), the original evaluation is that of
\[
 Q(s,t)=A_0(s)+t^2+(a s+b_0)t,\qquad \deg A_0\le2,\qquad a=O(\delta).
\]
These consequences used only bounded \(|u_i|<1/4\), not their alternation or distinctness. All constants here can depend on the finite macro stock, and one sufficiently small \(\delta\) meets every finite line condition.

The designated original combinatorial lines at each single suffix still give strict supporting squared-line functionals, with no auxiliary contact. Their row homogeneous coordinate span \((1,s,s^2,u,su)\) has rank five: if \(A(s)+D(s)u\) vanishes on the row, with \(\deg A\le2,\deg D\le1\), each of the two level groups has at least three distinct positions, hence both \(A+UD\) and \(A+VD\) vanish identically; subtraction gives \(D=A=0\). Every original point is a vertex, since it lies on a designated row facet and its distinct \(s\) position is uniquely exposed there by \(s^2-2s_i s\). The density-Hales--Jewett transversal bound on the disjoint original suffix copies is unchanged.

## 4. Five-original contact exclusion: threshold slopes and symmetry

If all original contacts are at one suffix, on a fixed level along a rich line their evaluated score is a polynomial of degree at most two in \(s\). Three distinct contacts force the entire level to be exposed. On a full or half line this already supplies at least six; on a four-label line there are at most four original labels at a single suffix. Since five contacts with \(C>0\) and adjacent suffixes require at least three macros, the preceding line classification applies in all remaining cases.

Suppose both adjacent suffixes occur. Recenter \(v=t-t_0\in\{0,1\}\), absorbing affine/quadratic terms into \(A(s),b\). A tangent label of level \(U\) has evaluation
\[
 A(s)+v^2+(a s+b)(v+U)+2vU,\qquad
 \beta(s)=1+b+a s.
\]
Equivalently both suffix rows being nonnegative means
\[
 A(s)\ge F_U(\beta(s)),\qquad
 F_U(\beta)=|U+\beta/2|-\beta U-\beta/2.
\]
A zero at either suffix requires equality and chooses the minimizing suffix; their difference is \(\beta+2U\). A macro can contribute two zeros only if \(\beta(s)=-2U\).

Let \(\omega=|a|(s_{\max}-s_{\min})\). It tends to zero. A level has a threshold if \(\beta(s)+2U=0\) somewhere in the complete closed real macro-coordinate segment. The threshold values of the two levels differ by \(2\Delta\), \(\Delta=|V-U|>0\), so for \(\omega<\Delta/10\) at most one level has a threshold. If neither does, each level has one fixed preferred suffix, and three distinct contacts at that suffix expose its whole level. The long-line levels each have at least six labels; the short-line stock has at most four distinct macros. Thus no exact five arises here.

Suppose level \(U\) has a threshold, and denote the other level \(V\). At \(\beta_*=-2U\), we have
\[
 F_V(\beta_*)-F_U(\beta_*)=|V-U|-\beta_*(V-U)>\Delta/2 .
\]
Each \(F\) is Lipschitz with constant at most \(3/2\). Throughout the segment \(\beta(s)\) is within \(\omega\) of \(\beta_*\), so the \(V\) targets are strictly above all the \(U\) targets by at least \(\Delta/4\) for sufficiently small \(\omega\). Call these the high and low target groups irrespective of their bit names.

There cannot be three distinct low-target contacted macros. At three distinct positions \(A\) would agree with their three \(F_U(\beta(s))\) values, all within \(3\omega/2\) of the same constant \(F_U(\beta_*)\). Quadratic interpolation at these three fixed distinct positions bounds the deviation of \(A\) from that constant uniformly over the finite macro-coordinate interval by \(O(\omega)\); the constant is uniform because there are finitely many triples (one can use \(3(s_{\max}-s_{\min})^2\) divided by the minimum squared pair spacing as a Lagrange multiplier bound). This contradicts nonnegativity at a high-target macro for sufficiently small \(\omega\). Thus there are at most two distinct low contacts. The high-target level has no threshold, hence its contacts have a fixed suffix, and it has at most two distinct contacts unless the whole long level (at least six labels) is exposed.

If \(a\ne0\), at most one low macro has an actual threshold and can supply two labels. Exactly five originals would then require two distinct low macros \(l_1,l_2\), one repeated in both suffixes, and two distinct high macros \(h_1,h_2\). Let \(l_1\) be the repeated threshold macro. Denote the quadratic's leading coefficient by \(A_2\) and its linear coefficient by \(A_1\). Each equal-level pair of contacts gives an exact secant slope:
\[
 \frac{A(l_2)-A(l_1)}{l_2-l_1}=A_1+A_2(l_1+l_2),\qquad
 \frac{A(h_2)-A(h_1)}{h_2-h_1}=A_1+A_2(h_1+h_2).
\]
Both have absolute value at most \(3|a|/2\) by the target Lipschitz bound. If the pair sums differ, these equations give \(|A_2|=O(|a|)\) and then \(|A_1|=O(|a|)\), with uniform constants over all finitely many pairs having distinct sums. Hence \(A\) cannot have a low value at the first pair and a high value at the second, which differ by a fixed positive gap. If the sums instead agree, the slopes must agree. Their exact values are
\[
 a(-U-\tfrac12+\eta/2),\qquad a(-V-\tfrac12+\epsilon/2),
 \quad \eta=\operatorname{sgn}(a(l_2-l_1)),\quad
 \epsilon=\operatorname{sgn}(V-U).
\]
The first follows from the absolute value at the actual low threshold \(l_1\), the second from the constant sign of the high level's absolute-value argument. Equality would force \(V-U+(\eta-\epsilon)/2=0\), impossible since \(0<|V-U|<1/4\) and the latter term is an integer. This excludes exact five for all \(a\ne0\), including the intentional symmetric pair-sum coincidences.

It remains to handle \(a=0\). All macros of the threshold level now tie their two suffixes, so each distinct low contact contributes two labels. Exact five must consist of two distinct low contacts \(l_1<l_2\), both repeated, and exactly one high contact \(h\). Their common low target is constant, and \(A(s)\) has form
\[
                   A(s)=F_U(\beta_*)+A_2(s-l_1)(s-l_2).
\]
If \(A_2=0\), the high target cannot be met even nonnegatively. If \(A_2>0\), no low macro strictly between the two roots is possible (it would violate its low inequality), and no high macro between them is possible either (it would violate the strictly higher high inequality). They are therefore adjacent same-level macro labels in the complete ordered line. By Section 2, the nearest opposite-level neighbor on each side is present, symmetrically spaced from the pair endpoints. These two high macros have equal \(A\) values, and every other high macro has a larger \(A\) value, by monotonic growth of the quadratic away from the root interval. Thus if even one high macro is contacted, both nearest ones are contacted, contradicting exactly one.

If \(A_2<0\), every macro outside the low-root interval would violate its level inequality (even its low-target requirement). Thus the roots are the two extreme macro positions, belonging to the same level. Section 2 guarantees the high-group positions are reflection invariant around their midpoint. The minimum of the strictly concave quadratic over the high-group positions is attained at their two distinct extreme positions, which are reflections and have equal values. Again a high contact implies at least two high contacts. This excludes the last exact-five pattern.

Combined with the older pair guards, this proves that any augmented support having at least five original contacts has at least six. It is not an argument based on a generic perturbation of independent tangent parameters, and it covers actual ties at a constant threshold.

The old four-original planar-null generators, the center-difference and coordinate generators, and the small zonotope completion can now be used exactly as in T2335. Every possible simplex facet still must be of mixed three-original triangle plus auxiliary-edge type. The result gives a second, nonalternating, genuinely all-DHJ high-transversal blocker architecture, including controlled short collinear macro lines. It does not claim those residual mixed simplices are absent.

## 5. Why contiguous groups fail

For the actual one-line stock \(s=0,\ldots,11\), levels \(-1/8\) on the first six macros and \(+1/8\) on the last six, \(M=6\), take the same rescaled tangent points \((s,t+u,s^2,s(t+u),t^2+2tu)\) and physical endpoint, midpoint and covariance guards. The integer homogeneous score
\[
 (265,-1,-440,1,0,160)
\]
in coordinate order \(1,s,t+u,s^2,s(t+u),t^2+2tu\) is a genuine support, with strict positivity at every other original and every auxiliary center, and exactly these original zero labels:
\[
 (s,t)=(0,1),(0,2),(1,1),(1,2),(6,1).
\]
The five augmented rows have rank five. This is the constant-threshold case \(a=0\): the first two low macros both repeat, and the high group has just one nearest contact. It demonstrates why the unequal-pair-sums argument alone cannot handle the constant threshold. Although this separate finite control uses a shifted choice of levels \(\pm1/8\), the same original \(|u|<1/4\) physical guard hypotheses apply.

## 6. Exact controls

The macro replay first chooses one rational symmetric gap alphabet with \(k=24\) and verifies all increasing triple ratio classes agree exactly with the interval form identities used above. For the actual 576-point two-coordinate word stock it exhaustively constructs every pair line, and for every line with at least three labels verifies the \(24,12,4\) length classification and the appropriate bit type and positional symmetry. This is an independent finite macro control for the nongeneric alphabet, not a replacement for the arbitrary-dimensional ratio proof.

The row replay then enumerates all independent five-original contact candidates in adjacent suffix layers of a symmetric block-of-two full row, as well as both short four-label patterns, using exact physical endpoint and covariance guards and the prior adjacency bound. It checks every true augmented supporting normal and excludes exactly five original zeros. It also checks the displayed separate contiguous-level counterexample by exact positive outsider/guard signs and rank. Thus both the new good pattern and a tempting bad pattern have literal geometric controls.
