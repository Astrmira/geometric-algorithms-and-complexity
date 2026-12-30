# Sharp quadratic density premium for nearly compatible ellipse orientations

Let C0=2/(3√3), and write the physical periodic piercing density multiplied by ab as the normalized density coefficient. Fix two directions of the same ellipse with aspect κ=a/b≥1 and relative angle θ modulo π, and put

    τ=(κ−κ⁻¹)|sin θ|.

Let P_2(κ,θ) denote the infimum normalized density over all periodic point sets piercing every **closed** translated ellipse of these two directions. For 0<τ≤1/4 one has absolute two-sided bounds

    C0 + c τ² ≤ P_2(κ,θ) ≤ C0 + τ²/2,            (1)
    c = 1 / [1944·(924160000)²] > 0.

The constant c is deliberately far from sharp; the **quadratic order is sharp**, uniformly even if κ itself is large and θ is correspondingly small. Closed or open outer-body conventions have the same two-sided order (the upper may use contracting lattices for the open infimum). At τ=0 the directions are identical or the body is a disk and the infimum is C0.

In particular for the entire continuous rotation family, if P_all(κ) denotes the same periodic infimum then

    P_all(κ)−C0 = Θ((κ−1)²)       as κ↓1.

This improves the previous merely positive nonlattice gap and its near-circular fourth-order explicit estimate. It does not claim the leading coefficient of the quadratic term or global optimality among all periodic patterns. The lower applies also to finite parallelogram center domains by periodization, while lattice upper covers finite regions with the usual phase-averaged area-plus-boundary estimate; these are weak point piercing, not strong ε-net results.

## 1. Relative normalized metric and its arithmetic gap near the identity

Let A=diag(a,b) and M=A^(-1) R_(-θ) A. Then det M=1 and

    tr(M^T M)=2+τ².

Let s≥1 be its largest singular value; the smaller is s^(-1), and

    s−s^(-1)=τ,    s=(τ+sqrt(τ²+4))/2.

For τ≤1/4 this gives s<2 (indeed <√3). In the first normalized coordinates both metric covers are ordinary unit disk covers, related by M. The exact triangular automorphism spectrum from the preceding Eisenstein theorem gives

    tr(U^T U) = 2 + 4N/3

with nonnegative integer N, for every triangular lattice automorphism U. At N=0 its Gram is I, because determinant one and trace two force both eigenvalues one. All other possible traces are ≥10/3.

For S=M^T M, det S=1, let Δ be the minimum Frobenius Gram discrepancy under orientation O as in the quantitative finite-palette theorem. The candidate I gives orientation-independent discrepancy

    ||S−I||_F² = tr(S²)−2tr S+2 = (2+τ²)τ².

Every nonorthogonal triangular lattice automorphism gives discrepancy at least its trace difference divided by √2, hence ≥(10/3−[2+τ²])/√2 ≥61/(48√2). This is strictly larger than τ sqrt(2+τ²)≤sqrt(33)/16 in our range. Thus I is exactly the nearest lattice Gram candidate for every O, and the Gram incompatibility margin is

    Δ=τ sqrt(2+τ²)≥τ.

Unlike the trace-only discrepancy (which scales as τ²), this true Gram discrepancy scales linearly in τ.

## 2. Quadratic lower from the quantitative palette theorem

The explicit gap proof uses only a common bound s0≥||M_j||,||M_j^(-1)|| on the relative normalization operators. In the pair we can use s0=2, regardless of the original aspect κ (the first normalized metric is I). Then its spatial neighborhood parameters are R=3s0=6, L=ceil(4(R+1)+9)+1=38. Choose

    h=τ/(4000·2³·38²)=τ/46208000,
    ε=(h/20)².

These satisfy all three local conditions of that proof: h≤1/20, h≤1/(420 s0 L²), and h≤Δ/(4000 s0³ L²). Thus its true nonlattice periodic density estimate for t=2 yields

    ab·density ≥ C0 + ε/[2 A0 π (R+3)²]
               ≥ C0 + τ²/[1944·(924160000)²],

using A0=3√3/2<3, π<4 and R+3=9. This gives the quadratic uniform lower. Crucially the bound uses the actual relative-metric singular value, not an artificial factor of κ, and the Gram distance rather than its squared-sized trace distance.

## 3. Matching quadratic upper by balancing the two metric distortions

Use a polar decomposition M=R S^(1/2) with R∈SO(2), S=M^T M. Let Γ be a triangular lattice in the first normalized Euclidean plane with suitable isotropic spacing, and set

    F=S^(−1/4),     L=F Γ.

The determinant of F is one, so normalized point density is unchanged. Under the first normalization the actual lattice is FΓ; under the second it is MFΓ=R S^(1/4) Γ. Thus the corresponding metrics on the triangular lattice Γ are F^T F=S^(-1/2) and F^T M^T M F=S^(1/2). Both have eigenvalues s,1/s, simply inverted and rotated, so are ellipse norms of area parameter ab=1 and aspect precisely s. The previous exact all-orientation triangular-lattice theorem supplies a single lattice spacing covering either metric, with normalized density coefficient C(s)=(s²+3)²/(24√3 s), since s<√3. No assumption that the orientations of these two metrics agree is needed. The resulting actual physical stock is A FΓ. It is an ordinary single affine triangular lattice, and is a construction for the two-orientation problem, not a claim of joint optimality above C0.

An exact identity is

    C(s)−C0 = (s−1)²(s²+2s+9)/(24√3 s).

For s≤2 its positive factor is at most 17/(24√3)<1/2, and s−1≤s−s^(-1)=τ. This proves the upper of (1). Contracting Γ slightly from its sharp closed spacing gives strict open piercing for both metrics and approaches this density.

For the entire rotation family, take any perpendicular pair to obtain the lower with τ=κ−κ⁻¹≥κ−1, once κ is sufficiently close to 1. The exact triangular full-rotation covering formula gives the upper C(κ)−C0≤(κ−1)²/2 in the same regime. Thus the actual optimal periodic density premium has quadratic order, regardless of whether optimal structures are lattices or nonlattice stocks.

## 4. Independent actual controls

The replay uses rational aspect and rational orientation matrices, including large κ with a tiny relative angle. It verifies the exact Gram-to-identity distance and separation of all nonidentity trace candidates in the near-identity regime. It then constructs the true algebraic balanced affine lattice by the two-by-two positive square-root formula S^(1/2)=(S+I)/sqrt(tr S+2), applies an additional square root and inversion for F, checks both metric Gram matrices/eigenvalues and actual unit-cover triangular circumradii, and verifies the quadratic density estimate. Perpendicular near-circle cases provide simple exact rational Gram controls. Large-aspect tiny-angle cases explicitly witness that the estimate depends on τ and not on κ separately.
