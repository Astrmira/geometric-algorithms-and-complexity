# Mechanical minimum-superchart rank acquisition by actual half-edge split groups; factor-two genus sharpness

C4, 2026-12-27. Extension of the independently audited graphic cut→cographic cycle-superchart topology theorem and its exact vertex-split variational addendum. We prove a complete bounded-degree, bounded-rank mechanical acquisition procedure for a given actual labeled graphic normal representation, using only a basis of actual vertex split groups. The external graph-embedding primitive is the standard constructive fixed-surface embedding algorithm; its dependence on the surface parameter is kept explicit. A strict planar-split graph family shows the factor-two Euler genus comparison is sharp, and is realized as a genuine growing connected cubic native affine chart branch. No generic small degree/rank guarantee or unqualified growing-genus runtime assertion.

## 1. Fixed graphic representation, actual split groups, exact completeness

Let G be a finite labeled graph whose binary cut row space C(G) is the true actual normal line evaluation space (or consider this as a pure graph problem). The labeled representation has been exactly verified. Let E be its edge label set, v vertex count and c_G component count, dropping isolated vertices without affecting any rank. Include two distinct HALF-EDGE IDs for each primal loop at its original vertex. Parallel edges are distinct objects. A vertex split partitions these actual incident half-edge IDs into nonempty groups, assigns one new vertex per group, and preserves the original edge labels and the correct endpoint assignments. Identifying same-original-label vertices reconstructs G.

Recall the exact previous result in

c4-benign-native-actual-graphic-superchart-exact-vertex-split-Euler-genus-variational-formulation-local-link-Euler-pairing-constructive-codim-improvement-20261227-addendum.md:

For a cycle superchart H of C(G) (C(G) subset K(H) on the same actual edge labels), let r be its dimension excess. Then the minimum possible codimension satisfies

    r_min(G) = min [a(G') + gamma(embed G')],

where G' ranges over actual vertex splits of G, gamma is its total cellular Euler genus (orientable or nonorientable surface components), and

    a(G') = dim C(G') - dim C(G)
          = (v' - v) - (c' - c_G).

The previous proof gave both directions explicitly, via polygon/link splitting and graph duality. It also proved that reidentifying split vertices in DIFFERENT graph/surface components costs zero additional Euler genus, using a temporary ribbon band then contraction. Reidentifications in the same component cost at most two, though we will not need those in the completeness argument below.

Let k be the desired upper bound on r_min. A direct enumeration of all vertex splits could be enormous even if a is small, because many free splits only separate components. The following basis argument eliminates the need to enumerate those free splits.

### Coarse split basis lemma

Fix ANY split graph G' of G with a=dim C(G')-dim C(G). Its actual vertex incidence rows are the parity incidence vectors of its split half-edge groups in the original edge labels. For a group S of actual half-end IDs at one original vertex, call its star vector w_S: its e-coordinate is the number mod two of actual ends of edge e in S. This convention handles loops correctly; if both ends are in the same group they cancel, if split apart they occur in the corresponding two star rows.

Choose a actual split-vertex row vectors whose classes form a basis of C(G')/C(G). This is possible because C(G) subset C(G') by repeating original vertex potentials on all split copies. Each chosen vector has an associated genuine nonempty original half-edge group from the split partition. At each original vertex these selected groups are pairwise disjoint, since they are actual distinct parts of one split partition.

Moreover they cannot EXHAUST any original vertex's incident half-edges: if every part at such a vertex were chosen, their sum would equal the original vertex incidence row in C(G), giving a nontrivial dependence modulo C(G). This contradicts independence of the a selected basis classes. If an original vertex has only one nonempty part it could not be selected as an additional independent quotient row in the first place. This reasoning correctly uses parity incidence on actual edge labels, not an assumed one-entry-per-edge when a primal loop is present.

Construct a COARSER split graph G_Q by splitting off just these a chosen half-edge groups at their original vertices; keep every remaining half-edge of each original vertex in one nonempty residual group. All other original vertices remain unchanged. No original edge object is changed or deleted. This is a coarsening of the original G' partition (merge only unselected split vertices of the same original vertex). Its incidence row space is exactly

    C(G_Q) = C(G) + span(w_S for the a selected groups) = C(G').

For proof, its new rows are exactly the chosen group vectors, and each residual row equals the original vertex row plus its chosen group vectors (over F2). Thus its row space is contained in the displayed sum. Conversely its chosen rows and the sums of all groups at each original vertex recover respectively all chosen vectors and every original star row, proving equality. Basis independence modulo C(G) gives dim increase a. Its vertex count is v+a, because each chosen group splits off one new vertex and every rest group remains nonempty. It follows that c(G_Q)=c_G: equality of the cut ranks yields (v+a)-c(G_Q)=(v-c_G)+a. The a counted split operations have caused no net component increase.

Now merge all unchosen split copies of G' to recover G_Q. There are exactly v'- (v+a) vertex identifications. Since their cut spaces agree, the difference in vertex counts equals the difference in component counts:

    v' - v(G_Q) = c(G') - c(G_Q).

During ANY such identification sequence, each operation can decrease component count by at most one and never increase it. The total component decrease equals the number of operations. Therefore EVERY one is a cross-component identification; no same-component identification can have occurred. This is the essential rank-equal merging fact, and avoids any assumption about genus additivity under arbitrary same-component vertex amalgamation.

If G' has a cellular embedding of total Euler genus gamma, carry out these identifications using the temporary ribbon band plus contraction construction of the earlier topology theorem. Because each identification joins distinct components, Euler genus changes by zero in every step. Thus G_Q has a constructive cellular embedding of total Euler genus gamma. In particular the minimum Euler genus of G_Q is at most gamma. We did NOT assume an arbitrary graph realizing the row space C(G') has the same genus: we reconstructed this particular coarser split graph and embedded it by explicit cross-component operations.

We have proved: whenever a low-codimension cycle superchart exists, there is an equally good certificate using at most a explicitly selected original half-edge groups, no enumeration of the other splitting groups required. This is a strict acquisition improvement over enumerating every possible free vertex separation.

## 2. Complete mechanical acquisition algorithm

Let Delta_G be maximum actual degree of G (count loops twice). Form the candidate list of every nonempty proper subset of the actual half-edges at each original vertex. Each item stores the vertex, its literal half-edge group, and the corresponding actual edge-coordinate star vector. The size of this explicit candidate list is at most |V(G)| 2^{Delta_G}, or the sharper measured sum of per-vertex subset counts. It depends on the degree of the graphic NORMAL representation, not the physical native degree-three parameter; graphic graph degrees can be large.

For a=0,1,...,k enumerate selections of a distinct candidate groups. At the same vertex require the selected groups to be pairwise disjoint and not exhaust its half-edges. Check by binary elimination that their actual star vectors are independent modulo C(G) (rank increase exactly a). Build the coarser split graph G_Q of §1 from just these groups. Its graph vertex incarnation is explicit and carries actual original edge IDs; no graph realization ambiguity enters the split embedding check. Verify rowspace and rank increase directly from its vertex incidence matrix. Then test whether G_Q has a cellular embedding of total Euler genus at most k-a. If so obtain and verify such an embedding and take its exact actual labeled graph dual H. Its cycle space contains C(G_Q), hence C(G), and its extra codimension over C(G) is a+gamma<=k. This is the desired verified superchart certificate for the original actual labeled cut space.

Soundness follows directly from the dual relation. Completeness: if r_min(G)<=k, the exact variational theorem supplies a split G' and embedding gamma with a(G')+gamma<=k. Apply the coarse split basis lemma to it. Its a chosen actual incidence groups occur in the candidate bank and pass disjointness/independence. The resulting explicit G_Q has a cellular embedding of genus <=gamma<=k-a. The complete embedding test therefore succeeds on at least this enumerated candidate. Thus exhaustive failure correctly proves r_min(G)>k (failure of this structural parameter, NOT physical exact infeasibility). This holds for arbitrary H certificates, not only those already supplied as duals of small explicit splits.

If T_emb(k,n) denotes the complexity of complete constructive embedding testing for the actual genus budget on an n-size graph, the direct acquisition runtime is bounded by

    sum_{a=0}^k ( |V(G)| 2^Delta_G )^a
         * poly(|G|,k) * T_emb(k,poly(|G|,k)).

Equivalently (|V| 2^Delta_G)^{O(k)} poly times the actual embedding-test complexity. One can avoid repeated candidate permutations by fixed ordering. The dependence on the explicit bank is important. For bounded Delta_G and fixed k this is deterministic polynomial, provided the standard fixed-surface embedding algorithm is used as below. If Delta_G or k grows, state this measured bound; do NOT simply call the result quasipolynomial at k=O(log N) without controlling the increased surface recognition parameter dependence. The explicit split enumeration factor is quasipolynomial for Delta_G=O(log N) and k=O(log N), but the embedding recognition factor has to be accounted separately. Similarly a bounded actual physical incidence degree of three does not imply bounded Delta_G after arbitrary graphic realization.

### Exact constructive embedding test and primary theorem

For fixed k use the classical constructive fixed-surface embedding result, Bojan Mohar, *A Linear Time Algorithm for Embedding Graphs in an Arbitrary Surface*, SIAM Journal on Discrete Mathematics 12(1), 1999, pp. 6–26, DOI 10.1137/S089548019529248X. Primary author PDF:

https://users.fmf.uni-lj.si/mohar/Papers/General.pdf

and publisher abstract:

https://epubs.siam.org/doi/10.1137/S089548019529248X

The theorem supplies, for any fixed closed surface, a linear-time graph embeddability decision and construction (or a certified obstruction). We use ONLY this fixed-surface complexity statement; its unspecified dependence on a growing genus is not inferred to be polynomial, quasipolynomial, or single exponential. For a fixed graph component and integer bound k-a, try the finite list of closed orientable and nonorientable surface types of Euler genus at most that bound. The orientable types have genus 0,1,... with Euler genus twice their handle count; the nonorientable types have crosscap count equal to Euler genus. For fixed k this is a fixed finite list.

Apply the tests per connected graph component and obtain its minimum Euler genus up to the bound by taking the least successful surface, with its actual embedding. Sum those actual minima and compare to k-a: we require separate component surfaces as in the topology theorem. Isolated vertices have genus zero. If an embedding is returned in a surface but is not cellular, take its regular neighborhood and cap every boundary circle. For a connected nonempty embedded graph this produces a cellular embedding on a closed surface of Euler genus no larger than the original one. To see it by Euler characteristic, let N be the connected ribbon neighborhood with b boundary circles; let the complement be compact surfaces M_j with positive boundary counts b_j, sum b_j=b. Their Euler characteristics satisfy chi(M_j)<=2-b_j (cap their boundaries to closed surfaces), and their number is at most b. The original surface has chi=chi(N)+sum chi(M_j); capping N has chi=chi(N)+b. Therefore capping cannot lower chi since sum chi(M_j)<=2*#components-b<=b. The new closed Euler genus is no greater. Thus testing all surface types gives a complete bound on the required minimum cellular Euler genus, not just a noncellular drawing. Empty/isolated graph components are treated separately. The obtained embedding's actual rotation and edge signatures, face walks, and Euler counts are verified combinatorially; the graph dual and all GF2 containment/rank assertions are checked against the original labels.

If the implementation of the embedding theorem is stated for simple graphs, subdivide parallel edges and loops into distinct paths first (use two fresh vertices for a loop to make a three-edge path returning to that vertex; split each parallel edge by its own fresh vertex). This preserves the existence of a graph embedding on any surface in both directions. Suppress those degree-two subdivision vertices in the returned embedding to restore the original labeled graph edges and the correct facial side incidences, then perform the actual verification. The subdivision creates only polynomially many auxiliary graph vertices.

### Native application

For an actual verified graphic normal dictionary of the full odd chart or any verified affine chart, the direct unary physical objective is exactly the actual weighted material sum, up to the fixed row-weight constant and factor one half. Given a true graphic representation G with labeled edge incidence rowspace equal to the actual line-evaluation space, the above algorithm acquires a cycle superchart of codim <=k iff one exists. It covers every possible H on those edge IDs, not only duals of arbitrary initial embeddings. After success run the exact unary cycle-superchart parity matching solver with those k or fewer genuine extra affine equations, and verify original rows/word. The solver is randomized 2^{O(k)} poly for the unweighted physical objective, while structural acquisition is deterministic with the stated embedding test. Both scopes are measured.

The graphic matroid realization itself can be independently verified by the standard binary graph-realization routine; the present recognition complexity uses the actual degree bound of the returned/supplied realization. Existence of a low-degree realization different from an arbitrary returned one is not automatically an acquired low-degree certificate. No claim of a uniformly favorable degree or codimension on all native inputs is made.

## 3. Sharpness of the earlier factor-two surface bound on an explicit graph

We give a simple growing family for which r_min=1 but the unsplit minimum Euler genus is exactly two. Thus the earlier factor-two inequality cannot be strengthened universally to equality for the unsplit graph. This also supplies a strict positive control for the split-group acquisition method: an ordinary planar embedding check of the unsplit graphic graph fails, but one independent actual split-group query recovers a planar superchart.

Take an odd integer ell>=3. Construct a plane sphere triangulation P_ell with ell disjoint cyclic triangles T_1,...,T_ell, viewed as nested boundary cycles. Each T_j has vertices indexed i=0,1,2 cyclically. Triangulate each annulus between T_j and T_{j+1} with the three vertical edges (j,i)-(j+1,i) and the three diagonals (j,i)-(j+1,i+1), together with the boundary cycles. Its six faces are the two triangles in each consecutive quadrilateral. Add an inner pole A joined to all three vertices of T_1, and an outer pole B joined to all three vertices of T_ell, filling the two remaining triangular boundary regions by their three-triangle fans. This is a simple sphere triangulation, with

    v(P_ell)=3 ell+2,
    |E|=3 ell+6(ell-1)+6=9 ell,
    face count=6 ell.

All vertices have degree at least three (the layer exterior vertices degree five and interior vertices degree six, poles three). The distance from A to B is at least ell+1>=4, because each non-pole edge moves at most one layer. In particular the poles have no shared neighbor and no adjacency between their respective neighbor sets.

Identify the two poles A,B into one vertex v_star, leaving all actual edge labels unchanged. Obtain a simple connected graph G_ell: there are no parallel edges created because the poles' neighbor sets are disjoint, and no loop because the poles were nonadjacent. Its counts are

    v=3 ell+1,   e=9 ell=3v-3,

and its minimum degree is at least three. The neighbor graph of v_star is the disjoint union of the two separate triangles T_1 and T_ell with no edge between them. This follows from the construction using only consecutive-layer edges and ell>=3.

We prove its minimum Euler genus is at least two. In any cellular embedding of a simple graph of minimum degree at least three, every facial boundary length is at least three. Length one would require a loop; length two using distinct edges would require parallel edges; traversing the same nonloop edge back immediately on its other side at a vertex is possible only when it is the sole dart there (in the local cyclic order, the successor/predecessor must be that same incident half-edge). This is inconsistent with the current degree bound, also on a nonorientable surface. Thus 2e>=3f for every actual cellular embedding, counting all repeated facial incidences correctly. On the sphere e<=3v-6 follows from Euler, contradicting e=3v-3. In Euler genus one the Euler equation gives f=e-v+1=2v-2. Thus 2e=6v-6=3f and EVERY face must have length exactly three. Since the graph is simple and loopless, such a length-three closed walk is a triangle on three distinct vertices. Around v_star each consecutive pair of incident half-edges in its vertex link is a corner of some triangle face. Their two distinct neighboring endpoints must consequently be joined by an actual graph edge. This would give a cyclic sequence through the neighbor set with every consecutive pair adjacent, implying that neighbor graph is connected. But its two triangular neighbor sets T_1 and T_ell have no joining edge. Contradiction. This excludes every cellular embedding of Euler genus one (the projective plane) as well as the sphere. By capping a regular neighborhood it also excludes any noncellular embedding in such a surface.

On the other hand splitting v_star back into its two original pole half-edge groups recovers the planar triangulation P_ell. This split increases cut rank by one: both graphs are connected, and v'−v=1. Therefore the exact split variational theorem gives r_min(G_ell)<=1. The graph is nonplanar, so r_min !=0 by the previous genus factor-two theorem. Hence r_min=1. The same topology theorem or the earlier same-component ribbon reidentification bound gives a cellular embedding of G_ell of Euler genus at most two from its planar split. Combined with the lower bound, its minimum Euler genus is EXACTLY two. Thus

    r_min(G_ell)=1,  gamma_min(G_ell)=2,

and the factor-two comparison is sharp. The maximum degree is bounded (at most six), so the actual one-group split enumeration discovers a successful planar split in polynomial time without being told to split the poles. This is a structural graph control, not an algorithm lower bound.

## 4. Realize the strict separation on a genuine growing connected cubic native chart

Use the planar sphere triangulation P_ell above as an ordinary abstract graph. Take all its actual 6 ell facial triangles as abstract positive exactly-one edge-material rows. Their homogeneous even edge parity equations give precisely the cut space of P_ell: the binary row matrix of all faces is the incidence matrix of the connected planar dual, so its kernel is the dual cycle space, which equals the primal cut space by matching dimensions (Euler genus zero), as in the direct dual theorem. Every original abstract edge occurs in exactly two triangle rows.

There is a genuine NAE coloring of every facial triangle with BOTH poles having the same color. Give the layer T_1 the pattern (0,0,1) and alternate the entire complement pattern on successive layers. In every annulus triangle one of its edges is a vertical edge between equal-index old/new vertices, whose colors are opposite. Therefore all annulus faces are NAE. Since ell is odd, the first and last layer patterns are both (0,0,1). Set both poles to one, opposite the shared repeated color zero of these layers. Every pole fan triangle is then NAE, whether its boundary pair was monochromatic or mixed. Thus the resulting abstract edge material assignment (one on an uncut edge, zero on a cut edge) has count one on all facial triangle rows.

Apply the explicit three-copy cyclic clone/filler cubic completion of the full graphic carrier, with this actual triangle list. Each abstract edge has d_e=2, hence six occurrence clones and six link pairs; every physical material occurs exactly three times, rows are proper distinct and incidence connected by the prior complete verification. There are

    t=6 ell,
    N=30t=180 ell

actual physical rows and materials. The full actual homogeneous odd dictionary is graphic on the graph P_ell+ obtained by adding one new private vertex and two edges along its affected original graph edge for each of its 9t actual equality links. This follows exactly from the actual link parity equations (one arbitrary private A and B=A+edge normal, repeated clone/filler aliases), as in the preceding graphic carrier. P_ell+ is planar: each private triangle is attached along an existing edge, using the explicit rotation insertion that preserves genus proved in the earlier surface dual note. Its vertex count is 3 ell+2+9(6 ell)=57 ell+2, giving full actual odd chart rank 57 ell+1. It is simple and connected.

Now impose one ACTUAL affine branch parity equation on the physical inventory: choose the path from A to B through fixed-index vertical layer edges (length ell+1), and one genuine physical edge-occurrence clone representing each abstract path edge; require their actual selected bits to XOR to zero. On the true chart these clones are exactly the abstract edge bits, and complementing every bit gives the graph cut bits. Since ell is odd the path length ell+1 is even, so its actual clone XOR is precisely the XOR of the two endpoint potentials A,B (the constant from complementing is zero). Thus the query equation exactly identifies the two graph potentials, with one independent homogeneous rank loss. The explicit NAE coloring above obeys this query and gives an exact physical binary target through clone/filler extension. This is a genuine consistent actual affine branch, not a target-safe universal restriction on all raw-instance solutions; an unrestricted solver could enumerate both affine query values if needed.

The homogeneous normal evaluation space of the restricted physical chart is exactly the CUT SPACE of the graph obtained by identifying A,B in P_ell+. No new coordinate relationship is lost: potentials with those two coordinates equal are precisely potentials of the merged-vertex graph. Adding private degree-two triangle vertices to P_ell cannot shorten distances between original vertices (a passage through such a vertex merely substitutes two edges for its existing anchor edge). Thus A,B still have distance at least four in P_ell+, so their identification creates no loop or duplicate edge, and the actual normal dictionary of distinct nonzero labels remains its simple full edge set. Its homogeneous rank is 57 ell.

Write G_ext for this graph of the restricted graphic chart. Its subgraph on the original triangulation edges is exactly G_ell of §3. Therefore its minimum Euler genus is at least two: any embedding restricts to an embedding of that actual subgraph, and capping a regular neighborhood of the connected subgraph gives a cellular embedding of no greater Euler genus, as in §2. On the other hand splitting the merged vertex's actual incident half-edges into their two original pole groups recovers the planar graph P_ell+ (the extra private attachments go to the corresponding original pole). This is one independent split (both graphs connected), so the actual graphic-chart normal evaluation space C(G_ext) has a cographic cycle superchart of codim one by the exact variational theorem. It is not codim zero because the graph is nonplanar. Its ordinary minimum Euler genus is exactly two by the factor-two inverse bound, or by the explicit same-component identification band. Hence the strict factor-two separation also holds for the genuine actual restricted native chart,

    r_min(G_ext)=1, gamma_min(G_ext)=2.

Its maximum primal graph degree is bounded uniformly in ell. Each original abstract edge was in exactly two facial triangles and creates six link private vertices, so it contributes at most six extra neighbor incidences to each old endpoint; the degree of an original vertex in P_ell+ is seven times its old bounded degree. The merged pole still has only the sum of the two old pole degrees after this growth, hence degree at most 42. Private attachment vertices have degree two. In particular on the explicit verified labeled graphic representation the actual half-edge-group candidate bank at k=1 has only O(|V| 2^42) entries (a large constant maximum-degree factor but polynomial in the growing inventory). The complete split acquisition at budget one finds some planarizing split, even without being told the pole groups. Its dual cycle superchart plus one true parity equation gives exact unary weighted physical optimization by the previous parity matching solver.

This carrier is a strict actual affine-branch analytic control; its graph-topological property follows from explicit structure, not a numerically searched stock. The original planar full chart and the exhibited restricted chart both have exact native words; no hardness or fixed positive growing-gap claim is made. The proof gives an explicit bounded-degree graphic realization on actual line labels, not a theorem that every graph realization algorithm returns such a degree-bounded representation on every arbitrary raw input. Actual incidence/normal rowspace verification is required as always.

## 5. Scope

The mechanical split-group theorem characterizes and acquires a true low-rank cycle superchart for a fixed verified graphic cut space under an explicit degree/embedding complexity condition. Its completeness derives from independent quotient star rows and rank-equal cross-component reidentification, not from guessing all graph cuts or a target solution. The sharp family proves the previous inverse factor-two topology relation is genuinely sharp and yields a connected native chart where a one-rank superchart is better than insisting on the original graphic surface embedding codimension. No generic small rank, graphical-representation degree bound, or growing-genus complexity result is inferred. Physical unary parity optimization and its one-sided witness guarantee are the earlier verified backend. No numerical stock execution was performed.
