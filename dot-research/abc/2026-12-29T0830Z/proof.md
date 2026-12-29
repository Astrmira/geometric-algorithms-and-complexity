# Exact eventual cofacial-pair loss at cap eight

For the local problem of Chapter 13, W₈(k) is the largest number of vertex pairs contained in some common facet of a convex three-polytope with k vertices, all polygonal facets of size at most eight.

**Theorem.** For every k≥206,
\[
 W_8(k)=\frac{30k-96-D_{k\bmod10}}4,\qquad
 (D_0,\ldots,D_9)=(8,6,12,18,0,14,12,14,8,18).
\]
This extends the exact eventual cap-seven construction using the same cylinder and face-mask mechanism, with two important additions: mixed widths three/four handle the small-degree defects, and deletion of a **ring edge** between two temporary degree-nine vertices handles the odd zero-anomaly residue. The statement is again local, and no claim is made about the smallest cutoff, small-k exceptions, or global four-dimensional inscribed realizations.

## Arithmetic lower bound on loss

In a simple 3-connected plane polar graph let k be its face count, E the sum of all face sizes minus three, and n_d the number of degree-d vertices, d∈{3,…,8}. The same double counts as the cap-six/seven proofs give
\[
 4W=30k-96-D,\quad D=6E+8(n_4+n_7)+12(n_5+n_6),
\]
and
\[
 E\equiv k\pmod2,\qquad
 k+16+3E-4n_4-3n_5-2n_6-n_7\equiv0\pmod5 .
\]
Indeed 2W=Σd(d−2)n_d, Σ(d−2)n_d=2(k−2), Σ(6−d)n_d=12+2E, with the linear majorant tight at degrees three and eight. Eliminating n₈ using n=(k+4+E)/2 gives the displayed congruence. Minimizing D over nonnegative integer E,n₄,n₅,n₆,n₇ with these congruences yields the stated table. Its unique minimizing profiles are, in order, one degree-seven vertex; E=1 and no degree anomalies; one degree-five; E=1 and one degree-six; no defect; E=1 and one degree-four; one degree-six; E=1 and one degree-seven; one degree-four; E=1 and one degree-five. To see all minima exhaustively one need only enumerate D≤18: E≤3, n₄+n₇≤2 and n₅+n₆≤1. The replay performs this finite arithmetic check.

## Core annuli, stacking and interface state

Use two blocks of r and s cyclic rings of respective widths m,n, either (m,n)=(4,5) or (3,4), and cap both ends by a pole. The core ordinary band between two rings of common width h is triangulated by
\[
  2i:(a_i,a_{i+1},b_i),\qquad
  2i+1:(a_{i+1},b_i,b_{i+1})\quad\text{(indices modulo h).}
\]
Cap face i contains the pole and vertices i,i+1 of that ring.

For irregular transition bands from width m to n, use a word of m+n steps, each A advancing one place around the left ring or B around the right ring. Start at the cross-edge a₀b₀. An A step creates (a_i,a_{i+1},b_j) and a B step creates (a_i,b_j,b_{j+1}) and increments the corresponding index. A word is stored as an integer in seeds.json: bit j one means A, zero means B. The three transition words used are 85 for (4,5), and 21 or 37 for (3,4); these respectively encode A B A B A B A B B, A B A B A B B, and A B A B B A B. Each uses the required counts with no intermediate repeated cross-edge state. They therefore give simple triangulated annuli by the unrolled monotone strip construction. Gluing ordinary and mixed annuli along the distinct full boundary cycles, together with the two cap disks, gives a simple spherical triangulation. Ring widths at least three suffice: the cycle at width three has three distinct edges and vertices, and all faces along a band contain vertices from two distinct rings. The count and planar embedding do not depend on the integer tube lengths.

As in the cap-seven theorem, a separate bit mask specifies faces to stack (insert a distinct degree-three vertex and replace the face by its three incident triangles). Ordinary internal ring vertices in the core have degree six. To finish with degree eight, an ordinary internal ring has required incidence two per vertex from the selected faces in its two adjacent bands.

For an ordinary mask σ let A(σ),B(σ) count its selected incidences on the left/right ring. With c the remaining required incidence vector, a legal forward transition is A(σ)=c, B(σ)≤2 coordinatewise, with outgoing state 2−B(σ). States are encoded as Σc_i4^i, digits now in {0,1,2}. This local identity is the only invariant needed to pump a tube. Every recorded pump starts at zero-based ring index one of its respective block, a true ordinary interior ring whose next old annulus is also ordinary. Its incoming state agrees with its seed's actual previous band, its old continuation agrees with this state, and the pump's listed masks perform legal transitions returning to that very state. These are finite integer equalities checked cell by cell in replay.mjs.

The 3/4 templates use three-band closed cycles in both widths, adding respectively 9 and 12 core vertices and 6 and 8 inserted vertices; the resulting primal vertex increments are 30 and 40. The 4/5 templates use three-band cycles of width four and six-band cycles of width five, adding respectively 12 and 30 core vertices and 8 and 20 inserted vertices; the primal increments are 40 and 100.

All new interior core degrees are eight and every inserted degree is three. Since the state after a pump equals its original incoming state, we may repeat either cycle any nonnegative number of times independently before continuing with the old next band. All old local constraints remain exact. This is a proof for unbounded tube lengths, not an empirical extrapolation from the finite pumped replays.

## Base templates and edge deletions

The fourteen full seed records specify widths, initial ring counts, both cap masks, every ordinary-band mask, transition word and selected transition-face mask, the two closed pump records, and exceptional desired core degrees at the left pole and first-ring vertices a₀,a₁. The right pole and all other core vertices have desired final pre-deletion degree eight. In all cases the inserted vertices have degree three. The exact combinatorial replay verifies every pre-deletion degree in the stated seed.

If delete="pole", remove the edge from the left pole to a₀ after all stacking. The two adjacent triangles merge to one quadrilateral and degrees of the endpoints decrease by one. In the width-four pole cases its opposite neighbors are nonadjacent by the argument of the cap-seven proof: either one is an inserted degree-three vertex, or both are the nonadjacent cyclic neighbors a₃,a₁. In the width-three pole deletion records (bases 77 and 79), at least one incident cap triangle has been stacked (cap masks 4 and 7, respectively), so the inserted opposite neighbor ensures nonadjacency.

If delete="ring", remove the left first-ring edge a₀a₁ after stacking. Here both endpoints deliberately have temporary degree nine, dropping to eight upon deletion. Its opposite neighbors lie in the pole-cap triangle and the outgoing ordinary-band triangle: either one is an inserted vertex adjacent only to its own original face corners, or they are the left pole and a vertex in the next ring, which are not adjacent. Thus these opposite neighbors are nonadjacent too.

Deleting either kind of edge preserves 3-connectivity exactly as in cap six/seven: after deleting any two vertices with the edge endpoints surviving, either one opposite neighbor is a surviving two-edge detour, or both opposite neighbors are deleted and the remaining arc of one neighbor's link connects the endpoints, since the other neighbor is not adjacent to it. This supplies a rerouting for any old connecting path. In particular every final graph is simple, spherical, 3-connected, with all degrees 3,…,8, hence realizable by Steinitz/polarity.

The following base sizes and arithmetic loss values arise from the masks; all are checked by direct integer graph enumeration:
\[
\begin{array}{c|r|r|r}
\text{residue modulus}&\text{residue}&k_0&D\\\hline
20&0&100&8\\
20&1&101&6\\
20&3&143&18\\
20&4&144&0\\
20&6&126&12\\
20&10&130&8\\
20&11&131&6\\
20&13&113&18\\
20&14&114&0\\
20&16&116&12\\ \hline
10&2&92&12\\
10&7&77&14\\
10&8&78&8\\
10&9&79&18
\end{array}
\]
The E=1 zero-anomaly residues 1 and 11 are exactly the two ring-deletion templates just described.

Residues 5 and 15 modulo twenty are obtained from the zero-defect seeds of residues 4 and 14 after pumping, then adding one primal vertex. As in the cap-seven construction, the primal cubic polytope contains a triangle/octagon shared edge, since all degree-three vertices in its dual triangulation are mutually nonadjacent (otherwise the triangulation is the tetrahedron). Subdivide this primal edge; the triangle becomes a quadrilateral and the octagon becomes a nine-gon. Connect the subdividing vertex to the second following vertex of the nine-gon, splitting it into a triangle and an octagon. This yields exactly one degree-four primal vertex, one quadrilateral facet and other faces triangles or octagons; thus E=1 and n₄=1 in the polar. The subdivision-and-join operation preserves planarity and 3-connectivity as proved in cap six/seven. Their base sizes are 145 and 115 respectively with unchanged pumping increments.

## Covering every size from 206

The 3/4 seeds are pumped by increments 30a+40b; their represented residue classes modulo ten contain every size k=k₀+10t with t≥6 because every t≥6 is 3a+4b for nonnegative integers a,b (choose b∈{0,1,2} congruent to t modulo three). Their largest potentially unrepresented size above a base is k₀+50≤142.

The 4/5 seeds (and the two derived ones) are pumped by increments 40a+100b; their residue classes modulo twenty contain every size k=k₀+20t with t≥4 because every t≥4 is 2a+5b. Their largest potentially unrepresented size above a base is k₀+60≤205. The rows together cover every residue modulo twenty: rows modulo ten cover both lifts of their residues, and the remaining residues modulo twenty are represented directly or derived. Thus every k≥206 has a valid construction attaining the universal arithmetic minimum. This gives the exact formula asserted.

The replay independently constructs the explicit core triangulations, stacks the selected faces, counts every vertex degree, checks the closed pump transitions, deletes only certified edges with nonadjacent opposite neighbors, and implements the primal derivation. It tests direct cofacial counts, plane spherical maps and graph connectivity. The closed-state invariant supplies the proof for arbitrary pump repetitions. As in the cap-seven note, no literature-wide priority claim is made.