# A1 — Exact six-cohort robust projection gap for arbitrary PSD groups in D=3, m=2

This is a strengthening of the preceding six-axis icosahedral proof and companion spherical inradius theorem, and uses the planar affine-loss polygon rounding from A1-sharp-small-cohort-fair-projection-gap. Unlike the earlier tight-frame-only upper, it covers **all six positive semidefinite trace-one covariances in actual dimension three, rank budget two**, including overlapping weighted unit-vector groups, nonisotropic fractional optima, and zero fractional optimum. It does not assert the same upper for general D,m.

Let C_1,…,C_6 be real symmetric PSD 3×3 matrices of trace one. In the exact projection sidecar model define δ_* as the minimum worst-group residual trace over 0≼P≼I with tr P≤2, and δ_int the corresponding minimum over rank-at-most-two orthogonal projectors. Then
 δ_int ≤ (1+2sqrt(5)/5) δ_*.
This factor is sharp by the actual icosahedral six-axis example. Traces can be fixed at 2 without loss since all covariances are PSD. Equivalently write the residual matrix R=I−P, with R≽0, tr R=1. (The constraint R≼I follows from nonnegative eigenvalues summing to one.) The integer choice of rank-two P is exactly a rank-one residual R=xx^T, ||x||=1. Smaller projector ranks can be extended to rank two, decreasing errors, so need not be considered.

## 1. Strictly smaller than isotropic fractional optimum

The isotropic R=I/3 gives cost 1/3, hence δ_*≤1/3. Suppose δ_*<1/3. No positive definite R can attain this optimum: otherwise take sufficiently small ε>0 and set R'=(1+ε)R−ε I/3. Its trace is one and its eigenvalues remain nonnegative by strict positive definiteness. Therefore R' is feasible. For each g,
 tr(R'C_g)=(1+ε)tr(RC_g)−ε/3 ≤ (1+ε)δ_*−ε/3 <δ_*,
contradicting optimality. This elementary argument needs no KKT regularity or dual uniqueness.

An optimal R therefore has rank at most two. Rank one already yields an exact integer solution (including δ_*=0). In the rank-two case restrict to its two-dimensional support. There R is a trace-one PSD contraction, and can be written uniquely in real Pauli coordinates R(v*)=(I+v*_1 σ_1+v*_2 σ_2)/2 with ||v*||<1. Each group cost is an affine function c_g+b_g·v (constant c_g equal to half its restricted covariance trace, coefficient norm ||b_g|| at most c_g by PSD). Apply the already-proved planar disk rounding theorem with the sign of b flipped and G=6. It gives a unit-circle parameter v, hence a rank-one residual supported in this same plane, with all costs≤(1+cos(π/6))δ_*.

Since 1+sqrt(3)/2 < 1+2sqrt(5)/5 (square their positive excesses, 3/4<4/5), this branch is bounded by the claimed factor, strictly better when δ_*>0.

## 2. Isotropic fractional optimum — all PSD groups, not just singleton groups

Suppose δ_*=1/3. Let u_g be any unit eigenvector of C_g for its maximum eigenvalue λ_g. The convex hull of the twelve directions ±u_g has origin-centered inradius at most h_I, where h_I²=(5+2sqrt(5))/15, by the companion spherical proof. If these axes fail to span the space its minimal support function is zero; otherwise the full-dimensional polyhedral bound applies. In either case there exists a unit x with
 a_g=|x·u_g|²≤h_I² for all g.
The inradius characterization and compactness guarantee attainment; no general-position or distinct-axis assumption is needed.

If λ_g≤1/2 then x^T C_g x≤1/2<h_I² immediately. If λ_g>1/2, the maximum eigenvector is unique up to sign, and the other two nonnegative eigenvalues sum to 1−λ_g. Thus on its orthogonal complement the largest eigenvalue is at most 1−λ_g. Decomposition of x into the component parallel to u_g and its orthogonal component gives
 x^T C_g x≤λ_g a_g+(1−λ_g)(1−a_g)
          =(1−λ_g)+(2λ_g−1)a_g
          ≤(1−λ_g)+(2λ_g−1)h_I²
          = h_I²+(1−λ_g)(1−2h_I²)
          ≤h_I².
The middle inequality uses λ_g>1/2. The final inequality uses h_I²>1/2 and λ_g≤1. Hence the one rank-one residual xx^T works for every PSD covariance, not simply rank-one groups. Since δ_*=1/3, its ratio is at most 3h_I²=1+2sqrt(5)/5.

The earlier six-singleton icosahedral stock attains this ratio exactly, so the two-case proof establishes the sharp relative factor for the stated entire class. In particular anisotropic matrices do not yield a stronger six-group obstruction in D=3, m=2. This does not show anything about arbitrary higher-dimensional supports after fractional rank reduction, because their compressed covariance traces need not all agree.

## 3. Independent controls

The native replay independently retains the 15 exact golden-ratio and rational-convergent stocks from the principal icosahedral packet. In addition it tests 80 positive definite six-group covariance banks on the actual golden-ratio six axes: for each axis it constructs a full orthogonal eigenframe using the zero coordinate axis and the perpendicular direction, chooses one of 80 explicit positive rational spectra with largest eigenvalue along the icosahedral axis (including repeated eigenvalues), and verifies the actual eigenframe energy of the true face-normal kernel. Each bank's mean covariance is checked exactly as I/3, so δ_*=1/3; all 480 covariance quadratic evaluations stay within h_I². The replay also checks 25 nonisotropic rank-two fractional banks: take six projective equally spaced planar axes with group covariance a u_g u_g^T+(1−a)e_3 e_3^T, for a=j/52, 1≤j≤25. Their mean yields lower bound a/2<1/3; R=I/2 on the plane achieves exactly that fractional cost. A rank-one plane midpoint kernel attains maximum error a cos²(π/12). Any kernel with positive perpendicular squared norm t has worst error ≥(1−a)t+(1−t)a cos²(π/12), which is no less, since a<1/2. Thus those banks attain the stated smaller branch ratio 1+sqrt(3)/2. The analytic proof covers all PSD trace-one groups; finite replay tests genuine realizations, not hypothetical nonphysical covariance entries.

This result concerns common exact-projection squared minimax error over all unit queries. It does not assert actual ANN runtime, a particular production implementation, universal low-rank data, or sharpness for general D,m. Prior classical icosahedral spherical covering and Fair-PCA rank reduction are kept distinct from the specific relative-error conclusion.
