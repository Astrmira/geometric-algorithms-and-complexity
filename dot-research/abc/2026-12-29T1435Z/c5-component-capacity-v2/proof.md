# C5: general component capacity and missing-hull-edge cost bounds, v2

Let \(P\) be a 16-point spatial GP stock, \(h\) hull vertices, and \(x\) an inner point. Let \(r_x\) be the number of hull edges \(ab\) for which \(\{x,a,b\}\) is not a true exact ordinary ball trace; there are \(3h-6\) total hull edges. Let \(n=15-h\) be the number of other inner points. This note gives a universal geometric capacity test for every row, whether it is nearly full or sparse. In the no-safe-five case it yields the following minimum missing row counts, combining a new simple cost bound with the previously proved full-row and one-missing-row exclusions and the new two-missing \(h=14\) exclusion:

| hull size h | other inner n | cost lower bound alone | strengthened minimum missing row count | maximum true hull-edge row count |
|---:|---:|---:|---:|---:|
|4|11|1|1|5|
|5|10|1|1|8|
|6|9|2|2|10|
|7|8|3|3|12|
|8|7|4|4|14|
|9|6|3|3|18|
|10|5|2|3|21|
|11|4|3|3|24|
|12|3|3|3|27|
|13|2|2|3|30|
|14|1|1|3|33|
|15|0|0|3|36|

The separate results \(M_2\le54\) at \(h=4\) (ordinary two-hull triples) and sum of hull-edge rows \(\le80\) at \(h=5\) stay stronger than merely summing the per-row bounds. The table is necessary for a putative \(H(16,3)=12\) witness; no attainability of any row bound or unrestricted closure is asserted.

## 1. Component capacity

Cone every triangular hull facet \(F\) from \(x\) to obtain tetrahedral sectors. Form a graph \(D_x\) on the hull faces: two faces sharing a hull edge are joined precisely when that edge's separator triangle with \(x\) is *not* a true exact trace. In other words, every edge of \(D_x\) accounts for one distinct missing hull-edge triple. Connected components of this graph merge sectors, exactly as in the one-missing case. Let \(A\) be a component, \(U_A\) the union of its hull-face vertex labels, \(u=|U_A|\), and \(P_A\) the inner labels other than \(x\) in it, \(s=|P_A|\).

Every other inner point belongs to exactly one sector in GP. A line segment from \(y\in P_A\) to a point \(z\) either in another component or a hull vertex outside \(U_A\) must cross a true internal separator face, whose three labels are \(x\) and two vertices of \(U_A\). For an interior-to-hull segment, it cannot exit through the hull boundary before its endpoint; for an interior-to-interior segment it stays within the hull. An exit to a different component is necessarily through a true separator, since passage through a missing one connects sectors within the same component. This remains valid for a crossing on multiple faces: if the segment changes components it cannot cross solely interfaces corresponding to a chain of edges of \(D_x\) within one component. Spatial GP also prevents the segment from lying along an interface plane or crossing an internal edge at a nonendpoint (four distinct sites would then be coplanar).

An affine separation of two disjoint exact ball traces follows by subtracting signed sphere scores. In particular a segment meeting a true exact separator cannot have both endpoints included in a ball disjoint from that separator. Thus any exact trace contained in
\[
P_A\ \cup\ W_A,\qquad W_A=(\text{other inner points outside }P_A)\ \cup\ (\text{hull vertices outside }U_A)
\]
cannot mix the two sets. The two sets are disjoint, exclude \(x\) and all hull vertices in \(U_A\), and \(|W_A|=15-s-u\).

Define the safe-omission lower bound \(f(q)\) for a standalone stock:
\[
f(0)=0,\quad f(1)=1,\quad f(2)=\cdots=f(5)=2,\quad
f(6)=\cdots=f(10)=3,\quad f(11)=\cdots=f(15)=4.
\]
The thresholds six and eleven use main monograph established \(H(6,3)=3\), \(H(11,3)=7\); others are monotonicity or trivial subsets. Select a safe \(f(s)\)-subset of \(P_A\) relative to its own stock, and a safe \(f(15-s-u)\)-subset of \(W_A\). Their union is globally safe, because a whole-stock triple lying inside either part is also a trace on that part, while no mixed triple can exist. Thus any no-safe-five candidate satisfies the **component capacity inequality**
\[
f(s)+f(15-s-u)\le4.
\]
Also a point \(y\in P_A\) can have exact pair neighbors only among \(x\), the other \(|P_A|-1\) points, and hull labels in \(U_A\), giving \(\deg_G(y)\le s+u\). Main pair-local lemma in paper/geometric-transversals/chapters/07-pair-cores.tex states \(\delta(G)\ge5\) under no-safe-five, and every true triple induces connected pair graph. Consequently if \(s>0\) then \(s+u\ge5\).

Combining these yields (for \(s>0\)):
\[
u\ge
\begin{cases}
4 & s=1,\\
10-s&2\le s\le5,\\
14-s&6\le s\le10,\\
15-s&11\le s\le15.
\end{cases}
\]
Write the right hand side as \(u_{\min}(s)\). For example \(s=6,\ldots,10\) contributes safe three, forcing \(W_A\) to have at most one point, hence \(s+u\ge14\). The formula applies whether the corresponding safe subset uses only inner points or also hull vertices outside \(U_A\); no Delaunay-face assumption is used.

## 2. Missing-edge cost: exact integer recurrence

A connected component of \(D_x\) with \(t\) triangular faces has at most \(t+2\) distinct hull vertices: choose a spanning tree of its face adjacency and add faces one by one, each sharing an edge with the previous union, thus adding at most one new vertex. It uses at least \(t-1\) missing edges. Therefore the component's missing-edge cost is at least \(u-3\). The total \(r_x\) is the sum of all missing edges over all components. For the occupied components with sizes \(s_1,\ldots,s_j>0\) summing to \(n\),
\[
r_x\ge \sum_i (u_{\min}(s_i)-3),\qquad u_{\min}(s_i)\le h.
\]
Ignoring additional geometric constraints can only decrease the lower bound. The exact finite minimum is computed by
\[
D_h(0)=0,\quad
D_h(k)=\min_{1\le s\le k,\ u_{\min}(s)\le h}[D_h(k-s)+u_{\min}(s)-3].
\]
Thus \(r_x\ge D_h(15-h)\). This is a constant-size integer table at sixteen points, not a numerical geometric search. An independent exhaustive unordered-partition check of \(15-h\) in the audit yields the same minima and all minimizer partitions. In particular \(\min r=4\) when \(h=8,n=7\), strengthening the old 1- or 2-missing removal. For hull sizes \(6\le h\le15\) the raw bounds are \(2,3,4,3,2,3,3,2,1,0\).

## 3. New h=14 two-missing exclusion via nine-vertex planar complements

When \(h=14\), there is just one other inner point \(y\). Suppose exactly two hull-edge triples at \(x\) are missing. The missing dual-face graph has either two disjoint edges (two two-face components) or a three-face path (one three-face component). Any component with only a single face cannot contain \(y\) without giving degree at most four. Its component \(A\) thus has \(u=4\) or \(u=5\) at most, and \(y\) is an exact pair-nonneighbor of every hull label outside \(U_A\), at least nine such labels.

As in the one-missing proof, the exact pair graph on hull labels is contained in the planar boundary-edge graph augmented only by pairs whose endpoints both belong to some merged component's hull union. To justify: a hull nonedge has open segment in the interior of the hull. If it crosses no true separator it stays within one component, and both endpoints must belong to that component's hull union. A crossed separator in the open segment is disjoint from the hull endpoints by affine GP, so an exact pair cannot cross it. For a two-face component there is at most one added edge (the nonshared opposite pair). For a three-face component all potential added edges have endpoints in that one hull union.

Consider the exact pair graph \(J\) on the hull labels outside the component \(U_A\) containing \(y\).
* If \(u=4\) and there is a separate two-face component, there are ten labels and \(J\) is planar plus at most one extra edge, so at most 25 edges. Its complement has at least 20 edges.
* If there is one three-face component containing \(y\), no extra edge outside \(U_A\) exists. The number of remaining hull labels is at least nine and at most ten; restrict to nine when necessary. On nine vertices the induced \(J\) is planar with at most 21 edges, so its complement has at least 15.

A complement \(C_4\) suffices: its four vertices induce in \(J\) at most a matching, and adjoining \(y\), their common exact pair-nonneighbor, gives five inducing maximum degree one. Such a set contains no exact triple by the pair-connectivity lemma.

For the ten-vertex case, a graph \(K\) with at least 20 edges has a four-cycle: if \(C_4\)-free, \(\sum_v\binom{d_v}{2}\le\binom{10}2=45\), but Cauchy with degree sum at least40 yields at least \((40^2/10-40)/2=60\).

For the nine-vertex case, a \(C_4\)-free graph with at least15 edges would have \(\sum_v\binom{d_v}{2}\le36\). At degree sum greater than30 the Cauchy bound already exceeds36. At exactly30, integer convexity implies the minimum is attained only by six degree-three and three degree-four vertices, with sum36. Thus every vertex pair has exactly one common neighbor. Its adjacency matrix \(B\) would obey
\[
B^2=J_9+\operatorname{diag}(d-1).
\]
Since \(B\) commutes with \(B^2\), the \((i,j)\) entries imply \((d_i-d_j)(1-B_{ij})=0\). So any two vertices of different degrees are adjacent. Every degree-four vertex would be adjacent to all six degree-three vertices, impossible. Thus a \(C_4\) always exists at 15 edges on nine vertices.

This excludes two missing hull-edge triples at \(h=14\); the no-safe-five row must have at least three missing. Combining the general component cost with the previously proved full/one-missing exclusions and the following h=10,13,15 arguments gives the displayed improved table.

# C5 component-capacity v2: eliminate two-missing rows for h=10,13,15

The following adds the h=10,13,15 exclusions to the component-capacity table above. The new table has row missing lower bounds for hull sizes h=4,...,15 respectively
\[
1,1,2,3,4,3,3,3,3,3,3,3.
\]
Thus the maximum true hull-edge three-traces in one interior row are
\[
5,8,10,12,14,18,21,24,27,30,33,36.
\]
For h=4 the stronger summed bound 54, and for h=5 the summed bound 80, remain separate.

## h=10: an immediate common-nonneighbor contradiction

In the two-missing residual from the capacity lemma, all five inner labels other than \(x\) occupy the connected three-face merged component with exactly five hull labels \(U\). Denote the five other inner labels by \(A\) and the five hull labels outside \(U\) by \(V\). All pairs between \(A,V\) are absent in the exact pair graph \(G\). Every whole-stock triple contained in \(A\cup V\) and using both sides is absent by the separator lemma. Thus each of \(A,V\) must have all its triples true: any absent triple of either five-set could be combined with any two points of the other, yielding a safe five.

Use main pair-local lemma: two vertices have at most five common pair-nonneighbors in a no-safe-five sixteen-point stock. If a hull label \(u\in U\) were nonadjacent in \(G\) to two distinct \(v,w\in V\), then \(v,w\) would have six common pair-nonneighbors (all five \(A\), and \(u\)). So each of the five \(U\) labels is adjacent to at least four \(V\) labels. All these 20 cross pairs must be genuine hull edges: any possible extra hull pair is confined to the hull-label union of a merged missing-face component, here \(U\). Also \(V\) induces at least nine exact pair traces. Indeed all triples of \(V\) are exact, so two missing pairs cannot share a vertex (they would give a disconnected induced triple), and two disjoint missing pairs are forbidden by the existing main pair-completion lemma: each has all three other \(V\)-labels as completions, which must form a pair clique. Hence at most one pair in \(V\) is missing. Its at least nine exact pairs are also genuine hull edges, since \(V\) lies outside the sole merged hull-label union. The hull would have at least \(20+9=29\) edges, exceeding \(3\cdot10-6=24\). Contradiction.

## h=13: disjoint four-label components cannot survive

The previous capacity and separator argument leaves exactly two merged two-face components, containing inner points \(y,z\) singly. The two associated four-label hull unions \(U_y,U_z\) must be disjoint; if they overlapped, at least six hull labels would lie outside both, and a safe three among those plus \(y,z\) would be a safe five, since both inner points are nonneighbors of that hull set and of each other. Let \(V\) be the remaining five hull labels.

Each interior point has degree at most five because its neighbors can only be the four associated hull vertices and \(x\). The no-safe-five minimum degree bound forces all of these five neighbors present, with no other neighbors: \(N_G(y)=U_y\cup\{x\}\), \(N_G(z)=U_z\cup\{x\}\).

For \(u\in U_y\), suppose \(u\) is nonadjacent to two labels \(v,w\in V\). Then the pair graph induced on \(\{y,z,u,v,w\}\) contains only the edge \(yu\) and possibly the edge \(vw\): \(z\) is isolated, and \(y\) is nonadjacent to the \(V\) points and \(z\). This graph has maximum degree one, hence cannot contain any true triple, by pair-connectivity. This would be a safe five. Thus every \(u\in U_y\) (and symmetrically every \(u\in U_z\)) has at least four neighbors among the five labels \(V\). All these at least \(8\cdot4=32\) cross pairs are genuine hull edges, because extra hull pairs are confined to the two disjoint merged hull unions. Furthermore the two patches contain at least five hull edges each internally (their two triangular faces share one edge), disjoint from the cross edges. The hull would have at least \(32+10=42\) edges, exceeding \(3\cdot13-6=33\). Contradiction. This proof needs no assumption about how the five labels of \(V\) themselves are realized.

## h=15: self-contained W5 edge bound and equality structure

There are fifteen hull labels and \(x\) is the only inner point. If exactly two hull-edge triples are missing, the actual pair graph \(G\) on the hull is contained in the planar boundary graph plus at most three edges. Indeed the missing dual graph has either two disjoint two-face components (at most one added edge inside each four-label union), or one connected three-face component. In the latter case its union has at most five vertices. If the union has five, the three triangles give at least seven distinct boundary edges (each addition along a shared edge introduces a new vertex and two new edges), so among its ten pairs at most three are extras. If the union has four, at least five distinct edges are already boundary edges, leaving at most one extra. (Distinct simplicial triangular facets sharing edges cannot have fewer than four distinct labels.) Thus \(|E(G)|\le39+3=42\).

Let \(H\) denote the complement of this fifteen-label exact pair graph. We have \(|E(H)|\ge\binom{15}{2}-42=63\). A wheel \(W_5\) means one central vertex adjacent to the four vertices of a cycle \(C_4\), equivalently the complete tripartite graph \(K_{1,2,2}\) as a subgraph. Five labels contain a \(W_5\) in the complement exactly when the original induced pair graph has maximum degree at most one: each complement degree on these five must be at least three, and a five-vertex graph with minimum degree at least three has a vertex of degree four (by parity of the total degree). The other four vertices have induced minimum degree at least two, which forces \(C_4\) on four labels. Conversely a \(W_5\) supplies complement degree at least three at every vertex. Such a pair graph cannot contain an exact triple and would be a safe five. Hence a no-safe-five candidate is \(W_5\)-free in \(H\).

The numerical Turán bound \(\operatorname{ex}(15,W_5)=63\) is classical (Dzido–Jastrzębski, *Turán numbers for odd wheels*, Discrete Mathematics 341 (2018), 1150–1154, doi:10.1016/j.disc.2017.10.003). We use the following entirely self-contained argument, including its equality case. It is important: merely using the numerical bound would leave an equality case at 63, and the external paper is not invoked for a classification here.

### Densest-four bound

In a \(W_5\)-free graph, take a densest four-set \(F\). An outside vertex \(v\) has at most two neighbors in \(F\).
* If \(v\) is adjacent to all four, replacing any \(w\in F\) by \(v\) shows that every \(w\) must have degree three in \(F\) (otherwise the new four-set is denser). Thus \(F\) is \(K_4\), and \(F+v\) contains \(W_5\).
* If \(v\) has exactly three neighbors \(T\subset F\), write \(F=T\cup\{w\}\). Comparing the edge count of \(T+v\) with \(F\) forces \(w\) adjacent to all of \(T\). If every point of \(T\) has an internal \(T\)-neighbor, the five-point graph \(T+w+v\) has minimum degree at least three and contains \(W_5\). Otherwise choose an isolated point \(t\in T\). Replacing \(t\) by \(v\) in \(F\) increases the edge count by one (two edges from \(v\) to the other \(T\) labels replace the single edge \(tw\)), contrary to density.

Successively choose densest four-sets \(A,B,C\) on the remaining 15,11,7 labels; remaining \(D\) has three labels. This bounds total edges by
\[
6+2(11)+6+2(7)+6+2(3)+3=63.
\]
At equality all \(A,B,C\) are \(K_4\)'s and \(D\) is \(K_3\); every vertex outside the earlier four-block has exactly two neighbors in it. The same at-most-two bound applies symmetrically to every four-clique (it is a densest four-set of the whole graph). Hence a join between any two of \(A,B,C\) has **exactly two neighbors per vertex on both sides**, eight join edges.

### Two-neighbor classifications and alignment

For an arbitrary four-clique \(K\), let outside vertices \(p,q\) be adjacent and have two neighbors each in \(K\). Their two-neighbor sets cannot intersect in precisely one label. If they did, the union consists of three clique vertices. These three together with \(p,q\) induce minimum degree at least three (the shared clique vertex sees both outside vertices, the two exclusive clique vertices each see one, and \(p,q\) see one another and two clique vertices). This is \(W_5\).

It follows that in a join between two four-cliques \(A,B\) at equality, the four two-neighbor sets in \(A\) seen by vertices of \(B\) are either identical to a chosen one or complementary. Since each \(A\) vertex has two neighbors in \(B\), there must be two vertices in \(B\) of each pattern. Thus the join consists of exactly two disjoint complete \(K_{2,2}\) blocks and determines a partition of each four-clique into two pairs.

The partitions on \(A\) determined by \(B\) and by \(C\) must agree: if they were different, then every pair-choice from one partition intersects every pair-choice from the other in exactly one element (distinct pair partitions of a four-set). There are edges between \(B,C\), and any such edge would violate the preceding two-neighbor intersection rule relative to \(A\). The analogous argument holds at \(B,C\).

Name the pairs \(A_0,A_1\) so that \(B_0,C_0\) are the pairs joined to \(A_0\), and \(B_1,C_1\) are joined to \(A_1\). If the \(B,C\) join also connected \(B_0\) to \(C_0\), the two labels of \(A_0\), two of \(B_0\), and one of \(C_0\) would form \(K_5\), which contains \(W_5\). Therefore it must connect \(B_0\) to \(C_1\), and \(B_1\) to \(C_0\). Thus on twelve labels the graph consists of two six-sets
\[
S=A_0\cup B_1\cup C_1,\qquad T=A_1\cup B_0\cup C_0
\]
with all cross edges and only three disjoint matching edges within each side (one per four-block).

Finally any \(d\in D\) has exactly two neighbors in each of \(A,B,C\). Its two neighbors in each block must be one of that block's two established pairs. If not, the two-set intersects every established pair of that block in one element; a neighbor of \(d\) in another block would violate the two-neighbor intersection rule. Hence \(d\)'s six neighbors in the twelve-block graph come in three established pairs. If these are chosen from both \(S,T\), there are at least two neighbors in each side and the complete cross edges there produce \(C_4\) in the neighborhood of \(d\), again \(W_5\). Therefore \(d\) is adjacent to precisely all six labels of one of \(S,T\), and none of the other. Assign \(d\) to the opposite side to the one it sees. As \(D\) is a clique, all cross edges of this enlarged partition are present too. Hence the full \(H\) has a complete bipartite subgraph spanning two nonempty sides. Its complement \(G\) has no edges between these sides: it is disconnected. This contradicts the fact that all edges of the connected hull boundary graph are exact pairs and hence contained in \(G\).

We have excluded equality 63 under the hull-connected complement, and >63 by the densest-four bound. Thus no \(h=15\) two-missing row is possible. This argument also proves a more general graph fact: **any connected fifteen-vertex graph with at most 42 edges contains a dissociation five**. No planar hypothesis enters this graph fact; the planar hull estimates supplied only its edge count and connectivity.

## Finite independent combinatorial controls

The audit checks all 1,024 labeled graphs on five vertices for the minimum-degree/W5 equivalence and densest-four outside-neighbor rule. It checks all two-neighbor masks with intersection one, all 2-regular four-by-four joins, every three-block join from the surviving two-K2,2 forms, all possible two-neighbor-per-block extensions of one canonical 12-label matching-plus-bipartite structure (with equivalence under block permutations), and every assignment of the three remaining clique vertices to the two sides. This is independent of the analytic equality argument and uses direct neighborhood C4 detection, not assumed partitions. Exact exhaustive counts: 1,024 five-vertex graphs (998 wheel-free; 1,760 densest-four checks), 24 intersection-one neighbor-set pairs, 90 two-regular joins (18 wheel-free), 5,832 three-block joins (108 wheel-free), 216 possible extensions of the canonical 12-block graph (2 wheel-free), and 8 final clique-side patterns (6 wheel-free). Every surviving block graph has the described complete cross-side structure. The exact geometric audit includes 55 actual rational GP sixteen-point controls/rows. In particular a true h10 residual stock yields a common-nonneighbor set of seven and independent safe-five mask 4261; a true h13 disjoint-U4 residual gives dissociation mask 49352; a true h15 two-missing stock has two additional hull pairs and dissociation mask 403. These controls instantiate the excluded configurations before applying the no-safe-five requirements, not counterexamples.

## Scope

The remaining two-missing configuration type at sixteen points is h=6 with nine other inner points all in a connected three-face component with five hull labels (apart from h=4,5 lower-hull cases already treated by stronger separate counts). Unrestricted H(16,3) is still {11,12}. These are ordinary Euclidean geometry and small graph restrictions only.
