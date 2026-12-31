# B5 natural lower composition: single-pole gatable stocks, sharp-stock fan obstruction, tree-indexed actual banks

## 1. Gatable interface (precise useful necessary/sufficient local test)

Original free actual plane polar matching/comparator network, no direct old-old, nonempty pairwise-disjoint feasible old word traces of width≤2. Assume some uncovered legal row z. Let D be set of actual deviations relative to z (one opposite actual literal sign at each paid pair). A gate hitting set H⊆D intersects every covered legal row, i.e. each row satisfying any old word activates at least one sign in H. It need NOT be a direct contact of that word; any implied or co-occurring literal sufficient. Add one physical selector pole g with comparators from actual mates of every literal of H to g. For each such literal h, clause mate(h) OR g forces h→g active. Therefore with g fixed active original entire bank unaffected; with g inactive restricts to uncovered rows (H all false, at least z). Every old trace forces g active. Adding only this fan is geometrically possible iff the graph consisting original full physical matching/comparator/contact edges and added new vertex with those incidences is planar; equivalently in some plane embedding of original graph its target poles are cofacial. Subdivide/suppress original degree-two old paths for planarity test (parallel contacts/comparators preserve feasibility). No condition that this new selector alone forms complete paid pair yet; it is an exposed module port to combine with another pole.

This characterizes one new pole with DIRECT comparator fan only. Does not assert other gates with hidden routing, additional comparisons or many equivalent copies impossible.

## 2. Two-module composition and potential unrestricted counterexample mechanism

For two disjoint such gatable modules with pairs t1,t2 and old labels n1,n2, add their gate poles g1,g2 joined by a single paid matching edge (opposite signs). Each augmented one-pole plane graph can be placed with gate accessible from outer face, join as actual bridge between components. No crossings, no direct old-old. Legal original block states are independent except gate sign: exactly one block's gate may active; other off has at least one legal uncovered state z. Every old label retained feasible when own gate active and other module off. Within-module old traces disjoint; across modules simultaneously satisfying both requires both gate signs active, impossible. Hence
             t=t1+t2+1,     n=n1+n2,
             n−t=(n1−t1)+(n2−t2)−1.
Consequently two gatable sharp (surplus2) blocks would produce genuine n=t+3 counterexample to general width2 t+2 conjecture, with no algorithm/conjectural extrapolation. A gatable sharp lower stock has not been found. Two gatable surplus1 blocks compose to surplus1. This explains why searching for accessible one-pole gate on known sharp stock is high-value test, distinct from random label packing.

## 3. Exact negative gates on all three standard sharp bases

Three actual existing base stocks exactly t+2:
- t4,n6 one-hole root/merge double diamond: actual pairs a/A,b/B,h/H,k/K; comparators Ah,Ak,Bh,Bk; old terms ab,aB,Ab,hK,Hk,HK.
- t5,n7 two-adjacent-hole base: pairs x/X,y/Y,a/A,p/P,u/v; comparators XY,XA,YA,XP,YP,Au; old terms xu,xv,yu,yv,ap,aP,Ap.
- t8,n10 three-hole base: pairs x/X,y/Y,a/A,p/P,b/B,q/Q,u/U,v/V; comparisons UV,Au,Pu,Bv,Qv,XV,YU,AX,PX,BY,QY,XY; old ap,aP,Ap,bq,bQ,Bq,xu,xU,yv,yV.

All have previous actual plane explicit rotation/construction. Suppress old degree-two paths only for planarity of fan, keep actual graph adjacencies. Exhaust all legal rows and all uncovered row choices z. Exhaust all subsets H of actual literals deviating from z, require hit every covered legal row. For every such hitting set add new vertex g adjacent all mates of H. Exact explicit Kuratowski minors found for EVERY:
- one hole t4: 7 legal rows,1 possible hitting set,1 minor;
- two holes t5:10 legal rows,5 hitting sets across both orientations,5 minors;
- three holes t8:13 legal rows,67 hitting sets across all 3 orientations,67 minors.
Total73/73, no unknown. Finder 3,761,856 recursive branch contraction steps, explicit K5/K3,3 minor branch sets. Independent enumeration of all H subsets (different order; explicit literal lists), reconstruct every graph from original comparisons/contact paths/matches/gate fan, check full certificate coverage, disjoint connected branch sets and required cross edges (410 branch sets,685 cross adjacencies,174 internal traversal edges); all73 exact. Therefore NONE of these SHARP BASE stocks admits any direct single-pole gate fan, even allowing a different plane embedding. Not just failed cofacial query of one drawn rotation. Does not prove other larger sharp stocks non-gatable; lower construction extension by chain not automatically excluded unless reduction to base proven separately.

## 4. Real gatable surplus1 block for every t≥2

Take k≥1 chain of actual matches a_i/A_i, active suffix via comparators A_i--a_(i+1), i<k; independent p/P. Old terms:
- k−1 internal switches A_i & a_(i+1),
- a_1&p, a_1&P, A_k&p.
Exactly one uncovered row all a_i inactive,p inactive. n=k+2, t=k+1. Gate hit H={a_k,p}: every covered row nontrivial chain active or p active. Add comparators A_k–g,P–g to force either active implies gate active; off all zero.

Actual construction for k=1: K4 minus edge A_1–P in graph with matching a_1–A_1,p–P and old contact paths a_1–p,a_1–P,A_1–p. Missing pair A_1,P are nonadjacent on quadrilateral face; draw g in it with spokes A_1–g,P–g. Finite face lists (suppressed old paths):
   (A_1,a_1,p), (P,p,a_1), (A_1,p,P,g), (A_1,g,P,a_1).
For k>1 replace a_1–A_1 matching edge by alternating actual chain path a_1,A_1,…,a_k,A_k, use endpoint A_k now where previous inactive endpoint; internal old switch edges thin parallel actual comparator paths. Subdivide original three old paths. This is actual planar module with gate accessible. Off all inactive; on all 2(k+1) legal chain×p rows with exactly one local hole; covered labels count k+2 (switches, full chain endpoint two p signs, empty chain+p). Thus true gatable t+1 for every t≥2, no surrogate polarity folding.

Compose two on shared matching selector pair ⇒ genuine two-hole stock n=t+1 for t≥5. More general selector tree gives arbitrary many-hole lower framework below.

## 5. Tree-indexed actual lower module family (arbitrary max-degree4 uncovered trees)

Let T finite tree with h≥2 vertices and L leaves, degree≤4. As prior general uncovered-bank Hasse theorem, selector paid pairs correspond T edges, actual poles at endpoints, at each vertex compare every pair of incident poles near it (clause forbids two OUTWARD choices), local K_deg planar; join blocks by matching bridges along T. Legal assignment orientations toward one unique sink v∈V(T). At each leaf ℓ, its selected selector pole is uniquely true iff sink=ℓ (leaf component of cut). Attach independent gatable chain block from §4 to that physical selector pole, sharing only one gate vertex (module can embed via local sector at leaf). Block sizes t_ℓ≥2 arbitrary. Old labels only block terms; distinct leaf gates cannot both activate, so pairwise-disjoint across modules. All labels feasible at own leaf sink. All other markers inactive; off-block states forced all zero. For each selector sink, uncovered choices exactly one row (if leaf active its local unique hole; if not leaf every block off). Thus U after quotient is exactly original tree T (block coords fixed inactive in U); arbitrary h with maxdegree4. Counts
    t=|T|−1+Σ_leaves t_ℓ,
    n=Σ_leaves(t_ℓ+1),
    n−t=L−|T|+1=1−#internal tree vertices,
    legal rows=h+Σ_leaves(2t_ℓ−1).
Actual module glue by shared pole of degree1 in selector graph, plane. This supplies an all-size physical many-hole lower family, not sharp universal t+2; its deficit grows with interior branching. If a surplus2 gatable block were found, substitution improves count; two-opposite composition of two such gives counterexample as §2. No assertion it exists.

Independent actual native replay builds every local selector K_deg rotation, every block face list and chain parallel paths, joins at leaf pole, independently Euler all faces and exact matching/comparator/old edges. Enumerates every sink, every active block suffix/p bit, confirms all other blocks forced zero, each old term feasible, exactly h holes, and primitive physical assignments through paid≤14. Includes 14 two-vertex tree stocks, 3 multi-leaf stars, 29 seeded random trees h4..32, 46 actual stocks, 11,466 darts, max paid79, max holes32. Negative gate proofs above complete; this positive family genuine, no universal gatable conjecture disproved.
