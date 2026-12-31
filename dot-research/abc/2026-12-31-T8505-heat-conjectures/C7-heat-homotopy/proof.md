# C7: heat-flow homotopy of whole-axis cubic envelopes

Let a bank of real polynomials \(p_i(t)=a_i t^3+b_i t^2+c_i t+d_i\), \(i=1,\ldots,n\), be given. Common forward or backward heat flow preserves the degree bound exactly:
\[
          p_i^{h}(t)=e^{h\partial_t^2}p_i(t)=p_i(t)+h p_i''(t).
\]
Here \(h\) may be any real number. For cubic or lower polynomials the exponential series terminates. This is a structural deformation of the *whole* envelope, not a generic perturbation separately chosen for each time or each pair.

## 1. Pairwise variation and regularization

Every nonzero pair difference transforms by the same rule. A quadratic \(A t^2+B t+C\) has discriminant under heat flow \(B^2-4A(C+2Ah)\), strictly decreasing in \(h\). Write a cubic difference in depressed coordinates \(A(z^3+Pz+Q)\), where \(z=t+B/(3A)\) and \(A\ne0\). Under heat flow it becomes
\[
     A(z^3+(P+6h)z+Q)
\]
with discriminant \(A^4(-4(P+6h)^3-27Q^2)\), a strictly decreasing function of \(h\). Thus each nonlinear nonzero pair has at most one parameter at which its real roots collide; the count of distinct real roots for regular parameters never increases as \(h\) increases. Linear and nonzero constant differences are unchanged. This also shows all nonzero pair differences have only simple real roots except at finitely many heat parameters (roots at infinity are not being counted).

Every finitely many original strict winner observations remain valid for sufficiently small \(|h|\), by continuity. For a generic such \(h\), isolated ties of distinct labels inside an open run are impossible, because the simple root of their difference would entail a change in sign. In particular an original extreme-length physical word can be realized with no isolated interior ties by arbitrarily small heat flow: pick one strict point per original run. The new word contains the old word as a subsequence by these sample points. If the original length already is the global physical maximum for that label count (or the abstract DS maximum), no additional run is possible, so the new word is exactly the old word. More generally this holds for any word already maximal under strict-word supersequence in that realization class. The switch times may move, and third-party ties at the remaining switches are not excluded by simple *pair* roots. This argument does not assert preservation of arbitrary nonmaximal words.

The count of *upper-envelope runs* itself is not monotone under forward heat. Exact example: \(p_A=t^2,p_B=-t,p_C=t\). At \(h=0\), the word is ABCA; \(A\) is tied with both at zero but loses in both neighboring intervals. For \(0<h<1/8\), \(p_A^h=t^2+2h\) and the other two are unchanged. For \(t<0\), line \(B\) wins exactly between the two negative roots of \(t^2+t+2h\); for \(t>0\), line \(C\) wins exactly between the two positive roots of \(t^2-t+2h\). Thus the exact new word is ABACA, length five instead of four, even though no pair gains real roots. This illustrates why no whole-envelope monotonicity is inferred from pairwise variation.

## 2. Finite generic event description

A generic bank with all cubic leading coefficients distinct and with the algebraic exceptional cases below excluded has only finitely many critical parameters. Every pair collision contributes at most one real parameter by Section 1. For three distinct labels, put \(q=p_i-p_j,r=p_i-p_k\). A three-way equality under heat flow implies
\[
      q(t)+h q''(t)=r(t)+h r''(t)=0.
\]
Eliminating \(h\) gives \(q r''-r q''=0\). This polynomial has degree at most three: its possible fourth-degree terms cancel. Generically it is not the zero polynomial, and the linear polynomials \(q'',r''\) have no common zero, so each real root determines at most one \(h\). Both exceptional conditions are algebraic and proper, e.g. \(q=t^3,r=2t^3+t^2+1\) has nonzero eliminated polynomial and distinct second-derivative zeros. They can be excluded simultaneously for the finite tuple inventory; distinct-leading-coefficient conditions can be included in the same generic open set. There are thus no more than \(\binom n2+3\binom n3\) candidate critical heat parameters.

The literal strict-winner word is constant on each interval complementary to this finite set. Indeed without pair discriminant events, a top binary switch is at a simple root and persists locally as the parameter varies. Without triple events, exactly two labels are equal at a top switch; all other scores have a strict gap and remain below in a sufficiently small neighborhood. Elsewhere the unique top label remains stable locally. On a compact neighborhood of any regular parameter, the fixed leading coefficients and bounded lower coefficients give a uniform root bound, hence both tails are stable as well. This proves local constancy of the entire word. Simultaneous crossings of two disjoint pairs below different score levels do not invalidate the argument; only a top pair matters. A coincident top value of both pairs would instead be a triple event.

At an isolated simple top event there are explicit local run update laws:
- A genuine double-root collision of one pair, strictly above the others, removes the two neighboring switches under forward heat. A label that won only between the two approaching roots disappears there, and the common exterior winner's runs merge (change of length \(-2\)). If the collision is below another top polynomial it does not affect the envelope.
- At a transverse three-way top event, order the three slopes \(s_a<s_b<s_c\) at the contact and write \(\eta_i=p_i''(t)\) for their heat velocities. The low- and high-slope labels remain the outer local winners. The middle can win in a small intervening run on one side of the critical heat parameter. Its first-order margin at the crossing of the outer curves has derivative
\[
  \Delta=\eta_b-\eta_a-\frac{s_b-s_a}{s_c-s_a}(\eta_c-\eta_a).
\]
This follows from implicit differentiation of the outer equality, for which the switching time derivative is \(-(\eta_c-\eta_a)/(s_c-s_a)\). If \(\Delta\ne0\), the middle run is present on the side \(\Delta(h-h_0)>0\) and absent on the other. Because the middle slope is strictly between the outer slopes, the three intersections and the local upper-envelope order are thereby fixed in a sufficiently small neighborhood. The length change is \(+1\) if \(\Delta>0\), else \(-1\), as \(h\) increases. Again, no change occurs for a triple contact strictly below a fourth score. This local formula is only for the stated transverse isolated event; it does not claim independence of simultaneous events.

For nongeneric banks there may be persistent equality-root coincidences or multiple top events, and the generic finite-event count is not used without checking those cases. Irrespective of genericity, sufficiently large positive \(h\) leaves at most one real root of each nonzero pair, so no two distinct winners can alternate ABA; the word then has at most \(n\) runs (identical polynomials may be ignored or treated as non-strict throughout).

## 3. Exact asymptotic words from a planar coefficient hull

Assume all \(a_i\) are distinct and no three coefficient points \((a_i,b_i)\) are collinear. Other coefficients are arbitrary. Let \(U\) be the labels on the upper convex-hull chain of these points in increasing \(a\), and \(L\) the labels on the lower chain in decreasing \(a\). Both include the two extreme \(a\)-labels, and for \(n=2\) each consists of the two endpoints. With \(n=1\), the word is always the single label and the formulas below are interpreted separately.

**Theorem.** For all sufficiently large positive \(H\), the exact whole-axis winner word of \(p^H\) is \(U\). For all sufficiently large positive \(H\), the exact whole-axis winner word of \(p^{-H}\) is the concatenation \(U,L,U\), compressing the duplicate endpoint between successive chains. Its length is exactly \(2|U|+|L|-2\le2n\), and the bound \(2n\) is attained if every coefficient point lies on the upper hull.

**Positive proof.** For each distinct pair, with relative coefficients \(A\ne0,B,C,D\), the heat difference is \(A t^3+B t^2+C t+D+H(6At+2B)\). Its discriminant is strictly negative for all sufficiently large \(H\), so its only real root is simple. Dividing by \(H\) gives the linear polynomial \(6At+2B\) uniformly on any fixed compact interval, and signs immediately to each side of its root force the cubic's unique real root to converge to \(-B/(3A)\). Hence all pair roots eventually lie in a bounded region. The upper envelope of the line bank \(3a_i t+b_i\) has exactly the increasing-slope labels on the upper coefficient hull. At a top crossing of lines, exactly two labels tie because three coefficient points are never collinear. All other line scores are uniformly lower near that crossing; scaled physical scores converge uniformly there. The pair difference of the two top labels has one simple crossing converging to the line crossing. Away from these small crossing neighborhoods and on the bounded domain, the line winner has a uniform strict gap; outside the root region no further changes occur. Thus the exact physical word eventually equals \(U\), not only pointwise at fixed sample times.

**Negative proof.** Write \(h=-H\) and
\[
    p_i^{-H}=a_i(t^3-6Ht)+b_i(t^2-2H)+c_i t+d_i .
\]
For each relative pair difference, use \(t=r\sqrt H+y\), \(r\in\{-\sqrt6,0,\sqrt6\}\). Then
\[
\begin{split}
  q^{-H}(r\sqrt H+y)=&
  H(r^2-2)(3Ay+B)\\
  &+\sqrt H(3r A y^2+2r B y+r C)\\
  &+(A y^3+B y^2+C y+D).
\end{split}
\]
Each of the three bands has a limiting simple linear root at \(y=-B/(3A)\), because \(r^2-2\ne0\). Evaluate at any two sufficiently close fixed values on opposite sides of this limiting root. For large \(H\) the signs are opposite, ensuring a real root in each band. The three bands are disjoint and the polynomials are cubic, so these are all roots, each simple. In each band the scaled score bank converges uniformly on every compact \(y\)-interval to \((r^2-2)(3a_i y+b_i)\). For \(r=\pm\sqrt6\) this is a positive scalar times the upper-envelope line bank; at \(r=0\) it is negative and gives the lower-envelope line bank. Since the pair root inventory has been exhausted and all limiting top crossings are binary, the same strict-gap and crossing-neighborhood argument as in the positive proof shows that each band has exactly the corresponding line-envelope word, with no intervening hidden runs. Between bands there are no further pair roots; the endpoint winners agree (first \(U\) ends at maximum \(a\), \(L\) starts there and ends at minimum \(a\), final \(U\) starts there). Thus the full word is precisely the compressed concatenation. This also controls the unbounded tails.

The upper and lower hull chains share only the two endpoint vertices; their total length is at most \(n+2\). Therefore \(2|U|+|L|-2\le |U|+n\le2n\). With coefficient points on a downward strictly concave graph \(b=-a^2\), all points lie on the upper hull, only endpoints on the lower hull, and the negative heat word reduces to \(UU\) (length \(2n\)). This is a sharp asymptotic theorem for this heat homotopy, **not a bound on arbitrary cubic words**.

## 4. Exact controls and exploratory 31-bank trace

Data file repeats the previous 31/161 rational bank (T after 30/156 closure), to make this packet stand alone. Run `node check.mjs data.json. It transforms coefficients at rational \(h\) by integer arithmetic and uses exact rational Sturm sequences with complete root isolation (all pair root intervals disjoint in these controls) to replay the entire upper envelope including tails. The root isolation code is adapted from that prior exact bank checker, with additional controls. Eight distinct rational heats of the real 31-label bank give exactly:
- \(-10^{-10},-10^{-9},-10^{-8}\): lengths 161,160,159;
- \(10^{-14},10^{-13},10^{-9}\): lengths 161,159,157;
- \(1,100\): 22,22.
It also verifies the three-label ABACA counterexample at \(h=1/20\). Nineteen separate integer generic-leading banks on 2–8 labels (seven sharp, twelve random) replay both positive and negative limiting words at \(h=\pm10^{12}\); exact planar convex-hull chains and all physical words agree. Each of the seven sharp banks yields \(2n\) negative-heat runs. In total 47 exact whole-axis replays, 9,015 isolated pair roots, 819,275 rational isolation splits, 868,679 reported exact assertions pass.

Separately `python heat-events.py data.json is an exploratory high-precision (mpmath 115 decimal digits) top-event sweep through the 31-bank. Algebraic pair/triple elimination candidates are evaluated numerically. It yields 339 top-event candidates, no ambiguous reports in this precision, 170 negative and 169 positive. Starting from 161 at zero, cumulative simple-event updates never exceed 161 in either direction; the eight rational controls above match the corresponding length predictions. Raw numerical trace is split by parameter sign into heat-events-negative.json and heat-events-positive.json. This is **not** an exact full-event audit, and its apparent absence of 162 does not establish an obstruction even for this specific heat family without exact event isolation/top-order checking. The 31-label free-clock problem is not closed; earlier exact 161 lower and abstract 162 lower remain.
