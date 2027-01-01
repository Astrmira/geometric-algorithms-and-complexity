# Product-nonatomic minimum-envelope law and arbitrary linear augmentations of the skew-line grid

## Core measurement theorem (arbitrary compact supports, no definability)

Let I=product_{j=1}^m I_j be a compact rectangle, μ_j any non-atomic Borel probability measures on the respective intervals, μ=product μ_j. Let K be an arbitrary nonempty compact metric support; F(u,p) jointly continuous and continuously differentiable in u near I, with parameter derivatives continuous jointly. Assume **uniform coordinatewise semiconcavity**: for each j there is finite C_j such that along the jth parameter coordinate, with all others fixed and every p∈K, F(u,p)-C_j u_j² is concave. Put φ(u)=min_{p∈K}F(u,p) (continuous).

**Lemma.** For μ-almost every u in {φ=0}, EVERY minimizing p satisfies
 F(u,p)=0 and ∂_j F(u,p)=0 for all j.
If F is also twice differentiable along each parameter coordinate, EVERY such minimizer further satisfies ∂²_j F(u,p)>=0 for all j. No differentiability of φ in full m-dimensional parameter space is asserted, and no regularity/definability of K is needed.

Proof: for a fixed choice of other coordinates, φ-C_j u_j² is infimum of concave functions and hence concave (use the defining concavity inequality before infimum). A finite concave function in the interior of a real interval is differentiable except countably many points, by one-sided monotone slopes; endpoints add finitely many. Therefore the same holds for the slice of φ. Isolated zero points of any real continuous function form a countable set (each isolated point isolated by a rational interval). For a slice zero which is differentiable and nonisolated, its derivative is zero by approaching on a sequence of distinct other zero points. Nonatomic μ_j gives zero exceptional slice measure. The exceptional sets are Borel (derivative properties by one-sided/difference quotient limits using continuity, nonisolated zeros by compact rational neighborhoods). Apply Fubini over the product, finitely many coordinates. At resulting φ=0 point, fix any minimizer p. Along coordinate j, F(·,p)-φ>=0 and equals0 at the point; differentiability of both in that coordinate forces equality of derivatives, hence F_j=0. Moreover a sequence of distinct slice zeros approaching the point has F(u',p)>=φ(u')=0. If F_jj<0, ordinary second-order expansion with F=F_j=0 would make F<0 in a punctured neighborhood along that coordinate, contradiction. So the second pure derivative is >=0 whenever it exists. This argument uses separate concavity only, not joint concavity or absolute continuity of μ.

## Exact skew-line measure law

Normalize two fixed skew lines as A(t)=(t,0,0), B(s)=(s c,s d,1), c²+d²=1, d>0, compact parameter intervals I_A,I_B. The sphere tangent to both at those parameters has center C=(t,(s-ct)/d,(1+t²-s²)/2), radius²=||C||²-t². Its ordinary power at p=(x,y,z) is
 F(t,s,p)=(1-z)t²+z s²-2(x-y c/d)t-2(y/d)s+||p||²-z.

For any nonempty compact K in R3 define T_K={t∈I_A:A(t)∈K}, S_K={s∈I_B:B(s)∈K}, φ=min_K F. Exact envelope theorem from preceding packet, also directly verified here: F=F_t=F_s=0 implies p=A(t) or B(s). Indeed if z!=0,1 completion to
 (1-z)(t-alpha)²+z(s-beta)²-z(1-z)(alpha²+beta²-2c alpha beta+1)
 where alpha=(x-y c/d)/(1-z), beta=(y/d)/z, means gradient-zero parameter is (alpha,beta) and its value is nonzero (|c|<1). If z=0, F_s=-2y/d forces y=0 and F_t=2(t-x)=0; if z=1, F_t=-2(x-y c/d) forces coordinate relation of B, while F_s fixes s=y/d. Converse holds because powers of actual A(t0),B(s0) reduce to (t-t0)² and (s-s0)².

F uniformly separately semiconcave on compact K (quadratic coefficients 1-z and z bounded above). By the lemma, for product nonatomic μ×ν almost every φ=0 parameter has EVERY minimizer on A(t) or B(s). Hence exact inequality
 (μ×ν){φ=0} <= μ(T_K)+ν(S_K)-μ(T_K)ν(S_K).
This is sharp for arbitrary compact parameter subsets T,S (at least one nonempty), by K={A(t):t∈T} union {B(s):s∈S}, whose minimum is min of squared distances in each applicable coordinate. In particular any compact K disjoint from the two infinite original lines has φ=0 product-nonatomic measure zero, without semialgebraic, smoothness, dense-on-support, absolute continuity or Sard assumptions. This strictly extends the prior fixed-support result; it does not say the zero set is empty or lower-dimensional pointwise.

## Arbitrary changing added stocks: strong original-grid negative theorem

Let A_i=A(t_i), B_j=B(s_j) be increasing samples with m_n+1 and l_n+1 labels respectively in fixed compact intervals, m_n,l_n→∞. Assume maximum adjacent gap on both lines tends to zero, and empirical measures of interval midpoints converge weakly to non-atomic μ,ν. No density regularity, uniform min spacing or comparable m_n/l_n needed below provided added count L_n=O(min(m_n,l_n)). In particular m_n,l_n=Theta(N), L_n=O(N) suffice.

For each adjacent pair of A labels and adjacent pair of B labels, their four true ordinary empty sphere contacts define an original grid cell. Add an arbitrary changing stock of at most L_n distinct new sites (no coincidences with any old label or one another). These may have arbitrary coordinates, supports, dependencies, and be chosen adaptively with n. Original A/B sites unchanged. A grid sphere is retained if all added sites are on or outside its surface (no strict interior); enriched if at least one added boundary contact. Then

 #retained enriched original grid cells = o(m_n l_n).

This allows ANY fraction of original cells to be discarded, not only few. In particular linear additions cannot create a quadratic family of retained five-contact triangular-bipyramid spheres from this actual fixed-support original quadratic grid. It does not bound arbitrary new Delaunay cells or moving/perturbing the old line sites; it is not a global cyclic extremality proof or H(16,3) closure.

### 1. Exact spheres and uniform bounded relevance

For adjacent midpoint parameters t,s and gaps a,b, the actual grid center is C_grid=(t,(s-ct)/d,(1+t_i t_{i+1}-s_j s_{j+1})/2), radius²=||C_grid||²-t_i t_{i+1}. Its power
 Q_grid(p)=F(t,s,p)-[(1-z)a²+z b²]/4.
On each old line it restricts to product of the two consecutive root factors; all other old labels strictly exterior; four contacts affinely independent. Let h_n be max old gaps→0. Since old t_i,s_j stay in fixed compact intervals and d>0 fixed, all grid centers and radii have uniform bounded norms, and all their closed balls lie in one fixed closed Euclidean ball of radius R0. Choose R=R0+1 and ignore extra labels outside B(0,R): strictly exterior to every grid sphere, cannot affect retention or enrichment. No boundedness assumption on the supplied extra positions needed.

### 2. Far additions: Hausdorff subsequence and product-null minimum envelope

Fix ε>0. Split relevant added labels into those at distance >=ε from A∪B and the rest (near some line). Denote the finite far set K_n. We claim the fraction of retained original grid cells with at least one far boundary contact tends to zero. If contrary, pass to subsequence with positive target fraction; K_n nonempty there. Each lies in fixed compact ball and at distance >=ε from closed union of lines. By compactness of nonempty compact subsets in Hausdorff distance (e.g. finite-net diagonal argument / Blaschke selection in compact metric space), pass further to K_n→K. K nonempty compact and still distance >=ε from lines.

At any targeted retained cell, ALL far labels have Q_grid>=0 and at least one far label has Q_grid=0; this holds regardless of removing near labels because retention against all implies against far subset. Take any convergent subsequence of target midpoint parameters and contact label, which has full compact subsequence. Formula above converges uniformly to F on compact ranges, and Hausdorff convergence approximates every label p in K by some p_n in K_n. Hence at limiting parameters F>=0 on ALL K and zero at one p∈K. The closed compact zero set Z={min_K F=0} in parameter rectangle contains every such limit. Since K disjoint lines, product measure μ×ν gives Z zero by measured envelope law, even if K fractal. Thus eventually all such targets lie in each given closed ε'-neighborhood of Z (otherwise a compact convergent subsequence outside contradicts). Empirical midpoint product measures weak→μ×ν; Portmanteau bounds limsup of the positive fractions by μ×ν of each such closed neighborhood, tending to 0 as ε'↓0. Contradiction. This proves far contribution zero for each fixed ε, without requiring the entire original changing support to have a prescribed limiting shape.

### 3. Near-line additions: uniform local mass and at most two zeros in other axis

For a relevant added label p within ε of A, let a0=A(x) be its nearest point on A (parameter x). Since p bounded, a0 bounded uniformly, as are old parameters. F(t,s,a0)=(t-x)^2. Uniform Lipschitz constant of F in physical p on this compact range, and power correction O(h_n²), show at ANY zero contact cell (retained or not)
 (t-x)^2 <= C (ε+h_n²).
Likewise p within ε of B gives same inequality for s and its physical orthogonal-projection parameter on B (x c+y d). Thus zero-contact row choices lie in window radius r_n(ε)=O(sqrt ε+h_n).

For fixed p and row i, Q_grid across column index j has the form constant plus
 z s_j s_{j+1} - (y/d)(s_j+s_{j+1}).
The feature chain (u_j,v_j)=(s_j+s_{j+1},s_j s_{j+1}) has strictly increasing u and consecutive secant slopes s_{j+1} strictly increasing. A nonconstant affine functional of that chain has at most two entries of any prescribed common value: if coefficient on v nonzero it is strictly convex/concave in ordered u, with three equal values impossible; if coefficient v=0 and u nonzero it is strictly monotone. If both coefficients zero then z=0,y=0, so p lies exactly on A, and Q_grid(p)=(x-t_i)(x-t_{i+1}); zero forces p equal an old A endpoint label, prohibited. Thus any distinct p has at most two zero-contact columns at every row. With one/two columns the bound automatic. Exactly symmetric row bound for p near B: row coefficients (1-z), -(x-y c/d) both zero imply p exactly B, requiring duplicate old B endpoint for zero. Therefore a p within ε of A can be zero in at most 2 times the number of row midpoints in its window; near B symmetric. This crucial bound counts zero contact even on cells discarded by arbitrary other extras.

Uniform local mass fact: if empirical probabilities μ_n on compact interval converge weakly to nonatomic μ, then
 lim_{r↓0} limsup_n sup_x μ_n([x-r,x+r])=0.
Proof otherwise choose r_j→0, subsequence n_j→∞ and centers x_j with mass bounded below. Centers can be taken in fixed enlarged compact interval since windows must meet support. Pass x_j→x; for any δ>0 the shrinking intervals eventually lie in [x-δ,x+δ]. Portmanteau bounds limsup mass by μ([x-δ,x+δ]); δ↓0 gives μ({x})=0, contradiction. Same ν. For fixed ε, r_n(ε) eventually <=C' sqrt ε (unless ε=0, not needed). Thus number of distinct retained enriched cells due to near-A labels divided by m_n l_n is <=2(L_n/l_n)*sup_x μ_n([x-r_n,x+r_n]); near-B bound <=2(L_n/m_n)*analogous ν. Both prefactors bounded by hypothesis. Taking limsup first n→∞ then ε↓0 makes their sum tend to zero. Combined with separately vanishing far fraction for each fixed ε, proves full theorem. Multiple zero labels on one cell only cause overcount, harmless.

## Exact finite controls

verify.py uses independent rational actual old sphere centers/radii, constructs arbitrary changing near-line labels by rational rotations of genuine old contacts about selected sphere centers, far-generator labels by rational reflections on old spheres. Full exact physical power test for every added site vs every grid cell, compare to tangent correction, verify coordinate window inequality with explicit Lipschitz bound, at most two zero entries in each row/column (and degenerate duplicate-zero cases absent), and local mass counts. Actual data have many excluded old cells, positive retained enrichment and deliberate many genuine exact contacts, not a trivial no-touch test.

Native exact PASS 9 stocks, 3 different fixed rational skew angles, 313 arbitrary rational extra labels, 1,176 actual old grid cells, 1,158 excluded, 7 retained enriched, 314 distinct zero incidences, 50,980 exact powers, 628 near-window tests. All actual labels and zero cell lists recorded. The asymptotic theorem follows by proven measure/compactness argument, not finite counts. Raw replay split into ordered chunks in manifest. No user-level mathematical closure claim beyond the original-grid architecture.
