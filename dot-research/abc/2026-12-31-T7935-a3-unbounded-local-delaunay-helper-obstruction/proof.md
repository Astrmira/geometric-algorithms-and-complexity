# A3: a short true residual helper can be replaced by an arbitrarily long forced Delaunay helper

This is a limitation of the naive local Delaunay choice in a component / separator repair, not a lower bound on the plane optimum or on arbitrary ANN.

For any integer M≥1 consider the four real sites

    s=(0,0), q=(3/5,−M), h=(1,0), v=(1/2,1/(5M)),

in that cyclic order. Their integer-scaled coordinates (multiply by 10M) are

    (0,0), (6M,−10M²), (10M,0), (5M,2).

All cyclic triple orientations are strictly positive, so this is a true convex stock. The complete forced edge set is F={sv,hv,hq}; v has a harmless nearest tie between s and h. Indeed sv²=hv²=1/4+1/(25M²), sh²=1, and the squared distances from q to h,s,v respectively are

    M²+4/25, M²+9/25, M²+41/100+1/(25M²).

The only unpaid ordered row is s→q. Buying sh serves it, because |hq|<|sq|. All other rows are paid by the old rim edges (including q→s since |hs|=1<|qs|). The only alternate residual helper for this specific row is q itself, since

    q·v=3/10−1/5=1/10 < ||v||²/2.

Thus the unique unrestricted and plane optimum residual edge is the unit sh, of cost U−W₀=C−W₀=1.

However **sh is not a Delaunay edge of these four sites**, and is not even a weak edge at degeneracy. A shared Voronoi point for s,h would lie on x=1/2. Its halfplane constraints from v and q require respectively

    y ≤ −5M/8 + 1/(10M),
    y ≥ −M/2 + 3/(25M).

The lower bound exceeds the upper by M/8+1/(50M)>0. So there is no shared Voronoi point at all. The unique Delaunay diagonal is qv. Among the Delaunay neighbors of s only q improves the unpaid row s→q; v fails as above. Consequently every Delaunay-only repair (even if all F edges are installed for free) incurs the extra cost |sq|=sqrt(M²+9/25)>M. The ratio relative to the true residual optimum diverges.

All comparisons that matter are strict except the v-nearest tie. In each finite M instance small generic rational perturbation preserves the nearest choices of s,h,q (so both sv and hv remain forced), the Delaunay exclusion, the unpaid row and its two choices, the unique short optimum, strict convexity, and an arbitrarily close ratio; after uniform scaling this also gives all-distances-distinct integer stocks.

## Meaning for the crossing-component exchange approach

An original helper of length λ that improves an actual ordered target, even if the entire F+R problem is feasible and the optimum plane, does not imply the existence of an improving Delaunay neighbor of length O(λ) in a larger face/endpoint stock. The simple idea “first intersected short separator provides a helper within 2λ; now triangulate the entire face and preserve this local length bound” is invalid. Full Delaunay still supplies an improving neighbor, but it may be arbitrarily expensive relative to that original source bundle. The two-endpoint crossing-component optimization avoids this particular example because it triangulates the actual endpoint set of the single marked edge, not the whole stock. Larger components need a genuine total cost charging rule, where an expensive substitute may require charging other original edges, or a local exchange cover that never introduces it.

The executable audit normalizes through integer coordinates and verifies the full forced set, twelve ordered rows, two possible helper choices and exact squared ratio families. The analytic Voronoi inequalities prove the exclusion on the full unbounded family.
