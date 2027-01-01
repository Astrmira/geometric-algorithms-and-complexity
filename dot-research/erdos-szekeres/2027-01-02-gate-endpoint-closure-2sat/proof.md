# Exact distributive endpoint closure and central-path compression obstruction

**Setting.** In the actual two-three-edge-gate model, H=(v0,…,v5) is the true convex hull, no three points collinear, all inner pair lines separate v0,v3, and the maximum convex subset size is six. Let Q contain n≥2 inner points. The known gate scan gives each point a distinct monotone path from (0,3) to (4,7) within 1≤Y−X≤5, with coordinate records at its pair events. We enlarge the ordinary max-update schedule to *any* integer coordinate schedule at all actual pair events, nondecreasing on each point in chronological angle order, satisfying the same strict gate inequalities. This enlargement still gives the distinct-label injection and all previously used arbitrary-label necessary geometry: only the inequalities and monotone chronology were used in those arguments, not max-update causality. Every ordinary max-update schedule is included.

A central label is a path whose first and last unit steps are of the same type. There are 26 central labels. A natural compression conjecture would make every real point central by choosing coordinate records and fillings cleverly, proving the desired inner upper26. We give an exact polynomial-time endpoint-pattern criterion, and a genuine GP convexity-six geometric counterexample to this conjecture **even in the enlarged schedule class**. The minimum necessary number of noncentral labels is exactly a variable-deletion problem for an explicitly geometric 2-CNF.

## 1. Separate difference-constraint systems

For every actual forward pair event e:p→q, orient so v0 is strictly on its left and v3 on its right. Write a∈{0,1,2}, b∈{3,4,5} for the entry/exit edge indices; 2≤b−a≤4. The actual coordinate inequality is

    a≤X_p<X_q<b≤Y_q<Y_p<6+a.                  (1)

Forward directions have a common positive projection: det(q−p,v0−v3)>0. Sorting their directions in this open half-circle gives an angle chronology. GP excludes equal incident directions; parallel disjoint pair events may be ordered arbitrarily and independently because they share no point.

At each endpoint of each event introduce a node. There are M=n(n−1) nodes. There are independent systems for X and Y−3. In X, both endpoint variables lie in [a,b−1], and X_q≥X_p+1. In normalized Y, both lie in [b−3,2+a], and the source variable is at least the target plus one. Between consecutive incident events at any point put a directed zero-weight nondecrease constraint. Put one weight-one arc from p-node to q-node in X and from q-node to p-node in normalized Y. Every inequality has form t_v≥t_u+w(u,v), w∈{0,1}, with specified integer lower and upper bounds at each node. The graph is acyclic: order by event chronology, breaking each event's two endpoint nodes in its own weight-one direction. Both systems are feasible by the original scan.

For any such DAG, let L(v)=maximum over predecessors u of lower(u)+longest weighted path u→v, and U(v)=minimum over successors w of upper(w)−longest weighted path v→w (including the zero path at a vertex). These are computed by forward/backward passes. Feasibility is equivalent to L(v)≤upper(v) for all v, or equivalently every lower-bound-to-upper-bound path satisfies the corresponding weighted inequality. The assignment t=L realizes it integrally.

## 2. First and last steps are exact endpoint constraints

No actual event can occupy (0,3) or (4,7): at a source, Y≥b+1≥4 and X≤b−2≤3; at a target, X≥a+1≥1 and Y≤a+4≤6. Every event vertex is in the band and in the fixed endpoint rectangle.

At a point p, let F_p and T_p denote its first and last incident event nodes. Its padded long path may start with an X step iff X(F_p)≥1; it may start with Y iff normalized Y(F_p)≥1. It may end with X iff X(T_p)≤3; it may end with Y iff normalized Y(T_p)≤3. These are exact, including events near a boundary, because no event is an initial/final endpoint. To construct the desired path, insert (1,3) or (0,4) before its first record and (3,7) or (4,6) after its last record, according to the chosen first/last steps. Each consecutive pair is componentwise nondecreasing. Any two ordered vertices of the band have a monotone in-band unit-step interpolation: take an available X step whenever it keeps gap≥1, otherwise the needed Y step. If only a Y step remains, its gap cannot exceed the endpoint gap≤5; similarly if horizontal is blocked at gap1, vertical must remain unless the endpoint equals the current vertex. This supplies the chosen first and last steps. Distinct points cannot have identical paths because their two actual recorded vertices at their mutual event satisfy strict opposite coordinate inequalities in (1), hence are incomparable on a monotone path.

Observe that central-X is exactly both the new X lower bound 1 at F_p and X upper bound 3 at T_p. Central-Y is the analogous two normalized-Y bounds. Conversely any central path forces these all-event interior margins.

## 3. Exact endpoint closure DAG

Let f_p be the bit that the first step is X, and z_p the bit that the last step is Y. Thus a central label is exactly f_p≠z_p. First X adds lower 1 at F_p in X; first Y adds lower 1 at F_p in normalized Y. Last X adds upper 3 at T_p in X; last Y adds upper 3 at T_p in normalized Y.

Feasibility of added bounds follows from the lower-to-upper path criterion. Old-old paths are already valid. A new lower at F_p is individually forbidden precisely if its original U(F_p)<1. A new upper at T_p is individually forbidden precisely if its original L(T_p)>3. These are unary constraints on the corresponding endpoint bit. The only remaining type is a new lower 1 at F_p and new upper 3 at T_q in the same axis: the pair is incompatible iff the longest weighted path F_p→T_q has length ≥3. X weight-one edges follow the true common forward projection direction; Y weight-one edges go in its reverse. The zero-weight edges preserve their point. In X, strict transfers in such a path are exactly a forward left-turn (cup) chain, because chronology at the shared point forces its next forward angle to exceed its previous one. Conversely any such cup gives the path by waiting on zero arcs to the appropriate events. In normalized Y the paths are reversed right-turn (cap) chains. Therefore:
* a forward cup of ≥3 edges from p to q forbids first-X at p jointly with last-X at q, equivalently f_p→z_q;
* a forward cap of ≥3 edges from p to q forbids first-Y at q jointly with last-Y at p, equivalently z_p→f_q.

There is no same-point positive-length path, since every strict transfer increases (X) or decreases (Y) the common point projection. Both kinds of Boolean implication strictly increase this projection, so the hard endpoint-bit implication graph is a DAG on 2n vertices. The set of feasible endpoint-bit assignments is exactly the family of its upward-closed sets satisfying the unary forced membership/exclusion constraints. In particular it is closed under coordinatewise union and intersection. No converse geometric realizability of a stock is claimed: the actual geometry and angle order are fixed here; only its permissible schedule/labels vary.

The entire relation is computable in O(n³) arithmetic/sign operations: sorting O(n²) events costs O(n² log n), the two difference DAGs have O(n²) nodes/arcs, their base L/U each cost O(n²), and n longest-path passes per axis supply all pair constraints. The output has O(n²) implications. This is an exact algebraic/real-arithmetic complexity statement (exact sign bit cost depends on input coordinates).

## 4. Exact central 2-SAT and minimum bad labels

To require any selected subset S⊆Q to be central, add f_p≠z_p for p∈S to the hard endpoint formula. This is 2-CNF, decidable by the standard implication/SCC test. Equivalently contract to one Boolean variable c_p=choose central X for each p∈S and leave other points uncolored. Unary X exclusion occurs if either X endpoint bound fails individually, and unary Y exclusion similarly. The cup path condition forbids both endpoints in S to be X, and the cap path condition forbids both to be Y. **No constraints involving uncolored points as selected endpoints are necessary**, because all their original event nodes and base bounds remain in the difference DAGs, but they contribute no new lower/upper bounds. Every potential lower-to-upper incompatibility among the selected bounds is exactly listed; a feasible central coloring therefore extends to actual schedules and arbitrary fillings for all points. An uncolored point may incidentally be central; this is harmless.

Thus the minimum possible number of noncentral paths over all relaxed schedules and fillers equals the minimum number of variables that must be deleted from the full n-variable central 2-CNF, deleting all clauses incident with those variables, to make it satisfiable. This is an exact reformulation, not a claim that optimizing this variable-deletion number is polynomial. The enlarged schedule class permits more than canonical max updates, so failure here is stronger than failure of any single canonical padding convention.

## 5. Exact physical obstruction and lower construction controls

Take six outer vertices

    (100000000,0),(50000000,86602540),(-50000000,86602540),
    (-100000000,0),(-50000000,-86602540),(50000000,-86602540)

and ordered six inner points

    (-239,8562),(196,-2674),(485,8313),
    (-488,8177),(-255,-5578),(487,-3648).

On this actual 12-point integer stock the checker verifies all 220 triples GP, the six true hull vertices, every gate and band condition, and all C(12,7)=792 seven-subsets nonconvex by exact convex hull size. Thus its maximum convex subset size is precisely six. The induced central 2-CNF, with literal i meaning point i−1 is central-X, is

    (¬1), (¬1∨¬6), (¬3), (¬3∨¬6), (1), (5∨1).

In particular point index0 forbids both colors by original difference-DAG unary bounds. No choice of global relaxed schedule can label every point centrally. Deleting only this variable makes the formula satisfiable; independently reconstructing actual coordinate schedules and all path fillers gives exactly one noncentral label in this witness. Hence the variable-deletion optimum is exactly one, and the counterexample is to the all-central compression route, not to the ES conjecture.

As positive controls, twelve independently exact integer stocks from the known 26-point middle-layer construction (six outer points plus 26 inner points, χ=6) have central-variable deletion optimum zero. For each, the checker calculates the full hard endpoint formula and contracted 2-CNF, checks their equivalent feasibility by independently applying both, explicitly reconstructs all integer event coordinates and monochromatic endpoint labels, and verifies all 26 paths are central and distinct. This confirms the natural lower construction admits the exact compression, but the real 12-point counterexample shows the proposed universal extension is false.

Run python check.py with Python standard library only. All geometric calculations are exact integers or exact fractions; no external SAT solver, numerical optimizer, or coordinate tolerance is used in this packet. The proof's new general theorem is the difference-DAG endpoint closure and exact variable-deletion characterization; its counterexample is scoped to central-label compression and does not resolve the true 26-inner upper.
