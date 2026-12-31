# A3: the B+2M local Delaunay insertion length bound is genuinely sharp

This obstructs a tempting global constant improvement: merely replacing the main insertion lemma's B+2M by B+M while retaining its fixed-side/face-group Delaunay construction is not valid. It is a local marked-row obstruction, not a lower bound on the best arbitrary plane repair, nor on complete all-demand optimum.

## Actual physical family

Take 0<e≤1/10, δ=e², η=e³/4. In cyclic order use the seven planar points

    s=(-1,e),    c=(0,0),     u=(δ,−η),
    u'=(1−δ,−η), d=(1,0),     h=(2,2e),
    t=(1,3/(2e)+e).

All are strictly convex. Along the lower arc s,c,u,u',d,h slopes strictly increase: −e,−e/4,0,e/4,2e. The closing h→t→s turns are strictly positive because t_y≫e, and closing to c is also strict; equivalently the full sequence consists of the lower convex chain and the single higher upper vertex t. For a rational e the coordinates are rational and can be uniformly scaled to integers.

Take **fixed side cd** of length B=1. Take the two noncrossing incoming segments su and hu', which both properly cross the open segment cd. Their respective contacts have x-coordinate strictly between 0 and δ and between 1−δ and 1 (solve the linear y-interpolation), so the incoming segments are disjoint. Their max length

    M = max(|su|, |hu'|) = |hu'| → 1 as e→0.

The side cd is admissible on the full seven-site stock: for a lower target u or u', its near endpoint c or d is much closer than any of the three upper sources s,h,t. For upper target s, c is closer than either lower point; for h, d is closer than either lower point. For upper target t, d is closer than either lower point, as follows directly from the score differences below. Thus every cross-arc ordered admissibility comparison is strict.

Mark the row s→t on su. It is a real improving row. Use the equivalent score f_x=t·x−||x||²/2, larger means closer to t. The five relevant scores relative to c's score 0 are

    f_s=e²/2,
    f_c=0,
    f_d=1/2,
    f_h=3,
    f_u=5e²/8−3e⁴/4−e⁶/32 > e²/2.

The last strict inequality holds on the stated e range. Also f_u' <1/2, verifying upper-target admissibility at d. Thus the original incoming segment su really serves the marked row, and the fixed side endpoint d could replace it if geometric compatibility were ignored.

The local face group on the upper side of cd comprises s,h and the endpoints c,d. Its four points form a strict quadrilateral with cyclic order s,c,d,h. Its Delaunay triangulation excludes diagonal sd: the circumcenter of triangle scd is

    (1/2,1/e+e/2),

and the squared distance of h to this center minus the squared circumradius equals −2+2e²<0. Equivalently h lies strictly inside the circumcircle. The unique Delaunay diagonal is ch. The only Delaunay neighbors of s in this group are consequently c and h. Because f_c=0<f_s, the **only** Delaunay neighbor serving s→t is h.

Its length is

    |sh|=sqrt(9+e²) → 3 = lim(B+2M).

In particular |sh|>B+M for sufficiently small e, and for any fixed constant κ<2 it eventually exceeds B+κ M. The group consists of two genuine noncrossing incoming seeds and a globally admissible fixed side, and t is a true stock vertex outside the group. Thus the B+2M maximal useful edge in the particular Delaunay group insertion is asymptotically tight even with those conditions. It is not legitimate to replace that estimate by B+M in the old global proof.

The conclusion does not forbid other non-Delaunay local covers: e.g. d itself serves s→t. This points back to direct source-bundle side exchange rather than improving the estimate of the existing full-group triangulation.

## Exact verification

For rational e=1/N use an integer coordinate scale 4N³ (and 3/(2e) gives an integer after scaling). The verifier checks all 35 increasing cyclic triple orientations, both proper crossings with the fixed side, noncrossing of the incoming seeds, all actual opposite-arc admissibility rows, the marked progress and failed c-helper, and the exact incircle determinant sign giving the Delaunay diagonal. This is a fixed true family with a limit as e→0, not a sampled worst case claim.
