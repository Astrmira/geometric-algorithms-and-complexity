# B5 structural theorem: square-opposite-free demand subgraphs are physical minors

## Scope and statements

Use exactly the free-placement model in the current main chapter paper/geometric-transversals/chapters/19-free-pairs.tex, blob 3956f77ee8907e736cb457b45f790fa4ead380109cf39394b0a8821f0586985a. An old label has one physical pole of value y_i; a paid coordinate has two actual poles z,-z joined by its matching edge. Wires impose sums <=0 on the common symmetric interval; the old projection is exactly the edge inequalities of a simple demand graph H. There is no prescribed rotation. A direct old-old wire may be allowed or prohibited, even individually.

**Physical minor theorem.** Let J be any spanning subgraph of H such that there is no simple four-cycle in H with two opposite edges both belonging to J. Every physical realization of H has J as a graph minor. In particular this applies to:

1. J=H when H has no (not necessarily induced) 4-cycle;
2. J consisting of all H edges that lie on no 4-cycle of H;
3. any chosen set of demand edges with no two opposite on a 4-cycle of H.

The result applies before any planarity assumption on the physical graph. The proof explicitly constructs disjoint connected branch sets; it uses no crossing-number theorem or embedding assumptions.

**Exact paid budget for square-free demands.** Suppose H contains no four-cycle. Let D be the subset of demanded unordered pairs on which a direct old-old wire is permitted. Then H is realizable with a planar actual-pole graph if and only if H is planar. In the realizable case the exact minimum number of paid pairs is

    t_opt(H,D) = tau(H \ D),

where tau denotes minimum vertex-cover cardinality. In particular pure no-old-old convention gives tau(H), and allowing every old-old wire gives zero. The same feasibility and budget statement holds on any fixed surface where free local tree attachment is permitted, by replacing "planar" by "embeddable on the surface". The model's original symmetric interval and no-prescribed-rotation conventions remain unchanged.

For a general H and an admissible J as above, any realization with t paid coordinates also satisfies

    tau(J \ D) <= t.

## 1. Literal reach and exact demand semantics

Use the ordinary paired literal representation from the original monograph. For an actual physical pole a denote the opposite-valued literal by bar a; for old labels define the negative formal literal bar i even though the old physical pole is only i. Each wire a-b contributes arcs a -> bar b and b -> bar a. Complementing and reversing an arc or a path produces another path. Old positive literals are sources (not internal sinks), and old negative literals are sinks. The matching edge of a paid pair is tautological in this directed representation.

Let A(u) denote the set of old positive source labels reaching literal u. We use the monograph's exact projection characterization: i and j are adjacent in H if and only if i reaches bar j. For the necessary implication, one can test two equal positive old values on a nonedge against all other old values equal negative, or just one positive value in the self-reach case. The sufficiency and completeness of this characterization is the interval-extension theorem already used in the proof of the main free-pairs result. It concerns the exact continuous projection, not merely sign assignments.

In particular no old reaches its own complement. For every paid pair, the two sets A(u) and A(bar u) are disjoint: if i reaches both, reverse-complement one prefix to concatenate a path from i to bar i. Every i in A(u) and j in A(bar u) yields an actual demanded edge i-j, by concatenating the first prefix with the reverse complement of the second. Therefore each coordinate gives an actual complete bipartite subgraph of H between its two predecessor sets. Along a directed reach path u -> v,

    A(u) subseteq A(v),    A(bar v) subseteq A(bar u).

The second inclusion is the first applied to its reverse complement.

A selected demand route i -> bar j may be taken simple in the literal graph. It has only paid literals internally, and it cannot visit both signs of one paid pair (i would then reach both, which was excluded). Contract every physical matching edge in the actual graph G. Each literal route becomes a simple physical path in this graph G/M, beginning at the physical old i and ending at the physical old j. Each literal arc arises from an actual wire between the two corresponding physical vertices after contraction, irrespective of the sign at its terminal; a retained matching tautology is not needed in a simple route. Thus contraction creates no fictitious adjacency. Parallel edges can be left or suppressed.

## 2. The bank of J edges at one paid coordinate is a star

For a paid coordinate represented by either literal u, define its unordered J-bank as

    E_J(u) = { ij in E(J) : i in A(u), j in A(bar u) }.

The unordered bank does not depend on the choice of sign representative (swapping signs swaps the bipartition). If two distinct selected edges ij and kl in this bank were disjoint, orient them so i,k belong to A(u) and j,l belong to A(bar u). The other cross edges i-l and k-j are in H. Their four distinct vertices give a four-cycle with ij and kl opposite, contrary to the hypothesis on J.

Hence all edges of the bank meet pairwise. The bank is bipartite (the two predecessor sets are disjoint), so if it contains two or more edges, they have a unique common endpoint. Indeed two intersecting distinct edges have a unique shared endpoint q, and a third edge meeting both but avoiding q would join their opposite endpoints in the same bipartition, impossible. Call that unique old endpoint the *center* of the paid coordinate. A bank of size one is called *neutral* and has a unique associated J edge; an empty bank will not be used.

This construction applies to the complete signed network, not just to those routes chosen below. In particular multiple stars may have the same leaf, but each physical paid coordinate with nontrivial bank has just one globally determined center. A neutral coordinate may be used only by the one J demand in its bank.

## 3. Center monotonicity down a single real route

Select one simple literal route i -> bar j for each unordered edge ij in J (orient it arbitrarily once). At any internal path literal u, we have i in A(u) and j in A(bar u), the latter by reverse-complementing the route suffix. Thus ij is a member of its J-bank, and all nonneutral centers along this route are either i or j.

Suppose at a route occurrence u the center is j. The bank has an additional distinct edge k-j; necessarily k belongs to A(u), k differs from i and j. At every later occurrence v, predecessor monotonicity gives k in A(v), while the still-present terminal suffix ensures j in A(bar v). Thus k-j and i-j both remain in the bank at v. By the unique-star property every later center is also j. It cannot become neutral or i-centered.

Symmetrically if the center at v is i, an extra bank edge i-l has l in A(bar v) and remains in A(bar u) at every earlier occurrence u, by reversed complement monotonicity. Since i in A(u), every earlier bank contains i-j and i-l and has center i.

Therefore the route has an initial (possibly empty) block of i-centered coordinates, a middle (possibly empty) block of neutral coordinates, then a final (possibly empty) block of j-centered coordinates. This proof also covers the stronger general J statement where the entire H-biclique at a coordinate may not itself be a star.

Assign each centered paid vertex to its unique center label, consistently across all chosen routes. Assign every neutral vertex on the selected route for ij to the source i in that one orientation; it cannot be used by the route of any other J edge. (There is only one route selected per unordered J edge; repeated coordinates within it were excluded.) The center block proof shows that each route, including its old endpoints, is split into a nonempty prefix assigned to i and a nonempty suffix assigned to j, with exactly one physical edge between them.

## 4. Explicit branch-set minor

Keep only physical vertices and wires of the chosen routes in G/M, and all old labels including isolated ones. For each old i take B_i to be old vertex i plus all used paid vertices assigned label i. These sets are pairwise disjoint by the global bank assignment. B_i is connected: every one of its used paid vertices lies on a selected route for an edge incident to i, and the route segment of assigned vertices connecting it to its physical old endpoint stays entirely in B_i. This is true even when many different edges have the same old leaf or when several paths share physical internal vertices, since bank centers are consistent.

Every edge ij of J has its selected route crossing exactly one wire between B_i and B_j. Contract every B_i to its old label, retaining one crossing wire for each J edge and deleting any extra wires. This yields J. Since G/M is a physical matching-edge contraction of G, the asserted minor is also a minor of the original actual-pole graph G. All branch sets lift back to connected disjoint sets of actual physical vertices: a used paid vertex corresponds to its two physical poles joined by its own retained physical matching edge.

This proves the minor theorem. In particular actual planarity of G implies planarity of J, and embeddability of G on a fixed surface implies embeddability of J on that surface. There is no claim that H itself must be a minor when H has a four-cycle.

## 5. Matching budget lower and exact construction

Every J edge outside D cannot use a direct wire; its reach route therefore has at least one paid coordinate, and the edge belongs to each such coordinate's J-bank. From each nonempty paid bank choose its common center if centered, and either endpoint of the single edge if neutral. These at most t chosen old labels hit every J edge outside D. Hence tau(J\D)<=t. This lower argument does not assume J planar and is unchanged by arbitrary hidden-to-hidden comparisons.

When H has no four-cycle, take J=H. The minor theorem gives the necessity of H planar and the lower bound tau(H\D). Conversely start with an arbitrary plane embedding of H. Fix a minimum vertex cover C of H\D. At each old i in C, place a new paid pair z_i,-z_i, with its matching edge. Transfer all the originally incident H edges to the positive pole z_i; attach the original old pole y_i to -z_i by the single wire y_i-z_i<=0. In the given embedding this replaces vertex i by the positive pole at the same location, adding the two-edge tree branch z_i--(-z_i)--y_i in any small free sector. All original edge curves and their cyclic orders at the replacement pole may be kept. At an old j outside C keep y_j as its physical endpoint.

Precisely, for each original H edge i-j use the wire between the designated endpoint w_i and w_j, where w_i=z_i for i in C and w_i=y_i otherwise. Any wire with both endpoints old is permitted, because any edge with neither endpoint covered lies outside H\D, hence in D. This uses exactly |C| paid pairs; its uncontracted physical graph is plane by the local leaf construction. The same works in a disk neighborhood on an arbitrary surface.

All physical solutions obey y_i<=w_i and each w_i+w_j<=0 on H edges, so projection obeys every required old inequality. Conversely every feasible old assignment extends by taking z_i=y_i throughout C, which respects the interval and makes each attachment wire tight, with every other wire just the original inequality. Thus the projection is exactly H, not a subset or relaxation. No comparisons or coordinates beyond the described |C| are required. This proves the formula.

## 6. Boundary and countercontrols

The no-opposite-pair hypothesis is indispensable, even for a physical tree. Take H=K_{3,3}; attach the three old labels of each side to one of the two opposite poles of a single paid coordinate. Its physical graph is a tree consisting of two three-leaf fans joined by the matching edge. For any admissible old values, exact lifting requires z between the maximum of one side and the negative maximum of the other, equivalent to all cross inequalities. Thus the nonplanar H has a planar realization with one pair, and its vertex-cover cardinality three is not the paid budget. This is original depth-one geometry, not a forbidden or unidentified model.

As a genuine square-free nonplanar obstruction, once subdivide every edge of K_{3,3}. The resulting fifteen-vertex eighteen-edge graph has girth eight (every cycle corresponds to an original cycle with every edge doubled), and contracting one edge of each subdivision recovers K_{3,3}. Hence regardless of budget or comparison structure it has no planar actual-pole realization. It is a concrete countercontrol to the idea that every demand graph can eventually be realized by enough hidden pairs. It has an abstract nonplanar realization with six paid pairs via the cover construction, whose literal routes explicitly recover its physical minor. The Petersen graph provides another square-free nonplanar obstruction, but is not needed for the certificate.

## Replays

The companion source b5-square-free-demand-minor-replay.js first enumerates all indicated signed wire inventories with two or fewer paid coordinates, rejects exact source self-reach, independently derives the full H by literal closure, and explicitly reconstructs the minor from shortest routes for every C4-free H. It checks each bank's star property, predecessor monotonicity, center block order, every actual physical edge along every selected route, branch-set connectivity and disjoint labeling, all required minor edges, and the cover lower when direct wires are absent. It also checks all square-free H on up to six old vertices using brute-force finite vertex covers, controls many random signed inventories with up to nine hidden coordinates, and the two boundary examples. These are exact finite combinatorial controls, not a substitute for the universal proof.

The companion general-J replay additionally exercises the stronger no-opposite-selected-edge formulation and arbitrary direct-wire permission subsets. Neither replay presumes the sampled actual graphs are plane; this is intentional because the physical-minor theorem holds for arbitrary physical graphs, and plane/surface feasibility follows by closure under minors and the explicitly embedded upper construction.
 
A stronger example for the J theorem wraps every edge e=u-v of the once-subdivided K_{3,3} by adding a new internally disjoint three-edge path u-a_e-b_e-v, leaving e itself. Every simple four-cycle containing a new vertex must contain that complete path and its original edge (both new vertices have degree two); the base has no four-cycle. Thus the enlarged H has 51 vertices, 72 edges, 18 distinct four-cycles, and no clean edge at all (every edge belongs to a four-cycle). Yet the 18 original base edges define an admissible spanning J: each four-cycle contains exactly one of those J edges, so no selected opposite pairs. This J includes the nonplanar subdivided K_{3,3}, and the physical minor theorem excludes every planar realization of H. The general-J replay independently enumerates these 18 four-cycles by common-neighbor counts and validates both conditions. Therefore merely deleting all square edges and testing the remaining graph is strictly weaker than the full selected-subgraph theorem.
