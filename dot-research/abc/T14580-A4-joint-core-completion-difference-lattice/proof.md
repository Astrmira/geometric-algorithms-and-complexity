# Exact joint core prescription, a difference-network fibre, and distributive lattice of all peripheral completions

## External provenance and what is solved

Iga–Maddox, *Pebble Sets in Convex Polygons*, Discrete & Computational Geometry 38 (2007), 680–700, DOI 10.1007/s00454-007-9030-1, Section 6 p.700 sought a refined counting object for ordinary pebble sets, and explicitly asked for a corresponding description when there are two core points or more generally, after their one-core count (Proposition 23 and Corollary 24). They also proposed the arbitrary positive integer triangle multiplicity k. Published primary source https://link.springer.com/content/pdf/10.1007/s00454-007-9030-1.pdf#page=21 . The earlier T14555 packet completely solved the single-chamber viability/maximum multiplicity subproblem. The present theorem handles **arbitrary exact joint core content**, and gives a concrete counting object for every fixed ordinary or multiple core prescription. We do not claim a polynomial-time algorithm for counting all possible core contents or all pebble sets globally, or assert priority beyond the checked primary context.

Let P be a strictly convex m-gon, m≥4, with arbitrary interior chord concurrence, and all measures line-null. Peripheral chambers are the open arrangement chambers within at least one singleton ear; equivalently they touch an original vertex. Core chambers are the others. Fix an arbitrary nonnegative atomic measure ν on core chambers (one may specify physical representatives in them), integral for the integer model. We seek k-fold pebble sets/measure with **exactly ν as their core content**: all additional mass is peripheral. For integer k, counts mean chamber-equivalence classes, as in the classical paper, not uncountably many geometric representatives in one chamber.

We prove:

1. There is a finite difference-constraint network on m(m−1)/2 vertices and O(m²) arcs whose feasibility is exactly the desired peripheral completion. In particular for integral ν and k, fractional peripheral completion exists iff integral peripheral completion exists, with a polynomial-time exact decision and construction (compact chamber counts). This is a full characterization of joint core prescription, not just its individual coordinate bounds.
2. The feasible core-vector projection is explicitly characterized by directed cycle inequalities in this network. Membership and separation are polynomial-time using a positive-cycle algorithm. Its integral core vectors admit integral peripheral extensions, though the core polytope itself need not be integral.
3. Canonically assigning each edge chamber to its counterclockwise initial endpoint gives a bijection between all peripheral chamber-count completions and bounded normalized integer potentials of a slightly enriched difference network. These form a finite distributive lattice, hence equivalently the order ideals of an explicit finite threshold poset. For k=1 its size is O(m³); for general integer k the size bound O(m³k) is pseudopolynomial. This is an exact count reduction for any fixed collection of two, three, or arbitrarily many core points, not a claim that arbitrary poset ideal counting is polynomial.
4. The exact possible core-content family is not downward closed. On a genuine twelve-vertex stock, four specified core chambers can each occur once together, uniquely up to peripheral chamber equivalence; all six pairs admit completions, but one triple is impossible with exactly those three core points. A nine-inequality cycle gives a simple exact obstruction; the fourth core point cancels it. This is not a violation of the tautological heredity of the *at least specified points* semantics.

For m=3 there is one open chamber and no strict core, so the ordinary or k-fold prescription is immediate: k points there. We use m≥4 for the edge/ear chamber canonical assignment.

## 1. Near-vertex peripheral parametrization

Index vertices v_0,...,v_{m−1} counterclockwise. Each open ear triangle at v_i has only chords incident to v_i in its interior (all other original vertices lie on the complementary closed halfplane). Its chambers are precisely the strict angular sectors at v_i between consecutive rays to other vertices, in the order v_{i+1},...,v_{i−1}. Any peripheral chamber point can be moved sufficiently close to its incident original vertex within its same chamber without changing any original triangle/chord membership.

The only chambers incident with two original vertices are the edge-near chambers B_i along hull edge (v_i,v_{i+1}). Indeed nonadjacent open ears are disjoint; adjacent open-ear overlap is the entire corresponding edge-near chamber and no diagonal enters it (would require both adjacent apex endpoints). In the angular sectors at v_i, the first sector belongs to B_i and the last sector belongs to B_{i−1}. For m=4 this still holds (there are two sectors at each vertex).

Choose any assignment of each peripheral mass to one incident vertex and its angular sector. Let F_i(j) be the cumulative peripheral mass in sectors from the ray to v_{i+1} up to the ray to v_j. Necessarily, in the indicated cyclic order, F_i is nondecreasing with starting value F_i(i+1)=0 and last value t_i=F_i(i−1), the total assigned mass at i. Conversely every such nonnegative prefix system can be realized by its successive differences as actual near-vertex peripheral sector masses. Choose representative points near v_i preserving all nonincident chord signs and strictly within the sectors; for integral masses use distinct representatives in the same open chambers. This satisfies the strict geometry by finiteness and convexity, not a relaxation.

For i<j<l, the added peripheral mass in triangle (v_i,v_j,v_l) is
    F_i(l)−F_i(j) + F_j(i)−F_j(l) + F_l(j)−F_l(i).
Writing c_ij=F_j(i)−F_i(j) (antisymmetric on all ordered distinct pairs), this equals c_ij+c_jl−c_il.

For i<j define h_ij to be the prescribed ν mass in the open cap along the counterclockwise boundary from v_i to v_j. The three chord sides partition that cap, giving the exact identity
                  h_il = h_ij + h_jl + ν(T_ijl),                    (1)
for i<j<l. Also h_{i,i+1}=0 and h_{0,m−1}=W where W=ν(P). These assertions use the specified open, line-null model; for h_{0,m−1} the complement is the closing hull edge.

## 2. Exact difference network and both directions

For each unordered pair i<j take a scalar variable x_ij. Introduce ordered expressions
           G_ij = x_ij                 if i<j,
           G_ji = x_ij + k + h_ij      if i<j.                      (2)
For each vertex i require G_ij to be nondecreasing along the cyclic neighbor order j=i+1,...,i−1. These are difference inequalities, one per consecutive pair in this order (O(m²)). The graph imposes no extra restriction yet on which endpoint gets an edge-near mass.

### From a feasible difference network to an actual completion

Given such G, set B_i=G_{i,i+1} and F_i(j)=G_ij−B_i. These are precisely the nondecreasing prefixes starting at zero, so realize their successive nonnegative differences as peripheral masses. Then
              c_ij = G_ji−G_ij + B_i−B_j
                   = k+h_ij+B_i−B_j  for i<j.
For any CCW triangle i<j<l, its added mass equals
           c_ij+c_jl−c_il = k+h_ij+h_jl−h_il
                          = k−ν(T_ijl)
by (1). Thus every original triangle has mass exactly k after the prescribed ν is included. Whole-polygon triangulation immediately gives total k(m−2). The constructed additions are all peripheral, so the exact core content is ν. This proof also covers zero target weights and arbitrary nonnegative fractional weights.

### From every actual completion to a feasible difference network

Start with an actual completion; choose one incident vertex assignment of each peripheral chamber and define its prefixes F_i. Its triangle loads imply for every i<j<l that c_ij+c_jl−c_il=k−ν(T_ijl). Define the antisymmetric ordered cochain a_ij=k+h_ij for i<j and a_ji=−a_ij. By (1), its triangle sum is also k−ν(T_ijl). Hence b_ij=c_ij−a_ij has zero sum around every triangle. On the complete graph any such antisymmetric closed cochain is a difference of vertex potentials: taking B_0=0 and B_i=−b_{0i} gives b_ij=B_i−B_j by the triangle relation with 0. Put G_ij=F_i(j)+B_i. Then G_ji−G_ij=c_ij+B_j−B_i=a_ij=k+h_ij, so (2) holds and the neighbor monotonicity holds by the prefixes. This is the exact reverse direction.

Thus feasibility over reals corresponds exactly to nonnegative real peripheral additions, and feasibility over integers corresponds exactly to integer peripheral additions when k, ν are integral. The graph only has inequalities x_v≥x_u+w, with w an integer if h,k are integral. Such a finite difference system is real feasible iff it has no positive-weight directed cycle, and in that case the maximum path weights from an added zero-edge source form a feasible integral potential if w are integers: no positive cycle allows removal of repeated vertices without lowering path weight, so each maximum is finite. This constructs compact physical chamber counts by the previous map. Standard Bellman–Ford sign reversal implements it in O(m⁴) graph arithmetic operations; computing the h values from prescribed physical points takes O(m²) cap tests per occupied input chamber. Bit complexity is polynomial for rational coordinates and rational weights. The physical list may be output by duplication only if requested; compact counts need not grow linearly with the numerical magnitude of k.

## 3. Core projection as a cycle polytope

The base graph has an especially explicit form. A variable x_ij (i<j) sits on the upper-triangular index grid. Its inequalities are exactly:

* For j+1<m, x_{i,j+1}≥x_ij, from two later vertices in the neighbor scan of i.
* For i+1<j, x_{i+1,j}≥x_ij+h_ij−h_{i+1,j}, from two earlier vertices in the neighbor scan of j.
* For 0<i<m−1, x_{0,i}≥x_{i,m−1}−k−h_{0,i}, from the wrap step m−1→0 in the neighbor scan of i.

All first- and second-type arcs increase i+j, so every directed cycle includes at least one third-type wrap arc. For cycle D let L_D(ν) be the sum of its vertical h differences minus the sum of its wrap h_{0,i} terms, and let ℓ_D be its number of wrap arcs. (Horizontal weights are zero.) Nonnegative ν is a feasible exact core content at multiplicity k iff for every simple directed cycle D,
                         L_D(ν) ≤ ℓ_D k.                           (3)
Indeed the cycle weights are exactly L_D(ν)−ℓ_D k. Arbitrary directed cycles decompose into simple ones; nonexistence of positive cycles is precisely graph feasibility. The entire core projection is thus a finite linear-inequality description (potentially many cycles), with polynomial-time separating witness. All h are explicit linear forms of actual core chamber masses. For fixed ν, the least feasible real k≥0 is the maximum of 0 and the finite cycle ratios L_D(ν)/ℓ_D. When ν is integral, the least feasible integer k is its ceiling, with integer completion via Section 2. A sufficiently large k is always feasible by summing the individual d-fold peripheral constructions from T14555 for every positive target unit (scaled if fractional). No global A4 shaving conclusion follows because that problem further constrains the peripheral counts rather than merely permitting them.

Equation (3) is the full linear projection onto prescribed core coordinates; the fibre over any feasible integer vector at integer k admits an integer extension. This does not say all vertices of the core projection itself are integral.

## 4. Canonical assignment, exact count bijection, distributive lattice

To count physical chamber-equivalence completions uniquely, assign each edge-near chamber B_i to its initial vertex v_i, and never to v_{i+1}. This means no mass is assigned to the last angular sector at any vertex. In the G network add the equality between the last and penultimate prefix values for each i, equivalently the reverse inequality cancelling their already present monotone comparison. These are still difference constraints. Every physical peripheral completion admits that canonical representation, and the new network represents exactly those. All distinct one-ear-only chambers at a given vertex have distinct sectors, while an edge chamber now has just one allowed sector, so peripheral mass vectors correspond one-to-one to the assigned sector counts.

Normalize the common gauge by x_{0,1}=G_{0,1}=B_0=0. The reverse map from canonical sector counts has unique normalized potentials: F_i is uniquely defined by the counts. The closed-cochain argument gives B_i unique up to one common constant, and normalization removes that constant. Equivalently the adjacent reciprocal equation for i≥1 gives
        B_i+t_i=G_{i,i−1}=G_{i−1,i}+k=B_{i−1}+k,
        B_i=B_{i−1}+k−t_i.
Conversely G yields the unique canonical counts by consecutive prefix differences. Hence this is a bijection, for every fixed prescribed core ν, between normalized feasible G and peripheral chamber-count completions, including integer ones. It does not count coordinate choices within a chamber, which are irrelevant in the usual pebble-set equivalence.

All t_i satisfy 0≤t_i≤k: the points assigned to v_i lie within its own open ear, whose full mass is k. The constructed feasibility guarantee ensures this regardless of how many assigned points are near adjacent corners. Thus the normalized B_i satisfy 0≤B_i≤(m−1)k, and every G_ij as well as every x_ij lies in [0,mk] because F_i≤t_i≤k. Consequently the integer feasible potentials live in a finite box.

If x and y satisfy the same difference inequalities, their coordinatewise maximum and coordinatewise minimum do also: for x_v≥x_u+w, y_v≥y_u+w, both max and min preserve that inequality because adding w commutes with max/min. Gauge and equality constraints are preserved. Hence the finite integer solution set, if nonempty, is a distributive lattice under coordinatewise max/min.

An explicit order ideal count representation is obtained using threshold nodes (v,r), for every variable v and integer r=1,...,mk. The node means x_v≥r. It implies the lower threshold (v,r−1) where present. For every difference constraint x_v≥x_u+w and threshold r∈{0,...,mk}, add the implication x_u≥r ⇒ x_v≥r+w. Thresholds ≤0 are true constants and those >mk false; the r=0 antecedent is always true. Enforce the gauge's forced false nodes. Collapse implication strongly connected components, propagate forced truth and falsity, and use the remaining implication DAG as a partial order, oriented with a consequent below its antecedent. Its order ideals are exactly the possible selected true threshold sets; nesting makes them correspond uniquely to integer potential coordinates, and considering r=x_u proves precisely every inequality. The forced nodes are removed after propagation (if inconsistent there are zero feasible solutions). Thus the **number of distinct peripheral completions of the specified core multiset** is exactly the number of order ideals of this explicit poset. For k=1 the number of threshold nodes and implications is O(m³) (base graph O(m²), threshold range m). For arbitrary integer k this size is O(m³k), a pseudopolynomial bound. A compact difference network gives polynomial-time decision even for binary k; this expansion is for exact combinatorial counting, not a claim of a polynomial-time ideal-count algorithm.

The full possible distribution of core content is therefore characterized by (3), and every fibre is explicitly represented. This provides the refined counting object across arbitrary core prescriptions requested in spirit by the external Section 6 question. It does not count all fibres simultaneously in polynomial time or prove a closed formula for all polygons.

## 5. A literal non-hereditary exact-core family, with nine-edge obstruction

Use the twelve-vertex actual integer-coordinate stock from A4-twelve-stock-eight-fan-gap, also in certificate.json. Reconstruct the full normalized rational cell centroids using the verifier's arrangement face walk and sort them lexicographically as homogeneous triples. Four specified physical core cells have zero-based sorted indices 409, 414, 424, 433. Each prescribed singleton has exactly 64 canonical peripheral completions at k=1. The six two-element subsets have exact completion counts 1 or 16 (all feasible). The three-element subsets have counts 4,4,4, except the prescription {414,424,433}, whose count is zero. All four prescribed together have exactly one completion. The explicit ten occupied chambers of that solution have sorted indices
         409,414,424,433,539,540,542,543,545,549.
The last six are alternate hull-edge chambers; all ten points give unit load in every original triangle (direct exact physical membership checks).

There is a small independent direct obstruction for the impossible triple. In the base G network use the following nine comparisons, each specified as (source i, earlier neighbor j, later neighbor l), meaning G_i,l≥G_i,j. They are valid long comparisons by transitivity of the cyclic neighbor monotonicity:
    (4,0,2), (2,4,8), (8,2,6), (6,8,11), (6,11,0),
    (0,6,10), (10,0,4), (4,10,11), (4,11,0).
The unordered source-pair variables cancel in this closed sequence. With core masses supported on the four specified cells, direct signed-chord evaluation of the offsets yields the resulting necessary inequality
             −y_409 + y_414 + y_424 + y_433 ≤ 2k.                   (4)
Specifically the total arc-weight coefficient for k is −2 and those for the four listed masses are −1,1,1,1. The verifier checks every long monotone order, exact cycle closure, and all determinant offsets. Thus exact core content {414,424,433} at k=1 produces a positive cycle of weight 1, so it has no fractional or integer peripheral completion. Adding cell 409 brings the cycle weight to zero; the above physical ten-chamber integer configuration proves genuine joint feasibility. This is a real compensation obstruction, not merely failure of a search or one particular extension. The exact-core family of supports is not hereditary; note that a set whose exact content includes all four also of course contains the three, so the semantics "at least these three" is feasible and distinct. Inequality (4) is restricted to the four-cell subspace; other core cells can contribute their own coefficients, so we do not assert that every set containing the triple must contain this specific fourth cell regardless of additional core contents.

## 6. Independent exact native controls

verify.py uses only Python's standard library. It reconstructs full physical arrangements by exact homogeneous determinants and rational face centroids, including concurrent diagonal stocks. For 15 actual rational convex stocks, sizes 4–13, multiplicities 1,2,3 as listed (not every combination of m,k), it compares two independent exact counting mechanisms on 9816 actual prescribed core multisets. The first enumerates complete physical peripheral multisets satisfying residual original rooted fan labels: at each step it chooses a deficit label, tries every possible multiset of all rows covering that label, updates its residual labels and recurses; once the label is exhausted all other rows covering it are forbidden. This counts each chamber configuration once. Fan unit loads suffice for all triangle loads by triangulating caps in vertex fans and subtracting complementary caps, as in (1). The second independently computes all h values by signed cap tests, creates the difference network with canonical edge assignment, normalizes x_{0,1}=0, and exhausts bounded integer potentials by exact lower/upper propagation and value branching. It requires no numerical optimizer, LP solver, or approximate geometry. The checked prescriptions include every singleton and all core pairs on the small banks, sampled high-multiplicity and multidimensional core prescriptions, and all subsets of the literal four-cell dependency above.

The two exact counts agree in every case: 467 positive prescriptions, including 302 positive multiple-core prescriptions, 18419 memoized physical recursion states, 36650 difference-network recursion nodes, and 14221 total matching completion counts across the bank (not necessarily distinct across different experiments). The largest per-prescription count is 3328, and the largest feasible prescribed total in this bank is four core points. The literal n12 ordinary stock has exactly 51 total completions of the six two-cell prescriptions in the four-cell subspace, 12 across its four triples and exactly 1 for its quadruple. The nine-edge cycle coefficients and actual full ten-point triangle loads are independently verified.

## 7. External ledger

* Iga–Maddox 2007 §6 p.700 expressly asked for the description of two or more core points and a refined counting object (after one-core count). The fixed exact multi-core peripheral completion theorem and its poset count bijection answer this structural question for any number of specified core chambers; the count is reduced to a general poset, not declared tractable or a closed-form global enumeration.
* Their suggested arbitrary k-fold extension is handled by the same difference network; the individual sharp occupancy theorem from the preceding packet is separate, and the present theorem gives full joint core projection and canonical fibres. Overall structure is explicit, while complexity of counting all possible core vectors and simple classifications by geometry remain open.
* The real non-hereditary example and signed cycle inequality are new structural obstructions in this exact prescription model. They are not represented as a refutation of an explicit historical conjecture, nor as an A4 full continuous-shaving negative witness.