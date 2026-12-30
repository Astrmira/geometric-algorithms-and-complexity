# C6: rational and analytic spherical direction curves admit a near-linear independent set under arbitrary regular heights

## Theorem

Consider direction sites on \(S^2\subset\mathbb R^3\), forming a generic 3D direction stock and assigned arbitrary generic ordinary regular lifting weights. Their radial near-shell realization is as in the preceding exact comparable-sphere transfer (so true physical Delaunay tetrahedra are precisely the direction-stock regular tetrahedra; the added stereographic pole is separate).

Suppose all \(N\) direction labels belong to the image of one nonplanar real rational parametrized curve
\[
 u(t)=(x(t),y(t),z(t))\in S^2
\]
with numerators and denominators of each reduced coordinate rational function of degree at most \(D\). Parameters may be arbitrary unequal values where the curve is defined, not necessarily regularly spaced or in a bounded interval. Coefficients may depend on \(N\); only their degree matters. Choose one parameter representing each distinct image label.

There is a partition of the labels, except at most \(51D\) exceptional labels, into at most \(51D+1\) contiguous parameter classes, **each with the oriented matroid of a cyclic 3-polytope up to an overall orientation reversal**. Thus if \(N\) is sufficiently large compared with \(D\), the true inscribed4 facet-independence number satisfies
\[
 \alpha(Q)\ \ge\
 \left\lceil\frac{\left\lceil (N-51D)/(51D+1)\right\rceil-2}
 {4\left\lceil\log_2\!\left(\max\{2,\lceil (N-51D)/(51D+1)\rceil\}\right)\right\rceil+1}\right\rceil
\]
whenever the chosen largest class has at least four labels. (The expression is only intended as a concrete safe lower bound; for very small stocks the trivial positive bound applies.) In asymptotic form for \(N\ge C(D+1)\) with a sufficiently large absolute \(C\),
\[
                    \alpha(Q)=\Omega\!\left(\frac{N}{(D+1)\log(2N)}\right).       \tag{1}
\]
In particular if the direction-curve degree is bounded or subpolynomial in \(N\), **this entire comparable-radius regular model cannot realize a polynomial independence saving** for any fixed \(\delta>0\), regardless of the choice or complexity of the regular weights.

The same conclusion holds for a union of such rational nonplanar curves, with \(D+1\) replaced by the sum of their individual degrees-plus-one, by assigning every label to one containing curve. Planar curve components in a fully affine-general-position direction stock have at most three labels each. For any fixed nonplanar real-analytic direction curve defined in a neighborhood of a compact parameter interval, there is likewise a finite constant number of cyclic parameter pieces (depending on the curve/interval), and therefore an \(\Omega(N/\log N)\) independence bound.

These are genuinely broader than the preceding smooth-cubic direction chart. They do not require nonuniform sampling to have any lower spacing bound, nor do they restrict the regular weights to be extreme, smooth, bounded, or random. The polynomial-saving obstruction concerns this class of direction supports plus the regular/near-shell transfer, not arbitrary inscribed 4-polytopes and not physical perturbation scales beyond the regime where the regular tetrahedralization is preserved.

## 1. A projective planar-coordinate Chebyshev test

First consider any differentiable space curve on an open parameter interval on which:

* \(x'(t)\ne0\), so \(x\) can be used as a monotone parameter;
* \(y_{xx}\ne0\), so the second derivative of \(y\) in that parameter has fixed nonzero sign;
* \(\det(u'(t),u''(t),u'''(t))\ne0\), where derivatives are in \(t\).

The determinant of the three derivatives in the \(x\)-parameter equals the determinant of the \(t\)-derivatives divided by \((x'(t))^6\). This follows from the upper-triangular chain rule with leading factors \(x', (x')^2,(x')^3\). In the \(x\)-parameter it is the elementary determinant \(y_{xx}z_{xxx}-z_{xx}y_{xxx}\), since the first coordinate is \(x\). Therefore
\[
        \frac{d}{dx}\left(\frac{z_{xx}}{y_{xx}}\right)
        =\frac{y_{xx}z_{xxx}-z_{xx}y_{xxx}}{y_{xx}^2}
\]
has fixed nonzero sign throughout the interval. In particular \(z_{xx}/y_{xx}\) is strictly monotone.

A nontrivial affine linear combination \(f(x)=a+b x+c y(x)+d z(x)\) cannot have four distinct zeros on that interval. If it did, applying Rolle twice would give at least two distinct zeros of
\[
 f''(x)=y_{xx}(x)\bigl(c+d\,z_{xx}(x)/y_{xx}(x)\bigr).
\]
This is impossible because the prefactor never vanishes and the quotient is strictly monotone, unless \(c=d=0\); in that case the nonzero affine function \(a+b x\) also cannot have four distinct zeros.

Hence every four distinct direction sites in this interval are affinely independent. As the four sorted parameters vary in the connected open ordered simplex, the affine determinant is continuous and never zero; its sign is constant. Thus every finite ordered sample in the interval has exactly the alternating cyclic rank-four affine chirotope (possibly globally reversed). This is the oriented-matroid condition, not just abstract equality of 3-polytope facet counts.

## 2. Only linearly many critical points for a rational curve

Clear the three rational coordinate denominators to a common nonzero polynomial \(Q(t)\) of degree \(E\le3D\). Then
\[
 x=P_x/Q,\qquad y=P_y/Q,\qquad z=P_z/Q,\qquad
 \deg P_x,\deg P_y,\deg P_z\le3D .
\]
If the common denominator's degree happens to be smaller than those numerator degrees, write \(E_0=\max(\deg Q,\deg P_x,\deg P_y,\deg P_z)\le3D\); all bounds below use \(E_0\). In the present spherical rational situation the bounded unit coordinates also force reduced regular real behavior near any real infinity, but no such fact is necessary for the degree argument.

A \(k\)-th derivative of a coordinate has a numerator of degree at most \((k+1)E_0\) over \(Q^{k+1}\). This follows inductively from the product-rule numerator \(N'Q-(k+1)NQ'\) at the next derivative.

None of the following three functions is identically zero for a nonplanar rational image:
1. \(x'(t)\), since a constant coordinate would put the image in an affine plane.
2. \(y''(t)x'(t)-y'(t)x''(t)\), since if identically zero then \(d(y'/x')/dt=0\) on a nonempty interval where \(x'\ne0\), implying \(y=\lambda x+\mu\) there and hence identically as a rational relation, making the image planar.
3. The torsion determinant \(T(t)=\det(u',u'',u''')\). If identically zero, use a nonempty interval with \(x'\ne0\) and nonzero second function. By the derivative computation above its vanishing implies \(z_{xx}/y_{xx}\) constant. Integrate twice to obtain \(z=\lambda y+\mu x+\nu\) on that interval, hence identically as a rational relation. Again planar, a contradiction.

The first function's numerator has degree at most \(2E_0\). The second has denominator \(Q^5\) before cancellation and numerator degree at most \(5E_0\). The third has denominator \(Q^{2+3+4}=Q^9\) and numerator degree at most \(9E_0\). Thus the union of all real zeros of \(Q\) and of the three nonzero numerators has cardinality at most
\[
                  E_0+2E_0+5E_0+9E_0=17E_0\le51D.
\]
It is a finite set of critical parameter values. A chosen label parameter at any of those values can contribute at most one label per value, since the labels have distinct direction sites. Parameters where the rational representation is undefined are not used. The complement of this finite set has at most \(51D+1\) open intervals. On each \(x'\) has no zeros, the formula \(y_{xx}=(y''x'-y'x'')/(x')^3\) never vanishes, and the torsion determinant does not vanish. Section 1 applies to every such class.

If the given direction curve uses a real-analytic (not necessarily rational) parametrization on a neighborhood of a compact parameter interval, the same nonplanarity implications follow by the real-analytic identity principle. All these nonzero analytic functions have finitely many zeros on the compact interval. The number of exceptional labels and cyclic subintervals is now a finite curve-dependent constant, and the same proof applies. No assertion about a uniform bound for an arbitrary \(C^\infty\) curve with infinitely many critical zeros is made.

## 3. Transfer the cyclic independence theorem to the largest class

Among at most \(51D+1\) cyclic classes choose one with at least \(m=\lceil(N-51D)/(51D+1)\rceil\) directions, and retain exactly \(m\) of those directions. Ignore the exceptional labels and all other classes. Every original designated lower regular tetrahedron of the full direction stock whose four labels lie in the chosen class remains a true lower regular tetrahedron in the induced restricted regular stock: its supporting affine plane remains strictly supporting after removing outside labels. All original lower hull genericity signs persist on restriction.

For \(m\ge4\) the chosen class is a cyclic 3D oriented matroid by section 1. Any triangulation of it is combinatorially a triangulation of the standard cyclic 3-polytope: the alternating primitive Radon partitions govern proper simplex intersections, and the oriented boundary faces are the same, so the same tetrahedron list meets the cyclic triangulation's intersection and union conditions. Equivalently use the classical oriented-matroid invariance of combinatorial triangulations, here with the explicit cyclic chirotope. For this triangulation the preceding persistent-graph dyadic cover theorem guarantees an independent subset on the \(m-2\) inner labels of size at least \(\lceil(m-2)/(4\lceil\log_2\max(2,m-2)\rceil+1)\rceil\). Use that subset as physical labels; it avoids any original surviving lower tetrahedron and omits the pole, so no true inscribed facet is wholly selected. Using this chosen \(m\) yields (1) and the stated explicit formula.

For a union of curves, assign each direction to one containing member, and apply the parameter partition independently within each nonplanar curve. A fully affine-general-position direction stock has at most three labels on any one affine plane, so each planar component is discarded at a cost of at most three labels. Choosing the largest remaining cyclic class gives the same bound with the total degree-plus-number complexity. In particular extending the number of curves subpolynomially does not evade the obstruction.

## 4. Independent exact rational-curve control

The companion Python replay uses six rational spherical curves obtained by inverse stereography of explicitly specified polynomial or rational planar parameter curves, including derivatives with actual critical roots and nonmonotone coordinates. It computes the three critical numerators and common denominator with exact rational symbolic differentiation, verifies their degrees against the displayed bounds, and isolates all real critical roots with disjoint rational intervals (exact Sturm isolation) to assign rational sampled parameters to the real complementary arcs, discarding an ambiguous sample inside any isolating interval. For each sampled arc it directly checks every tested four-direction affine determinant has its one nonzero common sign, independently of the derivative proof. On a representative sample from the largest arc it then uses arbitrary generic integer regular weights, enumerates actual lower tetrahedra by exact lifted determinants, reconstructs the associated persistent graph with the published predecessor/successor map, and applies/checks the dyadic cover on that actual lower inventory. This is finite corroboration of the rational degree and cyclic orientation arguments, not a numerical approximation of an analytic curve's torsion.

The theorem uses the companion persistent-graph dyadic result only after the exact oriented-matroid property is established. It is a new broad low-parameter-degree obstruction, not another assertion that arbitrary projected regular directions must be cyclic.

The native six-curve run (coordinate degrees 4–10) checked 50 critical real roots, 48 occupied complementary arcs, 222 rational sampled labels with zero exclusions, and 2,162 directly signed affine four-minors. On six representative cyclic arcs of total 61 labels, it independently checked 10,750 lifted regular support signs and 74 actual tetrahedra; all reconstructed persistent graphs and actual dyadic independent sets verified. The replay exited zero.
