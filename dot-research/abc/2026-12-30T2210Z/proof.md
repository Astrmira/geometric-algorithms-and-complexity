# Ten moving equations: a genuine parabolic-surface extraction obstruction and a query-side slab projection bound

This note isolates the actual two-dimensional near-tangent mechanism that a complete ten-equation bare-first-mean proof must address. In particular, the newly established logarithmic net bounds on near-three-flat curves, two-plane neighborhoods, and small-diameter pieces cannot by themselves finish the general ten-equation problem: a bounded cover by precisely those pieces can fail even for an explicit genuine sphere surface with ten independent normalized equations.

This is an extraction-method obstruction, **not** a lower bound on the original strong nets. The unperturbed example actually has linear strong nets.

## 1. The essential real parabolic near-tangent family

Write \(\delta=s^3\), \(s\downarrow0\), and use the true spherical chart
\[
 x(t,y,z)=\frac{(2t,2y,2z,1-L)}{1+L},
                       \qquad L=t^2+y^2+z^2 .
\]
Consider arbitrary finite labels in the parameter box
\[
 s\le t\le2s,\qquad |y|\le s^2,\qquad |z|\le s^3 .                 \tag{1}
\]
This is an actual sphere construction, not a free lifted point set. The original main 11-witnesses.tex fixed basis of all fourteen quadratic restrictions in this chart is
\[
                 (1,t,W,tW,\operatorname{Sym}^2W)/(1+L)^2,
                         \qquad W=(L,y,z).
\]
Keep just \(1,t,L,y\) in this numerator list. All the other ten basis entries have absolute value \(O(s^3)\) uniformly on (1): \(z=O(s^3)\), \(tL=O(s^3)\), \(ty=O(s^3)\), \(tz=O(s^4)\), and every quadratic product of \(L,y,z\) is \(O(s^4)\) or smaller. Division by \((1+L)^2\) changes none of these estimates. These are ten fixed independent restrictions. Orthonormalize them using the fixed coefficient inner product; the fixed change of basis has bounded norm, so they give precisely ten actual normalized equations with residual \(O(\delta)\).

More generally this same construction works with \(t\asymp s\), \(s^2\gtrsim\delta\), \(s^3=O(\delta)\), \(|y|\lesssim\delta/s\), and \(|z|\lesssim\delta\), since \(y^2=O(\delta^2/s^2)=O(\delta)\). We use the simple equality \(\delta=s^3\) in the covering obstruction below.

An original normalized affine physical query has a bounded-coefficient numerator
\[
                  a+bt+cL+v y+w z
                   =a+bt+ct^2+v y+c(y^2+z^2)+wz .                \tag{2}
\]
The \(t,y\) coordinates remain genuinely free in (1); the last two scalar height ordinates \(y^2+z^2,z\) have size \(O(\delta)\). When the actual margin is \(\gamma\), their effects may be comparable to or larger than its allowance by the factor \(\delta/\gamma\). After quantizing the thin height ordinates, the common base score \(\ a+bt+ct^2+v y\ \) is still a **two-dimensional parabolic-cylinder** score, not a common univariate cubic score. The recent cubic-height pair lemma therefore cannot simply be applied to it. A proof treating all ten-equation stocks must accommodate this genuine family.

## 2. No bounded cover by the previously useful three types

Take \(z=0\) in (1), and let the continuum of actual labels be
\[
 \Sigma_s=\{x(sT,s^2Y,0):\ 1\le T\le2,\ -1\le Y\le1\}.
\]
Its projected parameter rectangle in \((t,y)\) has area \(2s^3\). The stereographic chart and its inverse are uniformly Lipschitz near this patch. Use normalized area on the fixed \((T,Y)\) rectangle as a probability measure on the physical patch.

**Proposition.** Fix in advance a bound on the number of pieces, a bound on their semialgebraic curve formats, and fixed constants in all the widths/diameters below. For sufficiently small \(s\), \(\Sigma_s\) cannot be covered by those many pieces of the following types, even in any mixture:

* sets of actual physical diameter \(O(\sqrt\delta)=O(s^{3/2})\);
* \(O(\delta)=O(s^3)\) neighborhoods of affine two-planes in \(\mathbb R^4\);
* \(O(\delta)\) neighborhoods of bounded-format semialgebraic one-parameter curves, even without requiring those curves to lie in affine three-flats.

The same holds for suitable finite actual samples from \(\Sigma_s\). Thus no uniform bounded cover of these three types can follow solely from the ten residual equations.

### 2.1 Diameter pieces

Any actual diameter-\(O(s^{3/2})\) piece has projected \(t\)-span \(O(s^{3/2})\). Its intersection with the parameter rectangle has area at most \(O(s^{3/2}s^2)\), a fraction \(O(s^{1/2})\) of the rectangle. This bound is uniform in the shape and location of the piece.

### 2.2 Bounded-format curves

Restrict a candidate curve to its part in a fixed-width-\(O(s^3)\) chart neighborhood of the parameter rectangle and \(z=0\); only this part can cover any patch label. Projection to the \((t,y)\) plane is a bounded-format semialgebraic operation with uniformly bounded Lipschitz constant on the relevant physical chart. The image has dimension at most one. By one-dimensional semialgebraic decomposition with fixed format, it has only boundedly many coordinate-monotone arcs and isolated points. Each such arc is in a rectangle of side lengths \(O(s),O(s^2)\), hence has length \(O(s)\) by its coordinate variations, uniformly, even if the curve coefficients vary with \(s\).

Its projected \(O(s^3)\) neighborhood therefore has area \(O(s\cdot s^3+s^6)=O(s^4)\): for instance cover every arc by \(O(1+s/s^3)\) disks of radius \(O(s^3)\). This is a fraction \(O(s)\) of the parameter rectangle. The argument includes curves not passing through the patch (their contribution may only be smaller). No assumption on parameter speed is used; only actual image length and bounded-format component counts matter.

### 2.3 Affine two-planes

For any affine two-plane \(P\subset\mathbb R^4\), its direction space has an orthogonal complement of dimension two. Intersect that complement with the three-dimensional coordinate subspace \(z=0\); it contains a unit vector \(a=(a_1,a_2,0,a_4)\). Thus one necessary condition for a patch label to lie at distance \(O(s^3)\) from \(P\) is
\[
                           |a\cdot x+b|\le C s^3                  \tag{3}
\]
for the corresponding affine constant \(b\). Multiplying by \(1+L\) and substituting \(t=sT,y=s^2Y,z=0\) gives the real polynomial
\[
 P_s(T,Y)=
    (b+a_4)+2a_1sT+2a_2s^2Y+(b-a_4)s^2T^2+(b-a_4)s^4Y^2 .      \tag{4}
\]
The Euclidean norm of this coefficient vector is at least \(c s^2\), uniformly in the plane: if \(|a_1|\) or \(|a_2|\) is bounded below, its respective linear coefficient suffices; otherwise \(|a_4|\) is bounded below, and at least one of \(|b+a_4|\) and \(|b-a_4|\) is at least \(|a_4|\). This also handles arbitrary affine constants of distant planes.

Normalize (4) by its coefficient norm. If the area fraction of (3) did not tend to zero uniformly over all planes, choose a sequence of violating planes and pass to a convergent subsequence of the normalized coefficient vectors on their unit sphere. The limit is a nonzero polynomial in \(T,Y\), hence its zero set in the fixed rectangle has two-dimensional measure zero. But the normalized tolerance in (3) is \(O(s^3/s^2)=O(s)\) (the chart denominator is bounded), so at every point off that zero set the indicators of the corresponding sublevel sets tend to zero. Dominated convergence contradicts the assumed positive limiting area fraction. Therefore every such plane covers a uniformly vanishing fraction, with no assumption on its orientation or limiting geometry.

Since each of the three kinds covers a uniformly vanishing fraction and only a bounded number is allowed, their union cannot cover \(\Sigma_s\) for sufficiently small \(s\).

### 2.4 Finite actual samples and the correct interpretation

For fixed \(s\), choose a finite \(O(s^3)\)-dense parameter grid in the rectangle, hence an \(O(s^3)\)-dense set of actual physical sphere labels. A cover of this finite sample by the indicated pieces would cover the entire continuum after enlarging every neighborhood width additively by \(O(s^3)\), or enlarging each diameter piece by a physical \(O(s^3)\) neighborhood. These enlarged pieces have the same indicated asymptotic bounds, so the uniform area contradiction applies for all sufficiently small \(s\). The actual ten orthonormal residual bounds from §1 remain valid on these finite samples.

This proves the stated finite-sample extraction obstruction. The sample with \(z=0\) lies **exactly in the affine three-flat \(x_3=0\)**. Its original affine-cap traces are three-dimensional affine halfspaces on those labels; their strong nets are linear. The obstruction thus has nothing to do with an established superlinear lower bound at the ten-equation first mean. It only says that a proof by forcing a bounded union of curves/two-planes/diameter patches cannot cover all ten-equation shapes. The general thin-height extension of this two-dimensional parabolic surface remains the genuine test model.

## 3. A complementary query-side bound for a general thin affine slab

A useful partial bound localizes the difficult queries even without the rank restrictions. Write actual physical slab coordinates as \(X=(u,z)\in\mathbb R^3\times\mathbb R\), with \(|z|\le\delta\) after centering. An original affine query has normalized spatial score
\[
                        a\cdot u+c z+b,\qquad \|(a,c)\|=1 ,
\]
separated by the actual margin \(\gamma>0\). Put \(E=\max(1,\delta/\gamma)\).

### 3.1 Queries with non-small projected normal

For a query with \(\|a\|\ge\beta>0\), choose the actual shear
\[
                       v=\frac{c\,a}{\|a\|^2},\qquad
                        u'=u+v z.
\]
The score \(a\cdot u'+b\) exactly equals the original score. Such \(v\) lies in a cube of radius \(1/\beta\). Round each coordinate to a fixed grid of step \(c_1/E\) with sufficiently small absolute \(c_1\). The score change is at most \(\|a\|\,\|v-v_{\rm grid}\|\,|z|\le\gamma/4\), uniformly on the true slab. There are \(O((1+E/\beta)^3)\) grid shears. For each fixed shear the auxiliary projected stock lives in \(\mathbb R^3\) and the traces are affine halfspaces, so their hereditary depth-\(L\) shallow-pair bounds are \(O_L(n)\). Sum over shears before using the main 11-paired.tex pair-count argument. The resulting original-label net for these queries costs
\[
                        O(R\ln(2+E/\beta)).
\]
In particular \(\beta=E^{-A}\) for any fixed \(A>0\) gives \(O_A(R\ln(2+E))\). This is a query-side projection and uses only finitely many shear choices; it does not round the data-height coordinate into \(E\) separate nets.

### 3.2 Queries whose projected score variation is at most the slab width

Let \(D_u\) be a bound on the diameter of the projected \(u\)-stock and translate \(u\) by a fixed projected reference point. For queries with \(\|a\| D_u\le C\delta\), their three rescaled coefficients \(D_u a\) have magnitude \(O(\delta)\), the normal coefficient \(c\) is bounded by one, and the centered constant of every nontrivial trace has magnitude \(O(\delta)\) (all variable score terms are bounded by \(O(\delta)\)). If \(D_u=0\), drop its constant coordinate contribution. Round the rescaled coefficients and constant to step sufficiently small fixed multiple of \(\gamma\), and round \(c\) to step \(c_2/E\). The original signs survive. There are \(O((1+E)^5)\) such coefficient choices; the finite-query net estimate gives \(O(R\ln(2+E))\).

Together these two independent bounds leave only near-normal tests with simultaneous conditions
\[
                         \|a\|\ll E^{-A},\qquad
                         \|a\|D_u\gg\delta
\]
as a potentially expensive direction regime in a thin slab. They may have a very long intermediate coefficient scale range when \(\gamma\) is arbitrarily precise relative to \(E\). The rank-four parabolic model of §1 is a concrete candidate on which this remaining near-normal regime needs further analysis. We do not infer a complete width-\(\delta\) slab net bound from the two partial estimates.

## 4. Independent exact controls

Three real rational sphere banks use \(s=2^{-4},2^{-8},2^{-12}\), with 1,089 actual surface grid labels each and 434 additional actual thin-height labels with \(z=\pm s^3\) in each bank. They verify the exact sphere identity and all ten discarded raw basis columns at \(O(s^3)\): altogether 45,690 exact residual comparisons. Five different actual plane normals at each scale test the rescaled nonzero-polynomial condition. Simple actual tangent/horizontal plane probes, a necessary great-circle-curve band, and physical diameter balls exhibit the vanishing covering fractions; the fixed finite grid examples are illustrative controls, not an empirical proof of the uniform continuum obstruction.

An additional 25-label actual rational sphere stock in a physical \(\delta\)-slab tests four shear projections (with widely varying projected-normal sizes). All 100 exact score-approximation bounds and 200 margin-separated original-sign comparisons succeed. The analytic finite-grid projection argument, not these particular witnesses, gives the query restriction theorem.

Dependencies: main 11-witnesses.tex fixed true spherical evaluation basis; 11-paired.tex paired-projection counting lemma; recently frozen cubic-height and angular four-anchor theorems. No NP/B2/Q2/Q7 claim is involved.
