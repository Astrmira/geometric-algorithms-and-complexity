# Periodic segment agreement, exact local projector gap, and actual activation tradeoff

This result builds on the verified blind raw topology of the fixed N40320 stock, and on the independently acquired terminal groups. It gives an actual robust physical inequality for arbitrary legal binary words, with an explicit activation term which is not controlled here. The unconditional fixed positive promise gap remains unproved.

## 1. Actual 16-vertex physical segments and common cut intersection

There are three actual sets of relevant H cycles (13,9,10 cycles), each serving eight terminal-facing modules and eight J cubic consistency components. For each relevant cycle, start at a deterministic first c vertex belonging to its reference terminal module, traverse the actual cycle in a fixed direction and divide its vertices into contiguous segments of length 16. Check all actual memberships: every segment contains one vertex from each of its group's 16 module tags, and its first vertex belongs to the reference. There are exactly 72 segments per group (216 total). Each module's shore sign relative to the first vertex is constant across all segments of the group, even if traversal directions/order vary. Each of the eight actual J graphs in a group has its 72 edge labels indexed bijectively by these same 72 segments.

Each segment has 15 internal actual H rows; these 3240 physical rows are distinct across all segments. The paths along a segment from its first vertex to the other 15 vertices have max physical edge load 15, directly checked. This short-range alignment does not assume that an entire long H cycle has a common phase when rows are erroneous.

For each J graph, use its actual segment-coordinate edge labels and actual spanning-tree fundamental cycle equations. Since the graph is bipartite, uniform complement of an edge vector preserves cut-space membership. Its 25 independent fundamental cycle equations use the same common 72 segment coordinate names. Across eight graphs, 200 cycle equations have exact GF(2) rank 71, nullity one, in EACH of the three groups. Thus when all within-segment phase alignments are perfect and all 24 relevant J graphs obey their parity row equations, the common segment phase word in each group must be uniform. This recovers actual global phase agreement even without assuming uniformity across entire H cycles. It is not a generic rank claim.

Replay graph_nav40320_periodic_segment_projection.py (4349B, SHA256 d3ab03b422e644c6ce9beefef5d8ff9ee5a5f58a9607db276ae4487fb7dfd818); result graph_nav40320_periodic_segment_projection_result.json (5592B, SHA256 86eb02589224377d4246bff151341ba6eb8ce1eecbd881eb5d27d8b0ad354bf8). Optional --output FILE reconstructs all 216 actual segment vertex/row/label maps from the prior layered map and raw rows. No external source names enter.

## 2. Exact rational local real projector gap

For each actual J graph in one group, label the rows by the common 72 segment indices and let M_i be its unsigned edge-vertex incidence matrix (72 rows, 48 columns). Connected bipartiteness gives rank 47 over the reals; deleting one vertex column leaves a 72x47 full column rank matrix T_i. Its real column space is the same as that of M_i, and contains the all-one vector. Compute the exact rational orthogonal projector onto the orthogonal complement:

P_i = I - T_i (T_i^T T_i)^{-1} T_i^T.

Check exact inverse, symmetry, annihilation of T_i and all-ones, and trace 25; idempotence follows algebraically from the verified inverse. For one group put P=sum_{i=1}^8 P_i. Its trace is 200, and P 1=0. To certify a lower on the orthogonal-to-ones subspace, test

P + (1 1^T)/72 - alpha I

for positive definiteness, entirely by exact rational arithmetic. Multiply by a common positive integer denominator, then use fraction-free Bareiss leading-principal determinants; positivity of all leading principal minors is Sylvester's criterion. No numerical eigenestimate is used as proof.

First predeclared threshold alpha=1/2: passed group 0, correctly failed group 1 at leading pivot index 69 (numerical diagnostic min about 0.44647); no success asserted for that threshold. Conservatively test alpha=1/4 next. All three groups pass all 72 exact positive leading pivots. Common denominator bit lengths 360,375,397; maximum Bareiss pivot bit lengths 25967,27047,28655. Numerical diagnostic minima of P+11^T/72 are about 0.59916,0.44647,0.51113, but the certified common lower is only alpha=1/4.

Replay graph_nav40320_local_J_projector_gap.py (about 2408B), result graph_nav40320_local_J_projector_gap_result.json (1231B, SHA256 7ef37a6f703afe3dcae6369ad5d5024167c362f1251ddc20817296069ecc2c17). Exact input segment maps reconstructed as above. The result is finite actual spectral certification, not a generic positive lower for arbitrary groups.

## 3. Actual 48 disjoint recirculation blocks and robust activation counts

Every one of the initial 48 paired-twin z regions corresponds to exactly one H cubic 48-vertex component and one disjoint nonterminal H-cycle group. A nonterminal group consists of 144 c vertices along even cycles, feeding two actual J cubic components (96 private J vertices, 144 edges). The two J component tags alternate along every nonterminal H cycle edge.

Every z in the region has an isolated pair row z+b_C+b_D=1. Its b_C labels one edge in this H cubic component and one nonterminal H-cycle edge; its b_D labels one nonterminal H-cycle edge and exactly one exposed edge on the terminal-relevant H cycles. The nonterminal cycle vertices each have precisely one b_C and one b_D labeled incident edge. Hence the 72 b_C edges and the 72 b_D edges in the nonterminal group are each actual perfect matchings of its 144 c vertices.

Include in a block the 144 original twin rows, 72 isolated pair rows, 72 H cubic rows, 144 nonterminal H rows and 144 J cubic rows: 576 distinct owned physical rows. They involve exactly 600 distinct material labels: 96 original private twin,72 z,144 pair endpoints,48 H cubic vertices,144 nonterminal cycle vertices,96 J cubic vertices. All labels have block degree three except the 72 exposed b_D, which have degree two inside and exactly one incidence outside on a terminal-relevant H cycle. All 48 block material sets and row supports are disjoint (28800 materials,27648 rows), with 12672 rows outside. The complete actual outside incidence check confirms there is no hidden boundary besides these 3456 exposed b_D labels.

For arbitrary bits in one block let A=sum(1-z), I=sum b_C, E=sum b_D. Let P,H_C,H_D denote the sums of signed integer residual count-minus-one on its 72 pair rows and the two 72-row nonterminal matchings. If C is the total selected among the 144 nonterminal cycle vertices, exact physical count sums give

P=I+E-A,   H_C=C+I-72,   H_D=C+E-72.

Hence 2E-A=P+H_D-H_C, so

|2E-A| <= L1(pair rows)+L1(nonterminal H rows).

This holds for arbitrary physical Boolean words, including dirty local regions. For exact local block all residuals vanish so E=I=A/2; exact H cubic rows also imply I is divisible by three, hence A is divisible by six. No conclusion A=0 follows. Summing all block row counts gives |3 W_block - E -576|<=L1(block), where W_block includes all its materials including exposed b_D, because those are the only within-block degree-two labels. These count constraints and charges do not rely on individual row-XOR equality witnesses.

Replay graph_nav40320_recirculation_blocks.py (4325B SHA256 71ac6833e7cc599f2c81de953c27050ba193a66be7a4ce5c4ec42bde85891110), result graph_nav40320_recirculation_blocks_result.json (485B SHA256 8c82b3922a69ad5fb0960cdd80694bef48166ea98ba7494ac2d712d97e5a783b). Optional --output FILE emits exact 48 block material arrays and row owner sets, exposed b_D IDs and all constituent actual graph components. Block-map hash d0d5dfef3569ddc2dc0a2d127c22fbafcce6fcc732cf9134c5f2ba1428f988b0.

## 4. Robust physical terminal inequality for arbitrary legal words

Let x be any legal Boolean material word, D its even-count parity-defect count. Let E_total denote its true integer L1 row residual; legality gives E_total=n0+n2+2n3<=2D. Write A for total z activation over all 48 actual blocks. Let E_block denote the L1 residual on their pair and nonterminal H matching rows, E_H the L1 residual on terminal-relevant H rows, E_J the L1 residual on the 24 relevant J components, E_T the L1 residual on the terminal/isolated J four-row supports. These physical row scopes are disjoint.

For each actual segment s let p_s be x on its first reference c vertex. Call a segment dirty if any internal H row has b_D=1 or is non-one. If clean, its c bits exactly agree with the affine shore-aligned p_s on all 16 module tags (adjacent c complementary along every internal row). Even in dirty segments take p_s to be the true first bit, no parity assumption. Let delta be number of dirty segments. Each internal row belongs to only one segment, and each exposed b_D occurs on exactly one outside H edge, so

delta <= B_D_total + Q_H <= B_D_total + E_H.

From the disjoint block count identities, B_D_total <= A/2 + E_block/2. Therefore delta <= A/2+E_block/2+E_H. Across the eight J consistency modules of each group, at most eight labels per dirty segment can disagree with their aligned p vector. For the one chosen terminal module of each group, at most one label per dirty segment disagrees.

For a J component i, let c_i be its actual physical edge-label vector in common segment order; its true signed count residual vector is r_i=M_i x_internal+c_i-1. Because P_i annihilates M_i and 1, P_i c_i=P_i r_i. The aligned ideal edge-label vector is p or 1-p as determined by the verified module sign. Hence

||P_i p||² <= 2(||r_i||² + m_i),

where m_i counts its physical labels disagreeing with this ideal. The inequality uses orthogonal contraction and ||a+b||²<=2(||a||²+||b||²), with the sign reversal harmless since P_i1=0. Sum over eight J graphs of a group, then use the certified alpha lower:

alpha * ||p-mean(p)||² <= 2 sum_i (||r_i||² + m_i).

For a binary vector of length72 with minority count m, ||p-mean||²=m(1-m/72)>=m/2; and row residual squared is at most twice absolute residual. Summed over three groups with alpha=1/4, total phase minority count m_total satisfies

m_total <= 32 E_J + 16 M_J <= 32 E_J +128 delta.

Choose the majority phase in each of the three groups. There is an actual terminal group whose three module signs all give expected c=1, because all eight sign triples occur. Each of its three modules has at most m_group+delta_group actual c bits different from one (one label per segment). Thus at least 72-m_total-delta of its 72 actual terminal rows have all three associated upstream c bits equal one. In each such terminal row's four-row physical support (three isolated J rows c+d+d'=1 and the terminal row d1+d2+d3=1), at least one count is non-one: otherwise c=1 forces all d=d'=0, contradicting the terminal count. The supports are disjoint. The conclusion is valid even if the terminal K pairs are dirty or their menus are arbitrary. Hence

72 <= E_T + m_total + delta
   <= E_T +32 E_J +129 delta
   <= E_T +32 E_J +(129/2) A +(129/2) E_block +129 E_H
   <= (129/2) A +129 E_total
   <= (129/2) A +258 D.

This is a genuine unconditional finite inequality for any legal original word, using actual physical segment/projector/count certificates, not a bound restricted to the odd chart or clean exact local menus. It becomes useful as a D lower only if activation A is adequately controlled by another argument. It is not itself a fixed-gap proof; large A is an explicit unhandled regime. No extrapolation of the local alpha or topology to all growing lifts is claimed.

## 5. Further scalar full count model still feasible (method limitation)

The actual terminal H graph on module tags reduces to a 16-tag cycle per group, with 16 distinct recirculation blocks as edge labels, each tag-pair/block type repeated exactly 72 physical edges. Across the three groups this is 48 distinct blocks. Hence exact aggregate counts satisfy C_u+C_v+B_D(block)=72 at every tag-pair edge. For exact local blocks use B_D=A/2 where A belongs to its actual first twin menu and is divisible by six. Each J cubic C_t is divisible by three. For terminal module t, paired K activation A'_t belongs to its actual menu, and its terminal selected count D_t=A'_t-C_t is in [0,72] and divisible by three from its terminal K cubic row counts. Every terminal triple group requires sum D_t=72.

Scale all C and D counts by three, and use discrete choices A/6, A'/3. This gives an actual small aggregate integer feasibility model (210 variables, 128 equalities, 24 inequalities). An exact integer assignment found by SciPy MILP is validated directly against every integer constraint and bound: all 48 A=0, 32 C=36, eight each C=0 and72; 20 terminal paired K masks active count72 and four active count0. Thus the count-only model is feasible and cannot by itself produce a nonzero lower: it omits actual local J cut coherence, which is crucial above. This witness is only aggregate counts, not a physical solution or a near word.

Replay graph_nav40320_full_aggregate_feasibility.py (3685B SHA256 01dc868c78ca0c9843d9142308b4e5961b492c013ad7450dd8d08468d9ddbf31), result graph_nav40320_full_aggregate_feasibility_result.json (5613B SHA256 12702af69a703e1032799a4ff852617c29ddeded6758876b7978452be609c0a2). No positive lower from infeasibility is asserted; the feasible integer witness, checked exactly, is a clean method boundary.

## Scope and next missing theorem

The present fixed actual stock reveals a blind, physically checkable sequence: short periodic segment alignment, common cut intersection, exact local real agreement gap, and disjoint terminal contradiction supports. This avoids relying on a near word's membership in its global odd affine chart. The remaining hard question is a robust charge for total activation A or a replacement argument in that regime; neither local paired menus nor scalar aggregates force A=0. All computations are finite actual raw-only controls. No fixed positive global promise gap, native asymptotic guarantee, arbitrary solver lower or universal NP inclusion is asserted.
