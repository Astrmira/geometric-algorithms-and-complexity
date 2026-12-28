# Private-syndrome closure and jointly dominating regional response banks

Formal abstract finite combinatorics, 2026-12-28 (B4). No external application.

## 1. Scope and result

Let the Boolean variables of a finite hard 2CNF formula be partitioned into disjoint nonempty regions indexed by I. Each variable x_v has a specified label a_v in F_2^q. Require exactly

    sum_v a_v x_v = b.                                      (1)

One may also have a sum of actual region-local rational costs. The question is feasibility (or minimization over the feasible words), not an arbitrary complexity assertion about all such formulas.

Each region has its actual internal 2CNF; every crossing clause has its literals in two different regions. Let H be the region interaction graph (one edge for each pair that has at least one crossing clause). The theorem below combines three independent mechanisms:

1. Target-private syndrome equations mechanically give necessary local pins and signed aliases. Recompute after every rank decrease. On successful **private-system exhaustion**, the local free-label rank is bounded by its original cut-intersection rank, even when the initial local and global ranks are large. Exhaustion is a sufficient structural condition, not guaranteed.
2. A single regional bank of actual local witnesses can dominate all local syndromes at once, with size governed by its remaining local rank and crossing polarity exceptions. All regions may **simultaneously** replace a feasible global word by these representatives: every crossing clause that was true remains true. No one-witness-per-syndrome assumption.
3. Given a verified tree decomposition of H, the bank-selection DP keeps actual boundary choices and only a *target-conditioned intersection of label spans*, not the global syndrome space. In particular, bounded local ranks, exceptions, measured treewidth and measured cut intersections may yield a small exact algorithm even at arbitrarily large global rank.

This extends the previous exterior-demand-dominance bank by simultaneous regional substitution and private-target closure; it uses the established mixed cut-interface / syndrome DP idea, not a new generic separator algorithm. The earlier minimum-exception reference acquisition by a desired-literal incompatibility graph applies regionwise. We give a self-contained proof of the new composition and its exact scope.

## 2. Exact local affine hull of a hard 2CNF

For a nonempty hard 2CNF domain D in {0,1}^J, identify all forced bits, and all universally valid signed aliases x_u xor x_v = c. These are mechanically recognized by individual and pair pin tests using 2SAT. After deleting fixed bits and merging alias classes, D is represented by a reduced hard 2CNF D' on d free representative bits: substitute the actual constants and signed aliases in every clause. Its GF(2) affine hull is all of F_2^d.

Here is a direct proof of the last fact. In the reduced domain every free bit takes both values, and no two distinct free bits are necessarily equal or opposite. For any two feasible words x,y, consider the target literals true in y but false in x. The directed implication subgraph induced on them is acyclic: a directed cycle on distinct target literals would give an always-valid signed alias between their distinct underlying variables. Both polarities of a variable cannot be target literals simultaneously. At each step choose a sink among the not-yet-flipped target literals and flip its variable from the current value to its value in y. Any outgoing implication from this newly true literal to another target literal now has a true head, since no not-yet-flipped target literal is its outgoing neighbor. Any implication to a nontarget literal also has a true head, since the final word y satisfies it and this head is already equal to y. An implication with a newly false head could fail only if its tail is still true; its contrapositive is an outgoing implication from the newly true literal, which has just been handled. All other implications remain valid. Thus every flip is feasible. Repeat to reach y. For each reduced variable some pair of feasible words differs there, and this path contains its unit flip. The linear span of differences of actual words therefore contains every unit vector. This proves the affine-hull assertion.

Consequently, for any affine label map z(x), choose an actual local reference x_i^0 (by 2SAT) and write the actual reduced representative bits as y, rebased to zero at that reference. The map is

    z_i(y) = t_i + A_i y,  t_i = z_i(x_i^0),

where each column of A_i is the XOR of the original labels of all variables in that free signed-alias class. The signs and the actual reference affect the constant t_i; over F_2 they do not alter the coefficient of the group bit. Its exact affine hull on the feasible local domain is t_i + W_i, W_i = im A_i. It is not asserted that every point of this affine hull is attainable by a feasible word.

A useful necessary-and-sufficient representational criterion is the following. If D is a nonempty hard 2CNF domain and L is any affine linear equation system over its Boolean coordinates, then a nonempty D0 = D intersect L is itself expressible by 2CNF on the same coordinates if and only if there is a collection of unit pins and signed aliases such that D0 = D intersect that collection. In fact in the forward direction take all pins and aliases valid on D0. The preceding affine-hull proof on D0 shows those equations describe its entire GF(2) affine hull. This hull lies in L. Thus every point of D obeying those pins/aliases is in L and hence D0; the reverse containment is immediate. In the reverse direction pins and signed aliases are 2CNF. Empty fibers may be represented by contradiction separately.

This is a characterization, not an efficient oracle for all necessary pins and aliases in D0. In particular, extracting pins and aliases from L as a linear system alone may be incomplete. It is the basis of the following safe sufficient closure.

## 3. Mechanical target-private local closure

Keep for each i only a hard 2CNF domain D_i, initialized to the internal formula. Compute its quotient and exact affine label hull t_i + W_i as above. Any empty D_i proves global infeasibility. Write

    b' = b + sum_i t_i,
    W_{-i} = sum_{j != i} W_j.

A necessary condition on the actual local word y_i in every global word satisfying (1) is

    A_i y_i + b' in W_{-i}.                                  (2)

Indeed the other regions' normalized label contributions sum to the left hand side. Via Gaussian elimination on W_{-i}, (2) gives an explicitly computable affine equation system on the free Boolean quotient bits of region i. It is the exact affine condition obtained after relaxing all other local label menus to their affine hulls, not a sufficient global consistency condition.

If b' is outside sum_i W_i, report infeasibility. If any local private linear system (2) is inconsistent even over F_2, report infeasibility. Otherwise inspect its rowspace and extract **all coefficient vectors of weight 1 or 2** (nonzero), with their necessary consistent right hand sides. Enumerate the O(d_i^2) possible coefficient vectors and test membership by elimination; derive the right hand side by applying the row combination to the augmented system. Add their actual unit or signed-alias equations to D_i as 2CNF. For example a two-bit signed alias adds the two implication clauses. Recompute all local quotients, constants, spans and the global b' after these changes. One may use simultaneous passes formed from the same old hulls. Repeat while any new unit or alias equation is added; report a contradiction only from a truly empty local 2CNF or an inconsistent necessary affine equation system.

Every added equation holds for every original global word of target b that satisfies the currently retained domains. This is an induction, using (2) at the current stage. All domains still consist of original local words, with unchanged actual labels and crossing literals. Hence the set of original globally feasible target words is exactly preserved throughout. No assignment to any guessed local affine state is being committed. The procedure need not preserve local words that cannot occur in a global target word.

After quotienting, no nonzero affine equation holds on the local domain by Section 2. Thus whenever the consistent private linear system contributes a new weight-1 or weight-2 equation, its addition is a strict reduction of affine dimension (unless the region becomes empty). There are at most the original total number of Boolean variables many strict dimension decreases, and the whole procedure is bit-polynomial (2SAT, pair pin tests, and finite binary Gaussian elimination). It does not solve arbitrary local parity-restricted feasibility.

At a stable stage test **private-system exhaustion** separately in every region: its necessary system (2) must be identically true on all free quotient bits. Precisely this means b' in W_{-i} and W_i contained in W_{-i}. If the system remains nontrivial but has no new weight-1/2 consequences, the closure has stalled in that region; do not claim exhaustion. The subsequent bank theorem remains valid using the actual still-measured rank r_i and ignoring (or filtering only the completed representatives by) the remaining necessary constraints. A globally feasible word still obeys all the original equations, and equal actual local label contributions preserve every equation of the form (2).

Let U_i be the initial exact local label difference space (before the successive safe pins/aliases). Since local domains only shrink, the final W_i is a subspace of U_i. If region i exhausts its private equations then

    W_i ⊆ W_{-i} ⊆ sum_{j != i} U_j
    and hence
    r_i := dim W_i ≤ λ_i^0 := dim(U_i ∩ sum_{j != i} U_j).     (3)

Thus large private-only label rank has been removed from the relevant local bank exponent, where the actual safe closure succeeds. Neither uniform small λ_i^0 nor exhaustion is guaranteed.

### 3.1. Strict scope of this recognition

For a free three-bit domain and target parity x1+x2+x3=1, the private linear system has no nonzero unit or pair coefficient vector. The quotient is still free and the simple closure stalls. Its odd parity fiber is not 2CNF: the three words 100,010,001 have coordinatewise majority 000, outside. All unary and pair states are attainable in the odd fiber, so even the exact pins/aliases criterion gives no nontrivial pins or aliases.

The same private parity on the actual chain x1≤x2≤x3 also has no such linear consequences in the initial full affine hull of the chain. The simple closure still stalls, although its true odd fiber is {001,111}, exactly x3=1 and x1=x2. Thus exhaustion is a deliberately sufficient test, not a complete way to detect bijunctive private fibers. If an additional exact local method proves those new necessary pins/aliases they can safely be added on the same footing; no such method is assumed here.

## 4. One actual dominating bank per region, uniformly over all its syndromes

At the final retained region i, with actual local reference and reduced bits y (zero at the reference), its internal hard 2CNF becomes only implications, negative binary clauses, negative units, and tautologies: two positive literals would falsify the actual reference. Its feasible supports are upsets of the implication SCC order satisfying all negative conflicts and forbidden bits. The SCCs may further identify equal support bits; give each SCC the actual XOR of its labels, and write s_i for the number of SCCs. A literal pin to 1 means its SCC must be selected; the upward closure of all such pins must be selected. Pins to 0 forbid their SCCs. Actual forced constraints can be tested directly; no relaxation.

Rewrite every crossing literal under the actual local constants and signed aliases. It is either a constant or one positive/negative literal of one reduced group bit. Declare E_i to contain every group with at least one POSITIVE occurrence in a crossing clause after rebase (use its SCC if appropriate). Thus any crossing occurrence belonging to a group outside E_i is purely negative. Let e_i = |E_i| (count on SCC coordinates). Fix an assignment to these exception bits for the moment. Extra actual local pins, if desired, can be included; inconsistent pins produce no candidates. Let K be the upward closure of the positive exception/query pins.

For any actual feasible support X in this fixed local slice, choose an inclusion-minimal feasible upset Y ⊆ X containing K, having the same exception/query pins and **the same actual local label contribution**. It exists (X is one competitor). Negative internal conflicts and zero pins are preserved on passing to a subset. Removing arbitrary subsets of the minimal elements of Y outside K preserves the upset condition and every positive pin. The label vectors of these actual minimal SCCs must be linearly independent: a nonempty subset of them with XOR zero could be removed simultaneously, contradicting the choice of Y. They are in W_i, so their number is at most r_i.

Since every element of a finite upset lies above a minimal element, we have

    Y = K union up(S),   |S| ≤ r_i,                           (4)

for the actual minimal SCCs S outside K. Note that the XOR is taken over actually removed elements of the already formed upset. It is not a sum of overlapping principal-upset label vectors.

Enumerate every exception value and every SCC set S with size at most r_i, form K union up(S), check its actual internal feasibility and its fixed bits, and store the resulting actual original word and actual label contribution. Duplicates may be removed. This gives one actual regional witness bank B_i satisfying

    |B_i| ≤ 2^{e_i} sum_{j=0}^{min(r_i,s_i)} binom(s_i,j).      (5)

No extra factor for enumerating global or even local target syndrome values: this enumeration provides the dominating representative for every X and its own syndrome at once. The bank may contain several witnesses with the same syndrome and different boundary implications. It need not represent every exact exterior-demand profile as an equality; it provides dominated demand representatives.

For an added region-local cost, assume the following precisely scoped monotonicity: in the chosen reduced support chart, for feasible Y ⊆ X with the same exception/query values, c_i(Y) ≤ c_i(X). This is for example true for nonnegative weighted selected reduced SCCs plus arbitrary terms depending only on the fixed exception values. If arbitrary costs are supplied without the verified property, all the feasibility conclusions remain valid but exact cost minimization via this dominated bank is not asserted. The reference chosen for a low number of exceptions need not preserve an unrelated cost's monotonicity.

The previous exact local exception minimization (mixed polarities always exceptional; individually impossible preferred pins mandatory; minimum remaining vertex cover of the desired-literal inconsistency graph) can be applied independently to the current local chart. It acquires reference values with small e_i if such a reference exists. This is a separate measured option; the present theorem needs only actual reference and exception sets.

### 4.1. Simultaneous global replacement, not alternating independent optimization

Take any feasible global target word, and in each region choose the witness Y_i from (4) dominated by its actual X_i. Each region has the same actual contribution z_i as before; (1) is still true. Each original internal clause is true in the corresponding representative.

A crossing literal that was true before remains true:
* A constant does not change.
* A positive local literal involves an exception bit, which is unchanged.
* A negative local literal was true at bit 0. Passing to a subset of the selected bits keeps it 0.

In every original true crossing clause, at least one literal was true and hence remains true, even when both incident regions are replaced simultaneously. This is a direct physical compatibility proof, not a sequential appeal to reoptimized neighboring solutions. Therefore the union of the witnesses selected from all regional banks is an actual globally feasible target word. If the costs have the stated monotonicity, its total cost is no larger.

Conversely every selection of actual bank words obeying the original crossing clauses and (1) is itself an original feasible global word. Thus exact feasibility and, under the cost condition, the exact optimal value are preserved. If a bank candidate is checked to obey a further necessary local affine restriction (2), this does not exclude the dominating witness of a true global solution, because the label was unchanged.

## 5. Exact region interaction tree decomposition with target-conditioned syndrome filter

Assume a supplied tree decomposition of the actual region graph H, with verified bags, edge coverage, and connected occurrence subtrees for every region. Put its width t = max bag size − 1. One may convert it to the standard finite nice form (root/leaf empty, introduce/forget one region, joins with identical bags). Subdivide changes along an edge by forget/introduce steps and split high-degree equal bags into binary joins; this preserves width and takes polynomially many nodes. New leaves/root can be made empty by the same steps. Alternatively use an already supplied verified nice tree decomposition.

All the objects in the DP are actual bank representatives. Write the normalized label of a candidate j of region i as z(i,j) = its actual label + t_i, an element of W_i. The total target is b' as in (2). Costs c(i,j) are actual regional costs. Precompute or test the crossing-clause compatibility of each candidate pair on a region edge. Constants and clauses with an effectively constant endpoint are still tested by their actual backfilled bits, so no ambiguity is introduced.

For a nice-tree node a, let X_a be its bag, V_a the union of all bags in its descendant subtree including itself, U_a = V_a minus X_a, and O_a = I minus V_a. The running-intersection and edge coverage properties imply there is no interaction edge between U_a and O_a. For a region subset T write W_T = sum_{i in T} W_i (W_empty=0).

A table entry consists of:
* one actual candidate j_i for every i in X_a;
* a vector z = sum_{i in U_a} z(i,j_i) from the already forgotten regions;
* minimum sum of actual costs on U_a among compatible actual assignments on V_a with these data, plus a backpointer.

Every crossing clause with both regions in V_a must hold. Every bag assignment is checked on all crossing clauses whose endpoints are both in the bag. Only the forgotten-region costs and label contributions are accumulated; bag labels/costs are not counted twice at joins.

With the fixed bag choice j_X set z_X = sum_{i in X_a} z(i,j_i). Retain only the syndrome values satisfying the necessary target filter

    z ∈ W_{U_a} ∩ ( b' + z_X + W_{O_a} ).                    (6)

For this bag choice the set (6) is either empty or an affine coset of W_{U_a} ∩ W_{O_a}. Its dimension is at most

    λ_a = dim(W_{U_a} ∩ W_{O_a}).                            (7)

This is computable by ordinary elimination in the actual label coordinates. In particular, the bag's own label span is not mistakenly added to the unknown exterior: its contribution is known exactly from the bag candidates. The bound concerns all retained entries per fixed bag choice, not a global enumeration of all label values. No equal-dimensional but unrelated spans may be substituted.

The exact transitions:
* Empty leaf: the only prospective contribution is zero, cost zero; apply (6).
* Introduce i: extend the child bag choice by each actual candidate of i, check the new bag compatibility, keep forgotten z and cost, then apply (6). By running intersection, the introduced region does not occur below the child, and it has no edge to a forgotten region of the child; it could not share a bag with such a region.
* Forget i: remove its candidate j_i from the bag choice, add its actual z(i,j_i) to z and c(i,j_i) to cost; apply (6). All interactions with regions outside the child subtree are through still-present bag vertices, since forgetting removes i from the active occurrence path.
* Join with common bag: combine children with identical **actual candidate choices** on the bag. The two forgotten sets are disjoint, and no edge joins them (otherwise an edge bag and the connected occurrence sets would contradict the join separation). Add their forgotten syndrome vectors and costs; check (6). Backpointer to the actual two witnesses.

Merge repeated keys by minimum cost. Even for feasibility-only, keep one genuine backpointer.

Proof that the target filter cannot incorrectly discard a necessary child entry: take an actual partial witness on V_a whose parent table key passes (6), and choose a hypothetical exterior vector in W_{O_a} giving the missing syndrome. On restriction to any child, keep that child's own bag choices and forgotten labels. The remaining label contribution is a sum of normalized labels of known parent regions outside the child plus the hypothetical exterior vector. All these are in W_{O_child}, since their regions are outside the child subtree. Thus the child's restricted key passes (6). This also follows directly for introduce/forget, and at joins uses the actual other child's forgotten contribution. It does not require that the hypothetical exterior vector have an actual feasible realization. Conversely any combined child witnesses constructed by the transitions give an actual compatible assignment on the parent's subtree with its recorded data (the only cross-child overlaps are exactly the fixed bag choices). Filtering the parent cannot make a false witness. Induction establishes that the DP table is *exact* for the partial witnesses whose keys pass (6), with correct minimum cost. The root has empty bag, U=I and O empty; the only permissible z is b'. Its retained entry exists iff there is a true globally feasible target word, and backfills one exactly. With the monotonic cost assumption of Section 4 it also attains the original global optimum.

For a tree interaction graph one can equivalently root the actual tree, use each parent candidate as a separator choice, and process children in a fixed sequence while filtering the partial-subtree syndrome by (6). The nice-decomposition statement handles arbitrary high tree degree without a simultaneous product over all child choices. It also works with supplied graph decompositions of larger width; no treewidth acquisition guarantee is asserted.

### 5.1. Quantitative measured complexity

Set D = max_i |B_i| and w = max_a λ_a. Each table has at most

    (product_{i in X_a} |B_i|) 2^{λ_a}

entries. An introduce transition, including the enumerated new candidate, has at most D^{t+1} 2^w prospective states. A forget transition scans its child table. At a join, group by identical bag candidate tuples; at most 2^w syndrome entries in each group per child need be paired, giving at most D^{t+1} 2^{2w} prospective pairs. No extra squaring of the entire bag-state space is needed. Rational costs and stored syndrome vectors have polynomial bit complexity in the original finite input, with additions along at most the polynomial number of regions; membership and rank in (6) are polynomial. Thus total runtime is at most a polynomial input/verified-decomposition factor times

    sum_i (2^{e_i} sum_{j≤min(r_i,s_i)} binom(s_i,j))
      + D^{t+1} 2^{2w}.                                    (8)

All values are exact. Empty banks can immediately report no solution; otherwise D≥1. This statement can use individual bag products instead of D^{t+1}. In particular the exponent relevant to the regional bank/syndrome term is governed by e_i + O(r_i log(s_i+1)), multiplied by actual bag size, plus 2w. Constant remaining local rank, logarithmic exceptions and cut-intersection dimensions, and fixed width give a polynomial regime. More generally a verified O(log^2 N) bound on (t+1) max_i(e_i+O(r_i log(s_i+1))) + 2w gives a quasipolynomial regime for input size N. These are conditional quantitative bounds only.

Note the difference between the singleton cut rank λ_i^0 that can reduce r_i under successful private closure, and the subtree cut λ_a controlling DP syndrome enumeration. Both are actual measured linear intersections, not global rank. A small value of one does not by itself bound the other, and no generic small parameters are asserted.

## 6. Strict finite and growing controls

### 6.1. Large private rank, width-one interaction, zero filtered subtree rank

For arbitrary m≥2 and h≥1, take an actual path of m regions. Region i has h private variables p_{i,j}, each with its own independent label u_{i,j} occurring nowhere else. For each path edge i--i+1, use two distinct endpoint variables R_i in region i and L_{i+1} in region i+1, both with label e_i. All the e_i and u_{i,j} form an independent coordinate family. A region with both endpoints enforces the actual internal hard clause (not L_i or not R_i). Each path edge has actual crossing clause (not R_i or not L_{i+1}). No other internal clauses. The global target has every e_i coefficient equal to 1 and an arbitrary specified value for each private label (e.g. alternate by i+j).

Initial global label rank is mh+m−1. Each private target coordinate occurs in only one region. The necessary private equation system (2) directly fixes every p_{i,j} to its actual target bit; all these pins are width 1. No equation forces any individual L_i or R_i at this stage, because the other region has the same label and each corresponding local endpoint bit is free. After the pins the remaining reference can put every endpoint bit to zero, with private fixed constants; the remaining actual label rank is globally m−1 and locally 1 at endpoints and 2 at inner regions. All private systems are exhausted, all local crossing literals nonpositive, so e_i=0. Each endpoint bank contains exactly two states and each internal bank exactly three: (0), (1), or (00,01,10), respectively. Every local state here has a distinct local label value.

A width-one path decomposition introduces the next region and forgets the previous one, leaving one or two consecutive regions in its bag. Forgotten regions form a prefix and unknown exterior regions a suffix, separated by that bag. No path-edge label occurs both on the forgotten prefix and the unknown exterior suffix (its two endpoints are adjacent). Thus (7) is zero at every node. This gives constant-sized per-bag tables, even with m−1 unbounded residual global rank and arbitrarily many removed private directions. There is no claim the graph is an expander or that all rank distributions look this way.

Each edge target forces R_i xor L_{i+1}=1, hence exactly one endpoint selected; its crossing clause is automatically satisfied. Write t_i=R_i. The internal clause at i forbids t_{i-1}=0 and t_i=1, since L_i=1−t_{i-1}. Therefore the binary sequence of m−1 edge choices is nonincreasing: an initial run of ones and then zeros. There are exactly m feasible global target words. The example contains actual globally coordinated choices, not just independent private pins. All actual endpoint costs nonnegative in the rebased bits are valid monotone costs. For example m=128,h=64 has initial rank 8319, final global rank 127, local rank ≤2, no exceptions, bank size ≤3, and w=0, certified by the formulas above without materializing a growing exponential label space.

### 6.2. Why one locally optimized witness per syndrome is not sufficient

Two regions A and B each have two free bits a_i,b_i. Both bits of A carry label e_A, and both of B carry independent label e_B. The global target is e_A+e_B, forcing odd local parity in each. The only crossing clause is (not a_A or not a_B). Give each local word cost b_i (nonnegative selected-bit cost in the original zero-based chart).

There are exactly two local choices per target syndrome, (a_i,b_i)=(1,0) at cost zero and (0,1) at cost one. The independently chosen unique local minimizers have a_A=a_B=1 and violate the actual crossing clause. There are instead three global feasible words, with exact minimum cost one. Thus "first minimize independently for each local syndrome, then glue those minima" fails even with two regions and a single binary crossing clause. The dominating bank based on the original zero reference retains both minimal odd supports. If one first merges the true odd-parity alias in each region, the crossing polarity exceptions and the monotonic-cost reference must be recomputed; under reference (1,0), the free group is an exception and both choices are still retained. There is no assumption that arbitrary rebase preserves the cost's monotone direction.

### 6.3. Why actual exceptions cannot be ignored

Two single-bit regions with zero labels, no internal constraints, target zero, and one crossing clause x or y. There are three feasible global words. Under zero local references, the incorrectly purported rank-zero bank that ignores all exception bits consists only of the empty selected supports; their combination violates the crossing clause. Actual E contains the positive-crossing bit on each side. Freezing their values in the correct bank retains both values per region and restores exact feasible composition. A rank-zero syndrome alone says nothing about positive crossing demands.

### 6.4. Representation boundary

Two regions, each with R free bits carrying exactly the same R distinct independent labels, no crossing clauses, target zero. Every local label contribution is unique to one local word, but all 2^R contributions have a complementary word in the other region. Private closure exhausts without removing a single local direction; local difference span equals its singleton cut intersection. Any explicit bank that represents every attainable and globally extendible local syndrome using actual witnesses needs at least 2^R witnesses. Likewise at a cut separating the two regions with no bag choices to fix the overlap, all 2^R contributions survive (6). This is a representation-size boundary, not an algorithm lower bound: the particular example itself is easy by direct equality of the contribution vectors. An alternative compressed symbolic method may evade this explicit bank size. It rules out asserting generic small local rank or generic small syndrome intersection from few crossing clauses alone (here none).

## 7. Fixed finite replay and independent direct oracles

Frozen companion files:
- b4-private-syndrome-dominating-regional-bank-control-20261228-replay.js
- b4-private-syndrome-dominating-regional-bank-control-20261228-result.json

The replay is a dependency-free finite JavaScript function. The small-domain oracle deliberately uses direct enumeration and finite label-span sets, not the asymptotic Gaussian/2SAT implementation promised in the proof. It independently forms local quotients from actual domain words, checks their full affine hull and exact label equations, computes unit/pair private affine consequences on all reduced Boolean assignments, and verifies that every closure preserves the exact original global target word list (or proves an actually empty list). It enumerates the actual dominating generator bank, tests each feasible local support for a same-label, same-exception dominated candidate, and compares global minimum cost directly with and without bank restriction. It implements the stated nice-tree transitions on path, star (real join nodes), and clique-bag decompositions. At each individual node an independent exhaustive enumeration of the actual bank choices on its entire subtree checks the exact retained key set and minimum forgotten costs, including the filter (6).

Fixed seed hexadecimal 4b1d2e9a, 512 cases with three or four small regions, local 2–3-bit actual feasible 2CNF domains, arbitrary five-bit labels, random crossing clauses on the preassigned path/star/clique templates, and preassigned target generation. No adaptive seed selection. Results: 261 initially feasible target cases; 126 certified empty by the private closure, 416 nontrivial passes, 1144 strict reduced-coordinate dimension losses in successful nonempty intermediate quotients; 1396 exhausted region stages at the final nonempty stage and 18 stalled regions. On 386 cases surviving closure, 3502 local domination checks, 1414 actual banks (34 with strict domain compression), 386 original-vs-bank optimum comparisons, 7780 retained DP entries, 215 actual join nodes and 977 compatible same-bag join pairs; 15560 entries counted across the transition and independent partial oracles. All comparisons passed. Maximum measured λ=3, maximum bank size 8 and table size 48 in this fixed finite random suite. Stalled regions were not declared infeasible merely for stalling.

Separate deterministic controls for every (m,h) with 2≤m≤5, h=1,2 in Section 6.1 directly enumerate all original target words, reconstruct the private pins and verify width-one DP, local rank ≤2, no crossing exceptions and λ=0. All eight have exactly m original target words and actual maximum bank size ≤3. The growing m=128,h=64 values are analytic consequences of Section 6.1, not a claim about a separate large-stock run. The finite replay also verifies the exact independent-minimum failure (three target words, optimum one), the exception omission (three true targets versus zero omitted-exception-bank targets), and the two parity-private closure stalls (four free odd words and two chain odd words). No mismatch.

All conclusions concern the stated finite abstract problem and verified decomposition/closure parameters. No generic rank reduction, generic tractability, or broader complexity inclusion is asserted.
