# Exact chain-order acquisition with hard holes on ternary response domains

Abstract finite valued-CSP theorem, B4, 2026-12-28.

## 1. Scope and classical context

Consider an explicitly supplied finite pairwise valued response problem. Each region/variable i has a finite domain D_i of size at most three, whose elements are genuine local states (with actual backfills if used as a response chart). Unary costs take arbitrary rational values or +infinity. Each pair factor has a table C_ij on D_i×D_j with rational or +infinity entries. Minimize the sum of all costs over actual assignments having finite cost. A missing entry (+infinity) is an actual hard incompatibility. Combine factors on the same pair by their exact sum (a missing entry remains missing); combine unary costs. No high-arity factor, hidden menu choice, or unverified projected state is assumed.

A family of total orders, one independently chosen on each domain, is a chain-order gauge if each combined pair table is submodular in its two chosen chains, with extended-value semantics: for any two finite entries at incomparable tuples their meet and join must both be finite, and the sum of those meet/join costs is no greater than the sum of the original costs. Equivalently every 2×2 rectangle in the chosen orders obeys the Monge inequality with +infinity. Unary costs are automatically submodular on a chain.

We prove a deterministic polynomial recognition on the actual reduced domains of size at most three after safe arc-consistency and permutation-factor contraction. If such a gauge is found, there is an exact finite directed-cut representation of the original optimum and an actual optimal state backfill. If recognition fails, that is failure of this method, not a general infeasibility or lower bound. The recognized class can have arbitrary interaction graph width.

Prior art must be credited carefully. Dmitrij Schlesinger, *Exact Solution of Permuted Submodular MinSum Problems*, EMMCVPR 2007, LNCS 4679, pp.28–38, author-hosted full text
https://wwwpub.zih.tu-dresden.de/~ds24/publications/fulltext_persub.pdf
proves polynomial comparison-bit recognition for general **finite-valued** pair tables, using cross-difference cancellation on a directed state-order triangle. Its final page explicitly separates the case of infinite costs, where that argument does not work. Thus the finite-only comparison signs and mincut principle are known, not a novelty here. Green and Cohen, *Domain permutation reduction for constraint satisfaction problems*, Artificial Intelligence 172 (2008), DOI 10.1016/j.artint.2007.12.001,
https://www.sciencedirect.com/science/article/pii/S0004370207002093
study domain-permutation recognition more generally, including different max-closed and connected-row-convex classes. Their recognition difficulty results for those classes do not describe the simultaneous min/max sublattice class treated here. The existence of a finite extension of a submodular function on a sublattice is also classical (Schrijver 2003 Theorem 49.2; see Živný's DPhil thesis, *The Complexity and Expressive Power of Valued Constraints*, Section 5.3,
https://www.cs.ox.ac.uk/standa.zivny/publications/SZivny09DPhil.pdf).
Threshold Booleanization and quadratic submodular mincut are standard. Cooper et al., *Soft arc consistency revisited*,
https://miat.inrae.fr/degivry/Cooper10a.pdf,
Section 10, also treat permuted submodular VCSP via soft consistency.

The contribution established here is the following explicit scoped extension for hard/infinite entries with domains≤3: an elementary ternary relation-pattern lemma, exact safe permutation quotient, reduction of all residual order-transitivity conditions to 2SAT, and a direct finite local completion suited to the actual response chart. We do not claim literature priority or a new general theorem about finite-valued permuted submodularity or lattice extensions. The companion actual cubic carrier supplies a strict nonlinear-factor vs explicit cut-profile method comparison.

## 2. Safe state reductions and actual permutation quotient

Delete every state of infinite unary cost. Repeatedly delete a state lacking a finite partner in any neighboring pair table (ordinary arc consistency). Any deleted state is impossible in every globally feasible actual word under the current constraints; inductively this is safe for feasibility and for exact optimum. If a domain empties, report true infeasibility. At stability each remaining binary factor support R_ij has full projections onto its actual two current domains (every row and column has at least one finite entry). Domains may now have size one or two as well as three. All finite costs on surviving states retain their actual values.

Suppose the finite support of a pair factor is a permutation/bijection relation between its two (equal-size) current domains. In every actual feasible assignment the state of one variable uniquely determines the other's by this actual bijection. Substitute the mapped state everywhere in the other's unary cost and incident pair factors, adding the cost of the contracted permutation edge to the retained unary cost. Combine coincident resulting factors by exact sum. A factor now involving the same retained variable twice becomes its actual unary evaluation. Preserve the backfill to original states. This is exact, with no independent choices lost. If there is a cycle of permutation constraints, substitution forces the corresponding actual transport consistency at the retained variable and excludes states violating it; no assumption of trivial permutation holonomy. Re-run unary and arc consistency and continue contracting newly formed permutation edges. Each nontrivial contraction reduces the variable count; each domain deletion reduces the number of available states. The entire preprocessing is polynomial for explicit constant-size tables. Remaining singleton variables and edges with singleton endpoints may equivalently be substituted or retained with no comparison variables.

For the **order-recognition** question on surviving domains this quotient is also natural: if a permutation relation is a sublattice under two chosen chain orders, its bijection must be order-preserving. Otherwise two allowed distinct tuples are incomparable and their meet/join would be missing because the partner is unique. Conversely an order-preserving bijection passes the sublattice and extended-cost test (there are no incomparable finite tuples). Transport the retained chain order back to the surviving partner. Costs on this constraint become unary. If an original instance had a chain gauge on its full domains, restricting to safe surviving states and then transporting/combining factors preserves a chain gauge. Our positive recognition may nevertheless apply to a reduced instance whose eliminated impossible states made a gauge on the original full domains fail. The optimization result is still exact on the original feasible states because all reductions are safe. The exact recognition claim is for the combined reduced instance. Gauge failure after this preprocessing must not be declared infeasibility.

Every remaining relation is arc-consistent on its actual current domains and no pair support is a permutation relation. Keep a complete actual substitution chain. There is no hidden row or state label supplied to subsequent order tests.

Full-support finite additive pair tables need no order constraints: an actual table C is additive iff one can write C(a,b)=p(a)+q(b), equivalently every 2×2 cross difference is zero (test with a fixed row and column). Such a factor can be redistributed into unaries exactly. In particular a pair with a one-element domain is just unary on the other if arc-consistent. Drop these factors from the order graph. Isolated variables with only unaries can use any total order. All other retained edges are called nontrivial.

## 3. Pair comparisons and exact XOR constraints for hard holes and finite differences

At each domain give every unordered pair of distinct states a comparison bit. Choose a reference orientation (a,b); use bit 0 for a before b and bit 1 for b before a. For a three-state domain use the cyclic reference pairs (0,1),(1,2),(2,0) in any fixed initial naming of its states. A three-comparison assignment describes a total order exactly when these three bits are **not all equal**: the two all-equal choices are precisely the two oriented triangles. Two-state domains have no transitivity constraint beyond their single orientation bit. One-state domains have none.

Consider an actual pair rectangle with reference row pair (a,b) and reference column pair (c,d). Let D mean both reference diagonal entries C(a,c),C(b,d) are finite, and O mean both off-diagonal entries C(a,d),C(b,c) are finite. Let p,q be the comparison bits of its two reference pairs.

If p xor q=0, then the aligned reference diagonal is the meet/join pair and the other diagonal is the incomparable pair. Therefore:
* D true, O false: necessarily p xor q=0. Otherwise the two finite D tuples are incomparable with a missing meet or join.
* O true, D false: necessarily p xor q=1.
* Neither complete diagonal finite: neither orientation is restricted by this rectangle.
* Both complete diagonals finite: let

      Δ = C(a,c)+C(b,d)−C(a,d)−C(b,c).

  If Δ<0 require p xor q=0; if Δ>0 require p xor q=1; if Δ=0 no restriction.

These rules are both necessary and sufficient for the extended Monge condition on this rectangle. In the finite case they are the usual pair comparison cross-difference signs; the hard-hole rules avoid undefined differences of infinite values. Considering every unordered row pair and column pair checks all incomparable pairs with two distinct coordinates. If two tuples agree on a coordinate they are comparable and impose no extra condition. Hence for genuine total orders, all pair tables are extended-chain-submodular exactly when every resulting XOR equation holds.

Collect all comparison bits and XOR equations in a signed parity graph. Solve consistency and express each bit as the root bit of its connected component xor a fixed offset, by graph propagation or parity union-find. A signed-cycle contradiction means no such order gauge on the reduced instance. The remaining issue is to enforce transitivity on three-state domains. A priori those NAE constraints on comparison roots can involve three unrelated root bits; the next relation-pattern lemma is the decisive small-domain property.

## 4. Structural ternary pattern lemma and exact polynomial transitivity

### 4.1. Arc-consistent hard pattern lemma

Let R⊆A×B have full row and column projections, |A|=3, |B|=2 or 3. If R is neither full nor (when both domains have size three) a permutation relation, then some unordered pair of B columns imposes, by the hard-hole rules in Section 3, parity equations incident to at least two **distinct A comparison bits**.

Proof. For a fixed pair of columns c,d, each A row has a two-bit allowed pattern from {00,10,01,11}. If two rows have distinct nonzero patterns, their reference rectangle has exactly one complete finite diagonal (the possibilities are 10/01,10/11,01/11); thus it imposes an XOR equation between that A comparison and the fixed B comparison. Suppose for contradiction that no choice of column pair links two distinct A comparisons.

If some column pair covers all three A rows (no 00 row in this projection), then the three nonzero row patterns must all be identical. Indeed any nonconstant list of three objects contains at least two unordered comparisons of unequal objects, which would link two distinct A comparison bits to the same B comparison. Both chosen columns appear in R by full projections, so their common pattern is necessarily 11 and both columns are full. If any other column is nonfull, pair it with a full column; all rows are covered but the nonzero patterns differ (again impossible). Thus R is full.

The remaining case is that every column pair misses at least one A row. If |B|=2 this contradicts full row projections immediately. If |B|=3, for each omitted column d the union of the other two misses some row. That row must appear in d, by full row projection, and in no other column. The three columns therefore have three distinct private rows; since exactly three rows exist, each appears only in its own column. This is a permutation relation, contrary to the assumption. This proves the lemma without assuming beforehand that any chain gauge exists.

The same holds with the two sides exchanged if the other domain also has size three. This is the structural restriction that fails to follow from a general arbitrary-NAE argument: the ternary comparison signs come from actual rectangles of a fully supported relation, not an arbitrary supplied comparison-CSP. The exhaustive finite controls below check the lemma for all arc-consistent 3×3 supports, including those with no possible gauge.

### 4.2. Full finite nonadditive tables

For completeness suppose a pair table has full finite support but is not additive. Then there is a column pair c,d whose row differences C(a,c)−C(a,d) are not all equal. On a three-state row domain, at least two unordered row comparisons have unequal differences. Their nonzero cross differences both impose parity equations to the same column-comparison bit. Similarly for a three-state column endpoint. This finite-valued observation is consistent with the known general finite-only permutation-recognition argument; here it is used to complete the hard-hole small-domain reduction.

### 4.3. Exact 2SAT completion of the parity system

After Section 2, every nontrivial factor is either a nonfull support that is not a permutation, or a full-support nonadditive finite table. Therefore each nonisolated three-state domain's incident nontrivial factor supplies at least two of its three comparison bits in the same parity connected component (they are linked through a single neighbor comparison bit by the preceding lemmas). Additional factors may link all three or introduce sign contradictions, but cannot destroy this linkage. If a three-state domain is isolated in the nontrivial graph it has no comparison constraints, and an arbitrary true total order is safe.

Every remaining three-state transitivity NAE condition now involves at most **two distinct parity root bits**, each occurrence possibly negated by its fixed parity offset. A Boolean predicate on one or two bits has an exact 2CNF representation: exclude each failing bit pattern by the corresponding unit or binary clause (an impossible zero-variable condition gives contradiction). Build precisely these exclusions for the NAE condition after parity substitution. Solve the resulting ordinary global 2SAT system on root bits. This simultaneously resolves all order transitivity constraints, not independent local order guesses.

If the parity system and 2SAT are consistent, recover every comparison assignment, then its total order (three-state NAE or two-state trivial). Verify actual complete orders and every actual extended Monge rectangle; the construction ensures they hold. If inconsistent, the reduced model has no family of total chain orders making all combined pair tables submodular: any such family would satisfy exactly the same XORs and transitivity conditions, contradiction. This establishes exact polynomial recognition on reduced domain sizes≤3 with rational or hard-infinite pair entries. The parity graph has at most three comparison nodes per original remaining variable, and constant many constraints per actual pair factor; all exact rational comparison arithmetic is polynomial-bit. There is no arbitrary exponential ordering enumeration.

The argument is not a claim that every three-state valued instance is chain-gaugeable. A single proper three-state disequality hard factor, for example, has no gauge (the finite control checks all 36 order pairs). A feasible model can therefore remain outside this recognized class. The theorem does not assert a method for all larger domains: their transitivity constraints can involve more parity components and the simple three-row relation-pattern lemma no longer suffices. Known finite-only general recognition has a different proof, credited in Section 1.

## 5. Exact cut compilation for acquired chains with hard holes

This section holds for any verified total chain orders of finite domains (not only size three). It gives an explicit local finite Monge completion and hard implication representation. We keep rational unary and pair cost arithmetic exact.

### 5.1. The finite support is a staircase sublattice

Put the two domains in the acquired increasing chain orders, indexing rows 0,...,d−1 and columns 0,...,e−1. The finite support R of an extended-submodular table is closed under coordinatewise min and max, since any two finite tuples have finite meet/join. It has full projections after preprocessing.

Each row's finite column set is an interval. If a row i contains allowed columns c<d and omits an intermediate column j, full column projection gives some row k with (k,j) allowed. If k<i, the incomparable (k,j),(i,c) have join (i,j) and force this missing entry. If k>i, the incomparable (i,d),(k,j) have meet (i,j). If k=i it is already allowed. Contradiction. Thus each row has an interval [l_i,h_i]. The lower endpoints l_i and upper endpoints h_i are nondecreasing in i: otherwise use the incomparable pair of row minima (or maxima) to force a still lower (or higher) allowed value in the wrong row. This is the actual finite staircase support. It is not inferred merely from interval projections without the sublattice test.

### 5.2. Explicit complete finite Monge extension

For every consecutive column gap j→j+1, and each row i containing both columns, its adjacent difference

    δ_i(j)=C(i,j+1)−C(i,j)

is known. On any two such rows i<k, the finite rectangle is present; submodularity gives δ_i(j)≥δ_k(j). Thus the known values for this gap form a nonincreasing sequence in row order. Fill the unknown δ_i(j) by any nonincreasing interpolation, for instance constant extension to each tail and the last previously known value between consecutive known entries (if no row has both columns, choose all zeros). Do this independently for every column gap.

Now define a full finite row by integrating its filled differences, and choose its additive row constant so that its value at the actual finite column l_i equals C(i,l_i). Because the original finite entries in that row are a contiguous interval, and all its within-interval differences were kept unchanged, the completed row agrees with **every original finite entry**. The filled differences are nonincreasing down the rows for every column gap, so all adjacent column-gap rectangles satisfy the Monge inequalities. Summing the adjacent differences over any pair of columns (and comparing any two rows) proves the full completed table is Monge. This is an explicit rational finite completion with polynomial bit lengths: differences and row anchors involve only additions/subtractions over the finite table.

The completed values on originally forbidden entries need not be large nor positive; we never treat a forbidden entry as allowed. Hard constraints are represented separately in the next section. In particular it would be incorrect simply to replace all infinities by the same large constant and assume Monge. The general existence of finite submodular extension is known (Section 1); the construction here is an elementary explicit staircase case suitable for the actual pair menu.

### 5.3. Exact hard threshold implications

Encode row label a by d−1 flags p_t=1[a≥t], 1≤t≤d−1, and column label b similarly by q_u, 1≤u≤e−1. Include the usual nesting implications p_{t+1}⇒p_t and q_{u+1}⇒q_u; their valid bit patterns are exactly the chain labels. The min/max of labels is encoded by coordinatewise AND/OR.

Take the actual list of feasible label pairs of any hard support R and their threshold bit patterns on these flags. They form a nonempty family F of Boolean supports closed under intersection and union, by the proved sublattice property. Here is a direct exact implication representation of any such finite family. Include every forced-one and forced-zero flag. For each flag x that is 1 in some support, form C_x as the intersection of all supports containing x; include x⇒y for every y∈C_x. Any support in F obeys these implications. Conversely, if a candidate support S obeys them and the forced flags, every selected x has C_x⊆S. The union of all these C_x, together with the intersection of all F (the forced-one support), lies in F by closure; it equals S because each selected x belongs to its C_x, while no element outside S is introduced. The empty-selected case is covered by the forced flags and intersection. Thus the hard relation is represented exactly by these implications, with no missing tuple silently accepted. All clauses can be acquired simply from the actual finite allowed menu.

### 5.4. Finite Monge cost terms and directed mincut

For a full finite table ̃C from Section 5.2, use the threshold flags. Discrete telescoping gives exactly

    ̃C(a,b) = ̃C(0,0)
       + sum_t [̃C(t,0)−̃C(t−1,0)] p_t
       + sum_u [̃C(0,u)−̃C(0,u−1)] q_u
       + sum_{t,u} γ_{tu} p_t q_u,

where γ_{tu}=̃C(t,u)−̃C(t−1,u)−̃C(t,u−1)+̃C(t−1,u−1)≤0 by Monge. Arbitrary unary label costs also telescope into a constant plus arbitrary signed threshold-flag unary coefficients. Combine all these actual terms on the shared flags. For γ=−w≤0 write −w p q = w p(1−q)−w p. With source-side cut bit 1, the first term is the penalty of a directed arc p→q of capacity w; the remaining term is unary. Signed unary coefficients are source/sink arcs after adding a known constant. An implication x⇒y is a forbidden cut direction x=1,y=0, represented by a sufficiently large capacity arc x→y. Forced flags are similar hard source/sink arcs.

Test the hard implication constraints for feasibility independently (ordinary 2SAT, or reachability with forced flags). If feasible, choose the hard capacity strictly greater than the sum of all finite arc capacities after unary shifts; some hard-feasible cut then has cost at most that sum. An optimum cut cannot pay even one hard arc. Consequently the minimum directed cut is exactly the original finite pairwise optimum up to the known constant. All capacities can be exact rational numbers with polynomial bit complexity. Standard exact mincut yields the actual flag assignment, hence genuine state labels in the acquired orders; original hard holes are verified by the hard implications. Undo permutation contractions and state substitutions to obtain an exact original response choice with actual backfills as defined in the problem. This is a concrete graph-cut backend (classical once the chain gauge is known), not an assertion that every response table is graph-representable without an acquired compatible order.

## 6. Finite controls and strict recognition boundary

A single proper three-state disequality relation has six feasible pairs and no independent chain gauge: exhaustive evaluation over all 6×6 order pairs gives zero compatible orders. Thus even an arc-consistent satisfiable two-variable response model can fail the recognized class. Safe reduction does not declare this infeasible (no permutation edge, no unsupported states). More generally the fixed tests below include many globally feasible yet unchainable networks. There is no general solver lower from this failure.

The frozen dependency-free finite replay:
- b4-ternary-hard-monge-gauge-control-20261228-replay.js
- b4-ternary-hard-monge-gauge-control-20261228-result.json

It enumerates all 512 three-by-three hard masks, keeping the 265 arc-consistent supports. Among nonfull nonpermutation supports it verifies both endpoint versions of the actual hard pattern lemma (516 checks); exactly six hard masks are permutation exceptions, in addition to the full support. It then exhaustively tests **every** three-by-three table over the alphabet {+infinity,−1,0,1}: 262144 tables, 240003 arc-consistent. For all 36 actual order pairs of each surviving table, it directly checks extended submodularity and compares this to the XOR conditions of Section 3. This gives 8640108 exact order tests. There are 426924 compatible table/order pairs; on every one it verifies actual staircase intervals, constructs the finite gap-monotone table completion, checks exact equality at all original finite entries and all complete Monge rectangles, and verifies the threshold implication hull by direct exhaustive threshold-bit assignments. All 426924 completions and implication hull checks passed. 80454 arc-consistent tables have no chain order. Finite signed costs and hard holes are both present; no adaptive choice of test alphabet/order.

A separate fixed seed 0x5e7c19d3 suite of 400 small multi-factor valued networks (3–5 variables of size 2/3; fixed mixture of randomly permuted supported Monge tables, arbitrary hard/finite tables, and permutation edges) verifies preprocessing and complete global order acquisition. It first independently enumerates every original state word and optimum, then contracts actual permutation factors by explicit state maps and recomputed costs, removes only unsupported states, and compares actual feasible word count and global optimum after reduction. For nonempty reduced instances it independently enumerates all actual domain total orders and compares recognition to the XOR parity components and actual 2SAT transitivity clauses. On success it constructs the hard-threshold and completed cost network and runs an exact integral-capacity maxflow/mincut implementation (these finite test costs are integral) with actual original state backfill, comparing to independent original optimum. Results: 32 truly infeasible after safe reductions,280 actual permutation contractions,796 state deletions,368 brute-order recognition comparisons,260 acquired gauges/260 exact original mincut optima and backfilled witnesses,108 feasible instances without a gauge (recognition failure only). All passed. These are finite verification controls, not a new general success-rate estimate.

A separate companion constructive theorem and replay give an actual simple positive 3-uniform 3-regular exact-one carrier, a blind mechanical cloud/tag parser, the true ternary state response chart, and strict exponential region-cut profile/syndrome representation comparisons with this polynomial chain-order backend. Its short incidence cycles and region-respecting cut scope are explicit. No universal fixed-gap solver or wider complexity inclusion is asserted.
