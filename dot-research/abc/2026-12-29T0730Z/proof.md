# C5: complete local ball catalogue, its three normal forms, and a stable conic exclusion

Scope: ordinary Euclidean finite ball traces near a nonumbilic surface point. This gives a rigorous local criterion ruling out a sixteen-site twelve-hit witness, not a solution of the unrestricted H(16,3) problem. It also distinguishes exact catalogue stability from generic equality of catalogue cardinalities.

## 1. Full first-order catalogue and quantitative stability

At an interior point of a \(C^2\) regular embedded surface, choose orthonormal principal coordinates, with the point as origin. Locally the surface is \(z=f(x,y)\), where \(f(0)=0,Df(0)=0\) and
\[
 f(x,y)=\tfrac12(k_1 x^2+k_2 y^2)+o(x^2+y^2).
\]
Fix \(n\ge5\) distinct planar parameters \(P_i=(x_i,y_i)\), write \(r_i^2=x_i^2+y_i^2\), \(Q_i=k_1 x_i^2+k_2 y_i^2\), and set physical sites \(p_i(\epsilon)=(\epsilon x_i,\epsilon y_i,f(\epsilon x_i,\epsilon y_i))\).

**Exact normalization.** Every strict nonempty ball trace on these sites is a strict sign pattern of
\[
 H_i(\epsilon)+a x_i+b y_i+c Q_i(\epsilon)+d,\qquad
 Q_i(\epsilon)=2f(\epsilon x_i,\epsilon y_i)/\epsilon^2,\quad
 H_i(\epsilon)=-r_i^2-f(\epsilon x_i,\epsilon y_i)^2/\epsilon^2.
\]
In fact the corresponding physical score is
\[
 -\|p\|^2+\epsilon a X+\epsilon b Y+2c Z+\epsilon^2 d.
\]
Dividing by \(\epsilon^2\) gives exactly the normalized formula. Its squared radius is positive if it has a strict positive physical power on any site. Empty/full traces pose no additional restriction (an empty trace can always be obtained by a ball outside the finite stock). Non-strict ball witnesses can be made strict without changing their finite traces by a small radial adjustment.

Suppose all four-row determinants
\[
 D_I=\det(1,x_i,y_i,Q_i)_{i\in I}\quad (|I|=4)
\]
are nonzero and all five-row determinants
\[
 E_J=\det(1,x_i,y_i,Q_i,-r_i^2)_{i\in J}\quad (|J|=5)
\]
are nonzero. Then for all sufficiently small positive \(\epsilon\), the **full ball trace catalogue equals exactly** the strict sign catalogue of
\[
 -r_i^2+a x_i+b y_i+c Q_i+d. \tag{1}
\]
For fixed nonumbilic \(k_1\ne k_2\), the five-determinant condition is equivalent to nonvanishing of all determinants of \((1,x_i,y_i,x_i^2,y_i^2)\). Both determinant conditions hold on a dense open set of finite parameter stocks: they exclude finitely many nonzero polynomial equations. The four basis functions \(1,x,y,Q\) are independent since \(Q\ne0\); the five diagonal quadratic basis functions are independent.

Proof. For a strict target sign pattern, the weak inequalities in the four affine parameters give a nonempty full-dimensional polyhedron. Since the augmented feature rows span four dimensions it contains no line, hence has a vertex. Four independent contact equations determine that vertex. The five-determinants exclude any additional contact. Conversely, at any four-contact solution, the affine parameters can be perturbed to give arbitrary signs to the four contacts by invertible interpolation, preserving all strict off-contact signs. The off-contact score for \(j\notin I\) is exactly \(E_{I,j}/D_I\), where the appended row \(j\) is placed last, by the block determinant identity. The finitely many determinant signs are preserved when \(Q(\epsilon)\to Q\), \(H(\epsilon)\to-r^2\). Thus all contact banks and all strict masks persist, in both directions. The same argument applies to parameter stocks perturbed within a sufficiently small neighborhood preserving the determinant signs.

A quantitative sufficient condition can be read from exact cofactors. If \(\eta=\max|Q_i(\epsilon)-Q_i|\), \(\xi=\max|H_i(\epsilon)+r_i^2|\), then
- for each four determinant, its absolute variation is bounded by \(\eta A_D\), where \(A_D\) is the sum of the absolute cofactors of the Q column;
- for each five determinant, variation is bounded by \(\eta A_Q+\xi A_H+\eta\xi A_{QH}\). Here \(A_Q,A_H\) are the corresponding column-cofactor sums in the reference matrix, and \(A_{QH}\) is the sum over distinct row pairs of the absolute three-by-three minors left after deleting both rows and both Q,H columns.

This follows by multilinearity of determinants, and rules out sign changes if each bound is strictly below the reference absolute determinant. If \(f(\epsilon P_i)=\epsilon^2 Q_i/2+\epsilon^2 e_i(\epsilon)/2\) with \(|e_i|\le\eta\), take
\[
 \xi\le\epsilon^2(\max_i|Q_i|+\eta)^2/4.
\]
The bound yields an explicit uniform range when the surface remainder modulus is specified. Mere equality of total trace counts is not a test of stability: a simple arrangement of n affine hyperplanes in four parameters has \(\sum_{j=0}^4\binom{n}{j}\) regions, by the usual incremental hyperplane count. The catalogue is the collection of actual masks, not the number of its members.

## 2. Exactly three normal forms at nonumbilic points

When \(k_1\ne k_2\), reorder axes and reverse the local normal as necessary. Positive simultaneous scaling of the score and invertible diagonal scaling of the planar coordinates reduce (1) to:
- elliptic curvature, \(k_1>k_2>0\): \(L(X,Y)+t(X^2+Y^2)-Y^2\);
- hyperbolic curvature, \(k_1>0>k_2\): \(L(X,Y)+t(X^2-Y^2)-Y^2\);
- parabolic curvature, \(k_1>k_2=0\): \(L(X,Y)+tX^2-Y^2\).

Here \(L\) is arbitrary affine, and \(t\) arbitrary real. For elliptic curvature put \(X=\sqrt{k_1}x,\ Y=\sqrt{k_2}y\), absorb the fixed \(-Q/k_1\) summand into the variable coefficient of \(Q\), then divide by \(1/k_2-1/k_1>0\). More explicitly the coefficient \(c-1/k_1\) of \(X^2+Y^2\) is rescaled while the fixed coefficient of \(Y^2\) becomes \(-1\). For hyperbolic curvature use \(Y=\sqrt{-k_2}y\), so the fixed coefficient left after combining the \(Q/k_1\) term is \(-[1/k_1+1/(-k_2)]\) on \(Y^2\), again normalized by a positive number. For zero second curvature use \(X=\sqrt{k_1}x,\ Y=y\) and absorb the fixed \(X^2/k_1\) term. These are one-parameter affine conic pencils; their trace catalogue is generically the complete first-order physical catalogue, not just a sufficient family of witnesses.

## 3. A stable ten-conic parameter test, hence a true sixteen-site local exclusion

**Theorem.** In any of the three first-order pencils, ten distinct parameter points on an irreducible nondegenerate real planar conic always contain a safe five. If the defining quadratic polynomial of the conic has a nonzero \(xy\) term in the chosen principal coordinates, the conclusion persists on the original surface at sufficiently small physical scale, uniformly for parameter points sufficiently close to the reference ten points. Thus a sixteen-site sample containing such a ten-point local parameter subset has \(\tau_3\le11\), regardless of the other six sites.

Proof of first-order exclusion: all permitted scores belong to the larger class of diagonal quadratic scores \(G(x,y)=A x^2+B y^2+l_xx+l_yy+l_0\). Choose a rational parametrization of the conic with no sample at its omitted pole. The coordinates are numerators of degree at most two over a common denominator of degree at most two. For instance circles/ellipses come from the usual rational circle parametrization and an affine map, a parabola from a quadratic polynomial parametrization, and a hyperbola from \(x=(t+1/t)/2,\ y=(t-1/t)/2\) and an affine map. Sort the ten samples by real parameter value (denominators are nonzero at all samples). Multiplying \(G\) by the denominator squared gives a real polynomial of degree at most four, with the same sample signs. Omit indices \(0,2,4,6,8\) of the parameter order. An exact triple contained in these five would give three separated positive values, with at most one endpoint positive, and therefore at least five strict sign changes in the ordered samples. By the intermediate value theorem a nonzero degree-four polynomial cannot do that, even across a parametrization pole since the multiplied polynomial is continuous. The full positive support of a missed ball can always be shrunk to a strict exact triple; for the score model one may decrease the affine constant with a small generic perturbation. Thus the five-set is safe.

For stability, the mixed-term hypothesis ensures no nonzero diagonal quadratic vanishes identically on the conic: a real nondegenerate irreducible conic has no second distinct irreducible quadratic equation defining it, and a different polynomial of degree at most two meets it in at most four points. This can also be seen by the rational parametrization: the substituted numerator has degree at most four, and if identically zero the degree-two polynomial must be a scalar multiple of the defining conic polynomial (verify directly on the unit circle, standard parabola or hyperbola after an affine transformation). Hence **every five** rows of the diagonal lift \((1,x,y,x^2,y^2)\) are independent. Since \(k_1\ne k_2\), the same holds for \((1,x,y,Q,-r^2)\). We do not need every four feature rows independent here.

For each forbidden exact triple in the safe five, its lifted convex hull intersects the convex hull of its complement, because strict affine separation fails in the *entire* diagonal quadratic class. Normalize the first constant coordinate to one and apply a basic feasible solution of the convex-hull intersection equations (four coordinates, two coefficient sums). The intersection admits a signed affine relation on at most six indices, positive weights only on the triple and negative weights only off it. Every five independent implies support exactly six; its nonzero signed cofactors consequently retain signs under small perturbations of the lifted rows. The physical normalized row array \((1,x,y,Q(\epsilon),H(\epsilon))\) tends to the reference array even if the planar parameters vary sufficiently little, uniformly on a bounded parameter neighborhood by the \(C^2\) Taylor expansion. Thus each forbidden strict triple remains forbidden for all small enough \(\epsilon\) and sufficiently close parameters. The other six sites of a sixteen-site sample cannot create a new trace fully inside a safe five of the original ten, proving the claimed exclusion. No analogous assertion for every axis-aligned conic perturbation is inferred from this argument.

## 4. Two necessary warnings about degeneracies (both exact examples)

**Four-contact degeneracy.** Fix the rectangle parameters \((\pm1,\pm1)\) on the quadratic graph \(f(x,y)=(k_1 x^2+k_2 y^2)/2\). At scale \(\epsilon\) they have the same height and squared norm. The two diagonal scores sum to the same value for every physical ball, so the exact checkerboard pair is impossible. Replace the graph by \(f(x,y)+x^3y\), preserving its entire second-order jet (including any active nonumbilic curvatures). The corner heights become \(f_0+s\epsilon^4\), where \(f_0=(k_1+k_2)\epsilon^2/2\) and \(s=xy\in\{-1,1\}\) at the reference corners. Take center \((0,0,1)\), constant score term \(2\epsilon^2+f_0^2-2f_0\). The physical scores are \(2(1-f_0)s\epsilon^4-\epsilon^8\), so the diagonal checkerboard pair is strict for every sufficiently small positive \(\epsilon\). Thus the same curvature jet need not determine the catalogue for a degenerate stock.

**Five-contact degeneracy despite all four contacts independent.** Use the five unit-circle parameters
\[
 x=2t/(1+t^2),\quad y=(t^2-1)/(1+t^2),\quad t=-4,-3,-2,-1,1.
\]
Every four rows of \((1,x,y,y^2)\) are independent. The certificates give the nonzero affine relation weights \(\lambda=(-2219520,3456000,-1344000,76800,30720)\) on these rows. In particular for any \(k_1\ne k_2\), \(Q=k_1+(k_2-k_1)y^2\) has all four-contact determinants independent, yet all five rows of (1) are dependent since \(r^2=1\). The target \(T=\{1,3,4\}\) (zero-based) consists exactly of positive relation weights, so it is impossible as a first-order strict mask.

The same certificate gives
\[
 L_0(x,y)=\frac{30555-1815408y+3610220 y^2}{8381000}.
\]
At the five parameters \(g=-y^4/4+L_0\) has value \(+\frac{6111}{1676200}\) on \(T\) and its negative on the complement. For the exact quadratic graph \(f=(k_1 x^2+k_2 y^2)/2\), the *physical* correction contains \(-\epsilon^2 Q^2/4\). Put \(\Delta=k_2-k_1\ne0\). Since \(Q^2=k_1^2+2k_1\Delta y^2+\Delta^2 y^4\), choose the free affine part of the normalized score to cancel the constant \(-1\), the constant/linear-in-\(y^2\) pieces of the squared curvature profile, and insert \(\epsilon^2\Delta^2 L_0\). The result at all five parameters is precisely \(\epsilon^2\Delta^2g\). All signs are strict for every \(\epsilon>0\), so the physical ball has exact triple \(T\) that was forbidden at first order. Positive radius follows from its strict positive power. This is a failure of the second determinant hypothesis alone, even on a quadratic graph with no higher-order surface terms. It does not refute the stable mixed-term-conic ten-site theorem above.

## 5. Upgrade of the nonumbilic characterization to C²

The companion nonumbilic note proved every small neighborhood of a nonumbilic point has a ten-site violation of five omissions. Its global necessity argument originally used \(C^3\) to differentiate the shape operator. In fact \(C^2\) is sufficient: on a sufficiently small graph rectangle \(X(u,v)=(u,v,f(u,v))\), the normal is \(C^1\). If every point is umbilic, \(n_u=-\kappa X_u\) and \(n_v=-\kappa X_v\). The first component of \(n\) then depends only on \(u\), hence its \(u\)-derivative \(-\kappa\) also depends only on \(u\). The second component depends only on \(v\), and gives that the same \(-\kappa\) depends only on \(v\). It follows on the product rectangle that the continuous curvature is constant, without higher derivatives. Constant zero implies a common plane; constant nonzero implies \(X+n/\kappa\) is constant, a common sphere. Connectedness and overlapping graph patches propagate this plane or sphere. Combined with the v5 ten-site sphere/plane theorem, a connected \(C^2\) regular embedded surface without boundary therefore has the universal ten-site five-omission property if and only if it is contained in a plane or sphere.

## Exact replay

Run `node construct.js > regenerated.json` and `node audit.js certificate.json`. The exact evidence includes:
- a ten-parameter generic integer stock in all three curvature regimes; the cubic graph perturbation \(f(x,y)=Q(x,y)/2+x^2y+xy^2\) has 386 traces at every checked scale and at first order, but at \(\epsilon=1/100\) the actual masks lose/gain respectively 28/17/36 relative to the three first-order catalogues; at \(1/1000\) exactly one mask is lost and gained in each. The masks themselves are equal for \(1/10^6\) and \(1/10^{30}\). Universal quantitative sufficient bounds from the determinant inequalities are \(1/10^7,1/10^6,1/10^7\) in the three curvature regimes.
- the two degeneracy counterexamples verified with exact physical score comparisons, including the five-point triple on four signed-curvature graphs and three scales.
- a concrete rotated ellipse \( (2x-y)^2+y^2=4\) with \(x=(1-t^2+2t)/(1+t^2), y=4t/(1+t^2), t=0,\ldots,9\). All 252 diagonal-lift five minors are nonzero and ten signed six-point Radon relations certify the alternating five. Their signs are independently reproduced on all three curvature regimes with cubic graph terms at two small scales.

The independent audit uses fraction-free Bareiss determinants, unlike the generator's cofactor expansion. It checks 3150 four-contact and 18900 off-contact determinants, 630+756 quantitative margin inequalities, 24 checkerboard power signs, 5 independent four-contact determinants and 60 degenerate-triple power signs, 252 conic five determinants, 50 reference and 300 perturbed conic relation coordinates. The analytic determinant, Taylor and sign-change arguments, not the finite probes, establish the corresponding universal statements.
