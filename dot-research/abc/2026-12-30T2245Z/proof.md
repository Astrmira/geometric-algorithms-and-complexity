# Thin physical slabs: dyadic query shear and a double-log precision bound; two easy parabolic-cylinder query regimes

This strengthens the previous query-side shear observation. It gives a precision-dependent sublinear-in-error upper bound for a completely general physical slab, using finite projections whose number per query-norm band is independent of how small that norm is. It also identifies two additional parts of the genuine ten-equation parabolic model where the recent cubic-height lemma proves logarithmic-in-error payment. It does not assert a scale-independent ten-equation bare-first-mean theorem.

## 1. General width-\(\delta\) slab, with no rank assumptions

Let actual labels be in coordinates \(X=(u,z)\in\mathbb R^3\times\mathbb R\), \(|z|\le\delta\). Let \(D\) bound the diameter of their horizontal projection. Original queries are affine scores
\[
                      S(X)=a\cdot u+c z+b,\qquad \|(a,c)\|=1
\]
with score margin at least \(\gamma>0\) in absolute value at every original label. Hits mean positive scores, after replacing a negative-hit convention by its simultaneous sign reversal. Put \(E=\max(1,\delta/\gamma)\). The cases \(\delta=0\) or \(D=0\) have ordinary linear nets by projection, so suppose both are positive.

**Theorem.** For every original absolute threshold \(k\), \(R=n/k\), these tests have a strong net of size
\[
 O\left(R\min\left\{E,\ln(2+R),
            \ln\!\bigl(2+E[1+\ln(2+D/\delta)]\bigr)\right\}\right). \tag{1}
\]
The diameter \(D\) can be any upper bound, for example a constant on the original unit sphere. The new third upper bound is at most a constant multiple of
\[
               R\bigl[1+\ln E+\ln(1+\ln(2+D/\delta))\bigr].
\]
The first two alternatives are respectively the original scalar data-bin/slab and general VC net bounds.

### 1.1 Low projected-normal variation

Translate \(u\) to put one original projected label at the origin. For \(\|a\|D\le C\delta\), the three rescaled coefficients \(Da\) and centered affine constant \(b\) of any nontrivial trace are \(O_C(\delta)\), while \(|c|\le1\). Indeed every \(u/D\) has norm at most one; the variable contributions to \(S\) are bounded by \((C+1)\delta\), so a nontrivial trace requires the corresponding bound on \(|b|\). Round \(Da,b\) to sufficiently small fixed multiples of \(\gamma\), and round \(c\) to a sufficiently small fixed multiple of \(1/E\). The original normalized margin implies every original sign is preserved. These queries therefore produce their original traces among a family of \(O_C((1+E)^5)\) explicit rounded score functions on the given labels. Trivial full/empty traces cost at most one hit. The finite-query net bound (or the shallow-pair bound on a fixed finite set of queries) gives \(O(R\ln(2+E))\).

In particular if \(D\lesssim\delta\), this already handles every query.

### 1.2 Every other dyadic query-normal band uses only polynomially many shears

For an original query in the band
\[
                          \beta<\|a\|\le2\beta,
\]
where \(\beta>0\), use the exact shear \(u'=u+v z\), with
\[
                 v=ca/\|a\|^2,\qquad \|v\|<1/\beta .
\]
The three-dimensional affine score \(a\cdot u'+b\) equals the original score. Round each of the three components of \(v\) to a grid of step \(\gamma/(C_1\delta\beta)\) if \(\delta\ge\gamma\), or \(1/(C_1\beta)\) when \(\delta<\gamma\), using a large fixed \(C_1\). Because \(\|a\|\le 2\beta\), \(|z|\le\delta\), the true score error is at most \(\gamma/4\). The enclosing cube of side \(O(1/\beta)\) contains just \(O(E^3)\) grid points, **independent of \(\beta\)**. The cancellation of \(1/\beta\) in the range and mesh is important: using a fixed mesh would instead cost a factor growing with the tilt.

Since \(\|a\|\le1\), the remaining tests \(\|a\|D>\delta\) need \(O(1+\ln(2+D/\delta))\) dyadic bands. Across all bands the number of fixed possible three-dimensional projections is
\[
                          P=O(E^3[1+\ln(2+D/\delta)]) .
\]
On each restriction of the actual label stock, every one of these projections supports ordinary affine halfspace traces in \(\mathbb R^3\), with \(O_L(n)\) depth-\(L\) shallow pair counts. Sum these counts over the projections before applying main 11-paired.tex's counting-pairs lemma; every original trace in the respective bands is represented exactly by at least one projection, and the original label identities are retained. The result costs \(O(R\ln(2+P))\), establishing the third term of (1). The low-variation queries of §1.1 can be handled separately at the same threshold and smaller cost, or included in the pair count. No data-plane bin payments have been multiplied by the number of normal bands.

### 1.3 Consequence for the first-mean problem and the remaining precision

For a pointwise residual layer \(\delta=E\gamma\), if
\[
                       \ln(1+\ln(2+D/\delta)) = O(E^\theta)
                                   \quad\hbox{for fixed }\theta<1,
\]
then the new bound is \(O_\theta(R E^{\theta'})\) for some fixed \(\theta'<1\) (take \(\theta'\) larger than \(\max(0,\theta)\) to absorb \(\ln E\)). Such a uniform bound on all dyadic layers would suffice for the bare first mean by the same Cauchy threshold allocation as in the seven-equation proof.

This does not hold for arbitrary precision with no relation between \(E\) and \(\gamma\). In the genuinely remaining regime, when \(D\) is of constant order, \(\delta\) can be smaller than \(\exp(-\exp(E^\theta))\) for a fixed \(\theta\) close to one. Thus the loss in (1) is tied to a double-logarithmic precision quantity, not to ordinary moderately small geometric scales. This is an unconditional upper bound and a precise reduction of the open difficulty, not a claim that such very precise regimes actually require superlinear nets.

## 2. Two additional easy-query regimes on the genuine parabolic model

On the actual near-tangent ten-equation model of the preceding surface-obstruction note, take \(t\asymp s\), \(s^2\gtrsim\delta\), \(s^3=O(\delta)\), \(|y|\lesssim\delta/s\), \(|z|\lesssim\delta\). The true spherical score numerator is
\[
      S = a+bt+ct^2+v y+c q+wz,\qquad q=y^2+z^2=O(\delta),
\]
with bounded numerator coefficients and true signed numerator margin comparable to \(\gamma\). Keep that margin constant when doing the following scalar refinements. Again \(E=\max(1,\delta/\gamma)\).

### 2.1 Small free-transverse coefficient

Fix any \(A\ge0\). If \(|v|\le s E^A\), introduce the actual scalar ordinate \(Y_*=s y\), of size \(O(\delta)\). Then \(v y=(v/s)Y_*\) has coefficient bound \(E^A\). The other two thin ordinates \(q,z\) have bounded coefficients. Bin \(Y_*\) at width \(c_2\gamma/E^A\), and \(q,z\) at width \(c_2\gamma\). The original label sign score is preserved. The number of vector bins is polynomial in \(E\), with exponent depending on \(A\). Within each bin the score is one common quadratic function of \(t\) plus a bin-dependent scalar offset. The newly proved cubic-height shallow-pair theorem therefore gives
\[
                            O_A(R\ln(2+E)).
\]
This handles the free-transverse-small queries even when their coefficients are much smaller than fixed real constants and the key spans a highly collapsing geometry.

### 2.2 Any non-negligible retained coefficient

If one of \(b,c,v\) has absolute value at least \(\beta\), use the corresponding coordinate of the three-dimensional base feature vector \((t,t^2,y)\) to absorb both thin ordinates \(q,z\) by shearing that coordinate. For example, for \(v\ne0\) replace it by
\[
                        y'=y+(c/v)q+(w/v)z .
\]
The numerator \(a+bt+ct^2+v y'\) is exactly the original one. Since the two shear coefficients have magnitude \(O(1/\beta)\) and numerator coefficients are bounded, rounding them on a grid of step \(c_2/E\) preserves signs and gives \(O((1+E/\beta)^2)\) fixed three-dimensional projections. The shallow-pair proof gives \(O(R\ln(2+E/\beta))\). In particular \(\beta=E^{-A}\) costs only \(O_A(R\ln(2+E))\). The band-wise refinement of §1.2 is also available here by using grid step \(c_2/(E\beta)\) in each magnitude band of the chosen coefficient, giving just \(O(E^2)\) projections per band.

Combining these two results, the difficult queries in the essential model have to satisfy, for whichever fixed powers are used above, both \(|v|/s\) large compared to powers of \(E\) and all three retained coefficients \(b,c,v\) very small compared to inverse powers of \(E\). Thus they involve arbitrarily extreme relative scales in both data and normalized query. This expresses the genuine remaining parabolic-cylinder thin-height problem without assuming a curve extraction that the recent actual-surface obstruction rules out.

## 3. Independent actual controls

The replay uses a 25-label true rational sphere stock in a \(\delta\)-slab. Seven projected-normal magnitudes down to \(2^{-180}\) are treated at the same error factor \(E=64\), with the mesh adapted to the individual band. All 21 lattice-index checks stay bounded by a fixed multiple of \(E\), independent of the magnitude: the largest actual tested index is 3,120. All 175 exact score approximations and 525 true separated sign comparisons succeed.

Further independent actual parabolic sphere stocks exercise 54 thin-coordinate query witnesses in the small-free-transverse regime. They verify 2,700 exact scaled-value bounds for the actual thin ordinates and 1,350 original-margin sign-preservation checks when replacing them by vector bins. The controls test real sphere coordinates rather than a synthetic sign matrix. They are finite illustrative checks; the uniform projection/counting proofs above establish the asymptotic claims.

Dependencies: main 11-paired.tex actual three-dimensional paired-projection/counting lemma; recent c2_ten_cubic_height_pair_count and c2_ten_parabolic_surface_extraction_obstruction. No universal ten-equation first-moment assertion is made.
