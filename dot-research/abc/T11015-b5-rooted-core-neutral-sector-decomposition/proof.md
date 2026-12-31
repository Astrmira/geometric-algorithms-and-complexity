# General B5: rooted positive-core and external neutral-sector decomposition

**Status: proved necessary actual-network decomposition and conditional factorization, for arbitrary B5 ordered graphs, without a universal center assumption.** This is a structural reduction beyond the previous exact single-universal-center theorem. It does not yet provide a graph-only sufficiency criterion for completely unrestricted B5.

This packet works with arbitrary actual planar signed matched-pole comparison networks in a disk, fixed old circular order, no old self conflicts or old transit. The matching pairs are physical edges, never free literal implications. Choose any old root x. Write T=N(x) for its demanded old neighbors, in circular order cut at x, and Z for the other old labels (nonneighbors of x). The case T empty is trivial (x isolated); assume T nonempty below.

The conclusion is that after deleting irrelevant paid pairs and neutral components, every actual old demand factors through a positive rooted core and one of the disjoint external gap sectors indexed by consecutive roots of (x,T) in circular order. Positive port intervals along each sector's two sides form actual nested chains; every outside root's trace into T is the union of at most two actual entry-port descendant intervals. This gives a precise decomposition to be used in future general feasibility results.

## 1. Productive positive core

Let P be the set of literals reachable from x^+, P*=mate(P). As before no old self makes them disjoint, P forward-closed, P* backward-closed. Each physical matched pair with a P state has exactly one P state, and its opposite state belongs P*. Every old t∈T contributes t^-∈P, t^+∈P*. Each y∈Z has neither old state in P or P* (by no x-y demand and no old transit). x^+∈P and x^-∈P*.

For v∈P define its actual descendant set
D(v)={t∈T : v→t^-}.
Call v productive if D(v) is nonempty. x^+ and every T negative terminal are productive. The same prior Jordan argument for descendant intervals applies in the inherited T order: for v reaching two T roots, choose its own actual directed predecessor tree branches to those roots, giving a simple physical separating arc; any actual x-to-intermediate-T-root path intersects at the unique P literal, allowing a directed splice. Thus each nonempty D(v) is a contiguous interval of T (not necessarily of all old labels).

### Dead-pair deletion

If a hidden P state v is nonproductive, neither it nor its mate can occur on ANY actual old demand path.
- If an old-to-old path reaches v∈P, its suffix stays in P by forward closure. Its old negative endpoint must be one of T (x^- absent); then v would have a descendant in T, contradiction.
- If a path from any old a^+ reaches v*∈P*, contrapose that prefix to get v→a^-. Since x reaches v, a^- would be reachable from x^+, so a is in T (or a=x would contradict no-self). Again v would be productive.

Delete the whole physical matching pair for every nonproductive P hidden state, including its incident comparisons. All actual old demand paths survive, no new paths are created, and no old self can appear. Moreover every path from x to a productive P state already used only productive states: a predecessor on such a path would itself reach a descendant T root through the productive state. Hence the productive positive region remains exactly available after this deletion.

From now on take only productive P states and their mates as core states. All other retained physical hidden pairs are neutral (neither state belongs P∪P*). The outside old labels Z are also neutral states. This is harmless reduction of the actual network, not a different model.

### Actual comparison incidence types

A comparison involving a physical P state u must have its other physical pole v in P*: the implication u→mate(v) and closure of P force mate(v)∈P. In particular no P-positive physical pole compares to a neutral physical pole or to another P-positive pole. The comparisons between P and P* poles are exactly the directed positive arcs on P, with their reverse-mate negative arcs. Physical comparisons between two P* poles are direct hinge implications P*→P. All physical comparisons from a core pair to neutral poles attach at the P* physical pole, not the P pole. Comparisons among neutral poles remain within literal neutral region. The old x physical pole belongs P, so x has only its positive-core incidences. Each old t∈T physical pole is t^+ in P*, with the positive target state t^- an old terminal at its physical location.

## 2. Plane bipolar positive quotient

Contract each physical matching edge for topology only. The P projection is injective, using one state per matched pair and distinct old source/terminal locations, and its directed positive arcs form an embedded plane directed graph. Every vertex is reachable from old x and reaches some T terminal by productivity. Paths and comparisons in the original literal graph remain distinct states; no matching-edge implication contraction is performed.

Contract each strongly connected component of this directed positive core to one geometric vertex. This can be performed by contracting ordinary spanning-tree edges inside each such component in the full physical embedding, then deleting the resulting internal positive loops/irrelevant parallel copies for topological analysis. Edge contractions are regular plane contractions preserving embedding of other edges. No old source or sink is in a nontrivial positive SCC. Each contracted component has one well-defined descendant interval, since its original positive states are mutually reachable. Every directed quotient path lifts to an original positive path from an arbitrary original state of its starting SCC to an arbitrary state of its ending SCC, by using the true original positive routes inside SCCs between necessary representatives. This lifting is what will justify all reach claims at a contracted face boundary.

Neutral components and their attachments remain embedded outside the open P positive edges/vertices after these topological contractions; deleting positive loops may merge faces but cannot create a crossing. A direct hinge between two states of the same productive SCC is impossible, since their common nonempty descendant interval would yield old self. The same observation excludes contracting such a hinge as a legitimate geometric loop.

The resulting directed positive quotient Q is acyclic. It has unique source x and precisely the T terminals as sinks: every productive vertex is reached from x and reaches some T terminal. Add an auxiliary geometric vertex z in the exterior of the original disk, with dummy directed arcs t→z for every t∈T, and a dummy exterior arc x→z. These arcs can be drawn as a noncrossing exterior fan in the complementary disk (on the sphere, then choose the outside planar face), in cyclic order x,t_1,...,t_m with m=|T|. They are used for topological face analysis ONLY; they are not actual comparisons in the B5 network.

The augmented directed plane graph is acyclic with unique source x and sink z, and every vertex lies on an x-to-z directed path. The added edge x→z together with any such path forms an undirected cycle. All these cycles contain x and z. Deleting any one vertex leaves each such cycle connected and sharing at least one of x,z with all others (unless that cycle loses a vertex, in which case its remaining path is still connected). Hence the underlying augmented graph is biconnected (allowing harmless parallel edges and their two-edge faces, with no loops). Its face boundaries are simple cycles.

For completeness here is a self-contained bipolar face argument, rather than assuming a special embedding. Every internal vertex v (other than x,z) has positive indegree and outdegree. Let c_v≥1 be the number of cyclic outgoing edge blocks in its rotation. A face-source corner at v is a pair of consecutive outgoing darts; their count is outdeg(v)−c_v. At x every dart is outgoing; all its corners are face-source corners. At z none are face-source corners. Summing, the total number of face-source corners is

E − Σ_{v≠x,z} c_v ≤ E−(V−2)=F

by plane Euler. Every face cycle has at least one source corner, because otherwise its orientation would be coherent around a directed cycle, contradicting acyclicity. Thus equality holds: each face has exactly one local source, each internal vertex has c_v=1, and every face also has exactly one local sink (source and sink transitions on a cycle alternate). The face boundary is the union of two directed paths from its unique source to its unique sink. This proves the needed planar bipolar structure including all real face orientations.

## 3. Exterior z-sectors and directed nested port chains

All z darts are incoming. Each pair of consecutive z darts specifies one face at its corner. Because face boundaries are simple, each z-face appears exactly once around z. These m+1 faces correspond to the directed circular gaps in the sequence

(x,t_1), (t_1,t_2), ..., (t_{m-1},t_m), (t_m,x).

They are indexed by consecutive ORDERED pairs (the two exterior sectors remain distinct even when m=1 and have the same unordered pair). The two directed face-boundary paths reach z through the two corresponding final dummy arcs from its bracketing roots. At the two exterior gaps, one branch reaches z directly from x via the dummy edge; it has no attachable physical core-negative port at x.

Every other face has a unique sink s≠z, hence a productive P vertex/SCC. Every P vertex on that face boundary reaches s along its directed boundary branch. After true positive SCC lifting, every such boundary P state therefore has some common T descendant (one reached from s).

A z face with consecutive T roots t_i,t_{i+1} has two directed boundary chains, each from the face source to its respective terminal, followed by its dummy final z edge. Actual descendant intervals are nested along each chain by inclusion, since a directed positive path to a later bank means it reaches all later descendants. Every actual port on the t_i chain contains t_i in its descendant interval, and similarly for t_{i+1}. Ports at the shared source may lie on both chains and then have both descendants. These are actual interval reach sets after SCC lifting, not assigned geometric labels.

## 4. Location of neutral subnetworks and removal of all interior neutral components

In the topological contracted augmented embedding, a connected subgraph of neutral vertices and neutral-neutral comparisons avoids the positive core vertices/edges, so it lies in a single positive face, with all its core attachments on that face's boundary. A direct hinge (P* physical pole to P* physical pole, no interior neutral pair) similarly lies in the closure of a face. This uses actual planarity: interior crossing of two edges cannot occur, and distinct P/neutral matched pair states cannot share a contracted physical vertex. Contraction of a positive SCC and removal of its internal loops may merge faces, but a connected neutral subgraph still occupies one face of the resulting positive projection.

Any outside old root y∈Z belongs to the z-face corresponding to its original boundary gap in the circular list (x,T). Indeed y lies on an original open boundary arc between two consecutive entries in that list, with no positive source/terminal in its interior. A short path from y outward from the original disk goes into the corresponding sector of the exterior dummy fan, which is incident to z and avoids the positive core. Thus it belongs to that face. The two gaps adjoining x are distinct exterior sectors, even if |T|=1. No outside old label can belong to an interior non-z face.

A productive neutral hinge with endpoints u*,v (u,v positive core states) and strictly neutral interior in a face F not incident z is impossible: by Section 2 every pair of boundary ports of that face reaches its productive face sink s, and hence their actual D sets share one T root a. (If ports lie at actual states inside contracted SCCs, lift the directed reach to s using actual SCC paths.) Concatenate a^+→u* (contraposition of u→a^-), the hinge u*→v, and v→a^-; this is forbidden old self. The same argument applies to an actual direct negative-negative core comparison.

We now show that NO old demand path uses a neutral component contained in a non-z face.

- Any demand starting at x^+ is fully in P, and the reverse path is fully in P*. They do not touch a neutral component.
- A ground T-to-T demand has initial P* segment, then possibly empty neutral interior, then terminal P segment, by the same closed-region argument as before. Its single productive hinge is addressed above, so if neutral interior is nonempty it lies in a z-sector. (If empty the direct hinge also belongs to a z-sector.)
- For y∈Z, no actual path from y^+ can reach P*. If it did reach v* there, contrapose x→v to get v*→x^- and hence forbidden y-x. A path from y^+ to a T negative terminal begins neutral and has a first P entry, then stays in P. Its neutral initial segment contains the outside old source y, hence lies in y's exterior sector. The corresponding T-to-y demands follow by contraposition.
- A demand between two Z roots must remain entirely neutral. Such a source cannot reach P*, and if it entered P it could not exit to a neutral old negative terminal. Its neutral carrier connects the two outside roots, so the two occupy the same neutral sector.

These cases exhaust the old demand paths. Thus any neutral component lying in a non-z face is unused by every old demand path (it has no outside old roots to contribute). Delete all its neutral hidden matching pairs and incident comparisons. No original old demand is lost; old nonedges and no-self remain. Neutral components disconnected entirely from the positive core and all outside roots are also irrelevant and may be deleted. The remaining **productive neutral influence is confined to the m+1 z-faces**. This is a genuine sector decomposition of any actual B5 witness, not a choice of special straight layout.

## 5. Exact old-demand factorization by sectors

Here is a precise interpretation that can be used in future constructions.

### 5.1. P-root and T-to-T demand stock

x has exactly its original neighbor set T through the P core. Every T-to-T demand arises through a direct or neutral productive hinge in one z-sector, using positive descendant branches at its ends. If the sector is between consecutive T roots t_i,t_(i+1), both endpoint ports cannot be on the same directed boundary branch, since their D sets would share that branch's terminal root and yield self. Therefore they lie on opposite branches and exclude the other branch's T root. Their contiguous nonempty descendant intervals end at t_i on the left and begin at t_(i+1) on the right, respectively. Thus the sector gap is exactly the gap of their complete adjacent-interval rectangle. No T-to-T productive hinge exists in an exterior x-adjacent sector: the second branch is the exterior x→z dummy, offering no actual negative x port, and all actual ports lie on the single T branch (or share its root), so any productive hinge there would have a common T descendant.

This recovers the previous universal-center hinge-gap structure within the actual positive core, even when additional outside roots are present.

### 5.2. Outside-to-T traces are unions of at most two entry-port maxima

Take any outside old root y∈Z in a particular sector. Consider all actual neutral paths from y^+ that first enter P at some productive port w. Each appears entirely in the neutral subgraph of that sector up to the port; hence w's positive SCC lies on one or both of the two directed boundary chains of the corresponding z-face. Exact demands from y into T are the union of D(w) over these reachable first-entry ports: any such port path followed by a positive descendant path creates its old demands, and every y-to-T demand has such a first entry. Entering an unproductive bank cannot help (those were deleted).

On each of the two directed boundary branches the actual D intervals are nested, so among the reached ports on that branch there is a largest interval (if the set is nonempty). Thus at most two actual reached entry ports are needed to describe the entire y trace into T, one maximal interval per branch. A port at the common face source can be counted on both, without adding a distinct requirement. In an exterior sector only the real T branch has attachable ports, so at most one interval is needed. When both real sides contribute, the intervals contain their respective consecutive bracketing T roots, so their union is contiguous. When only one contributes its interval is contiguous. This reveals actual face-port entry witnesses, not only the elementary local Jordan implication that the trace must be anchored to the gap.

### 5.3. Outside-to-outside supports

Every demand between two outside old roots is realized wholly by the neutral comparison subnetwork of their common sector. No demand crosses between different exterior sectors, since such a path cannot enter P* (forbidden x-neighbor), cannot enter P (cannot exit to a neutral endpoint), and cannot cross the positive core geometrically. Thus all outside-outside support can be analyzed independently in the appropriate same-sector neutral networks, with no hidden inter-sector transit of these paths.

### 5.4. Port interpretation and conditional reconstruction (not an unrestricted iff)

In each sector retain the actual boundary ports at negative physical core poles and the neutral comparison subnetwork on those ports, neutral hidden pairs, and outside old labels. A productive port-to-port hinge gives exactly the product of its two descendant intervals. A neutral path from an outside root to a port gives exactly that port's descendant interval as part of its trace. The neutral sector's own outside-to-outside relations are as in 5.3. Together with x-T and the positive core these recover all exact original old demands.

Conversely, IF a suitable plane positive scaffold with those productive descendant interval ports exposed on the prescribed sectors has actually been constructed, and plane neutral sector subnetworks attached only through the corresponding negative physical poles are given, then their exact old literal support is evaluated by precisely this same rule: no P-positive state has an exit to a neutral state; neutral-to-core paths enter the positive region and cannot leave; negative-core routes are just reversed positive routes until a neutral interface or hinge. Paths between outside roots cannot cross from one sector to another via the core and return neutral. Provided neutral outside self demands are absent and every productive hinge's two descendant intervals are disjoint, there is no original old self. This is a conditional gluing principle for actual available physical scaffold and sectors, **not** a claim of arbitrary feasibility for their desired boundary port lists.

The main remaining unrestricted challenge is exactly compatible exposure of all required interval ports (including ports whose descendants span both bracketing roots) across different sectors, and joint realizability of neutral-sector signatures. The single-universal-center R4 theorem supplies complete feasibility when the neutral parts need only one maximal ground hinge per gap, but does not automatically construct these broader port systems.

## 6. Exact native controls

Run `node replay.js` to reproduce `native-summary.json`.

The executable starts from actual signed chord-split plane comparison graphs with arbitrary learned old support, not constrained to have a universal old center. It rejects original old self conflicts, deduplicates learned supports, and independently checks each chosen actual network by physical matching-pole rotation and old literal BFS. For every nonisolated old x it then:
- computes actual P/P*, all productive descendant roots and every nonproductive physical pair;
- contracts actual matching pairs in the rotation, extracts actual directed P arcs, computes positive SCCs, and contracts the SCC spanning edges in the rotation, deleting remaining internal positive loops;
- adds the actual exterior dummy z fan in reverse angular order, builds exact face walks from the filtered positive rotation, and verifies Euler, single source/sink per face, and distinct ordered z-sector labels (including the two different x-root arcs when |T|=1);
- computes neutral connected components with actual attachment corner face indices, checks each neutral component has one such face and outside roots in exactly their proper sector;
- verifies every direct productive hinge lives in a z-face, every T-to-T / outside-to-T / outside-to-outside actual literal BFS witness obeys the corresponding region and sector decomposition, and actual productive hinge endpoints have descendant roots on opposite sector branches;
- checks the exact nested descendant sets along the two face-boundary directed chains; for each outside root, enumerates all actual first P-entry ports and checks its entire trace equals the union of at most two actual largest interval entries, one per boundary branch;
- when dead P pairs or interior neutral components occur, deletes their actual paid pairs/comparisons and re-audits the remaining old support and no-self.

Random actual bank:
- 1,500 different learned-support physical networks among 5,270 candidate layouts; 10,123 old labels, 6,753 paid pairs, 86,996 audited physical darts.
- 8,148 rooted nonisolated old instances; 48,968 productive core vertices, 20,802 T roots and 27,792 outside-root incidences across these rootings.
- 48,932 positive SCCs, of which 18 nontrivial, with 36 actual topological spanning-edge contractions. 34,134 face walks, 28,950 z-faces and 5,184 non-z faces.
- 57,900 directed sector-boundary branches, 73,560 actual nesting checks, 23,899 neutral components.
- 3,716 direct productive hinges; 12,444 T-to-T demand paths, 21,386 outside-to-T paths, 9,340 outside-to-outside paths; 27,792 outside trace checks and 13,832 nonempty branch-max actual entry intervals in their exact trace decompositions.
- All passed without any wrong sector, nonproductive hinge, self or nesting mismatch. The random bank happened not to contain a dead pair or a neutral component in a non-z face, so these deletion phenomena are tested separately below.

Two explicit robust physical control networks (rational/integer coordinate layouts with actual pole-block rotations):
1. A directed positive triangle SCC, plus one genuinely nonproductive reachable paid pair and a neutral branch, actual four old roots. The targeted x has T size two and one outside root, 6 productive core vertices, one 3-state SCC contracted by two physical positive tree edges, and one actual dead paid pair. Deleting that pair and its comparison preserves the exact old support with no self. This tests the nontrivial SCC quotient and dead-pair deletion independently of random straight chords.
2. A directed positive diamond with a true interior face, a   neutral paid branch inside that face, one actual direct hinge in the T sector, and an outside neutral-to-T demand. Target x has two T roots and one outside root, 8 productive core vertices, 4 bipolar faces of which 3 z-sectors and one interior face. The interior face contains exactly one neutral component with one paid pair. Its deletion (one comparison) is verified to preserve all exact old demands and no self. The actual network realizes the designated outside trace and direct T hinge.

Both full fixed networks include their actual comparison/matching/rotation lists, old support and exact audit counts. The proof of the decomposition is Sections 1-5; these controls implement its topology and literal classification independently, and do not claim all possible sector-port requests can be simultaneously exposed.

## 7. Scope

This is a general structural normalization of arbitrary actual B5 networks, valid around every chosen old root. The exact resulting sector partition for old outside labels is consistent with elementary Jordan constraints, but the actual productive positive SCC quotient, exclusion of all non-z neutral influence, nested physical port chains and at-most-two maximal actual entry witnesses give much stronger constructive information. General feasibility still requires a compatible physical exposure of the requested ports and neutral sector subnetworks; the result deliberately separates that remaining task from the already exact single-universal-center rectangle-cover theorem. No minimum price claim is included.
