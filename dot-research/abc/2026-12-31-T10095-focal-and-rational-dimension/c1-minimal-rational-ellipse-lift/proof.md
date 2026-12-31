# Minimal ambient dimension for exact full ellipsoid traces, and a rational optimal R⁴ chart for planar ellipses

This is an independent sharpening of the Veronese–Danzer bridge 131. It separates the exact obstruction in the original three-dimensional setting from the explicit four-dimensional analytic test of the invisible-jet conjecture.

## 1. The exact ambient dimension is optimal

For m≥1 the complete range family of all bounded actual ellipsoids in R^m can be realized, on all affine-chart points simultaneously, by true Euclidean balls in dimension
\[
                      d_*=\binom{m+2}{2}-2.
\]
For m≥2 the analytic construction and all sign identities are proved in 131; for m=1 it is simply intervals. This dimension is **minimal**, even if one asks only to map every finite stock separately to some ambient stock while preserving every ellipsoid trace. No continuity, rationality, or particular lifting formula is imposed on an alleged lower-dimensional map.

Let L=binom(m+2,2), the dimension of affine quadratic polynomials on R^m. Take these L−1 distinct actual points on the unit sphere:
\[
       \{\pm e_i:1\le i\le m\}
       \ \cup\
       \{(3e_i+4e_j)/5:1\le i<j\le m\}.                             \tag{1}
\]
If \(h(x)=x^T A x+b\cdot x+c\) vanishes at all these points, evaluations at ±e_i give b_i=0 and A_ii=−c. Evaluation at a mixed point in (1) then gives \(24A_{ij}/25=0\). Thus the kernel of the L−1 evaluation functionals is exactly the one-dimensional space of multiples of \(|x|^2-1\). Their evaluation map has rank L−1 and is surjective onto arbitrary real values on this fixed stock.

For each subset of its labels choose h taking value −1 on the desired included labels, +1 on the others. Then
\[
                      q_\eta(x)=|x|^2-1+\eta h(x)
\]
has positive definite quadratic part for sufficiently small η>0, and q_\eta(0)<0, so defines an actual genuine nonempty bounded ellipsoid. Its signs on (1) are exactly the prescribed strict signs. Hence the stock is shattered by bounded open ellipsoids, and also by closed ellipsoids because all these signs are strict. The points are rational; solving the rational evaluation linear system gives a rational h and one can take small positive rational η preserving positive definiteness, so true rational squared-length quadratic data suffice.

In R^D ordinary balls cannot shatter D+2 points. Indeed any such distinct points \(p_i\) have a nonzero affine dependence λ with Σλ_i=0 and Σλ_i p_i=0. There are both positive and negative λ_i. For every ordinary ball power \(F(p_i)=|p_i|^2-2c\cdot p_i+e\),
\[
                         \sum_i \lambda_i F(p_i)=\sum_i\lambda_i|p_i|^2
\]
is independent of c,e. Choosing inside exactly the indices with positive λ would force the left side strictly negative for open ball traces (negative values on all positive λ, nonnegative values on all negative λ); choosing those with negative λ forces it strictly positive. In the closed convention the same strict inequalities follow from the outside labels instead. Indices with λ=0 may be assigned arbitrarily. Both choices cannot be realized. Duplicate images of labeled points would already preclude shattering. Thus no stock of D+2 labels is shattered by these ball ranges. Comparing with (1) yields D≥L−2, proving minimality.

Specifically all planar ellipses require ambient dimension at least four for exact trace preservation, even on small rational stocks. This does NOT rule out approximate heavy-range reductions, selected ellipsoid subfamilies, or a different method for the original C1 3D questions. The obstruction is to exact representation of every ellipsoid trace on every stock.

## 2. A simple exact rational optimal chart for m=2

The four-dimensional sphere-matrix stereographic construction of 131 specializes, up to a fixed Euclidean similarity and a choice of coordinates on its tracefree plane, to the following remarkably simple rational map:
\[
            Z(x,y)=\frac{(y^2-1,\ 2xy,\ 2x,\ 2y)}{1+y^2}
                       \in\mathbb R^4.                             \tag{2}
\]
Indeed on the corresponding Frobenius plane the matrices have diagonal (0,s,−s) and off-diagonals (u,v,w), with norm²=2(s²+u²+v²+w²); the formulas in 131 give exactly these coordinates after a common scaling. We can verify the entire result directly without any matrix geometry. The identity
\[
                        |Z(x,y)|^2=\frac{1+y^2+4x^2}{1+y^2}         \tag{3}
\]
follows by squaring its four components. Moreover \(1-Z_1=2/(1+y^2)>0\), and
\[
                     y=\frac{Z_4}{1-Z_1},\qquad
                     x=\frac{Z_3}{1-Z_1}.
\]
Thus (2) is an injective regular real-analytic chart with analytic inverse on its image; on any compact parameter rectangle all area-Jacobian bounds follow.

Write an arbitrary real affine quadratic as
\[
                     q=A x^2+2B xy+C y^2+2D x+2E y+F_0.
\]
Set
\[
      a=A/4,\quad
      \ell=((C-F_0)/2,\ B,\ D,\ E),\quad
      e=(C+F_0)/2-a.
\]
Equations (2),(3) give the exact identity
\[
                      (1+y^2)(a|Z|^2+\ell\cdot Z+e)=q(x,y).          \tag{4}
\]
This uses every affine quadratic monomial once; the correspondence of the six coefficients is invertible. In particular \(I_p^{(2)}=0\) at every point of this actual chart in the terminology of 130 (a value and two-jet zero after multiplying by a nonzero smooth factor would force the quadratic to be identically zero).

For any genuine bounded nonempty ellipse q<0 the matrix \(\left(\begin{smallmatrix}A&B\\B&C\end{smallmatrix}\right)\) is positive definite, hence A>0 and a>0. The corresponding actual R⁴ ball has center and radius squared
\[
                    c_*=-\ell/(2a),\qquad
                    r_*^2=|\ell|^2/(4a^2)-e/a>0.                    \tag{5}
\]
Its positivity follows from (4) at any included parameter point. Equations (4),(5) give **exact** ordinary sphere power signs on every x,y, with no limit and no sign approximation. They hold for strict and nonstrict boundary conventions. Conversely every actual ball on the chart pulls back to a quadratic with A=4a>0 by (4); it need not be an ellipse because its other Hessian entries may have negative direction.

The coordinate rank threshold in section 1 and this formula establish a minimal-dimension **rational** universal planar-ellipse trace realization. In particular the exact extra degree of freedom necessary to accommodate arbitrary rotated ellipses is genuinely four-dimensional, not a missing normalization of the original three-dimensional sphere model.

## 3. Bit height and finite strict traces

Suppose the rational parameter stock coordinates and the rational ellipse coefficients each have numerator/denominator bit length at most B (dimensions here fixed). Equations (2),(5) are a fixed finite number of rational arithmetic operations, with nonzero denominators 1+y² and a. Hence every resulting coordinate, center coordinate and radius squared has rational bit length O(B). The magnitude of the radius squared is between 2^-O(B) and 2^O(B) when it is positive. The actual radius itself may be an irrational square root; the sphere is still a perfectly actual Euclidean sphere with rational radius squared. If a finite-stock rational radius is required, it is possible to preserve all prescribed strict signs with O(B) bits as well.

For the last claim, each nonzero true squared power at an actual rational stock site is a nonzero rational of O(B) bits and thus has absolute value at least 2^-O(B), uniformly over that finite bank (the constant depends only on the fixed arithmetic expressions, not the number of sites/queries). Choose a positive rational radius arbitrarily close to the square root of r_*², within an error 2^-C B for a large enough constant C, so its squared value is within half the common nonzero power margin. For an open trace with original boundary equalities choose the slightly smaller radius (retaining all strict interiors and excluding the equalities); for a closed trace choose the slightly larger radius (retaining the whole original boundary). The approximating rational can have O(B) numerator/denominator bits by the magnitude bounds and a dyadic grid at this precision. At no step is a continuous ellipse boundary claimed preserved after rational-radius perturbation; exact continuous equality is (4) with the true r_* of (5).

For completeness the general stereographic matrix formula in 131 is rational over the fixed Frobenius metric if x and Q are rational, since the sphere's squared norm and the pole matrices are rational. It can be represented in physical Euclidean coordinates by a fixed orthogonal identification of that subspace (algebraic constants independent of all inputs), or by keeping all matrix entries with their Frobenius Euclidean norm at larger ambient dimension. The explicit minimal four-dimensional formula (2) avoids even those fixed algebraic basis constants. No rational-minimal-coordinate claim for all higher m is needed here.

The bit statement is a transfer conditional on given short-bit ellipse input/traces. It does not construct short-bit full-log witnesses below four-dimensional ambient dimension, or improve the original free three-dimensional critical short-bit problem.

## 4. Controls

The replay verifies the rational evaluation rank on the stock (1) in several dimensions (for m=2 explicitly all 32 desired strict patterns by solving the interpolation system and selecting genuine positive definite ellipses), exact positive radius and sign identity of (2)–(5) on rational rotated ellipses, including both open and closed boundary labels, bounded rational-radius perturbations preserving those labels, and observed bit-growth bounds under explicit large-bit rational banks. These are exact arithmetic checks of the dimension-minimal representation and precision transfer; the proof of VC minimality is the affine-dependence argument above.
