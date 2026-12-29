# C2: the canonical ten-equation dyadic full-log witness becomes linear under bare first-moment reweighting

This is a negative result for a specific principal route to a lower example at the missing m=10, q=1 endpoint. It shows that the existing pointwise full-logarithm dyadic ellipse witness, lifted by the exact canonical recipe in the monograph, cannot simply be reweighted or diluted by unused sites to obtain a superlinear first-moment lower bound. The argument uses a residual charge with no loss in the number of dyadic levels. We do not assert it for every possible moving ten-dimensional subspace, altered geometric encoding, or arbitrary extra query.

## 1. Exact present main lower witness

Use the dyadic rows \(R_i(p,q)\) at depth d≥1 from 01-grid.tex in current main; there are n=2^d cells per side, every selected row has both prefixes even, and each query cell belongs to at most one row at each level \(0\le i\le d\). Put \(j=d-i\) and
\[
                  s_j=2^{-4\cdot8^j},\qquad s_{j+1}=s_j^8 .
\]
Write \(A_u\) and \(B_w\ge1\) for the horizontal and vertical codes of the first cell of row R. The row point from the common-tangent ellipse witness is
\[
          X_R=A_u-s_j^3/4,\qquad
          Y_R=B_w\,s_j^2,\qquad H_R=Y_R^2 .
\tag{1}
\]
The query at cell (s,t) uses \(a=A_s,b=B_t,v=b^{-2}\); its ellipse score (negative for hit) is
\[
        D_Q(X,H)=(X-a)^2+v^2 H^2-2vH .
\]
When Q is incident to R, this value is strictly negative on the row point and \(h=Y_R/b\in[s_j^3,s_j^2]\), with \(0<a-X_R\le h/2\). All nonincidences are strict misses by the original coding proof. In particular the level i=0, j=d vertical block has \(w=0,B_w=1,Y_R=s_d^2,H_R=s_d^4\), and every query meets at most one such row.

Following the actual ten-equation full-log witness of 11-witnesses.tex, stereographically parameterize S³ by
\[
          (t,y,z)=(\lambda X_R,\lambda^2 H_R,\lambda^2 H_R^2),
   \quad L=t^2+y^2+z^2,\quad
          x=\frac{(2t,2y,2z,1-L)}{1+L},
\tag{2}
\]
with the common positive scale lambda sufficiently small (depending on the finite table) to preserve every designated trace and ensure \(L\le1\) uniformly. The proof below needs no quantitative lower bound on this scale.

The actual affine spherical score for the query is
\[
   f_Q(x)=\frac{\lambda^2 a^2-2\lambda a t+L-2vy+v^2 z}{1+L}.
\]
Substituting (2) gives exactly
\[
       f_Q(x)=\frac{\lambda^2D_Q(X_R,H_R)
                         +\lambda^4(H_R^2+H_R^4)}{1+L}.
\tag{3}
\]
The extra summand is nonnegative. The usual small-lambda choice makes it smaller than the finite true-hit margin. In the Cartesian S³ coordinates the third-coordinate coefficient of the query is \(v^2/2\), second coefficient is \(-v\), and fourth coefficient is \((\lambda^2a^2-1)/2\); this follows from \(y/(1+L)=x_2/2\) and similarly the other stereographic identities.

We take the moving ten-restriction subspace to contain the fixed quadratic restriction
\[
                Z(x)=\frac{z}{(1+L)^2}
                           =\frac{x_3(1+x_4)}4 .
\tag{4}
\]
This includes exactly the canonical last-ten basis choice in 11-witnesses.tex (basis listed as 1,t,W,tW,Sym² W with W=(L,y,z)). The choice of other restrictions or of orthonormal basis **within any subspace containing Z** is immaterial.

## 2. A uniform gap between the first level and every other residual

Let gamma be any common separation margin in the normalized actual spherical affine tests for this preserved table. It cannot exceed a constant times \(\lambda^2 s_d^4\). Indeed choose any i=0 row, then its matching query with horizontal index s=u and vertical index t=0. Here \(a-X_R=s_d^3/4\), \(b=1,v=1\), \(H_R=s_d^4\). Therefore
\[
        D_Q(X_R,H_R)=s_d^6/16+s_d^8-2s_d^4,
                    \qquad -D_Q\le2s_d^4.
\]
By (3) the actual preserved true hit score remains negative, with magnitude at most \(2\lambda^2 s_d^4\) before normalization, since the extra term is nonnegative and \(1+L\ge1\). The spatial norm of this query's affine coefficients is bounded below by one, its \(x_2\) coefficient being \(-v=-1\); any equivalent fixed normalization changes only an absolute constant. Hence
\[
                             \gamma\le C \lambda^2 s_d^4.
\tag{5}
\]

Let \(\delta_R=\max_{\ell\le10}|F_\ell(x_R)|\) for an orthonormal basis of the ten-space containing Z. The coefficient norm of the fixed nonzero restriction Z in the ambient quotient coefficient space is a fixed constant, and its decomposition in this orthonormal basis has bounded Euclidean norm. Thus by Cauchy–Schwarz
\[
       \delta_R\ge c |Z(x_R)|=
             c\lambda^2 H_R^2/(1+L)^2
             \ge (c/4)\lambda^2 Y_R^4,
\]
using \(L\le1\). Combining with (5) and \(B_w\ge1\) in (1), every row outside level i=0 (so j≤d−1) satisfies
\[
    \frac{\delta_R}{\gamma}
          \ge c'\frac{Y_R^4}{s_d^4}
          \ge c'\frac{s_j^8}{s_d^4}
          \ge c'\frac{s_{d-1}^8}{s_d^4}
          =: E_d=c's_d^{-3}.
\tag{6}
\]
The constant c'>0 is absolute, determined only by the fixed coefficient normalization, and independent of d, lambda, row, or query. The final residual ratio is enormous already at depth one:
\(s_d^{-3}=2^{12\cdot8^d}\).
No bound on the first-level rows' residuals is needed; they may be the cheap rows.

## 3. Weighted strong-net construction at every absolute threshold

Assign arbitrary positive finite weights \(w_R\) to the original row sites (or repeat identical labels with these multiplicities), and optionally add labels of any nonnegative weight whose traces are all outside the designated queries (e.g. a suitable padding anchor). Assume the bare first-moment residual budget
\[
            \sum_{\text{all sites}} w_i\delta_i
                          \le K \gamma W,
  \qquad W=\sum_{\text{all sites}}w_i ,
\tag{7}
\]
where K is fixed. Fix any depth \(r\in(0,W]\), write \(R=W/r\), and use only the original preserved list of dyadic ellipse/spherical queries. There is a strong net of size at most
\[
                             \left(2+2K d/E_d\right)R=O_K(R)
\tag{8}
\]
for all its weight-r-rich queries. This holds irrespective of relative row weighting or padding, and even if r/W is unrelated to the original intended 1/n dyadic threshold.

The net is explicit:
* Mark every level i=0 row of weight at least r/2. There are at most \(2W/r=2R\).
* Mark every other row with normalized residual charge
\[
             w_R\frac{\delta_R}{\gamma}
                    \ge \frac{E_d\,r}{2d}.
\]
By (7) the number of these marks is at most \(2K d W/(E_d r) = 2KdR/E_d\).

Now consider any designated query missed by these marks. Its unique possible level-zero hit row has weight \(<r/2\); it can have no more than d hit rows from all remaining levels, each of which by (6) and the second mark rule has weight \(<r/(2d)\). The padding contributes zero hit mass by assumption. Thus the missed hit weight is strictly less than r, proving no qualifying query was missed. Since \(d/E_d\) is uniformly bounded for every d≥1, the last expression in (8) is genuinely linear with a constant depending only on K and the fixed coefficient normalization.

This is more than the observation that high-residual rows have small total weight at one fixed R: the charge-mark selection works even when R is so large that their tail weight reaches the query threshold. It exploits the exact one-row-per-level incidence structure rather than an approximate geometric drawing.

## 4. Interpretation

The unweighted original dyadic table produces a full-logarithm lower bound for the pointwise non-linear budget regime of ten equations. With its canonical stereographic lift and ten-space containing (4), arbitrary weights or missed padding cannot turn it into a first-mean critical lower example: (6)-(8) force every mean-constrained reweighted version to have linear transversals on the same true query list.

This does not address a redesigned dyadic encoding with residual values that are comparable on many hit levels, a different moving equation span not containing the specified Z restriction, new hard queries outside the original table, perturbed clones with altered residual charges, or distinct paths that mix several copies of the table. Thus it is a sharp methodological restriction, not a proof of the unrestricted ten-equation upper endpoint.


## 5. Stronger theorem: every moving ten-space, arbitrary row deletion, and arbitrary canonical query subfamily

The canonical choice containing Z was a convenient first control, but the actual dyadic coding has a stronger property. We now remove that subspace assumption entirely. For the same finite ellipse row stock and its exact stereographic lift (1)-(3), take **any** ten orthonormal moving restrictions in the full 14-dimensional quadratic restriction space (their span may depend arbitrarily on the stock and lambda). Allow arbitrary positive reweighting of rows, deleting any subset of rows, and arbitrary padding sites missed by the query family. Allow an arbitrary subfamily of the preserved **canonical** affine query scores (not necessarily all cells), and let gamma be any common normalized separation margin of those queries on the retained labels. The only scale requirements are \(0<\lambda\le1/4\), \(L\le1\) on the retained row stock, and the stated preservation of traces. Then (7) again implies an O_K(W/r) strong net at every weight threshold r>0. No assumption that the ten-space contains any preselected quadratic row is needed.

The proof requires the following sharpened vertical-code observation, not just the coarse \(s_j^3\le h\le s_j^2\) in the original margin lemma.

### 5.1 A refined exponent gap between Δ² and H

On a query-cell hit row at level i, \(j=d-i\), the horizontal difference \(\Delta=a-X_R\) lies in \([s_j^3/4,s_j^3/2]\). For the vertical ratio \(h=Y_R/b\), the query t and row's first vertical cell w agree on the first i bits. The exponent difference defining \(B_t/B_w\) is therefore at most
\[
            18\sum_{\ell=0}^{j-1}8^\ell
                   =\frac{18}{7}(8^j-1)
                   <\frac{18}{7}8^j .
\]
Since \(s_j=2^{-4\cdot8^j}\) and \(h=s_j^2 B_w/B_t\), it follows that
\[
                   s_j^{37/14}\le h\le s_j^2 .
\tag{9}
\]
This refined exponent is strictly less than 3, creating an indispensable gap between \(\Delta^2\), of exponent 6, and \(H=b^2 h^2\), whose exponent falls between 4 and \(37/7<6\). Using only the coarser vertical-margin lemma would hide this gap.

### 5.2 Any ten-space yields one nondegenerate affine residual expression

Every ten-dimensional subspace of the 14-dimensional quadratic restriction space intersects the five-dimensional affine restriction subspace in dimension at least one. Choose a unit-norm affine restriction J in the intersection. In stereographic coordinates its evaluation is
\[
     J(x)=\frac{u+v_1 t+v_2 L+v_3 y+v_4 z}{1+L},
\]
where the five coefficient vector entries have Euclidean norm bounded below by a fixed positive absolute constant, since this is an invertible fixed linear change of affine restriction basis. Substituting (2), dividing the numerator by lambda², and writing
\[
 T=\|(u/\lambda^2,v_1/\lambda,v_2,v_3,v_4)\|_2
                  \ge c_0>0,\qquad (A,B,C,D,E)
      = (u/\lambda^2,v_1/\lambda,v_2,v_3,v_4)/T
\]
gives the exact relation
\[
        \frac{(1+L)J(x)}{\lambda^2 T}
         = A+B X+C X^2+D H+(E+C\lambda^2)H^2+C\lambda^2 H^4.
\tag{10}
\]
Its five normalized coefficients (A,B,C,D,E) have norm one. In particular no smallness of the extra \(H^4\) term is assumed. We retain the exact polynomial rather than taking a limit of the sphere lift. The six displayed effective coefficients have norm bounded below by another absolute constant, because the original E can be recovered from its modified value by subtraction of \(C\lambda^2\), with \(\lambda^2\le1\).

For a fixed query with horizontal parameter \(a=A_s\in[1,2]\) and vertical parameter \(b=B_t\ge1\), expand (10) about a, substituting \(X=a-\Delta,H=b^2 h^2\). The result is the sum of six real terms
\[
  C_0,\quad C_1\Delta,\quad C_2\Delta^2,\quad
  D b^2 h^2,\quad (E+C\lambda^2)b^4 h^4,\quad
                   C\lambda^2 b^8 h^8 ,
\tag{11}
\]
where \(C_0=A+Ba+Ca^2,\ C_1=-B-2Ca,\ C_2=C\).
The triangular expansion and its inverse have uniformly bounded coefficients because 1≤a≤2. As \(b\ge1\), at least one of the six effective multiplier coefficients in (11) has absolute value ≥c_1>0 independent of query, row, lambda, and moving subspace. Some may be zero and are simply omitted.

### 5.3 Only O(1) levels allow any two nonzero terms to be comparable

On each true hit row, let \(U_j=-\log_2 s_j=4\cdot8^j\). The six term magnitude scales in (11), sorted by their exponent intervals in \(s_j\), are
\[
 \begin{array}{c|c}
   1 & [0,0]\\
   \Delta &[3,3]\\
   h^2 &[4,37/7]\\
   \Delta^2 &[6,6]\\
   h^4 &[8,74/7]\\
   h^8 &[16,148/7].
 \end{array}
\tag{12}
\]
Each term is its fixed effective coefficient times a factor
\(k_{\ell,j}s_j^{\alpha_{\ell,j}}\), where
\(\alpha_{\ell,j}\) is in the indicated interval and \(1/16\le k_{\ell,j}\le1\). The factor range follows from the exact horizontal Δ bounds and (9); for the h terms the exponent itself can absorb the value within the interval with factor one. All intervals are disjoint and the smallest gap is \(6-37/7=5/7\).

Fix two nonzero terms, with the larger exponent interval minus the smaller lying in [a0,b0], where \(a_0\ge5/7\) and \(b_0\le148/7\). Their log-magnitude ratio equals a fixed real coefficient log-ratio L0 minus \(\beta_j U_j\) with \(a_0\le\beta_j\le b_0\), plus \(\log_2(k_{\rm large}/k_{\rm small})\) of absolute value at most 4. If the terms are comparable within a factor 16 in either direction, this forces
\[
                     a_0 U_j-8\le L_0\le b_0 U_j+8 .
\]
For j≥1, \(U_j\ge32\), hence
\(a_0 U_j/2\le L_0\le2b_0 U_j\), and L0 must be positive. Therefore comparable levels j≥1 lie in a multiplicative window for \(U_j\) of ratio at most \(4b_0/a_0\le4(148/5)<8^3\). Since successive \(U_j\)'s differ by factor 8, this contains at most three such levels. Include the possible j=0 and get at most four comparable levels per pair, regardless of coefficient magnitudes, signs or geometry precision.

With at most fifteen pairs among the six terms of (11), there are at most 60 exceptional levels for a fixed query. Outside them the largest absolute term exceeds all other terms by at least factor 16, so their sum has magnitude at least \(11/16\) times the largest one. At least one effective coefficient is uniformly bounded below as noted above, and every listed exponent is at most \(148/7\), with multiplicative factor at least 1/16. Hence on every nonexceptional hit row
\[
                  \left|\frac{(1+L)J(x)}{\lambda^2 T}\right|
                                  \ge c_2 s_j^{148/7}.
\tag{13}
\]
It is crucial that exceptionality depends on the query but its count is absolute; we do not assert common exceptional rows or that individual comparing levels are disjoint across different queries.

### 5.4 Adaptive margin upper and universal charge construction

Fix the absolute weight threshold r and consider only the retained canonical queries that actually have weight≥r. If there are none select nothing. Let \(j_*\) be the largest j of a retained row hit by any of these queries. Such a hit exists because padding is outside every designated query, and it belongs to a true cell-row incidence. The actual **given** affine score of that hit obeys \(|f_Q(x)|\le2\lambda^2 h^2\le2\lambda^2 s_{j_*}^4\), by (3) and \(D_Q=\Delta^2+h^4-2h^2<0\). Its spatial coefficient on the fourth sphere coordinate is \((\lambda^2a^2-1)/2\), whose absolute value is ≥3/8 because \(\lambda\le1/4,\ a<2\). Thus any common normalized separation margin of these eligible canonical queries satisfies
\[
                           \gamma\le C_3\lambda^2 s_{j_*}^4 .
\tag{14}
\]
This adaptive inspection of an actually retained hit is why discarding the original deepest level or its small-margin queries cannot evade the proof. If \(j_*=0\), every eligible query hits at most one retained row, and marking all row weights≥r costs at most R, done. Assume \(j_*\ge1\).

Call the at most 60 comparable term levels of each query exceptional, and also call its possible deepest \(j_*\) hit exceptional. Thus each qualifying query has at most 61 exceptional hit rows. Every other hit row has \(j\le j_*-1\), where (13), \(T\ge c_0\), \(1+L\le2\), and \(\delta_i\ge |J(x_i)|/\sqrt{10}\) yield, with (14),
\[
 \frac{\delta_i}{\gamma}
        \ge c_4\frac{s_j^{148/7}}{s_{j_*}^4}
        \ge c_4\frac{s_{j_*-1}^{148/7}}{s_{j_*}^4}
        =:E_* = c_4 s_{j_*}^{-19/14}.
\tag{15}
\]
The last equality uses \(s_{j_*}=s_{j_*-1}^8\), so \(148/(7\cdot8)-4=37/14-4=-19/14\). This lower bound is valid for all nonexceptional hit rows of those queries; their status is allowed to differ from query to query.

Mark all retained row labels of weight at least \(r/(2\cdot61)\), costing at most \(122R\); thereafter no missed query gets ≥r/2 mass from its exceptional hits. Independently mark every retained row label with normalized residual charge
\[
                 w_i\delta_i/\gamma\ \ge\ E_* r/(2j_*).
\]
The first-moment budget costs at most \(2Kj_*R/E_*\) for this second collection. Every missed qualifying query has at most \(j_*\) nonexceptional hit rows (one per possible level j<j_*), and each of their weights is \(<r/(2j_*)\) by (15) and the mark rule. Its combined hit mass is therefore strictly less than r, a contradiction. As \(j_*/E_*\) is uniformly bounded over all integers \(j_*\ge1\), the net costs \(O_K(R)\).

This proves the stronger theorem for arbitrary moving ten-spaces, arbitrary weighting/deletion of the finite row labels, and arbitrary selected canonical query subfamily with its own normalized margin. It still does not extend to new noncanonical ball representatives realizing the same subsets with potentially different margins, a different geometric encoding, or other additional true ball traces. In particular it rejects the idea of fixing the current high-log lower-table geometry and salvaging the ten-equation first moment merely by optimizing its moving equations or weight allocation. A new mechanism is required for any negative endpoint example.

## 6. Independent exact replay of the arbitrary-space strengthening

`arbitrary_space_replay.js` constructs the actual canonical points at depths 1–3 and checks the refined horizontal/vertical margins, exact expansion for multiple affine coefficient banks, pair comparability, adaptive retained deepest levels, and weighted query subset marking. Its separate exact exponent experiment examines all 15 pair windows over 201 depths and exact endpoint/adjacent coefficient log ratios. It checked 34,442 windows (6,922,842 exponent comparisons, observed maximum 2), 48 literal refined vertical/margin hits, 612 exact affine expansions, 3,109 pair magnitude comparisons and 547 strict dominance cases. Across 262 weighted first-moment stocks (including deleted rows, selected query subfamilies, and missed padding), 1,988 actual nonexceptional lower-charge comparisons, 769 charge marking bounds and 2,955 heavy query hits were verified. The replay rounds absolute affine residual proxies upward to dyadic charges, checks that rounding, retains the exact lower comparisons, and uses the upward proxy budget for the marking cost; this avoids huge unrelated rational denominator products. The rigorous theorem itself is on the actual normalized residual and does not require that rounding. All output counts are in `arbitrary_space_results.json`. The original fixed-Z full-sign replay remains separate in `replay.js` / `results.json`.

The current replay was rerun after correcting the optimized rational GCD branch and adding exact divisor assertions on every arithmetic reduction. All reported counts above were identical in the corrected run.
