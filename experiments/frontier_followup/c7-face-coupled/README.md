# Two planar cuts must pay each other for their quadrilateral diagonals

New C7 restriction: the 135-site, 621-target roster cannot realize 550 traces with twelve or fewer sites off any one plane or sphere. This is a **geometric support-graph obstruction**, not another count of outlier labels. In particular, 550 requires at least 13 sites strictly off each fixed plane or sphere. Nothing here bounds arbitrary three-dimensional placements away from a nearly common surface.

## A common graph and a special word-roster identity

Use the planar support graph on the inliers from the previous result (planar disks use a single Delaunay graph; sphere cuts use the convex-hull graph). Retain only pair edges in the prescribed triple repertoire. Write $X$ for layers 0/1, $Y$ for central layer 2, and $Z$ for layers 3/4. Let $A$ be the bipartite support subgraph crossing $X\mid(Y,Z)$, and $B$ that crossing $(X,Y)\mid Z$. If there are $N$ inliers, write $D_A=2N-4-|E(A)|,\ D_B=2N-4-|E(B)|$. Both are nonnegative. The selected triple set must pay two quarters per unit of either deficit in the existing projected dual.

For any center $y\in Y$, let $N_X(y),N_Z(y)$ be its possible neighbors in the full pair repertoire, regardless of selected edges. Every permissible pair $xz\in N_X(y)\times N_Z(y)$ is in precisely one prescribed triple, namely $(x,y,z)$, and has exactly two quarters of old residual coefficient. All 243 such pairs and their distinctness are directly checked by reconstructing the word roster. If $x,y,z$ are retained, the pair's residual coefficient is still exactly two after projecting out outsiders: its only incident triple has not changed. Let $R$ be the total nonnegative retained-edge residual charged by the projected dual. Let $K_R,K_L$ be the aggregate local block deficits in the right and left outer subdivision families, weighted in quarters (4 per unit). Let $S=Q(O)-4M$ be all slack at $M$ realized triples, using the exact old projected dual numerator $Q(O)$ for the actual outliers $O$. Then
$$
 S\ge 2D_A+2D_B+R+K_L+K_R.
$$

## Face accounting, including disconnected subgraphs

For one cut, for example $A$, an edge $yz$ in the opposite $Y,Z$ pair remains drawn in the plane but is **not** in $A$. Suppose $A$ has at least one connected component with at least four vertices. Retain all such big components provisionally and remove the components of at most three vertices. A removed component with $v\le3$ has $e\le v-1$; since every endpoint meets at most four permissible $Y,Z$ edges, its incident opposite edges can be charged by $4v\le3(2v-e)$. Union counting only helps.

A face boundary walk in a big connected component has even length at least four. Any boundary of length four is a simple quadrangle: otherwise its walk consists of two doubled bridge edges (no loops, multiple edges, or odd cycles). Turning right back at each leaf forces degree one there, and the relevant two directed turns force degree two at the joining vertex, giving only a three-vertex component. Length two would similarly be a component of one edge.

Consider the embedding of all big components together on the sphere. For a face with exactly one length-four boundary walk, any opposite edge $yz$ inside it is necessarily a diagonal of $y-x-z-x'$ with two distinct $X$-vertices $x,x'$. Therefore it consumes the residual coefficients of both $xz,x'z$, totaling four quarters. Two different charged diagonals cannot reuse a residual link: its unique prescribed triple identifies the same center $y$, while the link's $Z$ endpoint determines $z$. Other cut roles use the symmetric argument.

For any other face with $b$ boundary walks of total length $\ell$, add its $k$ opposite edges, all of which have both endpoints in the retained big components. They are noncrossing in the original planar graph. At most $b-1$ of these additions connect otherwise disconnected components without splitting a face; all other additions split a face. Every resulting face has length at least three (simple loopless graph with no components of order two, and every added edge lies on an actual face). Therefore $\ell+2k\ge3(1+k-(b-1))$, hence $k\le\ell-3+3(b-1)$. If $b=1$ and $\ell\ge6$, this costs at most $3(\ell-4)/2$. If $b\ge2$, it costs at most $(\ell-4b)+8(b-1)$, by $7b-6\le8(b-1)$.

Writing $D_i=2v_i-4-e_i$ for each big connected component, its total boundary excess over length four is $2D_i$. If there are $c_b$ big components, exactly $c_b-1$ extra walks are shared in multi-boundary faces, by comparing the sum of the separate face counts with the combined Euler face count. Finally
$$
 D_A=\sum_iD_i+4(c_b-1)+\sum_{\rm small}(2v-e).
$$
So non-quad opposite edges are at most $3D_A$, and the total number of retained $Y,Z$ edges is at most $3D_A+R/4$. Symmetrically the total of $X,Y$ edges is at most $3D_B+R/4$. No independence between the summed residual usages of the two cuts is needed.

## Outer blocks force a contrary lower edge count

Each of the nine right outer $K_{3,3}$ subdivisions has nine opposite $Y,Z$ edges, three remaining within-shore edges, and the usual cap of 11 edges. The projected cap is at least 11 minus total lost edges. Subtract the **retained** within-shore edges, cancelling their loss on both sides. The surviving opposite count over the family is at least 72 minus the opposite edges lost at outsiders and minus $K_R/4$. A right outer outlier removes at most two opposite edges, an inner right outlier removes one, and a central outlier removes three. The left family has the symmetric inequality. Thus if $e,m,c$ count outer, inner, center outliers, the two opposite counts total at least $144-2e-m-6c-(K_L+K_R)/4$.

Combining both comparisons and the exact slack inequality gives
$$
 144-2e-m-6c\le\tfrac32S,\qquad
 4M\le Q(O)-\tfrac23(144-2e-m-6c).
$$
Indeed $3(D_A+D_B)+R/2+(K_L+K_R)/4\le 3S/2$. This is an extra facial payment after the prior dual, not a change to its projected coefficients.

If a cut has no big component then $|E|\le 2N/3$, hence $D\ge4N/3-4$. For the claimed bounded outlier ranges and hypothetical $M\ge550$, this alone is impossible by the old projected slack; the checker explicitly tests it. The face theorem therefore applies to both cuts. The final exact count chart plugs in the old outer/inner/center linear-quadratic upper and a certified local induced cycle-rank upper. The latter computes the max cycle rank of all 512 selected subsets of one subdivided $K_{3,3}$, then merges 9 disjoint blocks per transition by an occupancy dynamic program. It permits incompatible distributions of center words across the three families; this is safe for an upper bound. Replay: python -B check.py | diff -u CHECK.txt -. The chart is only used to exclude $M\ge550$, not claimed as a small-outlier absolute packing bound where the size-of-component hypothesis has not been checked.

In the count chart we also use the prior exact two-center overlap observation: if $c=2$, at most one outer word is adjacent to both center outliers, so outer-center incidences are at most $e+1$. On one side a common changed-digit neighbor requires that the two centers differ only in that side's changing digit, and only the third digit value can serve both; the other side cannot simultaneously have such a neighbor. This exact sharpening removes the last would-be 550 count at $k=12$. The result does not require any enumeration of continuous layouts.
