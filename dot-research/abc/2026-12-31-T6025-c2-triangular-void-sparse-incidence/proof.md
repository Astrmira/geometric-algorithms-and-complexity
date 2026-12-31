# C2 low-codegree incidence on incomplete two-factor stocks: the triangular-void invariant and random thinning

This is a precision-free deterministic obstruction to polynomial average incidence on a natural but proper subclass of free three-dimensional ball stocks. The invariant separates arbitrary missing product cells from full products; fixed positive occupancy density by itself is not enough. Application is to a finite product lattice on a circular cylinder (also the two-factor spherical model), with arbitrary missing cells, arbitrary true ball radii and centers, and no margin or coordinate-precision requirement. It does not apply to generic continuous IID samples, where both coordinate values are almost surely distinct, or to free three-dimensional stocks in general.

## 1. The deterministic combinatorial theorem

Let the stock be a subset \(P\subset [m]\times[n]\), with at most one actual distinct label in each occupied cell, and let \(N=|P|\). Put
\[
 \omega(P)=\max\{s:\ (i_a,j_a)\in P\ (1\le a\le s),\quad
 i_a\text{ distinct},\ j_a\text{ distinct},\quad
 (i_b,j_a)\notin P\text{ for all }b>a\}.
\tag{1}
\]
An empty stock has \(\omega=0\). This is a triangular zero pattern with occupied diagonal in a suitably reordered square submatrix of the occupancy matrix. It depends on actual incidence only, not on geometric spacing, precision, or ordering of the real coordinate values. Two immediate bounds are
\[
 \omega(P)\le\operatorname{rank}_{\mathbb F}(\mathbf 1_P)
 \quad\text{over every field }\mathbb F,\qquad
 \binom{\omega(P)}2\le mn-N.
\tag{2}
\]
The chosen square submatrix is triangular with diagonal ones, hence determinant one in the chosen orders, including characteristic two. The \(\binom{s}2\) specified absent cells are distinct.

Give each row and column fiber a fixed linear or cyclic ordering of its occupied labels. Let \(G\) contain edges between consecutive labels in each fiber, including the wrap edge for cyclic ordering when distinct; count duplicate edges only once. In particular \(|E(G)|\le2N\).

Suppose a family \(\mathcal A\) of true traces has the following two properties for every trace \(A\).
1. There are real \(f_i,g_j,t\), possibly unrelated for different traces, such that \(A=\{(i,j)\in P:f_i+g_j>t\}\). The identical argument works for a non-strict inequality.
2. On every row and column fiber, the true hit labels form an interval in its prescribed linear or cyclic order (empty, singleton and full fibers allowed).

Then the connected components of the induced graph \(G[A]\) agree with the components of the graph joining all pairs of true hits in a common row or column. Indeed, the hit interval property joins every common-fiber pair by a chain of consecutive actual hit labels. Let one representative \((i_a,j_a)\) be chosen from each such component. All their row indices are distinct and all their column indices are distinct. Reorder them so that \(f_{i_a}\) is nondecreasing, resolving ties arbitrarily. For every \(b>a\),
\[
          f_{i_b}+g_{j_a}\ \ge\ f_{i_a}+g_{j_a}>t.
\tag{3}
\]
Thus the crossed cell \((i_b,j_a)\), **if occupied**, would be a true hit sharing column \(j_a\) with the representative of component \(a\) and row \(i_b\) with the representative of component \(b\). This would join the components, a contradiction. All these crossed cells must actually be absent. Consequently
\[
       c(G[A])\le\omega(P),\qquad
       |E(G[A])|\ge |A|-\omega(P).
\tag{4}
\]
This also holds for the empty trace; the lower bound then is harmless.

Now take any finite family of distinct qualifying traces, or a finite indexed family if multiplicities are included in its codegree. Assume that any pair of distinct original labels co-occurs in at most \(\lambda\) family traces. Write \(M=|\mathcal A|\), \(I=\sum_{A\in\mathcal A}|A|\). Each fixed edge of \(G\) is contained in at most \(\lambda\) traces. Summing (4) over the family yields the stronger mass inequality
\[
             I-M\omega(P)\le\lambda|E(G)|\le2\lambda N.
\tag{5}
\]
In particular when all traces have at least \(k>\omega(P)\) hits,
\[
       \boxed{M\le\frac{\lambda|E(G)|}{k-\omega(P)}
                    \le\frac{2\lambda N}{k-\omega(P)},\qquad
              I\le\frac{2\lambda N}{1-\omega(P)/k}.}
\tag{6}
\]
For \(k\ge(1+\eta)\omega(P)\), \(k>0\), this is \(M=O_\eta(\lambda N/k)\) and average label incidence \(I/N=O_\eta(\lambda)\), with no precision assumption. The denominator condition is essential. No bound of this form is asserted at or below \(\omega\).

The component obstruction (1) is exact for the abstract additive class without fixed order restrictions, if the component graph uses all common-fiber hit pairs. Given the witness of size \(s\), set \(f_{i_a}=a,\ g_{j_a}=-a\), threshold \(-1/2\), and give off-witness rows or columns a common sufficiently negative score, e.g. \(-3s-3\). Among witness rows and columns, cells with later row and earlier column would be hits but are absent. Cells with earlier row and later column are misses. Precisely the \(s\) diagonal labels remain hits. Thus the largest component count over all such scores equals \(\omega(P)\). This statement is not a claim that arbitrary fixed coordinate positions realize every additive score.

## 2. Literal free-ball and spherical models

Take arbitrary distinct real \(x_i\) on the axis and arbitrary distinct circle marks \(\theta_j\) modulo \(2\pi\). The actual three-dimensional stock is
\[
             F(i,j)=(x_i,\cos\theta_j,\sin\theta_j),\quad(i,j)\in P.
\]
For any actual open ball of center \((a,b,c)\) and radius \(r\ge0\), its signed power is exactly
\[
 r^2-\|F(i,j)-(a,b,c)\|^2
   =-(x_i-a)^2 + 2b\cos\theta_j+2c\sin\theta_j
       + r^2-1-b^2-c^2 .
\tag{7}
\]
Thus the family of **all** actual ball traces is additive. The axial hit condition at fixed angle is an interval in the real axis; the angular hit condition at fixed axial key is a single circular arc (including the constant angular-score case). Intersecting either with the occupied marks of its own fiber preserves the consecutive interval property, regardless of all holes on that fiber. The prescribed orders in §1 are actual axis order and circle order, not the query's preference order. Formula (3) sorts only the selected component representatives by the current additive row score, so no common query ordering is needed. Formula (6) applies simultaneously to every possible finite qualifying family of free balls, even after selecting it adaptively from the stock. There is no restriction on the radius table, the center set, coordinate spacing, bit length, or separation. Ties at a ball boundary are simply misses for an open ball, or hits for a closed ball.

Exactly the same proof applies on the fixed Clifford product torus \(F(i,j)=(a\cos\phi_i,a\sin\phi_i,b\cos\theta_j,b\sin\theta_j)\subset S^3\), \(a,b>0,\ a^2+b^2=1\), for all affine caps, with cyclic order in both factors. A four-dimensional cap whose boundary is tangent or whose restriction is identically constant causes no exception. One may identify cap traces with interior or exterior ball/halfspace traces in a fixed stereographic chart not containing any stock point at its pole. Linear-order and cyclic-order versions have the same edge count.

## 3. Independent random deletion of a finite product grid

Suppose every cell of a fixed \(m\times n\) product grid is independently retained with probability \(0<p<1\). Put \(U=mn\), \(q=1-p\), \(\alpha=-\ln q\). For a fixed ordered list of \(s\) pairs with all row indices distinct and all column indices distinct, the \(s\) required ones and \(s(s-1)/2\) required zeros are distinct Bernoulli entries. Its witness probability is precisely \(p^s q^{s(s-1)/2}\). If \(\omega\ge s\), such an ordered witness exists by taking the first \(s\) of a longer one. There are at most \(U^s\) ordered lists, or more precisely \((m)_s(n)_s\). Hence
\[
              \Pr\{\omega\ge s\}
              \le (Up)^s(1-p)^{s(s-1)/2}.
\tag{8}
\]
The bound is zero if \(s>\min(m,n)\). For example, with arbitrary fixed \(\epsilon>0\) take
\[
s=1+\left\lceil\frac{(2+\epsilon)\ln(2+Up)}{\alpha}\right\rceil .
\]
When \(s\le\min(m,n)\), (8) is at most
\(\exp[-(\epsilon/2)s\ln(2+Up)]\). Independently \(N\) is binomial with mean \(Up\). For fixed positive \(p<1\) and \(U\to\infty\), \(N\asymp_p U\) with probability tending to one and \(\omega=O_p(\ln N)\) with probability tending to one. The full grid \(p=1\) has \(\omega=1\) when nonempty.

Combining (6) and (8), for any fixed \(p>0,\lambda\) and sufficiently large fixed \(C_p\), with high probability every family of true physical ball traces on the retained cylinder stock with pair codegree at most \(\lambda\) and sizes at least \(k\ge C_p\ln(2+N)\) satisfies
\[
           M=O_p(\lambda N/k),\qquad I/N=O_p(\lambda).
\tag{9}
\]
The event depends only on the occupancy mask, so the actual geometric coordinate positions can be fixed or even chosen after reading the mask; the conclusion is uniform in those positions and in the subsequent queried spheres. This is independent Bernoulli thinning on a finite grid, not a random continuous product law. If \(p\) decreases with the dimensions, (8) still gives an explicit threshold involving \(\alpha\), and one must not replace it by the fixed-density logarithmic statement without checking the size and concentration conditions.

There is also a deterministic consequence for arbitrary deletion of \(H\) cells from a full product: by (2), \(\omega\le(1+\sqrt{1+8H})/2\), so \(k\) larger than this number by a fixed ratio suffices for (9). The algebraic rank bound in (2) can be much stronger for structured masks, and likewise requires no coordinate assumptions.

## 4. True rational dense counterexample to using density alone

For every \(m\ge2\) take the mask \(P=\{(i,j):1\le i\le j\le m\}\), of size \(m(m+1)/2\), asymptotic density \(1/2\). Its diagonal has an ordered triangular void of length \(m\), and \(\omega=m\) by row count. It remains to show that a **real single sphere**, not only an abstract score, can pick all of these diagonal cells and nothing else.

Set \(t_i=i/(2m+2)\), \(u_i=2t_i/(1-t_i^2)\), and
\[
 x_i=\frac{1-t_i^2}{1+t_i^2},\qquad
 (y_i,z_i)=\left(\frac{1-u_i^2}{1+u_i^2},\frac{2u_i}{1+u_i^2}\right).
\tag{10}
\]
These actual rational circle marks satisfy \(y_i^2+z_i^2=1\) and \(y_i=2x_i^2-1\). The positive \(x_i\) are strictly decreasing. Put \(p_{ij}=(x_i,y_j,z_j)\) and center \(c=(0,1/4,0)\). At squared radius \(r_0^2=25/16\) the exact power equals
\[
                 r_0^2-\|p_{ij}-c\|^2=x_j^2-x_i^2 .
\]
Let \(d=\min_{i<m}(x_i^2-x_{i+1}^2)>0\), and use actual squared radius \(r^2=25/16+d/2\). All diagonal powers are \(d/2>0\); every occupied off-diagonal cell \(i<j\) has power at most \(-d/2<0\). This is a strict physical ball of positive real radius, with rational center, sites and squared radius, all powers exact rational. On this true trace the induced graph has no edges, exactly \(m=\omega(P)\) components. Thus neither high product occupancy density nor genuine circular cylindrical geometry alone forces the connectedness premise that would improve (6) below its stated threshold. This is a sharp obstruction to *the component counting mechanism*, not a construction of polynomial mean incidence or a lower bound for every possible strong-net theorem.

## 5. Replay and scope

The independent replay exhausts all 64 occupancy masks and 46 additive Ferrers trace matrices of shape 2×3, and all 512 masks and 230 Ferrers matrices of shape 3×3. It checks 120,704 abstract traces, 23,364 cross-cell constraints, exact equality of maximum abstract component count to the triangular-void invariant, and the binary rank bound. The physical part uses five original rational cylinder stocks (four independently thinned), 3,149 true open-sphere queries with strict signs, 115,409 exact power evaluations, every component identity and edge lower bound, and 95 actual cross-cell absence checks. It greedily forms multiple actual qualifying families at codegrees 1, 2 and 4 and verifies both inequalities (5),(6). Four further rational triangular stocks at \(m=3,6,12,20\) have 315 strict actual powers and diagonal component obstruction. Three larger randomly retained masks give nonvacuous exact union-bound checks, with actual void numbers 3, 4 and 3. Their displayed log bounds are solely diagnostics; the bound-less-than-one comparisons use exact integer numerator/denominator arithmetic.

The supplied upper theorem is useful for the current C2 sparse-incidence frontier because it excludes polynomial average label incidence on arbitrary randomly thinned bounded-density cylinder grids at the logarithmic scale without any precision assumptions, and offers a finite deterministic mask invariant for other structured deletions. It does not give the required upper bound on all arbitrary three-dimensional stocks, nor an affirmative free lower witness. It does not resolve the moving ten-equation first-moment question. The previous porous/deterministic product-kernel net theorem has different quantifiers (actual IID continuous coordinates or specially designed full stock, and a net rather than a pair-codegree restricted family); it is not used here.
