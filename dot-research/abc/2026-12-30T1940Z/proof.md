# Direct cubic moment-curve macro supports and sharp strict rank-one kinetic events

This supplies an alternative rank-one physical macro architecture to the earlier flattened quartic tangent construction. Every pair of distinct real points on the ordinary cubic moment curve admits a unique true finite empty sphere tangent to both curve directions. Its normal coefficient path is a strictly convex angular curve, and the sharp number of strict simple three-label events in a local bank remains (k−1)(k−2), despite now having quartic rather than quadratic dependence on the other macro parameter. The actual 3+1 transfer formula has a necessary additional third-order norm term. The result permits genuine reciprocal facet families without flattening ambient Euclidean geometry; it is not a polynomial-saving solution for the full C6 problem.

## 1. A literal empty sphere tangent to any pair on the cubic moment curve

Let
\[
P(t)=(t,t^2,t^3),\qquad V(t)=P'(t)=(1,2t,3t^2).
\]
For distinct a,b put S=a+b and P_0=ab, and define the power along the curve by
\[
F_{a,b}(t)=(t-a)^2(t-b)^2\left[t^2+2St+1+3S^2-2P_0\right].
\]
Its t^6, t^5, t^4 coefficients are exactly \(1,0,1\). Hence it is the restriction of a unique ordinary sphere power of form
\[
\Phi_{a,b}(X)=\|X\|^2+L_{a,b}\cdot X+C_{a,b} ,
\]
since \(\|P(t)\|^2=t^2+t^4+t^6\) and the remaining coefficients t^0..t^3 can be set by the four affine coefficients. Its two distinct contact points imply a strictly positive radius. The bracket's discriminant is
\[
4S^2-4(1+3S^2-2P_0)=-4(1+2(a^2+ab+b^2))<0.
\]
Thus the sphere power is strictly positive on every other curve point, and both zeros are double, giving tangency to the corresponding curve tangent directions. Uniqueness of the two-point/two-tangent sphere power follows alternatively because the restriction of a difference of two candidate powers is a cubic with two distinct double roots, hence identically zero.

All formulas use the literal Euclidean moment curve; no transverse flattening or asymptotic approximation to a different lift is assumed.

## 2. True local rank-one reciprocal facets

At each of a finite stock of distinct macro parameters u, choose increasing horizontal labels x and any finite transverse coefficient data \(B_u(x)\in\mathbb R^3\) (e.g. along second and third coordinate axes). Actual local sites are
\[
X_{ux}=P(u)+\lambda x V(u)+\lambda^2 B_u(x),\quad \lambda>0 .
\]
For a macro pair u,v put \(g_u=\nabla\Phi_{u,v}(P(u))\) and
\[
h_u(x;u,v)=\|V(u)\|^2x^2+g_u\cdot B_u(x).
\]
If \((a,b)\) is a strict lower edge in this local bank, and \((c,d)\) is a strict lower edge of the target bank \(h_v\), then their two-plus-two contact is a strict empty sphere and hence a true tetrahedral facet of the inscribed four-polytope for sufficiently small λ. The proof solves the actual four contact linear equations for the affine coefficients of the power. Subtract each within-macro pair and divide by its λ-scaled abscissa gap. The limiting equations are exactly the two-value/two-tangent macro equations, nonsingular by the cubic restriction argument in §1. The actual normalized coefficients converge; every third macro retains strict positive limiting gap. At each contacted macro, subtract local interpolation through the pair and divide by λ²; the limit is exactly its strictly positive h chord residual against all other labels. This proves the physical support and affine independence of the actual four sites. A single λ works for any designated finite collection of pairs and strict edges. No completeness assertion for unpredicted facets is implied.

For a fixed source macro a, transverse coordinate components of \(g_a\) computed from the coefficients above are, as functions of target b,
\[
\begin{split}
g_2(a,b)&=3a^4+12a^3b+15a^2b^2+3a^2+
12ab^3+4ab+3b^4+b^2-1,\\
g_3(a,b)&=-2(a^3+3a^2b+3ab^2+a+2b^3+b).
\end{split}
\]
The first component is uniquely determined by \(g_1+2ag_2+3a^2g_3=0\). In particular taking B in the second/third coordinates is already sufficient to access both normal degrees of freedom.

## 3. The fixed-source normal curve is strictly convex and sweeps one full angular circle

For any real a,
\[
\frac{d g_3}{db}=-2(3a^2+6ab+6b^2+1)<0,\qquad
\frac{dg_2}{dg_3}=-(2a+b),\qquad
\frac{d^2g_2}{dg_3^2}>0.
\]
The first inequality holds since the quadratic in parentheses has positive minimum; as b tends to ±∞, g3 tends to ∓∞. Thus \((g_2,g_3)\) is a strictly convex graph \(g_2=f_a(g_3)\) on the entire real g3-axis. Its g2 component grows with positive quartic leading coefficient, and \(f_a(y)\) grows superlinearly as |y|→∞.

At the unique parameter with g3=0, g2 is strictly negative. To prove it, the zero of strictly decreasing g3 depends continuously on a. The two components can never vanish simultaneously: for distinct a,b that would make the entire gradient at a zero, impossible for its positive-radius tangent sphere. At b=a the same polynomial formula has fourth-order zero at P(a), so a zero-radius sphere power \(\|P(t)-P(a)\|^2\), with its nonzero t−a second-order term, cannot be that power either. At a=0 the g3 zero is b=0 and g2=−1; the sign is consequently negative for every a. In particular the origin lies strictly in the epigraph of each graph f_a.

Convexity gives every tangent intercept
\[
g_2-\frac{dg_2}{dg_3}g_3\le f_a(0)<0 .
\]
Hence the derivative of the polar angle is strictly positive, since
\(g_2 g_3'-g_3 g_2'=g_3'(g_2-(dg_2/dg_3)g_3)>0\).
Both ends b→±∞ approach the positive g2 axis from its opposite sides (quartic g2 dominates cubic g3). It follows that the normal direction parameter is a one-to-one orientation-preserving sweep of the angular circle minus that one limiting ray; real b compactifies to that circle with b=±∞ identified. This is an exact global property, not just local curvature.

## 4. Sharp strict simple local event count

For any three distinct ordered local horizontal labels x<y<z, the secant residual of h_y below the x,z chord has form
\[
R_{xyz}(b)=c_0+c_1g_2(a,b)+c_2g_3(a,b),\qquad
c_0=\|V(a)\|^2(y-x)(y-z)<0 .
\]
Consider its strict-positive set on the angular circle. Because c0<0, positivity requires \(c_1g_2+c_2g_3>-c_0>0\), so its directions lie in a strict semicircle. It is also a **single arc**, or empty: in the g3 coordinate a negative coefficient c1 makes the function strictly concave with negative tails, giving an interval; c1=0 gives a halfline or empty; a positive c1 makes it strictly convex with positive tails, negative at g3=0 (because f_a(0)<0), giving two real tails joined at the compactifying positive g2 ray. These statements also cover degenerate empty or tangent-superlevel cases by using strict positivity; c1=c2=0 is identically negative. For c1=0 the limiting ray may be a boundary endpoint, not an interior point. Every resulting arc occupies at most a semicircle.

For a fixed long local pair x<z, the conditions that all intervening labels have strictly positive residual are an intersection of these arcs. Such an intersection is connected on the circular parameter whenever nonempty: choose any common point as angular origin; each arc containing it lies in a consistent (−π,π) chart because its length is at most π, reducing the intersection to intervals. Thus there are at most two circular boundary points at which a particular long edge can be created or destroyed by a middle label.

Precisely, at a strict simple lower triple event x,y,z, the residual of y is zero with nonzero derivative and every other label lies strictly above that support line. In a neighborhood all outsider comparisons stay strict. On one side the long edge xz is exposed and y is above its line; on the other side y is below it and local edges xy,yz are exposed. The event therefore gives one boundary point of the internal-label strict-positive intersection for xz. Each nonadjacent local pair receives at most two such charges, with no need to assume other nongeneric events absent or all times distinct. With k labels, there are \(\binom{k}{2}-(k-1)\) long pairs, proving the sharp candidate bound
\[
E_{\rm simple}\le(k-1)(k-2).
\]
The excluded target parameter b=a is harmless: the formal angular bank extends across it, and actual distinct macros simply omit that parameter.

### Attainment by a direct quartic bank

At source a=0 we have \(\|V(0)\|^2=1\), \(g_2=-1+b^2+3b^4\), \(g_3=-2b-4b^3\). Start with any canonical quadratic bank
\[
H_x(v)=x^2v^2+\beta_x v+\gamma_x
\]
from the earlier exact attaining family \(x=16^i\) (allow a common positive normalization) \(H_x(v)=x^2(v-x)^2\), and translate v positively so that its finitely many designated event times are nonzero. At a rational small δ set the transverse source data
\[
B_{0,2}(x)=x^2-\delta^2\gamma_x,\qquad
B_{0,3}(x)=\delta\beta_x/2,\qquad B_{0,1}(x)=0,
\]
and substitute target macro parameter \(b=-\delta v\). By direct expansion,
\[
\delta^{-2}h_0(x;0,-\delta v)
=H_x(v)+\delta^2(3x^2v^4-\gamma_xv^2+2\beta_xv^3)-3\delta^4\gamma_xv^4.
\]
This is a literal quartic kinetic bank. It converges coefficientwise (also in first derivatives on bounded time intervals) to H. Every specified simple root with all other secant outsiders strict persists as a nearby real simple root for sufficiently small δ, retaining all strict signs and distinctness. They give \((k-1)(k-2)\) actual strict events in the moment-curve normal bank. The bound in §4 excludes any additional distinct strict simple events beyond this sharp count. The coefficient data are rational, while the actual root target macro parameters can be algebraic. Both positive time shift and δ>0 ensure no target equals source macro a=0.

## 5. Actual 3+1 slope transfer with the indispensable third-order norm term

For a general macro pair u,v on this direct curve, suppose the source bank has a strict simple flat triple a,b,c and target bank will be chosen below. Write \(\Delta\) for the fixed source secant residual operator at b between a,c. Define derivatives \(R_u,R_v\) of its local residual when varying the two **sphere parameters** but keeping the actual source location \(P(u)\), its tangent \(V(u)\), and all local B data fixed:
\[
R(\tilde u,\tilde v)
=\Delta[\|V(u)\|^2 x^2+\nabla\Phi_{\tilde u,\tilde v}(P(u))\cdot B_u(x)] .
\]
At the base \(R(u,v)=0\), and source simple event assumption is \(R_v\ne0\). Let \(s_u\) be its flat chord slope, and \(\kappa_u=F_{u,v}''(u)>0,\ \kappa_v=F_{u,v}''(v)>0\). Define
\[
J=2\Delta[xV(u)\cdot B_u(x)],\qquad
s_*=-\frac{\kappa_v}{R_v}\left(\frac{s_u}{\kappa_u}R_u+J\right).
\]
The target singleton must uniquely minimize \(h_v(d;u,v)-s_* d\). If this holds, the source triple and that singleton are a strict actual tetrahedral facet for sufficiently small λ. One can choose arbitrary strict target heights satisfying the condition, then choose B coefficient data realizing those values (the macro gradients' two transverse components are not both zero).

Proof: solve the actual four affine coefficient equations of the sphere power, using the source two-contact difference divided by λ(c−a), source secant residual divided by λ², and the values at the two macros. The limiting homogeneous affine differences preserving the two macro values are a two-dimensional space with basis \(\partial_u\Phi_{u,v},\partial_v\Phi_{u,v}\): they vanish at the two macro points and their tangent derivatives at u,v are respectively \((-\kappa_u,0),(0,-\kappa_v)\), by differentiation of the double-root constraints. The source tangent condition kills the first basis coefficient; the source secant condition kills the second by \(R_v\ne0\). Thus the scaled linear system has nonsingular limiting matrix. Its actual coefficients are analytic in λ near zero. Write \(\Phi_\lambda=\Phi_{u,v}+\lambda L+O(\lambda^2)\).

The local substitution expansion is exactly
\[
\begin{split}
\Phi_\lambda(P(u)+\lambda xV+\lambda^2 B)
={}&\Phi_\lambda(P(u))+\lambda x\nabla\Phi_\lambda(P(u))\cdot V\\
&+\lambda^2[\|V\|^2x^2+\nabla\Phi_\lambda(P(u))\cdot B]\\
&+2\lambda^3 x V\cdot B+\lambda^4\|B\|^2.
\end{split}
\]
Differentiation of the scaled contact equations gives L zero at both macros, L's tangent derivative at u equal to \(-s_u\), and its source linearized secant residual plus J equal to zero. Hence
\[
L=\frac{s_u}{\kappa_u}\partial_u\Phi_{u,v}
-\frac{s_u R_u/\kappa_u+J}{R_v}\partial_v\Phi_{u,v}.
\]
Its target tangent derivative is \(-s_*\). Subtracting the target singleton power and dividing by λ² yields precisely its strict supporting-line residual with slope s_*. All source outsider comparisons have strictly positive leading secant residuals and all third macros have strictly positive original macro power. Thus every outsider is strictly excluded and contact independence follows from the nonsingular actual linear system.

Similarly, for a target strict edge with slope \(s_v\), the source flat-block 2+2 comparison at the omitted middle source label (using long source edge ac) has first residual coefficient
\[
J+R_u s_u/\kappa_u+R_v s_v/\kappa_v
=R_v(s_v-s_*)/\kappa_v.
\]
The two short source alternatives ab,bc have the opposite residual sign at their omitted source endpoint by exact secant interpolation. This supplies the same strict threshold alternatives as in the flattened model, but **J cannot in general be dropped**. In the sharp source a=0 construction B is transverse to \(V(0)=(1,0,0)\), so J=0 there. At other source macros the norm term generally matters. Likewise \(R_u\) differentiates the sphere coefficients at a fixed actual source site, not the gradient evaluated at a moving source point.

For the sharp finite event family, choose one target macro for each event, with three local labels z=1,2,3 and heights \(h_v(z)=(z-2)^2+s_*z\), making singleton 2 unique. The macro sphere tangency proof gives strict positive gap at all other target macros, so one small λ suffices for every actual designated event facet. After fixing this micro scale one may approximate the real algebraic site data rationally without losing strict facets. This is a true inscribed four-dimensional construction via inverse stereographic mapping, though it makes no claim about all target-target facets or the full independence ratio.

## 6. Exact independent physical replay

The replay verifies 26 direct moment-curve macro pairs and 124 literal macro power checks, including negative, positive and nearby macro parameters; all distinct two-contact tangencies are exact. Two separate rational finite reciprocal 2+2 stocks have 42 total actual sites and 110 strict actual facets with 2,400 integer cofactor support comparisons; ten source nonadjacent pair exposures demonstrate nontrivial local choices. For the sharp direct quartic bank (k=5,6,7), it forms its exact polynomial coefficients and brackets all 62 designated simple event roots by exact rational bisection, with strict derivative intervals and all 204 exact outsider residual intervals. Only fixed finite data are involved, so the small normal-curve δ is chosen before λ (max dyadic exponent 28).

The same replay then approximates the actual algebraic targets by rational midpoint event brackets, sets rational target B coefficients using the above transfer slope (J=0 at source 0), and tests every designated physical tetrahedron by integer affine cofactors at literal λ=2^{-100}. All three actual physical stocks pass, with 204 site labels, 62 true strict simultaneous 3+1 facets, and 4,722 exact support comparisons. This finite rational check asserts only fixed-scale physical supports; exact irrational event equations at the limiting macro parameters are supplied by the analytic root persistence argument, not reconstructed from the rational approximants.

**Limits of the new architecture:** it gives a clean curved normal sweep, sharp event count and direct physical transfer without transverse flattening. It does not itself make event-hypergraph or full polytope independence sublinear, and does not remove the need for new global combinatorial/geometric design. In particular only predicted facets, not the exact complete full cross-macro inventory, are certified here.
