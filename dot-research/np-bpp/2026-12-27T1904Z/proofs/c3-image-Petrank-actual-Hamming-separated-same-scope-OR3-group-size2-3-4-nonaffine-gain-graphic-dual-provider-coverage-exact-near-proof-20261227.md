# Actual Hamming-separated OR3 groups of size 2, 3 or 4: nonaffine owner cycles and gain-graphic dual coverage

2026-12-27. This extends the preceding actual signed two-row pair theorem to verified disjoint same-scope clause groups of size 2--4 whose forbidden truth tuples are Hamming separated. In particular a size-three group generally has a genuine FIVE-state nonlinear local menu, not the NAE or parity classes. A single universally feasible owner coordinate exists at each such group for arbitrary other bits. Actual variable degree five restricts the ordinary dependency graph: groups of size three cannot be adjacent to one another and groups of size four have no ordinary shared group edges. This yields a new exact bounded-degree gain-graphic rank argument on potentially permutation-only cycles, and a true matroid provider criterion. It is constructive without a hidden satisfying word, arbitrary local signs, and no raw high-girth claim. All counts refer to actual physical rows. No generic large favorable group bank or NP inclusion.

## 1. True actual group bank and universally feasible owner property

Start with any proper ordinary signed OR3 source on n actual variables of degree exactly five, m=5n/3. Choose disjoint actual groups of physical row IDs, each group g containing s_g∈{2,3,4} clauses on the same actual unsigned triple of distinct roots. Identify each clause's unique forbidden actual truth tuple on those three roots. Require the tuples within each group pairwise Hamming distance at least two; they are distinct. All other actual physical clauses become external rows. Every row is owned exactly once (by its group or by itself externally), no imposed row is silently omitted.

Such banks can be mechanically obtained by grouping actual rows on unsigned triples and checking each finite set of sign patterns. With exact-five occurrences there are at most5 physical rows on any one triple; all within-scope eligible subsets/partitions can be enumerated at constant cost per scope, respecting actual row IDs. For example choose a local partition maximizing grouped count with fixed deterministic ties, then verify the bank. The bound below is computed on that bank, and no assertion of optimal global bank selection.

Given values of two roots in a group, at most ONE forbidden tuple agrees with them: two forbidden tuples sharing those two coordinates would have Hamming distance at most one. Therefore there is at least one choice of the remaining bit satisfying EVERY physical clause in the group. This is the universally feasible OWNER property in every one of its three coordinates. It is valid for size2,3,4 alike. In size3, true local menu has 8-3=5 states (not affine). In size4 the owner guarantee is still valid, and the four forbidden tuples must form one parity class. These facts do not require the true local menu to be globally affine.

For completeness when there are at least three forbidden tuples, they all have the same parity: if two were at distance three (complementary), the distances of any third tuple to them sum to three, so it cannot be distance>=2 from both. Thus every pair distance two, equal parity. When s=3 this leaves a three-element subset of one four-tuple parity class, and when s=4 the entire parity class. We will not assume any preferred actual codeword or use guessed soft law.

Let p denote number of groups and k_e number of actual groups containing root e. Each uses at least2 physical occurrences, so k_e<=2. Let

  w_e = sum_{g containing e}(s_g-1),
  l_e = 5 - sum_{g containing e} s_g.

Here l_e is its actual number of external literal positions, nonnegative. Define measured coverage deficit

  Q = sum_{e} max(0,2-w_e).

The full number of external physical rows is m_ext=m-sum_g s_g. Every variable participates in at most two group factors, hence if chosen as a distinct owner of one group may influence at most ONE other actual group. An actual group graph has group nodes; each root e with k_e=2 is an ordinary edge between its two distinct actual group IDs, with k_e=1 a half-edge, k_e=0 no group endpoint. No ordinary loop by properness. Parallel ordinary edges possible. Because s_g+s_h<=5 for any ordinary edge between g,h, no two size-three group nodes are adjacent, and no size-four group node has an ordinary edge at all. These are actual occurrence-count facts.

## 2. Exact cycle feasibility and the dangerous subgraph

Select distinct actual owners of every group with separate external/nonowner variables fixed, as in the previous pair theorem. True owner dependency r->s precisely when r's owner variable also occurs in another group s; each node has outdegree<=1. On trees, process leaves toward sinks/cycles: every group's two nonowner roots are already fixed, its own bit can be set to avoid its at-most-one matching forbidden tuple. All owned physical rows become true. This never changes a protected earlier group or external provider.

On a directed cycle each group has two distinct unassigned owner roots (incoming and outgoing) and one fixed actual root. Its local binary relation between incoming and outgoing is forward-total by §1. Recall exact two-state lemma: composition of forward-total relations without a fixed point is the swap permutation. If such a composition is a permutation, ALL its factors are permutations: the first factor's nonempty two row images cannot overlap (any common intermediate value has an output under the total suffix, violating injectivity), so are disjoint singletons, making a permutation; cancel and induct. Therefore ANY nonpermutation total factor on a cycle ensures a true fixed-point solution. It can be recovered by trying each initial bit, propagating actual reachable sets and backtracking a consistent path.

For a size-two group, use exactly the prior same-scope pair analysis. If its forbidden tuples differ in all three coordinates (complementary OR rows), then any fixed third root satisfies one of its two physical OR3 clauses and leaves at most one proper OR2, a nonpermutation local relation. If they differ in two coordinates, a permutation cycle relation can occur ONLY when the two unassigned roots are the two differing-sign ports of that group, with its common-sign third literal false. On any other choice of two cycle ports the fixed third root has opposite signs in the two clauses; one clause true and the other OR2, nonpermutation. Thus potentially permutation-only ports on a distance-two group are just those two actual differing root IDs. On size-three groups we conservatively allow all three ports potentially dangerous (their true local relation may be permutation for certain third bits; no further assumption). Size-four groups cannot be cycle nodes at all because their variables have no second group endpoints.

Define an ordinary edge to be dangerous if at BOTH endpoints it belongs to these potentially permutation-only ports: two differing ports for size-two distance-two groups, all three ports for size-three groups, none for size-two complements or size-four groups. The actual dangerous graph has maximum degree3. Its possible degree-three vertices are size-three groups, which form an INDEPENDENT vertex set even in the full ordinary graph by the actual physical degree-five count. All other vertices have dangerous degree at most2.

A true owner cycle that uses an edge not dangerous must contain a nonpermutation factor (as just enumerated), and hence has a feasible actual completion after arbitrary fixed third bits. Consequently it is sufficient to forbid **all cycles entirely in the dangerous graph**, regardless of their actual XOR parity. This is more conservative than forbidding only the permutation-odd cycles in the earlier pure distance-two pair theorem, but is algebraically robust and covers larger nonlinear groups where dangerous cycles may overlap. We do not assume every such cycle is actually infeasible. For those allowed to occur, no hidden favorable third assignments are needed.

## 3. Rational gain-graphic columns and true dual rank

Construct p-by-n rational A on actual group and root IDs exactly as in the preceding gain-graphic theorem. Ordinary edge e between distinct groups u,v gets oriented column e_u-g_e e_v, g_e=1 if dangerous and a different positive prime otherwise. Half-edge at u gets unit column e_u, no group endpoint gets zero. Small distinct primes can be found deterministically in polynomial time by sieve using the standard polynomial bound for the nth prime. Alternatively the graph rank formula below serves as an exact independence oracle without writing primes.

Simple-cycle gain product equals one exactly if every edge in it dangerous: distinct nonunit primes appear at most once in a simple cycle in exponent+1 or -1 and cannot cancel. Thus the balanced simple cycles of this true artificial matrix are exactly the cycles we wish to avoid. This is a matrix encoding of a conservative physical cycle filter, not an assertion of actual physical affine equations.

For any root subset U retain its ordinary edges and half-edges on all p group vertices, including isolated ones. Call a connected ordinary component balanced if no retained half-edge and every simple cycle in it lies entirely in the dangerous graph (trees included). Let b(U) count these actual components. Exactly as proved in the preceding gain theorem, a left-null vector satisfies on each retained ordinary edge y_u=g_e y_v, and at half-edge y_u=0. In a connected component it has one scalar degree of freedom precisely if the cycle gains all one and no half-edge, otherwise zero. Thus

  rank_A(U)=p-b(U).

We prove full rank and a uniform balance-component deficit using the special group-size graph.

## 4. Actual cut deficit of a balanced component

First take a connected component C of any retained ordinary edge graph all of whose cycles are dangerous. Delete its NON-dangerous edges: every such edge is a bridge, because otherwise it belongs to some ordinary simple cycle (including length2) not entirely dangerous. The remaining dangerous connected components Q (including isolated vertices) are joined by exactly c-1 deleted bridges, where c is their number. Thus their original cubic-degree deficits satisfy

  L_C := 3|C|-2|E_C|
       = sum_Q (3|Q|-2|E_Q|) - 2(c-1).                      (1)

This identity uses original degree3 PER GROUP (three actual roots), not the dangerous degree. If C has no retained half-edge then L_C exactly counts removed physical group incidences relative to its three ports, including removed half-edges counted once and ordinary endpoints counted individually.

### Simple ordinary graph case

For a connected dangerous component Q, let a be number of its vertices that are allowed dangerous degree3 (size-three groups) and b the other vertices (danger degree<=2). The degree3-eligible set is independent, so every dangerous edge has at least one low-degree endpoint. Assume first ordinary graph simple.

If b>=3, degree deficits sum at least b>=3. If b=0, no edges because high-eligible set independent, so connected Q singleton with deficit3. If b=1, all other vertices attach to the single low vertex (no high-high edges), and that vertex degree<=2, so Q is a star on at most3 vertices, deficit |Q|+2>=3. If b=2, every high vertex has at most two distinct low neighbors (simplicity), hence all degrees<=2 and deficit>=|Q|; if |Q|>=3 this is >=3, and for two vertices connected simple Q has one edge and deficit4. This proves EVERY connected Q has deficit>=3. By (1), L_C>=3c-2(c-1)=c+2>=3.

Now a balanced component of retained graph U lacks half-edge, and every cycle dangerous, so each needs >=3 removed actual incidence endpoints. On the full original matrix U=all roots, every group has all3 ports retained; a hypothetical balanced component would have L_C=0, impossible. Thus A full row rank p (for p=0 vacuous). For general T removed roots, sum L_C over balanced components of E\T, charge each removed variable endpoint at most once to its group, gives

  3 b(E\T) <= sum_{e in T} k_e.                            (2)

### Multigraph extension (measured dangerous 2-cycles)

The same proof has a useful exact extension for actual parallel edges. In connected dangerous Q, still b>=3 implies deficit>=3, b=0 singleton. For b=1, entire ordinary edge set incident to that lone low vertex of degree<=2, so at most two edges; a deficit less than3 occurs ONLY for two vertices and exactly two parallel edges, giving deficit2. Otherwise if two edges reach two different vertices, tree, deficit5; smaller edge counts no issue. For b=2, every dangerous edge incident to a low vertex, so e_Q<=4. If |Q|>=4, deficit >=12-8=4; if |Q|=3 and e_Q=4, there must be one high vertex, two low, low degree sum<=4. An edge joining the two low vertices consumes two such incidences and would imply e_Q<=3; with no low-low edge, all four edges go to the one high vertex of degree<=3, impossible. Thus |Q|=3 has e_Q<=3 and deficit>=3. If |Q|=2 both low, maximum two parallel edges by degree bound; deficit2 exactly two. There are no loops.

Hence EVERY connected dangerous Q has deficit>=2, and less than3 iff it is exactly two vertices with two parallel dangerous edges. A full dangerous multigraph's parallel-edge 2-cycles are vertex-disjoint: each has at least one low vertex of degree<=2, and any shared vertex in two DISTINCT 2-cycles would either require degree>=4 for different neighbors, or three parallel edges to the same neighbor, impossible because one endpoint low. Let b_2 count all these two-parallel-edge dangerous cycles in the ORIGINAL actual dangerous graph. Even if they lie in a larger dangerous component due to a third edge at a high vertex, they remain uniquely identifiable disjoint pairs.

By (1) every all-dangerous-cycle ordinary component C has L_C>=2, and if L_C=2 then every constituent Q has deficit2, hence contains at least one actual dangerous two-parallel-edge cycle from this global list. Different balanced components use different such cycles. Thus full A still row rank p (no component with zero removed incidence can be balanced), and

  3 b(E\T) <= sum_{e in T} k_e + b_2.                      (3)

This extension does not count all short cycles or assume simplicity. b_2 is a measured actual obstruction parameter, zero for simple ordinary H. In this larger-group theorem it counts dangerous 2-cycles irrespective of permutation sign (we forbid all danger cycles conservatively), not only the odd ones of the pure pair theorem.

## 5. Dual actual external provider bank and measured exact-near bound

Take D a kernel-basis matrix of A with its basis vectors as rows, indexed by original variable columns. Since rank_A(E)=p, for T actual variables,

  rank_D(T)=|T|+rank_A(E\T)-p=|T|-b(E\T).

This is exact by counting dimensions of ker A projection to T and of its kernel ker A_{E\T}. Kernel computation and column independence polynomial over rationals; determinant bit complexity polynomial from the gain matrix entries. Or use the graph rank oracle. Each actual external literal occurrence is an optimization copy of the D column of its original variable, retaining true sign and physical row ID. Thus choosing an independent set forbids two copies of the same actual root; row partition allows at most one option per real external row. Ordinary deterministic matroid intersection finds maximum-cardinality common independent set. Its provider variable set S has rank_A(E\S)=p, so complement contains a gain-column basis J of distinct group owners.

For a subset R of external physical rows, let T be union of their actual variable IDs. Counting actual positions gives 3|R|<=sum_{e∈T} l_e = sum_{e∈T}(5-sum_{g∋e}s_g). By (3),

  |R|-rank_D(T)
    <= [sum_{e∈T}(5-sum_g s_g-3+k_e) + b_2]/3
     = [sum_{e∈T}(2-sum_{g∋e}(s_g-1)) + b_2]/3
    <= (Q+b_2)/3.

The positive parts in Q are necessary because the bracket can be negative (a root in a size-three plus size-two group, or in one size-four group). We do not replace the sum over T by a global signed sum without that correction.

By the standard Rado/partition intersection deficiency formula, maximal provider acquisition leaves

  d = max_R (|R|-rank_D(T_R)) <= floor((Q+b_2)/3).          (4)

This also follows from matroid intersection minmax on occurrence copies exactly as in the preceding pair proof, taking R rows all of whose options lie in the chosen rank-test subset. A weighted objective may obtain more useful protected physical rows; equation (4) is the cardinality guarantee.

## 6. Actual backfill: nonaffine group factors all satisfied

Choose basis J disjoint S, possible since rank_A(E\S)=p. Each ordinary basis component is either ordinary tree with one half-edge or unicyclic with a cycle NOT entirely dangerous: full rank per component means no balanced component; independence and total count p require exactly one column per vertex; with retained half-edge, exactly one half-edge and spanning tree, otherwise one cycle, not all-dangerous. Orient its tree edges to the actual half-edge endpoint or actual cyclic core, and the cycle cyclically. Every group thus has one distinct real owner root (half-edge at its sole group or outgoing ordinary edge). These are true owner IDs, no tools on invented source variables. Actual owner dependency precisely this oriented graph because all group ports admissible (any other group endpoint present as ordinary edge). Pin external selected roots S to true signed provider value; all other nonowner roots choose arbitrary actual bits, frozen.

Process trees as in §2 using the universal owner property for *all* s_g owned physical clauses. On cycles, at least one local factor nonpermutation after fixed third assignment, because cycle not entirely dangerous. By exact total relation lemma, retrieve a consistent binary assignment and satisfy all owned real clauses. Every group true and all protected external rows true. Evaluate the actual full physical source word. Only unmatched external rows can be false, so

  B <= d <= floor((Q+b_2)/3).

The theorem is deterministic polynomial for any verified bank (constant scope extraction, actual graph/cycle rank, exact rational matrix or rank oracle, partition matroid intersection, local bit checking). It retains a true satisfying/near witness not necessarily every feasible target of the original formula. If each original root either belongs to one group of size3 or4, or belongs to two groups of size2, then w_e>=2 for all and Q=0. If ordinary graph simple, b_2=0; more generally b_2<=2 also yields d=0. EVERY actual source meeting this bank coverage and danger short-cycle condition is SAT, even without any promise or hidden planted solution. A verified family with Q+b_2=o(n) universally admits vanishing physical source defect fraction, so it cannot have fixed-gap NO under that condition.

A very direct nonaffine exact control family is disjoint size-three group triples, each forbidding any three tuples of one actual parity class; each variable has three internal physical occurrences and exactly two external positions, so exact-five. Such groups are local five-state nonlinear relations, their graph has only half-edges (no ordinary edges), Q=0, b_2=0. Arbitrary proper external OR3 grouping on the actual two occurrences per root is allowed and all actual formulas SAT by the theorem. Growing high width can arise by choosing actual external incidence across region triples; the local group theorem does not need a width/girth assumption. If desired, one can choose a sign-balanced subfamily by selecting the two external literal signs at each root to complete 2/3 budgets compatible with its three internal signs (triple forbidden parity patterns give each coordinate sign counts 1/2 rather than 0/3). This is a statement of explicit true feasibility, not a new numerical test.

## 7. Scope

Standard matching, weighted/ordinary matroid intersection and rank/duality are credited as established algorithms. The new ingredients are actual Hamming-separated group total-owner relations, true nonpermutation-cycle guarantee, occurrence-limited dangerous graph (degree-three size-three nodes independent), and its bridge/deficit structure giving a dual actual provider certificate. This strictly broadens the previous complementary and signed pair source family to nonaffine size-three group menus and mixed groups. It is conservative about all-dangerous cycles; no universal small Q,b_2 or maximum useful group acquisition for arbitrary proper exact5/Petrank source is asserted. Repeated scopes imply small raw source incidence girth, so no raw highgirth claim. No arbitrary hard-source approximation or NP inclusion follows.

Independent proof audit requested; no raw stock run.
