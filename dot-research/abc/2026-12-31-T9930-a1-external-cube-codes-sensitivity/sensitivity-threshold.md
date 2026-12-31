# Cube external λ-sink first-degree plateau via Huang's hypercube theorem

Continue the exact center-source cube-corner stock Y_d and δ=1−λ^{-2} model of proof.md. Write S⊂Y_d for the selected neighbors and T=Y_d∖S for missing corners. Identify the corner graph with the d-dimensional binary hypercube Q_d. We establish a new relation between true external query feasibility and the maximum degree of the induced missing-corner graph. It yields the exact first drop in optimal degree in every dimension d≥5. This is about one particular geometric stock, not a general sensitivity conjecture or unrestricted ANN behavior.

Assume d≥5. Define δ_1=8(d−2)/d², the Hamming-radius-one onset λ_1=d/(d−4); below δ_1 every corner must itself be selected. For 0≤r≤d−1 define

G_{d,r} = (4/d) [1+(d−4)/(2+√(4+(d−r)(d−4)))].

Then G_{d,0}=δ_1 and G_{d,r} strictly increases with r. For 1≤r≤d−1 with 2d−r≥8 also put

F_{d,r} = 16(2d−r−4)/[d(4d−3r)].

This is another lower threshold used below.

## Theorem 1: true query directions controlled by local missing degrees

For a missing sign corner s, let r be its number of missing one-bit neighbors (degree in Q_d[T]). If r≤d−1, then all external query directions maximizing the full cube support at s are covered whenever δ≥G_{d,r}. Conversely, whenever a missing s has at least r unselected one-bit neighbors, with 1≤r≤min(8,d−1), admissibility requires δ≥G_{d,r}. More generally the same situation implies δ≥F_{d,r} when 2d−r≥8. The necessary thresholds use actual realizable weighted query directions, not merely a corner-probe surrogate.

Consequently, for integers 0≤r≤7 with r+1≤d−1, throughout the interval [G_{d,r},G_{d,r+1}) the admissibility condition is exactly

**maxdegree(Q_d[T])≤r.**

If α_r(Q_d) denotes the maximum cardinality of an induced subset of maximum degree at most r, the actual geometric optimum on that interval is precisely

D_d^{cube}(λ) = 2^d−α_r(Q_d).

This exact combinatorial reduction covers more than just the initial plateau. It does not assert that α_r itself is known in every case.

### Weighted single-neighbor geometry

For any unit direction u choose its maximizing sign corner s and normalized coordinate weights w_i=|u_i|/W, W=sum |u_i|; zero signs can be chosen either way. Put H=h_Y(u)²=1/[d sum_i w_i²] and z=min_{selected y}sum_{i:y differs from s}w_i. If s is selected then z=0 and direction is covered. The exact threshold from proof.md can be rewritten as

required δ ≥ H g(z),   where g(z)=8z(1−2z) if 0≤z≤1/4, and g(z)=1 if z≥1/4.

Indeed active bad directions require z≤[1−√(1−δ/H)]/4≤1/4, which for z≤1/4 squares without sign reversal to δ≥8H z(1−2z); for z≥1/4 the only way to cover is absence of bad radii, δ≥H (at z=1/4 consistent). Inactive directions satisfy the displayed condition automatically. The function g is nondecreasing, including the constant branch.

If missing corner s has r missing one-bit neighbors, the other m=d−r≥1 one-bit neighbors are selected. For r=0, min coordinate weight≤1/d, and H≤1, so all directions require only δ≤g(1/d)=δ_1. Suppose 1≤r≤d−1. Let a be the mean weight on the m selected one-bit coordinates and b=(1−ma)/r the mean weight on the missing one-bit coordinates. Then z≤a (some selected singleton has weight at most their mean), and Cauchy yields

H≤1/[d(m a²+r b²)] = r/[d(md a²−2ma+1)].

For 0≤a≤1/4 the sufficient scalar bound becomes

δ_req ≤ [8r/d] · a(1−2a)/(md a²−2ma+1).

The derivative of the rational function on the right has sign m(4−d)a²−4a+1, with sole positive root

a_0=1/[2+√(4+m(d−4))].

It satisfies 1/d≤a_0≤1/m and a_0<1/4 for d>4,m≥1; the first two inequalities follow from m≤d and comparison of the square root with m−2, whose squared difference is mr≥0. The root is the interior maximum unless r=0 handled separately. If a≥1/4, use required δ≤H instead; H decreases as a moves above 1/d, so this branch is at most H(1/4), equal to the first-branch value at a=1/4 and dominated by the maximum at a_0. Thus the sufficient bound for all allowed a is the exact expression G_{d,r}: writing σ=√(4+m(d−4)), the first-branch value at a_0 is 4r/[d(σ+2−m)] = 4(σ+m−2)/(dm), using σ²−(m−2)²=mr. Rationalizing gives the displayed G formula. It reduces to δ_1 at r=0 and increases strictly when m decreases because d>4.

### Necessary weighted witnesses using any r missing coordinates

Suppose now s has at least r missing one-bit neighbors. Choose exactly r such coordinates and assign them equal lower weight b; assign every other coordinate equal higher weight a. Normalize by ma+rb=1 with m=d−r. Every selected singleton mask lies among the high-weight coordinates. Every selected mask of size≥2 costs at least 2b provided b≤a, since s itself is absent and no low-weight singleton is selected. Thus z≥a whenever b≤a≤2b, independent of all more distant selected corners. The directional H bound above is now an equality because both groups are constant.

For r≤8 take a=a_0. We have a_0≥1/d, hence b≤a_0. Also a_0≤2b iff a_0≤2/(d+m). This inequality is equivalent to
4+m(d−4)≥(d+m−4)²/4,
whose difference after multiplication by four is r(8−r)≥0. Therefore the actual weighted query requires δ≥H g(a_0)=G_{d,r}, even if further missing one-bit neighbors exist in the high-weight group. The argument uses g monotonicity, so it does not require that any high singleton be selected. For a point having exactly r missing one-bit neighbors such a high singleton does exist, giving z=a_0 exactly. This proves necessity at the same threshold as the general sufficient bound when r≤8.

For arbitrary r≤d−1 choose a=2/(2d−r), b=1/(2d−r), the balance a=2b. Then z≥a as above. If 2d−r≥8, a≤1/4 and substituting weights gives the explicit lower threshold F_{d,r}. This lower does not assume r≤8. It is strictly increasing in r for d>6, since the derivative of (2d−r−4)/(4d−3r) is (2d−12)/(4d−3r)².

Every weight vector used is attainable by a true unit score direction u with sign s, by normalizing its nonnegative weights to Euclidean unit length. A failed scalar inequality implies actual bad radii exist and some bad external ray point has no selected strict improvement, by the exact support criterion. It is not just a failure of sufficient centered cube containment.

### Exact interval reduction

If δ≥G_{d,r} and maxdegree(Q_d[T])≤r, every missing corner has a selected singleton and its own G threshold at most G_{d,r}, so all sign directions are covered. Conversely if δ<G_{d,r+1} and some missing corner has at least r+1 missing one-bit neighbors with r+1≤8, the constructed real direction fails. This proves the interval equivalence and cardinality reduction. At boundaries δ=G_{d,r} equality is sufficient for degree ≤r; the next interval begins there without a strictness ambiguity because bad radial endpoints are excluded.

## A sharper local upper when all missing-neighbor pair flips are selected

Suppose a missing s has r≥2 missing singleton coordinates, and every two-coordinate flip in these r coordinates belongs to the selected set S. There is at least one selected singleton (r≤d−1). If a,b are the two group means as above, we now have z≤min(a,2b): the singleton mean gives a bound, and averaging all C(r,2) selected pair flips in the missing group gives mean weighted cost 2b. Still H≤r/[d(md a²−2ma+1)].

If r≤8, the general sufficient bound G_{d,r} above is already necessary and exact. If r>8, the balance a_*=2/(2d−r) at a=2b is strictly below a_0 (by the same r(8−r) comparison). This case has d≥10 and a_*<1/4. For a≤a_*, min(a,2b)=a and the singleton upper function is increasing throughout this interval, because a_*<a_0. For a≥a_*, min(a,2b)=2b decreases and is at most a_*<1/4, while H also decreases because a_*≥1/d. The monotonicity of g therefore makes their product decrease. Thus the maximal directional requirement is exactly bounded above by its value at a_*, namely F_{d,r}. The earlier necessary weighted witness applies to every selected set with at least r missing singleton neighbors, so this is exact for such pair-complete local architecture.

Set
Φ_{d,r}=G_{d,r} for r≤8,
Φ_{d,r}=F_{d,r} for r>8 (where r≤d−1).
For d>8 these pieces match at r=8 because a_0=a_* at r=8; both are strictly increasing through their respective ranges (F requires d>6, automatic here). Thus Φ is increasing in r over 0≤r<d for every d≥5. It is a necessary local threshold whenever a missing point has at least r missing singleton neighbors (r≥1), and is sufficient for architecture with exactly r missing neighbors and all their pair flips selected (for r=0,1 the pairing condition is unnecessary/vacuous). These stronger sufficient bounds exploit actual two-change selected neighbors, not a generic max-degree-only condition for r>8.

## Theorem 2: exact first drop from half-sized selection, all d≥5

Let R=ceil√d. For every d≥5,

- at δ<δ_1, all 2^d corners are necessary;
- at δ≥δ_1, a parity half of the corners is always admissible (all missing vertices have every singleton selected);
- the first δ at which a selected set of cardinality strictly less than 2^{d−1} exists is exactly **δ=Φ_{d,R}**. The optimum is exactly 2^{d−1} on [δ_1,Φ_{d,R}), becomes strictly smaller at the endpoint, and remains no larger thereafter by monotonicity.

For d≤64, R≤8 so the exact endpoint is G_{d,R}. For d>64, the exact endpoint is F_{d,R}; the selected pair structure is essential to the matching upper. This is an exact all-dimensional first-drop theorem, not merely a bound on the onset.

For the lower use Hao Huang, *Induced subgraphs of hypercubes and a proof of the Sensitivity Conjecture*, Annals of Mathematics 190 (2019), 949–955, Theorem 1.1, https://doi.org/10.4007/annals.2019.190.3.6, https://arxiv.org/abs/1907.00847: every induced subgraph of Q_d on more than half its vertices has some vertex of degree at least √d, hence at least R. If a selected set has less than half, its missing set T has more than half. The necessary weighted threshold at a missing degree≥R gives δ≥Φ_{d,R}. This is a direct use of the sensitivity-theorem graph result, not a new proof of that theorem.

For the matching upper construct a missing set of exactly half plus one vertices with induced max degree≤R AND with all pairs of any vertex's missing singleton directions flipped into the selected complement. This has a simple explicit block-function construction, related to the standard sensitivity tightness examples. Partition d coordinates into R nonempty blocks each of size≤R (possible since R²≥d≥R). Let f(x)=OR over blocks of the indicator “every bit in this block is 1”. A one-bit flip changes f at at most R coordinates: if f=0, only a block having exactly one zero can turn on, contributing at most one coordinate per block; if f=1, only coordinates in its unique all-one block can turn it off, at most R (if several all-one blocks exist no single flip changes f). Define χ(x)=(-1)^{|x|+f(x)}. On a hypercube edge parity always changes, so χ stays constant exactly when f changes. Therefore each χ sign class has induced max degree≤R.

The larger χ class has exactly 2^{d-1}+1 vertices. Indeed sum_x (-1)^{|x|}=0, and f=1−product_blocks(1−A_block). For each block, sum_{x_block}(-1)^{|x_block|}(1−A_block)=−(-1)^{blocksize}; product factorization yields sum_x χ(x)=2(-1)^{R+d}. Thus imbalance is exactly two. Choose the larger class as T.

Crucially, every pair of distinct sensitive coordinates of f at any x jointly flips f as well: if f(x)=0, two such coordinates must be the unique zeros in two different almost-all-one blocks, and flipping both turns f to one; if f(x)=1, sensitivity requires a unique all-one block, and flipping two sensitive coordinates inside it destroys that block so f becomes zero. Two flips preserve the total Hamming parity, while f changes; therefore χ changes. For any missing x∈T its missing singleton directions are exactly the sensitive coordinates, and ALL of their two-coordinate flips are selected. This proves the stronger pair-complete local property, not just the degree bound.

Each missing corner in this construction has r≤R≤d−1 and actual directional threshold at most Φ_{d,r}≤Φ_{d,R} by the sharpened local upper. Thus δ≥Φ_{d,R} admits S of size half minus one, exactly matching Huang's obstruction across all dimensions. No assumption of a perfect square is needed. The branch transition at R=8 to R=9 is geometric: before then the worst singleton-imbalance optimizer still costs no more than two low weights; thereafter the selected pairs cut that optimizer off at the balancing point. This construction achieves the new endpoint, but it does not in general establish the largest possible missing cardinality above half.

## Connection to the perfect-code plateau

For d=2^m−1 Hamming lengths, a perfect code has missing degree d−1 at every missing corner (one selected singleton pivot). When d=7, r=d−1=6≤8, the formula G_{7,6}=4(√7−1)/7 exactly agrees with the separately proven perfect-code external-sink threshold. More generally, below the radius-two onset ordinary perfect code cardinality is achievable only after its separate F-based threshold for d≥15. These are distinct plateaus: the half-sized parity selection's first possible improvement, and the much smaller perfect-code covering bound's eventual exact attainability. We do not claim the intervening α_r graph extremal values where they are not known.

## Scope

This identifies exact low-r local thresholds, pair-complete thresholds, and sharp changes in the optimal degree of a *single centered full cube-corner stock*. It illustrates a genuine cross-domain bridge from external nearest-neighbor geometry to sensitivity and induced cube extremals. It is not a claim about general high-dimensional point stocks, rank contraction (different semantics), all-source graphs, or HNSW/engine performance.
