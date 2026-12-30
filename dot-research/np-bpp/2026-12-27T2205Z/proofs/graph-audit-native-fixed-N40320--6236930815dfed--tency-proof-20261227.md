# Full actual layered count network and terminal-facing topology of fixed N40320

This is a source-free physical extraction from one already independently verified actual raw inventory. It does not infer compiler/source labels, and no target word is used. All original rows are assigned to actual ownership layers exactly once.

## 1. Layer extraction

Begin with actual material GF(2) homogeneous zero-readout class Z (3456 materials, every odd-origin offset one). For each raw row incident to a member z of Z, there is exactly one such member; use the other two materials as endpoints of an edge labeled z. These 10368 rows form graph layer E0: 96 connected cubic bipartite graphs each with 48 material vertices and 72 edges (6912 rows), plus 3456 isolated edges. Each z labels two edges in distinct cubic components and one isolated edge; the cubic component pairing has 48 pairs of components with 72 shared labels each, previously completely enumerated. The isolated edges have 6912 distinct endpoints B.

Each material in B occurs in exactly two additional original rows. Each such row has exactly one B endpoint and two other material labels, so view those rows as edges of graph H=E1 labeled by B. There are 13824 such rows; H has 12672 vertices, with 10368 degree-two and 2304 degree-three vertices. All 491 components are bipartite: 48 cubic components on 48 vertices each, and 443 even cycles of lengths 4 through 352. Every B label occurs on two edges of distinct components. Exactly 3456 labels are of type (degree2,degree2) and 3456 of type (degree2,degree3), and every isolated E0 edge pairs one label of each type.

Each degree-two H vertex c occurs in one further row. Every such row has exactly one such c and two new material vertices. View these 10368 rows as a new edge graph J=E2. J has 9216 vertices: 120 connected cubic bipartite components of size48 (8640 edges) and 1728 isolated edges (1728 rows). The cubic J vertices have no earlier or later incident rows beyond their own three edges. The 3456 isolated J endpoints form label set D.

There are 5760 physical rows remaining after removing E0,E1,E2. Of these, 5184 have exactly one D label and two new material endpoints, giving graph K=E3. K consists of 72 connected cubic bipartite components, each 48 vertices/72 edges, hence 3456 vertices. The last 576 physical rows each have three D labels, all distinct across the terminal rows: exactly 1728 terminal labels occur once. Each terminal label appears on exactly one K edge plus its one terminal row; every other D label appears on two K edges. The 1728 isolated J rows each pair exactly one terminal and one nonterminal D label, together with its H-cycle boundary c.

Every nonterminal D label connects two distinct K components via its two edge occurrences. The 48 involved K components partition into 24 pairs, each with exactly 72 shared nonterminal labels (no loops or extra neighbors). The remaining 24 K components have only terminal labels, 72 each. Their terminal rows partition into eight groups of 72 physical triples, each group using one terminal label from each of a fixed triple of distinct K components. These eight triples of K component IDs are disjoint.

All four graph layers are actually bipartite, with physical endpoints, edge-label ownership and row ID incidence checked. The partition of physical row IDs has cardinalities

10368 + 13824 + 10368 + 5184 + 576 = 40320.

Every original row appears once, exactly. No asserted source semantic or arbitrary given module labels enter the extraction. This structural recognition may be useful for exact or robust local region response algorithms; the existence of the layered topology does not make every boundary choice uniform or feasible.

## 2. Terminal count transfer and local congruence

Each isolated J row contains c (an H-cycle vertex), one terminal endpoint bit d and one nonterminal endpoint bit d'. If this row is exact, then d=1-c-d' as an integer, with c+d'<=1. A terminal triple of three distinct d labels, when its three isolated J rows and the terminal row are exact, gives the true six-upstream-bit count

sum_{i=1}^3 (c_i+d'_i)=2, with each (c_i+d'_i)<=1.

This is an actual physical count implication, not merely a parity relation or a source clause parser. Each terminal d appears in one such isolated row and one terminal triple, so these four-row implication supports are disjoint across distinct terminal triples. A violation of its combined count/pair-cap condition therefore implies at least one non-one row in that owned support. The other incident K row with each d remains separately owned and must not be ignored.

In any cubic graph component of layers E0,E1,E2,E3, with edge labels b, exact row counts x_u+x_v+b=1 imply 3 sum_internal x + sum_edges b = |edges|=72. Thus sum_edges b≡0 modulo three. Every even-cycle component of H similarly gives 2 sum_internal x + sum_edges b = |edges|, and a modulo-two condition. Without exact local counts, a violation of a component congruence forces at least one true non-one physical row within that component. Since row ownership is disjoint, these violated component conditions can be counted additively. Label incidence multiplicity is real, including repeated labels if any. These are legitimate robust necessary count certificates; no positive global congruence lower is inferred.

## 3. Exact GF(3) affine consistency, negative gap diagnostic

A direct raw GF(3) sparse/dense affine rank run tested A x=1, not only the homogeneous rank: consistent, rank39872, dimension448. This does not give binary feasibility. Independently, use the verified blind 1680-by-1680 equitable quotient from the prior exact rational-chart result. Solve its actual row equations over GF(3) by exact elimination, obtaining affine rank1232 and a particular solution with quotient residue counts 0:868,1:533,2:279. Repeat according to the verified material fibers. Every one of the 40320 raw physical rows is independently checked to sum to one modulo three; full raw residue counts 0:20832,1:12792,2:6696. Thus a direct modular affine inconsistency certificate is impossible on this stock. No fixed-gap conclusion, and the raw exact Boolean NO remains separate.

The replay does not publish any known Boolean solution. The above is a newly computed ternary field solution on a raw-only quotient.

## 4. Portable replay

`graph_nav40320_layered_count_topology.py` (6256 bytes, SHA256 ad94f7b805ed4d919daa94fb44dceb0fb63d69e4b9bce060ed0654fce8fee973). Inputs raw JSON, known actual raw-derived alias JSON, and the decoded blind equitable quotient map. Optional --output FILE emits explicit layer edge lists (actual row ID, endpoint material IDs, label material ID), connected graph components with bipartition vertex sets, all terminal row IDs, and their eight actual component groups. These data may be reconstructed mechanically from the raw inputs; no hidden semantic side file is required.

`graph_nav40320_layered_count_topology_result.json` (2645 bytes, SHA256 b9e783a213a227357617ffafa69ea0e8e555c1880f5c73f34b1b64f006422b22) records all distributions and actual row ownership checks. Layer edge hash 7bec55383fb73240ec3b8885f75579aa758229171a088c843d1f82b677c2befd; terminal row hash 2748541d519574774206ebee33975ebaa7c499b7469278aaafbcdbacf7a64239. Raw SHA256 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e.

The extraction is a finite actual raw result and the local implications are fully conditional on actual physical counts. No native high-girth asymptotic proof, fixed positive global gap or universal NP inclusion is asserted.
