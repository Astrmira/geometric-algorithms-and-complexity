# C7: exact one-sample phase transition for a 17-run cubic word

## Precisely what is classified

Use the five-letter word \(W=01020303214142434\). Its positions are \(s=0,\ldots,16\); there is just **one** sample per run, at \(t_s=R^s\), with \(R>1\). Require \(p_{W_s}(t_s)>p_j(t_s)\) for every other letter \(j\), for one common bank of real polynomial scores of degree at most three. Additional winner changes between samples are allowed.

**Theorem.** These 68 strict inequalities are jointly feasible **if and only if**
\[
                   1<R<\theta,\qquad
         2.298803837469<\theta<2.298803837470 .
\]
At the endpoint \(\theta\) the strict system is already infeasible. This is a classification of this particular word, one observation per run and this geometric clock; it neither excludes other clocks for the same word nor solves arbitrary C7. The word is genuinely realizable (for example \(R=2\), or the separate exact whole-axis bank with other clocks). The number \(\theta\) is specified as an isolated root of a degree-34 polynomial, without a claim that degree 34 is algebraically minimal.

## Definitions sufficient to reproduce all certificates

Ground \(p_0=0\); the four variable blocks represent letters \(1,2,3,4\) in ascending monomial order \(1,t,t^2,t^3\). Let \(A(R)\) consist of rows \(p_{W_s}(R^s)-p_j(R^s)\), ordered first by \(s\) then by increasing \(j\ne W_s\). Row IDs are zero based. Each of the 68 rows is a signed block pair with entries in \(\{0,\pm R^a\}\). Feasibility means \(A(R)X>0\).

For the negative side use the ordered list
\[
 S=(49,67,33,17,12,47,4,0,18,50,26,8,55,41,34,20,63)
\]
and \(Y_j=(-1)^j\det A[S\setminus S_j,:]\), deleting the indicated **position** from the ordered list. By Laplace expansion \(\sum_jY_j A_{S_j}=0\). In the expansions in \(x=R-2\), 14 of the \(Y_j\) have strictly positive coefficients. For \(j=6,7,11\) each has negative constant, positive leading coefficient and exactly one sign variation, so exactly one positive root in \(x\) (Descartes plus continuity). The first two roots are strictly before \(R=9/4\); the remaining root \(\theta>229/100\) is the last one to become positive. Consequently all weights are nonnegative at \(\theta\), and all positive after it; at least one is positive even at the endpoint. Their weighted sum makes strict positivity of the selected 17 rows impossible.

Integer division gives
\[
 Y_{11}=R^{139}\Phi_1^{24}\Phi_2^{10}\Phi_3^4\Phi_4^4
               \Phi_5^3\Phi_9\Phi_{10}\,K(R),
\]
where \(\Phi_i\) are the usual monic cyclotomic polynomials; all the removed factors are strictly positive for \(R>1\). The coefficients of \(K\) in ascending monomial order are
\[
(1,0,0,-3,-6,-12,-19,-32,-44,-60,-75,-96,-110,-131,-143,
 -156,-161,-167,-161,-156,-143,-131,-110,-96,-75,-60,-44,
 -32,-19,-12,-6,-3,0,0,1).
\]
Exact integer cross-multiplication gives opposite signs at the two rational endpoints displayed in the theorem; the uniqueness argument for \(Y_{11}\) above 2 selects this root.

## The positive side uses six actual parametric cubic banks

For an ordered 16-row basis \(I\), put \(M=A[I,:]\), and choose a fixed sign \(\sigma\in\{+1,-1\}\) so that \(D_I=\sigma\det M\) is positive at the representative ratio below. Define each of the 16 coefficient polynomials by
\[
       X_j(R)=\sigma\,\det\big(M(R)\text{ with column }j
                                     \text{ replaced by ones}\big).
\]
They form four cubic scores (their **coefficients** are polynomials in the clock parameter \(R\)). The elementary Cramer identity \(M X=D_I\mathbf 1\) holds polynomially, including at a singular parameter. Evaluate every actual comparison \(G_e=A_eX\), not just the basis ones. The following finite list covers the entire positive interval; bracketed endpoints are shared exactly, and the excluded endpoints \(1,\theta\) are not claimed feasible.

- \(1<R\le1.13\), sign at \(11/10\): \(I=(4,41,26,18,39,47,28,34,8,67,55,63,17,20,50,12)\).
- \(1.13\le R\le1.485\), sign at \(5/4\): \(I=(41,18,26,20,47,55,50,4,39,8,17,0,12,34,67,63)\).
- \(1.485\le R\le1.65485\), sign at \(3/2\): \(I=(41,67,20,12,17,18,8,0,39,50,26,55,33,34,4,63)\).
- \(1.65485\le R\le2.056906\), sign at \(17/10\): \(I=(49,67,20,8,12,50,4,0,18,26,55,17,33,34,39,63)\).
- \(2.056906\le R\le2.21\), sign at \(21/10\): \(I=(50,12,20,67,63,47,4,0,18,49,26,8,17,34,33,55)\).
- \(2.21\le R<\theta\), sign at \(9/4\): \(I=(49,67,33,17,12,47,4,0,18,50,26,63,55,41,34,20)\).

For each of the first five bases all 68 margins are strictly positive throughout its assigned interval. The 16 active margins coincide, leaving 53 distinct polynomials per basis. Remove all factors \(R\) and \(R-1\), which are strictly positive on the claimed open domain. For endpoints \(a/H<b/H\), set
\[
      R=\frac{a+bz}{H(1+z)},\qquad 0\le z<\infty.
\]
If the residual polynomial \(g\) has degree \(v\), the coefficients of \([H(1+z)]^v g((a+bz)/(H(1+z)))\) are all nonnegative and both endpoint coefficients are strictly positive, as checked by integer shifts for every margin. This is a Bernstein positivity certificate on the entire **closed** interval for the residual polynomial, including the limit \(z\to\infty\); after restoring possible \(R-1\) factors the first interval excludes \(R=1\). The five exact coefficient counts are 5,435, 5,746, 5,451, 5,549 and 5,280. Checking only a finite grid of parameter values would not suffice.

For the final basis \(D_I=-Y_{11}\) exactly, hence all 16 active margins are strictly positive on \([2.21,\theta)\); this is the cofactor that vanishes at the transition. The other 52 margins have strictly positive coefficients after shifting \(R=(221+x)/100\) and clearing positive denominators (13,435 integer coefficients), so are strictly positive already on \([2.21,\infty)\). This proves the prescribed positive side all the way up to, but not including, the exact dual obstruction. The balance is between one genuine joint bank on each interval and a nonnegative exact circuit at the endpoint; no inference from the failure of a candidate alone is used.

## Why the symbolic checks are exact

Every \(16\times16\) determinant has integer coefficients bounded in absolute value by \(16!\); any full margin \(G_e\) is, up to sign, a bordered \(17\times17\) determinant (last column ones on the basis rows and zero on the comparison row), hence each coefficient is bounded by \(17!\). Evaluating at \(B=2^{52}>2\cdot17!\) and expanding each resulting integer in balanced base \(B\) therefore recovers all signed coefficients without ambiguity. Exact fraction-free Bareiss determinants and polynomial shifts check the certificates without an LP solver. The checker confirms the Cramer identities and separately evaluates every recovered margin against its literal row and coefficient entries at both \(R=2\) and \(R=3\). It checks all six bases, all 68 margins per basis, the critical factorization and tight root bracket. Run `node check.mjs`, with no dependencies.

The originally discovered finite \(R=2\) witness and the earlier \(R\ge23/10\) certificate were not presumed a complete threshold; the six interval proofs here supply precisely the missing direction for every smaller \(R>1\).
