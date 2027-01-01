# A4 conjecture: pairwise depth-matrix domination under free reprojection, and exact n≤5 theorem

## Conjecture (not proved in general)

For every finite positively weighted spatial stock with arbitrary hidden sites, there exists another stock with the **same labels and weights**, all sites strictly lower-visible, allowing their horizontal projections and heights to change, such that for every pair of distinct labels

    d_new(i,j) ≤ d_old(i,j),

where d is the minimum mass of a free containing downward halfspace. This is stronger than equality of the two global infima (arbitrary vs all-visible), stronger than unweighted shallow-pair count inequalities at each threshold, and stronger than merely improving the old maximum. It asks for simultaneous domination of the entire weighted pair-depth matrix while preserving label identity and masses. Its natural content is a convexification-by-representation principle for the full pair-depth geometry, despite changing realizable oriented matroid / regular triangulation constraints.

The earlier exact fixed-projection gap 45/83 versus 49/83 already proves that permitting horizontal reprojection is essential. The conjecture above is not a restatement of a proved result, and no general proof or counterexample is currently established.

## Theorem: all positive weights, n≤5

For at most five spatial labels of positive weights, the conjectured pairwise domination always holds, even if the original projected coordinates coincide or have other degeneracies.

We give a single explicit rational five-label template. Name its labels a,b,c,v,u, with the distinguished missing pair uv. All coordinates below are actual scaled integers:

    a=(0,0,0),   b=(20,20,-20),   c=(0,80,0),
    v=(80,0,0),  u=(5,10,-6).

The projected hull is triangle acv, b lies strictly inside it, and u lies strictly inside triangle abc. The lower hull faces are exactly

    abv, abu, acu, bcv, bcu.

There are no projected collinear triples and no lifted coplanar quadruples, directly verified by integer signed minors. These faces define a regular planar triangulation with all nine edges of K5 except uv. We will not rely only on triangulation existence; below are explicit strict cap witnesses.

In this template the projection of uv intersects exactly one projected edge between the other three labels: ab. At the crossing the lifted ab segment is strictly below uv. More specifically, on the unscaled coordinates a=(0,0,0), b=(1,1,-1), c=(0,4,0), v=(4,0,0), u=(1/4,1/2,-3/10), the uv parameter t=1/17 reaches x=y=8/17. The height of ab there is −8/17, while that of uv is −(3/10)(16/17)=−24/85, strictly higher. Thus any strict downward cap containing u,v must also include at least one of a,b.

Strict singleton witnesses and all nine strict pair-isolating witnesses use planes of the form z=(A x+B y+C)/D, D>0, in the scaled integer coordinates.

Singletons (prove all five sites are lower-visible):

    a: (-2,-2,9,2)
    b: (0,0,-26,2)
    c: (0,2,-120,2)
    v: (2,0,-120,2)
    u: (-2,0,-1,2)

Pairs other than uv:

    ab: (-2,-2,3,4)
    ac: (-4,0,4,2)
    av: (0,-4,14,2)
    au: (-2,-2,29,2)
    bc: (0,2,-56,2)
    bv: (2,0,-51,2)
    bu: (0,0,-6,2)
    cv: (2,2,-140,2)
    cu: (-4,2,-6,2)

Finally the strict cap tuple (0,-4,34,2) selects exactly {a,v,u}. The verifier checks all signs literally. Thus, if w_a≤min(w_b,w_c), the exact weighted depth of uv is w_u+w_v+w_a: the displayed cap attains this mass, and the lower crossing ab forces at least one of weights a,b.

Now take any original stock of five weighted labels. Its graph of pairs admitting an exact two-label downward cap is planar even under degeneracy: choose strict witnesses for all such edges; nearby generic projection perturbation preserves all their traces; two edges with projected crossing cannot both have exact pair caps because interpolated height orders at the crossing contradict. This prior D2-planarity theorem implies its graph cannot be K5. Choose a missing pair as labels u,v. Any original cap containing them includes at least one more label; hence old d(u,v)≥w_u+w_v+min_{other} w. Relabel the lightest of the three other original labels a, the remaining two b,c arbitrarily, and use the fixed template above with unchanged assigned weights. All other pairs have exact endpoint-only mass in the template and therefore cannot be deeper than their original values. The missing pair has exactly w_u+w_v+w_a≤old d(u,v). This proves the simultaneous domination.

For n≤4 take the subset of the template excluding u (or any smaller subset of those four). Every singleton remains strictly exposable and every pair already has an exact isolating witness; removing labels preserves these traces. Every original pair's weight is an unconditional lower bound, so domination follows directly. This proves all n≤5.

## Scope and relation to the fixed-projection result

The five-label hidden-vs-visible counterexample under fixed projection is fully compatible with this positive theorem: the explicit free-reprojection template can always replace a five-label stock without increasing any pair depth. A counterexample to the conjecture, if any, must use at least six labels. A count violation of the known all-visible shallow-pair upper bound by some hidden stock would immediately disprove the stronger matrix conjecture, but is not the only possible obstruction: simultaneous prescribed-weight pair traces could fail even when all shallow counts agree. In particular the conjecture is still open for arbitrary n and the unrestricted A4 constant is not solved here.
