# Actual forest row provenance and virtual ternary design-density congestion

This is an any-field linear-algebra/physical-incidence bound, motivated by real and finite-field affine projection closure on actual cubic inventories. It constrains directly certified linear projection identities and their physical witness load. It is not a lower bound for arbitrary Boolean inference or arbitrary solvers.

## 1. Sharp forest boundary inequality

Let B be the 0/1 incidence matrix of a genuine cubic 3-uniform physical inventory. Work over any field F, including the rationals/reals and finite fields. Take a linear combination of physical rows with nonzero coefficients on exactly r selected row vertices. Let k be the number of material coordinates where the resulting combination is nonzero. Consider the actual selected-incidence subgraph containing these r rows and all their incident material vertices (t touched material vertices). Every selected row has all three actual incidences, so there are 3r edges. Every touched material outside the nonzero boundary must have at least two incident selected rows: otherwise a single nonzero row coefficient cannot cancel over any field. The k boundary materials have degree at least one. Hence

3r >= 2(t-k)+k = 2t-k,
t <= (3r+k)/2.

If the selected-incidence subgraph is a forest with c nonempty connected components, then 3r=r+t-c, or t=2r+c. Combining gives

k >= r+2c.

In particular a nonempty support cannot be an affine homogeneous row dependence of boundary zero while it is a forest. For boundary k<=2 there is no nonempty forest support. For k=3 there is a forest support only if r=1,c=1. In that case the relation is exactly a nonzero scalar multiple of a single actual original ternary incidence row.

Equality k=r+2c in the forest bound has a precise form: every boundary material has selected degree one and every interior touched material has selected degree two. Contract each interior material to a row-to-row edge. Each component is a tree of row vertices, and cancellation along an interior material forces its two row coefficients to be negatives of each other. Thus in each connected component all nonzero boundary coefficients are a common nonzero scalar times signs (in characteristic two the signs coincide). The corresponding affine relation, if the actual row RHSs are supplied, is a signed higher-arity count equation with RHS the same signed row-coefficient sum. This is a statement about a necessary linear identity; it does not assert that this one aggregate relation is sufficient for exact binary local feasibility.

## 2. Actual high-girth obstruction to small affine projection acquisitions

Let g be Berge girth, half the girth of the actual row-material incidence graph. Any row support whose incidence subgraph contains a cycle includes at least g distinct original row vertices. Therefore:

- Every nonzero original row dependence has support at least g.
- Any direct original linear identity supported on one or two material coordinates has a physical witness of size at least g.
- Any direct original ternary identity not a scalar multiple of a single actual incidence row has a physical witness of size at least g.

These statements quantify physical row support, not merely the abstract number of nonzero coordinates in a reduced equation. They apply over every field because cancellation at a singly incident material is impossible in every field.

There is an exact local projection consequence. Take any row bank of size <g in the actual inventory. Its incidence subgraph is a forest; its rows are linearly independent by the support-zero case. For any supplied affine RHS on those rows its linear system is consistent (full row rank). For a subset S of at most three material coordinates, the affine projection has a nonzero linear relation iff some nonzero rowspace identity is supported inside S. This elementary rowspace fact follows because the annihilator of the homogeneous kernel equals the rowspace, and an affine solution exists.

Thus the projection to any unary or pair of actual material labels is full rank. A ternary projection is full rank unless its labels form one of the actual row scopes in the bank; in that case the only relations are scalar multiples of that given actual row. In particular the initial real/GF3 affine projection closure on forests cannot acquire any new unary/pair alias or new signed ternary relation merely by examining these local affine hulls. The original actual ternary row sum-one relation remains valid, of course. This statement does not exclude direct Boolean implications of exact-one constraints, combinatorial reasoning on trees, or reasoning after additional globally certified pins have entered the system. It specifically concerns affine projection identities derived from the original physical row bank, with no added restrictions.

The higher-arity equality case shows why this is not an obstruction to all local deductions: a row tree can produce genuine signed quota identities at boundary size r+2, and their binary response may be studied separately.

## 3. Physical provenance congestion versus virtual design density

Suppose a collection of virtual signed ternary relations on actual material representatives is certified by explicit nonzero original-row linear combination witnesses. Each is supported on three distinct materials, with nonzero coefficients. Let T be the number of distinct virtual relation scopes (or choose one relation per scope), and let T_new count those not proportional to an original physical incidence row. There are at most N original scopes in a balanced N-row inventory, so T_new>=max(0,T-N).

Assign unit witness charge to each virtual relation and let C be the maximum number of its supplied witnesses containing any fixed original physical row. The actual total row-witness incidences are at least g T_new, by the girth lemma, and at most C N by definition. Hence

T_new <= C N/g.

The weighted version is immediate: for nonnegative witness weights, if every new relation's coefficient support contains at least g rows, then total weight on the new relations is at most C N/g under weighted physical row load C. Multiple alternative witnesses can be treated as separately weighted certificates; they do not evade physical incidence accounting.

For a virtual signed ternary hypergraph of degree at least D on H actual representative labels, its total number of distinct ternary scopes T is at least D H/3 (even if other labels have low degree). Therefore a directly certified provenance bank obeys

C >= g * max(0, D H/3 - N) / N.

In the regime where a positive fraction of the physical labels remain distinct representatives, and virtual design-rank compression relies on increasing degree D, bounded-weight physical witness congestion cannot simultaneously remain small. This makes explicit a tradeoff between virtual design density and robust physical certificate charge. A rank computation may still generate the entire dense virtual family with arbitrarily overlapping global witnesses; no mathematical or algorithmic lower on that exact closure is asserted.

When alias contraction shrinks the number of representatives, use its actual H, not the original N artificially. The formula also does not apply to a row relation whose validity was proved through a nonlinear binary inference but has no direct original-row linear combination certificate over the claimed field. In particular GF3 residue-zero all-equal deductions can add real aliases not contained in the original real rowspace, and iteratively added necessary affine equations may have logical rather than original-linear provenance. To charge such a multistage inference one needs a separate proof-support accounting for the original implications; one may not simply pretend it is a direct raw linear row identity. This precise boundary is why the result complements, rather than refutes, multifield saturation.

## 4. Relation to actual cover topology

On a rank-safe actual cover, many physical labels can share verified real/finite-field readouts, so virtual relations at reduced representatives may be dense while the physical incidence graph has high girth. The above formula does not give a contradiction: original low-support identities relating remote physical copies may require long witnesses, and after contraction H can be much smaller. Conversely on a large simple representative bank, one cannot infer a robust physical low-congestion dense design merely from viewing virtual ternary relations as abstract hyperedges. The physical forest/girth support cost is the necessary link.

The result is analytic and independent of any finite benchmark. It supplies no generic rank bound stronger than the separately proved design theorem without a verified provenance assumption, and no general NP inclusion or arbitrary solver lower.
