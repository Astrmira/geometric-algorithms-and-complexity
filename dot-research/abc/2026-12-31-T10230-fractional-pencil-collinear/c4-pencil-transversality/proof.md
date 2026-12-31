# Projective pencil centers of conic shape indices: complete transversality classification

## Result

Consider the trace-one physical SPD shape disk for unrestricted planar ellipse pair selectors, in the projective plane of real symmetric 2x2 matrices. For each nondegenerate conic atom C (ellipse, parabola or hyperbola), its exact necessary/sufficient retained guarded-pair scalar shape index determines a projective pencil of straight shape lines, with a unique projective center c(C). We classify these centers and all failures of pairwise scalar transversality:

* Ellipse center is its unique physical SPD shape which becomes round in its unit-circle normalization. Two ellipse centers coincide iff the ellipses are homothetic/translated (same affine circle chart up to a similarity).
* Parabola center is the rank-one shape whose kernel is the parabola's axis direction. Two parabola centers coincide iff their axes are parallel.
* Hyperbola center is the indefinite quadratic form whose two null directions are its asymptote directions. Two hyperbola centers coincide iff their unordered two asymptote directions agree, irrespective of the hyperbola's product sign.
* Centers of different types cannot coincide (their projective signature/rank distinguishes them).
* For two DISTINCT pencil centers, their actual scalar index differentials on the open trace-one SPD plane are linearly independent at every common regular shape point EXCEPT precisely the intersection with their projective connecting line. At common-center families, both scalar index differentials are dependent everywhere that they are defined (they are same pencil coordinates up to reparameterization).
* On any fixed compact shape subset avoiding those finite singular centers and connecting lines, every pair of distinct-pencil indices has an exact uniform transverse two-strip volume bound: shape-area of its simultaneous preimages of scalar intervals A,B is at most C|A||B|, with circular arc interpretation where needed.

Thus the common-index family classification from C4 is exactly the grouping of same-center projective pencils, and all other pairwise degeneracies of the nonlinear physical scalar indices are explicitly one-dimensional algebraic loci. This is a statement about scalar index geometry, NOT physical full-outsider compatibility or exact multi-family transport. In particular opposite-sign hyperbola atoms share a center/index while their true physical selector sets can be sign-exclusive, as independently proved.

The result is useful for a future nonlinear extension of the affine stochastic transport theorem: on compact regular shape regions the needed pairwise transverse strip bound already holds. Global color/availability geometry, arbitrary boundary/singular mass regularization and correlated distinct-index stock processes still require their own treatment.

## 1. Projective shape pencils

Let V=Sym_2(R), real dimension three, with projective plane P(V). Physical normalized SPD shapes form the open two-dimensional affine trace-one disk (its closure is PSD of trace one). Positive scale does not change any of the indices. For a fixed invertible 2x2 matrix A giving a canonical conic chart after translation, set T=A^T Q A. The three linear functionals T11,T12,T22 on V are independent (congruence invertible).

The exact previously proved conic scalar index formulas in canonical parameters are:
ellipse: doubled larger-axis angle of T, given by arg(T11-T22,2T12) in circular turns, with T round excluded;
parabola: -T12/T22, with T22>0 on SPD;
hyperbola (log parameter): (1/2)log(T22/T11), with positive T11,T22 on SPD.

In each case take two independent linear forms (u,v) on V:
ellipse (T11-T22,2T12),
parabola (-T12,T22),
hyperbola (T22,T11).
Their common kernel is a unique projective point c. The projective ratio [u(Q):v(Q)] defines a pencil on P(V) minus c; each level is the projective line through c defined by a linear combination of u and v. The ellipse's actual larger-axis circular index distinguishes opposite anisotropy-ray orientations, so its actual level may be just the appropriate half of that projective line in the SPD trace plane. The derivative and tangent to its level curve are still the same pencil geometry locally. The parabola ratio and hyperbola log ratio likewise are smooth local scalar recalibrations of the ratio on their SPD domains, with nonzero derivative of the recalibration. Thus all actual indices are smooth submersions wherever defined, and their level tangent is the line of this pencil.

Changing canonical chart or common index calibration does not change the pencil center: equivalently it is the unique projective common zero of the two defining linear forms. Verification also follows directly from the physical descriptions below.

## 2. Physical classifications

Ellipse C is x=o+A z, |z|=1. The center equations T11=T22 and T12=0 give T proportional to I, hence Q proportional to A^(-T) A^(-1)=(A A^T)^(-1). This physical definite ray is precisely the round-in-that-chart shape. Two such rays coincide iff the ellipse shape matrices A A^T are positive proportional, which is exactly the homothetic ellipse condition (translations irrelevant). Conversely homothetic ellipses admit a shared affine circular chart up to scale/rotation; their doubled-axis indices differ at most by the fixed circular reference transformation, as established in the previous common-index theorem.

Parabola C=x0+A(t,t²). Write columns a,b of A. The center equations T12=T22=0 give T proportional to [[1,0],[0,0]]. Thus physical Q proportional to A^(-T) e1 e1^T A^(-1), rank one, with one-dimensional kernel span(A e2)=span b, the physical parabola axis direction. A symmetric rank-one form's projective ray is uniquely determined by its kernel line (up to scale; choose nonnegative representative). Thus two parabolas have the same center iff axis directions parallel. This is exactly the setup of the prior common scalar calibration u_i=a_i t+b_i/2 in a common graph chart.

Hyperbola C=x0+A(t,1/t) (one retained branch as guaranteed by convexity). The center equations T11=T22=0 give T proportional to [[0,1],[1,0]]. Its physical form is indefinite with precisely two null lines A e1 and A e2, the two asymptote directions. An indefinite binary quadratic's projective ray is uniquely determined by its unordered pair of distinct null lines: choose linear factors vanishing on each line; their product defines the same degree-two form up to scalar. Hence two hyperbolas have the same center iff their unordered asymptote directions agree. Reflecting one canonical axis or changing product sign changes the sign of the representative but not its projective center. In the shared asymptote chart (x-a_i)(y-b_i)=c_i the common calibrated parameter u_i=log|x-a_i|-(1/2)log|c_i| yields the same necessary scalar diagonal ratio for either sign product; true physical preferred rank-one axes may nevertheless differ. This is the exact distinction exploited by the earlier genuine opposite-sign and three-atom pressure results.

Different types cannot have the same projective center: the first is definite, second rank one, third indefinite; multiplying by any nonzero real scalar does not change these rank/definiteness distinctions. The classification is independent of arbitrary translations and individual canonical parametrizations.

## 3. Exact transversality locus

At a projective shape Q not equal to the relevant center c, the line through c and Q is well-defined. Its projective tangent is the kernel of the index differential. To verify the differential is nonzero on the actual trace-one shape plane, write the differential covector of the ratio/angle up to nonzero scalar as v(Q) du-u(Q) dv (sign convention immaterial). The two linear forms are independent, their values at Q not both zero, so this covector is not identically zero on V. It annihilates Q itself. If it vanished on the trace-zero tangent plane, it would be proportional to trace; evaluating at trace-one Q forces that proportionality constant zero, contradiction. This gives exact regularity for a ratio in its SPD domain, the log ratio by chain rule, and the angular index in any local angular lift. Its kernel within the trace-one tangent is precisely the tangent to that level-pencilled line/ray.

For two centers c,d, if c=d the two level tangent lines at Q coincide, hence differentials dependent (equivalently their two linear spanning forms are different bases of the same annihilator of the center, giving a fixed projective ratio change and actual local scalar recalibration).

If c≠d, the two projective level lines are span(c,Q) and span(d,Q). They coincide precisely when c,d,Q lie on a common projective line, that is Q lies in the projective join span(c,d). Otherwise, two different straight lines through the same affine trace-one point have different tangent directions in its two-dimensional affine plane, and their nonzero covectors are independent. Thus the exact degeneracy set is the physical part of that join, intersected with the common regular domain. In affine matrix coordinates it is an ordinary line (or empty if the join is the trace-zero projective line at infinity). Its planar area is zero. An ellipse center itself is a singular angular index point; parabolic rank-one and hyperbolic indefinite centers are outside the open SPD domain, so no other SPD singularities occur. For any finite family, outside the finite collection of those SPD index singularities and distinct-center pair joins, every pair of DIFFERENT center groups has independent scalar gradients.

This is a sharp equality: points on the join (where indices defined) are actually dependent, not merely a sufficient obstruction. The native checker includes thousands of forced SPD midpoints between distinct ellipse shape centers, lying precisely on their joins, with exact nonzero single gradients and zero two-gradient determinant.

## 4. Uniform two-strip measure bound on compact regular regions

Let K be any compact subset of the open trace-one SPD disk avoiding the singular points and the joining line of a given two distinct center groups. Their actual two-index map F(Q)=(I_1(Q),I_2(Q)) is a smooth local diffeomorphism near every Q in K by §3 (use local angular lifts for circular coordinates). By the inverse function theorem cover K by finitely many chart neighborhoods U_l on each of which this map is injective in local lifted coordinates, with derivative determinant magnitude bounded below by d_l>0 on a sufficiently small compact refinement. This is possible by continuity and compactness, and index values of angular charts can be kept within an arc shorter than a full period. Change of variables on each such neighborhood gives

    area {Q in K intersect U_l:
                  I_1(Q) in A, I_2(Q) in B}
        <= (1/d_l) |A| |B|

for scalar intervals or arcs A,B, interpreting their intersections with the lifted angular charts. If necessary an arc crossing the chart's cut is split into at most two lifted pieces; total measure in one periodic chart is at most its arc length, or use a fixed constant factor. Sum finitely many neighborhoods (overlaps only increase the upper) to obtain the claimed bound. Shape area is ordinary Lebesgue area in any fixed affine trace-one chart; all coordinate Jacobian constants may be absorbed into C. For bounded shape density multiply by its supremum. No uniform constant is asserted as K approaches a join or a singular round center, as expected.

This theorem supplies exactly the nonlinear analogue of the affine rank-two volume bound used in c4_stochastic_affine_foliation_unmarked_full_final, on stable regions of the actual conic index maps. It does not alone permit applying the stochastic theorem globally: marginal density regularization under nonlinear pencils, possible limiting measure support on singular centers/PSD boundary, shape-mark real-selector constraints and joint local-process dependence must be addressed separately.

## Native controls

Exact rational standard-library checker generates 258 pencils from invertible rational canonical chart matrices across all three types, verifies their kernel rank/signature/physical null conditions, compares exact two-index derivative determinant vanishing with projective center-join membership in 11,163 random normalized SPD trials (including 26 distinct-center collinear and 58 same-center cases), and independently forces 3,648 genuine SPD midpoints of distinct ellipse centers and verifies dependent but individually nonzero index gradients. Replay python check.py -> MATCH 258 11163 26 58 3648. Proof of classification and nonlinear strip bound is algebraic and differential as above, not inferred from sampling.

Dependencies: c4_conic_atom_leading_decomposition_final/proof.md (exact guarded scalar window formulas), c4_common_index_multi_atom_exact_constant_final/proof.md (common calibrated families), c4_opposite_hyperbola_index_obstruction_final/proof.md and c4_three_atom_physical_pressure_strict_lp_final/proof.md (same-center necessary index does not imply full selector compatibility).
