# C7: cubic donors create at most two new owner runs

## Universal theorem

Fix an arbitrary bank of \(m\) owner polynomials of degree at most three, with upper envelope \(F\), and let \(L\) be its number of strict owner runs on the whole real axis. Add \(n\) cubic donor polynomials. Let \(a_{\min},a_{\max}\) be the minimum and maximum cubic coefficients of the owners, using zero for lower-degree polynomials. Write \(n_{\rm int}\) for the number of donors whose cubic coefficients lie strictly between these two values and \(n_{\rm ext}=n-n_{\rm int}\) for the rest. The final number of strict owner runs is at most
\[
                 L+2n_{\rm int}+n_{\rm ext}.
\]
In particular it is at most \(L+2n\). Strict runs are maximal open intervals of unique winner, even when two such intervals of one label are separated only by an isolated tie.

If all owners have the same cubic coefficient, then \(L\le2m-1\), and the bound becomes
\[
                             2m-1+n.
\]
Both \(L+2n\) and \(2m-1+n\) are sharp (the former already for two owner labels and every \(n\)). The affine-difference-owner law \(m+n\) follows as a subcase; its earlier curvature-budget generalization remains stronger for convex relative donors or degrees beyond three.

A selected collection of C7 equal-width marked pairs whose owner labels lie in a single common-cubic-leading fiber of \(m\) labels among \(N\) cubics therefore has at most \(2m-1+(N-m)=N+m-1\) pairs. This is a bound for that fiber, not for arbitrary owners. No genericity, tie simplicity or offset restriction is needed.

## 1. The internal-hole lemma

Before any donors are added, fix the disjoint open intervals of strict owner victory of \(F\). Adding donors can only remove points from these intervals; no owner that previously failed to beat all other owners strictly at a point can now win strictly there.

For one donor \(g\), put \(B=\{t:g(t)\ge F(t)\}\). This set is a finite union of closed intervals, singleton points and possibly half-lines, since all functions are finite-degree polynomials. Within any original owner interval, removing a connected bad component that reaches an endpoint cannot split an existing open component. Removing a bad component contained strictly in the interior can split at most one existing component. Thus the increase in total count is at most the number of global connected components of \(B\) lying entirely inside some original owner interval. This holds even after any previous donors, and even for isolated tie components.

Let \(J\) be such an internal bad component in an old victory interval of owner \(f\). There \(F=f\). Consequently \(J\) is also a bounded connected component of the nonnegative set of the individual difference \(g-f\), separated by negative values on both sides inside the owner interval.

A nonzero polynomial of degree at most three has a very limited nonnegative-set geometry:

- If its cubic coefficient is positive, it is negative at \(-\infty\) and positive at \(+\infty\). Any bounded component of its nonnegative set is the unique leftmost component. In particular the polynomial is strictly negative everywhere to the left of that component.
- If its cubic coefficient is negative, the symmetric statement holds: any bounded component is the unique rightmost component.
- If the cubic coefficient vanishes, a quadratic or affine polynomial either has no bounded nonnegative component or has just one component overall, a compact interval or a singleton. The constant case has no internal component.

These claims follow directly from the signs on tails and the root count with multiplicity. A bounded positive interval consumes two boundary roots, a bounded singleton zero maximum a root of multiplicity at least two. A cubic has only three roots counted with multiplicity and one is needed for its unbounded superlevel tail. A quadratic has at most two.

If \(g-f\) has positive cubic coefficient, then for every earlier time \(t<\inf J\), \(g(t)<f(t)\le F(t)\). Thus \(J\) is the leftmost connected component of the global bad set \(B\), not just a local component. Negative cubic coefficient forces \(J\) to be the last global component. A quadratic bounded component forces \(B=J\), since \(B\subseteq\{g-f\ge0\}\).

Therefore every internal hole of \(B\) is either its first or its last component, and there are at most two. If the cubic coefficient of \(g\) is outside the open interval \((a_{\min},a_{\max})\), all nonzero cubic-leading differences with owners have the same sign, so the possible holes all lie at the same extreme. A degree-drop comparison, if it creates an internal hole, forces it to be the only global component. Hence an external donor has at most one hole. Adding the donors in any order proves the stated formula.

## 2. The common-leading initial bound, including isolated ties

Subtract the common cubic term from the owners. We have \(m\) quadratics or lower-degree polynomials. Their strict-run count is at most \(2m-1\), even when isolated ties split a strict run.

For distinct actual strict-run samples with consecutive labels different, the proof is the usual order-two Davenport–Schinzel bound: four alternating strict winners \(A,B,A,B\) force three distinct roots of a nonzero quadratic difference. Any repetition-free word without \(ABAB\) has length at most \(2m-1\): choose a label of smallest nonzero span among repeated labels. Between consecutive occurrences of this label, any other label must have all its occurrences inside that gap, else an alternating four-term subsequence occurs. By minimality, that other label occurs just once. Removing a singleton and amalgamating a duplicate boundary costs at most two symbols, giving the bound by induction. If there are no repeated labels the bound is immediate.

It remains to justify counting an isolated tie as a split. Pick a strict sample in each original run, in order. Between two consecutive samples with the same owner \(A\) from distinct runs, either some competitor is strictly above \(A\) somewhere in between, or at some intermediate position \(t_0\) a competitor \(B\ne A\) ties \(A\), with \(A\) never exceeded throughout the interval. In the latter case \(B-A\) has a local maximum zero and is a nonconstant quadratic: if it were identically zero, \(A\) could never win strictly. The quadratic coefficient of \(B\) is strictly smaller than that of \(A\). Add small constants \(-\epsilon b_i\) to the quadratics, where \(b_i\) is their quadratic coefficient. Then \(B\) is strictly above \(A\) at the chosen \(t_0\). Choose a common sufficiently small positive \(\epsilon\) to preserve all originally chosen strict comparisons and every already strictly positive separator comparison. Then add independently much smaller generic constant perturbations to make the top label unique at the finitely many separator and sample points, preserving those comparisons. Every two original same-label samples from distinct strict runs now have a different strict label between them. The perturbed strict sampled word, with adjacent repetitions amalgamated, has at least the original strict run count. Its DS2 bound is \(2m-1\), as required.

The argument also covers open intervals of ties due to coincident competing polynomials: if \(A\) never strictly wins there and the competitors are strictly above it, use that first case; if \(A\) itself agreed with a competitor on an interval, it would agree everywhere and could not have strict runs.

## 3. Sharpness of the universal two-hole bound

Take the two owners
\[
                         f_-(t)=-t^3,\qquad f_+(t)=t^3
\]
and \(n\) distinct positive integers \(r_j=3j\). Their old envelope is \(F(t)=|t|^3\), with two strict owner runs. Let
\[
                 g_j(t)=\tfrac32r_j t^2-\tfrac12r_j^3+\epsilon,
                 \qquad \epsilon=1/16.
\]
At either \(t=\pm r_j\), \(g_j(t)=F(t)+\epsilon\). Everywhere,
\[
 F(t)-\bigl(g_j(t)-\epsilon\bigr)
           =(|t|-r_j)^2\bigl(|t|+r_j/2\bigr).
\]
If \(||t|-r_j|\ge1/2\), this nonnegative product is at least \(r_j/8\ge3/8>\epsilon\), hence \(g_j<F\). Thus each donor creates exactly one compact bad interval within each of the isolated neighborhoods \(|t-r_j|<1/2\) and \(|t+r_j|<1/2\). On either neighborhood, the difference \(F-g_j\) is a cubic in \(|t|\) whose derivative is \(3|t|(|t|-r_j)\), so it decreases to its sole minimum at \(r_j\) and increases thereafter. Its bad component is therefore one interval. All \(2n\) such components are disjoint and internal to the old two owner runs. Consequently the final number of strict owner runs is exactly \(2+2n\). Rational positive samples in every surviving owner component and in every hole provide a direct exact check. The donor leading coefficients zero lie strictly between the owners' coefficients.

Adding any common cubic with leading coefficient avoiding cancellation makes all polynomials proper cubics without affecting the envelope. Distinct small donor-leading perturbations can also be used, preserving the finite sample bank and keeping all donor leading coefficients between the two owner coefficients. The universal upper bound implies exact sharpness in the perturbed bank as well.

## 4. Sharpness of the common-leading theorem

Take owner 1 to be zero. For the other \(m-1\) owners and the \(n\) donors take mutually separated concave quadratic hills
\[
                 h_j(t)=\tfrac1{16}-(t-3j)^2,\qquad
                 j=1,\ldots,m+n-1 .
\]
Assign the first \(m-1\) hills to the original owners and the last \(n\) to donors. The old owners have \(2m-1\) strict runs: the baseline returns between all owner hills, and each hill wins once. Each extra donor hill lies in a previously baseline-winning run and punches one disjoint hole, creating one additional baseline strict component. Overall the number of strict **owner** runs, not counting donors, is \(2m-1+n\). Adding a common \(t^3\) makes all proper cubics. Small distinct donor cubic-leading perturbations preserve the physical samples and keep owners sharing their leading coefficient, so sharpness persists.

## 5. The phenomenon is degree-specific: one quartic donor can create \(m\) holes

For arbitrary \(m\), put
\[
                   f_i(t)=(t-10i)^2\bigl(1-(t-10i)^2\bigr)-1/16,
                   \quad i=1,\ldots,m .
\]
All owners have the same quartic coefficient \(-1\). The old upper envelope has exactly \(m\) strict runs, ordered by the nearest center \(10i\). To see this, the profile \(h(s)=s^2(1-s^2)-1/16\) is even, strictly decreasing for \(s>1/\sqrt 2\), and at least \(-1/16\) for \(0\le s\le1/\sqrt2\). If the nearest distance is in the latter range, all other distances are greater than 9, so their values are below \(-1/16\). Otherwise monotonicity on the decreasing branch distinguishes nearest distances. Thus unique nearest centers give unique owner winners except exactly at the intervening midpoints.

Add the single zero donor. In each old owner interval it now cuts out a central hole and removes its far ends. Indeed \(h(s)>0\) exactly when
\[
 \sqrt{(1-\sqrt{3/4})/2}< |s| <
 \sqrt{(1+\sqrt{3/4})/2},
\]
which gives two separated open subintervals contained in distance one of each center. They are inside that owner's old nearest-center interval, and all other owners are negative there. The resulting strict owner-run count is exactly \(2m\), an increase of \(m\) from just one donor. Adding a common \(2t^4\) makes every polynomial proper degree four and preserves the example. The donor has higher quartic coefficient than every owner; nevertheless the cubic one-hole external-donor proof fails.

Hence the degree-three two-hole theorem is not a general bounded-degree statement.

## Reproduction

Run `python3 check.py` for exact Fraction physical comparison controls of the three sharpness constructions and the quartic contrast. The code checks all samples, ties of quadratic perturbations and separation margins directly. The theorem itself is analytic and independent of finite testing.
