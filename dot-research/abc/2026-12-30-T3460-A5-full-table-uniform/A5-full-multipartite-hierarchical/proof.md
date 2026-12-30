# A5: exact full-table uniform-in-part-count dimension via hierarchical algebraic perturbations

## New closure

For the complete r-partite full strict comparison table with m≥2 equal-size groups, all across-group pairs mutually serve and only self serves within a group. Let d_min(r,m) be the minimum dimension of any actual shared-site Euclidean representation of this full table. Arbitrary unequal source radii are allowed; equivalently we may normalize the symmetric inverted table to unit vectors, with service dot>1/2 and nonservice dot≤1/2.

The preceding A5-full-multipartite-shared-simplex packet proved that a fixed dimension allowing every finite r must satisfy d≥m+ceil(m/2), by a close-two-groups/Gram projection/near-nonpositive packing argument. It had an upper construction using dimension 2m−1. Here we close the gap for **every m≥2**:
    sup over finite r≥2 of d_min(r,m) = m+ceil(m/2).
Indeed every finite r has an explicit actual equal-radius realization at this dimension with all distinct offdiagonal signs strict. For sufficiently large r, d_min(r,m) equals this dimension (the previous explicit finite bound witnesses when lower dimensions must fail). This proves the exact uniform-in-r dimension with the full original comparison table, not only preservation of optimal integer/LP optimizer sets. The lower bound does not exclude some smaller dimension for small r, and the exact small-r threshold function remains open.

The key is a hierarchy of increasingly small physical perturbations around one regular m-frame. Unlike a common smooth parameter curve, the construction does not require every distinct parameter pair to have correct cross signs: each new group is taken sufficiently close to the base that it is mutually adjacent to every previously chosen group. This distinction permits the smallest possible normal dimension.

This is separate from the exact maximum full-table angular margin (which still requires dimension 1+r(m−1)) and the preceding tensor construction's polynomial-decay margin in dimension 2m−1. The new exact-dimension construction may have very small margins and does not claim an optimal margin/bit tradeoff.

## 1. Base frame and normal code

Let G=(I+J)/2 be the m×m Gram matrix having diagonal one and all offdiagonal entries 1/2. It is positive definite with eigenvalue (m+1)/2 on the all-one direction and 1/2 on its orthogonal complement. Choose actual unit columns A_i∈R^m forming a matrix A with A^T A=G, for instance its symmetric positive square root. Explicitly
    G^{1/2}=(1/√2)I + [sqrt((m+1)/2)−1/√2]J/m.
Thus A is real algebraic and invertible. The base row comparisons between distinct labels are exactly at the (nonservice) boundary.

Let p=ceil(m/2). In a p-dimensional space orthogonal to span A choose m distinct orthoplex directions n_i from {±e_1,...,±e_p}. Their mutual dots are either zero or −1 for unequal indices. Everything below lives in R^{m+p}; none of the directions is treated as a fictitious candidate.

## 2. A whole strict perturbed group arbitrarily near the base

Choose any rational u with 0<u≤1/16. Put
    v=u²/[8(m+1)],
    H diagonal −u, all offdiagonal v.
H has eigenvalue h_perp=−u−v on the all-one orthogonal complement and h_ones=−u+(m−1)v on the all-one direction. It commutes with G. Define
    D = (H G^{-1} H)_{ii}
      = (1/m)[(m−1)·2(u+v)² + 2(−u+(m−1)v)²/(m+1)],
    C = (H G^{-1} H)_{ij}, i≠j
      = (2/m)[(−u+(m−1)v)²/(m+1) − (u+v)²].
These exact rational numbers do not depend on i,j of the specified types. Because 0<(m−1)v<u, we have |−u+(m−1)v|≤u. Consequently
    C ≤ (2/m)[u²/(m+1)−u²] = −2u²/(m+1).
Also 0≤D≤2(u+v)²<3u², since v/u = u/[8(m+1)]≤1/384. Therefore t²:=2u−D>0 and t²≤2u, defining a real positive algebraic t.

Define the m actual B-labels in dimension m+p as columns
    B_i(u)=A G^{-1}(G+H)_i + t n_i.
This has cross Gram A^T B=G+H, because A and n_i are orthogonal and A^TA=G. Its own Gram is
    B^T B = (G+H) G^{-1}(G+H) + t² N^T N
           = G+2H+HG^{-1}H+t² N^T N.
The diagonal equals 1−2u+D+t²=1; each B_i is an actual unit vector. For every i≠j,
    B_i·B_j = 1/2+2v+C+t²(n_i·n_j)
            ≤ 1/2+u²/[4(m+1)]−2u²/(m+1)
            = 1/2−7u²/[4(m+1)] <1/2.
Thus the perturbed group is internally entirely nonserving, with strict positive nonedge margin; the normal contribution is nonpositive even for orthogonal directions. The small negative tangent cross term HG^{-1}H is essential: it resolves exactly the orthoplex's zero inner products.

Across the base group and perturbed group, for i≠j the dot is 1/2+v>1/2, while for i=j it equals 1−u≥15/16>1/2. Also
    ||B_i(u)−A_i||²=2−2A_i·B_i=2u.
Hence each such B group is genuinely completely cross-serving with the base and approaches it as u→0. It has no duplicate labels within the group due strict nonedges. All quantities are explicit rational or square roots of positive rational/algebraic quantities; the construction does not rely on differential genericity.

## 3. Arbitrarily many groups in precisely m+p dimensions

Start u_1=1/16. For g≥1 define explicitly
    v_g=u_g²/[8(m+1)],
    u_{g+1}=v_g²/16.
These are strictly positive decreasing rational numbers and satisfy 0<u_g≤1/16. For the desired finite r, take all r perturbed groups B(u_1),...,B(u_r), but omit the base A from the stock.

For h>g, we have u_h≤u_{g+1}. For every label j,
    ||B_j(u_h)−A_j||=sqrt(2u_h)≤v_g/sqrt(8)<v_g/2.
Because B_i(u_g) is unit, its dot with the old base position A_j changes by at most this norm when A_j is replaced by the newer B_j(u_h). Thus for i≠j,
    B_i(u_g)·B_j(u_h)>1/2+v_g−v_g/2=1/2+v_g/2.
For i=j, the corresponding initial dot is 1−u_g≥15/16 and the decrease is tiny (v_g/2<1/16), also giving strict service. This proves ALL intergroup comparisons, not only consecutive parameter choices. Every group's internal comparisons were already strictly below 1/2. Distinctness across groups follows as well: if B_i(u_g)=B_j(u_h), some other label of group g (m≥2) would be simultaneously a strict internal miss and a strict cross service, a contradiction.

The resulting finite unit stock therefore realizes the entire complete r-partite strict geometric relation in dimension m+p for every finite r. Positive normalized margins follow by finiteness and the explicit strict inequalities. If desired, rational-unit approximations of these actual algebraic points preserve the full finite sign table. No requirement of cross service between arbitrary distinct u-values was used: the explicit shrinking hierarchy is what guarantees all actual comparisons. The base is not a group in the final table, so no weak within-group boundary ties from G remain.

The denominator recurrence is u_{g+1}=u_g^4/[1024(m+1)^2], and its bit length grows O(4^g log m) in this explicit construction. This is only a concrete sufficient construction; no claim of optimal bit height or margin at the exact dimension is implied. A same-dimension construction with much larger uniform finite-r margin would be a distinct meaningful question.

## 4. Equality of lower and upper bounds

The preceding A5-full-multipartite-shared-simplex proof gave for any normalized full table in dimension d<m+ceil(m/2) the finite restriction
    r≤(1+20m^(5/2))^(d m),
from physical two-group closeness, orthogonal projection and a near-nonpositive Gram rank inequality. It also shows d≥m for any r≥2 from the old full bipartite lower bound (the explicit finite bound suffices even without that independent fact). Thus no smaller fixed dimension can realize arbitrarily many groups, and for r>(1+20m^(5/2))^[(m+ceil(m/2)−1)m] the lower bound rules out every d smaller than m+ceil(m/2).

The actual equal-radius upper construction §3 works for any r; arbitrary unequal radii cannot improve this uniform lower by normalization of the symmetric full table. Therefore the stated supremum equals m+ceil(m/2) exactly. This covers all m, not only the m=2,3 cases where the previous independent upper and lower already coincided. It also emphasizes the contrast with optimizer preservation, where even group count permitted dimension 3, odd group count exact code dimension 2+d_code(m). Neither of those weaker dimensions preserves the complete reference table in general.

## 5. Independent exact replay

Run:
    node A5-full-multipartite-hierarchical-replay.js

The checker uses actual algebraic vector formula B=A G^-1(G+H)+tN. It evaluates every true Gram entry using the two eigenvalues of H and G, the orthoplex dots, and explicit rational squares of t. Within-group dots and unit norms are rational because they contain t². Cross-group dots contain ±sqrt(t_g² t_h²) when orthoplex directions coincide/oppose; these comparisons are certified by exact positive rational surplus and squaring, without floating square roots. The base comparison margins and all old-new distance bounds are also checked. This is exact real geometry, not an abstract assigned Gram matrix; positive semidefiniteness and dimension follow directly from the displayed A and N vectors.

32 banks use m=2,3,4,5,6,9,12,17 and r=2,3,4,5. There are 812 genuine unit sites, 3,822 strict within-group nonedges and 12,080 strict cross-group services, including 1,080 negative radical comparisons and 1,160 positive radical comparisons. 8,456 auxiliary base-to-group comparisons and all hierarchy inequalities are exactly verified. The largest explicit u denominator in this finite bank has 2,583 bits; data records per-bank dimension and bit lengths. This tests the actual low-dimensional sign construction independently of the preceding lower proof.

The exact uniform full-table dimension was open after A5-full-multipartite-shared-simplex, and is closed here. The exact finite-part dimension for every (m,r), especially before the loose packing cutoff, and best margin/coordinate-height at the exact uniform dimension remain open. The older maximal-margin theorem and polynomial-decay tensor construction retain their own scopes and are not contradicted by this hierarchical construction.
