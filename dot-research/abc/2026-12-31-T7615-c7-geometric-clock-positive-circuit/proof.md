# C7: a strict one-sample-per-run phase obstruction on the geometric clock

Take the order-three word \(W=01020303214142434\) on five letters, with exactly 17 sample positions \(s=0,\ldots,16\), each at \(t_s=R^s\). There is **one** observation per run: it requires its letter to have strictly larger cubic score than every other letter. Unobserved switches are permitted.

**Theorem.** At \(R=2\) a single honest bank of integer cubic scores realizes all 17 observations strictly. For every real \(R\ge23/10\) no joint bank exists. In fact a fixed dual circuit rules it out for all \(R\ge\theta\), where \(229/100<\theta<23/10\) is the unique zero above 2 of the explicit signed cofactor \(Y_{11}\) below. The cutoff is sharp **for this chosen positive circuit** on \(R\ge2\): below \(\theta\) at least its eleventh-index weight is negative. This packet does not infer global feasibility for all intermediate \(R<\theta\) from that sign alone.

This is stronger than the doubled-observation clock box: there are no stuttered repetitions at all. In particular the schedule \(8^s\) admits no common cubic bank for this word, although the pairwise inflection/root-sum construction can fit every pair independently with globally consistent two highest coefficients on that very schedule. This is an exact obstruction in the remaining joint inequalities, not a contradiction to free-time whole-axis realizability of the word. A separate packet also gives a verified whole-axis integer bank at nonuniform clocks.

## A 17-row signed convex-dependence certificate

Ground \(p_0=0\), leaving 16 coefficient variables; order the four blocks by letter and then by powers \(0,1,2,3\). At each sample \(s\) list its four comparisons against other labels in increasing competitor order. Their global zero-based row indices are \(4s,4s+1,4s+2,4s+3\). Each row is the coefficient vector of \(p_{w_s}(R^s)-p_b(R^s)\). Select the following 17 rows, in exactly this order:
\[
      49,67,33,17,12,47,4,0,18,50,26,8,55,41,34,20,63.
\]
Call the resulting matrix \(S(R)\) and set
\[
      Y_i(R)=(-1)^i\det S(R)_{\setminus i},\qquad i=0,\dots,16 .
\]
Laplace expansion with a repeated column gives \(Y(R)^T S(R)=0\) identically, for real \(R\). Whenever all \(Y_i\ge0\) with some positive, it is impossible for all 17 selected strict inequalities to hold: multiply each by its weight and add. When all are positive and the columns have rank 16 this is a full positive circuit, and the sign pattern persists on an open neighborhood of the actual 17-dimensional sample tuple. At the boundary where one weight vanishes, nonnegative dependence still excludes strict realization.

## Verifiable symbolic signs for a continuum, not a finite grid

Each entry of \(S(R)\) is zero or a signed monomial. In the determinant expansion the absolute value of every coefficient is at most \(16!=20922789888000\), and every degree is at most \(16(0+1+2+3)\cdot4=384\). Evaluate at the integer \(B=2^{52}>2\cdot16!\). Exact fraction-free determinants at \(B\), recovered in *balanced* base \(B\), uniquely give every signed coefficient of each polynomial; there are no carry ambiguities. Their actual degrees run from 219 to 246. The checker separately recomputes each cofactor and each of the 16 cancellation coordinates at ordinary small integer ratios 2,3,8,10.

For each nonzero polynomial \(Y_i\) of degree \(v_i\), expand
\[
              10^{v_i}Y_i((23+x)/10).
\]
All 3,997 coefficients across the 17 shifted polynomials are strictly positive, including all constants. The native checker reconstructs and verifies every coefficient by integer arithmetic. Thus the certificate works for every **real** \(R\ge23/10\). To sharpen the threshold, expand \(Y_i(2+x)\). Every coefficient is positive except in the three polynomials with indices 6,7,11, where the constant is negative, the top coefficient is positive, and the coefficient list has exactly one sign variation. Each of these three has precisely one positive root in the \(x\)-coordinate by Descartes' rule and continuity. The roots of indices 6 and 7 occur before \(R=9/4\); index 11 is still negative at \(229/100\) and positive at \(23/10\), as verified by exact cross-multiplication. It is therefore the last circuit weight to become positive. None of these exact symbolic checks assumes that unknown interval signs interpolate between sampled ratios.

## Positive control at ratio two

The output lists four explicit integer coefficient blocks in ascending monomial order. At \(R=2\), all 68 literal sample-versus-competitor comparisons are strictly positive; their smallest integer margin is \(2021730159227819129104635002880\). Thus the lower-ratio result uses a genuine common bank of cubics, not a separate polynomial difference per pair. This is a sampled claim; uniqueness of the winner throughout gaps is not required.

Run `node check.mjs`. No packages, numerical optimization, or solver output is required to check either side. The candidate support and feasible bank were found computationally; their correctness follows independently from the displayed cofactor cancellation, coefficient sign checks, and direct primal evaluation. The result concerns this geometric clock and this actual finite word, not all words or all ways to choose sample times.
