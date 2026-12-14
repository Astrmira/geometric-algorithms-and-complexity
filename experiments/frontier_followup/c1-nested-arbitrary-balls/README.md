# C1: all cross-node balls on separated nested cylinder digit tables

This addresses the geometric qualification in the last paragraph of [121](../../../notes/121_unbounded_digit_geometry.md). It uses **all open balls**, including spheres crossing many descendant boundaries. It does not impose a prescribed family of path queries.

Take a finite rooted tree with N≥2 leaves and depth D. Give every node's children any distinct cylinder digit sites of [120 §1](../../../notes/120_all_balls_on_digit_samples.md), independently per node (unbounded word lengths, radices, permutations, mixing positions, deletions). Place subtrees at their assigned sites bottom-up by sufficiently small positive similarities. Require each finished subtree in affine general position (no four coplanar, no three collinear); arbitrarily small generic displacements in the construction are allowed. The exact separation conditions below are finite and achievable. For L=log₂(2N), J=log₂(2L), the resulting sample P satisfies

    ∫₀ᴺ τ_r(P) dr = O(N L^{3/2} √J + N L log(2D)).

In particular for D=N^{o(1)} it cannot witness the full logarithm at every polynomial threshold, even along a subsequence of N. Indeed some integer r in each fixed [N^a,N^b], 0<a<b<1, has τ_r=O_{a,b}((N/r)(√(LJ)+log(2D))). Integrate against dr/r on the band with endpoints rounded inward and round the resulting threshold up. The theorem allows the local exact addresses to be quite nonuniform. It is not a bound for free points, poorly separated trees, or arbitrary perturbation sizes. A useful refinement replaces D by the average leaf depth, as the proof shows.

## 1. Uniform occupancy of arbitrary spheres and planes on the local data

Every nontrivial plane or sphere contains O(1) cylinder sites, **uniformly** in all digit parameters. Write x=C^{-4H}, y=T(v) with H and T as in 120. Including planes, the boundary equation is

    a x²+b x = G(y),    G(y)=P₂(y)/(1+y²),

where P₂ has degree ≤2. If G vanishes identically there are at most two sites unless all coefficients vanish, impossible for a nontrivial plane or sphere (the x² coefficient for a sphere is nonzero and 1, cos, sin are independent on the circle). If a=b=0 use distinct y. Discard the at most one site where both left terms are nonzero and within a factor two, by lacunarity of x. In each remaining dominance class the absolute left side is within a factor two of a constant times C^{-pH}, p∈{4,8}.

Ignore ≤2 numerator zeros. On O(1) classes the absolute right side is within factor 2^8 of λ|y−s|^q with fixed s real, λ>0, q∈{0,1,2}. Indeed take s the nearest real part of a complex root and compare each root distance to max(|y−s|,|s−root|), within factor two; split by the maxima and use the bounded denominator. Nonzero constant numerators need only q=0. The constant case costs O(1) sites by lacunarity. Choose T(t) closest to s among all output words. On |y−s|≤2|T(t)−s| one again has constant-factor variation or at most one site. Otherwise for the first differing output position j the exponent E is either B_j (mixing) or 3·3^c B_j (ordinary, digit c the lesser of the two). As in 120 §2,

    C^{-E}/4 ≤ |y−s| ≤ 4C C^{-E}.

Taking base C logarithms with C≥256, a boundary site in the class satisfies

    |pH−qE−u|≤10

for a class constant u. A fixed E costs O(1) sites since H are distinct integers. Distinct possible E are separated by ratios ≥3, using B_{j+1}=16·3^{m_j−1}B_j. It suffices to exclude two sites in a class with E≥1000, E'≤E/100.

In that case Δ=H−H'>0 and |pΔ−q(E−E')|≤20. At the highest differing input digit i,

    Δ=(3^z−3^α) B_i + e,   α<z,    |e|≤B_i/15.

If i<j, pΔ≤(8·16/15)B_j/16, too small. If i>j, pΔ≥4(2−1/15)B_i whereas qE≤6B_i/16, too large. For i=j mixing, pΔ≥4(2−1/15)B_j against qE≤2B_j, also too large. For i=j ordinary, Δ/(3^z B_i) lies in one of

    [2/3−1/45, 2/3+1/45], [8/9−1/45,1+1/45].

But q(E−E')/(p·3^z B_i) belongs to [0.99v,v] for v=(3q/p)3^{c−z}. All such intervals are at distance >1/20 from both bands (check exponents −4 through 4, with the rest farther by monotonicity). In the putative comparison p·3^z B_i≥(990−20)/(1+1/45)>900, so the error 20 is insufficient. This proves the occupancy assertion. Denote its absolute bound by B≥1.

## 2. Separation and reduction to full children plus halfspaces

For every local chart, take small disjoint closed neighborhoods of its sites. Choose them so **no** sphere meets more than B neighborhoods. Such neighborhoods exist: otherwise use a subsequence of shrinking neighborhoods and normalized sphere coefficient vectors (x²+y²+z² term, three linear terms, constant; unit coefficient norm). A nonzero limit vanishes on B+1 distinct sites, giving a sphere, singleton sphere or plane, impossible. Arbitrarily tiny charts with ≤B children cause no problem.

In each finished child subtree Y, all sufficiently large balls cut halfspace traces, counting the empty and full traces. Otherwise along a sequence of radii tending to infinity nontrivially splitting Y, the centers c diverge and (||c||²−r²)/(2||c||) is bounded. Pass to limiting normal and intercept in the divided power test. Away from the limiting plane all signs are fixed, and on it there are at most three affinely independent points by general position. Their prescribed signs can be realized by an arbitrarily small affine perturbation, proving the assertion. This large-radius property holds uniformly on a small open neighborhood of that finite configuration by the same sequential proof.

At each node of arity ≥2 require that all leaves of each child are in its assigned neighborhood, and that the child's large-radius threshold after scaling is less than half the minimum inter-neighborhood distance. These requirements are achievable inductively: finish each child, shrink it as much as necessary, then perturb the finitely many leaves generically and sufficiently little to preserve all strict choices. Equivalently keep open neighborhoods of valid configurations at each induction step. All geometric tests are similarity-invariant. Unary nodes can be suppressed. Any fixed finite set of strict intended local witnesses survives by shrinking the neighborhoods further.

For a nontrivial ball trace with at least two leaves take the least common ancestor of its hits. The ball meets at least two children there, so it is large enough to give a genuine halfspace trace on each child. At most B neighborhoods meet its boundary. All child neighborhoods lying completely inside the ball contribute full subtrees; their labels are a local digit-ball trace minus at most B labels, by testing the exact template sites and dropping boundary neighborhoods. Thus at threshold r either this whole-child part contributes ≥r/2, or one actual halfspace trace in a child has size ≥r/(2B). This is a decomposition at **one node**, not a charge per level per query. Singletons for r≤1 cost N in the integral.

## 3. Whole-child net with B deletions

The bound of 121 for a single chart with m labels and total weight W, O(W log(2m)^{3/2} √log(2log₂(2m))) integrated over thresholds, holds with an arbitrary ≤B labels deleted per trace. Here are explicit robustness details for invoking that proof.

* In the simple and rectangle portions of 120 §4, deleting B per trace increases the maximum length of an alternating sequence on exclusive points by at most 4B: remove those points and compress adjacent repeats, losing at most 4B positions in total. Use the increased constant 4B in the same packing argument. In the small-cost sampling part of 121 §3 the number of possible restrictions remains polynomial, multiplied by at most (m+1)^B. The weight band argument uses the surviving weight.
* Keep all heavy-light tables and costs **before** deletions. Their occurrence bounds and possible original left ends are unchanged. For a surviving interval the greedy net at weight s/(B+1) hits it if its surviving weight is ≥s, by splitting into ≤B+1 intervals. For the alternative bound depending on possible starts, choose the first B+1 labels from each original start or all remaining if fewer; some chosen label survives in every nonempty residual interval. The minimum of the two costs increases by at most a constant.
* Likewise choose up to B+1 distinct labels from each stored three-sided rectangle for the count bound. For the linear O(V/s) bound, in a given horizontal order remove the B deleted positions by splitting the original rectangle into at most B+1 three-sided rectangles of the same orientation. The ordinary net for s/(B+1) suffices. For a single-layer four-sided rectangle the same splitting works. All costs therefore remain as in 121, with absolute-factor changes. The occurrence/weight charge applies unchanged to subpieces since deletions only reduce their mass.

Apply the nested proof [119 §4](../../../notes/119_sparse_digit_scale_obstruction.md) to this robust single-chart version with child weights their leaf counts. A heavy child containing more than half its parent's leaves, when contributing ≥r/4, is caught by globally spacing the leaf order at threshold r/4. Group the rest by dyadic a≤log₂(parent size/child size)<2a. Assign threshold r√(a/L)/32 to the group; the sum is <r/4. The integrated cost per group of weight w with ≤2^{2a} labels is O(w a √(LJ)), by the single-chart estimate and threshold change. Each root-to-leaf path has sum of a at most L. Total O(N L^{3/2}√J).

## 4. All partial children together cost only logarithmic in average depth

For clarity, the following lemma holds for **any** family of subsets Y of a general-position N-point set in R³, with sum of cardinalities ND' (D'≥1). All ranges Y∩H with H a halfspace and |Y∩H|≥s can be hit by O((N/s) log(2D')) points. In this application the family consists of all nonroot node subtrees, so D' is average leaf depth. For s≤1 take all leaves.

Sample each leaf once with probability p=min(1,C log(2D')/s), sharing this sample over all sets. Assume p<1 and ignore |Y|<s. If fewer than four samples lie in Y, add an ordinary halfspace s-net there costing O(|Y|/s), using the linear three-dimensional halfspace net theorem. This costs O((|Y|/s)exp(−p s/2)) in expectation up to a constant, from the first four binomial terms.

Otherwise each missed cap on Y is covered by ≤3 outward open facet halfspaces of the sampled convex hull: maximize the query linear functional at a hull vertex, and express its direction as a nonnegative combination of ≤3 incident outward facet normals by the normal cone and conic Carathéodory. Any point strictly better than the vertex violates one of these facets. The query can be taken open on the finite set. A missed heavy cap thus contributes ≥s/3 points to one such outer conflict list. For each oriented facet with conflict size k≥s/3 add a halfspace net on that conflict list at threshold s/3 costing O(k/s).

A specified oriented triple with k conflicts has facet probability at most p³(1−p)^k. At rate p/2, the sum over triples of (p/2)³(1−p/2)^k is O(p|Y|), since with ≥4 sampled points these are actual facets, linearly many in R³, and at size three only two orientations count. For k≥s/3 the ratio of the weighted terms is at most

    8 (k/s) exp(−pk/2) = O(exp(−ps/12)),

using ps≥1. Hence the expected extra points across the family cost O(p ND' exp(−ps/12)), at most O(pN) for a sufficiently large absolute C. This proves the lemma. Integrate with s=r/(2B), truncating by N. This adds O(N L log(2D')) and proves the theorem.

The sole external net input is the classical linear-size strong ε-net for halfspaces in three dimensions (e.g. Har-Peled, Kaplan, Sharir and Smorodinsky, [ε-nets for halfspaces revisited](https://arxiv.org/abs/1410.3154)); alternatively the standard VC O((k/s)log(2+k/s)) nets on each conflict list and Y only add a log factor **inside the exponentially damped repair terms**, leaving the bound unchanged.

Run python -B check.py | diff -u CHECK.txt -. The replay checks the exact mantissa separation and finite exponent controls; the global result is analytic.
