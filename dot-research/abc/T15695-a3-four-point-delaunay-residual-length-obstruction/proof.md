# A3: the Delaunay-only residual-length ratio is unbounded on four strict-GP points, even when the free optimum is plane

## Statement

Let U be the minimum total Euclidean length of a strictly navigating graph on a finite planar stock, C the minimum with plane straight-line drawing, D the minimum restricted to actual strong Delaunay edges. Let W_0 be the sum of distinct mandatory nearest-neighbor edges. Let W_T be the weight of the complete Euclidean MST.

For any 0<ε<1/10, take the four literal points
                     p=(0,0), q=(ε,0), z=(ε/3,ε²/5), t=(3ε/4,−1).
All six pair distances are distinct, no three sites are collinear, no four are cocircular. Then
                     W_0=W_T,
                     U=C=W_0+ε,
                     D=W_0+sqrt(1+9ε²/16).
Consequently
             (D−W_0)/(U−W_0) = (D−W_T)/(U−W_T)
                               = sqrt(ε^(−2)+9/16) →∞.
This is a fixed FOUR-point unbounded residual ratio with unique nearest neighbors, while plane restriction itself has no price. Four is the smallest nontrivial strict-GP size for such a Delaunay restriction loss (all pairs on at most three strict-GP points are strong Delaunay).

This does NOT claim D/U is unbounded at fixed n (indeed D/U→2 here), and does not contradict the existing A3 linear upper bound on C residual or the known unnormalized D/C linear laws. It isolates why the new Kruskal charge on original non-Delaunay *edge weight* cannot be turned into a constant or any n-dependent factor on the Delaunay-restricted residual by simply replacing those edges.

## Exact comparisons

The six squared distances in increasing order are
        pz: ε²/9+ε⁴/25,
        qz: 4ε²/9+ε⁴/25,
        pq: ε²,
        qt: 1+ε²/16,
        pt: 1+9ε²/16,
        zt: 1+(413/720)ε²+ε⁴/25.
Each consecutive gap is strictly positive at the stated scale. In particular zt²−pt²=ε²/90+ε⁴/25>0. Mandatory nearest-neighbor pairs are exactly M={pz,qz,qt}, by the unique nearest choices of all four sites. They already form a spanning tree. Since each mandatory nearest edge is the unique minimum edge of some singleton cut, every MST includes all three; hence W_0=W_T. The squared-distances also establish the no-tie condition. All four orientation determinants are nonzero: the triples p,q,z and p,q,t have opposite nonzero z/t heights, p,z,t has signed determinant −ε/3−3ε³/20, and q,z,t has signed determinant 2ε/3+ε³/20. Noncocircularity follows also from the incompatible circle requirements below, even with equality.

For the strict navigation row from p toward t, only q and t itself are closer to t than p is; z is strictly farther. Therefore some edge pq or pt is necessary beyond M. Their lengths satisfy ε<sqrt(1+9ε²/16), so U≥W_0+ε. The graph M∪{pq} really navigates: direct selected edge rows are immediate; for z→t choose q (qt<zt), for t→z choose q (qz<zt), for t→p choose q (pq<pt), and for p→t choose q (qt<pt). This covers the two absent unordered pairs zt and pt in both directions. It is plane: p,z,q form a triangle above the x-axis except the p-q side, and q-t lies on the lower side; no crossings or through-site incidence. Thus U=C=W_0+ε.

## Actual Delaunay restriction

Any circle through p,q has center (ε/2,y). Requiring the third site z strictly outside gives
            −2ε²/9+ε⁴/25−(2ε²/5)y>0,
         equivalently y<−5/9+ε²/10.
Requiring t outside gives
            1−3ε²/16+2y>0,
         equivalently y>−1/2+3ε²/32.
The second lower bound exceeds the first upper bound since their difference is 1/18−ε²/160>0. Thus pq has no empty circle, even allowing the other two sites on its boundary. In particular it is not strong Delaunay.

Mandatory nearest edges are strong Gabriel and hence strong Delaunay. Also pt is strong Gabriel: for the other site q, (q−p)·(q−t)=ε²/4>0; for z this diameter-ball dot value is 11ε²/180+ε⁴/25>0 (strict exterior). Therefore M∪{pt} is entirely strong Delaunay. It navigates: its now-absent unordered pairs pq and zt have strict two-way improvements via z and q respectively (qz<pq, pz<pq; qt<zt and qz<zt). On the other hand any D-restricted graph must include pt because the p→t row has just its two candidates and pq is absent. Thus D is exactly W_0+sqrt(1+9ε²/16), as claimed. The residual ratio diverges while the non-Gabriel original edge pq has length exactly ε and matches the Kruskal charging theorem's small bound.

## Verification and scope

The analytic formulas hold for every real ε in the interval. Native replay independently handles ten literal rational ε values including 10^−20, verifies all actual distance ranks, circle interval tests, plane segment pairs, navigation rows of both witnesses, strict p-t diameter ball, and exact rational squared residual ratio. No numerical near-tie decision. All points distinct, same n throughout. This negative theorem does not concern general C noncrossing loss, and does not assert a novelty priority against related prior four-point examples.