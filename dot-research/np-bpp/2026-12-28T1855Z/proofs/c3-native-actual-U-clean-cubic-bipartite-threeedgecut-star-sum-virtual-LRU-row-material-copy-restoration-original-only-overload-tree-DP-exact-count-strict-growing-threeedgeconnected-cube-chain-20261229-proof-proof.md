# U-clean three-edge cuts: virtual cubic restoration and exact raw odd tree DP on a growing three-edge-connected carrier

**Date:** 2026-12-29. **Scope:** ordinary supplied-three-dual-cover cubic incidence inventories and a measured decomposition by U-clean LR cuts of size two or three. This extends the preceding exact raw-odd leaf DP beyond graphs with two-edge cuts. It neither assumes nor proves a universal decomposition or small leaf kernel dimension. The growing strict actual carrier is short-girth; no high-girth claim is made.

## 1. Local restoration of a U-clean three-edge cut

Let the actual physical materials be edges of the cubic bipartite L/R graph, with the supplied disjoint exact dual row covers \(L,R,U\), each of size \(W=N/3\). Every material edge has one L and one R row owner and one U row owner. We retain original material IDs, and later distinguish original labels from synthetic interface copies and rows.

Suppose a vertex bipartition of an LR piece has exactly three crossing material edges, with both induced sides connected (a disconnecting triple with exactly two components suffices). Degree balance gives

\[
 3(|L_S|-|R_S|)=b_{L_S\to R_T}-b_{L_T\to R_S}.
\]

Because the crossing count is three, the right side belongs to \(\{-3,-1,1,3\}\), and divisibility by three forces all three crossing edges to go in the **same** direction. Orient the split so that they are all from L on side \(S\) to R on side \(T\). Thus \(S\) has one more L than R vertex, and \(T\) one more R than L vertex. Define U-clean exactly as before: for each current U row, all three material IDs have their L endpoints in the same side. We partition the existing material IDs by their L owners.

For the **source piece \(S\)**, add one virtual R row incident precisely to its three original crossing material IDs in place of their former outside R endpoints. The source now has equal L and R row counts, and all its existing U rows remain unchanged. Its material count, three times its L count, is also three times its U row count by U-cleanliness.

For the **sink piece \(T\)**, retain its existing materials. Add one virtual L row, three new distinct **material copies** of the crossing IDs, and one virtual U row. The three copies have the virtual L and virtual U row as their owners and their respective original R endpoints in \(T\). These new L and U rows have the same three material copies as their scopes. The sink now has equal counts in all three row classes and every material has exactly one owner of each class. In particular the restored two pieces are square cubic incidence inventories. They are allowed to have synthetic duplicate row scopes or local parallel material edges; we require no local properness assumption on this artificial restoration. The proper physical input is the original table, not each restored synthetic factor.

Record a bundle equality interface consisting of the three original crossing material IDs on the source and the corresponding three distinct copies on the sink. The equality compares all three individual bits in their respective order, not their sum or a mere parity class.

### 1.1 Exact raw odd restriction and gluing

An actual L/R-odd word has XOR of its three crossing bits equal to one: sum the L/R parity equations over side \(S\), whose number of row vertices is odd because its shore counts differ by one. The interior material incidences cancel and precisely the three crossing material bits remain. (For an actual LR perfect matching their ordinary sum is one by shore-count balance, a stronger observation not needed by the raw odd solver.)

Therefore any original **full physical odd word** restricts to a full odd word of the source restored piece, since the new virtual R row has odd count. Copy its three crossing bits into the sink piece. Both of its new virtual L and U rows are also odd; all original R rows have exactly the same material bits at their replaced edge slots, and the existing U rows were wholly in the piece. Thus the sink is also fully physically odd. The two restored words satisfy the three-bit bundle equality.

Conversely, any two full raw odd words of these artificial pieces that obey the three bundle equalities glue to an actual original raw odd word. Discard the virtual R,L,U rows and the three added material copies, and restore the original crossing material incidences to the existing R endpoints. Since the copies agreed bitwise with their original material counterparts, every original row keeps its exact count and parity. All actual original L and U row bits were assigned by the L endpoints and were never changed. This proves a **bijection** between original raw odd words and compatible source/sink raw odd tuples. No lifting approximation is involved.

For comparison, a U-clean two-edge cut has equal L/R counts on both sides and one crossing material in each direction. Its restored pieces use the earlier R-endpoint swap, with a one-bit equality between the two crossing materials; no virtual copies or extra rows are needed. Every original odd word has equal cut bits, so restriction/gluing also preserves all original physical row counts.

## 2. Recursive cuts with intact old connector bundles

It is important not to assume a tree-shaped interface automatically when further splitting a previous three-bit bundle. We use the following directly checkable safe recursion.

At every accepted split, mark **all material IDs on both sides of its new interface** protected: the two original material IDs for a two-edge cut, or the three source material IDs and their three separate sink copies for a three-edge cut. Later cuts in those pieces may not cross any protected material edge. All three material IDs on either side of a three-edge bundle share one of its synthetic LR vertices (virtual R on the source, virtual L on the sink). Not crossing any of those edges keeps that common vertex and all its connector material edges in a single child of a later split. Thus each existing three-coordinate bundle remains intact at its next piece. A previous one-coordinate interface is trivially intact. Virtual material ID copies are not duplicated again under this restriction.

Search directly for disconnecting pairs or triples of unprotected material edges. Require the two sides to be connected, U-clean with respect to the piece's current material labels (including prior virtual U rows), and require each side to contain original L and original R row IDs. The last condition avoids trivial virtual-vertex peeling and bounds the total number of splits: each split partitions the existing original rows into two nonempty groups, and no original row is duplicated, even though synthetic vertices are added. All newly created row/material IDs are explicitly marked as such and unique. There are at most linearly many successful splits and polynomially many trials by enumeration of edge pairs/triples and connected-component checks; the total number of new rows and material copies is linear in the number of original rows. No universal favorable sequence of these cuts or optimal greedy decomposition property is asserted.

At each step, replace one current piece by two children joined by its new one-bit or three-bit interface. Previously incident interfaces are assigned intact to the child containing their protected material IDs. The resulting graph of pieces remains a tree, by replacing a node of a tree by two adjacent nodes and allocating every former adjacent interface to one child. The recursion is precisely why preserving old bundles is necessary for the simple tree DP below.

Induction on the splits gives a bijection between original full raw odd words and tuples of final leaf raw odd words satisfying the actual connector bundle equalities. Because no original material is lost, virtual copies are uniquely determined by their corresponding original bit or recorded equalities, and all are removed when gluing, this bijection does not overcount original material assignments.

## 3. Exact raw odd objective and leaf DP

Every restored leaf is square cubic, even if its synthetic rows have duplicated scopes. Its all-one material word is fully odd, so enumerate its complete affine odd chart \(1+\ker_{\mathbb F_2}A_j\) of dimension \(d_j\) by actual Gaussian elimination. For each local word retain its connector profiles, actual material/copy bits for reconstruction, and cost

\[
 a_j=\#\{\textbf{original} \ L\text{ rows in this leaf whose count is three}\}.
\]

**Do not charge virtual L rows or count virtual material copies as physical selected weight.** A three-edge cut can have crossing pattern \(111\) on an original odd word with overloads; then its duplicate virtual L and U rows are both count three, but neither is an original physical row. Charging synthetic rows would optimize the wrong original objective. Both remain in the local parity equations.

By the exact gluing argument every original L row's count is unchanged in its restored local piece, and occurs in exactly one leaf. Thus the cost of a compatible tuple is exactly the original global L overload count. Root the tree and run the standard min-sum table DP: for each local word, minimize each child's completion over states with the identical one-bit or three-bit interface bundle, add the costs, retain a backpointer, and optionally store the exact number of minimizing completions (sum tied completions per child, multiply across children, sum tied root choices). The bijection of tuples with original words makes this count literal, with no multiplicity from duplicate virtual copies. There are at most eight possible boundary bit profiles per edge, though we may keep full local words for reconstruction.

This yields the exact global raw odd minimum L overload \(a_*\), and hence exact minimum raw odd selected weight \(W+2a_*\) by original L incidence counts. Exact YES iff \(a_*=0\): with that weight all originally odd L,R,U rows count one. A positive minimum certifies exact NO only, not a fixed-gap NO. The previous exact trim deletes two actual selected materials per overloaded **original** L row, giving weight exactly W and actual all-row parity defect at most \(4a_*\). Verify every original row and the reconstructed material weight, never the synthetically duplicated chart weight.

For \(d_{\max}=\max_jd_j\), the work is \(2^{O(d_{\max})}\operatorname{poly}(N)\), conditional polynomial if the mechanically found leaves all have logarithmic raw binary dimension, quasipolynomial if the dimensions are \(O(\log^2N)\). This is a strict enlargement of the previous U-clean two-edge-cut solver; it still has no universal favorable low-dimensional decomposition theorem.

## 4. Growing strict three-edge-connected actual chain

We now give a fixed explicit actual family that cannot use any LR two-edge cuts, yet has a measured three-edge-cut decomposition into constant raw-odd charts. The global raw dimension grows linearly while every restored leaf has dimension at most three. The construction does not claim high girth.

The underlying LR cube has four vertices per shore, material index \(e=3l+c\), \(l=0,1,2,3\), \(c=0,1,2\), R endpoint \(r=l+c+1\bmod4\). Its three old LR edge factors are the three values of \(c\). Use the following two restored modules.

* Initial module A has the proper cube U triples
\[
 (0,3,6),\ (1,4,9),\ (2,7,10),\ (5,8,11).
\]
It has raw binary nullity two, and true exact masks \(891,462,30c\) (hexadecimal). Row \(R_0\) has material IDs \(5,7,9\), one of each old factor.

* Subsequent module B uses the same LR cube but the U table
\[
 (0,1,2),\ (3,7,10),\ (4,8,9),\ (5,6,11).
\]
The first U row is the virtual duplicate of \(L_0\) and its three materials are intended incoming copies; all other U triples have distinct L and R endpoints. Its raw binary nullity is three with kernel basis \(ee,76e,a36\) (hexadecimal). Its incoming triple \(e_0,e_1,e_2\) is the L0/U0 synthetic interface, and outgoing R0 triple \(e_5,e_7,e_9\) is disjoint from it, because the cube lacks \(l_0r_0\). The outgoing three share R0 but are in distinct U rows. This module is allowed to be synthetic; its duplicate scopes are removed in the final actual construction.

Make a chain of \(m\) modules, A followed by \(m-1\) copies of B. At each adjacency remove the previous module's outgoing R0 vertex (retaining its three outgoing original material IDs), remove the next B module's incoming L0 and U0 rows and three incoming material copies, and reconnect the previous three material IDs to the corresponding R endpoints in the next B module, matching the identical old factor color \(c\). These are precisely LR degree-three star-sums (remove one degree-three R vertex and one degree-three L vertex; match the three dangling neighbors). Every material ID retains its original L and U membership, and new B original materials are just IDs 3 through 11 in that module. The final chain has

\[
 W=3m+1,\qquad N=12+9(m-1)=9m+3.
\]

All original L,R,U degrees are three. Within original U rows, there is at most one material whose R endpoint moves to the following module (outgoing materials originally shared a single R vertex and are in distinct U groups), so their R endpoints remain distinct in the full chain. The incoming next-module copies were removed, and the two actual left and U owner scopes no longer duplicate. Cross links have distinct original L and R endpoints. Thus the final inventory is proper and cubic with the supplied dual row partition. The intended cuts between modules are U-clean three-edge cuts, with three cross edges in one direction. Outgoing and incoming triples are disjoint, so restoring the intended cuts leaves all previous connector bundles protected. These cuts reconstruct exactly module A and the synthetic modules B with their original actual material labels plus the virtual interface copies.

### 4.1 Why there are no LR two-edge cuts

The LR cube is 3-edge-connected. For an edge cut of size at most two, cubic bipartite degree balance would force equal shore counts in its nonempty proper sides. Choose the smaller side, with \(k\le2\) vertices in each shore. It would need at least \(3k-1\) internal edges, but since the cube is simple it has at most \(k^2\); this is impossible for \(k=1,2\). A zero-edge cut is excluded by cube connectedness. Thus no edge cut of size one or two exists.

The degree-three star-sum of two 3-edge-connected graphs remains 3-edge-connected in this construction. To verify, consider any nonempty proper vertex cut of the summed graph. On each old graph restrict the vertex side to the remaining piece after deleting its chosen degree-three vertex. Write \(a_i\) for its internal crossing edge count in that remaining piece and \(t_i\in\{0,1,2,3\}\) for the number of deleted-vertex neighbors lying on the selected side. If that restriction is nonempty and not the entire remaining piece, then both choices of placing the deleted old vertex back (on the selected side or outside) give a nontrivial cut of the old 3-edge-connected graph. Thus \(a_i+t_i\ge3\) and \(a_i+3-t_i\ge3\); in particular \(a_i\ge2\). If both restrictions are nontrivial, at least four internal edges cross the new cut. If exactly one is nontrivial and the other is empty or full, the three new star links contribute respectively \(t_i\) or \(3-t_i\) to the cut, so the cut has at least three edges by the displayed old inequalities. If neither restriction is nontrivial, a proper cut separates the two entire pieces and all three new links cross. This exhausts possibilities and proves the claim. Induction along the chain yields a connected 3-edge-connected LR graph throughout.

Hence the earlier two-edge-cut decomposition cannot split this family at all. The new three-edge-cut mechanism strictly enables its constant-size leaf charts instead of the entire grown raw affine space.

### 4.2 Exact growing raw dimension and target count

Use a boundary triple profile encoded as a mask of its three old factor colors \(c=0,1,2\). Module A's four raw odd words (the three targets and the all-one word) have the four distinct outgoing R0 profiles \(1,2,4,7\), one word per profile; the target with outgoing profile 1 is \(30c\).

Direct elimination and the explicitly listed eight odd modes of B give the full input-output relation:

| B material mask (hex) | Incoming profile | Outgoing profile | Exact local target |
|---|---:|---:|---|
| fff | 7 | 7 | no |
| f11 | 1 | 1 | no |
| 891 | 1 | 2 | yes |
| 87f | 7 | 4 | no |
| 5c9 | 1 | 2 | no |
| 527 | 7 | 4 | no |
| 2a7 | 7 | 7 | no |
| 249 | 1 | 1 | yes |

Thus B accepts incoming profiles 1 or 7, with exactly two local odd modes for each of its two possible outgoing profiles. In a chain of at least two modules, A must use one of its two profiles 1 or 7. Every intermediate B that is followed by another B must keep that profile (the alternative outgoing profile 2 or 4 would not be accepted by the next block) and has two allowed local odd modes. The last B has four odd modes for its incoming profile. The total original global raw odd chart size is consequently \(2\cdot2^{m-2}\cdot4=2^{m+1}\) for \(m\ge2\), and \(4=2^{m+1}\) for \(m=1\). The full actual raw binary dimension is exactly \(m+1\), growing linearly.

An exact physical target across any original three-edge interface has crossing ordinary count one, by the original LR shore-count balance. Consequently it restores to **exact** local modules, even at the virtual rows. Exact B modes have incoming profile 1 and outgoing profile 1 or 2; an intermediate B must therefore be mask \(249\), and last B can be \(249\) or \(891\), while A must be \(30c\). Hence there are exactly two global physical exact targets for every \(m\ge2\), and the three A targets for \(m=1\). The restored leaf raw dimensions are 2 or 3 independent of \(m\), so the new measured solver is polynomial on this family despite the linearly growing original raw-odd dimension and complete absence of two-edge cuts.

This analytic strictness is about the decomposition and raw-chart evaluation, not the impossibility of some other polynomial algorithm. It is not a high-girth carrier; the cube-derived local structure retains short cycles.

## 5. Fixed independent exact replay

The companion fixed replay constructs the actual star-sum chain from the literal cube A and B formulas, assigning new original row and material IDs and removing the specified virtual L/U copies when forming the physical chain. No raw input or external structure labels are used in the subsequent decomposition search. The algorithm tries actual disconnecting material pairs and triples, U-cleanliness, prior connector protection and the nontrivial-original-shore condition, then creates separately identified virtual L,R,U rows and copied material IDs for a three-edge split. It checks every old connector bundle remains in one final leaf on each side, enumerates full raw odd charts of all local leaves (including their synthetic parity constraints), excludes synthetic L rows from cost, and performs the exact bundle-equality tree DP and multiplicity count. It independently enumerates the original global raw odd chart in these finite cases and compares minimum/count, actual parity/weight and legal trim.

For \(m=1,\ldots,6\), the physical sizes are \(12,21,30,39,48,57\). All **4,176** unordered original material-pair deletion tests across those six graphs verify that no two-edge cut exists. The measured decomposition finds exactly \(m-1\) three-edge cuts, zero two-edge cuts, one size-12 leaf per module, no virtual L row in the A leaf and one virtual L row and three copied material IDs in each B leaf. The synthetic B duplicate row scope is expected and does not appear as an original physical row. The measured original raw dimensions are \(2,3,4,5,6,7\), giving independently enumerated global odd chart sizes \(4,8,16,32,64,128\). In each case the tree DP computes minimum original L overload zero and verifies a literal legal defect-zero word. It counts three exact original targets at \(m=1\), two at every larger size, in agreement with direct global enumeration.

Full restored-leaf dimensions, actual connector ID bundles, original raw dimensions, exact counts and defects are recorded in the companion JSON. The strict separation is established by the explicit chain construction and star-sum argument, not solely by these finite checks.

**Credit:** earlier C3 U-clean two-edge-cut restoration and unrestricted raw odd leaf min-sum/count; standard graph cubic degree-balance and tree profile DP. The new exact restoration for U-clean unbalanced 3-edge cuts uses three interface material copies and virtual L/R/U row scopes; its original-only cost and intact-bundle recursion are essential to the correct physical bijection.
