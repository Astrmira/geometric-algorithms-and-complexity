# Categorical external-contribution feature quotient: actual nonlinear argmin-map synthesis by majority-closed interface relations

2026-12-27. C4. This is a new nonlinear interface invariant for the actual simultaneous priced-autarky / private packet recourse. The earlier complete map synthesis used at most two externally visible minimum profiles per packet/boundary. Here that cardinality bound and even bijunctivity of the actual visible private-bit relation can fail: only the image under the actual external clause contribution flags needs to be majority-closed. Exact 2CNF feature composition then synthesizes all boundary-conditioned min maps, with true backfill and the earlier actual paid-owner core near certificate. A genuine growing proper source has three onehot min profiles (not majority-closed) but a threshold-chain external feature quotient which succeeds. No universal small feature or packet condition, no NP inclusion.

## 1. Actual categorical local min relation and external flags

Use the verified source packet bank and actual clause ownership from the simultaneous nonlinear recourse theorem. Private variable sets P_i pairwise disjoint, actual owned clause ID sets R_i pairwise disjoint, every owned boundary B_i contains only globally live variables outside ALL packet private sets. These are mechanical actual incidence tests, not inferred merely from semantic equivalence. Remaining actual physical clauses E are external. All row costs nonnegative.

For every packet i and every actual boundary assignment b, compute the exact local owner minimum m_i(b) and the full externally visible true min profile menu

M_i(b) = { p restricted to V_i : p attains m_i(b) },

where V_i is the set of its actual private labels occurring in E. Store an actual full minimizing private completion for each distinct profile. This uses local finite table enumeration or a separately verified exact oracle. Menus can now have arbitrarily many states within their measured storage limits; they need not be affine, Horn, or bijunctive in raw private coordinates.

For a concrete external physical clause r touching packet i, let its packet contribution flag on a visible profile v be

q_{i,r}(v)= OR of the actual signed literals of r whose material IDs belong to P_i, evaluated on v.     (1)

There is one such flag even if r contains multiple literals of that packet. Use the actual physical rows/literal signs to define these functions; do not add invented arbitrary features as if they were row contributions.

For every boundary pattern b define the true feature relation

T_{i,b} = { (q_{i,r}(v))_{r external touching i} : v in M_i(b) }.  (2)

Duplicate flag tuples are collapsed; store one actual minimizing private completion witnessing each entire tuple for that same boundary. Repeated equal flags across different physical row IDs may remain, imposing genuine equality constraints rather than double independent options. A packet with no external rows has the single empty tuple. This is an exact *categorical quotient by all externally relevant contributions*, not an injective representation of internal profiles.

The new sufficient condition is that each actual feature relation (2) is closed under coordinatewise Boolean MAJORITY (majority of any three of its tuples belongs to it), and each physical external row touches private labels of at most two packets. Verify majority closure by actual triples of the finite relation and exact membership tests. A direct table implementation costs polynomial in the explicit feature relation size and dimension. It may be much larger than the earlier two-profile case, and there is no claim that all arbitrary source packets satisfy this condition.

## 2. Complete finite majority criterion for exact 2CNF feature encoding

We give an elementary proof so no external categorical-CSP assumption is needed. Let T⊂{0,1}^d be a finite Boolean relation. Construct its unary/pair projection conjunction H(T): for each coordinate forbid each missing unary bit, and for each distinct coordinate pair forbid each of its four patterns absent from the corresponding projection of T. A forbidden pair is one ordinary 2CNF clause (a unary missing bit is a unit clause). If T is empty use an explicit contradiction, including when d=0; if T is a nonempty zero-dimensional relation use the empty conjunction on the empty tuple.

Claim: for nonempty T, closure under coordinatewise majority is equivalent to T being exactly the models of H(T), and to T being definable by some 2CNF.

First, every 2CNF relation is majority-closed. If a clause containing at most two literals were false under the coordinatewise majority of three satisfying assignments, each of its two literals would be false on at least two of the three assignments. Their false-index sets intersect, so some original assignment falsifies both, contradiction. Unary/constant clauses follow similarly. Empty relation is vacuously closed and has the contradictory representation.

Conversely suppose nonempty T majority-closed. Every arity-reduced projection of it also majority-closed: choose actual lifts of three projected tuples, take their true majority in T, then project. We show by induction on d that any word x satisfying all unary and pair projections of T belongs to T. The cases d=0,1,2 are immediate (for d=2 the full pair is included). For d≥3, the restriction of x to every choice of d−1 coordinates satisfies all unary/pair constraints of the corresponding projected relation. By induction that restriction is an actual projection of T. Select extensions r^1,r^2,r^3 in T omitting respectively three distinct coordinates. Each agrees with x on all but possibly its own omitted coordinate. Hence every coordinate agrees with x in at least two extensions, so their true majority is exactly x. Closure gives x∈T. Thus H(T) is exact. This establishes the equivalences (with the empty/zero-dimensional conventions above).

Consequently the mechanically verified majority-closed T_{i,b} has a complete 2CNF presentation obtained by simply taking all actual unary and pair projections of the true feature menu. It is unnecessary to assume two-state physical min profiles, or even to encode the original non-bijunctive private output relation as 2SAT. The feature assignment is subsequently looked up in the actual tuple table for its minimizing witness.

## 3. Complete universal-context global feature composition

For a retained packet subset S and paid external physical ID set Q⊂E, create one feature-variable block for each retained packet i and each possible actual boundary pattern b, with coordinates the flags of T_{i,b}. Add its exact local 2CNF encoding from §2. Even if some flags are not used in remaining rows they remain legitimate true local features; one can also project to the needed flags, which preserves majority closure.

For every un-paid external row r touched by S, enumerate all actual relevant outside assignments on the boundaries of its retained contributing packets and any remaining directly free row literals. Shared actual live labels must agree, and unretained private labels are free outside bits. At most 2b_max+3 actual labels are needed under the two-packet hypothesis, where b_max bounds boundary size. On each actual context, if any directly free literal is true, row r already satisfied. Otherwise impose the disjunction of its retained packet contribution flag bits:

OR_{i retained touching r} q_{i,r}(v_{i,b(actual context)}).     (3)

These are actual feature variables in the corresponding local boundary blocks. There are at most TWO flags in (3), so it is an ordinary 2CNF clause (or unary/empty). No approximation of the packet contributions is made: each is exactly the OR of that packet's actual literals from (1). If a row touches two packets whose maps share live boundary labels, the same actual outside context indexes both feature blocks, so all such correlation is retained. The universal requirement arises by including every true relevant assignment, not just independently sampled menus.

This gives a genuine global 2SAT over local flag coordinates. Local clauses constrain features to true categorical images T_{i,b}; external clauses enforce each concrete outside-context truth requirement. It is complete for the chosen retained set and paid rows under the verified local majority/two-packet conditions:

- any satisfying global feature assignment yields for every i,b a tuple in its true feature relation, hence a stored true full private minimizer. Use these to define joint nonlinear maps. Every un-paid touched external row is true in every actual outside context because its direct literals or (3) ensure that;
- conversely any jointly safe collection of true local minimizing maps selects genuine tuples of (2), satisfying local feature clauses and all actual context truth clauses. It gives a satisfying 2SAT vector.

Thus arbitrary categorical menu sizes can be compatible with exact ordinary 2SAT synthesis if their actual external flag images are bijunctive. This is a relation-level quotient, not merely pairwise marginal feasibility or a relaxation; each feature vector has an actual whole minimizing private witness.

The explicit complexity includes local min-profile enumeration, all feature-row construction and majority checks, all local unary/pair projection clauses, and O(|E| 2^{2b_max+3}) external context clauses. For polynomial explicit local tables and suitably small boundary sizes this is polynomial, with the usual measured quasipolynomial variant. The two-profile earlier theorem is recovered because any relation with at most two tuples is majority-closed. The new condition is strictly broader, as the control below demonstrates.

## 4. Actual physical UNSAT cores, flexible greatest closure, and paid projection

All the prior exact owner-core arguments concern existence of genuine compatible min maps, not the representation of their local feature variables. Therefore they apply here unchanged with the local exact 2CNF feature constraints always included.

If the global 2SAT is infeasible, extract actual external owner rows involved in an UNSAT witness along with their contexts and the necessary local feature constraints. Local feature blocks alone are individually nonempty (true owned minima exist) and independent, so some external owner is needed for an infeasible core. For stronger deletion, make the external row set C inclusion-minimal by ordinary repeated 2SAT checks, retaining all local feature clauses on each check and removing a physical row's entire group of context constraints together. C is a genuine minimal set of whole physical external row requirements, not a minimal set of unlabeled logical literals.

With NAV's stronger flexible-map minimal-owner-core argument, if no core row is paid, no feasible retained subset T can touch ANY row of C. Indeed if T touches some, split C into rows touched by T and rows untouched by T. The latter form a proper subset of the minimal owner core, so some full-current-bank map choices satisfy all those untouched rows. Choose instead the feasible T maps for their packets, keeping those other map choices on the complement. T-touched rows remain taut because adding further private map substitutions specializes previously unrestricted bits; boundaries globally live never change. The untouched rows involve no T packet private labels, so their satisfaction under the complement choices remains. This would satisfy the full core, contradiction. Exact local feature witness reconstruction ensures that this mixing argument uses true min maps, not merely arbitrary flags. Thus in the no-pay case drop the union of all packets touching any core row; repeating exact synthesis reaches the greatest feasible retained subset for this fixed compatible bank (each elimination preserves all feasible subsets, and termination feasible set contains every one). Feasible subsets are also union-closed: prioritize maps of one subset, add maps of the other's new packets. Rows previously touched stay taut under specialization, and new rows untouched by the first never depend on its private labels. These are true map arguments, not assumptions on bitwise majority of global solutions.

For paid/deletion budgets the same argument yields a stronger disjunction at such a minimal core: a comparator must either pay at least one physical row of C, or drop ALL packets touching ANY core row. Branch by paying one row (all its contexts) or dropping this entire packet union. Depth is bounded by distinct paid-owner count plus dropped-packet count, branch factor at most |C|+1. Any larger verified core can alternatively use the previous weaker one-core-row pay/drop branches. No generic small core or payment parameter is asserted. Recompute exact feature conditions as needed; projection of a majority-closed true feature relation stays majority-closed, so deleting requirements does not destroy the established local exactness.

The earlier true fiber lower/upper guarantee holds for the resulting maps. For each outside assignment y, sum retained genuine owned minimum tables and all unaffected un-paid original row losses; omit un-paid touched rows (substitution makes them true) and the paid actual rows Q. This gives true lower bound L(y) on every actual private extension. The chosen maps attain all included minima and un-paid external truth simultaneously, with actual backfill cost at most L(y)+sum_{r∈Q} weight(r). If Q empty it is exact fiber projection. On a true YES source, exact optimization of this projected lower cost gives zero lower optimum and an actual word with at most the paid weight of false original clauses. A measured approximate outside word has actual source cost bounded by its lower-objective value plus that paid weight. This is conditional exact/near source elimination; not all inputs possess such a bank or a tractable residual.

## 5. Strict genuine growing onehot categorical source whose flag quotient succeeds

Take M≥3 distinct packets indexed cyclically. Module i has one live boundary bit x_i, private labels a_i,b_i,c_i, and one distinct private helper u per pair of these three. Every owned row below is actual proper signed OR3. Packet i owns:

- (a_i OR b_i OR c_i);
- for each unordered pair d,e among a_i,b_i,c_i, the two distinct rows (¬d OR ¬e OR u_{de}), (¬d OR ¬e OR ¬u_{de});
- (a_i OR b_i OR x_i).

The first row forces at least one selected in the zero-loss local relation, and each respective two-row pair forces at most one of its two bits (otherwise exactly one helper-sign row fails regardless of the helper). Thus a true local minimum zero is possible for every boundary x_i, and every zero-loss minimizing profile on a_i,b_i,c_i is exactly onehot, further requiring a_i OR b_i when x_i=0. Helper bits unrestricted in a zero-loss state, and may choose zero when backfilling.

At boundary x_i=1 the actual full visible profile relation is the three onehot states on (a,b,c): (1,0,0),(0,1,0),(0,0,1). Its coordinatewise majority on these three is (0,0,0), absent. It is therefore not bijunctive, and has three actual visible min profiles, outside the previous complete two-state synthesis condition. At x_i=0 the visible relation is the two a/b states. The live dimension grows with M; no global target phase is provided.

For each cyclic neighboring pair U,V, include the following four actual external proper positive rows, each mixing only two packets:

(c_U OR a_V OR b_V),
(c_V OR a_U OR b_U),
(a_U OR c_U OR b_V),
(a_V OR c_V OR b_U).

Introduce notation for two true packet threshold flags on a onehot profile,

f_1=a OR b,  f_2=b.

Every actual onehot minimizing profile has f_2≤f_1. Moreover c=1−f_1, and a OR c=1−f_2. The packet's contribution flags to all its adjacent external rows are precisely copies of f_1,f_2 and their complements, using the actual OR of its own literals in those rows. The three genuine possible pairs when x=1 are

(f_1,f_2)=(0,0), (1,0), (1,1)

for c,a,b respectively. This is a total chain under componentwise order, whose majority of any three elements is their middle element. Copying or complementing coordinates commutes with coordinatewise majority. Hence the true contribution flag relation T_{i,b} is majority-closed even though the original visible private relation is not. For x=0 it is the two-state subchain (1,0),(1,1), also closed. Verification can use the actual three/two local profile table and actual external flags; no assumed categorical labeling is needed.

The four external rows' actual contribution clauses on each adjacency are exactly

¬f_{1,U} OR f_{1,V},   ¬f_{1,V} OR f_{1,U},
¬f_{2,U} OR f_{2,V},   ¬f_{2,V} OR f_{2,U}.

They require equality of the threshold flag pair across packets, for every relevant boundary pattern of both packets; all live x labels independent and their contexts enumerated. Since every local boundary menu allows the category a (and also b), a common threshold pair is feasible across all contexts on the entire cycle. The exact feature 2SAT therefore synthesizes genuine minimizing maps giving every external row true for every outside assignment. It can choose a common a or b category without being told either. True all-row owned minima and external truth then yield exact fiber cost zero for every M-dimensional live x assignment, with stored actual private completions.

No single packet is universally safe on its shared rows while its neighbor's privates remain unrestricted, regardless of its chosen min map: if its f_1=1, the first row in its outgoing adjacency has c_U=0 and may have both neighbor a_V,b_V=0; if its f_1=0, the reverse row can fail with c_V=0 and its own a_U,b_U=0. Thus collective feature-map choice matters. The result goes beyond the previous complete two-profile condition and beyond attempting to encode the raw visible onehot relation as 2CNF. It does not claim some restricted two-profile inner subbank could not also solve this easy family; the feature encoding is complete for the full supplied actual menus.

Actual physical checks: all rows are proper triples of distinct labels. Owned rows use only their packet's private labels and its sole live x_i; pair helper variables are distinct and used twice with opposite signs. External rows on an undirected cycle edge are distinct, mix two distinct packets, and do not coincide with any owned row or another edge's rows. For M≥3 each unordered edge is used once. Each a,b has six owned occurrences (positive onehot, four pair-owner rows, one boundary row) and four external occurrences (two per adjacent edge), total ten; c has five owned plus four external, total nine. Each x_i has one, each helper two. The true source is connected along the external cycle, every packet internally connected through its owned rows and live boundary. This is a genuine growing proper bounded-occurrence source (maximum ten), not asserted exact-five or high source girth. The packet minimum/profile and external incidence conditions are directly verified on its actual row layout. No new numerical run.

## 6. Significance and scope

The core structural operation is taking the actual image of a categorical local min relation under the externally relevant clause flags. This quotient can change its algebraic closure class while retaining a true minimizing backfill; the onehot-to-threshold example is a strict proof. It permits exact global logical synthesis with many genuine local alternatives, rather than imposing a two-state profile cap or assuming pairwise means glue. All actual local feature relations must nevertheless be verified majority-closed, and external rows touch at most two packets for the 2CNF composition used here. Other polymorphisms or factor backends require separate proofs. Paid whole-owner certificates yield physical near bounds if small; no general low payment, chart acquisition, or solver theorem follows.