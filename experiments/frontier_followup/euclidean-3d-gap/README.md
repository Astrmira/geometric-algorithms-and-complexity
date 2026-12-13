# A4: terminal residual-union completion improves the 3D upper certificate

For finite nonempty Euclidean three-dimensional single-source strict navigation, the bound is
\[
\frac{33}{14}\le g_1(\mathbb R^3)\le\frac{122}{25}=4.88.
\]
The lower bound is unchanged from note 47. The new upper bound is for the **optimal** integer cover against its unit-cost fractional optimum, not the distance-greedy output and not an exact gap claim. The source can be moved to the origin: \(w\) covers \(p\) iff \(2w\cdot p>\|w\|^2\). Inverting each candidate produces halfspace incidence; greedy radial angular separation implies \(K\le12\) by the three-dimensional kissing number (notes 42, 63). The new certificate treats the more general finite halfspace instance whenever its minimum candidate hitting set has size \(K\le12\). It does not require distinct target and candidate roles in the original problem.

## Structural improvement at the finite stop

Use the fixed finite halfspaces, candidate normalization, continuous smoothing and useful-draw notation of notes 63, 69, 113 and 114. Each test has mass at least \(q\). After the \(T\)th draw, let \(R\) be the actual union of all still unhit tests, and let \(r=\mu(R)\). Conditional on this sample history, the residual LP costs at most \(r/q\): restrict the normalized candidate weight to \(R\), then scale by \(1/q\). This works for every remaining test because it is contained in \(R\). In the smoothed model all tests preserve incidence on each atom's small support ball, so this restriction is exactly a **finite admissible LP** after projection back. A fixed original size-\(K\) cover is still eligible for the residual, so its optimum is at most \(K\le12\). Invoke the previously proved **general finite-halfspace** \(4.90\) theorem (note 114), not a self-induced bound on the residual. A completed solution therefore costs at most \(4.90\,r/q\) conditionally at the terminal step. If residual is empty, its cost and \(r\) are zero.

Taking expectations, \(\mathbb E r=U_T\). This substitutes \(4.90U_T/q\) for the earlier \(KU_T/q\) in note 114. With its same initial compression and useful-draw setup, the inequality is now
\[
 K\le \frac{(4-m)H_m+mH_{m-1}+mU_{m-1}}4+
        \sum_{j=m}^{T-1}U_j+\frac{4.90}{q}U_T ,
 \qquad T>m\ge6 .
\]
There is no circularity: the residual step uses the published 4.90 antecedent. For clarity the initial bound counts newly exposed vertices and preserves all tests caught by the \(m\)-point prefix; the later retained useful draws thus leave exactly the same residual tests as the full sequence. The only new algorithmic part is how to bound a finishing set.

## Exact contradictions

Assume \(K/W\ge122/25\), set \(q=122/(25K)\) and use the normalized optimal original LP measure. For \(K\le4\) this contradicts \(W\ge1\). For \(K=5\), \(q>3/4\) means any four tests have a common candidate by the probability union bound. Applying Helly to the tests and the candidate convex hull, then Carathéodory, gives a cover by at most four candidates, also impossible.

For every \(6\le K\le12\), write \(H_t=t\mathbb E[P_{t-1,1}(X)]\) with \(X\) the smaller side mass of a random three-point plane. Apply the note 113 tent upper bounds \(U_t\le q\mathbb E[R_{t,n,j}(X)]\) and replace each \(U_t\) by a convex combination of them. The resulting expectation minus \(K\) is nonnegative. Also add nonnegative multiples of the cumulative depth ramp inequalities (note 69), finite depth and cumulative facet deficits (note 63), and, if present, the ordinary positive-sample separation lower bounds \(P_{K-1,s}/q^s-1\). Every such added function has nonnegative expectation under the **same** \(X\). The verifier checks actual positivity of all coefficients required by these derivations, valid tent denominators and exact conversion of each piece to the Bernstein basis. It requires strict negativity on the entire interval \([0,1/2]\), not only on the optimization grid; it may subdivide pieces exactly by de Casteljau to pass. The finite witness data use rational weights. Numerical LP was used only to discover the last three rows, never to accept a certificate.

## Replay

Against the geometric-algorithms-and-complexity checkout at 9a45d80e, run:

    python -B verify.py /path/to/geometric-algorithms-and-complexity
    sha256sum -c SHA256SUMS

Dependencies are the prior exact geometric moment routines in experiments/verify_anchor_moments.py and experiments/verify_halfspace_gap.py; the verifier itself is Python standard-library arithmetic. The principal new coefficient is the terminal \(49/(10q)\) in verify.py. This is a strict optimal-ratio certificate for every finite instance in scope and an upper bound on the supremum, not a claim of asymptotic tightness.

The respective ceiling values on the maximum exact Bernstein coefficient (scaled by \(10^6\)) are:

| K | grid denominator | polynomial degree | base pieces | coefficient ceiling |
|---:|---:|---:|---:|---:|
| 6 | 12 | 16 | 6 | -767823 |
| 7 | 12 | 17 | 6 | -593888 |
| 8 | 16 | 18 | 8 | -138622 |
| 9 | 20 | 19 | 10 | -285183 |
| 10 | 36 | 47 | 18 | -161490 |
| 11 | 36 | 33 | 18 | -93287 |
| 12 | 144 | 45 | 72 | -7211 |
