# A1: full asymmetric common-response cone template has the same optimal threshold

## Statement and relation to the previous template bound

The earlier \`A1-high-dimensional-common-response-template-optimality.md\` proved regular-cone optimality when the outer unit stations all give the same remote exact answer. This note removes both restrictions: the stations may have unequal center radii at least one and their remote responses may all differ. It gives a stronger elementary proof of the complete extremality of that natural adaptive lower-construction pattern.

Let \(D\ge2\). Take origin as the center station and arbitrary \(D\) outer stations \(P_i\in\mathbb R^D\) with \(k_i=|P_i|\ge1\). Assume an actual query bank \(q_*,q_1,\ldots,q_D\) has common center radius \(r\in(0,1]\), and for each station \(i\) a (potentially distinct) far response \(L_i=|q_*-P_i|>r\). For every \(i\),
\[
        |q_i-P_j|=L_j\quad(j\ne i),\qquad |q_i-P_i|\le r .
\tag{1}
\]
These equalities are the common-response adversary pattern: respond \(L_i\) at that outer site unless all outer sites are exhausted; its designated near-winner query \(q_i\) can replace \(q_*\) when outer site \(i\) remains unprobed. A full lower construction also requires suitable reflected center-winner companions and common noisy reports. We impose neither additional condition for the geometric necessity proved here. There is no pair separation requirement among the outer stations in this necessity, only their distances \(k_i\ge1\) to center.

Let \(a_D\) be the unique small root of
\[
   \mu_D(a_D)=\frac12,\quad
   \mu_D(a)=\frac{a(2D-1-D^2a^2)}{1+D(D-2)a^2},\quad
   \frac1{4D}<a_D<\frac1{2D},
\]
and \(L_D=\sqrt{2+2a_D}\), from the regular-cone construction.

**Theorem.** Every asymmetric bank satisfying (1) satisfies
\[
\boxed{\max_i L_i\ \ge\ \sqrt{1+r^2+2r a_D},\qquad
       \max_i L_i-\rho r\ \ge\ L_D-\rho\quad(\rho\ge1).}
\tag{2}
\]
In particular the mixed noise requirement for this whole construction template is \(\rho+b\ge L_D\), regardless of the unequal far responses or outer radii. At equality in the latter inequality of (2), necessarily \(r=1\), all \(k_i=1\), all \(L_i=L_D\), every own query distance is tied at one, and the outer stations form the same regular cone Gram matrix, up to an orthogonal transformation. Thus strict unique own winners cannot realize the boundary in this template.

This supersedes the weaker \(\sqrt{2+1/(2D-1)}\) necessity for unequal outer norms in the previous template note. It does not assert an upper exact-call bound for arbitrary high-dimensional probe strategies: other adaptive witness-tree patterns with different first responses or different central radii are not covered.

## 1. Normalize the stationary radii without changing response reflections

Normalize each station to \(p_i=P_i/k_i\), a unit vector, and set \(e=-q_*/r\), \(|e|=1\). Write pre-existing actual axial projections
\[
 a_i=p_i\cdot e=\frac{L_i^2-k_i^2-r^2}{2 r k_i}.
\]
They need not agree or even be positive. Let \(L_{\max}=\max_i L_i\) and
\[
                   \alpha=\frac{L_{\max}^2-1-r^2}{2r}.
\]
Because \(L_i^2-r^2>0\) and \(k_i\ge1\), the expression
\((L_i^2-r^2)/k_i-k_i\) decreases in \(k_i\). It follows that \(a_i\le\alpha\).

By equal radii of all queries and the other-site distance equalities in (1), the vector \(q_i-q_*\) is orthogonal to all \(P_j\), \(j\ne i\), hence also to their normalized directions \(p_j\). Its dot product with \(p_i\) is exactly
\((L_i^2-|q_i-P_i|^2)/(2k_i)>0\), as \(L_i>r\). Thus the matrix \(U\) of unit outer columns is necessarily invertible, since its transpose sends these \(D\) differences to positive multiples of distinct elementary coordinate vectors.

Let \(w_i=U^{-T}e_i^{\rm coord}\) be the dual basis (where \(e_i^{\rm coord}\) denotes the \(i\)-th standard coordinate vector, not the axis \(e\)). Define \(H_{ii}=|w_i|^2\) and \(\beta_i=e\cdot w_i\). Then \(p_j\cdot w_i=\mathbf1_{i=j}\), and there is a positive \(\lambda_i\) with \(q_i=q_*+\lambda_i w_i\). The common query radius yields
\[
 |q_i|^2=r^2\ \Longrightarrow\ \lambda_i H_{ii}=2r\beta_i.
\]
Therefore each \(\beta_i>0\). Also \(e=\sum_i\beta_i p_i\), so dotting with \(e\) gives the powerful identity
\[
                            \boxed{\sum_i a_i\beta_i=1.}
\tag{3}
\]

The own-winner hypothesis after normalizing does not weaken:
\[
        |q_i-P_i|\le r
      \ \Longrightarrow\ q_i\cdot p_i\ge k_i/2 .
\]
But \(q_i\cdot p_i=-ra_i+\lambda_i=r(2\beta_i/H_{ii}-a_i)\). Hence
\[
          \frac{2\beta_i}{H_{ii}}\ge a_i+\frac{k_i}{2r}
                                         \ge a_i+\frac12 .
\tag{4}
\]
This permits different \(k_i\) and \(L_i\), with only the common query radius retained.

## 2. An individual geometric inequality controlling each positive axial contribution

Suppose, toward contradiction, that \(\alpha<a_D\). Since \(a_i\le\alpha\) and all \(\beta_i>0\), (3) already precludes \(\alpha\le0\). Thus \(0<\alpha<a_D<1/(2D)\le1/4\).

Consider an \(i\) with \(a_i>0\), writing \(a=a_i,\beta=\beta_i,T=H_{ii}\). From (4), \(T\le2\beta/(a+1/2)\). Also \(T\ge\beta^2\), because \(\beta\) is the axial component of \(w_i\). Hence \(\beta\le2/(a+1/2)\), and \(a\beta<1\) since \(a<1/4<1/2\). Decompose
\[
 p_i=ae+\widehat p_i,\quad |\widehat p_i|^2=1-a^2,\qquad
 w_i=\beta e+\widehat w_i,\quad |\widehat w_i|^2=T-\beta^2.
\]
The dual identity \(p_i\cdot w_i=1\) and Cauchy--Schwarz give
\[
       T\ge\beta^2+\frac{(1-a\beta)^2}{1-a^2}
             =\frac{\beta^2-2a\beta+1}{1-a^2}.
\tag{5}
\]
Insert (5) into (4)'s upper bound. All denominators are positive, so expanding and rearranging yields
\[
       (a+1/2)\beta^2-2(1+a/2)\beta+(a+1/2)\le0 .
\tag{6}
\]
The discriminant after removing the factor four is
\((1+a/2)^2-(a+1/2)^2=(3/4)(1-a^2)\). Hence
\[
       a\beta\le f(a)
       :=\frac{a}{a+1/2}
             \left(1+\frac a2+\frac{\sqrt3}{2}\sqrt{1-a^2}\right).
\tag{7}
\]
On \([0,1/4]\), the factor \(a/(a+1/2)\) is strictly increasing, the second factor is positive and increasing (its derivative is at least \(1/2-1/(2\sqrt5)>0\)), so \(f\) is strictly increasing. Notice there is no assumption of a symmetric Gram matrix here, and (5) isolates a **single actual dual-vector geometry** rather than using a global trace bound.

## 3. The regular cone saturates this individual inequality at its threshold

For the regular cone at \(a=a_D\), the \(D\) unit stations have identical axial component \(a_D\) and centered regular-simplex transverse parts. The representation of \(e\) by the \(D\) outer points is
\[
                         \beta_i=1/(D a_D)>2
\]
for every \(i\), by \(\sum_i p_i=Da_D e\). Their dual transverse vectors are positive scalar multiples of their own station's transverse vectors: explicitly for the regular cone \(p_i=a_D e+B v_i\), \(B=\sqrt{1-a_D^2}\), one has
\(w_i=e/(D a_D)+(D-1)v_i/(D B)\).
Consequently Cauchy--Schwarz in (5) is an equality. At the root, the own query dot is exactly \(1/2\) (its own distance equals \(r=1\)), so (4) is also equality. Thus \(\beta_i\) is a root of the quadratic in (6). Its two positive roots are reciprocal, and this \(\beta_i>2\) is necessarily the upper root. Equation (7) therefore gives the exact endpoint
\[
                             f(a_D)=1/D.
\tag{8}
\]

Now for any candidate bank with \(\alpha<a_D\), each positive axial \(a_i\) gives contribution \(a_i\beta_i\le f(a_i)\le f(\alpha)<1/D\); a nonpositive \(a_i\) gives a nonpositive contribution because \(\beta_i>0\). Summing over the \(D\) labels contradicts (3). Hence \(\alpha\ge a_D\), which directly proves the first part of (2). The second follows since, for fixed \(a_D<1\), the derivative of \(\sqrt{1+r^2+2r a_D}-\rho r\) in \(r\in(0,1]\) is strictly less than \(1-\rho\le0\), and therefore its minimum is attained at \(r=1\).

If the second inequality in (2) is equality, necessarily \(r=1,\alpha=a_D\). Repeat the contribution argument using non-strict \(a_i\le a_D\). To attain the sum in (3), all \(D\) positive contributions must equal \(1/D\); strict monotonicity forces every \(a_i=a_D\), and (7) forces each \(\beta_i\) equal to the same upper quadratic root. In particular inequalities (4)-(5) both attain equality: otherwise the quadratic inequality (6) would be strict. This forces \(k_i/(2r)=1/2\), hence all \(k_i=1\), and the exact own dot \(q_i\cdot p_i=1/2\). Therefore all \(L_i=L_D\) and all own query distances tie the center.

It also forces equality in Cauchy--Schwarz with positive alignment in (5), so \(\widehat w_i=\ell \widehat p_i\) with the common factor \(\ell=(1-1/D)/(1-a_D^2)\). For \(j\ne i\), the dual relation \(0=w_i\cdot p_j=1/D+\ell\,\widehat p_i\cdot\widehat p_j\) gives \(\widehat p_i\cdot\widehat p_j=-(1-a_D^2)/(D-1)\). These are exactly the transverse regular-simplex relations and fix the outer Gram matrix up to orthogonal transformations and permutations. No other asymmetric unequal-radius bank improves or matches the threshold except this geometry.

## 4. Scope in the mixed-error oracle

At any station \(i\), the common reports in this template must allow both its far response \(L_i\) and its own distance at most \(r\). By intersection of the two report intervals this requires \(L_i\le\rho r+b\). Taking the maximum and applying (2) proves \(\rho+b\ge L_D\). The regular-cone bank from the earlier theorem attains this necessity at ordinary ties and realizes the strict supercritical lower with unique winners (using gauge-compatible rational perturbations). Here we have removed assumptions both of equal remote responses and equal station radii in the geometric necessity.

The theorem is about the **specific complete outer-response pattern** (1), not about arbitrary adversarial responses to the first \(D-1\) probes, query banks whose response patterns change between different branches, or arbitrary large stations. In particular it does not settle whether alternative higher-dimensional lower constructions can beat \(L_D\), nor whether queries below the line can always be handled with \(D\) exact calls. It proves what such an improvement would have to abandon: the exact preservation in (1) on a common central first-response sphere.

## 5. Exact arithmetic controls

The standalone replay constructs 450 exact rational unit Gram/positive-dual-axis banks in dimensions 2 through 16 (60 explicit nonsymmetric positive-definite perturbations), with nonuniform axes and variable original station norms. Positive-definite unit Gram matrices have actual unit-vector realizations; their normalized axis relations are checked via the exact \(G,\beta\) data without needing floating root coordinates. It verifies the exact contribution sum, 2,950 positive projection cases, 727 individual geometric Cauchy and upper-root quadratic inequalities under the corresponding own-margin conditions, and 57 all-own-margin banks (36 with unequal station norms) against both the necessary axial-root comparison and the maximal far-response bound. Exact radical comparisons use signs before squaring.

The replay separately verifies the rational derivative bound used for (7) and 126 exact root-margin sign identities across dimensions 2 to 64: using \(\beta=1/(D a)\) in (6) on either side of the small-root rational bracket yields the same sign as the regular-cone own-margin crossing. These are independent sanity controls for the algebra; (3)-(8) prove the full template extremality without any reliance on these sampled matrices.

Run: node A1-high-dimensional-per-site-response-template-optimality-replay.js.
