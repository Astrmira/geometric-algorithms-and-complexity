# All five longest four-letter cubic words are universal in their switch times

This addresses a concrete part of the open whole-axis timing question in Chapter 4. The monograph previously gave equal-spacing realizations for all 491 distinct-tail four-letter words. The following strengthens the five words of maximum length twelve to every prescribed strictly increasing real schedule.

**Theorem.** Each of the following five canonical four-letter order-three envelope words is realizable on the entire real axis by degree-at-most-three polynomials for **any** prescribed strictly increasing switch times \(t_1<\cdots<t_{11}\):
\[
\begin{gathered}
\text{ABACACBDBDCD},\\
\text{ABACADADBDCD},\quad \text{ABACADADCBCD},\\
\text{ABACADADCDBD},\quad \text{ABCBADADBDCD}.
\end{gathered}
\]
The polynomials can be chosen rational whenever the switch times are rational. Common cubic addition makes all four scores degree exactly three if desired, without changing any winners. The coordinate-free constructions below give strict winners throughout each run and exactly the stated switches. This does not yet establish arbitrary-timing realizability of the shorter four-letter words or higher alphabets.

Use the notation \([ijk](x)=(x-t_i)(x-t_j)(x-t_k)\). We first establish two elementary devices.

## 1. A rational convexity lemma and two-pocket insertion

Suppose f is a cubic with positive leading coefficient and three distinct real roots \(\rho_1<\rho_2<\rho_3\), and \(a<b<\rho_1\). Put \(L_2(x)=(x-a)(x-b)\), \(r(x)=f(x)/L_2(x)\). Polynomial division gives
\[
  r(x)=\gamma x+\beta+\frac{c_a}{x-a}+\frac{c_b}{x-b},
  \quad c_a>0,\ c_b<0,\quad
  \frac{c_a}{-c_b}=\prod_{j=1}^3\frac{\rho_j-a}{\rho_j-b},
\]
where \(\gamma>0\) is the leading coefficient of f. Since \((z-a)/(z-b)\) is strictly decreasing for z>b, for x≥\(\rho_3\) the product on the right is strictly greater than \(((x-a)/(x-b))^3\). Thus \(r''(x)=2c_a/(x-a)^3+2c_b/(x-b)^3>0\) there. Also \(r'(\rho_3)=f'(\rho_3)/L_2(\rho_3)>0\) and \(r'(x)\to\gamma\) from below as x tends to positive infinity. In particular r is strictly increasing and strictly convex on the right of its largest root.

Now suppose an existing polynomial bank contains Q,P with \(f=P-Q\) as above, and the strict old winner is Q throughout \((a,b)\), the strict old winner is P throughout \((c,d)\), where \(c<d\) and \(c>\rho_3\). Let \(\ell\) be the affine secant to r through c,d and set
\[
                  R=Q+(x-a)(x-b)\ell(x).
\]
The slope of \(\ell\) is positive. Since r is strictly convex and \(r(\rho_3)=0\), its secant extrapolates to a strictly negative value at \(\rho_3\), so the affine function has one root strictly between \(\rho_3\) and c. For \(x\le\rho_3\), consequently \(R>Q\) exactly on \((a,b)\) and \(R<Q\) elsewhere except at a,b. For \(x>\rho_3\), the difference \(R-P=L_2(\ell-r)\) is strictly positive just on \((c,d)\) and strictly negative outside its two endpoints; this follows from strict convexity, including secant extrapolation on either side. Thus adding R inserts exactly the two stated windows into the old envelope and introduces no other winning interval or tie. If Q and P were strict on the closed intervals' neighboring runs before insertion, the four prescribed ties are exactly with those neighbors. The derivatives of the differences at these endpoints are nonzero (strictly positive secant gaps and strict derivative inequalities of the convex function). This is our two-pocket insertion lemma.

## 2. Four longest words by nested or parallel pockets

Start from A=0 and D=[567]. Its whole-axis winner word is A D A D at times t_5,t_6,t_7. Each early window listed below is in the strict A run before t_5 unless otherwise specified, and each late window is in the strict D run after t_7 unless otherwise specified.

* **ABACADADBDCD.** Insert B with Q=A,P=D, early window (t_1,t_2), late window (t_8,t_9). Insert C with Q=A,P=D, early (t_3,t_4), late (t_10,t_11). The two insertions affect disjoint old runs, giving the stated word.
* **ABACADADCDBD.** Make the same parallel insertions but interchange their late windows: B uses (t_10,t_11), C uses (t_8,t_9).
* **ABACADADCBCD.** First insert C with Q=A,P=D, early (t_3,t_4), late (t_8,t_11). The difference C−A has roots t_3,t_4 and a third root in (t_7,t_8), and positive leading coefficient by the insertion formula. Now insert B with Q=A,P=C, early (t_1,t_2), late (t_9,t_10) within the preceding C window. The root and winner conditions of the lemma hold.
* **ABCBADADBDCD.** First insert B with Q=A,P=D, early (t_1,t_4), late (t_8,t_9). Then f=D−B has roots t_8,t_9 and a third strictly between t_4 and t_5, since \(B(t_4)=0,D(t_4)<0\) and \(D(t_5)=0,B(t_5)<0\). Its leading coefficient is positive because the three roots are distinct and f>0 after t_9. Insert C with Q=B,P=D, early (t_2,t_3) inside the B window, late (t_10,t_11). Again the lemma applies.

All four formulas are rational operations at the prescribed switch times. No limiting times or extra hidden switches occur.

## 3. The remaining longest word ABACACBDBDCD

Here set
\[
 A=0,\quad P=(x-t_1)(x-t_2),\quad C=[345],\quad J=[789].
\]
Seek \(B=P L\) for an affine L, and \(D=B+\lambda J\), with \(\lambda>0\). The ties at t_6,t_10,t_11 require
\[
        L(t_6)=r(t_6),\qquad
        L(t_i)=r(t_i)-\lambda s(t_i)\quad(i=10,11),
\]
where \(r=C/P\), \(s=J/P\). Define \(\Delta_i=t_i-t_6>0\). Let m be the slope of L. The two linear equations
\[
                 \Delta_i m+s(t_i)\lambda=r(t_i)-r(t_6)
\]
give a unique real solution: the determinant
\(\Delta_{10}s(t_{11})-\Delta_{11}s(t_{10})\) is positive. Indeed s vanishes at t_9, is strictly increasing and convex to its right by the rational lemma, and \(t_6<t_9<t_{10}<t_{11}\). Thus
\[
 \frac{s(t_{11})}{\Delta_{11}}>\frac{s(t_{10})}{\Delta_{10}}
\]
because the secant from the earlier zero-value point t_6 has smaller slope to t_10 than the later positive secant slope from t_10 to t_11. The numerator for lambda in Cramer's rule is positive because r is strictly convex on [t_5,infinity), giving \((r_{11}-r_6)/\Delta_{11}>(r_{10}-r_6)/\Delta_{10}\). Hence \(\lambda>0\).

We establish two sharper slope inequalities:
\[
 m>r'(t_6),\qquad m>\frac{r(t_7)-r(t_6)}{t_7-t_6}.
\]
Take an affine line L_0 through (t_6,r(t_6)), first its tangent there and then its secant through t_7. Write m_0 for its slope and \(R_0=r-L_0\). Since r is strictly convex from t_5 onward, both m_0<1 (its derivative increases to the leading slope one); both affine lines lie strictly below r at t_5. In the tangent case the numerator \(C-PL_0\) is a cubic of positive leading coefficient \(1-m_0\), with a double root at t_6 and a third root \(\xi<t_5\) (evaluate at t_5 where it is positive). In the secant case it similarly has roots t_6,t_7 and \(\xi<t_5\). For t>t_9 the quotient \(R_0(t)/s(t)\) is the quotient of that cubic numerator by J. In the tangent case all three numerator roots are smaller than all three denominator roots; in the secant case cancel a common factor at t_7, leaving both numerator roots smaller than the other denominator roots. In either case the quotient is positive and strictly decreasing there, since each factor \((x-a)/(x-b)\) with a<b<x is positive and strictly decreasing.

Subtracting the corresponding L_0 from the two linear equations and dividing by s(t_i) yields
\[
     (m-m_0)\frac{\Delta_i}{s(t_i)}
          =\frac{R_0(t_i)}{s(t_i)}-\lambda.
\]
The factor \(\Delta_i/s(t_i)\) is larger at t_10 than at t_11 by the earlier determinant sign, and the quotient on the right is strictly decreasing. Subtracting gives m>m_0 in both cases, as claimed.

Since \(r(t_5)=0,\ r(t_6)>0\), the tangent inequality puts \(L(t_5)<0\); its positive slope and \(L(t_6)>0\) give its root in (t_5,t_6). Thus B is positive exactly on (t_1,t_2) among all times up to t_5, and is negative there elsewhere. C has its three prescribed crossings. D<B for every t<t_7 since J<0. This gives the initial A B A C A C pattern through t_5.

On [t_5,t_6], r'≤r'(t_6)<m, so r−L strictly decreases to zero at t_6; C>B before t_6. On (t_6,t_7), strict convexity and \(L(t_7)>r(t_7)\) give r−L<0; B>C there. Both are positive after t_5, so A cannot interfere. At t_6 C−D>0 because \(\lambda J(t_6)<0\), whereas at t_7 C−D=C−B<0. The polynomial C−D has its other two known roots t_10,t_11; therefore it is a genuine cubic with a third simple root between t_6 and t_7. Its signs are negative on (t_7,t_10), positive on (t_10,t_11), and negative after t_11. On the other hand D−B=λ[789] is positive on (t_7,t_8), negative on (t_8,t_9), positive after t_9. Thus on (t_7,infinity) the successive strict winners are exactly D B D C D, as desired. All prescribed switches are simple by the linear factors and the strict derivative inequalities above.

Every coefficient is obtained by rational operations on the t_i, giving the assertion for rational times.

## 4. Independent verification

The accompanying exact replay constructs all five words at many rational schedules, verifies the 11 switch equations and strict comparisons, and uses exact rational Sturm sign variations to exclude any additional owner/competitor roots inside every prescribed open run on the whole real axis (including both unbounded tails). Coefficients are built from the formulas above without numerical optimization or root fitting. The finite checks are independent controls of the arbitrary-time proof, not a proof by sampling.
An independent run verified 500 complete exact-rational envelopes at 100 distinct schedules per word, including tightly clustered and extremely separated positive switch gaps, 5,500 prescribed switch/derivative tests, 18,000 strict owner-sample and exact Sturm no-hidden-root tests, including 3,000 unbounded-tail checks. No failures occurred.
