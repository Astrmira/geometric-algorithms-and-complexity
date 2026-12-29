# Sparse complex product-character filters: quantitative approximate residual lower on actual PM flip cubes

This strengthens our preceding exact-support sparse slope lower to the nonnegative outside coefficient masses used by C3's Mahler positive witness filters, for **sparse linear-character expansions**. Distinct from C3's low-polynomial-degree Walsh kernel bound. C3 independent conceptual PASS. No general lower on arbitrary sparse quadratic phases, arbitrary low-degree filters, or solver.

## 1. Random annihilator functional and orthogonality

Let G be a complex K-term product-character sum on binary cube b∈{0,1}^m:
 G(b)=Σ_{j=1}^K c_j ∏_{i=1}^m z_{ji}^{b_i},
with arbitrary complex coefficients, slopes z_{ji} in the full qth root-of-unity group (q≥2, cases2,3,6). Assume normalized G(0)=1. Terms may coincide/cancel. Let a_i independently uniform qth roots. Apply product linear functional on cube values
 L_a=⊗_{i=1}^m [−a_i,1]
and divide by its unit coefficient ∏_i(−a_i) at b=0. Precisely,
 H(a)=L_a(G)/∏_i(−a_i)=Σ_b G(b) ∏_{i:b_i=1} (−a_i)^−1.
The normalized coefficient at origin is exactly1 (the sign/inverse matters). Distinct binary b coefficient functions are orthonormal over uniform a, since each nontrivial differing coordinate contributes expected a_i^{±1}=0, and every coordinate coefficient modulus1. Thus
 E_a H(a)=G(0)=1,
 E_a |H(a)|²=Σ_b |G(b)|².
This orthogonality is on the **auxiliary root variables a**, not an assumption that original product phase atoms on the binary cube are mutually orthogonal.

For any single atom j, the normalized functional equals c_j ∏_i(1−z_{ji}/a_i). It is zero unless each a_i differs from its slope z_{ji}. Survival probability ((q−1)/q)^m. Hence by union bound
 Pr_a[H(a)≠0] ≤ min(1,K ((q−1)/q)^m),
regardless cancellations among surviving terms. Cauchy–Schwarz applied on this support gives
 1=|E H|² ≤ Pr(H≠0) E|H|².
Consequently, writing A=(q/(q−1))^m/K,
 Σ_b |G(b)|² ≥ max(1,A).

Exact-target outside squared residual obeys
 V1_cube=Σ_{b≠0}|G(b)|² ≥ max(0,(q/(q−1))^m/K−1).
This is already exponential for K subexponential in m for q=2,3,6. The previous exact support sparse lower follows as special case V1_cube=0. The proof applies arbitrary complex coefficients (rational/signed filters included if they have such sparse character representation).

For fourth-power outside residual,
 Σ_b |G(b)|⁴ ≥ (Σ_b |G(b)|²)^2/2^m,
 so V2_cube≥max(0,(q/(q−1))^{2m}/(2^m K²)−1).
A slightly stronger exact expression uses off-origin Jensen: if A>1 then V2_cube≥(A−1)²/(2^m−1), since origin value1 is fixed. For q=2 the leading exponent base is2; q=3 base9/8; both exponential with K subexponential. For q=6 base18/25<1, so this argument makes **no exponential fourth-residual assertion** in the mixed-sixth-root case. The squared-residual lower remains exponential there. No extrapolation to arbitrary quadratic phase dictionary, whose restriction to binary cube need not factor one-variable slopes.

## 2. Actual high-girth PM application and scope

Use the verified C3 connected true logarithmic-girth three-cover actual carrier and independent literal matching flip cube, detailed in prior note
 `graph-c3-c7-native-actual-connected-loggirth-PM-independent-flip-cube-exact-mixed-fixed-degree-profile-count-and-sparse-linear-character-support-lower-polynomial-power-20261229-proof.md`
 citing C3's exact rank-preserving 3power lift / U-clean anchor full-domain retraction proof. Each block sheet size L; m independent block choices of repeated base PM30c vs48c. All anchors zero so glue valid. Actual distinct matchings on cube, reference b=0 exact, all others nonzero original U syndrome. Each material bit affine literal in one b_i or constant, each syndrome bit either0 or b_i (2L repeated nonzero coordinates per block, disjoint). Total N=12mL and choose m≈L^a, a>0, true incidence girth Ω(log N), m=Ω(N^{a/(a+1)}).

Any complex sparse linear-character filter G of actual material coordinates or unmodified U syndrome, normalized at reference G(0)=1 (e.g. C3 filter P(0 synd)=1), restricts to such product atoms on flip cube: each selected field linear form gives constant phase times product slopes along independent bits. Pure binary q2, pure ternary q3, mixed q6. If real rational P has sparse complex Fourier representation this applies directly to P's real squares/fourth powers (absolute powers equal). For arbitrary complex G use corresponding absolute coefficient masses; do not change C3's signed-polynomial definition silently.

C3's L1 Mahler isolator premise measures total outside actual perfect matching coefficient absolute sum Σ_{M:synd≠0} P(s(M))² (for real P); every nonzero flip matching is a distinct term included there. Thus V1_actual≥V1_cube, and low residual<1 requires K exponential in m for sparse linear-character filters, even mixed q6. Same for the weaker L2 Mahler residual Σ P⁴ with q2/3 (exponential fourth lower); not asserted for q6. This is a method-specific sparse-character barrier even in easy high-girth exact YES carrier having all-domain retraction. It does not obstruct arbitrary polynomial-degree filters (prior C3's distinct degree bounds), mixed higher-order phase dictionaries, or the retraction solving this stock.

For near support threshold wt(original syndrome)≤τ, the included cube radius r=floor(τ/(2L)). Without a bound on within-good-region coefficient amplitude there is no direct subtraction guarantee from total mass. If a verified cap |G(b)|≤B holds on that radius ball, whose size A_r, then the outside squared mass ≥max(0,A−A_r B²), and outside fourth ≥max(0,A²/2^m−A_r B⁴), where contributions of all inside points upper bounded; if high-good class is a subset of ball, actual outside only larger. Exponential conclusions require measured B,K and small enough radius entropy. This is strictly conditional, no arbitrary near filter aggregate claim.

## 3. Independent exact complex cyclotomic controls

60 fixed pseudorandom complex sparse product dictionaries, q=2,3,6, binary dimensions2..5, arbitrary coefficients in Z[ω] including real and complex (unnormalized G0=C≠0, divide by C analytically). Enumerate all cube values and all auxiliary root choices a. Use exact ring pair arithmetic a+bω, norm²=a²−ab+b², no floating threshold. Verify exactly E H_raw=C, E|H_raw|²=Σ|G_raw|² (clear root sample denominator), union support count≤K(q−1)^m, Cauchy residual inequality after scalar normalization, fourth Jensen. All pass:
{
  "tests": 60,
  "cubePoints": 900,
  "functionalPoints": 48720,
  "orthogonalityChecks": 60,
  "unionChecks": 60,
  "fourthChecks": 60,
  "maxM": 5
}

No raw lift execution; actual independent matching cube/retraction/girth verified in cited C3 proof and previously peer audited. This new approximate residue lower is confined to sparse product linear characters, not all phase filters, and carries no general solver lower bound.
