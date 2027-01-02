# Exact direction feasibility for common no-four-cup cores

This closes the stronger multi-observation core realization question when **every observation has ordinary cup budget two edges**. It is not a claim about adding a further signed C-only restriction across all views, nor about individual larger cup budgets.

Let D be a nonempty finite set of orientation-preserving rotated planar observations with distinct direction angles. A stock must have distinct x projections in every observation, no four-point cup in any observation, and be jointly anchor-free (each observation's lower hull a single chord and both its extremes have actual three-point cup witnesses). If D contains an antipodal pair, such a nonempty stock is impossible. Otherwise count r positive runs in the circular order of D and -D as in multi-view-single-chord-direction-classification.md.

**Theorem:** A nonempty real common core with these two-edge cup budgets exists if and only if r<=3. Whenever it exists, a stock of just six actual labels suffices. In particular five equally spaced directions are impossible whereas any three non-antipodal directions are feasible (also any four non-antipodal directions). This is now a full endpoint-cup assertion for uniform budget two, rather than just the chord-only hull characterization.

Necessity is the earlier single-chord angular classification, since every jointly anchor-free stock must meet its chord condition in every observation. We prove sufficiency by a single stable six-point construction inside any suitable triangle.

## 1. Start with the chord-admissible triangle

By the earlier angular theorem choose an actual nondegenerate triangle, counterclockwise labeled A,B,C, in which every direction in D has distinct projections and uses some edge as its single lower chord. This uses only the angular chord feasibility r<=3.

Choose positive s and t with t=s^3 and s sufficiently small. Place three further points by cyclic barycentric coordinates,

    P_A=(1-s-t)A+sB+tC,
    P_B=(1-s-t)B+sC+tA,
    P_C=(1-s-t)C+sA+tB.

All three are strictly inside the triangle. They approach the respective distinct corners as s tends to zero. The parameters will be chosen uniformly for the finite direction set.

Consider any one of the observations for which the lower chord is the CCW edge A->B. Its projected extreme order is A leftmost, B rightmost, with C strictly between them. Write X for its scalar projection. Since

    X(P_C)-X(C) = -s(X(C)-X(A)) + t(X(B)-X(C)),

one has X(P_C)<X(C) for all sufficiently small s because t/s=s^2 tends to zero and both parenthetical differences are positive. By continuity near the distinct projected corners,

    A, P_A, P_C, C, P_B, B

is the strict x-coordinate order for all sufficiently small s. In detail, P_A is strictly after A and near it, both P_C and C are away from A,B and satisfy the just-proved strict inequality, and P_B is just before B. For observations whose lower edge is B->C or C->A, apply exactly the same argument with the cyclically permuted labels. Since D is finite, choose one s>0 small enough for all these strict projected orders, with t=s^3. This establishes actual distinct x projections in every observation.

## 2. Complete orientation control in the six-label order

The barycentric prescription is affine-covariant. Any CCW triangle is the image by a determinant-positive affine map of the reference triangle A=(0,0), B=(2,0), C=(1,1). Thus all ordered triple determinants, for the specified cyclic order just obtained (not necessarily the reference triangle's raw projected order after an arbitrary affine map), have the same sign as in this reference stock.

Index the reference six labels in the relevant order A,P_A,P_C,C,P_B,B as 0,1,2,3,4,5. Their coordinates are

    (0,0),
    (2s+t,t),
    (1-s+t,1-s-t),
    (1,1),
    (2-s-2t,s),
    (2,0).

Take 0<s<1/10 and t=s^3. The reference x order is strictly increasing. Its only three-point cups are exactly

    012, 013, 014, 023, 345.                            (2)

Here is an explicit verification by the middle label. If the middle is 1, its first label is 0 and the incoming slope is t/(2s+t), below each outgoing slope to 2 and 3 (both positive and greater than 0.89 for this parameter range). It is also below the outgoing slope to 4 precisely when s^2+st+t^2>t, which holds since t=s^3<s^2. Its outgoing slope to 5 is negative, giving cap. If the middle is 2, the turn 023 is cup because its first slope (1-s-t)/(1-s+t)<1 and its second slope (s+t)/(s-t)>1. The turn 123 is cap precisely when

    (1-s-2t)/(1-3s) > (s+t)/(s-t),

which upon cross multiplication is s^2+st+t^2>t. Outgoing slopes from 2 to 4,5 are negative whereas both incoming slopes to 2 are positive, so all those turns are cap. Every turn with middle 3 is cap because its height is the strict maximum, with positive incoming slopes and negative outgoing slopes. When the middle is 4, the final label is 5, with joining slope -s/(s+2t). With initial label 0 or 1 the incoming slope is positive (cap), with initial label 2 the incoming slope exceeds the outgoing slope precisely when

    (2s+t-1)/(1-3t) > -s/(s+2t),

again equivalent to s^2+st+t^2>t. With initial label 3, the strict inequality is reversed because cross multiplying the difference gives -2t<0:

    (s-1)/(1-s-2t) < -s/(s+2t).

This is the cup 345. The listed cases exhaust all ordered triples and all inequalities are strict; hence the actual stock is in planar general position and (2) is proved.

No two successive triples in any four-label subsequence can both belong to list (2): the first three starting with 01 would require a listed triple starting with the respective last pair 12,13,14, none of which exists; 023 would require a cup starting 23, also absent; and 345 has no later label. Thus there is no four-point cup. There is a true three-point starting cup 012 and true ending cup 345. These three-point and four-point claims transfer verbatim by the determinant-positive affine correspondence and by the established x order in each observation of D.

The lower hull of the whole stock remains exactly the parent triangle (all three new labels are strict interior). Each observation has its prescribed single edge as lower chord, inherited from the chosen triangle. Its endpoint cup witnesses from (2) ensure no a=2 endpoint anchors. There are no internal lower vertices in those observations, so the six-point stock is jointly anchor-free. This completes the sufficiency proof.

## 3. Concrete symmetric example and scope

For three observations separated by 120 degrees, take a real equilateral triangle with base horizontal. The same prescription is cyclically rotation-symmetric about its centroid. For example s=1/10,t=1/1000 gives the reference scaled coordinates

    (0,0),(201,1),(901,899),(1000,1000),(1898,100),(2000,0)

divided by 1000, with y subsequently multiplied by sqrt(3) to realize the equilateral triangle. Its horizontal turn list is (2), and cyclic rotation verifies the other two observations directly. The general affine construction above works for arbitrary finite D satisfying the angular criterion, not just the symmetric case.

No extra requirement concerning negative-only cups in each observation is imposed; orientation-preserving affine maps preserve ordered triple signs when the order is controlled, but do not preserve arbitrary signs of slopes. The contemporaneous saturated-six perpendicular example separately satisfies the relevant signed C-only and rotated constraints. For observations with larger indicated cup budgets, the present six-point stock has no full-length a_i-edge endpoint witness when a_i>2, so it does not settle that different realization problem. The result is exact for jointly anchor-free stocks with uniform two-edge cup bound, and derives no general Happy Ending cardinality theorem.
