# Logical frustration modulators: exact 2SAT menu stability under pins and conditional gauge-backdoor correction

Independent abstract mathematics. This extends the globally quotiented hard/soft 2SAT gauge-submodularity criterion and the verified signed-pair convex correction framework. The main new fact is that consistent pins in a 2CNF can only remove forced variables from the previously acquired gauge graph: actual pair menus and aggregated cross coefficients on surviving free quotient bits do NOT change. Thus gauge frustration is controlled by actual logical force footprints, not necessarily direct deletion of pinned vertices. We prove exact characterization, conditional branching, component factorization, and strict actual signed-pair examples. No generic small modulator, cycle parameter, or complexity claim.

## 1. Input and previous exact gauge criterion

Start with a satisfiable explicit hard 2CNF domain D, after exact forced-bit substitution and quotienting all signed aliases (equality or anti-equality valid on every satisfying word). Thus each representative bit is free, and every actual pair menu on distinct representatives has size three or four. Actual pair menus can be computed by four pinned 2SAT tests, and the exact hard domain is their cylinder intersection. All original unary/pair objective terms are substituted through the quotient and aggregated. Let Δ_uv denote their total cross coefficient on pair u,v; unary/constant terms are kept separately.

The earlier exact recognition constructs a signed parity graph G on these free representatives:

* if the actual pair menu misses exactly pattern (a,b), add the equation on gauge bits s_u XOR s_v=1 XOR a XOR b (make the missing state incomparable, hence turn it into an implication);
* if the pair menu is full and Δ_uv≠0, add the sign equation requiring opposite gauges for Δ>0 and equal gauges for Δ<0;
* no additional sign equation for an objective pair whose hard menu has three states, because its feasible-table objective is modular after the hard implication gauge;
* no edge for full menus with zero aggregate cross coefficient.

There is at most one labeled edge per unordered pair in this exact aggregated graph. It is balanced (parity-consistent) iff a coordinate sign gauge makes the actual extended objective submodular. In that case the exact correction optimum is computable by the earlier implication-poset/mincut construction. A frustrated cycle means a simple graph cycle whose edge labels XOR to 1. Balance is equivalent to absence of such cycles, testable by parity graph traversal, which returns a cycle witness upon inconsistency. All this concerns the actual quotient objective, not unaggregated local soft clauses.

The new question is what happens to this graph after pinning actual representative bits to values, possibly triggering many other logical forced bits.

## 2. Majority and exact partial-assignment compatibility

A set of Boolean assignments satisfying a 2CNF is closed under componentwise majority of any three satisfying words. For a clause with at most two literals, if it were false on the majority word, each literal would be false in at least two input words; by pigeonhole some one input word would make both false (or the sole literal false), contradictory. This covers negated literals because majority commutes with bit complement.

A useful stronger cylinder property follows: a partial assignment of literals to distinct variables is consistent with D iff every one and every pair of its prescribed values is an actual admitted projection. Necessity is clear. For sufficiency use induction on the number of prescribed variables. Counts 0,1,2 follow from satisfiability and the projections. For a larger partial assignment, inductively extend three subsets obtained by omitting three distinct prescribed variables, one omission per subset. At every required coordinate, at least two of the three witnesses agree on its prescribed bit. Their componentwise majority is a full satisfying extension. This is a self-contained proof; it does not merely use the total-assignment pair-hull property where missing variables would be unpinned.

In particular, compatible literal sets can be tested pairwise against the actual acquired menus. Ordinary 2SAT remains an alternative feasibility test.

## 3. Exact force-footprint union and stable surviving pair menus

For each actual representative literal ℓ=(v,b), let R_ℓ be the set of variables fixed by adding this single pin, with their unique forced values also recorded. Every literal is feasible since representative bits are free. Its own variable belongs to R_ℓ. For any other variable u, its forced value or nonforced status is read directly from the actual pair menu on u,v with v=b. Thus all force footprints are mechanically acquired using the already computed exact menus.

Let L be an actual consistent set of pinned literals, and denote by F(L) the set of variables fixed in the conditional domain D_L={x∈D: x satisfies all pins in L}. All single-pin consequences hold under L, with no contradictory values because L is consistent. Conversely if a variable u is not fixed by ANY single pin in L, both possible u values are compatible with every pin separately and admitted globally (all original representative bits are free). Pins in L are mutually compatible by assumption. Therefore each of L∪{u=0} and L∪{u=1} is a consistent partial assignment by Section 2. Thus u remains free in D_L. This proves the EXACT identity, including forced values,

    F(L) = union_{ℓ∈L} R_ℓ.

There is no missing higher-order propagation: 2CNF pairwise compatibility is essential to this statement.

**Pair-menu stability.** For any two distinct variables u,v which are still free under L, their actual joint menu in D_L equals their original joint menu in D. The inclusion from conditional to original is obvious. For any originally admitted pair (a,b) on (u,v), choose an original satisfying word x^0 realizing it. Since u is free under L, choose x^1 satisfying all pins and u=a. Since v is free, choose x^2 satisfying all pins and v=b. In their majority, every pin has two agreeing witnesses x^1,x^2; u=a has x^0,x^1, and v=b has x^0,x^2. The majority is an actual satisfying extension of all pins and the pair by Section 2. Thus the pair remains admitted, proving equality.

In particular no new signed aliases occur among the surviving free representatives: a pair formerly of size3 or4 remains exactly that menu. Newly fixed bits are substituted as constants, and all genuine pair restrictions among surviving free bits are unchanged. No approximation to the conditional domain is involved.

The surviving aggregate pair cross coefficients are also exactly unchanged. Substituting fixed bits into a unary/pair objective turns interactions incident to fixed variables into unary/constants; the aggregate table between two still-free variables is untouched. Since there are no new aliases, there is no new cross-coefficient aggregation between distinct surviving classes.

Combining these facts with the earlier exact gauge criterion gives a precise identity:

    conditional correction gauge graph = G[V\F(L)]

with the SAME edge labels. In other words actual logical conditioning only deletes its forced vertices from the acquired graph. It cannot create a new frustrated edge, new pair-menu sign, or new alias/cross-coefficient cancellation among remaining distinct free variables. This identity is for hard coordinate pins, not arbitrary additional constraints or higher-arity hard formulas.

## 4. Logical frustration modulators and independent components

A consistent literal pin set L is a logical gauge modulator exactly when its conditional domain is gauge-submodular. By Section 3 and the balance criterion this is equivalent to

    union_{ℓ∈L} R_ℓ meets every frustrated cycle of G.

Thus the required pattern is a compatible family of literal force footprints hitting the actual negative-cycle family. Directly deleting a set of variables that balances G is a sufficient strong coordinate backdoor: pin all those variables to either consistent values, so they are forced and perhaps many others as well. But direct vertex deletion can grossly overestimate the needed number of actual pins because a single literal may force many different cycle vertices.

A **weak** logical modulator is one consistent collection of literals with this property. A **strong** coordinate modulator is a set of variables S whose every *feasible* complete assignment of bits yields the property (infeasible assignments need no nonempty conditional domain). A weak modulator may only cover some target words; a strong one covers all possible hard-feasible words by enumerating its feasible assignments. This distinction matters for objective optimization, not just hard satisfiability.

A simple measured packing lower bound: take any collection of p frustrated cycles (vertex-disjoint is a particularly informative choice). For each literal let ρ_ℓ be the number in this collection whose vertices meet R_ℓ. Any compatible modulator covers them all, and so

    sum_{chosen ℓ} ρ_ℓ ≥ p.

Hence if ρ_max=max_ℓ ρ_ℓ, at least ceil(p/ρ_max) literal pins are necessary (when an uncovered cycle has no hit at all there is no such modulator, though self-pins normally ensure individual hits). The weighted version replaces p and ρ by summed nonnegative cycle weights. This is a valid lower bound even when footprints overlap, because double-counting only weakens the inequality. It is not a claim of a universally small cover.

There is also an exact objective/domain factorization at the connected components of the acquired G. Any pair of representatives from distinct graph components has full hard menu (otherwise it had a hard sign edge). By the exact pair-cylinder description, the hard domain is the product of the within-component feasible domains. Moreover such a pair has Δ=0, otherwise it had a full-menu objective sign edge; its aggregate pair table is modular on the full cube and can be split into unary terms and a constant. Thus the entire correction objective is a sum of independent component objectives. Every single-literal force footprint stays in its own graph component, since forcing another free bit would require a missing pair pattern, hence a hard sign edge between them. This permits correction optimizations separately per component, even if their total logical modulator number is large. It is the actual acquired graph that factorizes; no independence is inferred just from absence of a syntactic clause.

## 5. Target-complete conditional branching on one frustrated cycle

We give a direct exact search for the best objective word among those that admit a small logical modulator consistent with that word. Fix a budget k. At a search branch keep a consistent pin set L, its force closure F(L), and the residual graph from Section 3.

* If the graph is balanced, apply the exact gauge transformation and mincut on this conditional domain. Return its exact local optimum with actual word.
* If unbalanced and at budget k, stop this branch without claiming global optimization. It has no further allowed pin in this restricted search.
* Otherwise find one witnessed frustrated cycle C in the residual graph by parity traversal. Enumerate all currently free literals ℓ whose original footprint R_ℓ meets C; pin ℓ, and use the exact closure union to recurse. Check hard consistency with pair menus or 2SAT. A literal of a still-free variable is already individually compatible with the current pins, but explicit checking is safe. Every branch deletes at least one vertex of this residual cycle via its actual footprint.

The search covers all target words with a compatible modulator of size ≤k. Proof: suppose x is such a target and L* is a modulator of ≤k literals all true in x. Follow a branch whose pins are true in x and selected from L*. If balanced, its exact conditional optimum is at most the target objective. Otherwise the current residual negative cycle C must be hit by the force closure of L*: F(L*) meets C. Since C avoids F(L), there is a remaining literal ℓ∈L* whose footprint R_ℓ meets C. This literal is currently free; if it were already forced by L, then every single-pin consequence of ℓ would also be forced by L, so R_ℓ⊂F(L), contradiction. It is therefore among enumerated candidates and consistent with the target. Select that branch. After at most |L*| such steps balance is reached. This argument uses actual stable residual cycles and force union, not a speculative choice of a favorable variable value.

Every returned balanced branch uses ≤k consistent pins and hence its own optimum is a word admitting such a modulator. Conversely by the preceding proof its output is at least as good as each target of the restricted kind in some branch. Consequently the minimum over all returned branches is exactly the optimum over:

    {hard-feasible words admitting a consistent logical modulator of size at most k}.

If this set is empty the search finds no balanced branch. This is not hard infeasibility of the original correction instance, and is not a global optimum certificate absent the stated coverage. If at least one actual global optimum has a modulator of size ≤k, the restricted optimum is global. A strong coordinate modulator of this size is one target-independent sufficient condition, because every hard-feasible word then has a covering pin assignment. The search does not need the hidden target or the modulator supplied in advance; its conditional completeness follows exactly as above.

Write

    μ(C) = #{currently free literals ℓ : R_ℓ meets the chosen residual cycle C}.

With a verified or measured upper bound μ on this quantity at every visited branching node, runtime is poly(input size)·μ^{O(k)}; depth≤k and ordinary exact mincut is used at terminals. A predeclared cap μ can be checked mechanically; if exceeded, that branch is UNKNOWN and no unqualified restricted-optimality claim is made unless it is otherwise covered by valid bounds. Without such a cap μ≤2n, giving n^{O(k)} restricted exact search, polynomial for fixed k and quasipolynomial for k=O(log input size). This is not an FPT-in-k assertion. A sufficient candidate bound is max chosen cycle length times the maximum actual inverse-footprint incidence h_v=#{literals ℓ:v∈R_ℓ}, because union cardinality is at most sum of these incidences on a cycle. No generic small h_v or short frustrated cycle is asserted.

By Section 4, one can run this independently on each connected acquired parity component, using local budgets k_C and local candidate caps μ_C. Then runtime is the sum of component search times and outputs glue exactly, provided each local optimum is covered by its local budget. Thus a bound on local modulator complexity can be useful even when total modulator count is large. The explicit connected obstruction below prevents confusing this with a universal small-component statement.

## 6. Strict actual connected examples

All examples are derived from actual original separable convex signed-pair integer-knot objectives and hard signed pair bounds in the earlier half-integral proximity model. Thus the Boolean corrections are genuine, not only abstract arbitrary soft-clause graphs.

### 6.1. No generic small logical modulator, even connected

For m≥1 let there be m disjoint triples of bits (a_i,b_i,c_i), original hard ranges 0≤each coordinate≤1 and no hard interactions. Use the actual convex objective

    sum_i (|a_i+b_i−1|+|b_i+c_i−1|+|c_i+a_i−1|)
       + sum_{i=1}^{m−1} |a_i−a_{i+1}|.

The real optimum 0 is attained uniquely at every triangle's all-half point (its three equations force it); bridge terms vanish there. All objective knots are integer in their signed-pair forms, every integer word is a nearest rounding, and the hard domain is the full cube. No aliases or forced coordinates. Each triangle gives three full-menu edges with Δ=+2 and sign label1; each bridge gives a full-menu edge with Δ=−2 and sign label0. The parity graph is connected, with m disjoint frustrated triangles linked by a bridge chain.

On the hard full cube, any single pin fixes only its own variable. Every logical modulator must therefore pin at least one vertex of each triangle, so size≥m=N/3. Conversely pin one vertex per triangle; the residual parity graph is a forest (bridges between original triangle blocks cannot create new cycles), hence balanced for every pin assignment. Thus both minimum weak and minimum strong pin counts equal m. There is no generic small logical modulator even when the original convex cost terms are extremely simple and the parity graph is connected.

A further rank scope observation: the parity label vector induces one linear functional on the cycle space over GF2, so as a map into GF2 its rank is 1 for EVERY unbalanced graph, including this family. Such a raw sign-syndrome rank cannot bound the modulator count or optimize it, despite m vertex-disjoint frustrated cycles. The full cycle packing/actual force-incidence structure matters.

### 6.2. Strict advantage over direct signed vertex deletion: one strong logical switch

Use the same m triples and an extra actual public coordinate p. Hard ranges are 0≤all coordinates≤1, with additional hard signed-pair bounds

    p ≤ a_i,    p+b_i ≥ 1,    i=1,...,m.

Use only the triangle objective

    F = sum_i (|a_i+b_i−1|+|b_i+c_i−1|+|c_i+a_i−1|).

It is convex separable on original signed pair forms with integer knot 1. Its real optimum is 0: every triangle must be all-half, then the two hard bounds force p≤1/2 and p≥1/2. Thus the full unique real optimum is all-half with p=1/2. Nearest rounding ranges over all original Boolean feasible words, exactly the hard 2CNF implications p→a_i and ¬p→b_i. Every variable is free and no distinct variables are signed aliases (each joint pair has at least three admitted states).

Actual hard menus include a_i,b_j missing 00 for all i,j: if a_i=0 then p=0 and every b_j=1; conversely the other three patterns are attainable by choosing p suitably and other coordinates free within hard bounds. The pairs p,a_i miss 10, and p,b_i miss 00; these are genuine hard sign edges. All pairs a_i,c_i and b_i,c_i have full menus and each has a positive objective cross coefficient +2. Thus on {a_i,b_i,c_i}, the hard missing-00 edge a_i—b_i demands opposite gauges, and both full soft edges demand opposite gauges. Every actual triangle is a frustrated cycle, and the m cycles are vertex-disjoint. In particular any direct signed vertex-deletion modulator (ignoring logical forcing) must delete at least m actual vertices. This lower bound remains true despite other hard parity edges in the full acquired graph.

Now pin p. If p=1, all a_i become forced 1, while every b_i,c_i remains free. If p=0, all b_i become forced 1, while every a_i,c_i remains free. In both cases there are no further hard relations between surviving variables. By the exact menu stability theorem, the residual parity graph is precisely m disjoint anti-edges b_i—c_i or a_i—c_i, respectively; directly, each such pair is full with positive cross coefficient, and other surviving pairs have no hard or nonzero soft cross interaction. This graph is balanced. Thus the ONE actual coordinate {p} is a strong logical gauge modulator. The exact original integer correction is optimized by two mincut branches p=0,1, despite the ≥m direct deletion requirement.

Indeed every integer triangle has cost at least1 (an odd triangle cannot make all three binary sums equal1), and when one of a_i or b_i is forced1 we can attain triangle cost1 by setting its other two vertices to0. Hence both switch branches attain global integer optimum m. No hidden optimum or special sign assumption is needed. The raw graph was unbalanced, so the minimum strong/weak logical modulator size is exactly1. This family proves a strict, arbitrarily large separation between direct signed vertex deletion and actual hard-logic forcing modulators.

## 7. Exact finite verification

A predeclared finite replay checks the stable-menu and force-union statements exhaustively for n≤3: enumerate every nonempty Boolean domain whose actual unary/pair-cylinder hull equals itself (exact hard 2CNF domains), quotient forced/equal/anti bits, and try every ternary (unassigned/0/1) partial pin pattern on the representatives. Compare pairwise pin compatibility to actual extension. For consistent pins compute every actual fixed value and compare with the union of individual single-pin closures, then compare all surviving pair menus against their original values. These are direct exhaustive Boolean checks, not using the claimed majority proof as an oracle.

Results:
* n=1: 3 domains, 5 partial patterns, 5 consistent; 3 force-value tests, 0 pair-menu tests.
* n=2: 15 domains, 67 partial patterns, 63 consistent; 100 force-value tests, 5 pair-menu tests.
* n=3: 165 domains, 2495 partial patterns, 2067 consistent; 5517 force-value tests, 465 pair-menu tests.

Total 2567 partial pin patterns, 2135 consistent, 5620 force-value checks, 470 surviving pair-menu checks; no discrepancies. Pair compatibility checks also all agree.

For the actual switch example above, m=1,2,3,4 were fixed and all 2^(1+3m) integer words enumerated. The exact feasible counts are 8,32,128,512 and optimum m respectively. Actual original parity graphs are unbalanced, contain m disjoint frustrated triangles, and have 5,12,21,32 edges respectively. Each switch pin fixes exactly m+1 coordinates (the switch and its forced triangle vertex per triple), halves the feasible count, leaves exactly the m disjoint anti-edges, and attains optimum m. All finite checks pass without retuning.

Frozen exact replay/result:
`b4-correction-logical-modulator-menu-stability-control-20261227-replay.js`
`b4-correction-logical-modulator-menu-stability-control-20261227-result.json`

## 8. Scope

The menu stability and force-union facts rely critically on hard 2CNF and coordinate-literal pins; arbitrary affine or higher-arity hard restrictions need not preserve these properties. Parity graph deletion identity also uses exact objective aggregation and the original signed alias quotient. The branching theorem optimizes exactly its covered target class, not necessarily the unrestricted global optimum without the stated backdoor condition. The measured candidate cap can be unfavorable, and a minimum logical modulator need not be small, even in a connected simple actual convex correction graph (Section 6.1). The strict switch family shows why direct deletion can still miss strong logical structure (Section 6.2). No generic complexity inclusion or general small-rank assumption is asserted.
