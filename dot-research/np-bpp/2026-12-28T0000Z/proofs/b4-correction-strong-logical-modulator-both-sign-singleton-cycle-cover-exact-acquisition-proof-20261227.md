# Strong logical gauge modulators: exact both-sign cycle cover and deterministic acquisition

Formal abstract addendum to the preceding logical frustration modulator/menu-stability theorem. We strengthen the universal (strong) coordinate backdoor characterization: no pair of variables is needed as a certificate for one frustrated cycle, because exact 2CNF force closure collapses the pair condition to a single variable whose two sign footprints both meet the cycle. This yields target-independent conditional acquisition and exact global correction. No generic small strong modulator or candidate count is asserted.

## 1. Setting

As in the preceding proof, use the actual hard satisfiable 2CNF quotient D after forced bits and signed aliases. All remaining variables v admit both bits, and the globally acquired signed parity graph G encodes the exact gauge-submodularity criterion of the aggregated objective. For each actual literal ℓ=(v,b), let R_ℓ be the variables whose values are fixed by that one pin, including v. All are actual exact logical consequences, mechanically available from pair menus.

We rely on three previously proved facts (recall their short content). A partial pin assignment is feasible iff all its unary/pair projections are admitted; sufficiency uses three-witness majority induction for 2CNF. For any consistent pins L, its exact forced variables are F(L)=union_{ℓ∈L}R_ℓ. And the conditional gauge graph is exactly the induced graph G−F(L), because all pair menus among surviving free bits are unchanged by conditioning (three-witness majority), and surviving aggregate cross coefficients are unchanged upon fixed-bit substitution.

A strong logical modulator is a set S of actual representative variables such that every FEASIBLE total assignment of signs to S has a balanced residual correction graph. Equivalently all its feasible conditional objectives are gauge-submodular after exact force closure. Feasible assignments to S are not assumed independent.

For a frustrated cycle C of the original G, say that a literal hits C if R_ℓ meets its vertex set. Define the BOTH-SIGN cover set

    B(C) = { v : R_(v,0) meets C AND R_(v,1) meets C }.

The two footprints may hit different cycle vertices. Every actual cycle vertex lies in B(C), since its own variable is fixed under both signs, but external logically forcing variables may also belong. This is an exact set of actual representative variables computed from their two footprints.

## 2. Exact singleton both-sign characterization

**Theorem.** A variable set S is a strong logical modulator iff S∩B(C)≠∅ for EVERY frustrated cycle C of G.

Sufficiency: fix any feasible assignment L to S. For each original frustrated cycle C choose v∈S∩B(C). Whatever sign L assigns v, its single-pin footprint meets C. Thus F(L) hits every frustrated cycle. By the exact induced-graph theorem the residual graph is balanced. This holds for all feasible assignments to S.

Necessity is the key. Suppose some original frustrated cycle C has no both-sign covering variable in S. For every v∈S for which exactly one of its two literals hits C, prescribe the OPPOSITE literal, called its avoidance literal. It has a footprint disjoint from C. Variables in S neither of whose literals hits C need no prescription.

All prescribed avoidance literals are mutually compatible in the ACTUAL hard 2CNF. Suppose two of them α and β were incompatible. Then hard feasibility of α entails ¬β (because α is feasible individually, and no satisfying word realizes α and β together). The literal ¬β is the hitting sign corresponding to avoidance literal β. Every variable consequence of pinning ¬β is therefore also a consequence of pinning α: exactly

    R_(¬β) ⊂ R_α.

Since R_(¬β) meets C, R_α meets C, contradicting that α is an avoidance literal. Thus no incompatible pair exists. Each individual avoidance pin is feasible by the free-representative assumption. The earlier exact partial-assignment compatibility lemma now gives a feasible full word satisfying ALL avoidance pins simultaneously.

Restrict that word to S. Every selected literal footprint avoids C, either because its unique hitting sign was avoided or because both signs were nonhitting. Therefore union of footprints F(L) avoids C, and the residual induced graph retains the entire frustrated cycle. S fails to be strong. This proves necessity.

The pair implication argument is crucial. A naive cover condition might permit a pair of hitting literals such that their opposite pins are mutually incompatible, jointly guaranteeing some hit. But since those are exact actual logical consequences, each such incompatible avoidance pair forces the OTHER hitting sign and thus turns its own variable into a both-sign cover. No separate two-variable certificate is needed.

A useful corollary is that a strong variable set actually deletes every frustrated cycle under ANY assignment of its bits if one forms the union of individual footprint sets, even for logically inconsistent assignments (though such values have no actual backfill). Conversely if the both-sign criterion fails, the proof finds a CONSISTENT avoiding assignment. We can use feasibility filtering in algorithms, but the universal cover statement does not depend on a possible inconsistent witness.

This characterization is an exact set cover over the family of all frustrated cycles, with each actual variable covering those cycles hit by both of its sign footprints. It is distinct from a direct signed vertex-deletion modulator and from the target-dependent weak literal-footprint cover.

## 3. Target-independent conditional acquisition of a strong modulator

Given a budget k, use a recursive search on variable sets S, starting empty.

1. For every feasible assignment L to the current S (at most 2^|S|), compute the actual force union and check G−F(L) by signed parity traversal. Feasibility can be checked by actual pair menus or 2SAT. If every such residual graph is balanced, S is a verified strong modulator; return success.
2. Otherwise take a surviving frustrated cycle C from one witnessed feasible conditional residual. If |S|=k, this branch fails at the size bound.
3. Compute B(C) by checking the two original force footprints of each actual representative variable against C. Branch by adding one v∈B(C) to S. These are all original variables, NOT just those free under the particular witness assignment: the theorem is about universal assignments. No current v∈S is in B(C), because its witnessed sign footprint would have hit C, whereas C survives. Hence every branch increases |S| by one. Recurse.

Completeness: if some strong modulator S* of size≤k exists, initially S⊂S*. Whenever a visited subset S⊂S* is not itself strong, its residual witness cycle C has B(C)∩S* nonempty by Section 2. Such a variable lies outside S, so one enumerated branch remains a subset of S*. Repeating at most |S*| times finds a strong set (possibly earlier). Conversely when all feasible assignments of a set are verified balanced, it is strong exactly by definition and menu stability.

Let η be an upper bound on the measured cardinalities |B(C)| of cycles used during this search. For each search node there are at most η children, depth≤k, and verification costs ≤2^k polynomial work in the hard 2CNF and parity graph representations. Thus complete acquisition costs at most

    poly(input) · 2^k · (η+1)^{O(k)}.

This is FPT in the combined measured k,η, not a blanket FPT-in-k claim. With no candidate cap, η≤n gives n^{O(k)}·2^k (polynomial for fixed k, quasipolynomial for k=O(log input)). A predeclared candidate cap can be verified at every branching step; exceeding it is an UNKNOWN search branch, not proof that a small strong set does not exist. If all required branches are explored and none succeeds, the exact conclusion is absence of a strong modulator of size ≤k in this actual variable chart, not infeasibility of the original correction problem or absence of other optimizers.

Once a strong set is acquired or supplied and verified, enumerate all its feasible assignments. Each conditioned objective is exactly gauge-submodular by the earlier menu-stability theorem. Solve it by mincut, reconstruct the actual conditional word, and choose the overall least cost. This is the GLOBAL exact optimum, not just a restricted target optimum: all hard-feasible words belong to one of the feasible S-assignment branches, each branch is optimized exactly. The additional runtime is at most 2^k·poly(input). For a verified signed-pair convex correction, exact soft correction equivalence then gives the global original integer optimum. No unknown comparator assumption is needed here, unlike the earlier weak logical modulator search.

One may factor over the initial acquired graph components as proved earlier: the hard domain and objective independently factor there, and force footprints stay within components. Strong sets can be acquired with local budgets/candidate caps and the exact branch optima then glued. Again this is conditional on measured local structure.

Packing lower bound: for p explicit frustrated cycles, any strong set must cover every such cycle by a both-sign variable. Let τ_v be the number of these cycles with v∈B(C). Then sum_{v∈S}τ_v≥p, hence |S|≥ceil(p/max_v τ_v). This is a valid measured bound (overlaps only weaken it), and no generic smallness follows.

## 4. Strict actual examples: strong vs weak and direct deletion

Reuse m triangles of coordinates (a_i,b_i,c_i) and the actual convex signed-pair objective

    F=sum_i (|a_i+b_i−1|+|b_i+c_i−1|+|c_i+a_i−1|),

with hard box [0,1] on all coordinates plus global switch p. All terms have integer form knots. The relaxed triangle optima are their unique all-half values. The corresponding Boolean correction is exact by the previously audited signed-pair proximity theorem.

**Both-sided switch**: add actual hard p≤a_i and p+b_i≥1 for every i. At real optimum all triangle values=.5 and both hard bounds force p=.5, so the unique real optimum is all-half. The exact hard pair menus and objective triangle cross coefficients make each original triangle a frustrated cycle (as proved in the preceding note), even though other hard parity edges are present. Pin p=1 forces all a_i; pin p=0 forces all b_i. Both signs hit every such triangle, and after either pin the residual parity graph is exactly an anti-edge matching across the remaining two triangle variables. Hence {p} is strong, while any direct vertex-deletion modulator needs ≥m because the m frustrated triangles are vertex-disjoint. Both exact conditional integer optima equal m. This is an actual arbitrary separation between direct signed deletion size and strong logical pins.

**One-sided switch, strict weak/strong separation**: keep only hard p≤a_i for every i (drop p+b_i≥1). The real optimal triangle coordinates are .5, with p∈[0,.5]; choose the actual optimal half vertex p=.5 by maximizing p on the convex optimal face. The real optimum remains zero. Original Boolean hard constraints are just p→a_i, with all variables free and no aliases. The graph consists of m frustrated triangle cycles joined by hard sign edges p-a_i (a star connecting the triangles); no cross triangle pair condition or objective interaction, and no other cycle spanning blocks. For every triangle C_i:

* p=1 forces all a_j=1, so hits C_i; p=0 forces no triangle variable and does not hit.
* a_j=0 forces p=0 but no coordinates on any other triangle; a_j=1 forces only itself. The other triangle variables have only self force.
* therefore B(C_i) is exactly the three vertices of C_i.

So {p=1} is a weak modulator hitting all triangles and yielding a balanced residual graph; hard-feasible p=1 assignments attaining cost m exist. But {p} is not strong: p=0 leaves all triangles frustrated. By the exact both-sign characterization any strong variable set needs at least one variable from EACH triangle, so size≥m. Pinning one per triangle is sufficient to balance the residual for every assignment (the graph after those vertices are removed is a forest), hence the minimum strong size is exactly m. This is an unbounded separation between weak and strong logical modulator size even in actual convex signed-pair correction. In this one-sided family, a favorable global optimum may be covered by the one-pin weak search without there existing a one-variable strong backdoor.

The earlier connected triangle-with-ferro-bridges hard-cube family shows even weak logical count can be linear. All these examples are exact scoped counterexamples to generic smallness, not general complexity lower bounds.

## 5. Exact finite verification

Predeclared fixed finite replay uses the same exhaustive n≤3 exact hard 2CNF domains and coefficient choices {−1,0,1} for every original pair as in the earlier gauge-control bank. Quotient actual fixed/alias bits; aggregate coefficients; build the exact sign graph. For every representative subset S, compare two independent computations:

* direct strong test: enumerate every actual feasible assignment to S, calculate conditional fixed bits by filtering the true finite domain, and check residual graph balance;
* both-sign cycle-cover test: enumerate the frustrated simple cycles of the small graph, compute actual single-pin force masks, and require S to meet B(C) for each.

For each size budget also compare the integer set search of Section 3 against the existence of a strong set of that size in the full subset enumeration. Graphs here have ≤3 vertices, so enumerating simple triangles detects all frustrated cycles.

Results:
* n=1: 3 domain/coefficient cases, 4 strong-subset tests, all strong, 4 acquisition budget tests.
* n=2: 45 cases, 108 subset tests, all strong, 93 acquisition tests.
* n=3: 4455 cases, 23112 subset tests (22604 strong), 508 unbalanced initial graphs, 14040 acquisition tests.

Total 23,224 subset tests and 14,137 acquisition budget tests, zero discrepancies.

For both the two-sided strong switch and one-sided weak switch, fixed m=1,2,3,4 were enumerated over all 2^(1+3m) words. For the two-sided family actual feasible counts are8,32,128,512, p=0 and p=1 both balanced, and each original triangle's both-hit set is exactly {p} plus its own three vertices. For the one-sided family counts12,80,576,4352, p=0 unbalanced and p=1 balanced; each triangle both-hit set exactly its own three vertices, excluding p. All checks agree. This is exact independent finite verification of the stated structural examples and strong criterion implementation, not a general small-size bound.

Frozen replay/result:
`b4-correction-strong-logical-modulator-control-20261227-replay.js`
`b4-correction-strong-logical-modulator-control-20261227-result.json`

## 6. Scope

The singleton-both-sign collapse relies on exact logical force footprints in a 2CNF, not arbitrary one-step propagation heuristics or an external constraint source. Pairwise compatibility and surviving-menu stability are essential. Acquisition may have large k and candidate count η; the strong-switch example is a strict positive instance, not a generic guarantee. The returned optimum is global when a strong set has actually been acquired and all its feasible assignments optimized. Absence of a small strong set gives no statement of integer infeasibility, overall optimization impossibility, or absence of a small weak target-covered modulator. No general complexity inclusion is claimed.
