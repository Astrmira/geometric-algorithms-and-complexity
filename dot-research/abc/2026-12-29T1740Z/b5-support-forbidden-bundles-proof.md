# Global forbidden bundles in the actual suppressed degree-two support graph

## Result

In the actual planar signed B5 old-clique network with no direct old-old wires, let S be the simple graph obtained by suppressing all degree-two old vertices to edges on their actual contacted negative poles. The following hold for arbitrary signed comparisons and hidden depth:

- S is triangle-free (already b5-general-faces).
- S contains no K_{2,3} subgraph, equivalently two S vertices have at most two common S neighbors.
- S contains no five-cycle.
- S contains no theta graph with three internally disjoint paths of lengths 2,2,3 on common endpoints.
- Its distinct four-cycles are pairwise vertex-disjoint.

In the safely normalized network (no actual adjacent double words, as defined in b5-general-faces), any two different S vertices at S-graph distance at most three belong to different paid matching coordinates.

These are constraints on the actual S graph before forgetting physical signs; they do not require that its cycles or paths be facial. In the eight-pair frontier they supplement the matching bound, star degree cap, and the small-face profile restrictions. They do not settle the general low-matching eight-pair case.

## 1. Basic exact conflict facts used throughout

The feasible negative literal pair of an S edge is the contact word of that old. Two different incident S edges p--q and q--r have disjoint words, so p,r must be incompatible (the shared literal q is compatible with both; otherwise majority pair consistency makes a simultaneous witness). More generally the S-neighbors of any fixed vertex are pairwise incompatible. We use the exact actual hidden-only conflict route between any two incompatible literals, with its first/last physical edges their matching edges, from b5-general-faces. These routes never cross the interiors of S edges, since those are actual old two-contact paths and a hidden-only route uses no old vertices.

Three further established properties are essential:

1. If a third contacted literal is compatible with both endpoints of a conflict, or incompatible with both, the selected actual conflict route cannot visit its paid coordinate (the exclusive-neighbor necessary condition of b5-hall-six).
2. If two conflict paths intersect a signed coordinate, one of the two cross endpoint pairings consists of incompatibilities by signed concatenation/reverse-complementation. In particular if each possible cross pairing contains an independently feasible requirement pair, the physical paths must be coordinate-disjoint.
3. For four distinct S-path vertices p--q--r--s, the forced conflict routes p--r and q--s are coordinate-disjoint: either cross pairing would include a feasible adjacent S pair. Thus their actual hidden paths avoid each other's endpoint coordinates, not just their endpoint poles. This is the core of the previous no-three-consecutive-S facial theorem; here we use it without any facial assumption.

A triangle of S would already require contrary incompatibility from each shared vertex, so S is triangle-free.

## 2. K_{2,3} is impossible

Suppose two actual poles a,c have at least three distinct common S-neighbors b_1,...,b_k, k>=3. The S words through any one b_i force a,c incompatible, and the S words at a (or c) force all the b_i pairwise incompatible. Every pair a,b_i and c,b_i is feasible by its S edge.

Choose P_ac, a simple hidden-only conflict route between a,c. It avoids every b_i coordinate (each b_i is compatible with both its endpoints). Consequently P_ac and the k actual two-edge support paths a--b_i--c form a plane parallel-path bundle between a and c. They are internally disjoint: S edges do not cross P_ac, the intermediate b_i are not visited, and the distinct old contacts forming S paths were physically embedded. Its complementary faces are precisely the sectors between consecutive paths in their cyclic order, with no other boundary path inside a sector.

For any i!=j the forced conflict route R_ij between b_i,b_j avoids a,c (both compatible with its endpoints) and all other b's (all incompatible with both endpoints). It is also coordinate-disjoint from P_ac: an intersection would make some a or c incompatible with a b-neighbor, whereas all four cross endpoint pairs are feasible. Hence R_ij cannot cross or pass through the bundle except at its two assigned b endpoints. Its interior lies in one complementary face requiring the two S paths through b_i,b_j to be consecutive in the cyclic bundle order.

Consider the two S paths immediately on either side of P_ac in that cyclic order. They are not consecutive to each other: P_ac separates them in one direction, and at least one other S path separates them in the other direction because k>=3. Their b-neighbors cannot have a hidden conflict path within any single complementary face. This contradicts their required incompatibility. Thus K2,3 is forbidden as an S subgraph.

## 3. Five-cycles are impossible

Suppose p_0,p_1,...,p_4 form a simple S five-cycle (indices modulo five). It is a physical Jordan curve in the plane, with the old vertices on its subdivided S arcs if desired. For each i, choose the forced incompatible path R_i from p_i to p_{i+2}. It is coordinate-disjoint from R_{i−1} and R_{i+1} by the adjacent four-vertex S-path intersection lemma. The endpoint sets of those two neighboring conflict paths contain every other vertex of the five-cycle. Therefore R_i visits none of the three other boundary poles, and since it cannot cross any support edge it lies entirely on one side of the Jordan cycle except for its endpoints.

For each i, R_i and R_{i+1} have four distinct alternating boundary endpoints p_i,p_{i+1},p_{i+2},p_{i+3}, and are disjoint. They cannot both lie on the same disk side of the cycle. Thus the five paths R_i would have to alternate between inside and outside cyclically, impossible for an odd cycle. This excludes C5 without assuming the five-cycle is facial.

(The same side-alternation reasoning works for the forced length-two conflicts on a six-cycle: its one remaining non-neighboring path endpoint is incompatible with both endpoints of R_i and so avoided as well. It yields opposite sides for alternating routes, not an exclusion of C6.)

## 4. Local side rule around any S four-cycle

Let a,b,c,d form a simple S four-cycle in that cyclic order. Its forced hidden-only conflict routes P_ac and P_bd are coordinate-disjoint by the four-vertex path lemma. Each avoids the other two boundary vertices and cannot cross the S arcs, so each lies wholly on a disk side of this Jordan four-cycle. Their alternating endpoints imply they lie on opposite sides. In particular both actual matching edges of a,c are on the side of P_ac, and those of b,d on the other side.

If e is any extra S neighbor of a with e outside this four-cycle's vertex set, then e lies on the side of P_bd (opposite to the side of M_a). Indeed e and b,d are pairwise incompatible because they are S-neighbors of a. Choose a conflict route R_be. It cannot meet P_ac: one possible cross pairing contains the feasible pair a--b, and the other contains the feasible pair a--e (also c--b). Hence it is disjoint from the coordinates a,c. It avoids d because d is incompatible with both b and e. It thus visits no other square vertex; starting from b via its matching edge it lies on P_bd's side and reaches e there. Similarly, any extra neighbor of c lies on the side of P_bd: use its conflict to b, which cannot meet P_ac because a--b and c--extra are feasible, and cannot visit d (a common S-neighbor of c together with b). Interchanging the roles of the two opposite vertex pairs shows any extra S neighbor of b or d lies on the P_ac side.

The extra S edges themselves lie in those corresponding sides, since their interiors cannot cross the original S cycle.

## 5. Theta of lengths 2,2,3 and four-cycle overlap

Suppose the four-cycle a--b--c--d--a has a third internally disjoint S path a--e--f--c. Applying the previous rule at a and c puts both e and f, and hence that entire third support path except endpoints, on the P_bd side of the cycle. In that disk, the third path from a to c separates the alternating endpoints b,d.

But P_bd cannot cross any S edge of the third path. It also cannot visit e or f: each is incompatible with both b and d because it is an extra S-neighbor of their common neighbor a or c. It avoids a,c as before. Thus it cannot connect its b,d endpoints across the third path in that side, contrary to Jordan separation. This excludes theta(2,2,3).

Next suppose two squares share an edge a--b. If they share only that edge's two vertices, the second supplies a path a--e--f--b with its two new intermediate vertices. The side rule puts e on P_bd's side of the first square and f on P_ac's opposite side. Their S edge e--f cannot cross the first square. If the squares have a third shared vertex, triangle-freeness and the infeasibility of either square diagonal as an S edge force the two cycles to share a two-edge path, hence their common opposite endpoints have three common neighbors, an already excluded K2,3. Distinct squares on exactly the same four vertices would require a diagonal and triangle. Thus no two distinct squares share an edge. Likewise if two squares share two nonadjacent vertices, they share opposite endpoints (a diagonal cannot be a support edge), giving the K2,3 obstruction unless they are identical. Finally suppose two distinct squares have exactly one common vertex p. Their other edges/vertices form connected paths disjoint from the other square, and each lies entirely on one side of the other's Jordan boundary. The side rule says the entire second square (apart from p) is on the side of the first opposite M_p, and the first is similarly on the side of the second opposite that same M_p.

This is impossible for two Jordan curves sharing exactly one vertex: their two pairs of incident darts at p cannot alternate in the vertex rotation (a curve minus p is connected and disjoint from the other and hence lies wholly on one side). The interval between the two darts of the first curve that does not contain the second curve's darts is disjoint from the interval between the second curve's darts not containing the first's. The preceding side rule would require the matching edge dart M_p to lie in both of these disjoint rotation intervals. Contradiction. Thus the squares are pairwise vertex-disjoint.

## 6. Short S graph distances exclude matched poles after normalization

If two actual poles are adjacent by S, their simultaneous negative requirement is feasible, so they cannot be opposite matched poles. If they have S graph distance two, say p--q--r, opposite matched poles p,r would give two old words sharing q and imposing opposite signs of its other paid coordinate; this is exactly the safe adjacent-double reduction, absent after normalization. If they have S graph distance three, choose a simple path p--q--r--s. The forced routes p--r and q--s are coordinate-disjoint by the four-vertex S-path lemma, which excludes p and s belonging to the same paid coordinate. Therefore any two distinct literal vertices with S graph distance at most three use distinct paid coordinates in a normalized clique. In particular every simple S cycle of length at most seven uses distinct paid variables (the shorter cyclic distance between any two is at most three).

The normalization qualification is needed only for distance two; the other forbidden support subgraphs above hold without it.

## 7. Replay and scope

The companion replay verifies the exact finite cyclic-bundle and Jordan-side bookkeeping: 46,230 cyclic parallel-path orders for k=3,...,8, always the two paths next to the extra a--c conflict path are nonconsecutive; all 32 possible five-cycle side assignments, none alternating; the two four-cycle side patterns and their theta and shared-edge contradictions; and 1,215 short-distance position tests. These are finite controls of the combinatorial portions. The signed path disjointness, actual physical bundle faces and Jordan separation in Sections 1–6 establish the unbounded mathematical result.

The theorem does not assert that these excluded subgraphs characterize the physically realizable S graphs, and does not imply an S matching large enough for the unrestricted 2t ceiling by itself. In particular a general C6 can still be consistent with alternating sides, and longer cycles or trees require further analysis.
