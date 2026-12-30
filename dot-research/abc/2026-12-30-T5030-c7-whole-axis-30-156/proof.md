# Thirty rational cubic polynomials with exactly 156 whole-axis winner runs

## Result and scope

Let M(n) denote the largest number of literal strict-winner runs of the upper envelope of n cubic polynomials over the whole real axis. Let lambda_3(n) be the abstract order-three Davenport–Schinzel extremum. This packet proves

    156 <= M(30) <= lambda_3(30) <= 157.

The last upper bound uses the already established lambda_3(29)=150 and the single-label deletion average bound. This improves the previous 155-run physical witness to 156, exactly matching the previously explicit abstract 156-letter lower word. A possible 157-run extremum remains unresolved here.

## 1. Explicit rational bank

The full data are in data.json. The 30 coefficient vectors are in ascending monomial order, with the common positive integer denominator D recorded in the same bank. All 156 rational sample times also have denominator D. The original noncanonical word is

```
ABACADAEAFAGAHAIAJAKAKJIHGFEDCBLBMBNBOBPBPONMLCQCRCSCSRQLDTDUDUTLEVE^E^VLFWFWLWVTQMGXGYGYXMHZHZMZXQNI[I[N[Q[XTROJ\J\O\R\T\X\[V[ZYW^USPK]K]P]S]U]^]W]Y]Z][]\]
```

Canonicalizing the symbols gives the bank word. Deleting caret (the newly introduced 30th label) and compressing equal adjacent letters gives the earlier actual 29/150 word after canonicalization. Unlike the previous 155 witness, this new bank does **not** retain the parent coefficients; the earlier cubics and all sample times have been jointly refitted.

An independent BigInt check evaluates all 156*29 = 4,524 winner-versus-other comparisons at the strict sample times. It obtains the positive cross-multiplied minimum gap printed in results. The 435 pair projections have run-count histogram (94,31,310) for lengths (2,3,4). There are no adjacent repeated labels.

The full-axis algebraic check independently isolates all real pair-difference roots by exact rational Sturm isolation. All 1,117 real roots are simple and pairwise disjoint as isolated intervals. Every one of the 1,118 open root cells, including both unbounded tails, has a unique strict winner evaluated using exact rational arithmetic. The compressed chronological winner sequence is the recorded 156-letter word. At each one of its 155 switches, the separating root belongs to precisely the two changing winners. This rules out hidden extra switches, including outside the finite sample window.

## 2. Nested two-contact mechanism

The unique gain-six descendant of the earlier actual 29/150 bank contains consecutive old-label block E V E ^ E ^ V. Thus a pure simultaneous contact of E,V,^ at one time is not appropriate: the new E,^ four-run block sits strictly in the second E run inside the old E,V four-run block. First broaden the earlier E,V windows, then fit an exact triple contact for E,^ within it, jointly with the old F,W triple contact.

The two collapsed contact times are x_FW=-606737929/5000000000 and x_E^=-801317129/5000000000. In each contact pair (a,b), with a equal F or E and b equal W or caret respectively, the collapsed polynomials obey

    p_a(t)-p_b(t) = -delta (t-x)^3,    delta > 0.

For the respective positive rational epsilon values in results, replace this difference by

    -delta (t-x+epsilon)(t-x)(t-x-epsilon).

The four ordered sample times x-2 epsilon, x-epsilon/2, x+epsilon/2, x+2 epsilon then have alternating pair dominance a,b,a,b. The full bank verifies all outsider comparisons strictly, rather than only the two contact pair signs. The two split windows are disjoint.

One can reverse both split events **exactly** from the recorded coefficient vectors: subtract delta*epsilon^2*(t-x) from p_a. The verifier checks each split difference polynomial coefficient by coefficient, then each collapsed triple-contact difference coefficient by coefficient. Replacing each four-sample window by its unique rational center gives 150 strictly ordered collapsed samples with the two stipulated pair ties. All 4,348 other comparisons are strictly positive; the independently recomputed minimum equals the stored rational collapsed gap. Therefore the construction is not a tiny floating-point near-tie described as exact.

The numeric search is only a discovery aid. The enclosed optional search source embeds the earlier actual bank and produces the new rational data by a trust-region sequential linear program, with the two contacts constrained parametrically. Its floating-point output may depend on numerical-library versions. The explicit data and both exact checkers establish the result without any search reproducibility assumption.

## 3. Replay

Run:

```sh
node check-int.js data.json
python3 check.py
```

The second checker needs SymPy. Both use exact integers or rationals in the proof. The optional discovery program needs NumPy/SciPy and can be run independently as `python3 search.py`.

No assertion of lambda_3(30)=156, a formula for general n, or a new unrestricted equal-width marked-pair bound is made here.
