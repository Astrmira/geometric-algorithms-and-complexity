# Convex simplex-arm matching profiles are exactly compatible permutations; sharp capacities in dimensions four and six

## 1. The general actual geometric equivalence

Let d=2k with k≥1, T a fixed d-label core intended to be a genuine simplex facet of a d-dimensional convex polytope, and h disjoint outside two-label atoms X_1,...,X_h, disjoint from T. Each arm i is prescribed a perfect matching M_i of the d core labels. Mark the core T and, for each pair S∈M_i, the d-label simplex (T minus S) union X_i. A geometric realization means all these are actual strict exposed simplex facets of a genuine convex d-polytope with exactly these vertices. The matchings may coincide for different arms.

**Equivalence.** This selected simplex-arm hypergraph is genuinely convex realizable if and only if there exist d permutations (one total order on the arms for each core coordinate) such that for every arm i, every distinct arm j, and every matched pair {a,b}∈M_i, arm i is before j in coordinate order a exactly when it is after j in coordinate order b. In other words the matching locally pairs opposite sets of predecessor arms. Moreover every compatible family has an explicit rational convex realization. This is an equivalence for actual convex facets, not asserted equivalent to inscribed or ordinary Delaunay realizability. It generalizes the earlier three-crossed-arms actual four-dimensional obstruction. It is not the global weak-coloring or independence problem for arbitrary convex polytopes.

### Necessity

Take affine core barycentric-height coordinates (u_1,...,u_d,w) with Σu=1 and core unit vectors at w=0, every outsider w>0. Choose one representative x_i of each atom X_i, and write v_i=u(x_i)/w(x_i). For a chosen facet (T\S)∪X_i its strict supporting form in these coordinates must be
 f(u,w)=Σ_(a∈S) c_a u_a+bw, with both c_a>0,
since the two omitted core vertices are strict outsiders, all other core vertices are contacts, and constant terms can be absorbed in Σu=1. It vanishes at x_i and is positive at every other atom representative. Divide by positive heights: the positive coordinate-pair linear form strictly prefers v_i to all v_j.

For a pair i,j, their difference v_i−v_j must have a strictly negative coordinate in every one of the k disjoint pairs of M_i, and a strictly positive coordinate in each of the k pairs of M_j (by the reverse family's supports). With only 2k coordinates this forces exactly k negatives and k positives, no zeros. Each matched pair of either matching has one of each sign. In particular every fixed coordinate orders the h values v_{i,a} strictly, and their d total orders have precisely the required pairwise properties.

### Sufficiency and literal coordinates (no limiting theorem needed)

Suppose such d compatible orders exist. Let r_a(i)∈{0,...,h−1} be the rank of arm i in coordinate a, and take v_{i,a}=3^{r_a(i)}. For each matched pair S={a,b} of M_i define the positive linear coordinate form
 F_i,S(v)=3^{−r_a(i)}v_a+3^{−r_b(i)}v_b.
It equals 2 on v_i. At any distinct arm j, at least one of its two ranks is larger than the corresponding rank of i, so that summand is ≥3 and the other summand is positive. Hence F_i,S(v_j)>3. This gives a strict preference margin >1 uniformly over all arms, irrespective of the rank count.

For each i choose z_i whose two coordinates in each of its disjoint matched pairs {a,b} are (3^{−r_b(i)}, −3^{−r_a(i)}). Every such form vanishes on z_i, and |z_{i,a}|≤1, with every specified pair restriction nonzero. Use the two raw homogeneous vectors
 [v_i,1], [v_i+z_i/4,1]
for the two labels X_i, and the d standard core vectors [e_a,0]. Since all coordinates of v_i+z_i/4 are positive, each row can be normalized by the sum of its first d coordinates, yielding points in the stated d-dimensional affine chart Σu=1, with positive outsider height w. All coordinates are rational.

For each marked missing pair S of arm i the affine form
 F_i,S(u)−2w
vanishes on T\S and both new points of X_i, is strictly positive on the two omitted core labels, and stays strictly positive on both endpoints of every different atom because perturbing two coordinates by at most 1/4 each reduces F by at most 1/2, less than the strict margin >1. Normalization divides by a positive number and preserves signs. The d homogeneous contact vectors are independent: mod the span of the d−2 core vectors T\S, the two atom rows project to [v_{i,a},v_{i,b},1] and [v_{i,a}+z_{i,a}/4,v_{i,b}+z_{i,b}/4,1], linearly independent because the two-coordinate z restriction is nonzero. Thus each marked contact simplex is a genuine facet, not a lower-rank face. T is also a strict facet, supported by w=0 with all extra heights positive; the hull has full dimension. Every listed vertex lies in a genuine marked simplex as one of its extreme contacts, so every point is truly extreme. Cross-arm points cannot coincide because their strict support signs distinguish them. If desired, a small generic rational perturbation of the finite bank preserves all strict selected supports and all selected simplex ranks and produces an otherwise simplicial polytope.

This gives exact combinatorial-geometric equivalence. Another characterization of the compatibility condition is: attach a total order to every vertex of the coordinate graph on d vertices (union of the perfect matchings); across an edge of color i, relative comparisons of i with every other color are all reversed. The geometric theorem thus identifies these full-dimensional convex facet extensions with a finite order-system problem. A useful basic necessary constraint is that three distinct matchings which agree outside four coordinates cannot use all three distinct pairings on those remaining four: comparing those three arms only on the four coordinates gives the earlier star/triangle contradiction.

## 2. Sharp capacity in dimension six: at most six distinct matchings, extremal family unique up to relabeling

For six coordinates, let ℱ be any distinct family of such compatible perfect matchings. First no three distinct matchings in ℱ share one common edge: delete its two coordinates and apply the four-coordinate three-matchings contradiction to their distinct residual pairings. In particular every edge of K6 occurs in at most two family members.

A stronger forbidden triple consists of two distinct matchings that share one edge, and a third distinct matching sharing no edge with either of them. Up to relabeling there is just one such configuration:
 M1=01|24|35, M2=01|25|34, M3=02|13|45.
Indeed the first two share edge 01, and on 2,3,4,5 they give two disjoint matchings whose union is a 4-cycle. The third cannot use 01, so it pairs 0 and 1 to two other vertices and pairs the remaining two vertices by an edge in the third residual matching; interchange the two residual pairs and 0,1 if needed to reach the displayed form.

For each comparison of two arms, the two orders reverse across every edge of each of their matchings. Consequently the cyclic comparison sign vectors along coordinates 0 through 5 have the forced forms
 δ12=(a,−a,b,b,−b,−b),
 δ23=(c,−c,−c,c,−c,c),
 δ31=(d,−d,−d,d,d,−d),
for a,b,c,d∈{±1}. A single coordinate is a strict total order on the three arms, so its three cyclic comparison signs cannot all agree (that would be a directed three-cycle). At coordinates 2 and 3, the triples are (b,−c,−d) and (b,c,d). If c=d, one triple must have all signs equal. Thus d=−c. But then at coordinates 4 and 5 the triples are (−b,−c,−c) and (−b,c,c), and one again must have all signs equal. This is impossible. No assumption about actual coordinate magnitudes was needed.

Define the intersection graph on matching family ℱ: two members adjacent iff they share an edge. Any distinct matchings on six coordinates share at most one edge (two common edges force the last), so this shared edge is unique. Three pairwise adjacent distinct matchings must share one common edge. To see this, if the first two share edge e, any different shared edge of the third with either first matching lies among the four remaining vertices. Edges from two different residual matchings cannot be disjoint on those four vertices (two disjoint edges there form the same matching), so the third cannot use one different shared edge with each. If it uses e it shares e with both. Thus the graph is triangle-free by the common-edge obstruction. The preceding three-arm sign contradiction also excludes an induced subgraph consisting of one edge plus an isolated vertex.

A graph without an induced edge plus isolated vertex is complete multipartite: its complement is induced-P3-free, hence a disjoint union of cliques (shortest path in a noncomplete component would give an induced P3). Since our graph is triangle-free, either it is independent, or complete bipartite with both sides nonempty. In the independent case all matchings are edge-disjoint, at most 15/3=5. In the complete bipartite case every matching has degree at most three because it contains only three edges each of which can be shared with at most one other member. Therefore both part sizes are at most three, so |ℱ|≤6.

This upper bound is attained by the six perfect matchings of a fixed K3,3 bipartition of the six coordinate labels. Indeed use an arbitrary common arm order in each of the three coordinates on one side, and its global reverse in the other three coordinates. Every matched edge crosses the bipartition, so compatibility is automatic. This yields actual rational convex six-dimensional facets by Section 1.

Moreover if |ℱ|=6, the intersection graph necessarily is K3,3 with three matchings in each part. Each part's matchings are mutually edge-disjoint, so they cover nine different coordinate edges. Every matching shares all three of its edges individually with the three matchings of the other part, hence both parts cover exactly the same nine edges. These edges form a simple cubic graph on six vertices (a union of three edge-disjoint perfect matchings). Its complement is simple 2-regular on six vertices and hence either a six-cycle or two disjoint triangles. The first cubic graph is the triangular prism, whose perfect matchings number only four (all three vertical edges, or one vertical edge and the unique remaining internal edges in each triangular end). The second is K3,3, whose perfect matchings are exactly six. Since our family has six distinct matchings, it is uniquely the entire K3,3 crossing family up to relabeling. This is a full dimension-six sharp capacity and equality classification for the geometric simplex-arm extension model.

Dimension four similarly has capacity exactly two: all three perfect matchings are forbidden by the sign-cycle star/triangle argument; two are feasible here (and the earlier stronger common-sphere construction also realizes them). The one-dimensional-pair case d=2 is trivial (only one matching).

## 3. Actual controls and a substantive countermechanism

The general condition is not the same as all matchings crossing a common coordinate bipartition. Already in six dimensions take three arms; coordinate orders on coordinates 0,1,2 are respectively (2,1,0), (0,2,1), (1,0,2), and coordinates 3,4,5 their reversals. Their matchings
 M0=01|34|25,
 M1=12|45|03,
 M2=02|35|14
satisfy the inverse-predecessor condition at every arm (checked exactly) but their union graph contains the coordinate triangle 0,1,2, so it has no common bipartition. This is a genuine convex six-dimensional realization by the explicit theorem, not merely a satisfiability construction. Thus the sharp extremal statement cannot be reduced to every compatible family being a subfamily of a fixed bipartite crossing class.

The standalone integer checker builds two actual six-dimensional convex banks by the explicit proof: the maximum K3,3 crossing family (18 vertices, 19 marks), and the nonbipartite three-arm example (12 vertices, 10 marks). It verifies all 90 and 18 inverse-order comparisons, all 228 and 60 exact determinant outsider signs respectively, and 324 and 108 literal support-form equalities/strict inequalities. Each marked facet is certified actual and nondegenerate by independent integer determinant signs. It also enumerates the 16 four-sign choices in the "exactly one shared pair" triple contradiction, recording a coordinate with a forbidden cyclic sign pattern in every case.

## 4. A deep broader conjecture, separate from the theorem

**Perfect-matching capacity conjecture.** For every k≥1, the maximum cardinality of a distinct compatible matching family on 2k core coordinates is exactly k!, and every maximum family consists, up to relabeling, of all perfect matchings between two fixed k-element parts. Equivalently this is the sharp number and rigidity classification of distinct matching arms around one true simplex facet of an actual convex even-dimensional polytope. This is a conjecture for k≥4, not a theorem. The lower bound k! holds explicitly in every k using common/reverse coordinate orders; the upper bound and equality rigidity have now been proved in k=1,2,3 only.

This conjecture predicts that the short local order system possesses a sharp global matching-capacity law far below the number (2k−1)!! of possible matchings, despite actual compatible families already capable of nonbipartite union graphs in k=3. A proof would expose a cross-dimensional rigidity principle; a counterexample could be searched purely combinatorially using the exact equivalence and would immediately give actual rational convex geometry (no separate realizability problem). The potential contrary mechanism is a nontrivial system of coordinate permutations with inverse predecessor coincidences varying from arm to arm, combining many locally valid matching switches without admitting a global reverse-paired order structure. That mechanism is not ruled out by the small-case proof. The conjecture is not a reformulation of an unsolved geometric coordinate feasibility calculation; it is a universal exact extremal prediction motivated by the genuine dimension-four and six thresholds.
