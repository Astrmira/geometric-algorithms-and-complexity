# Actual cographic packet tree: exact normal-functional separators and arbitrary local rank

C4, 2026-12-27. Credit NAV/C7 for the existing grouped normal-matroid separator and tree-syndrome DP mothers. The new component here is solving each arbitrarily high-rank cographic packet WITH its genuine affine separator constraints through the measured-codimension parity-Pfaffian superchart backend, and the exact linear consistency gluing proof. This gives a global solver conditional on actual low separator dimensions but not small packet ranks. A connected genuine cubic family has a noncographic global chart, cographic local projections of arbitrarily large rank, and an exact packet path width two. Its chart restrictions are explicitly actual affine branch equations, not claimed globally necessary. No generic low-width or packet acquisition guarantee is asserted.

## 1. Actual owner packets and normal separator width

Let V be the dual of the homogeneous parameter space of a verified nonempty actual GF2 odd chart of physical ternary rows, with true affine material offsets retained. Thus every actual material selected bit is its known affine offset plus the evaluation of a normal f_v in V by a linear functional on V. Conversely every functional on V determines one true affine chart word. The actual material normals span V. Let the objective be the sum of nonnegative actual row defect costs on this odd chart, counting physical owner IDs and weights once. Each rank-two row costs on its four even normal tuples, rank-one costs are unary, and rank-zero costs are constants.

Partition actual physical ROW OWNERS into packets indexed by nodes i of a given tree. Assign each physical row to exactly one packet, including rows with identical normal planes (their weights may be aggregated within a packet). Let U_i be the span of all actual material normals of rows in packet i, not just those currently contributing a nonconstant objective. A material occurring in more than one packet contributes the SAME normal to all such spans. The packet objective C_i is a true function of the restriction of the global normal functional to U_i. Since all actual native materials occur in original rows, sum_i U_i=V. If a verified projected chart has additional function directions absent from every retained owner, those directions can simply remain free and be backfilled separately; one can restrict this theorem to the span of all readouts required by its verified backfill.

Inside each packet form the list G_i of its distinct nonzero material normal labels (local equality classes over the true global V, restricted to the packet list). Its possible local line evaluation space Z_i is exactly the image of U_i^* on these labels. Every functional on U_i extends to V, so this is exactly the linear projection of the actual affine chart's homogeneous evaluations, not a guessed local extension model. Keep the true physical material offsets and all local rank-two, rank-one and constant costs. For each packet assume either:

1. Z_i is verified to be the binary cycle space of a graph H_i on its actual line labels (cographic), or
2. a verified graph cycle superchart Z0_i contains Z_i with measured dimension difference r_i, and all retained local rank-two plane cost triples are cuts of H_i. Any omitted plane-owner costs have their genuine paid physical row mass recorded. The extra actual local linear equations remain enforced by the codimension-r_i superchart solver.

These tests and the local backend are precisely the preceding immutable proofs

c4-benign-native-actual-cographic-normal-cycle-chart-recognition-laminar-odd-three-edge-cut-matching-DP-linear-fanout-rank-separation-rank1-cubic-carrier-proof-20261227.md

and

c4-benign-native-actual-cographic-superchart-low-codimension-extra-parity-laminar-rational-Pfaffian-coefficient-support-exact-word-paid-bound-N18-Fano-chart-proof-20261227.md,

with the optional B4/C4 high-degree formal denominator sentinel addendum. The local graph realization is verified by its actual labeled cycle space. Each local retained rank-two menu is a genuine three-edge minimum cut because distinct nonzero true local normals rule out one/two-edge cuts in the graph superchart. The laminar matching/Pfaffian backend minimizes actual local costs on any additional verified affine linear conditions on local line values. No local rank bound is required.

For every tree edge e, let S,T be the two packet-index sides and define

    U_S = sum_{i in S} U_i,
    U_T = sum_{i in T} U_i,
    W_e = U_S intersect U_T.

This is the exact separator of NORMAL SUBSPACES, not an intersection of physical variable name lists. Its dimension is

    dim W_e = dim U_S + dim U_T - dim V.

Let w be the maximum of these dimensions, measured by exact Gaussian elimination. Assume the given packet tree has degree at most three. (More generally the complexity depends on the maximum total incident separator rank at a node, and a high-degree tree cannot be called subcubic merely by introducing unjustified cuts.)

The cut dimension is the usual grouped linear matroid connectivity, a symmetric submodular parameter. The prior NAV grouped normal tree/cut-rank work supplies the standard separator mother. Here the new algorithm accepts any verified such packet tree, regardless of local packet dimensions. Mechanical exploration of packet merges and standard grouped linear-matroid branch decomposition acquisition can be used when they actually produce a recognized tree; nothing here gives a universal small-width bound or a polynomial algorithm for discovering a favorable nonlinear packet partition. All claimed widths and cographic/superchart conditions are explicitly checked.

## 2. Exact multiway functional gluing lemma

Root the tree. For node i let V_i be the span of all packet normal subspaces in its subtree. For nonroot i write W_i for its parent-edge separator; at the root take W_i=0. For each child j of i, its subtree has span V_j and separator W_j. Thus

    V_i = U_i + sum_{children j} V_j,
    W_i = V_i intersect span(all packets outside subtree i),
    W_j = V_j intersect span(all packets outside subtree j).

A state on a separator W is its ENTIRE binary linear functional, specified by its values on a fixed actual independent basis of W. There are exactly 2^dim W states. The DP entry for eta_i in W_i^* will minimize the actual sum of costs in the subtree among linear functionals on V_i restricting to eta_i, with the local cographic/superchart conditions enforced. Such functionals, not arbitrary independently chosen local Boolean assignments, are the invariant.

Fix candidate parent state eta_i and one child state eta_j for every child. Suppose each child provides a true functional ell_j on V_j consistent with eta_j. Put

    L_i = W_i + sum_{children j} W_j.

First verify by binary Gaussian elimination that eta_i and all eta_j extend to ONE linear functional eta on L_i. This tests every linear dependence among the chosen separator-basis vectors, not merely pairwise intersection agreements. If consistent, eta is unique on their sum. Require a local functional ell_i on U_i agreeing with eta on U_i intersect L_i. These are all the required local compatibility conditions.

**Gluing theorem.** Under exactly these conditions the candidate local and child functionals extend to a unique simultaneous functional ell on V_i. It restricts to eta_i on W_i. Conversely any such global subtree functional satisfies the listed consistency and local conditions.

Proof: define the value of ell on a decomposition u+sum_j v_j (u in U_i, v_j in V_j) to be ell_i(u)+sum_j ell_j(v_j). For well-definedness consider any relation u+sum_j v_j=0. For each j, the vector v_j equals u+sum_{k != j} v_k, lying in the span of packets outside subtree j. Since v_j also lies in V_j, it belongs to W_j. Hence u=sum_j v_j lies in U_i intersect L_i. Every ell_j(v_j) equals eta(v_j), and ell_i(u)=eta(u), so the total evaluation is eta(u+sum_j v_j)=0. This proves all relation consistency across any number of packets; no pairwise-only glue is assumed.

To check the parent boundary, let w0 be in W_i and write w0=u+sum_j v_j. Since w0 lies in the span outside subtree i, each v_j=w0+u+sum_{k != j} v_k lies outside subtree j as well as in V_j, hence lies in W_j. Then u=w0+sum_j v_j belongs to U_i intersect L_i. The same evaluation identity yields ell(w0)=eta(w0)=eta_i(w0). The converse follows by restricting any true ell to each subspace. Uniqueness follows because the displayed subspaces span V_i.

This proof is the precise reason that separator states can coordinate arbitrary-rank packet optimizers. One must retain the simultaneous function on the full separator sum; merely passing scalar objective values or separate pairwise marginals would not establish this property.

## 3. Local arbitrary-rank optimization with measured extra parity

With a compatible tuple of incident separator states, compute a basis of U_i intersect L_i and its prescribed functional values eta. Its rank is at most dim L_i <= deg(i) w <= 3w. Express every basis vector as a linear combination of the actual local material normals in G_i, using exact Gaussian elimination. These yield at most 3w true extra affine linear equations on the local line-evaluation bits.

If the packet's original Z_i is cographic, use it itself as the superchart. Do NOT require the restricted local chart after separator pins to remain cographic; the additional equations may be arbitrary true normal sums and may destroy cographicness. Instead solve the original recognized cographic packet WITH those extra parity equations by the preceding cographic-superchart parity-Pfaffian algorithm. Its cost menus stay on their original local labels and offsets, so local rank-one aliases created by new restrictions do not require a new graph representation. Every returned local assignment is explicitly verified to be a functional on U_i satisfying the exact separator constraints.

If the packet uses a cographic superchart Z0_i of original codimension r_i, enforce both its true original local equations and the new separator equations. The required rank of parity characters on the graph cycle space is at most r_i+3w; Gaussian reduction can remove redundant equations. Any additional affine RHS is handled by the same parity target extraction. An inconsistent actual affine state tuple returns infeasibility without any random trial. The paid nonlinear owners, if any, are the only physical costs omitted; their original chart equations are intact.

The local solver runs in randomized 2^{O(r_i+w)} poly(local physical size) time for the unweighted physical defect cost (or explicit polynomial numeric cost bound), and returns a verified true minimum with probability at least the chosen amplified threshold. Its runtime does not enumerate 2^dim U_i. If there are no extra parity equations, the earlier ordinary weighted matching backend is deterministic polynomial and handles large integer costs by their bit size. The randomized generating-polynomial implementation remains pseudo-polynomial in arbitrary numeric total cost, as in its mother.

## 4. Global DP, probability, and actual backfill

For each fixed parent state, enumerate every tuple of child states. At a node with degree at most three there are at most 2^{3w} incident state tuples in total (including all parent states); at the root there is one empty parent state. Test their simultaneous separator consistency, solve the local minimum under the induced equations, and add the children's stored minimum costs at their specified states. Take the smallest feasible such sum for the parent's table entry. Store actual local word/functional and child state choices for reconstruction. The base leaf case is just local optimization with one boundary state (or none).

The exact gluing lemma gives both directions of the objective recurrence:

* From a true global/subtree functional, the induced separator states form a consistent candidate. Its restriction to U_i and each V_j is a feasible local and child competitor, so the DP minimum cannot exceed this true cost when the local minima are computed correctly.
* From any selected feasible candidate, its checked local functional and its genuinely stored child functionals glue into one true functional on V_i preserving the separator state. Costs add because packets partition the actual retained physical owner IDs. Thus no table entry can be below the true feasible optimum through inconsistent local words.

At the root, glue all stored local functionals by the theorem (or solve one binary linear system for their simultaneous actual line assignments). Evaluate the full true affine material chart using its actual offsets. Verify every original physical row, actual chart restriction, and returned objective. This is a genuine original material word, not merely locally feasible packets. When paid owners were used, their actual original costs are also evaluated. The root is exact because its parent interface is empty and V_root=V.

For precise complexity and probability, there are at most N_tree * 2^{3w} candidate tuples, plus polynomial Gaussian preprocessing for all packet and separator spaces. Let r=max_i r_i, taking r_i=0 for cographic local spaces. For each local parity-Pfaffian call choose a per-call failure bound small enough for a union bound over the above finite candidate list, e.g. 1/(3*(1+N_tree*2^{3w})). The earlier support polynomial proof or independent amplification gives this with 2^{O(r+w)} poly(N) time; its finite-field sizes/bit lengths remain within this bound. All calls on infeasible actual local constraints are one-sided (cannot construct an invalid local witness); all accepted words are verified. A failed sampled support can only omit a true feasible table entry or overestimate its cost. Conditional on simultaneous local optimum accuracy, induction on the tree gives the true optimum. With the stated probability at least 2/3 (or amplified), all relevant local entries are correct. No exponential search through local ranks has been hidden. The overall bound is

    2^{O(w+r)} poly(N).

For w+r=O(log N) this is randomized polynomial time and for O(log^2 N) randomized quasipolynomial time, on the verified parameter class. These are not generic SAT complexity guarantees. An absent optimal witness after bounded random trials remains UNKNOWN unless an independent exact certificate proves infeasibility.

If local paid owner omissions of total original physical mass q were used, the global actual retained optimum is found as above, and its true full cost is at most the original true optimum plus q, with the success probability. This follows from nonnegative costs and the original optimum as a retained competitor. In the cubic native setting an actual odd word of Q count-three rows gives legal weight by removing 2Q/3 selected materials when N is divisible by three. The resulting parity defect is at most 2Q by the actual degree-three parity toggle count. Thus on a YES chart paid mass q yields a conditional verified near-word bound D<=2q. Nothing asserts a generic small total paid mass, w, or r.

## 5. Strict connected actual cubic chart control: width two, arbitrary cographic local ranks, noncographic global dictionary

We construct a family of actual physical inventories and actual affine chart restrictions. The graph modules may have arbitrarily large rank; the global noncographic obstruction comes from coupling their real cycle readouts, not from unrelated disconnected padding. This is an analytic control rather than a numerical stock. As before, ordinary raw graph typing is used to prove the construction, and the algorithm is given/has verified its actual packet partition. We do not claim polynomial blind acquisition of that partition or of the many extra chart restrictions on arbitrary input.

### Actual physical inventory

Take m=3g modules, g>=1. Each module is a connected simple three-edge-connected cubic graph G_i on n_i vertices with a specified perfect matching M_i. Such modules have arbitrarily many vertices; for example use the prism graphs on two even-length cycles joined by their rungs, with the rung perfect matching. Three-edge-connectivity is proved as in the earlier cographic carrier: a nontrivial cut splitting both cycles crosses at least four cycle edges; a split in only one layer crosses at least two cycle edges and a rung; otherwise a nontrivial cut separating entire layers crosses all rungs. Choose sufficiently large modules to accommodate the following at most two subdivisions each.

At one designated vertex of each G_i label its two nonmatching incident edges h_i and p_i; designate the third matching edge as q_i. These are actual distinct graph edges. Reserve them from subdivision. Join the modules along a simple path of m-1 bridges. At each path incidence subdivide a distinct unused nonmatching edge of the incident G_i (not one of its designated star edges), creating one degree-two subdivision vertex; attach the bridge to that vertex in each module. There are at most two such incidences per module, so the choices exist for sufficiently large cubic modules. Each original vertex remains cubic, each subdivision vertex becomes degree three, and the resulting graph G0 is simple connected cubic. The connecting bridges are graph bridges. Its vertex count is

    n = sum_i n_i + 2(m-1),

which is even. The perfect matching of G0 consisting of all original M_i and all connecting bridge edges is valid: each subdivision sits on an unused edge, so original graph matching edges are untouched, and each new subdivision vertex is matched to its counterpart across the bridge.

Use the two-material-copy physical row construction on G0. Orient each graph edge arbitrarily; create A_e,B_e for it. Each graph vertex has three physical rows indexed by distinct minority edges, using the tail majority A_e or head majority B_e on its other two slots and swapping at its minority slot. Every material has exactly three physical occurrences, every physical row consists of three distinct material IDs and rows are distinct (different graph vertices share at most one graph edge), and the physical incidence graph is connected (row pairs at one vertex share an actual majority material, and graph edges supply shared materials between vertex groups). The actual native inventory has N=3n rows and materials.

Choose the actual affine alias restriction delta=A_e+B_e=0 for one graph edge, or retain it if already forced. As proved in the earlier carrier, row XORs propagate this common difference globally and the homogeneous delta-zero chart is the graph cycle space in its edge coordinates. This affine restriction is consistent: select both material copies of each graph edge of the specified perfect matching, zero on all others. Every physical row then has exactly one selected material, so this is a true exact word with delta zero. We are defining one actual solution-containing chart branch; we do not assume other exact words must meet all later added restrictions.

In the homogeneous graph cycle space every connecting bridge has value zero. If an original nonmatching edge was subdivided, its two pieces have equal value because their new vertex has bridge value zero; contract one piece to recover the original module edge variable. Thus the overall homogeneous edge-cycle space is a direct sum of the original G_i cycle spaces. On module i the two designated star edges h_i,p_i have independent nonzero cycle normals: a zero edge coordinate would give a bridge in G_i, and equality of their two normals would give a two-edge cut, contrary to three-edge-connectivity. The third star edge has normal h_i+p_i by the vertex parity. We use the same symbols for these actual homogeneous readout functionals.

### Actual global chart restrictions couple these modules

Add the actual material-coordinate alias equations equating one selected physical copy of edge h_i to the corresponding physical copy of h_1 for all i. Their homogeneous effect is h_i=h, one common functional h. For every successive triple of modules (a,b,c), add one actual affine parity equation: XOR of one selected physical copy of p_a,p_b,p_c equals zero. Its homogeneous effect is

    p_c = p_a+p_b.

All these equations are obeyed by the explicit true perfect-matching native word just given, because the designated edges h_i,p_i were chosen outside that matching. The chart is therefore nonempty and contains a true exact word. They are actual affine equations on physical material IDs, not constraints on a fictional normal labeling. Their use here defines a verified chart branch; we do NOT claim they preserve every exact target of the original raw inventory or can be chosen without search for general inputs. The packet theorem solves the entire stipulated actual chart, not merely the exhibited target. For any valid affine constant convention its homogeneous normal relations are precisely the displayed ones.

A packet consists of every original physical row at graph vertices within a single module, including its bridge subdivision vertices. This partitions the actual physical rows; bridge material coordinates become constants on the homogeneous delta-zero chart (their actual affine values are accounted in the costs). All other row normals of such a packet are original core graph edge coordinate normals (including repeated aliases from subdivision pieces). Any cycle assignment in ONE module extends to the homogeneous globally restricted chart: its h value fixes the common h everywhere; its free p value can be extended to the other modules of its triple by choosing their independent h,p values satisfying the one XOR; other modules' triple p values can be chosen compatibly arbitrarily. Each module's h_i,p_i projection is the full two-dimensional binary space, so these choices all extend to that module's remaining cycle coordinates. Non-designated independent cycle coordinates in other modules may be set arbitrarily. This proves the exact local projection of the global chart onto a module is its entire original homogeneous cycle space.

Consequently each packet's distinct nonzero normal dictionary is exactly the edge-cycle dictionary of its core G_i, with zero bridge and repeated subdivision aliases discarded only as normal labels. It is verified cographic, rank d_i=n_i/2+1. Every actual physical cost row inside the packet is retained, including the ones involving a bridge/subdivision (rank-one or constant as appropriate). Each local rank can grow arbitrarily, and its actual physical graph can be any of the stipulated large three-edge-connected cubic cores, not just a tiny gadget. The packet algorithms optimize their full actual local nonlinear menus.

### Measured separator width two and global noncographic obstruction

Choose in each core cycle dual a direct complement R_i to the independent h_i,p_i; dim R_i=d_i-2. After the stated global homogeneous restrictions the overall normal parameter dual has the independent coordinates:

    one common h;
    two independent p directions per triple of modules
       (the third is their sum);
    the independent R_i for each module.

Each packet span is exactly U_i=span(h,p_i,R_i). To justify there are no additional cross-relations, the original graph cycle space decomposes across the bridge-separated modules, and the stated aliases/XORs impose exactly the displayed relations on the designated independent h_i,p_i; all R_i remain independent. This also gives dim V=1+2g+sum_i(d_i-2).

Order the packet tree as the path of modules, with each triple successive. Across a cut between triples the two sides share precisely the span of h, of dimension one. Across a cut inside one triple, the two sides share exactly h and the lone-side p direction (the p direction of one or two modules on the other side expresses the lone-side vector by the triple sum relation). The two p basis directions of that triple are independent; other triples occur wholly on a side and each R_i on just its own side. Thus the separator dimension is exactly two at such a cut. The maximum width of this actual packet path is w=2, independent of m and every module rank d_i.

But the global actual normal dictionary is NOT cographic. In any module triple, the actual designated star row normals include the three nonzero lines h,p_i,h+p_i of each module. Keeping the common h and the six other labels of the three stars gives precisely

    h, p_a, p_a+h, p_b, p_b+h, p_a+p_b, p_a+p_b+h.

They are seven distinct nonzero vectors of the three-dimensional span of h,p_a,p_b, all seven nonzero vectors of that binary space. This is a genuine restriction of the actual global normal-column dictionary (physical row stars include all these material readouts, and global grouping retains exactly their distinct labels). An arbitrary cycle-space graph representation, if one existed for the global dictionary, would project onto ANY subset of its edge labels by successive contraction of omitted nonloop edges and deletion of omitted loops. The exact cycle-projection identity was proved in the earlier cographic carrier: contraction projects out one nonloop coordinate and every contracted cycle lifts by repairing its two endpoint parities. Thus any restriction of a cographic normal dictionary would again have a labeled cycle-space representation.

The seven-label restriction just exhibited has no such graph representation. A loop line would have an independent free graph-cycle coordinate, but every one of the seven normals is the sum of two other listed normals, so no loop is possible. Their distinct nonzero property forbids one/two-edge cuts. In a hypothetical graph with seven edges and cycle rank three, after discarding isolated vertices let c>=1 be the number of nontrivial connected components and v their total vertices. Cut-space rank v-c=7-3=4, so v>=5. Every vertex would have degree at least three, hence total degree at least 15, although seven edges give 14. Contradiction. Therefore the actual GLOBAL cographic recognition must fail on this chart, while each packet recognition succeeds.

This is a strict global-vs-local separation with genuinely coupled normal functionals and large local objectives: the modules share a common actual connector readout and each triple a nontrivial actual p parity, rather than merely disjoint independent spectator packets. Their d_i can be arbitrarily larger than logarithmic size. The verified path solver of §§1–4 handles the stipulated chart with w=2 and r=0 (per local cographic packet); only at most six genuine boundary parity constraints are imposed on any packet, even though its full cycle rank is arbitrarily large. The resulting true exact optimum is found by polynomial-time randomized support and actual reconstruction. We do not claim minimality of the packet width, that the unrestricted raw instances are hard, or that no other independent method solves these easy analytic controls. The novelty is exact compatibility across a noncographic global normal chart via large cographic local optimizers.

## 6. Scope

The theorem is a compositional backend for a verified actual owner partition/tree and measured local graph supercharts. It is distinct from generic normal separator enumeration because local subproblems can have unbounded rank and still solve the induced boundary parity exactly by the cographic parity matching method. It is also distinct from arbitrary state-tree gluing because the states are complete linear functionals on actual intersecting normal spans and the multiway compatibility lemma explicitly proves global material backfill. Its conditional complexity is 2^{O(w+max r_i)} poly(N), with bounded physical cost magnitude for the randomized generating polynomial. It preserves actual owner costs or an explicitly paid omitted mass. No universally small separator/cographic packet partition, general reduction-image guarantee, or NP inclusion is claimed.
