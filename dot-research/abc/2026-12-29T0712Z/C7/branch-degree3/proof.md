# Cubic pairing: local common-root branches reduce the generic factor to below 9.196

This is an additive strengthening of the companion character-pivot bound. We use exactly the same marked-pair definition, coefficient-field assumptions, discarded-color count t, and cyclic comparison-field dependence defect b. It permits arbitrary real offsets and individual shifts. The new bound is
\[
                  m\le 3(t+b)+3\log_3(29)(N-1)
                    <3(t+b)+9.196(N-1).
\]
Consequently the same coefficient holds on a Zariski-open dense subset of real coefficient space, by the companion CRT-density and semialgebraic arguments. The original **unrestricted** linear upper bound remains open.

The improvement replaces the degree-18 Hermite sign rows by local polynomial equalities of degree at most three. It is vital that the winner-margin and shift requirements are strict, and that we can work near one actual feasible offset vector; no global sign determination is needed.

## A global multiquadratic base enlargement

Let K be the real coefficient field and L the multiquadratic field of comparison discriminant square roots from the character-pivot proof. For every monic pair comparison f_j(X)=X³+B_jX²+C_jX+D_j, also adjoin the square root of B_j²−3C_j (zero or either square root if needed). Call the resulting field L*. This is still multiquadratic over K. The elementary abelian cubic compositum over L stays linearly disjoint from L*/L since its degree is a power of three and the latter degree is a power of two. Thus every old color's cyclic rank, the defect b, and the joint independence of a basis of old colors survive unchanged. In particular this enlargement incurs no cost in the subsequent *relative* cubic-character degree budget.

As before remove pairs touching an omitted or nonbasis color, at most 3(t+b) such pairs. Fix one feasible real offset vector x* for all survivors and one actual h>0 for each, with h<old width, and fix the old and new endpoint comparisons. In the following constructions all offset functions are polynomials in the n=N−1 normalized real offset coordinates.

## Local equalities for each common-root branch

Normalize the two new tie polynomials to be monic cubics P(h),Q(h). Their nonconstant coefficients are fixed, and only their constant terms vary affinely in offsets. Let
\[
          U(h)=Q(h)-P(h)=A h^2+B h+C(x)
\]
with A,B fixed and C affine in x. Here the fixed coefficients, including any original endpoint parameters a,b defining shifts, belong to the fields of this pair's one/two old colors over L*. Require strictly h>0, old width−h>0, and positive owner margin against the old left competitor at the translated midpoint (exactly the weak pair predicate of the companion proof). These requirements hold at x* and the actual h*. We show that each pair admits at most three polynomial **equalities** of degree ≤3 and a neighborhood of x* on which the equalities suffice for the weak predicate.

1. **A≠0.** Write P=h³+p h²+q h+r₀(x). Its remainder modulo U is r(x)h+s(x), where
\[
 r=B^2/A^2-C/A-pB/A+q,\qquad
 s=BC/A^2-pC/A+r_0.
\]
Both are affine.
   * If r(x*)≠0, define h(x)=−s/r locally; it is continuous at x*. Impose the single equality
\[
                     A s^2-B s r+C r^2=0 .
\]
On a neighborhood with r≠0 this forces U(h)=0, hence P(h)=Q(h)=0. All strict requirements persist locally on this continuous branch.
   * If r(x*)=0, then s(x*)=0 by existence of the common root. Impose r=s=0, so U divides P. If its selected real root at x* is simple, a continuous real root branch exists near x* by the implicit function theorem. Otherwise the selected root is double: additionally impose B²−4AC=0 (affine), and keep the fixed real root h=−B/(2A). In both cases all strict requirements persist locally and P=Q=0 there.
2. **A=0, B≠0.** Use the continuous root h(x)=−C(x)/B. Impose P(−C/B)=0, of degree at most three; it guarantees the two ties.
3. **A=B=0.** Impose C=0, making Q=P. If the selected root of P at x* is simple, choose its local continuous real branch. Otherwise it is a derivative-critical root. P has the form f_j(a+h)+constant(x), with f_j monic and a the old left endpoint. Thus its critical root h* equals
\[
             -a+(-B_j\pm\sqrt{B_j^2-3C_j})/3 .
\]
This lies in the field of that old color over L*. Fix this real constant and impose P(h*)=0 (affine) as well. All strict requirements now persist near x*, with this same h*.

Every division in these cases is by a nonzero fixed field element or by r on a neighborhood where its nonvanishing is explicit. The equality coefficients for the pair lie in the compositum of L* and its at most two old color fields. This includes the multiple-root critical value because the derivative-discriminant roots were adjoined globally. All root choices above refer to the given real embeddings; the full coefficient field need not be real.

There are finitely many marked pairs. Intersect their neighborhoods of x*, and choose a closed rational ball inside that intersection having x* in its interior (rational center and a rational squared radius can be chosen with strict room to perturb the radius). Throughout this ball the entire system of polynomial equalities suffices for simultaneous weak pair predicates. This is not a claim that arbitrary solutions of the equalities outside this ball suffice. The ball's defining coefficients are rational.

## Sparse algebraic sampling on the ball

Use the companion sparse sample lemma with degree D=3 and the just-chosen rational ball. Its genericity proof is unchanged for a ball centered at a rational point rather than zero: take that fixed center, a generic rational radius in its available open range, generic independent rational band widths for the polynomial equalities, and a generic rational linear objective. For every small positive T the thickened equalities and ball have x* in their interior. Pick a minimizing point, pass to one fixed active subset of k≤n rows and one convergent sequence as T→0. The single-parameter finite-fiber and characteristic-eliminant specialization arguments then give a joint algebraic sample x₀ on the ball satisfying the exact equalities, using coefficients only from the selected k rows.

The multiprojective KKT degree calculation in the companion character-pivot proof bounds its joint field degree over the selected coefficient field by
\[
                  \binom nk 3^k 2^{n-k}.
\]
That coefficient field sits in the compositum of L* and at most 2k old cyclic cubic fields; no additional field cost arises from the rational ball. Thus adjoining the sample and those selected fields to L* gives a field F with
\[
                  [F:L^*]\le 3^{2k}\binom nk3^k2^{n-k}\le29^n
\]
by the binomial expansion of (27+2)^n. Simultaneous weak pairing is feasible at the real x₀ by the local constructions and the ball, with its own real shifts not necessarily equal to the initial ones.

Finally apply the unchanged local cyclic obstruction and character-pivot count. For each surviving pair the character line or plane of its old colors intersects nontrivially the captured subspace U corresponding to the compositum's intersection with F. Its dimension is at most log₃[F:L*]≤n log₃29. A pivot coordinate set of this dimension hits every such line/plane, and each color occurs at most three times among original endpoints. Hence there are at most 3n log₃29 surviving pairs. Including the discarded pairs proves the assertion.

The strict root-branch construction is independent of the previous Hermite elimination and handles arbitrary simple, double and triple selected roots. In particular the lower degree does not require either the old or new nondegenerate winner pattern to be generic.

The independent replay computes exact polynomial remainders and resultants on common-root examples of each branch type (including conjugate or repeated roots in the common quadratic), and checks the affine remainder and cubic resultant degree budget by exact integer interpolation. The field and semialgebraic genericity conclusions use the earlier analytical proofs and are not inferred from these finite examples.