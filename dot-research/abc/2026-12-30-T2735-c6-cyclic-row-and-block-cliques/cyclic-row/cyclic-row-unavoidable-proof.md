# Unavoidable actual simplex facets in the cyclic-row edge-blocker architecture

## Result and precise scope

Use the existing ordinary five-dimensional tangent-lift edge-blocker construction: original suffix labels \(A_{i,t}=V(p_i+\delta td)+\delta u_i D_dV(p_i+\delta td)\); endpoint, midpoint, and both cross covariance guard centers; auxiliary polytope
\[
                           G=C+\tau Z
\]
where \(C\) is the hull of the centers and \(Z\) is the centered zonotope containing the nonzero four-original planar-null directions, all differences between pairs of centers, and five coordinate directions. Assume each rich line contains at least six distinct macros and its designated row is formed using a generic global cubic \(U\) with \(u_i=U(p_i)\), as in `global-cubic-U-proof.md`.

For each fixed macro bank there are bounds \(K\) on the number of zonotope generators and \(V_G\) on the number of auxiliary-polytope vertices, both independent of suffix count \(M\). Increasing \(M\) as usual, then choosing the generic \(U\) and sufficiently small \(\delta>0\), **does not remove all simplex facets from this architecture**. Indeed, for every sufficiently small such \(\delta\) and every \(0<\tau\le1\) for which all \(G\) vertices stay strictly off all designated row facets, the completed five-polytope has at least
\[
       |\mathcal L|\bigl(M-K-3KV_G\bigr)
\]
distinct genuine simplex facets, provided the parenthesis is positive. The bound \(V_G\le |C_{\rm centers}|\,2^K\) is sufficient. Each counted facet has precisely three original labels in one designated row and the endpoints of one exposed edge of \(G\).

The generic \(U\) avoidance includes, on every rich line, nonzero cubic leading coefficient, no three distinct \((s_i,u_i)\) collinear, and distinct values of a ratio specified below for the three four-label facets used. All are finite proper algebraic exclusions, simultaneously possible with the old mixed-suffix determinant conditions. They are proved in the global-cubic addendum and the argument below.

This is a true geometric obstruction to an existing completion **method**, even with arbitrarily large suffix replication and arbitrarily small positive parameters. It neither disproves the general 5D no-simplex near-one problem nor covers arbitrary alternative auxiliary constructions. One can include a fixed finite number of additional auxiliary centers under the same architecture if their adapted linear coordinates stay \(o(1/\delta)\) and the designated strictness holds; see the uniformity discussion below. Auxiliary structures with other kinds of support behavior or centers whose linear coordinates grow at order \(1/\delta\) or faster are not covered.

## 1. A particular triangle and auxiliary direction in each cyclic row

Fix a rich macro line and its affine parameter \(s\), so
\[
                 u(s)=a_0+a_1s+a_2s^2+a_3s^3,\qquad a_3\ne0 .
\]
The row features \((1,s,s^2,u,su)\) span the degree-four moment basis. Take five consecutive ordered line parameters \(s_a<s_b<s_c<s_d<s_e\) so that the five do not wrap around from last to first. The three four-subsets
\[
 F_1=\{a,b,c,d\},\quad F_2=\{a,b,d,e\},\quad F_3=\{b,c,d,e\}
\]
are actual cyclic-4 row facets; each is two disjoint adjacent pairs. Their monic root quartics are nonnegative at every stock parameter, because their two negative intervals lie between adjacent labels. Every pair of these facets shares an actual triangular 2-face. For each such four-subset let \(e_j(F)\) denote its elementary symmetric root sums and define
\[
                      R_F=e_2(F)+(a_2/a_3)e_1(F).
\]
The three values are generically distinct: their \(e_1\) differ since any two subsets differ in exactly one label. Clearing \(a_3\), each equality is a nonzero polynomial in the allowed local cubic coefficients. The restriction from global planar cubics to this line is surjective. Thus all these inequalities can be included among the finite genericity conditions.

Order the three facets by \(R_F\) and call them \(F_-,F_m,F_+\). The middle four-label subset has a nonzero planar-mean affine dependence \(\eta\):
\[
        \sum\eta_i=0,\qquad \sum\eta_i s_i=0,\qquad
        \sum\eta_i u_i=0 .
\]
No three planar parameters \((s,u)\) are collinear by the genericity condition, so this dependence is unique up to scaling and all four coefficients are nonzero. Let \(w\) be its lifted direction, a recorded same-row generator independent of suffix translation, exactly as in the edge-blocker addendum. It is nonzero since the four row vertices are affinely independent.

For \(W_q=\sum\eta_i s_i^q\) we have \(W_2\ne0\): otherwise the equation involving \(u\) would also give \(W_3=0\), contradicting the four-by-four Vandermonde independence. Moreover \(W_3=-(a_2/a_3)W_2\) and
\[
           W_4=e_1(F_m)W_3-e_2(F_m)W_2=-R_{F_m}W_2.
\]
The second identity follows by summing the four-root equation over the four labels. Thus the evaluation of the monic root quartic \(P_F(s)=\prod_{i\in F}(s-s_i)\) on this dependence is
\[
                   \sum\eta_iP_F(s_i)=W_2(R_F-R_{F_m}).
\]
Choose the nonnegative row score
\[
 H(s)=(R_{F_+}-R_{F_m})P_{F_-}(s)
       +(R_{F_m}-R_{F_-})P_{F_+}(s).
\]
It vanishes exactly at the three vertices of \(T=F_-\cap F_+\), and its value on the direction \(w\) is zero. Its quartic leading coefficient is strictly positive.

Uniquely express \(H(s)=A(s)+B(s)u(s)\), with \(\deg A\le2\), \(B(s)=\beta+\gamma s\). This is possible by the degree-four row basis; the quartic coefficient is \(\gamma a_3\), so \(\gamma\ne0\).

Importantly \(w\) does not belong to the two-dimensional affine difference span of \(T\). The middle quartet and \(T\) together contain exactly five distinct row vertices, affinely independent in a cyclic four-polytope. The middle quartet contains two vertices outside \(T\), both with nonzero coefficients in \(\eta\). If \(w\) were a difference combination of \(T\) alone, subtracting the representations would give a nonzero affine dependence of those five vertices, impossible.

## 2. Full-dimensional supporting score: an auxiliary contact precedes every other original

Use planar affine coordinates \(p_L+s e+r d\) with the macro line \(r=0\). The ambient moment coordinates are denoted by
\[
                       (s,r,s^2,sr,r^2)
\]
where the quadratic entries are coordinates even for general moment or zonotope points, not necessarily literal squares of their means. This is an affine coordinate change of the original five-space. On a suffix \(t_0\in\{1,\ldots,M\}\) the designated supporting affine score is
\[
             q_0(t_0)=(r-\delta t_0)^2 .
\]
The affine score notation means evaluation on the moment coordinates. Define another affine score by its polynomial on planar points,
\[
          q_T(t_0)=\delta^2 A(s)+\delta B(s)(r-\delta t_0).
\]
Evaluation at a literal tangent-lift label on the designated row is \(\delta^2 H(s_i)\). Thus \(q_T+\lambda q_0\) vanishes on the triangle \(T\) in that row, is strictly positive at all its other row labels, and annihilates the direction \(w\) for every \(\lambda\).

For every original vertex outside the row, its \(q_0\) score is strictly positive. The threshold of \(\lambda\) required to keep all those scores nonnegative is bounded independently of \(\delta\downarrow0\), with macro bank, \(M\), and \(U\) fixed. To verify this:
- for off-macro-line labels, the \(q_0\) score tends to the strictly positive squared transverse distance, and the \(q_T\) score is \(O(\delta)\);
- for same-line labels at suffix \(t\ne t_0\), let \(h=t-t_0\). The \(q_0\) score is exactly \(\delta^2(h^2+2u_i h)>0\), and the \(q_T\) score is exactly \(\delta^2(H(s_i)+B(s_i)h)\). Their ratio is independent of \(\delta\).
All claims are uniform over the finite suffix list and macro bank.

Now consider one of the pair covariance guards of the fixed line \(L\). Its midpoint is on the line, its pair direction is \(e'=e_s e\), and its perpendicular vector has coordinates \(n'=n_s e+n_r d\), with \(e_s n_r\ne0\). The two covariance shifts by \(C_Le'e'^T\pm(e'n'^T+n'e'^T)\) give \(q_T\) the respective scores
\[
             \pm \delta\gamma e_s n_r+O(\delta^2).
\]
This follows from the \(sr\) coefficient \(\delta\gamma\) and the \(s^2\) coefficient \(\delta^2 A_2\); the ordinary midpoint value is \(O(\delta^2)\). The \(q_0\) score at either guard is \(\delta^2t_0^2\), since the \(r^2\) covariance contribution is zero. Choose the sign with a negative leading term. For sufficiently small \(\delta\), the threshold needed to keep this guard nonnegative is at least
\[
                         c/(\delta t_0^2)
\]
for some \(c>0\) independent of \(\delta\) and the suffix \(t_0\). Therefore any support of the complete polytope annihilating this row triangle in the above family requires \(\lambda\ge c/(\delta M^2)\), strictly larger than the thresholds of every other original vertex.

Because the auxiliary centers lie in \(G\), the first value \(\lambda_G\) for which the score is nonnegative on \(G\) has this same lower bound. It exists uniquely: \(q_0\) is strictly positive at every vertex of \(G\), hence the minimum over \(G\) of \(q_T+\lambda q_0\) is strictly increasing, continuous and piecewise affine in \(\lambda\), tending to both signs at the two infinities. At its zero, every original label outside \(T\) is strictly positive. This is the actual physical support, not a limiting event.

## 3. A finite suffix-avoidance argument valid for every admissible \(\tau\)

Fix the actual auxiliary stock \(G\) (hence its actual vertex set and the finite generator list) with any allowed \(\tau\). For a generator vector \(z\), write its homogeneous difference coordinates in the above adapted moment chart as \(z_s,z_r,z_{ss},z_{sr},z_{rr}\). Evaluation of the two normal functionals gives
\[
 \begin{split}
 q_0(t)z&=z_{rr}-2\delta t z_r,\\
 q_T(t)z&=\delta^2(A_1-\gamma t)z_s+\delta\beta z_r
            +\delta^2 A_2z_{ss}+\delta\gamma z_{sr}.
 \end{split}
\]
The symbol \(t\) here denotes a prospective designated suffix, not a free planar coordinate.

For any generator not parallel to \(w\), there is at most one exceptional \(t\) where both functionals vanish. Indeed, if \(z_r,z_{rr}\) are not both zero, the first expression has at most one zero. If they both vanish and \(z_s\ne0\), the second has at most one zero by \(\gamma\ne0\). If also \(z_s=0\), the direction lies in the \((ss,sr)\) plane, and the kernel of the second functional there is a line because its \(sr\) coefficient is nonzero. It contains the nonzero \(w\), which has exactly these zero mean and zero \(rr\) entries, so the direction would be parallel to \(w\), contrary to its selection. Excluding at most \(K\) suffixes thus removes simultaneous annihilation of nonparallel generators by the two functionals.

For a remaining suffix, suppose a nonparallel generator \(z\) still satisfies \((q_T+\lambda_G q_0)z=0\). Its \(q_0\) evaluation must now be nonzero. Let \(v\) be a vertex of the auxiliary face on which the same score is zero; write its coordinates as \(v_s,v_r,v_{ss},v_{sr},v_{rr}\). Eliminating \(\lambda_G\) gives the following polynomial equation in the tested suffix \(t\):
\[
       E_{z,v}(t):=(q_T(t)v)(q_0(t)z)-(q_T(t)z)(q_0(t)v)=0.
\]
Here \(q_0(t)v=v_{rr}-2\delta t v_r+\delta^2t^2\), while \(q_T(t)v\) is affine in \(t\) with linear coefficient \(-\delta^2B(v_s)\). Thus \(E_{z,v}\) is a polynomial of degree at most three. If it is nonzero, it has at most three integer roots.

If the polynomial is identically zero, its cubic coefficient forces \(z_s=0\), since that coefficient is \(\delta^4\gamma z_s\). Set \(k_z=q_T(t)z\), now independent of \(t\). If \(z_r=0\), the quadratic coefficient of the identity forces \(k_z=0\); with \(q_0(t)z\ne0\) this would require \(\lambda_G=0\), impossible. If \(z_r\ne0\), the quadratic coefficient of the identity yields
\[
                       k_z=2\delta B(v_s)z_r.
\]
The generator tie then entails
\[
 \lambda_G=-\frac{k_z}{z_{rr}-2\delta t z_r}
           =\frac{B(v_s)}{\,t-z_{rr}/(2\delta z_r)\,}.
\]
This case still has at most two possible integer suffixes. Indeed, \(\lambda_G>2\max_{v\in V(G)}|B(v_s)|\) for sufficiently small \(\delta\) uniformly in the permitted \(\tau\le1\); then the displayed equality requires the suffix to lie within distance \(1/2\) of the single number \(z_{rr}/(2\delta z_r)\). To justify the uniform comparison, the lower bound \(c/(\delta M^2)\) just proved tends to infinity. The linear coordinates of every center remain bounded for fixed \(M\) as \(\delta\to0\), as do the linear coordinates of their pairwise differences and the standard directions. All recorded four-original generators have their two linear coordinates identically zero. A vertex of \(G\) is a center plus \(\tau\) times a sum of segment endpoints; there is a bounded number of terms and \(\tau\le1\). Thus the absolute values of all \(v_s\) stay bounded independently of \(\delta,\tau\). This reasoning also applies if additional auxiliary centers have linear coordinates \(o(1/\delta)\) with fixed cardinality, because the lower bound then dominates \(B(v_s)\) uniformly.

For any \((z,v)\) there are therefore at most three bad integer suffixes, even in the identically-zero case. There are at most \(K V_G\) such pairs. Combined with the initial exclusions, at most \(K+3K V_G\) suffixes can have any nonparallel generator tied at the actual auxiliary-contact support. This estimate is **for each fixed actual allowed \(\tau\)**, not simply for generic thicknesses.

## 4. The resulting actual support is a simplex facet

For any other suffix, the only zonotope generators perpendicular to the actual exposing normal are parallel to \(w\), and the target recorded generator \(w\) is certainly perpendicular. Its zonotope exposed face is therefore a nonzero segment in that direction.

If multiple centers minimize the same score, every difference between them is one of the center-difference generators (when nonzero), hence parallel to \(w\). Thus the corresponding exposed face of \(C\) is a point or segment parallel to \(w\). Their Minkowski sum, the actual exposed face of \(G\), is a nonzero segment parallel to \(w\), with two endpoints.

The global zero set has precisely the three original row triangle vertices and this entire auxiliary edge. The two row difference directions of \(T\) and the edge direction \(w\) are independent, as proved in Section 1. All lie in the designated row's direction hyperplane. The connector from a row vertex to either auxiliary endpoint is outside that direction hyperplane because \(q_0\) is strictly positive on \(G\). Thus the five endpoints - three originals and two actual auxiliary edge vertices - are affinely independent. Their hull is a true four-dimensional simplex facet of the whole five-polytope. In particular the endpoints survive as true whole-hull vertices; no assumption of their extremeness outside this facet is needed.

This yields the claimed count for the line, and triangles belonging to distinct rich macro lines use different macro triples as any three distinct collinear macro points determine their line. Distinct suffixes give disjoint original labels. Summing the lower counts over lines proves the theorem.

The macro-dependent \(K,V_G\) bounds are independent of \(M\), since all four-original generator patterns use offsets 0,1, and the midpoint, endpoint and covariance center inventory is fixed in count. Choose \(M>K+3K V_G\) using these upper bounds, before choosing the generic global cubic and sufficiently small \(\delta\). These \(M\) can be enormous; this is an existence/structural negative result rather than an efficient construction. For each such fixed \(M\), every finite generic condition on \(U\) and every small-\(\delta\) inequality can be satisfied as above. The quantified \(\tau\) conclusion remains valid universally in the stated admissible range.

## 5. Independent literal moderate-size replay

The companion uses the full physical \(6\times6\) macro stock, thirteen six-label rich lines, all 216 original labels with \(M=6\), and all 1962 auxiliary centers of the existing edge-blocker. It includes all 6870 relevant four-label collinear adjacent-suffix patterns plus coordinate directions, and all unordered center-difference segments. The rational global cubic, \(\delta=2^{-256}\) and other macro parameters are exactly those of the preceding global-cubic proof. Here take \(\tau=2^{-1200}\); a direct norm-sum bound verifies every designated row support remains strict on \(G\).

Choose the horizontal rich line, the three cyclic facets formed from its first five labels as above, the middle direction with macro indices \(0,6,18,24\), and the row triangle \(6,12,18\). For suffix \(t_0=1\) the checker determines the exact support root \(\lambda_G\), with the auxiliary minimizing center \({\tt cov\_0\_30\_-1}\). The actual support is checked two ways: reconstruct the minimizing point from the segment signs and, separately, compute the scalar support of the centered zonotope as the sum of absolute generator scores. The latter uses the identity that the sum of absolute differences of sorted center values \(v_{(i)}\) is \(\sum_i(2i-A+1)v_{(i)}\) for \(A\) centers indexed from zero. Both exact computations give minimum zero. There are precisely two tied explicit generator directions, both parallel to the target same-row generator, and no nonzero tied center-difference directions. Both actual exposed auxiliary edge endpoints are reconstructed by signed segment sums and their scores checked. All other 213 originals are strictly positive and the five zero vertices have exact homogeneous rank five. Both auxiliary endpoints are strict on the designated row. Thus this is a literal actual simplex facet in the full physical macro-and-suffix stock, although the moderate \(M=6\) does not satisfy the astronomically conservative universal suffix-count threshold.

The finite replay uses sorted linear forms to avoid enumerating the exponentially many vertices of \(G\); this is exact Minkowski support evaluation. No LP or numerical approximation is used. Run `python3 cyclic-row-unavoidable-check.py` (standard library Fraction arithmetic); exact certificate values and summary are printed. The replay supports the theorem but is not used to justify the all-\(\tau\), large-\(M\) argument.
