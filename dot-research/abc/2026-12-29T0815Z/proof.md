# Exact eventual loss table for the local cap-seven cofacial-pair problem

This extends the monograph's coefficient result in Chapter 13 and the companion exact cap-six theorem. For a convex three-polytope with k vertices and polygonal facet sizes at most seven, let W₇(k) be the maximum number of unordered pairs of vertices lying on a common facet. This is the local optimization, not the global four-dimensional realization or inscribed independence question.

**Theorem.** For every integer k≥180,
\[
                  W_7(k)=\frac{27k-84-D_{k\bmod8}}{4},
 \qquad
      (D_0,\ldots,D_7)=(8,11,6,13,0,11,6,5).
\]
The proof gives a finite explicit base construction for every residue modulo sixteen, and two independently repeatable interface cycles of increments 32 and 80 in the primal vertex count. It also gives additional smaller attained sizes, but does not claim the exact small-k exceptions or the optimal cutoff. The full seeds are in seeds.json and the arithmetic and combinatorial replay is standalone. No literature-wide priority claim is made.

## Universal loss identity and residue lower bound

In a simple 3-connected plane polar graph with k faces, let n_d be the number of degree-d vertices, n the total vertex count, and E the sum over faces of their size minus three. All d lie in {3,4,5,6,7}. The cofacial and curvature identities of Chapter 13 give
\[
 n=(k+4+E)/2,\quad 3n_3+2n_4+n_5-n_7=12+2E,\quad
 2W=\sum_d d(d-2)n_d.
\]
Subtracting the linear majorant with equality at degrees three and seven yields
\[
             4W=27k-84-D,\qquad
             D=5E+6(n_4+n_6)+8n_5 .
\]
In addition, E≡k mod2 and elimination of n₇ from the first two equations yields
\[
             k+28+5E-6n_4-4n_5-2n_6=8n_3 .
\]
The least nonnegative integer D consistent with these congruences is the table in the theorem. To verify exhaustively it suffices to consider D≤13, because each listed profile below achieves a value at most 13 in the congruences. Thus E≤2, n₄+n₆≤2, n₅≤1. Checking parity and the congruence in this fixed finite box gives the following unique minimizing profiles; omitted counts are zero:
\[
\begin{array}{c|r|rrrr}
k\bmod8&D&E&n_4&n_5&n_6\\ \hline
0&8&0&0&1&0\\
1&11&1&0&0&1\\
2&6&0&1&0&0\\
3&13&1&0&1&0\\
4&0&0&0&0&0\\
5&11&1&1&0&0\\
6&6&0&0&0&1\\
7&5&1&0&0&0
\end{array}
\]
Every actual polytope therefore has W at most the stated expression, at every k. The rest of the proof realizes the minima for every k≥180.

## The mixed cylindrical core

Work in the polar with a spherical triangulation. Take r cyclic rings of width four, then s cyclic rings of width five, all vertices initially distinct, and cap the first and last rings by two different pole vertices L,R. The two caps have their natural m triangular faces, indexed by i=0,…,m−1, with face i comprising the pole and the edge from ring vertex i to i+1 modulo m.

For any two consecutive rings of the same width m, denote them by a_i,b_i. The annulus has faces
\[
  2i:\ (a_i,a_{i+1},b_i),\qquad
  2i+1:\ (a_{i+1},b_i,b_{i+1})
  \quad (i\bmod m).
\]
Use a fixed transition annulus from width four to width five, with nine faces:
\[
\begin{array}{c|l}
0&a_0,a_1,b_0\\
1&a_1,b_0,b_1\\
2&a_1,a_2,b_1\\
3&a_2,b_1,b_2\\
4&a_2,a_3,b_2\\
5&a_3,b_2,b_3\\
6&a_3,a_0,b_3\\
7&a_0,b_3,b_4\\
8&a_0,b_4,b_0
\end{array}
\]
One way to see the planarity of this annulus is to unroll it into a strip with four lower and five upper vertices per period. Start at the cross-edge (a₀,b₀) and advance along the boundary rings in the order A B A B A B A B B, adding the triangular cell between consecutive cross-edges. The intermediate cross-edges are distinct, and each boundary edge is used exactly once. Gluing the annuli along whole cyclic boundaries and then adding the two cap disks gives a sphere triangulation. There are no loops or parallel edges because both ring widths are at least four, all rings have distinct vertices, within-ring edges form only their cycle, and every strip cross-edge is unique. It is therefore a simple spherical triangulation and its graph is 3-connected.

The two pole degrees in the core are four and five. A ring vertex not incident to a cap or the mixed transition has degree six, with two neighbors in its own ring and two in each adjacent ring. The first and last ring vertices have degree five. The cross-edge degree vectors on the four-side and five-side of the mixed transition are respectively (3,2,2,2) and (2,2,2,2,1); the other contributions of these ring vertices are four (two own-ring and two ordinary-annulus neighbors).

## Face masks, stacking, and one optional deletion

For a cap or annulus, a nonnegative integer mask specifies the triangular faces to stack: face j is selected iff bit j equals one (bit zero is the first indexed face). Stack each selected face by inserting a new vertex inside it and joining its three corners, subdividing it into three triangular faces. The simultaneous insertions use disjoint open original faces, leave all old edges intact, preserve the simple spherical triangulation, and introduce a degree-three vertex for each selected face. Every old vertex degree increases by its number of incident selected original faces.

The seeds in seeds.json prescribe left and right cap masks, the r−1 and s−1 ordinary-band masks, the transition mask, and a flag for one optional edge deletion. Before deletion the desired degrees of all core vertices are seven, except the two labeled left vertices pole L and first-ring a₀, whose desired degrees (possibly including temporary eight) are specified in each row. Right pole R always has degree seven. All inserted vertices have degree three.

If the flag is set, delete the old edge L–a₀. This merges its two triangular faces into a quadrilateral, and decreases the degrees of exactly those two endpoints by one. Its two opposite neighbors are nonadjacent: if either incident original cap triangle was stacked, its opposite neighbor is the inserted vertex, adjacent only to that triangle's three original corners, not the other opposite neighbor; if neither triangle was stacked, the two opposite neighbors are the first ring vertices a₃,a₁, nonadjacent in their four-cycle (no operation added a chord). The deletion preserves 3-connectivity: after any two vertex removals for which the deleted edge's endpoints survive, if either opposite neighbor survives it gives a two-edge alternative path; if both are removed, the link cycle of either opposite neighbor in the triangulation does not contain the other (they are nonadjacent), and its alternative arc joins the deleted edge's endpoints. Thus every original path using the removed edge can be rerouted. All remaining faces are triangles except the resulting quadrilateral, so E=1 for deletion and zero otherwise. The degrees after deletion lie between three and seven. By Steinitz and duality the resulting simple 3-connected plane graph represents the polar of an actual convex three-polytope satisfying the seven-side cap.

## Finite base certificates and their exact local pump invariant

The table lists the base primal vertex count for the fourteen supplied templates. The inserted masks, specified pole degrees, and two pump cycles are recorded fully in seeds.json; they use precisely the ring, cap and transition indexing above.

\[
\begin{array}{c|rrrrrrrrrrrrrr}
k\bmod16&0&1&2&3&4&6&7&8&9&10&11&12&14&15\\ \hline
k_0&128&81&130&131&116&102&119&104&89&90&91&108&94&95
\end{array}
\]

Here is why the pump records are all-k certificates, not merely numerical tests on several long tubes. For an ordinary band mask σ define its two incidence vectors A(σ),B(σ) by counting at each ring vertex its occurrences in the selected faces on the left and right respectively. For an internal ordinary ring of width m, before stacking its core degree is six, so it reaches degree seven iff
\[
               B(\sigma_{\rm previous})+A(\sigma_{\rm next})
                       =(1,\ldots,1).
\]
Use a binary vector c to denote its remaining required incidence from the next band, meaning c=1−B(previous). The integer encoding of c in seeds.json is Σ c_i4^i (base-four digits zero or one). A pure ordinary-band transition with mask σ is legal at c exactly when A(σ)=c and every coordinate of B(σ)≤1. Its outgoing state is 1−B(σ).

In every seed, pump4.i=1 and pump5.i=1 specify the *second* ring of the corresponding width block, zero-based index one. Both blocks contain at least three rings, so the ring at the pump is an ordinary internal ring (with the next old band still an ordinary annulus). The prescribed state is exactly its actual remaining-incidence vector before the original next band. The pump4 mask cycle consists of three legal transitions that return to this same state; pump5 consists of six legal transitions returning to its stated state. The proof of this invariant is a finite coordinate-by-coordinate equality using the recorded masks and the two face types; the replay independently evaluates each of these equalities. Thus at that point we can insert any number of copies of the cycle before continuing with the original next band, using fresh ordinary rings.

Every inserted ring satisfies the exact incidence equation. The first endpoint accepts its original starting state, and the exit state matches that required by the original continuation. Consequently the old incidence constraints at every remaining ring, transition, and cap are unchanged. The construction remains a simple spherical triangulation for arbitrarily many insertions by the same annulus gluing argument. The optional deletion remains in the left cap and its opposite-neighbor argument is unchanged. In particular no finite cutoff is imposed on pumping by the independent replay.

The width-four cycle inserts three new ordinary rings of four core vertices and contains precisely four selected triangles in total. The width-five cycle inserts six ordinary rings of five core vertices and contains precisely ten selected triangles. Alternatively those counts follow by summing the local incidence equations over a closed state cycle, because each new ring needs m total selected incidences and each selected triangle supplies three. Hence the cycles add respectively 16 and 40 vertices to the stacked polar triangulation, or 32 and 80 triangular faces (the optional deletion changes neither increment). This is the claimed increment in primal vertex count k.

Each base template's final degree histogram satisfies its row of the minimizing table, as verified directly by incidence counting; the only new vertices from stacking are degree three. The insertion identity guarantees that all newly introduced core vertices have degree seven and stacked vertices degree three, so E,n₄,n₅,n₆ remain unchanged under arbitrary pumps.

## Residues five and thirteen, and coverage of every large k

For residues five and thirteen use the seed in residue four or twelve and add one primal vertex after pumping. It is the simple 3polytope dual to a stacked triangulation with degrees exactly three or seven. There is a triangle/heptagon shared edge (degree-three vertices of a sphere triangulation with more than four vertices cannot be adjacent: two adjacent degree-three vertices and their two common neighbors would already comprise all four triangles of a tetrahedron). Subdivide such a primal edge by a new vertex v. The triangle becomes a quadrilateral and the heptagon becomes an octagon; connect v to the second following vertex of the octagon, splitting it into a triangle and a heptagon. This is the same standard subdivision-and-join operation as in the cap-six proof. Its graph is 3-connected: after removing up to two old vertices connectivity of the old graph persists through the subdivided edge when its endpoints survive; if the new vertex survives, at least one of its three distinct neighbors survives. If the new vertex itself is removed, at most one old vertex is removed, and the remaining original graph minus this edge is connected by its former 3-connectivity. The resulting face profile, with only one quadrilateral and otherwise triangles/heptagons, and its one degree-four vertex give the polar counts E=1,n₄=1 and no other defect, as required. This realizes base k₀=117 for residue five and k₀=109 for residue thirteen, with the same increments 32 and 80.

For any supplied base k₀ we can now realize every size k=k₀+16t with t=2a+5b, a,b nonnegative integers. Every integer t≥4 has this form: use b=0 if t is even, b=1 if t is odd and at least five. Thus the only potentially unrepresented sizes above a base are k₀+16 and k₀+48. The largest of the sixteen base sizes is 131, so the largest potentially unrepresented number above any base is at most 179. Every k≥180 is above the base of its own residue modulo sixteen and has t≥4. The constructions attain the arithmetic minimum D at every such k, completing the proof.

The finite exact controls independently enumerate the congruence minima, check all masks and their endpoint states, construct the actual sphere maps at the fourteen bases and pumped variations, verify degree histograms, direct cofacial-pair counts, and graph connectivity, and also replay the two primal subdivision cases. The induction on the pump invariant, not any finite range of these controls, supplies the universal large-k conclusion.