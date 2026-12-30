# A5: transportation-tree extremal theorem and sharp equal-axis near-largest threshold

## 1. Precise geometric statement, distinction from the unequal-axis problem

Let m≥3 and t=m−1. Consider the genuine full-table critical equal-radius Euclidean complete multipartite construction of r≥2 largest parts of size m and one further part of size t, at the critical angular margin γ*=1/(4m−2). Use the notation H=m/(2m−1), L=(m−1)/(2m−1), δ=H−L=1/(2m−1). Unit vectors belonging to distinct parts must have product at least H; within each part distinct vectors have product at most L. The largest parts force their standard rigid frame: the common axis √H e₀ and centered regular (m−1)-simplex deviations with m vertices q_{ji} of squared norm L in mutually orthogonal spaces E_j of dimension m−1. Its actual dimension is 1+r(m−1). This rigidity and its slack-coordinate representation are proved in A5-general-critical-smaller-part-assimilation.md; the residual-family upper in §4 of A5-nondivisible-residual-packet-sharp-family.md is used below. No extra new direction is allowed in this question.

Impose only the following additional hypothesis: the t new vectors have a common actual axial coordinate z along e₀. Their nonaxial centroid may be arbitrary, and their blockwise deviation patterns may vary arbitrarily among the r old blocks. **The exact least integer r is 4m²+1.** More strongly their necessary real block-count bound is
    r ≥ m²(1+√(1+m⁻³))².
The symmetric residual-family construction has this exact real threshold in its amplitude inequality and gives the least feasible integer block count. This is a global theorem in the equal-axis class, not just a one-packet construction. It does **not** settle general unequal-axis realizability. In particular for (m,t)=(3,2), the earlier unrestricted pair-specific threshold 29 is smaller than the present common-axis threshold 37; there is no contradiction.

The central proof is a separate finite transportation support theorem which does not need any geometric stock.

## 2. Transportation support: optimal weighted tree and star

For t=m−1, let β be an arbitrary t by m nonnegative real matrix with each row summing to 1. Put S_i=Σ_a β_ai, A=Σ_ai β_ai² and C=Σ_i S_i². For τ>m the exact maximum of A−τC is
    F_τ = t[(1−τ)+(τ−1)²/(τm−2)].
An optimizer, up to permutations, is the symmetric star matrix: the a-th row has private entry 1−b and a common extra entry b, with b=(τ−1)/(τm−2). Other entries zero. The same value statement holds at τ=m by continuity. For m=3 it holds more broadly for every τ≥2 (next section).

Proof. The compact product of row simplices ensures there is a maximizer. If S_i≥1, some S_j≤t/m=1−1/m. In any row with β_ai>0 transfer a sufficiently small mass ε from i to j. The derivative of A−τC at ε=0 is
    2(β_aj−β_ai+τ(S_i−S_j)) ≥ 2(−1+τ/m)>0,
an impossibility. Thus S_i<1 for every i; also S_i>0, because at most m−1 remaining columns, each <1, could not sum to t. At these fixed column sums maximize A over the transportation polytope. An alternating support cycle permits adding and subtracting an equal small alternating mass around the cycle, preserving all margins. Strict convexity of A makes at least one of the two perturbations increase it. Hence its positive support graph must be a forest. Each row has at least two positive entries (its sum is 1 and all columns <1), so it has at least 2t support edges. There are exactly m+t=2t+1 vertices and all columns are nonempty. The forest can have at most 2t edges and equality forces one tree with every row of degree two. Contracting every row node to an edge gives an ordinary labeled tree on the m column labels.

Write d_i=1−S_i∈(0,1), Σ_i d_i=1. Removing a tree edge divides the column labels into two components U,Uᶜ. If D=Σ_{i∈U}d_i, the |U|−1 internal rows supply total |U|−1 into U, whose desired mass is |U|−D; therefore the edge-row allocation to its U endpoint is exactly 1−D, and to the other endpoint exactly D. Conversely these allocations along any tree realize the desired probability row and column sums (equivalently, root the tree and sum over the disjoint child subtrees). Consequently
    A=t−2Σ_edges D(1−D)=t−2W_T,
where W_T=Σ_{i<j} d_i d_j dist_T(i,j) is the weighted Wiener index (each pair contributes across every tree edge on its path). For every tree, nonedge distances are at least two. Orient from a vertex with maximum deficit h=max_i d_i. Sum edge weights d_parent d_child ≤h Σ_{child≠root} d_child=h(1−h). Therefore
    W_T≥2Σ_{i<j}d_i d_j−Σ_edges d_i d_j
       ≥2Σ_{i<j}d_i d_j−h(1−h).
The star at such a root attains equality, so it optimizes A for these deficits.

For that star, let B=Σ_{i≠root}d_i². Then
    A=t−2+2h+2B,       C=t−1+h²+B.
At fixed h the coefficient of B in A−τC is 2−τ<0. Thus by Cauchy the maximum has all leaf deficits equal b=(1−h)/t. Since the root is largest, 0≤b≤1/m. Here A=t(1−2b+2b²), C=t(1−2b+mb²), and the strictly concave quadratic has its unique maximum on that interval at b=(τ−1)/(τm−2), which is positive and <1/m for τ>m. Substitution gives F_τ. This is a feasible matrix and no assumption on column sums or support remains. Continuity at τ=m follows either from the compact domain and uniform convergence of A−τC or taking the limit of these inequalities and exhibiting the same star.

## 3. Ternary sharpened support (m=3,t=2, τ≥2)

Let the two probability rows be a,b, and write S=a+b, D=a−b. Then ΣS_i=2, ΣD_i=0, |D_i|≤S_i, and A=(||S||²+||D||²)/2. At fixed S maximize the convex ||D||² over the box-plane section: a maximum exists at a vertex. At least two distinct coordinates can be chosen saturated (if the section has dimension below two, zero bounds are already saturated, or the section is a segment/point; the same two-coordinate statement follows directly). Up to permutation and reversal there are two cases.

* Same sign: D₁=S₁,D₂=S₂. Set x=S₁+S₂≤1 (because |D₃|=x≤2−x). Then A=w+(1−x)²+1, C=w+(2−x)² with w=S₁²+S₂²≥x²/2. Since τ≥2, use w=x²/2 for an upper. The resulting quadratic is increasing over x∈[0,1]: derivative at x=1 is 1+τ>0, and its leading coefficient is negative. At x=1 the bound equals 3(1−τ)/2.
* Opposite signs: D₁=S₁,D₂=−S₂. Put x=S₁+S₂∈[0,2], h=S₁−S₂. Then A=x²−2x+2+h² and C=(x²+h²)/2+(2−x)². The coefficient of h² in A−τC is 1−τ/2≤0, so take h=0 for an upper. Its concave x-quadratic attains its unrestricted maximum at x=(4τ−2)/(3τ−2), which is in [0,2] and corresponds to the actual star with row common weight (τ−1)/(3τ−2). Thus the bound is attained.

The opposite-sign maximum dominates the same-sign bound already by the feasible star b=1/4, for which A−τC=5/4−11τ/8 ≥3(1−τ)/2 whenever τ≥2. This proves the claimed exact support formula at every τ≥2, including τ=2.

## 4. Transfer to arbitrary block patterns with one common axis

Write z>√H: averaging the old-new inequalities across an old part forces z≥√H. Equality would force the new deviation in every old E_j to vanish, because all its frame products are nonnegative and sum zero. Its norm would then be √H<1, impossible. Also z<1 for this same reason and the requirement of at least two distinct new vectors with product ≤L.

In each old block E_j the available slack is s=√H(z−√H)>0. A new vector's deviation has the unique probability form M Σ_i β_ai v_i where v_i=q_ji/√L are unit regular-simplex vertices, M=(m−1)s/√L. In fact old-new products ≥H are exactly the frame inequalities q_ji·x_a ≥−s, equivalent to β_ai=(1+q_ji·x_a/s)/m≥0 with row sum1 by the tight frame. This represents every feasible deviation, not only those saturating all these inequalities. There is no missing ambient component because we assume zero added dimension. Here M²=tm(z−√H)².

For each block define A_j,C_j as in §2 and let Ā,C̄ denote their averages over all r blocks. Define
    X=(m Ā/t−1)/t,       Y=(m C̄/t²−1)/t.
Then X is the average over all new vectors and old blocks of the squared norm of their normalized deviations; Y is the average squared norm of the normalized deviation centroid over each block. Thus 0≤Y≤X≤1, and averaging the actual unit norms yields
    r M² X=1−z².
The actual new-part centroid has squared norm z²+rM²Y ≤ A_t, with A_t=L+H/t, since all within-part distinct mutual products ≤L. Write B_t=1−A_t=H(t−1)/t>0. It follows X>Y and
    z²≤z₀²=A_t−B_t Y/(X−Y).
Necessarily z₀>√H. Holding X fixed, (1−z²)/(z−√H)² decreases strictly as z rises in (√H,1). Substituting z₀ and the expression for M² gives the necessary real lower
    r≥B_t/[tm(z₀−√H)²(X−Y)].                         (1)
For fixed Y this right side is nonincreasing in X on the feasible domain (both X−Y and z₀ increase). Hence we may substitute any proved upper envelope on Ā as a function of C̄, capped by Ā≤t. The support inequalities of §§2–3 hold for every block and hence for their averages. This is what permits asymmetric patterns and nonzero centroid across all blocks.

First suppose m≥4. Write
    b_m=(m−1)/(m²−2),       C_m=t(1−2b_m+mb_m²).
The minimum possible C̄ is t²/m by Cauchy. For C̄∈[t²/m,C_m], take its unique star parameter b∈[b_m,1/m] with C̄=C_star(b). The star's support slope τ=(1−2b)/(1−mb)≥m. The inequality Ā−τC̄≤F_τ gives Ā≤A_star(b); the endpoint b=1/m follows by taking τ→∞ at that fixed minimal C̄. Consequently (1) is at least the necessary residual-family threshold r(b) for this symmetric star. To see directly that the two formulas agree: with equal-row norm X_star and common pair product Z_star, the centroid statistic is Y_star=[X_star+(t−1)Z_star]/t. The unit and pair-equality equations give z²=z₀², r M²(X_star−Z_star)=H, equivalent to (1). All these stars are precisely f=ℓ=1 in §4 of the earlier residual-family proof. Its global optimum over b∈[0,1/m] is r_sym=m²(1+√(1+m⁻³))². Thus all stocks in this first range satisfy r≥r_sym.

## 5. Outside the supporting-arc range: global lower, m≥4

For C̄≥C_m apply fixed τ=m support tangent
    Ā≤m C̄+F_m,    F_m=−t²+t³/(m²−2),
and cap Ā≤t. The tangent meets the cap at C_cap=(t−F_m)/m=t−t³/[m(m²−2)]>C_m: the star at C_m has A_star<t, and the tangent is increasing.

For C_m≤C̄≤C_cap, substituting the tangent upper in (1) yields
    X−Y=K=(mt−1)Y+x₀,       x₀=mt/(m²−2)−1/t>0,
    z₀²=z_∞²+c/K,           z_∞²=A_t−B_t/(mt−1)>H,
    c=B_t x₀/(mt−1)>0.
Let h=√H and f(K)=K(z₀−h)². Its derivative is
    f'(K)=(z₀−h)(z_∞²/z₀−h).
Since z₀ strictly decreases in K and remains >h, the derivative's sign can only change from negative to positive, not the reverse. The maximum of f over the closed tangent interval therefore occurs at an endpoint. The candidate bound B_t/(tm f(K)) achieves its minimum there as well. At the first endpoint it is ≥r_sym by §4. We now show the other endpoint is strictly greater even than 4m²+1.

At C_cap we have X=1, Y=1/t²−1/(m²−2), 1−Y>0. Write z₀²−H=δθ/t where
    θ=1−m(m−2)Y/(1−Y)= t²/[(m²−2)(1−Y)]>0.
Since z₀>h, z₀−h=(δθ/t)/(z₀+h)<δθ/(2th), and (1) is strictly greater than
    4m(m−2)/[θ²(1−Y)].
The latter exceeds 4m²+1. Indeed multiply their difference by positive t⁶, substitute θ and Y, and obtain exactly
    P(m)=4m(m−2)(m²−2)[(t²−1)(m²−2)+t²]−(4m²+1)t⁶.
In increasing powers of m this has coefficients [−1,22,5,4,−111,134,−57,8]; in increasing powers of u=m−4 it has coefficients [6823,22526,28309,18388,6809,1454,167,8], all positive. Thus P(m)>0 for every m≥4, purely algebraically.

Finally for C̄≥C_cap use X≤1, so (1) at X=1 cannot decrease as Y increases: both 1−Y and z₀²=A_t−B_tY/(1−Y) decrease. If z₀≤h the actual configuration is infeasible, not an exception. Thus throughout this last range (1) remains strictly above 4m²+1, completing the global equal-axis lower for m≥4.

## 6. Ternary endpoint m=3 and exact integer feasibility

For m=3,t=2 use the wider support domain τ≥2 proved in §3. The same supporting-arc argument works for C̄∈[4/3,11/8] (star b∈[1/4,1/3]). Beyond that, use support Ā≤2C̄−3/2 until C_cap=7/4, then Ā≤2. In this tangent interval substitution in (1) gives X≤4Y+3/8 and hence K=3Y+3/8; z_∞²=A_t−B_t/3=H. With the same f-derivative, f'<0 throughout the feasible portion z₀>√H. Therefore (1) is nondecreasing along the tangent from its initial star endpoint. At larger C̄ the cap argument is identical to §5, and feasibility eventually fails. This proves the same lower for m=3.

The preceding residual family's actual equal-axis algebraic construction (with adjustable amplitude, allowing any r≥the real boundary) gives the matching upper. Its exact derivation is independent of the lower transport argument; in particular this upper uses no extra dimension. For all m≥3,
    4m² < r_sym = m²(1+√(1+m⁻³))² <4m²+1
by √(1+x)<1+x/2 and 2/m+1/(4m⁴)<1; hence the least integer r is exactly 4m²+1. The dimension threshold in this theorem concerns the full critical physical stock with common axis only. Unequal new axes lead to different row amplitudes and invalidate the particular transportation envelope transfer in §4; no lower on that general case is asserted.

## 7. Independent exact replay

The accompanying integer-only replay is separate from the preceding residual-family's physical Qsqrt bank. It enumerates all 18,247 labeled trees on m=3,…,7 (Prüfer sequences); for each uses three positive rational deficit stocks, verifying all row allocations, desired columns, squared row norms, independently BFS-computed weighted Wiener index, cut identity, exact minimizing star index, and four rational support values. This gives 54,741 tree stocks, 323,628 edge allocations, 1,121,226 weighted pairs and 218,964 support checks. It checks 310 exact symbolic-rational symmetric-star equalities on m up to 64 and five support slopes, plus 15 tree-star equalities (325 total), and 2,015 explicit positive overflow directions. The ternary proof is checked independently on 33,940 probability-row pairs at denominators 4,8,12,16 and five rational slopes including τ=2 and 5/2 (169,700 checks), with exact star equality at each slope. Finally it independently expands and shifts P(m), verifies its strict inequality on 1,021 integer tangent endpoints, and verifies the radical ceiling by exact positive squaring for 1,022 m values up to 1,024. All 995,896 assertions passed. The finite banks are independent controls of the proofs, not the source of their universal quantifiers.
