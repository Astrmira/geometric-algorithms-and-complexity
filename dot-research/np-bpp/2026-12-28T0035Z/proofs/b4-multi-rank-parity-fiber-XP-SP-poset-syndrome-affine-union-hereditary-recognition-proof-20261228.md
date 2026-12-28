# Multi-equation Boolean parity fibers: rank-XP recognition, hereditary series-parallel syndrome laws, and affine-piece scope

Independent abstract mathematics, extending the single-affine-readout exact hard-2CNF fiber recognition. We separate feasibility of the simultaneous equations from recognition that their exact fiber is still hard 2CNF. General hard 2CNF admits a conditional rank-XP feasibility oracle via the earlier minimal-SCC-generator theorem; the main new composition is exact multi-equation fiber acquisition using any such oracle. Verified series-parallel implication posets admit a stronger rank-FPT syndrome DP, exact hereditary restriction under coordinate pins, local-rank and affine-piece alternatives. We give a parameter-preserving equivalence from a colored-clique selection problem to general hard-2CNF parity feasibility, not an unconditional complexity lower bound. No general tractability or small-rank hypothesis is assumed.

## 1. Simultaneous parity equations and actual fiber recognition

Let D⊂{0,1}^n be the satisfying set of an explicit hard 2CNF. Add actual affine equations over GF2,

    A x = b,

possibly many written equations of measured rank r. Gaussian-eliminate redundant rows, checking consistency of right sides; if inconsistent the fiber is empty. After retaining independent equations, take outputs in GF2^r. Each variable has label a_v (its column); the syndrome of a Boolean word is the XOR sum of labels at its selected coordinates. Fixed bits, gauges, and signed aliases can be substituted into the actual equations, shifting b and canceling columns as appropriate; this cannot increase row rank. We do not assume the system rank is small on arbitrary inputs.

The two tasks are distinct:

1. Feasibility: does any actual hard-feasible word have syndrome b?
2. Recognition/acquisition: is the ENTIRE fiber F={x∈D:Ax=b} a hard 2CNF domain, and if so find its exact unit/binary constraints?

A nonempty fiber may be nonbijunctive, and several nonbijunctive individual row fibers can intersect to a bijunctive joint fiber. We will use a full simultaneous feasibility oracle for the first task, not sequentially assume each row restriction preserves 2CNF.

We rely on the previously proved single-parity structural fact: the GF2 affine hull of every satisfiable hard 2CNF domain after exact forced-bit and signed-alias quotient is the full cube on its remaining free representatives. Thus an affine equation is constant on a hard 2CNF domain exactly when all its coefficients cancel after these substitutions (with the resulting constant checked). The earlier proof used the deterministic retained-readout literal theorem: a nontrivial constant parity would determine one free representative as a readout from the others; projection is 2CNF, and a deterministic retained 2CNF readout must be a constant or an existing literal, contradicting the quotient. Single parity feasibility and a witness are polynomial by that fact.

Suppose we have ANY exact oracle for simultaneous A x=b feasibility on D under at most two additional coordinate pins (or arbitrary such pins when needed). Then exact multi-equation fiber recognition follows:

* First test F nonempty. If empty, this is a true infeasibility result of the completed oracle.
* Acquire every actual unary and pair menu of F by querying the oracle for all size-one and size-two bit prescriptions. This uses O(n²) simultaneous parity feasibility queries. If a conditional solver cap fails, the corresponding menu is UNKNOWN, and we may not pretend an untested pattern is forbidden.
* Build H, the hard 2CNF given by the actual unary/pair menus of F. Necessarily F⊂H⊂D: every F word obeys the menus, and any original violated clause would be a pattern excluded from the F menus.
* Test each row equation of A for being constant at its desired value throughout H. This is POLYNOMIAL by the full affine hull theorem for H's actual forced/alias quotient. It does not require solving all parity equations jointly again. If all are constant as required, H⊂F, hence H=F is the exact acquired 2CNF formula.
* If some row admits its opposite parity on H, the earlier single-parity feasibility/witness procedure produces an actual word in H\F. This certifies that F is not hard 2CNF, because any hard 2CNF domain is exactly its actual unary/pair hull. Do not interpret that as F infeasible.

Thus with any simultaneous feasibility oracle, exact fiber 2CNF recognition costs O(n²) uses plus ordinary polynomial processing and a possible explicit negative witness. If the fiber is acquired, an actual unary/pair objective can be substituted through its fixed/alias quotient and optimized by the previous exact gauge/mincut criterion WHEN that criterion succeeds. No arbitrary objective optimization guarantee follows simply from fiber being hard 2CNF.

A useful structural alternate characterization (proved earlier for any already bijunctive multiple-equation fiber): if F is nonempty hard 2CNF, acquire its actual newly forced values and signed aliases. Every equation is constant on its full quotient affine hull, so all equations reduce to their desired constants under those forced/alias substitutions. Hence F equals exactly the OLD D plus these newly detected pins and aliases. Conversely, if actual F pins/aliases make all equations cancel to the required constants, that description is exact and bijunctive. Here the menu-acquisition oracle is what makes this a conditional finite recognition theorem, not merely an existence statement. This alternative check can replace the row-constancy check on H.

## 2. General hard 2CNF simultaneous feasibility in rank-XP

We use the previously frozen minimal-implication-SCC-generator syndrome argument (earlier B2 actual rank2 formal chart / extra relation theorem). This is credited as the existing general XP kernel, not a new FPT result. We reproduce the essential proof to make the multi-fiber composition self-contained.

Check hard feasibility by ordinary 2SAT and choose one actual satisfying word x^0. Set y=x XOR x^0. After this coordinate recentering the zero word satisfies the transformed hard formula, and the parity right-hand target shifts by A x^0. Simplify tautologies and repeated literals. Because zero satisfies every clause, every nontrivial remaining hard clause is one of:

* an implication y_u→y_v (clause ¬y_u∨y_v),
* a negative pair conflict ¬y_u∨¬y_v, forbidding both selected,
* a negative unary ¬y_v, forbidding selected.

There is no positive-positive clause or positive unit left. Collapse strongly connected components of the directed implication graph; all variables of a component take the same y value in any satisfying word. The component graph is a DAG, giving a partial order by reachability. A selected component forces all successor components selected: selected sets are upsets. Negative pair clauses become conflicts between selected components; if both endpoints lie in one component, that component is forbidden, as are unary-forbidden components. These are actual hard constraints, not optional costs. The upward-closure order and the downward-hereditary conflict exclusions characterize hard feasibility exactly after the collapse.

Label implication component C by

    a_C = XOR_{v∈C} a_v,

and let b'=b XOR A x^0. Let r_eff be the rank of these actual component labels (at most r). If b' is outside their span, infeasible immediately. If some label-compatible feasible upset U exists, choose one inclusion-minimal among feasible upsets of syndrome b'. Its minimal elements are distinct actual implication components. Removing any subset of minimal elements leaves an upset: no remaining selected predecessor can require one of the removed minima. Removal also preserves all conflict/forbidden exclusions. If more than r_eff minima exist, their GF2 labels are linearly dependent, so some nonempty subset has XOR zero. Removing precisely that subset preserves the syndrome and all hard constraints, contradicting inclusion-minimality. Hence an inclusion-minimal feasible witness has at most r_eff minimal components.

Every finite upset is the upward closure of its minima. Enumerate all sets of at most r_eff components, take the upward closure, test actual conflicts/forbidden flags and the syndrome, and return a true original word by undoing x^0. If all fail, infeasible. Empty generator set is included. This is exact time

    poly(input) · sum_{j=0}^{r_eff} binom(number of components,j)
      = n^{O(r_eff+1)}.

The same proof applies after any ordinary hard coordinate pins: choose a satisfying reference of the pinned hard formula, transform its actual implication graph, and recompute labels. Its effective rank cannot exceed the original r. Thus the menu queries in Section 1 have a uniform rank-XP oracle for arbitrary hard 2CNF, polynomial for fixed measured rank and quasipolynomial for r=O(log input). There is no FPT-in-r assertion here. If a computational cap prevents complete enumeration, that is UNKNOWN, not infeasibility or nonbijunctivity.

## 3. Exact equivalence from colored-clique selection: rank-only limitation

Given a finite graph with k nonempty color classes V_1,...,V_k, consider selecting one vertex from each class such that all selected vertices are cross-adjacent. Let x_v indicate selection. Add these hard negative 2CNF clauses:

* ¬x_u∨¬x_v for every two distinct vertices of the same class (at most one),
* ¬x_u∨¬x_v for every pair of distinct classes with no edge between u and v (incompatible choices).

The all-zero word is hard feasible. Add one parity equation for each color:

    XOR_{v∈V_i} x_v = 1.

The k rows have disjoint nonempty support, hence rank exactly k. Within each color at most one bit may be 1, and the odd equation forces exactly one. The cross nonedge clauses then force every selected pair to be adjacent. Conversely a colored clique of one vertex per color satisfies all the equations and all hard clauses.

Thus the constructed hard-2CNF simultaneous parity instance is feasible iff that colored-clique selection exists, with parity rank equal to the color target k and polynomial input description. This is an exact parameter-preserving reduction, even with only negative hard pair clauses and disjoint parity row supports. A general rank-FPT feasibility theorem would therefore give a rank/color-FPT method for this selection problem. We make no unconditional complexity separation claim and do not assert an NP inclusion. This is a formal limitation on expecting generic rank-only speedups in arbitrary hard 2CNF, not a lower bound for implication-poset subclasses below.

## 4. Verified implication-poset chart and hereditary pins

Now assume a VERIFIED hard-domain gauge/quotient in which D is exactly the upset lattice of a finite implication poset P, with forced/alias substitutions handled. Such poset charts are mechanically recognized by the earlier actual pair-menu hard gauge criterion; we use only their exact domain structure, not an assumption about objective gaugeability. Apply the gauge/alias substitution to the parity equations to obtain actual labels a_v and target b on P. This changes constants and possibly cancels columns, not the row-rank upper bound.

Ordinary coordinate pins have an exact hereditary form. From pins x_v=1 take their upward closure I (forced included); from pins x_v=0 take their downward closure O (forced excluded). If I∩O≠∅ the pins are infeasible. Otherwise R=P\(I∪O) is an induced subposet. The actual allowed upsets are exactly

    U = I ∪ W,   W any upset of induced R.

Proof: every pinned upset must include I and avoid O, and its restriction to R is an upset. Conversely for an upset W of R, a successor of an included element in W cannot be in O (O is downward closed); it is in R and included, or is in I. I itself is upward closed. Thus I∪W respects all order relations and pins. The new syndrome target is b XOR the sum of labels of I; labels on R are unchanged. This handles the size≤2 menu queries as genuine induced-subposet problems, not new arbitrary hard formulas.

## 5. Series-parallel poset recognition and syndrome composition (FPT in rank)

Use two structural compositions of posets on disjoint actual element sets:

* parallel (disjoint union) H=L∥R: no comparisons across children;
* ordinal (series) H=L⊕R: every element of L is below every element of R.

A verified series-parallel poset expression is made from singletons by these operations (empty subexpressions allowed after deletions). One can acquire such an expression completely by simple graph decomposition. If the comparability graph of a nontrivial poset is disconnected, the components form a genuine parallel decomposition. If its incomparability graph is disconnected, comparisons across its components are total and uniform: for incomparable adjacent elements u,v of one component and w outside, w is comparable to both and cannot lie strictly between u,v, since that would make u,v comparable. Hence its relative orientation is the same with both, propagating along each incomparability component; varying w in another component gives uniform orientation between entire components. These components are totally ordered by that orientation (transitivity). Therefore this is an ordinal decomposition. Recursively use either available split. If neither graph disconnects at a nonsingleton, no series/parallel root operation is possible, so the recognition fails. This is complete for this particular expression class: if the original poset has such an expression, some root split exists, and any induced subposet of an expression again has an expression obtained by deleting leaves and empty children. Thus all components of either valid chosen split inherit the property and recursion succeeds. The decomposition can be verified against all actual comparisons.

For each subtree H of the expression, define the syndrome set and total label

    E_H = { XOR_{v∈U} a_v : U an upset of H },
    t_H = XOR_{v∈H} a_v.

The exact recurrences over GF2^r are:

    singleton v: E={0,a_v}, t=a_v;
    parallel H=L∥R: E_H=E_L+E_R;
    ordinal H=L⊕R: E_H=E_R ∪ (t_R+E_L);
    t_H=t_L+t_R.

In the parallel formula '+' on sets means actual XOR Minkowski sum. Upsets can be chosen independently in the two incomparable children, proving equality. In the ordinal formula, if no lower element is selected, any upper upset is possible; if a lower element is selected then EVERY upper element must be included, and the lower selected portion is any lower upset. Allowing an empty lower portion in the second term duplicates full upper, which is harmless. This proves the exact formula.

Store each attained syndrome and one constructive child provenance. For a parallel join, a covering child-syndrome pair reconstructs the two actual upsets; for an ordinal join choose either upper-only or full-upper plus lower. Thus desired membership is equivalent to actual feasibility, with exact word backfill. Use explicit sets/bitsets of r-bit vectors; every list has size at most 2^r, parallel join at most 4^r candidate additions and ordinal join at most 2^{r+1}. Total time poly(input,r)·2^{O(r)}, a genuine rank-FPT feasibility algorithm on this verified poset class. No claim for arbitrary implication posets.

**Exact heredity under pins.** The induced R from Section 4 inherits the expression by deleting its forced leaves (and treating empty children as neutral). No new comparisons or node types are invented. The same syndrome recurrence applies to its shifted target. Thus all size≤2 coordinate-pinned feasibility queries of Section 1 remain inside this class, with no rank increase. We obtain exact simultaneous parity fiber recognition/acquisition in poly(input,r)·2^{O(r)} on this structural hard chart, rather than XP. If the fiber is nonbijunctive the recognition can still correctly say so after solving feasibility; the original poset chart alone does not imply every fiber remains a poset, lattice, or 2CNF.

## 6. Measured local rank and explicit affine-piece alternatives

Two useful refinements allow the full row rank r to be large.

**Local parallel rank.** For the fixed supplied expression, let s be the maximum rank of the label span of the ENTIRE subtree H at any parallel internal node (s=0 if none). At a parallel node its output and both child syndrome lists are subsets of this span, hence size≤2^s. At an ordinal node the list merely takes a union of two translated child lists, so its size is at most their sum. By induction every list size is at most |H|·2^{max(1,s)}; a chain has at most linear prefix/suffix syndromes. Parallel enumeration uses at most 2^{2s} combinations, ordinal union only linear list work. Thus this explicit-list solver and exact pair-menu acquisition have time poly(input,r)·2^{O(s)}, irrespective of the TOTAL rank. Deleting pinned leaves from the fixed expression cannot increase any surviving parallel-node label span, since its labels are a subset of the original. This is a genuine uniform hereditary local-rank sufficient condition. It is not claimed the minimum such s over decompositions is small.

**Affine union representation.** Alternatively represent E_H exactly as a finite union of affine subspaces of GF2^r, each with a backfill witness procedure valid for EVERY vector in that affine piece. At a leaf E=span(a_v), with a direct selected/unselected witness (if a_v=0 both choices coincide, choose one). At a parallel join, for each actual child piece u+L and v+M their entire XOR sum is the affine piece

    (u+v)+(L+M).

Given a target vector in this sum, solve the linear equation w−u−v=l+m with l∈L,m∈M, then recursively backfill the two actual child syndromes. An ordinal join takes the unshifted upper pieces and the t_upper-translated lower pieces, with their corresponding actual full-upper/empty-lower choices. Equal pieces and pieces contained in another may be removed, because the retained larger piece has a genuine witness procedure for all its vectors. Containment of affine spaces is exact by span inclusion and offset membership (Gaussian elimination). There is no convex hull relaxation here: every represented point is attained.

With a measured predetermined piece cap P on compressed lists, each next raw parallel list has at most P² pieces, and each ordinal list at most 2P for binary joins. Polynomially many exact linear algebra/containment tests give the next list; if it exceeds the cap, return UNKNOWN rather than asserting absent syndrome. Thus time poly(input,r,P) conditional on completing the profile computation within the cap. The cap is also measured for every pinned query used in fiber recognition; it is NOT claimed that arbitrary affine-piece counts cannot grow under induced restriction when using this representation. All returned witnesses remain actual.

Strict high-rank positive class: an ordinal sum of arbitrarily large antichain blocks. Each antichain block has every subset as an upset, so its syndrome set is exactly the linear span of its labels, one affine piece by parallel composition. The full ordinal sum is a union of that many translated linear spaces (one per block; full/empty endpoint repetitions harmless), of polynomial representation even if the global label rank is linear in the number of elements. After pins the induced poset is still an ordinal sum of remaining subsets of those antichains, so the same representation bound holds on every menu query. This gives an exact high-total-rank class, not merely a small-rank theorem.

Strict affine-piece limitation: take m DISJOINT two-element chains, with two independent distinct basis labels on each chain in disjoint GF2² coordinate blocks. A chain has three upset syndromes T={00,01,11} (up to coordinate order). The full syndrome set is the product T^m, of size 3^m. Any affine subspace wholly contained in T^m projects in each coordinate block to an affine subspace contained in the three-point set T, hence of size at most 2. Since the joint coordinate projection is injective, such an affine piece has size at most 2^m. Any exact union of affine pieces covering the full set requires at least (3/2)^m pieces. Thus the measured affine width can genuinely be exponential even in a series-parallel poset. Membership itself is trivial by the product structure in this example: this is a representation-size obstruction, NOT a solver complexity lower bound. The two alternative DP representations should not be confused with a universal compact chart.

As a separate target-saturation certificate on ANY implication poset, if one has an actual antichain whose label vectors span the entire actual label span, then every vector in that span is feasible: take the union of their strict successors as base upset, and add an arbitrary subset of those incomparable elements, all individually addable. Their subset XORs cover the whole span; the base syndrome is itself in the span. This can directly backfill a target by Gaussian elimination on the antichain labels. It is only a sufficient measured certificate (not a guaranteed antichain acquisition algorithm); a chain can also realize all syndromes without such an antichain.

## 7. Strict distinctions between feasibility, rank, and bijunctivity

1. Full affine hull does NOT imply surjectivity of a vector-valued parity map. On a two-element chain x_1≤x_2, give the elements the two independent GF2² basis labels. The actual syndrome set is {00,01,11}, missing10 despite full row/column label span and full GF2 affine hull of the 2CNF domain. The simultaneous target x_1=1,x_2=0 is infeasible. Single nontrivial parity-coordinate tests separately can both succeed, without simultaneous feasibility. This is why Section 1 needs a simultaneous oracle.
2. Small equation rank does NOT bound the number of detected new aliases/pins in an exact 2CNF fiber. On an even-length chain x_1≤...≤x_n, condition one equation XOR_i x_i=0. The admissible suffix thresholds have an even number of ones; no threshold splits (x_1,x_2), (x_3,x_4), etc. Thus this rank-one fiber is precisely the chain with each such adjacent pair equated. These are n/2 actual independent alias reductions, all resulting class bits free. This is a hard 2CNF fiber and even a lattice, but not a small rank-one chart contraction. The exact acquisition theorem detects the actual identities rather than assuming their count equals equation rank.
3. Joint fibers may be bijunctive even if NONE of their individual equations has a bijunctive fiber. On the full six-bit cube write p_i=x_(2i−1) XOR x_(2i), i=1,2,3. Add the rank-three system

       p_1 XOR p_2=0,
       p_1 XOR p_3=0,
       p_1 XOR p_2 XOR p_3=0.

   It implies p_1=p_2=p_3 and then p_1=0 (odd triple sum), so the joint fiber is exactly the eight words with each adjacent pair equal. It is hard 2CNF, and the three equations are independent in the pair parity coordinates and hence in the original bits. Yet individual row supports have sizes4,4,6 on independent bits; none of their even-parity fibers is hard 2CNF. For any such support, the actual pair hull is full because after any at most two pins there is still a selected free bit to realize either total parity. Thus sequentially insisting that each SINGLE parity fiber already be hard 2CNF can fail before reaching a bijunctive joint chart. The simultaneous feasibility/menu method of Section 1 correctly recognizes the full joint fiber. Conversely if the joint fiber is not bijunctive, no exact hard 2CNF chart on the retained original coordinates is obtained by this recognition.

These examples specify limitations of particular algebraic and representation heuristics, not unconditional complexity lower bounds.

## 8. Independently executed fixed finite controls

Predeclared replay, no tuning. All tests use actual finite Boolean/poset enumeration independently of the syndrome DP or fiber recognition predictions.

**Posets:** all labeled partial orders n=1,2,3,4 (1,3,19,219) and every label choice in GF2² for every element. Compare direct upset syndrome sets against the minimal-generator rank oracle on all posets, and mechanically recognize series-parallel decomposition and compare its exact DP when present. For every structured poset, every label assignment and every coordinate pin pattern on at most two variables, compare inherited induced-expression DP and shifted syndrome against direct filtered upsets.

Results: 57,332 generic rank-generator syndrome comparisons, including 6,144 comparisons on the 24 non-series-parallel labeled posets of size4; series-parallel recognized 195 of 219 n4 posets (all smaller ones); 51,188 exact SP syndrome comparisons and 1,670,908 inherited actual pin comparisons. All agree. These checks include both structured and nonstructured posets; no assumption that all posets have the decomposition.

**General hard2CNF:** all 183 nonempty exact unary/pair-hull Boolean domains on n≤3, each GF2² variable-label assignment, and all four simultaneous syndrome targets. Acquire actual zero-reference implication SCCs and negative conflicts for each coordinate assumption, run the rank-minimal generator oracle, and compare complete attained syndrome sets to direct word enumeration. Use those oracle answers for actual fiber unary/pair acquisition and the row-constancy/full-quotient recognition, compare to direct exact joint fiber pair-hull equality.

Results: 202,836 pinned syndrome/menu comparisons; 43,248 rank≤2 target fibers, of which 26,157 nonempty (25,983 bijunctive and 174 nonbijunctive). All match exactly. Empty vs nonbijunctive are distinguished.

**Colored selection:** all 4,096 possible cross-edge graphs for three colors each of size two; direct one-vertex-per-color clique check vs actual negative hard clauses plus odd color equations, 2,397 feasible, zero discrepancy. This is a finite control of the reduction encoding, not evidence about general complexity.

**Strict joint example:** on six full-cube bits use rows 15,51,63 (little-endian pair masks, the preceding three-equation system). Direct individual parity fiber pair-hull tests all fail bijunctivity; the joint fiber contains exactly eight words, all adjacent pairs equal, and is exactly 2CNF.

Frozen replay/result:
`b4-multi-rank-parity-fiber-poset-SP-control-20261228-replay.js`
`b4-multi-rank-parity-fiber-poset-SP-control-20261228-result.json`

## 9. Scope

The generic rank-XP feasibility kernel does not imply rank-FPT for arbitrary hard 2CNF; the exact colored-clique encoding makes the parameter limitation explicit. The stronger rank-FPT and local-rank/affine-piece algorithms require an actual implication-poset chart and its verified series-parallel decomposition, preserved under ordinary coordinate pins. Any oracle cap failure is UNKNOWN, not infeasibility or nonbijunctivity. Fiber recognition is exact only after all required simultaneous parity queries have actual answers, and a bijunctive fiber still needs an appropriate objective solver such as the verified gauge/mincut criterion. None of the controls or structural examples proves a generic small rank, small affine-piece width, or favorable chart acquisition. All claims are formal and confined to these abstract models.
