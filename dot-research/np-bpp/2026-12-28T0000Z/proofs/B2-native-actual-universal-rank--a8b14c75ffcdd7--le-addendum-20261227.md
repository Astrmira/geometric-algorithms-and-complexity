# Rank≤4 whole Boolean flat hulls are pure real-affine refinements, even when dimension drops

2026-12-27. Addendum to the separately frozen universal full-rank rank≤4 no-index-loss theorem (exact analytical rank≤3 and complete 4368 rank4 simplex classification, root independently reproduced). No new stock or enumeration.

## 1. Exact dimension-dropping corollary

Projected true affine integer readout lattice a+W⊂Z^r has full rank r≤4, with all other flat readouts affine rational functions f_i(y) that are integer-valued on a+W. Exact simultaneously Boolean menu P consists of y∈(a+W)∩{0,1}^r with every f_i(y) Boolean. If P empty, actual exact target impossible under required readouts. Assume nonempty and let V=aff_R(P), dimension r'≤r. Choose p0∈P.

Define the exact OLD projected affine lattice restricted only to this new real affine hull:

    L_V=(a+W)∩V.

It is a nonempty affine lattice containing P. Its homogeneous direction lattice is W∩(V−p0), has real span V−p0, and rank r': indeed the differences of P span V−p0 and are already in that intersection. No assumption W primitive.

Choose r' actual coordinate positions J' among the r old Boolean basis coordinates whose projection π:J' is injective on V−p0 (exact independent coordinate rows). Then π is an affine isomorphism from V onto R^{r'}; its image lattice π(L_V) is an exact full-rank affine integer lattice in Z^{r'}. All old coordinate labels and all old dependent f_i become rational affine functions of the projected y', by inverse affine map on V, and genuinely integer-valued on π(L_V). In particular the original r basis labels not used in J' are retained as dependent Boolean readouts, not discarded.

The exact simultaneous Boolean menu for this restricted lower-rank readout instance is π(P): if y'∈π(L_V) is Boolean on its r' coordinates and every dependent old label, its unique lift in L_V is in old P; conversely each old P point gives such a y'. This projected menu has FULL real affine rank r' by the choice of coordinates. Apply the previously proved universal full-rank no-index-loss theorem for r'≤4 (r'=0 trivial): its integer affine hull equals its entire actual projected lattice π(L_V).

Because π is injective affine on V and yields a bijection between L_V and π(L_V), any integer affine combination representing π(y) from the projected menu lifts with the same coefficients (sum one) to y itself. Therefore the exact integer-affine hull of P is

    aff_Z(P) = (a+W) ∩ aff_R(P).

This holds even when menu real rank drops. There is no additional finite-index restriction beyond the real affine hull.

## 2. Consequences for closure, primitivity and iteration bound

The inverse-image actual lattice cut n_J∈aff_Z(P) is exactly restriction to the new rational affine equations n_J∈aff_R(P) on the old lattice. Thus for a fixed true Boolean-readout bank every whole normal-flat update of rank≤4 is either empty (exact infeasibility), unchanged, or a strict pure reduction of real affine dimension. Every nonempty strict update drops at least one real dimension, so at most d strict accepted updates from initial actual rank d, regardless of determinant or number of flat scans. The full algorithm remains target-safe, and can compute the affine hull via exact rational Gaussian linear algebra once the actual integer-extendable Boolean menu is known. The integer-extension test itself still uses the true input projected lattice; replacing it by real extension is not generally valid for a non-TU or nonprimitive chart.

If the initial homogeneous physical lattice L is primitive in Z^E (e.g. original homogeneous integer equality kernel), then each nonempty refinement remains primitive: L' is L intersected with the new rational homogeneous direction subspace, and if m h∈L' for m≠0 and h∈Z^E, primitivity gives h∈L and the real subspace condition gives h in that same subspace. Thus no nonprimitive torsion acquisition occurs anywhere in unbranched rank≤4 flat closure from a primitive equality chart, even across real rank changes. For an initially nonprimitive chart, no claim that the inherited older congruences disappear; the new update adds no finite-index cut beyond actual real restriction. Newly acquired true integer-valued virtual Boolean readouts also obey this theorem if their tested normal-flat rank≤4; changing the bank can increase the cost of enumeration, but cannot change the rank-only nature of nonempty strict updates. The E7 first rank5 full-dimensional proper index2 hull is sharp.

## 3. Pure rank reductions can still increase free cut connectivity

Use the intrinsic cut-interface exact sequence from the companion proof. Even if L,L' primitive and both have no intrinsic torsion, a crossing dimension drop can increase free interface rank.

Explicit abstract Boolean-readout chart: L=Z², bank x1,x2,x1−x2,x2−x1 (all genuine integer-affine forms). Entire normal flat rank2; simultaneous Boolean menu exactly {00,11}: if x1,x2 both bits, either unequal difference −1 violates one of the last two readouts; equal satisfies all. Its integer affine hull is the primitive line x1=x2, exactly its old-lattice real hull. Strict rank drop, no torsion. Across cut S={1},T={2}, old intrinsic interface trivial, new I≅Z: L' supported individually only zero, so I=L'. Equivalently refinement quotient D=Z via x1−x2, both shore image subgroups D_S,D_T equal D, so common kernel rank1 and cokernel0 in the exact sequence. Both actual partial Boolean values 0 and1 have true completions (00,11).

Take b independent copies of this same two-coordinate menu and fixed cut splitting the two coordinates of every copy. Starting raw lattice Z^{2b}, successive rank2 real reductions give free interface rank b and 2^b genuine reachable partial values, all extendable by copying to the corresponding opposite coordinate. Regrouping actual independent blocks into contiguous leaves gives tiny width; no minimum-tree or algorithm lower. Thus even universal absence of new torsion at rank≤4 does not imply global free-interface width nonincrease. One-shore locality and measured exact rank/interface budgets remain essential.

No actual native stock search; explicit small abstract Boolean-readout example only. No generic progress, low width, NP inclusion or near-target robust transfer. The finite-rank reduction theorem depends on the previously validated universal rank≤4 full-rank no-index theorem, not arbitrary higher rank.
