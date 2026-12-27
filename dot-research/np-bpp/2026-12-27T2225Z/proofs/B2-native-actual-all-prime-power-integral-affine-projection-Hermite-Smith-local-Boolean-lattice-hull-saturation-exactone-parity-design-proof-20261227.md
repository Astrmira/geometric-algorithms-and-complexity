# Actual all-prime-power affine integer projection and Boolean lattice-hull saturation

**Scope.** This is an exact necessary-target acquisition algorithm for native positive proper cubic exact-one rows, and more generally any Boolean problem supplied with genuine necessary integer affine equations. It extends the preceding joint Q/F_3/F_2 local cube-hull saturation and retains *all* prime-power divisibility, not just selected prime-field ranks. It does not approximate arbitrary physical violation counts, does not infer an unrestricted tractable chart, and does not solve general NP. An empty lattice or empty actual local binary menu proves exact NO; arbitrary nonempty stable lattices need not contain a Boolean point.

## 1. All-prime-power local extension via an actual column lattice

Write the actual necessary integer equations as A x=b on the n physical bits x (for native exact-one each actual row has three distinct 1 coefficients and RHS1). Allow also an explicitly given system of integer linear equations with integer existential coordinates, provided every true physical Boolean target admits such an extension. Let L be the projection to x of its integer solution set. L is either empty or an affine lattice a+K_Z (a translate of an additive subgroup of Z^n). Existential coordinates are only algebraic witnesses; they are not treated as actual Boolean material. All physical rows remain in the problem for final checking.

Given actual coordinate set I and u∈{0,1}^I, ask whether some x∈L has x_I=u. Substitute these physical bit pins into the stored system; all remaining coordinates are arbitrary integers. It is precisely a column-lattice membership instance C z=d over Z. This is deterministically decidable in polynomial bit complexity by Hermite or Smith normal form. For example, Smith UCV has diagonal nonzero d_i, i≤r (with U,V integral unimodular); test that the remaining coordinates of Ud vanish and d_i divides the corresponding coordinate for i≤r. Use row/column HNF or standard polynomial-bit SNF algorithms, not uncontrolled repeated Euclidean elimination.

Primary algorithm reference: R. Kannan and A. Bachem, “Polynomial Algorithms for Computing the Smith and Hermite Normal Forms of an Integer Matrix,” SIAM Journal on Computing 8(4), 1979, 499–507, DOI 10.1137/0208040, https://epubs.siam.org/doi/10.1137/0208040 . Their binary-input polynomial bounds include transformation matrices. Rectangular integer systems can be handled by the standard normal-form column-lattice formulation (or zero-padded rank-deficient matrix), with all dimensions included in input size.

The Smith membership criterion gives an exact all-prime-power interpretation:

    C z=d has an integer solution
      iff C z=d has a rational solution
          and C z=d (mod p^j) has a solution for every prime p and j≥1.

Necessity is immediate by reducing an integer solution. For sufficiency, unimodular U,V are invertible both over Q and every Z/p^j. Rational solvability makes every trailing Ud coordinate vanish. For each nonzero Smith invariant d_i, modular solvability at p^{v_p(d_i)} implies divisibility of its right-hand side by that prime power; their product is |d_i|. Thus all integer Smith conditions hold. No factoring of d_i and no enumeration of infinitely many primes is needed in the actual HNF membership test. Prime-field solvability only (j=1) is not generally enough, since d_i may contain p^2 or higher. The equivalence refers to the *same current stored integer system*, with all of its shared integer witnesses/constraints, not merely independent rational and prime-field relaxations assembled without their common provenance.

## 2. Exact local lattice-hull retraction and finite closure

Fix local arity t≥1. For every coordinate set I with 1≤|I|≤t form the exact admitted local Boolean menu

    P_I(L) = {u∈{0,1}^I : some x∈L has x_I=u}.

Use the integral extension test of §1 for each actual bit pattern. Any true target has its local pattern in P_I(L). If it is empty, no true binary target exists.

For any nonempty finite P⊂{0,1}^I choose a deterministic p_0∈P and define its **integer affine lattice hull**

    H(P) = p_0 + span_Z{p−p_0 : p∈P}.

It is independent of the chosen base point. In particular it retains divisibility not visible in the rational affine hull: affine rank need not decrease when an integral lattice becomes proper. The exact safe update is

    L' = L ∩ projection_I^{-1}(H(P_I(L))).

This update preserves every true Boolean target: its own local pattern lies in P_I(L) and hence in H. It does not pretend that every integer point of H(P) is binary or an actual admissible point of the whole original problem. The rule is an affine *necessary* closure, with no claim of sufficiency.

Represent an imposed local H(P) using the actual equations

    x_I − p_0 = Σ_{p∈P−{p_0}} k_p (p−p_0),      k_p∈Z,

introducing new private integer generator coordinates for this rule only. The difference vectors have entries in {−1,0,1}, RHS at most1, and the number of new coordinates ≤2^t−1. Keep them as an expanded common equality system; no need to manipulate growing numerical lattice bases or to factor large invariants. Future integral extension tests take this *whole* expanded system at once. All imposed constraints are genuinely necessary and can share physical x coordinates; generator coordinates need not be shared between rules.

Both projection_I(L) and H(P_I(L)) are affine lattices and the latter is contained in the former. Moreover the projection of L' onto I is exactly H(P_I(L)), since each element of that lattice was already in projection_I(L) and thus has at least one integer lift to L satisfying the new rule. Therefore:

* The rule is strict iff H(P_I(L)) is a proper subset of projection_I(L).
* Reapplying immediately is idempotent. In later steps the lattice only shrinks, so P_I only loses patterns, never acquires them. If P_I has not changed since its hull was imposed, the previous imposed constraint already ensures no further change at I.

Mechanically apply all scans until no strict update (or no target). The number of strict updates is at most

    Σ_{k=1}^t binom(n,k) (2^k+1),

because after the first rule at I each subsequent rule there needs a strict loss of a Boolean pattern. The same bound holds if we simply store the hull whenever its menu is first seen or changes, even if it was already implied; use a last-seen menu cache. Thus polynomial #updates, #generator coordinates, #scans, and #integer membership tests for fixed t. Original matrix encoding length is included; new coefficients remain bounded by1. Using polynomial-bit HNF/SNF on the entire accumulated system establishes polynomial *bit* complexity. For t=O(log n), and polynomial-bit initial encoding, this implementation gives n^{O(t)} times polynomial factors in 2^t and the original encoding, hence quasi-polynomial n^{O(log n)} time for the necessary closure. It is not a quasi-polynomial SAT solver.

All updates are monotone operators in the inclusion order of lattices. If L_1⊆L_2, then P_I(L_1)⊆P_I(L_2), hence H(P_I(L_1))⊆H(P_I(L_2)). Therefore the new feasible lattices obey the same inclusion. At a nonempty terminating closure L_* every local projection equals its own admitted Boolean lattice hull. The result is the greatest common fixed lattice contained in the initial L: any common fixed sublattice of L_0 is contained in every step by monotonicity, and hence in L_*. This also proves uniqueness/order independence for any complete fair sequence of these exact rules. Empty sets, if encountered, are handled separately as exact contradiction. None of this uniqueness claims every true point of the original constraints is found.

This lattice rule includes the rational and all prime-power affine hull information on the local binary patterns. For any field, reducing the integer generators gives their full affine span over that field. Over Q they give the affine hull by rational span. For prime-power rings they give the correct affine module generated by the same p−p_0. The Smith criterion also characterizes the entire integer hull by the corresponding rational and prime-power membership tests. Thus this single common integer system implements the strongest affine local membership rule of this form, and avoids choosing a desired characteristic or making unsafe denominator reductions. One may obtain still stronger necessary constraints from genuinely nonlinear relations, larger coordinate sets, or physical combinatorial reasoning; the theorem does not assert completeness for all true local Boolean extensions of the full binary problem.

## 3. Additional finite-index/determinant progress bound

The pattern-loss proof already bounds all strict refinements, including those of unchanged rational rank. There is a useful independent lattice index bound.

For H(P), choose the matrix of all difference generators p−p_0 in t'≤t rows. If it has rank r, let S_P=span_Q(H(P)−p_0)∩Z^{t'} be its saturation and D_P its direction subgroup. By Smith normal form the exponent of finite quotient S_P/D_P is its last nonzero Smith invariant (or 1 if r=0). This divides the gcd of nonzero r×r minors, and in particular is at most Δ_t=ceil(t^{t/2}), by Hadamard's determinant inequality. For every integer q between 1 and Δ_t, let M_t=lcm(1,...,Δ_t); every such local exponent divides M_t. Hence M_t S_P⊆D_P. M_t is only a theoretical bound; the pattern-based algorithm does not compute it.

Suppose initially the physical lattice is the integer solution set of actual integer affine equations with no projected nonprimitive auxiliary restriction, so its direction subgroup is saturated. At any later nonempty stage let K=span_Q(L−a), S=K∩Z^n, D=L−a. Every δ∈S projects into the rational direction of every imposed local hull because it lies in K. Thus M_t δ projects into every imposed local direction D_P. Also M_t δ respects all original exact homogeneous equations. Consequently

    M_t S ⊆ D ⊆ S,        [S:D]≤ M_t^{rank K}.

If the initial affine lattice itself has nonprimitive physical direction subgroup D_0, multiply M_t by the initial saturation quotient exponent, equivalently include that fixed initial exponent in a common multiple. The bound then holds verbatim. For supplied integer generator bases or a polynomial-size expanded integer system this initial exponent has polynomial bit encoding via HNF/SNF, though the algorithm does not need to use it.

During a run of strict refinements with unchanged rational rank, rational direction K and its saturation S remain unchanged: nested nonempty affine lattices of equal rank have the same rational direction. A strict inclusion of nonempty affine cosets with the same direction subgroup cannot occur (two cosets of the same group are equal if one contains the other). Therefore every strict same-rank refinement strictly shrinks D by index at least2. Its index in S doubles at least. The number of such refinements in one fixed-rank run is at most rank(K) log_2 M_t. A strict rank decrease can occur at most n times, and can reset this index budget. Total strict steps are bounded by n+O(n² log M_t), counting all rank-stage runs. In particular this proof accounts for the exact case of no rational rank progress. It is a lattice exponent/volume argument, not an assumption of generic low rank.

For t=3, the exponent bound sharpens to M_3=2. After multiplying each coordinate row by −1 where the base point is 1, every generator is a 0/1 vector. Nonzero 1×1 and 2×2 minors then have absolute value1, so all direction subgroups with rank<3 are primitive in their rational span. A 3×3 0/1 determinant has absolute value at most2: if a row has at most one 1, expand; if all row weights ≥2 and some row has weight3, subtract that all-one row from the other rows, which leaves at most one nonzero per other row. If all row weights2, either rows repeat or they are exactly the three distinct pair indicators, giving determinant ±2. Therefore the only possible nonprimitive full-rank hull has index2, the following precise parity case.

## 4. Terminal arity-three classification and unified linear design

Work on unpinned Boolean representative coordinates after all actual signed aliases have been acquired. The signed aliases are exactly safe substitutions x_i=x_j or x_i+x_j=1; remove redundant representatives via integer backfill, retaining all physical row checks. On the complete stable lattice closure at t=3, every single coordinate has menu {0,1} and every distinct pair has menu all four patterns. Indeed, if a pair has ≤2 patterns with both bits free, they are either equal or complementary and force an alias. If a pair has three or four cube points, their integer affine span is Z², since a noncollinear 0/1 difference pair has determinant ±1; stability implies all four. These local direction subgroups are primitive. A stable triple therefore has rational rank at least2.

If its rational rank is2, the all-pair-independent plane has every normal coefficient nonzero. The preceding real cube-hull proof applies: no Hamming-distance-one pair, no opposite pair with a third point, so the ≥3 cube points are three of one parity tetrahedron. The actual plane is signed exact-one (sum of three chosen bit literals exactly1), and its three points have primitive direction lattice (rank2, nonzero 2×2 minor ±1). A profile with ≤2 patterns would have supplied a pin/alias; hence precisely three survive.

If its rational rank is3, its integer direction index is either1 or2 by the determinant argument. Index1 gives the entire Z³, hence all eight binary points. Index2 gives one mod2 affine parity equation (in the quotient of order2). It cannot involve just one or two coordinates, since singles and pairs project fully. Thus its normal is (1,1,1) over F_2. Because the parity coset contains exactly four cube points and rank3 requires at least four affine independent points, its menu is precisely the four points of either parity tetrahedron. Conversely each parity tetrahedron has difference determinant ±2, integer hull exactly the corresponding parity coset, rational hull all of Q³. This is an explicit instance of finite-index information with no rank decrease. A rank-three integer hull generated by some four cube points with determinant ±1 equals Z³; its closure therefore has all eight bit patterns, not merely those generating four.

Consequently at a stable t=3 closure the only local triple menus of distinct free representatives are:

  (i) all8 unconstrained,
  (ii) a 4-point parity tetrahedron, full rational rank and integer index2,
  (iii) a 3-point signed exact-one plane, rank2 primitive.

This characterizes all *local* integer affine information, not all actual globally realizable Boolean patterns.

There is a strengthened design property beyond the previous real signed exact-one theorem. Form the hypergraph of all nontrivial triples of types (ii) and (iii), once per support. Each gives a genuine mod2 relation with coefficient1 on each of its three free representatives, because any signed exact-one integer equation reduces to parity. Two distinct triple supports sharing a pair would imply by XOR an equality or complement between their two remaining representatives. The common stable integer lattice would have that actual pair menu restricted, contrary to distinct free representatives. Hence the **union** of the parity-only and signed exact-one virtual supports is a linear 3-uniform hypergraph. On a fixed support the unique stable menu specifies which case and actual sign/constant; inconsistent simultaneous constraints would be rejected by the local pattern test. This direct mod2 argument applies to exact-one and parity mixed overlaps alike.

The exact-one subbank consists of true integer signed planes, so its real rank can use the normalized-column Gram design bound from the prior cross-field proof (dimension bound by low-degree count plus 2 high-degree count/(D+2)). The larger union may give additional mod2 rank; do not feed parity-only triples as real affine exact-one equations or infer real rank from their number without a proof. Mod2 rank and rational rank need not agree, and the stable high-degree design might remain large; no universal small width/rank follows.

As a strict physical control of the preceding Q-only versus congruence-aware local closure, the separately frozen proper connected native 45×45 cubic row inventory has all unary/binary/ternary rational affine projections already spanned by their actual local cube points. A genuine 15-row within-copy modulo-three count forces its three ports all equal and yields two extra real aliases (real dim6→4). Full raw fixed data and rational replay are in

    B2-native-actual-cross-field-real-GF3-GF2-affine-local-cube-hull-integer-lifting-saturation-virtual-signed-exactone-design-closure-strict-45-cubic-proof-20261227.md
    c7-native-cross-field-real-GF3-strict-local-closure-17-open-45-cubic-20261227-data.json
    c7-native-cross-field-real-GF3-strict-local-closure-17-open-45-cubic-20261227-replay.py

The all-prime-power integer projection necessarily detects those same forbidden local patterns: any integer extension must obey that actual mod3 identity. This is not a separate new experiment or a claim of a strict prime-square native witness; no additional search was run. The parity tetrahedron illustrates exactly why the new integer closure keeps same-rank congruence information. A strict improvement beyond the finite Q/F_3/F_2 chart on a new full-native stock is not asserted.

## 5. Scope, provenance and further direction

The exact same projection mechanism can be applied to an arbitrary expanded system of genuine integer necessary equations, not just cubic rows. It is particularly useful when raw signed equalities, mod2 relations, and modular transport/physical-count identities can be expressed as true congruences with existential integer slack. It keeps all common witness constraints without mixing field-dependent fake targets. The invariant is target existence; arbitrary near words may violate any new relation and are not automatically retained. For near/gap objectives a separate proof with actual row provenance and physical loss charges is required.

A joint locality result with the graph-audit forest theorem is planned separately: on an acyclic selected original incidence-row subset its actual 0/1 incidence matrix is TU, so its integer extension test on pinned coordinates equals rational feasibility. For arity≤3 any real linear original-row witness on a forest has support count k≥r+2c, thus nontrivial supported relation requires a contained original row. A new local exclusion not already due to such a row must therefore have a cyclic original-row provenance witness (at least the actual source Berge girth), if derived directly from original rows. This is not a universal no-progress assertion on high-girth graphs, because a global lattice membership certificate can use many physical rows. Its full proof and robust charges are separate coordinated work (Graph/NAV), not assumed here.

The exact normal-form algorithm is classical; the contribution is the simultaneous all-prime-power, actual Boolean local-lattice closure, polynomial pattern-loss and finite-index progress, and terminal unified real exact-one/parity-only design classification. No new generic complexity conclusion.
