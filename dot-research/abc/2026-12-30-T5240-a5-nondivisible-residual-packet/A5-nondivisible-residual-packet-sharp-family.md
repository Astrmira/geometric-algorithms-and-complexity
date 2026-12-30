# A5: strict residual-packet improvement for nondivisible smaller parts at the critical margin

## 1. Result and relation to the preceding threshold theorem

Use the same actual equal-radius complete multipartite model as A5-general-critical-smaller-part-assimilation.md: r≥2 largest parts of size m≥3, one smaller part t with 2≤t<m, full-table critical γ*=1/(4m−2), H=m/(2m−1), L=1−H. The r largest parts rigidly have common axis √H e0 and centered regular (m−1)-simplices q_{j,i} with squared norm L in mutually orthogonal E_j, actual span dimension D0=1+r(m−1). Write f=floor(m/t), ℓ=m−tf, and suppose the nondivisible case 1≤ℓ<t. This packet deviation construction also works for any integer f≥1 with tf<m; the standard choice is f=floor(m/t).

The preceding general theorem gave zero-extra-dimension necessary r≥R and sufficient r≥(m/(tf))R, where
    A_t=L+H/t,    R=L/[(m−1)t(√A_t−√H)²].
The sufficient construction had zero new-part nonaxial centroid, with tf coordinates partitioned into t equally sized packets and ℓ coordinates zeroed. It was exact for t|m and asymptotically sharp when t=m−o(m). The new work improves the sufficient real threshold STRICTLY for EVERY nondivisible m,t by allowing a controlled nonzero centroid component in the old-deviation span and reusing the leftover coordinates.

There is an explicit one-dimensional concave quadratic predicate, using only rational operations and a single square-root field, deciding feasibility of a symmetric residual-packet family for each integer r. For t=m−1 this improved family's exact real threshold is
    R_residual(m,m−1)=m²(1+√(1+m^{−3}))²,
whose ceiling is exactly 4m²+1 for every m≥3. This is an exact UPPER threshold for the full problem, not a lower on arbitrary configurations; for example m=3,t=2 already has sharper exact 29 from the prior pair-specific proof. More broadly on 1800 nondivisible (m,t) pairs at 3≤m≤64, the improved integer sufficient threshold is below the previously derived regular-packet threshold in 1099 cases; necessary and sufficient integer bounds now match in 583 of them. Relative to the former generic packet bound there are 69 newly matched pairs, 67 with t≥3 (e.g. (m,t,r_star)=(10,3,3),(11,5,7),(12,5,6),(16,6,5),(26,12,7)). The two t=2 newly matched generic cases already had pair-specific results; no duplicate novelty claim is made. These are algebraic finite parameter classifications, not empirical success estimates.

## 2. The controlled asymmetric centroid family

For a fixed old block, the preceding polar-simplex representation says the old-new inequalities are satisfied whenever each new deviation is
    x_a = M y_a,      M=(m−1)σ/√L,
    y_a = Σ_i β_{a,i} v_i,
where the v_i are the old regular simplex's unit directions q_{j,i}/√L, each β-row is a genuine probability vector, and σ≥0 is at most the available axial slack
    s(z)=√H(z−√H)
for that new label's actual axial coordinate z. The row may achieve less than the maximum slack. Thus we may choose the packet shape first and then a common amplitude σ≤s(z).

Partition the first tf coordinates into t disjoint primary packets of exactly f labels. For a parameter b∈[0,ℓ/m], prescribe probability row β_a by:
    β_{a,i}=(1−b)/f  on the a-th primary packet,
    β_{a,i}=0       on all other primary packets,
    β_{a,i}=b/ℓ     on each of the ℓ leftover labels.
All rows are probability vectors, so the corresponding actual polar-deviation frame coordinates are (m β_{a,i}−1)σ, each at least −σ and summing to zero. The physical deviation is in E_j with these actual inner products against q_{j,i}. Use the same pattern in all r mutually orthogonal old blocks. All new sites will have a common axial coordinate z and the same squared norm; their deviations have equal pairwise products because of the symmetrical packet pattern, but their mean need not be zero.

For a regular simplex v_i of pair dot −1/(m−1), the normalized deviation Gram has
    X = ||y_a||² = [m((1−b)²/f + b²/ℓ)−1]/(m−1),
    Z = y_a·y_{a'} = [m b²/ℓ−1]/(m−1), a≠a',
    X−Z = m(1−b)²/[f(m−1)] >0.
All values are genuine products of the actual probability combinations. The total new unit norm and the desired within-part product L are exactly
    z² + r M² X = 1,
    z² + r M² Z = L.
Subtract to get r M² (X−Z)=H, and
    z² = L − H Z/(X−Z)
       = L + [H f/m] [1−m b²/ℓ]/(1−b)².
This is ≤A_t, as also required by averaging the new centroid. It equals A_t at b0=ℓ/m, where the old-deviation components of the new centroid cancel. It satisfies z>√H for b∈(0,b0]; at b=0 the strict inequality can fail if f=1 (these zero-slack cases are excluded when a positive amplitude is needed, and the optimum below lies in the positive interior).

At this z we require σ²=H L/[r (m−1)² (X−Z)] to achieve the actual unit and cross Gram. A configuration is possible iff σ≤s(z). That is
    r ≥ C/G(b)²,
    C=L f/[m(m−1)],
    G(b)=√{L(1−b)² + (H f/m)(1−m b²/ℓ)} − √H(1−b).
If the chosen r exceeds this bound simply use the smaller amplitude σ specified by the unit/cross equation; the packet shape is unchanged. All old-new products are then genuinely ≥H and new within-part products exactly L. The actual directions lie wholly in ⊕E_j together with e0, so no dimension is added. Positive γ* and the exact Gram ensure distinct geometric labels.

Within this symmetric shape family, allowing within-part products STRICTLY less than L cannot lower this feasibility threshold: for a given b write P=rM². Unit norm gives z²=1−PX; within-product≤L is equivalent to P(X−Z)≥H. Replacing P by its smallest permissible value H/(X−Z) raises z (hence available axial slack) and decreases required amplitude, preserving old-new inequalities for the same normalized packet shape. Thus feasibility of the family can always be tested at within-product equality. This is not a proof that this symmetric shape is optimal among all configurations.

## 3. Strict improvement and an exact finite algebraic test

Let δ=H−L>0, Q=Hf/m, E=Hf/ℓ. Write F(b)=L(1−b)²+Q−E b². On [0,b0] it is positive, and G(b)=√F(b)−√H(1−b). Since
    (L−E)(L+Q)−L² = LQ−E(L+Q)<0
(E>Q), its square-root summand has strictly negative second derivative. So G is strictly concave on this interval. Its left and right derivatives satisfy
    G'(0)=√H−L/√(L+Q)>0,
    G'(b0)=√H−√A_t<0.
The latter uses F(b0)=(1−b0)² A_t and its derivative. Hence the unique maximum lies IN the open interval, where G>G(b0)>0. (At b=0, G may be zero, but not negative: L+Q−H=(f−1)/(2m−1)≥0.) The exact previous centered packet construction corresponds to b=b0 and the old sufficient threshold. Thus optimizing b ALWAYS strictly decreases its real threshold in the nondivisible case. Integer ceilings may or may not improve. The strict concavity also means the optimum is unique in this symmetric packet family.

For a proposed integer r≥1, put g²=C/r (positive rational), g=√(C/r), M=2√H g. Here M is a scalar just for this algebraic test, not the deviation circumradius in §2. Since G(b)≥g is equivalent to √F(b)≥√H(1−b)+g with both sides nonnegative, squaring gives the exactly equivalent concave quadratic inequality
    P_r(b) = Q−δ−g²−M + (2δ+M)b − (δ+E)b² ≥0.
Consequently feasibility is decided by the single maximum at
    b_hat = min(b0, (2δ+M)/[2(δ+E)])
(uncapped peak is always positive). Compute and compare P_r(b_hat) in the real quadratic field Q(√(4Hg²)); rational coefficients only. If the radical is rational, ordinary rational evaluation suffices. If irrational, signs of a+bM are determined by comparing a² and b²M² along with the original signs; no floating approximations are needed. The sign of the P maximum is inclusive at equality. Because G(b)≥g gets easier as r increases, exact doubling and binary search give the least integer r≥2 in the model. The previous necessary threshold remains a lower on this and all other families.

When the proposed peak lies strictly within [0,b0], multiplication by δ+E simplifies the maximum test to
    (δ+E)P_r(b_hat) = (δ+E)Q−δ E + (H−δ−E)g²−E M.
This is useful for exact special cases and avoids numerically fragile radical subtraction.

## 4. Closed family threshold for t=m−1

Now f=ℓ=1, δ=1/(2m−1), H=mδ, Q=H/m=δ, E=H, C=δ/m. The uncapped quadratic-max value sign reduces to the sign of
    −δ g² −2H√H g + δ².
It is strictly decreasing for g≥0. Its unique positive root is
    g_* = δ/[m√H (√(1+m^{−3})+1)].
At this root b_hat=(δ+√H g_*)/(δ+H) is strictly within (0,1/m), because √H g_*<δ/m. For smaller g it stays in that interval, giving nonnegative peak; for larger g even the uncapped maximum is negative. Thus this is the exact best g within the symmetric residual family. Substitution yields
    r_residual = C/g_*² = m²(√(1+m^{−3})+1)².
It obeys 4m²<r_residual<4m²+1 for all m≥3, since √(1+x)<1+x/2 gives excess less than 2/m+1/(4m⁴)<1. Therefore the exact integer feasibility threshold for this family is 4m²+1. (The old zero-centroid packet upper is two larger for these tested integers; no exact lower 4m²+1 for arbitrary families is asserted.) The global necessary threshold remains the preceding R. In particular the main asymptotic r_star~4m² is preserved and sharpened on the upper side.

## 5. Finite algebraic realizations and exact controls

The replay evaluates necessary and old sufficient thresholds in rational arithmetic, then computes the new peak b and its sign using exact real Qsqrt operations. A direct finite parameter bank compares all 1953 pairs with 3≤m≤64,2≤t<m. Divisibility cases route to the previous exact bound, not this residual construction. For the 1800 nondivisible cases it verifies lower≤new≤old, 1099 INTEGER upper improvements, 583 equal integer lower/upper closures, and 69 newly closed relative to previous packet threshold (67 with t≥3). This finite set of exact comparisons plus the unconditional necessity/sufficiency proofs is enough to certify these specific integer thresholds. Additional exact near-largest cases reach m=1024 and match 4m²+1. A finite search allowing smaller primary f=1,…,floor(m/t)−1 at m≤24 (197 alternatives with the same shared residual family) found no further integer improvement over the maximal primary choice; it is not a proof that maximal f always optimizes all other families.

Independent physical formula banks at 23 selected (m,t) use the actual Qsqrt peak b, the actual probability rows, and rational/radical exact amplitude:
    σ² = H L/[r(m−1)²(X−Z)].
This belongs to the same quadratic field since b does. It is nonnegative and can be checked ≤s(z)² by clearing the positive radical:
    F = H z²−H²−σ² ≥0,
    F²≥4H²σ².
The actual vector coordinates are not a symbolic proxy: the axial coordinate is √(z²)>0, and each block deviation is the genuine inverse-frame realization with coordinate list (mβ−1)σ. The frame scale is √[(m−1)/(m L)] on the ordinary m-dimensional sum-zero coordinate hyperplane. Thus all coordinates are real algebraic numbers obtained by positive square roots of the computed field quantities. The replay independently multiplies these real frame Gram expressions to confirm each new label unit norm, exact within-part product L, each true old-new product ≥H, and every old-block coordinate list is sum-zero. Negative deviation-coordinate entries are tested by exact squared clearance against the positive axial product. No approximate Gram eigenvalue or floating geometry is used. Old largest-part orthogonality and rank remain the rigid canonical formula. Counts for very large r are formula label multiplicities (not physically enumerated station arrays), with actual tested distinct block patterns as specified.

Native totals 5380040 assertions, 1953 exact threshold cases, 1800 nondivisible cases, 1099 integer improvements, 583 lower=upper (69 new including 67 t≥3), 73 near-largest exact-family checks, 23 actual algebraic formula stocks with 1206210 old-label multiplicity, 5918 independently verified new-group Gram products, 216 packet row checks, 6761 actual old-new block radical comparisons, 83042 exact Qsqrt sign evaluations, 197 alternative-primary finite tests. This package extends the general theorem without claiming all nondisivible thresholds are closed or that the residual shape is globally optimal. The remaining gap is particularly material for t very near m; the earlier asymptotic leading factor remains sharp.