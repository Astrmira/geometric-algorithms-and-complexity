# Sharp algebraic transition in a one-gap time family

## Theorem

For the canonical five-label order-three Davenport–Schinzel word
\[
 W={\tt ABCADACEBECDE}
\]
consider the 13 increasing sample times depending on \(g\ge0\):
\[
 t_i(g)=\begin{cases}i,&0\le i\le8,\\i+g,&9\le i\le12.\end{cases}
\]
There exist five real cubics whose strict sampled upper winners are \(W\) if and only if \(0\le g<\alpha\), where \(\alpha\) is the unique positive root of
\[
 P(g)=15g^7+645g^6+10393g^5+77211g^4+227684g^3
       -219132g^2-2675424g-4131456.
\]
In exact rational terms,
\[
 2.9127254153<\alpha<2.9127254154.
\]
At \(g=\alpha\) strict realization fails. Hidden switches between samples are permitted in both directions of the theorem. This is a complete transition for the specified one-gap family, not a universal criterion for all time vectors or a prohibition when times are free.

The word has the ten DS3 pair projections already listed in the base paper of this package. In particular, this is a true geometric transition, rather than a change of the abstract DS condition.

## Linear score matrix and one primal basis

Subtract the common polynomial \(p_A\). Use the sixteen coefficients of \(B,C,D,E\), in that order, constant through cubic in each block. At every sample \(i\) the requested strict comparisons are \(p_{W_i}(t_i)-p_L(t_i)>0\) against the four labels \(L\ne W_i\). There are 52 row vectors \(r_{i,W_i,L}(g)\), with the four monomials \(1,t_i,t_i^2,t_i^3\) in the winner block, their negatives in the rival block, omitting block \(A\). Positive feasibility is equivalent to all comparisons at least one after common positive scaling.

Take the following seventeen comparisons, in this order. Indices refer to \(i\), not the actual delayed time \(t_i(g)\).

| Index \(i\) | Winner | Rival |
|---:|:---:|:---:|
| 0 | A | B |
| 1 | B | A |
| 2 | C | A |
| 3 | A | C |
| 3 | A | D |
| 4 | D | A |
| 5 | A | D |
| 6 | C | B |
| 6 | C | D |
| 7 | E | B |
| 8 | B | E |
| 9 | E | B |
| 9 | E | C |
| 10 | C | E |
| 11 | D | C |
| 11 | D | E |
| 12 | E | D |

Delete the fifteenth comparison (zero-based position 14, \(D\) versus \(C\) at index 11). Let \(M(g)\) be the \(16\times16\) matrix of the other rows, in their inherited order. The exact determinant factors as
\[
 D(g)=\det M(g)=-72(g+1)(g+2)(g+3)(g+7)P(g).
\]
Descartes' rule of signs and evaluations at 2 and 3 show that \(P\) has exactly one positive root, negative sign below it and positive above it. The stated finer bracket follows by evaluating at the two given rational endpoints. Hence \(D(g)>0\) for \(0\le g<\alpha\).

Define the coefficient vector by \(z=M(g)^{-1}\mathbf1\). For every comparison row \(r\), the inequality \(r z\ge1\) is equivalent, in this range, to
\[
 H_r(g)=r(g)\operatorname{adj}(M(g))\mathbf1-D(g)\ge0.
\]
The companion exact replay computes these 52 numerator polynomials and the determinant. Sixteen \(H_r\) vanish identically; the other 36 have every Bernstein coefficient nonnegative on \([0,3]\), with minimum strictly positive equal to 103517761536. Explicitly, for \(H_r(3x)=\sum_{j=0}^d a_jx^j\), the coefficients in the Bernstein basis \(\binom di x^i(1-x)^{d-i}\) are
\[
 b_i=\sum_{j=0}^{i} a_j\binom ij/\binom dj.
\]
All 447 coefficients from the nonzero numerators are checked. Thus the one rational-function coefficient vector realizes strictly every time vector in \([0,\alpha)\).

For clarity, no symbolic interpolation conjecture is involved. The five time-dependent active rows of \(M\) have degree at most three; hence the matrix determinant has degree at most 15. The augmented determinant giving \(H_r\) adds at most one such row and has degree at most 18. The checker evaluates the integer determinants and adjugate-vector products at 27 distinct integer values, solving the exact linear systems and verifying their products. Newton interpolation uniquely determines the entire polynomial by the degree bound. The actual determinant degree is 11 and the actual nonzero numerator degrees are 11, 12 or 14. No numerical solve is used for this certificate.

## A polynomial Gordan flow at the threshold

For the same seventeen comparison rows, the checker gives their weights \(v_j(g)\) as explicit factored polynomials (the list V in the source). These are a single polynomial null vector for the comparison matrix, verified by twenty exact moment identities:
\[
 \sum_{j:\text{winner}=K}v_j t_{i_j}(g)^d
 =
 \sum_{j:\text{rival}=K}v_j t_{i_j}(g)^d,\qquad
 K=A,\ldots,E,\quad 0\le d\le3 .
\]
For zero-based \(j=0,\ldots,12,16\), every coefficient of \(v_j\) in \(g\) is nonnegative and its value at zero is positive. For \(j=13\), the same is true after shifting \(g\) by 2. The two remaining weights have the factorizations
\[
 \begin{split}
 v_{14}(g)&=3(g+1)(g+2)(g+3)(g+7)P(g),\\
 v_{15}(g)&=-9(g+1)(g+2)(g+3)(g+5)(g+8)J(g),\\
 J(g)&=5g^6+185g^5+2179g^4+6983g^3-38704g^2-296592g-495936.
 \end{split}
\]
The polynomial \(J\) has exactly one positive root by Descartes' rule and a change of sign from zero to infinity. Its value at 3 is negative and therefore \(J(g)<0\) for \(0\le g\le3\). Consequently every weight is nonnegative on \([\alpha,3]\) and at least one is positive there, including the threshold where \(v_{14}=0\).

Any strict cubic bank would give a positive value to this weighted sum of its comparison rows, but all coefficient moments cancel. This proves impossibility on \([\alpha,3]\), including the boundary.

## An all-tail certificate of degree three

To avoid repeatedly switching circuit supports as \(g\) grows, write \(x=g-3\ge0\). The second certificate, the literal array TAIL in the companion checker, has 71 nonzero monomials, each specified as \((i,K,L,r,a)\) and contributing \(a x^r\), \(0\le r\le3\), to the weight of its comparison. All \(a\) are positive integers; there are 27 different comparison rows, with positive constant terms present.

For each weighted row \(t_i=i\) if \(i<9\) and \(t_i=i+3+x\) otherwise. The outgoing-minus-incoming moment balance for every label and \(d=0,1,2,3\) is again identically zero as a polynomial in \(x\). The checker evaluates all 140 integer coefficient identities by binomial expansion (five labels, four moments, seven degrees 0 through 6). Every weight is nonnegative on \(x\ge0\), and the positive constant terms guarantee a nonzero combination even at \(x=0\). Thus strict feasibility fails for every \(g\ge3\).

This completes the exact sharp transition theorem. The two polynomial flows are literal arithmetic certificates: the rates or numerical optimization used to discover them are not part of the verification.

## Reproduction and limitations

Run `python3 one-gap-check.py` with SymPy. The source uses exact integers and rationals throughout: twenty polynomial moment identities for the threshold circuit, 140 coefficient identities for the tail, exact determinant and adjugate interpolation, 52 comparison rows, and all 447 Bernstein coefficients. The result is in `one-gap-results.json`. The tail uses an independent direct integer expansion rather than the primal determinant algorithm.

This gives a precise analytic restriction in one time-space family. It does not assert that every other five-label timing admits a similar one-root transition, and it does not resolve the free-time pointwise, exact full-word, or unrestricted equal-width constant-offset marked-pair questions. The equal-grid sharp six-label example remains independently proven; its chosen five-label subsequence is the case \(g=3\) of this theorem.
