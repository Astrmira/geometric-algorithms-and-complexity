# A1: Sharp all-query projection-box uncertainty, tail-norm metadata and exact near-cutoff read bound

2026-12-31. Companion to `A1-quantized-projection-box-exact-cosine-hull`. This packet establishes a minimax geometric statement and a safe exact-score continuation bound, not a production index modification or benchmark.

## 1. Sharp box-only minimax radius

Fix a coordinate subspace of dimension 0≤m<D. Let B be a finite closed projection box with nonempty intersection with the closed unit ball. Put z0=clip(0,B), a²=||z0||²≤1 and R²=1−a², interpreting z0 as a full vector with zero omitted coordinates. Let U_B be *all continuous real unit vectors* whose projection lies in B. For any z∈B, coordinatewise z0_i z_i≥z0_i², since a coordinate interval containing zero has z0_i=0 and any other interval has a fixed sign. Therefore every u∈U_B satisfies
[
u\cdot z_0\ge a^2,\qquad \|u-z_0\|^2=1+a^2-2u\cdot z_0\le R^2.
]
Choose a unit vector e in the nonempty omitted coordinate subspace. Both u+=z0+Re and u−=z0−Re are genuinely unit and have the required projection. Their distance is exactly 2R, even if R=0. Thus the diameter of U_B is exactly 2R and its Euclidean minimum enclosing-ball radius is exactly R, with center z0. When R>0 that center is uniquely forced by the two antipodal points at distance 2R; when R=0 the set is the singleton z0.

For every unit query q, the true real cosine q·u lies within q·z0±R. Conversely, take q=e: the two compatible directions yield +R and −R. Consequently the maximum (over unit queries) width of the sharp continuous box-only score interval is exactly 2R. The worst absolute error of the proxy q·z0 is R, and no deterministic proxy (even an arbitrary query-dependent scalar function of the box metadata, not merely a linear vector proxy) can have smaller worst error: for q=e it cannot be within less than R of both +R and −R. This sharpness is a statement about the continuous unit-vector ambiguity set; finite-f32 or further metadata may restrict it.

### Cheap directional cap bound

If a>0, U_B is contained in the spherical cap c·u≥a centered at the unit axis c=z0/a. For unit query q let α=q·c. The largest score in the full cap is
\[
M(\alpha)=
\begin{cases}
1,&\alpha\ge a,\\
a\alpha+R\sqrt{1-\alpha^2},&\alpha<a.
\end{cases}
]
For the second case, decompose q along c and its orthogonal complement. On slice c·u=t, the largest possible score is αt+√(1−α²)√(1−t²), which is maximized at t=a for α<a and t=α if α≥a, by the same cosine-angle identity or differentiation. Endpoints α=±1 follow by continuity/direct inspection; the full cap formula is also valid at a=1. If a=0 we may use [-1,1] for the cap. The two-sided cap interval [-M(−α),M(α)] contains the exact box interval and is no wider than the enclosing-ball score interval after intersection with [-1,1]. It uses only O(m) basic arithmetic plus scalar square roots. The tighter O(m log m) clipping sweep in the preceding box packet can be reserved for unresolved rows; all stages must be outward rounded when used numerically.

## 2. Optimal equal-precision coordinate choice for the box radius

For the actual nonzero unit direction u, let G=2^t, h=1/G for integer t≥0. For each retained coordinate, record the sign and k_i=floor(G|u_i|), with 0≤k_i≤G. Decode to the interval [k_i/G,min((k_i+1)/G,1)] with the recorded sign (at zero either sign can be used). This is a toward-zero-magnitude lower bound even when the actual negative value is exactly a grid boundary. The minimum-norm projection energy is
[
a^2=\sum_{i\in S}(k_i/G)^2.
]
For exactly m retained coordinates at a common precision, this sum is maximized by taking any m largest |u_i|, since floor(Gx) is nondecreasing for x≥0. Hence that choice minimizes the sharp all-query **box-only** ambiguity radius R among all m-coordinate choices with this code convention and precision. The optimum is weak, not necessarily strict: ties in actual magnitudes or quantized lower magnitudes leave interchangeable choices. If the quantized magnitudes across a replaced cutoff differ strictly, the replacement strictly lowers captured energy. Exact support IDs are retained as metadata; the optimum is for the box-only bound, not a claim that the larger information set including the top-m selection rule has the same attained ambiguity diameter. Different precision budgets, rotated axes or arbitrary quantizers are not compared.

For finite binary32 raw data components B_i 2^−149, use exact integer norm N=ΣB_i². Compute k_i by binary searching integers [0,G] and comparing k_i²N≤G²B_i². Top magnitudes can be chosen by comparing |B_i|; no approximate normalized sort is needed. A plain encoding uses m ceiling(log₂D) coordinate-ID bits, m(t+2) sign/magnitude bits including k=G, and an additional vector-zero flag. This is a simple upper bound on storage (not a lower bound or optimal code). For m=0, the box has no coordinates and R=1. For a zero raw vector no normalized direction exists; use the separate kernel zero convention.

Let T_true² be the actual omitted energy Σ_{j∉S}u_j². The box-only radius satisfies
[
R^2=T_{true}^2+\sum_{i\in S}(|u_i|^2-(k_i/G)^2)
\le T_{true}^2+2h\sqrt m .
]
Indeed |u_i|−k_i/G<h (or zero at exact boundary), |u_i|+k_i/G≤2|u_i|, and the sum of m retained magnitudes is at most √m. Thus even a small true omitted energy need not give a small box-only uncertainty at fine precision: the loss in energy is first order in h and the radius takes a square root.

For p∈(0,2), a normalized vector with (Σ|u_i|^p)^{1/p}=A has sorted magnitudes |u|_(j)≤A j^−1/p. For top m≥1,
[
T_{true}^2\le A^2\frac p{2-p}m^{1-2/p},
]
by comparing the tail sum to the integral from m to infinity. This is a deterministic compressibility-based bound, not a claim that arbitrary high-dimensional embeddings are compressible.

## 3. A tail norm code removes the square-root-grid penalty

Store, optionally, an extra dyadic upper bound T≥T_true. Let `mid` be the interval midpoint projection, extended by zeros; let h_i be the actual interval width (h_i≤h). Then for every actual direction obeying the box and tail code,
[
\|u-mid\|^2\le T^2+\frac14\sum_i h_i^2\le T^2+\frac{m h^2}{4}.
]
The orthogonal components contribute separate squared errors, so the cross terms vanish. For a specific unit query q=(w,q_perp), the direct directional score error is at most
[
\frac12\sum_i |w_i|h_i + \|q_{perp}\|T.
]
One can intersect these bounds with the previous cap and exact box-hull bounds. No assertion of sharp minimax radius with the extra tail constraint is needed.

The top-m selection rule itself gives an additional free safe tail bound whenever m≥1. If U_i is the magnitude upper endpoint of each retained interval, then every omitted |u_j|≤min_{i∈S}|u_i|≤min_i U_i. Therefore
[
T_{top}^2=\min\{1,(D-m)(\min_i U_i)^2\}
]
is a valid squared upper bound. Use the smaller of this, an optional stored T², and 1. Only use this deduction when the retained support is guaranteed top-m; arbitrary sparse feature sets may not satisfy it.

The extra stored code can be built exactly: with N above and N_tail=Σ_{j∉S}B_j², store j=ceil(2^{t_T} sqrt(N_tail/N)), computed by binary search on [0,2^{t_T}] with comparison j²N≥2^{2t_T}N_tail. Then T=j/2^{t_T} is outward, with T_true≤T<T_true+2^−t_T except equality at exact grid points (and exact zero stored for a zero tail). It uses t_T+1 unsigned bits in this simple format. The true support/precision and tail code must refer to the same actual version of the vector.

### Real sharp gap family

Take the finite f32 raw vector b=(3,4,0), choose m=2 coordinates (the first two) and t a positive multiple of 4. Since 2^t≡1 mod 5, the toward-zero encoded projection lower endpoint is z0=(1−h)(3/5,4/5). Hence R²=2h−h² exactly. For the omitted-axis query e3, the *box-only* tight interval is [−sqrt(2h−h²),+sqrt(2h−h²)]; these extreme unit directions are feasible continuous directions for the projection box but do not have the actual zero tail. Adding the one exact-zero tail code forces score 0 for that query, while for every unit query the midpoint proxy radius is at most h/√2, since both retained bins have width h. This is an actual raw finite-vector example exhibiting the potential sqrt(h) versus h uniform-error orders, not just a generic loose inequality. The constant distinction does not require low data dimension; extra omitted zero coordinates can be appended.

## 4. Safe exact-score continuation bound (not a floating identity)

Use the separate pinned f32 packet and its explicit finite-value, dimension and IEEE guard conditions. Let E64(D) bound the difference between real cosine and the actual widened clamped pre-cast TriviumDB score at the pinned commit. A mathematically certified cosine interval [L,U] gives inclusive engine-score interval [RN32(clamp(L−E64)),RN32(clamp(U+E64))], using exact ties-to-even and the kernel's zero convention. Unsupported dimensions, nonfinite input, guard failure or stale metadata cannot certify rejection; actual scoring/fallback is required. 

A uniform proxy radius e (for example min of the box R and midpoint radius, using the matching center) yields an engine-score interval width at most 2e+2E64(D)+2^−24 when the real endpoints are converted exactly. The final 2^−24 is twice the maximum RN32 absolute rounding error 2^−25 for clamped real scores in [-1,1]. If endpoint computation uses additional outward brackets instead of exact algebraic comparisons, include their additional slack; e.g. center bracket width η and upward radius error ≤η add at most 3η. Arbitrary asymmetric tighter geometric intervals may instead use their actual inclusive width. For all subsequent tests, use the actual resulting stored bounds rather than an idealized width.

Given an exact eligible finite set F with stable distinct IDs, sort ranking keys by larger score and then smaller ID. Assume each row i has conservative inclusive actual-score bounds [l_i,u_i], with exact known singleton scores when l_i=u_i. To output exact sorted top k (and scores), process unresolved rows in descending optimistic key (u_i, −ID_i). Maintain the exact known top-k heap. Stop once k scores are known and the best unresolved optimistic key cannot improve the known kth exact key. Handle empty F and k>|F| by returning the appropriate exact list; for k=0 no reads. This procedure is ordinary branch-and-bound over data whose ranking is already defined; it does not generate eligible rows or promise cheap access to F.

Let θ be the true kth exact score for 1≤k≤|F|, with its true tie-break key. Every read of a genuine nonwinner i must have an optimistic key strictly better than the true kth key. Before all true winners are known, there is an unresolved winner with optimistic key at least its own true key and hence at least the kth key. The row selected has optimistic key at least that large; distinct IDs prevent equality for a different losing label. After all true winners are known, the stopping test itself enforces this requirement. Thus for each loser read,
[
\theta-s_i\le u_i-s_i\le u_i-l_i .
]
So the total number of exact row-score reads is at most the number of nonsingleton true winners plus the number of nonwinners whose actual score is within their own interval width of θ. The tie-aware optimistic key condition may reduce this upper further. In particular a loser separated by more than its individual width is never fetched. Known singleton rows have no scoring reads; the bound above may count extra tied singleton losers but remains safe. The correctness of the stopping rule follows because every unresolved true key is bounded by its optimistic key.

This deterministic count bound directly applies to the sidecar intervals (or their intersection with other independently correct score bounds). It does not assume independent score uncertainty, unlike an offline certificate-optimality statement. Scores and IDs of exact winners remain certified, not replaced by approximate scores. The bound excludes all metadata construction/scan/sort/heap costs, query predicate generation, actual storage costs beyond the code estimate, and hardware/runtime behavior. The margin distribution may make the bound vacuous. No claim of sublinear exact ANN in arbitrary dimension or any product integration is made.

## 5. Independent physical and arithmetic controls

Run `node replay.js` and compare `data.json`. BigInt rational/radical operations test the directional cap formula for actual vectors against the containing ball, exact quantized magnitude energy and true tail containment, and every size-m support subset of 350 finite raw integer data banks (16,377 subsets). The actual top-m lower energy always attains the enumerated maximum. The deterministic Pythagorean family is checked for t=4,8,...,40, including exact omitted-axis extrema and exact-zero tail.

The additional 160 exact top-k score banks contain 3,029 rows; 2,534 nonzero-query/data comparisons emulate the actual pinned widened scoring sequence in JS and test outward intervals from the radius theorem and tail cap. Zero and identical-vector controls are explicit. All rankings reproduce exact score/ID order and satisfy the loser-read condition. There are 1,036 score reads, of which 334 are nonsingleton true winners, and 702 nonwinners, versus a conservative 1,491 near-margin nonwinner allowance from 2,549 available losers. There are 1,048 singleton score rows and 41 banks needing no reads. This is a synthetic arithmetic/control bank, not a latency or real-data performance experiment; the score emulator is not compiled Rust.

All controls together: 89,158 assertions, 2,894 actual direction/tail-bound checks (including the 10 fixed examples), 1,663 cases where the midpoint/high-tail bound is sharper than the box radius and 17 where the top-derived tail upper further tightens the optional stored bound. The mathematical theorem, not the finite numerical run, supplies the all-query minimax and read-count guarantees.
