# C6: Sharp independence rate in the uniform-branch slot-matching architecture

This complements the linear regular facet construction with an optimality theorem for its **particular combinatorial architecture**, not for all four-dimensional polytopes.

## Model

A complete m-ary tree of height H has M=m^H leaves and k labels per leaf, N=kM. A set of distinct pair labels is identified with the edges of a simple graph G on the k labels. Assign each pair in E(G) its own distinct level (unused levels allowed, H≥|E(G)|). At a selected level, choose a perfect matching along every coordinate fiber: among the m leaves with all other digits fixed, match pairs and retain the four-site hyperedge consisting of the designated local pair at the two matched leaves. Thus m is even, every leaf uses every selected pair exactly once, and the hypergraph is linear by the first-divergence argument of c6-linear-regular-facet-matchings. Its average degree is d=2|E(G)|/k. The theorem concerns uniform branch size m at all levels; heterogeneous branching, arbitrary matchings between different suffix slots, or general geometric partner-dependent pair coding are not included.

## Theorem

In this model, as N→∞, every choice of parameters and matchings has

α/N = Ω((ln ln N)^(1/2)/(ln N)^(1/6)).

This order is attained along a sequence by actual Delaunay tetrahedron/inscribed facet subfamilies from the previously archived geometric slot-matching construction. The asymptotic optimum therefore holds even if one restricts to that genuine geometry.

## Proof

Write x=α/N. Every selected edge joins two leaves differing in precisely one coordinate digit, with distinct values in {0,…,m−1}. Color a leaf by the sum of all its digits modulo m. This is a proper m-coloring of the leaf matching graph: the sum changes by a nonzero residue when one digit changes. All site labels in leaves of a single color form an independent set of the tetrahedral hypergraph, since a selected hyperedge uses two adjacent leaves. Some color holds at least M/m leaves, giving

x ≥ 1/m.

An average degree d that remains bounded cannot support x→0: randomly select vertices with probability (1+d)^(-1/3) and delete one vertex per contained edge. The expected size of an independent set after these deletions is at least 3N(1+d)^(-1/3)/4, since there are dN/4 hyperedges. Thus for the only nontrivial asymptotic case x→0 we have d→∞. The classical Duke–Lefmann–Rödl theorem for linear 4-uniform hypergraphs (On uncrowded hypergraphs, 1995, DOI https://doi.org/10.1002/rsa.3240060208) supplies

x ≥ c (ln d/d)^(1/3)

with an absolute c>0. It follows d≥c³ x^(-3) ln d. In particular for sufficiently small x, d≥c' x^(-3); taking logarithms gives ln d≥c'' ln(1/x); substituting back yields d≥c''' x^(-3) ln(1/x).

Since G is simple, d≤k−1 and H≥|E(G)|=dk/2≥d²/2. Combining these bounds and m≥1/x gives

ln N = ln k + H ln m ≥ (d²/2) ln(1/x) ≥ C x^(-6) (ln(1/x))³

for an absolute C>0 in the small x regime.

To invert this rigorously, let L=ln N→∞. If x≥L^(-1/12) it already exceeds a constant multiple of (ln L)^(1/2)L^(-1/6) for large L. Otherwise ln(1/x)>(ln L)/12, and the last inequality implies x^6≥C'(ln L)^3/L. Taking sixth roots proves the claimed lower bound in all regimes (a bounded-away-from-zero x is again trivial).

For attainability take the already proved genuine geometric construction with G=K_k, even k, H=binom(k,2), m=k² ceil ln(2k). It has a matching outcome with α/N=O((ln k/k)^(1/3)). Since ln N∼k² ln k, this equals O((ln ln N)^(1/2)/(ln N)^(1/6)). The lower and upper orders coincide.

Thus simply improving the random slot matching choices, or changing the uniform branching number or selected pair graph inside this model, cannot produce a polynomial-in-N reduction of the independent fraction. A genuinely new geometry/coding architecture is required for the original unrestricted C6 target. In particular this is not a general lower bound for arbitrary linear tetrahedral facet families: the color proof uses the common coordinate-fiber rule.
