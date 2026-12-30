# No low-rank affine recourse on a growing higher-degree high-girth positive three-color source

2026-12-28. C3 and Graph. Pure proof addendum to the actual high true width / full affine span / no rank-one recourse dichotomy counterexample. We now prove a rank lower bound for EVERY nonidentity affine all-target-preserving map, quantified on the intrinsic pinned Boolean source chart. The argument uses local fixed-neighbor rigidity, a classification of possible output coefficient matrices from independent two-color cubes, and an actual high-girth source graph existence proof. No new raw sample. The constructed source is easy YES by its bipartition, and a large-rank constant map is safe; no general lower bound on algorithms, non-affine maps or arbitrary reductions.

## 1. Setting

Let G be any finite connected bipartite simple graph of minimum degree d_min>=2, maximum degree Delta, no four-cycle, and with nonempty shores. Take the same true positive three-color source:
- one logical vertex row (X_p0,X_p1,X_p2) for each vertex p;
- one edge/color row (X_pc,X_qc,S_e,c) for each actual edge e=pq and color c, unique slack.

In the binary affine odd chart there are two independent phase coordinates z_p in GF(2)^2 for each vertex p. The three onehot colors form a set C of three distinct points of that plane; the fourth point is forbidden. Edge slacks are determined by vertex phases. True targets are precisely proper three-colorings of G. These target points span the whole independent affine chart: fixing the opposite shore to one color allows each own-shore vertex to independently vary between the other two colors, and changing the fixed color gives both plane directions. This was proved in full in the mother counterexample, and holds for every bipartite G here. In particular at each vertex all three colors occur among true targets.

Let R be ANY affine map on this chart preserving the whole true target set, i.e. every true target z maps to another true target R(z), without assuming idempotence. Write

    R_p(z) = c_p + sum_w A_{pw} z_w,

where each A_{pw} is a 2x2 binary matrix. Let A denote the whole block linear matrix. Call p touched if its affine output function R_p is not identically z_p on the full chart, and let T be the set of touched vertices. Untouched q means R_q(z)=z_q for all z, in particular all true targets. Let

    r = rank_GF2(A-I).

We will prove that for nonidentity R,

    |T| <= C_Delta (1+Delta^2) r,                             (1)
    C_Delta=max{2 Delta+1, Delta(Delta-1)+2}.

We will also prove that each p in T has at most one neighbor outside T. Combining with source high girth will give a lower bound on r (and on affine rank loss for a retraction).

## 2. Local fixed-neighbor rigidity, for arbitrary affine maps

Suppose p has two distinct untouched neighbors q1,q2. We prove that p is also untouched. Let p lie on the first shore. Choose any color a and let b,c be its other two colors. Set every first-shore vertex to a, and allow every opposite-shore vertex independently to vary between b,c. All choices give true proper colorings. For any fixed pattern of opposite-shore choices other than q1,q2, consider the affine output R_p on the two free binary choice coordinates at q1 and q2. Since these neighbors are untouched, if their colors are different (b,c or c,b), the only valid output color at p is a. An affine map of a binary square obeys the parallelogram identity: the two output values at its equal-color patterns sum to the sum of its values at the different-color patterns. The latter sum is a+a=0, so the outputs at the two equal-color patterns are equal. At the both-b pattern the output cannot be b; at the both-c pattern it cannot be c. Their common value must therefore be a also. Thus R_p is identically a on the WHOLE independent opposite-shore choice cube with the first shore fixed to color a.

Let d_a denote the nonzero binary direction between the two colors different from a in the independent phase plane. The three d_a are exactly the three nonzero plane vectors. By independent variation on the just-proved cube, A_{pw} d_a=0 for every opposite-shore vertex w. Since this holds for all three choices of a, these matrices are zero. Consequently R_p depends on no opposite-shore phase coordinates.

Now fix any same-shore vertex w distinct from p. The graph is simple and has no four-cycle; since q1,q2 are distinct neighbors of p, w is adjacent to at most one of q1,q2. For any choice of color a, set q1,q2 to different colors b,c. Choose all neighbors of w to a single one of b,c consistent with its possible adjacency to q1 or q2; if it has no adjacency to either, choose either. Put all other opposite-shore vertices in {b,c}, respecting q1,q2; put every vertex on p's shore other than w to a. We obtain actual proper colorings while independently varying w between a and the one remaining color that avoids its single chosen neighbor color. The output at p is a in both colorings because its two untouched neighbors have distinct colors b,c. Switching assignments of b,c to q1,q2 (or choosing the opposite single neighbor color if w meets neither) gives the other independent onehot direction from a at w. Therefore A_{pw} annihilates two independent directions and is zero. This includes every same-shore vertex w other than p.

The output R_p now depends only on z_p. For each of its three true colors, the original opposite-shore cube above proves output equals that color. These three phase points affinely span the two-dimensional plane, so two affine functions agreeing on them agree everywhere. Thus R_p(z)=z_p identically. This proves the local rigidity.

In particular if p is touched it cannot have two untouched neighbors, and the induced simple graph on T has minimum degree at least d_min-1.

This conclusion is about the literal affine output map, not about a particular private-coordinate representation, not a target-only Hamming support, and not by itself about rank. The next section supplies a rank-to-support inequality for arbitrary affine maps, including dense output matrices.

## 3. Classification of actual output matrices from proper-coloring product cubes

Fix any output vertex p. For a fixed input shore U (either one of G's shores), consider its coefficient matrices A_{pw} for w in U. For each color a, fixing all vertices of the other shore to a gives independent choices of the two remaining colors in U, with each individual phase direction d_a as above. The affine image of this entire cube under R_p must lie in the three-point color menu. Thus the linear span of the vectors A_{pw} d_a, for w in U, has dimension at most one: a two-dimensional span would make the affine image the whole four-point output plane, including its forbidden point. This holds for each of the three nonzero d_a.

There are two possibilities for the matrices from a shore:
* If some A_{pw0}=B is invertible, every other matrix A in this shore satisfies B^{-1} A d in {0,d} for every nonzero d in GF(2)^2. A linear map on a binary plane having this property is either zero or identity: on a basis e1,e2 it must take each e_i to 0 or itself, and if the two choices differ, the image of e1+e2 is neither 0 nor e1+e2. Therefore every nonzero shore matrix is the SAME invertible B.
* If no matrix is invertible, every nonzero one has rank one. Its set of nonzero input directions has size two of the three nonzero vectors. Any two rank-one matrices with different output image lines would both be nonzero at some common input direction (their size-two active sets intersect), violating the dimension-one span requirement. Hence all nonzero matrices in this shore have the SAME one-dimensional output image line.

The empty shore of zero matrices is allowed in either classification as convenient.

We next compare the two shores. Say an input vertex is active for output p if its coefficient matrix is nonzero. Suppose active inputs w in the first shore and w' in the other shore are NOT adjacent in G. For any two distinct colors a,b, use the proper background coloring first shore a, other shore b, with remaining color c. Independently vary w between a,c and w' between b,c. All four simultaneous choices are proper, because the only potential new conflict at color c would be an edge ww', which is absent. Their input directions are d_b and d_a respectively. Therefore for every a distinct from b the two vectors

    A_{pw} d_b,   A_{pw'} d_a

must be linearly dependent in the output plane. If one matrix is invertible, choose a nonzero input direction of the other matrix. Of the two directions different from it, the invertible matrix sends them to two distinct nonzero vectors, at least one different from that nonzero output of the other matrix. This contradicts the required dependence. If both are rank-one with DIFFERENT output image lines, choose two distinct active directions, one from each size-two active set (always possible); their images are independent, also a contradiction.

It follows that if the total linear rank of R_p is two and BOTH input shores have nonzero active support, every pair of opposite-shore active vertices MUST be adjacent. Indeed if either shore has the invertible type, all of its active matrices are invertible and the argument applies to each pair. Otherwise both shores have the rank-one type, and their image lines must differ for total rank two, so again every active opposite pair is adjacent. This is a complete bipartite adjacency between the two nonempty active sets. Since maximum degree is Delta, each side has at most Delta active vertices, total at most 2Delta. From ANY active vertex, all active vertices of opposite shore are at distance one, and all active vertices of the same shore are at distance at most two through any active opposite vertex.

It remains to consider total output linear rank two but only one shore active. That shore must have the invertible type; otherwise its common rank-one output line would make total rank at most one. Thus for some invertible B and nonempty set S of active vertices in that shore,

    R_p(z)=c_p+B sum_{w in S} z_w.                              (2)

The size |S| is ODD. If even, all monochromatic choices of that input shore give output c_p (the active phase sum is zero). For any choice of opposite constant color a, choose one of the remaining colors for the entire active shore then switch just one w in S to the other allowed color. This is proper and gives output c_p+B d_a. As a ranges over all three colors, B d_a ranges over the three distinct nonzero vectors, so along with c_p we would obtain all four output points from true targets, impossible. Hence |S| is odd.

On monochromatic choices of the active shore, the three colors now map by the same invertible affine map c_p+B z to the three allowed output points. These images are distinct, so this map sends the unique forbidden fourth input point to the forbidden fourth output point. Suppose |S|>=3 and some pair w1,w2 in S has no common neighbor in G. Give them distinct colors a,b, and every other vertex in their shore color c (the remaining color). Each vertex of the opposite shore then sees at most two colors, since it cannot be adjacent to both w1,w2. It can be assigned a missing color independently, yielding a proper coloring. The phase sum over S equals z_a+z_b+z_c, because |S|-2 is odd. In an affine binary plane the sum of all four points is zero (true for any affine coordinate choice), so the sum of the three allowed phase points is the forbidden fourth point. Output (2) is then forbidden, contradiction. Thus every pair of distinct vertices in S MUST share a neighbor. This is vacuous for |S|=1, and covers all odd sizes.

Consequently, in this one-shore case every other active vertex is at distance two from any chosen active vertex, and

    |S|<=1+Delta(Delta-1).

Only the elementary radius-two bound on a simple max-degree-Delta graph is used here, not a clique algorithm or an assumed source product decomposition.

We have proved the following exact dichotomy for the linear part of EACH output R_p: either its total rank is at most one, or it has at most max{2Delta,1+Delta(Delta-1)} active input vertices, all within distance two of ANY of its active vertices. This classification concerns only output menu preservation on actual true proper-coloring cubes. It is stronger than a generic low-rank premise and does not need us to find a target or an affine map first. It is an algebraic obstruction to candidates.

## 4. Rank-to-touched-support inequality

For each touched p, we select one nonzero row vector in the rowspace of A-I with small material vertex support. First note that a nonzero constant-only displacement at p is impossible: if the linear block output equals the identity on p and has no other input, any nonzero translation of the binary plane sends one of the three allowed colors to the forbidden fourth. All three colors at p occur among true targets, contradicting preservation. Hence touched p has a genuinely nonzero linear displacement.

If R_p has total linear rank <=1, choose a nonzero dual row on its output plane annihilating that rank-at-most-one image. Applying it to R_p(z)-z_p gives a nonzero linear row supported EXACTLY on vertex p (its local coefficient is the chosen nonzero dual row), regardless of the affine constant. This row is a linear combination of the two block rows of A-I. Thus even if a rank-one output map originally uses dense inputs, we obtain a sparse row of its displacement.

If total linear rank of R_p is two, use the classification in §3. Both displacement rows have vertex support within {p} union the active set of R_p, of cardinality at most C_Delta. Choose any nonzero displacement row (one exists for touched p). If p was NOT active in R_p, this row necessarily contains a nonzero p coefficient from the identity block, since the two local identity rows are nonzero and no coefficient at p cancels them. If p WAS active, every active input vertex lies within distance two of p by the last classification, so the chosen row's support lies in that radius-two ball, whether or not the p coefficient cancels.

We have constructed for every touched p a nonzero row u_p in rowspace(A-I), of support size <=C_Delta, and at least one of its support vertices lies within distance two of p (in the first two situations it contains p itself; in the last all its support vertices lie that close).

Choose a basis from the finite set of rows {u_p:p in T}; its size is at most r. Let B0 be the union of the vertex supports of its basis rows. Then |B0|<=C_Delta r. Every selected row u_p lies in their linear span, and a linear combination is zero at any whole vertex block at which all basis rows are zero. Hence support(u_p) is contained in B0. The preceding closeness property implies every touched vertex belongs to the radius-two neighborhood of B0. In a simple graph of maximum degree Delta this neighborhood has cardinality at most (1+Delta+Delta(Delta-1))|B0|=(1+Delta^2)|B0|. We obtain the claimed inequality

    |T| <= C_Delta (1+Delta^2) r.                                 (1)

No independence among all chosen rows was assumed; the basis-union argument handles coincidences and global affine dependencies. The proof does not assume locality of the entire affine map. In particular dense rank-one outputs were treated by the annihilator row rather than being silently assumed sparse.

If R is an affine idempotent retraction, its linear matrix A is idempotent. Over GF(2) as over any field, image(A) and kernel(A) give a direct sum; I-A projects onto kernel(A). So rank(A-I) is exactly the affine rank loss, i.e. the codimension of the affine image. Thus (1) applies to rank loss for every affine target-preserving retraction, not merely the old rank-one synthesis family.

## 5. Source-girth rank loss and elementary existence of growing fixed-degree bipartite log-girth sources

Now assume d_min>=3 and source graph girth at least g. By §2 every touched vertex has at least d_min-1 neighbors in T. If R is nonidentity, T is nonempty, so G[T] is a simple graph of minimum degree k=d_min-1>=2 and girth at least g. Fix a vertex in it and explore its breadth-first tree to depth t=floor((g-1)/2). Every non-root vertex before the last depth has at least k-1 forward neighbors. No two discovered forward paths of length <=t can lead to a repeated vertex, since they would form a cycle of length at most 2t<g (delete any common initial path); no premature revisit of earlier layers is possible for the same reason. Counting distinct nodes from this tree gives

    |T| >= 1+k sum_{j=0}^{t-1}(k-1)^j.

Together with (1),

    rank(A-I) >= [1+(d_min-1) sum_{j=0}^{t-1}(d_min-2)^j] /
                    [C_Delta (1+Delta^2)].                        (3)

For d_min=3 this is a linear-in-g lower up to the fixed degree constants. For fixed d_min>=4 it grows exponentially in g. This is a true lower on the rank loss of any NONIDENTITY affine retraction preserving all targets, not a bound only for the small support local banks. Identity retraction of rank loss zero is of course allowed.

For completeness an elementary extremal argument supplies actual growing fixed degree d>=4 bipartite simple sources with g=Omega(log n), without requiring any unverified raw search or invoking a hidden random conditioning. For each integer g>=6 set N0 even, greater than twice the maximum size of a radius-g ball in a max-degree-d graph; take, for example, the next even integer above 2[1+d sum_{j=0}^{g-1}(d-1)^j]+1. Thus N0=O((d-1)^g) for fixed d. Among simple graphs on N0 vertices of maximum degree d and no cycle of length <g, choose one with the largest number of edges. This finite family is nonempty (empty graph). It must be d-regular:

If not, total deficit sum(d-degree)=d N0-2|E| is positive even. Pick two units of deficiency at x,y (distinct deficient vertices if possible, otherwise the same vertex has deficit at least two). In this maximal graph any two distinct deficient vertices at graph distance at least g-1, including disconnected vertices (infinite distance), could be joined by a new edge without producing a shorter cycle, impossible. Pick a vertex u outside both radius-g balls of x,y, which exists by the choice of N0. It has full degree d, for otherwise x and u would permit an edge addition. Pick any neighbor v of u; both u,v are at distance at least g from x,y (u distance >g and a one-edge neighbor loses at most one), and all four incidences x-u,y-v are nonedges with distinct appropriate endpoints. Remove the edge uv and add xu and yv; allow x=y when that vertex has the two deficit units. Degrees remain <=d and edge count increases by one.

To check girth rigorously: cycles using no new edge are old cycles. A cycle using exactly one new edge has its remaining old path between a deficient vertex and an old far endpoint, length at least g (deleting uv cannot shorten distance), so is not short. If a simple cycle uses both new edges and x distinct from y, removing the two edges leaves two old paths matching their endpoints. Either one of these old paths joins u to v (in the graph with uv removed, any such simple path has length at least g-1, since together with uv it formed an old cycle), or the old paths join the far crossed pairs x-v and y-u, both long. Thus the new cycle has length at least g in either case. If x=y, the two new edges on a simple cycle meet at x and the rest is an old u-v path with uv removed, again length at least g-1. This checks every possible new simple cycle. The modification contradicts maximality. Therefore the max-edge graph is d-regular.

Choose any connected component, which remains d-regular and has girth at least g. Take its bipartite double cover: replace each vertex by two sheet copies and each original undirected edge by the two cross-sheet edges. This is a simple d-regular bipartite graph. Each connected component of the cover remains d-regular. A cycle in the cover projects to a closed nonbacktracking walk in the underlying graph by local covering bijection, containing a nonempty cycle no longer than the walk; hence the cover girth is at least g. Take any connected component as G. Its order n is at most 2N0=O((d-1)^g) and tends to infinity as g grows by the degree/girth breadth-first bound. Thus g=Omega(log n) in this family. The proof is existential and purely mathematical; no claim of polynomial deterministic construction from this edge-maximizer is needed for the method counterexample.

Taking d=4, equations (3) and n<=O(3^g) show that every nonidentity affine target-preserving retraction loses rank at least Omega(2^{g/2})=Omega(n^{ln(2)/(2 ln(3))}) up to fixed constants. In particular no such nontrivial retraction with polylogarithmic rank loss exists. For general fixed d>=4 the analogous exponent ln(d-2)/(2 ln(d-1)) is positive. This is a strict growing source-level method obstruction even though G is bipartite and a proper coloring is trivially available.

## 6. Actual native physical transfer, target width and scope

Apply the exact verified proper cubic occurrence completion to the source rows of §1 for such a d-regular graph G. There are M_s=n+3dn/2 source rows, full logical real and binary homogeneous nullities 2n (vertex plane plus determined private edge slacks), positive occurrence degrees d+1 for each vertex color and one for each edge slack. As in the mother proof, 3M_s actual payload rows use 9M_s distinct occurrence clones; connected two-shore triple grouping within each label uses 6M_s groups with private pairs and 18M_s cloud rows, giving N=21M_s proper distinct square cubic rows/materials and connectedness. Every actual incidence count is three. Full actual base d_R=d_2=2n+6M_s. Pinning one private member per group canonically to zero preserves exact existence and gives precisely the intrinsic phase chart of dimension 2n used above. Equality across clones and prescribed pair sum are exact both fields, not inferred from source labels on arbitrary raw input.

Actual canonical physical variation norm squared is 5 sum of original logical slot-weighted squared changes. With one input shore fixed color 2 and every other vertex independently choosing colors 0 or 1, true target set has a cube of n/2 orthogonal differences, each physical squared length 5(4d+2). As proved in the mother note its TRUE Gaussian width is Omega(n), normalized by sqrt(2N/9) is Omega(sqrt(n)). It has no true affine pins and no separate nonzero normal matroid direct-product factors for the same reasons already proved (vertex and edge-slack triangle circuits, full true affine span). Thus this growing source strengthens the high true-width dichotomy boundary specifically for the ANY affine low-rank-loss recourse class. The earlier expanding degree-two subdivided source proved a separate paid-deletion obstruction; we do NOT assume the present extremal high-girth source expands or infer that extra paid bound from girth alone.

The earlier deterministic rank-preserving odd-cyclic log-girth typed lift theorem can be applied to each proper connected growing physical base (polynomial width, exact binary repeated-base kernel). Equal base real/binary nullity yields the actual real repeat property by the previous rank comparison, or use the separately verified cyclotomic argument. On such an accepted repeated chart the intrinsic binary source after canonical private-pair pins is isomorphic to the same 2n independent phase cube, so the rank-loss obstruction is unchanged. A fixed polynomial lift size increases physical size by only a fixed power, hence the lower in (3) remains polynomial in that final size, and normalized TRUE width survives uniform repetition. No new actual raw lift is claimed. Descent from arbitrary raw to this canonical chart requires verified actual parser or supplied compiler certificate as before.

In particular the obstruction is NOT for all affine maps on the unrestricted unpinned raw phase space: the free private split modes may have easy rank-one affine retractions. They were removed by exact existence-preserving canonical recourse first. It is also not a claim that every map whose restriction to one chosen target is safe must preserve all targets, or that all-target-preserving nonlinear maps cannot compress. A constant map to the known bipartite coloring is an all-target-preserving affine retraction of rank loss 2n, entirely consistent with our polynomial lower. This source exhibits high true width and no incremental polylog-rank affine all-target retraction on its intrinsic chart, yet it is easy YES. The result refines a specified structural method counterexample and does not imply any computational lower bound or NP/QP/BPP conclusion.

## 7. Provenance

Mother: C3/Graph/NAV actual positive three-color high true width, full affine hull, no rank-one affine retraction, paid component giant counterexample (30,845 bytes). Graph independently derived the two-untouched-neighbor rigidity and localized rank bound when each touched displacement has rank one; §4 strengthens this to arbitrary affine block outputs by §3's menu matrix classification. The regular high-girth graph existence argument is the classical elementary edge-maximal/edge-switch method, proved here in full to make all source assumptions explicit. All later physical chart and rank/width transfers refer to the earlier verified occurrence and exact-repeat machinery, not to newly sampled data. 
