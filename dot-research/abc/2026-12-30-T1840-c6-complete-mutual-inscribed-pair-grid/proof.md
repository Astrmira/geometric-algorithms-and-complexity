# Complete mutual pair programming on a single trigonometric inscribed macro skeleton

## Main theorem

Let k≥3 and m=choose(k,2). There is a rational inscribed 4-polytope with N=km vertices organized into m disjoint macro groups G_r, indexed by unordered pairs r of a k-label alphabet; each group contains one micro vertex for each alphabet label. For **every two distinct macro groups r,g**, the four vertices consisting of the two micro labels of g in G_r and the two micro labels of r in G_g form a genuine strict supporting tetrahedral facet. Thus the complete mutual pair-code graph, not just a bipartite or one-source star, is physically realized. One may make the whole polytope simplicial by sufficiently small rational perturbation on S³ preserving all designated facets.

In particular every group has its entire local pair set exposed across its opponents except its own (absent self-partner). The proof actually constructs strict local exposure parameters for all pairs, including the unused self-code. This is a positive, simultaneous local programming theorem. It does not establish the original polynomial independent-number upper bound: the present designated constraints alone give only a constant-factor saving. Both the two-sided symmetric and asymmetric star versions are additionally checked as independent alternative geometric realizations.

## 1. Every ordered micro pair appears on one fixed parabola of normal parameters

Take any finite positive micro abscissae b_0<...<b_(k−1) with b_(i+1)≥4 b_i. Put
\[
 h_t(z)=z^2(1-tz/2)^2=z^2-tz^3+\tfrac14t^2z^4.
\]
The corresponding local normal parameter path is the same parabola w(t)=(t,-t²/4) for the entire stock. For a=b_i<c=b_j, set
\[
 t=\frac{2}{2a+c+\sqrt{a(a+2c)}},\qquad
 d=c+2a+2\sqrt{a(a+2c)}.
\]
Then h_t(z) minus its tangent affine function at a has the exact factorization
\[
 h_t(z)-h_t(a)-h'_t(a)(z-a)
       =\frac{t^2}{4}(z-a)^2(z-c)(z-d).
\]
Indeed the division by (z-a)² gives (t²/4) times a quadratic with sum of roots 4/t−2a and one root c; the chosen t is precisely the corresponding small quadratic root. The displayed d is strictly greater than c and at most 3c because a/c≤1/4. Every other sample is either strictly below c (both last factors negative) or at least 4c>d (both positive). All other factors are nonzero away from a. Hence the pair a,c is a strictly exposed lower-chain edge at this t. The second root d creates no unwanted contact because there is no sample in (c,4c).

The times are distinct. Within fixed c the denominator increases strictly with a. Moreover for a/c∈(0,1/4], tc lies between 8/9 and 2, whereas the next larger c is at least 4c so its entire parameter interval lies below the earlier one. Each strict exposure persists under sufficiently small rational perturbation of its t (take the actual secant line through the two sample points). Fix positive distinct rational t_r for all pairs r preserving these strict exposures. There is no genericity assumption on the b-stock beyond multiplicative separation. This differs from the earlier quasiuniform-coordinate obstruction: exponential spacing lets a single low-degree normal curve expose the complete pair set.

## 2. The trigonometric macro skeleton and its quadratic normal coefficient basis

Fix positive rational radii r_1=3/5,r_2=4/5. The following curve lies exactly on S³:
\[
 U(\theta)=(r_1\cos\theta,r_1\sin\theta,r_2\cos2\theta,r_2\sin2\theta).
\]
For two angular parameters a,b, use the nonnegative trigonometric polynomial
\[
 (1-\cos(\theta-a))(1-\cos(\theta-b))
 =h_{ab}-n_{ab}\cdot U(\theta).
\]
By elementary product-to-sum,
\[
\begin{aligned}
 h_{ab}&=1+\tfrac12\cos(a-b)>0,\\
 n_{ab}&=((\cos a+\cos b)/r_1,\;(\sin a+\sin b)/r_1,\;
         -\cos(a+b)/(2r_2),\;-\sin(a+b)/(2r_2)).
\end{aligned}
\]
For a finite circular stock of distinct angles, this is a genuine strict common support of U(a),U(b) and no other macro point. The derivative T_a=U'(a) satisfies n_ab·T_a=n_ab·T_b=0. Moreover T_a,T_b,U(b)−U(a) are linearly independent whenever a,b are distinct modulo 2pi. To justify that assertion, consider h−n·U(theta) with arbitrary (h,n). Vanishing and first differentiation at the two angles are four homogeneous constraints. Multiply its Laurent expression by Z² with Z=e^{i theta}; one obtains a complex polynomial of degree at most four divisible by (Z-e^{ia})²(Z-e^{ib})². The space of such polynomials is one-dimensional, hence the real constraint kernel has dimension at most one (the exhibited nonzero product attains it). Eliminating h proves the three independent contact differences on n.

For fixed a, let s=tan(b/2). The normal has exact quadratic homogeneous coordinate expansion
\[
 (1+s^2)n_{ab}=N_0(a)+sN_1(a)+s^2N_2(a)
\]
where, writing c=cos a,d=sin a,
\[
\begin{aligned}
 N_0(a)&=((c+1)/r_1,d/r_1,-c/(2r_2),-d/(2r_2)),\\
 N_1(a)&=(0,2/r_1,d/r_2,-c/r_2),\\
 N_2(a)&=((c-1)/r_1,d/r_1,c/(2r_2),d/(2r_2)).
\end{aligned}
\]
Each is orthogonal to T_a. At a=0 these are three independent vectors spanning T_0^perp, and independence persists for all sufficiently small a. Write the radial vector in this basis as U(a)=q_0(a)N_0(a)+q_1(a)N_1(a)+q_2(a)N_2(a). At zero,
\[
 q_0(0)=r_1^2/2,\quad q_1(0)=0,\quad
 q_2(0)=r_1^2/2+2r_2^2>0 .
\]
The basis coordinates are continuous near zero.

Now for each pair code r put s_r=epsilon/t_r and a_r=2 arctan s_r, with epsilon>0 small. All macro coordinates and the derivatives T_{a_r} are rational by the half-angle formulas, and all macro angles are distinct and arbitrarily close to zero. The pair support n_{rg}, and its basis relative to source r, are precisely as above. Notice that this is a single macro curve, with every distinct pair supported; no bipartite structural exclusion is imposed.

## 3. Simultaneous local micro-pair selection at every macro

At a fixed source macro U=U(a_r), with tangent T=T_{a_r}, use the three independent normal basis vectors N_0,N_1,N_2. For each micro label with original abscissa z=b_i, choose the unique vector L_z∈T^perp satisfying
\[
 (N_0\cdot L_z,\ N_1\cdot L_z,\ N_2\cdot L_z)
   =(\epsilon^2 z^4/4,\ -\epsilon z^3,\ z^2).
\]
Define x_z²=U·L_z and B_z=x_z²U−L_z. The latter is orthogonal to U and T. As epsilon→0, all finite macro angles tend to zero and q_2(a_r) tends to the positive q_2(0); hence x_z²→q_2(0)z². It is strictly positive for sufficiently small epsilon. Let x'_z=x_z/||T||, with x_z its positive square root; the actual tangent displacement will have length x'_z times ||T||. Up to the common positive factor sqrt(q_2(0))/||T||, these micro abscissae converge to the original z's.

For the common macro normal n_{rg}, normalized by its genuine supporting value h=n·U, the relevant unnormalized second-order micro height is
\[
 H_z=h x_z^2-n_{rg}\cdot B_z=n_{rg}\cdot L_z
 =\frac{(s_g z-\epsilon z^2/2)^2}{1+s_g^2}
 =\frac{s_g^2}{1+s_g^2}h_{t_g}(z).
\]
This is EXACT for ideal x_z. The last equality uses s_g=epsilon/t_g. Multiplication by the positive row-dependent factor has no effect on lower-chain exposure, and the target pair g has strict lower-chain exposure for the h_{t_g}(z) stock with abscissae z. Since the abscissae x'_z, after a common scaling, converge to z, the same strict pair remains exposed with abscissae x'_z for sufficiently small epsilon. Finiteness of all macros and codes gives one common epsilon.

The x'_z may be irrational; replace them by sufficiently close rational positive numbers (still strictly increasing), holding B_z fixed. Each actual height becomes h (x'_z)^2||T||²−n·B_z. Every strict local exposure persists by continuity in this finite stock. All macro data and B_z were rational, so this produces rational local micro specifications throughout. Both ends of a macro pair use this identical construction: at source r, opponent g exposes the pair g, and at source g, opponent r exposes the pair r.

## 4. Exact physical four-contact lift

For a unit macro point U and a tangent vector v⊥U, use the rational sphere parametrization
\[
 S_U(v)=\frac{(1-\|v\|^2)U+2v}{1+\|v\|^2}.
\]
Put each actual micro vertex P_(r,z)=S_{U_r}(lambda x'_z T_r+lambda² B_z), with a sufficiently small positive rational lambda. All data obtained above are now fixed before taking lambda small. 

Fix distinct macros r,g and their four intended contact labels (g's two micros at r, r's two at g). The two intra-macro differences divided by lambda and their respective positive abscissa gaps tend to twice T_r and T_g, and the cross-macro difference tends to U_g−U_r. Their independence was proved in Section 2. Hence the actual common contact normal n(lambda) exists uniquely up to scale and may be normalized to n(lambda)·U_r=h_{rg}; it converges to n_{rg}. Each off-partner macro center had strict support gap, so by continuity all micro vertices in every other macro remain below these four contacts for small lambda.

Within each of the two partner macros, expand
\[
 P_{r,z}=U_r+2\lambda x'_zT_r+
       2\lambda^2(B_z-(x'_z)^2\|T_r\|^2U_r)+O(\lambda^3).
\]
All stocks and coefficients are fixed, so this is uniform over them. Within-pair equality gives n(lambda)·T_r=O(lambda), and its ratio by lambda tends to the slope of the corresponding strict lower exposing line for H_z in the x'_z abscissae. More explicitly, subtract the expansion at the two contact values and divide by 2lambda²; the limit fixes this slope exactly. Off-pair height gaps, divided by 2lambda², therefore converge to the positive local exposing-line residuals. The same argument at g holds independently because the three limiting contact difference equations have full rank. Thus every unwanted micro vertex of either partner lies strictly below the four actual contacts. Together with off-partner gaps this is a genuine strict supporting tetrahedron of the actual unit S³ stock. A single sufficiently small rational lambda works for the finitely many macro pairs. Distinct sphere vertices are extreme, and their strict tetrahedral supports are stable under tiny rational sphere perturbations; avoiding all unwanted five-point affine degeneracies makes the complete hull simplicial if desired.

## 5. Two independent alternative geometric realizations

The complete-graph construction above is stronger than the following two-sided controls, but replaying different geometries is useful.

Symmetric orthogonal case: put the first m macro centers on a small arc of the first coordinate great circle and the second m on the orthogonal coordinate great circle, both with half-angle parameters s_r=epsilon/t_r. Any pair across sides has strict common supporting normal U_r+V_g, with unit radial value one and orthogonal tangents. Its transverse projection in the first macro is the second circle's (cos, sin) coordinates, and vice versa. Set
\[
 x_z^2=(z^2+\epsilon^2z^4/4)/2,\quad
 B_{\cos,z}=(z^2-\epsilon^2z^4/4)/2,\quad
 B_{\sin,z}=\epsilon z^3/2 .
\]
Then multiplying the local lower height by (1+s²) gives exactly (s z−epsilon z²/2)². Again x_z approaches a fixed positive multiple of z, so every prescribed pair survives, then rational approximation and the same independent-contact lift give all m² cross designated facets in 2mk vertices. No claim of supports between macros on the same circle.

Asymmetric star case: start with the convex-position star target macros U_g and tangents V_g from c6-convex-all-pair-inscribed-star. Expand the source macro U_0 into many small great-circle macro positions S(s) in span(U_0,V_0), each with its circular tangent. For each old target g, there is a unique normalized common tangent support n_g(s) with n·S(s)=n·U_g=1 and n orthogonal to both tangents. Its component in span(U_0,V_0) equals S(s); hence all other source macro centers are strictly below it, and all other target macro gaps persist for small s. For source micro points retain the convex pair-code construction so source normal exposure persists by continuity. At the target, put u_h=U_g·U_0 and E=U_0−u_h U_g−proj_(V_g)U_0, tangent orthogonal to V_g. Then n_g(s)·V_0=sin(theta), n_g(s)·E=cos(theta)−u_h. Choose target local desired tangent length
\[
 x_z^2=(1-u_h)z^2/2+(1+u_h)\epsilon^2 z^4/8
\]
and transverse B_z=(epsilon z³/2)V_0+((z²−epsilon²z⁴/4)/2)E. Multiplying the lower height by (1+s²) again gives (s z−epsilon z²/2)². Since U_g≠U_0, the first coefficient is strictly positive and x_z approaches a constant multiple of z. Rational approximate the tangent scalar and apply the same lift. This gives all cross-grid facets with geometrically different target normal paths, not a repeated copy of the symmetric case.

## 6. Combinatorial scope and exact counts

For the main designated hypergraph, an independent stock selection chooses sets S_r of micro labels in each macro. If r≠g, it cannot have both g⊂S_r and r⊂S_g. Count directed ordered pairs (r,g) with this first inclusion. At most one direction per unordered pair is possible. The unused self-pair contributes at most one per macro. Hence
\[
 \sum_r \binom{|S_r|}{2}\le\binom m2+m=m(m+1)/2.
\]
With average a=(sum |S_r|)/m, convexity yields a(a−1)≤m+1, so the designated independent fraction is at most
\[
 (1+\sqrt{1+4(m+1)})/(2k)=1/\sqrt2+o(1).
\]
Extra actual facets can only further decrease the true independent number. Conversely for the designated system alone choose a total order of base labels: retain flags (r,z) with z not in r and z not the largest of the distinct triple r∪{z}; omit all repeated-label flags. When r,g are disjoint, the largest among their four labels is a singleton in one group's flags and is omitted; when they overlap, a repeated flag is omitted. So this selection is independent for the designated system with 2 choose(k,3) labels, giving fraction 2/3-o(1). Thus the present designated constraints cannot by themselves yield a polynomial saving. No claim is made that this lower selection avoids every extra actual facet.

Exact replays: check-complete.py constructs k=3,4,5,6,7,8 actual rational full-grid stocks, all with epsilon=2^-20 and lambda=2^-120. N=9,24,50,90,147,224. Every required macro support, strict local chain inequality, rational unit sphere equation, and every designated actual facet's four-contact signed cofactor normal and off-facet signs is checked. Totals 756 designated actual tetrahedra, 124,605 strict off-facet checks, 15,606 macro comparisons, and 7,812 strict local comparisons. check-symmetric.py tests an independent orthogonal-circle two-side geometry up to 448 physical vertices (k=8), and check-asymmetric.py tests the noncommon star-target geometry up to 180 vertices (k=6). Their outputs record all literal counts. The bound on the designated system does not use any unverified combinatorial solver or infer global polytope facets from a formal local graph.
