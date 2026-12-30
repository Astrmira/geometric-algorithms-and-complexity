# C7: A genuine fixed-sample-time obstruction for a five-letter DS3 word

## Theorem and scope

The order-three Davenport–Schinzel word
\[
 W={\tt ABCADACEBECDE}
\]
cannot occur as a sequence of strict winners of five whole-domain cubics at the fixed increasing sample times
\[
 (0,1,2,3,5,7,8,9,10,13,14,15,17).
\]
This statement allows extra (unobserved) switches anywhere between the samples; it does not impose consecutive envelope runs or prescribe any tie time. In fact, impossibility persists for arbitrary independent changes of the 13 times by at most \(1/300000\). At the equally spaced times \((-6,-5,\ldots,6)\), the **same** sampled word is strictly realizable by integer cubics.

Thus fixed-time pointwise realization has an additional geometric obstruction beyond abstract DS3, and it is genuinely time-dependent even with hidden switches allowed. This is different from timed switches, forbidden exact envelope words, and unconstrained-time occurrence as a subsequence. No statement about all five-label words or minimal length is claimed.

## Abstract word and integer certificate

The ten two-label projections, after adjacent equal symbols are amalgamated, are
\[
 ABAB,\ ACAC,\ ADAD,\ AE,\ BCBC,\ BDBD,\ BEBE,\ CDCD,\ CECE,\ DEDE.
\]
None has five runs and the original word has no repeated adjacent label.

Write \(p_K(x)=\sum_{d=0}^3 c_{Kd}x^d\). If label \(K=W_i\) wins strictly at time \(t_i\), then \(p_K(t_i)-p_L(t_i)>0\) for every other label \(L\). The table gives positive integer weights for 17 such differences; it uses actual times rather than their indices.

| Time | Winner | Rival | Weight |
|---:|:---:|:---:|---:|
| 0 | A | B | 837312 |
| 1 | B | A | 1122345 |
| 1 | B | C | 22880 |
| 2 | C | A | 2269680 |
| 3 | A | C | 3222912 |
| 3 | A | D | 736533 |
| 5 | D | A | 1808247 |
| 7 | A | D | 403515 |
| 8 | C | B | 981936 |
| 8 | C | D | 967792 |
| 9 | E | B | 1253595 |
| 10 | B | E | 2355472 |
| 13 | E | B | 427854 |
| 13 | E | C | 3185056 |
| 14 | C | E | 2211440 |
| 15 | D | E | 678888 |
| 17 | E | D | 379295 |

For every label and every \(d=0,1,2,3\), summing weights times \(t_i^d\) on outgoing comparisons minus those on incoming comparisons gives zero. This is a Gordan/convex-separation obstruction in coefficient space: the weighted sum of the 17 alleged positive differences is identically zero, contradiction. The weights sum to \(22864752\). The companion checker verifies all twenty signed integer balances directly. The same certificate rules out weak winner comparisons if even one of the 17 weighted rows is strict.

## An open neighborhood of failure

Subtract the common cubic \(p_A\), setting \(p_A=0\). For each weighted row, form the column containing \((1,t,t^2,t^3)\) in its winner block and the negative vector in its rival block, omitting block \(A\). Add a final entry 1. There are 17 rows and 17 columns in the resulting matrix \(M\), with coefficient blocks in order \(B,C,D,E\), followed by normalization. Let \(w\) be the positive vector in the table. The direct exact replay gives
\[
 \det M=-3413689181798400,\qquad Mw=(0,\ldots,0,22864752)^T.
\]
Write \(B=M^{-1}\), \(D=\operatorname{diag}(w)\). If \(t_i\) is changed by at most \(\epsilon\le 1\), the derivative bound
\[
 |(t_i+\delta)^d-t_i^d|\le d(|t_i|+1)^{d-1}\epsilon
\]
holds for \(d=1,2,3\). The constant and normalization rows do not change. Let \(B_{a,Kd}=0\) for \(K=A\), and otherwise let this denote the inverse entry corresponding to the moment row for \(K,d\).

For the resulting \(\Delta M\), the exact maximum absolute row-sum bound is
\[
 \|D^{-1}B\Delta MD\|_\infty
 \le \epsilon C,\quad
 C=\max_a\sum_{j=(i,K,L)}\sum_{d=1}^3
 |B_{a,Kd}-B_{a,Ld}|d(|t_i|+1)^{d-1} w_j/w_a
 =\frac{27684061393647311}{441404037360}.
\]
At \(\epsilon=1/300000\), this is strictly less than \(1/3\). Hence \(I+E\) for \(E=D^{-1}B\Delta MD\) is invertible and
\[
 w'=D(I+E)^{-1}{\bf1}
\]
is positive, since its normalized difference from \(\mathbf1\) in sup norm is at most \(\|E\|_\infty/(1-\|E\|_\infty)<1/2\). Direct multiplication gives \((M+\Delta M)w'=Mw\). In particular the sixteen moment blocks still vanish, and so does block \(A\) by the sum over labels. This proves robust infeasibility under simultaneous independent perturbations. The sample times remain distinct.

## Equal-time realization

Set \(t_i'=i-6\) for indices \(i=0,\ldots,12\). The following are constant, linear, quadratic and cubic coefficients in that order:


| Label | Constant | Linear | Quadratic | Cubic |
|:---:|---:|---:|---:|---:|
| A | 0 | 0 | 0 | 0 |
| B | 768 | 1528 | 485 | 42 |
| C | 775 | 1234 | 517 | 64 |
| D | 471 | 898 | 506 | 87 |
| E | 408 | 2289 | 0 | 133 |

At each sample time take the strict upper winner. The minimum gaps over the four rivals at each of the 13 samples are
\[
 (12,3,15,2,3,6,7,7,50,8,3,8,3).
\]
All positive. If one wants all cubics to be proper degree three or all to have a common sign of leading coefficient, add a common sufficiently large positive or negative multiple of \(x^3\); this changes no comparison anywhere. An affine change of all time coordinates also preserves feasibility or infeasibility, so the bad and good samples can each separately be placed strictly inside \((0,1)\).

## Geometric and literature context

The comparison row is an affine score difference evaluated on the 3D moment curve \(v(t)=(t,t^2,t^3)\). The certificate shows a vector flow of positively weighted sample comparisons balancing all four affine moments at each color. Equivalently, pairwise disjoint convex hulls of the colored points do not guarantee simultaneous multiclass linear-score separation. This is the additional obstruction beyond the alternating-five-point Radon criterion for two colors.

The monograph's main branch, `paper/geometric-transversals/chapters/04-cubic.tex`, already establishes the asymptotic length \(\Theta(n\alpha(n))\) of whole-domain cubic envelope words (even integer coefficients with logarithmic bits). An independent external December 15, 2026 preprint by Amos J. Maley, *Superlinear lower envelopes of cubic polynomials*, [release DOI 10.5281/zenodo.25240628](https://doi.org/10.5281/zenodo.25240628), has a Lean companion [v1.0.0](https://github.com/somamaley-ux/superlinear-cubic-envelopes-lean/releases/tag/v1.0.0) with recorded kernel replay. The companion defines strict sampled words with hidden switches allowed, which is exactly the distinction used here; its superlinear existence theorem does not assert universal sample-time realizability or exact maximum attainment. Its polynomial family has normalized score \(8^{2(c-u)}-3\,8^{c-u}+B+8^{u-e}\): multiplying by \(t^2>0\), for \(t=8^u\), gives an ordinary cubic. Negating gives upper rather than lower winners. This external result is separately attributed; we do not assert independently executing its Lean build.

The present obstruction is a finite fixed-time result, unrelated to the proof of the asymptotic lower bound and not a resolution of the unrestricted equal-width constant-offset marked-pair question.

## Reproduction

Run `python3 check.py` (standard library only). It checks the DS3 projections, all integer balances and row incidences, exact determinant/inverse and the interval-perturbation bound, plus all fifty-two strict sample comparisons for the positive integer bank. No numerical optimization or external data is needed to check the theorem. The LP was only used to discover the certificate.
