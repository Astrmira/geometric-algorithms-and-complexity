
# Further consequences of the joint halfspace transverse mean theorem

These are deductions from the preceding joint-net theorem; no extra geometric approximation is assumed.

## 1. An additional logarithmic saving in the number of normal bands

Use that theorem's notation: \(e_i=\max(1,|z_i|/\gamma)\), layer \(j\) has height bound \(E_j\gamma=2^j\gamma\), mass \(p_j\), and \(\sum_j p_j E_j\le2(1+C)\). The collection of query ratios occupies at most \(B\) nontrivial dyadic magnitude bands, plus the bounded small-ratio case. The joint shears gave a layer net at threshold \(k_j\) of size
\[
                   O((n_j/k_j)(1+j+\ln(2+B))).
\]

There is also a trivial layer bound independent of the number of ratios:
\[
                       O((n_j/k_j) E_j).
\]
Indeed round the slab's coordinate \(z_i\) into \(O(E_j)\) scalar bins of width less than \(\gamma/2\). On each bin replace the heights by its representative. The original tests in four coordinates then become ordinary 3D halfspaces in \(y\), preserving the separation margin signs. Allocate the layer's absolute threshold to bins proportionally to the square root of their cardinalities; the sum of bin-net costs is at most \(O(E_j n_j/k_j)\) by Cauchy--Schwarz (or use the same threshold divided among all bins).

Choose
\[
 a_j=\min\{2^j,\,1+j+\ln(2+B)\},\qquad
 T=\sum_j\sqrt{p_j a_j},\qquad k_j=k\sqrt{p_j a_j}/T.
\]
The layer thresholds sum to \(k\); each actual heavy query must qualify in at least one layer. Total union cost is \(O(RT^2)\). With \(L_B=1+\ln(2+B)\),
\[
 \begin{aligned}
  T^2&\le\left(\sum_j p_j 2^j\right)
        \sum_{j\ge0}\min\left\{1,\frac{j+L_B}{2^j}\right\}\\
     &\le O\bigl((1+C)(1+\ln(1+L_B))\bigr).
 \end{aligned}
\]
For the last sum, split at \(J=\lceil\log_2(1+L_B)\rceil\): the first \(J+1\) terms are at most one, and the remaining geometric tail \(\sum_{j>J}(j+L_B)2^{-j}\) is bounded. Thus
\[
                    \boxed{\tau\le O\bigl((1+C)R
                               [1+\ln\ln(3+B)]\bigr).}              \tag{1}
\]
This improves the original joint-net bound by one logarithm, whenever \(B\) tends to infinity.

For all separated tests in an arbitrary mean slab, tests with tangential coefficient norm \( \|u\|D_y\le\gamma/2\), where \(D_y\) is the diameter of the tangential projected stock, are equivalent to one-dimensional height thresholds; the two global extrema suffice for these. Every other test has ratio magnitude at most \(2\sqrt3 D_y/\gamma\) after choosing a largest-magnitude tangential coefficient. Thus \(B=O(1+\ln(2+D_y/\gamma))\). Combining with (1), and the two extrema, gives
\[
 \tau\le O\left((1+C)R\left[1+
          \ln\ln\bigl(3+\ln(2+D_y/\gamma)\bigr)\right]\right).          \tag{2}
\]
For bounded \(D_y\) and \(\gamma\ge R^{-O(1)}\), this is
\(O_C(R[1+\ln\ln\ln(3+R)])\), improving the general bare first-moment \(O(R\ln\ln R)\) upper bound in this specific precision/margin regime. No such relation between \(\gamma\) and \(R\) is assumed in the original ten-equation endpoint, so (2) is not a full endpoint proof.

## 2. Two mean-small affine normals completely eliminate the directional issue

Suppose an arbitrary sample has mean distances \(O(\gamma)\) to two affine three-flats whose unit normal lines meet at an angle bounded below by a fixed positive constant. Then every unit test normal has tangential component bounded below relative to at least one of the two flats. Formally, the maximum of its distances to the two normal lines is a continuous positive function on the compact unit sphere, with a positive minimum because the two lines do not coincide.

Split the test family according to one of the two flats providing this transverse lower bound. Apply the preceding theorem to each family and take the union of their nets. It follows that **all** separated affine tests on such a stock have a strong net of size \(O(R)\) under the two mean-small distance budgets. Test normals of norm below one may be scaled to unit length, preserving or increasing their normalized margin; a zero-normal constant hit query is trivial.

This gives an independent short route to the known eleven-moving-equation first-moment linear regime. The main monograph's affine-row argument produces at least \(m-9=2\) independent affine restrictions. For every normalized unit combination of those rows, the mean absolute evaluation is \(O(\gamma)\); at a common site of small residual, its constant term is bounded by its spatial coefficient norm plus \(O(\gamma)\). Hence the spatial coefficient matrix on these independent affine combinations has a uniform positive minimum singular value after orthonormalizing the restricted coefficient rows. One may choose two uniformly transverse physical affine normals, each with mean distance \(O(\gamma)\). The two-flat deduction then applies.

For ten equations, only one affine row is guaranteed. If the sample can be decomposed into a bounded number of parts, each with two such mean-small transverse affine directions and uniformly controlled mean-budget constants, allocating a fixed fraction of the absolute threshold to each part would also prove the full linear endpoint. This explains why proving a second mean-small direction in the remaining tangent/degenerate local charts would suffice, independently of their finer fiber geometry. No such general second-direction conclusion is claimed here.

These consequences are analytic deductions from the earlier proved joint halfspace and shear arguments and need no additional approximate geometric control. The obstruction of main result R02F (linear dependence on the number of parallel site planes can be sharp for unrestricted-margin 3D ball stocks) also warns against simply replacing the independent slab-bin cost by a universal logarithmic function of their number. The real margin and directional coupling matter in the residual problem.
