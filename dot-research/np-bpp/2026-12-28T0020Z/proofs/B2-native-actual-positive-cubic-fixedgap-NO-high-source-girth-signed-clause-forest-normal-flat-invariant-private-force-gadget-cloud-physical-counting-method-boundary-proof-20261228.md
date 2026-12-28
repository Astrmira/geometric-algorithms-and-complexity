# Fixed-gap native positive cubic NO with high-source-girth normal-flat closure obstruction

2026-12-28. Analytic existence theorem: actual positive square proper connected cubic exact-one inventories, constant physical legal parity gap, on which every fixed physical-coordinate whole-normal-flat Boolean integer-hull closure of rank up to Ω(log N) leaves a nonempty invariant affine integer subchart. The source graph has logarithmic girth; RAW physical cloud inventory has short cycles. This is a precisely bounded inference-method obstruction, not hardness of the source (2CNF exact feasibility is easy), not arbitrary solver/CG/NP lower, not a high-girth native reduction. No random stock simulation or performance tuning.

Ingredients: prior unbalanced signed rim / forest Boolean menu theorem, verified pair-cloud normal-flat lift and invariant subchart; explicit private rank1 force gadgets; standard random graph deletion and Chernoff existence. All counts, charges and gap below are from actual physical row IDs.

## 1. Connected bounded-degree dense high-girth source graph and signs with constant gap

We construct an infinite sequence of connected simple graphs G with maximum degree D=128, m≥28n (n vertices, m edges), girth g=Ω(log n). Use a large integer L and independent-edge random graph G(L,64/L), L>64. Let g0=floor((ln L)/(4 ln64)); take L sufficiently large that g0≥4.

Edge count has mean32(L−1), variance at most mean; for large L mean≥31L. By Chebyshev probability edge count below30L is at most32/L. For degree X_v of any vertex, binomial mean≤64. Size-biased binomial identity gives

    E[X_v 1{X_v>128}] = (L−1)(64/L) Pr[Bin(L−2,64/L)≥128]
                       ≤64 exp(64) /2^128,

using E[2^Bin]≤exp(64). This bound is <2·10^-9. Sum over all vertices; by Markov probability total degree-count of high-degree (>128) vertices exceeds L is <2·10^-9. Delete all edges incident to such vertices, removing at most this total number, so maximum degree≤128 on the good event.

Expected number of actual simple cycles of length 3≤l<g0 in the original graph is at most 64^l/(2l) for each l (ordered choices divided by2l). Sum ≤Σ_{l<g0}64^l≤L^{1/4}/63. By Markov probability number exceeds sqrt(L) is O(L^-1/4). Delete at most one edge from each original short cycle (skip already destroyed), cannot create new cycles. Thus simultaneously with positive probability the remaining graph on L vertices has degree≤128, girth at least g0, and m_remaining≥30L−L−sqrt(L)≥28L. Choose a connected component with ratio m/n≥28 (weighted mean over components). It has a cycle (m>n), hence n≥g0→∞, and n≤L. Therefore its girth g≥g0≥(ln n)/(4 ln64)−1. This gives growing connected simple source graphs, no need to assume random graph remains connected after deletion.

For each such graph independently choose each endpoint literal sign of each actual edge clause uniformly. The source is one proper 2CNF clause (OR of two distinct root literals) per edge. For any fixed Boolean assignment to the n roots, the number B of false clauses is Bin(m,1/4), independent across edges by independent literal signs even when graph vertices repeat. Chernoff lower-tail at half the mean gives Pr[B≤m/8]≤exp(−m/32). Union over all 2^n assignments yields ≤exp[(ln2−28/32)n]<1. So there exists a fixed signing for which EVERY root word falsifies more than m/8 source clauses (we use ≥m/8). This is a straightforward existence of a 2CNF fixed-gap NO source, not a hardness assertion. No random sample selected or rerun in this proof.

## 2. Actual signed exact-one readout chart and high-girth proper-flat stability

For each root v let a_v independent integer potential. For each physical source clause edge e={v,w}, let L_{e,v}(a) and L_{e,w}(a) be its two actual FALSE-literal indicators (a_v or 1−a_v according to specified literal sign). Introduce edge readout u_e=L_{e,v}+L_{e,w}. Require all a_v and u_e Boolean. On binary roots, u_e Boolean iff source clause is satisfied (not both false). This is also the actual signed proper ternary exact-one equation (¬u_e,L_{e,v},L_{e,w})=1. Since endpoints distinct and u_e private, row proper. Eliminating u_e gives exactly primitive integer chart a∈Z^n, with signed edge linear normals ±e_v±e_w and actual affine offsets. No Boolean solution exists by §1, but integer chart nonempty.

**Lemma.** Every actual normal flat of rank at most g−2 in the fixed bank of all root and edge readouts has stable simultaneous Boolean integer-affine hull.

Proof by signed forest, generalizing the preceding audited unbalanced rim theorem. Take complete flat C, rank k≤g−2. The source edges whose normals belong to C form a forest: any cycle length l≥g would have a path of l−1 linearly independent signed edge normals (tree edges independent regardless signs), so rank≥g−1>k. In each connected tree component with no included unit normal, its edge span has rank |V|−1 and a homogeneous null vector nonzero ±1 at every vertex (propagate along each edge zero relation). Thus no single unit normal lies in its span. In a component with an included unit, the signed tree edges plus that unit span all coordinate units on its vertices. Let A be union of these anchored vertices. Closure therefore includes every unit label in A and every actual source edge with both endpoints in A; |A|≤k, so its induced source graph is a forest (any cycle would be shorter than g). For an edge connecting distinct components with some unanchored endpoint, evaluate against that component's signed null vector, zero elsewhere: nonzero dot product prevents its normal from belonging to the span. A missing edge with two endpoints in the SAME unanchored tree would create an actual source cycle of length≥g, with tree path of ≥g−1 independent edge normals, impossible in rank k. Hence complete C precisely comprises all unit labels on A and induced edges within A, plus selected actual forest edge labels on disjoint unanchored components, no crossing edges. This handles complete normal closures, not just small coordinate subsets.

Choose independent basis all anchored root labels and the actual unanchored forest edge labels. Exact integer image full Z^k: assign anchored root integers freely; on each unanchored tree choose integer root0 and solve every required affine signed edge readout value by propagating ±1 unit-coefficient equations to the next potential, so all integer edge assignments extend. There is no integer lift restriction from labels outside C. For Boolean menu unanchored edge bits independent full cube. For anchored forest root bits, every dependent edge readout u_e Boolean forbids exactly one of the four root-bit pairs (the two false literals). The true Boolean forest menu has full integer affine hull: to witness a coordinate unit difference at any vertex v, choose each neighbor's bit so both values of v are allowed on its incident edge (one forbidden pair means such neighboring choice exists). Removing v separates its forest branches, and each fixed neighboring bit extends recursively because each edge allows at least one child value for every given parent bit. Thus two feasible entire words differ only at v. Every root unit direction generated; menu nonempty. The product of these anchored and unanchored menus therefore generates the full projected old Z^k lattice. The complete flat hull is stable. Repeated scans of this fixed bank at ranks≤g−2 make no change, although no global Boolean source word exists.

This is an obstruction to bounded normal-flat hull closure, not 2SAT feasibility (ordinary 2SAT solves the source). No claim LP or arbitrary integer cutting also stalls.

## 3. Explicit positive base with PRIVATE force gadgets

Let w range over all n+m variables a_v,u_e of the previous signed chart. Introduce actual positive complement label bar(w) for every w, and distinct private five-variable force gadget s_w,t_w,c_w,d_w,e_w for each w. Every row below positive exact-one (sum of its three material variables=1), proper and with actual distinct IDs:
- complement row (w,bar(w),c_w);
- three private force rows (s_w,t_w,c_w), (s_w,t_w,d_w), (c_w,d_w,e_w);
- for each source clause e its actual positive row (bar(u_e), F_{e,v}, F_{e,w}), where each false-literal label F is a_v or bar(a_v) according to original specified L_{e,v}.

Base variable count7(n+m), row count m0=m+4(n+m)=4n+5m. All rows proper distinct. All variable degrees at least1 and maximum D+1=129: each a_v or bar(a_v) has at most degree(v) source occurrences plus its one complement row; u_e,bar(u_e) at most2; private gadget vars degree≤3. The base incidence graph connected because source graph connected and every introduced variable/force gadget attaches via source/clause/complement structure. Private c_w are essential here for robust gap, not a common force bit shared by all variables.

Exact affine integer chart before pins:
- free parameters all a_v,c_w,s_w;
- d_w=c_w, e_w=1−2c_w, t_w=1−c_w−s_w;
- bar(w)=1−c_w−w;
- u_e=F_{e,v}+F_{e,w}−c_{u_e}, where F actual a or (1−c_{a_v}−a_v).
All formulas integral, solve exactly the actual positive rows both directions. In particular every u_e has nonzero signed coefficient on its two distinct source a endpoints; no u_e or its complement normal is proportional to a pure c_w line. Actual raw real uniform1/3 feasible, no fictitious complement or zero real equation imposed.

Each actual c_w/d_w/e_w rank1 flat forces c_w=0 on Boolean menu because c_w bit and e_w=1−2c_w bit. Its other base labels cannot add restrictions (no other nonconstant normals proportional to c_w: u_e and complements have a endpoints, s/t have private independent s, other c independent). Its menu point c_w=0 has actual integer extensions by free parameters. After all such rank1 pins, exact affine integer chart has each c,d=0,e=1,t=1−s; w complements true1−w; edge u_e true signed sum of false-literal indicators. Hence base readout dictionary is the signed high-girth source bank, repeated signed complement labels, independent s_w/t_w complement pairs, and Boolean constants. Every base normal flat of rank≤g−2 is stable after these pins: it decomposes into a source flat of rank≤g−2 (lemma §2) and independent gadget-bit directions, all full integer menu hull in their actual projections. Duplicated opposite normals add only Boolean-equivalent readouts. Nonempty integer chart despite global Boolean NO.

## 4. Positive cubic physical cloud and invariant subchart

Apply the explicitly audited actual pair+singleton expansion with fixed K=2 (construction as in earlier N504 hierarchy). Repeat each positive base row 3K=6 times, allocating distinct singleton copy for every actual variable occurrence. For base variable i of degree d_i≥1, use p_i=2K d_i=4d_i graph nodes representing actual paired material members, and s_i=3K d_i=6d_i singleton materials representing edges of a connected simple cubic graph H_i on even p_i≥4 nodes (cycle plus antipodal matching). For each edge singleton, make two actual physical rows, with pair members at its two endpoints. Each pair member degree3; each singleton has two internal rows plus its assigned one exterior repeated-base row. All proper distinct and connected as previously proved. Physical variables and rows both

    N = 21K m0 = 42 m0.

Internal rows18K m0, exterior3K m0. Exact physical linear count-one chart equals base affine solution with all cloud singleton copies equal and each pair sum1−its aggregate, independently free integer splits. This is a VERIFIED true product chart from connected H_i, not relaxed. No extra physical gadget that could create another normal line.

At raw physical level, singleton c_w rank1 flat gives c_w0 exactly as §3 (copies and private split normals do not interfere). These necessary pins have nonempty menus and can be applied one by one. Afterward each e_w cloud constant1, so private pair member sum0; its opposite normal line rank1 Boolean hull forces both members0. Apply these actual private pins. Define L_* raw physical affine integer subchart following just these pins. Nonempty (choose arbitrary integer source a, private s and remaining pair splits; all exact row equations hold; not a Boolean word). It has no free constant-one split left.

By previously frozen pair-cloud normal-flat lift theorem, every physical flat of rank≤g−2 stable on L_*: its pure aggregate subspace is a base normal flat of at most that rank, stable by §3, and included split pairs contribute independent coordinates with Boolean unit toggles because base label can be0 when nonconstant (or fixed0). Constant1 split fibers already pinned. At least one actual singleton per cloud ensures exact aggregate menu projection.

By invariant subchart lemma, ANY finite sequence of whole-normal-flat exact integer-affine hull updates of rank≤g−2 on the ORIGINAL physical chart retains L_*, regardless of choosing above preprocessing order. Indeed restricting original tested normal span to L_* gives a flat of no larger rank whose closure contains original labels; stable L_* menu lifts give integer affine combinations of actual old tested menu, retaining all L_* points. Thus the method can never obtain empty affine integer chart. Yet no physical Boolean target exists (base complement force and source gap). This is a concrete NO strategy boundary on actual raw positive proper connected cubic inventories. Since m≤64n, m0≤324n, N≤13608n, the source girth g≥(ln n)/(4 ln64)−1≥(ln N−ln13608)/(4 ln64)−1. Hence rank threshold g−2=Ω(log N) along growing family. The raw physical pair cloud has short cycles; this is not raw high-girth.

Only the stated unbranched fixed physical-coordinate bank whole-flat hull method is obstructed; arbitrary new virtual labels, branching, other inference, exact source extraction/2SAT, direct local gap proof below and other algorithms are not ruled out.

## 5. Robust fixed physical gap: actual positive base rows

For any Boolean assignment to ALL actual positive base variables, define its source assignment by actual a_v bits. Let U_base count positive base rows whose literal count≠1. Split U_clause (original clause rows) and U_local (all disjoint private complement/force rows), so U_base=U_clause+U_local.

If a complement of a root a_v is incorrect relative to that bit, i.e. bar(a_v)≠1−a_v, then at least one of its own four local actual rows is false. Indeed if its complement row is true while a_v+bar(a_v)≠1, Boolean values force a_v+bar(a_v)=0 and c_{a_v}=1 (sum2 cannot satisfy row). If all three private force rows true, then d=c=1 and e=1−2c=−1, impossible Boolean. Thus incorrect complement charges ≥1 failed unique local row in its private gadget. Different root gadgets have disjoint row IDs. Number of incorrect root complements ≤U_local. (Incorrect u_e complements need not be charged for the following lower.)

If a source clause false under assignment a, both of its intended false-literal indicators equal1. If its two actual positive labels F also both1, its positive clause row has at least two selected variables, false regardless of bar(u_e). If that row instead true, at least one actual false-indicator label differs from expected1; this can only be an incorrect root complement (direct a labels exact). Each bad root complement affects at most D=128 original actual clauses. Hence the number of false source clauses B_source satisfies

    B_source ≤ U_clause + D U_local ≤ D U_base.

By source signing B_source≥m/8 for EVERY a assignment, therefore

    U_base ≥ m/(8D).

As m≥28n, m0=4n+5m≤(5+1/7)m=(36/7)m, so U_base/m0≥7/(288D). This is a true all-binary base gap. It does not rely on actual near-word force pins being satisfied, nor on a hidden source assignment.

## 6. Robust fixed physical gap: exact cloud counting and legal parity

Take any actual physical Boolean word, arbitrary near or far, not assumed to obey affine chart. Let U_int, U_ext count physically false internal/exterior rows (count≠1); U_phys=U_int+U_ext. In each cloud round its actual singleton bits to their majority value (tie fixed). This produces an actual base binary word. If a cloud's singleton bits mixed, at least one internal physical row in that cloud is false: if all exact count-one, connected H_i would force all singleton bits equal, contradiction. Distinct mixed clouds have disjoint internal row IDs, so count mixed clouds ≤U_int. Number of singleton bit changes in each mixed cloud ≤s_i/2≤3K(D+1)/2. Each actual singleton occurs in exactly ONE exterior row, so number of exterior rows whose truth may change ≤total changed singleton bits (counting a row multiple times only weakens). Following rounding, exterior rows are exactly 3K repeats of each actual base row of rounded base word, so

    3K U_base ≤ U_ext + C U_int,   C=3K(D+1)/2 =387 for K=2,D=128.

C≥1, hence 3K U_base≤C U_phys. Divide by N=21K m0 and use previous all-base bound:

    U_phys/N ≥ U_base/(7 C m0) ≥ 1/(288 D C)
             = 1/14266368.

This constant is deliberately conservative. No expander condition on individual pair clouds needed because base degree bounded and K fixed. Every physical Boolean word (legal or not) obeys the U bound. For a legal native parity word (material selected weight W≤N/3), let q_j count actual rows of count j and define physical parity defect D_phys=q_0+q_2. Actual cubic identity sum row counts=3W≤N gives q_2+2q_3≤q_0. Thus U_phys=q_0+q_2+q_3≤2D_phys, and

    D_phys/N ≥ 1/28532736.

(The sharper U≤1.5D also available.) This is a genuine fixed positive physical legal gap for all growing raw inventories, not merely exact infeasibility after pins. This bound is independent of low-rank closure and does not assume near words in L_*. Short cycles of clouds allowed; source graph's logarithmic girth serves only the method obstruction.

## 7. Final scope

An infinite analytic native positive proper connected cubic NO family with fixed legal physical gap and source logarithmic girth. The specified unbranched whole-normal-flat Boolean integer-affine hull closure on fixed physical coordinate labels cannot eliminate a nonempty invariant subchart using rank≤g−2=Ω(log N). The earlier rank-n YES rim pin hierarchy remains stronger in rank order but different target. The present NO/fixed gap stronger physical decision boundary; source is ordinary 2CNF, easy exact feasibility by other methods, and source signs only existential probabilistic construction. No empirical stock search, no arbitrary solver or high-raw-girth lower, no NP class inclusion.
