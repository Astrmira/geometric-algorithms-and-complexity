# Exact first forbidden whole-axis cubic word beyond the Davenport–Schinzel and tail conditions

**Theorem.** The five-letter order-three word
\[
 W=\mathrm{ABCDBDAEACED}
\]
is impossible as a whole-axis upper-envelope word of real cubic polynomials for every strictly increasing switch schedule. Its tails differ, so the usual common-tail exclusion does not account for its failure. Together with c7-four-universal and the short-word induction in c7-shortest-timing-obstruction, this gives the exact minimum length of a word satisfying the known DS3 and tail necessary conditions but not realizable by cubics: **twelve runs**, over arbitrary alphabet size. It also establishes that the minimum alphabet size for this failure is five. The assertion is about the exact whole-axis word, not all larger words containing it as a subsequence. Unlike the earlier thirteen-run example of schedule dependence, this new forbidden word has no positive schedule at all.

## 1. Contradiction by two complementary leading-coefficient ratios

Suppose for contradiction that the word is realized at eleven strictly increasing switch times \(\tau_1<\cdots<\tau_{11}\). Its open runs are:

| Label | Open run |
|---|---|
| A | (-infinity, tau1) |
| B | (tau1, tau2) |
| C | (tau2, tau3) |
| D | (tau3, tau4) |
| B | (tau4, tau5) |
| D | (tau5, tau6) |
| A | (tau6, tau7) |
| E | (tau7, tau8) |
| A | (tau8, tau9) |
| C | (tau9, tau10) |
| E | (tau10, tau11) |
| D | (tau11, infinity) |

Subtract p_A from every score, so A=0. We use polynomial names as scores. Every contracted pair alternating in four runs forces its difference to be a genuine cubic with three distinct real roots, each simple, and with its leading coefficient oriented towards the fourth run. Indeed select one strict-winning point in each projected run; their alternating signs force three distinct roots, exhaust the cubic degree, and determine the leading coefficient. The argument also permits isolated additional maximum ties, since distinct scores have only finitely many equality points.

In particular the ACAC and CDCD projections give
\[
 C-A=\gamma(x-a)(x-b)(x-\tau_9),\qquad
 D-C=\nu(x-\tau_3)(x-u)(x-d),
\]
where \(\gamma,\nu>0\). The indicated exact roots at tau9 (A to C) and tau3 (C to D) come from the respective adjacent switches. Put \(h=\tau_6\). The root ordering and four comparisons at specified switch times give
\[
 a\le \tau_2,\qquad b\le h,\qquad u\ge h,\qquad d\ge \tau_{10}.
\]
Here are explicit sign justifications. C is positive during its first winning run (tau2,tau3); C(tau2)>=A(tau2)=0, so its first root a is at or before tau2. This uses that the second root b follows that first C run. At tau6 the two winners D,A tie with A=0 and C<=0, so b<=h<tau9. D-C is positive during the D run just before tau6 and negative during the last C run before tau10. At tau10 the two winners C,E tie and D-C<=0, hence d>=tau10. At tau6 we have D-C>=0, so its second root u is at or after h (since tau3<h<d). D's leading coefficient is \(\gamma+\nu\).

The BDBD projection gives
\[
 D-B=\lambda(x-r)(x-\tau_4)(x-\tau_5),\qquad \lambda>0.
\]
The negative tail winner A has the least cubic coefficient, hence B's leading coefficient is nonnegative and
\[
 \lambda\le \gamma+\nu.
\]
At switch tau2, B=C, so D-B=D-C. Since tau2<tau3<=u,d and D-C has strictly negative sign there, r>tau2. At switch tau3, C=D is a maximum, hence D-B>=0, and because tau3<tau4, this implies r<=tau3. In particular
\[
 \tau_2<r\le\tau_3<\tau_4<\tau_5<h\le u<d.
\]
The equality at tau2 therefore yields
\[
 \frac{\lambda}{\nu}
 =\frac{(\tau_3-\tau_2)(u-\tau_2)(d-\tau_2)}
         {(r-\tau_2)(\tau_4-\tau_2)(\tau_5-\tau_2)}
 >\frac{d-\tau_2}{h-\tau_2}
 \ge\frac{d-a}{h-a}.
\]
All factors in the displayed quotient are positive. The first ratio involving tau3 and r is at least one, the factor (u-tau2)/(tau4-tau2) is strictly greater than one, and tau5<h. The last inequality follows from \(a\le\tau_2\) and the monotone increase of \((d-x)/(h-x)=1+(d-h)/(h-x)\) for x<h. Combining with the upper bound on lambda gives
\[
 \boxed{\frac{\gamma}{\nu}>\frac{d-h}{h-a}}. \tag{1}
\]

Symmetrically the AEAE projection implies
\[
 E-A=\mu(x-\tau_7)(x-\tau_8)(x-s),\qquad\mu>0.
\]
The positive infinite tail winner D has the largest cubic coefficient; thus \(\mu\le\gamma+\nu\). At tau9 the two winners A,C tie, so E-A<=0, giving s>=tau9. At tau10 the winners C,E tie, and C-A is strictly positive (all its roots precede tau10), hence s<tau10. Thus \(\tau_7<\tau_8<\tau_9\le s<\tau_{10}\le d\), and the equality E=C at tau10 yields
\[
 \frac{\mu}{\gamma}
 =\frac{(\tau_{10}-a)(\tau_{10}-b)(\tau_{10}-\tau_9)}
         {(\tau_{10}-\tau_7)(\tau_{10}-\tau_8)(\tau_{10}-s)}
 >\frac{\tau_{10}-a}{\tau_{10}-h}
 \ge\frac{d-a}{d-h}.
\]
Indeed b<=h<tau7,tau8; the ratio involving tau9 and s is at least one, and both remaining factors give the strict bound. The last comparison uses tau10<=d and monotone decrease of \((x-a)/(x-h)=1+(h-a)/(x-h)\) for x>h. Consequently
\[
 \boxed{\frac{\nu}{\gamma}>\frac{h-a}{d-h}}. \tag{2}
\]
Multiplying (1) and (2) gives 1>1, a contradiction. No assumptions of equal spacing, generic coefficients, nonzero leading gaps at every pair, or strict nonincident comparisons at switches were used.

## 2. Exact minimum and scope

The pair projections of W in order AB,AC,AD,AE,BC,BD,BE,CD,CE,DE are ABA, ACAC, ADAD, AEAE, BCBC, BDBD, BE, CDCD, CECE, DED, respectively. Thus W is an order-three word with distinct tails. All words on <=4 active labels that meet the known conditions were proved realizable at every schedule in c7-four-universal; and all admissible words of <=11 runs regardless of alphabet were proved universal by the elementary deletion induction in c7-shortest-timing-obstruction. Those two results and the ratio contradiction establish both minimum assertions. The earlier rational rank certificate for unit times in c7-shortest-timing-obstruction remains an independent exact control of this new general argument.

This theorem establishes a genuinely new necessary-language obstruction at five labels, not merely a badly chosen schedule. It does not classify every five-letter word and does not determine the shortest length for a word that is feasible on one open schedule region and infeasible on another. The known thirteen-run example remains a valid upper bound for that distinct question.

## 3. Exact algebraic controls

A dependency-free replay validates the claimed pair projections and the two root-ratio chains using independently sampled rational ordered roots and switches, including equality cases a=tau2, b=h, u=h, r=tau3, s=tau9, d=tau10. Every rational sample gives the two contradictory strict leading-ratio lower bounds. This replay is a check of the ratio algebra/order reasoning, not an assumption of realizability or a proof by sampling. The wholly independent unit-time row identity and rank control live in c7-shortest-timing-obstruction; the universal eleven-run and four-label language construction controls live in the two companion packages.
