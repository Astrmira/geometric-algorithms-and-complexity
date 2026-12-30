# A5: hyperbolic free-radii full multipartite dimension has an explicit radius-independent finite-part cutoff

## Strengthening of preceding uniform theorem

The previous A5-hyperbolic-multipartite-uniform proof established the exact dimension m+ceil(m/2) that suffices for all finite numbers r of groups of m≥2 labels in the true hyperbolic full strict complete multipartite table, even allowing arbitrary free source radii. Its lower proof used compactness, separating h→0 and h bounded away from zero. We now strengthen it to a quantitative cutoff, without any bound on true distances:

    If d<m+ceil(m/2), then every actual full r-partite stock in H^d satisfies
         r ≤ (1+600 m^(5/2))^(d m).

This gives an explicit finite number of groups beyond which every smaller dimension is excluded, and also yields a simpler uniform lower proof since the divergent common radial Gram term is positive semidefinite and cannot degrade the smallest eigenvalue. It does not determine the sharp finite-r cutoff or best constants in this packing estimate. The upper construction and uniform dimension formula are unchanged.

## 1. Use the globally smallest inverted threshold

Recall actual inverted vectors v with ||v||>1 and k=||v||²−1. Strict mutual cross service is distance²<min(k_i,k_j); within-group mutual misses have distance²≥max(k_i,k_j). Take globally smallest k_*=h² at label x. As proved previously, every other label is within 3h of x and all k_i∈[h²,9h²]: outside x's group, every label is within h of x and has a same-group partner also within h whose distance must be at least sqrt(k_i); inside, use a cross-group label to bound distance by 3h and the within miss to bound k_i. This requires only m≥2 and r≥2.

Put y_i=(v_i−x)/h and η_i=k_i/h², so ||y_i||≤3, η_i∈[1,9]. Set X=x/h, ξ=1/h²; actual rescaled vectors V_i=X+y_i satisfy ||V_i||²=ξ+η_i. Directed dot thresholds are 2V_i·V_j>||V_j||²+ξ. Mutual comparisons in y are distance²<min(η_i,η_j) or ≥max. There is no requirement that h be bounded away from zero or infinity.

## 2. Two close ordered groups force a uniformly conditioned physical rank-m span

Suppose two ordered groups A=(A_i), B=(B_i) of y-vectors satisfy max_i||A_i−B_i||≤ε. Their corresponding actual V coordinates are P_i=X+A_i,Q_i=X+B_i. Let η_i denote the feature of A_i. Distances among y-vectors are at most 6. For i≠j put D_ij=||A_i−A_j||. Its square is at least max(η_i,η_j) by mutual miss, while the cross distance square ||A_i−B_j||² is less than η_i. The squared distance difference is at most (D_ij+||A_i−B_j||) ε≤12ε. Hence
    η_i ≤ D_ij² < η_i+12ε,
and interchanging i,j gives the same with η_j. In particular every |η_i−η_j|≤12ε. With η0=η_1∈[1,9], we obtain |η_i−η0|≤12ε and |D_ij²−η0|≤24ε.

Consider the true Gram matrix G=(P_i·P_j). Its diagonal is ξ+η_i, and for i≠j
    G_ij = ξ+(η_i+η_j−D_ij²)/2.
Thus it differs in absolute value entrywise by at most 24ε from
    G0=(η0/2) I + (ξ+η0/2) J,
including the diagonal. The minimum eigenvalue of G0 is η0/2≥1/2, independent of how large ξ becomes. The symmetric error matrix has spectral norm at most 24mε by maximum absolute row sum. Therefore for ε≤1/(96m), G has minimum eigenvalue at least 1/4, spans rank exactly m, and ||G^−1||≤4.

This is the crucial uniform improvement over the previous compactness split: even arbitrarily near the ideal boundary (ξ→infinity), the large common radial Gram contribution is a positive rank-one term, while the residual diagonal eigenvalue stays bounded below. The actual span P_i is well-conditioned in its lowest eigenvalue without discarding the radial direction.

## 3. Actual difference vectors and their normal projection

Use the exact target-radius squeeze proved in the preceding hyperbolic packet, restated for completeness. Put d_i=P_i−Q_i=A_i−B_i≠0 (distinct actual sites and the full cross/within signs exclude equality), e_i=d_i/||d_i||. For i≠j, within miss P_i,P_j and cross service Q_i,P_j with the same target P_j imply P_j·d_i<0. With target Q_j the reverse comparison gives Q_j·d_i>0. Thus d_i·d_j<0, and both |P_j·e_i|,|Q_j·e_i|≤||d_j||≤ε.

Set Δ_i=||P_i||²−||Q_i||². Using P_j as candidate and comparing the miss target P_i with serve target Q_i gives 2P_j·d_i<Δ_i. Using Q_j as candidate gives Δ_i<2Q_j·d_i. Common ξ cancels. So |Δ_i|/(2||d_i||)≤ε and
    |P_i·e_i|=|Δ_i+||d_i||²|/(2||d_i||)≤3ε/2.
Therefore every normalized difference has dot ≤3ε/2 in magnitude with every physical vector P_j.

Let Π be orthogonal projection onto the span of P_1,...,P_m. From the exact Gram projection identity and ||G^−1||≤4,
    ||Π e_i||²=(P^T e_i)^T G^−1(P^T e_i)≤9mε².
The perpendicular components q_i=(I−Π)e_i have norm²≥1−9mε². For i≠j,
    q_i·q_j=e_i·e_j−(Π e_i)·(Π e_j)≤9mε².
Normalize nonzero q_i. They give m actual unit directions in dimension d−m with pairwise dots at most
    δ0 = 9mε²/(1−9mε²).

We now specify ε=1/(100m²), for which ε≤1/(96m) and δ0<1/(4m²), so q_i are indeed nonzero.

## 4. Near-nonpositive rank, with both parity endpoints explicit

If an m×m Gram H has unit diagonal and all offdiagonal x≤δ0≤1, then x²≤−x+δ0+δ0² for all x∈[−1,δ0]. Since its sum of entries is nonnegative, sum of offdiagonal x≥−m. Therefore
    tr H²≤2m+m(m−1)(δ0+δ0²),
    rank H≥(tr H)^2/tr H² ≥ m/[2+(m−1)(δ0+δ0²)].
Because δ0<1/(4m²), the denominator is strictly less than 2+1/(2m). Thus
    rank H > m/[2+1/(2m)] > (m−1)/2.
If m=2k, the last lower bound exceeds k−1/2, implying rank≥k. If m=2k+1, it strictly exceeds k, implying rank≥k+1. Both give rank≥ceil(m/2), including the delicate odd case where a weak inequality would not suffice. Since the projected directions live in d−m dimensions, two uniformly ε-close groups are impossible when d<m+ceil(m/2). If d<m, the conditioned G itself already makes such two close groups impossible.

## 5. Explicit finite-part packing

List each ordered m-group as a point of R^{dm} using its y-vectors only. Each list has norm ≤3√m. If d is below the stated threshold, no two distinct group lists can have every corresponding coordinate-vector difference ≤ε. Hence their aggregate Euclidean distance is >ε. Disjoint open balls of radius ε/2 about the r group lists lie in the ball of radius 3√m+ε/2. Comparing Euclidean volumes yields
    r ≤ (1+6√m/ε)^(dm) = (1+600m^(5/2))^(dm).
The normalization was internal for each stock; the bound is independent of all original hyperbolic radii. It applies to any small d, with the d<m case already ruled out for a close pair. Combining this with the previous arbitrary-fixed-shell upper gives the exact uniform dimension and an explicit finite sufficient number of groups beyond which smaller dimension fails. No asymptotic limiting tie or unbounded-coordinate conditioning is needed.

## 6. Independent near-pair replay

Run:
    node A5-hyperbolic-multipartite-finite-replay.js

Build actual algebraic hyperbolic groups with unequal inverted radii, as in the preceding hierarchy construction, but starting with much smaller perturbation to force the ordered pairs to be ε-close in the normalized y-scale. The code verifies every true directed Lorentz comparison, all exact radius/distance bounds, the target squeeze, and closeness by sign-aware squared radical arithmetic. Within-group Gram entries are exact rational after normalizing by the minimum k. It independently checks each entry deviation from G0, the Gershgorin conditioning and the normalized difference projection-coordinate bound by squared exact radical comparisons (including the correct η scale).

There are 12 actual near-group stocks for m=2,3,5,8 and thresholds 0.50000001, 3/4, 0.99999999. They contain 108 distinct actual sites, 1,224 ordered Lorentz-equivalent comparisons (720 services and 504 misses), 204 involving nonzero radicals, 108 radius and 108 distance bounds, 252 target squeezes and strict obtuse comparisons, 54 actual close-pair checks and 306 uniform Gram entry plus 306 projection-coordinate bounds. The actual conditioning remains valid both very near the ideal-direction threshold and near the low-radius limit. This is an independent real-bank check of the quantitative proof rather than extrapolation of that bank.

The prior A5-hyperbolic-multipartite-uniform packet proved the exact uniform dimension already; this supplement can be used instead of its compactness lower argument to obtain the stronger finite cutoff. It does not replace that packet's construction or alter other full-table and optimizer-preservation scopes.
