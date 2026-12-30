# Strengthening: every remaining simplex is a triangle plus an auxiliary edge

This addendum strengthens the blocker construction in proof.md. The rational ordinary five-polytope still has ratio arbitrarily near one, and all added auxiliary vertices are strict on every designated row facet. After making an auxiliary set whose vertex count is bounded independently of M, **every simplex facet has exactly three original vertices and two auxiliary vertices, the latter forming an exposed edge of the auxiliary polytope**. This is a partial completion, not absence of simplex facets.

## A. Make every original suffix interior; midpoint guards for every macro pair
Use the same macros, direction d, actual original labels \(A_{i,t}\), \(1\le t\le M\), rational distinct generic \(|u_i|<1/4\), and fixed M then \(\delta\downarrow0\). Add as auxiliary centers the two points \(A_{i,0},A_{i,M+1}\) for each i, evaluating the same tangent-lift formula. They are strict on every designated row support for δ small, by exactly the square calculation in the original proof, since neither suffix is a designated integer.

For every macro pair i,j set \(p=(p_i+p_j)/2\), \(e=p_j-p_i\), and choose perpendicular rational \(n'\ne0\). Add the ordinary moment point \(V(p)\) and two covariance points based at p with
\[
K^\pm=C e e^T\pm(e(n')^T+n'e^T).
\]
Choose rational \(C>1/4\) large enough that \(w^TK^\pm w>0\) for each designated macro-line normal w not perpendicular to e. These three points are STRICT on all designated supports: the ordinary squares at p are nonzero for sufficiently small δ (a line through p shifts nontrivially for any suffix t≥1); covariance is positive for nonparallel line directions and zero for parallel ones. This replaces the old two guards per long line.

Consequently every original contact in any supporting score q can be treated as an interior zero of its suffix polynomial (its immediate neighbors are stock points or auxiliary centers). For a simplex with any original vertex, normalize \(d^THd=1\) exactly as before; zero leading coefficient would expose an entire original fiber and be nonsimplex, negative impossible. The derivative argument yields \(q(p_i)=O(\delta^2)\), \(\partial_d q(p_i)=O(\delta)\) for every contacted original macro. For any two such macros, since q is nonnegative at the midpoint center,
\[
q(p)=\tfrac12(q(p_i)+q(p_j))-\tfrac14e^THe\ge0
\]
forces \(e^THe\le O(\delta^2)\). Nonnegative average of the two covariance scores gives
\[
\tfrac12(q(p_i)+q(p_j))+(C-\tfrac14)e^THe\ge0,
\]
forcing \(e^THe\ge-O(\delta^2)\). Their individual inequalities now force \(e^THn'=O(\delta^2)\). This is stronger than the previous argument requiring three distinct macros.

Use planar coordinates \(p+s e+r d\). The quadratic restricted to r=0 has second coefficient \(O(\delta^2)\) and values \(O(\delta^2)\) at the two contacted macros, so all of its coefficients are \(O(\delta^2)\). The r-linear coefficient has constant \(O(\delta)\) and s-slope \(2e^THd=O(\delta^2)\). The r² coefficient is 1. Thus q tends to the square of r. Any other contacted original macro must lie on the same old line for sufficiently small δ; otherwise pass to a fixed tuple along δ→0 and take its strictly positive limiting score at the other macro.

In scaled coordinates define \(Q_\delta(s,t)=\delta^{-2}q(p+s e+\delta t d)=A_\delta(s)+t^2+(a_\delta s+b_\delta)t\). Its coefficients are bounded and \(a_\delta=O(\delta)\). At a contact \((s,t)\), the neighboring suffix inequalities imply
\[
|2t+a_\delta s+b_\delta+2u_i|\le1.
\]
Hence two original contact suffixes differ by at most one for sufficiently small δ: twice their integer difference is at most \(2+2|u_i-u_j|+O(\delta)<3+O(\delta)\). Thus all original contacts involving at least two macros lie on a single old macro line and at at most two adjacent suffix values.

At least three original contacts in a simplex necessarily involve at least two macros because each macro's quadratic has at most two distinct zeros. In particular a simplex with five original labels would involve at least three macros on a long line, and is impossible by the generic determinant exclusion of proof.md, now for all suffixes including 1 and M. If the five suffixes agree, the true designated macro-line row facet contains ≥6 original vertices; otherwise use the same three determinant cases with fixed u before δ→0.

## B. A fixed-size zonotope kills four-original simplex candidates
For every possible pattern of four distinct labels with macro indices from the fixed stock and suffix offsets \(r_i\in\{0,1\}\), form the four rational points \(A_{i,r_i}\) using the same formula even if a suffix equals zero. Only consider collinear macro patterns (or include all, harmless). Their first two coordinates, the planar means \(p_i+\delta(r_i+u_i)d\), have a nontrivial affine relation \(\lambda\), found rationally:
\[
\sum_i\lambda_i=0,\qquad
\sum_i\lambda_i[p_i+\delta(r_i+u_i)d]=0.
\]
Take any such nonzero relation and put \(w=\sum_i\lambda_iA_{i,r_i}\). If w=0, the four points are affinely dependent. For a common integer suffix shift t0, translation on the planar Veronese lift is affine, carrying the tangent derivatives by its linear part. The linear part fixes every lifted direction with first two coordinates zero, because translation adds only linear-coordinate terms to the quadratic-coordinate differences. Thus
\[
\sum_i\lambda_iA_{i,t_0+r_i}=w
\]
exactly, independently of t0. It follows that any affinely independent four original vertices from this pattern have the fixed nonzero difference-space vector w. Record each nonzero w as a zonotope generator. There are at most \(16n^4\) such patterns; count independent M.

Let C be the convex hull of all auxiliary centers from §A, and Z the centered sum of segments in (i) the recorded nonzero w directions, (ii) all nonzero differences between pairs of auxiliary centers, and (iii) the five standard coordinate directions. Set \(G=C+\tau Z\) for \(\tau>0\) sufficiently small rational. All centers lie in G, and all vertices of G are strict on every designated facet, since centers were strict and the stock is finite. G is full dimensional. The number of G vertices is bounded by the number of centers times \(2^{\#\text{generators}}\), a bound independent of M (the positions, δ, u, and τ may depend on M). Form the final polytope as the hull of the original points and G. All original labels remain true vertices by their designated line intersections, and all the guard inequalities still apply, since the centers lie inside G.

For an affine supporting score, any exposed face of G is \(F_C+\tau F_Z\). If its dimension is at least two then it has **two linearly independent segment summands**. Indeed if \(F_C\) has dimension ≥2, select two independent differences between its vertices (all are centers); their generators in Z must be perpendicular to the exposing normal. If \(F_Z\) has dimension ≥2, it contains two independent generators by its zonotope description. In the remaining case both faces have dimension ≤1; to reach dimension ≥2 both must be nonparallel edges, and the \(F_C\) edge direction is included in Z, so \(F_Z\) then already has two independent generators. Thus the assertion holds universally.

## C. Simplex barycentric argument (does not assume auxiliary vertices survive)
If a global facet is a simplex, every genuine auxiliary vertex of that facet is also a vertex of the corresponding exposed face of G. For any nonzero segment summand w of this exposed face, at every such vertex the other endpoint of the translated summand is a point of the same exposed face, hence a point of the global simplex, differing by \(+w\) or \(-w\) after rescaling.

In a simplex, express w in homogeneous barycentric difference coordinates (sum of coordinates zero). A nonzero direction can be feasible from a vertex only when all coordinates other than that vertex's coordinate are nonnegative. There can be at most one such vertex for w (its unique negative coordinate) and at most one for \(-w\) (its unique positive coordinate). Therefore a single nonzero segment summand permits at most two auxiliary vertices in a simplex. If there are exactly two auxiliary vertices, every segment summand must be parallel to their joining edge, since all other barycentric coordinates of w must vanish. This reasoning concerns points of the simplex, not whether the flipped endpoints themselves are extreme in the complete hull.

Consequently a global simplex cannot have at least three auxiliary vertices, because then their exposed G face would have dimension ≥2 and a nonzero segment summand. With exactly two auxiliary vertices its exposed G face must have dimension one, as dimension ≥2 would give two independent summands, impossible. The two aux vertices are thus the endpoints of an exposed edge of G.

If a global facet simplex has four original vertices and one auxiliary vertex, §A makes their macro/suffix pattern one of the patterns in §B. Its four originals are affinely independent, so its generator w is nonzero, lies in their affine difference space and is perpendicular to the supporting normal. Hence the exposed face of G has a segment summand w. At the lone auxiliary apex of the simplex, translating by either sign of w is impossible inside the simplex: w has zero barycentric coordinate on the apex and sum zero on the other four vertices, so some original coordinate would become negative. Equivalently the affine slice through the apex parallel to the opposite simplex facet contains only the apex. This contradicts flipping the auxiliary segment summand.

Original-only simplices were already excluded in §A. The only remaining simplex facets therefore consist of **three original vertices plus the endpoints of an exposed auxiliary edge**. The proof does not require any non-extreme auxiliary point to become extreme, a necessary care in Minkowski completion.

## D. Ratio and open step
There are \(nM\) original vertices, every auxiliary point lies strictly off every designated row facet, and there are at most a fixed macro-dependent number of auxiliary vertices independent of M. Thus the same DHJ transversal lower bound from proof.md holds, with the parameter ζ now covering just actual auxiliary vertices. All simplex facets must contain an edge from the fixed-size auxiliary polytope, rather than merely touch a small exceptional vertex set. Eliminating these last mixed triangle-edge facets without a linear-in-M vertex cost remains open.

The addendum is a finite-generator 5D completion up to the triangle-edge case, not the full no-simplex theorem.