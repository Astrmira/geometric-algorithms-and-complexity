# C7: every two-DS2-block DS3 word has strict rational cubic samples

## Theorem and scope

Let a DS(3) word \(W=L\,R\) consist of two DS(2) blocks, each of which may have arbitrary repeated labels; labels may be missing from either block. Then there is a bank of rational cubics whose strict lower-envelope samples give \(W\), with the two sample clouds in arbitrarily small disjoint neighborhoods of any prescribed two increasing rational centers. For fixed centers one may take rational bit complexity \(O(n^2\log(n+1))\), where \(n\) is the number of labels of an adjacent-distinct word.

In particular this covers every DS(3) word whose first-to-last label spans pierce a common cut: each of its two cut portions is necessarily DS(2), as proved in c7-common-span-cut-sharp. It also covers the earlier DS2-plus-permutation and compatible-two-DS2-forests sufficient criteria, with no compatibility assumption needed. It gives exact literal whole-axis realization for insertion-maximal words satisfying this hypothesis (by the general maximal weak-to-literal bridge), rather than for arbitrary nonmaximal words. The theorem does **not** assert weak realizability of every DS(3) word without such a two-DS2 cut. The proof uses finite rational Hermite jets, not approximation by higher-degree polynomials.

We give a complete constructive proof near centers 0 and 1. The final cubic coefficients will be explicit rational functions of a single small positive parameter \(\delta\), of degree three in the actual time variable at every stage. All local series comparisons terminate at finite order.

## 1. Complete the two blocks to the same alphabet

In a DS(2) word the first-to-last spans form a laminar forest, since crossing spans give \(ABAB\). If label \(A\)'s span properly contains label \(B\)'s, their projection is \(ABA\); no occurrence of \(A\) can lie inside the span of \(B\), because that too gives \(ABAB\) with the earlier outer \(A\). Thus nested pairs are exactly ancestor-descendant pairs in this forest. Distinct labels occur at distinct positions and all parent-child containment is strict.

For labels appearing in both blocks, the DS(3) condition has the following elementary consequence:
* If \(A\) is an ancestor of \(B\) in the left forest, their right projection is exactly \(AB\), with the entire span of \(A\) before that of \(B\).
* If \(A\) is an ancestor of \(B\) in the right forest, their left projection is exactly \(BA\), with the entire span of \(B\) before that of \(A\).

Indeed the three-run projection of either nesting, combined with the wrong two-run order or either three-run nesting in the other block, produces at least five alternating runs. The only possible compression to at most four is the indicated disjoint order.

We can insert each label occurring only in \(L\) once into \(R\) while preserving the DS(2) and DS(3) hypotheses. Let \(B\) be such a label. Let \(\mathcal P\) be the ancestors of \(B\) in \(L\) already present in \(R\), and let \(\mathcal F\) be its descendants in \(L\) already present in \(R\). If \(\mathcal P\) is empty, insert \(B\) at the start of \(R\). Otherwise insert it in the gap immediately after the latest last occurrence in \(R\) among labels of \(\mathcal P\). This places \(B\) after the entire spans of its common ancestors. It also precedes the entire spans of every label in \(\mathcal F\), because each ancestor in \(\mathcal P\) is an ancestor of each descendant in \(\mathcal F\) in \(L\), and thus its entire span precedes that descendant's span in \(R\).

It remains to check a label \(X\) whose span in \(R\) surrounds the inserted occurrence of \(B\). If an insertion is at the beginning this is impossible. Otherwise take \(A\in\mathcal P\) whose last occurrence lies immediately before the insertion gap. The span of \(X\) contains that occurrence and extends beyond it, so by laminarity \(X\) is an ancestor of \(A\) in \(R\) (it cannot be a descendant, whose last occurrence would precede A's last). The preceding DS(3) implication gives \(A\)'s entire span before \(X\)'s in \(L\). Since \(B\) is inside \(A\)'s left span, its span is also entirely before \(X\) in \(L\). Consequently the new right nesting \(XBX\) is compatible, its left projection being \(BX\). All previously existing left nestings involving \(B\) are compatible by the ancestor/descendant placement, and any pair disjoint in both sides has at most four projected runs. Thus every new global pair projection remains DS(3). The right block remains DS(2) because a newly inserted singleton cannot create any four-run alternation within that block.

Iterate this procedure until all left labels appear in the right block. Then reverse the full word, apply the same procedure to the right-only labels (now first-block-only) and reverse back. This inserts each originally absent label once into its absent block and gives \(L^*,R^*\) with the common full alphabet and both hypotheses still true. All extra sample times can be omitted at the end. Henceforth assume every label appears in both blocks, and write simply \(L,R\).

Fix rational local sample coordinates \(s_h=(h+1)/(|L|+1)\), \(u_h=(h+1)/(|R|+1)\) in \((0,1)\), in the two word orders. They will remain fixed for all refinements. Actual sample times are \(\delta s_h\) and \(1+\delta u_h\).

## 2. Hermite jet representation

Use four formal rational power series, which will be finite polynomials in \(\delta\), for each label \(i\):
\[
 A_i(\delta),\quad B_i(\delta),\quad C_i(\delta),\quad D_i(\delta).
\]
The actual cubic has endpoint value and derivative \((A_i,B_i)\) at time 0 and \((C_i,D_i)\) at time 1, respectively. Equivalently it is
\[
 P_i(t;\delta)=A_i+B_i t+U_i t^2+V_i t^3,
 \qquad
 U_i=-3A_i-2B_i+3C_i-D_i,\quad
 V_i=2A_i+B_i-2C_i+D_i .
\]
At time 1 its second Taylor coefficient is \(Z_i=3A_i+B_i-3C_i+2D_i\), while its third coefficient is \(V_i\). Thus the exact local polynomial identities are
\[
 P_i(\delta s;\delta)=A_i+\delta B_i s+\delta^2 U_i s^2+\delta^3 V_i s^3,
\]
\[
 P_i(1+\delta u;\delta)=C_i+\delta D_i u+\delta^2 Z_i u^2+\delta^3 V_i u^3.
\]
Write \(A_{i,k}\), etc. for coefficients of \(\delta^k\), with negative-index coefficients zero. At order \(k\), the left local coefficient is the polynomial
\[
 A_{i,k}+B_{i,k-1}s+U_{i,k-2}s^2+V_{i,k-3}s^3,
\]
and the right coefficient is \(C_{i,k}+D_{i,k-1}u+Z_{i,k-2}u^2+V_{i,k-3}u^3\).

The key freedom: at order \(k\) we choose the four new rational numbers \(A_{i,k},B_{i,k-1},C_{i,k},D_{i,k-1}\) independently; the local quadratic and cubic terms \(U_{i,k-2},Z_{i,k-2},V_{i,k-3}\) are determined by earlier choices. Thus the two local constants and two local slopes at every new order can be assigned freely within their already forced curvature profiles.

We maintain partitions \(\mathcal L_k,\mathcal R_k\) of the labels after order \(k\). Within a class, all local coefficient polynomials of orders at most \(k\) on that side are identical. For labels in different classes, every prescribed sample of either label has a strict lower score than the other label in the **first coefficient order where those two classes separate**. This is a lexicographic sign condition on finite rational series. At every step the classes are connected sets of nodes in their own original laminar span forest, and the partitions refine.

The additional inductive invariant is
\[
 \mathcal L_k\preceq\mathcal R_{k-1},\qquad
 \mathcal R_k\preceq\mathcal L_{k-1},
 \tag{*}
\]
where \(\preceq\) means partition refinement (each class is contained in a class of the other partition). At order zero both partitions are the single all-label class, only for purposes of this invariant.

## 3. Leading order: root-line banks

Set \(A_{i,0}=C_{i,0}=0\) for all labels. At order 1 the left coefficient is \(A_{i,1}+B_{i,0}s\), and the right coefficient is \(C_{i,1}+D_{i,0}u\). Choose them as root-line profiles of the two forests: each root component shares one line; from left to right roots receive distinct decreasing integer slopes. Give consecutive root lines their intersections halfway between the last sample of one root and the first of the next. The strict lower winner at every sample of a root component is its corresponding line (adjacent line differences telescope against nonadjacent roots).

Thus \(\mathcal L_1,\mathcal R_1\) can be their respective root components. They are connected in their respective forests, satisfy all cross-class strict lexicographic comparisons, and trivially refine the opposite order-zero partition.

## 4. The next forced curvature within any old class

Suppose all choices through order \(k-1\) are made, with the above properties at every preceding order, where \(k\ge2\). Fix two labels \(i,j\) in the same old left class in \(\mathcal L_{k-1}\). Write \(\Delta\) for their coefficient difference (in either fixed order). Because they have identical left local polynomials through \(k-1\), we have
\[
 \Delta A_l=0\quad(l\le k-1),\qquad
 \Delta B_l=0\quad(l\le k-2).
\]
By (*) they belong to the same right class through order \(k-2\), giving
\[
 \Delta C_l=0\quad(l\le k-2),\qquad
 \Delta D_l=0\quad(l\le k-3).
\]
These equalities include zero and negative indices. Hence the difference of their forced left curvatures at order \(k\) is exactly
\[
 \Delta U_{k-2}=-\Delta D_{k-2},
 \tag{1}
\]
and their left cubic terms \(\Delta V_{k-3}=0\) are common. Also their right local coefficients at order \(k-1\) have equal quadratic and cubic terms: \(\Delta Z_{k-3}=\Delta V_{k-4}=0\), by the same displayed equalities. Their right order-\((k-1)\) coefficient difference is therefore just an affine function, with slope \(\Delta D_{k-2}\).

If the two labels are in different right subclasses at order \(k-1\), they were in the same right class at order \(k-2\), so that affine difference has the strict opposite comparison signs at their respective prescribed samples, by the induction hypothesis. In particular their right slope coefficients cannot coincide. If their right spans are disjoint with \(i\) entirely before \(j\), the strict comparisons at sample arguments \(u_i<u_j\) force
\[
 D_{i,k-2}>D_{j,k-2}.
 \tag{2}
\]
Indeed the affine difference of their order-\((k-1)\) scores is negative at the earlier sample of \(i\) and positive at the later sample of \(j\), so its slope is positive. If they remain in the same right subclass, their two slopes are equal by the equal-profile property.

Now specialize \(i=A,j=B\) where \(A\) is an ancestor of \(B\) within the old left class. Section 1 gives the disjoint right span order \(A\) then \(B\). Hence (2) or equality holds. By (1) the left forced curvature is **nondecreasing** along every such ancestor relation, and strictly increasing if their right subclasses were separated at the preceding order. Their forced cubic coefficient at this order is common to the entire old left class.

The symmetric reasoning for two labels in an old right class gives
\[
 \Delta Z_{k-2}=\Delta B_{k-2},\qquad \Delta V_{k-3}=0.
\]
Their previous left refinements have equal curvature and cubic term, so for a right ancestor \(A\) of \(B\), the left disjoint order \(B,A\) implies \(B_{B,k-2}>B_{A,k-2}\) whenever previously separated, and equality otherwise. Thus the right forced curvature is likewise nondecreasing along ancestry.

Consequently the problem of choosing the next local free constant and slope in each old class has reduced to a quadratic DS2 profile problem with prescribed curvatures nondecreasing along parent edges. The common cubic term can be ignored in comparisons within that class.

## 5. Contract equal curvature edges; realize the new classes

Take an old class \(\mathcal S\) in one side. It is a connected node set in that side's laminar forest. Project the side word onto its labels, retaining the actual original sample coordinates. This remains DS(2); its ancestor forest on these labels is the restriction of the original ancestor forest. Since the class was connected, all parent paths between its nodes lie within the class. Each original parent-child edge in this class has nondecreasing forced curvature, by section 4.

Contract precisely those parent-child edges on which the two forced curvatures are equal. The resulting components are connected node sets, each having one common curvature. The contracted forest has strict increases of curvature along every edge. The word formed by replacing each label in the projected word with its contracted component label is DS(2) after compression, because each connected component has its span equal to the span of its topmost node, and these spans remain disjoint or nested. More explicitly, if a component \(X\) is an ancestor of another component \(Y\) in this contracted forest, no member of \(X\) is in the original subtree rooted at \(Y\)'s topmost node: otherwise a connected path within \(X\) crosses that node of \(Y\). Every member of \(X\) is either an ancestor of that node or belongs to a disjoint subtree. The original DS(2) property precludes an ancestor occurrence inside a strict descendant's span. Hence the projected occurrences of \(Y\) lie in a gap between occurrences of \(X\), exactly as in a DS(2) word, and no \(XYXY\) occurs. If two components are incomparable their spans are disjoint. This proves the contraction claim independently of any generic perturbation.

For the contracted components, choose actual rational quadratic profiles of the prescribed common curvatures realizing the contracted DS(2) word strictly at all its samples versus every **different** contracted component. This uses the nested-well quadratic lemma, which is elementary and does not require strictly different curvatures of incomparable nodes:

* The root-component line order can be realized by decreasing line slopes, with adjacent intersections midway between adjacent root spans; multiply those lines by a sufficiently large positive multiple relative to the bounded curvature differences, then add each root's own leading quadratic term. At each designated sample its root wins strictly against other roots.
* A nonroot component with curvature \(\alpha_i>\alpha_p\) receives its parent's polynomial plus the well \((\alpha_i-\alpha_p)((s-c)^2-r^2)\), with boundaries half one original sample gap before and after its contracted span. This difference is strictly negative inside that span's sample positions and strictly positive outside. All comparisons to ancestors or to labels in other subtrees are sums of the appropriate signed wells, plus a strict root comparison if needed.

This works for the projected sample sequences with skipped global time positions: their minimum spacing is at least one fixed original gap, so the half-gap boundary choices and root-line comparisons are valid. Adjacent duplicate contracted occurrences can simply be kept as several distinct sample positions of the same quadratic.

For the left old class let these quadratic profiles have coefficients \(\gamma_i+\beta_i s+U_{i,k-2}s^2\), shared by every label in one contracted component. Choose \(A_{i,k}=\gamma_i,\ B_{i,k-1}=\beta_i\). Then the full local coefficient at order \(k\) is exactly that quadratic plus the already common cubic term. It gives strict separating comparisons between all new contracted components at samples of this old class, and is identical within each component. Repeat independently for all left old classes. The same procedure on the right fixes \(C_{i,k},D_{i,k-1}\) using its own right contracted forest and curvature \(Z_{i,k-2}\). These two assignments do not interfere: the new four coefficients occur independently as the local values/slopes at order \(k\), and neither the forced curvature nor cubic term at order \(k\) on either side depends on them.

Define \(\mathcal L_k,\mathcal R_k\) to be the contracted components on their respective sides, separately within each old class. They refine the old partitions, are connected in the original forests, and satisfy all strict lexicographic comparison and equal-profile conditions. Comparisons between old classes are unaffected because the leading distinguishing order was chosen earlier.

## 6. Renewal of the cross-partition invariant and termination

If two labels \(i,j\) belong to the same new left class, then they belonged to the same old left class and their newly prescribed curvatures at order \(k\) are equal (all edges contracted in this class had equal curvature). Equation (1) gives \(\Delta D_{k-2}=0\). We already know they were in the same right class through order \(k-2\), and that their right local coefficient polynomials at order \(k-1\) have equal quadratic and cubic terms. If they belonged to different right subclasses at order \(k-1\), their coefficient difference, now with equal slope, would be constant; it cannot strictly favor \(i\) at \(i\)'s sample and \(j\) at \(j\)'s sample, contradicting the already established strict separation of right subclasses at that order. Thus they belong to the same right class through order \(k-1\). This proves \(\mathcal L_k\preceq\mathcal R_{k-1}\). Symmetrically \(\mathcal R_k\preceq\mathcal L_{k-1}\). This completes the induction.

The two partitions can never both stop refining at a nonsingleton stage. If \(\mathcal L_k=\mathcal L_{k-1}\) and \(\mathcal R_k=\mathcal R_{k-1}\), the two invariant refinements show that the two partitions equal each other at that stage. Every common class is connected in both original nesting forests. A common class of size at least two has a top label \(A\) in its left connected subtree, ancestor of all other labels there, and a top label \(B\) in its right connected subtree. If \(A=B\), choose any other class member: their pair is nested in both blocks, forbidden by DS(3). If \(A\ne B\), the pair \(A,B\) is nested in both blocks (with opposite ancestors), again forbidden. Thus every common connected class is a singleton.

Since the sum of the two class counts is at most \(2n\), unless both partitions have become all singleton, at least one count strictly increases at each refinement step. Termination therefore occurs in at most \(2n+1\) coefficient orders (an ample bound). At termination every pair of labels is strictly distinguished lexicographically at the original samples, on each side.

## 7. Specialize to one actual rational cubic bank

Let the finite final order be \(K\). Set all unassigned higher-order series coefficients to zero. The four finite polynomials \(A_i(\delta),B_i(\delta),C_i(\delta),D_i(\delta)\) determine actual degree-at-most-three polynomials \(P_i(t;\delta)\) by the Hermite formula of section 2. At every actual sample time \(\delta s_h\) or \(1+\delta u_h\), the score difference of any nonowner against the prescribed owner is an ordinary rational polynomial in \(\delta\) (degree at most \(K+3\)). Its first nonzero coefficient is strictly positive by the induction. Thus all these finitely many differences are strictly positive at one sufficiently small rational \(\delta>0\), with both bands disjoint. For instance let \(g>0\) be the first nonzero coefficient of a comparison and \(T\) the sum of absolute values of its later coefficients. If \(T>0\), impose \(\delta<g/(2T)\); if \(T=0\) no further condition is needed. Impose \(\delta<1/4\) and choose one rational meeting all these bounds. This is a genuine finite cubic bank, not a formal series answer: for that one chosen rational \(\delta\), every actual score comparison is strict. The finite control below directly evaluates this specialized bank as integer powers.

The extra singleton-completion sample times can now be deleted, preserving every original strict winner. The common polynomial change \(t\mapsto(t-c_L)/(c_R-c_L)\) places the two bands near arbitrary prescribed increasing rational centers; further shrinking \(\delta\) achieves arbitrarily narrow bands. The same physical two-band local clone substitution follows from the usual common-parent perturbation \(p_X+\epsilon P_i\), taking the new bands near the two original strict samples and sufficiently small rational \(\epsilon>0\) to preserve outside comparisons.

### Bit bound

For adjacent-distinct DS2 words on \(n\) labels each completed block has length at most \(2n-1\) by its laminar forest counting. Use the fixed grids of section 1. At initial order the root slopes are integers of magnitude \(O(n)\) and intercepts have polynomial common denominator. At every later order the forced curvatures and cubic terms are fixed linear combinations with small integer coefficients of previously chosen jets. Within a class the wells have boundaries, midpoint, radius, and square terms with denominator dividing \(16(m+1)^2\) for that side length \(m\), and the root-line midpoint intercepts denominator dividing \(2(m+1)\). The root-line multiplier can be an integer ceiling of \(4(n+1)(m+1)(1+\max|\alpha|)\), which suffices to dominate curvature differences over the fixed unit sample interval. Along a parent path the curvature increments telescope, so coefficient magnitudes of the entire nested-well bank are bounded by a polynomial in \(n\) times \(1+\max|\alpha|\). Every new assigned constant/slope is therefore bounded by a fixed polynomial factor times one plus the largest previous jet magnitude. A common jet denominator increases at each order by a factor dividing the product of the two side-grid squared denominators (including the constant 16). Over \(K=O(n)\) steps, all finite jet coefficients have \(O(n\log(n+1))\)-bit numerators and denominators with a common denominator of that bit length.

Evaluating the finite comparison-series coefficients at the fixed sample grid multiplies this denominator by at most the cube of a side-grid denominator. After clearing this common denominator, every positive leading comparison coefficient has integer numerator at least 1 and every coefficient has magnitude at most \(2^{O(n\log(n+1))}\). Their degrees are \(O(n)\), so a single positive \(\delta=2^{-O(n\log(n+1))}\) suffices for all. Evaluating the jets of degree \(O(n)\) at that same rational \(\delta\) gives actual \(O(n^2\log(n+1))\)-bit coefficients. This includes the sample time denominators. No efficiency claim on the later whole-axis genericity perturbation is needed.

## 8. Independent exact controls

The companion check.py directly tests the compressed two-label conditions, completes missing labels using singleton insertion, checks both forest properties, runs the rational jet refinement and cross-partition invariant at each order, independently verifies every contracted quadratic sample bank and every final comparison series' leading sign, chooses a finite rational \(\delta\), then evaluates all **actual specialized cubic** score differences as homogeneous integer powers with a common positive coefficient denominator. It enumerates all canonical DS3 words through four labels and every cut with both blocks DS2, including previously incompatible root cases. It also uses a separate randomized incremental insertion generator on arbitrary two-block forests, including independently deleted label occurrences. The logged maximum refinement depth includes cases strictly beyond the compatible-root theorem; sample comparisons at all orders and after specialization are exact rational/integer checks. The finite control supplements a proof that terminates uniformly for all label counts.
