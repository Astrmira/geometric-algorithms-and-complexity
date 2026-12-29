# Directed anisotropy geometry for Minkowski summand order of ellipsoids in every dimension

The planar 3× hyperbolic causal comparator has a dimension-uniform extension, but its higher-dimensional shape metric is asymmetric. This theorem concerns compact solid ellipsoids and their Minkowski order; it does **not** assert planar pseudodisc statements in higher dimensions, nor imply the previously disproved three-dimensional sandwich property.

Let d≥2. Write E(A)={x:x^T A^{-1}x≤1} for SPD A in R^{d×d}. Its volume is ω_d sqrt(det A). Decompose
     A=e^{2g}B,  g=log(det A)/(2d),  det B=1.
Then volume(E(A))=ω_d e^{dg}. Define relative normalized semiaxis logs
     ℓ_i=(1/2)log λ_i(B^{-1/2} D B^{-1/2}),
     ℓ_min≤...≤ℓ_max,  Σℓ_i=0.
Set a(B,D)=ℓ_max, b(B,D)=−ℓ_min, and
     Δ_+(B,D)=a(B,D)+2 b(B,D).
Both a,b≥0 by determinant one.

## 1. Exact comparator, all d

For unit Euclidean ball U and ellipsoid E(C) with actual minimum/maximum semiaxes m,M, the exact two summand conditions are
             U≼E(C)  iff m²≥M,
             E(C)≼U  iff M²≤m.                              (1)
Proof: its support is h_C(n)=sqrt(n^T C n), homogeneous in nonzero n. On ||n||=1 and u⊥n, ||u||=1, the tangential Hessian (principal radius operator) quadratic form is
       u^T Hh_C(n)u =
          [u^T C u − (u^T C n)^2/(n^T C n)] / sqrt(n^T C n).
The numerator is min_t (u+tn)^T C(u+tn), ≥m²||u||²=m² since u⊥n, and ≤u^T C u≤M². The denominator ranges from m to M. Therefore every tangential principal radius lies in [m²/M,M²/m]. Both endpoints are attained: take n in a longest axis and u in a shortest axis for the minimum, and interchange the two for the maximum (if all axes equal the same identity applies). The support Hessian of U is identity on this tangent subspace. A smooth homogeneous support-function difference is convex precisely when its tangential Hessian is nonnegative in every direction: its radial Hessian row/column vanish by Euler homogeneity. Nonnegative Hessian away from the origin implies convexity on every line avoiding the origin; continuity and approximation by those lines give convexity on lines through the origin too. A finite convex positively homogeneous function is the support of a compact convex set. Thus the two inequalities are equivalent to the summand relations, proving (1). No assumption of a full-dimensional summand is needed.

For general E(A),E(C), normalize by the invertible map A^{-1/2}; Minkowski addition and the summand order commute with this map, so (1) applies to the relative generalized eigenvalues. With C=e^{2k}D and the above B,D,
                E(A)≼E(C) iff k−g≥Δ_+(B,D).                 (2)
Indeed the shortest/longest relative semiaxis logs are k−g+ℓ_min and k−g+ℓ_max; the first condition in (1) is 2(k−g+ℓ_min)≥k−g+ℓ_max. The opposite direction has criterion g−k≥Δ_+(D,B). Mere centered containment instead has exact comparator k−g≥b(B,D), because every relative semiaxis must be≥1. This reproduces the planar 3× gap, but not as a single dimension-independent multiplier of ordinary containment in higher dimensions.

## 2. The asymmetric shape metric

Both a and b obey triangle inequalities: D≼PSD e^{2a(B,D)}B and B≼PSD e^{2b(B,D)}D, and these positive order inequalities compose multiplicatively. Thus Δ_+ obeys the directed triangle inequality and is nonnegative with equality only on identical normalized matrices. Reversal swaps a and b because the generalized eigenvalues are reciprocal. For d=2, trace of the logarithmic eigenvalues zero gives a=b and Δ_+=3a, precisely the previous hyperbolic metric. For d>2 this metric is in general asymmetric.

Since Σℓ_i=0, when B≠D,
                 1/(d−1) ≤ a/b ≤ d−1.
Both endpoint ratios occur when all but one ℓ_i are equal. Consequently the factor relating directed Minkowski growth to directed ordinary containment is
             2+1/(d−1) ≤ Δ_+/b ≤ d+1,                      (3)
and reversal asymmetry has optimal finite bound
  (d+1)/(2d−1) ≤ Δ_+(B,D)/Δ_+(D,B) ≤ (2d−1)/(d+1).         (4)
Every endpoint is attained by diagonal determinant-one matrices at any nonzero log magnitude. In particular d=2 gives factors 3 and 1 respectively. This identifies the exact possible range of departure from the planar canonical factor.

## 3. Ordered paths and sharp volume growth

For a prescribed continuous path t↦B(t) of normalized matrices, let L_+(u,v) be the supremum of sums of Δ_+ over finite ordered partitions of [u,v]. It is additive on adjacent time intervals by the triangle inequality and partition refinement. The entire ordered ellipsoid family t↦e^{2g(t)}B(t) is a Minkowski chain in the supplied order if and only if
                   g(v)−g(u)≥L_+(u,v) for all u≤v.         (5)
Necessity is summing (2) over partitions; sufficiency follows from endpoint directed distance≤path length. For a rectifiable path the minimal possible total logarithmic volume increase is d L_+(start,end), attained by g(t)=g(start)+L_+(start,t). Nonrectifiable paths cannot be chains with finite endpoint scales.

For C¹ SPD paths, let C(t)=B(t)^{-1/2}B'(t)B(t)^{-1/2} (traceless from det B=1). First-order generalized eigenvalue expansion gives the directed speed
             v_+(t)= (1/2)λ_max(C(t))−λ_min(C(t)).
The directional expansion is uniform on compact subintervals since C(t) is continuous and SPD matrices stay in a compact positive definite region. Refinement and continuity prove L_+=integral v_+, as for the ordinary metric; no symmetry is needed (apply the directed triangle inequality). Reversal speed swaps extreme signs.

The matrix power interpolation B(t)=B0^{1/2}(B0^{-1/2}B1 B0^{-1/2})^t B0^{1/2}, t∈[0,1], has relative generalized eigenvalues between parameters u≤v equal to original eigenvalues raised to v−u. Hence Δ_+(B(u),B(v))=(v−u)Δ_+(B0,B1), so it is a shortest directed shape geodesic. The rate g may be chosen linear precisely when the endpoint criterion holds; minimal endpoint volume ratio for a fixed pair of normalized shapes is exp(d Δ_+).

For a diagonal affine log-axis law with exponents g'+q_i, Σq_i=0, forward chain iff g'≥q_max−2q_min and reverse chain iff g'≤q_min−2q_max. This is a sharp generalized inner/outer threshold for constant-axis anisotropy paths; no claim about transversal nets is made from this higher-dimensional chain relation alone.

## 4. Optimal homothetic order repair

For a finite prescribed sequence of scales and normalized shape matrices (g_i,B_i), put L_i=Σ_{j<i} Δ_+(B_j,B_{j+1}), and z_i=g_i−L_i. Seek a repaired ellipsoid sequence with unchanged normalized B_i and per-element shrink factors between e^{−D} and 1, preserving the supplied order as a Minkowski chain. Exactly as in the planar case the minimum is
                   D* = max_{i≤j}(z_i−z_j).                 (6)
Proof: repaired log scales f_i must satisfy f_i−L_i nondecreasing by (2), and g_i−D≤f_i≤g_i, so D≥max downward excursion. Equality is realized by f_i=L_i+min_{j≥i}z_j, whose suffix minimum is nondecreasing. For continuous rectifiable paths use cumulative L_+ and suffix infimum; compact-continuous trajectories give continuous repaired scales. Repaired volume is at least e^{−dD*} times original. This fixes the path order and normalized ellipsoids, not arbitrary convex replacements or free permutations.

## 5. Exact independent controls

The accompanying replay checks the support Hessian criterion on actual nonspherical, noncoaxial-in-world-coordinate rational SPD matrices produced by invertible rational linear changes, strict negative directions transported from exact normalized principal-axis witnesses, full containment comparison, diagonal directed metric asymmetry/triangle controls and integer-log sequence repair via independent reachability over allowed scale intervals. The analytic theorem is independent of finite testing.
