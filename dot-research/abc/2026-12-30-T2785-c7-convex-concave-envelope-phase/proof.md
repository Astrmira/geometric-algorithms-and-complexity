# A sharp convex-versus-concave phase in cubic envelope coefficients

Let \(p_i(t)=a_i t^3+b_i t^2+c_i t+d_i\), i=1,...,m, be real cubics (degree drops allowed). Consider their strict upper envelope on the whole real line.

**Convex coefficient graph:** if all pairs (a_i,b_i) lie on the graph of one convex real function (it suffices that distinct leading coefficients have nondecreasing successive secant slopes in b, and equal a have equal b), then the maximum number of strict winner runs is at most \(3m-2\). This bound is sharp for each m, even with a strictly convex coefficient graph. More structurally, the gap between any two consecutive runs of the same label contains strict winners whose leading coefficients are all strictly higher than that label's, or all strictly lower. No mixed higher/lower gap is possible.

**A fixed strictly concave graph:** in contrast, the class
\[
 (a_i,b_i)=(-u_i^2,u_i),\qquad u_i>0,
\]
has maximum whole-axis upper-envelope complexity \(\Theta(m(1+\alpha(m)))\), where \(\alpha\) is the same inverse Ackermann function as in the monograph. The lower bound follows by a precise reciprocal transform and scaling of the *already established* cubic port construction in the main monograph; that underlying construction is not a new result. The concave class can have all u_i distinct and rational. Thus convex and concave in the two leading coefficients have genuinely different behavior, even with exact single-curve constraints.

Both conclusions concern the actual upper envelope. Negating all polynomials gives the corresponding reversed convex/concave statements for lower envelopes. In particular we do not claim superlinear complexity or any solution of unrestricted equal-width marks from the convex theorem alone.

## 1. One-sided leading-coefficient gap law

First assume a generic bank: distinct polynomials, simple pair roots, and no triple ties. Fix any two consecutive strict runs of a common label B. Take a strict B sample u in the first run and v in the second. Every strict winner H≠B between these samples has \(q_H=p_H-p_B\) negative at u,v and positive somewhere in (u,v). If \(a_H=a_B\), then \(b_H=b_B\) by the single-graph hypothesis, q_H is affine, and this sign pattern is impossible.

For a winner H with \(a_H>a_B\), the leading coefficient of q_H is positive. Its signs force exactly three distinct real roots \(s_1<s_2<s_3\), with
\[
 u<s_1<s_2<v<s_3 .
\]
Indeed the first two sign changes occur between the samples, and the third occurs after v because the polynomial is positive sufficiently far to the right. Its positive lobe within (u,v) is precisely \((s_1,s_2)\). For a winner L with \(a_L<a_B\), the leading coefficient of q_L is negative. Its roots \(r_1<r_2<r_3\) similarly satisfy
\[
 r_1<u<r_2<r_3<v
\]
and its positive lobe in (u,v) is precisely \((r_2,r_3)\).

If both types of winner existed, convexity of b as a function of a gives
\[
 \frac{b_B-b_L}{a_B-a_L}\ \le\
 \frac{b_H-b_B}{a_H-a_B}.
\]
Thus the average of the three roots of q_L is at least the average of the three roots of q_H (Vieta's formula). In particular \(\sum r_i\ge\sum s_i\). But \(r_1<s_1\) and \(r_3<s_3\), hence \(r_2>s_2\). The positive lobes of these two winners within the B gap are separated: every higher-leading winner's lobe ends strictly before every lower-leading winner's lobe starts.

The stock is finite. If both types occur, the maximum ending point s2 among all higher-leading winners within the gap is strictly below the minimum starting point r2 among all lower-leading winners. Choose t strictly in between, avoiding the finitely many pair roots. No label that strictly wins anywhere in this gap can be higher than B at t. If any other label had value strictly above B at t, the unique actual winner at t would be another strict winner in the gap, contradicting the catalogue and the lobe separation. Therefore B is the unique strict winner at t. This makes an additional B run between the two prescribed consecutive B runs, a contradiction. The conclusion concerns **all** materialized winners in the gap, including labels occurring solely inside it; it does not rely on a subclass of marked/nested/first/last labels.

## 2. Sharp linear count

Use the generic compressed winner word W, with q≤m used labels. For a repeated label B, take a gap between two consecutive B positions in W. Its contents are nonempty. By Section 1 all those labels have leading coefficients on one side of B.

If a_H>a_B and H appears in this gap, then H has no occurrence before the left B position. Otherwise the resulting projection contains H B H B, a length-four alternation starting with the larger leading coefficient. Such an alternation is impossible: three sign-changing roots in the indicated order use the entire degree of a cubic comparison, so its sign on the far left is fixed by its leading coefficient, and the first winner of any length-four alternation must be the smaller leading coefficient. (This also gives the usual order-three Davenport–Schinzel restriction.) Thus in a higher-leading gap the symbol immediately after the left B endpoint is at its **first occurrence in the entire word**.

Likewise, if a_L<a_B and L occurs in a lower-leading gap, it has no occurrence after the right B endpoint (otherwise B L B L would begin with the higher leading coefficient). The symbol immediately before the right B endpoint is at its **last occurrence in the entire word**.

Charge each higher-leading gap to its next-position first occurrence and each lower-leading gap to its preceding-position last occurrence. Different gaps have different left positions and different right positions, so the charges are injective within each category. The first word position cannot be a next-position charge, and the terminal position cannot be a preceding-position charge. There are at most q-1 charges of each category. The number of repeat positions of W is exactly its number of gaps, hence
\[
 |W|\le q+(q-1)+(q-1)=3q-2\le3m-2.
\]

The same bound applies to literal strict run intervals, including isolated top tangencies. Combine identical polynomials as in the companion common-inflection proof; distinct labelled strict runs of other polynomials are not lost. Choose a strict sample from each resulting original strict run. Between two consecutive such samples sharing their winner A, either another polynomial is strictly above A at some time, or A is weakly maximal throughout and ties some distinct B at a local nonnegative zero t0 of \(q=p_A-p_B\). Degree at most three forces \(q''(t_0)>0\) for that nonnegative isolated zero. The common small perturbation of coefficient data
\[
 p_i(t)\mapsto p_i(t)-\eta(3a_i t+b_i)
\]
makes \(q(t_0)\) negative, because \(3(a_A-a_B)t_0+(b_A-b_B)=q''(t_0)/2>0\). It changes only the linear and constant coefficients, preserving the convex graph exactly, while retaining all finitely many prior strict sample inequalities. A further generic small perturbation of linear and constant coefficients eliminates degenerate differences/triples and keeps all chosen inequalities, so every original strict run still corresponds to a distinct strict run of the generic bank. This establishes the literal bound without any convention regarding splitting at ties.

For sharpness use the rational depressed bank \(p_0=0,\ p_i=-\delta_i(t-r_i)^2(t+2r_i)+1/4\) in c7-common-inflection-sharp-run-law/proof.md, with r_i=4i and increasing positive integer δ_i chosen recursively. It has \(3m-2\) strict sample runs by that explicit proof (strictly increasing δ_i can be arranged while preserving its recursive inequalities). Replace each quadratic coefficient zero by \(\epsilon a_i^2\) for a common sufficiently small positive rational epsilon. All the finitely many strict comparisons persist. The leading coefficients are distinct, and the new b graph is the strictly convex function \(\epsilon a^2\). The upper proof then gives exact sharpness even for this strictly convex graph with m arbitrary.

An immediate consequence for the marked-width question: if the entire old/new bank has a convex coefficient graph, their runs obey the same bound \(3m-2\) (constant offsets do not change a,b). Disjoint closed marked spans and strictly forward overlap permit at most \(\lfloor(3m-3)/2\rfloor\) marked pairs, because neither infinite tail is marked and there must be a distinct unmarked old run between consecutive marked runs. For literal ties/duplicates, after combining duplicates select a strict sample in every positive gap between the original closed spans and on both far tails; the above perturbation preserves the distinction of all these strict samples even when same-label intervals meet at isolated ties. Thus the generic perturbed old word has at least \(2M+1\) distinct runs for M original marks. This upper bound concerns a convex coefficient graph and is not asserted attainable as a count of equal-width marks.

For a mixture of g such convex coefficient classes, the previously proved arbitrary cubic donor-hole law bounds runs of any one owner class of size m_j after inserting all the other labels by \(3m_j-2+2(m-m_j)\). Summing gives at most \((2g+1)m-2g\) whole-axis runs. This uses only that earlier independent donor-hole lemma and has no requirement that different classes share a curve. It is another restricted linear regime when g is fixed.

## 3. Why the fixed concave graph has the general superlinear scale

The already published port lemma in [04-cubic.tex](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/paper/geometric-transversals/chapters/04-cubic.tex), sections "Realization on the whole line" and "Transposing and passing to envelopes" (lemma port/lattice and corollary lattice-envelope), provides real cubic banks of the special form
\[
 P_v(x)=-C_v x^3-A_v x^2+B_v x-\kappa B_v^2,\qquad
 C_v\ge0,\quad A_v,B_v,\kappa>0,
\]
with one shared kappa, and a table of strict-separation rows at positive x. In the final envelope argument, cut size two and active row size m_0=16 give an L-label stock with H distinct full pair-rows satisfying \(4H\ge rL\), and the growth estimate \(L+r+1\le A_{r+5}(3)\) for large r. These are the previously established table properties. We use them as a source theorem, not claim an independent construction of the original superlinear cubic envelopes.

Normalize by multiplying all polynomials and row heights by \(\kappa\). This preserves every strict comparison and replaces B by \(\kappa B\), so the constant coefficient is now \(-B^2\) with shared kappa exactly one. Subtract the same \(x^3\) from every polynomial and row height, ensuring C>0, still preserving all comparisons and this special form.

For any n with sufficiently large \(\alpha(n)\), set \(r=\alpha(n)-6\). The source bound gives \(L\le A_{r+5}(3)<n\) by definition of the minimal Ackermann index. Make \(q=\lfloor n/L\rfloor\) copies, so qL≥n/2. A copy of scale s uses \(s^2P_v(x/s)\) and scales all row coordinates by \(x\mapsto sx,\ y\mapsto s^2 y\). Its parameters become \(C_v/s,A_v,sB_v\), while the constant is still minus the square of its linear coefficient. Thus the exact special form and shared kappa one survive.

These copies can be isolated at all their strict row samples by geometrically separated positive scales. For two scales with ratio u tending to zero, at each small-copy row the large-copy polynomial \(P(ux)\) tends to the strictly negative constant, while its required small-row height is \(u^2 y\to0\). At a large-copy row the small-copy score \(u^2P(x/u)\) tends to minus infinity because every leading coefficient is strictly negative. Since the base bank and its row list are finite, one sufficiently small ratio and all smaller ratios ensure all cross-copy inequalities. Within copies, positive changes preserve strict comparisons. This is the same scale-isolation principle used earlier in the source chapter, here noting that it preserves the exact constant/linear coefficient relation.

In each copy sort its H distinct full pair-rows by abscissa. For successive distinct pairs E,F choose labels i∈E\setminus F, j∈F\setminus E. Independently retain each of the qL labels with probability one half. With probability at least 1/16, i and j are retained and all other members of E∪F are removed; at those two strict rows these are then distinct unique winners. Other labels are strictly below the pair threshold, including by isolation all labels from other copies. Each such event forces a winner change in the intervening open interval. These intervals are disjoint across consecutive rows and copies. The expected number of forced switches is at least \(q(H-1)/16=\Omega(q r L)=\Omega(n\alpha(n))\), as r grows. Some retained subfamily achieves this number. Pad to exactly n distinct polynomials if needed by copies of one retained polynomial with increased positive A coefficient: these are strictly lower for positive x than the retained one, still of the special form, and preserve all our witnessed positive-axis strict comparisons. Small alpha case only needs an Omega(n) lower bound, supplied by the same scale isolation applied to a single polynomial with negative cubic/constant terms and one positive row.

Now apply the reciprocal transformation
\[
 Q_v(t)=t^3P_v(1/t)=-B_v^2t^3+B_v t^2-A_v t-C_v .
\]
For t>0 the multiplier \(t^3\) is strictly positive; it preserves every strict winner comparison at the corresponding positive x=1/t and reverses the order of those samples. Thus all forced switches transfer to the positive t-axis, and consequently to the whole real line. The two leading coefficients lie on the same fixed strictly concave graph \(b=\sqrt{-a}\), independent of n or kappa. If desired make all original B_v>0 distinct by arbitrarily tiny rational perturbations in the finite stock (set the constant to \(-B_v^2\) anew); all the finite strict winner comparisons survive. The remaining coefficients can also be rationally approximated preserving them. Therefore this fixed graph permits rational banks with distinct leading coefficients and the claimed Omega complexity. The matching O bound is the standard order-three Davenport–Schinzel bound for arbitrary cubics, also in the cited monograph. No logarithmic-bit claim for the fixed graph is made here.

## 4. Independent literal exact controls

convex-check.py uses exact rational root-factor isolation and all complementary-interval evaluations, as in the common-inflection control. Five strictly convex-graph perturbations of the explicit sharp family (m=3,5,8,12,20) attain the full \(3m-2\) run count. Twelve independent random convex chains and a true noncommon-inflection tangency stock also pass. Every repeated gap's actual winning label leading coefficients are tested for common side and its exact first/last charging counts are independently checked. The tangent perturbation is evaluated literally in this noncommon-center stock.

For a small explicit concave counter-control, three polynomials \(0,\ t^3-(63/10)t^2+(73/10)t-1,\ 2t^3-20t^2+64t-65\) have the strict word \(ABACACBC\) at times 0,...,7 (all sixteen comparisons have positive margin at least one). This already exceeds the convex capacity seven. The accompanying concave-check.py uses a rational time-affine transform and common polynomial to put these three leading pairs on exactly the fixed concave curve (-49,7),(-25,5),(-1,1), while moving all strict samples to positive t. Inverse reciprocal gives the original port form with kappa one. It independently checks scaling isolation of 2,3,5 copies, all positive sample comparisons in both coordinates, and every pointwise reciprocal identity with exact fractions. This finite control is not used as proof of the superlinear asymptotic; that part follows from the precisely cited source table and the independent transform argument above.
