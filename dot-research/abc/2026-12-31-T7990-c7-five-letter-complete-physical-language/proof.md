# C7 — Complete five-label physical language via terminal and stacked secant ears

## Exact theorem

A cubic DS3 word is an adjacent-distinct label word having no two-label alternating subsequence of length five. Call it physically universal if simultaneous degree-at-most-three polynomial scores with the prescribed unique observation winners exist at every strictly increasing real observation schedule.

**Five-label classification.** For at most five effective labels, such a word is physically universal if and only if it avoids, up to injective relabeling, the two ordinary subsequences
\[
                  012313040243,\qquad 0120302414234 .
\]
Every word avoiding these two templates also remains physically realizable after **any expansion by adjacent repeated observations of its prescribed runs**, at arbitrary actual increasing real times. The two forbidden words have separately verified real bad clocks; both are invariant under reflection and canonical relabeling. The complete 17,421-word canonical inventory on exactly five effective labels contains exactly **17,374 universal words and 47 nonuniversal words**. The negative counts by length 12 through 17 are respectively 1, 6, 14, 16, 9, 1. This is a complete physical language characterization at five labels, not a statement about all alphabet sizes. Distinctness of the physical and independent-support-weight classes proved earlier is preserved.

The six formerly unresolved length-16 words all have the stronger property of **exact whole-axis switches at every prescribed set of fifteen increasing real switching times**, with unique tail leaders at strict cubic leading-coefficient gaps, simple two-way switches, no third-party top ties, and a rank-15 switch-equality system in sixteen gauged coefficients. The new proof uses two general compositional constructions below and not a large multivariate determinant expansion.

## Terminal triple-visit ear: add one label and four exact switches

Suppose an old degree-three **exact arbitrary-switch** primitive with \(n\) labels, \(4(n-1)-1\) switching times, has a full row-rank homogeneous gauged switch system, simple switches, and unique strict cubic leading-coefficient gaps at both tails. Its terminal runs are \(H,Z\); the old label pair \(H,Z\) contains the alternating subsequence \(HZHZ\), ending in those terminal runs.

**Theorem.** Replace the last two runs \(H Z\) by \(H B H B Z B\) where \(B\) is a new label. This is again an exact arbitrary-switch primitive, with all the stated strictness and rank properties, now for \(n+1\) labels.

Fix all prior switch times and choose the new terminal switches \(c_1<c_2<c_3<v<w\) for the displayed six-run suffix. Temporarily place the old \(H\to Z\) switch at a variable \(s\in[c_3,v]\). All these values are strictly later than the preceding old fixed switch. The old bank can be chosen continuously in \(s\): a homogeneous full-rank switch matrix has a nonzero common cofactor vector depending polynomially on its row times, and its orientation may be fixed by a strict first-run comparison at an observation before the first switch. This comparison has no zero throughout the connected parameter interval because the cofactor vector spans the one-dimensional feasible kernel.

For each \(s\) write \(G_s=f_Z-f_H\) in the old bank. The prescribed \(HZHZ\) ordering forces three real simple roots, with positive leading coefficient \(\kappa_s\):
\[
             G_s(t)=\kappa_s(t-\alpha_s)(t-\beta_s)(t-s).
\]
The first two roots are strictly before \(c_1\): choose the last \(H\) occurrence within its final old run strictly before \(c_1\), and the earlier alternating \(H,Z\) observations before it. These sign changes and the designated final \(s\) root exhaust the cubic degree. No continuity of individual earlier roots is needed in the next argument.

Put \(T(t)=\prod_{i=1}^3(t-c_i)\). The function
\[
                D(s)=G_s(v)/T(v)-G_s(w)/T(w)
\]
is continuous, as both denominators are strictly positive constants. At \(s=c_3\), the common last factor cancels and
\[
     G_{c_3}(t)/T(t)
        =\kappa_{c_3}
          \frac{t-\alpha_{c_3}}{t-c_1}
          \frac{t-\beta_{c_3}}{t-c_2}\qquad(t>c_3).
\]
Both ratios are positive and strictly decreasing because \(\alpha_{c_3},\beta_{c_3}<c_1<c_2\). Thus \(D(c_3)>0\). At \(s=v\), \(G_v(v)=0<G_v(w)\), so \(D(v)<0\). The intermediate value theorem produces \(s\in(c_3,v)\) with equal positive ratio \(\lambda=G_s(v)/T(v)=G_s(w)/T(w)>0\).

Keep that old bank and define
\[
                          f_B=f_H+\lambda T.
\]
We now check the actual winner on the entire axis. Before \(c_1\), \(B<H\), so all earlier old runs and their strict switches are unaffected. From \(c_1\) through \(c_3\), \(H\) is the strict old winner because \(s>c_3\); the alternating sign of \(T\) makes the three designated \(H/B\) switches simple. After \(c_3\), \(B>H\). The remaining comparison \(Z-B=G_s-\lambda T\) vanishes at \(v,w\); at \(\beta_s<c_1\) it is strictly positive (because \(G_s=0,T<0\)), while at \(c_1\) it is strictly negative (because \(G_s<0,T=0\)). Hence it has one further root strictly between \(\beta_s\) and \(c_1\), and all three roots are distinct and simple. At \(c_3\) it is negative, so it is positive exactly on \((v,w)\) after \(c_3\), and negative on the two adjacent open tails there. The old terminal selector after \(c_3\) is either \(H\) or \(Z\); thus all other old scores are below the maximum of those two scores, with their strict gaps away from the now-hidden \(s\) switch. The new global suffix is exactly \(H B H B Z B\). At \(v,w\), the old unique winner \(Z\) ties \(B\) and no third party does; at \(c_i\), the old unique winner \(H\) ties \(B\) and no third party does. The old leading coefficient minimum remains strict on the left, since \(B-H\) has positive cubic leading coefficient; on the right \(Z-B\) has negative leading coefficient by its three roots and negative right-tail sign, so \(B\) exceeds the old strict max cubic slope.

**Full row rank.** Write \(D=4(n-1)\) for the old gauge coefficient dimension. Removing its last switch constraint leaves \(D-2\) independent rows, because the old full switch rows were independent. The old solution space for those retained equations has dimension two. The three new distinct roots of \(B-H\) imply \(B=H+\lambda T\), bringing the residual dimension to three (the old two plus one scalar). The two linear comparisons at \(v,w\) are independent on this residual space: if dependent, their nonzero \(\lambda\)-coefficients \(-T(v),-T(w)\) would force \(G(v)/T(v)=G(w)/T(w)\) for every member of the old retained-equation kernel. The actual old bank at \(s=c_3\) contradicts that equality by the strict decreasing ratio already proved. Thus the extended \(D+3\) rows have full row rank in \(D+4\) unknowns. For rational switches, the actual one-dimensional kernel has a rational cofactor basis with the correct orientation, so the new bank is rational even when the intermediate \(s\) found by the existence proof need not be rational.

## Stacked secant ear: add a label over an ordered sum of old anchor differences

This construction generalizes the earlier two-pulse ear. In an old actual cubic bank suppose the scores include a sequence of labels \(S_0,S_1,\ldots,S_m\) with
\[
                       S_j-S_{j-1}=Q_j,
\]
where each \(Q_j\) is a positive-leading cubic with three distinct real roots after \(b_2\), and their last roots \(\rho_1\le\cdots\le\rho_m\) are ordered. Choose \(b_1<b_2<v<w\) so that \([b_1,b_2]\) is strictly inside an old winning interval of \(S_0\), \([v,w]\) strictly inside an old winning interval of \(S_m\), and \(v>\rho_m\). Put \(P=(t-b_1)(t-b_2)\). For each \(j\) form the individual affine secant \(L_j\) of \(Q_j/P\) at \(v,w\) and define
\[
                         f_K=S_0+P\sum_{j=1}^mL_j .
\]
Then the old upper envelope is unchanged except for two new winner pulses of \(K\) precisely on \((b_1,b_2)\) and \((v,w)\). Each endpoint is a simple two-way switch with the designated old anchor; no extra winner or third-party tie is created. If the old bank is an exact full-row-rank switch primitive, adding these four designated switches preserves full row rank.

To prove it, use the secant lemma for each \(Q_j/P\) separately. On \([\rho_j,\infty)\) this ratio is strictly increasing and strictly convex: after shifting \(u=t-\rho_j\), it is a positive multiple of \(u\prod_{r=1}^2(u+a_r)/(u+e_r)\), \(0<a_r<e_r\). The secant's unique root is strictly between \(\rho_j\) and \(v\); beyond \(\rho_j\) the secant is strictly above the ratio inside \((v,w)\) and strictly below outside its closure. Thus for \(t\) outside both pulse windows and their endpoints, \(P>0\). If exactly the first \(j\) last roots have passed (allow \(j=0,m\)), each of the first \(j\) contributions \(P L_i\) is below \(Q_i\), and every remaining contribution is negative. Consequently \(K<S_j\) at that time. This controls all old competitors despite potentially many old hidden crossings.

During the early pulse \(P<0\) and all secant lines are negative, so \(K>S_0\); during the late pulse each component exceeds its corresponding \(Q_i\), so \(K>S_m\). The old winners there are exactly those anchors. At the early endpoints the simple roots of \(P\) and nonzero negative sum of lines give nonzero crossing derivatives; at the late endpoints strict convexity and positive \(P\) give nonzero crossing derivatives with \(S_m\). All other old scores stay below at the endpoints. For tail gaps, every individual secant has positive slope strictly below its component's cubic leading coefficient, so \(K\)'s leading coefficient strictly lies between those of \(S_0\) and \(S_m\), preserving the old unique cubic-leading-coefficient extrema.

For rank, the two early equalities enforce \(K-S_0=P\ell\) with a free affine \(\ell\); the two late equalities with \(S_m\) determine \(\ell\) uniquely, because \(P(v),P(w)>0\) and \(v\ne w\). Thus these four independent new equations uniquely extend each old kernel bank, preserving its one-dimensional kernel. Rationality follows from the same linear equations.

## Applying the constructions to all six former residuals

Use labels \(A,B,C,D,E\) in canonical numerical order \(0,1,2,3,4\). The old four-label complete language packet established the 12-run full-rank exact-switch primitives \(ABACACBDBDCD\) and \(ABCBADADBDCD\). Their last two runs are \(C D\), and in each case the pair \(C,D\) has the earlier \(CDCD\) alternation. Apply the terminal triple ear with \(H=C,Z=D\), new label \(E\), to replace their final \(C D\) by \(C E C E D E\). This gives the new templates
\[
             0102021313242434,\qquad 0121030313242434 .
\]
Reflecting and canonically relabeling the latter gives \(0102021314143234\). Reflection preserves exact full-axis switches, rank and strictness.

The other three arise from the ternary secant primitive and the stacked ear. First omit the early and late pulses of the label \(B\). Use the three old labels \(A,H=C,D\) and the exact arbitrary-switch primitive \(A H A D A D H D\), on the designated remaining switches. Its last two runs \(H D\) have the required \(HDHD\) pair alternation. The terminal triple ear adds \(E\), yielding
\[
                  A H A D A D H E H E D E
\]
with arbitrary specified remaining clocks. From the ternary secant formula, \(H-A\) has simple early roots at the desired original switches \(t_3,t_4\), and its third root strictly between the last \(A/D\) anchor crossing \(t_7\) and the first \(H\)-late switch \(t_8\). By the triple ear formula, \(E-H=\lambda(t-t_9)(t-t_{10})(t-t_{11})\) with \(\lambda>0\). Both differences are positive-leading cubics, all their roots strictly after the missing early \(B\) endpoints \(t_1,t_2\), and their last roots are ordered with \(H-A\) first. The stacked secant ear with prefix labels \(A,H,E\) therefore inserts \(B\): use early pulse \((t_1,t_2)\) and a single late pulse inside an \(E\)-winning interval, either before the remaining \(D\) pulse or after it. In both configurations this late pulse occurs after all last roots of the two anchor differences. This gives respectively
\[
                 0102030324241434,\qquad 0102030324243414 .
\]
The first reflected and canonically relabeled gives \(0102030314143424\), the last residual. All indicated old primitive clocks remain exactly the prescribed other switches. The two propositions prove the full rank and strict crossing properties for all six, without an extrapolation from integer cofactor tests.

## Complete physical-language inventory and repeat expansion

The preceding paired-pulse package classified the 17,421 canonical DS3 words on exactly five labels into 17,189 via proper DS3 macro coarsenings, 62 further support-priority positives, 47 physical negatives containing one of the two genuine shortest bad patterns, 117 positive paired-pulse ears, and the six maximum-length residuals above. The macro and paired-pulse methods already give true physical realization even after repeated observation expansions, while the six new exact-switch primitives trivially give arbitrary such expansions.

For the 62 support-priority-only words, the checker gives a stronger independent structural certificate of repeat robustness. Each is an injectively renamed subsequence of one of **twelve full-axis exact four-switch-per-new-label templates of length sixteen**: the six new ones above or the six old two-anchor helix words formed by three disjoint early challenger pulses, the middle anchor \(A Z A Z\), and three late challenger pulses in any permuted order. As in the four-label theorem, assign each requested whole repeated block to its matched primitive run; choose all hidden clocks in the nonempty gaps or tails. This proves every one of the 62 physically universal with repeats. No inference of general repeat stability of the abstract priority class is needed.

The negative matches cover exactly 47 words in the complete inventory, no positive cases. Their old physical negative proofs are genuine actual-clock Farkas obstructions for the two listed templates, and any renamed subsequence occurrence can preserve the selected bad times and fill remaining indices around them. Thus the forbidden-subsequence condition is both necessary and sufficient on five labels. On at most four labels it is vacuous, and the preceding complete theorem supplies sufficiency even with repeats.

## Independent exact controls

Run `node check.mjs` (Node 18+, no dependencies). The finite verifier regenerates the complete canonical stock and all classification counts, confirms the explicit two-anchor and new-template subsequence covering of all 62 priority-only words, and verifies the counts of literal forbidden-subsequence occurrences. It then independently constructs actual rational score banks for each of the six new maximum templates on 24 unrelated prescribed rational switch schedules per template, using signed integer maximal minors of the full switch matrix with common-denominator clock rescaling. An independent rational Sturm evaluator checks strict dominance against every rival on **each entire open interval including both infinite tails**, exact switch equality, derivative sign, and strict third-party gaps. The 144 banks have full exact row rank and strict cubic leading tail gaps; there are 17,856 interval/switch comparisons and 144 explicit ear-factor or sum-of-secants identities rechecked. These controls test the bank itself, not the switch-graph recognition rule. The continuum rank and existence proofs above are mathematical, not inferred from finite controls. No result for the remaining arbitrary \(n\ge6\) physical language or unrestricted cubic envelope extremal is asserted.
