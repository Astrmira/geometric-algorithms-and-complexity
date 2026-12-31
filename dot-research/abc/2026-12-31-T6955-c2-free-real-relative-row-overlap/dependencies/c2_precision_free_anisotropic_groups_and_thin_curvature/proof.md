# C2: precision-free common-axis anisotropic projection banks, and direct curvature-scale comparison in very thin strips

## 1. A full near-linear incidence bound for arbitrary independent box scales

Fix a target ε>0 and a point-pair codegree cap λ≥1. There are constants \(\xi,\zeta>0\), an integer \(m_0\) and \(\delta>0\) with the following property. Fix one finite palette of invertible real affine coordinate systems on actual real three-space, independent of N and the chosen rows; the constants may depend on its cardinality. The stock P has N distinct labelled points. Each indexed row is an actual open-ball trace, and every distinct stock-label pair is hit in at most λ rows. Suppose each row i admits:

* a coordinate system from the palette, an arbitrary axis-parallel box \(Q_i\) in its coordinates, with positive x and y widths \(d_x,d_y\) (the z width may be zero);
* a set \(S_i\) of at least \(m_0\) distinct marked actual hits in that box;
* in its own normalized projection \(X_i=((x-x_i^-)/d_x,(y-y_i^-)/d_y)\), every line's closed δ-neighborhood contains at most \(\xi|S_i|\) marks;
* for every other actual trace \(B_j\), \(|S_i\cap B_j|\le\zeta|S_i|\), regardless of whether these hits were marked in row j.

No lower or upper bound on the independent box widths, their aspect ratios, the physical radii, heights, coordinate precision, or stock diameter is imposed. Then
\[
                              M\le C_{\varepsilon,\lambda}N^{1+\varepsilon}. \tag{1}
\]
The assertion holds more generally for rows with pairwise strictly affinely separable exclusive parts and polynomially many distinct traces (fixed degree). For actual balls the latter conditions are automatic. This is a **complete precision-free count for the specified normalized-projection subclass**, not a claim about all 3D sphere rows. The palette can, for example, contain a finite set of common shears, so arbitrarily thin rectangles of any one of those orientations are admitted.

### 1.1 Remove all absolute spatial/axis-width codes

For each palette system use the high-arity rank-box library of the preceding packet, with any exponent \(\theta>0\) to be chosen. Let \(D_\theta\) be its constant maximum number of canonical stocks in an exact box decomposition. Every stock point is in at most \(C_\theta N^\theta\) final canonical stocks (the same path multiplicity proof as the total mass bound). Given row i, choose a canonical stock T⊂P∩Q_i containing at least \(|S_i|/D_\theta\) of its marked labels and retain those. The group T, including its palette system, is a stock library identity, not an absolute geometric scale. Write \(S'_i=S_i\cap T\).

If \(\xi D_\theta<1\), T's actual stock x-width and y-width are each positive. Indeed otherwise the retained marks project on a horizontal or vertical line in the original row coordinates; more generally their old normalized coordinate span in either axis must exceed δ unless \(|S'_i|\le\xi|S_i|\). Both T's widths are no larger than the corresponding row-specific Q_i widths. For the group T, fix its own affine projection X into [0,1]² by using its actual x-minimum/x-maximum and y-minimum/y-maximum. The diagonal affine map from this projection into the original \(X_i\) has operator norm at most 1. An invertible affine map sends lines to lines, and a point at distance ≤δ from a line is sent to within δ of its image because the linear operator has norm ≤1. It follows that in the common projection X the retained mark fraction in any line's δ-neighborhood is at most \(\xi D_\theta\). Its actual overlap fraction with any other row is at most \(\zeta D_\theta\). This argument works for independent, arbitrarily unequal axis widths: there is no uniform condition-number hypothesis.

Choose \(\xi,\zeta\) small enough that these last fractions are ≤η/10, where η will be the small error parameter of the precision-free height entropy theorem. Then choose the fixed geometric dispersion width δ sufficiently small, for example δ<ξ²; no impossible requirement of a large strip width and smaller mass cap is intended. This completes the spatial and width grouping. In particular, the original local cube (if there was one) need not be encoded. The group T itself fixes the affine projection and its complementary coordinate.

### 1.2 Constant-size uniform marked samples and fine projection center codes

For each retained row choose K distinct **color indices**, with replacement from its retained real stock labels, so that at most ηK of the sampled colors lie in any other actual row trace, or any line strip of closed width δ/2 in the common projection. K depends only on η and not on point count. This is the usual elementary constant-error VC sampling fact used in main note 103. For completeness both classes have polynomial trace counts on any s-point sample: a ball trace is a halfspace trace under its fixed quadratic lift, and a strip is an intersection of two halfspaces in the projection plane. Uniform samples from \(S'_i\) have original probabilities ≤η/10 for these ranges. A second independent K-sample, exchange/split of the combined 2K indices, and binomial/hypergeometric upper tail bound give a failure probability \(K^{O(1)}e^{-c_\eta K}\) for sufficiently large K, by the polynomial trace count on the combined sample. More explicitly, if a first sample has a range with >ηK hits, then an independently drawn second sample has at most ηK/2 in that chosen range with probability at least 4/5 by Markov's inequality. Condition on the combined sample and choose a uniformly random balanced division; for a range with counts differing by ≥ηK/2, the corresponding hypergeometric deviation is at least ηK/4 from its mean, with tail ≤2 exp(−c η²K). Union over all its polynomially many trace patterns and the two orientations of the sample split. This proves existence. Repeated sampled labels in different colors are permitted; the entropy theorem explicitly allows them. Take the original m₀ sufficiently large to make the preceding canonical retention nonempty (in fact one may sample with replacement even from a small nonempty retained set if its dispersion and overlap assumptions hold).

Set \(F\) to a power of two greater than \(100\eta^{-1}\ln(2+M)\) and large enough that \(F^{-12}+F^{-B}<\delta/2\), with B the height theorem's fixed exponent depending on λ,η. For each color round its actual common projected position X into a grid of step \(F^{-B-2}\), obtaining \(q_g\in[-2,2]^2\). Round arbitrarily at ties. Projection errors are ≤ \(F^{-B}\). Any line with a q_g in its \(F^{-12}\)-neighborhood has the corresponding actual projected mark in its δ/2-neighborhood. The required common-center line dispersion follows. Group rows with the same canonical stock T and the same entire K-color center code \((q_1,\ldots,q_K)\); these groups are fixed before final retained-color sampling.

The only extra group code for one T has \(F^{O_{\lambda,\eta}(1)}\) possibilities. In particular the line-dispersion scale δ is a fixed geometric constant, while the height-cut parameter F grows polylogarithmically; the two do not have to be the same F as in main note 103. Distinct original ball traces cannot be identical because of the overlap assumption with fraction ζ<1. There are at most \(O(N^5)\) such traces by the quadratic lift and the elementary affine hyperplane arrangement region count (perturb a threshold to make all finite stock signs strict). Thus \(\log F=O_{\lambda,\eta,\delta}(\log\log(3+N))\).

### 1.3 Apply the precision-free height theorem, including its retained-color sampling

Within each group J all coordinates, q-centers, and K are shared. Their actual overlap fractions of marked color indices are ≤η; point-pair codegree remains ≤λ; ball exclusive parts are strictly affine separable in the common coordinates because the quadratic powers cancel, and affine invertible changes preserve that. The preceding precision-free robust-projection codegree-height theorem applies without any coordinate bit assumption. It supplies per-row retained color sets of size at least K/16 and
\[
 H(I\mid P_{\rm mark},G,J=j)
       \le a(\eta)\log_2 M_j+O_{\lambda,\eta}(1).
\]
Here rows are uniform within that group. Choose the original row I uniformly over all rows and then color uniformly from that row's retained set, exactly as the theorem. Since each row has ≥K/16 allowed colors, \(H(I\mid G)\ge\log_2 M-4\). P_mark is an actual stock label. For every fixed P_mark, its possible canonical T's number ≤palette size times \(C_\theta N^\theta\), and each T has the already counted polylogarithmic number of q-codes. Pruning colors in the height theorem does not increase this bound. Hence
\[
 H(J\mid P_{\rm mark})\le\theta\log_2 N+
                             O_{\lambda,\eta,\delta,\theta}(\log\log(3+N)).
\]
The chain rule now yields
\[
\begin{aligned}
 \log_2 M-4
 &\le H(I\mid G)\\
 &\le \log_2 N+H(J\mid P_{\rm mark})+H(I\mid P_{\rm mark},G,J)\\
 &\le (1+\theta)\log_2 N + a(\eta)\log_2 M+
                           O_{\lambda,\eta,\delta,\theta}(\log\log(3+N)).
\end{aligned}
\]
Choose θ>0, η>0 small enough (\(a(\eta)\to0\)) that \((1+\theta)/(1-a(\eta))<1+\varepsilon\), and absorb the subpower logarithmic factor into the strict exponent slack. This proves (1). Every choice of constants precedes N and the real coordinates.

The theorem counts the full stated subclass, including arbitrary relative width changes within fixed coordinate orientations. Its dispersal premise can be applied after choosing any qualifying local marked set, not just all row hits. It does not prove that every large row has such a set: arbitrary spatial combs, variable near-collinear directions whose required precision grows with width, and the lack of a fixed finite shear palette in 103 remain real limitations.

## 2. Direct comparison of curvature scales in the very-thin strip branch

Here is a separate removal of the absolute curvature bin from an already normalized cube, for the very-thin second branch of main note 103. Unlike §1, it does not assume line-dispersion of raw xy projections. It permits approximately collinear rather than exactly collinear marks.

Use one common affine translation and positive uniform scale into an actual Euclidean cube of coordinates bounded by 1. In one fixed orthogonal axis frame, let all considered ball centers satisfy \(c_{i,z}\ge 3\), \(|c_{i,x}|,|c_{i,y}|\le c_{i,z}\). Write \(\lambda_i=1/(2c_{i,z})\). Fix a real stock label p which is an actual hit in each row of a bank. Suppose for every row i considered at p:

* the raw actual power \(g_i(p)=R_i^2-\|p-c_i\|^2\) satisfies \(0<g_i(p)\le\tau\rho^2\);
* row marks (including p) lie in \(|y-m_i x-b_i|\le w_i\), and \(w_i\le\tau\lambda_i\rho^2/16\);
* for every other row j of this bank, after deleting all marks of i that are also actual hits of j (except p), there is a mark on each x-side of p at horizontal distance at least ρ, neither in B_j. This follows, for example, from a strict x-middle-point property and a small actual overlap bound.

Here \(0<\tau<1/4,\rho>0\). For row i put
\[
 \widehat\lambda_i(p)=\frac1{2(c_{i,z}-z(p))},\qquad
 S_i(p)=\frac{(c_{i,x}-x(p),c_{i,y}-y(p))}{c_{i,z}-z(p)} .
\]
Then \(\lambda_i/2\le\widehat\lambda_i(p)\le2\lambda_i\), and the individual components of S_i have absolute value ≤2.

Take a left/right pair in i exclusive of j and weight them to match x(p) exactly. Let u be their weighted horizontal displacement from p, h their weighted z displacement, V their weighted full squared distance from p. Thus \(u=(0,u_y)\), \(|u_y|\le2 w_i\), and \(V\ge\rho^2\), since the x-coordinate squared variance alone is the product of the two opposite x-distances. The true weighted sphere powers are
\[
 g_i(p)+2(c_{i,z}-z(p))(h+S_i(p)\cdot u)-V,
\]
and the analogous expression for j. The first is strictly positive; the second is nonpositive. Divide each by its positive vertical center coefficient. It follows that
\[
 \widehat\lambda_i(p)(V-g_i(p))
    -\widehat\lambda_j(p)(V-g_j(p))
       <(S_i(p)-S_j(p))\cdot u\le8w_i
       \le\tau\widehat\lambda_i(p)V .
\]
We used the lower bound \(\widehat\lambda_i(p)\ge\lambda_i/2\) and V≥ρ² for the last step. Since \(g_j(p)>0\) and \(g_i(p)\le\tau V\), rearrangement gives
\[
                   \widehat\lambda_j(p)>(1-2\tau)\widehat\lambda_i(p).
\]
Reverse i,j to obtain the opposite comparison. Thus all eligible rows through the same actual p in this fixed cube and axis group have their \(\widehat\lambda_i(p)\) within factor \(1/(1-2\tau)\), and their original \(\lambda_i\)'s within absolute factor \(4/(1-2\tau)\). In particular their dyadic curvature-bin identities have at most a constant number of possibilities given p, independently of radius spread or input precision.

For the notation of 103, in the very-thin branch \(w\le\lambda_0 F_{\rm geom}^{-12}\) with \(\lambda_0\le\lambda_i\), use \(\rho=F_{\rm geom}^{-2}\) and a fixed small τ. Its actual raw normalized power is \(g_i(u)=f_i(u)/\lambda_i<F_{\rm geom}^{-30}\). For sufficiently large fixed \(F_{\rm geom}\) both prerequisites hold. The comparison does not require comparable λ beforehand. It does **not** remove the slope-span \(L_p\) or variable width/aspect grouping in the other thin branch; if w is too large relative to curvature, the comparison need not hold, as the control shows.

## 3. Independent exact controls and dependencies

This theorem combines the independently frozen rank-box affine-witness and precision-free codegree-height entropy packets. The present replay checks their new geometric interfaces, rather than attempting to establish the entropy theorem by experiments.

* Four actual balls on 1,040 distinct real integer-coordinate stock labels contain marked ellipse rings (256 rationally parameterized ring labels per row) in independently scaled axis-parallel boxes. All four box-corner guards per row are genuinely outside its respective ball. Box aspect ratios range from \(2^{256}\) through \(2^{8192}\). All 4,160 true ball signs and 12 cross-row marked overlap comparisons are checked. Exact rank-box decomposition and largest-group selection retain 623 marks across the four rows. The 1,246 rational normalization comparisons check exactly that the canonical projection maps into the original normalized projection by a coordinate-wise contraction and translation. A rational circle determinant bound verifies the original normalized strip dispersion (no three centers in a sufficiently thin line strip); the contraction transfers it to the group. Another 1,246 exact grid-rounding comparisons check arbitrarily fine center codes, with a deliberately manageable fixed replay exponent rather than the theorem's pessimistic full entropy exponent. The earlier packet independently checks the full canonical-library mass and the height entropy mechanism.
* A separate genuine three-ball bank shares one actual shallow label p. Each row supplies left/right actual marks in its own very thin horizontal strip, with genuine nonzero transverse barycenter displacement. All 21 real ball signs, three raw-power/width prerequisites, six paired curvature inequalities and 12 exact weighted-power identities hold. These are rational normalized ordinary Euclidean ball scores, not a different lifted family.
* A real two-ball countercontrol has both raw shared-label powers arbitrarily small and both x-brackets actual, but their strip widths fail the relative-width premise. All ten genuine signs are checked. Their original curvature ratio is exactly \(2^{1014}\), so the premise cannot simply be dropped. Here the center-y slopes are opposite, and the horizontal barycenter displacement accounts for the curvature difference. This is deliberately a failure of the omitted-width comparison, not a counterexample to the theorem or to 103.

The common-axis theorem is new via the combination of the two previous mechanisms; the direct thin-curvature comparison in §2 is independent of the entropy and rank-tree arguments.
