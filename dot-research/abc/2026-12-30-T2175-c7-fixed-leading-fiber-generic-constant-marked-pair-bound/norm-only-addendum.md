# Addendum: only same-star centered-norm uniqueness is needed, at cost 2(N−1)

The main fiberwise proof's stronger signatures yield \(6t+3\log_3(29)(N-1)\). A complementary variant weakens the bad-color definition substantially, giving
\[
m\le 6t'+\left(2+3\log_3 29\right)(N-1)<6t'+11.196(N-1),
\]
on a proper-constant-algebraic-exception complement on every fixed leading-coefficient fiber. Here a comparison color is bad (count \(t'\)) only if its cubic leading difference is zero, or its centered norm \(\nu_e=2b_e^2/3-2c_e\) is equal to that of a different nonzero-leading comparison incident to either endpoint. There is NO trace restriction, NO prohibition on zero centered norm, and NO factor-three norm restriction. All other field and branch-sample details are exactly as in proof.md; this version supplies the modifications.

## 1. Same-color old marks cost at most 2(N−1), without arithmetic

For algebraically independent D over the fixed field \(K_0\), every nonconstant old comparison has simple roots: its critical points are algebraic over \(K_0\), and a multiple root would force the independent linear difference \(D_i-D_j\) to an algebraic constant. Constant comparisons are nonzero. There are also no triple old ties: two different comparison constant differences on a shared owner are independent linear coordinates in D, and the set of pairs allowing a common root of the two fixed nonconstant parts has algebraic dimension at most one (if one comparison is constant it cannot tie). Thus the old strict-winner word has no consecutive identical runs and is of Davenport–Schinzel order three.

If a bounded run with owner i has the same comparison color at both old endpoints, its neighboring owners are the same j, so it is the center of a \(j i j\) pattern. Such a center can be only the first or last appearance of i in the word: an earlier and a later occurrence of i would give the forbidden five-letter alternation \(i j i j i\). Across all labels at most \(2N-2\) bounded runs can be such centers (the two whole-axis tails are not marked), and disjoint marked spans cannot mark an old run twice. Discard those marks. Hence all remaining marks use TWO distinct old colors. The more complicated same-color cyclic local obstruction, including its factor-three norm and trace assumptions, is not needed.

If desired the no-triple-tie observation can be replaced by the simple-root observation plus selecting the actual strict winners adjacent to the center; independent constants ensure both.

## 2. Pure cubes also have private branch divisors

For a degree-three comparison with \(\nu_e=0\), its derivative has a double root r and its monic family is
\[
f_e(z)=(z-r)^3+\delta'_e
\]
with \(\delta'_e=(D_i-D_j)/(A_i-A_j)+\text{constant}\). Over the algebraic closure of the fixed coefficient field and the independent D-variables this is irreducible, and its splitting field has cyclic group three with a private ramified divisor \(\delta'_e=0\). Indeed it is the cube-root extension of a uniformizer at that linear hyperplane, with primitive cube roots of unity already in the algebraically closed constant field. All different comparison colors are unramified at its generic hyperplane, exactly as for the simple discriminant hyperplanes of nonzero-norm comparisons.

Thus over \(\overline{K_0}(D)\) the splitting fields of all nonzero-leading comparisons (including zero-norm ones) are jointly linearly disjoint: for a nonzero-norm color use the ramified quadratic subextension as in proof.md, and for a pure cube use its entire ramified cyclic field, since it has no nontrivial proper subextension.

Over the smaller K(D) base, adjoin primitive cube roots of unity and all the comparison discriminant square roots and derivative-critical square roots, again a multiquadratic enlargement \(L^*\). Every irreducible cubic field has now cyclic degree three, including the pure cubes. Joint independence follows by enlarging further to the algebraically closed fixed coefficient field with the same discriminant extensions: there the product cubic groups remain independent, and over \(L^*\) each has degree at most three, so degrees already equal the maximal product. Zero derivative discriminant is harmless for the local root-branch sampling lemma.

## 3. No monic trace distinctness needed for two-color marks

Repeat the two-old-color cyclic argument of proof.md. Since the nonzero old root differences generate their respective cyclic fields, the width has degree nine over the sample field unless a nonzero character of the two old colors is captured. Each old root, including in the pure-cube case, has some nonzero character on its own coordinate line, which suffices; having both nonzero characters is NOT necessary. Thus the two new endpoint cubic subfields must be the two original ones, in some order.

In the preserved order, same-owner centered-norm uniqueness forces the comparison at c to be the old comparison at a, and similarly for d and b. Since the means of one comparison are unchanged by offsets, \(c=a+h\) implies \(h=0\). This case needs no distinctness of different comparison traces.

In the swapped order, \(c=-b+r,d=-a+r\) for a base element r. Same-owner norm uniqueness matches c's comparison color to b's and d's comparison to a's. The trace equations force \(r=2\mu_a=2\mu_b\). If these means differ, impossible. If they are equal, denote the common mean by \(\mu\). In each matched comparison the monic new cubic must be the reflection-negation of that comparison's original monic cubic about \(\mu\): for any monic cubic \(f\), the polynomial \(-f(2\mu-z)\) is monic and has the same cubic, quadratic and linear coefficients when \(\mu\) is its root mean (check by centering to a depressed cubic). The shifted root fixes its constant term uniquely. For the old left comparison, d is its reflected root, so its new polynomial is exactly this reflection-negation. The new midpoint is \(2\mu-(a+b)/2\). Consequently the actual new owner margin against the old left competitor at the new midpoint has the opposite sign to the strictly positive old margin at the old midpoint, a contradiction. This uses the same strict midpoint predicate as the branch-sampling proof. Thus equal monic traces do not create an exceptional loophole here.

Discard marks touching any bad color at any of the four endpoints (at most \(6t'\)); comparisons with zero leading difference are included in these bad colors. The remaining local obstruction is exactly what is needed for the branch-degree-three sparse sample and cyclic character-pivot count of proof.md. That contributes \(3\log_3(29)(N-1)\). Adding the at most \(2(N-1)\) one-old-color marks and \(6t'\) gives the asserted coefficient bound. The same dense algebraically independent constants and semialgebraic specialization prove the proper exceptional hypersurface in the fixed constant fiber.

This variant complements rather than numerically improves the stricter-signature coefficient. It isolates one geometric invariant: two different comparisons at a label collide in centered norm exactly when their leading-coefficient secants lie on the same level cone of the quadratic form determining the depressed cubic's linear coefficient. It does not bound arbitrary norm collisions or the remaining constant-exceptional hypersurface.
