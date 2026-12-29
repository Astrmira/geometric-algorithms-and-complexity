# A4: sharp three-dimensional K3 gap with at most six positive LP support sites

## Exact result
For the actual three-dimensional shared-site strict Euclidean single-source model, there is a genuine rational 18-site stock with
\[
                  K=3,\qquad W=7/4,\qquad K/W=12/7.
\]
Its fractional optimum has exactly six positive candidate weights. Therefore the maximum K3 gap on the class admitting an optimum with **at most six positive support candidates** is exactly **12/7**, attained at a finite stock. The matching upper bound is the geometric common-exterior support theorem A4-3D-anchored-five-support.md: n≤5 gives W≥2, n=6 gives \(W\ge1+3/(6-2)=7/4\). Since W=7/4<2 on the construction, it cannot admit any optimal support smaller than six.

This is a genuine **shared-site** result including all actual target and candidate roles, unlike an abstract affine separation bank. It does not improve the unrestricted 3D K3 lower supremum 9/5 from the older spherical family with growing support, nor claim all K3 optima have support ≤6.

## 1. Affine seed with a common exterior point

Use six literal integer vectors
\[
\begin{array}{r|rrr}
i&x&y&z\\\hline
0&-9&3&-26\\
1&70&43&65\\
2&114&3&-37\\
3&-97&-6&-65\\
4&112&29&-90\\
5&-41&12&104
\end{array}
\]
and weights \(w_2=1/2\), every other core weight \(1/4\). Each test means \(a x+b y+d z>\beta\), with \(\beta=\text{cut2}/2>0\). The following table specifies twelve tests, and their exact missed-core bitmasks (bit i denotes core i):

| test / target id | a,b,d | cut2 | missed-core mask |
|---|---|---:|---:|
|6|(0,−2,−1)|51|35|
|7|(−1,5,0)|57|5|
|8|(1,0,0)|70|41|
|9|(1,0,1)|85|25|
|10|(−2,5,−1)|21|6|
|11|(1,0,−1)|22|42|
|12|(0,−3,−1)|20|50|
|13|(−1,7,1)|1|12|
|14|(−1,2,0)|15|20|
|15|(−1,4,−1)|37|36|
|16|(1,10,−6)|410|35|
|17|(−1,6,−2)|58|36|

All 72 affine tests are exact and strict. Every missed-core mask has weight 3/4, and every pair of core labels occurs in a common missed mask. The affine normal family all excludes 0. Furthermore the plane X=0 in coordinates
\[
                 X=9y-z,\quad Y=x,\quad Z=z
\]
strictly separates the six vectors from 0 (their X values are 53,322,64,11,351,4). This makes the following projective concentration possible.

## 2. Actual rational shared-site realization

Fix integer constants \(t=1000\), \(c=1000\). For each seed point p_i let \((X_i,Y_i,Z_i)\) be its transformed coordinates, and define
\[
 D_i=1+tX_i>0,\quad
 B_i=\left(\frac{tX_i}{D_i},\frac{Y_i}{cD_i},\frac{Z_i}{cD_i}\right),\quad
 u_i=\frac{B_i}{\|B_i\|^2}.
\]
These are the six actual nonzero core sites. The B_i are inverse candidates (not the actual sites). For the test with coefficients \((a,b,d),\beta\), define the actual witness site
\[
 u_{\rm test}
  =\frac1{2\beta}\left(\beta+\frac{b}{9t},\ ca,\ c(d+b/9)\right).
\]
The new stock comprises all six u_i and all twelve u_test, each acting in both roles.

To check the affine-to-actual correspondence, in original coordinates the test reads
\(aY+(b/9)X+(d+b/9)Z>\beta\).
The map to B is projectively invertible on X>0. Multiply by \(1/D_i\), using
\(1/D_i=1-B_i^{(1)}\), \(X_i/D_i=B_i^{(1)}/t\), \(Y_i/D_i=cB_i^{(2)}\), \(Z_i/D_i=cB_i^{(3)}\). The strict test is equivalent to
\[
 B_i\cdot\left(\beta+\frac b{9t},ca,c(d+b/9)\right)>\beta,
\]
hence to \(2B_i\cdot u_{\rm test}>1\). By inversion this is the exact shared-site coverage predicate \(u_i\to u_{\rm test}\). No limiting sign inference is used on the displayed finite values.

The concentration places all B_i near the positive X-axis, and the chosen large factor c separates the witness candidates from the core sufficiently. Other candidate/target relations are checked in the complete exact table below; in particular witness columns are not ignored. All actual sites are distinct and rational.

## 3. Literal physical coverage table and integer certificate

Bitmasks use id 0,...,17, low bit first. Recomputing all 324 exact signed values \(2u_i\cdot u_j-\|u_i\|^2\) from the formulas gives no zero and the following coverage table:

Target rows (indices of candidates covering that target):
\[
 [63,63,63,63,63,63,\ 196700,186,790,806,181497,72021,
 235597,26291,181419,229595,65564,229467].
\]
Candidate columns (indices of actual targets covered):
\[
 [195647,189375,72575,251135,241151,26303,\
 171072,58496,2816,8960,25600,6144,6144,8192,25600,
 185344,235584,185408].
\]
In particular all 36 core-to-core tests succeed, all 72 witness-to-core tests fail. For the original core/witness incidence the lower six bits of each witness row are exactly the complements of the masks in §1.

For every unordered candidate pair including equal labels \(i\le j\), the bitwise OR of its two columns is not \(2^{18}-1\). A literal missing target per pair is supplied by the replay/data; this is 171 exact pair checks, including all 72 mixed core/witness pairs and all witness/witness pairs. Conversely the OR of columns 0,1,2 equals \(2^{18}-1\). Thus full actual integer optimum is precisely three. The triple also follows from the missed-mass property: any missed mask containing heavy label 2 has at most one light label, while masks not containing 2 are hit by 2.

## 4. Exact fractional optimum

The primal assigns the six weights from §1 to actual cores, zero to all witnesses. The six core rows have load 7/4 and every witness row has load exactly one. Thus W≤7/4.

A matching dual puts weight 1/4 on target ids 7,8,9,10,13 and weight 1/2 on target id 12; all other rows have zero weight. The dual column loads in ID order are
\[
[1,1,1,1,1,1,\ 3/4,3/4,1/2,3/4,1/2,1/2,1/2,1/4,1/2,3/4,1/2,3/4].
\]
Thus every physical column is checked, including zero-weight primal witness candidates. The primal and dual costs both equal 7/4, proving exact optimum. The six positive weights constitute an optimal support of size exactly six as desired.

## 5. Evidence

A4-3D-K3-six-support-sharp-replay.js independently builds the rational coordinates directly from the displayed six points, twelve normals and transform constants; computes complete BigInt rational dot-product signs and deduplication, verifies all missed masks (72 underlying affine signs), 324 strict actual comparisons, all 171 noncovering-pair certificates and a literal covering triple. It checks the given primal/dual on all 18 rows/columns, and independently reconstructs the dual by exact rational simplex (8 pivots). The minimum absolute physical score is the positive rational \(12535750000/92400750000015483\). The data JSON records every physical coordinate, row and column mask, every pair's missing target, the exact primal and dual and all loads. This finite construction establishes the attained lower bound; the preceding geometric anchored-five-support theorem establishes the upper bound for the stated support-size regime.
