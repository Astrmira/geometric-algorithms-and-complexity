# Four-dimensional unit-ball contrast on one-point circle pencils

The uniform three-dimensional sparse-incidence obstruction applies to arbitrary circles through one common point, at logarithmic source precision, even for arbitrary real inversion-pole positions. The R⁴ traceless-lift construction previously supplied logarithmic-size high-degree traces on few lines, but with varying radii. The following additional dimensional control reaches the same sparse-incidence profile using **genuine unit balls**, rational sites and rational query centers, and a common-point pencil of only logarithmically many actual circles in R⁴. An exact radius adjustment before inversion is the key. It is not enough simply to say the inverted radii are close.

## 1. Shift the traceless-lift table to a large integer base

Let q≥4 and \(r=\lceil\log_2 q\rceil\). Use exactly the directions and carrier feet of the earlier traceless-lift packet:
\[
   D_\ell=1+\ell^2,\quad
   u_\ell=((1-\ell^2)/D_\ell,2\ell/D_\ell,0,0),\quad
   p_\ell=(0,0,-(u_{\ell,1}^2-u_{\ell,2}^2)/4,
                        -u_{\ell,1}u_{\ell,2}/2),
\quad 1\le\ell\le r .
\]
Every \(\|p_\ell\|=1/4\), perpendicular to u_\ell. Put \(D_*=1+r^2\), and take the integer
\[
                               T=100qD_*^2 .
\]
For queries let \(x=T+i,\ y=T+j,\ 1\le i,j\le q\), and choose
\[
             c=(x,y,x^2-y^2,2xy),\quad s=x^2+y^2,\quad b=s+1/4 .
\]
The traceless quadratic cancellation proves
\[
                        \|c\|^2=s^2+s,\qquad
                        d(c,L_\ell)^2=b^2
\tag{1}
\]
on every carrier \(L_\ell=p_\ell+\R u_\ell\). The tangent label scalar is \(t=u_{\ell,1}x+u_{\ell,2}y\).

On each carrier stock every consecutive scalar \(m/D_\ell\) with integer m in the full range of \((1-\ell^2)(T+i)+2\ell(T+j)\) for the query grid, inclusive. The common shift changes no per-carrier range length. As before,
\[
              n_\ell=(q-1)(|1-\ell^2|+2\ell)+1,\qquad
                                   N=\Theta(qr^3).
\tag{2}
\]
The tangent label is present for every grid query. Intracarrier scalar gaps are at least \(1/D_*\); every other label's squared distance to c is at least \(b^2+1/D_*^2\). All carriers are disjoint and avoid the origin because their nonzero perpendicular feet are different.

## 2. An exact small positive radius adjustment to enforce a common post-inversion radius

Write
\[
       s_{\min}=2(T+1)^2,\quad s_{\max}=2(T+q)^2,\quad
       b_{\min}=s_{\min}+1/4,\quad b_{\max}=s_{\max}+1/4 .
\]
For the tangent sphere, its inversion denominator at the origin is
\[
                     D_b=\|c\|^2-b^2=s/2-1/16>0 .
\]
Choose a single positive reciprocal target radius
\[
   \kappa=\frac12-\frac{3}{16b_{\min}}-\zeta,\qquad
                     \zeta=\frac1{100D_*^2b_{\max}},\qquad K=1/\kappa.
\tag{3}
\]
For these parameters \(1/4<\kappa<1/2,\ 2<K<4\). For every query define \(\rho>0\) to be the unique positive root
\[
                               \rho^2+\kappa\rho=\|c\|^2 .
\tag{4}
\]
We show this increases the tangent squared radius slightly but uniformly safely.

Let \(E=D_b-\kappa b\). Substitute (3), using \(b=s+1/4\):
\[
                                   E=\frac{3(s-s_{\min})}{16b_{\min}}
                                               +\zeta b>0 .
\]
At \(\rho=b\) the left side of (4) minus its right side is \(-E<0\), and the left side strictly increases for positive \(\rho\). Therefore \(\rho>b\). Set \(\Delta=\rho^2-b^2>0\). Equation (4) is equivalent to
\[
                  \Delta+\kappa(\rho-b)=E,\qquad
                  \rho-b=\Delta/(\rho+b).
\tag{5}
\]
Since \(T\ge q\), \(b_{\min}/b_{\max}\ge1/4\), hence \(E\ge\zeta b_{\min}\ge1/(400D_*^2)\). With \(b_{\min}\ge1\), the multiplicative factor \(1+\kappa/(\rho+b)\le2\) in (5) implies \(\Delta\ge1/(800D_*^2)\).

For the upper bound, \(s_{\max}-s_{\min}=2(q-1)(2T+q+1)\le6Tq\) and \(b_{\min}\ge2T^2\). Thus
\[
 E\le\frac{9q}{16T}+\frac1{100D_*^2}
                    =\frac1{64D_*^2}
\tag{6}
\]
by \(T=100qD_*^2\). We have proved the genuine strict inflation bounds
\[
                        \frac1{800D_*^2}\ \le\ \Delta\
                                         \le\frac1{64D_*^2}.
\tag{7}
\]
Consequently the sphere of center c and adjusted radius \(\rho\) gives exactly the original r-label incidence trace as a strict actual open ball. On the selected labels its power is \(-\Delta\); on all other labels its power is at least \(1/D_*^2-\Delta\ge63/(64D_*^2)\). In particular the minimum strict power magnitude is at least \(1/(800D_*^2)\).

## 3. Invert and scale: all target radii exactly one

By (4) the original adjusted-ball inversion denominator is \(D_\rho=\|c\|^2-\rho^2=\kappa\rho=\rho/K>0\). Inversion about the origin maps this genuine inner ball to another genuine inner ball with center \(c/D_\rho\) and radius \(\rho/D_\rho=K\), **exactly the same K for every query**. Scale all coordinates by \(1/K\). The target sites and exact target unit-ball centers become
\[
                  Y(p)=\frac{p}{K\|p\|^2}, \qquad C(c)=c/\rho .
\tag{8}
\]
Every carrier line avoids the inversion pole, since its foot norm is 1/4, so it maps to a real circle through the origin. The common scaling preserves this property. The circles are distinct and any two share only the origin (the original lines were disjoint). All site labels are finite and distinct, and Y(p) is explicitly rational of logarithmic bit height, since the source p and K are rational of polynomially bounded heights in q and r.

The exact target unit-ball power is related to the actual source power by
\[
                 \|Y(p)-C(c)\|^2-1
                     =\frac{\|p-c\|^2-\rho^2}
                                  {K\rho\,\|p\|^2}.
\tag{9}
\]
This follows from the standard inversion affine power identity, then scaling by 1/K (or directly from (4) expanding both sides). Every denominator is positive, so every trace is preserved literally.

For a stock scalar t on any carrier, \(|t|\le\sqrt{s_{\max}}\) since it lies between extrema of the unit linear projection of the grid. Thus \(\|p\|^2=t^2+1/16\le2s_{\max}\), while \(\rho<\|c\|\le2s_{\max}\), K<4. By (7)–(9) the target strict power magnitude has the explicit lower bound
\[
                         |\|Y-C\|^2-1|
                                 \ge\frac1{12800D_*^2s_{\max}^2}.
\tag{10}
\]
Also \(\|Y\|\le2\) because the source \(\|p\|\ge1/4\), K>2; and \(\|C\|^2=\|c\|^2/\rho^2=1+\kappa/\rho<4\). Thus every target point and exact center is in a bounded ball despite the large source T.

## 4. Rational centers while keeping the radius exactly one

The exact \(\rho\) in (4) need not be rational. We must not claim logarithmic rational query precision from an unspecified algebraic formula. Instead choose a positive dyadic rational approximation \(\widehat \rho\) with
\[
                   |\widehat\rho-\rho|
                         \le \varepsilon
                          :=\frac1{10^7 D_*^2s_{\max}^2}.
\tag{11}
\]
Because \(1<\rho<2s_{\max}\) and smax is polynomial in q,r, this is possible with O(log q+log r) bits. For example bracket the positive root on a dyadic grid of spacing at most ε, using the strict monotonicity of the rational polynomial in (4). Use the rational center \(\widehat C=c/\widehat\rho\), keeping radius **exactly one**.

Then \(\widehat\rho\ge\rho/2\), and the center displacement has norm
\[
                   \|\widehat C-C\|
                  =(\|c\|/\rho)
                            \frac{|\widehat\rho-\rho|}{\widehat\rho}
                       \le4\varepsilon .
\]
Since \(\|Y-C\|\le4\), the induced squared-power change is at most \(32\varepsilon+16\varepsilon^2\), strictly smaller than the lower margin in (10). Every source-selected target label remains a strict unit-ball hit, and every other target label remains a strict miss. All center coordinates of \(\widehat C\) are rational of O(log q+log r) bits because all c coordinates are polynomially bounded integers and \(\widehat\rho\) has a polynomial-height dyadic representation. No transcendental or uncontrolled real parameter is required by this final target realization.

## 5. Sparse incidence and scope

The target incidence table has q² distinct r-uniform traces, one hit on every circular carrier for every (i,j). The original pair uniqueness calculation is exact and remains unchanged: different original directions are nonparallel, so their two selected labels determine (i,j), and (8) is injective. Thus pair codegree is at most one, including after rational center approximation. From (2),
\[
                        \frac{rq^2}{N}=\Theta(q/r^2)=N^{1-o(1)},\qquad
                        g=r=\Theta(\ln N).
\]
The actual stock and actual query centers/radii have logarithmic rational bit length, and every query radius is exactly one. This gives a four-dimensional, one-common-point circle-pencil control satisfying the complete sparse-incidence profile (logarithmic trace size, bounded pair codegree and polynomial average degree) excluded in three dimensions by the new uniform line/inversion theorems.

It does not assert a large strong-net lower bound, nor a fixed-unit-radius realization on the original straight lines before inversion. The proof uses the genuine four-dimensional traceless quadratic pair and then genuine circular image carriers. It does not transfer to a three-dimensional common-point circle pencil.
