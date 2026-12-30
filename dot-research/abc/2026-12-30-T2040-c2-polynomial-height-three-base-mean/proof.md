# Bounded-degree polynomial height over arbitrary three-dimensional base labels: a bare-mean linear theorem

This is a simple independent positive subclass of the remaining parabolic-cylinder score problem. It permits an arbitrary 3D base stock, not just data lying on a fixed curve; one or several polynomial height factors may depend on arbitrary affine keys of the base. Height coefficients, changes of the affine key coordinates, and their spacings need not be bounded. The essential restriction is bounded polynomial degree and a mean budget for the absolute factor heights.

## 1. Statement

Let \(x_i\in\mathbb R^3\) be arbitrary labeled base points. Fix a finite number \(h\) of real affine scalar key functions \(\ell_j:\mathbb R^3\to\mathbb R\), and arbitrary real univariate polynomials \(P_j\) of degrees at most \(D\). All coefficients and functions may move with the input. Put
\[
H_i=\sum_{j=1}^h P_j(\ell_j(x_i)),\qquad
B_i=\sum_{j=1}^h |P_j(\ell_j(x_i))|.
\]
Consider scores \(a\cdot x_i+bH_i-k\) with \(|b|\le1\), arbitrary affine base coefficients, and strict absolute margin at least \(\gamma>0\) on every label. At threshold \(r=N/R\), for any fixed \(p>0\), we prove
\[
\tau\le C_{h,D,p}R\ln\left(2+\frac{(\mathbb E B_i^p)^{1/p}}{\gamma}\right).
\tag{1}
\]
Thus a bare first-moment budget \(O(\gamma)\) suffices for linear cost, uniformly over coefficients, affine key directions, all coordinate scales and their spacings. For a single polynomial height, \(B_i=|H_i|\), with no extra envelope assumption; for several, the sum of absolute factor heights is the stated sufficient budget, not the potentially cancelling mean of their sum.

There is also a finite-branch version in which the data are partitioned into a fixed number of groups, each having its own degree-\(D\), \(h\)-factor height representation, with fixed group count. Conditional moment allocation gives the same result with a constant depending on that count. A uniformly bounded model perturbation \(|H_i-H_i^{\rm model}|\le\gamma/8\) is permitted by first replacing the height with its model; original signs remain exact with reduced margin \(7\gamma/8\). A mere mean bound on an *arbitrary* perturbation is not asserted here.

## 2. Uniform one-variable localization of each height factor

Work on a pointwise layer \(B_i\le\rho\). For each fixed polynomial \(P_j\) the set
\[
\{t\in\mathbb R: |P_j(t)|\le\rho\}
\]
is a union of boundedly many closed intervals, singleton points, and possibly unbounded components, with a count bounded solely by the degree. This follows by taking the zeros of \(P_j-\rho\) and \(P_j+\rho\); a constant polynomial is handled separately. A zero-width component or constant affine key causes no problem. Intersections at endpoints can be assigned consistently to one of the closed components, without duplicating labels.

Partition the layer by the tuple of component choices of its \(h\) actual keys. There are \(O_D(1)^h\) groups. On a nonempty group, for each key restrict the corresponding component to the closed span \([a_j,c_j]\) of actual key values in that group. If this span has nonzero length, \(|P_j|\le\rho\) on **its whole real interval**, not just at the sample points. Rescale the actual key affinely to
\[
z_j(x)=(\ell_j(x)-a_j)/(c_j-a_j)\in[0,1].
\]
For zero-length spans use \(z_j=0\), keeping the constant polynomial value in the height. Markov's polynomial inequality gives
\[
\left|\frac{d}{dz}P_j(a_j+(c_j-a_j)z)\right|
\le 2D^2\rho,\qquad 0\le z\le1.
\]
One can alternatively derive a larger degree-only constant by interpolation at the \(D+1\) equally spaced points of \([0,1]\) and differentiating the Lagrange basis. This is uniform no matter how far the original key endpoints are apart, or how ill-conditioned the original polynomial coefficients appear.

The common height \(H\) of this group, as a function on the full normalized key box \([0,1]^h\), is therefore \(O_{h,D}(\rho)\)-Lipschitz. Actual key coordinates may be non-injective or affinely dependent, and other base coordinates may be entirely free. These do not affect the Lipschitz assertion on the fixed box, nor the fact that affine functions of the normalized keys are affine functions of the actual 3D base.

## 3. Actual pairwise affine height interpolation and mean aggregation

Partition each normalized key box into an aligned grid of \(g=O_{h,D}((2+\rho/\gamma)^h)\) boxes with diameter sufficiently small, \(c_{h,D}\min(1,\gamma/\rho)\). For any pair of occupied boxes, choose their two actual representative normalized key vectors. The affine secant function in the normalized key space matching the two corresponding height values, taking gradient parallel to their difference, has gradient norm at most the height's box Lipschitz constant. If the representatives coincide, their deterministic heights coincide and use a constant. On either occupied box this affine replacement of the actual height incurs error at most \(\gamma/4\). Because \(|b|\le1\), **all actual separated score signs on both boxes** are preserved with margin at least \(3\gamma/4\). The new affine function of normalized keys is an affine function of the actual 3D base coordinates. Thus on the union of those two boxes the actual shallow co-hit pair count is the three-dimensional halfspace shallow-pair bound, \(O_L\) times their number of labels. 

On every restriction of the pointwise layer repeat the construction (component membership and span may be restricted anew). Summing the populations over all box pairs gives \(O_L(mg)\) shallow pairs over a group of \(m\) labels. For the bounded number of component-choice groups, take their nets separately at equal absolute threshold shares. The main monograph **paper/geometric-transversals/chapters/11-paired.tex**, Theorem thm:paired-projections, proof “Counting pairs,” gives pointwise net size
\[
 O_{h,D}\!\left(\frac{m}{k}\ln(2+\rho/\gamma)\right)
\tag{2}
\]
on the whole layer at absolute threshold \(k\). Zero-height or zero-width groups are included in this estimate. No combinatorial complexity bound on the arbitrary remaining base coordinates is required other than the ordinary 3D halfspace theorem and its shallow-pair estimate.

For the moment budget use \(\rho_0=\max(\gamma,(\mathbb E B^p)^{1/p})\), successive \(\rho_j=2^j\rho_0\), and Markov layer fractions at most \(2^{-p(j-1)}\) for \(j\ge1\). Allocate absolute threshold shares \((1-2^{-p/2})2^{-pj/2}r\). Applying (2) gives
\[
 O_{h,D,p}\!\left(R\sum_{j\ge0}2^{-pj/2}\ln(2+2^j\rho_0/\gamma)\right)
 =O_{h,D,p}(R\ln(2+\rho_0/\gamma)).
\]
The actual labels selected on these layers form a net of the original stock. This proves (1), including the endpoint \(p=1\). For the fixed number of representation branches use the same conditional moment logarithm estimate with fixed absolute threshold shares. 

## 4. Natural parabolic-cylinder application and distinction from the open core

The abstract score \(A t+B q+C(t^2+H_2)+D_0 H_1-k\) studied in **c2_moving_rank1_exact_parabolic_normal_form** has arbitrary three-dimensional base \(x=(t,q,t^2+H_2)\), with true independent height \(H_1\). Whenever that actual height is a fixed-degree polynomial of an arbitrary affine scalar key of this base, or a fixed sum of such factors under the corresponding absolute-factor mean budget, the theorem gives linear first-mean cost even if the other base keys are completely irregular. This is a support restriction on the actual noise ordinate, not a claim that the general moving rank-one equations force it. In particular the fixed-rank1 scalar transfer showed arbitrary height banks are possible, and the present theorem has not solved them.

There is an immediate controlled rational extension: if a height factor is \(P(t)/Q(t)\) of bounded degrees, split its domain into finitely many sublevel components on which \(Q\) has no zero and assume within each actual component span a fixed condition bound
\(\max|Q|/\min|Q|\le A\).
Apply the polynomial derivative inequality separately to numerator and denominator on that normalized interval; \(|P|\le\rho\max|Q|\), so the rational derivative is \(O_D(\rho A^2)\). The same proof gives an added \(O(\ln(2+A))\) factor inside the logarithmic bound, uniformly in all original coordinate spacings. No assertion is made for arbitrary pole-condition growth.

## 5. Exact controls

The replay uses arbitrary rational 3D labels with two independent affine keys and a completely unrelated remaining coordinate, highly displaced/scaled true keys, degree-one, quadratic and quartic height factors, and disconnected polynomial sublevel pieces. It independently evaluates the actual height polynomials and their normalized key expressions, chooses representative pairs of occupied boxes, and checks the pointwise height interpolant changes every score by less than its stated physical margin. It includes both very large and tiny affine spreads and arbitrary query base coefficients. This is a proof control of the actual interpolation argument; it is not a numerical claim about the general height family.
