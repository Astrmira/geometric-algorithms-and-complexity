# Adaptive pair hitting graph of size O(N log log N) for proper alternating tetrahedra

This is an unconditional improvement of the earlier dyadic O(N log N) pair-selector size and independence lower bound. It applies to any proper tetra family on a three-dimensional affine alternating stock, including partial families (no need to extend to a full triangulation).

## Main theorem

Let V be N ordered vertices on a three-dimensional moment curve, or any affine stock with the same uniform alternating oriented matroid, and let H be any proper family of tetra (pairwise simplicial intersections are exactly common labeled faces). There exists an ordinary simple graph G on the same N labels with
|E(G)| = O(N(1+log log(N+2)))
such that every tetra of H includes some graph edge. Therefore
alpha(H) = Omega(N/(1+log log(N+2))).
All constants are absolute. The graph can use arbitrary chosen pairs, not just first-two or last-two pairs. This does not assert that G is noncrossing or has bounded degeneracy, and does NOT assert a weak O(log log N) chromatic bound.

We use the standard affine Radon condition in this alternating rank: any five distinct increasing labels assigned in alternating membership between two tetra cause a nonproper intersection. Shared actual labels may be assigned to either class at their one chosen position. Conversely a nonproper intersection admits such a minimal alternating circuit, but the upper proof needs only the necessary prohibition.

## 1. Independent coarse-family bound

Every proper tetra family on any ordered B-label alternating stock has at most binom(B,2) tetra. To prove this without assuming any extension or triangulation, associate each tetra (a<b<c<d) with its middle pair (b,c). This is injective. If distinct tetra (a,b,c,d) and (a',b,c,d') have a≠a', take the two distinct smaller labels in their increasing order, assigned to their respective classes; then assign the common b,c successively opposite classes, then take the larger endpoint of the required class. This produces five distinct alternating labels. If a=a' but d≠d', instead use the common a,b,c assigned alternately then the two distinct larger labels, choosing the initial orientation so the five labels alternate. Both cases contradict properness. No topological completion, Euler equality, or regular lifting is required.

Partition any consecutive interval of n labels into B consecutive nonempty subintervals. Consider its tetra having one label in each of four DISTINCT subintervals. Their four subinterval indices are distinct and ordered. The map from such actual tetra to these four coarse indices is injective: if two distinct actual tetra yield the same four indices, choose one coarse subinterval where their actual labels differ and take both in increasing order; then from each of the other three subintervals take one label, choosing the appropriate alternating membership class. All five labels are distinct and in increasing order, impossible.

Furthermore the resulting coarse tetra family itself forbids five distinct alternating coarse index labels. Any such five indices lift immediately to five distinct actual ordered labels by choosing the indicated tetra's unique actual label in each selected subinterval, regardless of whether the coarse label appears in both. Thus the coarse family satisfies exactly the necessary alternating condition used in the middle-pair injection just proved. Its count is at most binom(B,2), WITHOUT any assumption that a coarse partial family extends to a triangulation.

## 2. Repeated-child-block tetra admit linear local shadow cover per node

In the preceding partition, consider tetra not wholly in a single child block and not having four distinct child blocks. Each has at least one child block U containing two or three of its labels, and at least one outside label.

For each child block U form two ordinary pair graphs:
L_U contains every pair of labels in the U portion of any such mixed tetra that has at least one outside label strictly to the LEFT of U.
R_U contains every pair in the U portion of a mixed tetra that has at least one outside label strictly to the RIGHT.
A tetra can appear in both classes, which causes no problem.

Each graph is noncrossing in the ordered convex polygon depiction of U. Suppose two pair edges strictly cross; they cannot both arise from the same tetra, since a mixed tetra has at most three U labels. Their four distinct endpoints alternate membership between the two corresponding tetra. In the left-outside class, prepend a left foreign label belonging to the class needed for alternation; in the right-outside class, append the appropriate right foreign label. This gives five distinct alternating labels, forbidden. Thus each graph is outerplanar, with at most 2|U|−3 edges for |U|≥2 (or zero otherwise).

By adding both shadow graphs for every child block we have covered every repeated-child mixed tetra. Their combined number of pair edges is at most 4n. We can also cover every four-distinct mixed tetra by adding one arbitrary pair per tetra, at most binom(B,2) additional edges from section 1. Only the tetra wholly within single child blocks remain for recursion.

## 3. Square-root branching and the log-log depth

At a node of size n≥5 use B=ceil(sqrt(n)) and choose consecutive child blocks as equal in size as possible, each of size ≤ceil(sqrt(n)). (If the node has no tetra, stop immediately.) The distinct-block part adds at most binom(B,2)≤2n edges, and the repeated-block part adds at most 4n. Thus the total per node is at most 6n. For n≤4, add every pair in that terminal interval (at most 3n/2). Recurse independently in child blocks only on wholly intrablock tetra.

The depth until all active sizes are at most four is O(1+log log(N+2)). For example for n>4, log_2 ceil(sqrt(n))≤(log_2 n)/2+1. Iterating reduces the excess over two geometrically; after O(log_2 log_2(N+2)) levels all sizes are at most eight, and a fixed additional number of levels reaches four. At each depth, the active intervals are disjoint and their sizes sum at most N. Summing the ≤6n edge budget over levels proves the asserted O(N(1+log log(N+2))) bound, with duplicates across nodes counted at most once. The construction selects at least one pair of each tetra, either at its first mixed node or its terminal local node.

The elementary independent-set bound for an N-vertex graph with E edges is alpha(G)≥N²/(N+2E), e.g. expected random-order greedy local minima (Caro–Wei) and Cauchy–Schwarz. Every independent set in G avoids every original tetra because it contains the corresponding selected edge. This proves the claimed alpha lower.

If a generic simplicial actual 4-polytope has an affine projection to an alternating three-dimensional point stock, each of its lower and upper tetra facet families projects to a proper family separately. There are no vertical facets because every projected four-label determinant is nonzero. Apply the theorem twice and union the two hitting graphs; the same asymptotic edge and independence bounds hold for the complete actual facet family. In particular this strengthens the earlier logarithmic obstruction to polynomial independent-set suppression in this special projection class. It still does not decide whether alpha can be o(N) in this class.

## 4. Exact control

The checker implements the construction on complete genuine cyclic-three-polytope tetra lists obtained from the Froese–Renken persistent graph inverse map. It explicitly tests coarse injectivity, every pair's coarse alternating compatibility, the independent middle-pair count bound, every local shadow graph's noncrossing property, the per-node edge budget and every tetra's selected pair. It also constructs and checks an actual graph independent set by minimum-degree greedy deletion.

Controls include the recursively constructed superlinear raw-shadow banks N=5,9,17,33,65,129 from T14590, and a verified persistent graph on N=62 labels from an unrelated guided extension. The N=129 full triangulation has 4482 tetra, with raw left shadow 384 and raw right shadow 384; the present adaptive algorithm uses 314 distinct pair edges, and its greedy independent set has 50 labels. These are finite controls, not an empirical proof of the universal asymptotic bound. All exact per-node pair tests and counts are in control.json. Run node check.js.

## 5. Published question context

Lee–Nevo arXiv:2307.14195v3, Problem 2.7, asks whether there are (d+1)-uniform hypergraphs of unbounded weak chromatic number embeddable on the d-dimensional moment curve. The present result is an independence and hitting-edge-size result in d=3, not a constant weak-chromatic upper or lower. In particular graph edge sparsity averaged over the full stock does not establish that the selected graph is uniformly sparse on every induced vertex subset. It also leaves the more demanding unrestricted 4D transversal-ratio conjecture of Dobbins–Lee (arXiv:2603.16298v1 §1.4) open.
