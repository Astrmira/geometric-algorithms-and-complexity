# Every full-grid quadratic lift preserves a positive independent fraction under projection

This is a separate obstruction to reducing the dimension of the five-dimensional square-root grid in Chapters 13–14. It covers **every affine projection**, rather than only the fixed projection dropping x² or those original lines with at least five specified contacts. It is a result for a dense full integer grid; it does not apply to the sparse random subset used in the monograph's genuine polynomial-rate construction.

Let q,M≥6 and let
\[
 V_{xy}=(x,x^2,Y,xY,Y^2),\qquad Y=y+\lambda\sqrt{x},
 \quad x=1,\ldots,q,\ y=1,\ldots,M .
\]
Take S to be all labels in the central intervals [1+(q−1)/4,1+3(q−1)/4] and [1+(M−1)/4,1+3(M−1)/4] that lie in one fixed parity class (choose the largest of the four classes). For every sufficiently small λ>0 the following holds, uniformly in the map: **under any affine map into R⁴ for which the resulting qM images are distinct vertices of a full-dimensional polytope P, no facet of P is wholly contained in S.** In fact the same conclusion holds for any face of dimension at least two, and any target dimension ≥3, provided the image labels are still distinct vertices and a nonzero pulling-back support is used. We get
\[
                    \alpha(P)\ge |S|= (1/16+o(1))qM
\]
as both q,M grow. We do not assert inscribability, nor exclude improving the monograph's four-dimensional construction by some other method.

## Uniform quantitative obstruction to three noncollinear interior contacts

Every affine support pulled back under such a projection is a quadratic Q(x,Y) in the full six monomials 1,x,Y,x²,xY,Y². Normalize its coefficient sup norm to one. It is nonnegative on all lifted labels and zero on its contact labels. The same argument therefore applies to *any* such nonzero quadratic, regardless of the affine map.

Put L=1+q+M and ε=λL³ for λ≤1. At each integer grid label,
\[
        |Q(x,Y)-Q(x,y)|\le
         \lambda\sqrt{x}(1+x+2y+\lambda\sqrt{x})\le\epsilon .
\]
We write Q₀(x,y)=Q(x,y), i.e. evaluate the same coefficient polynomial at the original grid. Thus Q₀ is at least −ε everywhere and has absolute value at most ε at each contact.

Take two distinct contacts a,b from S. The central halves ensure (3a−b)/2 is still in the full grid, and parity makes it and (a+b)/2 integer labels. Restrict Q₀ along their line to g(t)=Q₀(a+t(b−a)), a quadratic with coefficient h on t². We have
\[
 g(1/2)=\tfrac12(g(0)+g(1))-\tfrac14h,\qquad
 g(-1/2)=\tfrac32 g(0)-\tfrac12 g(1)+\tfrac34 h .
\]
Since g(1/2),g(−1/2)≥−ε and |g(0)|,|g(1)|≤ε, these imply −4ε≤h≤8ε and |g(1/2)|≤3ε. In particular Q₀ is uniformly small at each midpoint between two selected contacts.

If three selected contacts a,b,c are noncollinear, they and their three pairwise midpoints are unisolvent for planar quadratics: in affine coordinates given by the triangle, a quadratic vanishing at those six points vanishes identically on each of the three edge lines, hence is identically zero (a nonzero quadratic cannot be divisible by three distinct linear forms). The six-by-six evaluation matrix on our full monomial list has integer entries of absolute value ≤L² and nonzero integer determinant. Each entry of its inverse is ≤120L^10 in magnitude by cofactors. The upper bound 3ε on values at these six nodes forces every normalized coefficient to have absolute value ≤2160 L^10 ε. Consequently
\[
                       0<\lambda\le \frac1{5000L^{13}}
\]
makes that impossible. With this explicit bound, any nonzero support whatsoever, not just one in a prescribed projection subspace, can have selected contacts only on one original line. No asymptotic compactness or genericity is needed for this step.

## Each wholly selected supported line contains at most two contacts

Consider a support all of whose contact labels lie in S and whose contact set has at least three points. The preceding result puts them on a common line. Write w for its primitive integer direction vector. Differences of distinct selected labels along the line are nonzero **even multiples** of w, since the labels have the same coordinate parities and w has some odd coordinate. Because the selected labels are in the central halves, the components of w are at most half the corresponding coordinate span of those halves. It follows that every selected label z on this line has both primitive neighbors z−w,z+w within the full grid. Both neighbors have different parity from z, and hence lie outside S. The true support score at each of those neighboring points is strictly positive, since all labels are assumed vertices and the face contact set is contained in S.

For a nonvertical line write y=ax+b and put u=√x. The restriction of the support to the lifted line is a polynomial of degree at most four in u, using x=u²,Y=a u²+b+λu. For a vertical line it is a polynomial of degree at most two in y. It cannot vanish identically, because the neighboring grid labels have strictly positive scores. Each selected zero is bracketed by two strictly positive neighboring values, and so costs at least two roots counted with multiplicity inside that bracket (an odd total multiplicity would reverse the endpoint signs). Brackets of different selected labels on the same line have disjoint interiors because those labels are at least two primitive steps apart. At most two selected contacts are possible for the nonvertical degree-four restriction, at most one for the vertical degree-two restriction. This contradicts a face of dimension at least two needing at least three vertices. In particular no four-dimensional facet is wholly selected.

The assumption that every label is an actual vertex is deliberate: if some omitted label is in the interior of the hull's face, its zero score does not necessarily imply any omitted *vertex* on that face. This theorem applies to every projection preserving all labels as distinct vertices, even varying the projection with λ, but not to projections followed by discarding nonextreme labels and changing the normalization of independence.

A projective map with a single affine chart whose homogeneous denominators have the same nonzero sign on all labels is equally covered, by the same pullback of a homogeneous support (normalize the sign to make all scores nonnegative). Arbitrary chart-dependent sign changes are not covered.

The exact replay independently checks the six-point integer interpolation matrix and primitive-neighbor brackets on multiple full grids, and tests candidate all-selected facets in multi-quadratic exact arithmetic for several rank-four projections. This uses no numerical tolerance or finite-denominator approximation to infer the general statement.