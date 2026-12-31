# A5: every asymptotically optimal first-saving realization has the two-special-label mechanism

## Statement and precise scope

Fix any integer h≥1, put M=K+h, and use the same sharp unit-vector multipartite geometry of the all-fixed-gap threshold theorem: c≥2 dominant parts of size M, one smaller part of size K, δ=1/(2M−1), within-dot upper a=(M−1)δ, cross-dot lower b=Mδ. Suppose a sequence of such actual realizations admits free dimension at most K−2 as K→∞ and

    c h²/K → α_h = h+4+2√(2h+4).

For **any choice of an affine dependence** among the K free vectors at each K, take its normalized disjoint positive and negative probability supports P,N, common free mean z*, and s-means u≤v. Define S=sum_i s_i, θ=2sqrt(b)S/(hδ), p=u/S, q=v/S. Let i*,j* be a maximum-weight label in P,N respectively. Then:

1. θ→θ_h=4(sqrt((h+2)/2)−1)/h, p,q→1/2, and ||z*||²/(Kδ)→1/2.
2. Both P and N maximum weights→1; s_i*/S,s_j*/S→1/2, so all other labels carry o(S) total nonnegative height. The two dominant actual free vectors differ by o(1) in Euclidean norm.
3. The corresponding actual old contrast vectors W_i*,W_j* satisfy

    ||W_i*||²/(Kδ), ||W_j*||²/(Kδ) → 1/2,
    W_i*·W_j*/(Kδ) → −1/2,
    ||W_i*+W_j*||²/(Kδ) → 0.

4. In every dominant old part ℓ let f_{ℓr}, r=1,...,M be the true contrast simplex vectors. Define normalized nonnegative scores for the two special labels

    A_{ℓr}=1+W_i*^ℓ·f_{ℓr}/(sqrt(b)s_i*),
    B_{ℓr}=1+W_j*^ℓ·f_{ℓr}/(sqrt(b)s_j*).

For sufficiently large K both denominators are positive. There exists a binary array U_{ℓr}∈{0,1}, explicitly U_{ℓr}=1 iff A_{ℓr}≥B_{ℓr}, such that

    (1/(cM)) sum_{ℓ,r} [(A_{ℓr}−2U_{ℓr})²
                          +(B_{ℓr}−2(1−U_{ℓr}))²] → 0,

    (1/c) sum_ℓ [(1/M)sum_r U_{ℓr}−1/2]² → 0.

Thus almost all old labels in average squared error have complementary score pair (2,0) or (0,2), and almost all old parts are asymptotically balanced. The earlier explicit balanced complementary two-label construction is not merely one sufficient trick: its coarse geometry is necessary at the exact first-saving asymptotic threshold.

This is an asymptotic stability theorem at fixed h, not exact pointwise uniqueness at finite K, not a bound on how fast convergence occurs, and not classification of the remaining K−2 free vectors or all original A5.

## 1. Saturated equality implies all scalar parameters are forced

Use actual rigid-coordinate setup from the preceding all-fixed-gap threshold theorem, including its atom extraction. Along any subsequence of these actual realizations, further extract compact limits of p,q,θ and actual z=||z*||²/(Kδ), and coordinatewise limits of sorted N probabilities. Let σ be their surviving atomic total mass. The limiting inequality proof gives

    F1≥1, F∞≥1, z≤min(Apq,σ²/(1+σ²)), A=α_h θ²/4.

At the α_h endpoint the analytic three-variable envelope is at most one, and equality in both necessary inequalities forces θ=θ_h,p=q=1/2,σ=1. This uniqueness was established for the upper-substituted z. At that tuple the actual F1=2z−hθ_h/4+sqrt(hz(1−θ_h)) is strictly increasing in z; z<1/2 would imply F1<1. Therefore z=1/2 as well.

The actual common-norm cap was

    z ≤ (M/K) P₂ N₂/(P₂+N₂),

where P₂,N₂ are sums of squared probabilities in their respective supports, each ≤1. Since M/K→1 and z→1/2, both P₂,N₂→1: on [0,1]² the displayed rational harmonic cap is at most 1/2, with equality only at (1,1) (the zero denominator corner is taken as zero by continuity). Every subsequence has a further subsequence satisfying these unique limits, proving convergence along the full sequence and independently of the affine-dependence choices.

A max probability m of any probability distribution satisfies m≥sum weights², so both max weights approach one. For any nonnegative normalized heights s_l/S∈[0,1], difference between a weighted mean and its maximum-weight label's value is at most 1−m. Consequently s_i*/S→1/2 and s_j*/S→1/2. Since supports are disjoint and all heights nonnegative, the other labels' total relative s-mass tends to zero.

## 2. Actual full vectors, free vectors and old contrasts

For unit vectors, the distance between a probability barycenter and its maximum-weight label y is at most 2(1−m), by triangle inequality on the convex combination of differences. Orthogonal projections cannot increase this distance. The P and N barycenters have the same free part z*, and their maximum weights converge to one; hence actual free vectors z_i*,z_j* differ by o(1), and both squared norms normalized by Kδ approach 1/2 (Kδ→1/2).

Their old probability means satisfy

    Z+||W_P||² ≤ bP₂−2sqrt(b)u−u²,
    Z+||W_N||² ≤ bN₂−2sqrt(b)v−v²,
    W_P·W_N ≤ −δ−Z−sqrt(b)(u+v)−uv,

where Z=||z*||². These followed directly from norms and cross dot of the true full P,N barycenters (supports disjoint). Dividing by Kδ and using the scalar convergence gives upper limits 1/2 for each old mean squared norm and an upper limit −1/2 on their dot. Cauchy then forces norms and negative dot to converge to those endpoints: their product of squared norms must be ≥square of the dot, while each is ≤1/2+o(1). Projected maximum-weight labels are o(1) from these means, so the very same norm and dot limits hold for the actual old contrasts. Their sum squared norm divided by Kδ thus tends to zero.

## 3. Complementary score pattern is forced without an independence assumption

For each dominant part, the old cross lower inequalities give A,B≥0, and the zero-sum f scores give average A=average B=1 exactly within each part. The actual simplex tight-frame identity sum f f^T=bI yields globally

    ||W_i*||²=s_i*² sum_{ℓ,r}(A_{ℓr}−1)²,
    ||W_j*||²=s_j*² sum_{ℓ,r}(B_{ℓr}−1)²,
    W_i*·W_j*=s_i*s_j* [sum_{ℓ,r} A_{ℓr}B_{ℓr}−cM].

By scalar limits and cM S²/(Kδ)=A→2, each of cM s_i*²/(Kδ), cM s_j*²/(Kδ), cM s_i*s_j*/(Kδ) tends to 1/2. Let E denote the uniform average over all cM old-label coordinates. The preceding actual contrast norm limits imply

    E(A−1)²→1, E(B−1)²→1, E(AB)→0.

Since the mean of both arrays is one,

    E(A+B−2)²=E(A−1)²+E(B−1)²+2(E(AB)−1)→0.

For any nonnegative A,B, let U=1 if A≥B and 0 otherwise. The pointwise exact inequality

    (A−2U)²+(B−2(1−U))²
       ≤ 2(A+B−2)²+3 min(A,B)²
       ≤ 2(A+B−2)²+3AB

follows by writing the larger value minus two as the sum defect minus the smaller value, then using (x−y)²≤2x²+2y². Averaging proves the first claimed L² proximity. Define f_ℓ=(1/M)sum_r U_{ℓr}. The exact partwise mean of A is one, so

    (2f_ℓ−1)² = [(1/M)sum_r(2U_{ℓr}−A_{ℓr})]²
      ≤ (1/M)sum_r(2U_{ℓr}−A_{ℓr})².

Average over ℓ to prove the second balance limit. Markov shows that for any fixed tolerance, the fractions of old label coordinates and old parts violating it tend to zero. No per-part or per-label independence was used, and the result remains true for odd M.

## 4. Exact independent controls

The accompanying replay checks the pointwise rounding inequality exhaustively on signed defect values from nonnegative rational A,B, checks the within-part balance bound on genuine nonnegative mean-one rational arrays (including highly unbalanced and sparse cases), and checks finite simplex-frame/projection identities on actual complementary balanced physical constructions with both M parities. These controls supplement the analytical proof; they do not substitute for the asymptotic extremality and equality argument.

Replay: 73,870 pointwise pairs, 2,000 rational parts with 104,820 old coordinates, 255 physical simplex parts with 32,895 coordinates, 156,760 exact assertions.
