# Exact-score sharp aspect-count threshold: one reciprocal-axis ellipse aspect succeeds, two already fail

This sharpens the preceding c2_ellipse_score_projective_sphere_obstruction. Its three-aspect result excludes every nonzero homogeneous quadric; two aspects already obstruct exact sphere powers because the ONLY available quadric has the wrong rank. Exactly one fixed aspect admits true ordinary ball power scores after a simple affine embedding. The theorem concerns exact bilinear scores up to nonzero row/column scale, not merely incidence signs or low-bit sign embeddings.

## One fixed aspect is exactly realizable

For positive A,B fixed, the actual planar ellipse score is
        E_{(x,y),(s,t)}=A(s−x)²+B(t−y)²−1 .
Embed each row at p=(sqrt(A)x,sqrt(B)y,0) and query at real center c=(sqrt(A)s,sqrt(B)t,0) of squared radius one. Then its genuine ordinary 3D sphere power is exactly −E. This works for all centers/query cells and a fixed aspect, with actual ordinary equal-radius balls, not just equal signs.

## Two aspects: the only quadric is rank two

Use the preceding's constant-area family A>0, B=k/A, row coefficient vector
       R=(A,X,B,Y,C),  C=X²/(4A)+Y²/(4B)−1
with query feature (s²,s,t²,t,1). Suppose there are exactly two distinct positive A values A_1,A_2 with the independent X,Y center ranges (or each of their 5×5 finite grids from the earlier interpolation proof).

The entire elimination of C², CX, CY by highest polynomial degrees, followed by CA, CB, X², Y², XY and A/B times X/Y coefficients, requires only TWO distinct A values; see the explicit coefficient equations in the previous proof. Thus every homogeneous quadric vanishing on these two entire row strata must have the form q(A,B)=c_1 A²+c_2 AB+c_3 B². At its two distinct positive ratios ρ_i=A_i/B_i=A_i²/k it must vanish, so
            q = c (A−ρ_1 B)(A−ρ_2 B).
Conversely this vanishes on both strata. Every nonzero such form has rank exactly two (a product of two independent linear forms in the A,B plane, with determinant of its two-dimensional symmetric matrix negative) and the other three coordinates absent. The homogeneous quadric vanishing space is therefore exactly one-dimensional; it contains no nondegenerate rank-five form. Finite 5×5 grids suffice by the same degree-four bivariate interpolation.

The row coefficient span is full five-dimensional: otherwise the square of a nonzero linear equation vanishing on the rows would be a rank-one homogeneous quadric, but every nonzero such quadric has rank two. Choose query features spanning R⁵ (e.g. 3×3 planar grid). The exact score matrix then has rank five and five suitably independent query columns have five-dimensional row span. On those columns the row vectors are R_i L for some invertible actual ellipse-feature L, so the unique homogeneous quadric space still consists of rank-two forms under pullback; rank and this uniqueness are invariant under invertible linear maps and individual nonzero row scalings.

If the same scores on those columns, possibly with arbitrary nonzero row/column multipliers, came from genuine ordinary 3D ball powers, the five-column sphere factor matrix would have to be invertible by score rank five. The physical sphere row lift (p_x,p_y,p_z,||p||²,1) obeys
                   z_1²+z_2²+z_3²−z_4 z_5=0,
a nondegenerate rank-five homogeneous quadric. Its pullback through the invertible selected query factor gives a vanishing rank-five quadric for those very score rows. This contradicts the two-aspect rank-two-only space, and arbitrary nonzero row/column multiplication cannot remove the homogeneous rank obstruction.

Thus ONE fixed reciprocal-axis aspect is exactly realizable by actual ordinary spheres, while any family containing two distinct aspect ratios and the stated rich center/query grids is not exactly score-realizable. This is the sharp aspect-count threshold for these coefficient families. With only two strata one cannot infer the positive perturbation distance from the three-strata theorem: nondegenerate rank-five quadrics can approach degenerate rank-two forms under limits. No such two-aspect robust error radius is asserted, and sign-only realizations remain outside the obstruction.

## Exact replay

Run node check.js. It builds 50 actual constant-area ideal ellipse rows from A=1,2 and five-by-five center grids (integer-scaled features). Their homogeneous quadratic evaluation matrix has rank 14, so precisely one nonzero quadric direction remains. The replay verifies its explicit product (z_1−z_3)(z_1−4z_3) and exact symmetric matrix rank 2, extracts 14 independent row evaluations, and checks full row/query and actual score rank 5. It separately tests 225 exact planar-embedded ordinary ball powers for the one-aspect ellipse score. All arithmetic is exact integer/fraction-free rank calculation.
