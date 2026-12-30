# Native primal packing repair: coherent global color swaps and exact legal hole-budget phase rounding

2026-12-27, C4. Direct ordinary native primal, all original rows retained. Different from dual covers or arbitrary chart guesses. Conditional on verified pair-graph structure, with target-free actual orientation/phase acquisition and measured near improvement. No universal bipartiteness or small hole risk. Graph auditor confirmed prior odd-word threshold/active-edge work did not freeze this actual legal packing partner-color and component-phase correction.

## 1. Actual packing, unselected pair graph, coherent partner choice

Let A be a proper cubic N=3m native inventory. Start from a true conflict-free packing x (every actual row has count0 or1); selected old materials R, unselected U. Let D0 be its actual uncovered row count (holes). Then W0=|R|=(N-D0)/3<=m and its legal parity D is exactly D0. If D0=0 done.

For each actual covered row there is one selected owner a in R and two distinct unselected alternatives b,c in U. Construct graph G_U on actual U labels with one edge b-c for each covered row (retain original row IDs, parallel edges allowed). It has maximum degree<=3, since each material has three total actual incidences. Assume G_U is mechanically verified bipartite; choose a fixed sign coloring tau_u=+/-1 on each component, including isolated U vertices. Choose a sign sigma_C per component. Declare u ACTIVE iff sigma_C tau_u=+1, else inactive. Every covered row's two alternatives have opposite tau in the SAME component, hence exactly one active alternative. This is a globally coherent actual row swap configuration: an active unselected material is chosen in EVERY covered row incident to it, never pinned as the excluded third alternative in another. Inactive labels remain zero.

First consider the FULL swap word y: set all old selected labels R to0, all active U to1, inactive0. Every originally covered row remains exactly-one, regardless of orientation signs. Only original hole rows are affected. Let k_r (0..3) be its count of active labels, and K_H=sum over holes k_r. Actual absolute defect F(y)=sum_hole |k_r-1|, and true cubic row identity gives

        3W(y) = N-D0+K_H.

Thus no need to assume allswap is weight-legal; its actual overweight is exactly T=max(0,(K_H-D0)/3), an integer. If T>0 perform the special legal trim: while overweight delete a selected material incident to a current actual overfull row. Each deletion reduces F by1 on that row and raises it by at most1 on each other two physical rows, so net F increase<=1. After exactly T deletions weight m and verified legal parity defect D<=F(y)+T. If already legal D<=F(y). Hence a sharper actual bound for this family of candidates is

        B(sigma)=sum_hole |k_r-1| + max(0,(K_H-D0)/3).

This uses exact overweight, not the more conservative generic 4/3 F. All source/dual considerations irrelevant. No hidden target used.

## 2. Exact target-free random color law and deterministic legal bound minimization

Choose the component signs independently uniformly. Each individual U label has probability 1/2 active; hole correlations are determined by its at most three actual component IDs and their tau signs. For an actual hole, enumerate those independent signs (<=8 states) to compute expected absolute defect exactly:
- three different components: count Bin(3,1/2), E|k-1|=3/4;
- any same-component opposite-tau pair: exactly one active among that pair, third marginal1/2, E=1/2 (no independence of third needed);
- exactly two same-component SAME-tau and third in another component: counts0,1,2,3 each1/4, E=1;
- all three same component same tau: counts0 or3 each1/2, E=3/2.
These exhaust proper distinct material triples. Thus the actual measured hole structure may be favorable or unfavorable; no assumption every hole enjoys the 3/4 bound.

For each G_U component define a_C (#actual hole incidence occurrences at its +tau vertices), b_C likewise -tau; count actual incidences, not just labels (an unselected material may touch several holes). Then a_C+b_C counts its actual hole incidence mass, total sum=3D0. Define s_C=a_C-b_C. The total K_H under signs is the sum of choosing a_C or b_C per component, equivalently

        K_H = (3/2) D0 + (1/2) sum_C s_C sigma_C.

Its exact distribution is computed by integer-sum dynamic programming of independent two-choice contributions (support bounded by 3D0<=3N). Rational probabilities have at most O(N) denominator bits for the fair signs. Thus the expected positive-part overweight term in B is also exactly computable, even with large components or strong correlations. Each partially assigned sign branch has the same simple local hole law and DP for remaining signs. Sequential conditional expectation chooses each sign value with no larger expected B, and outputs a concrete orientation satisfying

        B(actual sigma) <= E_uniform B.

This is deterministic polynomial (recomputing local constant-size tables and histogram DP polynomial per sign); no sampled target or high-rank moment. Verify actual Y words/row counts, trim only if overweight, retain incumbent fallback if not strict improvement. Direct legal defect can be even smaller than this bound.

A useful explicit sufficient strict improvement: since
        E (K_H-D0)_+ <= D0/2 + (1/2) sqrt(sum_C s_C²)
by (a+b)_+<=a+|b| for a>=0 and Cauchy on independent signs, we have
        E B <= sum_hole E|k-1| + D0/6 + sqrt(sum s_C²)/6.
If every hole uses three distinct G_U components, the first sum is 3D0/4. With measured sqrt(sum s_C²)<D0/2 this bound is strictly <D0 (11D0/12 + imbalance/6). More generally compute the exact expectation from the actual DP, not this coarse estimate. None of distinct-component, imbalance, or bipartite assumptions is asserted generic. This is a real global many-bit update, not a small local repair, and can work without any local descent from the packing.

## 3. Exact legal allswap conditioning (when feasible)

One need not trim if there is an orientation whose K_H<=D0. Such an allswap is weight-legal; existence is mechanically equivalent to sum_C min(a_C,b_C)<=D0 since contributions independent. When this holds, the same integer DP counts all orientations satisfying the actual budget K_H<=D0. Consider the fair-product sign law conditioned on this event, a genuine nonempty finite distribution. Compute hole parity defect probabilities under it exactly: enumerate each hole's <=3 component sign values, multiply by the number of completions of the remaining signs with combined K_H within budget (DP excluding those components). Divide by total feasible count. Conditional fixing signs similarly, choose a feasible child with no larger expected actual parity D. This produces a weight-legal word without trim, with D no greater than the measured conditional average. The hole metric can be actual D_even=1[k=0 or2], since all other rows exact. Complexity polynomial with integer counts (at most 2^#components, bit length O(N)). No false independent law after conditioning is used; exact counts re-evaluated.

If sum min>D0, no legal FULL swap orientation; use prior trimmed bound or partial component swaps below. Even when feasible, no universal small conditional expected defect.

## 4. Partial actual swap components and exact physical hole budget

Fix any coherent orientation sigma (acquired as above or by actual trial). Build actual equality graph H on old selected R and active U labels: for every covered row, link its selected owner a to its unique active alternate b. Include isolated active vertices (these have all three incidences in holes). For each connected component C' of H choose one phase bit t_C'. If phase0, keep old selected bits in it and active alternates0; if phase1, set old selected to0 and active alternates1. Inactive U always0. Every covered row connects its two swap endpoints within SAME C', so stays exact for every independent phase choice. No active material is accidentally pinned in another covered row; coherent coloring was essential.

Let h_C' be number of actual hole incidences of active labels in that component. Flipping that one component preserves all covered row counts and increases sum of hole counts by h_C', so cubic incidence counting gives weight change exactly h_C'/3. In particular h_C' is a nonnegative MULTIPLE OF THREE (this follows from actual material degree, not an artificial divisibility assumption). For an arbitrary phase set the legal weight condition is therefore exactly

        sum_{C'} h_C' t_C' <= D0.

This is one genuine separable actual integer hole-budget constraint. Every hole count equals number of its active occurrence labels whose component phase is1; repeated same phase in a hole is counted with its actual multiplicity (up to3). Good rows never fail. Choose any independent rational product law on phase bits giving positive probability to allzero (e.g. fair), condition on the actual budget, and use the same exact DP over sums of h_C' and local hole phase tuples to compute conditional expected parity defect. Sequential conditional expectation over feasible branch children produces a deterministic genuine legal output with no larger measured conditional average. Allzero is incumbent, so compare verified best. This can perform partial huge swaps even when no full allswap is legal. Arbitrarily large H components cause no enumeration because each has one common phase.

If a component has nonempty hole footprint h_C' and touches each such hole at most once, flipping it alone (if h_C'<=D0) yields true strict packing gain: all its covered rows stay exact, its h_C' distinct holes newly covered exactly once, other holes empty. Such components can be mechanically packed in batches with disjoint actual hole footprints; no generic existence. More generally the exact measured partial phase objective can improve legality without requiring conflict-free packing.

An exact terminal: if each hole's active labels depend on at most TWO DISTINCT component phase bits (even when repeated), enumerate its true at-most-four local phase patterns and forbid exactly those with count !=1 by actual unit/binary clauses. A hole with no feasible local tuple immediately rejects this chosen orientation chart. Conjoin all such constraints over phase bits and solve one global 2SAT, no graph-width requirement. If satisfiable all original rows exact and weight m automatically. This is conditional on that actual hole response arity and chosen orientation, not proof that arbitrary orientations work. If a hole has three distinct active phase variables, its exact-one constraint is genuinely ternary and not dropped silently.

## 5. Scope and relation to actual native chart choices

This is a target-independent acquisition of coherent swap directions from a physical packing, distinct from independently selecting one good-row partner using LP masses. Arbitrary native YES need not have a bipartite G_U for a given packing, or yield favorable actual hole/component risks. Highgirth only makes short cycles scarce; it does not imply this pair graph bipartite or small odd-cycle deletion. No universal success or NP containment. All exact outputs and legal near candidates explicitly recompute actual rows; approximate D alone not exact.

This direct primal conditional algorithm does not require a dual cover, which is important given the independently audited highgirth primal YES/dual-gap NO family. Future useful acquisition issue is to extract large bipartite regions or partial coherent partner sets without paying too many actual rows, rather than assume the entire G_U bipartite. No new numerical stock or tuning.
