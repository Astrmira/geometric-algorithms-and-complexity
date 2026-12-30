# Finite symbolic template recourse: simultaneous exact mode extension by 2SAT

C3/NAV, 2026-12-28. Pure combinatorial proof and analytic controls, no instance access. This is an existence-preserving global compression, complementary to the preceding low-active-mass counterexample. It searches for a single finite-state RESPONSE rule from a retained template, rather than requiring all true target vectors to lie in a small affine chart, high weighted additive energy, a narrow factor graph, or a same-coordinate unary improving map. NAV confirms this is distinct from its pointwise unary/global map kernels; the established finite response, gauge, and ordinary 2SAT algorithms are credited. The favorable template and response lists are measured, not asserted universal.

## 1. Verified objective factorization and retained template

Work with a verified actual target-covering independent binary phase chart, possibly after certified existence-preserving recourse. Suppose its active normal span is split as a direct sum of normal subspaces V_i, indexed by a finite block set I. Additional directions outside this active span may be extended arbitrarily after solving. A phase is precisely a choice of independent functionals s_i in D_i=V_i*. Known affine offsets, if any, are included in the functions below; there is no assumption that the original physical materials belong to a single block.

Suppose one has verified the entire objective on this chart as a sum of finitely many nonnegative local tables,

    Q(s) = sum_f F_f(s_{scope(f)}),    F_f >= 0,    |scope(f)| <= 2.

For a full native odd chart Q means the actual number Q_3 of count-three owners. The equation is an identity on the entire measured chart, not merely an agreement on a known optimum. It can be checked by exact rational Fourier expansion of the supplied tables and comparison with the true weighted signed-character expression when the local block ranks are measured small. Direct-sum geometry and the equality of the union span to the full active span are tested by Gaussian elimination. In particular zero Q is equivalent to satisfying *every* local zero relation R_f={tuple:F_f=0}. Purely abstract binary finite-state relations also fit this statement by using costs 0 and 1; they are not implicitly native physical rows.

Choose a retained template B⊂I. Include in the template test all or a selected subset of original local zero relations whose scopes lie entirely in B. Let H be the finite collection of template state tuples satisfying these tests. Enumerating H costs 2^{d_B} times the table checks, where d_B=sum_{i∈B} dim V_i. Every genuine global zero phase restricts to an element of H. Thus H empty proves exact infeasibility of the verified target-covering chart. The converse is NOT generally true. No target-safe contraction follows merely from retaining B.

## 2. A single symbolic selector for every template mode

For each block i outside B, supply a measured list of two maps

    m_i^0, m_i^1 : H -> D_i.

These can be literal tables, affine functions, copies/gauges of template components, or arbitrary efficiently evaluable nonlinear functions. For each block i in B the two maps are identical, namely its own coordinate projection η↦η_i. A block with just one candidate repeats it. Neither candidate map is required to preserve the original state's value, and neither is claimed to include all possible global target values. Their role is to synthesize a safe extension of the retained template, not to enforce necessary unary pins on all targets.

Give each block one Boolean selector t_i. For a unary factor on i, forbid t_i=b if for some η in H the tested output m_i^b(η) fails R_f. For a binary factor on distinct i,j, forbid the pair (t_i,t_j)=(b,c) if for some η in H the pair (m_i^b(η),m_j^c(η)) fails R_f. A factor on just one distinct block is unary. A forbidden selector value is a unit clause; a forbidden selector pair gives

    (t_i != b) OR (t_j != c).

There are at most two tests per unary factor and four per binary factor, each consisting of a finite universal test over H. Hence exact simultaneous map selection is an ordinary 2SAT instance. In particular a clause arising on one mode may interact with clauses arising on completely different modes. The selectors are chosen ONCE, not independently for each η.

**Theorem.** If H is nonempty and the constructed 2SAT instance is satisfiable, the resulting fixed choices m_i^{t_i} define a total response map

    m : H -> product_i D_i,

whose projection on B is the identity and whose values have Q=0 on the entire actual chart. Conversely a selection from the supplied maps with this universal exact-extension property satisfies the 2SAT instance.

Proof: Every chosen unary or binary tuple passes its test on every η by the clause construction. Thus every factor vanishes on the full tuple, which is an actual phase by direct-sum independence. The template projections were fixed. Conversely a forbidden tuple witnesses one failed factor on a genuine template mode, so the stipulated universal property rules it out. This proves the equivalence.

With the successful 2SAT certificate, target existence is equivalent to H being nonempty: the forward direction follows from the retained tests and the reverse direction from the response extension. If H is nonempty but 2SAT is infeasible, the template and measured map bank have failed to give this certificate; **no global infeasibility is inferred**. Another map bank or mode-specific choices may succeed.

If the template and symbolic list are given and d_B=O(log N), acquisition, verification, ordinary implication-graph 2SAT, and actual phase backfill are deterministic polynomial; if d_B=O(log² N), all of them are quasipolynomial. Table and coefficient encoding sizes must be included. Enumerating all templates of at most k independent total block rank requires at most |I|^{O(k)} trials (nonzero blocks only); actual response candidates still must be acquired for each. In particular this gives an automatic QP search within a specified polynomially checkable two-map construction at k=O(log N). There is no theorem that a successful small template/list exists on arbitrary inputs.

### Larger explicit catalogues with two universal compatibility classes

The method can process a finite explicit list L_i of many response maps per block. First delete every map failing a unary universal test. For each binary local factor compute the entire compatibility table of maps at its two endpoints: the entry is one iff they satisfy the relation at every common η. For a block i, declare two surviving maps equivalent iff their entries, against every map in every opposite surviving list in every incident compatibility table, are identical. Equivalently their complete finite compatibility signatures agree. This is a true equivalence relation.

Replace each equivalence class by one representative. In any globally compatible selection, replacing a chosen map by its representative preserves all local compatibility entries against the other original surviving maps. Sequential replacement therefore preserves universal compatibility, and every representative selection is itself a selection from the original lists. Thus the existence problem is unchanged, even though the concrete functions may differ. If every block now has at most two classes, 2SAT is exact for the complete explicit candidate bank. The reduction is polynomial in |H| and the explicit lists and factors. Empty lists signal no solution in the candidate bank, not true target infeasibility. No implicit catalogue enumeration or generic two-class guarantee follows.

### Paid variant in actual odd units

One may instead certify universal zero of a chosen retained factor subset. Suppose the remaining factors have nonnegative costs with sum of their individual upper bounds τ over all local states (or over their actually chosen response maps on all H). Then every template extension obtained by the retained tests has Q≤τ. The original identity, not an unconstrained proxy objective, is what charges this bound. On an actual native odd word of N materials, N divisible by 3, Q=Q_3=(3W−N)/2. Consequently deleting the W−N/3=2Q/3 selected materials yields a legal word whose parity-residual defect satisfies D≤3(2Q/3)=2Q≤2τ. Indeed every deletion changes parity in its three actual incident owners. An arbitrary deletion order suffices; no assertion is made about all-word count-one defect if a different objective is used. A verified τ<δN/2 yields a legal witness below fixed-gap NO threshold δN. Given any attained physical witness, the actual weight and all physical parities can simply be checked. Choosing a large compatible retained factor set is a separate optimization problem and not asserted tractable by 2SAT.

## 3. Blind recognition on the analytic low-additive-energy family

The preceding C3 low-mass/additive-energy boundary uses a connected bounded-degree bipartite simple graph G=(V,E), with n=|V|, e=|E|, M=n+3e. Its logical rows consist of each vertex's three color indicators with sum one, and x_{p,c}+x_{q,c}+x_{pq,c}=1 for each edge pq and color c. In the canonical odd logical chart, each vertex has a rank-two normal block; its three color forms a_{p,1},a_{p,2},a_{p,3} sum to zero and are nonzero distinct. The edge slack label for pq,c is a_{p,c}+a_{q,c}. The established proper cubic actual compiler has N_0=21M; its existence-preserving canonical private completion makes the exact physical objective

    Q_3=3M/4 + sum_a q_a χ_a,
    q_(vertex color at p)=3(deg(p)+1)/4,
    q_(edge color)=3/4.

The previous note derives these physical coefficients, full real/binary base ranks, full true logical target affine hull, and the small mass/energy bounds. Here we construct a chart-level blind parser, **conditional on that canonical chart having been verified/acquired**. It does not infer the canonical private restriction from unrelated raw stocks. For exact repeated lifts the coefficients multiply by L, a common factor; the same parser applies.

Take the nonzero active labels with coefficient exceeding the minimum positive coefficient. Since G is connected and n≥2, every vertex has degree at least one, while edge slacks all have the minimum. These high labels consist exactly of the vertex triples. Among high labels, test all pairs for a third equal to their sum. The only such distinct ternary relations are the triples inside one vertex block: a sum between distinct independent blocks has two nonzero block coordinates, not a high label. Thus the connected components of these detected planes are precisely the three-element vertex sets. Check that each spans rank two, has all three nonzero points, and that their spans are independent with direct-sum rank equal to the rank of the entire active span. This verifies the geometry without hidden vertex names.

Relative to this checked direct basis, each low label splits uniquely into its components. Verify that exactly two component blocks are nonzero and that each is one of the corresponding high labels. For every pair of blocks joined by any low label, verify there are precisely three labels and that their endpoint-component pairs define a bijection between the three local nonzero forms. The pair forms a graph edge, and its bijection is the local color transport. Assign an arbitrary ordering of the three forms at one vertex and propagate the ordering across these transports along a spanning tree; check every remaining edge respects the propagated ordering. On this analytic family it always does: the original common logical color order gives a global gauge. On an arbitrary input where a check fails, recognition fails, not a global NO. This gauge step is ordinary exact permutation propagation, not solving arbitrary twisted correspondence coloring.

Finally verify that the coefficient table matches the exact nonnegative unary+pair factorization. Let s_p be a functional on its rank-two block, with local phase zero allowed in the chart. Put x_{p,c}=(1+χ_(a_{p,c}))/2. If s_p=0 then all three x's are one; otherwise exactly one is one. The vertex cost is

    3 I[s_p=0] = (3/4)(1+χ_(a_{p,1})+χ_(a_{p,2})+χ_(a_{p,3})).

For each edge color the pair cost is

    3 x_{p,c} x_{q,c}
      = (3/4)(1+χ_(a_{p,c})+χ_(a_{q,c})+χ_(a_{p,c}+a_{q,c})).

Summing vertex and three edge-color factors gives exactly the displayed actual Q_3 constant and coefficients; multiplying by the common sheet count handles repetition. This equality is mechanically verifiable for every phase, with actual multiplicities, not contingent on a chosen coloring. The zero vertex menu consists of the three nonzero phases, identifiable by their unique selected color. The zero edge relation is precisely disequality of the corresponding colors in the verified global gauge. In this analytic setting the canonical private completion converts a logical zero phase into a verified actual zero word as before.

Pick any recovered edge uv. Its endpoints form a rank-four template with H the six ordered pairs of distinct nonzero colors. For each other vertex v there are two symbolic maps: choose the first template color or the second, interpreted in its own verified color gauge. Template vertices u,v keep their respective projection. Both choices meet all vertex menus for every η∈H. For an edge, identical selectors give equal colors at **every** template mode, and opposite selectors give distinct colors at **every** mode. Thus the exact universal clause test in §2 produces precisely the opposite-selector constraints along the recovered graph. The underlying bipartite graph makes them satisfiable, with the pinned choice on uv; ordinary 2SAT or bipartite propagation supplies the selectors. No phase of a true target is given to the parser.

Every template mode now has a full physical exact completion. The construction works on the preceding bounded-degree low-active-mass, high true affine-width YES family even though a rank-O(log N) active-normal span captures vanishing mass, and every necessary affine contraction of its logical chart is trivial. The response in this particular three-color example happens to be a large-rank-loss affine copy of two vertex blocks; it is not claimed to refute the earlier *small-rank-loss* affine retraction obstructions. It demonstrates a different route to finding a safe large global compression, not a lower bound or a generic discovery theorem. In particular vertices away from the template may retain all three states under direct unary screening by template constraints; the two symbolic copies restrict them coherently by construction instead.

## 4. Strict abstract nonlinear response with full true affine span

For a genuinely nonlinear contrast, use a purely abstract binary block relation system. Let the template block have k independent bits a_1,...,a_k, k≥2; there are no restrictions on its modes. For each subset J⊂{1,...,k} of size at least two introduce one separate scalar output block y_J. Its sole binary relation, involving the template block and this output block, is

    y_J = product_(j in J) a_j.

Use cost zero exactly on the graph of this function, and one otherwise. All 2^k template modes extend. Give block J the two candidate response maps product_(j in J)a_j and its Boolean complement. The universal unary/pair compatibility tests select the first response and provide an exact global nonlinear extension. This is a valid measured binary factor system with maximum block rank k.

There are d=k+(2^k−1−k)=2^k−1 independent formal affine coordinates before imposing the nonlinear target relations. The true global phase image has full affine hull in GF(2)^d: its coordinate functions are exactly all nonempty squarefree monomials on the k template bits; along with the constant these are linearly independent as functions on GF(2)^k. To see this without any field extension, evaluate a putative zero polynomial on each characteristic subset S. The result is the sum of coefficients indexed by J⊂S. Starting with S empty and inducting on |S| shows each coefficient zero. Hence no nontrivial affine equation holds on every true target. Moreover no affine response map from all H into these full target vectors retaining the template can exist, because any output with |J|≥2 is forced to equal its monomial, not an affine function (the same squarefree uniqueness proof).

Thus a rank k=log₂(d+1) template and literal nonlinear response functions compress existence and backfill despite full true affine span and the absence of any affine extension from the whole template. The literal relation tables have at most 2^{k+1} entries each, polynomial in d, and the response map can also be described directly by its degree-|J| monomial. This is an abstract logical control, not a claim of a new physical compiler, high-girth carrier, fixed-gap lower, or generic polynomial-time algorithm.

## 5. Scope

The simultaneous-universal response property is more restrictive than merely solving each template phase with independent auxiliary choices. Its payoff is a verified structural map on every retained phase using one global selector assignment, which may be synthesized without solving the original high-dimensional target problem. It preserves existence, and the paid variant preserves a certified actual near witness, not all genuine targets, not arbitrary costs on discarded factors, and not nonlinear-chart affine identities without re-verification. Nonnegative exact block factorization is essential for the zero-relation argument; signed pieces without an established nonnegative decomposition cannot be treated as hard zero factors.

No generic small template, finite two-response bank, favorable gauge, underlying direct-sum block decomposition, or paid bound is established. The previous conditional rank-mass/branchwidth/phase methods remain complementary. This method neither asserts the NP/QP/BPP inclusion sought by the campaign, nor interprets an unsuccessful synthesis as an exact or fixed-gap NO.
