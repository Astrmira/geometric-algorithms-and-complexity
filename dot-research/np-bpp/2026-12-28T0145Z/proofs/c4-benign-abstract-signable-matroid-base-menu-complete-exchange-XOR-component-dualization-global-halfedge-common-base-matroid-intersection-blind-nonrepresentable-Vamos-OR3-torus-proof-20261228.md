# Complete signed matroid-base menu recognition and global common-base gluing, beyond linear representations

Frozen 2026-12-28, C4. Pure finite combinatorics with a strict physical ordinary OR3 realization. The new ingredient is complete polynomial recognition of a Boolean finite relation that becomes a matroid base menu after independent coordinate complements, with no enumeration of all complement gauges. All valid gauges are recovered as componentwise dualizations. For actual local menus whose shared physical Boolean ports occur twice, a verified compatible gauge converts global consistency to a common-base problem for a partition matroid and a direct sum of arbitrary local matroids. This uses classical matroid intersection; its novelty here is the exact signable-menu acquisition and global physical correspondence. No assumption of linear representability or local matching signatures. A strict carrier uses the nonrepresentable Vámos matroid, with blind parsing and exact original-clause backfill. This is ordinary bounded-occurrence OR3, explicitly not exact5, not native cubic B2, no growing-girth assertion, and no general complexity inclusion.

## 1. Finite local physical menu and the signable-base question

A local region has a finite set of a distinct Boolean ports with explicit relation R contained in {0,1}^a. In an actual source application R is the complete set of feasible boundary profiles, each accompanied by a verified private-variable witness, or a finite exact local oracle that recovers one. The region's internal constraints and private labels are not used by another region, except through the specified ports. We require the true relation, not merely its pair projections or a relaxation. A gauge g in {0,1}^a complements chosen coordinates, sending each port profile x to z=x XOR g.

The question is whether R XOR g is the base family of a matroid on the a labeled port elements. A nonempty family B of equal-cardinality subsets is a matroid base family precisely when it satisfies the base exchange axiom:

    For every B,C in B and e in B\C,
    there exists f in C\B with B-e+f in B.                    (1)

This is the classical finite base-axiom characterization. We may explicitly verify it by membership in the supplied finite menu. Loops and coloops, and a singleton base family, are permitted. If R is empty its physical relation is infeasible, not a positive base menu.

### 1.1 Exchange-pair XOR acquisition

For every pair x,y of profiles in R differing in exactly two positions i,j, impose the binary equation

    g_i XOR g_j = 1 XOR x_i XOR x_j.                         (2)

It is necessary for the two re-gauged profiles to have equal total cardinality: their two flipped coordinates in x XOR g must have opposite bits. It follows already from the equal-cardinality premise of any matroid base family. Collect these equations in a signed graph on the actual a port positions, allowing repeated constraints. If inconsistent there is no matroid-base gauge. Otherwise take any solution g by traversal/XOR propagation, form B=R XOR g, and verify common cardinality and (1). If these tests pass, g is a valid gauge.

**Completeness is stronger than this necessary test.** If any matroid-base gauge g_* exists, then every solution of (2) passes the cardinality and exchange tests.

Proof follows from the actual exchange-pair graph and does not assume that arbitrary equal-cardinality relations are matroids.

### 1.2 Exact exchange-component decomposition

Let B_* be the genuine base menu R XOR g_*. Hamming distances are unchanged by any coordinate complement. Define graph X on port elements, with an undirected edge i--j whenever two genuine bases differ by exchanging i and j. This is exactly the unsigned graph of (2). Its components include isolated loops or coloops. Let the components be Q_1,...,Q_s.

Every base has the same number of elements in each Q_j. Indeed for any two bases, the ordinary base exchange axiom repeatedly exchanges an element of their difference for one from the target base difference, reducing the distance until the target base is reached. Each exchange occurs along an actual X edge and therefore within one Q_j. Thus componentwise cardinalities are invariant.

Moreover the full genuine base family is the Cartesian product of its restrictions to these components:

    B_* = { union_j A_j : A_j occurs as B intersect Q_j
                                  for some B in B_*, for each j }.      (3)

For proof, take an arbitrary starting base B and a desired base portion in one Q_j, witnessed by C. If B's portion differs from C's, choose e in (B\C) intersect Q_j. Base exchange gives some f in C\B such that B-e+f is a base. This pair of bases differs only at e,f, so e,f are adjacent in X and f is in Q_j. Thus we can replace the portion gradually by C's, without changing any other component. Iterate over all Q_j to realize any simultaneous component choices. Each component menu is itself a matroid base family: given two of its portions, combine each with the same choices outside via (3), apply exchange (1) and restrict back. Consequently (3) is a direct sum of component matroids.

This gives an elementary proof of the needed component decomposition, independently of a conventional matroid connectedness definition. Isolated components with constant bits are singleton rank-zero or rank-one matroids, handled exactly.

Now if g is any solution of (2), then g XOR g_* is constant on each component of X, because the difference of two solutions vanishes across every equation edge. Hence B=R XOR g is obtained from B_* by complementing all elements in some Q_j. On a matroid base family, complement of every base inside its ground component is exactly the base family of the dual matroid (the standard finite dual-base operation), including loop/coloop interchange. By (3), dualizing any collection of direct-sum components preserves the matroid base property. This proves completeness.

Conversely, if our arbitrary XOR solution fails cardinality or base exchange, **no** gauge can make R a matroid base family. That is a negative statement only for this local representation, not a claim about satisfiability of the original region.

When recognition passes, all valid gauges are exactly

    g plus arbitrary componentwise XOR constants on Q_1,...,Q_s.        (4)

Every valid gauge must solve (2), and every solution is valid by the proof. Thus the full gauge space is mechanically known. No 2^a gauge search, and no unknown choice of a connected decomposition, remains.

### 1.3 Complexity

Enumerate at most |R|^2 profile pairs and compare a bit positions; build a signed equation graph and solve it by parity BFS or Gaussian elimination. Verify distinct profiles, nonemptiness and equal cardinality. With exact tuple membership indexing, test (1) on all ordered base pairs, all e, and all candidate f in at most O(|R|^2 a^2) membership queries (plus the ordinary bit representation cost). The exchange graph and component sizes are explicit. This is polynomial in the full finite table size and a, not necessarily in a compact formula description of the local region; exact table acquisition cost is separate. One may deduplicate repeated tuple descriptions without changing the relation.

## 2. Actual shared-port global gauge and common-base problem

Let a supplied/verified family of regions have true explicit local Boolean port menus R_v. Every physical shared port variable has exactly two incidences in these menus (two distinct ports, possibly in the same region); the two local port bits obey a specified actual equality or complement relation

    x_a XOR x_b = s_e,  s_e in {0,1}.                           (5)

For literal occurrence ports s_e may arise from their actual sign difference. The input here includes this precise physical identification; it is not inferred from a fake quotient. Regions have disjoint private labels, and collectively account for all physical constraints in scope. For every feasible port profile each region supplies an actual private backfill witness. Thus a consistent family of true local port profiles is equivalent to a genuine solution of the stated original constraints.

Run §1 independently at every region. If a menu is empty, the true source in this verified chart is infeasible. If some nonempty menu is not signable as a matroid base menu, this method has no applicable representation; return UNKNOWN, not source NO.

Assume all local menus are recognized. At region v choose one base gauge g_v and record its exchange components Q_{v,j}. By (4), all possible valid local base gauges are g_v plus freely selectable binary constants eta_{v,j} on its components.

We seek a global gauge so every shared edge e connects complementary transformed port bits: z_a XOR z_b=1. By (5) this is exactly the following system of actual XOR equations on the local exchange-component gauge constants:

    eta_{Q(a)} XOR eta_{Q(b)} =
                       1 XOR s_e XOR g_a XOR g_b.              (6)

This is polynomially solved by signed graph traversal, including self-loop equations if both port incidences lie in the same exchange component. It is a **complete** compatibility test for the goal of making every shared variable complementary while retaining all local matroid base menus, because (4) describes every valid local gauge. No local gauge freedom has been lost. If (6) is inconsistent, that specific globally complementary representation does not exist; the original source might still be feasible, so do not return source NO from it.

If successful, fix any solution eta. Transform each actual local menu by the resulting gauge g'_v, obtaining a genuine matroid M_v of bases B_v. Its rank is the common base cardinality. The choices may dualize entire exchange components, preserving exact menu backs.

Take actual halfedge ground set P consisting of all labeled ports. On P form:

* M_part: the partition matroid with one block {a,b} per actual shared variable, capacity one.
* M_loc: the direct sum of all recognized local matroids M_v, with each on its actual port labels.

Both matroids have finite polynomial independence oracles from the supplied tables: partition means at most one element in each actual pair, and local independence means every region's selected subset is contained in some actual base in its finite true menu. Since those menus satisfy the base axioms, this extension-to-base test is exactly the local matroid independence condition. No linear representation is required.

Let E be the number of shared variables. If total local rank differs from E, the already verified complementary chart is truly infeasible: any physical solution would choose a base at each region and exactly one selected halfedge at each shared variable, making both total counts equal. If ranks agree, a common independent set of size E is exactly a common base. In it every partition block selects one endpoint and every local matroid selects a full base (otherwise their rank sum would not be reached). Set physical ports via the inverse actual gauge x=z XOR g', so transformed complement restores (5). This gives true local profiles and actual private witnesses to backfill each original region. Conversely every physical solution maps by the same verified gauge to such a common base. Therefore, **conditional only on the verified exact menus and complementary gauge compatibility**, common-base gluing is a complete exact decision/optimization backend, not merely a sufficient relaxation. An exact absence of a common base proves source NO on this verified chart.

The number of compatible gauges need not be explored for rank balance or solution existence. Once any compatible gauge is fixed, the correspondence just proved is bijective on port patterns and exact feasibility semantics. In particular a different compatible gauge cannot fix a true absence of a common base under the first gauge. More locally, connected components of the global exchange-component graph may be simultaneously dualized; each has two port incidences per internal shared edge, so its rank changes from r to 2|E_component|-r. The necessary local equality r=|E_component| is invariant.

### 2.1 Classical matroid intersection backend and exact check

Use standard finite unweighted matroid intersection to find a largest common independent set. We include its augmenting argument to state the exact oracle requirements.

Let I be common independent for matroids M1,M2 on finite ground P. Build a directed exchange graph with vertices P. Sources are x outside I for which I+x is independent in M1; sinks are x outside I for which I+x is independent in M2. There is an arc y to x for y in I,x outside I whenever I-y+x is independent in M1, and an arc x to y whenever that swap is independent in M2.

If a source-to-sink path exists, choose a shortest one, alternating

    x_0,y_1,x_1,...,y_t,x_t.

Then toggle the path vertices: remove all its y_j and add all its x_j. The result is independent in both matroids and has cardinality |I|+1. For completeness, use the standard matroid fundamental-circuit property: when I is independent but x cannot be added, I+x contains a unique circuit C, and I-y+x is independent precisely for y in C minus x. For M1, x_j (j>=1) is not a source or the path would be shorter. Its fundamental circuit contains y_j, and contains no earlier y_i with i<j (such an arc would shortcut the path). Starting with I minus all path y's, add x_t,x_{t-1},...,x_1 in reverse order. At the step adding x_j, the already retained I elements and the previously added x_h (h>j) all lie in the closure of I-y_j: the original elements trivially, and the circuit of x_h avoids the earlier y_j. But x_j is not in that closure because its circuit contains y_j. Thus the additions preserve independence. Finally add x_0 which lies outside the closure of I (a source), and all previous added x_j are in that closure. The argument for M2 is symmetric in the forward order x_0,...,x_{t-1} using the arcs x_i to y_{i+1} and no later y_j shortcut; finish with x_t outside the closure of I. Here the standard closure/circuit facts follow from the ordinary matroid independence/base axioms; no representability needed.

If no source-to-sink path exists, let Q be the reachable vertices. For M1, every x outside I and outside Q is not a source and its fundamental circuit contains no y in I intersect Q (otherwise reachable). Thus x lies in the closure of I\Q, so rank_M1(P\Q)=|I\Q|. For M2, every x outside I in Q is not a sink; its fundamental circuit lies in (I intersect Q)+x because all its exchange neighbors are reachable, so rank_M2(Q)=|I intersect Q|. Any common independent set J has

    |J| <= rank_M1(P\Q) + rank_M2(Q) = |I|.

Therefore the current I is maximum. This also gives a finite optimality certificate in terms of the genuine independence oracles. There are at most |P| augmentations, each using polynomially many independence tests and a graph search. This is the classical augmenting-path theorem of matroid intersection specialized to our explicit menus. We do not claim its invention.

After obtaining a common base, verify each local selected profile lies in the original actual menu after reversing its gauge, verify all shared bit consistency equations, and verify all original physical constraints on private-backfill witnesses. This prevents a false positive from any parser or table error. Completeness requires the exact tables, not just final verification alone.

### 2.2 Measured few incompatible edges, optional extension

Suppose a verified set J of h actual shared edges is removed from the XOR compatibility system (6), making it consistent. Enumerate the 2^h physical bit choices on those removed shared variables, respecting their given sign relation. At each such branch, pin their actual local port values in the original menus, then remove those ports.

A pinned base menu remains a matroid base menu on the remaining ground after gauge: condition on a set of selected ports (contract them) and a disjoint set of unselected ports (delete them), provided a genuine base realizing those pins exists. Indeed all bases containing the selected and avoiding the unselected, with selected elements removed, form exactly the appropriate deletion/contraction minor's bases when its rank reaches the required cardinality; otherwise no such local profiles and the branch is infeasible. This can alternatively be verified directly from the exact restricted table. Keep any old chosen gauge solution on the surviving ports; it still satisfies all remaining actual complement equations. Apply common-base gluing to every branch. An exact true target has one of the enumerated physical assignments, so this is complete in the supplied small h modulator parameter. Enumeration is not an unconditional bound on h.

A mechanical search for an h-edge deletion modulator can branch on the actual edges of a discovered inconsistent XOR cycle (including contradictory parallel edges and loops), because every compatible-deletion solution removes at least one edge of that cycle. Each branch deletes one actual shared edge, recomputes, and stops at depth h. This is N^{O(h)} for N the actual input encoding size, so conditional quasipolynomial at h=O(log N), with no general small h claim. One may also invoke established signed edge-deletion algorithms with their actual premises.

## 3. Strict nonrepresentable local matroid

Use eight port elements split into four labeled disjoint pairs A,B,C,D. Define the rank-four menu of all 4-element subsets except the five forbidden unions

    A∪B, A∪C, A∪D, B∪C, B∪D.

There are binom(8,4)-5=65 bases. This is the Vámos matroid. We verify the needed properties directly.

**Base exchange.** Any two deleted 4-subsets intersect in zero or two elements (never in three). Take two surviving bases S,T and e in S\T. If there is just one candidate f in T\S then S-e+f=T is a base. If there are at least two candidates, their resulting size-four subsets share the three elements S-e. At most one such candidate can be one of the deleted forbidden sets, because forbidden sets never share three elements. Thus there is always a valid exchange. This verifies the base family.

**Rank facts.** Each named pair A,B,C,D has rank two because every pair extends to a surviving 4-subset. Each of the five deleted unions has rank three: its four elements are not a base, and every three-element subset extends to a surviving base (choose any fourth element outside it; at most one candidate four-set is forbidden by the same three-intersection property). The remaining union C∪D has rank four. Both A∪B∪C and A∪B∪D have rank four, since for example a 4-set containing one element from each of three named pairs (and an extra from one) is not any deleted union. All rank facts can also be computed directly from the 65 bases.

**Nonrepresentability over any field.** Suppose a linear representation exists. Let U,V,W,X be the respective two-dimensional column spans of pairs A,B,C,D. Since rank(A∪B)=3, U∩V is a line L. The subspace W has one-dimensional intersection with each U and V. If W does not contain L, those two intersection lines are distinct (a common line would necessarily be L), so they span W and show W lies in U+V. This would force rank(A∪B∪C)<=3, a contradiction. Hence W contains L. The same argument using D shows X contains L. Thus W∩X contains L, making rank(C∪D)<=3, contradicting its rank four. This is elementary and uses no field characteristic assumption. Therefore a field-linear representation of this local matroid cannot be the reason for the global tractability.

The actual exchange graph of this menu is complete on its eight elements: for any distinct i,j choose three remaining elements T. Among binom(6,3)=20 choices, at most ten are ruled out by T+i or T+j being one of the five deleted bases (each forbidden set fixes at most one such triple per endpoint). At least one gives two bases differing exactly in i,j. Thus this local base matroid has one exchange component, although the general theorem does not require connectedness.

## 4. Growing ordinary physical OR3 carrier and blind exact parser

Take m>=5, t=m^2, with interaction graph on the two-dimensional torus (Z/mZ)^2. Join each vertex to its neighbors in the directions

    ±(1,0), ±(0,1), ±(1,1), ±(1,-1).

For m>=5 these are eight distinct nonzero neighbors and give a simple connected 8-regular graph; the horizontal and vertical edges already connect it. It has 4t undirected edges. For existence of a planted feasible port pattern, orient the four positive listed directions from each vertex, so each vertex has four outgoing and four incoming edges. At each vertex assign its four outgoing ports to the labels in C∪D and its incoming ports to A∪B. This orientation and local role naming are used only in constructing the instance/existence proof, not supplied to the blind solver. Each interaction edge is one actual shared Boolean variable y_e, present as the same physical bit at each endpoint.

At each vertex take the true local menu R_v given by the above Vámos base indicator after complementing the incoming port bits. Thus for the actual physical word y_e=1 for all interaction edges, the transformed selected set at each vertex is C∪D, an allowed base. The gauge at an edge's two ends differs in exactly one bit, so the desired global complement equations are compatible. The recognition algorithm need not know this gauge: its complete local/gobal XOR acquisition from the actual tables finds some compatible gauge and glues them by the ordinary common-base backend.

This carrier has unbounded interaction treewidth; it contains the ordinary m by m rectangular grid. For an elementary lower bound, in that grid consider all connected row-union-column crosses. Any two cross subgraphs intersect. Their bag subtrees in any tree decomposition are connected and pairwise intersect, hence have a common bag by the Helly property of subtrees of a tree. Such a bag meets every cross. A set of fewer than m vertices misses some row and some column, and hence misses their cross. Thus every decomposition has a bag of size >=m. The supergraph's treewidth is at least m-1. The global halfedge gluing therefore does not rely on a bounded-width interaction graph.

### 4.1 Actual proper OR3 encoding, exact boundary truth table

An 8-bit Boolean port menu of size 65 has 2^8-65=191 forbidden profiles. For each forbidden profile f on the eight actual shared variables create the eight-literal clause

    l_1 OR ... OR l_8,

where l_i is the positive literal if f_i=0 and negative if f_i=1, so this clause is false exactly on that one profile. Replace the length-eight clause by the following actual proper length-three clauses, using five fresh private auxiliary variables z_1,...,z_5 assigned exclusively to this one chain:

    (l_1 OR l_2 OR z_1),
    (not z_1 OR l_3 OR z_2),
    (not z_2 OR l_4 OR z_3),
    (not z_3 OR l_5 OR z_4),
    (not z_4 OR l_6 OR z_5),
    (not z_5 OR l_7 OR l_8).

The exact existential relation of this chain on its eight distinct actual ports is the original eight-literal clause. If all visible literals are false, the first row forces z_1=1, the next forces z_2=1, continuing through z_5=1, contradicting the final row. Otherwise let z_1 be the bit asserting both first visible literals false; recursively z_j is 1 iff z_{j-1}=1 and the new visible literal is false. All initial/interior rows are satisfied, and the final row succeeds since some visible literal in the eight is true. This provides exact private witness backfill for every allowed visible pattern.

All 191 chains at a vertex use distinct private labels and the same eight actual ports. So the exact projected local menu is precisely R_v: every forbidden pattern fails its own chain, and every allowed pattern makes each chain satisfiable simultaneously with their independent private witnesses. There are no fake latent constraints, no relaxation, and no hidden relation equality assumption.

Physical counts per vertex: 191*6=1146 distinct proper OR3 rows and 191*5=955 private variables. Globally the visible variables are one per interaction edge, 4t; total physical variables 959t, rows 1146t. Every private variable has occurrence degree two with opposite literal signs on its two chain rows. Every visible variable appears once in each of 191 chains at each of its two endpoints, hence occurrence degree 382. These are all fixed bounded occurrences independent of m, but plainly NOT native degree-three and NOT ordinary exact5. All clause scopes are proper with three distinct labels. Each row contains at least one fresh chain auxiliary, so different chains' rows cannot duplicate. Within a chain the private sets differ along the path, so all six rows distinct. Incidence connectivity follows because every chain connects its eight visible ports via its private path, and the interaction graph is connected.

### 4.2 Blind exact acquisition from the raw signed clauses

For this constructed family a parser can recover the verified region menus from raw physical rows only.

1. Count actual variable occurrences. Visible variables are exactly those of degree 382; all others degree two, with opposite signs. Verify those degree/sign conditions.
2. Form graph on physical rows joining the two rows of each private variable. Its connected components must be paths of six rows (verify actual endpoint/internal path degrees), each using exactly five private variables. The visible literal occurrences in the component must use exactly eight distinct visible labels. In the constructed family this follows directly from the chain encoding, but verify it mechanically.
3. If private signs are arbitrary opposite pairs under row-path ordering, re-complement each private variable locally or argue by propagation from endpoints: when every visible literal is false, the endpoint forces its private literal true, the adjacent row sees that opposite literal false and forces the next private, and the final endpoint contradicts. If any visible literal is true at some row, propagate the satisfying private choices inward from both ends to that row; the row itself is satisfied. Thus the exact projected clause is the disjunction of its eight actual visible literals, regardless of path direction or which private labels were negated. Decode its one forbidden visible pattern directly from those signs. One can also enumerate the 2^5 private bits for each local visible pattern since this is fixed size.
4. Group chains by the same sorted set of eight visible labels. In the physical graph, distinct vertices have distinct incident-edge sets (a simple graph with degree eight has at most one shared edge between a pair of vertices). Each group therefore recovers precisely a local packet, with exactly 191 distinct forbidden visible profiles; complement these in the 256 actual bit patterns to get its complete 65-profile menu. Verify each physical visible variable belongs to exactly two groups. All private labels are disjoint by component definition, and every physical row is covered.
5. Run the complete local signable-matroid recognition §1 on the recovered actual relations, then actual component XOR compatibility §2 and common-base matroid intersection. Reverse the chosen gauge and backfill each 5-variable chain using its true local visible profile. Verify every original clause directly.

The only use of the named orientation, named Vámos pairs, or all-one visible witness in the construction is the existence proof. They are not inputs to this parser. The actual local truth tables are obtained exactly from signed clause chains, not inferred from arbitrary counts or tuple equality frequencies. The structural tests are conditional and may fail on unrelated OR3 instances. This explicit bounded-occurrence physical family is not a proof that generic raw source menus are signable, that generic variables have two region incidences, or that any native high-girth compilation retains the property.

## 5. Immutable exact finite controls

Standalone JavaScript replay without dependencies:

    c4-abstract-signable-matroid-base-menu-XOR-complete-recognition-global-halfedge-common-base-Vamos-cubic-clause-chain-blind-parser-replay-20261228.js

The replay first independently enumerates all Boolean relations on a=0,1,2,3,4 labeled bits. For the ground truth it enumerates every nonempty equal-cardinality base family, checks the actual exchange axiom, and takes the union of all its coordinate-complement translates. It then compares our new complete XOR recognition algorithm to that truth set on **all** relations, including empty. Exact results:

|a|relations tested|actual labeled matroid base families|signable Boolean menus|
|---:|---:|---:|---:|
|0|2|1|1|
|1|4|2|2|
|2|16|5|6|
|3|256|16|28|
|4|65536|68|212|

All 65,814 complete classification comparisons pass. This is independent finite checking of the recognition formula, not a general proof by enumeration; §1 gives the proof.

The replay also directly checks the 65 Vámos bases against base exchange, and all stated rank values by max intersection with a base.

Finally it builds exactly one fixed physical carrier m=5, t=25 according to §4, with no seed/tuning. It constructs actual signed rows and variable IDs and then discards the named roles for parser logic: parser uses only raw signed rows, actual occurrence degrees, private-chain components, and sorted visible scopes. It recovers all 4,775 private chains, 25 local menus each of size 65, actual 100 visible shared variables, and verifies each local exchange-component decomposition (one per node). Global XOR has one connected component and is consistent. The implemented standard augmenting-path common-base algorithm tests actual table-derived independence, yields a common base of size 100 after 100 augmentations, maximum augmenting path length one in this fixed example. The inverse gauges agree on all actual shared variables, and exhaustive local private witness search (at most 32 states per chain) yields a full physical word satisfying all 28,650 original proper OR3 rows on 23,975 variables. All physical rows checked; recovered word happens to select all 100 visible variables, but no such word was supplied to the parser or optimizer. The finite positive test is not evidence of generic cost or hardness.

## 6. Scope

Complete mechanical local recognition of explicit finite signable matroid-base relations with all gauge freedoms identified, and exact global common-base composition when actual physical shared variables appear twice with compatible complement gauge, is proved. The global oracle method is classical matroid intersection; the new part is the acquisition/correctness bridge from actual signed Boolean region menus, including arbitrary matroids, componentwise dualization and precise XOR consistency. The strict connected ordinary bounded-occurrence OR3 family uses a genuinely nonrepresentable matroid and unbounded interaction width, with complete exact raw parser and original-clause witness. It is not native cubic B2, not exact5, not a theorem on arbitrary source partitioning or gauge compatibility, no general NP inclusion, and no arbitrary solver lower bound. All table acquisition and optional modulator sizes are measured.
