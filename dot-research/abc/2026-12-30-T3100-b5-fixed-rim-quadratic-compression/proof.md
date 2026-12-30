# Quadratic paid-pair compression preserving the prescribed two-color disk rim

## Scope and result

The just-established crossing-rectangle theorem characterizes exactly which arbitrary bipartite conflict relations can be realized in a disk with prescribed old terminal order. Its direct straight-chord construction may have quartically many paid pairs. Here we improve the worst bound to quadratic on the **same fixed circular terminal order**, with actual matched poles and actual planar comparator wires. This directly adapts the planar-reduction idea already present in current main's free-placement theorem R19FP to the ordinary directed geometry available for globally two-color compatible demand relations, and uses an additional outer-face length/corner estimate. It does not assume that an arbitrary signed literal implication graph is planar, nor claim novelty for the main's already established grid lower-bound mechanism.

Let A and B be the two classes of old terminal roots, all old labels individually feasible and any same-color pair compatible. Let n=|A|+|B|. Each prescribed conflict is in R⊆A×B, the rest forbidden. The old terminals are on the boundary of a disk in prescribed cyclic order, and the model bans new direct old-old comparator wires, retains matching and old graph, and has no productive internal old terminal transit as in the private-leaf scaffold. If R is realizable, it admits a true physical extension with at most
```
       (3/4) n min(|A|,|B|) + (5/4) n
       ≤ (3/8)n² + (5/4)n
```
paid matching pairs (as usual the actual count is integral). For empty R no pairs at all. More precise per-connected-compressed-component formula is proved below. The bound depends neither on the original hidden network size nor on a free change of the terminal rotation. It is valid for any closed relation of the earlier disk theorem. Together with the fixed-rim grid mechanism (main R19FP used the same row/column obstruction and a surrounding prism to force it in free placement), the worst two-color fixed-rim minimum budget has order Θ(n²). This is an exact asymptotic order, not an exact leading constant or algorithm for minimum price.

There is also a weaker general version when the ordinary directed terminal realization is planar but not necessarily all cofacial, with bound n min(|A|,|B|)+O(n); its proof below omits the outer-face improvements. We focus on the disk case and do not claim a non-bipartite signed-network result. For several fixed old disk faces with a valid relation-side assignment from the earlier theorem, each face's assigned closure can be compressed this way independently, yielding the sum of its own local terminal-count bounds without altering old geometry. That multi-face upper is not asserted to be a global minimum.

## 1. Start with an ordinary genuinely plane directed realization

There are two legitimate ways to obtain this graph, both avoiding the possible nonplanarity of the original full literal digraph.

- The crossing-rectangle if-and-only-if theorem from the prior archive `b5-arbitrary-bipartite-disk-crossing-closure-and-multiface-feasibility-proof.md` supplies an ordinary directed plane graph by planarizing all straight chords of a closed R. Its boundary labels A are pure sources, B pure sinks, and its actual ordinary directed A→B reachability is exactly R. At each ordinary crossing the two incoming and two outgoing chord rays are direction-consistent. This starting construction is physically planar even before the matched splitting.
- Starting instead from any existing genuine signed planar realization, choose one actual productive route per required A–B conflict and retain their union. Every visited hidden pair has one p sign forced from A and the complement q forced from B; orientation must be consistent across all chosen paths, otherwise two same-color old roots conflict (or one root is individually infeasible). Thus along each retained route all its hidden comparison wires have the common A-to-B orientation q_h→p_k (the reverse-complement implication serves B). Contract the actual hidden matching edges in the physical drawing, record each such comparison as a directed ordinary arc between contracted sites, each A direct contact as an incoming arc from that old root, each B one as an outgoing arc to that old root. There is no old interior transit, old roots remain sources/sinks, and contracting actual hidden matching edges preserves plane embedding inside the disk and the boundary order. The resulting ordinary directed graph has exactly the chosen relation R: all selected paths survive, no new directed reachability outside R can arise because every directed route lifts through the oriented matched poles to an original signed route. Thus we use **one common orientation of productive paths**, not both complementary literal copies drawn on the same graph.

Either way remove edges/vertices not on any desired actual A→B route, if any, retaining isolated old terminal labels. All remaining nonterminal vertices are productive: reached from some A and reach some B. Work entirely with the ordinary directed plane graph until the final physically signed expansion. The temporary ordinary graph may have a direct arc A→B (after reduction), even though no such wire allowed in the requested output; each such arc is later realized by a private matched pair. No old geometry is modified.

## 2. Reachability-preserving reductions *inside the marked disk*

Call P(v) the set of old A sources which reach a directed vertex v, and Q(v) the set of old B sinks reachable from v. For hidden vertices both sets nonempty. For an arc u→v, P(u)⊆P(v), Q(v)⊆Q(u). For each original A source a, P(a)={a}; for each original B sink b, Q(b)={b}, using trivial reach at the vertex itself. We preserve this source/sink purity throughout.

All reductions use actual directed arcs of the ordinary plane graph, one contraction/edge deletion at a time, so every arc has a real geometric location in the current disk. Contract an interior edge by the usual supported edge contraction in a small embedded tubular neighborhood. Its local two endpoint rotations splice in their original cyclic orders. If one endpoint is boundary old root, shrink toward that very root rather than identifying it with any other old vertex; the contraction neighborhood meets the boundary only in a tiny interval at that endpoint. Its incident arcs are reattached in their order within the same inward sector. No edge of the prescribed old rim is used for contraction. Preserve every boundary label as its own point and never contract two distinct old roots together. Deleting a wire or duplicate/loop leaves a plane graph. Equivalently for a connected branch set with exactly one old terminal, collapse a spanning tree in these relative edge neighborhoods; the marked boundary point and its relative position among other old terminals are unchanged. Such reductions are standard planar minor surgeries relative to chosen terminal locations, not an unrestricted reembedding or relabeling of the old graph.

### SCC contraction and deletion

Contract every strongly connected component containing more than one vertex to one ordinary hidden vertex. A pure source A or pure sink B cannot belong to any nontrivial SCC, so all these contractions are internal and preserve the terminal order. A weak spanning tree of each component can be physically contracted; quotient reachability between components is unchanged because any member reaches any other original member. Remove loops and same-direction duplicated arcs. The ordinary quotient is a directed acyclic graph (DAG) with the exact terminal relation and every remaining nonterminal still productive.

A directed edge u→v is redundant if there is another directed u–v path not using that edge. Delete such edges repeatedly, preserving reachability between every remaining vertex pair. Deduplicate arcs. An acyclic graph with no redundant arcs has triangle-free simple underlying undirected graph: every acyclic orientation of a triangle has one arc implied by the two-edge path along its other edges. There are no oppositely directed parallels in a DAG; same-direction parallels were removed. This triangle-free property of a genuinely ordinary transitively reduced DAG is simpler than the general signed physical case in the main free-placement reduction.

### Three contraction rules

After redundant-edge deletion, any remaining arc may be contracted according to the following rules, provided at least one endpoint is nonterminal.

1. If a hidden v has indegree 1, contract its unique incoming arc u→v. If u is a terminal it is necessarily an A source. Because v has no other incoming edge, the merged A remains a pure source. No old labels merge. For hidden v, every source reaching v must reach u, and vice versa along u→v: P(u)=P(v).
2. Dually, if a hidden u has outdegree 1, contract its unique outgoing arc u→v. If v is a terminal it must be a B sink; after merging it remains a pure sink. Q(u)=Q(v).
3. If both endpoints u,v are hidden and P(u)=P(v) **or** Q(u)=Q(v), contract u→v.

Each preserves exact old A→B relation. Contraction can only create reachability, so consider a newly possible simple old A–B route using the identified vertex. Lift its prefix and suffix to endpoints of the old contracted edge. Unless they enter at v and exit from u, it was already possible (including entering u and exiting v via the edge u→v). In that only potentially new case, if P(u)=P(v), the old source that reaches v already reaches u, then can use the old suffix. If Q(u)=Q(v), the old v already reaches every B reachable from old u, so the old source can reach that terminal through v. This proves no new old pair is created by any rule. The terminal-degree-one cases are particular equality instances and preserve purity; hidden-hidden contractions obviously do not change which old vertices are sources/sinks. Unwanted same-color or B→A routes cannot arise because A/B remain pure distinct terminal classes, all hidden vertices on an original productive route remain on such a route after contraction.

Contraction of a **nonredundant arc** u→v in a DAG cannot create a directed cycle. A quotient simple cycle not using the merged vertex was already a cycle. If it uses the merged vertex, lift the remaining directed subpath to the corresponding exit and entry endpoints of that edge. If they agree, this gives an original cycle; if the exit was v and the entry u, append original u→v to obtain a cycle; if exit was u and entry v, it is an alternative u→v path, contradicting nonredundancy. Thus all cases impossible. Remove any loop or duplicate thereafter and re-delete any newly redundant arc. Repeat the three rules to exhaustion (decrease total vertices or edges at each actual operation; priorities arbitrary). At all times the graph stays a true plane graph in the marked disk with terminal order preserved, exact relation, and pure old endpoints.

At the end H is a simple transitively reduced productive DAG with:
- each hidden vertex indegree≥2 and outdegree≥2;
- on every hidden-hidden arc P strictly grows and Q strictly decreases (otherwise rule 3 applies);
- every underlying connected nontrivial component contains at least one old A and one old B, since all hidden vertices are productive and any directed arc in an edgeless-terminal-free component would not belong to an A–B path.

Ordinary arcs not on any productive path may be dropped before the reductions; the construction from chords or chosen paths already ensures productivity of all nodes. A reduction never invalidates productivity of a surviving vertex: deleting redundant arcs preserves all node reachability; contracting preserves every old route passing its surviving image.

## 3. Quadratic #hidden bound from triangle-free Euler and directed path partition

Work in one underlying connected nontrivial final component. Let a,b denote its old A and B counts, l=a+b, m=min(a,b), h hidden count, E underlying edge count (equals directed arc count), and D its number of direct old A→B arcs. The old labels in this component are all on its exterior face in the disk drawing, because each is a distinct retained boundary point. Consider the component alone (other disconnected components, and old private leaves/rim frame, not part of this ordinary H).

If l=2 the component has exactly one direct old arc and no hidden vertices: there is one A one B, and existence of any hidden vertex would give a simple triangle-free connected planar graph with V=h+2≥3 and 2E≤4V−8=4h, whereas hidden vertices have total degree at least4h and the two terminals each have positive degree, contradiction. Thus this component costs one matched pair. If l=1 the only possible component is an isolated terminal, cost0. So assume l≥3.

As triangle-free simple connected plane graph with at least three vertices, every facial boundary walk has length at least four. This includes bridges (both sides of a bridge are counted; a length-two facial walk of a lone bridge can only be an isolated-edge component in a simple connected graph). The exterior face boundary is one connected facial walk even when vertices repeat. Let its length be d₀ (count all edge-side occurrences). All l distinct old labels appear on this walk, so d₀≥l. Euler with outer face length yields
```
  2E = sum_f length(f) ≥ d₀ + 4(F−1)
  F = E−(h+l)+2
  ⇒ 2E−4h ≤ 4l−4−d₀ ≤ 3l−4.                         (1)
```
If no common exterior-face requirement, the usual E≤2(h+l)−4 gives the weaker 2E−4h≤4l−8; this is where cofaciality improves the constant.

Partition all directed arcs of this DAG into directed paths: at each internal vertex, pair incoming to outgoing arcs injectively up to min(in,out), leaving the remainder unpaired. A path follows this chosen successor at every paired arrival. Every arc has at most one predecessor and successor, and acyclicity ensures these components are finite nonempty directed paths, not closed cycles. Write N_P for their count. Each path has two unmatched ends, so
```
  2 N_P = sum_hidden |indeg(v)−outdeg(v)| + sum_old deg(v)
        ≤ sum_hidden (deg(v)−4) + sum_old deg(v)
        = 2E−4h ≤ 3l−4.                              (2)
```
Both hidden degrees are at least2, giving the inequality. Every hidden vertex is visited by at least two paths: the number of visits in the arc partition equals paired arrivals plus unpaired ends, i.e. max(in,out)≥2, and acyclicity forbids revisiting that vertex in one path. On each path all hidden vertices form a consecutive directed sequence; no old root may be internal because A pure source and B pure sink. On successive hidden vertices P(v) strictly gains a source and Q(v) strictly loses a sink. Both sets remain nonempty and contain only this component's a sources and b sinks. Thus each path visits at most m=min(a,b) hidden vertices. In addition each direct A→B arc is necessarily an entire one-edge path with zero hidden vertices, since neither endpoint participates in any through-pairing. There are D such paths. Summing visits gives
```
       2h ≤ (N_P−D) m
           ≤ ((3l−4)/2−D)m.                          (3)
```
This proof does not require a unique reachability path, shortest path, or a particular choice of in/out pairing. In the weaker non-cofacial version use 2l−4 instead of (3l−4)/2 for N_P.

## 4. Physically rebuild each reduced directed vertex with few extra matched pairs

A reduced ordinary hidden vertex may have incoming and outgoing edges alternating several times around its actual plane rotation. We cannot replace it by one ordinary matched pair if its two signs aren't contiguous; doing so would violate true physical embedding. The correct local split is the familiar run ring, used now as an internal directed vertex gadget.

For hidden vertex v with 2r_v changes between in and out along its cyclic incident arc order, choose successive alternating in/out blocks. Since indegree,outdegree≥2, r_v≥1. Inside a tiny disk centered at v put r_v pairs p_i,q_i, with incoming arcs of block i attached to p_i and outgoing arcs of the corresponding block to q_i. For r_v>1 add comparators q_i–p_(i+1 mod r_v) along this inner cycle. These actual matching edges and comparing wires are planar since each fan occupies its own contiguous old wedge; the directed view is strongly connected around the cycle. For r_v=1 just the one p–q matching edge without a self comparator. Each directed incoming arc can therefore reach any outgoing arc of this vertex, exactly as in the ordinary directed graph. Replace each original directed arc by a comparator from the appropriate q of its starting vertex to the appropriate p of its destination, with old A/B contacts where applicable. For each of the D direct old A→B arcs use one new private p,q pair along that arc (no direct old-old wire in the output). Disjoint vertex disks and original wire paths guarantee global planarity and retention of boundary order.

The directed graph on pairs after the local expansion is equivalent to the ordinary H for old reachability: contract each local strongly connected ring to its corresponding vertex and each private direct pair along its arc; any old-to-old directed route in the expansion maps to a directed walk of H, and any H route lifts through the cycle. All A terminals enter only p contacts and B only q contacts; consistent orientation ensures no same-color or unary conflicts. Exact real projection follows also by the centered scalar argument from the prior chord theorem: assign each hidden coordinate z_h=max of the prescribed old values y_a over A predecessors of that coordinate (nonempty since all local pairs are productive). Directed comparators z_h≤z_k follow from inclusion of predecessor sets; old A contacts y_a≤z_h hold and old B contacts z_h≤−y_b hold exactly from desired A–B inequalities. Conversely every directed old route implies its pair inequality. No other old constraints appear. All local cycle inequalities simply force equal z's around the ring.

It remains to bound the total extra split cost beyond one pair per ordinary hidden vertex. Let α(v) be the number of in/out sign changes around the cyclic local rotation at vertex v (zero at old terminal due purity). For a face f, let s(f) count its corner occurrences where the two incident arcs at that corner are both incoming or both outgoing, including repeated corners on a bridge. Traversing a face boundary, these are precisely reversals of direction relative to the actual arcs between successive boundary steps. In an acyclic graph every nonempty closed facial walk must have at least one direction reversal; otherwise following it or its reverse gives a directed closed walk. The number of reversals is even (changes around a cyclic sequence), hence s(f)≥2. Counting same-sign corners over all faces gives
```
   sum_f s(f) = sum_v(deg(v)−α(v)).
```
This holds at a degree-one old terminal as well (the single incident edge is used twice around its one corner). Using Euler in one connected component,
```
  sum_f (s(f)−2) + sum_hidden (α(v)−2)
   = 2E − 2F − 2h = 2l−4.                           (4)
```
All summands nonnegative. **Exterior face refinement:** its boundary contains every one of the l old terminals at least once. Since a terminal has all arcs of one direction, each appearance gives a same-sign corner. Thus s₀≥l. Its contribution s₀−2 in (4) is at least l−2. Consequently
```
    sum_hidden (r_v−1) = (1/2) sum_hidden(α(v)−2)
                       ≤ (2l−2−s₀)/2 ≤ (l−2)/2.     (5)
```
Without cofaciality one gets the weaker ≤l−2 for the extra split cost. Notice why this is a specific strengthening for fixed rim: the previous free-placement reduction in main could use the total corner identity, but here the exterior face gives both additional debt in (1) and additional debt in (5).

## 5. Final quantitative bound

The number t of paid pairs emitted for one component is exactly
```
      t = h + sum_hidden(r_v−1) + D.
```
From (1)–(3),(5) the stronger realized embedding-dependent bound is
```
 t ≤ [ (4l−4−d₀)/2 − D ] m/2 + (2l−2−s₀)/2 + D.    (6)
```
With d₀≥l,s₀≥l this gives the advertised simple form
```
 t ≤ (3l−4)m/4 + (l−2)/2 + D(1−m/2).                (7)
```
For m≥2 the last D coefficient is nonpositive, so t≤(3l−4)m/4+(l−2)/2. If m=1, then 2D≤sum_old deg≤2E−4h≤3l−4, hence t≤2l−3. Both bounds are at most (3/4)l m+(5/4)l. The l=2 component costs precisely one pair, within that bound, and isolated old terminals cost0. Summing over disjoint components, Σ l_i≤n and each m_i≤min(|A|,|B|), yields t≤(3/4)n min(|A|,|B|)+(5/4)n ≤3n²/8+5n/4. The independently rebuilt local rings all lie in the same preserved disk; disconnected component placements remain disjoint, no relocation of old labels or external attachment of new pairs. This proves the theorem for actual planar signed extension.

The same proof without exterior facial refinements gives t≤n min(|A|,|B|)+O(n) for ordinary planar pure A/B terminal reachability, with no cofacial claim. Per-face application to a valid assigned seed set from the earlier multiface feasibility gives a separate local bound with each face's terminal counts; union exact as previously proved.

## 6. Prior art and tight order (not new grid priority claim)

The current main monograph chapter `paper/geometric-transversals/chapters/19-free-pairs.tex`, Theorem free-pairs (R19FP), already contains the useful complementary signed reduction, degree-excess Euler/path argument and local sign-block ring split, for the more general free-placement old projection problem. It gives the quadratic cap in the number of distinct open neighborhoods (arbitrary physical orientation/rotation; old roots not constrained to a chosen rim). The proof here specializes to globally bipartite terminal relations, reduces actual ordinary directed plane graphs instead of balancing complementary literal copies, keeps all marked disk positions throughout, and gains the two explicit exterior-face terms. The related main `19-disk-gates.tex` certifies full positive complete bipartite rim demands; it does not give the arbitrary relation iff, whose proof is in the new separate archive. We credit the main free-placement argument rather than present its contraction idea or grid lower-bound mechanism as an entirely new discovery.

The ordinary planar RPM theorem of Goranci–Henzinger–Peng, *Improved Guarantees for Vertex Sparsification in Planar Graphs*, arXiv:1702.01136v2, Theorem1.2, and SIAM J. Discrete Math. 34(1), DOI 10.1137/17M1163153, [primary preprint](https://arxiv.org/pdf/1702.01136), supplies a weaker O(n² log n) size route here if applied to the actual ordinary directed realization and then transferred by our rotation-sensitive physical ring split. One must preserve the old terminal labels/locations under planar minor operations and restore pure terminal source/sink incidence; a bound on an abstract signed literal graph alone would not justify physical pair count. We did not invoke the RPM theorem in Sections2–5, obtaining the improved quadratic bound by the elementary original reduction. The primary preprint defines its size in nonterminals and its theorem is about ordinary digraph minors. Our proofs count physical pairs and actual old order directly.

Known grid mechanism as a **fixed-rim control**: k source labels u_i on the top and k x_i on the left, sink labels y_i on the right and v_i on the bottom, with rim order u_1,…,u_k,y_1,…,y_k,v_k,…,v_1,x_k,…,x_1. Demand u_i→v_j iff i≤j, x_i→y_j iff i≤j, and all u_i→y_j, x_i→v_j. A rectangular k×k directed grid with horizontal-right and vertical-down arcs realizes exactly that relation; each grid vertex's incoming top/left rays and outgoing right/bottom rays are consecutive and it costs one true matched pair. Exactly k² pairs suffice. In any physical realization in that fixed rim, choose actual u_i–v_i routes for all i and actual x_j–y_j routes for all j. Within each family routes cannot share a pair, because consistent orientation would switch to a missing pair (e.g. u_j→v_i for j>i). Every route of the first family alternates its endpoints with every route of the other family, so every pair of routes must meet a physical coordinate. No coordinate can account for two different such route-pairs because each family is separately disjoint. Thus ≥k² paid pairs, actual exact price k². This is the same mechanism as the main R19FP grid lower bound, which additionally embeds a prism to force the rim when old placement is free. We record the special case as confirmation of tight quadratic order for the present fixed-rim upper, not a separate new lower-bound innovation. It uses 4k old labels. Isolated extra labels can increase n without changing the relation or its lower argument.

## 7. Exact native geometric controls

`replay.js` uses Node v24.24.0, BigInt for straight-chord intersection parameters and ray rotations, with no third-party dependencies. It starts from exact physical ordinary directed arrangement stocks (original seed chords from the prior closure theorem; actual crossings planarized as graph vertices) with a retained auxiliary undirected marker rim, one spacer per terminal. A second stock family consists of actual oriented rectangular grids with old terminals on all four sides; group consecutive boundary entrances/exits into common terminal fan groups to exercise true hidden-hidden predecessor/successor equality contractions. The grid rotations are built explicitly from their horizontal/vertical incidence, including the old boundary fan marker rotations. The directed arcs never use the marker rim.

Each SCC contraction, redundant edge deletion, degree/equal-set contraction is performed by splicing the actual ordinary plane rotation entries across the contracted edge; terminal root points never merged or relabeled. Parallel same-direction edges/loops removed. After every operation independently checks full directed terminal reachability against the input relation (not merely the contracted vertex's local predecessor set), every dart's reciprocal incidence/rotation, all face orbits and Euler=2 including the fixed marker rim. Tests both equality-first and degree-first elimination order. Includes equality contractions at hidden arcs whose both endpoints still have indeg,outdeg≥2, not merely equations generated by degree-one contraction.

For each final nontrivial ordinary connected component, separately removes the marker frame for local Euler; asserts simple triangle-free graph, identifies a face walk containing every old terminal, checks d₀≥l, s₀≥l, exact face-break identity, degree excess, strict P and Q along every hidden-hidden arc. Explicitly partitions directed arcs into paths by matching incoming/outgoing incidences, counts each vertex visit, verifies no repeats, verifies each path contains ≤m hidden vertices, counts direct old arcs as singleton paths, and checks inequalities (1)–(7). Builds every actual signed matching pair and local ring from the true final ordinary rotation; routes mapped comparators between appropriate physical poles (old direct arcs each get one pair), verifies final plane rotation and all old signed conflict projection including same-color, old spacers and unary feasibility. This is a real geometry/control of the reduction and physical split, not just a count on an abstract implication graph.

Observed complete native:
- 1649 total actual stocks (1600 convex-chord arrangements and 49 grouped-grid arrangements); 10666 old terminal labels total. 7847 starting ordinary hidden vertices, 23479 ordinary arcs; final 1486 hidden vertices, 8449 ordinary arcs.
- 1760 SCC-edge contractions, 1636 degree-in contractions, 1040 degree-out contractions, 1925 equality contractions (of which 168 had both hidden arc endpoints with current indeg/outdeg≥2), 7105 redundant-arc deletions, 968 duplicate removals, 596 loops removed. The grouped grids contributed 1010 equality contractions.
- 15115 complete intermediate geometric/terminal checks, 1724300 directed terminal-pair reachability checks and 1907186 audited directed physical-edge occurrences over complete intermediate/final marker rotations.
- 1163 nontrivial l≥3 component outer-face controls, aggregate outer lengths 14179, aggregate outer breaks 10954; 4621 independently partitioned/passed directed paths; every bound holds. 352 extra split pairs beyond one per final hidden node, maximum cyclic incoming runs 5, 1952 separately realized direct old arcs.
- 3790 final genuinely physical matching pairs across all stocks; 72052 final matched-graph directed edge occurrences and 161402 exact old signed pair tests. All assertions passed. Runtime 36.672 s. Full ungrouped grids k=2..8 control exactly k² pairs: [[2,4],[3,9],[4,16],[5,25],[6,36],[7,49],[8,64]]. Max starting ordinary hidden 99, max final ordinary hidden 64, maximum paid 64 in one stock.

These finite replay cases are independent controls of the contraction and rotation algebra; they are not used as a finite approximation to the unrestricted cofacial bound. The primary proof is all-size and exact. 
