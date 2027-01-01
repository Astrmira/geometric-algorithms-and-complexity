# Exact convex inner program for a fixed rare spectrum

Fix all positive mesoscopic proportions P_i and heights h_i in the exact finite-rare flexible-primary short-row model, so masses m_i=P_i h_i and low budget D fixed. The remaining optimization over short patterns, actual source energies, rare-pair flows and low delivery is an **exact semidefinite program**. The outer optimization over the rare spectrum and its resource split remains nonconvex. This is useful for rigorous fixed-spectrum certificates or numerical screening followed by exact verification.

Use canonical finite short shapes a=(ℓ_a,j_a), ℓ≥1, nonnegative integer j and Σj≤n−ℓ. Instead of tail vectors y_a and count coefficients s_a, use s_a≥0, t_a=s_a y_a≥0. The exact linear constraints are

    Σ_a s_a ℓ_a=n,
    Σ_i (t_a)_i ≤ (ℓ_a/n)s_a,
    Σ_a t_a=m.

Short-primary source cap q_i≤2a0 h_i Σ_a s_a j_(a,i) is linear, as are all other source/rare-pair/low delivery constraints because P_i,h_i are fixed. The short interaction matrix is

    C_sh=Σ_a [ (a0 s_a j_a+t_a)(a0 s_a j_a+t_a)^T/s_a
                     − a0² s_a diag(j_a) ].

At s_a=0 the linear capacity forces t_a=0 and its perspective term defined to be zero. For each shape introduce an r×r real symmetric variable Z_a and the block PSD constraint

    [ s_a, (a0 s_a j_a+t_a)^T ;
      a0 s_a j_a+t_a, Z_a ] ≽0.

For s_a>0 the Schur complement gives Z_a≽(a0 s_a j_a+t_a)(...)^T/s_a; at s_a=0 it just requires Z_a≽0 (the off block is already zero). Impose the single full affine PSD constraint

    Q_00=C0 D²,
    Q_0i=C0DP_i−L_i,
    Q_RR=C0PP^T−a0² b−Σ_a Z_a + a0² Σ_a s_a diag(j_a),
    Q≽0.

Maximize the linear source sum Σ(u_i+q_i) subject to these PSD and linear inequalities, with signed antisymmetric transfer caps as in the exact model. This is a convex SDP.

**Equivalence, not just relaxation.** Any original model point supplies Z_a equal to the perspective outer product (zero if s_a=0), satisfying all SDP constraints. Conversely a feasible SDP point yields y_a=t_a/s_a for positive s_a (omit zero coefficients). Replacing Z_a by the exact perspective can only raise Q_RR in PSD order, leaving other blocks unchanged, so Q remains PSD. All original source, capacities and objective retained. Thus the SDP optimal value is exactly the fixed-spectrum model's optimum and any SDP feasible witness corresponds to an original variational point. Its physical coefficient interpretation is the already proved exact strict-density construction; no assumption of full unrestricted architecture is made.

In normalized variables the same lifting also holds with a_i fixed. Pattern canonicalization bounds the number of shapes for each n,r by binom(n+r,r+1); at n=2 only r+1 shapes are necessary. For rational fixed spectrum all matrix coefficients are rational, allowing exact rational feasible-point/signed dual verification. Numerical SDP output alone is not a proof of a global outer optimum or an exact strict feasible bank. The separate finite-R algebraicity/compactification theorem remains useful for the outer selection. 
