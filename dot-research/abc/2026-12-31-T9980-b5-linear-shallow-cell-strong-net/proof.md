# B5 linear Delaunay complexity and linear weighted strong nets on every ground restriction

**Status:** exact general B5 geometric theorem with two proofs at different scopes. The direct separator construction gives an elementary explicit constant on the full old ground. The stronger arbitrary-ground theorem derives a uniform linear two-trace graph and polynomial-in-depth, linear-in-ground shallow-cell bound, then invokes the standard shallow-cell epsilon-net theorem. All further transfers to exact ball or ellipse traces must separately prove an embedding; this result concerns actual ordinary no-self B5 boundary neighborhoods.

Let H be a demand graph realized by a physical signed matching network in a disk, with old labels on the boundary, not available for transit, and no old self conflict. Fix any subset A of old labels, and any set B of old centers (A and B may overlap). Consider the OPEN-neighborhood ranges
```
F(A,B) = { N_H(b) intersect A : b in B }.
```
Weights on A may be any nonnegative reals with positive total W. A strong weighted epsilon-net must be a subset of A itself, not the center set unless those centers are ground points. For every 0<epsilon<=1 there is such a net of size O(1/epsilon), with an absolute constant independent of H, A, B, paid budget, and weights. The order is sharp, even on independent grounds and center sets. The underlying structural statement is that the 2-trace Delaunay graph on any m ground points has at most 52m distinct edges; the number of different range traces of size at most k is O(m k^3), uniformly on every restriction.

We use the previously proved two-demand Jordan rule: for four distinct old labels a,b,c,d in this cyclic order with demands ac,bd, either both ab and cd or both ad and bc are demands. This follows from two physical simple literal-carrier arcs with alternating endpoints necessarily meeting at a hidden matching pair; same states allow switching directly and opposite states allow switching into mate-reversed paths. No logical transit along a physical matching edge and no old transit are added. This rule suffices for the entire separator/Delaunay argument. For the shallow-cell transfer we additionally use the immediately prior exact theorem that the ordinary open-neighborhood VC dimension is at most 3 for every such H. That exact result covers arbitrary ground and center restrictions.

## 1. Direct demand-separator net on the full old ground

This proof takes A=V(H). The center set B may be arbitrary; for convenience first allow all centers. We give an explicit upper bound
```
floor(5/epsilon) + 2 floor(10/(3 epsilon)) - 2
```
for the number of chosen labels. Unlike the theorem of later sections, this direct construction is NOT claimed to produce a ground-restricted strong net when A is a proper subset: some separator endpoints are centers outside the desired ground.

Let w(v) be the original weights, W their positive sum, delta=epsilon W/5 and q=3 epsilon W/10. Put every old vertex of weight >delta into the initial selected set S. There are at most floor(5/epsilon) such vertices. Set their *working* weights to zero, leaving all other weights unchanged and at most delta. Keep their labels in the circular order. This distinction matters: an initially chosen old vertex may still be an unhit center since the neighborhoods are open; we do not assume a center meets its own range.

Maintain a partition of old labels not used as endpoints of selected demand chords into blocks, each with inherited circular order. Initially take one block containing all old labels, including the initial S. At any stage a center is called hit if it has an *actual neighbor* in S. Each endpoint of any newly selected demand chord is hit by its partner because both are added to S. Thus any currently unhit center x still lies in a unique active block C. Moreover every neighbor u of x lies in that block: if u has been an endpoint, it is in S and x is hit; if x,u were separated by a previous split, their demanded edge alternates with that split's demanded chord having both endpoints in S. Either alternative in the two-demand Jordan rule then gives x adjacent to one of these endpoints, contradiction. Here splitting a block by two of its labels means cutting its cyclic order into the two open arcs and deleting the two endpoints from its active labels. The cyclic ordering on any subblock is inherited from the original physical boundary, so the alternating-endpoint argument remains exact across all recursive block seams. No claim about a hidden-graph separator size is needed.

If all centers with original neighborhood weight >=epsilon W are hit, stop. Otherwise choose such an unhit x. Its neighbors contain no initial S vertex and no selected-pair endpoint, so their working weights still sum to their original weight >=epsilon W. Consider the linear order of C minus x starting after x. There must exist a true neighbor u for which the working weight of the labels strictly before u and the working weight of the labels strictly after u are both >=q. Indeed, if no such neighbor existed, every neighbor would be in the prefix with preceding weight <q or in the suffix with subsequent weight <q. Including the possible last point of the prefix or first of the suffix adds at most delta to each. Each of these two subsets therefore has total working weight strictly less than q+delta=epsilon W/2, and their union has weight <epsilon W, contradiction. This also covers zero weights, empty prefix/suffix, and possible initial heavy center x: x itself is removed from the linear order and need not have positive working weight.

Add x and u to S (x may already be present, which only decreases the number of new points). They are mutually hit, so delete both from their active block and split it into the two open subblocks C_1 and C_2. Each has working weight >=q by construction. The partition invariant persists by the two-demand rule. All previously created leaves not currently split keep their working weights; no later initial-atom removal occurs. If any split happens, every final leaf has weight >=q and the total of leaf weights is at most W. Hence there are at most floor(W/q)=floor(10/(3epsilon)) leaves, and at most floor(W/q)-1 binary splits. If no split occurs the bound also holds since epsilon<=1. This yields the displayed explicit net-size bound. The process terminates after finitely many splits; alternatively each split removes two labels and preserves the invariant. The final hit condition refers to original weights, not to a weakened working threshold.

## 2. Exact structural bound for the Delaunay two-trace graph

Now take A to be ANY subset of old labels, with m=|A|. For an unordered pair {u,v} of distinct points of A, put uv in D(A) if some center has exactly this two-element neighborhood on A. It suffices to permit all old centers; restrictions to B can only lower the count. Separate the graph D_ext(A) of those pairs admitting a witness x outside A. At most m additional distinct pairs can be witnessed by centers inside A, one for each such center. We work with D_ext first. Importantly, the two-point neighborhood means exactly two, not an arbitrary pair contained in a larger trace.

### 2.1. Two alternating-chord restrictions

Regard the old boundary order as points on a strictly convex circle (only to express alternating orders). Let H_A be the induced old demand graph on A.

(i) **No edge of H_A can cross an edge of D_ext with four distinct endpoints.** If ij is a demand and uv is a D_ext pair with outside witness x, assume i,u,j,v alternate. The two edges x-u and x-v are demanded, while x-i and x-j are absent. The point x is distinct from all four ground labels. It belongs to one open side of ij; the spoke from x to the other one of u,v alternates with ij, and either switch would require x adjacent to i or j. This is impossible.

(ii) **Any two crossing D_ext edges force a connecting ground demand.** Suppose uv and st alternate, with outside witnesses x,y for exactly {u,v} and {s,t}. The witnesses are distinct, neither in A. Draw the two-spoke polygonal arcs u-x-v and s-y-t using the convex circle coordinates. At least one pair of spokes must alternate, with one endpoint in {u,v} and one in {s,t}: otherwise the polygonal arcs, having six distinct endpoints/joints and no crossing, are disjoint, and their boundary joints x,y can be moved a tiny amount to the open disk preserving disjointness, giving disjoint arcs connecting alternating endpoints. This contradicts Jordan separation. Equivalently one may reason directly on the cyclic order of these six distinct labels. A spoke crossing x-a and y-b for a in {u,v}, b in {s,t} cannot switch to x-b and y-a because those two cross-neighborhoods are absent. Therefore the other Jordan switch yields the actual demands x-y and a-b. In particular, at least one H_A edge connects the endpoints of the two crossing D_ext edges. No assumption is made that all four possible connectors exist.

These facts hold even if some D_ext pair also admits a center inside A; simply use its guaranteed outside witness. For an inside-only pair the preceding reasoning could fail when a center is one of the other pair's endpoints; this is why we account for at most m inside-center edges separately.

### 2.2. Maximal subdivision by demand chords

For m<=2 the desired bound is immediate. For m>=3 draw the convex m-gon on A. Add any inclusion-maximal set of its nonintersecting interior diagonals that belong to H_A; polygon boundary sides are included for the subdivision whether or not demanded. Because the diagonals do not cross, they partition the polygon into convex cells. If there are d selected diagonals, d<=m-3, and the sum of the numbers of cell vertices is
```
sum_C m_C = m+2d <= 3m-6.
```
Every D_ext edge lies in at least one closed cell: by (i) it cannot properly cross any chosen diagonal. Edges lying on shared sides may be counted in both cells, which can only enlarge our upper count. Moreover every H_A demand with both endpoints in a given cell is a cell boundary edge. A demand diagonal interior to that cell could still be added without crossing any selected diagonal, contrary to maximality. This statement is about the cell's vertex subset: there may be H_A edges outside that do cross each other, but those are not additional internal cell diagonals.

### 2.3. Linear count within one cell

Fix a cell of M>=3 vertices. Write D_C for the D_ext edges with both endpoints in it. Independently mark each cell vertex with probability 1/2, then keep precisely those marked vertices whose two immediate cell-boundary neighbors were unmarked. Call the retained set I. It has no consecutive pair in this cycle. Because ground demands within the cell occur only on cell sides, I is independent in H_A. Fact (ii) then says D_C[I] has no properly crossing chords. For any number s of retained points its edge count is at most 2s (the usual elementary outerplane graph bound, also valid for s=0,1,2). In particular,
```
E |E(D_C[I])| <= 2 E|I| = M/4.
```
Any nonconsecutive cell pair u,v is retained jointly with probability at least 1/64: both vertices are required marked, with at most four distinct other vertices required unmarked. There is no incompatible mark requirement since the pair is nonconsecutive. Thus if e_int counts the D_C edges not on cell sides,
```
e_int / 64 <= E |E(D_C[I])| <= M/4,
e_int <= 16 M.
```
There are at most M side edges, so |E(D_C)|<=17M. Summing over all cells and adding back the at most m inside-center witnesses proves
```
|E(D(A))| <= 17(3m-6) + m <= 52m .
```
This is a uniform hereditary two-trace bound on every choice of A in every actual H. Notice that the Delaunay graph itself is NOT claimed to be straight-line planar in the original cyclic order. There are actual crossing examples; the connector mechanism is essential.

## 3. From two-traces to all shallow traces

Fix m ground labels A and k>=2. Define a depth-k pair graph G_k(A) with an edge uv whenever some neighborhood trace on A of size <=k contains both endpoints. For each such edge fix one witnessing trace of size s, 2<=s<=k. Sample each ground label independently with probability 1/k to form A'. For any edge of G_k(A), its fixed witness restricts to exactly that pair on A' with probability
```
(1/k)^2 (1-1/k)^(s-2) >= 1/(4 k^2).
```
The inequality holds for every integer k>=2 (for example (1-1/k)^k>=1/4). Thus by linearity of expectation and the actual two-trace bound on A',
```
|E(G_k(A))|/(4 k^2) <= E |E(D(A'))| <= 52 m/k,
|E(G_k(A))| <= 208 m k.
```
This is the standard Clarkson-Shor sampling transfer, with the center allowed to move from outside to inside the sample, which our D(A') definition covers.

For every U subset of A, the induced graph G_k(A)[U] is a subgraph of G_k(U): the witnessing trace can only shrink upon restriction and still contains the given pair. Therefore every induced subgraph has average degree <=416k and there is a degeneracy ordering with at most 416k later neighbors per vertex. Every nonempty shallow trace T of size <=k spans a clique of G_k(A) (singletons are trivial). Let v be its first vertex in this ordering. Then all remaining vertices of T are among the at most 416k later neighbors of v. The distinct traces assigned to v remain distinct when restricted to this set together with v, and are traces of the original neighborhood family. Its VC bound is 3, so by Sauer-Shelah their number is bounded by
```
sum_{j=0}^3 binom(416k+1,j) = O(k^3).
```
Summing over m vertices and allowing one empty trace proves the announced bound O(m k^3) (for m>=1), also for k=1 directly. The constants are absolute, even when the number of centers is arbitrarily larger than m. This is linear shallow-cell complexity with a polynomial dependence on the depth. It is stronger than the earlier standalone VC=3 result and is not obtained from VC alone.

## 4. Standard shallow-cell theorem, and real-weight lifting

We now apply a standard externally established epsilon-net result, not an unproved B5 assertion. For a finite set system of constant VC dimension d, when the number of distinct traces of size <=k on any m points is at most m times a nondecreasing shallow-cell bound phi(m,k), the theorem of Mustafa, Dutta and Ghosh (*A Simple Proof of Optimal Epsilon Nets*, Theorem 1 in the authors' PDF below) gives unweighted strong nets of size
```
O( epsilon^(-1) log phi(8d/epsilon,24d) + d/epsilon ).
```
This is the shallow-cell epsilon-net principle of Chan, Grant, Könemann and Sharpe (2012), with a direct later proof via packing. Our phi(m,k)<=C k^3 and d<=3 make the logarithm an absolute constant, so the strong net is O(1/epsilon) and consists only of elements of the specified ground A. More precisely one may enlarge phi to max(2,C k^3), and if d=0 use a trivial net for the single possible trace; any d=1,2,3 is bounded by the same universal constant. The imported result is a finite set-system theorem, not restricted to Euclidean points or fractional physical matchings.

Primary source consulted: 
- Nabil H. Mustafa, Kunal Dutta, Arijit Ghosh, author-hosted theorem PDF, https://lipn.univ-paris13.fr/~mustafa/Research/Papers/simpleproofepsnets.pdf (Theorem 1, following the shallow packing lemma; title and publication details on first page). It states the required bound with phi(m,k) depending on both arguments and explicitly defines epsilon-nets as subsets of the ground. Its introduction credits the preceding general shallow-cell methods of Chan, Grant, Könemann and Sharpe.
- Nabil H. Mustafa, *Sampling in Combinatorics and Geometry*, author-hosted book https://lipn.fr/~mustafa/Books/SCGSS/book-samplingincombinatorics.pdf , Chapter 6 theorem 6.2 and Chapter 8 rational weight duplication; optional background. The proof above uses only the finite theorem, plus the explicit lifting below.

For completeness, transfer from unweighted finite ground to arbitrary nonnegative weights by duplication. Normalize to W=1. First let weights be rational, and replace each positively weighted label a by an integer number of formal clones proportional to its weight. A range contains precisely all or none of a label's clones, and no zero-weight label is cloned. This is an auxiliary set system only, not a claim that physical old vertices are cloned without changing the signed network. On any restriction of m clones, its projection to original ground labels has at most m points, and any trace with <=k clones projects to a distinct trace with <=k labels. The projection is injective on the clone traces because membership is identical across all selected clones of one label. Hence the same O(m k^3) shallow-cell bound holds; VC dimension has not increased either, since two clones of one label cannot be separated. The unweighted theorem on clones yields a net whose image is a subset of A of no larger size and hits every epsilon-heavy rational weighted trace. No outside center is selected.

For arbitrary real weights, approximate the normalized weight distribution on its positive support by a normalized rational distribution of total absolute error <epsilon/2, leaving zero-weight labels at zero. A range of original weight >=epsilon then has rational weight >epsilon/2. Use a rational weighted (epsilon/2)-net as above. Its image lies in the original positive support, hits all original heavy traces, and is O(1/epsilon). This avoids assuming rational weights in the final theorem or relying on a hidden limiting argument.

Sharp order: for q=floor(1/epsilon), realize q independent demanded edges by q separate paid relays in disjoint consecutive boundary intervals. Let A choose one endpoint of each edge with uniform weight 1; use the opposite endpoints as centers. All q singleton ranges have weight 1>=epsilon q. Every strong net must contain all q distinct ground labels, so the general bound has order Theta(1/epsilon). The same witness gives an Omega(1/epsilon) lower bound when extending the ground to all old labels and assigning zero weight to the other endpoints.

## 5. Exact native controls and what they show

The included native replay generates actual signed networks (random rotations of hidden comparison trees, rational straight-chord signed arrangements, nonbipartite full-crossing rectangle arrangements, and separated physical matching components) and learns all old demands by literal BFS with no-self and actual rotation/outer-boundary checks before testing any neighborhood theorem. It reuses the established geometry generators from the preceding VC/support packet, but adds independent arbitrary-ground checks. It includes actual crossed 2-trace stock data; outside-center adjacency and ground connectors are independently confirmed for every crossing and every crossing pair of spokes. In 127 physical stocks through n=32, the replay tests 1012 arbitrary ground stocks, not merely independent grounds. It checks every disjoint ground-demand/2-trace pair, maximal subdivision containment and cell-local maximality. On cells of size <=9, all Bernoulli mark patterns are enumerated to check the expectation, the joint-retention minimum, and noncrossing on retained independent sets. The depth and shallow-count bounds are tested on k=2,3,4,5 via actual traces and exact degeneracy. The direct separator net is replayed with weighted data and complete post-net checks; an additional 30 targeted physical disjoint-biclique banks force balanced splits, including already-selected initial heavy centers and zero-working-weight centers, with every unhit-block neighborhood invariant checked. The arbitrary-ground asymptotic strong net existence is proved by the analytic shallow-cell transfer and the cited theorem: the replay does not pretend to implement that theorem's general randomized procedure.

This package does not imply ordinary fixed-circle B5 feasibility is solved, nor a price-optimal paid network construction, nor a general bound for free 3D balls or rotating ellipse ranges. The new link is that the signed planar no-self conflict geometry has *linear-in-ground shallow-cell sparsity and the same order of epsilon-net size as planar pseudodisk-type range systems*, even on arbitrary old ground restrictions, despite arbitrary paid network depth. Whether actual such hypergraphs admit an appropriate universal pseudo-disk representation, or a sharper optimal Delaunay structural characterization, remains an independent problem.
