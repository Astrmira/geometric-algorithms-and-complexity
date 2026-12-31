# A5: refined affine mean deficit gives the asymptotic lower threshold 9.81 (upper 9.89898)

## Result and scope

In the fixed first-gap h=1 multipartite geometry of the earlier first-dimension-saving packet (c dominant parts of M=K+1 labels, one smaller part of K labels, fixed sharp angular margin and rigid span d₀=1+c(M−1)), no one-dimensional saving below d₀+K−1 is possible under these new ranges:

    K≥10,000 and c≤(49/5)K;
    K≥1,000,000 and c≤(981/100)K.

The earlier lower condition c≤(234/25)K for all K remains. Together with the prior genuine Euclidean upper construction, the asymptotic first-saving threshold c_min(K)/K satisfies

    liminf ≥ 9.81,     limsup ≤ 5+2sqrt(6)=9.898979486….

The relative threshold gap is now less than 1%. We do not assert a limit or equality, and these new finite ranges do not replace the all-K earlier bound at small K.

## Rigid-coordinate setting and common free point

Use the notation from the predecessor: δ=1/(2M−1), a=(M−1)δ, b=Mδ, h=1, C=cM−1. The small labels at the sharp margin have components y_i=(sqrt(b)+s_i)e+W_i+z_i, with s_i≥0, old contrasts W_i, and free z_i. The known inequalities are

    z_i·z_j≤−δ−sqrt(b)(s_i+s_j)+C s_i s_j         (i≠j),
    ||z̄||²≤δ/K−2sqrt(b)S/K,
    ||z_i||²≤a−2sqrt(b)s_i−s_i²,

where S=sum s_i. If dimension is saved, there is an affine dependence among the K free vectors: disjoint probability distributions P,N have the same free mean z*. Define u,v as their s-means, with u≤v (rename), and let Z=||z*||². As in the prior proof, u,v>0. Put p=u/S, q=v/S, θ=2sqrt(b)S/δ, α=c/K, A=αθ²/4, ρ=M/K=1+1/K. Then 0<p≤q, p+q≤1, 0<θ<1.

Let ν be the maximum probability weight in N. Denote S_N the unweighted s-mass of its support. Since disjointness gives S_N/S≤1−p,

    q≤ν(1−p).                                          (1)

## New inequality: the common free norm and exact weighted deficits

Let P₂,N₂ be the sums of squared probability weights. The averaged full vectors satisfy

    ||z*||²+||W_P||² < bP₂,
    ||z*||²+||W_N||² < bN₂.

Indeed the squared norm of the P full barycenter is at most a+bP₂ and it has e-coordinate sqrt(b)+u; similarly for N. The cross full barycenters have dot ≤a because supports are disjoint, whereas their e-coordinate product is ≥b. Hence W_P·W_N<−Z. Cauchy and these two upper bounds yield

    Z < b P₂ N₂/(P₂+N₂) ≤ b ν/(1+ν).

The cross free inequality separately gives Z<Cuv. Write z=Z/(Kδ), so

    0≤z≤ min(A p q, ρν/(1+ν)).                        (2)

Define the actual nonnegative cross deficit

    D_* = −δ−sqrt(b)(u+v)+Cuv−Z ≥0.

For each label i in P, averaging the cross inequalities against N gives a nonnegative deficit d_i between its row upper and z*·z_i. The P-weighted sum of these d_i is exactly D_*. Since each probability ≤1, the unweighted sum is ≥D_*. The analogous unweighted sum over N, using P, is again ≥D_*. This is a joint constraint that the previous proof did not charge. In scaled units,

    D_*/(Kδ) ≥ A p q−z−2/K.

The discarded exact terms are 1/K, θ(p+q)/(2K), and uv/(Kδ)≤1/(4MK); their sum is <2/K. Write d=max(0,A p q−z−2/K).

Using N for labels in P and P for the others, aggregate z*·z_i over every label. The positive product term is at most C[vS_P+u(S−S_P)]≤cM S² q(1−q+p), since S_P≤S−v. Subtract both unweighted deficits, use −sqrt(b)u as the mean-height contribution, and drop the extra negative −sqrt(b)S/K. The Cauchy lower bound on z*·z̄ gives the first necessary inequality

    1 < F1 = A q(1−q+p) − θ p/2 −2d + sqrt(z(1−θ)).   (3)

## New inequality: charge the larger-height mean except for its principal label

This is genuinely different from (3), and both must hold. Use N, the distribution of larger s-mean v, as the comparator for every label. For labels outside support N, the cross formula applies directly. For a label i in N with weight ν_i, separating its self dot contributes a diagonal correction at most b ν_i: the exact extra bracket is

    ||z_i||² + δ + 2sqrt(b)s_i − C s_i²
      ≤ a+δ−(C+1)s_i² ≤ b.

Choose a principal j∈N whose weight is ν. At this one label use disjoint P instead, changing the baseline bound by (v−u)(sqrt(b)−C s_j). At the other N labels all diagonal corrections total ≤ b(1−ν). Also the P labels all use N, so subtract their unweighted deficit at least D_* as before.

Let x=s_j/S. If ν>1/2, each other N weight is ≤1−ν, so (1) and the support mass give

    q ≤ ν x+(1−ν)(S_N/S−x) ≤ (2ν−1)x+(1−ν)(1−p),
    x ≥ X=max(0,[q−(1−ν)(1−p)]/(2ν−1)).

Use X=0 when ν≤1/2. In particular X≤1−p on the feasible domain. After dividing by Kδ, the j correction is at most −A(q−p)X+1/K: the positive discarded terms are θ(q−p)/(2K) and (v−u)s_j/(Kδ)≤1/(4MK). Thus aggregating, subtracting one deficit, and using the same Cauchy step gives

    1 < F2 = A[q−(q−p)X] − θ q/2 + ρ(1−ν)
                +1/K −d + sqrt(z(1−θ)).               (4)

Equations (1)–(4) are all valid for arbitrary probability supports and old contrasts, rather than assumptions that the affine dependence happens to be two equal singleton labels.

Both upper expressions increase with z, so substitute the upper bound in (2). At fixed other parameters they are nondecreasing in α: the largest possible penalty derivative from (3) is 2pq in A, while q(1−q+p)−2pq=q(1−q−p)≥0. In (4) it is pq, while q−(q−p)X−pq≥p(1−p)≥0 using X≤1−p. The square-root term is nondecreasing as well. Increasing ρ or the error bounds 2/K,1/K only relaxes the inequalities.

## Rigorous continuum certificate

The verifier checks the closed domain θ∈[0,1], p∈[0,1/2], q∈[0,1], ν∈[0,1], with p≤q, p+q≤1, q≤ν(1−p). For each claimed α and K₀, replace ρ by 1+1/K₀ and errors by 2/K₀,1/K₀; all larger K and smaller α are thereby covered. All interval bounds use exact fixed-point integers at scale 2^40 with outward rounding.

For each box:
- compute interval bounds on A, using upper bound on z=min(Apq,ρν/(1+ν));
- lower-bound d by max(0,A_low p_low q_low−ρ ν_high/(1+ν_high)−2/K₀);
- maximize q(1−q+p_high) exactly as a concave quadratic on the q interval for (3);
- lower-bound X by the positive ratio of the lower numerator q_low−(1−ν_low)(1−p_low) and upper denominator 2ν_high−1 when ν_low>1/2; otherwise use zero. A box with X_lower>1−p_low is impossible;
- bound the rational part of either (3) or (4) upward. If its difference from 1 is positive and its square strictly exceeds z_upper(1−θ_low), the **entire** box fails that necessary inequality. Otherwise bisect a weighted longest side. Infeasible boxes are discarded only by exact domain inequalities.

The finite runs close every box with no unchecked leaf:

- α=49/5, K₀=10,000: 877,451 nodes, 309,711 closed by F1, 112,066 by F2, 16,949 infeasible, maximum depth 47.
- α=981/100, K₀=1,000,000: 1,565,269 nodes, 557,021 by F1, 201,400 by F2, 24,214 infeasible, maximum depth 50.

Both certify a strict upper below 1 for at least one necessary inequality in every feasible parameter box. No floating numerical extremum is used as proof. The previous physical Euclidean upper construction remains intact; this is a lower-bound improvement only.
