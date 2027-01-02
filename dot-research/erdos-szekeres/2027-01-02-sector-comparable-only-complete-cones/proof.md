# Complete-cone rank locality needs only comparable-type B relations

This strengthens the prior C5 saturated rank-deletion locality theorem (es-c5-saturated-rank-deletion-locality, partial-cones.md). It is an exact general geometric rank theorem, with an elementary order-theoretic proof. Incomparable types may have arbitrary genuine negative C edges. It therefore applies to complete-cone stocks that are not B-only.

Fix an actual finite GP stock with all x and y coordinates distinct. B means a positive pair in increasing x order (both coordinates increase), C means a negative pair. For each label p in a selected pool, let T_p be its full outgoing B-rank ideal in an A×B rectangle, computed in the larger stock. We require these global outgoing positive ranks to be bounded by A,B for every selected pool label, though the pool need not contain witnesses. Assume one actual label per occupied ideal type, and that **any two comparable occupied types are B-related**. Ordinary outgoing rank separation then determines their B direction from larger to smaller ideal. It is enough to require this on every lattice cover pair inside a complete cone, since the actual strict coordinate orders are transitive along the cover chain.

**Theorem (downward locality).** If the occupied pool consists of all types of a downward-closed family D, then every local outgoing B-rank ideal, computed using only actual B paths inside this pool, equals its full global type. In particular every maximal cell is attained by an actual local witness edge and its cup and cap chains.

**Theorem (upward locality).** If the occupied pool consists of all types of an upward-closed family U, then the exact local incoming B-rank ideal I_p, computed using only actual positive cup and cap paths inside this pool, is the complement of the 180-degree rotation of its global outgoing type T_p in the A×B rectangle. Its maximal cells likewise have actual local witnesses. These assertions use no assumption about negative pairs of incomparable types.

## 1. Single-edge separation is enough

The usual B-rank separation proof is local to an actual B edge p→q, and does not require the other pairs to be positive. For outgoing ranks, if the exact pair (u,c) of that edge also lay in O_q, choose an outgoing B edge q→r with both ranks at least the given pair. Their strict triple turn is either a cup or a cap. Appending the appropriate actual positive path from q lengthens at least one rank of p→q, contradiction. Thus its pair lies in O_p minus O_q. The same argument applies in any induced pool, ignoring unrelated C edges. For incoming ranks reverse the extension: if the exact incoming pair of p→q also lay in I_p, choose an incoming B edge into p dominating it and prepend the corresponding positive path. A strict turn increases one rank, contradiction. Hence any single B edge has distinct outgoing ideals at its endpoints and distinct incoming ideals at its endpoints, both locally and globally.

The elementary pointwise compatibility I_p⊆rectangle minus rotate(T_p) also holds for local incoming paths and full global outgoing paths: if they had overlapping complementary cells, choose the two actual witnesses into/out of p. Depending on their strict turn, concatenate the corresponding positive chains and exceed A or B. The starting label of the incoming chain belongs to the pool, so its **global outgoing** rank bounds are available. This avoids assuming uniform bounds for unselected external labels.

## 2. Monotone iteration replaces full injectivity

For the downward assertion, let f(T) be the local outgoing ideal at its chosen label. Then f(T)⊆T. Downward closure ensures f(T) is a type in D, hence the finite map f:D→D is defined on every successive iterate. If any strict decrease occurred, iterate

    T_0 → T_1=f(T_0) → T_2=f(T_1) → ...

until the first fixed point T_m. The last strict predecessor T_(m−1) properly contains T_m and their images are both T_m. Their actual labels are comparable and hence B-related, contradicting the local outgoing single-edge separation of Section 1. Therefore every f(T)=T.

For the upward assertion put g(T)=rectangle minus rotate(I^U_T). Section 1 gives T⊆g(T). The complete upper family contains each successive iterate; a strict increase similarly terminates at a fixed point, where the last strict predecessor and fixed point are comparable actual B labels with the same g, hence the same local incoming ideal. This contradicts local incoming single-edge separation. Therefore every g(T)=T, as claimed.

Only a finite comparable-collision condition was used, not global injectivity. This is why incomparable C edges do not affect the conclusion. In each statement maximal ideal cells are actual rank maxima of local edges by definition; the resulting actual positive chains remain in the chosen family. The theorem does not claim each individual edge's global rank is preserved: it asserts preservation of the label's ideal and existence of witnesses.

## 3. Genuine non-B-only example

Take the six actual integer points in x order

    (0,-6), (1,0), (2,15), (3,10), (4,20), (5,25).

They are in GP. Their outgoing ideals in the 2×2 rectangle, expressed as column-height pairs, are

    (2,2), (2,1), (1,1), (2,0), (1,0), (0,0).

These exhaust the six full lattice ideals. The only negative C pair is the middle pair (indices 2 and 3 in zero-based indexing), and its two ideals are incomparable. Every comparable pair is positive B. Their actual incoming ideals are respectively the rotation-complements

    (0,0), (1,0), (1,1), (2,0), (2,1), (2,2).

Thus this is a directly physical instance excluded by the old all-pairs-B premise but covered by the new theorem. Exact native rank DP checks every actual downset and upset of this stock. Separately the finite map checker enumerates all order-decreasing and order-increasing maps of small rectangular ideal lattices, confirming the comparable collision on every nonidentity map. These are independent controls, not a substitute for the finite-iteration proof.

A still stronger cover-gate extension for repeated labels, with at least one actual B successor/predecessor implementing each lattice cover from each label rather than a fixed one-label section, was independently suggested by the C5 worker after this proof. We leave that attribution and further theorem to its separate packet.
