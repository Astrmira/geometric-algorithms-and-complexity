# A4/A5: exact uniform complete-multipartite dimension in true hyperbolic space with arbitrary source radii

## Result

For r groups each containing m≥2 labels, require the full ordinary strict single-source progress relation: two distinct labels in different groups must serve each other, while two distinct labels in the same group must mutually not serve. Candidate and target labels are shared. We proved in the earlier Euclidean A5-full-multipartite-hierarchical packet the exact dimension allowing every finite number r of groups, equal to m+ceil(m/2) even for arbitrary Euclidean radii. This packet proves the corresponding true hyperbolic result:
    sup_{finite r≥2} d_min^H(r,m) = m+ceil(m/2),
where d_min^H is minimized over all actual hyperbolic stocks of arbitrary, possibly wildly varying source radii in H^d. The upper realization may have any one fixed positive source radius (all sites on that geodesic sphere). For each fixed equal-radius directional cap threshold a∈(0,1), the analogous exact uniform direction dimension is also m+ceil(m/2) for real unit vectors with service dot>a. In particular for hyperbolic equal-radius thresholds a∈(1/2,1) neither that radius choice nor allowing arbitrary radii can improve the uniform dimension.

The main new difficulty in the hyperbolic lower bound is handling sources near the ideal sphere and near the Euclidean small-distance regime WITHOUT any assumption of compact radial range. The proof uses a global minimum threshold, exact inverted distance comparability and a two-regime compactness argument. It does not assert exact dimension at every finite small r, an explicit finite-group cutoff for the arbitrary-radius hyperbolic case, an LP integrality gap, or a common-margin optimum.

## 1. True inverted hyperbolic geometry and radius-free normalization

In the hyperboloid model with source o=(1,0,...,0), identify each site with inverted vector v∈R^d, ||v||>1, using the exact inverse
    x_0=(||v||²+1)/(||v||²−1),
    x_space=2v/(||v||²−1).
As in A4-hyperbolic-exact-K3-equivalence, the strict comparison “candidate v_i is closer to target v_j than source o is” is equivalent to
    2v_i·v_j > ||v_j||²+1.
It follows from the Lorentz formula for cosh distances; positive denominators preserve signs. Set k_i=||v_i||²−1>0. Rearrangement shows the same directed service iff
    ||v_i−v_j||² < k_i.
Hence mutual service is exactly the strict comparison to min(k_i,k_j) and mutual miss exactly distance²≥max(k_i,k_j). All arguments below use these actual physical comparisons.

Choose one label x=v_* with globally smallest k_*=h²>0, and let its group be A. Any label outside A mutually serves x, so has distance <h from x. For any such label y, there is a second label z in its own group (m≥2), also distance <h from x, yet their within-group miss implies k_y≤||y−z||²<4h². For any label y in the group of x, choose a label z outside A. Their mutual service gives ||y−z||<sqrt(k_z)<2h and ||z−x||<h. Thus ||y−x||<3h; for y≠x the within-group miss then gives k_y≤||y−x||²<9h². For x itself these bounds are immediate.

Rotate the Euclidean inverted vectors so x points along a fixed unit vector e_0, and introduce
    y_i=(v_i−x)/h,  η_i=k_i/h²,  X=x/h,  ξ=1/h².
Then for every label:
    ||y_i||≤3,     1≤η_i≤9,
and X=√(1+1/h²)e_0. Write V_i=X+y_i=v_i/h. The exact identity
    ||V_i||²=ξ+η_i
is useful, or equivalently
    2 X·y_i=η_i−1−||y_i||² .
All directed dot comparisons in the V coordinates have the form 2V_i·V_j>||V_j||²+ξ, and mutual distance comparisons in the y coordinates are distances²<min(η_i,η_j) for edges, ≥max for nonedges. The set of (y_i,η_i) is uniformly compact for all groups, with no assumption on h. Both rescaled coordinate and radius feature are retained: small coordinate perturbation alone need not control η_i when h→0.

## 2. Two nearly coincident groups and exact difference inequalities

Suppose a fixed dimension d has full tables of this type for arbitrarily large r. Order the m labels of every group arbitrarily. The group vectors comprising all m copies of (y_i,η_i) lie in a fixed finite-dimensional compact set. By packing or pigeonhole and r→∞, pick two distinct ordered groups in each of a sequence whose corresponding coordinates and η-features have maximum difference tending to zero. Pass to subsequences throughout. Write their y-coordinate labels A_i,B_i and their η features η_{A,i},η_{B,i}. Define A'_i=X+A_i, B'_i=X+B_i and d_i=A_i−B_i=A'_i−B'_i. None of the d_i can be zero, since identical actual sites could not have different strict service to another label in the same group (and m≥2). Put e_i=d_i/||d_i||, and let ε=max_i||d_i||→0.

For i≠j, comparing the within nonedge A_i,A_j with the cross edge B_i,A_j using the same target A'_j gives
    A'_j·d_i<0.
Comparing the within nonedge B_i,B_j with the cross edge A_i,B_j gives
    B'_j·d_i>0.
Subtract: d_j·d_i<0, and both |A'_j·e_i| and |B'_j·e_i| are bounded by ||d_j||≤ε (the difference of the two signed dot products is controlled by Cauchy–Schwarz). Thus differences from the two close groups form actual pairwise strictly obtuse directions.

The diagonal inner product needs an extra argument because the actual source radii within a group need not coincide. Let Δ_i=||A'_i||²−||B'_i||². Use instead candidate A'_j with targets A'_i (miss) and B'_i (serve); then
    2 A'_j·d_i < Δ_i.
Candidate B'_j with targets A'_i (serve) and B'_i (miss) gives
    Δ_i < 2 B'_j·d_i.
The common offset ξ cancels exactly. The bounds just obtained give |Δ_i|/(2||d_i||)≤ε, so
    |A'_i·e_i| = |Δ_i+||d_i||²|/(2||d_i||) ≤ 3ε/2 .
Thus all normalized differences e_i have dot tending to zero with ALL the first group's A'_j, including the diagonal. This squeeze is the mechanism that prevents a freely varying source radius from buying away one normal dimension.

## 3. The two compactness regimes, including ideal boundary

Pass to a subsequence so the ordered y coordinates of A and B converge to the same y_i, and their η-features to the same λ_i∈[1,9]. The within-group mutual misses give ||y_i−y_j||²≥max(λ_i,λ_j) in the limit. The cross edges A_i,B_j for i≠j give ||y_i−y_j||²≤min(λ_i,λ_j). Hence all λ_i equal a number λ∈[1,9], and the limiting y group is a nondegenerate Euclidean regular simplex with every pair distance²=λ. Its affine differences span dimension m−1; the centered Gram is λ(I−J/m)/2.

Also choose a subsequence so h tends to a value in the extended interval [0,∞], and all e_i converge to unit vectors. Their mutual dots are ≤0 by the preceding strict finite comparisons; no strict negativity in the limit is presumed.

**Regime h bounded away from zero (limit h_0∈(0,∞], including the small hyperbolic distance regime h→∞).** Then X converges to a finite X_* and ξ to ξ_*≥0. Let P_i=X_*+y_i. The norm identity gives ||P_i||²=λ+ξ_*. Their offdiagonal dots equal λ/2+ξ_* by the common distances. Thus their Gram matrix is
    (λ/2) I + (λ/2+ξ_*) J,
which is positive definite and has rank m. The limiting e_i are orthogonal to every P_j by §2. Hence the orthogonal complement has dimension d−m and contains m unit vectors with pairwise nonpositive dots.

**Regime h→0 (ideal-boundary source distances).** Now X grows without bound in the fixed direction e_0. The identity 2X·A_i=η_{A,i}−1−||A_i||² bounds its right side, so the limiting y_i all lie in e_0^⊥. Their m−1-dimensional affine difference subspace is also in e_0^⊥. The finite bound on A'_j·e_i from §2, together with bounded A_j, gives bounded X·e_i. Dividing by ||X||→∞ proves each limiting e_i perpendicular to e_0. Subtraction of the finite bounds for A'_j and A'_l also shows that each limiting e_i is perpendicular to every simplex difference y_j−y_l. These differences and e_0 together span dimension exactly m. Thus again the limiting e_i form an m-point nonpositive code in dimension d−m. This is not merely a lower-dimensional Euclidean tangent comparison: the additional radial perpendicular direction is retained, even while all original inverted vectors tend to a common ideal point.

For completeness, any m unit vectors with pairwise nonpositive dots in dimension p have m≤2p. If H is their Gram matrix, its offdiagonal x∈[−1,0] obey x²≤−x and the total sum of entries is nonnegative. Therefore tr H²≤2m and tr H=m, giving rank H≥m/2 by eigenvalue Cauchy–Schwarz. In both regimes p=d−m; hence d−m≥ceil(m/2). This contradicts every smaller fixed d for arbitrarily many r, proving the uniform lower bound for arbitrary hyperbolic radii. The proof was by compactness and deliberately does not claim the earlier Euclidean explicit finite r cutoff in this new model.

## 4. Generalized hierarchical construction at any fixed cap threshold

Fix any a∈(0,1). The base unit comparison frame A_i∈R^m has Gram G=(1−a)I+aJ, positive definite. In the perpendicular p=ceil(m/2) space take m distinct orthoplex vectors n_i, with offdiagonal dots ≤0. Denote
    Λ=a/[(1−a)(1+(m−1)a)]>0 .
For any suitably small u>0 put
    v=Λ u²/8,  H diagonal −u and offdiagonal v,
and require u≤min{1/16,(1−a)/16, 1/[16(m−1)Λ]}. Thus 0<(m−1)v<u and v<u. The eigenvalues of H on the orthogonal-to-ones and ones spaces are −u−v and −u+(m−1)v. Accordingly the diagonal D=(HG^{-1}H)_{ii} is positive and at most (u+v)²/(1−a)<4u²/(1−a)≤u/4, and the offdiagonal C obeys
    C=(1/m)[(−u+(m−1)v)²/(1+(m−1)a) − (u+v)²/(1−a)]
       ≤ −Λ u².
Set t=√(2u−D)>0 and B_i(u)=A G^−1(G+H)_i+t n_i. The exact Gram identity from the earlier Euclidean hierarchy gives ||B_i||=1 and offdiagonal within-group dot
    a+2v+C+t² n_i·n_j ≤ a−(3/4)Λu²<a .
Across the base and B, distinct-label dots are a+v>a and same-label-index dots 1−u>a. Also ||B_i(u)−A_i||=sqrt(2u). Recursively choose u_{g+1}=v_g²/16. This is decreasing and every later u_h satisfies sqrt(2u_h)<v_g/2. All B(u_g) cross all B(u_h) for g<h by the same norm comparison against A: distinct-label dots exceed a+v_g/2; same-index ones are >a since 1−u_g−a≥15(1−a)/16 and the movement is less than v_g/2≤u_g/2. Discard A itself. Thus for every finite r, m actual sites per group at dimension m+p have the full table relative to threshold a, strictly off boundaries. Real normalized sites are algebraic for rational input; real a arbitrary works by the same formulas.

For a fixed threshold a∈(0,1), the matching uniform direction dimension lower is also immediate from the earlier Euclidean argument: on the compact unit sphere, arbitrarily many ordered m-groups yield two coordinatewise close groups. Their limiting Gram is (1−a)I+aJ of rank m, since internal misses and cross edges squeeze each offdiagonal to a. The exact dot-difference inequalities for equal unit norms give pairwise obtuse differences almost perpendicular to the rank-m base span (diagonal controlled by unit norms). The preceding nonpositive-code argument forces the same d≥m+ceil(m/2). Thus the uniform dimension formula holds for every such fixed angular threshold, not just the value 1/2.

## 5. Real fixed hyperbolic shell upper and arbitrary-radii closure

On any prescribed hyperbolic source-distance sphere of positive radius, all inverted vectors have the same radius R>1, and their directional service threshold is a=(1+1/R²)/2∈(1/2,1). For example if the intrinsic source distance is T, R=coth(T/2), and a=cosh(T)/(cosh(T)+1). Apply §4 in dimension m+ceil(m/2) and assign inverted sites v_i=R B_i. The inverse hyperboloid coordinates from §1 give distinct true sites on this very sphere. Actual service is exactly the required strict dot>a. Thus the arbitrary-radii hyperbolic minimal dimension for every finite r is at most this dimension. Combined with §3, the exact uniform dimension is m+ceil(m/2), just as in Euclidean full-table signs. Neither a fixed shell restriction nor freedom of source radii can improve that uniform dimension in hyperbolic space.

This is not a claim that the entire arbitrary-radii hyperbolic coverage problem is equivalent to Euclidean, nor that every small-r dimension agrees, nor that metric comparison margins are preserved with the same size. Only the specified complete multipartite full-table uniform dimension is closed.

## 6. Independent exact physical controls

Run:
    node A5-hyperbolic-multipartite-uniform-replay.js

The checker makes actual equal-shell direction stocks by the generalized algebraic perturbation of §4, with rational angular thresholds a across a wide range from 0.50000001 to 0.99999999. It then perturbs each inverted source radius separately by a distinct positive rational multiplicative factor λ_i very close to one, keeping the actual source radii unequal. Actual inverted vectors are v_i=R λ_i B_i with R²=1/(2a−1). The checker directly evaluates each directed inequality 2v_i·v_j>||v_j||²+1 by exact sign comparison of rational-plus-radical expressions (positive/negative radical comparisons are resolved by sign-aware squaring). It verifies all radius comparability and distance-to-minimum-radius bounds, independently checks both sides of the target norm squeeze and all difference obtuseness for actual unequal stocks. The hierarchy and strict signs identify every full table, not just the degrees or fractional price.

48 physical banks m=2,3,5,8; r=2,3; six actual thresholds with both near-boundary regimes included. 540 actual unit-direction sites with distinct inverted radii, 7,956 ordered true hyperbolic Lorentz-equivalent comparisons (5,436 successes including self, 2,520 strict misses), of which 1,632 involve a nonzero exact radical. All 540 scale and 540 distance inequalities and 2,016 exact target squeezes and 2,016 strict difference obtuseness checks pass. The exact inverse hyperboloid map in §1 specifies the physical coordinates from the code's actual algebraic vectors. The lower bound's universal ideal-boundary compactness remains an analytic proof, not extrapolation from these finite controls.

Prior dependencies: A5-full-multipartite-hierarchical (Euclidean exact uniform dimension and explicit group hierarchy), A5-full-multipartite-shared-simplex (earlier Euclidean lower mechanism), A4-hyperbolic-exact-K3-equivalence (actual Lorentz comparison). The novelty here is the noncompact radial normalization, target-radius squeeze and ideal-boundary/tangent lower proof with no radial restriction, plus the fixed arbitrary-threshold upper.
