# Genuine nonbox plateau by exact two-way module substitution

A direct-count plateau means a stock X for which deleting ANY one root leaves its entire positive feasible count body D_X⁺ unchanged, rather than merely preserving the maximum clique size. A tempting strengthening was that every such plateau must be a complete positive coordinate box. This is false, by the following exact module mechanism.

Take the established literal six-root additive plateau stock

[(64118,98626),(18787,22365),(11074,32275),(16574,94697),(80760,91946),(53272,35023)],

where the three ranks are those of a,b,c=a−b. Its complete count body INCLUDING zero coordinates is K=[0,2]³∩Z³. Every one-root deletion retains exactly that complete body. The positive cube body and all its single deletions were checked in the preceding two-role Jacobian packet; the new standalone checker independently verifies the entire zero-inclusive bodies. Max same-role chain lengths two also exclude any additional zero-coordinate count beyond this box.

Take the actual three-root macro

[(6265,36424),(79157,53713),(96632,37524)].

Its positive count body is exactly {(1,1,1),(1,1,2),(1,2,1)}, which is not a box. For each macro root replace it by a translated copy of the six-root child, at sufficiently small relative scale. Explicit integer coordinates are obtained by taking K0=1,000,000 times each macro (a,b) and adding the child's (a,b) offsets. All three global ranks are strict, the macro cross classes equal the original macro classes for every cross-child pair, and internal classes equal those of the child. This is a genuine exact two-way module substitution: outward and inward classes to outside children are both constant on each module.

By the proved face-union module associativity, the full count body of the resulting eighteen-root stock equals the macro face operator applied to the three child count boxes [0,2]³. Uniform box widths two scale every integer macro count to its coordinatewise doubled downward cube, giving

D_X⁺ = {(i,j,k): 1≤i≤2, 1≤j,k≤4, (j≤2 OR k≤2)}.

Its size is 2·(8+8−4)=24, strictly smaller than the bounding box size 2·4·4=32. Deleting any one actual inner label changes its own child's complete count body not at all and preserves the exact macro module relations, so the whole parent count body is unchanged. Thus this is an eighteen-root genuine nonbox plateau with surplus |D⁺|−N=6.

More generally *any* true macro shape can be turned into a plateau by uniformly replacing each macro root by this six-root plateau child; its positive body is a two-per-coordinate expansion of the original shape, and every individual root deletion is invisible. Therefore the ordinary plateau hypothesis alone cannot force a box or a particular narrow geometry. This does NOT decide whether a **minimal counterexample plateau**, which would necessarily have |D⁺|=N−1, can exist; nor does it refute the original count lower or generic rank conjecture. It refutes only the proposed simple structural intermediate.

Run node check.js and compare JSON with control.json. The checker independently verifies complete small child/one-deletion boxes by full subset enumeration, macro positive body by full enumeration, every cross/internal class equality of the explicit 18-root stock, and its full positive count body and all 18 one-deletion bodies by the direct trace/path computation. No random sample is needed for this result.
