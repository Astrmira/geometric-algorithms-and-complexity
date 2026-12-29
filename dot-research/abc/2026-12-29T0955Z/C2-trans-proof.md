# C2: linear first-moment bound for arbitrary fixed-degree transverse graph residuals

The limiting parabolic-table reduction identifies a signed thin offset in one affine feature direction as the remaining obstacle. This note resolves another genuine branch: that offset may vary nonlinearly and nonuniformly, with unbounded coefficients and arbitrarily small or large key scales, provided after subtracting a common affine component it is a fixed-degree polynomial of a single affine key in the three retained features. No curvature lower bound, bounded transverse spread, or bound on its polynomial coefficients is needed.

## Statement

Use a finite labeled sample with positive probabilities, retained vectors \(B_i\in\mathbb R^3\), and extra heights \(W_i\in\mathbb R\). In the parabolic table take \(B_i=(T_i,T_i^2,U_i)\), but the following argument in fact works for arbitrary retained vectors. A finite bank of queries has affine scores
\[
                   Q_j(B_i,W_i)=a_j+v_j\cdot B_i+e_j W_i
\]
with \(|e_j|\le1\) and \(|Q_j|\ge\eta>0\) at every label. No bound on \(v_j\), the positions, or the constants \(a_j\) is assumed. Take two fixed affine functions \(\ell_0,\ell_1\) on the three retained coordinates. Suppose
\[
 \begin{aligned}
   W_i&=\ell_0(B_i)+p(u_i)+\epsilon_i,\qquad u_i=\ell_1(B_i),\\
   \deg p&\le D,\qquad |\epsilon_i|\le\eta/4,\qquad
                       M=\mathbb E|p(u_i)|.
 \end{aligned}
 \tag{1}
\]
The degree bound \(D\) is fixed, whereas the coefficients of \(p,\ell_0,\ell_1\) may all vary with the sample. Then the strong hitting cost for the specified separated query bank satisfies
\[
                         \boxed{\tau\lesssim_D R\ln(2+M/\eta).} \tag{2}
\]
In particular \(M=O(\eta)\) gives linear cost. The same statement with a constant depending on \(D,J\) holds when sites can be assigned to at most \(J\) fixed branches of (1), each with its own polynomial and affine key/component, and \(M\) is the overall mean of the assigned polynomial values. This explicitly includes signed polynomial residuals (not necessarily convex or monotone), arbitrary coefficient scales and pointwise small transverse errors. If one is instead given \(\mathbb E|W-\ell_0(B)|\le K\eta\) under the pointwise noise condition, then \(M\le(K+1/4)\eta\).

For ten-equation parabolic limiting tables, apply the assertion whenever the small average affine relation is a thin coordinate in this form after using one of the transverse coordinates as the pivot. If the pivot coefficient is bounded below by a positive constant, the query's height coefficient stays bounded after the substitution, so rescaling constants in \(\eta\) gives (2). We do not assert this for a vanishing pivot without the corresponding residual-to-margin control, nor for arbitrary non-polynomial offsets.

## Polynomial sublevel interpolation

On a residual layer \(|p(u_i)|\le\lambda\), with \(\lambda\ge\eta\), the real sublevel \(\{u:|p(u)|\le\lambda\}\) has at most \(2D+1\) connected components: its boundary lies among roots of \(p-\lambda\) and \(p+\lambda\), unless \(p\) is constant. Constant polynomials are immediate since the height is already affine up to the stipulated pointwise noise. On one nonconstant component restrict to the closed interval \([u_{\min},u_{\max}]\) spanned by its labels. Every value of \(p\) on this interval is bounded by \(\lambda\) in absolute value. If the length \(L=u_{\max}-u_{\min}\) is zero, the height is already a fixed affine function on that group up to the noise.

For \(L>0\), elementary equally spaced Lagrange interpolation gives
\[
               \sup_{[u_{\min},u_{\max}]}|p'(u)|
                                \le C_D\lambda/L.
 \tag{3}
\]
For completeness, rescale the interval to \([0,1]\) and interpolate a degree-\(d\le D\) polynomial at \(j/d\), \(0\le j\le d\). The denominator of the \(j\)-th Lagrange basis polynomial has absolute value \(j!(d-j)!/d^d\). In differentiating its numerator there are \(d\) terms each of magnitude at most one on that unit interval. Thus the scaled derivative is at most
\(\lambda d^{d+1}\sum_j1/(j!(d-j)!)\), bounded by \((D+1)D^{D+1}\lambda\) for \(D\ge1\). Undo the scaling to get (3). In particular the constants do not depend on whether one component is enormous or infinitesimal, nor on its coefficients or its location.

Partition this interval into at most \(O_D(1+\lambda/\eta)\) boxes of key length at most \(\eta L/(16C_D\lambda)\). For any pair of occupied boxes choose one representative key from each and let \(l\) be the affine interpolant of \(p\) there (a constant for one box). Its slope is bounded by (3) by the mean-value theorem. At every label in the two boxes combined,
\[
               |l(u_i)-p(u_i)|\le\eta/8 .
\]
Replacing its extra height by
\[
                       W_i'=\ell_0(B_i)+l(\ell_1(B_i))
\]
therefore changes it by at most \(3\eta/8<\eta\), including the noise in (1). The modified height is an affine function of the actual retained coordinates on the two-box restriction. The resulting original query is a three-dimensional affine test on \(B_i\), with exactly the same strict separated signs for those labels. This only chooses original labels; it is not a weak-net projection. It places no bound on the spatial derivative of the affine key \(\ell_1\), because the retained coordinates were never moved.

## Shallow-pair bound and first-moment transfer

Every restriction to \(h\) labels of this component has a co-occurring shallow pair graph. For each pair of key boxes, its subgraph from the union of these boxes has \(O_L(h_1+h_2)\) edges for a fixed shallow depth cutoff \(L\), by the monograph's three-dimensional affine halfspace pair argument. The shallow property survives restricting to the two boxes, and the affine sign equivalence just proved allows applying that result. Summing over pairs costs at most \(O_{D,L}(h(2+\lambda/\eta))\), because each label is charged once per possible partner box. This bound is hereditary with the same box allocation. The paired-projection packing/repair theorem therefore supplies a net of size
\[
                   O_D((n/k)\ln(2+\lambda/\eta))
 \tag{4}
\]
on this component at absolute depth \(k>0\). The other \(O_D(1)\) sublevel components, or \(O_{D,J}(1)\) components over a fixed number of branches, only require splitting the depth by a fixed factor.

Finally choose successive residual layers with cutoffs \(\lambda_j=2^j\max(\eta,M)\), \(j\ge0\). Their fractions after the first are bounded by \(2^{-(j-1)}\), by the first moment. Allocate depth shares \((1-2^{-1/2})2^{-j/2}\) summing to one; within each layer share the depth over the bounded number of components. The sum of (4) gives
\[
 C_{D,J} R\sum_{j\ge0}2^{-j/2}
                       [\ln(2+M/\eta)+1+j],
\]
which proves (2). This reduction uses the actual polynomial values on the table rather than merely their moment size. For rational weights use multiplicities throughout; for arbitrary finite positive probabilities, approximate them by rational probabilities within a fixed multiplicative factor and halve the mass threshold, with the same conclusion up to constant factors.

## Scope

This is a genuinely transverse result: the key need not coincide with \(T\). For example \(W=p(U)\) plus an arbitrary affine combination of \(1,T,T^2,U\) can satisfy (1) even when the longitudinal quadratic has large residual \(\psi_T/\Gamma\). It includes transverse even powers, high-degree multiwell polynomials and inflection profiles whenever the specified mean is small. For the product-of-parabolas model \(Z=Y^2\) it controls, in particular, a small residual of \(Y^2\) after an affine subtraction in \(Y\) alone; it does not presume that an arbitrary optimal relation mixing both independent variables separates this way. The preceding avoidance-robustness result rules out the known full-logarithm hard tables for the independent reason of their hereditary combinatorics. Both results leave open thin offsets that vary independently of the retained features or have genuinely two-variable nonlinear dependence.

## Exact rational controls

Three separate samples test the theorem at highly different scales. In all three let the retained vector be \((T,T^2,U)\), and use an affine key involving both the \(T\) coordinates and \(U\), so that sites with close key values need not have close retained vectors. The actual extra height includes a nonzero affine component in all retained coordinates. The polynomial examples are:
- a quartic with four simple roots, on a key scale \(2^{-18}\) and nonzero key shift;
- a sixth power on a key scale \(2^{22}\), including very rare large-residual tails;
- a quadratic with two roots and independent signed, bounded pointwise noise.

The samples respectively have 216, 42 and 108 rational labels, and 40 strict separated scores each. Positive unequal rational probabilities make the polynomial mean divided by the prescribed margin \(\eta=2^{-10}\) respectively about 0.16406, 0.0000811 and 0.29167. The key scales deliberately differ by forty powers of two; coefficients and the coordinate geometry are not bounded uniformly. The score bank uses the actual affine heights, with absolute extra-coordinate coefficient at most one.

In each residual layer the replay uses explicit root/side groups and certifies the polynomial bound over each closed key interval using its exact Bernstein coefficients (at most a fixed multiple of the stated cutoff). These are computed by expanding \(p(z_0+(z_1-z_0)t)\) and converting the power coefficients into degree-\(D\) Bernstein coefficients; their absolute maximum bounds the entire interval by the nonnegative Bernstein basis. It independently reconstructs the polynomial at every site by equally spaced Lagrange interpolation, checks its rational derivative bound after the change of scale, partitions into key boxes, and evaluates the exact two-box affine height approximants and the original query signs. The controls check 420 Bernstein coefficients, 362 exact Lagrange identities and derivative bounds, 1,132 paired-height evaluations (290 with genuinely nonzero approximation error), and 45,280 exact sign preservations, including the noisy stock. Some boxes contain three distinct key values, so the test is not merely interpolation at isolated representative sites.

This closes the indicated univariate transverse-graph first-moment branch in the limiting model. It is not a claim that general rank-four evaluation residuals always have such a graph representation, or that the ten-equation endpoint is settled.
