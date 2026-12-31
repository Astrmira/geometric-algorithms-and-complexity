# Sharper codimension energy envelope via small-set Brunn–Minkowski and exact finite dual certificates

## Result

For fixed compact connected positive-dimensional Lie group G, let k be its smallest positive proper-closed-subgroup codimension. Let A_j have positive Haar measure α_j→0, and U_j=1_(A_j)*1_(A_j), V_j=1_(A_j)*1_(A_j^(-1)) (ordered convolution). If k≥2 then

    limsup α_j^(−3)∫ U_j² ≤ limsup α_j^(−3)∫ V_j²
      ≤
      761255953/1500000000 = 0.507503968666...   if k=2,
      751585369/1500000000 = 0.501056912666...   if k≥3,
       30031957/60000000   = 0.500532616666...   if k≥4.

Use the strongest applicable line, or the preceding elementary dyadic envelope β_k=1/2+3/[2(2^(k+2)−1)] if it is smaller for a large k. These rigorous upper bounds strictly strengthen the earlier .6 and ~.5484 for k=2,3. They are exact rational upper certificates, not claims of optimality. In particular the present argument does not assert exact energy ceiling 1/2 or the conjectural Gaussian density concentration constant G_p^k.

As before for uniform-on-A probabilities their convolution functional obeys the corresponding lower E_ceiling^(−(1−r)) with r=1/(2p−1), to be combined with other universal lower bounds. The exact-certificate construction here concerns the small-set energy envelope.

## 1. Import the genuine small-set BM inequality, not a popular-sumset analogue

We use Simon Machado, *Minimal doubling for small subsets in compact Lie groups*, arXiv:2401.14062v5, Theorem 1.3, https://arxiv.org/pdf/2401.14062. For each fixed G and each η>0 there is α_0>0 such that for nonempty compact sets B,C with both measures≤α_0,

    μ(BC)^(1/k) ≥ (1−η)[μ(B)^(1/k)+μ(C)^(1/k)].

This is the asymmetric actual small-set product inequality stated there, whose codimension is k. It makes no assumption of comparable B,C sizes and is exactly the version needed here. We do not infer any higher-dimensional popular-sumset bound from it.

As in the dyadic packet, set V_j(g)=μ(A_j∩gA_j), its continuous Haar overlap representative, and Q_(j,t)={g:V_j(g)≥(1−t)α_j} for 0<t<1. All Q are genuine compact positive-measure balls of the translation pseudo-length d_A=2(α−V). Its subadditivity gives the set containment Q_(j,t)Q_(j,s)⊂Q_(j,t+s) whenever t+s<1. Put ν_j(t)=μ(Q_(j,t))/α_j. Then ν_j nonnegative nondecreasing, bounded by 1/(1−t) away from 1, and exactly

    ∫_0^1 ν_j=1,      α_j^(−3)∫ V_j² = 2∫_0^1(1−t)ν_j(t)dt.

These statements are proved by the layer identity in the previous dyadic packet. Nonabelian U energy≤V energy was proved by cyclic-at-identity convolution and Cauchy–Schwarz in the rank-one theorem.

Take a subsequence realizing the energy limsup and a further Helly subsequence of the nondecreasing ν_j on compacts inside (0,1). It converges at continuity points to a nonnegative nondecreasing ν, finite for every continuity point <1. Fatou gives m:=∫_0^1ν≤1. The weighted energy converges to 2∫(1−t)ν: on compacts use bounded convergence, and near 1 the factor≤δ gives uniformly at most δ by ∫ν_j=1 (near 0 the local bound is uniform). Missing normalized mass at t=1 can only reduce the energy.

For each continuity triple t,s,t+s with 0<t,s,t+s<1 the actual Q measures are O(α_j), hence small enough for the imported BM inequality for arbitrary η>0. Divide it by α_j^(1/k), use the containment and pass to the limit, then η→0. We obtain

    g(t+s)≥g(t)+g(s),  g(t)=ν(t)^(1/k),

for almost every (t,s) with t+s<1, since a monotone function has at most countably many discontinuities and triples meeting those lines have two-dimensional measure zero. We need only this a.e. form, not a pointwise choice at jump times.

## 2. Stronger linear constraints on small interval masses

Divide (0,1) into N equal intervals I_i=((i−1)/N,i/N), and let

    a_i=∫_(I_i) ν(t)dt,     i=1,...,N.

They are nonnegative and nondecreasing. Their sum is m. We prove the following additional exact linear inequalities for each integer i≥j≥1 with i+j≤N:

- For i=j: a_(2j)≥2^k a_j.
- For i>j put q=floor((i−1)/j)≥1, c=(q+1)^k−q^k, d=(q+2)^k−2(q+1)^k+q^k. Then

      a_(i+j) ≥ a_i + c a_j + d a_(i−qj).

The residual index i−qj is between 1 and j, so all terms valid. These constraints exploit arbitrary asymmetric BM, beyond dyadic doubling and beyond the weaker bound a_(i+j)≥a_i+(2^k−1)a_j.

Proof. For any fixed integer q≥1, iterating a.e. superadditivity at the pairs (t−ℓ s,s), ℓ=1,...,q, gives g(t)≥q g(s)+g(t−q s) for a.e. (t,s) with t≥q s. Each exceptional pullback is null by its invertible linear change of variables; no diagonal-measure assumption is made. If 0≤t−q s≤s, put b=g(s), z=g(t−q s)≤b. Then

    ν(t+s)−ν(t) ≥ [g(t)+b]^k − g(t)^k
       ≥ [(q+1)b+z]^k−[q b+z]^k
       ≥ c b^k + d z^k.

The first two inequalities use superadditivity and monotonicity of the difference as a function of g(t). For the last, expand the integer power k. The constant-in-z term is c b^k. Every other nonzero term has positive binomial coefficient times ((q+1)^(k−l)−q^(k−l)) b^(k−l) z^l, l=1,...,k−1; since z≤b it is ≥that coefficient times z^k. The sum of these coefficients is exactly the second finite difference d. This proves the pointwise a.e. inequality.

For integration, choose s→j/N **from below** along values good by Fubini for the above inequalities, and integrate t over I_i. Its left monotone limit satisfies ν(j/N−)≥N a_j. For i>j, t≥q s since t≥(i−1)/N≥q j/N; and t≤(q+1)s except possibly a terminal strip of length tending to zero as s↑j/N (because i≤(q+1)j). Restrict the pointwise inequality to the good part of I_i. Translation continuity in L¹ of ν on (0,1), extended by zero, makes the lhs integral tend to a_(i+j) and the residual shifted integral tend to a_(i−qj). The removed strip costs o(1) by integrability, including the possible endpoint cell I_N. The ν(s) constant term converges to its left limit, over interval length tending to 1/N. Thus the desired inequality holds. For i=j instead choose s from below the same boundary; t≤s on all but a vanishing terminal strip of I_j and monotonicity plus superadditivity give ν(t+s)≥2^k ν(t). Integrating and taking the same translation limit gives a_(2j)≥2^k a_j. This proves the constraints without evaluating a.e. superadditivity on a single possibly exceptional fixed shift.

## 3. Exact finite dual certificates

On each I_i the mean of t weighted by nondecreasing ν is at least the midpoint (2i−1)/(2N), by the monotone covariance inequality (also for integrable endpoint singularities). Hence

    ∫_0^1 t ν(t)dt ≥ Σ_i C_i a_i,   C_i=(2i−1)/(2N).

We produce a rigorously certified lower bound L for this linear expression divided by m, subject only to the preceding linear homogeneous inequalities. Put N=120. Each monotonicity row is D·a=a_(i+1)−a_i≥0; each superadditivity row uses the exact coefficients proved in §2.

If nonnegative rational multipliers λ_D satisfy

    C_i−Σ_D λ_D D_i ≥ L  for every i,

then Σ C_i a_i≥ L Σ a_i=Lm directly, with no duality or optimality assumption. We store such multipliers for k=2,3,4 in certificate.json (denominator 10^9). They were discovered by a finite LP numerically, rounded, and then **independently checked in exact rational arithmetic** by check_certificate.py; not inferred from a floating solver optimum. Each row label records either monotonicity ('m',i) or superadditivity ('s',i,j), and the verifier reconstructs the actual row coefficients above, confirms all domains and positivity, subtracts the rational multiples, and takes the exact residual minimum over all 120 cells. The resulting exact residual bounds are:

    k=2: L=2238744047/3000000000
    k=3: L=2248414631/3000000000
    k=4: L=89968043/120000000.

They imply 2(1−L) equal to the stated exact rational energy bounds. For k≥3 use the k=3 rows, and for k≥4 the k=4 rows: (q+1)^k−q^k and (q+2)^k−2(q+1)^k+q^k are nondecreasing in integer k≥1 for q≥1 by binomial expansions with nonnegative coefficients (equivalently finite differences of powers). Thus the actual k-power constraints imply every smaller dimension row since a_i≥0. The same monotonicity holds for 2^k.

Combining with weighted energy convergence,

    limsup normalized V energy = 2∫(1−t)ν
        ≤ 2(1−L)m ≤ 2(1−L),

since m≤1 and L<1. This yields the theorem. If m=0 the bound is immediate. Normalized sum energy is at most normalized difference energy as above.

This procedure is finite, exact, and auditable independently of the numerical discovery. It can be refined by larger N or stronger valid constraints; the certificates do not claim LP optimality, let alone optimal autocorrelation distributions. For k≥3 one cannot use just abstract superadditivity to force energy <1/2: the nondecreasing step g(t)=1{t≥1/2} is superadditive on t+s<1, and after normalizing ν=g^k it has weighted energy 1/2. This is a valid relaxation barrier, **not** a constructed actual group autocorrelation or a counterexample to the analytic Gaussian concentration conjecture. Actual metric-ball distribution constraints may be stronger than all the inequalities used here.

## Dependencies

- Machado, primary small actual product theorem, §1.
- nonabelian_codimension_energy_ceiling_final/proof.md: autocorrelation ball geometry, layer identities, simple dyadic ceiling.
- nonabelian_rankone_threshold_and_rigidity_final/proof.md: noncommutative sum/difference energy inequality.
- nonabelian_subgroup_gaussian_concentration_conjecture/conjecture.md: higher-codimension conjecture, not solved here.

The new result is the asymmetric BM transfer to a nonlinear superadditive volume law, its valid finite residual-scale linearization, and independently checkable rational dual upper certificates. No relative popular sumset theorem, equality classification for these abstract constraints, or full Gaussian concentration threshold is assumed.
