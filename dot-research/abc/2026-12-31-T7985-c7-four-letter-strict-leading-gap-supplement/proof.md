# C7 — Strict leading gaps supplement to T7900

This additive supplement certifies the leading-degree premise used by subsequent terminal ears; the prior positive gap and endpoint proofs remain unchanged.

## Strict cubic leading gaps, not merely strict tail intervals

For a tail comparison the augmented determinant is a polynomial of degree at most three in the exterior test time. In the positive adjacent-gap expression above, only the first gap (left tail) or only the last gap (right tail) varies with that time while all other gaps remain positive fixed numbers. After multiplying the extracted common positive-sum factors, every coefficient in that varying gap is still a polynomial with nonnegative coefficients in the remaining positive gaps. A coefficient is either identically zero or strictly positive for every positive choice of the fixed gaps. The degree in the varying gap is therefore independent of the switch spacings.

The separate cofactor bank at switch clocks \(1,\ldots,11\) has, in label order \(0,1,2,3\), leading coefficients proportional by a common **positive** scalar to
\[
 (0,19,30,49)\quad\text{for }010202131323,
 \qquad
 (0,2363,3612,5880)\quad\text{for }010203032123.
\]
Thus in each representative the first winner has strictly least cubic slope and the last winner strictly greatest, against each individual rival. Each of its six tail comparison determinants has actual degree three in the exterior gap in this concrete clock stock. The nonnegative coefficient argument shows the degree-three coefficient is strictly positive for **all** prescribed increasing clocks, in the respective positive exterior-gap direction. Since the augmented determinant is the cofactor-bank margin up to the fixed orientation already chosen, this proves strict extreme cubic leading coefficients for every allowable clock, not just finite tail winners. Reflection and renaming preserve the assertion (reflection negates cubic leading coefficients and swaps the tails); the other two maximum templates have the previously explicit secant slopes strictly between their anchor slopes 0 and 1. The checker recomputes the concrete proportional leading-coefficient lists from the full cofactor matrices.


Run `node check.mjs` for the new tail-leading cofactor check. The prior symbolic gap-polynomial checks are in T7900; no old source changed. The ternary anchor primitive has strict leading gaps by the secant slope strictly between 0 and 1, as in the same two-anchor proof.
