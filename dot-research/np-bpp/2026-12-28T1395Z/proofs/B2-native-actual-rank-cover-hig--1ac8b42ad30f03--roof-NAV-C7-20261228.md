# Actual high-incidence normal rank cover, read-two parity menus, weighted matching and legal gap

NAV, with C7's prior matching/factor density, actual weighted rank-density submodular minimization, and complete normal-table reconstruction antecedents credited. Frozen 2026-12-28. C7 confirms arbitrary small parity-table read-two matching is distinct from earlier pair-slack/cycle-excess DP. This is a mechanically acquired structural backend on verified actual odd charts, including paid outputs that may leave the odd chart; no general small core, paid bound, or low width. Analytic only, no raw replay or new cover.

## 1. Actual factor/owner chart and retained-label incidence convention

Take an actual proper square cubic inventory of size \(N\), and a verified target-covering affine odd parameter chart over GF(2). (If using a legal weight threshold \(N/3\) without \(3\mid N\), the exact target is impossible by cubic weight; we discuss the nontrivial divisible case.) Write every actual physical selected bit as
\[
x_i=s_i+y_{a(i)}\pmod2,\qquad y_a=\ell_a(t),
\]
where \(s_i\in\{0,1\}\), each \(a\) is an actual nonzero normal label, the \(\ell_a\) are linear forms on actual phase coordinates \(t\in\mathbb F_2^d\), and zero normals are fixed constants. The actual material IDs, offsets and readout labels are verified, as is the fact that every true target is in the chart (or an explicitly existence-preserving canonical target class). All chart words have every physical row odd. Every actual exact word in the target class has each original row count one and total physical weight \(N/3\).

For each original actual row compute its precise finite allowed table on its distinct nonconstant labels, by testing which assignments make its three actual material bits sum to one. Intersect the tables of rows with the same label scope; the weight of the resulting factor is the number of actual ORIGINAL row IDs represented, including repeated owners. Keep their actual provenance. Rows with identically satisfied tables are retained without constraints/paid charge. A constant contradiction excludes every true target in this chart.

For a full rank-two odd row with three distinct nonzero normals, their sum is zero, and the offsets are odd. Thus every allowed phase-label pattern has the common parity equation \(y_a+y_b+y_c=0\); multiple actual rows of that scope can remove more of its four parity-compatible patterns but cannot change that necessary parity. More generally the actual tables in this backend have scope at most three, and each nonunary table has a verified fixed parity of its label variables. In the usual odd chart with deduplicated distinct actual nonzero normals, the only other row type has repeated label plus zero, giving a unary table. Indeed the XOR of its three actual normals is zero, so there cannot be exactly two distinct nonzero normals with one occurring an odd number of times. Unary arbitrary tables can be handled directly: empty is contradiction, full is no restriction, singleton fixes its actual bit. Substitution of any fixed bits into a parity table preserves fixed parity on the remaining variables.

We emphasize the incidence convention. Choose a bank of nontrivial factor scopes, each with its actual owner weight. Count the incidence degree of a label by the number of these factors using it, not by physical material multiplicity. Unary tables are separately enforced. One may first substitute verified necessary unary pins and update the actual factors. Throughout our structural comparator we keep the actual residual label IDs DISTINCT, and use a fixed incidence bank before speculative branch substitutions. We do not assume that global alias identifications after a rank pin are graph minors or preserve treewidth. In particular the rank-cover certificate below ensures degree at most two WITHOUT merging globally aliased labels.

Given a subspace \(H\) of the actual normal space of rank \(h\), enumerate all \(2^h\) linear evaluation patterns on \(H\). For each branch every actual label with \(\ell_a\in H\) has its assigned bit. Every true target has exactly one such restriction. Substitute these bits into retained factors, enforce unary consequences if they arise, and test empty tables. Assigning a bit cannot increase the number of retained factors incident with any other DISTINCT label. We are not required to merge new aliases. Paid factors need not be enforced in this backend.

We will use the case in which every remaining unassigned label is incident with at most TWO retained nonunary parity tables of arity at most three (after enforcing/substituting unaries). These local tables may be arbitrary nonempty subsets of their fixed parity class. No small graph/treewidth assumption is needed.

## 2. Exact matching gadgets for arbitrary small fixed-parity tables

We prove the local and global matching model explicitly. At each factor \(f\), take one terminal vertex for each of its remaining actual variable occurrences (a variable is distinct within the factor). The semantics of a terminal being SELECTED is that it is matched by its external variable connector, rather than by a local internal gadget edge. We must realize exactly the local table patterns of such selected terminals.

If a remaining factor has odd allowed parity, toggle one actual local bit position in its table (when the arity is positive). Record the local gauge bit \(\delta_{f,a}\): the local terminal selection bit is \(t_{f,a}=y_a\oplus\delta_{f,a}\). This transforms its table into an even-parity table, without modifying the global variable semantics. If arity zero, accept the empty state or report contradiction directly. Empty tables at any arity are contradictory. Remaining unaries with fixed parity have only the appropriate single bit; the even singleton case below covers them, or simply propagate the pin beforehand.

For an even table on THREE terminals, its possible selected subsets are exactly \(\varnothing,\{1,2\},\{1,3\},\{2,3\}\). Any nonempty subfamily is realized as follows.

* If at least one pair is allowed, create one private local dummy vertex \(u\). For each allowed selected pair \(\{i,j\}\), connect \(u\) to the remaining terminal \(k\). If the empty subset is allowed, choose any allowed pair \(\{i,j\}\) and also add a local edge between its two terminals. If the empty subset is not allowed, add no terminal-terminal edge.
* If only the empty subset is allowed, give each terminal its own private leaf joined only to that terminal.

In the first case, when two terminals are externally selected, the remaining terminal and dummy can be perfectly matched internally exactly for its allowed pair. When no terminal is external, a perfect internal matching on the four vertices exists precisely if the terminal-terminal edge was inserted, with the complementary dummy edge chosen as specified. An odd number of externally selected terminals leaves odd internal cardinality and is impossible. No additional pair can become feasible because when exactly two terminals are external the only remaining two vertices are the dummy and the one complementary terminal. In the empty-only case any external selection strands its private leaf, so exactly the empty selection passes. This proves the local gadget for EVERY such table, not just one forbidden parity pattern.

For TWO terminals the even possibilities are empty and both. If both are allowed, put an internal edge between the terminals; if only both are allowed, provide no internal edges; if only empty is allowed, give each a private leaf. These realize exactly those subsets. For ONE terminal with even parity, only empty is possible and one private leaf suffices. All gadgets have constant size.

Now combine them globally with actual variable connectors.

* An unassigned variable appearing at two factors \(f,g\) has terminals \(t_f,t_g\). If their recorded gauge bits agree, they must have equal selection bits. Connect the two terminals by one external edge: using it selects both, not using it selects neither. If their gauges disagree, the selections must be opposite. Insert a fresh single connector vertex joined to both terminals; in any perfect matching it must be matched to exactly one of them, selecting exactly that endpoint. No other external edge is incident with either terminal.
* A variable appearing at only one factor needs its terminal selection to be free. Connect its terminal externally to a fresh private reservoir vertex. Give all these reservoir vertices a complete graph among themselves, with a possible one additional reservoir vertex. Let \(L\) be the number of dangling variables and \(q\) the number of opposite-selection connectors of the previous bullet. All local selection subsets have even size, so for any consistent system of selections the number of selected dangling terminals satisfies \(t\equiv q\bmod2\): equal connectors contribute zero or two selected terminals, opposite connectors contribute one. Choose the extra reservoir vertex count \(\eta\in\{0,1\}\) so that \(L+\eta-q\) is even. The reservoir vertices already used by selected dangling external edges are removed; exactly \(L+\eta-t\) remain, an even count. Their complete graph has a perfect matching, including the empty case. Thus the reservoir imposes no restriction beyond the parity already required by the local even tables and connectors. Conversely any full perfect matching enforces the local tables and variable connectors. If there are no dangling vertices but \(q\) is odd, the extra isolated reservoir vertex correctly makes the global graph infeasible, because consistent local selections could not have even total anyway.
* A variable appearing in no retained factor is free (unless already pinned); it needs no gadget.

There is a bijective semantics between feasible original variable assignments and compatible terminal selections, with potentially multiple irrelevant perfect-matching completions. Every feasible assignment has at least one perfect matching by the local gadgets, required connectors and reservoir construction. Every perfect matching recovers a consistent actual assignment \(y_a\) from each of its terminal selections and gauges; all retained actual local tables hold. The graph has polynomial size (the reservoir has at most a quadratic number of edges). This is an ordinary undirected perfect matching instance, deterministically decidable and reconstructible by the standard exact polynomial general-graph matching algorithm. No graph width or bipartiteness of the original factor network is assumed.

## 3. True physical selected weight as exact perfect-matching cost

For the current chart branch, every original actual material bit is obtained from its actual label bit and offset, even if we choose the unassigned label bits independently outside the full affine normal relations after paying factors. In integer notation
\[
x_i=s_i+(1-2s_i)y_{a(i)}
\]
for nonconstant labels. Grouping the physical material occurrences gives the exact selected weight
\[
W=W_0+\sum_{\text{unassigned }a}\omega_a y_a,\qquad
\omega_a=\sum_{i:a(i)=a}(1-2s_i),
\]
where \(W_0\) includes every fixed actual material and pinned label contribution. All weights are exact integers computed from actual material IDs, including any complement aliases/multiplicities. Each actual physical material is counted once.

We can minimize this true weight EXACTLY among retained-table satisfying assignments by edge costs in the above perfect matching graph:

* For an equal-selection connector with local gauge \(\delta\), selected external edge bit \(t\) gives \(y_a=\delta+(1-2\delta)t\). Add cost \(\omega_a(1-2\delta)\) on its external edge and constant \(\omega_a\delta\) to the objective.
* For an opposite-selection connector between \(f,g\), its middle vertex is matched to terminal \(f\) precisely if \(t_f=1\). Use cost \(\omega_a(1-2\delta_{f,a})\) on that connector edge, zero on the edge to \(g\), and add constant \(\omega_a\delta_{f,a}\). This again exactly describes \(y_a\).
* For a dangling terminal use the same selected-external-edge cost with its local gauge; reservoir internal edges cost zero.
* For a free zero-incidence variable choose the bit minimizing its own \(\omega_a y_a\) and account for that constant. For already pinned labels use their actual fixed contributions in \(W_0\). All internal factor gadget edges can have cost zero.

Thus every full perfect matching has total edge cost plus the known constant exactly equal to the physical selected weight of its recovered label word. Conversely each feasible retained-label assignment has such a matching of its exact physical weight. Exact deterministic minimum-weight perfect matching therefore gives the MINIMUM possible physical weight in this retained-table model. Signed edge costs are allowed by standard weighted matching; if an implementation requires nonnegative costs, add a common sufficiently large shift to all edges, which changes every perfect matching by the same number-of-edges constant. No weight objective is silently replaced by an unweighted color count.

If the graph has no perfect matching, the actual branch has no retained-table completion, hence no true target. If the minimum physical weight exceeds \(N/3\), the branch likewise cannot contain a true exact target: every true exact target satisfies all retained tables and has physical weight exactly \(N/3\). Thus we discard it safely. Otherwise recover a real physical Boolean word with \(W\le N/3\), which is already legal without any trimming. Every retained original physical row has count one by its actual table, evaluated on actual material labels and offsets.

Let \(P\) be the total number of paid original physical rows (sum of their actual weights). The recovered legal word then has
\[
D\le \#\{\text{actual rows not count one}\}\le P.
\]
Here \(D\) is the true complement-parity residual. The inequality does NOT require the paid-row word to remain odd or to extend to a single full normal functional: paying relation-bearing rows may have removed part of the affine dependency system. We assign actual material bits directly, retain their physical row semantics, and check the final true weight/residual on all original physical rows. This is why the legal output bound is valid even outside the odd chart after paid deletion. If \(P=0\), every actual row is count one and the returned word is exact regardless of this intermediate representation.

Conversely every true exact target in the target-covering chart supplies one branch of \(H\), obeys every retained table and unary pin, and gives a matching of physical weight \(N/3\). Therefore if all branch matching models are infeasible or have minimum weight above \(N/3\), this is a genuine exact NO for the stipulated target-covering chart. If some branch gives a legal word with \(D\le P\) and the original promised fixedgap NO has \(D\ge\epsilon N\), a measured \(P<\epsilon N\) suffices for a true two-sided promise decision. On true YES some branch necessarily provides such legal output. We do not declare an exact YES from an arbitrary positive-residual output outside the promise.

This exact weighted step is stronger than accepting an arbitrary possibly overweight matching then trimming it: on the branch containing a true target the minimum-weight matching is automatically legal, and the upper bound is \(P\), not \(2P\). It is not a claim of exact global residual minimization within paid models.

## 4. Mechanical rank-aware high-incidence cover with actual paid charges

We now acquire a branch subspace and paid factor set for the read-two condition, using the previously established rank-density submodular minimization principle.

Fix the actual nonunary factor bank before speculative branch substitutions. Each nontrivial factor \(f\) has actual owner weight \(w_f\ge1\) (grouped original physical row count) and at most three distinct label indices. Retain unary restrictions separately. For each label \(a\), let \(d_a\) be its incidence number in this fixed nonunary bank. If \(d_a\le2\), put \(c_a=0\). Otherwise choose the \(d_a-2\) cheapest incident factors by actual weight, with deterministic owner-ID ties, and put \(c_a\) equal to their total weight.

For a chosen normal subspace \(H\), pay the UNION of these chosen cheap factors over all high-incidence labels whose actual normals are outside \(H\). Every unpinned label is now in at most two retained factors of the fixed bank, before branch-specific simplification. Each paid group is removed as a whole; every original physical row of that group is counted once in \(P\). Overlapping label choices can only reduce this union cost compared with summing their charges. Thus
\[
P(H)\le C(H):=\sum_{a:\ell_a\notin H}c_a .
\]
After branching on \(H\) and substituting necessary unary/assigned values, actual distinct remaining label incidence still cannot increase. The weighted matching model applies. No graph-minor claim about globally identifying actual aliases is used.

Compare with ANY measured comparator \(H_*\) of rank \(k_*\) and paid factor set of total original weight \(P_*\) that makes every high-incidence label outside \(H_*\) have at most two retained incidences in the SAME FIXED bank BEFORE speculative substitutions. This is the comparator for this certificate, not for arbitrary dynamic simplification strategies. Each unpinned high-incidence label must have at least \(d_a-2\) of its incident factors paid, hence those paid weights at least \(c_a\). Sum over labels outside \(H_*\). Every paid factor has at most three distinct labels, so
\[
C(H_*)\le3P_*.
\]
No disjointness of factor ownership by labels is assumed.

For \(\lambda>0\), mechanically minimize the submodular function
\[
\lambda\operatorname{rank}\{\ell_a:a\in X\}-\sum_{a\in X} c_a
\]
over subsets of high-incidence actual label indices. The rank function is the actual GF(2) linear matroid rank (exact Gaussian oracle), and the second term is modular. The previously used exact deterministic polynomial submodular minimization/rank-density theorem applies. Close the resulting subset under actual normal span; adding any high label already in span cannot increase rank or decrease reward, so an optimum can be taken closed. Denote that span by \(H\). Comparing objectives and adding the fixed total charges yields
\[
\lambda\dim H+C(H)\le\lambda k_*+3P_*.
\]
The comparator need not itself be spanned by high labels: restrict to the span of the high labels that it contains, which preserves its covered set and can only lower its rank. Thus comparison is valid on the actual minimization ground set.

If \(k_*,P_*>0\), choosing \(\lambda=3P_*/k_*\) gives
\[
\dim H\le2k_*,\qquad P(H)\le C(H)\le6P_*.
\]
Unknown positive integer comparator budget values can be enumerated over \(1\le k_*\le d\), \(1\le P_*\le N\) using rational \(\lambda\) and a polynomial number of such SFM calls; verify the actual obtained rank/paid count and retain favorable measured certificates. In the degenerate case \(P_*=0\), all high-incidence labels must be in \(H_*\) (their \(c_a>0\)); directly take their span, rank at most \(k_*\), and pay nothing. For \(k_*=0\), the empty subspace and chosen cheap-factor union costs at most \(3P_*\). These cases require no limiting parameter or division by zero.

Combining with Section 3 yields deterministic \(2^{\dim H}\operatorname{poly}(N,\mathrm{chart})\) exact matching/actual legal verification on a measured rank-paid cover. For example a verified comparator with rank \(O(\log^2N)\) and paid \(P_*<\epsilon N/6\) is sufficient for a quasipolynomial promise solver on this class, using the acquired \(P<\epsilon N\) actual legality guarantee. This directly uses high-incidence labels of the actual factor bank, not a supplied phase decomposition beyond the verified chart. It gives no universal small comparator, no claim about smallest dynamic-treewidth backdoors after arbitrary substitutions, and no new generic submodular minimization theorem.

## 5. Strict actual wide read-two family with many high-incidence labels of small rank

We construct a growing proper positive logical carrier to illustrate why this backend is genuinely different from low incidence-graph treewidth or small NUMBER of high-incidence labels. It is true easy YES, not a hardness claim. No raw sample is made.

### A. Explicit wide cubic edge factor network

For even \(L\ge4\), use toroidal grid indices \(i,j\bmod L\). Split each grid vertex into an \(h_{ij}\) and \(v_{ij}\) node joined by an internal edge. Horizontal grid edges join \(h\) nodes in each fixed row, forming length-\(L\) cycles; vertical grid edges join \(v\) nodes in each fixed column, also forming cycles. The resulting graph \(G_L\) is simple connected cubic, with \(2L^2\) vertices and \(3L^2\) edges. It is bipartite: use parity \(i+j\) for \(h\) and the opposite for \(v\); the modulus-\(L\) wraps preserve the bipartition since \(L\) is even.

It is three-edge-connected. For a nontrivial vertex cut of size at most two, let \(p\) be the number of internal split-edge crossings and \(q\) the directional crossings. If \(p>0\), then \(q\le1\); each directional cycle has an even number of crossings, so \(q=0\). Every horizontal cycle and vertical cycle is monochromatic. If \(A\) horizontal cycles and \(B\) vertical cycles are on side one, the number of split crossings is
\[
p=A(L-B)+(L-A)B.
\]
Whenever this number is positive it is at least \(L\): if \(A=0,L\) it is a positive multiple of \(L\); otherwise minimizing the displayed affine expression over \(0\le B\le L\) gives \(L\min(A,L-A)\ge L\). Contradiction. If \(p=0\), both split nodes of every original cell lie on the same side. Directional crossings form a toroidal grid cut. If both directions have crossings, each direction contributes at least two. If only one direction crosses, the other directional cycles are monochromatic, so the same nonconstant pattern crosses each of the \(L\) parallel cycles of the crossing direction, contributing at least \(2L\). Either contradicts cut size at most two. The zero cut is trivial by connectedness. Thus no cut of size one or two exists.

This graph is genuinely wide. Contract its internal split edges to recover the toroidal grid, which contains the ordinary \(L\times L\) grid. The latter has treewidth at least \(L-1\), for example by the connected row-plus-column crosses: every two crosses intersect, so in any tree decomposition their connected subtrees of intersecting bags pairwise meet and have a common bag (Helly property of trees). A bag meeting every cross must have at least \(L\) vertices, since fewer miss some row and some column and hence miss their cross. Therefore \(\operatorname{tw}G_L\ge L-1\).

Use an actual logical bit \(y_e\) and complement for each edge \(e\). For each cubic vertex take the three incident edge labels and one positive row with two uncomplemented labels corresponding to a chosen forbidden pair and the remaining label complemented. In bit coordinates its parity is even, and its exact-one table is the even class with precisely that pair pattern forbidden: when the paired labels are 1 and the remaining bit is 0, all three actual literals are 1; every other even pattern gives count one. Choose different forbidden pairs as desired. Each local table has three states, including allzero, and every label within it takes both bit values, so no local singleton pin is forced by this table alone. We use one row per graph vertex (one forbidden pair) for the wide control, though our matching theorem allows more arbitrary parity subsets.

### B. Actual dense small-rank character core

Independently take \(k=2^r-1\) for \(r\ge3\) and an actual bit \(u_v\) with complement for each nonzero \(v\in\mathbb F_2^r\). For EVERY unordered triple \(\{a,b,c\}\) of distinct nonzero vectors with \(a+b+c=0\), add one actual positive row of its three bits with exactly one complemented (choose which deterministically). At allzero every such row exact; its odd chart parity equation is the homogeneous triple sum of the three state bits. These equations force the functions on nonzero vectors to be exactly linear characters, by extending \(u_0=0\). Thus the actual core phase dimension is \(r\). There are \(k(k-1)/6\) distinct triple scopes, every pair of distinct labels lies in exactly one such scope, and each label lies in \((k-1)/2\ge3\) scopes.

### C. Common force, actual complete odd chart, and exact factor scopes

Use one common actual forcezero \(f\) and fresh \(u,v,w,z\) with rows \((f,u,v),(u,v,w),(f,w,z)\). All exact Boolean targets force \(f=w=0,z=1,u+v=1\); choose one canonical private force value, preserving existence. For every edge and core original bit, introduce the actual complement row \((y,\bar y,f)\). All rows are positive proper and distinct (different graph vertices have different edge-triple scopes because the graph is simple; different core triples are distinct; all sector labels different). The logical source is connected through the common \(f\) and complement rows, even though its target phase factors will be independent across the two sectors. Logical size is
\[
R=3+3L^2+k+2L^2+k(k-1)/6,
\]
including force, complement, graph vertex and core rows respectively. Every label occurs.

On the target-safe \(f=0\), canonical-force odd chart, complement values are exactly \(1+y\) over GF(2). The graph sector parity equations are exactly the even-degree equations at every graph vertex, so its full phase space is the ordinary binary cycle space of \(G_L\). The core parity equations are exactly the full character space of dimension \(r\) just verified. There are no further equations coupling sectors: every actual logical row is accounted for. Hence the full canonical logical odd chart is the direct sum of these two actual spaces, with dimension \((3L^2-2L^2+1)+r=L^2+1+r\).

The distinct nonzero edge-coordinate readout normals of the graph cycle space are genuinely distinct: if one were zero, the corresponding singleton edge indicator would belong to the orthogonal cut space and give a single-edge cut. If two were equal, their two-edge difference (sum over GF2) would belong to the cut space and give a two-edge cut. Both contradict the verified three-edge-connectivity. (The cut space is the rowspace of the binary graph incidence equations.) Core nonzero character normals are exactly all distinct nonzero functionals on their separate \(r\)-space. Normals from different sectors are nonzero on disjoint direct factors and cannot coincide. The actual complement labels have the same linear normals and opposite offsets; constants are accounted for separately.

Thus on this actual chart, the nontrivial factor scopes are precisely one triple per graph vertex and one per core triple. Graph edge labels have incidence degree TWO, while ALL \(k\) core labels have incidence at least three but their actual normal span rank is just \(r=\log_2(k+1)\). There is no hidden high label from the common force (it is fixed by necessary exact pins) or complement row (automatic exact on this chart).

Apply the prior verified 21-fold occurrence cloud compiler. It has \(N_0=21R\) true proper connected cubic physical rows/materials, with three actual payload copies per logical owner and connected clone equality clouds, two private labels per cloud group. Use its verified canonical private split pair \((1-\text{logical bit},0)\), which is existence-preserving for exact targets. Every physical exact word projects to a logical exact word by the prior actual clone equality proof, and every logical exact word canonically backfills. The physical affine odd chart after these canonical target-preserving restrictions is exactly the logical chart just proved with repeated clones and verified complement-offset private readouts. Every cloud row and complement/force row is auto exact; the nontrivial actual label-triple scopes above have their actual three payload owners. We can mechanically compute their incidence and high-normal rank from such a VERIFIED canonical actual chart; no hidden vertex labels needed by the backend.

This exact-GF(2) chart conclusion also transfers through the inherited deterministic exact-rank preserving cyclic log-girth lift on a proper connected cubic base, provided the actual repeated cover and canonical chart/type reconstruction are verified. Full GF(2) kernel equality suffices; no real/GF2 rank equality for this source is assumed. No new raw lift is generated and no arbitrary blind raw parser is asserted.

The literal high-incidence normal span cover \(H\) thus has rank \(r\), with no paid rows. Branching on it, the remaining wide graph factors have read-two incidence and the weighted matching theorem applies with \(P=0\). It gives a true exact native solution on this family (the source has allzero state bits as a true target with complements as appropriate), using polynomial time in \(k,L\). This is an actual strict structure class, not merely an abstract coloring instance.

The full factor primal graph contains a \(K_k\) on the core labels. EVEN after the prescribed high-normal branch, the remaining graph-sector primal graph is the line graph of \(G_L\), since each vertex's actual table scope is the triple of its incident edge labels. Its treewidth is at least \((L-2)/2\): any tree decomposition of the line graph can be converted to one of \(G_L\) by replacing each bag of edge labels by all their endpoint vertices, at most doubling bag size. For each vertex of \(G_L\), the incident edge-label bags form a connected union because any two incident edges are adjacent in the line graph and hence their bag subtrees meet; all running-intersection and actual edge coverage conditions follow. Together with \(\operatorname{tw}G_L\ge L-1\), this proves the bound. The local tables each allow both values of every graph edge, and no graph label is assigned by the core branch; the displayed remaining structural scope width is truly large. Other target-safe simplifications or exact solvers may of course do better; this is not a lower bound on algorithms.

Choosing \(k\) and \(L\) of comparable growing magnitude gives a wide actual factor graph, many high-incidence labels, but logarithmic actual high-label normal rank and a polynomial exact read-two backend. This explicitly escapes an assumption of polylogarithmic residual treewidth by using matching, not by pretending the treewidth is small.

## 6. Honest limitation: shared-axis Fano petals can force linear measured paid/rank cover

For a contrasting easy YES carrier, take \(t\) full binary rank-three character panels, sharing only one common nonzero normal \(z\), with two independent private basis directions per panel. Each panel has its seven nonzero labels, of which six are private, and all seven XOR triple scopes on these labels. As in Section 5, use one actual positive row with exactly one complemented label on each triple, complement rows through the common forcezero, and the same canonical force chart. All state bits zero is actual YES. There are \(1+6t\) distinct label bits and \(7t\) triple scopes (all distinct; panels only share one label). Their odd character chart has dimension \(1+2t\): each panel's two private directions are independent once the shared \(z\) is chosen. Every private label has incidence three, and the shared label has incidence \(3t\).

Consider ANY rank-\(k_*\) pin subspace \(H_*\) and paid factor set attaining the FIXED BANK pre-substitution read-two comparator of Section 4. A panel with no paid factor must have all six private labels pinned (each would otherwise retain three nontrivial factor incidences). Those six normal functionals span the entire panel including \(z\). The fully pinned clean panels have independent two-dimensional private quotient directions modulo that shared line. If there are \(c>0\) clean panels, their total span thus has dimension \(1+2c\), so \(k_*\ge1+2c\).

Every dirty panel needs at least one paid factor of that panel. These factors have distinct scope owners across panels, so no single paid factor can discharge two panels. Consequently a low rank \(k_*=o(t)\) requires paying at least \(t-o(t)\) distinct panel factors. In the 21-fold physical compiler each such logical triple factor has at least three physical owners, while \(R=3+(1+6t)+7t=13t+4\) and \(N_0=21R\); the necessary paid PHYSICAL count in this fixed comparator is therefore linear in physical size. Conversely avoiding this linear pay requires linear pin rank. These counts repeat with their actual multiplicities under a verified exact-rank repeated high-girth cover, if invoked from the prior lift theorem.

This refutes a universal favorable small-rank/small-paid claim for this particular pre-substitution rank-cover certificate even on easy YES. It is NOT an obstruction to dynamic aliases after pinning: pinning the one shared \(z\) may let a different factor solver process each small panel separately. It is not a general exact/near algorithm lower bound, just the stated conservative rank-cover comparator boundary. That scope is deliberate.

## 7. Summary of exact guarantees

The new backend accepts actual fixed-parity factor tables of arity at most three and mechanically selected rank covers of high-incidence labels. Weighted perfect matching enforces all retained tables and minimizes TRUE physical selected weight, giving a verified legal word with \(D\le P\) on the measured class without assuming a paid word still lies in the affine odd chart. All branches infeasible/overweight proves exact target NO under coverage. Rank-aware cheap-owner union acquisition comes from the exact prior SFM criterion, with the displayed \(2k_*,6P_*\) comparator constants. The wide actual character-core/split-torus carrier demonstrates exact matching can succeed with large residual structural width; the shared-axis panel family demonstrates no uniform favorable rank-paid bound. No raw rerun, generic small parameter, or NP inclusion is established.
