# Analytic conditioning obstacle for logarithmic ball-net hardness on varying center curves
Status: quantitative fixed-shape-domain analytic regularity theorem, complementing358's growing rational degree. It is an actual ball upper under explicit complex norm and real-jet conditioning, not a global C2 short-bit theorem.

## 1. Center-only analytic family with arbitrary radii
Let c(t)∈R³, -1<=t<=1, extend coordinatewise holomorphically to the complex disk |z|<4, with real values on the real parameter interval and coordinate absolute value bounded by B>=1 throughout the disk. Centers may depend on the target stock size and threshold; we seek a uniform bound in the displayed parameters, not a curve-dependent unspecified constant.

If c([-1,1]) is planar, take the known linear R³ halfspace bound. Otherwise put

    delta = max_{t∈[-1,1]} |det(c'(t),c''(t),c'''(t))| >0,
    K = 2 + ln(C B^5 / delta) >=2

for a sufficiently large absolute C (absorbing harmless derivative constants). This is the determinant in the fixed indicated parametrization; no reparametrization-invariance claim below.

For every actual N-stock, k threshold R=N/k, and all true positive-radius balls centered on this curve (radii independently arbitrary), there is a strong net of size

    O(min{N, R[1+min{ln(2+R), ln K + ln(2+alpha(2R²))}]}).        (1)

The constant is absolute for this fixed complex domain size; alpha is the ordinary inverse-Ackermann function in the DS3 envelope bound. Thus a sequence of such curves carrying a genuine full-log Omega(R lnR) hard family as R→infinity (with k large enough that this lower is nontrivial) must satisfy

    delta <= C B^5 exp(-R^c)                                   (2)

for some fixed c>0 depending on the lower coefficient, eventually after adjusting constants. Equivalently ln(CB^5/delta) must grow at least polynomially in R; polynomial conditioning is not enough. In particular if B<=N^C1, delta>=N^(-C2) and R>=N^a for fixed positive constants a,C1,C2, then all those families have O(R[1+ln ln(4N)]) nets, sublog in R. This identifies an analytic/torsion-conditioning obstacle for certain precision-controlled query trajectories, but imposes an extra assumption on allowed center geometry not present in free C2.

## 2. Prefix-Wronskian lower from one torsion determinant
The real-analytic span of 1,c_1,c_2,c_3 has dimension4 when the curve is not contained in an affine plane. Its full Wronskian is det(c',c'',c'''), since the constant first column is 1 followed by zeros. By analytic independence (proved352 §1) it is not identically zero, so delta>0. Choose a real anchor t0 attaining the maximum on [-1,1]. Cauchy's estimate on a fixed slightly smaller disk (e.g. |z|<=3.5) gives |c_i^(j)(z)|<=C_j B through order3. In particular all derivative entries at t0 bounded by C B.

Expand the 3x3 full determinant along its last row. Some minor of the first two derivative rows and two coordinate columns has absolute magnitude >= delta/(3 C B). Within that minor expand along its second row; some first derivative entry has magnitude >=delta/[6(CB)²]. Choose this column first, the other in that minor second, the remaining coordinate third. Then the basis (1,ordered c_i) has all prefix Wronskians nonzero at the SAME t0, and their magnitudes at least delta/(C' B²) for orders 2,3,4 (the order1 constant is 1; increase C' to cover trivial B>=1). By Cauchy and determinant expansion every prefix Wronskian is holomorphic and bounded in magnitude by C'' B³ throughout |z|<=3.5.

For any one of these nonconstant prefix Wronskians W, apply the elementary Jensen zero count in the disk centered at t0 of outer radius 2.5, inner radius 2.1. The outer disk lies in |z|<=3.5 and every real point of [-1,1] has distance <=2 from t0. Jensen's formula gives the number of zeros counted with multiplicity in the inner disk at most

    ln(sup_outer |W| / |W(t0)|) / ln(2.5/2.1)
       <= C ln(C B^5/delta).

If zeros occur on the outer boundary take a slightly smaller radius still separated from 2.1; the same absolute estimate. Thus the total number of real prefix Wronskian zeros is O(K). Split the real interval at those zeros. The ECT/Rolle proof352 §1 now gives <=3 distinct zeros of any nonzero score difference on each open window, with at most O(K) windows and exceptional endpoints. This is a quantitative result, unlike simply asserting a finite analytic zero bound.

Apply the shared-sample lower-envelope cells and endpoint repair of358 §3 using this actual window count. No per-window independent sample is paid. Its proof needs only a complete score-function family with <=3 pair crossings per window and finite genericification, available here by analytic extension and tiny constant perturbations preserving finite original strict ball witnesses (352). It gives exactly (1). The general VC upper and all-label choice supply the two minima. If tau>=gamma R lnR along R→infinity, with gamma>0 fixed, (1) and ln alpha(2R²)=o(lnR) imply ln K>=c_gamma lnR eventually, after adjusting fixed constants; rearrangement yields (2). This is not a lower bound on the physical precision of arbitrary sphere stocks, only on analytic center carriers satisfying these explicit normalization conventions.

## 3. Whole one-parameter analytic ball family: analogous jet condition, no DS factor
Suppose the entire actual ball B(t) is prescribed by c(t) and positive real radius r(t) on [-1,1], both with coordinatewise holomorphic extension to |z|<4. The complex square extension of ordinary real norm uses sum of coordinate squares (no complex conjugation). Let

    V=span(1,c_1,c_2,c_3, c_1²+c_2²+c_3²-r²)

as real analytic functions, dimension m<=5. Choose an independent basis among these candidates (including 1) with each function holomorphically bounded by B0>=1 in the complex disk. Assume some real anchor t0∈[-1,1] has full jet determinant

    delta0 = |det(v_i^(j)(t0))_{0<=j<m,1<=i<=m}| >0,
    K0=2+ln(C B0^5/delta0).

Such an anchor exists for independent analytic functions; its magnitude is the relevant conditioning parameter. Then all strong nets for the prescribed whole-ball family obey

    O(min{N,R[1+min{ln(2+R),ln K0}]}).                     (3)

For proof, each physical signed power f_p(t)=||p-c(t)||²-r(t)² is in this exact span, possibly identically zero. Normalize nonzero coefficient vectors in the chosen basis to infinity norm one; zeros are unchanged. If a is such a vector, w=J a its full m-jet vector at t0, the inverse via cofactors and fixed m<=5 gives

    1 <= ||J^{-1}||_infty ||w||_infty
      <= C B0^(m-1) delta0^(-1) ||w||_infty.

All jet entries bounded C B0 by Cauchy on the same interior disk. Thus some derivative of order j<m has magnitude >=delta0/(C B0^(m-1)). Cauchy's derivative formula evaluated on the circle of radius 1/4 around t0 gives a complex point z0 within that circle where the normalized f has absolute value >=delta0/(C' B0^(m-1)) (absorb fixed j! and 4^j). Its sup on |z|<4 is <=m B0 since coefficients are bounded by one. The disk about z0 of outer radius 2.5 lies in |z|<4, and the real interval is within radius 2.25<2.3. Jensen yields at most

    C ln(C B0^m/delta0) <= C' K0

distinct real zeros on [-1,1] for EVERY nonzero normalized f, uniformly over arbitrarily large physical data coordinates p. This remains valid for actual real powers whose coefficients cancel almost completely before normalization; if they are identically zero, open trace absent or closed full. Therefore each label membership has O(K0) interval components, including singleton/endpoint ties in the closed convention. Apply358(A)'s interval-component stable-gap repair with L=O(K0) to get (3). Again this is a whole prescribed one-param family, not center-only free radii.

## 4. Sharpness of the zero-window scale as an analytic complexity statement
The Jensen logarithmic dependence cannot be replaced by an arbitrary smaller order for the number of ECT zero-windows. For d>=4 take the real polynomial coordinate curve

    c_d(t)=(t,t²,16^(-d) T_d(t)),

where T_d is the Chebyshev polynomial of degree d. The recurrence T_(d+1)=2t T_d-T_(d-1) shows sum |coeff T_d| 4^i <=9^d by induction; hence on |z|<4 the third coordinate bounded by (9/16)^d, and B is an absolute constant (the second coordinate <=16). The determinant of c_d',c_d'',c_d''' is exactly 2*16^(-d) T_d'''(t). By the d distinct real zeros of T_d on (-1,1) and iterated Rolle, T_d''' has exactly d-3 distinct real zeros there. Its value at 1 is d²(d²-1)(d²-4)/15, a positive polynomial in d (also directly from the differential equation or recurrence). On [-1,1], coefficient absolute sum bounds |T_d'''|<=d³ 3^d using the analogous sum bound at 1. Thus delta is between an exponentially small term times a polynomial in d and another exponentially small such term; ln(C B^5/delta)=Theta(d) while the real full Wronskian has Theta(d) zeros. This proves sharp order for the zero count, not a hard-ball net lower on this particular curve. No claim that a tiny torsion determinant alone suffices for full log: many nearly planar curves remain easy. The upper is a necessary conditioning alternative only.

## 5. Scope
This uses classical Cauchy estimates and Jensen's formula, ECT/Rolle reduction352, and shared-sample repaired configurations358. It is not a new result about complex-analytic zero counting; the geometric insight is the explicit analytic norm/torsion-or-jet conditioning controlling fixed-center or fixed-whole-ball parameter families even when the defining analytic curve changes with the stock size. A polynomial bound on physical input coordinate bits alone does not imply the specified holomorphic norm or jet determinant bound, so free logarithmic-bit C2 remains open. No high-dimensional or non-ball generalization asserted.

## Native control
Exact BigInt Chebyshev polynomial recurrence, coefficient norms and third derivative at 1, exact rational Sturm counts of the full Wronskian's roots for degrees 4–32, and exact triangular physical coordinate jet determinants. True real squared-distance score identity for rational actual center/data samples is checked. This independently verifies the zero-window sharpness family and physical score bridge; no numerical claim of hard hitting on those curves or of a C2 lower follows from the control.
