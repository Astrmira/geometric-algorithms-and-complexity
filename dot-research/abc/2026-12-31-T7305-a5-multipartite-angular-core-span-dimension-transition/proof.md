# A5 — Sharp multipartite angular margin and a core-span dimension transition

## Model and new scope

Use true distinct equal-radius unit sites in a shared Euclidean ambient space. Prescribe a complete multipartite angular association: within any part, all distinct vectors have inner product at most a=1/2−γ; across distinct parts all inner products are at least b=1/2+γ. For γ>0 these are true strict coverage/noncoverage margins of the equal-radius single-source comparison. This generalizes the two-part equal-radius model in the main A5 records. We keep **all pair associations**, not merely preserving optimizers or row representatives. Part sizes are at least two in the general margin statement, avoiding coincident singleton-label endpoint issues.

Consider at least two parts of sizes n_1,…,n_s≥2. Put
 A_n(γ)=a+(1−a)/n.
For group centroid μ_g, ||μ_g||²≤A_{n_g} by the within-group bounds; across parts μ_g·μ_h≥b. Cauchy therefore gives b²≤A_{n_g}A_{n_h}. The A_n decrease with n, so the strongest condition is the one for the two largest part sizes. Conversely if that condition holds, all pairs of groups satisfy it. Give every part a centroid sqrt(A_n)e on a common unit axis e, and independent mutually orthogonal regular-simplex contrasts v_i with norm² 1−A_n, sum zero, and mutual inner products −(1−A_n)/(n−1). The actual group vectors sqrt(A_n)e+v_i are unit, their within dot is (n A_n−1)/(n−1)=a, and their across dot is sqrt(A_n A_m)≥b. All are distinct since A_n<1 for n≥2 and within/cross dots are strictly below one. Thus the unrestricted-dimensional maximum γ is the unique root b²=A_{n_max}A_{n_second} in (0,1/2) (strict monotonic decrease of the right and increase of left). This is a straightforward full-table extension of the existing two-part centroid obstruction; we do not claim that centroid averaging itself is new.

The principal new subproblem concerns **minimum physical dimension at that very margin**, with c≥2 equal largest parts of size M≥3, plus one smaller part of size 2. The threshold then is
 a=(M−1)/(2M−1), b=M/(2M−1), γ=1/[2(2M−1)].
Let d0=1+c(M−1), T=sqrt((1+a)/2), s0=T−sqrt(b)>0.
Define
 H_M=b/(2M s0²)=(5M−2+2sqrt(2M(3M−2)))/(M−2)².

**Theorem.** The minimum dimension is either d0 or d0+1. If c<H_M, it is d0+1. If
 c≥ b/[2K_M s0²], K_M=2 floor(M/2),
it is d0. In particular, for even M this is a sharp complete dichotomy: d0 exactly when c≥H_M, otherwise d0+1. For every M≥9 and permitted c≥2, the minimum is d0 (including odd sizes). The only unresolved c thresholds in this packet are odd M=3 (26≤c≤38), M=5 (c=6), M=7 (c=3).

For even M=4 the threshold is c=9 (c≤8 costs an extra dimension); M=6 threshold c=4; M=8 threshold c=3. The result addresses how the small part can occupy a pre-existing span while retaining all full-table margins, rather than simply adding its own contrast dimensions.

## 1. Core geometry at equality

For each of the c dominant size-M groups the centroid norm² is ≤b. Every two such centroids have mutual dot≥b; hence equality in Cauchy forces each norm sqrt b and all share one centroid sqrt b e. Equality of all averaged within and cross inequalities forces *each individual* intra-core dot to equal a (distinct vertices of same group), and each cross-core dot to equal b. Write core vectors x_{g,i}=sqrt b e+v_{g,i}. Then each regular M-simplex of contrasts spans its own (M−1)-dimensional subspace E_g orthogonal to e and to every other E_h. Indeed the within contrast dot is a−b=−1/(2M−1), contrast norm² is a, and all cross contrast dots are zero. The core Gram therefore has exact rank d0 and every realization of it is congruent. The contrast frame in E_g satisfies
 sum_i (v_{g,i}·w)(v_{g,i}·w')=b (w·w')
for w,w'∈E_g: its Gram has contrast eigenvalue a+(b−a)=b and zero in the all-ones direction. One explicit realization is v_{g,i}=sqrt b (e_{g,i}−1_g/M) in disjoint M-coordinate blocks, which also proves the frame identity.

Extra dimension always suffices for the two small-part vertices: choose y,y'=sqrt b e±sqrt a z with z a unit axis orthogonal to the core. Their norms are one, every cross-core dot is exactly b, and y·y'=b−a=1/(2M−1)≤a. They are distinct from each other and from all core vectors. Hence the only question is whether these two vertices can be realized in the d0-dimensional core span without z.

## 2. Necessary bound within the core span

Suppose y,y' are realized in that span. Write y=t e+sum_g w_g, y'=t' e+sum_g w'_g with w_g,w'_g∈E_g. Average each across-core inequality over a core group: sqrt b t≥b and similarly for t'. Thus t,t'≥sqrt b. Put s=t−sqrt b, s'=t'−sqrt b. In fact s,s'>0: if t=sqrt b then every v_{g,i}·w_g≥0, and their sum is zero, so each score is zero and each w_g=0. This contradicts ||y||=1 because b<1. Same for y'.

For each dominant group, define simplex scores ξ_i=v_{g,i}·w_g, η_i=v_{g,i}·w'_g. They sum to zero, and full cross-core constraints give ξ_i≥−sqrt b s and η_i≥−sqrt b s'. Put α_i=ξ_i+sqrt b s≥0 and β_i=η_i+sqrt b s'≥0. Their sums are M sqrt b s and M sqrt b s'. Thus
 sum_i ξ_iη_i = sum_i α_iβ_i−M b ss' ≥ −M b ss'.
Divide by b using the exact frame identity to get w_g·w'_g≥−M ss'. Across all c orthogonal contrast spaces,
 y·y'≥tt'−c M ss'.
Since the small-part dot must be ≤a, necessarily c≥(tt'−a)/(M ss').

It remains to handle all asymmetric t,t', not merely a guessed antipodal configuration. From unit norms, Cauchy on residual parts gives
 y·y'≥tt'−sqrt(1−t²)sqrt(1−t'²)=cos(θ+θ'),
 θ=arccos t, θ'=arccos t'.
Both angles are in [0,π/2). Thus within dot≤a forces θ+θ'≥arccos a. Concavity/monotonicity of cosine on this range gives
 (t+t')/2≤cos((θ+θ')/2)≤T,
hence s+s'≤2s0. Now
 (tt'−a)/(ss')=1+sqrt b(1/s+1/s')+(b−a)/(ss').
All coefficients positive. The reciprocal-sum bound 1/s+1/s'≥4/(s+s')≥2/s0 and product bound ss'≤(s+s')²/4≤s0² yield
 c≥ (T²−a)/(M s0²)=b/(2M s0²)=H_M.
This establishes impossibility below the claimed threshold, with no symmetry assumption on the candidate y,y'. Since the core already forces rank d0 and an additional dimension suffices, the minimum then exactly equals d0+1.

## 3. Matching balanced-simplex construction

In each E_g choose the coordinate model above, with a vector p having K_M entries balanced +1/−1 (half each) and the remaining entry zero when M is odd. Hence p belongs to the zero-sum contrast subspace and ||p||²=K_M. Across all c blocks use the same such pattern (signs need not match physically). Put d=sqrt(b/(2c K_M)), and choose
 y=T e+d sum_g p_g,    y'=T e−d sum_g p_g.
Then ||y||²=||y'||²=T²+c K_M d²=T²+b/2=1. Their small-part dot is T²−b/2=a. Against any core vector the dot is sqrt b T ± sqrt b d p_i, which is at least b whenever d≤s0. This is precisely c≥b/(2 K_M s0²). These actual vectors have centroid components T>sqrt b, so neither is a duplicate of a core vertex, and d>0 ensures they are distinct. Every group constraint is satisfied at the global margin. They live entirely in the existing core span, so the minimum dimension equals d0.

For even M, K_M=M and the necessary and sufficient inequalities coincide. For odd M the given lower and upper thresholds may differ. An algebraic expression for H_M follows from T²−b=(M−2)/(2(2M−1)) and rationalizing s0. Since b decreases with M while s0 increases, b/(2(M−1)s0²) decreases. At M=9 its value is less than two (equivalently 387+270sqrt2<784, by squaring), so for all M≥9 the balanced construction works for every c≥2. The smaller exact even cases and the integer threshold windows for 3,5,7 are listed above and checked natively. No claim of sharpness within those remaining odd-case windows is made.

## 4. Exact physical controls

The replay uses exact rational arithmetic and exact squared comparisons of nonnegative square roots. For the core, coordinates are the displayed √b multiples of rational zero-sum block vectors with common unit-axis component. For the smaller group without new dimension, actual coefficients are T along e and ±d along balanced rational patterns. Their cross dot lower inequalities reduce to exact tests sqrt(b T²)−sqrt(b d²)≥b or weaker variants with score zero; the replay checks these by signs and squares without floating rounding. For the one-extra-dimension construction it checks true common-axis and new-axis dots. The core dimension and the coordinate-span sufficiency are also independently checked by rational coefficient span/rank: the core spans the entire e plus zero-sum block space, and the added vectors either remain there or contain a nonzero additional axis.

The finite controls cover M=3,…,25, necessary and sufficient c integer thresholds, 39 actual geometric stocks with 1,523 unit points, 39,851 full pair checks (36,844 core), 37 independent exact coefficient-rank controls, and six strict-below-threshold stocks realized using one additional dimension. In particular M4,c9 is verified in dimension28 (core 36 vertices and small pair), and M4,c8 cannot fit the pair in its core dimension by the general bound but admits an additional-axis realization. The proof covers arbitrary c and M under the stated quantifiers; finite controls do not purport to resolve the intermediate odd thresholds.

The main's equal-radius two-part margin and dimension results remain distinct. This theorem concerns ≥2 dominant parts and a further smaller two-point part, full association tables, and exact maximum margin; it does not determine arbitrary multipartite minimum dimension or describe optimizer-only rows.
