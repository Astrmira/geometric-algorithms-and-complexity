# Long-suffix integer-line contacts with a vanishing auxiliary grid

This is a positive alternative scale regime for the five-dimensional DHJ tangent lift. It retains arbitrarily near-one designated facet transversal and a vanishing auxiliary fraction, but replaces the old small-\(\delta\)-after-M pair-guard restriction by a different, exact coarse-line restriction. The original-only simplex exclusion and complete nonsimplicial completion are not yet asserted here. The theorem is useful because the number of coarse integer-line types is polynomial in the auxiliary-sensitive parameters rather than in the number \(k^H\) of macros.

## 1. Integer low-cardinality abscissas and bounded normalized ordinates

Fix \(k\ge6\). For arbitrarily large \(H\), use the full word stock \([k]^H\) and choose increasing **integer** letters \(\theta_1,\ldots,\theta_k\) with distinct count sums for H letters, and all the requisite generic ordered triple ratio exclusions. They can be chosen with maximum size \(O_k((H+1)^k)\). Indeed take \(Q\) a sufficiently large fixed-k multiple of \(H+1\), and let each \(\theta_i\) range over \(D_k+1\) consecutive integers near \(Q^i\) (start \(i=1\)). Choose \(D_k\) larger than the degree of the finite product of all nonzero ordered-triple ratio exclusion polynomials in the letter coordinates. A nonzero polynomial of degree at most \(D_k\) cannot vanish on the whole Cartesian grid of that size, by induction on its variables. Superincreasing inequalities \(\theta_i>H\sum_{j<i}\theta_j\) hold throughout the grid for sufficiently large Q, so different count vectors cannot have the same sum. This proves the integer bounded-range and generic ratio requirements simultaneously.

Project to
\[
                 X_w=\sum_j\theta_{w_j},\qquad
                 Y_w=\sum_j v_j\theta_{w_j},
\]
with the \(v_j\)'s generic tiny positive rationals. As proved in the preceding low-cardinality macro packet, the only nonvertical rich macro lines are the exact standard combinatorial lines, with the intentional extra vertical equal-count fibers. The abscissa count \(P=\binom{H+k-1}{k-1}\) is polynomial in H (fixed k) and \(D_X=\max X-\min X=O_k((H+1)^{k+1})\).

Choose an integer \(G>200(D_X+1)\), with size \(O_k((H+1)^{k+1})\), and put \(g=1/G\). Choose the generic \(v_j\)'s sufficiently small that
\[
             |Y_w|<g/10,\qquad
             |L(X)|<g/10
\]
for every designated nonvertical macro line written \(y=L(x)\) and every stock abscissa X, including extrapolation outside that line's own macro interval. This is possible since its direction is \((|S|,\sum_{j\in S}v_j)\) and the finite macro data are linear in the \(v\)'s; uniform scaling of these values preserves every nonvertical collinearity and nonidentity. No lower precision bound is required. Choose positive rational count-based tangent parameters \(u_w\) as in the prior compressed macro packet (equal if and only if X equal; per-line generic rank by the invertible letter-value map), now making
\[
  0<u_w<g/10,\qquad 2u_w<|Y_w-L(X_w)|
       \quad\text{for every designated line not containing the macro }w .
\]
The second bounds use only finitely many nonzero rational values, so arbitrary small scaling of the generic level parameters suffices. In particular all parameters and guard phases below may be chosen rational. Distinct macros at the same X have distinct Y.

## 2. An arbitrarily long overlapping suffix stock

Use the actual ordinary five-dimensional tangent labels
\[
       A_{w,t}=V(X_w,t+Y_w)+u_w D_d V(X_w,t+Y_w),\quad
                     d=(0,1),\quad t=1,\ldots,M,\quad M\ge6 ,
\]
where \(V(x,y)=(x,y,x^2,xy,y^2)\). There is no small-suffix-total assumption. The integer shifts may extend arbitrarily far, and the macro ordinates within one column are densely overlapped in each unit-height layer.

For the macro line \(y=L(x)\) and designated integer suffix \(t_0\), use the shifted-line square \(q=(y-L(x)-t_0)^2\). At an original row point its score equals \(r(r+2u_w)\), with \(r=t-t_0+Y_w-L(X_w)\). If the macro lies on the designated line, this is zero precisely for \(t=t_0\). Otherwise for \(t=t_0\) its two factors have the same nonzero sign by the chosen u bound; for \(t\ne t_0\) the magnitude of r is at least \(1-2g/10>3/4\), also giving strict positivity. This proof is uniform for **all M**, unlike the old proof taking a suffix step to zero after M is fixed.

The designated row rank is exactly five in homogeneous coordinates \((1,s,s^2,u,su)\) by the same generic count-parameter construction. Its zero set is therefore a true four-dimensional facet. Every original label is a true vertex, e.g. from two distinct incident designated supports that meet at its macro/row singleton. Distinct labels are distinct physical lifted points: different columns have different X, different suffix indices in one column differ in their mean y by at least \(1-3g/10\), and within one column and suffix the distinct Y's give distinct means because their u's agree.

## 3. Only a small shared auxiliary grid

Choose one rational phase \(\phi\in[0,g)\) avoiding all finitely many residues \(L(X)\bmod g\) for designated nonvertical lines and all stock abscissas X. Since \(g=1/G\), every integer suffix shift is an integer number of g-steps, so the same phase avoids every shifted designated line for every integer t. Add the ordinary lifted auxiliary points
\[
                   V(X,\phi+jg)
\]
at each of the P stock abscissas X, at the grid heights spanning \([-1,M+2]\) (round endpoints outwards if desired). Their number is at most \(P((M+3)G+3)\). Every one is strictly positive for every designated shifted-line squared score: by the phase exclusion it lies off the designated planar line. Thus these additions preserve the exact original designated facets and original vertex status. Some added points may be nonextreme, which can only reduce their vertex cost. The final hull is full-dimensional because a designated facet has affine dimension four and there are points strict off it.

For fixed k and H increasing, its auxiliary fraction is bounded by
\[
 \frac{P((M+3)G+3)}{k^H M}
                  =O_k(\operatorname{poly}_k(H)/k^H)
\]
uniformly over \(M\ge6\), tending to zero. Density Hales--Jewett is monotone in the word length (restrict one of the equal-prefix fibers of at least the same density), so take H as large as needed both for the desired near-one designated hitting fraction and for the auxiliary-fraction bound. The designated row facets in the M suffix copies are disjoint collections of original labels, each forcing the usual \((1-\eta/2)k^H\) hits. The resulting true 5D facet transversal ratio is arbitrarily near one. No center-difference zonotope or pair covariance guard is necessary for this particular theorem.

## 4. Every remaining positive-curvature contact set is exactly on a coarse integer line

Let an arbitrary supporting affine score, nonnegative on the whole actual stock and zero at a contacted original label, have planar polynomial \(q(X,y)=C y^2+(aX+b)y+A(X)\), \(\deg A\le2\). The original label's mean ordinate is \(m=t+Y_w+u_w\); its quadratic-ordinate correction relative to \(V(X,m)\) is \(-u_w^2\). Consequently its zero equation is
\[
                            q(X,m)=C u_w^2 .
\]
Because the auxiliary grid spans well beyond both ends, choose the two auxiliary grid heights bracketing this mean at distances \(d_-,d_+\in[g,2g]\) (using the second adjacent point if the closest one is too close). Their score nonnegativity gives exactly
\[
        C u_w^2-d_-q_y(X,m)+C d_-^2\ge0,\quad
        C u_w^2+d_+q_y(X,m)+C d_+^2\ge0.
\]
Taking the weighted average with weights \(d_+/(d_++d_-)\) and \(d_-/(d_++d_-)\) cancels the derivative, giving \(C(u_w^2+d_+d_-)\ge0\), so \(C\ge0\). If \(C=0\), both inequalities force \(q_y(X,m)=0\), and the contact equation gives \(q(X,y)=0\) on the whole column. All original suffixes of that macro are contacted, at least six true vertices, so this case never yields a simplex facet.

Otherwise normalize \(C=1\). The same two inequalities now imply
\[
          |q_y(X,m)|\le2g+u_w^2/g<3g,\qquad
                 |2t+aX+b|<4g .
\]
The last bound uses \(|Y_w|,u_w<g/10\). Every contacted label therefore corresponds to a genuine integer pair \((X,t)\) within \(2g\) in its second coordinate of the affine line \(t=-(aX+b)/2\). If two contacted labels have identical X, the difference of their integer t values has absolute value less than \(4g<1\), so the suffix must be exactly the same. In particular a single macro can never have two original suffix contacts in a positive-C support.

For any three contacted labels, let \(D\) be the signed integer determinant of their coarse coordinates, i.e.
\[
  D=(X_j-X_i)(t_l-t_i)-(X_l-X_i)(t_j-t_i).
\]
The contribution of the affine line ordinate cancels exactly. The errors in the pairwise t differences are bounded by \(4g\), hence \(|D|<8D_X g<1\). Being an integer, D must be zero. Thus all coarse contact coordinates lie on **one exact integer-coordinate affine line**, and if there are two different X's it is nonvertical, of rational slope \(\kappa=(t_j-t_i)/(X_j-X_i)\). If all contacts have the same X, then all have the same suffix, all their u's are the same by the count parameter choice, and their evaluations are a genuine quadratic in distinct physical y's; at most two labels can be zero when \(C>0\).

There are at most \(P M\) coarse sites. Thus the number of possible nonvertical coarse contact lines is at most \(\binom{PM}{2}\), a polynomial bound in H,M for fixed k, rather than a number exponential in H from pairs of physical macros. Their slopes take at most \(2D_X M\) values (integer denominator at most \(D_X\), signed numerator of magnitude below M). A common planar shear by \(\kappa X+b_0\) removes their exact coarse suffix dependence in any one contact family. Under the induced affine Veronese transformation, a pure moment direction of a planar-null relation is independent of \(b_0\) and transforms only by the two-dimensional linear shear. This offers a distinct way to group later auxiliary repairs.

**Scope:** the coarse collinearity just proved is exact in the integer coordinates \((X,t)\), not the full original macro coordinates \((X,Y_w)\). We have not asserted that five contacted original labels must lie on a designated original macro line; this is a new remaining issue in the overlapping-suffix architecture. The theorem also does not assert that the resulting auxiliary grid already meets every simplex or is itself nonsimplicial. It establishes real designated facets, their high transversal ratio, an exponentially small (in H) auxiliary fraction and a new exact contact localization using only ordinary grid points without pair covariance guards.

## 5. Replay

The exact arithmetic replay uses the small explicit macro rows of the earlier low-cardinality packet with rationally normalized Y, generic count-based u scaled to the true off-line margins, rational phase and G, and literal original/auxiliary grid coordinates. It verifies the strict designated row signs for all original and auxiliary labels analytically in the integer suffix difference (so arbitrarily long suffix ranges need not be physically enumerated). It also supplies physical supporting scores on selected coarse nonvertical lines and independently checks the derivative and exact determinant inequalities on their true contact labels against actual auxiliary neighboring grid points. No numerical near-collinearity is counted as a true integer line.

## 6. Sparse two-height grid strengthening

The full mesh in section 3 can be replaced by exactly two ordinary lifted auxiliaries per coarse site: \(V(X,t-g)\) and \(V(X,t+g)\), for each stock abscissa X and each integer suffix \(1\le t\le M\). Every designated line has \(|L(X)|<g/10\), so these two points are strictly off every shifted designated line, for equal and unequal suffixes alike. An original mean ordinate has \(|m-t|<g/5\), so its own two auxiliary distances are in \((4g/5,6g/5)\). The same cancellation as in section 4 gives \(C\ge0\), and C=0 has the identical full-column consequence. Normalize C=1. Both inequalities give
\[
 |q_y(X,m)|\le 6g/5+\frac{(g/10)^2}{4g/5}<5g/4,
 \quad |2t+aX+b|<2g.
\]
The exact integer determinant estimate strengthens to \(|D|<4D_Xg<1\). Thus the whole coarse-line conclusion holds with the number of additions at most **2PM**, independent even of G, and the auxiliary fraction is at most \(2\binom{H+k-1}{k-1}/k^H\). Arbitrarily fine g is now allowed without any vertex-count penalty, provided the macro ordinate scale is selected afterward. This refinement does not resolve true micro-collinearity, since the original Y span is also reduced when g is reduced.
