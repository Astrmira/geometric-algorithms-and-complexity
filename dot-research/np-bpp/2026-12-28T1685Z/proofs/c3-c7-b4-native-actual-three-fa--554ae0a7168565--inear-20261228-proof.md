# Canonical three-factor surface and mixed face cover for actual rainbow matching

## 1. Setting and novelty

Keep the supplied three exact dual row covers L,R,U of a proper cubic square inventory. The actual materials are edges of a connected cubic bipartite graph G on L,R, with physical U-color attached to each distinct edge identity. All three row classes have W=N/3 rows. A PM has W selected materials and is a true physical target iff its U parity vector is all ones. This follows because every odd U count is at least one, and the W counts sum to W.

Choose a verified proper three-edge-factorization of G, into PMs of factor colors 0,1,2. Factor colors are not the physical U labels. Unlike the previous fixed-reference two-permutation procedure, the present construction uses **all three alternating pair-cycle families together**, revealing a canonical surface. It supplies a different exact representation of raw parity, and a mixed cycle-node covering backend for the matching collision constraints. The strict actual connected carrier in §5 has linearly growing turn dimension for all three fixed reference choices, but homology projection dimension one and a mixed cover of three vertices, with an explicitly checkable coordinate seed cube. No universal genus, homology, or cover bound is asserted.

C3 proof; C7 peer requested; B4 confirmed the canonical orientable three-factor surface + signed NAE optimization differs from the prior supplied-surface graphical/cographical partition/Pfaffian tools. The earlier direct turn chart and exact small-rank 2SAT+syndrome backend are acknowledged as mothers for the present different decomposition.

## 2. Canonical oriented triangle gluing

Create one abstract triangle per original graph vertex v in L or R, with corner types 01,02,12. Label its side joining the two corner types containing i by i. Thus side i corresponds to the unique actual material edge of old factor color i at v.

For each graph edge e of factor i between L and R, identify the two corresponding sides, matching equal corner types. Orient every L triangle by the same cyclic order of its three corner types, and each R triangle by the reverse order. The side gluing is therefore orientation reversing on the induced boundary orientations, so it is compatible with a global orientation.

This is a finite Delta-complex; parallel graph edges or short alternating cycles cause no problem. The two incident triangles of each actual material side are distinct (G is bipartite), all three corner types within a triangle are distinct, and actual edge identities remain distinct even if endpoints of different edges are identified. We check the only possible manifold issue, the vertex links. Start at any corner of type ij and track its identifications. It can be glued across the two incident sides of factor colors i,j only; those adjacencies are exactly the alternating pair-color cycles of G. Each component of the i,j union is one even cycle (including a two-edge cycle of parallel edges). Consequently the corners identified into one surface vertex follow exactly one such cycle, and its link is a circle obtained by joining the successive triangle-corner arcs around this cycle. A link with two arcs is still a circle. There is no branching or boundary. Thus the quotient is a closed orientable surface. It is connected because the triangle adjacency graph is G. This argument does not assume a preexisting planar embedding of G.

Write q_ij for the number of components of the factor-i,j union and q=q_01+q_02+q_12. The surface has q vertices (one per pair-color cycle), 3W edges (actual materials), and 2W triangles (actual L/R rows). Its Euler characteristic and genus g satisfy

    chi = q-W,   2g=W-q+2.                                 (1)

The same analysis works componentwise on disconnected input; the statements below use connected G for simpler notation.

## 3. Exact raw parity and cohomology coordinates

Use F_2 coefficients. The material edge coordinates are surface 1-cochains. A homogeneous material difference vector preserves L/R odd parity precisely when its sum on each original L/R row is zero, i.e. it is a 1-cocycle. Write Z for this homogeneous subspace. Its dimension is 3W-(2W-1)=W+1, since the binary triangle-edge boundary matrix has one left dependency per connected component of the triangle adjacency graph. In the connected case its row rank is 2W-1.

A surface vertex variable z_C corresponds to a single alternating pair-color cycle C. Each physical material edge e has exactly two endpoints in the surface, the two pair-cycle vertices whose types contain e's old factor color. Its coboundary is

    (delta z)_e = z_{C(e)} + z_{D(e)}.                      (2)

In particular delta of the unit coordinate at a surface vertex is exactly the material indicator of the corresponding entire pair-color cycle of G. These are all the pure Kempe toggle directions from all three families. They preserve L/R parity. Denote their span B. The surface 1-skeleton is connected, so the only phase vector with delta z=0 is a constant vector. Therefore

    dim B=q-1,   dim(Z/B)=W-q+2=2g.                        (3)

This proves the exact cohomology identification by elementary binary rank as well as by surface Euler theory. In particular the only linear dependency between the q distinct indexed cycle-toggle columns is their total sum, in which every actual physical material is counted twice. There is no separate missing cycle relation hidden in this representation.

For a raw parity chart retaining the desired true targets, let x_*+K be its affine set, obtained for example from the full equation A x=1 (all L/R/U rows odd), optionally with verified additional actual affine constraints. Homogeneous K is a subspace of Z. Compute the image of K in Z/B by Gaussian elimination, and let h be its dimension. This is the actual **raw homology projection dimension**, at most 2g and potentially much smaller. Choose a raw representative x_eta for each of its 2^h affine cosets, then every word of that coset that lies in the raw chart is of the form

    x = x_eta + delta z,                                  (4)

subject to the remaining actual raw linear equations (including U parity, and any other explicitly retained constraints). Here z has one bit per actual surface vertex. Fix one anchor z=0 to remove the constant-phase ambiguity. This gauge choice loses no word. All matrices and representatives are acquired from the actual factorization and physical row inventory. Equation (4) is not restricted to a particular reference factor.

The relation to the earlier direct reference turn projection is exact. If reference factor t is chosen, the two retained pure cycle families are the types containing t. Let S_t be their material-toggle span. A homogeneous raw direction has turn-readout zero in that reference's two-permutation coordinates iff its arc-use bits are constant on each permutation cycle; then it is just a sum of these pure-cycle toggles. Thus

    d_T^(t) = dim K - dim(K intersect S_t).                (5)

It is the dimension of the raw projection to the turns, not the number of turns in a particular solution. Equivalently S_t is the span in (2) using only the two surface-vertex types containing t. Fixing the other type's phases within one homology coset is a possible but not obligatory way to obtain a smaller residual representation.

## 4. Signed NAE triangle solution and mixed cycle-node cover

In (4), consider the three material edges of one original L/R triangle with surface vertices u,v,w. The baseline x_eta has odd L/R parity. The only forbidden odd Boolean pattern for true count-one is all-three-selected. Setting all three transformed edge bits equal to 1 is the system

    z_u+z_v = 1+(x_eta)_{uv},
    z_v+z_w = 1+(x_eta)_{vw},
    z_w+z_u = 1+(x_eta)_{wu}.

Its right-hand-side sum is zero, because the baseline triangle has odd parity. Hence this system is consistent, and exactly two complementary triples of the three phase bits solve it. Choose a representative alpha=(alpha_u,alpha_v,alpha_w) for one forbidden triple. Avoiding those two forbidden triples is precisely

    NAE(z_u+alpha_u, z_v+alpha_v, z_w+alpha_w),              (6)

meaning the three displayed bits are not all equal. Alpha is computed from the three actual baseline material bits, not inferred from a drawing or assumed unsigned. This signed NAE condition is invariant under complementing all three phase bits, consistent with the gauge. It is also an exact condition on the actual materials: every odd triangle that avoids all-three-selected selects exactly one edge.

The full problem in this homology coset is therefore a collection of explicit signed NAE3 constraints on the actual surface triangles, together with the raw linear equations on z from (4). If every L/R NAE is satisfied, the physical material word is a PM and has total weight W. U parity in the retained linear equations then forces exact U count one, so the full actual target is obtained. We do not need to require the three U-material labels to form triangles of the surface; their equations are kept separately.

### An exact mixed cover backend

Let H_0 be any set of actual surface vertices meeting every triangle. Enumerate its phase assignments consistent with the gauge (or enumerate the actual projected affine assignments if they already satisfy some carried equations). Every NAE3 factor now has at least one fixed literal, leaving at most one forbidden pair on the other two bits. If more literals are fixed it may reduce to unary, tautology, or contradiction. Thus the remaining constraints form an exact 2CNF plus the binary linear constraints from (4). Solve this by Gaussian enumeration of the residual nullity, or prior B4/C3 small-rank 2SAT+syndrome source-generator backend. If the remaining linear syndrome rank is r, the latter costs N^{O(r)} poly(N). This follows by taking a satisfying 2SAT baseline, expressing additional solutions as implication-closed conflict-free flips, collapsing SCCs, and choosing at most r source SCCs in an inclusion-minimal solution (a dependent-source subset with zero XOR could otherwise be removed). This is the earlier actual syndrome method applied to the new surface coordinates.

The cover H_0 can mix all three actual cycle-vertex types. It need not be a whole family. A simple mechanical 3-approximation to minimum cardinality is available: greedily take a maximal set of vertex-disjoint actual triangles, and put all three corners of every chosen triangle in H_0. The set covers every triangle by maximality, and any hitting set must meet each of the disjoint triangles and has at least the number chosen. This approximation is only about cardinality, not an unproved rank-cost approximation.

With supplied/obtained cardinality b=|H_0|, the exact conditional search costs at most 2^{h+b} times the chosen residual backend. Small measured h+b and residual rank give polynomial or quasipolynomial regimes. It is a complete exact solver for the fully explored raw target-containing chart, with a physical verifier; a cap failure is not global NO. No general small cover, homology projection, or syndrome rank conclusion follows.

### Coordinate free-phase certificate

A different directly verifiable residual condition is useful when the linear rank itself is large. In a homology coset, solve the actual linear equations on anchored z by Gaussian elimination. If the homogeneous solution space is the span of a set of coordinate unit vectors, this is exactly an affine coordinate cube on those actual surface vertices: all other phases are fixed, and the listed phase bits are independent and free. This condition is mechanically testable by comparing the dimension of the homogeneous space to its number of nonzero coordinate supports, or by checking that the unit vectors of all supported coordinates belong to it. Substitute the fixed phases into (6). If a small mixed cover hits the remaining unfixed NAE factors, branch on its free phases; otherwise one can still solve any already binary residual constraints. This case needs no additional syndrome enumeration after the linear substitution. It is distinct from naively interpreting arbitrary affine phase variables as independent.

The strict carrier below uses precisely this stronger certificate: the three mixed covering vertices are fixed by the raw chart in each homology coset, and every triangle has at most one genuinely free phase, so the residual signed NAE clauses are unary or constant.

## 5. Strict actual growing three-region carrier

### 5.1 One cube block and a complete finite local control

Use G=K_{4,4} minus its diagonal (the cube graph). Index left vertices l=0,1,2,3 and old factor colors c=0,1,2. Its actual material ID is e=3l+c and its right endpoint is r=l+c+1 modulo 4. Thus each factor is a PM. Choose the following four physical U-color classes, each with three materials:

    U_0 = {0,3,6}
    U_1 = {1,5,10}
    U_2 = {2,8,9}
    U_3 = {4,7,11}.

Each class has distinct left endpoints and distinct right endpoints. All three physical row covers are explicit; the graph is simple and the twelve material triples give a proper actual inventory.

For transparent fixed verification, the full binary raw incidence matrix has twelve row masks (hexadecimal, bit e for material e)

    007 038 1c0 e00  2a0 501 80a 054  049 422 304 890.

Its actual row reduction over F_2 has rows

    101 802 904 008 810 820 140 080 a00 400 000 000,

rank 10, with free columns 8,11 in the zero-indexed material order. Its homogeneous kernel is the span of

    gamma = 0x145,  eta = 0xa36.                          (7)

Both satisfy the actual equations, are independent, and the row reduction shows they span. The four raw odd words are all-one plus this two-dimensional kernel. Among them the sole true target is

    0xfff XOR gamma XOR eta = 0x48c,

selecting the four actual materials 2,3,7,10. These materials cover the left/right shores and all four physical U colors exactly once. This also follows by direct inspection of the four raw words (and is verified in the replay).

The pair-color union of types 01 and 12 each consists of one Hamilton alternating cycle. Type 02 has two four-cycles, one supported on the even-indexed left vertices and the other on the odd-indexed left vertices. The even one has exactly the material toggle mask gamma (edges 0,2,6,8). The pair-cycle coboundary span of the local cube is the eight masks

    000 6db db6 b6d 145 79e cf3 a28.

Thus gamma is a vertex coboundary and eta is not. The local homology projection has dimension one. The following actual connector IDs have gamma-bit zero and eta-bit one:

    old factor1: 1,4;
    old factor0: 9;
    old factor2: 5,11.

These membership facts are immediate from (7). In the unique local true target all those eligible connector bits are zero, since its bits equal the complement of gamma+eta.

The block was chosen by a fixed transparent finite census: enumerate all unlabeled partitions of its twelve fixed materials into four three-edge matching classes, recursively choosing the least remaining edge and each eligible triple containing it. There are 56 such partitions. The histogram by (raw nullity, number of zero-U-syndrome cycles among the two type02 cycles) is (2,0):46, (2,1):8, (4,0):2. The displayed block is the first in that fixed lex enumeration with nullity2 and exactly one zero-cycle. No actual raw stock, changing graph selection, or high-girth run was involved.

### 5.2 Growing connected chain with three regions

Take p=3m copies of the fixed cube, m>=1, grouped into three consecutive regions of m blocks each. Retain distinct physical U-color classes for every block. Relabel factor colors (not physical U colors) within the respective regions by the permutations of the old factor labels

    A: (0,1,2) -> (0,1,2);
    B: (0,1,2) -> (1,2,0);
    C: (0,1,2) -> (2,0,1).

Thus the local gamma face in each region omits a different global factor type (respectively 1,2,0).

Connect consecutive blocks by swapping the right endpoints of two specified original materials, keeping their original identities, left endpoints, physical block color owners, and **global** factor colors. On a cut inside a region use local factor1 edge ID 4 of the left block and ID 1 of the right block. At A-to-B use local factor0 ID 9 of the left block and local factor2 ID 5 of the right; both have global factor 0. At B-to-C use the same original ID choices, now both global factor 1. These connectors are distinct within any block, including m=1 where the middle block has two region-boundary connectors. They are all from the eligible list above. After switching, each actual vertex still has one edge of each global factor, since the two switched edges share that factor label.

The resulting physical graph is connected, simple and cubic bipartite. Each cube stays connected after deleting its at most two connectors: the cube is 3-edge-connected, directly seen by considering the smaller side of a cut of size at most four vertices (the maximum possible internal edges for sizes 1,2,3,4 in a simple bipartite graph are 0,1,2,4, giving cubic edge boundaries at least 3,4,5,4). New crossed edges connect the chain. No parallel edge is introduced: every cut produces one edge in each of the two cross directions, and other cuts use different adjacent block pairs. Each physical color class remains a matching: rewired edges retain distinct left endpoints; if two edges of one block-specific color were rewired they go to two different neighboring right blocks, while unchanged edges stay in the original block. If only one is rewired its new right endpoint is outside its own block. Thus every physical material has three distinct actual row owners, rows have distinct scopes, and all three exact dual covers remain verified. N=12p=36m.

### 5.3 Exact raw gluing and homology dimension

Every prefix cut has precisely two crossed physical edges, one in either left-to-right direction. For any raw odd word, summing the L/R row equations over the prefix gives zero right-hand side in F_2 (equal numbers of left and right rows), and cancels all internal edges. The two actual crossing bits must therefore be equal. Restoring each original connector in its block, using its own actual material ID, restores the local L/R equations because the opposite incoming crossed bit equals its own restored outgoing bit. All local physical U equations are unchanged. Conversely such compatible local raw words give a global raw odd word. This is the same exact binary two-edge-cut restoration used previously, and applies to raw parity, not just PMs.

Write each original block's raw word as all-one plus independent local bits z_b gamma + y_b eta. Its eligible connector value is 1+y_b because gamma is zero and eta one there. Cut restoration thus requires y_b=y_{b+1} at every one of the p-1 cuts, and imposes no constraint on the gamma bits. Hence the global raw homogeneous kernel has dimension p+1; its basis consists of the p local supported gamma directions and the single concatenated eta direction across all blocks. Every local true target is unique and has all eligible connector values zero, so their union is a global target (no cross connector is selected), and it is the unique actual global target by the same restoration. The all-one affine origin is not a true target.

The local gamma cycles are untouched by every connector, because the connectors have gamma membership zero and a gamma cycle contains only its own pair-type edges. Thus each remains an actual alternating pair-cycle vertex of the global surface, with material coboundary equal to its supported gamma direction. All p such directions survive as independent vertex coboundaries.

Each switch connects two distinct graph components at the time it is made, when constructing the chain from disjoint blocks. It merges one pair-cycle of each of the two types containing its switched factor, and never splits a pair-cycle: following either old cycle reaches the switched side and continues through the other old cycle, then returns. Pair types not containing the factor are untouched. Therefore every original local pair-cycle vertex has a well-defined image in the global pair-cycle list, obtained by merges only. Each local material's two incident cycle vertices map to the endpoints of its global surface edge, even when its right endpoint was switched. It follows that any global vertex coboundary, restricted to restored local material IDs, is a local vertex coboundary (assign each local face the phase of its merged global face). Since eta is not a local coboundary, no raw direction with common eta bit one can be a global coboundary. Exactly the span of the p gamma directions is the raw kernel intersected with B.

Thus the surface homology projection dimension is **one**. There were four pair-cycle vertices in each local cube and two merges per cut, so q=4p-2(p-1)=2p+2. The total W=4p, and (1) gives global genus p, which grows linearly. This illustrates why the measured raw homology projection is stronger than requiring small ambient genus.

### 5.4 Strict simultaneous fixed-reference turn obstruction

For each chosen global reference factor t, the two pure families S_t contain exactly 2m of the local gamma nodes (the two regions whose local gamma pair includes t). The remaining m gamma nodes lie in the omitted pair-color family. No nonempty combination supported only on this m-node subset can be in S_t: if its coboundary equals a combination supported on the other two types, the difference is a phase vector in the kernel of delta, so is identically zero or one. It cannot be identically zero for a nonempty subset of disjoint types, and cannot be identically one because the omitted family has at least one **non-gamma** vertex (each local cube in that region has an additional pair-cycle of that type, which may merge with other cycles but never with the untouched gamma nodes). This is exactly the one total-cycle dependency from §3. Hence these m gauge directions are independent modulo S_t. The shared eta direction is outside the entire B, hence outside S_t as well. Equation (5) gives for all three possible fixed references

    dim K intersect S_t = 2m,
    d_T^(t) = (3m+1)-2m = m+1.

Every fixed-reference raw turn projection is therefore linear. This is a boundary on that dimension parameter, not on the smaller-turn-cardinality method or any arbitrary choice of initial three-factorization.

### 5.5 Mixed cover and direct coordinate seed solver

Within each of the three regions, the local pair01 Hamilton cycles (after the local global relabeling) merge across every internal cut, since those cuts use local factor1. Their merged global cycle vertex therefore occurs in every original triangle of that region. A region-boundary switch may further merge it with another cycle vertex but cannot split it. Taking the one such global vertex per region gives a mixed-type cover H_0 of at most three surface vertices that meets every triangle. These are non-gamma vertices, and no local gamma node was merged or selected as a cover. In the fixed replay all three chosen vertices are distinct.

Enumerate the two possible raw homology cosets, using representatives x_eta equal to all-one for common eta bit zero, and to all-one plus the concatenated eta direction for bit one. Both are actual raw odd words. The homogeneous solution space of surface phases for (4), with one non-gamma anchor fixed zero and with the full raw linear equations imposed, is exactly the span of the p coordinate unit vectors at the local gamma nodes (we proved that their coboundaries form exactly the raw intersection with B, and delta is injective after the anchor). Since x_eta is already a raw word, the zero phase is a valid affine origin in each coset. Thus every non-gamma phase is known fixed zero, including all three mixed covering vertices. There is **no large linear syndrome system left to be enumerated**: Gaussian substitution here produces a genuine coordinate cube on the p independent local gamma bits.

Each original triangle contains at most one local gamma vertex, because the local gamma node only occurs in triangles of its own block and every block contributed just one such vertex. The signed NAE constraints become unary or constant tests on those free phases. They reject the eta=0 coset and give exactly one choice, every gauge bit one, in the eta=1 coset (equivalently each restored local cube must use its already proven unique target). Hence the backend is polynomial on this growing connected proper actual carrier, despite the linear full raw nullity, linear genus, and linear fixed-reference turn dimensions. This is an exact measured alternative parameterization, not an assertion that the carrier is hard, or that all inputs have small homology or a small mixed cover.

The carrier has short cycles. No high-girth transfer is asserted, and its exact target and dimension statements imply no general complexity lower bound or fixed-gap result.

## 6. Fixed replay

The companion script performs the complete predeclared local cube matching-color census of §5.1 and verifies its chosen first lex block's actual row RREF, rank, basis, local coboundary/homology, and exact target. It then builds the strict connected three-region chains with m=1,2,3,4, obtains actual pair-color cycles, glues corner identities, checks each triangle/edge incidence and pair-cycle link, and verifies the coboundary rank. It independently computes the full physical GF2 kernel by RREF, verifying the gauge face identities, actual homology projection rank, and each of the three reference turn projection dimensions in two ways (direct turn readouts on the raw kernel and intersection rank with the two-family toggle span). The mixed cover and affine gauge coordinate cube are checked. Every binary word of the actual raw kernel on these fixed cases is replayed through the material word and signed-NAE verifier, and the unary residual count agrees with the unique true target.

| m | blocks | N | raw nullity | cycle nodes | genus | raw homology dim | all three reference turn dims | mixed cover | raw words | exact words |
|---|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|
| 1 | 3 | 36 | 4 | 8 | 3 | 1 | 2,2,2 | 3 | 16 | 1 |
| 2 | 6 | 72 | 7 | 14 | 6 | 1 | 3,3,3 | 3 | 128 | 1 |
| 3 | 9 | 108 | 10 | 20 | 9 | 1 | 4,4,4 | 3 | 1024 | 1 |
| 4 | 12 | 144 | 13 | 26 | 12 | 1 | 5,5,5 | 3 | 8192 | 1 |

The 56 local cube partitions, 9,360 actual raw words, 866,688 signed NAE row checks, 30 actual gauge-face verifications, 12 direct-vs-coboundary turn rank comparisons, and all physical row verifiers pass. In all four chains the two homology branch target counts are [0,1]. The growing-family proof is analytic above, not inferred from these finite counts. No raw inventory or new log-girth instance was accessed.
