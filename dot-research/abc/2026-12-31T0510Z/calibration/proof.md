# C2: arbitrary spherical query representatives on the fully calibrated dyadic table

The previous canonical obstruction used the actual canonical affine representatives, even after arbitrary Möbius transformations. Here we remove the prescribed-query-score condition in a different direction: retain the original canonical point stock in its original spherical embedding as **margin calibration**, but allow every query to use any strictly separating real affine test having that query's prescribed dyadic-table hit set on the calibrated stock. The margin may be that of the newly chosen representatives. This is a genuine obstruction for the complete trace table, not only for its original ellipse-derived scores.

We do not assume the stronger \(\lambda(H+H^2)\le s_d^3\) used in the all-distortion theorem. The original finite scale assumptions \(\lambda\le1/4\), \(L\le1\), and literal realization of the dyadic table suffice. We also do not here combine arbitrary query representatives with arbitrary conformal transformation of the old stock.

## Statement

At depth d use the canonical row stock of 01-grid.tex / 11-witnesses.tex:
\[
  s_j=2^{-4\cdot8^j},\quad j=0,\ldots,d,\quad s_{j+1}=s_j^8.
\]
A row at level j has an even horizontal prefix integer p of length j and an even vertical prefix integer q of length d−j. Its initial addresses give
\[
 X=A_{p2^{d-j}}-s_j^3/4,\quad
 Y=B_{q2^j}s_j^2,\quad H=Y^2,\quad
 (t,y,z)=(\lambda X,\lambda^2 H,\lambda^2H^2),
 \quad L=t^2+y^2+z^2,\quad x=\frac{(2t,2y,2z,1-L)}{1+L}.
\]
A query cell (s,t-index) hits a row exactly when it has these two prefixes. At most one row per level is hit. The horizontal codes are \(A_s=1+2\sum b_k s_k\) with binary prefix bits \(b_k\); the vertical codes and sharpened \(s_j^{37/14}\le Y/B_t\le s_j^2\) on hits are as in the earlier canonical argument.

Give arbitrary nonnegative weights to the original rows, with total W (including any padding missed by all queries). A row of zero weight remains in the calibrated geometric stock; its incidence sign and margin inequalities must still be satisfied. Choose any subset of the dyadic queries and, independently for each, any real affine function \(f_Q(x)=c_{Q,0}+c_{Q,\rm sp}\cdot x\) with the stipulated hit/miss signs on **all original calibrated rows**, regardless of weight; normalize each spatial part to norm one. Suppose these new scores have a common strict margin \(\gamma>0\). For arbitrary ten orthonormal quadratic restrictions let \(\delta_i\) denote their maximum absolute residual at point i. If \(\sum w_i\delta_i\le K\gamma W\), the retained query family has at every positive weight threshold r a strong net
\[
                              \tau_r=O_K(W/r).
\tag{1}
\]
In particular, the new affine representatives may be chosen, changed, or optimized for larger normalized margins. This theorem also permits arbitrary row deletion **from the weight budget**, provided their zero-weight calibration sign/margin remains. It does not justify deleting the geometric sign constraints of calibration labels, which are actually used below.

## 1. A real margin upper using horizontal interpolation, not the old query formula

Fix a qualifying query with at least r positive hit weight. Among its positive-weight hits choose one of maximal level \(j_Q\). Suppose its horizontal prefix p is an interior even prefix, \(0<p<2^{j_Q}-2\), and hence \(j_Q\ge3\).

The original stock contains **both** rows with horizontal prefixes \(p-2,p+2\) and the same vertical prefix q at this level. They have exactly the same H as the hit, their X coordinates satisfy \(X_-<X<X_+\), and both are literal misses of this query, whatever the chosen query representative. Their weights are irrelevant.

In the canonical stereographic chart, the numerator of a general affine function \(f_Q=c_0+c_1x_1+\cdots+c_4x_4\) is
\[
 F(X,H)=(1+L)f_Q=(c_0+c_4)+2c_1\lambda X
   +(c_0-c_4)\lambda^2X^2+2c_2\lambda^2H
   +2c_3\lambda^2H^2+(c_0-c_4)\lambda^4(H^2+H^4).
\tag{2}
\]
At fixed H this is an exact quadratic polynomial in X. Both outside calibration rows obey \(F(X_\pm,H)\ge\gamma\) because \(1+L_\pm\ge1\); the hit obeys \(F(X,H)\le-\gamma\). The affine interpolant of the two outside numerator values at X is at least gamma. Its difference from the actual quadratic there is exactly
\[
        (c_0-c_4)\lambda^2(X-X_-)(X_+-X).
\]
Hence \(c_0-c_4>0\) and
\[
 \gamma\le\frac{(c_0-c_4)\lambda^2}{2}
                    (X-X_-)(X_+-X)
          \le\lambda^2 (X-X_-)(X_+-X).
\tag{3}
\]
The last bound uses \(|c_0|\le1\) because the normalized affine test takes both signs on S³, and \(|c_4|\le1\). There is no original-query-shape assumption in this estimate.

The two neighbors differ by two in p. One of the two transitions toggles only the last bit of the (j−1)-bit integer p/2, so its physical horizontal X distance is exactly \(2s_{j-1}\). The other neighbor lies in the horizontal span \(A_{\max}-A_{\min}<1\). The common shift \(-s_j^3/4\) cancels from both differences. Thus on this very genuine query
\[
                          \gamma\le2\lambda^2s_{j_Q-1}.
\tag{4}
\]
Compared with the original canonical margin \(O(\lambda^2s_{j_Q}^4)\), this is much weaker; retaining three levels of lacunary separation will nonetheless suffice.

## 2. The fixed affine residual still has six-window dominance

For the ten-space choose a unit affine restriction J in its intersection with the five-dimensional affine space (dimension sum 10+5>14). Then \(\delta_i\ge |J(x_i)|/\sqrt{10}\). As in the previous arbitrary-space proof, express
\[
 \frac{(1+L)J(x)}{\lambda^2 T}
 =A+BX+CX^2+DH+(E+C\lambda^2)H^2+C\lambda^2H^4,
\]
where \(T\ge c>0\) and the five coefficients are normalized to Euclidean norm one. The coefficient change is fixed except for the explicit factors of lambda, all magnifying or preserving norm for \(0<\lambda\le1/4\).

For each query cell, use its original horizontal and vertical **addresses** \(a=A_s,b=B_t\) even when the actual affine query coefficient no longer uses those parameters. These addresses still determine the hit labels. Along its hits the substitutions \(X=a-\Delta\), \(H=b^2h^2\) are unchanged, with \(s_j^3/4\le\Delta\le s_j^3/2\) and \(s_j^{37/14}\le h\le s_j^2\). The same six disjoint exponent bands \([0,0],[3,3],[4,37/7],[6,6],[8,74/7],[16,148/7]\) apply. The coefficients for this fixed affine row may have arbitrary magnitude across queries, but at least one effective coefficient is uniformly bounded below (bounded horizontal shift and \(b\ge1\)). Each pair admits at most four comparable layers by the old exact log-window argument. Hence for every query, outside at most 60 exceptional levels,
\[
                         \delta_i\ge c\lambda^2s_j^{148/7}
\tag{5}
\]
on its retained hit row of level j. This uses the known incidence address, not the old affine test used to realize it.

## 3. Drop three deepest levels and handle endpoint addresses as intervals

If \(j_Q\le3\) the query has at most four positive row hits; it is easy to cover such qualifying queries by a fixed weight marking. Otherwise put \(m=j_Q-3\ge1\). Mark all positive row weights \(\ge r/126\). This costs at most \(126R\), and any still-missed qualifying query has at least \(r/2\) total hit weight on its shallow levels \(j\le m\), after dropping the three deepest possible levels.

If its genuine deepest hit horizontal prefix is p=0, every horizontal address of that query agrees with the first address \(A_0\) in all j_Q initial bits. In particular every prefix of length \(j\le m\) agrees with that fixed first address. If its prefix is \(p=2^{j_Q}-2\), in binary all initial \(j_Q-1\) bits are one, so these same shallow horizontal prefixes agree with the last grid address \(A_{2^d-1}\). This includes the case where no selected row can be at a given odd prefix. Thus each of these two endpoint-query classes, on its shallow levels, has exactly the row incidences of a fixed horizontal representative and arbitrary vertical index t. Every row gives either an empty interval or its usual vertical index interval, and is activated only for \(m\ge j\).

The elementary interval-with-activation greedy theorem (also proved in the all-distortion control) gives cost at most \(4R\) per class for queries with shallow hit weight at least \(r/2\), even when m varies. Explicitly process these queries in increasing m. At each unhit query choose the two active positive-weight covering intervals with extreme left and right endpoints. Their union covers each active label's interval in that query. No later missed witness can share any of those labels, since these two chosen labels remain activated at the later m. The witness weight groups are disjoint and each has weight at least \(r/2\); at most \(2R\) witnesses thus at most \(4R\) marks. The argument never needs to select zero-weight calibration labels.

This handles **all** endpoint deepest hit queries at once. The remaining still-missed qualifying queries have interior deepest prefixes, so (4) is now available.

## 4. One global charge mark closes this complete-table model

For a remaining query, call its three levels \(j>m\) and at most sixty comparison levels exceptional. The already marked per-row threshold ensures their total missed hit weight is strictly less than \(63(r/126)=r/2\). For every other hit \(j\le m=j_Q-3\), (4) and (5) give
\[
 \frac{\delta_i}{\gamma}\ge
 c\frac{s_j^{148/7}}{s_{j_Q-1}}
 \ge c\frac{s_{j_Q-3}^{148/7}}{s_{j_Q-1}}
 = c\,s_{j_Q}^{148/(7\cdot512)-1/8}
 = c\,s_{j_Q}^{-75/896}=:{\cal G}_{j_Q}.
\tag{6}
\]
This diverges doubly exponentially with \(j_Q\), with an absolute constant independent of the actual affine query choices and weights. Let \(\theta>0\) be a fixed number at most \(\inf_{j\ge4}{\cal G}_j/(2(j+1))\), a strictly positive infimum. Mark all positive-weight row labels with first-moment charge \(w_i\delta_i/\gamma\ge\theta r\). Their count is at most \(KR/\theta\). A query missed by all marks has fewer than \(r/2\) hit mass outside the exceptional levels as well, by (6) and the at most \(j_Q+1\) hit count, a contradiction. This proves (1).

## Scope and remaining problem

This uses a new genuine geometry condition: each interior deepest row is bracketed by two literal missed rows with identical H. It works for every possible affine separator of the complete table because the exact quadratic interpolation controls its physical normalized margin. It eliminates arbitrary representative optimization for the full canonical calibrated stock, including arbitrary zero weights. It does not imply that if both bracketing calibration rows are physically deleted, there is another equally good bracket in the retained stock. Nor does it claim that a huge Möbius boost combined with arbitrary alternate representatives satisfies (4) in transformed norm; the earlier conformal theorem covered all distortions but kept the canonical query representatives. The unrestricted ten-equation first-moment endpoint remains open.

## 5. Exact alternative query representatives and retained-zero calibration

`replay.js` / `results.json` generate actual original spherical stocks at depths three and four (40 original rows), using multiple independently perturbed affine numerator coefficients and constant-threshold recentering, all checked against the complete original trace table. The run includes 108 alternate coefficient cases, 2,236 literal strict signs, and 2,115 comparisons for actual physical normalized margins. In 43 alternate cases the normalized margin strictly improves over the original representative. This is not just a replay of canonical scores. For actual interior deepest hits it checks 211 true fixed-H neighbor gaps, 211 exact quadratic interpolation identities and 211 resulting upper bounds on the new physical normalized margin; 128 cases deliberately assign zero weight to at least one of the two indispensable calibration neighbors. There are 54 genuine nonexceptional arbitrary-affine dominance and universal new-margin charge comparisons on shallow levels. A separate dyadic endpoint incidence and weight control at depths 4–7 checks 1,917 exact variable-deepest endpoint prefixes, 209,008 actual truncated-row incidences, 160 weighted interval activation greedy budgets and 2,398 heavy query hits. All arithmetic is exact, with divisor assertions on rational reductions. This replay does not assign positive weight to zero-weight bracket labels or assume the optimal alternate score has the canonical query form.

## 6. Simultaneous arbitrary representatives and bounded-distortion conformal change

The complete-calibration theorem admits a further quantitative extension allowing both the representative choice and a genuine Möbius change of the sphere at once. If \(M\in O^+(1,4)\) preserves the future null cone, set \(\kappa=\|M\|_2=\|M^{-1}\|_2\ge1\). Apply it to all original calibrated rows; for each table query permit **any** affine representative on these transformed rows with the required literal signs and a common normalized margin \(\gamma'>0\). The moving ten-space and its residuals \(\delta'\) can again be arbitrary on the transformed sphere. Under the same first-mean budget,
\[
       \tau_r\le O_K\!\left(R\min\{d+1,\ 1+\ln(2+\ln\kappa)\}\right).
\tag{7}
\]
In particular simultaneous arbitrary representative choice and all uniformly bounded-distortion changes are linearly controlled.

Indeed the pullback of a normalized proper query covector \(q'\) is \(q=M^Tq'\), of Euclidean norm at most \(\sqrt2\kappa\) (a proper test satisfies \(|q'_0|\le\|(q')_{\rm sp}\|=1\)). Since the projective denominator is positive, both calibration neighbors retain the opposite sign after pullback. The fixed-H quadratic interpolation of (2) yields a magnitude bound at the deepest interior hit even without any old normalized margin:
\[
 |(1+L_*)q^T(1,x_*)|
     \le |q_0-q_4|\lambda^2(X-X_-)(X_+-X)
     \le 4\kappa\lambda^2 s_{j_Q-1}.
\]
The left is a numerator, not a transformed score. The actual transformed hit magnitude is obtained by dividing by \(1+L_*\) and the actual projective denominator \(D(x_*)\ge\kappa^{-1}\). Thus
\[
                      \gamma'\le4\kappa^2\lambda^2s_{j_Q-1}.
\tag{8}
\]
The arbitrary affine row in the transformed ten-space pulls back as in the earlier Lorentz control: the old affine coefficient vector has norm \(\ge c/\kappa\), hence at every nonexceptional query hit
\(\delta'_i\ge c\kappa^{-2}\lambda^2s_j^{148/7}\)
by six-window dominance and division by \(D(x_i)\le\kappa\). The 60 exception count is unchanged by M or by the representative choice; it depends on the query's old row addresses and the fixed pulled-back affine restriction. After dropping the three deepest levels, (8) gives
\[
                 \delta'_i/\gamma'\ge
                       c\kappa^{-4}s_{j_Q}^{-75/896}
                       =:{\cal J}_{j_Q}
\tag{9}
\]
for every remaining nonexceptional hit, provided that deepest hit was an interior horizontal prefix. Endpoint queries are handled by the same fixed-address interval activation nets at all depths, independent of any affine normalization.

Choose \(j_0=O(1+\ln(2+\ln\kappa))\), at least four, so large that \({\cal J}_j\ge c_1(j+1)\) for every \(j>j_0\); this is possible from the exact doubly exponential growth \(s_j^{-75/896}=2^{(75/224)8^j}\). Mark weights at least \(r/[2\max(63,j_0+1)]\), costing \(O(Rj_0)\). Any missed query has deepest level \(j_Q>j_0\); its dropped three levels and at most sixty comparison exception labels have total weight \(<r/2\). Add both linear endpoint nets and a single charge mark for \(w_i\delta'_i/\gamma'\ge (c_1/2)r\), at cost \(O_K(R)\). The remaining nonexceptional contributions in any qualifying missed interior query have total \(<r/2\) by (9), impossible. The trivial one-per-level weight mark of \((d+1)R\) gives the other branch of (7). No strong initial chart-thinness assumption is needed in this finite-distortion extension.

This result does not remove the \(\log\log\kappa\) loss when both arbitrary changes occur simultaneously. For merely canonical representatives, the all-distortion result under the stronger initial scale can remove it by its separate fixed query-coefficient group argument. That argument is not asserted for arbitrary choices of the transformed query representatives.
