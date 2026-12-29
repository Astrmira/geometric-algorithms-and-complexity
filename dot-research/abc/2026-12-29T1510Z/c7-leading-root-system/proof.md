# A general leading-coefficient root-interval obstruction and 30 exact schedule-dependent words

This note gives a computationally small, purely necessary linear system for prescribed whole-axis cubic envelope words, using **only one variable per label**, its cubic leading coefficient, rather than all four polynomial coefficients. It generalizes the five-label product-ratio arguments in c7-thirteen-motif-and-timing. It detects a family of nonrealizable schedules by short rational positive-dependence certificates. For equal-spaced switches in the five-letter distinct-tail DS3 family we found 32 such certificates; every one uses exactly five rows with a positive dependence spanning rank four. Of these thirty words have a verified rational feasible schedule in a different open region (eighteen reversal-equivalence classes), and two are forbidden at all schedules by the earlier independent geometric motif. In particular it gives fourteen length-fourteen and eleven length-fifteen timing-dependent words (fifteen new reversal classes), beyond the length-thirteen examples.

## 1. Interval constraints for forced cubic differences

Let w be a prescribed word on n labels with distinct tails L,R, switch times t_1<...<t_m, and polynomials p_a of degree at most three. For every pair {a,b} whose contracted projection has four runs a b a b, the difference p_b-p_a is a genuine cubic with three distinct simple real roots by the three sign alternations, and its leading coefficient is
\[
 \Delta_{ab}=\ell_b-\ell_a>0,
\]
where \(\ell_a\) denotes the cubic coefficient of p_a. Each of the three roots belongs to an elementary closed interval, derived from the word and the prescribed coordinate list: for a projected transition from label a to b, take the ending coordinate of the last a occurrence in that projected run and the starting coordinate of the first b occurrence in the next projected run. At those two endpoints the respective owners are maximum, so the difference has opposite weak signs; there is a root in this interval. Distinct projected-run gaps give separated intervals and the cubic has exactly one root in each. If the two concerned occurrences are adjacent in the full word, the interval is a singleton at their switch. This remains true when nonincident scores tie at isolated times.

For a forced pair \(\{a,b\}\), write its three intervals as \(I_j=[u_j,v_j]\), and define, at any point t,
\[
 m_{ab}(t)=\prod_{j=1}^3\min_{r\in I_j}|t-r|,\qquad
 M_{ab}(t)=\prod_{j=1}^3\max_{r\in I_j}|t-r|.
\]
Both are elementary, rational for rational t and rational interval endpoints. Use \(\Delta_{\{a,b\}}\) for the positive leading difference in the forced projection orientation. Factoring the cubic gives
\[
 m_{ab}(t)\Delta_{\{a,b\}}
 \le |p_a(t)-p_b(t)|
 \le M_{ab}(t)\Delta_{\{a,b\}}.
\]
The minimum can be zero (if t lies in one root interval) and the formula is still valid.

At any actual switch \(p_x(t)=p_y(t)\), and any third label z for which both {x,z}, {y,z} are forced pairs,
\(|p_x-p_z|=|p_y-p_z|\) there. Consequently the two homogeneous inequalities
\[
 M_{yz}(t)\Delta_{\{y,z\}}-m_{xz}(t)\Delta_{\{x,z\}}\ge0,
 \qquad
 M_{xz}(t)\Delta_{\{x,z\}}-m_{yz}(t)\Delta_{\{y,z\}}\ge0
\]
must hold. Supplement these rows for all switches and third labels with the strict forced-pair rows \(\Delta_{\{a,b\}}>0\), and the weak tail rows \(\ell_a-\ell_L\ge0,\ \ell_R-\ell_a\ge0\). These are linear inequalities in just the n leading coefficients. Their common additive direction can be removed. If at least one pair is forced, the leading span must be positive and the tails have the least/greatest leading coefficients; normalize \(\ell_L=0,\ell_R=1\). Then a linear program can maximize the minimum forced-pair gap while maintaining all other inequalities. A strictly positive optimum is **necessary**, not sufficient for realization. For a word with no forced pairs the strict part is empty.

There are at most O(n^2) pair rows and O(nm) switch-comparison rows. Pair root intervals are computed by a scan of occurrences or projections; all arithmetic is rational for rational switch input. This provides a practical leading-only rejection test, not an exact full-schedule decision procedure. In particular it avoids trying to infer the lower coefficients or unobserved exact root positions. For rational prescribed times of B-bit coordinates the interval products and all row entries also have O(B)-bit rational complexity (each is a product of at most three rational differences). The usual rational LP feasibility algorithm is polynomial in n,m,B. Every rejection has a sparse exact certificate on at most n rows: scale any putatively feasible leading vector so every finite strict row is at least one, and use the standard linear Farkas alternative on this weak system. Its nonnegative dependence weights have positive weight on a strict row. Pick such a row r; its negative is a nonnegative combination of the remaining rows. Conic Caratheodory in the at most n-1 dimensional common-leading-zero-sum row space represents it using at most n-1 other rows, and the rational cone admits rational coefficients by solving independent rows. Together with r this gives the claimed n-row certificate (or simply the one-row zero certificate if r=0).

## 2. Short exact rejection certificates and open negative regions

A certificate consists of a nonempty set of necessary inequality rows and positive rational/integer weights whose weighted sum is the zero row, with at least one row from a strict forced pair. This is impossible at any real leading vector. Check a proposed certificate by independently computing its interval endpoints and products, then the coefficient identity. No numerical optimizer or degree-three coefficient solve is needed to validate it.

For five labels a certificate on five rows spanning rank four (after removing the common additive coordinate, equivalently in the original five leading coordinates whose rows sum to zero) automatically proves an open negative timing region: the 4-rank persists under a sufficiently small continuous change in times, and the one-dimensional dependence has a continuous normalized generator (signed 4-by-4 minors after selecting independent columns). Its strictly positive coordinates remain positive. The inequality row functions are continuous (including their elementary min/max absolute distance factors). The strictness of each forced-pair row is unchanged by varying times within strictly increasing schedules. Thus every point in that small neighborhood is impossible.

For example, for W=ABCDBDAEACED the unit-time certificate has just these five rows, where alpha=ell_A,...,epsilon=ell_E:
* strict row delta-gamma (C,D leading gap);
* 6(delta-beta)-32(delta-gamma), from B=C at switch 2 relative to D;
* 6(epsilon-alpha)-32(gamma-alpha), from C=E at switch 10 relative to A;
* beta-alpha, from the negative A tail;
* delta-epsilon, from the positive D tail.

The weights (320,13,3,78,18) are positive, and their weighted sum is identically zero. This recovers the earlier unit-time rejection using only the five leading variables; the earlier root-ratio argument is still stronger, proving W forbidden for every schedule.

## 3. The simple pair-ratio subcriterion

The obstruction of Section 1 also has a convenient two-comparison specialization. Let the tails be A,D and let B,C,E be distinct other labels with forced projections ACAC, CDCD, BDBD, AEAE. Write positive leading differences \(\gamma=\ell_C-\ell_A,\ \nu=\ell_D-\ell_C,\ \lambda=\ell_D-\ell_B,\ \mu=\ell_E-\ell_A\). The tail rows give lambda,mu <= gamma+nu. Suppose an early B=C switch at s precedes the actual three roots of both D-C and D-B, and a late C=E switch at z follows the actual three roots of both C-A and E-A. For each root interval write lower and upper endpoints lo,hi. Set
\[
 L_{\min}=\frac{\prod_j(\operatorname{lo}_j(D-C)-s)}
                   {\prod_j(\operatorname{hi}_j(D-B)-s)},\quad
 M_{\min}=\frac{\prod_j(z-\operatorname{hi}_j(C-A))}
                   {\prod_j(z-\operatorname{lo}_j(E-A))}.
\]
When all displayed factors are positive, the two exact tie equations imply lambda/nu >= L_min, mu/gamma >= M_min. The tail upper bounds then imply gamma/nu >= L_min-1 and nu/gamma >= M_min-1. Thus L_min,M_min>1 and (L_min-1)(M_min-1)>1 suffice for impossibility.

It is enough to certify D-C's first interval starts strictly after s, D-B's first upper endpoint exceeds s and its second lower endpoint exceeds s. Then D-C(s)<0, and equality D-B(s)=D-C(s) makes D-B negative at s; since s precedes or equals its second root, s must be strictly before its first root. This handles a weak first lower root bound equal to s without dividing by zero. Similarly if the last C-A interval ends strictly before z, the last E-A interval's lower endpoint is below z, and the second E-A upper endpoint is below z, then E-A(z)=C-A(z)>0 and z necessarily follows E-A's last root. Both deductions only use the simple signs of a positive-leading three-real-root cubic.

Using these interval conditions, the two-comparison criterion at unit times finds exactly seven of the five-letter canonical words in the exhaustive family (the count refers to this explicit conservative criterion, evaluated by the accompanying simple enumerator):
* 12 runs: ABCDBDAEACED, lower ratios 16/3 and 16/3.
* 13 runs: ABCBDBDAEACED (15/8,6), its reverse ABCDBDAEAECED (6,15/8), and the all-schedule forbidden ABCDBDCAEACED (6,6).
* 14 runs: ABCBDBDAEAECED (25/12,25/12), ABCBDBDCAEACED (25/12,20/3), and its reverse ABCDBDCAEAECED (20/3,25/12).
* 15 runs: ABCBDBDCAEAECED (55/24,55/24).

Their shared shape is precisely the earlier forbidden/timing motif with zero, one or two local B/C and C/E folds and optional central C. The last four positive words (three reversal orbits) have exact different positive timing certificates in this package, so the root-interval test is detecting genuine schedule dependence rather than merely an inherent forbidden combinatorial pattern.

## 4. Certified finite application on the five-letter family

The exact classification of the leading-only system on the 16823 canonical five-letter distinct-tail DS3 words at unit switches is precisely 32 rejected words in lengths twelve through fifteen. Every rejection is independently certified by a positive integer leading-row dependence. For all 9824 other words of length at least twelve, stored positive-leading-vector certificates give rational feasible points normalized to left tail zero and right tail one; the independent screen checker verifies all strict forced differences, weak ratio and tail constraints by exact fractions. The remaining 6967 shorter words are universal by the previous complete through-eleven theorem, so the necessary system is feasible for them as well. The 9824 vectors are encoded by 2842 distinct triples of rational internal-label coefficients plus a sequence of IDs aligned with the independent depth-first word enumeration (skipping the shorter words and 32 rejections). This makes the rejection count exact for this test, not a statement of exact overall cubic feasibility. There are 1,6,14,11 certificates at lengths 12,13,14,15 respectively. Each has precisely five rows, rank four, at least one strict forced-pair row (34 such strict rows total), and all positive weights. The attached JSON gives each row by its pair, type, and switch index, and the relevant exact integer root-distance factors for a switch-ratio row. The verifier reconstructs them from the word, not from a trusted coefficient vector, and checks the five-coordinate identity. These are 32 open impossible timing regions, including the known 13-run example in Chapter 4 and all three reversal classes discovered in c7-thirteen-motif-and-timing.

Of these 32 words, exactly two in the list are known all-schedule forbidden by the previous analytic motif theorem (ABCDBDAEACED and ABCDBDCAEACED). For **each of the other 30** there is a positive rational schedule in the attached positive-certificate file, represented by its 18 canonical reversal classes. The file contains integer coefficients of B,C,D,E relative to A=0, ordered by increasing power, after common scale; positive bank switches are affinely normalized to [-1,1]. The coefficients are not optimization output that the checker trusts: it verifies exact switch equalities, simple crossing slopes, nonincident strict comparisons, strict cubic leading separation at both tails, and every open-run owner/competitor difference by exact rational Sturm root exclusion. It independently checks full switch-equation rank in every positive bank so each has a nonempty open feasible neighborhood. Time reversal, with polynomial x replaced by -x and canonical relabeling, supplies the other members of each class. Thus these are rigorous examples of genuine schedule dependence, with explicitly distinguished feasible and infeasible open regions.

This adds fourteen length-fourteen and eleven length-fifteen words (fifteen new reversal classes) beyond the shorter results, with a unified small rejection mechanism. It does not classify all longer words, prove sufficiency of the leading system, or assert that no other word is impossible at equal times under the full polynomial constraints. The other words' exact feasible certificates concern only the leading-only test. The general C7 whole-axis language/timing problem for arbitrary longer words remains open.
