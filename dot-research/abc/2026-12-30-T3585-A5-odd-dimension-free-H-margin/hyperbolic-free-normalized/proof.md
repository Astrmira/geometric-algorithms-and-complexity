# A5: exact normalized Lorentz optimizer-preserving margin under arbitrary hyperbolic source radii

## Metric convention and conclusion

Use the original strict hyperbolic single-source navigation model, candidate and target labels shared. There are r≥2 groups of size m≥3; the complete-partite reference optimizer sets are all mixed integer optimum pairs and unique uniform covering-LP optimum, with ordinary unit costs. The actual replacement preserves these optimizer sets, not necessarily the literal reference table.

Represent each non-source site in true inverted hyperboloid coordinates v_i∈R^d with R_i=||v_i||>1. Actual service i→j is
    2v_i·v_j > R_j²+1.
Define s_i=sqrt(R_i²+1), z_i=v_i/s_i, so ||z_i||²=R_i²/(R_i²+1) strictly between 1/2 and 1. We define a **specific dimensionless normalized Lorentz directional margin** γ:
    actual service i→j: z_i·z_j ≥ s_j/(2s_i)+γ,
    actual nonservice i→j: z_i·z_j ≤ s_j/(2s_i)−γ.
For γ>0 these comparisons have strict signs in the true Lorentz formula. This is exactly the inverted comparison slack divided by 2s_i s_j (with its sign). It is not the intrinsic-distance difference, an absolute angular margin on normalized UNIT directions, a relative squared Euclidean margin, or the earlier fixed-shell unit-angle convention. We make no claim for those other margin definitions here.

Let g_max(a;m,r) denote the exact angular optimizer-preserving common margin at a fixed unit-direction threshold a∈(0,1) from A5-optimizer-multipartite-max-margin:
    r=2: (1−a)/3;
    even r≥4: (1−a)m/(5m−4);
    odd r≥3: unique root W_a(g)T_a(g)=(a+g)^2,
where W_a=(1+a)/2−3g/2+2g/m and T_a=a−g+(1−a+g)/m.

New theorem:
1. If all true source distances are constrained to be at least L>0, set
       R_L=coth(L/2),     μ=R_L²/(1+R_L²)∈(1/2,1),     a_eff=1/(2μ).
   Then the exact maximum normalized Lorentz directional margin, allowing arbitrary actual radii under that lower-distance bound, is
       γ_max^H(L;m,r) = μ g_max(a_eff;m,r).
   It is attained by a stock all of whose true source distances equal exactly L. Every maximum-margin physical replacement must in fact have all source distances exactly L (under this closed lower bound). Its minimum dimension for attaining the maximum is therefore exactly the corresponding fixed-threshold maximum-margin dimension; all dimension conclusions of the angular theorem transfer literally by equal-radius conversion.
2. If no positive source-distance lower bound is imposed (all distinct non-source sites of arbitrary positive distance are allowed), the supremum is exactly g_max(1/2;m,r), the Euclidean normalized angular maximum, but is NEVER attained at finite actual hyperbolic sites. It is approached by equal-radius shells of distances tending to zero. This is a supremum over actual stocks, not a claim that any optimizer-preserving comparison table is literally Euclidean.
3. At fixed L the bound is strictly decreasing in L (equivalently strictly increasing in μ). Explicitly γ_max=(μ−1/2)/3 for r=2 and =m(μ−1/2)/(5m−4) for even r≥4. For odd r its equivalent physical equation is
       [μ/2+1/4−(3/2−2/m)γ] · [1/2−γ+(μ−1/2+γ)/m] = (1/2+γ)^2 ,
   with the unique maximizing root in the analogous interval. As L grows without bound μ→1/2 and γ_max tends to zero. If a strict rather than weak distance lower bound is imposed, the value at L becomes an unattained supremum by the same saturation argument.

These statements extend the previous exact angular maximum theorem to one explicit true arbitrary-radius hyperbolic margin; that earlier packet correctly did not claim such a result for undefined general metric margins.

## 1. Symmetric optimizer-preserving table, independent of radius

Reference full optimizer sets force every row of a physical replacement to be tight at the positive unique uniform LP optimizer, with exactly m−1 missed candidates all within a single group. The n tight rows have full rank, so all n possible missing patterns (one group minus one label) occur once. Hence every candidate column also has exactly m−1 misses. This combinatorial part of A5-multipartite-optimizer-parity does not depend on the metric.

Any one-way miss arc i→j in true inverted hyperbolic comparison satisfies
    R_i²+1 < 2v_i·v_j ≤ R_j²+1,
so R_i<R_j strictly. Removing mutual miss pairs leaves a directed graph balanced in/out at every vertex but with strictly increasing radii on every arc, hence no arcs. Thus physical replacement table is symmetric. Its group-level classification as an involution, each unpaired group internally independent and each exchanged group pair two cliques plus a perfect matching, follows verbatim from the previous counting proof. Every distinct involution component is completely joined, and this table indeed preserves all original integer pairs and the unique common-unit-cost LP optimizer.

For a symmetric table with the directional margin γ of this packet, every mutual service has
    z_i·z_j ≥ max(s_i/s_j,s_j/s_i)/2 + γ ≥1/2+γ ,
and every mutual miss has
    z_i·z_j ≤ min(s_i/s_j,s_j/s_i)/2 − γ ≤1/2−γ .
Thus the true metric requirements imply a common dot margin about 1/2 for these possibly shorter-than-unit z vectors. This implication is sufficient for the upper bounds; we do not assume the converse for unequal radii. At equal radii, the ratios equal one, so the implication is equality and any construction respecting dot margins in z realizes the actual directional comparisons.

## 2. Angular maximum theorem extends without loss to vectors in the closed unit BALL

The preceding finite maximum proof for unit directions at threshold a actually upper-bounds the same classified table for arbitrary vectors of norms ≤1. This is the key extension; merely normalizing each z individually would not preserve signs or margins.

In the unpaired group, the squared mean bound remains T_a(γ)=a−γ+(1−a+γ)/m, because diagonal contributions are at most one and all within offdiagonal dots at most a−γ. Two unpaired groups thus still force γ≤(1−a)/(2m−1).

For one paired component A_i,B_i, put
    s_A=(1/m)∑||A_i||²≤1,    s_B=(1/m)∑||B_i||²≤1.
Use the previous notation D for matched cross-dot average, O for nonmatched average, S=\bar A·\bar B. Then
    D−S=(1−1/m)(D−O)≥2γ(1−1/m)
because D≥a+γ, O≤a−γ. The true centered-array Cauchy and arithmetic-geometric mean upper is now
    D−S≤sqrt((s_A−||\bar A||²)(s_B−||\bar B||²))
          ≤(s_A+s_B−||\bar A||²−||\bar B||²)/2 .
The clique lower bound on each mean becomes
    ||\bar A||²≥[s_A+(m−1)(a+γ)]/m ,
and similarly for B. Combining with the centered upper and cancelling the diagonal terms gives
    2a+6γ≤s_A+s_B≤2,
proving the exact same paired γ≤(1−a)/3, even without unit norms. Its equality forces s_A=s_B=1, hence every vector of both groups has norm one.

For component mean w=(\bar A+\bar B)/2, the centered upper gives
    ||w||² ≤ (s_A+s_B)/4 − D/2 + S.
Substitute S=D/m+(1−1/m)O and use s_A+s_B≤2, D≥a+γ,O≤a−γ, with m≥3:
    ||w||²≤(1+a)/2−3γ/2+2γ/m=W_a(γ) .
Equality in this bound requires s_A=s_B=1. Thus all the earlier optimizer margin upper bounds extend unchanged:
* r=2 unpaired–unpaired inferior; paired gives (1−a)/3.
* even r≥4 above the two-unpaired threshold all groups paired, two means cross dot≥a+γ, giving W_a≥a+γ and γ≤(1−a)m/(5m−4).
* odd r≥3 above the two-unpaired threshold exactly one unpaired group, and its mean and each paired mean cross dot≥a+γ, forcing W_a T_a≥(a+γ)^2 and γ at most the same unique root.
The same actual unit-vector constructions attain these bounds, now regarded as allowed points of the closed unit ball.

Furthermore every maximum forces all vector norms to be one. For r=2 this followed directly from s_A+s_B=2. For even r≥4, equality in pair-mean Cauchy forces all paired means saturate W_a, hence every group saturates s_A=s_B=1. For odd r at root equality, the unpaired mean saturates T_a (requiring its every diagonal norm one) and every paired mean saturates W_a (requiring both groups' norms one). The inferior multi-unpaired branch cannot attain the maximum for m≥3. This proves exact norm saturation independently of dimension.

## 3. Applying the unit-ball theorem to hyperbolic radius bounds

Inverted radius relates to true source distance T_i by R_i=coth(T_i/2), strictly decreasing. If T_i≥L>0, then R_i≤R_L and ||z_i||²≤μ. Divide every z_i by the common positive √μ to get y_i in the closed unit ball. The symmetric directional inequalities from §1 become
    service y_i·y_j≥a_eff+γ/μ,
    nonservice y_i·y_j≤a_eff−γ/μ ,
where a_eff=1/(2μ). Since μ∈(1/2,1), a_eff is a valid threshold in (1/2,1). The classified optimizer table is unchanged in these signs. By §2,
    γ≤μ g_max(a_eff;m,r).

For the converse take the actual unit directions y_i achieving the finite angular maximum at a_eff. Set v_i=R_L y_i, actual inverted vectors, all norm R_L. Their true inverse hyperboloid coordinates are ( (R_L²+1)/(R_L²−1), 2v_i/(R_L²−1) ), so each true source distance is L. Their z_i are √μ y_i and all s_i equal. Actual directional threshold is exactly 1/2 for every pair, with margins scaled by μ; thus this stock attains the upper. It preserves the full optimizer sets by its signs. If a true arbitrary-radius stock attains the upper, §2 requires every y_i norm one, hence every z_i squared norm μ, so R_i=R_L and T_i=L for all labels. Therefore no variable radii can reduce dimension of attaining the maximum; the previous exact angular equality-dimensional classification and odd-r asymptotic bounds transfer at a_eff without change.

If T_i>L strictly were required, those equal-radius maximizers are disallowed and equality saturation proves nonattainment; choose shells converging to L from above to approach the value by continuity.

For any finite actual arbitrary-radius stock without a positive lower bound, all ||z_i||<1. Apply the unit-ball theorem directly at a=1/2, no common scaling. It bounds γ by g_max(1/2), and norm saturation excludes equality. Conversely take finite equal shells L→0 (not L=0, so all labels remain distinct non-source actual points): R_L→infty, μ→1, a_eff→1/2, and by continuity of all three finite formula branches the attainable value tends to g_max(1/2). This proves the exact unattained supremum.

Finally the explicit r2/even formulas follow by simple multiplication by μ. In odd r, substituting a=a_eff, g=γ/μ into W_a T_a=(a+g)^2 and multiplying by μ² gives the physical equation stated above. For μ in (1/2,1), both linear factors in μ at fixed γ increase strictly, and at the maximizing root both factors positive. As γ increases they both decrease while RHS increases; hence the maximizing root strictly increases with μ. Its endpoints are continuous; at μ→1/2, γ→0 (also bounded by the paired-component γ≤μ(1−a_eff)/3=(μ−1/2)/3), while μ→1 gives the Euclidean value.

## 4. Independent exact true hyperbolic controls

Run:
    node A5-hyperbolic-free-normalized-margin-replay.js

The checker uses the exact angular-maximal actual component vectors from the earlier formula and places them on equal source shells whose s=sqrt(R²+1) is rational (s=2,4,32), so μ and a_eff are rational. Odd-component γ is the exact unique quadratic root specified by its polynomial; certified rational intervals and exact equality formulas determine all true pair margins. The actual vectors have algebraic coordinates via the specified simplex/axis construction and inverse hyperboloid map.

For a second independent bank at the same radial cap, the code decreases every s_i by a distinct tiny rational amount, retaining s_i>sqrt(2), so all true distances become larger than L and all normalized z norms are strictly below sqrt(μ). The unit directions are unchanged. Real z_i·z_j equals sqrt((1−1/s_i²)(1−1/s_j²)) times the actual directional unit-dot entry; the directional service threshold is exactly s_j/(2s_i). Rational square-root bounds and the algebraic gamma enclosure certify all actual directed signs, the equal-shell optimum and strictly smaller margins on actual unequal-radius comparisons. This does not claim the sample unequal perturbation is an optimizer; it provides separate physical sign-and-strictness checks. Finally finite caps are compared against the unbounded Euclidean supremum by exact intervals.

48 banks vary m=3,4,7,11; r=2,3,4,7; s=2,4,32. The 1,200 actual sites give 44,430 ordered true normalized Lorentz offdiagonal comparisons (8,160 misses), including 18,570 equal-shell comparisons at the exact margin and 12,482 certified strictly smaller unequal-radius comparison margins. Another 48 finite-cap-vs-unbounded controls verify strict nonattainment in concrete instances. The theorem for arbitrary directions and arbitrary radial choices follows from the analytic optimizer-pattern, unit-ball and saturation proof, not extrapolation from these banks.

The results are specific to the defined Lorentz-normalized directional margin. No claim about the best unnormalized angular threshold with arbitrary varying hyperbolic radii, intrinsic metric noise tolerance, or a different LP price follows without a separate comparison.
