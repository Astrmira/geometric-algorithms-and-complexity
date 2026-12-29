# C2 physical control: difficult residual histograms on an easy great circle

The Orlicz endpoint analysis above exposed large *numerical* threshold-layer allocation costs even under a bounded first moment. We now show those histogram examples can be realized by ordinary, mutually distinct, rational sites with orthonormal moving quadratic equations on \(S^3\). Despite the numerically bad profiles, the full family of affine spherical tests has a linear strong-net bound simultaneously at every threshold. Thus even realizable histograms cannot by themselves prove a geometric first-moment lower bound.

## Equations in any fixed coefficient inner product

In \(\mathbb R^4\) let
\[
 \Gamma=\{(x_1,0,0,x_4): x_1^2+x_4^2=1\}\subset S^3.
\]
The fourteen-dimensional real space of quadratic restrictions consists of homogeneous quadratics on \((w,x_1,x_2,x_3,x_4)\), modulo the one sphere relation and evaluated at \(w=1\). Its restriction to \(\Gamma\) has dimension five (the trigonometric modes of degrees 0, 1 and 2). The kernel \(K\) therefore has dimension nine. More concretely its nine independent rows are precisely the homogeneous quadratic monomials involving at least one of \(x_2,x_3\); these are independent modulo the sphere relation.

For *any fixed* coefficient inner product orthogonally project the row \(wx_1\) onto \(K^\perp\). Its norm \(s>0\) since its restriction is nonzero. Normalize this row to obtain an equation \(F_1\) whose restriction to the circle equals \(x_1/s\). Complete it by either six or nine orthonormal rows from \(K\) to obtain respectively seven or ten equations. Every site on \(\Gamma\) then has residual
\[
                       \delta(x)=|x_1|/s .
\]
This constructs an actual fixed orthonormal system (a special case of allowed moving systems), not an arbitrary declared residual profile.

## Rational realization of every layer population

Fix a positive integer \(J\), a nonnegative integer \(\beta\) (or any rationally specified fractions), and
\[
 H=\sum_{j=1}^J(1+j)^{-\beta},\qquad
 f_j=\frac{(1+j)^{-2\beta}}{4H\,2^j},\quad1\le j\le J,\qquad f_0=1-\sum_{j=1}^J f_j.
\]
Choose an integer \(N\) clearing the denominators of all fractions, and write \(C_j=Nf_j\). This gives positive integer label counts. One may further multiply \(N\) and all \(C_j\) by a common integer without changing the histogram.

Put \(Q=J+6\), \(W=2^Q\), \(t=1/(sW)\), and choose the margin parameter \(\gamma=t\) for ten equations or \(\gamma=t^{2/3}\) for seven equations. For all sufficiently large \(J\), \(0<\gamma\le1\). The precise exponent ratios are the intended \(t=\gamma\) and \(t=\gamma^{3/2}\). Parameterize the great circle by rational slope \(u\):
\[
 x(u)=\left(\frac{2u}{1+u^2},\,0,\,0,\,\frac{1-u^2}{1+u^2}\right).
\]
In layer zero take \(u\) at \(C_0\) equally spaced **interior** rational grid sites in \([0,1/(4W)]\). In layer \(j\ge1\) use \(C_j\) equally spaced interior grid sites of
\[
           \left[\frac{5\,2^j}{16W},\frac{7\,2^j}{16W}\right].
\]
The groups' intervals are disjoint in increasing order. Because \(0\le u<1\), the first coordinate is strictly increasing. For all slopes in the \(j\)-th positive interval,
\[
               2^{j-1}<Wx_1(u)=\delta(x(u))/t<2^j,
\]
since the lower endpoint gives \( (5/8)2^j/(1+u^2)>2^{j-1}\) and the upper gives at most \((7/8)2^j\); here \(u\le7/1024\). Layer zero has ratio less than one. This realizes the *exact* dyadic layer populations by **distinct rational sites**, not by repeated labels or limiting coincident samples. The Orlicz budget is uniformly at most
\[
 \frac1N\sum_i \max(1,\delta_i/t)(1+\ln_+(\delta_i/t))^\beta
 \le f_0+\sum_{j=1}^Jf_j 2^j(1+j)^\beta=f_0+1/4<5/4 .
\]

Coordinate precision is controlled. Every interior grid slope has rational denominator at most \(16W(C_j+1)\), since it is the affine interpolation of its two rational endpoints with ratio \(\ell/(C_j+1)\). In the circle map the quadratic numerator and denominator have absolute values at most twice the square of this bound. Thus every rational coordinate has bit length \(O(Q+\log N)=O(J+\log N)\). The profiles at \(\beta=0,1,2\) have \(N\ge 2^J\) from the positive layer of index \(J\), making this \(O(\log N)\). We do not assert a rational description-height bound for arbitrary fixed real coefficient inner products or for the margin parameter itself.

## All true tests are easy despite the residual profile

An affine spherical score restricted to \(\Gamma\) has the form
\[
                a+b\sin\theta+c\cos\theta .
\]
Its negative set is empty, the full circle, or one cyclic interval (including the possible missing single boundary point). Any physical spherical cap and any bounded or unbounded ball obtained by stereographic projection is among these affine tests. The restricted separated-margin tests at \(\gamma\) are a subfamily, so allowing all scores is an upper bound. On the cyclically ordered list of \(N\) distinct sites, mark positions \(0,k,2k,\dots\) below \(N\) for integer \(1\le k\le N\). Each gap has fewer than \(k\) unmarked positions. Every cyclic interval containing at least \(k\) labels contains a mark. Consequently
\[
                  \tau_k\le\lceil N/k\rceil
\]
for every integer threshold on this same sample. There are also actual nontrivial separated tests here: the gap in first coordinates between the last layer and the preceding one is bounded below by a positive absolute constant times \(2^{J-Q}=1/64\), whereas \(\gamma\to0\). For large \(J\) an affine test with normal \(x_1\)-direction and midpoint offset isolates the last layer with margin at least \(\gamma\). If desired its negative side omits the south stereographic pole, so it is a bounded open ball in the physical chart.

At the same time, the numerical separated-layer threshold-allocation objective on just the positive layers has minimum exactly
\[
 \min_{\theta_j>0,\ \sum_j\theta_j\le1}
        \sum_j\frac{2^jf_j}{\theta_j}=\frac{H}{4},
\]
by Cauchy--Schwarz, attained at \(\theta_j=(1+j)^{-\beta}/H\). This grows as \(J\) for \(\beta=0\), as \(\ln J\) for \(\beta=1\), and remains bounded for \(\beta>1\). Thus bad residual histograms in the *actual spherical equation model*, not merely abstract weights, occur on a single support with a uniform linear upper bound for **all** affine tests. The mean-residual issue cannot be resolved negatively by layer-population data and independent-layer upper bounds alone.

The BigInt replay checks the 18 profiles from the preceding allocation controls, now with actual rational circle parameters. It verifies positive integer populations and disjoint intervals, exact residual-bin membership at each interval endpoint, and exact unit-sphere equations and bin membership of the first and last distinct interior grid positions in every layer. All 552 checked endpoint positions are physical. Strict monotonicity of the rational map and the interval inequalities cover **every** intervening site without listing astronomically many labels. It also checks the explicit bit-length bounds. This is a geometric easy control, not a lower-bound construction or a proof of either bare-first-moment endpoint.
