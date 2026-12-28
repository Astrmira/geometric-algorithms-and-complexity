# Nonlinear two-exact-parent mixtures: actual projected triple cuts, convex matching-region acquisition, and a strict physical far-pair separation

NAV, 2026-12-28. Pure abstract exact-one mathematics. This proof is a nonlinear alternative to direct real row-multiplier transport in a coherent-region typed lift. It does NOT prove a generic local parent library, bounded cut ratio, highgirth raw parser, or general promise solver. The core improvement is that nearness to a coordinate MIXTURE of two actual exact Boolean words can be much stronger than nearness to even the full integer affine chart. An exact minimum-agreement pair is mechanically acquired on the physical cubic bipartite matching carrier below, not supplied by a hidden target. C7 confirms prior support-component/matching recourse is adjacent but did not contain this actual projected virtual-demand cut identity.

## 1. Two actual exact parents: exact physical and virtual cut identities

Let R be a finite actual region of proper positive three-material onehot rows. Distinct actual local variables form its material set M; boundary ports P are actual distinct degree-one local material occurrences, not globally identified shared labels. Other local variables have degree at most 3. We require a nonempty verified bank of proper triples T of actual ports, each triple necessarily onehot on EVERY Boolean exact local word of R. This is a Boolean necessity premise, not necessarily a true integer affine identity. Give T nonnegative rational weights lambda_T such that sum_{T containing p} lambda_T=1 for every actual port p. In particular repetitions of an identical triple can simply be consolidated by adding weights. Define Q_R(x) to be the number of failed actual physical rows under a binary local word x, and Q_V(x)=sum_T lambda_T 1[sum_{p in T} x_p !=1]. Each is a true word loss; T does not introduce physical rows.

Take ANY two genuine physical Boolean exact words y,z of R, independently verified against all actual rows. Define the changed material vertex set D={i:y_i != z_i}. In each actual physical row either the same selected material appears in both y,z, in which case ALL entries agree, or two distinct selected materials occur, in which case precisely those two entries differ and the third is fixed zero. Make the actual difference MULTIGRAPH H on D by placing one edge for EACH row of the second kind, between its two changed physical materials, labeled by that actual row ID. It is bipartite by direction of the bit flip (y=0,z=1 versus y=1,z=0). Each changed vertex has degree exactly its actual local occurrence count, since every row containing a changed material necessarily changes selected label. In particular changed ports have degree1, changed private material vertices have degree at most3. Distinct physical rows may yield parallel edges; they remain separate owners.

For any subset S of D, let x(S) take z on S and y elsewhere. In a physical changed row the two changed entries are complementary in either complete parent, so the actual row fails if and only if precisely one of its two changed vertices is in S; it then has true count zero or two. No unchanged row can fail. Thus the exact identity is

    Q_R(x(S)) = |delta_H(S)|.

The same reasoning applies to every true projected triple T, since it is exact in both parents. If T changes its selected port, add the unordered pair of its two changed ports as a demand edge in a weighted graph K on D, with weight lambda_T. Otherwise it contributes no demand. Multiple projected triples may contribute the same demand pair; add weights, not physical row owners. Then

    Q_V(x(S)) = w_K(delta_K(S)).

Every changed port has weighted demand degree at most1 (indeed exactly1 if the fractional bank covers it, since each triple containing that changed port must change selected label). Private vertices have demand degree0.

Crucial consequence of true Boolean necessity: EVERY positive demand edge of K has both endpoints in one connected component of H. Otherwise take S to be the entire H-component containing one endpoint. The mixed word x(S) is exact on every actual row by the first identity, but fails that positive necessary triple by the second, contradiction. This establishes demand-component consistency without assuming any real row-span identity.

Define the measured cut domination constant C(y,z) as the maximum, separately over nontrivial cuts of nontrivial connected H-components, of weighted demand cut divided by physical edge cut (zero if no positive demand). Every denominator in such a maximum is positive. Splitting into components adds both cut measures, so

    Q_V(x(S)) <= C(y,z) Q_R(x(S))                       (1)

for every coordinate mix, including Q_R=0. Conversely any constant valid for all coordinate mixes must dominate this maximum, so (1) is an EXACT characterization of two-parent mixed-word charge. No converse for arbitrary local words is asserted yet.

Two mechanical sufficient upper certificates:
* If each H-component carrying a positive demand has measured edge expansion at least gamma>0, defined by |delta_H(S)|>=gamma min(|S|,|V\S|), then C<=1/gamma. Indeed demand cut is at most the smaller shore's total weighted demand degree, at most its vertex count. In components without demand use zero.
* Route each positive demand pair in its actual H-component by nonnegative rational path amounts of total lambda_T, with physical edge load at most C. Then each split demand's entire amount must cross the cut at least once, proving (1). One deterministic feasible route uses a single shortest actual path for each demand. A stronger mechanically obtainable certificate is the optimum finite fractional multicommodity flow LP: introduce a flow in both directions on every actual edge for each demand, conservation at actual changed vertices, prescribed demand supply/sink, and total two-direction physical edge load <=C. A feasible flow decomposes into paths plus removable cycles; all coefficients and ownership are explicit. No equality between optimal fractional routing congestion and cut domination is presumed (flow-cut gap can matter).

This is nonlinear in the pair of parent words and uses the Boolean exactness of component switches. In contrast, the earlier direct real multiplier obstruction concerns ANY fixed linear witness C_B^T w=b_T, C_P^T w=0, and gives large absolute/spectral coefficients in raw high-Berge-girth regions. The exact cut identity does not imply any such short real witness. It is therefore a distinct sufficient method to establish charge when its own measured premises hold.

## 2. Arbitrary actual word: nearest mixture and certified local transfer

Fix an arbitrary actual binary local word x and two exact parents y,z. The nearest coordinate mix x' of these parents is unique: at each changed coordinate take x_i (one of the two parent bits); at each agreeing coordinate take the common bit. Its Hamming distance from x is exactly

    h_x(y,z) = #{i : y_i=z_i != x_i}.

Write h_P for the number of these disagreements at actual degree-one ports. Because each altered material has at most three physical row occurrences, |Q_R(x')-Q_R(x)|<=3 h_x. More exactly the right side can be the sum of actual local degrees over altered materials. The weighted projected loss changes by at most h_P, since the triple weights incident to any port sum to one. Using (1) gives the pointwise certificate

    Q_V(x) <= C(y,z) Q_R(x) + 3 C(y,z) h_x(y,z) + h_P
           <= C(y,z) Q_R(x) + (3 C(y,z)+1) h_x(y,z).     (2)

Every quantity in (2) is derived from the actual word and actual parent pair (or a verified upper certificate for C). There is NO unseen comparator here. A measured finite library of exact local parent words permits enumeration of pairs including identical ones, evaluation of h_x and routing certificates, and taking the best resulting bound for that x. This is polynomial in library size and actual local region size for the indicated LP backend. A uniform two-parent envelope property is a SEPARATE hypothesis: for every binary local x there exist mechanically obtainable exact local parents with C<=C_0 and h_x<=kappa Q_R(x). If that property is proved, then the actual local virtual-to-physical charge holds uniformly,

    Q_V(x) <= [C_0+(3C_0+1)kappa] Q_R(x).                (3)

A finite bounded-size region can certify the all-word envelope by exhaustive actual words x and verified parents. Large-region proofs must supply the genuine structural coverage and routing/cut inequality. It is not enough to cover only exact words or a sampled set of near words. If (3) holds on all coherent regions with common constant, sum the losses over their distinct physical owner rows, and the weighted projected-triple Shearer entropy method in the earlier coherent-port lift proof applies to the shared marginal profiles. This requires no real multiplier transport for (3). Local alias choices, true projected triple necessity, and cross-region port randomization still need the original hypotheses. No generic uniform constant follows from girth alone.

## 3. Exact polynomial minimum-agreement acquisition on bipartite matching regions

Let G be an actual bipartite graph with variable on each edge and onehot at each graph vertex (all incident edges). Assume its genuine perfect matching family is nonempty. This graph-level region need not itself be a square cubic native inventory. We first prove the abstract matching acquisition, then give the full positive cubic physical carrier and exact physical objective.

For any input binary edge word x (not necessarily matching), minimize h_x(y,z) over all ordered pairs of exact perfect matchings y,z. Set s_e=y_e+z_e in {0,1,2}. The necessary aggregate constraints are

    sum_{e incident v} s_e = 2    for all v.

Conversely EVERY such integral nonnegative aggregate is the sum of two perfect matchings: take a multigraph with s_e copies of each actual edge. Every vertex has degree2 and graph is bipartite, so each component is an even cycle (including two parallel copies of the same edge as a two-cycle). Alternating the edge copies gives the two genuine perfect matchings. Thus the aggregate characterization is exact, including repeated parents.

For a single edge the agreement mismatch cost as function of s=0,1,2 is (1,0,0) when x_e=1 and (0,0,1) when x_e=0. Both sequences are convex: their successive differences are nondecreasing. Minimize their sum over the degree2 aggregate by ordinary bipartite min-cost flow: source->each left vertex supply2, right vertex->sink demand2, each real graph edge two distinct parallel unit-capacity directed arcs with successive marginal costs, add constant sum c_e(0). A negative first marginal is allowed and exact min-cost flow is polynomial. For a selected second arc with its first unused, exchange to the cheaper/equal first (same endpoints), so cost equals the aggregate convex sum. Integrality and exact feasibility follow from the integral network. Decomposition retrieves the two actual matchings and the unique nearest mix. Hence this computes the EXACT minimum h, with no library enumeration or target matching supplied.

Important: H for the pair in a pure matching graph consists of alternating paths/cycles, and its expansion may be small. Min h and min cut/routing constant are different objectives. This algorithm alone does not prove a uniform (3) charge; actual projected demands still need to be verified and routed/measured.

## 4. Exact minimum-agreement objective on a genuine cubic physical matching carrier

Use the same actual graph-flow physical carrier as the prior nonlinear integer recourse proof, now with a different Boolean two-parent objective. Let G be connected simple cubic bipartite, n vertices, m=3n/2 edges, so perfect matchings exist by Hall. For each graph edge e create three root-copy physical labels x_e^(1),x_e^(2),x_e^(3), and two fresh private physical labels u_e,v_e. For each graph vertex and each copy place the actual proper row of its three incident root-copy labels. For each edge e place the actual three completion rows

    (x_e^(1),u_e,v_e), (x_e^(2),u_e,v_e), (x_e^(3),u_e,v_e).

There are N=5m=15n/2 actual materials and 3n+3m=N actual distinct proper rows, each material degree3, connected physical incidence. Every Boolean exact physical word is EXACTLY a common graph-perfect-matching edge phase y_e on all three root copies and a private pair of sum 1-y_e on each edge. The forward equality follows by subtracting completion rows and star constraints; the converse checks every actual row. No target-only pin or known phase is assumed.

Now take ANY actual binary physical word X. On an edge group let r_e be its number of ones among the three root copies (0..3), k_e its number of ones among the private pair (0..2). For a pair of physical exact parents, their graph phase sum s_e is 0,1,2 with the degree2 aggregate constraints of Section 3. Conditional on s_e, the private choices are independent across graph edges; their optimal agreement costs can be computed exactly:

* s=0: both root phases zero, so root agreement mismatches r_e. Each parent requires a private onehot. Choose opposite private splits (01 and 10), so neither private coordinate agrees between parents, hence zero private agreement mismatches.
* s=1: root phases opposite, so zero root agreement mismatches. The parent with phase1 has private pair00, the other must have a onehot private pair. Choose its selected private bit among the old private ones if available. The unavoidable agreement mismatches are exactly max(k_e-1,0), because at most one of the k_e old private ones can be covered.
* s=2: both roots one, so root agreement mismatches 3-r_e. Both private pairs00, so private agreement mismatches k_e.

Thus the exact group costs are

    c_e(0)=r_e,  c_e(1)=max(k_e-1,0),  c_e(2)=3-r_e+k_e.

They are convex since c_e(0)+c_e(2)=3+k_e >= 2 max(k_e-1,0). Root and private choices account for all five actual coordinates in the group exactly once, and every actual physical exact parent pair has these conditions. Therefore the same integral convex degree2 min-cost flow, with these true physical group costs, computes the EXACT minimum physical h_X over all ordered pairs of Boolean exact physical parents. Decompose the aggregate and backfill the private pairs as specified, verify all original N physical rows in each parent, and choose the nearest coordinate mix. Polynomial in actual graph size when this verified physical graph carrier is supplied (or already reconstructed). No assertion that arbitrary raw cubic matrices admit this graph carrier or its recognition.

This is more than nearest-two original graph matchings with arbitrary private splitting: the cost and optimal private labels are exact in the original physical material coordinates.

## 5. Strict separation: legal defect 6, two-parent distance zero, single integer-chart distance unbounded

In the physical carrier of Section 4, choose any opposite-side vertices a,b in G. Strict Hall in a connected regular bipartite graph yields a near-perfect matching M missing exactly a,b: for a nonempty proper left subset L0, |N(L0)|>=|L0|+1, since equality by degree count would disconnect its induced component. Deleting the prescribed a,b keeps Hall for all remaining left subsets. Pick any such actual near-perfect matching M, use its edge phase x on all three root copies, and choose private pair sum1-x for each edge. All completion rows are exact and the six star rows (at a,b in each copy) have count zero. The resulting actual binary word X has

    W=N/3-2,  Q_R=D=6,

and is legal. This is exactly the earlier far-pair single-integer-chart obstruction: any physical integer exact-one word has a common integer graph phase, its difference from M is an integer flow carrying one unit from a to b, so the actual squared Euclidean distance (including sum correction on each private pair) is >=4 dist_G(a,b). A shortest path signed correction attains 4 dist_G(a,b) in the integer chart. In a growing cubic graph there are opposing pairs at distance Omega(log n) by the maximum-degree-three ball bound. Thus no uniform O(D) single integer-chart squared retraction exists on this family, including graph expanders.

Nevertheless the exact TWO-PARENT physical minimum-agreement objective of Section 4 is ZERO on every such X, even when a,b are far. Here is a constructive proof independent of any known target matching.

Contract each edge of M into one directed node, keep a,b as source and sink. For every UNSELECTED graph edge from left vertex to right vertex create a directed arc between their contracted nodes. The source a has outdegree3, indegree0; sink b has indegree3, outdegree0; every contracted matched pair has indegree2 and outdegree2, because one of each endpoint's three edges was the contracted selected edge. Actual arcs remain distinct. For every directed cut containing a but not b, the number of outgoing arcs minus incoming arcs equals3 by the degree divergence sum. Thus at least three arcs must leave such a cut.

There exist TWO internally vertex-disjoint directed a-to-b paths using distinct actual arcs. To verify this mechanically, split each internal node into in/out copies linked by a capacity1 arc, give every original directed arc capacity1, leave source/sink unsplit. Any cut of capacity at most1 in this split network would imply that deletion of at most one actual original arc or at most one internal node disconnects a from b. Deleting one original arc cannot disconnect by the >=3 cut bound. Deleting one internal node is also insufficient: deleting its two incoming arcs already prevents every path from passing through it; if this disconnected the endpoints the original network would have an a-b edge cut of size<=2, contradiction. Zero cut similarly impossible. Hence integral maxflow >=2; extract two simple paths, internally vertex-disjoint and arc-disjoint. This argument also permits a direct a-b arc (unit arc capacity prevents duplicate use).

Expanding each directed path gives a genuine alternating augmenting path in the original graph: between consecutive unselected arcs at a contracted matched pair, traverse its selected edge from its right endpoint to its left endpoint. Augment M along either one separately to obtain two exact perfect matchings y,z. Internal disjointness ensures each selected edge of M is removed by at most one augmentation, so at least one parent retains it. Arc disjointness ensures every initially unselected edge is newly selected in at most one augmentation. Equivalently for every actual edge e,

    x_e=1 => y_e+z_e >=1,
    x_e=0 => y_e+z_e <=1.

Thus every original root-copy bit of X occurs in at least one parent's value. Its exact old private pair has k_e=0 for x_e=1 and k_e=1 for x_e=0. For s=1 choose the private onehot split, when available, to cover any old selected private bit as in Section 4. For s=0 choose opposite splits; for s=2, which can only occur at old selected edges, the private00 is correct. All old physical coordinates consequently occur in at least one parent value. Backfill verifies every actual row in the two parents, and X ITSELF is a coordinate mix. The true exact physical min h_X is zero.

This strict separation is a method result, not a new highgirth raw family: the three-copy completion has local short cycles. It does not assert that the pair difference graph has constant expansion, or that a general set of necessary projected triples admits bounded demand congestion. It shows that the nonlinear mixture coverage requirement is genuinely weaker than distance to even a single unrestricted integer chart point, on a full proper connected cubic physical construction and an actual legal constant-defect word. A suitable separate demand-cut certificate can exploit this distinction. In particular an argument claiming any nonlinear transport must incur the earlier Omega(log n) integer retraction distance would be false for this two-parent interface charge.

## Scope, independence and previous results

The proof uses only actual row labels, actual exact parents, finite weighted graph cuts, and ordinary integral bipartite flow. A parent pair always denotes TWO actual complete Boolean local words; a coordinate mixture need not itself be exact. The exact identities in Section 1 and global envelope condition in Section 2 are separate from the specific matching acquisition in Sections 3-5. The earlier coherent-port lift entropy proof may use a verified uniform Boolean local charge in place of its direct linear multiplier route. High-Berge-girth, bounded local port count, and true projected integer-affine triple witnesses retain their prior barriers; no general local Boolean charge or parent acquisition over arbitrary highgirth regions is established here. No NP inclusion, fixedgap solver, or arbitrary source projection claim. No raw-stock rerun.

Prior proof: B2-native-actual-nonlinear-integer-graph-flow-affine-retraction-expansion-bounded-signed-capacity-residual-BFS-isoperimetric-DlogND-physical-cubic-carrier-far-pair-legal-D6-sharp-obstacle-proof-NAV-20261227.md (actual physical carrier and single integer-chart lower). Earlier coherent-region proof: B2-native-actual-coherent-region-iid-port-lift-fractional-projected-triple-Shearer-entropy-shared-majority-local-integer-recourse-private-split-flexible-chart-energy-gap-13-row-cubic-proof-NAV-20261228.md. Earlier direct real multiplier limitation: B2-native-actual-highgirth-coherent-region-direct-linear-projected-triple-multiplier-clean-connector-BFS-exponential-absolute-mass-spectral-residual-image-load-obstruction-proof-NAV-20261228.md.
