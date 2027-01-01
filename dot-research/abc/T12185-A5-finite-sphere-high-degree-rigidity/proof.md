# Exact high-degree second-order coefficient and geometric rigidity of the entire finite sphere model

This is a global optimization theorem in a different asymptotic direction: let reciprocal degree n→∞, while optimizing over **arbitrary finite rare sphere stocks, resource distributions, auxiliary dimension, and transport network** at every n. It proves the best known single-rare lower is asymptotically sharp through second order, without solving the fixed-n global coefficient conjecture. It also identifies a universal near-north-pole rigidity of high resource sphere orientations.

By reciprocal-all-n-finite-rare-spectral-transport-sphere.md this entire model is exactly the finite-rare clean-primary coefficient in every n. The fully unrestricted coefficients are not bounded here because clean primaries and finitely many rare scales remain architecture assumptions.

Let C0=(n−1)/n². Write Λ_n for the supremal TRUE coefficient of the finite sphere model (over all finite r and all budgets), and normalize

    V_n=Λ_n/sqrt(C0).

Then

    V_n = 1−1/(2n)+1/(8n²)+o(n^-2),      n→∞.

This matches the earlier all-n explicit three-type lower through second order. In particular the normalized deficit has exact first and second asymptotic coefficients over arbitrary heterogeneous stocks, not merely a fixed number of types.

## 1. Exact normalized model and cut identity

Fix n and any finite unit-vector stock ω_i=(ξ_i,t_i,k_i), ξ_i>0, total rare resource masses m_i>0, Σm_i=1−D. Denote normalized achievable maxflow by g. Capacities from the exact all-n theorem are

    source A_i=m_i ξ_i,
    sink B_i=2n D m_i(1+t_i)/ξ_i,
    edge C_ij=2n m_i m_j(1−ω_i·ω_j)/ξ_i.

Define

    Δ=1−g,   M=1−D,
    X=Σ m_i ξ_i,   R=Σ m_i(1−ξ_i)=M−X,
    U=X−g≥0.

All-source cut gives U≥0, and these satisfy the exact resource decomposition

    D+R+U=Δ.

Take any fixed cutoff z∈(0,1), set S={i:ξ_i≥z}, L=remaining nodes. Denote

    ℓ=Σ_L m_i,   X_L=Σ_L m_i ξ_i,   R_L=ℓ−X_L,
    M_S=Σ_S m_i=1−D−ℓ,   R_S=Σ_S m_i(1−ξ_i),
    A_S'=Σ_S m_i/ξ_i=M_S+α_S,
    V=Σ_S (m_i/ξ_i) ω_i^⊥,     W=Σ_L m_i ω_i^⊥.

Here ω_i^⊥ means the transverse vector after removing first coordinate, including the t coordinate; denote that transverse unit coordinate by e_t. The total cost of the cut S on source side is EXACTLY

    Cut(S)=X_L+2n [ M_S(D+R_L)+α_S(D+ℓ) + V·(D e_t−W) ].  (Cut)

To derive it, sum sink caps on S to get 2n[D A_S'+D V_t]. Cross cap to L equals 2n[A_S'ℓ−M_S X_L−V·W]. Add source caps X_L outside. Combine A_S'=M_S+α and ℓ−X_L=R_L. This identity uses actual sphere orientations, not the earlier chord upper envelope, and preserves the transverse alignment term.

Always g≤Cut(S). For fixed z we have universal bounds

    ℓ≤R_L/(1−z),   X_L≤zℓ,
    0≤α_S≤R_S/z,
    ||V||≤sqrt(2 M_S R_S)/z,
    ||W||≤ℓ.

The norm bound follows from ||ω_i^⊥||=sqrt(1−ξ_i²)≤sqrt(2(1−ξ_i)), ξ_i≥z, and Cauchy–Schwarz. All are valid with arbitrary auxiliary dimension.

## 2. First-order and quantitative O(n^-2) global upper

One may discard stocks with g≤1−1/(2n), since those do not improve even the two-type lower. Otherwise Δ<1/(2n), so D,R,U≤Δ. Use z=1/2. Then

    ℓ≤2R_L,  X_L≤R_L≤Δ,
    α_S≤2R_S,  D+ℓ≤2Δ,
    ||V||≤2sqrt(2R_S).

Plug into Cut and drop M_S≤1:

    g ≤ X_L+2n(D+R_L)+2n α_S(D+ℓ)
                            +2n ||V||(D+ℓ)
      ≤ 2n Δ+Δ −2n R_S +8nΔ R_S+8sqrt(2)nΔ sqrt(R_S).

We dropped −2nU nonpositively. As Δ≤1/(2n), complete the square in sqrt(R_S) for n>2:

    −(2n−8nΔ) R_S+8sqrt(2)nΔ sqrt(R_S)
        ≤ (8sqrt(2)nΔ)^2/[4(2n−4)]
        ≤4/(n−2).

Thus

    1−Δ≤(2n+1)Δ+4/(n−2),
    Δ≥[1−4/(n−2)]/(2n+2).

For sufficiently large n this gives Δ≥1/(2n)−O(n^-2), uniformly over ALL stocks and D, without presuming any fixed rare type count, no angular smoothness. Together with the exact lower V_n≥1−1/(2n), the second-order deficit parameter is now uniformly bounded. This preliminary inequality will make the sharper expansion uniform.

## 3. Near-optimal scales: high-coordinate first moment defect is O(n^-2)

Take any sequence of stocks with n→∞ and normalized gain at least 1−1/(2n), or within o(n^-2) of it. By the previous result,

    Δ=1/(2n)+O(n^-2).

Fix ANY z∈(0,1), independent of n. Then D,R≤Δ=O(1/n), and ℓ=O_z(1/n). Using general bounds in Cut,

    g ≤ 2nΔ−2n(R_S+U)
             +O_z(1/n)+O_z(R_S)+O_z(sqrt(R_S)).

Here X_L=O_z(1/n); α term 2n(R_S/z)O_z(1/n)=O_z(R_S); transverse term≤O_z(sqrt(R_S)) because D+ℓ=O_z(1/n). Since g=1−O(1/n) and 2nΔ=1+O(1/n), rearrange:

    (2n−C_z) R_S+2nU≤C_z/n+C_z sqrt(R_S).

Young's inequality absorbs C_z sqrt(R_S) into (say) (n/2) R_S plus O_z(1/n), giving

    R_S=O_z(n^-2),    U=O_z(n^-2).                        (HighDefect)

Thus at any fixed positive threshold, all rare coordinate defect above that threshold is already one order smaller than the total rare budget. A positive fraction of the O(1/n) defect cannot be stored at an intermediate fixed ξ<1; if it is in rare nodes at all, those coordinates must migrate toward zero.

This conclusion follows from a physical mincut inequality, not an assumption of one rare donor height.

## 4. Sharpen the transverse term and derive the exact second coefficient

Define the bounded scaled variables along a near-optimal sequence

    K_n=n²[1/(2n)−Δ],   r_n=n² R_S,   u_n=n² U.

For any fixed z, r_n,u_n bounded by HighDefect. We can now REMOVE the coarse 1/z factor in the leading transverse norm bound. Split S into a near-one group ξ≥1−η and the remaining z≤ξ<1−η. The near-one transverse weighted norm is at most (1−η)^-1 sqrt(2R_S). The latter group's mass≤R_S/η, and its contribution to V is at most R_S/(zη). Choosing η=n^-1/2 gives

    ||V|| ≤ sqrt(2R_S)+O_z(n^-3/2)
            = [sqrt(2 r_n)+o_z(1)]/n.                  (SharpV)

Also

    ||D e_t−W|| ≤D+ℓ ≤ (D+R_L)/(1−z) ≤Δ/(1−z).

Now expand the exact Cut identity to first order in 1/n beyond its leading one. The α term 2n α(D+ℓ)=O_z(n^-2) by HighDefect. In the first part,

    2n M_S(D+R_L)+X_L
      =2n (1−D−ℓ)(Δ−R_S−U)+X_L
      =2nΔ−2n(R_S+U)−2n(D+ℓ)Δ+X_L+O_z(n^-2)
      =2nΔ−2n(R_S+U)−Δ+O_z(n^-2).

For the third equality we used 2nΔ=1+O(1/n), and (D+ℓ)−X_L=D+R_L=Δ−R_S−U with R_S+U=O_z(n^-2). The transverse product is bounded by SharpV and the last norm inequality:

    2n V·(D e_t−W)
       ≤ [sqrt(2r_n)/(1−z)+o_z(1)]/n,

since nΔ→1/2.

Consequently

    g ≤ 2nΔ−Δ + [−2r_n−2u_n+sqrt(2r_n)/(1−z)+o_z(1)]/n.

Insert g=1−Δ, 2nΔ=1−2K_n/n. After cancellation and multiplication by n,

    2K_n ≤ −2r_n−2u_n+sqrt(2r_n)/(1−z)+o_z(1)
          ≤ 1/[4(1−z)²]+o_z(1).

The last inequality completes the square in sqrt(2r_n), dropping u_n≥0. Take limsup in n at fixed z, then let z↓0. This gives

    limsup K_n≤1/8.

For a near-supremal sequence of stocks this is valid because any feasible stock can approximate the sphere supremum to o(n^-2) precision; no maximum over r assumed attained. If a sequence is not near the explicit lower, it cannot affect this second-order upper.

The previously proved unrestricted and finite-model lower is

    V_n ≥ [1−(1−t_n)/(2n)] sqrt(1−t_n²),
    t_n=(sqrt((2n−1)²+8)−(2n−1))/4.
 
The root equation 1−(2n−1)t_n−2t_n²=0 gives t_n=1/(2n)+O(n^-2). Expanding the explicit elementary lower,

    [1−1/(2n)+t_n/(2n)]sqrt(1−t_n²)
      =1−1/(2n)+1/(8n²)+O(n^-3).

This matches the upper exactly through second order. Therefore the theorem follows:

    V_n=1−1/(2n)+1/(8n²)+o(n^-2).

In unnormalized original geometry units, Λ_n=sqrt((n−1)/n²) times this expression. This is an asymptotic theorem in n across arbitrary finite rare sphere stocks, not an extrapolation from a sample of finite-n coefficients.

## 5. New high-degree geometric rigidity at second-order optimality

Consider any sequence of finite sphere stocks (their number of nodes and auxiliary dimensions may grow) with

    n²[ g−1+1/(2n) ]→1/8.

Thus K_n→1/8 in the notation above. The preceding inequality can be written as

    2 u_n + (sqrt(2r_n)−1/[2(1−z)])²
      ≤ 1/[4(1−z)²]−1/4+o_z(1).

For every fixed z this bounds the residual source slack and high-coordinate defect. Let z↓0 after n→∞. Since U independent of z, necessarily

    n² U→0.

For the high group we can choose a sufficiently slowly decreasing cutoff sequence z_n↓0 so all fixed-threshold estimates used above continue to hold with errors→0, and the displayed upper forces

    n² R_{S_n}→1/8,    S_n={ξ_i≥z_n},  L_n=remaining nodes.

Formally choose thresholds z^(j)→0; for each j the fixed-z estimates and upper inequalities hold eventually in n, with limsup bounds continuous in z^(j). Choose increasing index intervals on which j grows arbitrarily slowly so errors after scaling become at most 1/j. This diagonal choice is permitted even when the sphere dimensions vary. We Do NOT assert these conclusions for every arbitrarily fast vanishing cutoff, which would unjustifiably reclassify smaller-scale nodes.

For this choice, D+ℓ=(Δ−R_S−U)+X_L and X_L≤z_n ℓ, so

    n(D+ℓ)→1/2,    n X_L→0.

The exact expansion of Cut and the second-order optimal gain force its actual transverse product to saturate the upper:

    2n² V·(D e_t−W) →1/2.

Indeed at K_n→1/8 and r_n→1/8, u_n→0, the exact cut rearrangement requires liminf of this term ≥2K+2r+2u=1/2. The norm bounds SharpV and D+||W||≤D+ℓ give limsup≤2·(1/2)·(1/2)=1/2. Consequently

    n||V||→1/2,
    n||D e_t−W||→1/2,
    cosine between these transverse vectors→1.

This is an intrinsic orientation alignment, meaningful even if the number of auxiliary coordinates grows without bound.

Further, on the slow-threshold high group, its ordinary resource-weighted transverse mean sum

    Z_S=Σ_(S_n) m_i ω_i^⊥

differs from V by at most R_S/z_n, using (1/ξ−1)||ωperp||≤(1−ξ)/z_n. The cutoff can be chosen slowly enough that n times this difference→0. Hence n||Z_S||→1/2. M_S=1−D−ℓ→1 and

    Σ_(S_n) m_i ||ω_i^⊥||²
       =2 R_S−Σ_(S_n) m_i(1−ξ_i)²
       ≤2 R_S.

By Jensen it is also ≥||Z_S||²/M_S. Both scaled n² limits equal1/4. Therefore

    n² Σ_(S_n) m_i(1−ξ_i)²→0,
    n² Σ_(S_n) m_i ||ω_i^⊥−Z_S/M_S||²→0.

This is a genuine concentration of donor sphere orientations in a common transverse direction at the 1/n scale, not just an assertion that average first coordinates approach one. It does not force the tiny threshold-excluded resource to be a single node.

The combined lower resource consists of ordinary D and low-coordinate rare mediators with total mass ~1/(2n). Their transverse vector contribution D e_t−W must align with the common donor transverse direction and attain the triangle bound at leading order. In particular if both ordinary D and low rare masses are nonvanishing at the 1/n scale, their relevant directions align (the low rare contribution with opposite sign). If ordinary D tends to zero faster, the direction can be supplied entirely by the low rare mediators. This includes the separate exact zero-budget mechanism previously proved for two nodes.

## 6. Scope and interpretation

The theorem optimizes across arbitrary finite rare configurations at each n and gives an exact asymptotic expansion independent of whether the global fixed-n one-rare conjecture is true. Any potential finite-rare counterexample to that conjecture can improve only beyond the displayed second order as n grows. The geometric concentration result gives a precise universal structure even in the presence of hidden auxiliary dimensions and arbitrarily complex signed routing.

This does not settle the fully unrestricted coefficient or fixed small n. It does provide a new deep structural answer for the exact finite-rare model, rather than only several tuned families or a numerical optimizer.
