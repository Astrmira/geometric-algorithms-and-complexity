# C6: Entropy obstruction — geometric high-girth tetrahedra exist, but most abstract examples are not facets

The preceding high-Berge-girth construction proves that arbitrarily large girth, degree-optimal independence and actual strict empty-sphere tetrahedral geometry can coexist. This record proves the complementary counting obstruction: those three abstract combinatorial conditions are very far from sufficient for realization as actual 4-polytope facets. The obstruction concerns convex-polytope **facet** realization (and thus strict Delaunay tetrahedron realization), not arbitrary proper straight tetrahedra in R³ without a common Delaunay lifting.

## 1. Count of physically realizable selected facet families

Let n labels be precisely the vertex set of a convex 4-polytope. The number of combinatorially distinct labeled 4-polytopes is at most exp((16+o(1))n ln n) by Alon's general polytope-type counting theorem (N. Alon, The number of polytopes, configurations and real matroids, Mathematika 33 (1986), DOI https://doi.org/10.1112/S0025579300013875; its general upper bound at fixed dimension d is n^(d² n(1+o(1)))). This includes nonsimplicial polytopes, and is independent of coordinate bit complexity. The same scale can be obtained for strict simplicial types by Warren's strict sign-pattern theorem: there are binom(n,5)=O(n^5) five-point affine determinant polynomials of degree at most four in 4n real coordinate variables, giving at most (C n^4)^(4n)=n^(16n+O(n/ln n)) strict sign patterns. The general Alon theorem avoids any restriction to strict or simplicial types.

Every such polytope has at most n(n−3)/2 facets, by the convex polytope upper bound theorem, or directly by the main monograph's Proposition prop:rich in paper/geometric-transversals/chapters/13-facets.tex since each facet has at least four vertices. Therefore the number of m-edge 4-uniform hypergraphs that can occur as **some selected subfamily** of actual tetrahedral facets on these labels is at most

exp((16+o(1)) n ln n) · binom(floor(n²/2),m).

There is no assertion that the tetrahedral facets must exhaust all facets. A true strict Delaunay tetrahedron family in R³ is included in this count, by stereographic inscribed lifting from distinct sites. Each site becomes a sphere vertex, and every strict four-contact supporting sphere becomes an actual tetrahedral facet. Supporting faces of dimension less than three are not being counted as tetrahedral facets.

On the other hand there are binom(binom(n,4),m) abstract m-edge 4-uniform labeled hypergraphs. For m=o(n²) and m/n→∞ this gives the direct ratio upper bound

(number facet-realizable)/(number abstract) ≤ exp(−(2−o(1)) m ln n).

Indeed log binom(B,m)≥m ln(B/m), and log binom(C,m)≤m ln(e C/m); take B=binom(n,4) and C=floor(n²/2). The difference in the pair of logarithms is 2m ln n−O(m), while the type count is O(n ln n)=o(m ln n).

We next show the same entropy gap persists even after imposing arbitrarily high Berge girth and optimal-order small independence.

## 2. A huge family of abstract high-girth, small-independence hypergraphs

Let g≥3 be fixed, or let g=max(3,floor sqrt(ln n)), and d=n^(1/(2g)). Thus d→∞, d/ln n→∞, d=o(n), and g ln g=o(ln n) in the growing case. Put m=floor(d n/4). Choose H uniformly from the m-edge subsets of all B=binom(n,4) possible edges. With probability tending to one it simultaneously has:
(i) maximum vertex degree at most ceil(4d);
(ii) at most n^(3/4) Berge cycles of lengths 2,…,g;
(iii) α(H)<ceil(εn), ε=(320 ln d/d)^(1/3).

For (i), sample the m edges in a uniformly random order without replacement. For every choice of t positions, the probability that all those edges contain a fixed vertex is at most (4/n)^t, by the successive sampling fraction. Hence the probability its degree is at least t=ceil(4d) is at most binom(m,t)(4/n)^t≤(e d/t)^t≤(e/4)^t. Union over n vertices yields o(1) since d≫ln n. Here e in the exponential bounds is the usual constant.

For (ii), a length-ℓ Berge cycle has distinct ℓ site vertices and distinct ℓ hyperedges containing consecutive pairs of those vertices cyclically, as in the preceding proof. There are at most n^(3ℓ) possible ordered such witnesses: choose the ℓ vertices in at most n^ℓ ways and the other two labels of each edge in at most n² ways. Any given ℓ distinct edges occur in the random graph with probability (m)_ℓ/(B)_ℓ≤(m/B)^ℓ. For n≥8 one may use B≥n⁴/192 and m/B≤48d/n³. The expected number of short Berge cycles, overcounting all ordered witnesses, is at most g(48d)^g=n^(1/2+o(1)). Markov yields (ii). Length two covers all pairs of edges sharing at least two distinct vertices.

For (iii), fix a set S of s=ceil(εn) vertices. Its probability of independence under sampling without replacement is

binom(B−binom(s,4),m)/binom(B,m) ≤ exp(−m binom(s,4)/B).

For large n, s≥8 and binom(s,4)/B≥(s/n)^4/8≥ε⁴/8, while m≥dn/5. Thus the probability is at most exp(−d ε⁴n/40)=exp(−8 εn ln d). The number of sets of size s is at most exp(s ln(e n/s))≤exp(2εn ln d) for large n, using ε<1/2 and ln(e/ε)≤ln d. Union bounding all s-sets proves (iii). A larger independent set would contain an independent s-set. All three estimates hold simultaneously with probability 1−o(1).

For each good H delete one vertex from every Berge cycle of length at most g (choose the vertices deterministically from the cycles of the original H, possibly repeating the same deletion), and take the induced remaining 4-uniform hypergraph. Let n' be its remaining vertex count and m' its remaining edge count, relabeling surviving vertices in increasing original order. Then

n−n^(3/4) ≤ n' ≤ n,
m−O(d n^(3/4)) ≤ m' ≤ m.

This is because deleting each vertex removes at most ceil(4d) edges. The average degree of the induced hypergraph is Θ(d), maximum degree O(d), and its α is at most the original α since induced vertex deletion preserves every still-fully-contained edge. It has no Berge cycle of length ≤g: any cycle in the surviving induced hypergraph would have been a cycle of the original with none of its vertices deleted. This includes linearity. Its independence fraction is O((ln d/d)^(1/3)), matching the classical order of the abstract DLR lower bound for linear uniform graphs.

## 3. Counting alteration outputs; almost all cannot be realized as facets

The original number of good H is at least (1−o(1)) binom(B,m). Any one altered output with a specified n',m' and labels from 1 through n' can arise from at most

2^n · Σ_(j≤C d n^(3/4)) binom(B,j)

original labeled hypergraphs, for one absolute C. Indeed choose its surviving subset of the n original labels (at most 2^n choices); the increasing relabeling identifies all its surviving edges. At most C d n^(3/4) extra edges of the original H must then be supplied. This crude inverse-image bound even allows edges that would violate the prescribed deterministic deletion rule, so remains an upper bound. Its logarithm is O(n+d n^(3/4) ln n)=o(m ln n). Consequently the number of distinct altered labeled outputs, over all n',m' in the indicated ranges, is at least

exp(m(3 ln n−ln d)−o(m ln n)),

using binom(B,m)≥(B/m)^m and absorbing constant terms into the error.

For each permitted n',m', the facet-family upper bound of §1 is at most exp((16+o(1))n ln n) binom(floor(n²/2),m'). Uniformly m'=(1−o(1))m, and ln binom(floor(n²/2),m')≤m'(ln(n/d)+O(1))≤m(ln(n/d)+O(1)). Summing over the at most polynomially many possible sizes n',m' changes the logarithm by only O(ln n). Thus the number of geometry-realizable outputs within the same size ranges is at most

exp(m(ln n−ln d)+o(m ln n)).

Here the entire type-count term is absorbed since m/n→∞. Comparing these counts, the fraction of the altered outputs realizable as some selected tetrahedral facets of any convex 4-polytope is at most

exp(−(2−o(1))m ln n).

In particular exponentially many abstract families with girth tending to infinity, maximum degree of the same order as their average degree, and optimal-order small independence are **not** geometrically realizable as actual 4-polytope tetrahedral facets, irrespective of coordinate precision, auxiliary algebraic features or topology of their realization attempt. Allowing auxiliary unlisted vertices does not help in the strict, actual tetrahedral-facet model: if the target labels are vertices of a larger convex 4-polytope, delete all auxiliary vertices. Every target vertex remains extreme, and every selected tetrahedral facet retains its four affinely independent contacts and strict support gap against every other target label. Since at least one selected tetrahedron and at least one further label survive, their hull is still full-dimensional. Thus precisely the target labels realize the same selected family, already covered by the count. The same deletion argument holds for strict empty Delaunay tetrahedra. This is not a claim about subdivisions in which one prescribed edge is replaced by multiple simplexes with additional vertices.

## 4. Relationship to the new positive family

The new local-code slot-matching construction is therefore not a consequence of arbitrary sparse hypergraph realizability. It produces special actual geometric members of an abstract class in which almost all members fail to be facet-realizable. This distinguishes the incidence restrictions (linearity and even arbitrarily high girth), which are not barriers to near-total transversal in themselves, from the global geometric information required to realize an arbitrary hypergraph. The counting argument does not identify a single explicit nonrealizable high-girth hypergraph, nor does it resolve Hales–Jewett specifically, but it gives a broad and quantitative structural separation.
