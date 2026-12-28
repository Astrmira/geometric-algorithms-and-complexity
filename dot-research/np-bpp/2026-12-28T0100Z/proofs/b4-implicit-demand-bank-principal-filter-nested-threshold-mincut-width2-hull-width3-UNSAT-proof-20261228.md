# Implicit demand-bank elimination: principal filters, nested cost thresholds, exact width-two hard hull, and a width-three recognition obstruction

Independent abstract mathematics, extending the verified dominating exterior-demand bank for a fixed local GF2 syndrome. We give exact conditions for eliminating such a bank into a common exterior submodular/mincut chart rather than branching on each demand profile. A separate hard-feasibility recognition algorithm handles arbitrary signed conjunction banks of width at most two; width three already permits a formal 3CNF-UNSAT projection-recognition reduction even with local rank one and no exterior exceptions. All hypotheses and scope are explicit, with finite controls. No generic elimination or complexity inclusion claim.

## 1. Actual bank semantics and fixed syndrome assumption

Let B denote an exterior Boolean domain. A local region at a SPECIFIED local syndrome z has a finite genuine witness bank (D_i,c_i,w_i). Here D_i is a conjunction of actual exterior required literals, w_i is an actual local word of syndrome z whose crossings are exactly ensured by D_i, and c_i is its constant local original cost. Each candidate can be backfilled at any exterior word satisfying its demands. For hard feasibility, ignore costs. The bank is assumed EXACT for its stated local response:

    exterior word can be extended at syndrome z
        iff it satisfies some candidate conjunction D_i;
    if using costs, minimum compatible local cost
        = min{c_i : exterior word satisfies D_i}.

Such a bank is available under the preceding dominating-profile theorem, with the explicit monotone local-cost assumption when claiming cost equality. We do not infer objective equality from existential feasibility alone. Costs here are candidate-wise constants independent of the outside word; a cross cost that varies with the outside assignment is not automatically in this form.

When multiple regions are considered, their interiors are disjoint and all crossing interactions are through the same actual exterior variables. Each region's syndrome z is FIXED (or already stipulated by a valid separate global coordination). An unassigned global sum of regional syndromes is NOT silently replaced by these fixed targets. For signed bank recognition below, the original exterior hard domain can be arbitrary explicit 2CNF. For the filter/mincut result, require an actual verified implication-poset chart with a successful exterior objective gauge (the earlier exact gauge theorem or an equivalent genuine mincut representation).

## 2. Positive demands in an upset chart: exact lattice criterion for the feasible union

Work in the SAME successful gauge of the exterior Boolean correction after exact forced and signed-alias substitution. Its hard domain is precisely upsets U of an actual implication poset P. Suppose every demand literal of a given region is positive in these actual gauged exterior coordinates (demands on fixed variables can be simplified; a fixed-false demand discards its candidate). For each candidate take K_i, the actual upward closure of its demanded vertices in P. Then compatibility is exactly

    K_i ⊂ U.

The feasible exterior family for this fixed regional syndrome is

    F = union_i {U upset : K_i⊂U},

a union of principal FILTERS in the finite lattice of upsets. If no candidate remains, the syndrome has no compatible exterior assignment. Every nonempty K_i is itself an actual upset and satisfies its own demand conjunction; the empty closure is permitted too.

**Exact lattice criterion:** for a nonempty bank, F is a sublattice iff its actual closure family {K_i} has a least member, i.e. one of these K_i is contained in all the others. Proof: F is automatically join-closed because it is upward closed in the upset lattice. If meet-closed, the intersection K*=∩_i K_i of its finitely many actual feasible generator upsets is itself feasible. Hence some K_j⊂K*. But K*⊂K_j by definition, giving equality. Conversely a least K_j yields F={U:K_j⊂U}, one principal filter, which is a sublattice. Equivalently this is exactly uniqueness of the inclusion-minimal closure after deduplication; a finite family with a unique minimal element has that element below all others.

Thus in the positive-demand case, same-gauge submodular feasibility restriction by the bank is equivalent to one actual least closure, and when it succeeds the local hard region eliminates into only ordinary positive unit pins on that closure. It can be tested by computing the intersection and checking whether a candidate closure equals it, polynomial in the explicit bank and poset. This is an exact criterion for preserving the EXISTING exterior lattice (not a claim about possible other gauges).

The dual all-negative demand case is symmetric. Each candidate forces a downset O_i excluded, so its allowed exterior upsets satisfy U⊂B_i=P\O_i, an actual upset. Their union of principal lattice ideals is a sublattice iff there is a greatest actual B_i, so it eliminates into ordinary required-zero pins on its complement. Alternatively complement the exterior order coordinates in this argument; meet/join swap.

Strict failure: on a two-bit free exterior cube, two local independent rank-one selector choices demanding respectively a=1 and b=1 at local odd parity give feasible boundary OR, the three states {01,10,11}. Both demand closures are minimal incomparable; their meet00 is not feasible. Thus positive one-sided demands and small rank alone do not ensure lattice preservation. This hard response happens to be 2CNF and may be regauged if the rest of the problem allows, but it is not a same-gauge sublattice.

## 3. Monotone-cost banks with nested principal cost-threshold filters

Now restore the EXACT constant-cost response

    f(U)=min{c_i : K_i⊂U},

with infeasible value +∞ outside the feasible union. Let t_0<...<t_s be the distinct actual candidate costs (nonempty bank, rational values allowed). At threshold t_j, the sublevel feasible boundary family is the union of filters for candidates with c_i≤t_j. Require that EVERY such threshold family passes the exact least-closure test above. Denote its least actual closure by K_j. It follows that

    {U:f(U)≤t_j} = {U:K_j⊂U},

and K_0⊃K_1⊃...⊃K_s, because the allowed candidate family grows with the threshold and the least generator can only become smaller. These are measured actual closures in the fixed exterior poset, not an invented nested surrogate. The overall hard boundary feasibility is precisely K_s⊂U. On this domain there is the exact response formula

    f(U) = t_s − sum_{j=0}^{s−1} (t_{j+1}−t_j) · 1[K_j⊂U].

Proof: if f(U)=t_k, then U satisfies precisely all threshold tests at indices ≥k, so the displayed telescoping sum subtracts t_s−t_k. If s=0 there is only the hard pins and one constant cost. Duplicate neighboring closures cause no difficulty.

The function 1[K⊂U] is supermodular on the Boolean lattice: when both arguments contain K their meet and join also do; with exactly one containing K their join does and meet does not; with neither, meet cannot and join may. Thus its negative with nonnegative coefficient is submodular. Since hard feasibility filter K_s⊂U is a sublattice, the finite response formula is submodular on the actual feasible exterior domain (the corresponding extended function is submodular).

There is an explicit EXACT mincut-compatible auxiliary representation, without enumerating one choice per region. Put the hard positive pins on K_s. For each j<s introduce an auxiliary bit r_j and hard implications

    r_j ≤ x_v   for every v∈K_j,

with unary cost −(t_{j+1}−t_j)r_j; add original response constant t_s. For a fixed feasible exterior U, minimizing over r_j gives r_j=1 iff all its required K_j vertices can be selected (reward nonnegative, chosen when eligible), hence exactly the displayed term. If a K_j is empty, the reward is always attainable. The implications have ordinary hard directed cut-arc representation; unary rewards use the usual constant adjustment/nonnegative capacity. Auxiliary bits need not be a deterministic graph of a new readout across ALL feasible auxiliary assignments; only their minimum cost realizes the indicator. This does not contradict the earlier free deterministic readout obstruction.

The dual all-negative-demand cost bank works analogously if every threshold union of lattice ideals has one greatest actual allowed upset B_j. Then B_0⊂...⊂B_s and, on U⊂B_s,

    f(U)=t_s−sum_{j<s}(t_{j+1}−t_j)·1[U⊂B_j].

A reward for no selected vertex outside B_j is realized by auxiliary t_j' with hard implications x_v≤t_j' for every v outside B_j and cost (t_{j+1}−t_j)t_j'−(t_{j+1}−t_j). When no outside bit is selected, choose t_j'=0; otherwise some hard implication forces it 1. This is again ordinary mincut-compatible in the SAME exterior gauge. Thus regions of either uniform demand direction may coexist under that gauge, each using its own auxiliary orientation.

The threshold condition is a complete test for all sublevel sets being principal filters/ideals, but only a SUFFICIENT condition for the numeric function to be submodular. A submodular function can have nonlattice sublevel sets. Example exterior full cube {a,b}: bank closures ∅ cost2, {a} cost1, {b} cost1, {a,b} cost0. The actual response f=2−a−b is modular, but its threshold≤1 domain is {10,01,11} with two incomparable minimal closures, failing the threshold test. All these costs are realizable by separate independent local selectors of odd parity, nonnegative unary selector weights; singleton choices dominate other odd subsets. Thus do not confuse this safe recognition rule with a necessary condition for every possible submodular bank function.

**Exact global elimination under the stated conditions:** if multiple independent regions each have their own fixed syndrome, exact constant-cost bank, uniform positive or negative exterior demand orientation in the common successful exterior gauge, and the respective threshold condition, sum these exact auxiliary energy representations and the actual exterior gauge-submodular unary/pair objective. All hard implications/pins and finite capacities are mincut-representable in that gauge; solve one exact mincut including all auxiliaries. For the returned actual exterior word choose a minimum-cost compatible bank witness for each region, giving an actual full optimum because the auxiliary minimization is EXACT for each exterior word and region interiors are independent. No Cartesian product of all bank candidates is needed. If the original objective includes a remaining parity constraint on the exterior not already resolved into the verified chart, this mincut alone is not a solver for it. If regional syndromes are not fixed, separate valid coordination is needed.

Strict positive actual example without a chain boundary: exterior hard domain is the free cube on a,b,c; local three independent selector bits a_0,a_1,a_2 each carry parity label1, require odd local parity, and have respective monotone nonnegative costs1,3,5. Their demands are {a,b,c}, {b,c}, {c}. The singleton bank is exact (any feasible odd subset contains an eligible singleton of no greater nonnegative cost). All threshold closure families have least sets K_0={a,b,c}, K_1={b,c}, K_2={c}. Thus exterior feasibility is c=1 and exact response is

    5−2·1[b,c selected]−2·1[a,b,c selected],

with the two explicit cut rewards. This is a genuine nonchain positive example, and the method does not rely on the earlier local-chain readout theorem.

## 4. Arbitrary signed demand conjunctions of width two: exact exterior 2CNF recognition

Drop the uniform polarity/gauge condition for now. Let exterior hard domain D be ANY explicit satisfiable 2CNF. A bank at fixed local syndrome induces the exact hard exterior family

    F = D ∩ G,   G = OR_i (AND_{ℓ∈D_i} ℓ),

where D_i are the actual exterior literal conjunctions. This is a supplied DNF (possibly mixed signs). Discard contradictory candidates, simplify forced literals if known, allow an empty conjunction (one always-compatible candidate). Assume each remaining candidate conjunction contains at most TWO literals. More generally it may be replaced by an equivalent width≤2 conjunction on the actual D, provided the equivalence is separately verified: for a chosen subset of its literals, test via 2SAT that D with those retained literals entails every omitted literal; the reverse follows from subset inclusion. No arbitrary width reduction is assumed.

A complete polynomial hard-fiber recognition algorithm:

1. Check nonempty F by testing D∧D_i for some candidate i (each term adds only unit pins). If none feasible, the local fixed target has no compatible exterior word. This is actual feasibility, not a chart-recognition failure.
2. For every unary or pair assignment of exterior coordinates, test whether some candidate's full demands together with those pins and the actual hard D are feasible, using ordinary 2SAT per candidate. This gives the ACTUAL unary/pair menus of F, without enumerating any force profiles or exterior feasible words. Form their 2CNF cylinder hull H. Then F⊂H⊂D: any old violated hard clause's pattern is absent in F.
3. Decide whether H∧¬G is satisfiable. Here

       ¬G = AND_i (OR_{ℓ∈D_i} ¬ℓ)

   is itself an explicit hard 2CNF because each candidate demand conjunction has width≤2. If an empty demand exists G is identically true, its complement false, and this test is immediate. If a satisfying word exists it is a genuine witness in H\F. If not, H⊂F, so H=F is an exact acquired 2CNF formula.

This is an EXACT recognition of whether the local existential fixed-syndrome projection is 2CNF, not merely sufficient: every actual hard 2CNF relation is its unary/pair hull, so a true covering counterexample H\F proves nonbijunctivity. Runtime polynomial in outside formula size, variable count, and explicit bank size (O(n²) assumptions times bank many 2SAT tests, plus the final 2SAT coverage check). Given an exterior word of F, choose any eligible bank term and its stored actual regional backfill.

If the fiber is acquired as hard2CNF, then a separately supplied exterior unary/pair objective can use the previous exact gauge recognition and mincut if successful. However when different candidate costs vary, merely recognizing F says nothing about the min-cost response function f; Section 3 is a separate sufficient cost-elimination theorem. For a pure feasibility region, or all eligible candidates having one same cost, exact H acquisition directly eliminates the region into the hard exterior chart.

This is an implicit DNF readout query rather than enumerating all exact interior force profiles or all exterior words. Its polynomial width-two coverage recognition uses the fact that the complement of the supplied bank DNF is hard 2CNF; larger conjunction width does not preserve that argument.

## 5. Width-three strict recognition obstruction, with actual local rank-one encoding

For any finite 3CNF formula F_0(x), form the DNF on x and THREE fresh Boolean variables z_1,z_2,z_3:

    G(x,z) = ¬F_0(x) ∨ z_1 ∨ z_2 ∨ z_3.

The negation of F_0 is a DNF with one term for each original clause, containing at most three literals (negations of the clause's literals), together with three singleton terms. Remove tautological/contradictory terms if necessary; ordinary width≤3 remains. The exterior hard domain is the FULL cube, independent of F_0.

The actual unary/pair hull of G's true-word set is ALWAYS the full cube. Indeed any partial assignment fixing at most two variables in the entire (x,z) tuple leaves at least one of the three fresh z variables unpinned; set that variable to1, completing freely, and G is true. All unary and pair patterns are therefore admitted. Consequently the true set of G is 2CNF iff it is the full cube (the exact pair-hull theorem for 2CNF). But G is full iff F_0 is UNSAT: if F_0 has a satisfying x, choose all z=0 and G is false; if F_0 is unsatisfiable, ¬F_0 is identically true. This is a formal polynomial-description equivalence from arbitrary 3CNF unsatisfiability to recognizing exact hard2CNF of these supplied width-three DNF bank projections. It is a limitation on that recognition problem, not a claim about arbitrary original integer optimization or an unconditional complexity separation.

The DNF is realized by an actual one-sided local parity bank with rank ONE and zero exceptions. For each term D_i introduce a separate local selector bit a_i with local rank-one label1 and no internal hard constraints. For every literal ℓ in that term, add actual crossing clause ¬a_i∨ℓ. Rebase at all local zeros, so every such local crossing literal is true at zero, exceptional E=∅. Require local odd parity XOR_i a_i=1. For any exterior word, a selector can be1 iff its term is satisfied; an odd selection exists iff at least one eligible selector exists (choose that SINGLE selector, others0). Thus the exact hard exterior response is precisely G. The dominating bank for fixed syndrome1 consists of these singleton choices, with polynomially many demand conjunctions of width≤3. There is no need for exponential force-profile enumeration to describe this region, nor hidden higher local rank. Yet exact 2CNF recognition of its exterior projection has the above UNSAT equivalence.

This strictly distinguishes a compact implicit response from an automatically recognizable/simple hard chart. The polynomial width-two coverage recognition cannot be generalized to arbitrary width-three banks without confronting this reduction. No universal small-rank meaningful approximation/complexity claim is made.

## 6. Fixed finite controls

Predeclared exact controls, no tuning. Tests use explicit finite actual domains/cost tables and compare the theorem's predictions with direct membership/lattice/objective checks.

**Principal filters and threshold cut gadgets.** Enumerate all labeled posets n=1,2,3 (1,3,19), all upset closures, and every assignment to each possible candidate closure of absent or constant cost0,1,2, excluding all-absent. For each resulting positive bank test direct actual exterior lattice closure against existence of a least closure. For every distinct cost threshold test its actual sublevel lattice against the corresponding least-closure criterion. For banks in which ALL thresholds pass, verify the exact nested reward formula and auxiliary-bit minimization on every feasible exterior word, and the actual submodular objective. Count also actual submodular responses even outside the sufficient threshold class.

Results: 98,169 cost maps; 77,289 lattice feasible families; 255,507 threshold lattice comparisons (191,029 safe); 55,269 all-threshold-safe maps; 378,509 exact feasible-word/gadget comparisons; 55,812 actual submodular maps (543 more than the sufficient threshold class, confirming the distinction). No discrepancies. For the fixed positive actual nested example, only masks4,5,6,7 are feasible (bits a,b,c in little-endian mask order), with exact costs5,5,3,1.

**Width-two DNF acquisition:** all exact actual hard2CNF domains n≤2 and ALL subsets of possible demand conjunctions of length≤2, including empty; plus all165 exact hard2CNF n3 domains and 16 fixed demand-bank patterns. For each nonempty exterior union, acquire unary/pair menus by per-candidate actual pinned satisfiability (finite brute truth check in the replay), form the actual hull, test complement-covering condition, compare direct exact2CNF pair-hull equality. 10,344 domain/bank cases (378 empty, 9,950 nonempty bijunctive, 16 nonbijunctive) and 104,054 candidate pin queries, all correct.

**Width-three encoding:** all256 subsets of the eight possible full distinct-variable 3CNF clauses on three old Boolean variables, plus the three new dummy bits. Directly verify every projected actual unary/pair pattern occurs, exact exterior 2CNF iff the old formula is unsatisfiable, and choose a genuine singleton local odd selector for every accepted exterior word. There is one UNSAT old instance in this fixed bank, and 15,360 actual parity1 singleton witness checks. No discrepancies. This finite control illustrates the formal general reduction; it is not a complexity lower bound by itself.

Frozen replay/result:
`b4-implicit-demand-bank-threshold-filter-DNF-control-20261228-replay.js`
`b4-implicit-demand-bank-threshold-filter-DNF-control-20261228-result.json`

## 7. Scope

The bank itself must be an actual exact local existential/constant-cost response at the specified syndrome. Rank/exception dominance provides such a bank conditionally, not universally. Positive/negative demand polarity is in the chosen successful exterior gauge, not arbitrary raw signs. Principal filter/ideal uniqueness exactly controls the same-gauge feasible lattice for uniform polarity; nested threshold principal filters give a sufficient actual submodular cost elimination, not a necessary characterization of all submodular functions. Width-two signed DNF gives exact HARD projection recognition, not arbitrary variable-cost minimization. Width-three obstruction is a reduction concerning recognition of a supplied local bank's exterior 2CNF projection, not general hardness of a wider original problem. No general algorithm or complexity inclusion is asserted.
