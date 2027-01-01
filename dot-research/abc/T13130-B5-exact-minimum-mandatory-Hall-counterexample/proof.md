# A natural exact-minimum B5 family refuting the mandatory-bank Hall conjecture

**Status: PROVED actual family, exact price, strict normal form, and Hall obstruction, every \(r,s\ge2\) with \(rs>r+s\); formulae also hold at \(r=s=2\) with zero Hall deficit.** This **refutes** the recently proposed conjecture that every comparison-essential, thin-contracted witness (even every exact minimum-price witness) has a Hall matching from its paid banks to old demands which require that bank. The family is pure bipartite. It **does not refute** the different conjecture of a Hall matching to demands having *some* route through a bank, and does not establish or refute the general price bound \(t\le |E(H)|\). The general price question remains open. Only ordinary fixed-circle B5 is involved.

## 1. Exact prescribed demand graph and bank-price theorem

For integers \(r,s\ge2\), define these input old vertices:
\[
 L_0,\ldots,L_{r-1},\quad T_0,\ldots,T_{s-1},\quad u,d
\]
and these output old vertices:
\[
 R_0,\ldots,R_{r-1},\quad B_0,\ldots,B_{s-1},\quad U,D.
\]
The cyclic boundary order, listed clockwise in our chosen disk coordinates, is
\[
 T_0,\ldots,T_{s-1},u,U,\ 
 R_0,\ldots,R_{r-1},\
 B_{s-1},\ldots,B_0,D,d,\
 L_{r-1},\ldots,L_0.
\]
All following pairs are demanded, and **all other pairs, including every same-role pair and self, are forbidden**:

* \(L_i-R_h\) iff \(i\le h\), and \(T_j-B_k\) iff \(j\le k\);
* all \(L_i-B_j\), and all \(T_j-R_i\);
* every \(T_j-U\), every \(L_i-D\);
* every \(u-R_i\) and \(u-U\); every \(d-B_j\) and \(d-D\).

This explicitly includes no \(L_i-U\), no \(T_j-D\), no \(u-B_j\), no \(d-R_i\), no \(u-D\), no \(d-U\). There are \(n=2r+2s+4\) old vertices and
\[
 m=\frac{r(r+1)+s(s+1)}2+2rs+2r+2s+2
\]
demand edges.

**Exact price theorem.** The minimum paid hidden-bank price of this prescribed-order demand graph is
\[
             t_{\min}=rs+2r+2s-2.
 \tag{1.1}
\]

**Hall counterexample.** There is an actual attaining witness \(G_{r,s}\) with all comparison edges essential and no permitted thin-bank contraction, containing a specified set \(V_0\) of exactly \(rs\) paid grid banks, such that for every \(v_{ij}\in V_0\), the old demands that require passing through \(v_{ij}\) are **exactly**
\[
       \{L_i-R_i,\ T_j-B_j\}.
 \tag{1.2}
\]
Here "require" means every literal path (equivalently every finite literal walk) realizing that old pair goes through that physical bank; equivalently the old demand is lost when deleting both physical poles and all their incident comparisons. Thus the union of the mandatory demand labels of these \(rs\) banks has only \(r+s\) elements. For \(rs>r+s\), Hall's condition fails, even though the witness has exact optimal price. In fact the maximum bank-to-mandatory-demand matching in this witness has size \(3r+3s-2\), so its exact deficit is \(rs-r-s\).

This is a counterexample to the stronger claim about **all** minimum witnesses; it does not rule out that some other minimum witness of this same prescribed instance has the mandatory Hall property. It also does not establish that mandatory incidence is unsuitable for every possible weaker structural bound.

## 2. Actual plane witness and its normal form

Begin with an \(r\times s\) rectangular oriented grid of intersection vertices \(v_{ij}\), rows directed to the right from \(L_i\) to \(R_i\), columns directed downward from \(T_j\) to \(B_j\). In the inner rectangle, every intersection has incoming horizontal-left and vertical-above arcs, outgoing horizontal-right and vertical-below arcs. These incoming directions form one circular block and the outgoing directions the other. Split the vertex into a physical private matched pair, the entering pole receiving the left/above comparisons, its mate giving the right/below comparisons. This is the ordinary plane bimodal orientation expansion. It makes each literal forward state follow the directed grid, and the reverse states its mate-reversed graph. Every equal-or-increasing row/column reach below follows from the directions. The boundary ports of this grid are now inner ports, extended radially to the outside disk boundary in the order already specified.

In an annulus **outside the entire inner grid**, not by introducing an unrealizable remote hub across its radial spokes, draw two disjoint oriented circumferential arc paths:

* northeast arc clockwise along
\[
 T_0\longrightarrow T_1\longrightarrow\cdots\longrightarrow T_{s-1}
 \longrightarrow h_{\mathrm{NE}}
 \longrightarrow R_0\longrightarrow\cdots\longrightarrow R_{r-1};
\]
* southwest arc counterclockwise along
\[
 L_0\longrightarrow L_1\longrightarrow\cdots\longrightarrow L_{r-1}
 \longrightarrow h_{\mathrm{SW}}
 \longrightarrow B_0\longrightarrow\cdots\longrightarrow B_{s-1}.
\]

The letter at a position of the arc means its intersection with that old vertex's radial channel, at one fixed annulus depth. Each of the \(2r+2s\) old primary radials meets exactly its corresponding arc once, extends inward for inputs, outward for outputs. At each arc/radial intersection make a directed vertex; its tangential and radial directions each have one entering and one leaving arm. When all four arms exist, the two incoming arms are adjacent in circular rotation, and likewise the two outgoing arms. Split each into an actual matching bank with these input/output pole sectors. At the two start input and two end output arc intersections, only one tangential arc exists, which remains bimodal and can be split the same way. The two annular arcs lie in opposite boundary sectors (the northeast and southwest), so they are disjoint. Their intersections with the old radials are represented by these actual banks rather than crossing free ordinary wires.

At \(h_{\mathrm{NE}}\) add two radial old stubs from the corner gap between \(T_{s-1},R_0\): source \(u\) enters the hub, and the hub leaves to sink \(U\), in boundary order \(u,U\). Both incoming interfaces (tangential input arc and \(u\)) are consecutive in rotation, both outgoing interfaces (tangential output arc and \(U\)) consecutive. Split into one private matching bank. At the southwest analogous hub use private source \(d\) and sink \(D\) in boundary order \(D,d\) in the gap between \(B_0,L_{r-1}\), with the opposite tangential orientation. Again bimodal, one bank. All old terminals have a unique radial comparison attachment initially; no old is transit.

This is a plane directed graph with a **simultaneous** embedding, and every hidden state has the reference orientation and its disjoint mate-reversal orientation. The actual comparison graph after matching-bank splitting is planar by the local consecutive blocks. Thus none of the old inputs communicates with another input or any output with another output, and no self arises (the two orientations are separate). We next check its complete cross-role reach relation.

### 2.1 All demanded and forbidden pairs

A primary input \(L_i\) may enter its own row of the grid directly or follow the southwest input arc to the hub, or change to a later row \(h\ge i\) along that input arc. A primary input \(T_j\) similarly may enter its own column or a later column \(k\ge j\) via northeast input arc. The inner grid's directions increase column position when moving right and row index when moving down; changing from column to row or vice versa always respects these monotonicities.

For an input \(L_i\) reaching an output \(R_h\), the only possible core row index by its eventual right exit is at least \(i\); the northeast **output** arc can move only to larger \(R\) indices, and it cannot return to the core (the radials there are outward). So \(L_i-R_h\) iff \(i\le h\) (choose input arc or core forward switches to attain every allowed one). Symmetrically \(T_j-B_k\) iff \(j\le k\), because the southwest output arc also increases its \(B\) index. A core walk cannot leave through an input radial or traverse an output radial back inward. All input \(L_i\) can directly stay on the southwest circumferential path through its hub and output arc to every \(B_j\); all \(T_j\) can analogously go through the northeast to every \(R_i\). Thus these complete cross classes all present.

The private source \(u\) enters only its northeast hub, then can leave to \(U\) or through the northeast output arc to any \(R_i\). From that output arc it cannot enter the grid, enter the upstream input arc, or transit an old sink. Thus it has exactly these outputs, not any \(B_j\) or \(D\). Conversely the only entrances to \(U\) are its hub's input arc from all \(T_j\) and private source \(u\). The core cannot reach this upstream input arc because its \(T\) channels point inward, and the output arc points away from the hub; hence no \(L_i\) or \(d\) reaches \(U\). Symmetrically private \(d\) has exactly the outputs \(D\) and every \(B_j\), and \(D\) receives exactly all \(L_i\) and \(d\). These arguments enumerate the whole cross-role reach relation, and prove every other old pair in §1 forbidden.

### 2.2 Comparison-essentiality and contraction

There are initially
\[
 t_{\rm raw}=rs+2r+2s+2
\]
hidden banks: the core \(rs\) grid intersections, \(2r+2s\) annular radial/arc intersection banks, and the two private hub banks.

Every original straight demand \(L_i-R_i\) must follow the whole \(i\)-th row: a move along its input arc to another row strictly increases the row index; a downward core move also strictly increases row index; a move along its output arc strictly increases the row sink index. None can ever be undone. Thus every comparison on the horizontal row including its radial entrance and exit is mandatory for this demand. Similarly \(T_j-B_j\) must follow its entire column and both its radial connections, with any rightward/arc change increasing column index and unable to return. All core comparisons and primary radial comparisons are therefore individually essential for old demand support.

Every comparison of the northeast **input** arc is essential for some \(T_j-U\): the only way from an original \(T\) port to the private hub sink is along this input arc, and switching away into the grid cannot return to that hub. At the private corner its output arc is directed away. The private corner source \(u\) can reach any \(R_i\) only along the northeast **output** arc, and cannot enter the grid. Each such output-arc comparison is therefore essential for some \(u-R_i\). The southwest arcs have the same proof with \(L_i-D\) and \(d-B_j\). The private source/sink comparisons are essential for their private-pair demands. This exhausts all comparisons. Consequently the raw network is comparison-saturated in the sense that deleting any one comparison loses some demanded edge.

There are exactly four legally thin endpoint banks among the raw \(2r+2s\) primary radial/arc intersections: start input \(T_0,L_0\) has sole entering old comparison and two outgoing hidden comparisons; end output \(R_{r-1},B_{s-1}\) has two entering hidden comparisons and sole outgoing old comparison. Contracting the matching bank at each replaces its two-through routes by two comparisons from the corresponding old vertex to its actual hidden successor/predecessor poles. These are legal free comparisons (not old-old), drawn by fanning through the former matching-edge corridor in its actual rotation sector. The old terminal initially has its sole radial comparison, so the two replacements are distinct and do not duplicate a preexisting old comparison. The four contractions are on disjoint endpoint banks; for \(r,s\ge2\) the adjacent bypass and grid neighbor banks are not other such thin endpoints. No crossing is introduced.

The literal walks before and after correspond by replacing every thin transit with exactly its original two comparison incidences and matching edge, or contracting that segment; an old remains an endpoint because this transit had its unique comparison at that old on one side. Thus all old pairs preserved, no self introduced, and no old-old comparison allowed. Every replaced comparison inherits the corresponding original essential branch comparison's witness demand; every unchanged comparison inherits its original essentiality by the same walk expansion. Hence after contraction all comparisons still essential, with no newly dangling hidden vertices. Every remaining hidden bank has two comparisons on each pole: all core intersections, all nonendpoint radial/arc intersections, and the two private hubs. Thus no pole has a single comparison and **no thin contraction is available**. The resulting actual witness \(G_{r,s}\) has price
\[
 t_{\rm raw}-4=rs+2r+2s-2.
\]
This proves the upper bound in (1.1) in the strict normal form. The independent replay performs actual rotation/Euler and full literal BFS on the actual raw and contracted networks, and verifies every comparison indispensable in both.

## 3. Lower bound for every actual signed witness, including nonpure internally

We do not assume a witness attaining the prescribed pure demand graph has a global pure coloring; the following crossing arguments apply to arbitrary actual no-self plane literal networks.

Take simple literal representative paths for the \(r\) straight row demands \(P_i:L_i\to R_i^*\) and \(s\) straight col demands \(Q_j:T_j\to B_j^*\), and for the extra private-related demands specified below. Positive simple paths exist whenever a demand does. In any no-self network an old path never visits both states of the same physical bank: if it reaches \(v\) and \(v^*\), one prefix followed by the mate reversal of the other gives old self. Its simple literal version therefore projects to a simple physical bank path, with actual plane embedding upon contraction of its private matching edges.

Use this elementary switching fact throughout. Orient any two old paths input-to-output according to the two prescribed boundary roles. If they share a physical bank in the same literal state, swapping tails there yields both cross-role switched old demands. If they share the bank in opposite literal states, reverse one path by contrapositive (reverse order and mate every state) to get aligned states; swapping tails now yields an input-to-input demand (or self if those inputs agree), and an output-to-output demand (or self). These are all forbidden in the prescribed graph. Every resulting concatenated literal walk is legal and uses no old as transit; a prohibited self suffices for contradiction even if two terminal roles coincide. Therefore **all meetings of any such chosen input-output carriers must use aligned literal state**, and if either cross-role switched demand is forbidden the two carriers cannot meet at any physical bank. This argument is valid in a network with mixed signed SCCs; it does not assume a single global orientation.

### 3.1 Core price \(rs\)

The \(r\) row straight carriers are pairwise bank-disjoint: meeting of \(P_i,P_h\) for \(i<h\) would force \(L_h-R_i\), forbidden. Likewise column straights \(Q_j,Q_k\), \(j<k\), cannot meet because \(T_k-B_j\) forbidden. Every row path and every column path have four cyclically alternating old endpoints: top \(T_j\), right \(R_i\), bottom \(B_j\), left \(L_i\). Jordan separation forces them to meet at a hidden bank. Since rows pairwise disjoint and columns pairwise disjoint, any one bank can serve at most one such row/column pair. There must be at least \(rs\) distinct core banks. Choose one from each; all lie on both a row and a column straight carrier.

### 3.2 Four additional crossing classes

Take the following extra chosen demand carriers:
\[
 A_{\rm in}:T_0\to U^*,\quad
 B_{\rm out}:d\to B_{s-1}^*,\quad
 B_{\rm in}:L_0\to D^*,\quad
 A_{\rm out}:u\to R_{r-1}^*.
\]

* \(A_{\rm in}\) must meet each column straight \(Q_j\) for \(j=1,\ldots,s-1\), since the order \(T_0,T_j,U,B_j\) alternates their endpoints. It cannot meet any row straight \(P_i\), since that would force the prohibited \(L_i-U\).
* \(B_{\rm out}\) must meet each column straight \(Q_j\) for \(j=0,\ldots,s-2\). Indeed in clockwise order \(T_j,B_{s-1},B_j,d\) alternates these endpoints. It cannot meet any row straight, since \(d-R_i\) is prohibited.
* Moreover \(A_{\rm in}\) and \(B_{\rm out}\) cannot meet one another: switching would force \(d-U\), prohibited.
* \(B_{\rm in}\) must meet each row straight \(P_i\) for \(i=1,\ldots,r-1\): clockwise order \(R_i,D,L_i,L_0\) alternates endpoints. It cannot meet any column straight \(Q_j\) since \(T_j-D\) prohibited.
* \(A_{\rm out}\) must meet each row straight \(P_i\) for \(i=0,\ldots,r-2\), endpoints in order \(u,R_i,R_{r-1},L_i\) alternating. It cannot meet any column straight since \(u-B_j\) prohibited.
* The carriers \(B_{\rm in}\) and \(A_{\rm out}\) cannot meet one another: \(u-D\) prohibited.

The first two groups thus require \(2(s-1)\) distinct **col-touch** banks: within each group the touched columns are disjoint, and between the groups the two auxiliary carriers are disjoint. None of these banks lies on any row straight, so they cannot be among the \(rs\) core choices. The last two groups similarly require \(2(r-1)\) distinct **row-touch** banks, none on any column straight, so again not core choices. No col-touch bank is row-touch, because the former lies on a column and cannot lie on a row, whereas the latter lies on a row and cannot lie on a column. Thus these four groups are jointly disjoint in the counted positions. We need not assume any further intersection prohibition between two additional carriers of different touch types; the bank counts already have distinct row/column membership.

### 3.3 Two more private-only banks

Take carriers \(u\to U^*\) and \(d\to D^*\). Each must use at least one hidden bank: a direct comparison between old vertices is forbidden in B5. The \(u-U\) path cannot meet any row straight (would force \(L_i-U\)), nor any column straight (would force \(u-B_j\)). The \(d-D\) path cannot meet any row straight (would force \(d-R_i\)), nor any col straight (would force \(T_j-D\)). Thus none of their banks can be any already counted core, row-touch or col-touch bank, all of which lie on at least one straight carrier. They cannot meet each other because both switched \(u-D,d-U\) are prohibited. They require at least two additional distinct paid banks.

Adding the disjoint classes proves
\[
 t\ \ge\ rs+2(s-1)+2(r-1)+2=rs+2r+2s-2
\]
for **every** actual witness of this demand graph. This matches the strict normal-form witness of Section 2 and proves (1.1).

## 4. Exact Hall obstruction even at minimum price

Let the core grid banks of the actual constructed minimum witness \(G_{r,s}\) be \(V_0=\{v_{ij}\}\). The outer arc and hub structure does not lose those original banks under the four endpoint contractions. Its explicit directed network provides the following routes.

* Each \(L_i-R_i\) straight carrier must use all \(v_{ij}\) on row \(i\), as shown by monotonicity; each \(T_j-B_j\) straight must use all \(v_{ij}\) on column \(j\). Thus those two demands require \(v_{ij}\).
* For a strictly forward row pair \(L_i-R_h\) with \(h>i\), there are two routes: traverse the southwest input arc to row \(h\), then the straight grid row \(h\), and exit at \(R_h\); or take the straight grid row \(i\), then move along northeast **output** arc from \(R_i\) position to \(R_h\), then exit. The two visited sets of core banks are their two distinct rows, disjoint. Thus no individual core bank is required by this demand.
* For a strictly forward column pair \(T_j-B_k\) with \(k>j\) there are the analogous two routes using the northeast input arc to column \(k\) or southwest output arc from \(B_j\) to \(B_k\); their visited core bank sets are two distinct columns. Again no individual core bank required.
* Every \(L_i-B_j\) cross pair has a complete southwest arc bypass, and every \(T_j-R_i\) cross pair a complete northeast arc bypass, avoiding **all** core banks.
* Each demand involving a private boundary vertex is realizable entirely along the corresponding input/output arc to or from its private hub, or the private pair through the hub itself, again without any core bank.

These cases exhaust the stated demand matrix. Therefore the core bank mandatory label set is exactly (1.2). Deleting a core bank preserves each nonmandatory demand via the corresponding described alternative, and loses its two straight demands. The legal thin endpoint contractions change none of these reach/avoidance facts; the explicit routes just use the fused comparison instead of former two-edge transit. The same argument applies to all possible literal walks, not just the chosen shortest representative, since in this pure directed realization every input-to-output walk follows exactly the monotone directed corridors (with mate reversal for reverse old orientation) and old vertices cannot be revisited or transit.

The mandatory labels incident to the subset \(V_0\) are the \(r+s\) distinct straight demands. Its \(rs\) banks violate Hall iff \(rs>r+s\). Since the constructed witness is globally minimum price, comparison-essential and has zero legal thin contractions, this is a strict falsification **even at exact minimum price** of the earlier proposed universal mandatory Hall class.

The exact maximum cardinality of this incidence matching can also be read off. Every noncore remaining bank can be matched to a distinct nonstraight mandatory demand: northeast input radial bank at \(T_j\) for \(j>0\) to \(T_j-U\); northeast output radial at \(R_i\) for \(i<r-1\) to \(u-R_i\); southwest input at \(L_i\) for \(i>0\) to \(L_i-D\); southwest output at \(B_j\) for \(j<s-1\) to \(d-B_j\); two private hubs to their two private-pair demands. These demands require those incident radial/hub banks because the corresponding routing is forced entirely along the prescribed arc. They are all distinct and not straight demands. Thus every \(2r+2s-2\) noncore bank can be matched. In the core, the incidence (1.2) is exactly an edge of the abstract complete bipartite graph between row-straight labels and col-straight labels. Its \(rs\) edge-nodes can cover all \(r+s\) vertex-labels with distinct edge-nodes when \(r,s\ge2\): for example assign each row its column-0 edge except row 0 to column 1; for the col-0 label use row-0/col-0, for col-1 label row-1/col-1, and for col \(j\ge2\) use row-0/col-\(j\). This uses distinct core banks and covers all row/col labels. Thus maximum at least \(3r+3s-2\), and cannot exceed that because at most \(r+s\) core banks can be covered along with the \(2r+2s-2\) noncore ones. Exact number follows.

For \(r=s=3\), the instance has 16 old vertices, 44 demands, 23 raw banks and 52 raw comparisons (all individually essential). After four legal thin contractions, exact globally minimum price is **19 paid banks**, 48 comparisons all essential, no thin; the nine core banks have only six distinct mandatory demands, and the maximum bank-demand Hall matching is 16. For balanced \(r=s=k\), the mandatory Hall deficit \(k^2-2k\) is quadratic and its fractional coverage of optimal paid banks tends to zero: maximum matching \(6k-2\), minimum price \(k^2+4k-2\). This is not a singular finite obstruction or merely an artificially subdivided chain.

## 5. What the mechanism teaches

The obstruction is the possibility of providing a geometric alternate route for a large collection of demands that are already witnessed by a core crossing geometry. Those alternate routes need not be comparison-redundant: the private input/output terminal demands force the bypass arcs to remain, while preserving the monotone straight carriers and the topological crossing lower bound. Thus a minimum price bank can be indispensable to two primary paths, but many different banks can share just a small set of mandatory labels; the abundance of nonmandatory, optional pair routes essential to the geometry cannot be captured by assigning a distinct *mandatory* demand to every bank.

A weaker conjecture assigning each bank to a distinct demand having **some** actual route through it, or using derivative/image rank rather than mandatory labels, is not affected by this construction: the core has many such reachable cross pairs. One must not use the refuted Hall lemma to deduce \(t\le m\). The newly established exact relation between unsigned response and same-graph ordinary dimer generic rank offers a distinct route to the price question, not a consequence of mandatory Hall.

## 6. Exact native controls

Replay constructs the rectangular grid and the two actual annular bypass arcs by explicit pole rotations. Each primary port has a radial bank whose four arms are ordered outward radial, clockwise tangential, inward radial, counterclockwise tangential, with the appropriate missing tangential arm at the endpoints. The two corners attach their private old stubs in matching consecutive rotations. It audits the full exterior ring, actual dart rotations and Euler count, literal no-self and every demand in the complete displayed block relation (including absence of all undisplayed pairs). It independently deletes every comparison to certify loss of a demand, contracts all legally thin banks by exact rotation splicing with actual old-demand preservation audit, and repeats comparison-critical and zero-thin tests on the resulting graph. For every core bank it deletes both poles, recomputes exact literal BFS, and compares its mandatory pair labels to the displayed two straight labels; computes the independent maximum bipartite matching between all banks and mandatory old labels by augmenting paths. It also verifies all required endpoint alternation tests and every forbidden switched demand used in the lower-bound classes, so that the all-size analytic count is not inferred from an optimization solver. Native small/default summaries give exact aggregated counts and several full actual stocks, with the all-size result proved independently. The previously positive 1,121 stock discovery sample was useful motivation but is superseded by this actual parametric counterexample; it is not evidence for the falsified conjecture.

No prior literature or priority claim is necessary for this construction; it is an original ordinary B5 geometric feasibility/price calculation and Hall counterexample mechanism within the stated model.
