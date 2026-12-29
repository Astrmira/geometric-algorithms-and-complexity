# Saturated rectangular core components: a sharp form of small-side compression

Use the universal nonstar-core normal form and physical square-edge block decomposition. This result concerns actual plane inventories and their exact old projection, not a general decision algorithm.

## Local rectangle-saturation lemma

Let C be a connected component of the paid core in a plane normal-form skeleton, ignoring old vertices for core connectivity. Suppose its actual old contact labels can be partitioned into two disjoint nonempty classes U_C,V_C such that:

1. every nonstar bank of C has one predecessor side contained in U_C and the other in V_C (orientation may vary by coordinate), and
2. every cross pair in the full rectangle U_C x V_C is an edge of the original demand H.

Both parts have at least two labels, since C contains a nonstar bank. The existing old-edge contribution of C may be a proper subset of this rectangle; there is no assumption that C initially realizes every cross pair.

Then C may be replaced locally, leaving other paid components and old vertices unchanged, by an equality-copy paid gadget with at most

    min(|U_C|,|V_C|)

actual paid pairs. It realizes the entire rectangle U_C x V_C and preserves exactly the global demanded H when every now-redundant direct residual wire is deleted. No new demanded edge outside H is introduced. The new residual vertex-cover optimum outside any permission set D is no larger than before.

Proof. Contract the connected actual paid graph of C (all its matching edges and internal comparisons) to one embedded hub, keeping old vertices and all other core parts distinct. Its set of adjacent old labels is exactly the union of the original predecessor-bank labels (as in the core incidence proof). Suppress parallel old-hub edges and discard loops. Record the resulting cyclic order of its distinct old spokes. Every spoke is of one of two sign types U_C,V_C. In the cyclic order the number of U_C sign blocks equals the number of V_C blocks, some j>=1, and j<=min(|U_C|,|V_C|), since each block has at least one of that type's distinct old spokes.

Replace the hub in a small disk by j actual opposite-pole paid pairs, in the successive alternating sign block order, attach all spokes of each block to its corresponding one pole, and on the ring sides complementary to the physical matching edges impose cyclic comparisons x_i<=x_{i+1}. For j=1 a single pair suffices. For j>1 the cyclic comparisons force all paid values equal. The disk repair preserves the existing cyclic order of spokes and never crosses the exterior graph. Its exact projection between the old contact values is precisely that some x lies between max_{u in U_C} y_u and -max_{v in V_C} y_v, equivalent to the full rectangle. All equality copies are nonstar because the common-value relations preserve both predecessor sets U_C,V_C of cardinality at least two.

The new component can add pair inequalities only within H by assumption 2. It retains every original old edge contributed by C by assumption 1. Every other core component is unchanged. Old labels can only be positive-source starts or negative-sink ends, so no new cross-component reach arises by sharing old labels. Delete direct residual wires corresponding to newly represented edges, keep all other residual edges; this preserves the normal-form projection exactly H and enlarges no residual edge set. Therefore the minimum cover of direct-unpermitted residual edges cannot grow. Applying the usual old-copy construction to restore permission set D completes the equally or less costly realization whenever the original C had at least j paid pairs.

In particular in an exactly minimum-budget normal form, if C has the stated saturation property, its actual paid count cannot exceed min(|U_C|,|V_C|): a strictly larger count would allow the described replacement to lower total paid budget, since the restored old-copy cover cost does not increase. This comparison is made on the temporary skeleton, before attaching the old-copy leaf paths, so these copy vertices never need to be physically merged with core vertices.

## Complete square-block consequence

Suppose every nonsingleton square-edge class X, on its own incident old labels, is complete bipartite K_{p_X,r_X}, with both parts at least two. In the nonstar core decomposition each actual paid-connected component belongs to one class. Since every bank is a complete bipartite subgraph of that class, its two predecessor sides lie in the respective two parts of X (possibly reversing signs); if a bank mixed old part types within one predecessor side, no nonempty opposite side could be adjacent to all its members inside X. Hence any core component's union of old contact labels split by these fixed class parts satisfies condition 1 of the local lemma. Condition 2 follows from the class's full complete bipartite edge set.

Thus every minimum-cost normal-form core may be taken to have each paid-connected component in class X using at most min(p_X,r_X) actual paid pairs, even if the larger part has arbitrarily many labels. If a component already has fewer paid pairs but realizes only a proper partial rectangle, it may remain unchanged: the lemma does not force all components to saturate regardless of their cost.

Combining with the physical hub-incidence bound h<=n-2 yields: if p bounds min(p_X,r_X) for every nonsingleton class, any feasible planar H has an optimal normal-form inventory with at most p(n-2) nonstar pairs and at most n old-copy paid pairs (n>=4 when there is a nonstar component; the core-free case is separate). In particular a bounded smaller part gives a linear finite optimal budget even for arbitrarily large complete square-edge classes. The same per-component bound restricts each class's possible exact component menus to only signed components on at most p paid pairs, while still allowing arbitrary old-contact subsets and the actual simultaneous shared-old planar embedding constraint.

For p_X=2 every component's original bank union already is its full contact rectangle, and the stronger exact split-biclique formula (W2) eliminates all two-unit unsplit hubs. For larger p the union may not be full; replacing a component by its saturated rectangle preserves H because the class is complete, but may shrink the residual edge set. No unrestricted such saturation is justified outside condition 2, and no arbitrary larger-part hub-split elimination is claimed.
