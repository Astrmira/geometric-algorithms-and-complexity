# A1: separator closure on bounded-outdegree directed bases, and high-dimensional aspect-free ANN hops

This third stage uses only the abstract separator closure proof from the separately frozen planar package, plus the new shared-portal graph and hereditary separator proofs of portal-sink.md and hereditary-separator.md. Its storage estimate is different from the planar incidence argument.

## 1. General closure theorem

Let H be an undirected graph obtained by symmetrizing a directed graph of outdegree at most B. Suppose every induced m-vertex subgraph has a balanced vertex separator of size at most C m^σ, for some fixed 0<σ<1 and balance β<1. Then the separator closure has
    O_{B,C,β,σ}( n^{1+σ²} )
undirected edges and O_β(log(n+1)) worst strict best-neighbor hops for ANY fixed real vertex scores. If H was disconnected, apply the construction to the connected components, whose sizes sum to n; no path crosses components. In the ANN application H is connected by its sink property.

As in the planar closure, recursively remove a nonempty separator S_R of size s_R from each connected induced region R of size m_R, children being actual connected residual components of size ≤βm_R. Define B_R to be the original undirected H-neighbors outside R; these are strict ancestor separator labels. Add clique S_R∪B_R in each region. The earlier planar proof's **edge ancestry and confinement** arguments did not use planarity: any added edge joins labels whose home regions lie on one ancestor chain; a strict downward target's source is in the target region's original B_R; equal-depth vertices of an edge have the same home; every edge leaving a region does so via its original B_R. Consequently every best strict path has increasing level toward the root, at most one same-level move, then strictly downward to deeper home regions. Max depth is O_β(log(n+1)). The same score argument forbids revisiting any clique label after choosing the best member, and hence proves the hop bound. The closure retains H and does not create a bad sink.

Old-boundary-only clique edges are already paid at their earlier common home separator or at the later endpoint's home clique (their homes are comparable, and the earlier endpoint has original adjacency into the region of the later one). Thus the distinct-edge count is bounded by
    sum_R [binom(s_R,2) + s_R |B_R|].                  (1)
It remains to give the nonplanar charging estimate.

## 2. Split every ancestor incidence by ORIGINAL direction

For a strict ancestor U of R, put s=|S_U|, m=m_U, and define two label counts
    b_out(R,U)=|{z∈S_U: some original directed arc z→x has x∈R}|,
    b_in(R,U)=|{z∈S_U: some original directed arc x→z has x∈R}|.
The actual undirected boundary count satisfies
    |B_R∩S_U|≤b_out+b_in,
where allowing double counting only increases the upper bound. Every boundary label has at least one such original directed orientation by definition of H. Bounds below never impose a degree restriction on the reverse arcs or on H.

For the outgoing counts, all descendant regions R at a fixed depth gap ℓ are disjoint, so each directed arc emitted by S_U is counted toward at most one such region. A label counted in b_out needs at least one such arc. Therefore
    sum_{R at gap ℓ} b_out(R,U)≤B s.
Every such region has m_R≤β^ℓ m; its s_R≤C m_R^σ≤C β^{σℓ}m^σ. Sum over all depth gaps:
    sum_{R descendant of U} s_R b_out(R,U)
       ≤ C B s m^σ sum_{ℓ≥1}β^{σℓ}
       = O(B m^{2σ}),                                (2)
using s≤C m^σ. This controls **emitted** ancestor edges, not arbitrary indegree.

For incoming counts the only immediate cardinality constraints are:
    b_in(R,U)≤ min{s, B m_R},
since the counted ancestor targets are distinct and all original arcs into them are emitted by vertices of R. Hence
    s_R b_in(R,U) ≤ C B m_R^σ min{s,m_R}
                   = C B m_R f_s(m_R),
where f_s(t)=t^{σ−1}min{s,t}, and B≥1. Reorder by original vertices:
    sum_{R descendant of U} m_R f_s(m_R)
       = sum_{x∈U} sum_{descendant R containing x} f_s(m_R).
For each x the m_R form a geometrically shrinking chain with ratio ≤β. The weight function f_s(t) equals s t^{σ−1} for t≥s, and t^σ for t≤s; it peaks at s^σ. On the large-size part of the chain (m_R≥s), read backwards from the last such term: successive previous sizes are at least factor β^{-1} bigger, so the weight decreases by factor at most β^{1−σ}<1. On the small-size part read forward: weights decrease by factor at most β^σ<1. Even if a chain jumps over the threshold or never reaches it, both sums are bounded respectively by s^σ/(1−β^{1−σ}) and s^σ/(1−β^σ). Thus a vertex's total weight is O_{β,σ}(s^σ), and
    sum_{R descendant of U} s_R b_in(R,U)
       =O(B m s^σ) = O(B m^{1+σ²}).                    (3)
This is the refined charging step; using only B m_R and ignoring the separate cap s would give a worse exponent 1+σ.

Sum (2) and (3) over all ancestor regions U, and add the separator-square term of (1). The exponent 2σ is ≤1+σ² because 1+σ²−2σ=(1−σ)². For p=1+σ²>1, the sum of m_U^p over all regions is O(n^p): at each depth ℓ, regions are disjoint and have size at most β^ℓ n, so
    sum_{depth ℓ U} m_U^p ≤ (β^ℓ n)^{p−1} sum_{depth ℓ U}m_U
                         ≤ β^{ℓ(p−1)}n^p.
Summing this geometric series proves the O(n^{1+σ²}) edge estimate. This controls arbitrary connected region shapes and arbitrarily high symmetric degree as long as the ORIGINAL directed outdegree is bounded and the recursive separators satisfy the stipulated sizes. It does not require planarity or a special geometric embedding after adding edges.

## 3. Application to actual Euclidean approximate nearest neighbors

For fixed d≥2 and λ>1, the graph of portal-sink.md has constant original outgoing degree B=O_d,λ(1) and every strict sink of actual q distances is λ-good. Its symmetrization is connected and, by hereditary-separator.md, every induced m-subgraph has a separator of size O_d,λ(m^σ), σ=1−1/d, with fixed balance β_d<1. Thus the graph closure above gives, for any actual Euclidean n-stock in this dimension:
* O_{d,λ}(n^{1+(1−1/d)^2}) UNDIRECTED actual edges;
* O_{d,λ}(log(n+1)) ordinary strict best-neighbor moves from ANY start to a λ-approximate nearest label, simultaneously for EVERY actual query and every choice among best-neighbor ties;
* no coordinate aspect dependence in either bound.

The original shared-portal base graph alone needs only O_{d,λ}(n) directed arcs and has the hereditary separator property, but we do not give it the closure's logarithmic hop bound. The new edge exponent is strictly below 2 for each fixed d, and does not claim near-linear storage in high dimensions. The earlier planar exact-separator theorem is stronger at d=2 (exact and O(n log n) edges); this general directed-boundary charging proof is valuable without planarity. T4610 has sharper λ-dependent degree for the original sink-only graph; the current portal graph sacrifices that exponent for shared separators. The shell progress graph has a different storage/hop regime depending on actual aspect. These statements should not be conflated.

None of these are direct bounds on the number of scalar distance evaluations: an augmented row can have high degree, and the hop algorithm here chooses its actual minimum. Nor is this a measured high-dimensional ANN benchmark or an assertion about general non-Euclidean metrics. The theorem is an explicit structural construction and exact all-real-query guarantee.

## 4. Additional exact closure controls in the common replay

The same ten actual portal-bank graphs are symmetrized, independently decomposed using genuine ball target cuts on appropriate induced components or smaller certified finite separators. In each case the replay verifies the balance 3/4 and a finite separator-size exponent bound s_R≤16 m_R^{1−1/d} by raising both sides to integer power d. It does not claim these sampled cuts implement the analytic balanced sphere theorem; any finite verified valid separator hierarchy suffices to exercise the closure lemma. It checks all boundary labels are original strict ancestors, all old-boundary-only edges already paid, every shortcut edge leaving an actual region uses its original B_R, and every deeper move source belongs to the target region's old boundary.

For EVERY ancestor pair it independently classifies genuine original directed incoming/outgoing incidences, verifies b_in≤min(s,Bm_R), verifies the per-depth total b_out≤Bs, and verifies both final weighted ancestor charge inequalities by integer exponent tests. For the chosen balance 3/4, use conservative explicit constants: 1/(1−β^{σ})≤8 for d≥2, and 1/(1−β^{1−σ})+1/(1−β^{σ})≤4(d+2). These follow from concavity β^r≤1−r(1−β) for 0<r≤1; no floating roots enter the charge assertions. Consequently the exact replay tests
    outCharge ≤8 C B s m^σ,
    inCharge ≤4(d+2) C B m s^σ,
by integer raising to d (C=16). It also checks actual distinct clique arc count versus (1).

For true integer/homogeneous rational queries, all original initial sites of each closure are controlled in a dynamic program over the actual decreasing-score DAG, including every equal-best choice. It independently verifies the level phase after every nonascending move, maximum hop bound, and terminal λ inequality using squared true nearest distances. In particular the targeted 4D shared-source multiscale bank has a nontrivial deep closure (rather than all vertices placed in one separator).

Relevant exact statistics:
{
  "closureRegions": 54,
  "closurePriorBoundary": 1655,
  "closureBoundaryChecks": 3144,
  "closureAncestralDepthGroups": 92,
  "closureInboundPairChecks": 142,
  "closureOutChargeChecks": 54,
  "closureInChargeChecks": 54,
  "closureArcs": 1922,
  "closureQueryRows": 11427,
  "closureStrictMoves": 11626,
  "closureGoodSinks": 899,
  "closureTieStates": 1022
}

Full shared replay/data contain original and closure banks. The native controls are for mathematical verification and do not estimate large-scale practical runtime.
