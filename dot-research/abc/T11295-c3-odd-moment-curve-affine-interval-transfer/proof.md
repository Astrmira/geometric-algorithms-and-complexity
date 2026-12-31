# C3: independent audit and exact interval-range transfer for affinely deformed odd-dimensional moment curves

This packet records an independent verification of the odd-dimensional trace-norm/affine-threshold argument recently obtained by a research collaborator, together with explicit physical-ball and C3 range-system transfer. Attribute the core coefficient inequality to that collaborator; the present independent checks are not a separate novelty claim for it. It also gives a finite exact formula for the optimal strong net on these stocks and preserves any nested-net problem through exact equality of whole range systems. Restricted stock and free radii only; no free H(16,3), fixed-radius, or general common sample lower is asserted.

## 1. Statement

Let d=2m−1 odd, d≥3, and \(p(t)=(t,t^2,\ldots,t^d)\). Fix real invertible d×d matrix A, translation b, and moment-curve map \(x(t)=A p(t)+b\), all ordinary Euclidean geometry in R^d. Write
\[
 Q=A^TA>0,\qquad h(t)=p(t)^TQp(t),\qquad
 \kappa(Q)=\lambda_{\max}(Q)/\lambda_{\min}(Q).
\]
For every ordered finite distinct parameter stock, the following equivalent universal conditions hold:
1. After normalizing by det A and the ordinary Vandermonde, every lifted (d+2)-point determinant on all strictly increasing tuples is positive.
2. \(h^{(d+1)}(t)\ge0\) for every real t.
3. On **every** finite ordered parameter stock, the exact trace family of all ordinary free-radius balls consists of precisely unions of at most m contiguous label intervals (including the empty union). The same holds for closed balls.

In particular the following sharp universal condition-number guarantee suffices:
\[
     \kappa(Q)\le\frac{d+1}{d-1},\quad\text{equivalently}\quad
     \frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}
            \le\sqrt{\frac{d+1}{d-1}}.                         \tag{1}
\]
The inclusive endpoint is safe. This is optimal as a worst-case guarantee on A: above this threshold some invertible A with that condition number fails (and has a true ball with m+1 runs on only 2m+1 labels). It is **not** necessary for a particular A; every positive diagonal Q in the original coordinate basis satisfies condition 2 regardless of its condition number.

For a stock satisfying these conditions, a selected b-label subset leaves b+1 gaps of unselected labels. Let \(q=\lfloor(N-b)/(b+1)\rfloor\), \(u=(N-b)\bmod(b+1)\), and \(j=\min(m,b+1)\). Its minimum possible maximum missed ball occupancy over all b-label subsets is exactly \(jq+\min(j,u)\). Thus at threshold k the exact strong-net number is
\[
 \tau_k=\min\Big\{0\le b\le N:
      j q+\min(j,u)<k\Big\}.                                  \tag{2}
\]
Moreover the **entire** family of nested net choices, not merely this single-threshold optimum, transfers unchanged between all stocks with these trace systems and arbitrary N ordered distinct labels. In particular main's C3 integer 3D moment-curve nested ratio theorem (A0567, docs/advances/samples.md, polynomial threshold windows, exact limiting ratio 1/ln 2 for d=3) transfers to every affine map satisfying condition 2 above. A higher-m nested constant beyond that specific prior result is separate work.

## 2. Lift determinant and strict positivity of divided differences

For increasing nodes t₀<⋯<t_{d+1}, the lifted rows are (1,x(t_i),|x(t_i)|²), where |x|²=h(t)+2b·A p(t)+|b|². Remove the latter linear and constant terms from the last column, and remove b from the first d coordinate columns. Determinant column linearity gives exactly
\[
 \det[1,x(t_i),|x(t_i)|^2]_{i=0}^{d+1}
   =(\det A)\prod_{i<j}(t_j-t_i)\ h[t_0,\dots,t_{d+1}],         \tag{3}
\]
where the last factor is the order-(d+1) divided difference. This follows, e.g., by polynomial interpolation of h at the d+2 nodes: subtract all terms of its interpolation polynomial of degrees 0,…,d from the last column, leaving its leading coefficient times t^{d+1}, yielding the Vandermonde. Translation is fully accounted for.

If h^{(d+1)}≥0 on R, the generalized mean-value theorem for divided differences gives each h[t₀,…,t_{d+1}]≥0. It is strictly positive, including the limiting condition-number endpoint of (1): h^{(d+1)} is a nonzero polynomial (leading coefficient from Q_dd>0), so has only finitely many roots, and its nonnegativity makes h^{(d)} strictly increasing over every nontrivial interval by integration. If some order-(d+1) divided difference were zero, h would have a degree-≤d interpolation polynomial P agreeing at d+2 distinct nodes. Then h−P has d+2 distinct zeros; repeated Rolle gives at least two zeros of h^{(d)}−P^{(d)}, impossible since h^{(d)} is strictly increasing and P^{(d)} is constant. Conversely, if h^{(d+1)} is negative at some point it is negative on an interval and a tuple of d+2 distinct nodes all inside gives strictly negative divided difference by the same mean-value theorem. This proves equivalence of conditions 1 and 2 without any genericity or sphere-boundary convention.

## 3. The sharp trace-norm calculation

Put \(a_k=\binom{d+1+k}{d+1}\), 0≤k≤d−1, and define the symmetric d×d matrix H(t), with indices i,j from 1 through d, by
\[
 H_{ij}(t)=\begin{cases}a_{i+j-d-1}t^{i+j-d-1},&i+j\ge d+1,\\0,&i+j<d+1.\end{cases}
\]
Then \(h^{(d+1)}(t)/(d+1)!=\operatorname{tr}(Q H(t))\). Since d is odd, diagonal exponents i+j−d−1 are even, and
\[
 \operatorname{tr}H=\sum_{k\ {\rm even}} a_k t^k,\qquad
 \|H\|_F^2=\sum_{k=0}^{d-1}(d-k)a_k^2 t^{2k}.
\]
The squared trace is a polynomial in t² with nonnegative coefficients. In its coefficient of t^{2k}, for even k there is the term a_k². For odd k, which is always strictly between 0 and d−1 because d−1 is even, there are the two terms a_{k−1}a_{k+1}. Their ratio to a_k² is
\[
 \frac{2a_{k-1}a_{k+1}}{a_k^2}
   =\frac{2k(d+k+2)}{(k+1)(d+k+1)}\ge1,
\]
since 2k≥k+1 for k≥1, and the remaining factor exceeds one. Hence coefficientwise
\[
          \|H\|_F^2\le d(\operatorname{tr}H)^2.
\]
For every nonzero real t the inequality is strict (the coefficients for any k>0 have d−k<d). Since \(\operatorname{tr}H\ge1\), Cauchy–Schwarz for singular values yields
\[
               \|H\|_*\le\sqrt d\|H\|_F\le d\operatorname{tr}H.
                                                                    \tag{4}
\]
At zero H is the coordinate-reversal matrix J with d singular values one and trace one; equality holds. Its positive eigenspace has dimension m and negative eigenspace dimension m−1.

Normalize λ_min(Q)=1; write \(Q=(\kappa+1)I/2+(\kappa-1)B/2\) where B symmetric with operator norm≤1 (for κ=1, simply Q=I). By spectral decomposition or singular-value duality, \(\operatorname{tr}(BH)\ge-\|H\|_*\). Thus
\[
 \operatorname{tr}(QH)\ge\tfrac12[(\kappa+1)\operatorname{tr}H
                                       -(\kappa-1)\|H\|_*]
 \ge\tfrac12[(\kappa+1)-d(\kappa-1)]\operatorname{tr}H .
\]
It is nonnegative exactly under the claimed sufficient bound (1). Even if equality holds at κ endpoint and t=0, strict divided-difference positivity in §2 still follows. For any κ above threshold, choose \(Q=I+(\kappa-1)(I-J)/2\). It is positive definite with eigenvalues 1 on J-positive and κ on J-negative eigenspaces, hence condition number κ. At zero,
\[
             \operatorname{tr}(QH(0))=m-(m-1)\kappa <0 .
\]
Take its positive definite square root for a true A. If Q is diagonal instead, all diagonal entries of H are nonnegative even powers and tr(QH)≥Q_{mm}>0, so no upper condition-number restriction is necessary there. This establishes the stated sharp worst-case guarantee and its limitation. We do not claim merely large spectral spread forces a failure.

## 4. Actual ball traces: exactly at most m intervals iff the polynomial cone holds

For an arbitrary ball center c and radius r>0, put v=b−c. Its exact power on x(t) is
\[
        |x(t)-c|^2-r^2=h(t)+2v^T A p(t)+|v|^2-r^2=h(t)-P(t)
\]
for a polynomial P of degree at most d. Conversely, given any real polynomial P(t)=P₀+Σ_{i=1}^d P_i t^i, set \(v=-(A^T)^{-1}(P_1,\ldots,P_d)^T/2\), center c=b−v, and \(r^2=P_0+|v|^2\). These give precisely that power. If h−P is strictly negative at any sample node, then \(r^2=|x(t)-c|^2-(h-P)(t)>0\). Thus any nonempty strict negative trace obtained by such a polynomial is realized by a genuine positive-radius Euclidean ball, not just by a free affine threshold in the lift. Empty traces are realized by far-away balls.

Assume condition 2. To realize any nonempty union of q≤m contiguous runs of a finite ordered sample, choose 2q distinct real cut positions bracketing the runs, strictly between neighboring selected/unselected nodes, or outside the stock at its endpoints as needed; add m−q extra distinct cut pairs strictly beyond the whole stock. There are exactly 2m=d+1 cuts. Let P be the unique degree-≤d polynomial interpolating h at these cuts. At any sample node t distinct from all cuts, the interpolation error identity gives
\[
        h(t)-P(t)=h[\text{all cuts},t]\prod_{\ell=1}^{2m}(t-c_\ell).
\]
The order is d+1; divided differences are symmetric in their nodes and positive by §2. The product of an even number of cut factors is strictly negative exactly in the desired bracketed runs, positive elsewhere (extra pairs beyond all sample labels do not change signs). Hence this gives precisely the desired trace, strict on every label, with actual positive radius as above.

Conversely, if an actual open ball had m+1 disjoint nonempty runs, there are 2m+1 increasing labels alternating in/out starting and ending inside. Remove possible threshold ties by slightly decreasing its radius squared whilst keeping all strictly inside labels; this is possible by finite strict inside margins and choosing change less than the original positive radius squared. Then all signs on the finite sample are strict. For a closed ball the same argument slightly increases radius squared while not catching formerly outside labels (if none outside, trace is just one run). For selected alternating nodes t₀<⋯<t_{2m}, residual F=h−P has signs −,+,−,…,− and each denominator in its order-2m divided difference
\[
                     F[t_0,\ldots,t_{2m}]
                           =\sum_i\frac{F(t_i)}{\prod_{j\ne i}(t_i-t_j)}
\]
has sign \((-1)^i\). Hence every summand is strictly negative, so the divided difference is negative; but P has degree at most 2m−1 and the divided difference equals that of h, positive by §2. Contradiction. This yields condition 3 for both open and closed balls.

If condition 2 fails, choose an open interval where derivative order 2m is strictly negative. Within it choose 2m+1 increasing sample parameters, and one cut between every adjacent pair. Interpolate h at these 2m cuts by degree-≤d polynomial P. By the generalized mean-value theorem, the order-2m divided difference at each set of cuts+sample node is strictly negative. The product of cut factors alternates with positive sign at both extreme nodes, hence h−P is strictly negative on nodes 0,2,…,2m and positive on intervening ones. The true radius is positive by any included label. This is an actual ball with m+1 runs, and 2m+1 is the fewest labels possible for that number of disjoint nonempty runs. Thus condition 3 as a **universal all-finite-stocks** assertion requires 2. This argument does not infer a failure on every stock when the derivative criterion fails somewhere; the counterexample is clustered where the sign fails.

## 5. Exact gap net formula and C3 combinatorial transfer

Assume range family is all unions of at most m intervals. A selected b-label subset induces b+1 nonnegative integer gap lengths g_i totaling N−b. Any missed nonempty contiguous run lies in one entire gap, so any missed ball has occupancy at most the sum of the largest j=min(m,b+1) gap lengths. Selecting the union of those entire j gaps gives exactly the maximal count, and is an ordinary ball trace by §4 (if all are empty the maximum is zero). Repeatedly move one unit from a longest gap to a shortest gap whenever they differ by at least 2: this cannot increase the sum of the largest j entries (for any j, the sorted vector after transfer is majorized by the original; or compare the top-j subset containing neither/both/donor/recipient). Termination follows from strict decrease of Σg_i². Thus balanced gaps, each q or q+1 with u copies of q+1, minimize this quantity. Such a gap vector is always attainable by choosing separators in the ordered N labels. Its top-j sum is jq+min(j,u). The requirement at threshold k is exactly that this quantity be strictly less than k. This proves (2) including b=0, b=N and j=b+1 edge cases.

Because every ordinary ball trace is the same labeled interval union family, every single-threshold or multi-threshold constraint on chosen subsets is exactly the same under the obvious relabeling by order. This includes nested requirement S_s⊂S_r when r≤s, arbitrary costs depending only on labels, and combinatorial optimal choice, not merely the value of an unweighted independent net. Main C3 A0567 (docs/advances/samples.md, main, in the C1/C3 section) establishes the limiting nested ratio 1/ln2 on the integer 3D moment curve for fixed polynomial threshold windows; this identity of range systems transfers it to every deformed 3D stock satisfying the polynomial inequality (condition 2), with no assumption on actual sampling positions other than distinct order, and no coefficient precision claim. It likewise transfers any future interval-union nested result in dimension d=2m−1.

## 6. Exact controls and scope

Native checks independently verify the above coefficientwise norms for many odd dimensions, actual affine-lift polynomials and interpolation-derived positive-radius balls for all interval patterns on small rational physical deformed moment-curve stocks, bad rational deformations producing m+1 runs, and exact exhaustive gap top-j/strong-net formula. This packet explicitly attributes the original trace-norm idea and records an independent proof review; neither the existing main C3 nested constant nor the collaborator's core inequality is claimed as a separate discovery. Fixed radii, arbitrary free stocks, general H(16,3), and higher-dimensional nested constants beyond the combinatorial transfer remain separate issues.
