# Low additive energy on a bounded-degree full-affine-target actual source

**Method boundary, not an algorithm lower bound.** C3, 2026-12-28. Pure analytic construction; no instance data, no new lift generation, and no tuning. This is a strict complement to the prior signed active-normal mass-capture/Green–Tao conditional fixed-gap solver. It reuses the positive proper-three-color source and equal-occurrence compiler already proved in the C3/Graph/NAV work on affine recourse and true target width. The construction below explains why neither high weighted additive energy nor a constant active coefficient mass on a logarithmic-rank span is a universal YES property. The family is deliberately an easy YES; nonlinear recourse is available.

## 1. Exact logical binary chart and full target affine hull

Let G=(V,E) be a connected simple bipartite graph with n vertices, e edges, and fixed maximum degree Δ. For each vertex p and c in {1,2,3}, a logical Boolean variable x_{p,c} denotes choice of color c. For each edge pq and color c, a logical slack x_{pq,c} is distinct. The rows are

    x_{p,1}+x_{p,2}+x_{p,3}=1  (one row per vertex),
    x_{p,c}+x_{q,c}+x_{pq,c}=1  (three rows per edge).

There are M=n+3e rows and 3(n+e) logical variables, all used. The occurrence count d_i of a vertex-color variable is deg(p)+1, and that of an edge-color slack is 1. Hence 1≤d_i≤Δ+1 and sum_i d_i=3M. A Boolean solution is precisely a proper three-coloring with its unique slack completion. Since G is bipartite, such solutions exist.

Use the odd chart x_i=1+h_i over GF(2). Every exact Boolean target belongs to it. The vertex row imposes h_{p,1}+h_{p,2}+h_{p,3}=0 and allows two independent bits at p. The edge rows set h_{pq,c}=h_{p,c}+h_{q,c}. Thus the homogeneous odd chart has exactly 2n free bits, grouped in two-dimensional vertex blocks. The three vertex normals are the three distinct nonzero forms on each block; the three slack normals on pq are their equal-color sums across the two endpoint blocks. With G simple, **all** these 3(n+e) normal labels are distinct and nonzero. A vertex normal uses exactly one block, an edge normal exactly two. At most 3(Δ+1) labels meet any fixed block.

The real exact equations also have nullity 2n: first solve each independent vertex sum and then each distinct edge slack. This rank equality is not inferred from the binary chart.

In a genuine proper coloring the phase at a vertex is one of the three nonzero elements of its GF(2)^2 block. The affine hull of all genuine target phase vectors is the entire 2n-dimensional chart. Indeed, fix one shore to a common nonzero color phase c; every vertex on the other shore can independently choose either of the other two nonzero phases. Their difference is c. Vary c over the three nonzero phases to obtain both independent directions at every vertex on that shore in the span of target differences. Exchange the roles of the shores. All 2n coordinate directions are thereby obtained. Consequently no nontrivial affine equation can be imposed on all the true logical targets.

## 2. Exact actual positive cubic compiler and its canonical signed cost

For completeness, implement the prior equal-occurrence cloud as follows. Repeat each logical row three times, using a distinct clone for every occurrence in every copy. There are 9M clone materials and 3M payload rows. For each logical variable i of occurrence d_i, choose a connected cubic bipartite multigraph with d_i vertices on each shore and 3d_i edges. Such a graph exists for all d_i≥1: take two copies of the identity matching and one cyclic-shift matching, with the cyclic shift on the d_i positions (for d_i=1 the three edges are parallel). Identify its edges bijectively with the 3d_i clones of i. For each graph vertex create two fresh private materials a,b and three actual rows (clone,a,b), one per incident edge.

Every clone is used in its payload row and one equality row at each endpoint. Each private material is used in three equality rows. All actual rows have three distinct materials. Different equality rows in a single group have different clones; different groups have distinct private pairs; payload rows have no private materials and distinct occurrence clones. Thus every actual material and row has degree 3 and the incidence inventory is proper (no duplicate row scope). There are sum_i 2d_i=6M groups, 12M private materials, and 18M cloud rows. Hence precisely N_0=21M materials and the same number of rows. It is connected because each clone cloud and the logical incidence graph are connected.

In any odd assignment all three equality rows in a private group imply equal clone bits; connectedness of the cloud synchronizes the 3d_i clones. The private pair sum is 1−x_i over GF(2). For every logical odd phase, the canonical choice a=1−x_i, b=0 makes all cloud rows exact-one as *integer* equations. It has minimum possible private weight conditional on the clone value, and it is available independently in every group. Therefore its actual odd weight is

    W = sum_i [3d_i x_i + 2d_i(1−x_i)]
      = 6M + sum_i d_i x_i.

Every logical target admits this canonical exact physical completion. Conversely any physical exact assignment yields a logical target. The canonical restriction preserves existence, not every private completion; never confuse its logical affine hull with the unpinned larger physical affine hull. Over both R and GF(2), synchronizing the clones and solving the private pair sum leaves one independent private split per group, so the unpinned nullity is 2n+6M in either field.

For any complete actual odd word, the number Q_3 of count-three rows satisfies Q_3=(3W−N_0)/2 by degree counting. Under the canonical restriction, put χ_a(z)=(-1)^{a(z)} for the true normal a and phase z. Then x_i=(1+χ_a)/2, and substitution gives exactly

    Q_3 = 3M/4 + sum_{a in T} (3d_a/4) χ_a.

Here T is the entire distinct logical normal dictionary just described. In particular **no signed coefficient cancellation occurs**. All active coefficients are positive and between 3/4 and 3(Δ+1)/4, and the total active absolute mass is 9M/4. The normalized distribution used by the earlier additive-energy solver is therefore

    μ(a)=d_a/(3M),  p=max_a μ(a).

Since M=Θ(n) for bounded Δ and n≥2, p=Θ(1/n). This computation uses true physical multiplicities, not a hypothetical uniform change of objective.

## 3. Universal low mass on bounded-rank spans, and small weighted additive energy

Let U be **any** binary linear subspace of rank at most k in the 2n-dimensional normal space. Choose an independent basis of the set T∩U (of its span; no need to span all of U). The basis has at most k labels, each using at most two vertex blocks. Their union of block supports has size at most 2k. Every captured label in T∩U is a sum of these basis elements, hence zero outside those same blocks. Counting labels incident with at least one of the at most 2k blocks gives

    |T ∩ U| ≤ 6(Δ+1) k,
    μ(U) ≤ 6(Δ+1) k p.

In particular for k=O(log N_0), the mass is O(log n/n), tending to zero. The bound is coordinate invariant as a statement about subspaces of the normal space: use of the vertex blocks is merely its proof. It holds even if U is acquired by an arbitrary exact method.

For a normal z≠0, choose a vertex block v where z has nonzero projection. In every ordered representation a+b=z with a,b in T, at least one of a,b meets v. The other is uniquely determined by z and the chosen one. There are at most 3(Δ+1) possible choices for that one in either position. Therefore the number r(z) of ordered representations of z is at most 6(Δ+1). For z=0, distinctness of labels gives r(0)=|T|. Consequently the ordinary unweighted additive energy satisfies

    |T|² ≤ sum_z r(z)² ≤ [1+6(Δ+1)] |T|².

For the weighted law, define ρ(z)=sum_{a+b=z} μ(a)μ(b). Then ρ is a probability distribution on the ambient normal space, ρ(0)=sum_a μ(a)^2≤p, and for every z≠0, ρ(z)≤6(Δ+1)p². Thus

    E_μ = sum_z ρ(z)^2
        ≤ p² + 6(Δ+1)p² sum_{z≠0}ρ(z)
        ≤ [1+6(Δ+1)] p².

It follows that E_μ/p=O(1/n). This proves simultaneous failure of both constant-ratio weighted energy and constant-logarithmic-rank mass capture on the same growing true YES family. Low energy here is not merely a consequence of choosing an independent dictionary: the dictionary includes every vertex plane and every edge/color equality plane, with genuine ternary dependencies across the graph's full connected incidence. In particular the obstruction survives on the bounded-degree bipartite high-girth source graph family used in the prior affine-recourse theorem, and also on the bounded-degree subdivided-expander source graph used in the true-width theorem. A growing connected bounded-degree bipartite family alone suffices for these two inequalities.

## 4. Accepted exact-repeat high-girth lift and limitations

The earlier C3 deterministic cyclic rank-preserving logarithmic-girth lift theorem applies to connected proper square cubic base inventories, giving polynomial-size exact-GF(2)-repeat lifts. Its archived proof is

    dot-research/np-bpp/2026-12-28T0255Z/proofs/
    c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md

Only that established exact-repeat property is needed here. In an accepted L-sheet repeat lift, every binary odd phase is pulled back from the base (the all-one odd reference repeats as well), and every exact base target repeats to a true exact lifted target. The canonical restriction can be imposed on base private coordinates and then repeated. Its labels retain the same logical dictionary and coefficients multiply by L; the normalized μ, p, and E_μ are unchanged. N=N_0 L is polynomial in N_0, so log N=O(log n), and the mass/energy bounds still tend to zero. No fixed-gap soundness of this lift is claimed. The base equal real/binary nullities and repeated kernel give equal real repetition as well by rank comparison, but the low-energy statement itself needs only GF(2).

This is a limitation of **one proposed global structural sufficient condition**, even after the known harmless private split projection, not an obstruction to other algorithms or to computing a proper coloring on this family. Its bipartite coloring can be written down without conditioning on any phase. In fact prior C3 work gave nonbranching low-degree nonlinear same-shore conditional linear block elimination on exactly this logical chart; it recovers a solution despite full true affine span, affine-recourse barriers, and low mass capture. The family therefore motivates nonlinear rather than affine or additive-energy-only structure discovery. It does not falsify the earlier conditional solver, whose premise is intentionally measured on target-containing charts. Nor does this addendum make any general NP containment, high-girth source promise implication, or empirical assertion.
