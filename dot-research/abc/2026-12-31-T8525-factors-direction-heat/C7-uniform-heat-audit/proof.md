# C7: exact full-parameter uniform heat audit of the specific 31/161 bank

**Result.** For the specific rational 31-polynomial bank already independently proved to have 161 strict full-axis runs at heat parameter zero (the packet C7-whole-axis-31-161-abstract162), consider the uniform real heat family
\[
        p_i^h=p_i+h p_i'',\quad h\in\mathbb R .
\]
Its maximum strict compressed full-axis winner length is **exactly 161**, over *all* real parameters, including critical parameters. This is a rigorous negative result for this one-dimensional deformation family. It is not a global 31-label upper bound, not an obstruction for independent-label heat parameters or other coefficient deformations, and not a resolution of physical 162.

The earlier heat-flow packet provided a numerical 115-digit sweep and selected rational exact controls; the present packet upgrades the complete sweep to exact algebraic isolation and interval sign certificates. The same rational bank is repeated in data.json. Its zero-heat baseline length 161 is the already-proved whole-axis Sturm result, not a prediction from the new sweep (the earlier replay is independently available).

## Candidate completeness

For each pair of original differences \(q=p_a-p_b\), all pair polynomials are distinct, and heat preserves every difference's highest nonzero coefficient. A multiple real root of \(q^h=q+h q''\) requires \((q^h)'=q'+h q'''=0\). If \(q\) is cubic, eliminate \(h=-q'/q'''\) to obtain
\[
     G=q q'''-q' q''=0.
\]
Here \(q'''\) is a nonzero constant, hence every real root of this cubic defines exactly a genuine pair collision parameter by that formula. It has exactly one candidate real root: in coefficients \(q=A t^3+B t^2+C t+D\), its derivative is \(-4(3At+B)^2\), and its extreme limits have opposite signs. A quadratic \(q\) has the one candidate \(t=-B/(2A)\), \(h=-q(t)/(2A)\); a linear or nonzero constant difference never collides.

For each triple put \(q=p_a-p_b,r=p_a-p_c\) and eliminate \(h\):
\[
                  F=q r''-r q''=0 .
\]
Its degree is at most three by cancellation of the fourth-degree terms. The exact program checks that no such triple resultant is the zero polynomial in this bank. At each of *all* its real roots it proves either \(q''\ne0\) or \(r''\ne0\), so the corresponding heat parameter is exactly \(-q/q''\) or \(-r/r''\). The eliminated identity then ensures both heat equalities. Thus no triple equality is missing from the event candidate inventory. All polynomial real roots are isolated using exact rational Sturm counts, including repeated roots via exact division by the polynomial gcd to take a square-free part. The isolation intervals are at most \(2^{-108}\) wide. Repeated candidate polynomials are explicitly counted rather than rejected.

For each candidate, use outward exact rational interval evaluation of \(t,h\) and of every necessary polynomial difference. A candidate is strictly below the upper envelope if any rival exceeds its common value, certified by an interval sign strictly opposite to dominance. Otherwise the program checks positive gaps to **all** remaining labels. Equality or undecided signs would cause the checker to fail; no tolerance is used. Hence every retained pair event is a collision of exactly two top labels, and every retained triple event is a simultaneous equality of exactly three top labels. At each retained pair event the multiplicity is exactly two or three: for cubic coefficients \(A,B,C,D\), the triple-root condition is the exact depressed numerator \(2B^3-9ABC+27A^2D=0\). Its collision root is then \(-B/(3A)\), checked to lie in the isolated interval. All other retained pair events have interval-certified nonzero second derivative. At each retained triple event the three slopes are distinct by interval sign and the heat-velocity determinant has an exact nonzero sign. All top critical heat parameter intervals are disjoint and nonzero, also after outward rounding to the compact event scale in the result.

## Topological event law and critical points themselves

Away from top events the strict winner word is locally constant: each top switch is a simple binary equality with other labels strictly below and therefore persists by the implicit function theorem. At regular points the unique top score remains stable locally. Since pair leading coefficients remain fixed, a bounded heat neighborhood has a uniform bound on all real roots and hence stable tails. A candidate strictly below a higher score cannot alter the local upper envelope even if pair roots collide or the lower score ordering changes. The exhaustive finite event inventory above therefore suffices to track the full-axis word.

At a retained pair event only two scores matter in a neighborhood. Local heat-root variation (or the depressed-cubic and quadratic discriminants directly) gives multiplicity two: two simple roots before the event, zero after; multiplicity three: three simple roots before, one after. For a direct cubic triple check, write the difference locally at the critical heat as \(A(t-t_0)^3\); changing \(h\) by \(\delta\) gives \(A(t-t_0)((t-t_0)^2+6\delta)\). So in either case the local strict winner word loses exactly two switches under increasing \(h\), and at the critical heat itself the number is the smaller post-event number (an even tangency is an isolated tie, and an odd triple root remains one switch). Strict gaps to all other labels ensure this pair event changes total word length by exactly \(-2\).

At a retained triple event order the labels by their local slopes \(s_a<s_b<s_c\). Let \(\eta_i=p_i''(t)\) be their heat velocities, unchanged by heat in cubic degree. The margin of the middle-slope label at the crossing of the two outer-slope labels has derivative
\[
      \Delta=\eta_b-\eta_a-\frac{s_b-s_a}{s_c-s_a}(\eta_c-\eta_a).
\]
If \(\Delta>0\), the middle winner run appears on the positive-\(h\) side; if negative it disappears there. This is the usual transverse local three-line ordering, because the two extreme-slope labels win immediately to either side and the small-intersection shift is governed by first-order slope/velocity expansions. The change of word length for increasing heat is exactly \(\operatorname{sgn}\Delta\). At the event itself the middle-slope label cannot win strictly on an intervening open run: immediately left/right of the triple crossing the extreme slopes win, and the one tied point is not a strict run. Thus again the critical parameter's length equals the smaller adjacent regular length. As a useful identity, in slope order set \(Q=p_b-p_a,R=p_c-p_a\), then at the triple heat root \((Q R''-R Q'')'= (Q'+hQ''')R''-(R'+hR''')Q''\), so the local birth sign is also the negative sign of this derivative. The program uses the directly interval-checked slope/velocity determinant.

Since all retained event parameters are pairwise distinct, these independent local update formulas apply sequentially. There is no unresolved simultaneous top event. Strict uniqueness or compression at any non-top candidate parameter does not modify the count, and no root at infinity occurs at a finite heat parameter.

## Exact sweep and reproduction

Run `node check.mjs data.json (no dependency beyond Node.js; approximately one minute on the campaign computer). It exhausts all 465 pair collisions and 11,731 triple-resultant real roots, rejects 11,857 strictly non-top candidates, retains 93 top pair events (including the two exact triple-root collisions of pairs EW and FX) and 246 transverse top triple events, for a total of 339 top parameters. All non-top exclusions, retained top gaps, distinct triple slopes, event birth signs and strict parameter order are certified with rational intervals. Starting at the independent exact baseline 161 at heat zero, sweep both positive and negative directions with the displayed signed local updates. The sweep sequences are in summary.json, and compact outward event intervals in events-negative.json and events-positive.json (concatenate the two arrays in that order to recover the checker's events array). The final exact replay checks 87,903 candidate/rival interval comparisons, 1,330,690 isolation splits, and 1,480,479 assertions, including disjointness of the compact event intervals at denominator 10^26. The maximum among regular intervals is 161, with last positive and negative regular lengths 22 and 44. The critical-parameter analysis above extends this exact maximum to every real heat parameter. No real optimizer or numeric event classification is used by this packet.

The result checks a single explicit 31-bank and its uniform heat trajectory. It neither rules out another 31-bank nor a nonuniform deformation achieving 162.
