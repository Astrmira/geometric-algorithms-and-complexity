# Sharp graph-size tradeoff for rank-cutoff navigation on low-dimensional queries

For n labelled affine score functions on a real query space, rank by (score, fixed label order), and let 1≤s≤n/2 be an integer stopping rank. A cutoff rank-halving graph must have an outgoing neighbor of rank ≤floor(R/2) for EVERY query and source of rank R>s; no guarantee required once rank≤s. Greedy navigation thus reaches a label in the exact top s in O(log(2+n/s)) improving steps.

We prove the following sharp worst-case edge bounds, simultaneously for Euclidean sites in arbitrary ambient space with query restricted to the specified affine flat:

    query dimension k=1 or 2: Θ(n log(2+n/s));
    query dimension k=3 or 4: Θ(n²/s).

Upper works for arbitrary affine score functions; lower is realized by actual rational Euclidean stocks. For fixed k≥5 the elementary bounds Ω(n²/s) and O_k((n²/s) log(2+n/s)) remain (and the generic shallow cutting construction below gives another possibly weaker bound). We do not assert exact higher-dimensional cutoff law. At s=1 this extends/reproduces the previously proved dimension wall. For practical interpretation this is a graph navigation rank-approximation tradeoff, not a metric-distance approximation or a claim about all ANN index designs.

## 1. General shallow-cutting upper, without downward-cell assumption

Use the classical Matoušek shallow cutting theorem in arrangement dimension d=k+1 (sites are affine graphs z=h_i(x)). For a parameter t∈[1,n], it gives a cutting of the set of points of level≤t with O((n/t)^{floor(d/2)}) constant-complexity cells, each interior intersecting O(t) planes. Constants depend on fixed d; relevant theorem is Jiří Matoušek, *Reporting points in halfspaces*, Computational Geometry 2(3), 169–186 (1992), https://doi.org/10.1016/0925-7721(92)90006-E. The general size theorem is also stated in the introduction §1.2 of Chan–Tsakalidis, *Optimal Deterministic Algorithms for 2-d and 3-d Shallow Cuttings*, SoCG 2015, https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SOCG.2015.719 (they give optimal deterministic hierarchy for d=2,3). These are the known geometric ingredients, not new claims here. Take t scales growing by constant factor from s+1 through n, rounding and appending trivial whole list as needed.

In higher dimension the cutting cells need not be downward prisms. We use the following simple list augmentation, which removes that restriction. Retain only full-dimensional cells whose interior contains a point of level≤t. For each retained cell C, define list L_C as the union of:

1. planes intersecting the interior of C (O(t) conflicts);
2. planes lying strictly below EVERY point in the interior of C.

Any noncrossing plane has constant sign on the open convex cell, so this definition is well-defined; there are at most t planes in group 2, because the interior contains a shallow point of level≤t. Thus |L_C|≤O(t). If z is an interior point of C, **every plane strictly below z belongs to L_C** (it either crosses C or is below all interior). This explicit augmentation is what makes the upper valid for standard shallow simplices, and does not rely on a potentially unavailable high-dimensional downward cutting. Boundary-only conflicts need not be counted.

For each L_C, take a constant-size strong epsilon-net of its labelled coefficient vectors for halfspace ranges in R^d, with epsilon depending only on fixed d and the cutting constants. Add directed edges from every label in L_C to every net label other than itself. The strong VC net existence is the standard Haussler–Welzl epsilon-net theorem, https://doi.org/10.1007/BF02187876. At each scale the total arcs is

    O(t (n/t)^{floor((k+1)/2)}).

To verify navigation, first consider strict score order at query x and source rank R>s. Choose first t≥R, so t≤B R for constant geometric ratio B. Point (x,z) with height strictly above source score and below next score has level R. If necessary move query slightly inside its open strict-order region and choose z to avoid all finitely many cutting boundaries, preserving level R and every rank. The covered shallow point now lies in the interior of a retained full-dimensional cell, whose list contains all top R including source. The top floor(R/2) is a halfspace trace in coefficient space (use threshold between that rank and next); its fraction in L_C is at least R/3 divided by O(t), a uniform positive constant. Net contains a member of that trace, distinct from source, whose outgoing edge was added. This proves correct rank-halving above cutoff.

For affine ties or degenerate planes use exactly the finite-representative perturbation of the preceding low-dimensional theorem: one query from every equality-arrangement face, choose small intercept label perturbation respecting all old strict comparisons and ordering ties, then smaller generic perturbation; graph property at these strict representatives transfers to all original real query orders. Thus the lexicographic guarantee is fully deterministic in its rank semantics, not an average or high-probability result.

Sum edge bound by scale. For k=1,2, floor((k+1)/2)=1, so O(n) per scale and O(n log(2+n/s)) total. For k=3,4 that exponent is2, so O(n²/t) per scale and geometric sum O(n²/s). The construction is algorithmic using standard shallow cuttings and constant halfspace nets; we claim no sharp preprocessing time for the high-dimensional augmented lists (even checking all below-plane signs per cell gives deterministic polynomial work). For k≤2 one can retain the earlier efficient downward-cell primitive and its generic build bound. The graph edge bound concerns the output itself, not intermediate memory or wall-clock search cost.

For any fixed k≥5, a simpler additional upper is one global strong epsilon-net of all n coefficient vectors for halfspaces, epsilon=s/(3n). Its size O_k((n/s) log(2+n/s)); connecting each source to it directly hits every top floor(R/2) for R>s. This gives the stated logarithmic-factor upper without higher cutting complexity. No exact matching lower here asserted.

## 2. Sharp low-dimensional lower with cutoff

Take n consecutive integer sites on a line, Euclidean score squared distance, labels increasing coordinate. For any source i in the first quarter of the stock and integer t with i+2t≤n−1, query x=i+t (index sites 0,...,n−1). Source i has total rank R=2t: exactly 2t−1 strictly closer integers, and the one equal-distance right tie i+2t has larger label. The first t labels lie in [i+t/2,i+3t/2] if t even.

Choose initial even t0=2 ceil((s+1)/4), so 2t0>s, and geometric scales t=t0·4^j as long t≤3n/8−O(1) to stay in the stock for these sources. For all sufficiently large n and s≤n/2 at least one scale exists; there are Ω(log(2+n/s)) such scales uniformly in the given range (small n can be absorbed into constants). Each scale is legal R>s, and the displayed target intervals are pairwise disjoint (next lower bound i+2t exceeds previous i+1.5t). Thus each of Ω(n) sources requires that many distinct outgoing neighbors. This proves Ω(n log(2+n/s)). Embedding the line in a query plane gives the same lower.

## 3. Sharp quadratic-over-cutoff lower by physical microclusters

Put g=floor(n/s)≥2. Begin with g labelled rational Euclidean base sites in ambient four and a three-dimensional affine query flat, as in the independently proved quartic rank-dimension wall. At each ordered pair of distinct base labels A,B there is a finite rational query witness where group B's base site ranks first, A second, all strict; their explicit monic quartic construction and tiny rational radius approximation give this exact order. 

Replace every base site by s distinct rational sites in a sufficiently small cluster around it. Because all ordered pair witnesses are finite and strict, choose the perturbations so the entire ordering between clusters at each witness is unchanged. This is possible by continuity of the actual Euclidean squared distances and their positive minimum inter-base margin; rational perturbations densely exist. For explicit realization, the fourth coordinates of the original rational base sites are positive by the chosen large common offset. Add distinct tiny positive rational multiples of a common δ to that coordinate within each cluster, making its members distinct and even strictly ordered at the query flat. If L is strictly bounded as needed, choose δ so every squared intercept change is smaller than a quarter of the minimum original witness score gap. All queries have zero extra coordinate, so this margin control is direct. The remaining n−gs labels, if any, are distinct rational sites placed sufficiently far from the finite witness query stock that none can outrank any clustered site at any of these witnesses. For example take sufficiently large fourth coordinates with zero first three, increasing by one; all witness scores and distances are finite.

At any ordered witness (A second, B first), the s labels of cluster B are exactly ranks1,...,s, then all s members of A have ranks s+1,...,2s. Thus for EVERY source vertex in A, R>s and top floor(R/2) lies wholly in B. Its graph must contain at least one outgoing edge into cluster B. This target cluster is disjoint from all other target clusters, so every vertex in the gs clustered stock needs at least g−1 distinct outgoing arcs. Forced total at least

    gs(g−1) ≥ n²/(8s),

since gs≥n−s≥n/2, and g−1≥g/2≥n/(4s). This proves Ω(n²/s), for all 1≤s≤n/2, including s small or comparable to n/2. Rankings can be strict at the witnesses, so no tie-order loophole. 

The same lower works if the query space is four-dimensional: either allow the same data in ambient four and use the original three-flat as a restricted witness subset of the queried whole four-space, or embed into a larger affine/ambient space. For k≥5 embed as well. Even ordinary ambient-three Euclidean stock admits a constant-factor quadratic-over-cutoff lower via the two-skew-line base witnesses: take g base points split almost equally across two lines, cluster each into s distinct rational copies, and preserve every ordered cross-side strict witness. Each clustered source must have an outgoing neighbor in each opposite-line target cluster, giving Ω(n²/s) by the same counting. No full directed complete base graph is needed for the constant-factor lower.

## 4. Interpretation and scope

These are exact worst-case tradeoffs for the local navigation requirement (every source whose current total rank exceeds s must have a direct edge to the top half of that rank, for every permitted query). The top-s terminal rank is an actual global rank bound, and paths need O(log(2+n/s)) improving edges. For s=1 we recover the sharp line/plane versus 3D wall; at larger s this gives a concrete theoretic memory-versus-terminal-rank law. Edge count does not bound every vertex degree, query score evaluations, wall-clock search, or recall at a fixed metric distance. Other graph search semantics, approximate distance guarantees, and distribution-specific indexes are not subject to these lower bounds merely by being ANN systems.

