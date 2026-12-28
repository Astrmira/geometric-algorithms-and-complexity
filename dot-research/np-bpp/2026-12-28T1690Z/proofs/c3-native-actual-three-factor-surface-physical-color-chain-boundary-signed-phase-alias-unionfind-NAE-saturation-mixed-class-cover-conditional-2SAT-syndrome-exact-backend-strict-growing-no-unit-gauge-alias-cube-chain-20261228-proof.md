# Signed phase alias saturation on the three-factor surface

## 1. Scope and geometric source of the equations

Use the previously constructed canonical orientable surface from a connected cubic bipartite G with a verified three-perfect-matching factorization. It arises from an actual proper square cubic incidence inventory with three exact dual covers L,R,U, and physical U-color groups of three material edges. The original L/R graph vertices are surface triangles; the alternating pair-factor cycles are surface vertices; the original actual material IDs are surface edges. Let B be the vertex coboundary span and h the measured raw homology projection dimension. For each enumerated raw homology coset, choose an actual raw odd representative x_eta and express all words of that coset as

    x_e = (x_eta)_e + z_{a(e)} + z_{b(e)} over F_2,         (1)

where a(e),b(e) are the two actual surface vertices incident to material e, and z is the phase on surface vertices. Fix an anchor z=0 to eliminate the global complement ambiguity. Retain the actual raw U parity equations, plus any separately verified affine branch equations. On each actual L/R triangle, count-one is exactly a signed NAE3 condition on its three phase literals, as proved in the mother surface theorem. Once all triangles have exact count one, x is a matching of weight W, and U parity forces actual U count one. Every accepted output is checked on all original physical rows.

There is additional structure in the U equations. A physical U group contains precisely three actual material edges. Treat their indicator as a one-chain of the surface 1-skeleton. Substituting (1) into its parity equation gives the coefficient vector

    boundary(U_c) = XOR of the two endpoints of each of its three actual edges.

Equivalently it is the set of cycle-vertices at which this actual three-edge chain has odd incidence. Its cardinality is even and at most six, hence 0,2,4, or 6. This remains true with parallel edge identities: each endpoint occurrence is counted modulo two; no new geometric edge or material is substituted. The right-hand side is 1 plus the parity of the same three edges in x_eta. In a raw representative satisfying full U parity it is zero. Additional target-containing affine equations, if supplied, can have other supports and offsets and are treated exactly, not as geometric three-edge chains.

The new value is in this actual surface/physical-color boundary acquisition and a strict growing alias carrier below. Signed equality union-find, elementary NAE simplification, and small-rank 2SAT+syndrome are standard exact tools, also adjacent to earlier C4/B4 signed/near-coordinate saturation; no separate novelty is claimed for those generic tools.

## 2. Exact signed equality and NAE fixed-point closure

Maintain signed phase classes using a parity union-find: each original phase equals the bit of its current class plus a known binary offset. The anchor's class is fixed, so members of it are actual constants. A new equation z_u+z_v=b either merges two distinct classes with the appropriate offset, is already satisfied, or contradicts an existing relation. A unary pin is a signed merge with the anchor class. The procedure may use an ordinary exact Gaussian implementation instead; union-find makes the acquired aliases transparent.

For every retained physical U (and optional affine branch) equation, substitute current classes and offsets, cancel repeated class terms in pairs, and collect its constant. A row with no unpinned class must have zero residual, else reject. A row on one unpinned class fixes it. A row on two classes is a signed equality and merges them. Other rows remain as exact residual parity equations. Applying these rules preserves the set of actual targets in the homology coset; they are consequences of equations already required.

A signed NAE3 literal is a phase bit plus a known offset. After substituting the current classes, classify its three literals, treating constants as known bits.

- If any two literals are opposite values of the same bit (or opposite constants), the NAE is a tautology.
- If two literals are identical values of the same bit or are identical constants, NAE reduces exactly to requiring that this common literal differ from the third. This is a signed equality/inequality between phase classes, or a unary pin, or a known truth value. If all three are identical the resulting requirement is contradictory and the coset is infeasible. If the third is already the complementary literal the condition is a tautology as in the preceding case.
- Otherwise, if one literal is constant c, the other two are distinct unpinned classes; NAE forbids their signed values from both equaling c. This is one binary clause of a 2CNF formula.
- In the remaining case the three literals belong to three distinct unpinned classes, with known offsets. It remains a genuine signed NAE3 factor.

This list exhausts all cases: if two constants are present they are opposite or identical, and two nonconstant literals in the same class are either identical or complementary. Every merge above is a necessary condition for every true target of the current branch; in fact in the identical-literal case it replaces the NAE by an equivalent requirement, not just a relaxation. Reject contradictions without inferring any unspecified target phase.

Repeat parity support reduction and NAE simplification after each new merge. Each nontrivial merge reduces the number of signed phase classes, including mergers into the anchor. Thus at most the original phase count many strict mergers occur, and a complete scan-until-no-change implementation is polynomial. Residual clauses and equations are rebuilt or updated from their original indexed factors, so equations dropped as tautologies stay valid and clauses are never duplicated into unsupported constraints. As an optional stronger closure, exact Gaussian solve of the residual affine bank detects any implied constant or signed equality of actual class readouts; these too can be merged, followed by the same NAE closure. This optional step does not require conjecturing a particular target, and the proof of the basic union rules does not depend on it.

At fixed point, the remaining signed NAE factors on three distinct unpinned classes are an explicit 3-uniform hitting problem. Greedily choose a maximal vertex-disjoint collection of such triples, and let H contain every class of every chosen triple. It hits every remaining triple by maximality and has size at most three times the minimum cardinality hit (each disjoint triple needs a hit). If no active triples remain H is empty.

Enumerate phase values of H, rejecting any known linear inconsistency, and substitute them. Further saturation is optional. Every remaining NAE becomes at most one binary forbidden pair (or a simpler constraint), and all other constraints are the retained 2CNF and exact residual binary affine bank. Thus the previous exact 2SAT+small-syndrome-rank backend or small-nullity Gaussian enumeration applies. Its residual rank is computed **after** the signed mergers and chosen phase pins, not assumed to equal an original U rank. The search is complete for all fully explored homology/phase branches, with the same physical verifier. For h and the measured branch hitting-set size b, the cost is 2^(h+b) times the chosen conditional residual backend. A skipped branch is not certified infeasible; arbitrary raw high-girth inputs are not shown to have small h,b or residual rank.

An alias cube (one independent bit per disjoint signed phase class) may result even when the raw phase solution is not a coordinate cube on original surface vertices. The previous coordinate-unit certificate requires its homogeneous space to be spanned by individual vertex coordinates after anchoring. The signed union procedure allows coupled coordinate pairs or larger classes. The next growing actual control strictly separates these conditions for **every** choice of a single anchor.

## 3. Fixed actual cube block with no neutral individual surface vertex

Use the fixed cube graph K_{4,4} minus the diagonal, with material e=3l+c for l in Z/4 and old factor c in {0,1,2}, going from left l to right l+c+1 modulo 4. For this block assign the physical U groups

    {0,3,6}, {1,4,9}, {2,7,10}, {5,8,11}.                    (2)

Each physical U group is a matching of three distinct material edges; each material has one owner in each of the three classes. The local graph is simple and the physical row inventory proper. The old three PMs are its three shifts.

This block is the first member of the predeclared lex enumeration of the 56 unlabeled matching-color partitions of this fixed cube (same finite census as the mother surface proof) for which the actual raw kernel has a nonzero vertex-coboundary intersection, but no single surface vertex toggle is a raw kernel word. Exact local computation gives

    raw homogeneous kernel = span { h_0=0x76e, 0xb9d }.
    g_0 = h_0 XOR 0xb9d = 0xcf3.

Here and below hexadecimal masks use actual material ID as bit index. The dimension is 2; the twelve physical row equations and exact rank are checked in the replay. The ordered surface vertex coboundary columns, types (01), (02-even), (02-odd), (12), are

    C_0=0x6db, C_1=0x145, C_2=0xa28, C_3=0xdb6.

Their only dependency is their sum. The nontrivial gauge direction is g_0=C_1+C_3 (equivalently C_0+C_2), whereas h_0 is not in their span. Thus the raw homology projection dimension is one. None of the individual four columns is raw U-neutral, which can be checked by evaluating the four U row masks. The actual U chain boundaries on the surface are especially simple:

    {0,2}, {0,2}, {1,3}, {3,1}.

Therefore for either actual raw homology representative the remaining phase equations are precisely z_0=z_2, z_1=z_3. In particular any anchor leaves one free **alias pair**, not an individual free original phase coordinate.

The four raw odd words (all-one plus the two-dimensional kernel) have the following exact status:

    0xfff                         : not exact (all-one)
    0xfff XOR g_0 = 0x30c        : true target
    0xfff XOR h_0 = 0x891        : true target
    0xfff XOR h_0 XOR g_0 = 0x462: true target.

These are checked in every actual L,R,U row. In the h=0 homology coset, the raw baseline is all-one and the signed NAE constraints force the nonconstant alias phase to differ from the anchored phase. In the h=1 coset both phase orientations give true targets. This is already a strict finite alias case; the following chain amplifies the distinction.

## 4. Growing connected alias chain and exact polynomial backend

Take m>=1 such cube blocks with distinct physical U colors. In each block use old factor-0 material ID 3 as its left connector and material ID 9 as its right connector. For adjacent blocks swap the right endpoints of the right connector in the first and left connector in the next. Both selected connectors are of old factor 0; they are distinct edges, and retain their actual material identities, left endpoints, and physical block-specific U owners. In either case none of the changed edges belongs to the gauge-toggle support, and both have h_0-bit one. Specifically they lie in the two local surface nodes 0,2 (the type01 Hamilton cycle and the type02 odd-left 4-cycle), both on the opposite side from the gauge pair nodes 1,3.

The graph is connected, cubic, simple and bipartite, with N=12m material edges. The local cube remains connected when these at most two edges are removed (as in the mother cube proof); each cut joins consecutive blocks. The two switched actual edges have the same factor color so the old three-factorization is preserved. In (2) the connectors are in two distinct original physical U groups ({0,3,6} and {1,4,9}), so each rewired U class has at most one right endpoint moved into a neighboring block. Its local other endpoints are distinct. Thus physical U classes remain matchings, and every row and material incidence is proper. Each material retains one owner in each of the three exact dual covers.

A prefix of the chain has equally many left and right vertices and precisely two cross materials. For every raw odd global word, summing the prefix L/R equations forces these two edge bits equal. Restoring original connectors locally gives valid local L/R odd words; U equations are unchanged because physical U owner labels stay with edge identities. Conversely compatible local raw odd words give global ones. For a block raw word all-one plus a g_0 + y h_0, the designated connector bits are 1+y. Therefore compatibility requires the h_0 variable equal across all blocks, while every local g_0 variable is free independently. The exact raw nullity is

    d_2 = m+1.

At each switch the pair-cycle vertices of types containing factor0 merge across the two connected components being joined. The two nongauge local nodes (0,2) become two global nodes, one of each of those types. The two local gauge nodes 1,3 are untouched, since neither connector has them as a surface endpoint. As every switch is between previously distinct chain components, no pair-cycle is split; their local-to-global node maps are exact. The global q is 2m+2 (four per block minus two per cut) and W=4m, so surface genus is m. Restriction of any global coboundary to restored local material IDs gives a local coboundary (assign each local cycle node its merged global phase). Hence the shared h_0 direction is not a global coboundary, and the m independent supported g_0 directions span all of K intersect B. The raw homology projection is exactly one-dimensional, despite linear genus.

There is still **no U-neutral individual face-toggle column anywhere in the global surface**. For an untouched local gauge node, restriction to that block is its non-neutral local unit face column. For either merged global nongauge node, restriction to each block is the corresponding non-neutral local unit column. A global U-neutral word would restrict to local U-neutral words because physical U owners never change, contrary to the explicit local check. This argument uses no approximation or small-size extrapolation.

Consequently the coordinate-unit solution-space test of the previous surface proof cannot succeed for this family in any homology coset under any single anchor choice: fixing the anchor, a homogeneous coordinate unit direction at any other actual surface vertex would correspond to its individual nonzero coboundary, which is never U-neutral. Nevertheless K intersect B has dimension m>0, so the nonzero solution space is not spanned by individual coordinates. Complementing to change anchor does not change any unit vertex coboundary or its actual U syndrome. This proves the strict all-anchor failure of the coordinate-cube condition.

In contrast the signed alias equations are transparent. Restriction to each block gives exactly its local pairs z_0=z_2 and z_1=z_3, which in the global gluing mean one equality between the two global nongauge nodes and one independent equality in each local gauge pair. The raw representative already satisfies U parity, so these are homogeneous offsets in both homology cosets. Anchoring one global nongauge phase at zero fixes the other to zero. The two untouched gauge vertices in each block form their own free class, with equal phase values. The m independent class bits z_b represent exactly the m supported g_0 directions. These equations are obtained by the actual U boundary reduction, not by supplying the source block labels to the solver.

For the common h_0 bit y=0, the representative is all-one. In each block, a triangle is incident either to both fixed nongauge nodes and one gauge node or to one fixed nongauge node and the two equal-phase gauge nodes. The signed NAE is unsigned with this baseline, and therefore forces the gauge class bit to be one. This is a direct use of the repeated-identical-literal rule. The resulting local target is 0x30c, selecting both designated connectors. Both crossed decisions consequently equal one across each cut, giving a true actual PM with all physical U colors exact. This homology coset contributes exactly one target.

For y=1, the representative all-one plus the shared h_0 has local words 0x891, and toggling any subset of the local gauge classes changes those blocks to 0x462. Both are local exact targets and have both connector bits zero, so these choices all give global actual targets. Their phase-literal NAE factors are tautological after the two alias pairs are identified: a local triangle has either two identical variable aliases with opposite signed offsets or two fixed opposite literals. This can be seen directly from (2), or because after the alias equality substitution each local signed NAE is a one-bit condition satisfied at both values of that one free bit. No residual parity equation or active triple remains. This coset contributes exactly 2^m true physical targets.

Thus the total exact target count is 1+2^m, consistent with the raw nullity m+1. The algorithm branches on just the two homology representatives, performs polynomial actual signed union-find and NAE merge scans, and chooses any resulting independent class assignment. It finds a true target without residual affine rank enumeration, without a triangle hitting set, and without enumerating the m independent gauge bits. This is a growing strict **geometric seed certificate** beyond the coordinate-unit-only test, not a claim that these easy structured instances require exponential time by other methods. Their surface genus grows, but raw homology projection stays one. They have short cycles and no high-girth or fixed-gap transfer is asserted.

## 5. Independent fixed replay

The accompanying script performs the full predeclared 56 unlabeled proper matching-color partitions of the fixed cube, obtains each actual raw kernel by binary RREF, and partitions its actual raw words into homology cosets by testing surface coboundaries. It computes each indexed physical U chain boundary and its signed actual NAE offsets directly from edges and baseline materials. An explicit parity union-find implementation performs the support-reduction and NAE cases in §2; the resulting formula is compared on every anchored actual phase word to direct original L,R,U exact-one verification.

In this fixed census there are 178 actual homology cosets, 1,424 anchored phase words checked (248 raw-compatible and 48 exact), 466 U-equation equality merges, and 32 repeated-literal NAE merges. The closure proves 136 cosets impossible (verified against the actual words); all remaining 42 have no active size-three face-cover requirement after saturation. There are six strict cube partitions with positive raw coboundary-intersection dimension and no neutral individual vertex toggle, of which the displayed block is the first in the fixed enumeration. Four strict alias cosets have additional actual NAE merges. This is a small exact catalogue, not a claim about arbitrary cubic graphs.

The same script constructs the analytic alias chain for the six fixed sizes m=1,...,6. It uses actual material IDs and recomputes the global pair-cycle surface, raw RREF, quotient dimension, signed classes, and target counts. It verifies that no individual global surface face toggle is U-neutral (all-anchor coordinate-cube obstruction), and independently enumerates every anchored phase word in both homology cosets to compare the closure against actual physical exactness.

| m | N | raw nullity | homology dim | genus | neutral unit faces | U merges | NAE merges in y=0 | exact y=0 / y=1 |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 12 | 2 | 1 | 1 | 0 | 2 | 1 | 1 / 2 |
| 2 | 24 | 3 | 1 | 2 | 0 | 3 | 2 | 1 / 4 |
| 3 | 36 | 4 | 1 | 3 | 0 | 4 | 3 | 1 / 8 |
| 4 | 48 | 5 | 1 | 4 | 0 | 5 | 4 | 1 / 16 |
| 5 | 60 | 6 | 1 | 5 | 0 | 6 | 5 | 1 / 32 |
| 6 | 72 | 7 | 1 | 6 | 0 | 7 | 6 | 1 / 64 |

The y=1 branches have zero extra NAE merges and m free independent alias classes; the y=0 branches have zero free classes after the stated merges. Both have no residual parity rows, 2CNF clauses or genuine NAE triples in these controls. The analytic growing proof is §4, not a statistical extrapolation. No raw stock, external action or new log-girth lift was used.
