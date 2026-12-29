# C2: full separated-family parabolic margin sandwich and a genuine mixed-layer physical control

The previous blow-up invariants compare a fixed finite query bank with its true spherical realization. Here we strengthen the comparison to the *entire separated family* on any fixed finite parabolic stock, at comparable normalized margins. This also gives a physical ten-equation endpoint control with an arbitrary number of thin residual layers, full leading rank and a large longitudinal quadratic obstruction. It is linearly hittable for an independent reason, even though its natural thin offset is not a function of the other three features.

## All separated traces at comparable margins

Let \(\mathcal P_\eta\) be all traces on a fixed finite labeled stock \((T_i,Y_i,Z_i)\) by scores
\[
                  a+bT+cT^2+dY+eZ,\qquad
              \sqrt{c^2+d^2+e^2}\le1,\quad |Q_i|\ge\eta .
\]
In particular the linear key coefficient \(b\) and the constant \(a\) are unrestricted. Let \(\mathcal S_\gamma(s)\) be all true affine spherical traces on the actual points
\[
 (t,y,z)=(sT,s^2Y,s^2Z),\quad L=t^2+y^2+z^2,\quad
             x_s=(2t,2y,2z,1-L)/(1+L)
\]
with spatial normal of norm at most one and common separated margin \(\gamma\). Let \(\eta>0\) be fixed for the stock. For all sufficiently small \(s>0\),
\[
             \boxed{\mathcal P_{4\eta}
                     \ \subseteq\ \mathcal S_{s^2\eta}(s)
                     \ \subseteq\ \mathcal P_{\eta/8}.} \tag{1}
\]
Constants in the margins are universal; the required scaling depth may depend on the entire stock and \(\eta\). Heavy depths and strong hitting costs transfer literally, since these are comparisons of labeled traces, with the direction of the hitting inequalities given by inclusion.

For the right inclusion, write a nontrivial spherical score as
\(\alpha t_{\rm sph}+\beta y_{\rm sph}+\chi z_{\rm sph}+\omega w_{\rm sph}+\delta\),
where \(\|(\alpha,\beta,\chi,\omega)\|\le1\) and the four displayed coordinates are those of \(x_s\). Nontriviality implies \(|\delta|\le1\), because the values without the constant belong to \([-1,1]\) and the score assumes both signs on the stock. Multiply by \(1+L\) and divide by \(s^2\). The resulting score is
\[
 \frac{\omega+\delta}{s^2}+\frac{2\alpha}{s}T+
      (\delta-\omega)T^2+2\beta Y+2\chi Z
           +(\delta-\omega)s^2(Y^2+Z^2).
\]
Its absolute values are at least \(\eta\) on every label, since the original separated score has margin \(s^2\eta\) and \(1+L\ge1\). For \(2s^2\max_i(Y_i^2+Z_i^2)\le\eta/2\), deleting the last term preserves the signs and leaves magnitude at least \(\eta/2\). The retained three-coefficient norm is at most \(4\) (each coordinate is at most two in absolute value). Divide by four to obtain a witness in \(\mathcal P_{\eta/8}\). Constant traces belong to both families by constant scores. This argument is uniform over *all* physical witnesses, including ones with \(\alpha/s\) arbitrarily large.

For the left inclusion take one actual witness \(Q=a+bT+cT^2+dY+eZ\) per distinct trace of the finite family \(\mathcal P_{4\eta}\). There are finitely many labeled traces and each chosen witness has finite coefficients, although no uniform bound on \(a,b\) is assumed over all possible scores. The physical affine score
\[
                  S=\frac{s^2a+sb\,t+cL+dy+ez}{1+L}
\]
has spatial norm tending to \(\tfrac12\sqrt{c^2+d^2+e^2}\le1/2\). Also \(S/s^2\to Q\) on the finite stock. Simultaneously for the chosen finite witnesses, for sufficiently small \(s\) their normal norms are at most one, their signs unchanged and all absolute values at least \(s^2\eta\). This includes the linear-key-only case, whose spatial norm tends to zero. The left inclusion follows. When a witnessing parabolic score has \(c>0\), its physical negative side is a bounded open ball under inverse stereographic projection; otherwise (1) refers to the complete affine-cap family on \(S^3\). The right inclusion applies to all physical tests, hence also to the bounded-ball subclass.

Together with the exact ten- and seven-equation blow-up residual formulas, this is now a comparison of complete margin-constrained strong-net problems in the fixed-stock deep-scaling model, not merely a means of realizing preselected lower-bound traces. It does not cover every possible moving-equation degeneration, nor give a uniform rate of depth across varying tables.

## A full-rank thin-offset product stock with many residual layers

Fix an integer \(H\ge1\) and a positive margin parameter \(\eta\). Set \(D=2^H\). A transverse-independent base stock has
\[
 T\in\{-D,-D/2,0,D/2,D\}
\]
with respective probabilities \(1/8,1/8,1/2,1/8,1/8\), and independently \(Y=\pm D^2\) with equal probabilities. Its ten retained vectors are \(B=(T,T^2,Y)\). Independently place heights \(Z=0\) and
\[
                       Z=\pm 2^j\eta,\qquad 1\le j\le H,
\]
with total probability \(1/(H2^j)\) at the two signs in level \(j\), evenly split, and the remaining probability at zero. We have exactly
\[
                        \mathbb E|Z|=\eta .
\]
All \(H\) nonzero layers contribute equally to this first moment despite exponentially different residual magnitudes. Every retained base occurs with every height. If \(\eta,D\) are fixed and \(s\) sufficiently small, the ten-equation condition at \(\gamma=s^2\eta\) holds on the actual physical spherical stock: take the \(z/(1+L)^2\) row in the fourteen-monomial basis and the nine higher-order rows. They are ten orthonormal restrictions in that convention, and their mean maximum is at most \(s^2\eta+O_{\rm table}(s^3)\). Thus choosing the scaling depth farther if needed ensures \(M_1\le2\gamma\). Probabilities here are rational when \(\eta\) is rational (and the probabilities themselves are independent of \(\eta\)), so one may use finite labeled multiplicities.

The leading five parabolic columns \(1,T,T^2,Y,Z\) have full rank. To see that this is genuinely not a longitudinally concentrated construction in its table normalization, consider any relation \(a+bT+cT^2+dY+eZ\). By independence, symmetry and the triangle inequality its absolute mean is at least each of
\[
                        |c|D^2/4,\qquad |d|D^2,\qquad |e|\eta .
 \tag{2}
\]
For the first, condition on the other coordinates and average over the symmetric signs of \(T\), which can only decrease the convex absolute loss after removing \(bT\). The mass \(1/2\) at \(T=0\) and the combined mass \(1/4\) at \(|T|=D\) bound the mean below by \((1/4)|c|D^2\), using the triangle inequality for a common constant shift. For the second average over the two signs of \(Y\); for the third average over the symmetric height distribution. In both of these cases any constant shift can only increase their symmetric absolute mean. As a result \(\psi\le\eta\) for the direction \(Z\) and every unit triple with mean at most \(K\eta\) satisfies
\[
                   |c|\le4K\eta/D^2,\qquad |d|\le K\eta/D^2 .
\]
For large \(D^2/\eta\), such directions are concentrated near the \(Z\) direction (\(|e|\) close to one), with the other independent directions expensive. In particular the pure key quadratic ratio \(\psi_T/\eta\ge D^2/(4\eta)\) becomes arbitrarily large. Low-rank degeneracy of the leading table columns or a small pure longitudinal residual is not responsible for the bounded mean.

The natural thin direction also has no graph representation in terms of \(B=(T,T^2,Y)\) plus pointwise noise bounded by \(\eta/4\): the same retained vector occurs with heights differing by \(2^{H+1}\eta\). No choice of affine component or univariate function of an affine key of those fixed three retained features can approximate both to that noise tolerance. The same obstruction holds for a low relation with \(|e|\ge1/2\), since its two evaluations on that fiber differ by \(|e|2^{H+1}\eta\). This is a statement about the indicated retained features; it does not claim that every other coordinate transformation fails every possible approximation scheme.

Nevertheless this stock has **linear nets for the complete physical separated family** at the designated deep scales, not only for a special selected bank. On any Cartesian product of a weighted base stock and a common finite ordered height set, for a parabolic negative query
\[
                        Q=a+v\cdot B+eZ
\]
the fiber over \(B\) contains a hit if and only if its extreme height minimizes the scalar \(eZ\) to a hit. Use its minimum height for \(e\ge0\), maximum for \(e<0\). Since the extreme height is a common constant across bases, the set of such base vectors is precisely a three-dimensional affine halfspace trace. Its base probability is at least the total probability of the original query, since a fiber contributes at most its full base weight. Take one linear \(1/R\)-net for all affine halfspaces on the weighted retained base, and mark both extreme-height lifts of every selected retained vector. This gives a net of size \(O(R)\) on the product for *all* parabolic queries, with no margin condition required for this product argument. The right inclusion in (1) gives the same upper bound for all true affine spherical queries separated by \(\gamma=s^2\eta\) on the actual product lift. It also covers actual bounded open balls. The base proof works for arbitrary finite weighted retained stocks (using the usual rational-multiplicity or constant-factor rational approximation convention).

Thus the multi-layer thin-offset effect alone, with no fixed uniform polynomial graph in the natural base, no small longitudinal table residual, and a unique small leading direction, does not force a counterexample. The control shows that the remaining transverse endpoint cannot be reduced merely to the existence of many disparate first-moment residual scales or a large gap to the next affine relation. General correlated non-product thin offsets remain open.

## Exact rational replay

The replay builds the product stocks for \(H=3,5,8\), giving 70, 110 and 170 distinct rational physical sites, respectively, with ten common retained vectors and 7, 11 and 17 height levels. The chosen scaling depths are \(2^{-44},2^{-60},2^{-84}\) and \(\eta=1/64\). It verifies the ten actual orthonormal monomial rows' mean-to-margin bound directly on all 350 weighted labels. In fact the exact fixed-point lower rounding of their mean-to-margin ratio to \(2^{-20}\) is one on all three. The pure-key lower ratios \(D^2/(4\eta)\) are 1,024, 16,384 and 1,048,576; the within-fiber height gaps divided by \(\eta\) are 16, 64 and 512. The residual lower bound (2) is additionally checked on 1,029 rational coefficient choices.

There are two separately generated true affine score banks: lifts of chosen strict parabolic scores (checking the left inclusion witnesses), and directly sampled rational spatial normals with actual physical constants (checking the right inclusion on these additional witnesses). The three combined stocks have 73, 75 and 81 distinct physical query traces. Exact arithmetic checks 26,990 left-inclusion sign/margin pairs and 27,130 right-inclusion sign/margin pairs; these tests include the true normal bound and the mapped triple norm. For 13,215 actual negative site incidences the corresponding extreme site in its fiber is independently checked to be an actual hit, not just a base proxy hit. On each of the finite banks and \(R=2,4,8,12,24\), the replay exhausts all \(2^{10}\) base selections to obtain a minimum base selection for its heavy-query extremal traces, marks both physical extremes, and verifies all 937 heavy physical queries. The all-query linear theorem is the analytic argument above; the finite replay only checks its mechanism and the uniform margin transfer inequalities on these controls.

The arbitrary mixed transverse endpoint remains open, as does its seven-equation counterpart.
