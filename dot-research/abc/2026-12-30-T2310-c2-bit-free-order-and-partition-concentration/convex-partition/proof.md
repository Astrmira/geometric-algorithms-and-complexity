# C2: combinatorial projected-cell concentration without coordinate precision

This note replaces metric color boxes in the bit-free projected-order lemma by arbitrary convex projected cells. It yields a bit-free necessary concentration condition for low-overlap high-degree families and for the monograph's exponential-overlap law of expensive traces, under any fixed suitable planar simplicial partition. This is concentration in a combinatorial line zone, not in a Euclidean narrow strip or cone. It does not remove every normalization/scale issue from the free C2 problem.

## 1. Cell version of the bit-free order lemma

Use the assumptions of the preceding bit-free order lemma, except that for each color g all its projected marks lie in a common convex set C_g⊆R². Require that every affine line meets at most eta K of these color sets, counting colors (not distinct cells). It is enough to count actual intersection with relatively open convex sets containing the marks. In particular the condition prohibits a line from containing many such sets. The sets can overlap, can have different sizes, and need no rational or metric features.

Pick a representative q_g∈C_g for each color, and a planar centerpoint o for the multiset of representatives. For every closed halfplane through o, at least K/3 representatives lie in it. At most eta K of their cells meet its boundary line. The remaining representatives on that side belong to cells lying wholly in its *strict* halfplane, by convexity (a convex set with points on both sides would meet the line). Hence all their same-color marks in every column lie strictly on that side. Even after deleting <=2eta K colors, the projection of each remaining marked convex hull contains o in its interior: every line through o has a remaining strict mark on both sides. A separating line would contradict this. No metric disk margin is needed.

As in the previous lemma, the nonempty vertical intervals over o after deleting <=eta K colors pairwise intersect by combining deletions; hence share a height. Strict exclusive-set separating planes cannot be vertical because both exclusive marked projections contain o; they order the common heights strictly. For any nonzero affine separator difference U on the projection, cells not meeting its zero line have constant strict sign throughout; at most eta K colors can meet that line. Thus the previous proof's positive separator differences on exclusive middle marks extend through the entire corresponding cell except <=3eta K colors. All four-reference rank comparisons and the entropy argument are identical, giving

  H₂(I | P,G) <= h₂(20eta) ceil(log₂ M) + log₂ ceil(8/eta),

and M<=C_eta N^{1/(1-h₂(20eta))} within one same-color-cell group, provided pairwise marked overlap <=eta K and strict affine separation of exclusive sets hold. Actual distinct ball traces satisfy the latter.

This is an entirely combinatorial replacement of the metric box/line-distance assumptions; neither height nor projection scales need numerical bounds.

## 2. A fixed partition and dispersed low-overlap traces

Fix a projection of the stock onto R² and assign every stock site to one of q specified relatively open triangles containing its projection (their stock classes are disjoint even if triangles geometrically overlap). Call the **line zone** of an affine line l the union of stock classes of triangles intersected by l. Suppose each selected triangle is genuinely two-dimensional (or else directly enforce the preceding line-intersection color condition). The family of line-zone label subsets has bounded VC dimension independent of q: if m labels are tested, their assigned triangles have at most 3m vertices, and whether the interior of a triangle meets a line is determined by the signs at its three vertices (strict signs on both sides). Affine line sign patterns on 3m fixed planar vertices are polynomial in m, also allowing zero signs, so the zone shatter growth is polynomial with absolute exponent. This suffices for bounded VC dimension.

Fix small eta>0, an integer trace threshold k, and a family of distinct actual ball traces each of size k, with |A∩B|<=zeta k for all distinct A,B, where zeta<=eta/4. Call a trace A **partition-dispersed** if every line zone contains <=eta k/4 of its labels. Otherwise A is concentrated in some line zone.

For each dispersed trace A, choose K marked hit labels (with replacement) by a constant-error VC approximation to its uniform measure. The tested range classes are the original ball family and the line-zone family, each fixed VC dimension (restriction to A only lowers dimension). The standard finite VC approximation theorem gives a constant K=K(eta) and a sequence of K marks whose proportions in every tested range differ by at most eta/4 from the true proportions. Thus at most eta K marks are in any other trace, and at most eta K marked colors are assigned to cells hit by any line. This K depends on eta and the constant VC dimensions, not on N, q, k, geometry, or precision. The bound remains valid if k<K because marks are sampled with replacement.

For each trace record the sequence of the assigned cell indices of its K ordered marked colors. There are at most q^K codes. Within a same-code group all marks of a color lie in one common convex triangle, and the required crossing bound holds for those color-cells. Apply Section 1 to each group, with N as an upper bound on the number of available marked stock labels. Consequently

  # partition-dispersed traces <= C_eta q^{K(eta)} N^{1/(1-h₂(20eta))}.      (1)

No coordinate-bit bound, metric width, or lower separation of sites is needed for (1).

For any target exponent epsilon>0 choose eta sufficiently small that 1/(1-h₂(20eta)) <=1+epsilon/3, K=K(eta), and q<=N^{delta} with delta<=epsilon/(3K). Then for all sufficiently large N the dispersed family has <=N^{1+epsilon} traces. This conclusion is valid for *any fixed* such triangle partition at that q.

## 3. Existence of useful line zones by simplicial partition

Matoušek's Partition Theorem (Efficient Partition Trees, DCG 1992, Theorem 3.1) yields a partition of N planar sites into O(q) classes of size O(N/q), each in the relative interior of a simplex, and at most O(q^{1/2}) crossed simplices for any line. In general-position planar input with classes of size >=3 the simplices are full-dimensional; a line intersects a relatively open triangle precisely when it crosses it. Hence every line zone has O(N/sqrt q) stock labels, regardless of metric coordinate spread. Taking q=Theta(N^delta) in Section 2 gives a bit-free conclusion: any pairwise-low-overlap trace family of size much greater than N^{1+epsilon} has all but N^{1+epsilon} of its traces with a constant positive fraction of their hits in the stock union of the O(sqrt q) triangles crossed by some query-dependent line, a subset of size O(N^{1-delta/2}). The exponent delta depends on epsilon and the marked-error parameter and can be small.

For arbitrary point realizations that do not have a general-position planar projection, we can apply the assertion to an arbitrarily close strict-trace-preserving generic perturbation. A finite family of actual traces has strict realizations: shrink an open witness's squared radius slightly to turn all boundary nonhits strict without losing any hit, or enlarge a closed witness slightly to turn boundary hits strict without gaining misses (empty/full trivial cases are handled directly). A sufficiently small common perturbation of all stock sites preserves the finite designated strict trace sets, and can make a fixed planar projection general position. This does not change incidence or co-degree, though the resulting partition is of the perturbed stock. When the original fixed projection is already in general position, no perturbation is needed.

Primary source: J. Matoušek, *Efficient Partition Trees*, Discrete & Computational Geometry 8 (1992), 315–334, Theorem 3.1 and its relative-open simplex crossing convention. https://link.springer.com/content/pdf/10.1007/BF02293051.pdf .

## 4. Bounded pair co-degree and expensive overlap laws

For a k-uniform family with pair co-degree <=lambda, a greedy subfamily with pairwise intersection at most one has size at least the original size divided by 1+binom(k,2)lambda: each chosen edge eliminates at most that many other edges sharing a pair. Apply this to the dispersed subfamily; for k>=1/zeta, its extracted family meets the pairwise overlap bound above. Thus

  # dispersed traces <= [1+binom(k,2)lambda] C_eta q^K N^{1/(1-h₂(20eta))}.

In particular when k=Theta(ln N), lambda bounded, and average degree polynomially large, choose epsilon smaller than that exponent: a vanishing fraction of original traces remain dispersed. Almost all must concentrate in a line zone of each fixed chosen simplicial partition with sufficiently small delta, without a precision assumption.

More directly assume the exponential intersection law pi from main 11-concentration, with constants lambda_0,C>0 and k>=c0 ln N:

  Pr(|I∩A|>=t) <= N^{-1}(ln N)^C exp(-lambda_0 t).

Take zeta as in Section 2 and large enough N that ceil(zeta k)>=1. Greedily extract dispersed traces deleting after each selection all remaining dispersed members intersecting it in >=ceil(zeta k) labels. The extracted pairwise-overlap family obeys the stated zeta bound, so its size is bounded by (1). Each deletion removes at most N^{-1}(ln N)^C exp(-lambda_0 ceil(zeta k)) of original probability mass. Hence, after choosing epsilon<lambda_0 zeta c0/2 and q<=N^delta correspondingly, the **entire dispersed law mass** is at most

  N^{epsilon}(ln N)^C exp(-lambda_0 zeta k) = N^{-Omega(1)}.

Thus an expensive trace law has a bit-free projected-zone concentration property for any fixed chosen suitable partition. This differs from the numeric radius/cone statements in 11-concentration: triangles may be arbitrarily elongated and separated, and the line zone does not imply a narrow Euclidean strip containing the hits. A union bound permits polynomially many fixed partitions only up to the resulting polynomial decay exponent, not all arbitrarily selected projections/partitions after seeing I. When the independent low convex-depth condition holds, the two necessary conditions can be imposed together, but neither proves the family has a small net.

## 5. What remains

A naive recursion on the concentrated stock subset is insufficient for the desired near-linear counting theorem without precision. The line-crossing family among q triangles may have on the order of q² distinct patterns (dual line arrangement). Even though each zone has O(N/sqrt q) stock labels, their sums or label-wise membership across all such child groups need not be small. The order lemma removes metric bit-depth within one same-cell group, but no low-total-cost code/normalization for recursive concentrated subgroups has been proved. In particular nothing here settles the unbounded-precision existence of low pair co-degree with polynomial average degree in C2.

The exact replay illustrates the cell/order assumptions and actual ball-trace concentration on rational partition stocks, including a family with one good shared projected-cell group and one set of geometrically narrow line-zone traces. It tests bounded crossing incidence and the greedy low-overlap extraction, not a universal geometric normalization.
