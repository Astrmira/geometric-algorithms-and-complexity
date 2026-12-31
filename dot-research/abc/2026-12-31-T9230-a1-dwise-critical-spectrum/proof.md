# A1: exact d-wise bad-query projection certificates and finite critical λ spectrum

## Setting and claims

Let P be a finite stock in R^d, fix source s, and write p=p_original−s≠0 for another site. For each candidate outgoing neighbor v define its progress vector

    w_v = (v_original−s)/(||v_original−s||²+η),

with fixed η≥0 a squared strict progress margin (η=0 is ordinary strict nearest-neighbor improvement). The closed region where none of the purchased outgoing neighbors U gives such a strict improvement is

    C_U = intersection_{v∈U} H_v,
    H_v = {x : 2 x·w_v ≤ 1}.

It always contains 0, and C_empty=R^d. A query z with x=z−s is a sink precisely when x∈C_U for this definition of strict progress. For λ>1, the source violates the λ-nearest guarantee relative to target p iff x belongs to the open Apollonius ball of center a_λ(p)=λ²p/(λ²−1) and squared radius R_λ²(p)=λ²||p||²/(λ²−1)² (same algebra in all dimensions). This is the framework of A1-A3-plane-external-lambda-sink-inversion-DP, but the following geometric projection identity holds in arbitrary dimension, independently of any plane graph assumption.

We prove:
1. For each fixed target p and λ, the entire purchased row's external bad-ball coverage has an exact witness subset of at most d outgoing neighbors.
2. The **distance slack itself** is an exact maximum over ≤d-neighbor bundles, not just a yes/no Helly certificate.
3. The worst approximation factor for that target is an exact minimum over such bundles, capping factors below 1 and treating ∞ correctly.
4. For rational input and fixed d, the factor **squared** of each bundle has a rational or quadratic algebraic value (or ∞); this yields a finite exact critical-factor table for any candidate graph family.
5. The dimension d bound is sharp in true ANN query geometry, even for η=0 and λ=2. For d=2 it exhibits genuine pair synergy, not singleton submodularity.

## 1. Exact d-wise projection

More generally let C_U be a finite intersection of nonempty compatible closed halfspaces u_i·x≤b_i in R^d. For any center a, define D(U)=dist(a,C_U) and C_empty=R^d. Then

    D(U) = max_{S⊆U, |S|≤d} D(S).                 (1)

Monotonicity gives D(S)≤D(U). For the opposite direction, let x* be the unique Euclidean nearest point to a in the closed convex polyhedron C_U. If a is feasible, D(U)=0 and (1) is immediate with S empty. Otherwise a−x* lies in the nonnegative cone of the outward normals of constraints active at x*. Here is a direct justification: if that vector did not belong to the finitely generated closed cone of active normals, separation would give a direction y satisfying u_i·y≤0 for every active constraint and (a−x*)·y>0. For small positive step along y all inactive inequalities have slack and active ones remain feasible, while squared distance to a strictly decreases, a contradiction. Conic Carathéodory gives a representation

    a−x* = sum_{i∈S} α_i u_i,  α_i≥0,  |S|≤d,

using only active normals. This follows by eliminating linear dependences among generators with positive coefficients until at most d linearly independent remain. If y∈C_S, then u_i·(y−x*)≤0 for all such i. Hence (a−x*)·(y−x*)≤0, and expanding ||y−a||² proves x* is also the nearest point in C_S. Thus D(S)=D(U), establishing (1). The witness need not be unique, and active normals may have ties or degeneracies; no general position is required.

In the ANN setting choose a=a_λ(p). The purchased row guarantees that no bad-query sink lies in the p ball iff D(U)≥R_λ(p). By (1) this is equivalent to existence of S⊆U, |S|≤d with D(S)≥R_λ(p). Equivalently the open bad ball is entirely covered by those ≤d purchased strict-improvement halfspaces (the complements of H_v). Equality is coverage, because the bad ball is open. The projection distance gives an exact margin as well, not only a hitting predicate. In particular in R² each target can be certified by one or two actual outgoing edges, and the distance of the row's non-improvement cell to its bad-ball center is a maximum over such singleton/pair projection distances. This is a source/target geometric certificate, not a MIPS retrieval performance claim.

## 2. Worst λ identity, including ∞, station queries and the lower cap

Define

    f_p(x) = ||x||/||x−p||  for x≠p,
    f_p(p) = +∞,
    Λ_p(U) = max{1, sup_{x∈C_U} f_p(x)}.

The lower cap 1 is essential: a bounded non-improvement region around the source might have per-target supremum strictly below 1, whereas a nearest-neighbor approximation factor is never below 1 once the source itself is among candidate stations. The source query x=0 has per-target ratio zero for p≠0; if the query equals the target p then ratio is ∞ and correctly signifies a non-improving bad station query. Supremum rather than maximum is the definition, since unbounded query directions can approach factor 1 at infinity.

If p∈C_U (including its boundary), Λ_p(U)=∞. If p∉C_U, closedness gives δ=dist(p,C_U)>0, and for x∈C_U, triangle inequality bounds f_p(x)≤1+||p||/δ, so the factor is finite. For any finite λ>1, Λ_p(U)≤λ iff C_U avoids the open bad ball centered at a_λ(p). By (1) that holds iff Λ_p(S)≤λ for some S⊆U of size≤d. Since the set of such bundles is finite,

    Λ_p(U) = min_{S⊆U, |S|≤d} Λ_p(S).             (2)

Indeed both extended-real sides are at least 1 and have exactly the same comparisons to all finite λ>1. The endpoint 1 follows by taking the lower limit of those comparisons; the case ∞ follows as well (or directly since p∈C_U implies p∈every C_S). Formula (2) deliberately does *not* claim equality of uncapped suprema below 1, because the open-ball representation used λ>1.

For a graph with outgoing neighborhoods U_s, define its worst certified approximate-sink factor as the maximum over all sources and all real queries where that source is a sink, of distance to the source divided by true nearest-site distance, interpreted as 1 at a source's own site (that query is already nearest) and ∞ for a sink at another zero-distance station. For a fixed x in C_s this ratio is max(1,max_{p≠s} f_p(x)), including the stated conventions. Taking suprema over x and maxima over finitely many p commutes. Consequently the graph factor is exactly

    Λ(G) = max_{s∈P} max_{p≠s} min_{S⊆U_s, |S|≤d} Λ_{s,p}(S),       (3)

with 1 for a stock of at most one site. This is the requested full exterior λ-sink property for strict progress. It says nothing about the number of greedy steps, beam quality, memory layout or approximate MIPS comparisons.

## 3. Sharp genuine ANN example (all d required, pair synergy)

Take source s=0, d candidate purchased neighbors v_i=2 e_i for the coordinate unit vectors (ordinary η=0), and another real target site

    p=(3/2,...,3/2),    λ=2.

Then H_i={x_i≤1}. The p bad ball has center (2,...,2) and squared radius d. Projection to all d halfspaces is the point (1,...,1), distance squared d exactly. Thus the open bad ball does not hit C_U (tangent only). If any one neighbor is omitted, the remaining intersection has squared projection distance at most d−1, strictly less than the radius squared, and its bad query region is not covered. Every selected neighbor v_i is itself an actual target, whose bad ball is covered by its own strict progress halfspace (since λ>1), so U is a genuinely feasible full source row for the stock {0,2e_i,p}. This is a sharp **d-wise witness requirement within this purchased row**; it is not a claim that the global minimum over all possible neighborhoods must have size d (one could also allow p itself as a neighbor).

For d=2, the p-coverage indicator for U has value 0 at each singleton and empty set, and value 1 on their pair. Thus the per-target external bad-ball coverage objective is not submodular (adding the second edge has gain 1 after the first edge, but gain 0 from empty). This is an actual continuous-query geometry counterexample to a naive singleton-gain assumption, not a lower bound on all feasible graph-selection algorithms.

## 4. Exact critical values of a fixed bundle

Suppose rational input, with η rational and U a bundle of at most d actual neighbors. For simplicity write C=C_U. If p∈C, the critical factor is ∞ as above. Otherwise the capped supremum is finite, and if >1, it is attained in C: the function is continuous there and f_p(x)→1 as ||x||→∞, so a value strictly above 1 gives a compact superlevel region containing a maximizer. Define the squared ratio g(x)=||x||²/||x−p||² on C; its denominator is nonzero.

Let x* attain the maximum squared ratio >1. Let A be its active halfspace set. It lies in the relative interior of the face defined by these active equalities, so derivatives vanish along all directions in their affine nullspace L (small movements in either direction satisfy every inactive constraint, which has slack). It suffices to choose a linearly independent subset of the active equalities spanning the same affine space: consistency ensures the dependent right-hand sides are automatically implied.

For any consistent independent equality subset, let y_0 be the orthogonal projection of 0 onto the affine space, and let p_L be the orthogonal projection of p onto its linear direction space L. Both are rational by solving the rational Gram linear systems for the normals. Every point in that affine space is x=y_0+z with z∈L, y_0 perpendicular to L. Write p=p_L+p_⊥. Then

    N(z)=||z||²+||y_0||²,
    D(z)=||z−p_L||²+||y_0−p_⊥||²,
    g=N/D.

At a relative stationary point with g>1, derivative in L yields

    (D−N) z + N p_L = 0.

Because N>D, this forces z to be a scalar multiple of p_L. If p_L=0, then z=0 and the only possible such point on this face is y_0. If p_L≠0, it lies on the rational affine line x=y_0+t p_L. This argument includes a zero-dimensional face (p_L=0) and the empty active set (whole ambient space). It uses stationarity in the actual affine hull, not an unjustified unconstrained maximum in the ambient space.

Enumerate all independent active-equality subsets of the ≤d halfspaces, including empty, hence at most 2^d. For each one:
- If p_L=0, test feasibility of y_0 in the whole C and, if feasible, its rational squared ratio.
- Otherwise intersect the rational line y_0+t p_L with all inequalities of C. Its feasible parameter domain is an interval with rational endpoints or unbounded ends, possibly empty or a singleton. On it g(t) is a quotient of two rational quadratics with identical positive leading coefficient ||p_L||². Its denominator is strictly positive because p∉C. The derivative numerator has degree at most two (the cubic terms cancel). Evaluate all feasible finite endpoints and real stationary roots in the interval; for an identically zero derivative the ratio is constant, and any rational feasible t gives it. An infinite endpoint contributes limiting ratio 1. Empty intervals contribute nothing.

Take the maximum of these values and 1. Every finite candidate is a feasible query, so none exceeds the true capped maximum. If true capped maximum exceeds 1, its maximizer is included in some face-line calculation by the stationary argument, proving equality. Finite endpoint values are rational; a stationary root has degree≤2 over Q, and its ratio value lies in the same field (rational operations, denominator nonzero). Therefore the critical **factor squared** Λ_p(S)^2 is rational or quadratic algebraic, unless ∞. The factor itself is the nonnegative square root of this value and need not always have degree≤2. For fixed d all enumerations, rational Gram arithmetic, quadratic root isolation and value comparisons have polynomial bit complexity. The values may be represented by a defining polynomial of degree≤2 and an isolating rational interval, with exact equality/comparison, or by explicit radical expressions with sign-aware arithmetic.

### A genuine irrational critical factor

In the plane take source 0, unique purchased neighbor v=(2,0) (η=0), so C={x_1≤1}, and a distinct target p=(2,1). Since p is outside C, the maximum >1 is on the boundary x_1=1; the empty-active-set case has no interior maximum >1. On the boundary, parameter t=x_2 gives

    g(t) = (1+t²)/(1+(t−1)²).

Its derivative numerator is −2t²+2t+2, with positive root φ=(1+√5)/2 giving the maximum, equal to φ²=(3+√5)/2; the other root gives smaller value and both infinite limits equal 1. Thus Λ_p({v})=φ exactly. This true geometric critical value is irrational, so an exact threshold solver should not assume the critical factors lie on rational parameter grids.

## 5. Finite spectrum and exact budget decision

For each source s, each other target p, and each candidate outgoing subset S of size≤d, build the table of the preceding critical squared factor, including 1 and ∞. With at most N−1 candidates per source this has O(N^{d+2}) entries for fixed d. It is independent of the choice of bought graph. By (3), the squared worst factor of **every** such graph is one of these finitely many values (or ∞, or the trivial 1). The table is a reusable graph-independent certificate of external-sink worst quality: the factor of any purchased graph is evaluated by a max over p of a min over its contained bundles, without re-solving an unrestricted continuous query optimization. Every selected bundle witness has actual dimension-limited size. For d=2, candidate table size is O(N^4) over all sources/targets, and each table entry involves at most four face subsets.

For rational graph-price budget B and a class of graphs whose minimum price at a specified factor is exactly solvable, the following finds the best finite worst factor: sort the finite critical squared values, binary search for the smallest r with a feasible graph of price≤B at λ=√r. The minimum price is monotone nonincreasing as λ grows, since the allowed bad region shrinks and the graph class is fixed. Every actual graph's worst value is in the table, so if a finite budget-feasible graph exists, its best possible factor is attained at one of these values. If none is feasible, report that there is no finite guaranteed factor under the given budget. A graph which has an infinite worst factor times zero nearest distance at its own source is not confused with this: the ∞ case only arises from genuine bad sinks at another target site.

For the 2D unrestricted directed additive-arc problem of A1-directed-unrestricted-external-sink-weighted-row-DP, this is an exact polynomial budget-vs-worst-factor scheme for rational prices. For the 2D plane minimum-price problem of A1-A3-plane-external-lambda-sink-inversion-DP it uses the same subexponential or fixed-onion solver. At table value r=1 use the exact nearest open-halfplane test. For r>1 the center and squared radius formulas are rational functions of r=λ², while all progress inequalities remain rational for fixed η. Since r is rational or quadratic algebraic, the exact projection and cone tests in those 2D price solvers use arithmetic and sign comparisons in a fixed-degree number field (equivalently rational functions evaluated at an isolated quadratic root); this adds only polynomial bit complexity. Equality with an open bad-ball radius is accepted exactly. This is an exact finite critical-value scheme **only for classes where the corresponding graph-price operation is available**. The d-wise geometric table itself works in any fixed d, but we do not claim a polynomial graph optimization for arbitrary d or arbitrary coupled undirected prices. Euclidean-length budget exact comparison of sums of radicals is also not part of the rational-budget statement.

## 6. Reproducible exact controls and boundary

verify.mjs uses general-dimensional rational BigInt vectors and exact Gram linear systems for projections. For each polyhedron it independently certifies nearest points using feasible active equalities and nonnegative KKT multipliers, checks d-wise maxima across all bundles, and tests the ratio-face reduction at many rational squared thresholds against original Apollonius projection. The face-side threshold control is independent of root comparison: at threshold r>1, N(t)−rD(t) is a concave quadratic along the rational feasible line, so its exact maximum occurs at its rational stationary vertex clamped to the feasible interval; positivity is the strict bad-ball predicate. This checks the face-line restriction directly with exact rational arithmetic, including equality, without floating estimates of irrational critical values. The analytic derivative-root proof above supplies exact factor computation.

48 genuine integer stock/candidate banks (12 each in dimensions 2,3,4,5), 7,126 projection calls, 3,586 active-normal KKT checks, 1,392 bundle-distance comparisons, 5,630 exact face-line ratio threshold comparisons, 173 empty face-line intersections, 7,471 nonempty line-face tests, 204 point-face cases, and 15 exact equality thresholds. Sharp d-neighbor construction independently checked for each d=1,..,6. The golden-ratio example is bracketed by exact squared thresholds 13/5 (fails) and 21/8 (passes); the analytic derivative gives its exact value. 12,884 assertions overall. The finite controls are not performance benchmarks or claims about HNSW at production dimension. The exact source/target worst-factor table and geometry are not a statement about real query distribution, approximate-nearest-ranking recall, cost of graph traversal, or global undirected index optimization.
