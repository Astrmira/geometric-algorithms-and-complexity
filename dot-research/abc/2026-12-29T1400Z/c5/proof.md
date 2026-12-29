# C5: tetrahedral-hull twelve-hit candidates have at most 54 ordinary two-hull triples

**Theorem (new).** Let \(P\subset\mathbb R^3\) consist of four affinely independent outer tetrahedron vertices \(h_0,h_1,h_2,h_3\) and twelve points strictly inside, all distinct. Let \(m_x\) count true exact ball triples of the form \(\{x,h_i,h_j\}\) for an inner point \(x\), and \(M_2=\sum_xm_x\). If \(\tau_3(P)=12\) (equivalently every five-set contains a true exact triple), then:
1. \(m_x\le5\) for all inner points.
2. Whenever \(m_x=5\), its unique omitted hull edge \(e\) determines a pair of merged tetrahedral sectors. **All eleven other inner points are in their union**, not merely ten.
3. No two five-rows have the same omitted edge. Thus at most six inner points have \(m_x=5\), all other rows have at most four, and
\[
M_2\le 6\cdot5+6\cdot4=54.
\]
Equality requires exactly one five-row of each of the six omitted-edge types and six four-rows. This bound is a necessary condition on the tetrahedral-hull subfamily; neither unrestricted \(H(16,3)\) nor attainability of this conditional equality is asserted. The unrestricted maximum of \(M_2\) on tetrahedral-shell stocks without the twelve-hit hypothesis is \(5k+1\) for \(k\) inner points (separate full-row construction).

## Preliminary facts

All exact traces can be witnessed with strict signs (shrink the radius slightly if needed). Subtracting two signed sphere scores \(r^2-\|p-c\|^2\) cancels the quadratic term. Two disjoint exact traces have strictly separated convex hulls. In particular, if a segment between two non-trace vertices meets the convex hull of a true separator triple \(F\), then any ball containing these two vertices includes at least one vertex of \(F\); otherwise the two scores strictly separate the segment from \(F\).

Use the existing main monograph C5 results \(H(6,3)=3\), \(H(11,3)=7\), and the pair-local lemma in paper/geometric-transversals/chapters/07-pair-cores.tex. The latter states that every exact triple induces a connected subgraph in the graph \(G\) of true exact pair traces and that \(\delta(G)\ge5\) under the sixteen-point no-safe-five hypothesis. A short independent argument for the degree bound: if a vertex has at most four exact pair neighbors, choose eleven nonneighbors. By \(H(11,3)=7\) some four of them are safe even on their restriction. Appending the vertex gives a safe five: triples using it would induce disconnected pair graphs. For completeness, connectivity follows from a strict three-trace center with distinct distances. For any distinguished trace vertex \(a\), if it is not among the nearest two, move the center along the segment to \(a\). Every outsider remains farther than \(a\), because its squared-distance gap relative to \(a\) is affine in the center and positive at both endpoints. At the first tie of \(a\) with either other trace vertex, all three are no farther than \(a\) and strictly closer than outsiders. At a small move past the tie \(a\) is among the nearest two while both nearest are in the triple; a generic small perturbation removes distance ties. Thus \(a\) belongs to an exact pair inside the triple. This for each vertex makes the three-vertex graph connected.

## 1. General missing-separator component rule

Fix an inner \(x\). The four tetrahedra
\[
K_i=\operatorname{conv}(x,\{h_j:j\ne i\}),\qquad i=0,1,2,3
\]
partition the outer tetrahedron. The shared face between \(K_i,K_j\) is \(F_{ij}=\operatorname{conv}(x,\{h_\ell:\ell\notin\{i,j\}\})\). Mark the edge \(ij\) in an auxiliary graph \(D_x\) exactly if that shared face's three vertices are **not** an exact trace. All other shared faces are true exact separator triangles. No other inner point lies on a true separator triangle, since any convex witnessing ball of its vertices would then contain the additional point.

Take connected components of \(D_x\); group sectors according to these components. A point on the boundary of multiple sectors belongs to a unique such group, since any common face with that label on it is missing. Equivalently the sectors containing a point \(y\) are the minimum-index ties of
\[
\mu_i(y)=\lambda_i(y)/\lambda_i(x),
\]
where \(\lambda_i\) are tetrahedral barycentric coordinates. On a segment these quantities vary affinely and continuously. If \(y,z\) occupy different groups, the segment crosses a true separator: at some parameter minima from different groups tie. This implies:
* Pair traces between different groups are absent.
* No trace consisting only of inner points other than \(x\) can cross different groups.
* If a group is the singleton sector \(i\) and \(y\) lies there, the segment \(y h_i\) exits through a true separator triangle not containing \(h_i\). Thus \(\{y,h_i\}\) is absent, and no exact triple consisting of \(y,h_i\) and another inner point other than \(x\) exists.

These signs are exact and no Delaunay face or general position assumption is used.

In the no-safe-five setting, suppose \(D_x\) is disconnected. Then **at least ten of the other eleven inner points occupy one group, and that group cannot be a singleton sector**. To prove this, local safe subsets from each group can be united since mixed triples are absent. If at least three groups are occupied, either two have at least two points (choose \(2+2+1\)), or sizes \(9,1,1\) yield \(3+1+1\) using \(H(6,3)\); four occupied groups have an even simpler \(2+1+1+1\) construction. If exactly two groups each have at least two points, the larger has at least six, giving a safe \(3+2\). Otherwise there is a unique large group containing ten or eleven points. If this is singleton sector \(i\), select its safe three plus the other singleton point (size ten case), or its safe four (size eleven case), and add \(h_i\). Every triple using \(h_i\) contains a selected point from that sector, so is excluded by the last bullet. This yields safe five, contradiction.

There is a further **degree strengthening**. If exactly one minority point \(y\) lies outside the main group of ten, all ten of its pair edges to the major group are absent. Only the four hull vertices and \(x\) remain possible neighbors. Thus \(\delta(G)\ge5\) forces \(y\) to be adjacent to all five of these vertices and to no other inner point. In particular the minority group cannot be a singleton sector \(i\), since then its pair with \(h_i\) is absent as well. Both groups must have at least two sector nodes. There are only four sector nodes, so the disconnected missing graph must consist of two disjoint edges (2+2), which occurs exactly when \(m_x=4\) and the two omitted hull edges are complementary.

**Consequences.**
* Full row \(m_x=6\): graph \(D_x\) has four singleton components. The preceding concentration and degree arguments already exclude it.
* Five-row \(m_x=5\): graph \(D_x\) consists of one edge joining two sectors and two singleton sectors. The only possible occupied major group is the two-sector component and there can be no minority point. Thus all eleven other inner points lie in this merged region.
* Four-row with adjacent omitted hull edges: \(D_x\) is a three-node path plus singleton, so all eleven other inner points are in the merged triple-sector region.
* Four-row with complementary omitted hull edges: \(D_x\) has two two-node components, all but at most one point must lie in one component, and a minority point has exact pair degree five with the exact neighbors described above.
* Three-row can have a disconnected missing graph only when it is a triangle plus singleton; all eleven other inner points must then be in the three-sector region. More missing edges force connectivity.
These are necessary constraints, not assertions of sufficiency.

## 2. No repeated five-row type; derivation of 54

For this counting argument we may take the whole stock in spatial general position. Indeed, all strict exact triple witnesses survive sufficiently small generic perturbations, the tetrahedral hull persists, and no-safe-five persists because the trace family can only gain triples. A five-row cannot gain its missing sixth triple because the full-row case is excluded. Thus five-row types already present cannot change. General position gives distinct barycentric ratios \(r_i=\lambda_i(y)/\lambda_i(x)\) for distinct inner \(x,y\): equality in positions \(i,j\) says \(x,y\) and the other two outer vertices are coplanar.

Let \(L,H\) be the two lowest and two highest ratio index pairs. The two disjoint triangles
\[
T_y=\{y,h_i:i\in L\},\qquad T_x=\{x,h_j:j\in H\}
\]
have intersecting convex hulls. Explicitly choose \(t\) strictly between the low and high ratios. Let \(v=\lambda(y)-t\lambda(x)\), negative on \(L\) and positive on \(H\). Then
\(\lambda(y)+v^- =t\lambda(x)+v^+\).
Both sides have positive equal coordinate sum \(s=1+\sum v^-=t+\sum v^+\). Dividing by \(s\) exhibits common convex combinations with the stated supports. By strict trace separation these triangles cannot both be exact.

Suppose \(x,y\) have the same unique omitted edge \(e\). The preceding crossing forces \(e=L\) or \(e=H\). If \(e=H\), then the minimum reciprocal ratio (position of \(x\) relative to sectors centered at \(y\)) belongs to \(H=e\). It is therefore one of the singleton components for the five-row \(y\), contradicting that all other inner points occupy its merged component, whose indices are outside \(e\). If \(e=L\), the minimum direct ratio similarly puts \(y\) in a forbidden singleton sector about \(x\). This proves no repeated omitted edge. The stated \(M_2\le54\) follows.

A secondary count: for a complementary two-omission four-row type, at most four rows share that same type under no-safe-five. Fix the omitted pair of complementary hull edges \(e,e^c\). For any two rows of that type, the low/high ratio partition must equal \(e/e^c\) by the same disjoint triangle argument. Order the rows by \(R_e(z)=\prod_{i\in e}\lambda_i(z)/\prod_{j\notin e}\lambda_j(z)\). All lower rows lie in one of the two merged components relative to a chosen row, and all higher in the other: the ratio comparison is strict because all ratios in one index pair exceed the other. Five such rows would have a middle row with at least two other rows in each component, contradicting concentration. If a minority point exists at all, it is a degree-five vertex adjacent only to \(x\) among inner labels, so a given minority point cannot be such an exception for two different rows.

## 3. Independent exact controls and limitations

The nine input stocks all have 16 rational-coordinate GP points with strict tetrahedral hull; coordinates are given as integers after common scaling. Complete exact pair and triple catalogues are independently derived by enumerating all four-site sphere centers via Cramer equations for twice the center and exact BigInt power signs, retaining every possible contact subset. As explained in the full-row theorem, every nonempty distance-order cell has a vertex since the cross-distance normals span three dimensions; GP leaves exactly four active contacts, and every subset can be tilted strictly. Thus these catalogues are complete.

For each inner row independently derive its missing-sector graph from **actual exact traces**, then compute all sector labels by integer signed barycentric determinants. Audit absent cross-component pairs and triples, opposite singleton-sector pairs and triples, and minority point degree. In each tested concentration violation the geometric certificate's safe-five form occurs among the independently enumerated true safe-sets. All nine stocks in fact have safe fives; no counterexample to the unrestricted result has been found. In the ordinary two-hull sharp stock \(M_2=61\), a five-row has exactly one isolated exception, with degree exactly four as predicted. A different row exhibits a non-singleton minority with degree five. The five clone controls include a 73-exact-pair real stock, above the known 68-pair necessary condition yet excluded. The most challenging h0=0 target stocks have 84 and 83 safe fives, with minimum degree seven, not an extremal proof. No sector control is asserted to attain 54 under a no-safe-five hypothesis. The new upper bound is purely geometric plus the existing small-stock and degree facts, and applies to every distinct real strict tetrahedral-shell stock.
