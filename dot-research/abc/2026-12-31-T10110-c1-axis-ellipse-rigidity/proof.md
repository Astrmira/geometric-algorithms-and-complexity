# Local rigidity: no C³ map to ordinary 3D ball traces can preserve all axis-parallel ellipses

This is a new obstruction to a **single smooth pointwise lift** for the original three-dimensional spherical-net questions. It is not a claim about the existence of separate finite-stock realizations or approximate/margin-based reductions. It goes beyond the simple VC/ambient-dimension lower in 133, because axis-parallel ellipses do not have the full rotated-ellipse evaluation dimension.

## 1. Statements and quantifiers

Let U⊂R² be a nonempty open domain. There is no C³ map X:U→R³ such that for **every** nonempty axis-parallel open ellipse E with compact closure contained in U, there is an actual ordinary Euclidean open ball B_E⊂R³ satisfying
\[
                           X^{-1}(B_E)=E\quad\text{in }U .           \tag{1}
\]
The same statement holds for matching closed ellipses by closed balls. In fact no regularity or curvature assumption on X beyond C³ is needed; injectivity follows from the trace condition itself, by choosing a small ellipse in U containing one of two distinct parameter points but not the other.

There is a second local-family variant: if X is real analytic on a connected U, already preserving all ellipses in **any nonempty open four-parameter family** of genuine axis-parallel ellipses compactly contained in U is impossible. No injectivity assumption is needed in this variant either: distinct points on the boundary of the same permitted ellipse can be distinguished by a small affine-linear perturbation of its normalized polynomial (see section 3). That restricted distinctness is all the pencil argument requires.

All power tests here are single actual sphere powers with fixed positive leading coefficient (normalized to one); no arbitrary quadrics on the target space are allowed.

## 2. The two feature maps must have full span and a locally analytic/smooth dual correspondence

Use
\[
 \phi(x,y)=(1,x,y,x^2,y^2),\qquad
 G(x,y)=(1,X_1(x,y),X_2(x,y),X_3(x,y),|X(x,y)|^2).
\]
An axis-parallel ellipse is the negative set of \(q\cdot\phi\), where the x²,y² coefficients are positive, and its radius condition is strictly positive. Normalize the x² coefficient to 1. This is an open four-dimensional affine parameter chart of genuine ellipses; compact containment in a given open U is an open condition on an already compactly contained ellipse, by continuous center and semiaxis formulas. Write q for its five-component homogeneous coefficient vector in this normalization.

For the C³ full-family statement, first choose a nonempty open subdomain U_0 of U on which the linear span W of G-values has minimum dimension among all nonempty open subsets of U. Such a dimension is attained because it takes integers 1 through 5; select any connected open component or smaller open ball therein. Every nonempty open subset of U_0 then spans W: its span is contained in W, and cannot have smaller dimension by minimality. We can restrict attention to ellipses whose closures lie in U_0; every such ellipse is allowed in (1), and X still gives its exact traces there. For the analytic open-family variant, simply take W to be the span on the connected U; analyticity gives that every nonempty open subset spans W, because a linear functional annihilating G there annihilates it on U by the real analytic identity theorem. In either case the needed open-subset span property is established before choosing any ellipse.

At every parameter boundary point of any allowed ellipse, its actual associated sphere power vanishes. For an open ellipse this follows by continuity from approaching from the inside (negative power) and the fact the boundary point is not included; for a closed ellipse approach from the outside and use its membership. Boundary points lie in the chart interior by the compact containment hypothesis.

Choose a baseline allowed ellipse, and four distinct boundary points whose φ-values are linearly independent. Its four axis vertices suffice: axis-affine scaling/translation to the unit circle preserves the five-dimensional axis-quadratic polynomial space invertibly, and evaluations at ±e_1,±e_2 on that circle have kernel exactly the multiples of x²+y²−1. Thus the four rows are independent. For points in four sufficiently small disjoint open neighborhoods of those vertices, the four evaluation rows remain independent; their unique projective null vector, normalized by the x² coefficient 1, varies continuously (indeed smoothly by an invertible four-by-four linear system). The normalized solution exists near the baseline because the baseline null vector's x² coefficient is nonzero. The resulting ellipse remains genuine, compactly contained in U_0 (or in the original open-family domain), and in the allowed parameter family in the variant. In particular arbitrary sufficiently small four-point perturbations really do lie on one of the permitted ellipses.

Let r=dim W. If r≤4, use the open-subset span property to choose one G-value from each of the first r neighborhoods inductively outside the span of the preceding chosen values. They are independent and span all W. Choose the remaining boundary points arbitrarily in their neighborhoods. Their interpolating allowed ellipse must have a corresponding actual sphere power vanishing on those r G-values; hence its coefficient annihilates W and the power vanishes throughout the domain. This contradicts the strict negative inside the ellipse for open (or, for closed, the strict positive outside). Consequently r=5.

With r=5 choose four independent G-values from the four neighborhoods, by the same induction. Their allowed interpolating ellipse q_* supplies a baseline with **four** independent physical lift values on its boundary. In a small open four-parameter neighborhood of q_*, track these four boundary points smoothly: at each point the ellipse's parameter-space gradient is nonzero, so fix the coordinate whose other partial is nonzero and solve the boundary equation for that other coordinate by the implicit function theorem. The resulting G-values remain independent on shrinking the neighborhood. A corresponding actual sphere power must annihilate these four vectors. Its coefficient vector in the five coordinates of G has last coordinate 1 (the actual Euclidean sphere's leading quadratic coefficient), so this one-dimensional nullspace has a unique representative of last coefficient 1. The first four coefficients are obtained by an invertible four-by-four linear system: otherwise there would also be a nonzero null vector of last coefficient zero, impossible. Therefore
\[
              \psi:q\longmapsto (e,-2c_1,-2c_2,-2c_3,1)             \tag{2}
\]
is a well-defined C³ map into the affine chart of ball power coefficients, with actual ball center c and constant e. It is real analytic in the analytic variant. This constructs the smooth dual correspondence from four independent physical boundary evaluations, not by an assumption of smoothly chosen centers.

The map ψ is injective: equal normalized sphere coefficients give the same ball and hence by (1) the same compactly contained ellipse as a parameter set. Two such ellipses with equal sets have the same center/semiaxes, hence the same q normalized by the x² coefficient. The same reasoning applies to the allowed open-family variant. Thus at some point of this open parameter neighborhood the derivative of ψ has rank four. Otherwise let r'<4 be its maximum derivative rank, achieved at a point; a nonzero minor for that rank (or rank identically zero) gives a neighborhood of constant rank r' by maximality. The constant rank theorem gives positive-dimensional local fibers, contradicting injectivity. By the inverse function theorem restrict to a smaller open neighborhood on which ψ is a C³ diffeomorphism onto its image, in the respective four-dimensional affine coordinates.

## 3. Real ellipse pencils provide an open cone of line-preserving directions at every q

Fix any q in this last neighborhood. Its boundary has parametrization
\[
                    x=h+a\cos\theta,\qquad y=k+b\sin\theta,
                                 \quad a,b>0.
\]
The perturbing quadratic
\[
                    v_0(x,y)=(x-h)^2/a^2-(y-k)^2/b^2-q(x,y)/a^2
\]
has x² coefficient zero (q normalized by that coefficient 1), so is a tangent direction in the four-parameter affine chart. On the q ellipse it equals \(\cos2\theta\), with four simple zeros. For all tangent directions v in a sufficiently small open neighborhood of v_0 in this four-dimensional direction space, the restriction of v to the baseline boundary still has four simple zeros in four disjoint small angular neighborhoods: continuity in the coefficients gives opposite signs at the endpoints of each small interval, and uniform derivative continuity preserves the nonzero sign of its first angular derivative there. In particular q and v have four distinct genuine real transverse intersections inside the domain. For sufficiently small real τ, the line \(q+\tau v\) stays in our allowed ellipse parameter neighborhood; all its ellipses have those common boundary points because q and v both vanish there.

Any three distinct parameter points on the boundary of one allowed ellipse have independent G-values. Indeed their physical images are distinct. This follows from the global injectivity already proved for (1); for the open-family variant, any two such distinct points p_1,p_2 have zero q-power, and an affine-linear perturbation v with v(p_1)<0<v(p_2) (take a signed linear coordinate along p_2−p_1 about their midpoint) gives an allowed q+τv for sufficiently small τ>0. Its actual traces distinguish those points, so their images cannot coincide. This uses only the openness of the allowed coefficient family; it also works for closed traces by the strict signs. If those three images are not collinear, their first four affine coordinates already have independent homogeneous lifts. If they are collinear, use their three distinct real affine coordinates on that line: the physical squared norm on a nonconstant affine line is a quadratic with nonzero leading coefficient. Hence any affine dependence of the lifted triples would annihilate the univariate polynomials 1,t,t² at three distinct t, impossible (the Vandermonde determinant is nonzero). This proves the independence even in physical degeneracies.

By the exact boundary property, ψ(q+τ v) must annihilate the G-values of the three (or four) common points. The annihilator of three independent five-vectors has linear dimension two, and its intersection with the normalized last-coordinate-one affine chart is an affine line, if nonempty. In our case the intersection is nonempty, and injectivity ensures ψ(q+τv) is not constant. Thus ψ maps these small **real affine line segments** into affine line segments in the ball coefficient chart. This holds at every q for an open set of directions v; no assertion about arbitrary pencils without real intersection points is needed.

## 4. Differential line rigidity: ψ is locally an actual projective transformation

We give the full calculus step. Let z denote the four affine q coordinates and ψ the four nonconstant sphere coefficient coordinates, in a small open ball of the diffeomorphism neighborhood above.

For every z and every v in its open set of directions from section 3, \(\psi(z+\tau v)\) lies on a straight affine line for small τ. Hence
\[
                    D^2\psi_z(v,v)\wedge D\psi_z(v)=0.
\]
The coordinate two-by-two minors here are homogeneous polynomial functions of v, of degree three; vanishing on an open subset implies they vanish identically. Thus this collinearity holds for **all** v∈R⁴ at every z.

Because Dψ is invertible, the symmetric bilinear map \(B_z(u,v)=(D\psi_z)^{-1}D^2\psi_z(u,v)\) has \(B_z(v,v)\) collinear with v for all v. A direct polarization shows
\[
                      B_z(u,v)=\alpha_z(u)v+\alpha_z(v)u            \tag{3}
\]
for a linear covector α_z. Indeed set \(B(e_i,e_i)=2\alpha_i e_i\). For i≠j apply the collinearity to \(v=e_i+t e_j\) for all t. It first implies \(B(e_i,e_j)\) has no component outside these two basis vectors. Writing its coefficients A,B respectively, comparison of the e_j and t times e_i components gives \(B=\alpha_i\), \(A=\alpha_j\). This proves (3) in a basis and hence in all directions. The coefficients α_i are C¹ since ψ is C³ and Dψ invertible.

In vector notation put \(W_i=\partial_i\psi\); these four vectors are independent. Equation (3) gives the PDE
\[
                   \partial_j W_i=\alpha_j W_i+\alpha_i W_j.       \tag{4}
\]
Commute the j,k derivatives. Expanding both sides by (4) and collecting the three possible vector terms yields
\[
 (\partial_k\alpha_j-\partial_j\alpha_k)W_i
 +(\partial_k\alpha_i-\alpha_i\alpha_k)W_j
 -(\partial_j\alpha_i-\alpha_i\alpha_j)W_k=0.                       \tag{5}
\]
For distinct i,j,k, independence shows each coefficient zero. Since there are four coordinates, for every pair i≠k a distinct third index is available, giving all off-diagonal identities \(\partial_k\alpha_i=\alpha_i\alpha_k\) and closedness of α. With j=i and k≠i, (5) and the already proved off-diagonal identities force \(\partial_i\alpha_i=\alpha_i^2\) as well. Thus
\[
                      \partial_j\alpha_i=\alpha_i\alpha_j
                                \quad\text{for all }i,j.            \tag{6}
\]
On a smaller convex parameter ball the closed C¹ covector field is the differential of a C² function f (ordinary local Poincaré lemma, or integrate along radial segments and differentiate using symmetry of the partials). Set L=\exp(-f)>0. Then \(L_i=-L\alpha_i\) and (6) gives \(L_{ij}=0\), so L is affine. The product rule and (4) yield
\[
                          \partial_{ij}(L\psi)=0,
\]
since the two cross terms cancel \(L\partial_{ij}\psi\) and the second derivative of L is zero. Hence each component of Lψ is affine too. In these affine charts ψ is a ratio of affine coordinate functions with common nonzero affine denominator: it is locally the restriction of a **projective linear transformation**. Converting back to our two homogeneous five-coordinate orders, there is an invertible real five-by-five matrix M such that
\[
                            \psi(q)\sim M q                         \tag{7}
\]
on the chosen smaller neighborhood, where ∼ denotes proportionality. The matrix is invertible because ψ has invertible derivative there; a singular matrix would put its projective image in a proper projective hyperplane and its affine image in a subspace of dimension at most three locally. This proves (7) without appealing to an unproved projective incidence theorem for a partial family of lines.

## 5. The dual relation forces an impossible nondegenerate quadratic relation

Choose a q interior to the parameter neighborhood in (7), and a point on its ellipse boundary. There is a nonempty small open collar V of parameter-space points p about this point, contained in the chart, such that for every p∈V some q' in that neighborhood satisfies \(q'\cdot\phi(p)=0\): change only the affine constant coefficient of the fixed q by the small amount \(-q\cdot\phi(p)\). Remaining in the parameter neighborhood ensures a genuine permitted ellipse and that p is a true boundary point. For each such p, the set of q' in the neighborhood satisfying \(q'\cdot\phi(p)=0\) is a relatively open nonempty subset of the affine hyperplane given by that equation and the normalization q'_{x²}=1. Its homogeneous linear span is the full four-dimensional annihilator \(\phi(p)^\perp\): differences span the three-dimensional space with both zero constraints, and any one point of normalization one adds the fourth dimension. The two normalization constraints are independent because the constant component of φ(p) is one.

For all these q', the actual sphere coefficient ψ(q') annihilates G(p) by the boundary property. By (7), \(M^T G(p)\) annihilates the full span \(\phi(p)^\perp\), and is nonzero (M invertible, G first coordinate one). Thus
\[
                         G(p)\sim M^{-T}\phi(p)
                                       \quad\text{on }V.            \tag{8}
\]
No extension of (8) outside this open collar is necessary.

For every physical G-point the standard paraboloid homogeneous relation is
\[
                  G_0G_4-G_1^2-G_2^2-G_3^2=0.
\]
It is a nondegenerate quadratic form in five homogeneous variables: the 0,4 two-by-two block has rank two and each of the other three diagonal entries is nonzero. By (8), its pullback under \(M^{-T}\) is a nondegenerate quadratic form vanishing on φ(p) for every p in a nonempty open subset of R². Substitution of \(\phi=(1,x,y,x^2,y^2)\) gives a polynomial identity (zero on an open set). But the entire space of homogeneous quadratic forms vanishing on φ consists exactly of
\[
         \lambda(z_0 z_3-z_1^2)+\mu(z_0 z_4-z_2^2).                  \tag{9}
\]
To verify this, the 15 unordered quadratic products of the five coordinate monomials of φ yield 13 distinct affine monomials; the only duplications are x²=z_0z_3=z_1² and y²=z_0z_4=z_2². Hence the kernel of substitution is exactly the stated two-dimensional span. Every form (9) is degenerate: apart from the zero form it has the nonzero kernel vector \((0,0,0,\mu,-\lambda)\), since z_3,z_4 occur only through \(\lambda z_3+\mu z_4\). This contradicts the nondegenerate Lorentz-form pullback. The claimed impossibility follows.

## 6. Scope

The theorem forbids one C³ pointwise map that handles an entire continuous four-parameter axis-parallel ellipse family exactly on an open parameter domain (and with analyticity it forbids even one open parameter subfamily). It is a projective rigidity obstruction, not simply the VC obstruction for all rotated ellipses proved in 133. It explains why the minimal-dimensional full rotated ellipse Veronese bridge really requires a different ambient space and why even removing the rotation parameter need not allow a universal **continuous-domain exact smooth** three-dimensional sphere lift.

No claim is made that a single finite stock of axis ellipses cannot have a physical R³ ball realization; the map may depend on the stock, not extend smoothly across an open domain, implement only a special lower-bound witness subfamily, or approximate with strict margins rather than preserve every continuous boundary. In particular the existing finite ordinary-ball lower constructions and conditional short-bit/critical questions are untouched. An approximate, stockwise, or restricted-parameter reduction is not subject to this exact obstruction.

## 7. Independent controls

Native exact controls check the five-coordinate axis-quadratic evaluation relations, rank of four near-ellipse evaluation rows, genuine real transverse pencil intersection witnesses, three-point paraboloid independence even for collinear physical points, local projective derivative/line formulas for explicitly rational projective test maps, and the rank/degeneracy of (9) versus the physical five-coordinate Lorentz relation. These are finite algebraic checks of the ingredients; the impossibility itself is the rigorous local span, smooth correspondence and projective PDE argument, not numerical evidence about trying a lift.
