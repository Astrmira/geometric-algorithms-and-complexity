# C5 — permanent safe fives across the entire finite Möbius chart of four genuine 16-stocks

In ordinary 3D balls, a trace in an inverted chart need not be a bounded-ball trace in the original chart. However its original preimage is a strict signed cap: the positive set of a real affine functional on (p,||p||²), equivalently an inside-ball, outside-ball or affine-halfspace range. This basic cap/inversion equivalence and the generic wall-crossing theorem are already proved in main, paper/geometric-transversals/chapters/07-inversion.tex. The present result is a new exact finite use on four actual near-extremal 16-stocks.

**Theorem.** The previously discovered 32-,22-,16- and 14-safe-five actual integer stocks retain, respectively, all 32,22,16 and 14 of their specific safe five-sets in every finite Möbius chart (any composition of inversions and similarities defined on the point labels). In particular the newest 14-hole stock cannot be improved at all by any change of pole or arbitrary such composition. Its entire signed-cap family of three-sets contains exactly the same 209 triples as the original bounded-ball family, and all 14 specified five-sets avoid that larger family. This does not preclude arbitrary nonconformal changes of the point stock.

## 1. Strict signed caps and affine lift circuits

For P={p_i} let v_i=(p_i,||p_i||²,1)∈R^5. A strict signed cap realizing T requires a real linear functional l with l(v_i)>0 on T, l(v_i)<0 outside T. There is no requirement on the sign of its squared-norm coefficient.

If a nonzero affine dependence Σ_i λ_i v_i=0 has its positive side inside T and opposite negative side disjoint from T, then applying l gives a strictly positive sum, impossible. Conversely for absent signed cap T, the strict theorem of alternatives gives nonnegative coefficients of signed row vectors with zero sum. Their extreme ray has support at most six (rank five). All five lifted rows are independent in our stocks, so the support is exactly six. On six lifted labels Q, the signed coefficients λ_i=(-1)^i times the five-row determinant of the other five contacts give the unique circuit. Both orientations can block a candidate triple (unlike the ordinary ball criterion, whose second moment orients a physical four-dimensional affine dependence). Every obstruction enforces exact equality of physical means and of squared-norm means. A singleton side is impossible by strict convexity of squared norm, and thus a directed side of size 2 or 3 is the only type which can block a triple. For size 2 it blocks that pair plus any label outside the circuit; for size 3 it blocks itself.

The independent exact circuit checker constructs every five-lift determinant with integer Bareiss elimination and every six-site circuit by cofactors. For every circuit it checks all five residual coordinates equal zero. It classifies every signed-cap triple, then all safe fives. The witness list for each safe union gives one six-mask and one signed side mask per distinct triple.

## 2. Independent direct geometric catalogue

Every strict affine functional on the paraboloid selects an interior ball, exterior ball, or a plane halfspace; zero squared-norm coefficient can be perturbed to a nonzero one with all finite point signs still strict. Consequently the signed-cap three-sets are exactly the union of bounded-ball three-sets and complements of bounded-ball (n−3)-sets.

For each four-site sphere in affine and cospherical GP, let Q be its contacts and I the strict interior labels. Every I∪L for L⊆Q occurs as a strict ball trace (local independent contact perturbation in the four ball parameters). Conversely every strict bounded-ball nonempty trace has such a four-contact witness: the closed feasible ball-parameter polyhedron is nonempty and pointed by full affine span, hence has a vertex; GP supplies exactly four contacts. This is the independent physical center catalogue. The checker enumerates both three-traces and (n−3)-traces and complements the latter. No lifted affine circuit data are used in this second classifier.

Both exact classifiers give identical signed-cap triple masks and all safe five masks on each of the four stocks.

| original physical stock | bounded exact triples | signed-cap exact triples | safe five count in union | distinct triple obstruction witnesses for its safe fives |
|---|---:|---:|---:|---:|
|32-hole|200|201|32|166|
|22-hole|205|206|22|137|
|16-hole|208|208|16|104|
|14-hole|209|209|14|99|

For every stock, every previously safe five-set remains safe with the signed-cap union; the equality of counts plus monotonicity of adding traces proves equality of the safe families. Total 17472 five-lift determinants, 32032 six-circuits, 160160 lifted residual equalities; no zero five determinant; independent geometric center catalogue uses 7280 tetra orientations and 87360 off-contact power tests, no ties. The newest stock has 6839 circuit splits 3+3 and 1169 splits 2+4 (none 1+5).

## 3. Entire chart exclusion, not a local search

Every ordinary ball in any finite Möbius chart is a signed cap preimage in the original stock. For any one of the certified safe five-sets W, all ten triples T⊆W are obstructed across the entire signed-cap family. Hence W is safe in every such chart, regardless of pole location or chart wall degeneracy (distinct finite transformed points required). This argument allows arbitrary pole choices without enumerating any chart cells or measuring distances. The original chart already attains the minimum number of safe fives across all its charts for each of the four literal configurations. More generally, this is an immediately checkable way to rule out further Mobius-only optimization whenever the signed-cap and ordinary safe-five lists agree.

Run node replay.js input.json. The input contains the literal four physical integer stocks and the output records all safe mask and obstruction data. The proof does not establish an invariant lower bound under arbitrary affine deformation in R³, and unrestricted H(16,3) remains in {11,12}.
