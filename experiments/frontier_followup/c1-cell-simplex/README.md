# C1: actual feasible cells contain simultaneous volume proxies

This makes the [movable-rank theorem](../c1-movable-rank-inverse/README.md) unconditional on **any finite specified family of strict rational-height ball witnesses** with full-log band hardness. There is no assumption of a supplied simple uncertainty model, surface, or positive lower margin. The consequence is relative volume in each individual feasible cell, not an absolute isotropic displacement.

For N labels pᵢ with rational bit budget ≤N^A, prescribe any finite list of balls (possibly across many thresholds) with rational centers and rational squared radii of that bit budget, with all incidences strict. Enclose all labels strictly in a common rational box of polynomial bit length. Choose any common positive rational σ of polynomial bit length smaller than every absolute squared-power slack. This is possible independently of list length by elementary fixed-dimensional rational arithmetic. Use the following **convex safe cell** Kᵢ inside that box (closed box bounds):

* For an inside constraint with center z and squared radius r² impose ||u−z||² ≤ r²−σ.
* For an outside constraint impose ||pᵢ−z||² + 2(pᵢ−z)·(u−pᵢ) ≥ r²+σ.

The second expression is a lower bound for ||u−z||². Thus every simultaneous choice in these compact convex bodies preserves all signs, and each pᵢ is interior. If desired, impose inside constraints only on prescribed core members; keep all outsider constraints. This enlarges Kᵢ while preserving the one-sided conditions of the movable theorem. Volume below refers to **these** convex cells, not the full possibly disconnected incidence regions.

## Fixed format inside arbitrary complexity

Choose a maximum-volume tetrahedron Δᵢ with vertices in Kᵢ, by compactness. Its volume is positive. For any u∈Kᵢ all barycentric coordinates λⱼ of u relative to Δᵢ have |λⱼ|≤1: replacing vertex j by u multiplies volume by |λⱼ|. If g is the tetrahedron centroid, (4g+u)/5 has coordinates (1+λⱼ)/5≥0. Hence

    g+(Kᵢ−g)/5 ⊆ Δᵢ ⊆ Kᵢ,           vol(Δᵢ) ≥ vol(Kᵢ)/125.

The tetrahedra are not required to contain the nominal sites. A common tuple uses the same chosen tetrahedron per label, independently of its other members.

There is a maximizing choice with vertices of bounded algebraic degree and polynomial logarithmic height. For each i use twelve candidate coordinates X, then twelve competitor coordinates Y. Ask for X in Kᵢ⁴ with positive squared determinant and with no Y in Kᵢ⁴ having larger squared determinant. The total real dimension is 24 regardless of the number of constraints. In the projection construction of [rational §4](../c1-uniform-rational-meridians/README.md) the signs on lifting cells are fixed, so the existence of a **violating** Y is constant on each X-cell. Sample any feasible X-cell. The fixed projection depth, bounded input degree and polynomial bit lengths yield the stated bounds; no complexity bound on the number of constraints is needed. To use a rational bounded-format cell description, encode each chosen vertex coordinate by a defining polynomial and isolating interval of polynomial bit length, quantifying the bounded number of coordinates locally. Simple root separation follows by the bounded-degree height bound on differences of distinct roots. Equivalently retain the algebraic vertices as coefficients and insert these encodings into the simultaneous witness CAD. The sign-pattern proof permits this fixed format by quantifier elimination.

## Conclusion

Apply [movable rank §§2–3](../c1-movable-rank-inverse/README.md) with Uᵢ=Δᵢ and ρ=1 for all original hits, or fixed ρ>0 for designated cores. A hard band leaves a positive fraction of labels retaining logarithmic hardness on a 1−o(1) harmonic fraction of thresholds, and all but O(J^(−1/128)) of their 14-tuples have fixed nonzero determinant sign throughout the corresponding product of tetrahedra. Every such product has relative volume ≥125^(−14) in the product of the corresponding Kᵢ. The same sets are used for all tuples. At a single hard scale the mode-2 conclusion for 25-tuples needs no height assumption: existence of maximizing tetrahedra suffices there.

Strict rational-height balls can also be selected for every nonempty trace on polynomial-bit rational labels if only the abstract traces are given. Write a ball test as a||p||²+b·p+d<0 and require a>0. Enlarge or shrink first to strictness on the finite labels. Scale all strict inequalities, including a>0, to slack ≥1. The shortest vector in this nonempty closed polyhedron is the projection of zero onto the affine intersection of a basis of its active constraints: directions in that affine space are locally feasible in both signs. The projection uses at most five rational constraints and has polynomial bit height by Cramer's rule. Dividing by a gives rational center and squared radius, positive since the trace is nonempty. In this use the volume assertion applies to the **chosen** witnesses, not to an arbitrary prior geometric realization.

Even tiny or extremely thin cells have a constant volume fraction retained. This need not give a uniform Euclidean radius, and does not prove that the entire Kᵢ products have robust rank.
