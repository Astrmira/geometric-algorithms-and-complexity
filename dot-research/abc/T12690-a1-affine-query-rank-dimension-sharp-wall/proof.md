# Exact rank-halving graph dimension wall at query dimension three

The preceding affine-query shallow-cutting theorem established Θ(n log n) worst-case minimum edges for all-query, all-source exact rank-halving graphs when query affine dimension is one or two, even with arbitrary ambient data dimension.

Here we prove the sharp complementary lower: for query dimension at least three, the worst-case minimum is **Θ(n²)**. In fact arbitrary affine scores on three query dimensions can force the entire directed complete graph of n(n−1) arcs already by rank-two queries. These scores have a genuine Euclidean realization in ambient dimension four, with rational coordinates if desired. Even in ordinary Euclidean three-dimensional space with no extra coordinate, a true rational skew-line stock forces at least 2 floor(n/2) ceil(n/2) directed arcs.

This is a precise worst-case geometric obstruction to universal sparse **exact rank-halving** graphs. It does not prohibit approximate nearest-neighbor indexing, average-case graphs, graphs for restricted workloads, or sparse graphs allowing slower exact navigation.

## 1. All-pair affine score construction: cyclic quartic support

Take n distinct real parameters t_i. Define affine score on x∈R³ by

    f_i(x)=t_i^4+x_1 t_i+x_2 t_i²+x_3 t_i³.

For any pair i≠j, the monic quartic

    P_ij(t)=(t−t_i)^2(t−t_j)^2
            =t^4+c_3 t³+c_2 t²+c_1 t+c_0

is nonnegative for all real t and has zeros exactly at these two parameters. At query x=(c_1,c_2,c_3), scores f_i,f_j tie for strict global minimum (the constant c_0 is irrelevant), and all other scores are strictly greater. A sufficiently small perturbation of x_1 breaks the pair tie because t_i≠t_j, and does not disturb their strict separation from every other label. The two signs of perturbation realize each possible strict order: i rank1,j rank2 and j rank1,i rank2.

A rank-halving graph at a source of rank two must have an outgoing arc directly to the unique rank-one label. Therefore both arcs i→j and j→i are forced, for every distinct pair. This is the maximum possible n(n−1) directed arcs. No other property of the graph or navigation rule was used.

Geometrically the coefficient points (t,t²,t³,t⁴) form a neighborly moment-curve configuration; the quartic construction is an explicit lower-support certificate rather than an invocation of general polytope theory. All these exposure normals have last coordinate positive and fixed to one, which is crucial to realizing them as affine query scores.

For query dimensions larger than three embed the same queries in a fixed three-dimensional affine subspace, with unused query coefficients zero. The same lower applies.

## 2. True Euclidean realization on a three-flat in ambient four

The affine scores above can be realized by actual squared Euclidean distances to sites in R⁴, restricting queries to q=(x,0). Take sufficiently large common C such that

    R_i=C+t_i^4−(t_i²+t_i⁴+t_i⁶)/4>0

for all labels. Set

    p_i=(-t_i/2,-t_i²/2,-t_i³/2,sqrt(R_i)).

Then the actual distinct sites satisfy

    ||q−p_i||²=||x||²+C+f_i(x).

The common query term has no effect on rankings. Thus every strict ordered rank-two witness is realized by true Euclidean distances. This proves exact n(n−1) requirement for ambient dimension four and query dimension three, not only abstract affine maps.

### Exact rational realization with logarithmic bit size

If desired, all sites and all witnesses can be rational with explicitly controlled strict margins. Take integer t_i=i (1≤i≤n). At unperturbed pair query each nonpair quartic value is a positive integer ≥1. Perturb x_1 by ±η, η=1/(4n). For every other label and either pair member, the score difference stays ≥1−η(n−1)>3/4; the pair difference is at least η. Choose integer

    C=n⁶+n⁴+n²+1.

Then R_i>0, 4R_i integer, and sqrt(R_i)≤C+n⁴+1. Choose even integer M=64 n(C+n⁴+1). Replace the last coordinate by

    r_i = floor(sqrt(M² R_i))/M.

The inside M² R_i is a positive integer. This is a rational exact site coordinate using integer square root, not a numerical float construction. Since 0≤sqrt(R_i)−r_i<1/M,

    0≤R_i−r_i²<2sqrt(R_i)/M≤1/(32n)=η/8.

Hence changing the intercept of each score by r_i²−R_i changes any pair difference by at most η/4 (in fact η/8 by one-sidedness), preserving its exact strict order at all finite rational witnesses. All other labels still strictly worse. Site and query coordinates have O(log n)-bit numerators and denominators (fixed-degree polynomials in n and one integer square root). Thus the lower is a finite physical rational Euclidean example, without relying on exact irrational comparison or degeneracies.

## 3. Unweighted ordinary 3D Euclidean quadratic lower

For completeness, an even simpler different construction yields quadratic edge necessity in ambient and query dimension both three. Partition n distinct labels into two groups of sizes A=floor(n/2) and B=ceil(n/2). Use points

    p_a=(a,0,0),   a=1,...,A;
    q_b=(0,b,1),   b=1,...,B.

These are two skew perpendicular lines. For any cross pair (a,b), use query

    x=(a,b,z),   z=(a²−b²+1)/2.

Distances to p_a and q_b are respectively b²+z² and a²+(z−1)², equal by choice of z. Every other p_(a') has extra (a'−a)²≥1; every other q_(b') has extra (b'−b)²≥1. Thus the chosen pair are the only tied nearest sites. Perturb z by ±1/8: the difference of the two selected squared distances changes by ±1/4, while the within-line strict gaps remain exactly the same. Consequently both ordered strict rank1/2 witnesses hold. At least 2AB different directed arcs are forced. Coordinates and witnesses rational and bit length O(log n).

The trivial complete graph upper gives Θ(n²) worst-case size even in ordinary unweighted 3D Euclidean geometry. Extending the same stock into a larger query flat preserves the obstruction.

## 4. Consequence: the sharp dimension wall

In the rank definition used by the preceding line/plane theorem (lex total scores, with strict witnesses here), all-query exact rank-halving graph size in the worst case is:

- arbitrary affine query line or plane: Θ(n log n) edges, with logarithmic greedy hops;
- query dimension three or larger: Θ(n²) edges, already forced by rank-two cases, even with truly Euclidean distances.

Dimension zero is degenerate fixed-query ranking (one can attach all labels directly to its nearest), not included in the wall statement. The quadratic lower for dimension≥3 is independent of ambient dimension inflation: it already occurs for actual query dimension3 with ambient3 (constant-factor quadratic) or ambient4 (exact full directed complete graph).

Thus the small-query-dimension ANN navigation phenomenon is not governed solely by ambient vector dimension or the existence of approximate nearest indexes; it exhibits a sharp combinatorial transition at the first dimension supporting dense pairwise nearest configurations. It specifically concerns the stronger *every source, every query, rank halves in one edge* property. We do not infer that general high-dimensional greedy graphs or practical approximate indexes require quadratic size.
