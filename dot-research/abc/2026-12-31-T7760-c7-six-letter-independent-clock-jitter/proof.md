# C7 — The six-letter 20-run plateau survives independent sampling jitter

Let the nominal observation times be \(t_i=3^i\), \(0\le i<22\). Choose **independent real numbers** \(u_i\in[-1/73,1/73]\) and set \(t'_i=t_i(1+u_i)\); their order is still strictly increasing. For each length \(L\) compare consecutive samples \(t'_0,\ldots,t'_{L-1}\), require different labels on consecutive observations and a strict unique top score at each. Intermediate unobserved winners need not be controlled.

**Theorem.** The largest such length with six degree-at-most-three real polynomial scores is **20**, for every vector in this full product box. Positive affine changes of the time axis give equivalent boxes. In particular the obstruction is not an artifact of the one-parameter geometric ratio family. The number 73 is a certified sufficient denominator, **not** a sharp jitter threshold. No assertion about independently chosen unbounded spacing ratios is made.

## Rank survives away from the geometric curve

As in the six-letter three-regime package, normalize the first score to zero and form the matrix of all winner-minus-rival rows. The 62 abstract words of length at least 21 exhaust all problematic words. For each our manifest supplies a positive comparison circuit with \(s=r+1\) comparison rows, \(r=16\) or 20, at the central clock. Check that for its comparison graph on all six labels, including isolated vertices, \(4(6-c)=r\), where \(c\) is the number of components. Regardless of the independent perturbed times, the comparison rows lie in a **fixed** linear subspace of dimension \(r\): for each of the four coefficient degrees the incidence differences span a space of dimension \(6-c\). Deleting the gauge coordinate does not change that dimension (it is an injection on the sum-zero difference subspace). We choose \(r\) pivot columns whose restriction on this subspace is an isomorphism, as certified by a nonsingular \(r\)-row minor at the center. Thus any dependence on the chosen coordinates is a true dependence on all 20 columns, throughout the full box. A lower-dimensional circuit valid only by a coincidence along the geometric curve would not suffice.

## A simultaneous componentwise bound that keeps the dual vector positive

Write the selected rows on the chosen columns as \(q_0,\ldots,q_r\). Let \(M\) be the square matrix of rows \(q_1,\ldots,q_r\); fraction-free inversion gives \(D>0\), \(Z=DM^{-1}\) over the integers. Set \(w_0=D\), \(w_j=-(q_0 Z)_j\) for \(1\le j\le r\). The checker verifies all \(w_j>0\), the inverse identity, and hence \(\sum_iw_iq_i=0\).

Each row comes from one observation \(t_{\ell}=3^\ell\); under \(t_{\ell}(1+u_\ell)\) its change is exactly \(\sum_{h=1}^3 c_{ih}u_\ell^h\). In column for degree \(k\), \(c_{ih}\) is the original row entry times \(\binom{k}{h}\). Define the following sufficient inequalities at \(\eta=1/73\), one for each of the \(r\) coordinate columns:
\[
  2\sum_{i=0}^{r}\sum_{h=1}^3 w_i\,|(c_{ih}Z)_j|\,\eta^h
         < D w_j \qquad(1\le j\le r).
\]
They are strict exact integer comparisons after clearing the positive denominator. They bound **all independent perturbations jointly**, even if one artificially allowed different values for two comparisons at the same observed time.

Indeed scale row \(i\) by \(w_i\) and right multiply by \((\mathrm{diag}(w_1,\ldots,w_r)M)^{-1}\). The unperturbed lower block becomes \(I\) and first row becomes \(-\mathbf1^T\). Let the perturbed blocks be \(I+E\) and \(-\mathbf1^T+e_0\). The displayed inequalities imply \(B=\|E\|_1<1/2\) and \(\|e_0+\mathbf1^T E\|_\infty<1/2\), using the matrix maximum absolute column-sum norm. Put
\[
   v^T=(\mathbf1^T-e_0)(I+E)^{-1}.
\]
Then \(\|v-\mathbf1\|_\infty\le\|e_0+\mathbf1^TE\|_\infty/(1-B)<1\); every coefficient of \(v\) stays strictly positive. The vector \((1,v^T)\) therefore annihilates the perturbed **scaled** rows, and rescaling by the positive \(w_i\)'s yields a genuine positive dependence among the original perturbed comparisons. It is impossible for all these comparisons to be strictly positive. This argument crucially allows the dual weights to adapt to the jitter; fixed weights need not still be an exact dependence.

The checker establishes all 1,148 displayed inequalities covering every one of the 62 long words, including 23 rank-16 and 39 rank-20 supports. No missed word exists on fewer than six labels by the preceding five-letter inventory (maximum abstract length 17); alternatively introducing unused labels one-by-one rules out such a missed word using the unique six-label 22-word. The lower bound 20 at **all** increasing sample times is the actual whole-axis arbitrary-switch construction from `c7-sharp-arbitrary-clock-cubic-capacity`: realize its 19 prescribed switches in the gaps between the first 20 samples. Full determinant and actual-bank details for the nominal clocks are in `c7-six-letter-geometric-clock-three-regimes`.

Run `node check.mjs` with Node 18+; it independently enumerates the necessary word stock and verifies the manifest, graph rank, integer inverse, positivity, and interval inequalities, without a solver or external package. The output is `results.jsonl`.
