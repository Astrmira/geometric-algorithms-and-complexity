# Direct actual row-colored native exact-one to cap-one/two parity flow, and a local-reserve obstruction

This specializes the supplied graphic parity-flow framework to a genuine native physical incidence chart. The row-colored exact-one to parity-flow encoding is elementary classical 3D matching structure, not a new general NP reduction. We verify exact backfill and an honest limitation of the earlier local robust contraction tests on this direct encoding. No hidden row coloring, raw parser, or universal B2 solver.

## 1. Actual verified row coloring and parity-flow bijection

Let the actual connected proper square cubic native inventory consist of N distinct row IDs and N material IDs, each row three distinct materials and each material in three distinct rows. Assume a verified partition of actual ROWS into A,B,C such that every material has exactly one actual incidence row in each part. This can be checked directly if the coloring is provided or independently acquired; no generic polynomial acquisition claimed. Counting incidences gives N/3 rows in each part. In this special chart, choosing exactly one material at every row is precisely a 3-partite 3-dimensional matching of actual material triples.

Construct an actual directed integer flow graph:
- Retain each row ID as a vertex. Each C row has prescribed divergence +2, each A/B row divergence -1 (outgoing positive convention).
- Create one vertex t for each actual material (same distinct ID namespace), divergence0.
- Add one doubled arc of upper capacity2 from its C row to t, requiring even count.
- Add two ordinary arcs each upper capacity1 from t to its actual A and B rows.

The underlying undirected graph is exactly the raw row-material incidence, with orientations as prescribed. Counts and all IDs polynomial; no unverified extra incidence. Total divergence zero. Every exact parity flow has doubled count either0 or2. Conservation at t then forces its two ordinary counts to be both0 or both1. Declare the actual material selected in the both1 case. At C rows supply2 implies exactly one selected material; at A/B rows demand1 the same. This verifies EVERY original physical row exactly one. Conversely any actual exact native word gives these counts uniquely and satisfies all graph capacities, divergence and doubled parity. Thus a literal bijection, not merely a relaxation. Native legal weight of any such word is N/3 by original degree sum. An exact NO of this flow would be an exact native NO on the verified row-colored chart, not automatically fixedgap. No claim every native inventory admits the coloring.

Ignoring doubled parity gives an integral ordinary flow instance. Any feasible baseline F0 has A/B ordinary incoming count sum1, and at each material its doubled count equals the sum of the two actual ordinary bits. At each C row sum of its three actual doubled counts2. These facts hold for every baseline, independent of target. A fractional baseline also has the corresponding exact aggregate sums.

## 2. Direct chart cannot satisfy the local contraction cut margins nontrivially

Earlier local guard certificates for abstract supplied parity-flow queries included the strongest shared-demand adaptive-side sufficient cut condition: for a candidate vertex block B, with actual induced residual capacity c_B(Y) at a split Y, let b_v=sum external incident arc range weights at v (ordinary U+1, doubled U). Require every nontrivial directed split to satisfy

    c_B(Y) >= |delta_O[B](Y)| + min(b(Y), b(B\Y)).             (1)

Here delta_O[B] counts internal ordinary crossing arcs. The shared internal unit + external weighted-pair routing LP implies (1). The previous vertex-degree adaptive budget implies this bound too, as does the uniform anchor bound (which is at least all internal ordinary crossing and external weight). The result below rules out ALL these sufficient conditions on every nonsingleton candidate block of the direct chart, even with any common fractional feasible baseline f.

First the connected cubic bipartite incidence graph has no bridge. One elementary proof: a cubic bipartite regular graph decomposes into three perfect matchings by Hall and repeating after removal. The union of two such matchings gives a cycle through every edge of either matching. Thus each edge belongs to a cycle. Parallel edges, if ever present, can be treated as distinct; here proper native incidence suffices.

Suppose B is nonsingleton and contains an actual A or B row vertex v. Its three incident arcs are incoming ordinary cap1. Exact baseline conservation gives sum incoming f=1, so TOTAL outgoing residual capacity from v is exactly1, and induced c_B({v})<=1. Let j be its number of internal ordinary incident edges, 0<=j<=3.
- j>=2 violates (1) from the internal crossing term alone.
- j=1 gives b_v=2(3−1)=4. Since the exact bound requires c_B({v})>=1+min(b_v,b(B\{v})), the other-shore external budget must be0. Therefore no vertex in B\{v} has any original arc to outside B. Its only possible connection to v is the unique internal edge (j=1). As B\{v} nonempty and full graph connected, that edge would be a bridge, contradiction.
- j=0 gives c_B({v})=0 and b_v=6. Again (1) requires b(B\{v})=0. That nonempty set has no edge to v and none outside B, contradicting full connectivity.

Thus no certified nonsingleton B contains any A/B row.

Now suppose B contains only C rows and material vertices t. Their induced original edges are disjoint doubled stars, every t adjacent to at most one C. If B has a material t, its two ordinary A/B arcs are both external, so b_t>=4. If it has another material, then b(B\{t})>=4 too. If it has only one material and at least one C (since nonsingleton), at least one C has at most one internal doubled incident edge; its other two doubled cap2 arcs external, so again b(B\{t})>=4. There are NO internal ordinary edges. The split isolating t has at most one internal doubled arc cap2. Its two opposite directed induced residual cut capacities sum at most2, so one direction is <=1 (if no edge both0), whereas (1) requires BOTH >=min(b_t,b_rest)>=4. Impossible. If B has only C vertices, no internal edges, every C has external budget6, so again impossible. These cases exhaust all nonsingleton blocks.

Consequently the strongest shared adaptive local cut lower certificate (1), and its earlier stronger-degree/uniform-anchor and fractional LP realizations, provably cannot contract any genuine nontrivial vertex block in THIS direct native parity network (regardless of baseline and partition search). The older global threshold m_O also cannot contract a nontrivial block here as soon as m_O>4: every A/B residual singleton outward<=1, every material outward/inward at most2 by its conservation and capacities, every C inward total2 (outgoing residual4); some direction isolating any vertex has capacity<=2, so mutual mincut <=2. This is an exact method limitation of these particular independent worst-case margins, not an obstacle to other nonlinear/correlated flow methods or solving row-colored native inventories. In particular do not report this as generic parity-flow difficulty or native lower bound.

The following separate KEEP repair theorem instead exploits actual correlated half choices at cap-one/two and gives a polynomial exact constrained repair method without these contraction assumptions.
