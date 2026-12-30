# A5: optimizer-preserving dimension collapse and sharp fixed-dimensional angular-margin law

## Main result and model

Consider one-source strict Euclidean navigation with the candidate and target sites shared and all at equal source radius. After inversion and a harmless normalization, write each site as a distinct unit vector v. A candidate v serves target u exactly when v·u>1/2, including the self row. Thus the closed neighborhood incidence matrix is symmetric, with ones on its diagonal. The integer optimum is the smallest hitting/dominating set; the ordinary unit-cost covering LP minimizes the sum of nonnegative candidate weights. The angular margin γ means every strict offdiagonal edge has dot ≥1/2+γ and every offdiagonal nonedge has dot ≤1/2−γ. For positive γ this implies exact strict navigation signs.

Fix m≥3 and label groups A,B of size m. The reference coverage graph is K_{m,m} between groups, with no within-group edges except the always present self rows.

1. The full reference table needs dimension at least m, even if arbitrary distinct source radii are permitted; it has a real equal-radius realization in dimension 2m−1. Its maximum equal-radius angular margin is exactly γ_full=1/(4m−2), and attaining that maximum needs dimension at least 2m−1.
2. The entire set of optimal integer covers of the reference table is the m² mixed pairs, and its unique LP optimizer is the uniform vector 1/(m+1) with W=2m/(m+1). The graph consisting of two m-cliques joined by a perfect matching and no other cross edges has exactly the same entire integer optimal solution set and unique LP optimizer, on the same 2m labels. In the equal-radius submodel these prices and optimizer sets require minimum dimension exactly 3. In fact any symmetric equal-radius substitute preserving these entire optimizer sets must be one of the above two tables (up to the matching).
3. For each fixed d≥3 and m>d, the maximum possible common angular margin of such an optimizer-preserving equal-radius replacement is
                      Θ_d(m^{−2/(d−2)}).
The upper bound is geometric and applies to every replacement, because the original table is impossible in that dimension and the matching-clique table is forced. The lower construction gives actual rational unit vectors with O_d(log m) coordinate bits. Hence dimension 3 has sharp order m^−2, dimension 4 retains the reference table's optimal margin scale 1/m while preserving prices and all optimizers. Dimension 5 already allows margin at least the original optimal constant 1/(4m−2) for sufficiently large m; dimension 4 constant-level preservation is not settled. This is not a claim about preserving all feasible sets or arbitrary edge-price objectives, and the exact minimum 3 assertion is specifically under equal source radius. The full-table linear lower bound permits arbitrary radii.

## 1. Full-table dimension and maximal margin

### 1.1 Linear dimension necessity even with unequal radii

For arbitrary nonzero inverted shared sites u_i with radii r_i, let z_i=u_i/r_i. Across the reference bipartition both strict directions must serve, implying
z_i·z_j > max(r_i/r_j,r_j/r_i)/2 ≥ 1/2.
Within each group neither direction serves, so
z_i·z_j ≤ min(r_i/r_j,r_j/r_i)/2 ≤ 1/2.
Thus normalization itself gives the same signs at the fixed threshold 1/2 on unit vectors.

We recall and adapt the geometric mechanism of Fiduccia, Scheinerman, Trenk, Zito, "Dot product representations of graphs", Discrete Mathematics 181 (1998), 113–138, Theorem 17, DOI 10.1016/S0012-365X(97)00049-6 (their classical balanced complete bipartite dot-product dimension result). The following adapted proof includes weak nonedges and strict cross signs directly.

If conv(B) contains u with ||u||≤1/√2, every a_i has a_i·u>1/2 since u is a convex combination of B. In particular u≠0. Project the A vectors onto u^⊥; the dot product of two distinct projections is
a_i·a_j−(a_i·u)(a_j·u)/||u||² < 1/2−(1/4)/(1/2)=0.
If conv(B) misses the closed ball of radius 1/√2, choose its nearest point to zero and corresponding unit direction e. Projection optimality gives b_j·e>1/√2 for every b_j. The projections of B onto e^⊥ then similarly have all offdiagonal dots negative. Thus in either case there are m pairwise strictly obtuse vectors in dimension d−1. The standard affine-dependence argument gives at most (d−1)+1 such vectors: with more, take a nonzero affine dependence, separate positive/negative coefficients to get coinciding convex combinations from disjoint groups, whose inner product is strictly negative although it equals their squared norm. Hence d≥m.

### 1.2 Exact maximal equal-radius common margin and rank

For an equal-unit representation with margin γ, put ā=m^−1 Σa_i and b̄=m^−1 Σb_i. Cross signs give ā·b̄≥1/2+γ, while within-group signs give
||ā||²,||b̄||² ≤ [1+(m−1)(1/2−γ)]/m
 = 1/2−γ+(1/2+γ)/m.
Cauchy–Schwarz yields γ≤1/(4m−2).

At equality all bounds are tight. The two group means coincide at a nonzero w, with ||w||²=1/2+γ. Every cross dot equals 1/2+γ and every within-group offdiagonal dot equals 1/2−γ, since their averages hit the corresponding bounds. Moreover each a_i·w and b_i·w equals ||w||² by averaging across the opposite group. The centered vectors a_i−w form a nonzero regular simplex of rank m−1 in w^⊥; the centered b_j−w form another simplex of rank m−1, and every cross inner product of the two centered groups is zero. Thus dimension is at least 1+2(m−1)=2m−1.

This is attained. Take w=(√t,0,0) with t=1/2+1/(4m−2), and take each group as w+√(1−t) times a unit regular simplex in one of two mutually orthogonal (m−1)-spaces orthogonal to w. Cross dots equal t; within dots equal t−(1−t)/(m−1)=1/2−γ. This uses actual real unit vectors and the exact desired margin. Algebraic coordinates or small rational-unit approximations with slightly reduced margin are available; the equality construction itself need not be rational.

## 2. Exact optimizer-equivalent table and its forced classification

### 2.1 Both reference and replacement have identical optimizer sets

K_{m,m} has minimum integer cover two: any mixed pair dominates everything, while a same-group pair fails to serve some other member of its own group for m≥3. Consider instead the graph with A and B both cliques, joined by the perfect matching a_i--b_i only. Again any mixed pair dominates both cliques and any same-group pair fails to dominate at least one unpaired member of the opposite clique. Neither graph admits one universal candidate. Thus both have precisely the same optimal label pairs.

Both graphs have closed-neighborhood degree m+1, so the LP has uniform feasible weight x_i=1/(m+1), and summing all 2m row constraints yields W≥2m/(m+1). In any LP optimum every row must be tight, since the sum of all row slacks vanishes. On the complete bipartite graph the A equations have the form a_i+Σb=1, forcing all a_i equal, and symmetrically all b_i equal. On the two cliques joined by matching, the A equations are Σa+b_i=1, also forcing all b_i equal, and symmetrically all a_i equal. In both cases the resulting two-by-two system has distinct coefficients m≠1 and yields the ratio 1/(m+1) on every coordinate. Thus the LP optimal vector is unique and identical.

### 2.2 No third symmetric table can preserve these entire optimizer sets

Suppose any other symmetric diagonal-one incidence table on the same labels has unique optimal LP vector x_i=1/(m+1) and all mixed pairs are feasible two-site covers. The uniform vector is strictly positive and strictly below one. All 2m covering inequalities must be tight and have full active-row rank: otherwise a nonzero direction in the nullspace of the active rows gives feasible movements of either sign for sufficiently small amplitude. If the objective changed in that direction one sign would contradict optimality; if it does not change, uniqueness is contradicted. There are exactly 2m rows, so all are tight. Since the vector is uniform, every closed neighborhood has cardinality m+1.

For label i let M_i be the set of sites not served by i. It has cardinality m−1, never contains i, and incidence is symmetric. Every mixed pair i∈A,j∈B dominates iff M_i∩M_j is empty. Hence U_A=∪_{i∈A}M_i and U_B=∪_{j∈B}M_j are disjoint. Because every label has nonzero miss degree and symmetry holds, their union is every label.

If some i∈A∩U_A, its missed neighbors must belong both to A and U_A: i cannot be missed by any member of B (as i∈U_A disjoint from U_B), and its own miss set is in U_A. There are m−1 such neighbors plus i, so A⊂U_A. No B label can lie in U_A, since being missed by an A label would by symmetry put an A label in U_B. Thus U_A=A,U_B=B and each group's miss graph is complete, giving the reference table.

Otherwise A⊂U_B. By the symmetric argument, if any B label were in U_B, then all B would lie in U_B, leaving U_A empty, impossible since m−1>0. Thus B=U_A,A=U_B. The complement is a bipartite graph in which every degree is m−1, so each vertex misses exactly one possible complement edge, and those omissions form a perfect matching. The original table is the two cliques joined by that matching. This classification already follows from uniform uniqueness and the mixed-pair feasibility; preserving exactly all optimizer sets is satisfied by both.

## 3. Equal-radius dimension 2 cannot preserve these prices

On a planar equal-radius stock identified with a circle, each selected candidate serves an open angular arc of radius π/3. If two selected sites cover every stock point, the union of their two such arcs has total length at most 4π/3. Its complement consists of at most two arcs of total length at least 2π/3, so one stock-free arc has length at least π/3. Cut the circle inside that vacant arc. No service adjacency uses a wrap-around route across the cut: it would have to traverse the entire vacant arc of length ≥π/3, which cannot strictly serve. Ordered by the resulting linear angle coordinate, each target's responder set is a single interval in the ordered candidate list.

The ordinary unweighted interval hitting LP is integral: greedily choose the last candidate of the earliest-ending unmet interval and repeat. The intervals causing selections are pairwise disjoint in candidate sets (all later unmet intervals start strictly after that chosen endpoint). Their number is both an integer hitting size and a fractional lower bound by disjoint rows. Thus when the integer optimum is two on such a circular stock, W=2. Our reference price W=2m/(m+1)<2 cannot be reproduced at equal radius in dimension 2. Dimension 1 gives at most two distinct equal-radius non-source sites anyway. This argument does not impose an unequal-radius lower bound for price-only replacements.

The dimension-three construction in section 4 therefore proves the exact equal-radius replacement dimension 3, preserving the actual optimizer sets and not just a ratio.

## 4. Explicit rational replacements in every dimension d≥3

Let p=d−2≥1, L=ceil(m^{1/p}), and set s=1 for p≤2 and s=p for p≥3. Choose any m distinct grid vectors x_i of integer coordinates in {0,...,L−1}^p. Put D=10sL and use their scaled stereographic image z_i∈S^p:
z_i = (2D x_i, D²−||x_i||²)/(D²+||x_i||²).
These are rational unit azimuth vectors. Uniformly ||x_i/D||²≤p/(100s²)≤1/50, and for distinct grid indices
1−z_i·z_j = 2||x_i/D−x_j/D||² /[(1+||x_i/D||²)(1+||x_j/D||²)]
                      > 1/(60 s² L²).
Also max deficiency is at most 2p/(100s²)≤1/25.

Fix latitude (r_1,c_1)=(3/5,4/5). Put Q=1000 s² L² and k=floor(Q/√3)−1, t=k/Q. Then angle α=2 arctan t is strictly below π/3 and t≥1/2 for all these parameters. Its cosine surplus above 1/2 satisfies
1/Q < cosα−1/2 < 4/Q.
Indeed 1/Q<1/√3−t<2/Q and the derivative magnitude of (1−t²)/(1+t²) lies between 1 and 2 on [1/2,1/√3]. Set
r_2=r_1 cosα+c_1 sinα,
c_2=c_1 cosα−r_1 sinα.
All quantities r_j,c_j are rational (using tan-half-angle formulas), r_j²+c_j²=1, and r_2≥(3/5)(1/2)+(4/5)(4/5)=47/50 because cosα≥1/2, sinα≥4/5.

Actual unit stock in R^{p+2}=R^d:
a_i=(r_1 z_i,c_1), b_i=(r_2 z_i,c_2).
Within each latitude all distinct dots are 1−r_j²(1−z_i·z_j)≥24/25>1/2. Matching cross dots are cosα>1/2+1/Q. Nonmatching cross dots equal
cosα−r_1 r_2(1−z_i·z_j)
 < 1/2+4/Q−(3/5)(47/50)/(60 s² L²)
 < 1/2−1/Q.
(The comparison constants are 4/1000−141/(250·60)<−1/1000.) Hence this is the strict two-cliques-plus-matching table with common angular margin at least 1/Q. Since L²≤4m^{2/p}, this proves Ω_d(m^{−2/p}). For d=3, p=1,L=m and Q=1000m². For d=4, p=2,s=1,Q=1000ceil√m², giving margin ≥1/(4000m). All rational numerators and denominators are products of quantities polynomial in m for each fixed d, so coordinate bit length is O_d(log m). All sites are distinct. This is an actual shared-site equal-radius construction, not a sign matrix or abstract LP gadget.

## 5. Sharp margin upper bound for matching-clique table

Let m matched pairs a_i,b_i be any actual equal-unit representation in R^d, d≥3, with positive angular margin γ. Both within-group cliques have pairwise dots ≥1/2+γ, matched cross pairs have dot ≥1/2+γ and all unmatched cross pairs dot ≤1/2−γ.

Fix the unit pole b_1. Every b_i lies at angular distance δ_i≤π/3 from b_1, and the spherical open cap of radius π/3 centered on b_i strictly contains the pole. Their radii are all the same. Parametrize each meridian by the azimuth z∈S^{d−2} orthogonal to b_1 and angle r from the pole, x(r,z)=cos r b_1+sin r z. The cap centered b_i exits this meridian at a unique R_i(z)∈(0,2π/3]. This follows either from convexity of the cap on meridians, or from its dot in r being a sinusoid initially >1/2 and negative at π. Thus an inside point has r<R_i and an outside point r≥R_i.

**Private azimuth witnesses.** For every i≠1 the point a_i is outside the pole's cap with margin γ and inside its own b_i cap with margin γ. Its meridian angle r_i≥π/3, and its azimuth z_i is well defined (the antipodal pole cannot be inside a b_i cap). Along a meridian the absolute derivative in r of any unit-vector dot product is at most one. Therefore
R_i(z_i)−r_i ≥ γ,     r_i−R_j(z_i) ≥ γ for all j≠i.
In particular the function f_i(z)=max(π/6,R_i(z)) exceeds every f_j(z) by at least 2γ at z_i. For a competitor clipped to π/6 this still holds since r_i−π/6≥π/6>1/2≥γ. The witnesses for distinct i are distinct and there are m−1 of them.

**Uniform semiconvex charts.** Put b_i=c_i b_1+s_i e_i where c_i≥1/2, s_i≥0, and e_i∈S^{d−2} (arbitrary if s_i=0). The exit equation is
g_i(r,z)=c_i cos r+s_i(e_i·z) sin r−1/2=0.
At the exit, its r derivative is ( (1/2)cos r−c_i )/sin r. For r≥π/12 this is negative with magnitude at least (1/2)tan(π/24)>0 (and r≤2π/3). All other first/second derivatives in r and z-chart are bounded by constants depending only on d on the charts described next. Implicit differentiation bounds the first derivatives and Hessian of R_i uniformly wherever R_i≥π/12.

Cover S^p, p=d−2, by the 2(p+1) coordinate-graph charts assigning a coordinate with largest absolute value and its sign. Their Euclidean parameters lie in the convex ball ||x||≤sqrt(1−1/(p+1)). Extend to a slightly larger fixed open ball of radius still <1. The chart x↦(x,±sqrt(1−||x||²)) has uniformly bounded first/second derivatives there. Hence the stated implicit bounds apply. On every chart, each clipped function f_i is C-semiconvex for a fixed C depending only on d: where R_i>π/6, its Hessian is bounded below by −C I; where R_i<π/6 the clipped function is constant; at its clipping boundary it is the maximum of these two locally semiconvex functions because R_i is smooth in a neighborhood of that boundary. Adding C||x||²/2 thus makes it locally convex, hence convex on the chart's convex domain (restrict continuous locally convex functions to each line segment). All gradients at private witnesses are bounded, since there R_i>π/3 and no clipping occurs.

**Packing from the margin and the tangent inequalities.** Choose any one of these charts and consider its assigned private witnesses x_i. The semiconvex support inequality for f_i at x_i and the factual gap at x_j give
f_j(x_j)−f_i(x_i) ≥ ∇f_i(x_i)·Δ −(C/2)||Δ||²+2γ,  Δ=x_j−x_i.
Conversely the inequality for f_j at x_j and its gap at x_i give
f_j(x_j)−f_i(x_i) ≤ ∇f_j(x_j)·Δ +(C/2)||Δ||²−2γ.
Combining,
( ∇f_j(x_j)−∇f_i(x_i)+CΔ )·Δ ≥4γ.
Define z'_i=(1+C)x_i+∇f_i(x_i) in the p-dimensional Euclidean coordinate chart. All z'_i lie in a fixed bounded ball (bounded chart positions and gradients). The preceding inequality gives
||z'_j−z'_i||²
= ||Δ||²+||CΔ+∇f_j−∇f_i||²+2Δ·(CΔ+∇f_j−∇f_i)
≥8γ.
Thus Euclidean balls of radius sqrt(2γ) centered at the z'_i are disjoint and fit inside a ball of fixed radius plus sqrt(2γ). A volume comparison gives O_d(γ^{−p/2}) witnesses in the chart. Summing the finite chart cover and including the skipped pole index yields m−1=O_d(γ^{−p/2}), hence γ=O_d(m^{−2/p}). Combined with section 4 this proves a sharp fixed-dimensional margin law for the matching-clique graph. The classification in section 2 excludes any other optimizer-preserving table except the reference, which is impossible in dimension d<m. Therefore the same sharp order is the optimizer-preserving margin optimum for fixed d≥3 and m>d. No minimum dimension beyond the given regimes is inferred.

## 6. Independent exact replay and reference distinction

A5-optimizer-preserving-dimension-margin-replay.js builds rational stereographic azimuth grids for 32 actual matching-clique stocks, m=3,4,5,7,12,25,60,120 and d=3,4,5,7. It uses exact BigInt unit norms, true physical dot comparisons, margin ≥1/Q, and all candidate-pair unions to verify the full set of mixed integer optima and regularity guaranteeing exact unique LP optimizer. The data includes maximum coordinate bit lengths and exact rational margins, all 300,000 offdiagonal physical comparisons, 150,000 optimizer-pair checks, 1,888 unit norms and regularity checks. It also verifies seven sharp reference Gram matrices, rank and exact margin/price values, and actual miss-union classification for every replacement stock.

A5-optimizer-preserving-dimension-margin-data.json records the finite controls. The universal upper bound is the independent semiconvex tangent and packing proof in section 5; the exact optimizer-set and dimension classifications are symbolic. The dimension lower mechanism for the full table is the established complete-bipartite dot-product result adapted and proved in section 1.1, not presented as a new result of that classical kind. What is new here is the precise price/entire-optimizer-preserving compression, forced table dichotomy, and sharp equal-radius margin-versus-dimension law.
