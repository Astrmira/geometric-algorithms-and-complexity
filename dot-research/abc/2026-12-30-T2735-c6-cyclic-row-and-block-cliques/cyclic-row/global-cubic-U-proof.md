# A single global cubic parameter gives cyclic rows and preserves all original-only exclusions

## Theorem

In the five-dimensional tangent-lift blocker and its triangle-plus-auxiliary-edge strengthening, the parameters \(u_i\) need not be selected independently label by label. They can be chosen as
\[
                         u_i=U(p_i)
\]
for one rational planar polynomial \(U(x,y)\) of total degree at most three, with \(|u_i|<1/4\). In every rich macro line the restriction of \(U\) in a planar affine line parameter \(s\) has degree exactly three. For fixed finite macro stock and suffix count \(M\), the generic exclusions used in the pure-original-five-contact argument all remain valid. In particular every designated row becomes **affinely a cyclic 4-polytope**, with its standard moment-curve order. The old partial 5D blocker and edge-blocker consequences still apply; this is not a complete no-simplex result.

We also give a quantitative sufficient small-\(\delta\) condition and a full physical finite bank meeting it.

## 1. Original-only mixed-suffix determinant exclusions within cubic restrictions

On any one rich macro line write
\[
 U(s)=u_0+u_1s+u_2s^2+u_3s^3.
\]
The \(u_3\ne0\) condition yields rank five of the functions \(1,s,s^2,U(s),sU(s)\) at every five distinct line labels: these functions span the degree-at-most-four polynomials, with change-of-basis determinant \(u_3^2\ne0\). The four-dimensional row is therefore an actual affine image of the standard cyclic four-polytope. The designated translated-line-square support is strict at all other originals and guards as before.

For five contacts on five distinct macro parameters \(s_i\), the limiting mixed-suffix determinant has rows
\[
          [1,s_i,s_i^2,t_i+U(s_i),t_i^2+2t_i U(s_i)] .
\]
We must show it is not identically zero in the four coefficients of \(U\) whenever the suffixes \(t_i\) are not all equal. Work in the two-dimensional quotient of sampled vectors by \(\operatorname{span}(1,s,s^2)\). Denote by bars the quotient classes. The two final columns reduce to
\[
 \bar t+u_3\overline{s^3},
 \qquad
 \overline{t^2}+2\sum_{j=0}^3u_j\overline{ts^j}.
\]
Interpolate the five \(t_i\) values by the unique polynomial \(T(s)\) of degree at most four. If it has degree four, the \(u_3u_0\) coefficient of the quotient determinant is a nonzero multiple of \(\det(\overline{s^3},\bar t)\). There are no other contributions to this coefficient, since the first column depends only on \(u_3\). If its degree is \(r\in\{1,2,3\}\), choose the monomial \(u_3u_{4-r}\) (this is \(u_3^2\) for \(r=1\)). Its coefficient is a nonzero multiple of
\[
           \det(\overline{s^3},\overline{T(s)s^{4-r}}),
\]
since the second quotient vector has a nonzero degree-four coefficient. The possibility \(r=0\) is precisely the already handled same-suffix pattern. Hence the determinant is a nonzero polynomial in the cubic coefficients in every mixed pattern.

With four distinct macro parameters and one repeated macro at different suffixes, an arbitrary cubic interpolates arbitrary independent values \(u_i\) at the four parameters. The original determinant nonvanishing proof therefore applies verbatim. More explicitly, for the repeat rows \(r,t_1\) and \(r,t_2\) and a different row j, the coefficient of \(u_r u_j\) is, up to sign, \(2(t_2-t_1)\) times the three-row Vandermonde for the remaining distinct macro parameters: the two choices of repeat row have opposite signs and equal remaining Vandermondes. This is nonzero.

For three distinct macros with two repeat pairs, subtracting within each pair in the limiting equations forces equality of the two expressions \(-t_1-t_2-2u_i\). Their integer sums must match because \(|u_i|<1/4\); distinct \(u_i\) then forbid equality. This gives a nonzero limiting determinant as well: after eliminating the first three columns using the three distinct \(s\), the two repeat differences yield a nonsingular two-by-two matrix.

The restriction map from planar cubics to an arbitrary specified affine line is surjective onto one-variable cubics (compose any one-variable cubic with an affine coordinate along that line). Therefore each of the finitely many nonzero avoidance polynomials just proved is nonzero in the ten global planar cubic coefficients. The line-cubic-leading and distinct-label-\(u\) conditions are nonzero linear polynomials in those coefficients. The simultaneous strict bounds \(|U(p_i)|<1/4\) hold on a nonempty open neighborhood of zero. A finite union of nonzero polynomial zero sets cannot fill it; rational choices avoiding all exceptions exist.

For later row-normal analyses one can also require that no three \((s_i,U(s_i))\) on a rich line are collinear: their second divided difference is \(u_2+u_3(s_i+s_j+s_k)\), a nonzero polynomial. More generally any two distinct four-subsets sharing three labels can be required to have different \(e_2+(u_2/u_3)e_1\) values, since their \(e_1\) differ, so clearing \(u_3\) gives a nonzero linear polynomial. These additional conditions do not affect the finite avoidance argument.

## 2. A quantitative finite-\(\delta\) exclusion using the guards

With the endpoint and pair midpoint/covariance guards from the edge-blocker addendum, all original contacts are interior suffix contacts. A support through any original label of a simplex candidate has \(d^THd>0\); negative leading is impossible at an interior zero, and zero leading would contact the whole fiber of \(M\ge6\) true vertices. Normalize \(d^THd=1\).

Put \(V_0=2M+3/2\) and \(Q_0=(M+1/4)V_0+M^2+M/2\). The adjacent suffix inequalities and exact tangent-score identity give, at a contacted macro,
\[
  |\partial_d q(p_i)|\le\delta V_0,\qquad |q(p_i)|\le\delta^2 Q_0.
\]
For two contacted macros write \(e=p_j-p_i\), \(n'=(-e_y,e_x)\), \(d=\alpha e+\beta n'\). At their midpoint the ordinary and both covariance guards give
\[
 |e^THe|\le4Q_0\delta^2,\qquad
 |e^THn'|\le2C Q_0\delta^2,\qquad
 |e^THd|\le K_{ij}\delta^2,
\quad K_{ij}=4|\alpha|Q_0+2|\beta|C Q_0.
\]
These follow by writing the midpoint score as \((q(p_i)+q(p_j))/2-e^THe/4\), and its two shifted scores as \((q(p_i)+q(p_j))/2+(C-1/4)e^THe\pm2e^THn'\), all nonnegative. We take \(C\ge1\).

For a third noncollinear macro \(p_k=p_i+a e+b d\) with \(b\ne0\), direct quadratic expansion gives
\[
 \begin{split}
 q(p_k) &=(1-a)q(p_i)+a q(p_j)+(a^2-a)e^THe
             +b\partial_dq(p_i)+2ab e^THd+b^2\\
 &\ge b^2-\delta |b| V_0
       -\delta^2((|1-a|+|a|)Q_0+4|a^2-a|Q_0+2|ab|K_{ij}).
 \end{split}
\]
Choose \(\delta\) so the lower bound is strictly larger than \(\delta^2Q_0\) for every such triple. Then all contacted macros are collinear. Also require \(2K_{ij}\delta<1\) for every pair; subtracting the two adjacent-suffix bounds and using \(|2(u_i-u_j)|<1\) proves that their integer suffixes differ by at most one.

On such a line use scaled coordinates \(Q(s,t)=\delta^{-2}q(p_L+s e_L+\delta td)\) with \(e_L\) fixed, and write
\[
 Q=A(s)+t^2+(a_{\rm st}s+b)t .
\]
Since \(e=(s_j-s_i)e_L\), the quantitative cross bound is
\[
 |a_{\rm st}|\le2K_{ij}\delta/|s_j-s_i|.
\]
The same five-contact equations as in the old proof become
\[
 \det[1,s,s^2,t+u,t^2+2tu]
       +a_{\rm st}\det[1,s,s^2,t+u,s(t+u)]=0.
\]
Call the two determinants \(D_0,D_1\). Nonzero \(D_0\) is just the mixed-suffix genericity proved above, or in the finite control certified modulo a prime. If \(s\) are integral, \(|s|\le S_{\max}\), and all \(u_i\) have a common denominator \(D\), then \(|D_0|\ge1/D^2\) when nonzero. Also
\[
 |D_1|\le 120\max(1,S_{\max})^4(M+1/4)^2=:J.
\]
Indeed the Leibniz expansion has \(120\) terms and the five respective column bounds \(1,S_{\max},S_{\max}^2,M+1/4,S_{\max}(M+1/4)\). Therefore choosing \(2\max K_{ij}\,\delta D^2J<1\) excludes the mixed tuple exactly (all distinct line parameters differ by at least one). If \(D_1=0\), the nonzero \(D_0\) alone excludes it. Every same-suffix five-tuple is affinely independent in its designated 4-facet and any containing support contacts the entire rich row of at least six. This proves no pure-original simplex facet at the chosen finite \(\delta\), without appealing to an unspecified limiting threshold.

For a fixed finite stock, a rational \(\delta>0\) satisfying all these inequalities exists, together with every designated support strictness inequality, by making it sufficiently small. The subsequent auxiliary zonotope still contains the center guards and can be sufficiently small so all designated facets survive.

## 3. Literal finite bank and independent exact control

The companion uses the 36 planar macro points
\[
                   \{0,1,5,23,101,409\}^2 .
\]
An exact inventory finds thirteen rich lines, each with six labels, and no other line with at least three labels. Every macro belongs to two nonparallel rich lines. The integer cubic numerator coefficients in the order \(1,x,y,x^2,xy,y^2,x^3,x^2y,xy^2,y^3\) are
\[
               (13,-7,11,17,-23,29,31,37,-41,43)
\]
with denominator \(10^{15}\). Put \(M=6\), \(d=(1,997)\), \(\delta=2^{-256}\). All parameter bounds and line cubic coefficients hold.

For five distinct macro labels, the checker computes the degree-three and degree-four interpolation coefficients modulo \(2^{61}-1\) in the two last columns (quotient Vandermonde). For four distinct macro labels with a repeated pair, subtract the repeated rows, eliminate the last entry using \(t_1+t_2+2u_r\), and use the degree-three interpolation coefficient of the remaining four distinct macro rows. This yields exact nonvanishing certificates for all 362700 five-macro and 1552200 four-macro normalized mixed-suffix patterns. Common translation of the suffix adds column multiples and does not change the determinant; we can subtract the smallest suffix. There are also 175500 direct repeat-pair-sum checks for the third case. No numerical determinant threshold is used.

The literal physical construction has 216 original lifted points and 1962 auxiliary centers (endpoint, midpoint and both cross covariance guards per macro pair). The checker verifies 20640 noncollinearity inequalities, the determinant-ratio \(\delta\)-bound and all adjacent-suffix bounds, all 468 designated zero contacts, 16380 strict original and 153036 strict guard evaluations, and all 468 actual five-vertex homogeneous minors of the designated rows, in cyclic order using one nonzero ambient minor for each row. Every original label is individually exposed by intersecting its two nonparallel line supports. Thus the control is a genuine five-dimensional finite stock with actual cyclic row facets and rigorous pure-original simplex exclusion at the explicit \(\delta\), not only a limit polynomial.

Run `python3 global-cubic-U-check.py` (standard library). The modular arithmetic is exact; nonzero reduction modulo the chosen prime proves nonzero rational determinant. The subsequent geometric support and quantitative bounds use exact Fraction arithmetic.

The macro size here is a finite control, not a claim of arbitrary DHJ density for \(H=2\). The arbitrary transversal ratio remains from the original density Hales–Jewett macro stock and the preceding generic global-cubic argument.
