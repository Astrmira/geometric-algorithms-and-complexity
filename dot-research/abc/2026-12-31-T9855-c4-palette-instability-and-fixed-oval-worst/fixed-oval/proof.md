# Every fixed positively curved C³ oval has quadratic worst-case pair-palette size

## Theorem

For any fixed compact strictly convex planar oval Γ with regular C³ boundary and strictly positive curvature, let E(P) be its ordinary free-SPD strict pair palette as in c4_positive_curvature_oval_power_final/proof.md. Then

    sup_{P⊂Γ, |P|=n} E(P) = Θ_Γ(n²).

This is a deterministic worst-case statement about a **single fixed oval**, not a stochastic statement under a density law. It applies even to genuinely nonelliptic real-analytic or C³ ovals. For nonellipses a stronger finite obstruction is constructed: for any k≥2, in a stock of 6k points there are k² designated cross-arc pairs, and no SPD shape can simultaneously realize three of these pairs. Thus E≥ceil(k²/2). For ellipses the circular guarded-sum construction gives a similar quadratic bound. The already proved random iid order 6/5 is fully compatible with this adversarial very-small-guard-gap result.

## 1. A full-rank macro rectangle on any nonellipse

Use the curvature-rank lemma of c4_positive_curvature_oval_power_final/proof.md §6. For nonellipse Γ there exist small separated arclength intervals I,J with the symmetric matrix coefficient

    L(p,q)=s(p,q) e e^T + e n^T+n e^T,

where e is the unit chord direction, n its unit normal, and s is the sum of the endpoint tangent ratios. In the three-dimensional vector space Sym_2,

    det(L,L_p,L_pp)≠0,   det(L,L_q,L_qq)≠0

throughout I×J, after shrinking around the guaranteed rank point. Here ∂p,∂q are arclength directions and L is C². We only need these two ranks, though the base lemma also gives the first joint rank. All chords have length bounded below uniformly. For trace-one SPD shapes Q, exact selector equalization and the earlier necessary strip theorem give

    |tr(Q L(p,q))| ≤ C h

whenever both adjacent gaps at each selected endpoint are at most h and the actual four nearby guards are outsiders. The constant C is uniform over the fixed separated rectangle and all trace-normalized SPD shapes (no bounded eccentricity assumption).

## 2. Generic finite rectangles have no three concurrent pair forms

Fix integers k≥2. Consider the open parameter product of k distinct labelled p_i in I and k distinct labelled q_j in J, and the k² forms L_ij=L(p_i,q_j). We prove there is a choice of these actual centers for which **every triple of distinct pair forms is linearly independent**, despite the fact that the k² forms depend on only 2k scalar parameters.

First, for any two distinct pair indices (i,j) and (i',j'), the proportional-form locus is closed and has empty interior in the parameter product. If proportionality held on an open box, choose a coordinate endpoint appearing in one pair but not the other. Fix all remaining variables inside that box; the second L stays a fixed nonzero vector while the first L remains in its one-dimensional span as its unique endpoint varies in an open interval. It and its first derivative would then be linearly dependent, contradicting the corresponding nonzero determinant in §1. Nonzeroness of L is automatic from its off-diagonal coefficient in the chord frame.

Now take any triple of distinct bipartite pair edges. Their three-edge simple bipartite graph has a vertex of degree one: otherwise every participating vertex would have degree≥2, and the sum of degrees six would imply at most three vertices, which cannot support three distinct bipartite edges. Relabel so a degree-one endpoint occurs in the third pair. This endpoint is a parameter appearing in neither of the first two forms. Suppose determinant(L_1,L_2,L_3)=0 held throughout some nonempty open box in the full center parameter space. By the preceding open-dense two-form independence, fix all parameters except this unique endpoint at values in the box with L_1,L_2 independent. Then varying that endpoint in its open interval leaves L_1,L_2 fixed and forces L_3 to lie in their fixed two-dimensional span. Both of its first and second derivatives in this variable lie in the same span by C² regularity. Contradiction to det(L,L_p,L_pp) or det(L,L_q,L_qq) from §1. Therefore the zero determinant locus of each triple is closed with empty interior.

Only finitely many triples occur for each k. A finite intersection of their open dense complements is nonempty (indeed dense in the configuration product). Choose centers there. This elementary argument handles triples sharing endpoints and does not assume their line coefficients are independently chosen random vectors; even the shared-grid dependency of k² forms is explicit.

## 3. Compact trace-normalized exclusion and actual guard stock

For any distinct triple τ of these forms, consider the compact trace-one PSD disk K={Q⪰0, tr Q=1}. Since the forms are linearly independent in Sym_2, the continuous function

    max_(L∈τ) |tr(Q L)|

is positive everywhere on K: simultaneous vanishing of the three independent linear functionals would imply Q=0, impossible at trace one. Its minimum η_τ is therefore positive. Take η=min_τ η_τ>0 across the finitely many triples (dependent on k and center choices, no asymptotic uniform lower needed).

At each of the 2k fixed actual curve points place two actual guard points at distinct arclength displacements ±h on Γ (or smaller positive displacements), one on either side. Choose h>0 sufficiently small so all 6k vertices are distinct, lie in the appropriate enlarged arcs, the guards are actual immediate neighbors of their center, and h<η/(2C) with C from §1. For each cross-arc center pair p_i,q_j, both endpoint neighboring gaps are ≤h, all four guards are outsiders on the correct side, and the necessary strip applies. If a trace-normalized SPD shape could simultaneously select three distinct cross pairs using its respective request-specific affine coefficients, all three |tr(Q L)| would be ≤C h<η, contradicting the compact trace-one triple bound. Thus every common shape covers at most two of the k² prescribed actual physical requests, and at least ceil(k²/2) shapes are required by the full stock.

There is no lower bound on those adversarial guard gaps, no numerical tolerance argument, and no assumption that a physically selected pair has its original chosen endpoints on the same ellipse boundary without equalization. All those aspects are handled by the exact necessary strip theorem. Shapes arbitrarily close to singularity remain within the compact exclusion argument.

This proves E(P)≥n²/72 for n=6k up to integer rounding. For arbitrary larger n choose k=floor(n/6) and add distinct arbitrary Γ points; inclusion monotonicity gives the same Ω(n²) order. The general trivial upper E≤binom(n,2) follows by taking one sufficiently thin actual ellipse for each pair (or the prior rank-one-nearby SPD selector theorem).

## 4. Conic case

For an ellipse, apply an invertible affine map to its unit-circle image; shape selection and cost are affine invariant. Choose m quasi-uniform circle centers with all distinct unordered pair sums by arbitrarily small generic displacements from a uniform grid. Add tiny guards on both sides of each center, as in c4_full_palette_discontinuity_conic_stock_final/proof.md §1, without any perturbation of the conic itself. Their m(m−1)/2 middle-pair feasible doubled-axis windows are mutually disjoint by choosing guard widths smaller than the minimum sum separation. Each requires a separate actual nonround shape, so E=Ω(n²) for n=3m. Add points as needed by monotonicity. This completes the all-fixed-oval theorem.

## Scope

The new nonellipse lower is a generic physical finite-grid determinant obstruction leveraging the earlier curvature rank; it does not follow just by taking an arbitrary near-conic finite stock. The upper is the trivial pairwise palette. No claim is made that the quadratic leading constant is optimal, that guard widths are typical under iid sampling, or that the previously proposed analytic nonconic random log-factor saving is proved/refuted. The theorem highlights the enormous separation between deterministic adversarial stocks and iid 6/5 power even on the same fixed nonconic oval.
