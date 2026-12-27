# Quantitative packing energy barrier from the SAME robust Hall repair

This is a corollary of the independently C4/NAV-audited actual connected simple loggirth planted YES packing-trap proof, no new model/constant tuning or finite run. The original theorem used only exclusion of immediate improving packing exchanges; its robust expansion actually gives no plateau and a quantitative barrier. Scope strictly genuine packing words, not arbitrary legal parity words.

In the same final graph, fix any nonempty X⊂Q=S∪R, |X|≤θm, and split its final actual conflict star graph (X and P neighbors) into connected components. For one component with s Q vertices, t P neighbors:

* If s<g/2, a conflict cycle would lift to a physical simple cycle length≤4s<2g, impossible. Thus forest; each Q has covered degree≥2, giving 2s≤s+t−1, so t≥s+1≥s+2s/g.
* If s≥g/2, the audited robust initial expansion applies to this exact set of Q vertices. Every event block losing an old P neighbor has an actual representative in final connected lifted H, as proved before. For b≥2, disjoint g-prefix paths give b≤8s/g; for b=1 the present s≥g/2 directly gives b≤2s/g (no cycle assumption required); b=0 trivial. Neighbor loss≤2b≤16s/g. Hence t > s+floor(20s/g)−16s/g; because initial integer count at least s+floor(20s/g)+1, in fact t>s+4s/g≥s+2s/g.

Sum over connected components (their P neighbor sets disjoint), yielding the stronger all-subset estimate
|Γ_final(X)| ≥ |X| + 2|X|/g
for every 0<|X|≤θm.
Therefore a genuine packing P' adding X relative to incumbent P must remove at least |Γ_final(X)| P materials. Its weight is ≤p−2|X|/g, and because weights integral, loses at least ceil(2|X|/g)>0. Thus no nonempty equal-weight plateau exchange in this linear addition neighborhood, as well as no improvement; deletion-only move also strictly worsens weight.

Energy barrier along a path: suppose a sequence of genuine packings starts at P and ends at ANY exact cover (weight m>p), with each step introducing at most θm/2 new materials relative to its preceding packing (integer floors harmless for large matched sizes). Relative addition count s=|current minus P| starts0, and must eventually exceed θm because no packing of larger or equal weight has 0<s≤θm; any exact cover cannot have s=0 either. This count increases by at most the step's introductions. Just before its first crossing of θm, one intermediate packing has s∈[θm/2,θm]. Its weight≤p−θm/g, hence packing parity residual D=N−3W is at least δN+3θm/g = δN+θN/g (up to integer rounding). A genuine packing search with sublinear or sufficiently small linear addition steps must therefore traverse a temporary deterioration Ω(N/log N) to reach any exact cover on this family. This is not a lower bound for paths through nonpacking legal words, large global moves, or arbitrary algorithms. The same family even admits the separately audited blind rank-light global exact solver, emphasizing the method-specific nature of this barrier.
