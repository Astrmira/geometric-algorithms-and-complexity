# Cycle-rank one: uniformly bounded residual planarity tax

## Main theorem
Let P be a finite distinct planar stock, no three collinear. Let G be any strict station navigating graph (crossings allowed) with cyclomatic number β(G)=|E(G)|−|P|+1≤1. Let F be its compulsory nearest-neighbor edge set, including all ties, W_0=length(F), and R=E(G)\F. If β=0 then G is a plane tree and exactly the unique Euclidean MST. If β=1 there is a plane strict navigating graph J retaining all original bridge cuts with
length(J)−W_0 ≤ W(R_b)+12 W(R_C) ≤ 12 W(R),
where R_b are residual bridge edges and R_C the residual edges of the unique cycle block C. In particular, if G is an unrestricted minimum-length graph with β≤1, then the original A3 length quantities satisfy C_opt−W_0≤12(U−W_0). For the case β=0 equality C_opt=U holds. No distance-tie exclusion is needed for this theorem. This is a scoped closure of the cycle-rank-one length-price question, not an all-β bound. If the original unicyclic R_C total is smaller than diam(C)/3, G is itself already plane.

## 1. A short-circle lemma independent of Euclidean dimension

A cycle of ≥3 sites is strict greedy if every target station and every other source vertex has an improving adjacent cycle neighbor. Removing the target leaves an ordered path of distances to it having no weak local minimum: if i is interior, it cannot have both adjacent distances ≥ its distance. More generally any internal vertex of that path must have one strictly smaller adjacent value. Thus if two path entries each have value ≥L, no below-L entry lies strictly between them, because a smallest such interior entry would have both neighboring distances ≥ it. This observation is valid with ties.

Let su be an edge of a strict greedy cycle C, L=|su|. Suppose some third vertex a has |sa|<L and |ua|<L. On the complementary cycle path from s=p_0 to u=p_k (the edge su removed), positions with d(s,p_i)<L form an initial prefix: the final entry u has d(s,u)=L, so a gap of value ≥L followed by <L would force an internal minimum between that gap and the final entry, at a source distinct from target s. Similarly positions with d(u,p_i)<L form a terminal suffix. Both contain a, hence cover every vertex. This proves
C ⊂ B_open(s,L) ∪ B_open(u,L), and diam(C)≤3L
by triangle inequality, with strict inequality unless limiting equalities (not important). No antipodal or generic distance assumption is used.

Define a strong Gabriel edge of stock C as one whose CLOSED diametral disk contains no other site of C. If some third site lies even on its boundary, its distances to both endpoints are strictly <L since distinct from the endpoints (Pythagorean identity |sa|²+|ua|²≤L²). Thus every non-strong-Gabriel edge of a strict greedy cycle has length ≥diam(C)/3.

A forced nearest-neighbor edge on P is always strong Gabriel on any substock containing its endpoints: a third diametral-disk site would be strictly nearer to each endpoint than the edge length, contradicting the endpoint's nearest selection. This includes nearest ties. Hence every non-Gabriel cycle edge is residual.

## 2. Reduction of a unicyclic graph to a geometric cycle
If β=0, G is a tree, and the bridge metric theorem in a3-bridge-tree-unicyclic gives the assertion. For β=1 there is precisely one cycle. All non-cycle edges are bridges, and deleting them leaves singleton blocks plus the simple cycle C. The induced cycle is itself strict station navigating on its own vertices: every strictly decreasing path between two cycle stations is simple, so cannot leave C across a bridge and return across the same cut; it must follow a cycle arc. The original graph may require external-target rows from C as well, and these are kept in the construction below.

Use the simultaneous bridge-cut plane completion in a3-bridge-block-plane-completion, and its directed common-coverage sparse refinement in a3-sparse-bridge-completion. There are noncrossing outgoing bridge rays from C, extended to far auxiliary z_i with constraints a_i z_i, and a constrained Delaunay triangulation D_C. Auxiliaries are strictly nonimproving for all true sources in C and targets in P, and no three sites of the augmented set are collinear.

## 3. Every original strong Gabriel cycle edge is already present in that CDT
First if a ray from inward gate a to outward b crosses su at p=(1−λ)s+λu, the bridge inward-dominance identity (same proof for t=s and t=u, on the C side of the cut) gives
|as|² < λ|su|², |au|² < (1−λ)|su|².
Sum <|su|² means a is strictly inside diametral disk of su. Thus a strong Gabriel edge of C cannot have a proper crossing with any outgoing bridge ray, so is visible.

Every auxiliary z_i is strictly farther from the actual target s than source u is, hence cannot lie in su's diametral disk either. The disk about midpoint m of su is truly empty of all other sites of D_C. Move query m an arbitrarily small amount toward u; then u strictly improves source s and every other augmented site is farther than s from this query (finite strict margin). By the constrained-Delaunay visible-helper inheritance lemma proved in the prior two packets, some CDT neighbor must improve; the only one possible is u. Thus su actually belongs to D_C. No Delaunay edge priority or degeneracy assumption beyond the verified CDT and finite empty-disk strictness is needed.

## 4. Replace only non-Gabriel cycle edges and charge by their own scale
Retain all original bridge edges and all original strong Gabriel cycle edges. The latter form a subset of the true D_C edges and avoid all bridge constraints. For each remaining cycle edge e=su, use the directed common-coverage construction of the sparse completion theorem: all ray blockers have inward endpoint improving the entire source's original directed coverage set; nested protected triangles yield one common visible true helper no longer than su; the fixed CDT wedge at s provides at most two true edges inheriting all its directed rows. Do this at both endpoints, at most four true D_C edges per original non-Gabriel edge. Preserve all true targets, including those outside the cycle block. Every added edge has length ≤D=diam(C), so by Section 1 its cost ≤3|e|. Thus total charged per e≤12|e|. Every e being replaced is residual; all F originally in cycle are strong Gabriel and retained. The union is a subgraph of the full simultaneous bridge-preserving plane completion, hence plane, and covers every original row by a retained or replacement edge. Its cut structure is unchanged.

If Q is the set of non-Gabriel cycle edges, the more precise inequality is
length(J)−W_0 ≤ W(R_b)+W(R_C\Q)+12 W(Q).
This proves the theorem. Also if W(R_C)<D/3, Q is empty. All original cycle edges are then true CDT edges, avoid all rays, and lie with all original bridges in the plane completion. So the original graph itself is plane. This is stronger and simpler than a small-residual direct-repair argument; no separate crossing-surgery branch is needed.

## Scope and controls
No exact optimal coefficient 12 asserted; constants may be improvable. Nearest ties are handled in the short-cycle sublevel and Gabriel proofs; the separate diameter-chain classification in structure.md assumes tie-free actual pair distances. Standalone check.js verifies the construction and exact per-replaced-edge scale comparisons with integer square distances, GP integer orientations, BigInt incircle predicates and rational triangle descent. It is independent from the conceptual proof. All original cuts and rows are retained. See control.json.
