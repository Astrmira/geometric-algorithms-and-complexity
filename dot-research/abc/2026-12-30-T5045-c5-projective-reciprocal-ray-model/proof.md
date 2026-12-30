# Projective equivalence and a linear reciprocal-radius model for fixed rays

This is a structural refinement and scope clarification of the centered and shifted ellipsoid conversion lemmas. The shifted quadratic strictly improves the convex **fixed-score-witness** feasibility problem. However, when the affine score witnesses may change, a shifted ellipsoid containing the ray origin produces no new affine-cap trace families beyond centered ellipsoids on the same rays.

## Exact equivalence

Translate the fixed ray origin to zero. Write a shifted positive-definite ellipsoid containing this origin as
\[
 f(y)=y^TAy+b\cdot y-1=0,\qquad A\succ0.
\]
Set \(B=A+\frac14bb^T\succ0\). At its boundary, since \(y^TAy>0\), one has \(b\cdot y<1\) and in particular \(D(y)=1-\tfrac12 b\cdot y>0\). The equality
\[
 y^TBy=(1-\tfrac12 b\cdot y)^2
\]
shows that the projective transformation \(z=y/D(y)\) sends it to the centered ellipsoid \(z^TBz=1\). It preserves each positive ray. It is invertible there, with \(y=z/(1+\tfrac12 b\cdot z)\); the denominator is positive throughout the image. Indeed for every centered ellipsoid point \(z\), positive definiteness of \(A=B-bb^T/4\) implies \(|b\cdot z|<2\), so the inverse is defined and gives a point on the shifted ellipsoid.

For an arbitrary affine score \(\ell(y)=a\cdot y+\beta\), its sign after this transformation is exactly the sign of the affine numerator
\[
 (a+\tfrac12\beta b)\cdot z+\beta,
\]
since the inverse's denominator is strictly positive. All affine cap traces of a finite point set thus agree as labeled masks on the two ellipsoids. This holds in both directions, and preserves the strict exclusion of any distinguished pole label; after affinely mapping each ellipsoid to a sphere and stereographically projecting from that pole, all ordinary-ball trace catalogues agree too. Consequently, with arbitrary affine witnesses, for fixed rays the entire shifted metric family is already captured by centered positive-definite \(B\) (the reverse inclusion takes \(b=0\)). It does not contradict the earlier example separating fixed-witness feasibility: one must generally change the original affine score coefficients.

## Reciprocal radius and linear cap feasibility

Let the fixed nonzero ray directions be \(v_i\), distinct as positive rays, and write points \(y_i=v_i/s_i\), with reciprocals \(s_i>0\). For any affine score, multiply by the positive \(s_i\). Its sign at label \(i\) becomes the sign of
\[
 a\cdot v_i+\beta s_i.
\]
Thus all affine cap feasibility is controlled by the homogeneous row matrix with rows \((v_i,s_i)\). Every maximal \((d+1)\)-row determinant is **linear in the vector \(s\)**, by expansion of its last column, with coefficients the fixed direction minors. For the centered ellipsoid family, the only added nonlinear restriction is
\[
 s_i^2=v_i^T Bv_i,\qquad B\succ0.
\]
For the shifted family its reciprocals are instead \(s_i=b\cdot v_i/2+\sqrt{v_i^TBv_i}\). Adding the linear column \(b\cdot v_i/2\) to the reciprocal column does not affect any of the determinant signs, or any cap feasibility. Scaling all centered reciprocals by the same positive number scales only the last column; so the actual fixed-ray cap-shape family has at most \(d(d+1)/2-1\) projective metric degrees of freedom (nine for \(d=4\)), not fourteen.

There is a useful constructive **linear relaxation** of fixed-ray sphere/ball realization. Prescribe any collection of desired cap signs on all labels (including an optional common excluded pole), and for each cap prescribe whether the affine constant term is positive, negative or zero. For a nonzero constant rescale its score positively to make \(\beta=+1\) or \(-1\). For zero use \(\beta=0\). The simultaneous existence of positive radial reciprocals and score vectors \(a_j\) with these constant sign choices and all prescribed strict cap signs is now exactly the strict linear feasibility system
\[
 s_i>0,\qquad \sigma_{ji}(a_j\cdot v_i+\beta_j s_i)>0,
 \qquad \beta_j\in\{-1,0,1\}\text{ fixed}.
\]
This is linear in all unknown \(s_i,a_j\), despite the original variable point positions and scores. A nonzero positive normalization of the entire reciprocal vector can be fixed (e.g. sum equal to the number of labels) by simultaneous scaling of all \(s_i,a_j\). The strict inequalities can be solved with a common positive margin; exact rational input admits a rational feasible witness if real feasible. This is a concrete method for finding actual *affine* cap realizations on prescribed rays; it is not yet a sphere or ball realization.

After finding such an affine cover and its witnesses, one may use the centered or shifted ellipsoid interval criteria from the earlier proofs to seek a common ellipsoid that preserves those particular cap signs. Alternatively solve for \(s_i^2=v_i^TBv_i\) with positive-definite \(B\) while allowing the score coefficients to be readjusted. If such a metric exists, sphere realization with all desired cap signs follows, and an excluded pole gives actual ordinary balls. Without that extra condition, the affine relaxation alone makes no statement about physical ball feasibility. This is an exact constructive mechanism and a smaller real parameter space for the free sixteen-point search, not a proof that a desired covering can be achieved.

## Exact six-label control

The prior shifted-ellipsoid example has \(A=\mathrm{diag}(1/2,1,1,1)\), \(b=(1/2,0,0,0)\). Its centered equivalent is \(B=\mathrm{diag}(9/16,1,1,1)\). The two opposite ray labels after the projective transformation have exactly equal absolute radii \(4/3\): they lie outside the mutually disjoint retention intervals of the *old* witnesses, explaining the earlier centered infeasibility with fixed scores. But the new witnesses with coefficients \(a+\beta b/2\) preserve all four exact cap sign vectors, including their common excluded pole. The standard-library rational verifier rechecks all 24 signs after the projective map, the inverse map, the centered ellipsoid equations, the 24 reciprocal score identities, and positive denominators. The cap triples and their actual ordinary-ball interpretation are unchanged.

Run \(\texttt{python3 verify.py}\). The scope is fixed rays with variable metrics and scores; the unrestricted H16 problem is still open.
