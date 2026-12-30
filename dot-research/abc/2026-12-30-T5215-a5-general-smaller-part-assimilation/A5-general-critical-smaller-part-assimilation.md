# A5: general smaller-part assimilation at critical multipartite angular margin, sharp divisors and near-largest asymptotics

## 1. Model and new result

Consider an actual single equal-radius stock of distinct unit vectors, simultaneously candidates and targets, at source zero in Euclidean dimension d. The physical complete multipartite association table with angular margin γ has distinct-label products ≤1/2−γ within each part and ≥1/2+γ across parts. These are the genuine strict cover/miss comparisons at true threshold 1/2; γ>0 ensures no ambiguous comparisons. Self coverage is automatic.

Take r≥2 largest parts all of size m≥3 and one additional smaller part of size integer 2≤t<m. The largest possible angular margin is
    γ*=1/(4m−2), H=1/2+γ*=m/(2m−1), L=1−H=(m−1)/(2m−1).
At this margin the largest parts necessarily span exact dimension D0=1+r(m−1). The question here is whether the smaller part can fit IN THIS SAME span, i.e. zero additional dimensions. Without such a restriction D0+t−1 always suffices. This is not a claim of the exact minimum dimension between D0 and D0+t−1.

Write
    A_t=L+H/t, B_t=1−A_t=H(t−1)/t,
    m0=t floor(m/t),
    R(m,t)= L/[(m−1)t(√A_t−√H)²]
          = t(2m−1)(√A_t+√H)²/(m−t)².
We prove:
    zero-extra fit necessary:    r≥R(m,t);
    zero-extra fit sufficient:   r≥(m/m0) R(m,t).
The feasibility property is monotone in the number r≥2 of largest-parts (append an unused orthogonal maximal simplex). Thus if r_star is the least such r,
    max(2,ceil R) ≤ r_star ≤ max(2,ceil[(m/m0)R]),  with m/m0<2.
At EXACT real threshold r=R, feasibility requires t divide m; if not divisible and R happens to be an integer in scope, the lower inequality is strict at that integer. When t divides m, both bounds coincide, giving exact r_star. A clean divisor taxonomy is derived below. In particular when t=m−k and k=o(m) on an integer growing sequence with m→∞,
    r_star = (1+o(1)) 4 (m/k)².
For t=m−1 this is about 4m² largest parts before assimilation is possible without a new dimension. This is a genuine all-size extension of the earlier critical-multipartite pair-assimilation exact theorem (t=2). It is sharp asymptotically in the near-largest regime, and exact on every divisor t|m. For nondisivible t with intermediate ratio, the remaining gap is explicit and no greater than factor two before integer ceilings; we do not claim exact r everywhere.

## 2. Rigidity of the largest parts (earlier framework)

For a largest-part centroid c_j, within-part comparison bounds imply
    ||c_j||² ≤ [1+(m−1)(1/2−γ)]/m.
For two different largest parts c_j·c_k≥1/2+γ; Cauchy implies γ≤1/(4m−2). At equality, every largest-part centroid is the SAME vector c=√H e0, and all within-part and across-largest-part bounds are saturated term by term. Thus their actual old stations have the form
    c+q_{j,i}, j=1,…,r; i=1,…,m.
For each j, q_{j,i} form a centered regular (m−1)-simplex with squared norm L, pairwise distinct inner product −L/(m−1), and subspace E_j. The E_j are mutually orthogonal and orthogonal to e0. Their frame identity is
    Σ_i q_{j,i} q_{j,i}^T = [m L/(m−1)] I_{E_j}.
Every realization has an actual largest-part span of dimension D0, which can be constructed in the described direct sum.

Without dimension restriction an additional t-part is realized as √A_t e0 plus a regular centered (t−1)-simplex of squared norm B_t in a new orthogonal dimension t−1. Within new products are A_t−B_t/(t−1)=L, and old-new products are √(H A_t)>H since t<m. All new stations are distinct, not equal to any old one. Hence critical γ* remains globally attainable and is the maximal margin for the specified stock. The task below is exactly avoiding those extra directions.

## 3. Necessary threshold from a carefully chosen pair, using the entire t-part centroid

Assume zero-extra assimilation in dimension D0. Write the t additional unit vectors as
    u_a = z_a e0 + Σ_j x_{j,a}, x_{j,a}∈E_j.
Averaging their required products with each old largest part gives z_a≥√H. If equality held, every q_{j,i}·x_{j,a} would be nonnegative, and its zero-sum property forces all to zero, so all x vanish (they span E_j). This contradicts unit norm because H<1. Thus every z_a>√H and s_a=z_a√H−H>0.

The old-new conditions say every q_{j,i}·x_{j,a}≥−s_a. For each j,a, the legitimate feasible set in E_j is the scaled polar simplex (earlier frame identity):
    x_{j,a} ∈ conv{((m−1)s_a/L) q_{j,i}: i=1,…,m}.
Indeed barycentric coefficients β_i=(q_{j,i}·x+s_a)/(m s_a)≥0 sum to one and reconstruct the point using the frame formula; conversely the displayed vertices satisfy the inequalities. The scaled circumradius is M_a=(m−1)s_a/√L. Therefore for any two new labels a,b, in every old block
    x_{j,a}·x_{j,b}≥−M_a M_b/(m−1),
which follows by bilinearity between simplex-vertex convex combinations. Summing and using u_a·u_b≤L gives
    r ≥ [L/((m−1)H)] · (z_a z_b−L)/[(z_a−√H)(z_b−√H)].

The new t-part centroid, whose norm square is ≤A_t from its within-part bounds, has axial mean z_bar≤√A_t. Averaging the axial midpoint over all unordered pairs yields exactly z_bar, so choose a pair with mean z≤z_bar. (For t=2 this is the sole pair; no assumption that the axes are equal.) Put Δ=(z_a−z_b)/2. Its ratio above is
    (z²−Δ²−L)/[(z−√H)²−Δ²].
The denominator is positive since both axes exceed √H. For fixed z the ratio is minimized at Δ=0, because the numerator minus denominator is 2 z√H−1>0 (z>√H and H>1/2). The resulting (z²−L)/(z−√H)² strictly decreases for z>√H (derivative has sign L−z√H<0). As z≤√A_t we obtain
    r≥[L/((m−1)H)](A_t−L)/(√A_t−√H)²
      = L/[(m−1)t(√A_t−√H)²] = R(m,t),
using A_t−L=H/t. Rationalizing the denominator with A_t−H=(m−t)/(t(2m−1)) gives the second expression in §1. Crucially the smaller group's cardinality enters through its *full centroid* even though the final inequality uses a pair. Applying only an arbitrary pair would lose the near-largest scale.

### 3A. Structure at equality

Suppose r=R(m,t) is an achievable integer in the model. All preceding pair inequality steps are then tight for the chosen pair. In fact every unordered pair must have axial mean≥√A_t (any smaller gives a strictly larger necessary r). Their average is ≤√A_t, so every pair mean equals √A_t. For t≥3 this implies all z_a=√A_t; for t=2 equality in the Δ inequality gives the same. The full t-part centroid now has axial coordinate √A_t and squared norm≤A_t, thus all nonaxial centroid components vanish. Within-part products saturate L termwise.

For each pair of new labels, each old block's normalized polar-simplex cross product must attain its exact minimum: otherwise one strict inequality raises the lower requirement above R. In terms of its nonnegative barycentric weights this means their two supports are disjoint, because normalized distinct simplex vertices have common minimum dot −1/(m−1), strictly less than the same-vertex dot 1. The t barycentric rows of this old block are therefore pairwise support-disjoint. Their column sums are ALL t/m: sum the t reconstructed block deviations (zero centroid), use that the only affine dependence of centered simplex vertices with total coefficient t giving the zero vector is uniform. Each old-coordinate column is thus supported in exactly one row, with value t/m. Every row sums to one, so its support count must be m/t, an integer. This proves t|m as a necessary equality condition. No claim is made that the real quantity R is often an exact integer.

## 4. Balanced-packet sufficient construction inside the rigid largest span

Let s=√(H A_t)−H>0 and f=floor(m/t), m0=t f. In EVERY old block E_j, partition the first m0 of its old simplex coordinate labels into t packets of exactly f labels. For each new label a=1,…,t prescribe the inner-product coordinate list b_{a,i}=q_{j,i}·k_{j,a} as:
- (t−1)s on its own packet;
- −s on other selected packets;
- 0 on the remaining m−m0 old coordinates.
Every row sums to zero, so by the frame identity it determines a REAL deviation vector in E_j; every column sums to zero across the t new rows. Distinct new rows have exact dot (as coordinate lists) −m0 s²; every row norm squared is m0(t−1)s². The inverse-frame formula multiplies these inner products by (m−1)/(m L). Thus in each block the t new deviations form a centered regular t-simplex in its own (t−1)-dimensional subspace, and adding r mutually orthogonal copies multiplies these squared norms by r. The negative lower bound on every b entry is precisely −s.

If
    r [(m−1)/(m L)] m0(t−1)s² ≥ B_t,
then scale every b list by one common nonnegative factor≤1 to achieve total deviation norm square B_t. This condition is exactly r≥(m/m0)R(m,t), since s²=H(√A_t−√H)². Their combined centered deviations have pair dot −B_t/(t−1) and all fit in ⊕ E_j. The true new unit sites are √A_t e0 plus those deviations. Their within dot is A_t−B_t/(t−1)=L; every old-new dot is at least √(H A_t)−s=H. Thus a genuine full complete multipartite table in D0 is achieved. No hidden coordinates or independently moved row/column labels are used.

The zero-extra fit property is monotone in r: if fit is possible for r old groups then append each further largest regular simplex in a fresh orthogonal old E_j, without changing existing vectors. Every new part site's axial coordinate≥√H, so all newly added cross-largest comparisons remain≥H. This proves the threshold bounds. Since m0>m/2, the unrounded thresholds differ by less than factor two. The construction recovers the earlier symmetric balanced t=2 upper thresholds (and exact even-m pair branches); it does not contradict the finer previous nondivisible-pair special constructions.

## 5. Exact divisor taxonomy and asymptotic nearly-largest threshold

If t|m then m0=m, so the two inequalities are identical and the necessary equality structure is realized. For integer r≥2 this gives exact max(2,ceil R).
Writing k=m/t≥2, simplification gives
    R= [k/(k−1)²] (√(1+(k−1)/m)+1)².
For the divisor ratios this yields a particularly simple complete classification:
    k=2: r_star=9 for every m=2t, t≥2;
    k=3: r_star=4;
    k=4: r_star=3 only for m=8,t=2, otherwise r_star=2;
    k≥5: r_star=2.
For fixed k the expression decreases strictly with m. For k=2 it is >8 and <9 at m≥4. For k=3 it is >3 and <4 at m≥6. For k=4 the expression is >2 and <3 at m=8 and <2 at m=12; t≥3 covers the latter or larger. These comparisons follow by squaring the indicated positive radical bounds (and are independently exact-checked below). For k≥5, since t≥2 we have m≥2k, hence (√(1+(k−1)/m)+1)²<5 and k/(k−1)²≤5/16, giving R<2.

For t=m−k with k=o(m), t/m→1, H→1/2 and A_t→1/2. Consequently R / [4m²/k²]→1. Since t>m/2 eventually, m0=t and m/m0→1. The threshold diverges (m/k→∞), so integer rounding does not change the asymptotic. This proves r_star~4(m/k)² and specifically t=m−1 has threshold ~4m², a sharp quadratic requirement despite the smaller part having only one fewer label than the largest. The controls include m up to 1024 in this threshold regime; they are not a substitute for the analytic limit. Intermediate nondisivible sizes still have an explicit possible factor gap; a prior exact equality obstruction alone does not close that gap.

## 6. Mixed smaller parts: a constructive shared-coordinate resource upper

Allow any finite list of additional sizes t_a∈[2,m−1]. For each such part define A_a, B_a, s_a and R_a as above. Assign in each old m-simplex block disjoint subsets of coordinate labels to the various new parts, and within each part's assigned subset divide its labels into packets of t_a coordinates (one old coordinate for every new label).
For each packet insert the same pattern of (t_a−1)σ_a for its own new label, −σ_a for the others in that group, zero for unassigned coordinates. (Equivalently union the packet coordinates of each new label to get the earlier balanced partition.) Patterns for different new groups have disjoint coordinate supports within a block, so their inverse-frame deviations are ORTHOGONAL. If M_a coordinate slots in total are assigned to part a, where each block assignment is a t_a-multiple, squared deviation norm availability is
    [(m−1)/(mL)] M_a (t_a−1) σ_a².
Choose σ_a to attain B_a. It obeys σ_a≤s_a exactly when M_a≥m R_a by the same algebra as in §4. All groups then have correct unit norm and within-part L, and their across-new-group dot is √(A_a A_b)>H, since their deviations are orthogonal. Thus this is a sufficient shared-resource construction for the entire mixed complete multipartite table.

Specifically form ceil(m R_a/t_a) items of size t_a for each new part a, and bin-pack these finite integer packets into r bins (old blocks) each of capacity m. Any successful packing realizes the whole requested stock at the exact maximal margin with ZERO new dimensions. A simple sufficient upper on the number of bins is ceil(2D/m)+1 if D is total packet sizes: next-fit packing has the sum of loads of every successive pair of closed/open bins >m when the second was opened, hence grouping disjoint consecutive bin pairs gives floor(B_bins/2) m<D. Better bin packing can directly improve this sufficient construction. Dedicated blocks are a simpler special case using at most the sum of per-part sufficient thresholds rounded up to at least one used block (unused old groups can be appended freely).

This integer slot demand is an UPPER construction recipe, not a necessary total budget: different smaller-part deviations may share old coordinates while satisfying cross inequalities, as the earlier exponentially many pair parts theorem shows. The exact total mixed capacity is not resolved. A concrete advantage over disjoint entire old blocks occurs in the exact bank m=100 with additional part sizes [2,2,2,3,3,4,5,6,7,8,9]. The individual dedicated allocation would use 11 old blocks; the explicit shared construction uses 270 coordinate slots in only THREE old maximal blocks, with all genuine old-new and new-new comparisons at the critical margin. Other tested sizes m=12,24,64 also save blocks.

## 7. Independent exact controls and limitations

Native replay computes R and the sufficient threshold by exact integer arithmetic without floating radicals. Given rational K=L/((m−1)t), inequality r≥R is exactly
    A_t+H−K/r ≥0  AND  (A_t+H−K/r)²≥4 A_t H.
Replace K by (m/m0)K for sufficient threshold. Binary search on integer r verifies minimality and rounding. All 1953 (m,t) with 3≤m≤64,2≤t<m are tested; 153 divisor pairs meet exact equality of bounds and the sharp divisor taxonomy. 35 near-largest controls go up to m=1024. A separate rational radical check for all m≤200 found only one exact integer R in that tested range (m=25,t=4,R=1), outside r≥2, with t not dividing m; the theorem about threshold equality is analytic, not based on presence/absence in this finite bank.

For genuine physical witnesses the replay constructs the exact old block simplex vectors on centered-coordinate spaces q_{j,i}=√[mL/(m−1)](e_i−1/m·1), and new coordinate lists b_{a,i} equal to the chosen rational-pattern amplitude times (t−1),−1,0. The exact squared amplitude is rational:
    x² = H m L/[r t(m−1)m0].
It is chosen so the full new group has norm square one and within-pair product L. The condition x≤s is directly verified with exact radical clearance, so the smallest old-new inner product ≥H. Every row/column sum, per-block exact packet Gram and explicit concatenated full Gram for small enough stocks are checked independently. The large stocks use repeated block identities rather than enumerating their enormous cross tables: numbers of old labels and implied repeated comparisons are LOGICAL formula multiplicities, not actual number of asserted pair tests. In particular the m=64,t=63 bank represents r=16387 old groups analytically, not by materializing over one million full vectors.

Totals: 2786398 assertion calls, 31 dedicated/individual physical formula banks representing 1182127 old-label and 216 new-label multiplicities, 216 packet rows/5676 packet Gram comparisons, 73493 ACTUALLY individually checked full physical Gram pairs in the smaller banks; 70150013 repeated old-new comparisons covered by the block identity, not individually evaluated. Four mixed dedicated construction banks (13 smaller parts, 271 cross comparison multiplicities) and four actual shared-slot banks (27 smaller parts, 764 used old slots, 629 packet row checks, 8221 explicit shared-block Gram checks). Data files preserve actual rational packet tables and all exact threshold calculations; larger repetitions regenerate from formula. These results are independent of the prior t=2 assimilation and constitute a new general t critical-margin transition, while full finite optimal mixed capacities and intermediate extra-dimension requirements remain open.
