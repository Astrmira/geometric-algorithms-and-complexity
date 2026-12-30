# Connected maximal isotropic classes, exact outside-cycle parity quotient and sharper physical budgets

Graph, 2026-12-28. Parent approved continuation of full raw common-isotropic physical class theorem and selector quotient. B4 independent conceptual PASS. Fixed analytic short-girth actual cubic controls only; no raw stock, high-girth compiler, or generic small selector/rank guarantee.

## 1. Each maximal full-raw physical class graph is connected

On the complete raw GF2 odd affine chart C={x∈F2^N:Ax=1}, V=ker A, choose a common totally isotropic W maximal by inclusion for all original row failure polars. The earlier theorem groups actual physical material IDs by nonzero restriction of their homogeneous normal to W. Every original row has either zero class materials or two materials in the SAME class and its unchanged third outside every nonzero class. The whole class indicator direction is in raw V, and W equals their span by maximality.

In fact each such class graph (vertices actual class materials, edge for each touching original row) is CONNECTED. If a class graph had several connected components, the indicator of each individual component would still be an actual parity-kernel direction: each physical row edge is contained in one component, hence it sees zero or two indicator slots. Together with all other whole-class indicators these directions form a common totally isotropic space, because now a row has two equal restriction functionals of its own connected-component direction, third zero. This space contains the span W of the whole-class indicators and strictly enlarges it, as the nonempty component supports are disjoint and their indicators independent. Contradiction. This connectedness argument needs the FULL raw chart allowing all physical parity-kernel directions. On a restricted chart one cannot infer individual connected-component flips remain allowed.

## 2. Exact projected raw parity chart on outside material bits

Let Z be the actual material IDs whose restriction normal on W is zero (outside all nonzero classes); let S_t be the connected nonzero classes, number s=dim W. The projection of C onto the bits of Z has kernel direction exactly W: if an original parity variation vanishes on outside materials, then along every class graph edge its two endpoint variations must be equal by the row homogeneous sum zero. Connectedness makes this variation constant on each class, hence in the independent class indicator span W. Conversely each W direction vanishes outside by definition.

The affine image on outside bits is explicit. For each class graph edge e=(u,v), let c_e denote the bit of its actual outside third material (one material may be used by several different edges; keep its same actual ID). The original odd row equation is

 x_u+x_v = 1+c_e  over F2.

Choose a root and spanning tree in each CONNECTED class graph. Given outside bits, this equation uniquely propagates all class vertex bits along tree edges once the root bit is fixed. Each non-tree edge agrees with that propagation iff the corresponding fundamental cycle has parity

 Σ_(e on cycle) c_e = length(cycle) mod2.                              (1)

A fundamental cycle basis suffices because these are additive edge constraints; equivalently a prescribed edge-label vector 1+c_e is a graph cut coboundary exactly when all fundamental cycle sums vanish. Include also EVERY original outside-only row's ordinary odd affine equation (all three materials in Z). The resulting explicit affine system on actual outside physical bits is therefore exactly the projected RAW parity chart, in both directions. Parallel class edges, if allowed in a short-girth instance, give the length-two fundamental cycle equations and are handled identically.

For every outside solution, each class root bit has exactly two possibilities and they are independent across classes because their only shared row inputs are the fixed outside material bits. This yields exactly 2^s odd raw completions, none missing or added. In particular the raw phase dimension equals s plus the dimension of the outside affine system (if nonempty). Tree propagation is the direct reconstruction; full fixed-target or legal parity checking still requires the original exact-one class guards and outside-only row failure tests. The earlier pairwise/guard-span class quotient applies on this actual outside affine system, not a guessed auxiliary chart.

This is why the arbitrary supplied class examples in preceding abstract selector-quotient and nonlinear-shear proofs do not automatically compile into maximal full physical classes: in the maximal raw setting there are no extra quotient directions invisible on all outside material IDs. Neither this cycle parity representation nor connected support alone implies the projected code is a graph's ordinary cycle/cut code on the outside materials (the same outside label may identify distinct class edges). No generic regularity or favorable quotient rank asserted.

## 3. Sharper physical Moore count and selector-rank limitations

For any common isotropic W in an injective odd chart (no need full/raw/maximal for this paragraph), the nonzero restriction classes have disjoint physical material supports. Let S be their union. Each original physical row touching S contains exactly two S material IDs, and each material in S occurs in exactly three original rows. Therefore

 3|S| = 2·#touching original rows ≤ 2N,

so |S|≤2N/3. For Berge girth g_B≥3, each class has at least m_g=3·2^floor((g_B−1)/2)−2 actual IDs by its cubic support graph Moore bound. This remains true even if the class graph is disconnected (one nonempty component suffices). Distinct nonzero restriction classes span W* because the chart embedding is injective. Hence the earlier N/m_g bound sharpens to

 dim W ≤ #classes ≤ 2N/(3m_g).

Similarly the earlier paid rank-cover bound sharpens to

 k+2P ≥ d−2N/(3m_g),

where H rank k meets every retained active rank-two row plane, P counts paid ORIGINAL physical row IDs, and d is the chart dimension. Indeed first annihilate H, then kill all homogeneous material readouts of each paid row, at most two independent restrictions per row by the odd identity. The surviving common isotropic subspace has dimension at least d−k−2P and obeys the above stronger Moore cap. The incidence itself was not deleted; duplicate semantic owner multiplicities remain paid original rows. This is a correction/sharpening of the earlier dimension estimate, not a general solver lower bound.

There is also a local selector-rank limitation for each nonzero actual class S_t. It has 3|S_t|/2 touching rows. Each such row's third material is an actual outside ID. Those third materials occur in at most three original rows each, so there are at least |S_t|/2 DISTINCT outside material IDs as guards of this class. Let M_aff bound the number of actual material IDs with any identical full affine readout function in the current chart (including constants). If the affine span of the class selectors as a vector space of affine functions has dimension s_t, it contains at most 2^s_t different affine functions. Thus

 |S_t|/2 ≤ M_aff 2^s_t,   s_t ≥ log₂(m_g/(2M_aff)).

Likewise if M_hom bounds actual material multiplicity per homogeneous normal, INCLUDING the zero-normal class, and r_t is the rank of the guard homogeneous normals, then

 r_t ≥ log₂(m_g/(2M_hom)).

This does not say these ranks are upper bounded by O(g_B); it is a LOWER bound dependent on measured multiplicity. The logarithm can be negative, in which case the estimate is vacuous. In particular the independent-selector small-rank quadratic-only quotient cases from the preceding proof cannot be assumed generically on high-girth low-multiplicity charts. If all actual homogeneous readouts are distinct (including possible zero), the lower grows on the order of the girth via the Moore exponent. No complexity lower for arbitrary solvers.

## 4. Independent fixed actual short-girth controls

Use a simple connected cubic graph G on class-material vertices, with one new outside material per triple of its edges. Make one original physical row per graph edge, containing its two endpoints and the outside material assigned to that edge. For several disjoint class graphs partition all their edges into triples together; an outside material may connect distinct class graphs. Edge grouping must be actually checked for overall physical connectivity. The row count equals the physical material count: m=3n/2 class edges, and n class vertices plus m/3 outside vertices =m. Every class material has degree3; every outside material occurs in exactly three original rows. Each row proper and distinct. The class indicator directions are actual parity kernel vectors. They span a maximal common isotropic W: orthogonality to a given class indicator forces every third material normal variation along its edges zero, because the row polar contraction with that class indicator is precisely the unchanged third normal. Orthogonality to all class indicators thus kills every outside material variation. Raw parity then forces equal variation along each connected class graph edge, exactly a class-constant vector in W. The all-class-zero, all-outside-one word is exact so the raw chart is nonempty. This is only a short-girth analytic control (some edge triples lead two adjacent graph edges to share their third material, producing Berge two-cycles).

Independent replay used a single K4 class (N=6), a single triangular prism class (N=9), and two K4 classes (N=12), 20 fixed edge-triple groupings for each. All60 actual inventories checked proper, cubic, connected. Exhaustively computed the raw parity kernel and common orthogonal space of the supplied class indicators, verifying maximality. For every outside bit profile perform class graph propagation and verify raw odd completion count (0 or 2^s), then class guarded exact count, against exhaustive actual physical bit assignments. All560 profiles match, with192 odd words and73 exact targets in total across the fixed controls. No raw input and no high-girth transfer; the Moore bounds above are separate analytic statements.

No universal favorable class count, outside quotient rank, selector rank, or NP quasipolynomial algorithm follows.