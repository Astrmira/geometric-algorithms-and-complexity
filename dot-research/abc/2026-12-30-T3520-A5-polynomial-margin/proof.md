# A5: polynomial common margin at the exact uniform full-multipartite dimension

## Main result

Let r≥2 groups each contain m≥2 distinct labels, and require the full actual unit-direction comparison table with threshold a∈(0,1): all offdiagonal within-group dots must be ≤a−γ, all across-group dots ≥a+γ. For a=1/2 this is the original Euclidean equal-radius strict progress table. For a∈(1/2,1) it is also the actual equal-radius directional table of a fixed true hyperbolic-radius sphere; see A5-hyperbolic-multipartite-uniform.

We previously proved the exact dimension allowing every finite r is d_*=m+ceil(m/2), but the minimal-dimension construction used hierarchical scales u_{g+1}=u_g^4/... with possibly exponentially growing bit length and min margins much smaller than any polynomial in r. The higher dimension 2m−1 admitted a polynomial margin by the shared-simplex tensor. We now establish, at the EXACT dimension d_* itself:

    For every fixed a∈(0,1) and m≥2, every finite r≥2 admits common margin
        γ ≥ c_{a,m} r^(−6)>0
    in R^{m+ceil(m/2)} .

For rational a, the actual algebraic coordinates are specified using rational parameters of O_{a,m}(log r) bits and square roots of positive rationals. Strict signs allow rational unit-coordinate approximations of O_{a,m}(log r) bits as well, with for example half the margin. This is not a claim that exponent six is sharp; for m=2,3 the old tensor in the same dimension gives the stronger r^(−2) construction. For m≥4 this removes the large qualitative bit-height/margin gap at the precise minimum uniform dimension.

A second result gives an improved (not matching) general upper bound on the common margin. For fixed m,a,d with d≥m+ceil(m/2), put p=d−m. Let γ_max(r) denote the best common margin for this full comparison table in dimension d. Then
    γ_max(r) ≤ C_{m,d,a} r^(−4/(mp))    if d<2m−1,
    γ_max(r) ≤ C_{m,d,a} r^(−2/(mp))    if d≥2m−1.
The first uses strict obtuse difference directions at sufficiently small group separation and therefore needs one more normal dimension than the near-nonpositive code of the dimension-only lower; the second uses usual margin separation. Local packing is in m(d−m) normal coordinates of close groups rather than all dm ambient coordinates. We leave the gap between these upper bounds and the new constructive lower explicitly open.

This packet concerns full comparison signs and common angular margin; it does not conflate them with the optimizer-preserving dimension or the exact largest full-table margin possible with additional dimensions.

## 1. Fixed actual base and construction parameters

Write e=1−a, A0=1/e, and
    Λ=a/[e(1+(m−1)a)] .
Let G=e I+a J be the base Gram matrix on m actual unit columns F_i in R^m. Its inverse is A0 I−Λ J, with 0<mΛ≤A0. For example use the symmetric square root of G to give explicit algebraic F_i. All distinct base pair dots equal a. In the perpendicular p=ceil(m/2) dimensions, take m distinct orthoplex directions n_i: pair e_k,−e_k for two labels, with one extra singleton e_p if m odd. Divide the label indices into these blocks of size 2 (and possibly one size 1); let b_i∈{1,2} denote the size of i's block. This is only a construction index partition inside each group, not a change to the required full graph. For different blocks n_i·n_j=0; in a paired block the two opposite normal directions have dot −1.

For g=1,...,r set
    u_g = e(1+g/r)/64,
    Q = a e^4/(10^8 m² r²),
    q_g = Q(1+g/r),
    v_g = (Λ/2) q_g².

Thus e/64≤u_g≤e/32 and Q<q_g≤2Q. These tiny rational perturbations have explicit bit length O_{a,m}(log r) for rational a. They satisfy, with room,
    q_g<e/(128m), v_g≤q_g/(16m).
In each real group g build a symmetric coefficient matrix H_g as follows:
* Within a size-2 block, diagonal −u_g and its offdiagonal u_g−q_g.
* If there is a singleton block, its diagonal is −q_g.
* Every cross-block entry is v_g.

Let h_{g,i} be column i of H_g, let u_{g,i}=u_g for paired labels and q_g for the singleton, and define
    D_{g,i}=h_{g,i}^T G^{-1} h_{g,i},
    t_{g,i}²=2u_{g,i}−D_{g,i},
    B_{g,i}=F G^{-1}(G+H_g)_i+t_{g,i} n_i.
Here F is the matrix with columns F_i. Positivity of t² is checked in §2. These are explicit real vectors in R^{m+p}, not a mere algebraic rule assigning comparison values. Their actual diagonal dot equals 1−2u_{g,i}+D_{g,i}+t_{g,i}²=1. For any two groups and label indices their full dot is exactly
    G_ij + (H_g)_ij + (H_h)_ij + T_{ij}(g,h)
              + t_{g,i}t_{h,j}(n_i·n_j),
where T_{ij}=h_{g,i}^T G^{-1} h_{h,j}. We will evaluate the correct sign margin for each type of actual pair.

## 2. Baseline paired label motion and positive normal scales

For a paired block i,i', set q=v=0 for group parameter u. Its matrix column h^0_i has two nonzero entries −u at i, +u at i'. Its sum is zero; G^-1 therefore acts on it as A0 times identity. Define baseline actual unit sites
    B^0_i(u)=F_i + A0 u(F_{i'}−F_i)+t0(u) n_i,
    t0²=2u−2 A0 u².
A singleton baseline site is just F_i. For the selected u interval, t0²≥e/64.

For every actual column h_{g,i}, its change from the baseline h_i^0 is one entry −q_g (paired offdiagonal or singleton diagonal) and up to m−1 entries v_g; hence its Euclidean norm is ≤2q_g. Baseline columns have norm ≤sqrt(2)u_g≤e/16. With ||G^-1||=A0, for any two columns the change in their bilinear T term from baseline is bounded by
    A0[(2q_g)(e/16)+(e/16)(2q_h)+4q_g q_h]
      ≤(q_g+q_h)/4
using q_max≤e/16. In particular for paired labels |D_g−D0|≤q_g/2. Hence t_g²≥e/64−q_g/2>e/128, and
    |t_g−t0|≤(q_g/2)/sqrt(e/64)=4q_g/sqrt(e).
The tangent projection change has norm² exactly (h−h0)^T G^-1(h−h0)≤4q_g²/e. Thus the true paired site displacement from baseline satisfies
    ||B_{g,i}−B^0_i(u_g)|| ≤ 6 q_g/sqrt(e).
For the singleton, baseline h0=0, actual column norm≤2q_g, so D_g≤4A0 q_g²<q_g and t_g²=2q_g−D_g>0. Its exact true distance² to F_i is 2q_g, directly from their dot 1−q_g. This proves all unit-coordinate constructions are real.

### Paired within-group comparisons

For i,i' in the same two-label block, symmetry gives D_i=D_{i'}. Their normal dot is −1. Their within-group dot excess above a is
    2(u_g−q_g)+T_{ii'}−(2u_g−D_i)
    =−2q_g+D_i+T_{ii'}.
The last two terms equal (1/2)(h_i+h_{i'})^T G^-1(h_i+h_{i'}). The sum column has two entries −q_g and all other entries 2v_g, so squared norm≤3q_g². Consequently the dot excess is at most −2q_g+(3/2)A0 q_g²≤−q_g. Thus all paired-block distinct labels internally miss with margin ≥Q.

### Paired-block across different groups

For a baseline paired block write its two base vectors as F_i=c+s and F_{i'}=c−s, where ||c||²=(1+a)/2 and ||s||²=e/2, and c,s orthogonal. The baseline perturbed labels are
    c ±[(1−2A0 u)s+t0(u)n_i].
The bracket has norm² exactly e/2. Thus for the two opposite label indices in groups g≠h, their baseline dot excess above a is exactly half the squared difference of the two bracket vectors. Its portion along s is already at least
    A0 (u_g−u_h)² ≥ e/(4096 r²).
The actual perturbation of these two sites changes their dot by at most 6(q_g+q_h)/sqrt(e)≤24Q/sqrt(e), which is <e/(8192 r²) by the explicit Q choice. Hence the actual across-group opposite-pair comparison margin is at least e/(8192 r²). For the same paired label index across groups, baseline dot≥(1+a)/2 (the bracket scalar components along both axes have the same positive signs), giving baseline margin e/2. The same perturbation changes this by <e/4, so actual margin ≥e/4. For the singleton's same index across groups, each actual label is at most sqrt(2q_max) from the common F_i, so their mutual dot is at least 1−4q_max≥a+e/4. All common-index and paired-index comparisons have now been established.

## 3. Cross-block comparison polynomial

The decisive small-margin comparisons are labels i,j in different blocks. Their normal directions are orthogonal even between different groups, so there is no radical term. In a column h_{g,i}, the sum of entries in its own block is −q_g exactly, whether it is paired or singleton, and all outside entries are v_g. The total column sum is −q_g+(m−b_i)v_g. For distinct blocks, the direct Euclidean column dot is
    −q_g v_h−q_h v_g+(m−b_i−b_j)v_g v_h.
Using G^-1=A0 I−Λ J thus gives the exact formula
    T_{ij}(g,h)=−Λ q_g q_h
       − β_j q_g v_h − β_i q_h v_g + C_{ij} v_g v_h,
where β_k=A0−Λ(m−b_k) and
    C_{ij}=A0(m−b_i−b_j)−Λ(m−b_i)(m−b_j).
The bounds α coefficient notation here is A0, not a: explicitly
    β_k=A0[1+a(b_k−1)]/[1+(m−1)a] ∈ [A0/m,2A0],
and |C_ij|≤2A0 m. These bounds apply to both block sizes.

For i,j of distinct blocks but the same group g, the actual dot excess above a is 2v_g+T_ij(g,g). Its leading terms cancel exactly because 2v_g=Λ q_g². The remaining expression is at most
    −(2A0/m) q_g v_g + 2A0 m v_g².
The ratio of the positive bound to the negative magnitude is m² v_g/q_g = m²Λ q_g/2≤m A0 q_g/2<1/4. Hence the within-group deficit is at least
    (A0/m) q_g v_g = (A0 Λ/(2m)) q_g³ ≥(A0 Λ/(2m)) Q³.
This is the strictly correct nonedge for every offblock label pair, including paired–singleton cases.

For across-group i,j of distinct blocks, the leading expression is instead
    v_g+v_h−Λ q_g q_h = (Λ/2)(q_g−q_h)².
It is ≥Λ Q²/(2r²) by the explicit parameter spacing. The absolute remainder is bounded by
    2A0(q_g v_h+q_h v_g)+2A0 m v_g v_h
        ≤3 A0 Λ q_max³ ≤24 A0 Λ Q³ .
Here mΛ≤A0 and A0 q_max≤1/16 were used. This remainder is less than half the leading lower bound: their ratio is at most 48 A0 Q r² =48 a e³/(10^8 m²) <1/2. Therefore the actual cross-group dot excess is at least Λ Q²/(4r²).

The construction has now verified every pairwise type, including the odd-m singleton. In particular a valid common margin lower for all distinct labels is the explicit positive number
    γ_* = min{ (A0Λ/(2m)) Q³, Λ Q²/(4r²), Q,
               e/(8192r²), e/4 } .
For fixed a,m, Q=c/r² with c>0, so γ_*≥c_{a,m}r^(−6) for r≥2. This is a full physical strict comparison realization, not a leading-order approximation. The strict signs also prove all labels are distinct: a coincidence between groups would conflict with their respective signs to another member of one group.

All rational quantities in the construction are polynomial expressions with bounded degree in the denominators of fixed a and r, and m fixed. F can be specified by the algebraic square root of G (two eigenvalue scales) and t by a single rational square root. Their descriptions have O_{a,m}(log r) bits. As the common margin is inverse polynomial for fixed a,m, rounding onto a rational stereographic unit chart with inverse-polynomial precision preserves at least half the margin, using O_{a,m}(log r) bits per coordinate. This bit bound is not a claim about optimal constants or the case m and a both vary with r.

At a fixed hyperbolic source radius the actual inverted vectors are this unit stock times the appropriate common R>1, with threshold a=(1+1/R²)/2. Thus every stated angular sign/margin is genuinely realized in that fixed shell. A normalized margin of γ multiplies by 2R² for the actual inverted directional comparison slack; no claim about universal geodesic-distance perturbation tolerance is made.

## 4. General upper margin packing: stronger close-group separation and normal coordinates

Fix m,d,a. For every pair of groups A=(a_i),B=(b_i) put d_i=a_i−b_i. If common margin γ>0, then for i≠j:
    d_i·d_j=a_i·a_j+b_i·b_j−a_i·b_j−b_i·a_j≤−4γ.
In particular
    sum_i||d_i||²≥−sum_{i≠j} d_i·d_j≥4γ m(m−1)
by nonnegativity of ||sum_i d_i||². Thus every pair of ordered group lists in product Euclidean coordinates is separated by at least c_m sqrt(γ).

We strengthen this if d<2m−1. Suppose two ordered groups satisfy max_i||d_i||≤ε0, sufficiently small depending on m,a. As in the earlier full-multipartite lower proof, the Gram of A differs entrywise from G by at most ε0 (within dot≤a, cross with the nearby B label >a). Its minimum eigenvalue is ≥e−(m−1)ε0≥e/2 for small ε0. For i≠j, the sign inequalities give a_j·d_i<0<b_j·d_i and |a_j·d_i|≤||d_j||||d_i||≤ε0||d_i||; for i=j the same bound follows from unit norm with a_i·d_i=||d_i||²/2. Orthogonal projection Π_A onto the rank-m span of A consequently obeys
    ||Π_A d_i||²≤(2m/e) ε0² ||d_i||²≤(2m/e) ε0^4 .
The residual directions D_i=(I−Π_A)d_i therefore satisfy
    D_i·D_j = d_i·d_j−(Π_A d_i)·(Π_A d_j)
             ≤−4γ+(2m/e) ε0^4
for distinct i,j. If ε0≤c_{m,a} γ^(1/4) for a sufficiently small fixed positive constant, all these dots are strictly negative. None of the D_i then vanishes, and pairwise strictly obtuse vectors require ambient dimension at least m−1 by the affine-dependence argument. But they live in dimension d−m<m−1, contradiction. Therefore all distinct ordered groups have product-coordinate separation at least c_{m,a} γ^(1/4) when d<2m−1. This is genuinely larger than the ordinary sqrt(γ) separation for small margins.

It remains useful to avoid packing in all dm coordinates. Cover the ball of radius sqrt(m) of ordered unit group lists by finitely many product Euclidean balls of some sufficiently small fixed radius depending only on m,a,d. Within each cluster with at least two groups, choose a reference group A0. Every other group's corresponding vectors lie within ε_c of its reference vectors (choose the covering radius half that), with ε_c small enough that Gram(A0) is conditioned as above since it has another close group. Consider differences D_i=B_i−C_i for any two groups in the cluster. The same sign argument, now at B, gives |B_j·D_i|≤||D_j||||D_i||≤2ε_c||D_i||. Transfer to A0 by its closeness to B_j, giving |A0_j·D_i|≤3ε_c||D_i||. The projection formula and conditioning imply
    ||Π_A0 D_i||≤3ε_c sqrt(2m/e)||D_i||.
Choose ε_c≤e/(100m), which makes this <||D_i||/2. Hence normal projection to A0's perpendicular subspace retains at least sqrt(3)/2 of every such product-space separation. In each cluster the projected list of m normal coordinates lives in R^{m(d−m)}, is bounded in norm by a constant, and is separated by c γ^(1/4) if d<2m−1 or c sqrt(γ) otherwise. Ordinary volume packing gives each cluster at most C γ^(−m(d−m)/4) in the first case and C γ^(−m(d−m)/2) in the second. Singleton clusters also satisfy those bounds. There are only finitely many clusters with constant count independent of r,γ. Rearrangement yields the two upper exponents stated in the theorem.

This upper packing leaves a quantitative gap to the r^−6 constructive lower. It explicitly uses physical full-table common margin and close-group projection constraints; it is not a generic sign-rank estimate.

## 5. Independent exact replay

Run:
    node A5-full-multipartite-polynomial-margin-replay.js

The checker instantiates actual algebraic vectors B=F G^-1(G+H)+tN at the exact minimum uniform dimension. It checks actual unit norms, complete comparison signs and the promised common margin using rational-plus-radical signs; radical comparisons are decided by exact squaring with sign checks. It separately verifies paired internal and paired cross margin bounds, offblock cubic and quadratic difference bounds, and the precise block polynomial identity for both block sizes. It evaluates distinct numerical comparison types exactly, caching identical symmetric types in the algebraic family while counting every actual label pair whose explicit vector formula has that comparison. No floating numerical optimization or guessed incidence table is used.

72 physical stocks (m=2,3,4,5,7,12; r=2,5,11,23; a=1/2,3/4,99/100) have 4,059 true unit points and 249,540 full actual pair comparisons, reduced by the explicit symmetry to 25,524 exact arithmetic comparison types. There are 1,845 paired internal margins, 11,316 offblock internal margins, 28,710 paired opposite-index cross margins, 176,088 offblock cross margins, and 31,581 common-index cross margins (60,291 with radical terms); 187,404 pair instances satisfy the independently checked offblock polynomial identity. Largest exact parameter numerator/denominator bit length in the bank is 324. The output includes all actual stock margin lower bounds as rationals.

Dependencies: A5-full-multipartite-hierarchical (exact uniform dimension via very small hierarchy); A5-hyperbolic-multipartite-uniform and its finite cutoff supplement (free radii, fixed shell threshold and normal lower); A5-full-multipartite-shared-simplex (higher-dimensional tensor margin and exact full largest-margin rank). The new fact is polynomial margin at the exact least uniform dimension, with an independent general upper packing bound. The best exponent, smaller finite-part dimensions, and arbitrary free-radii optimum metric margins remain genuinely open.
