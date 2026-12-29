# Exterior-vertex triangular cluster classification and limiting tangent contacts

This reduces, but does not yet eliminate, the three-label noncollinear leading triangle collision stratum at an exterior hull vertex. Assume the center c lies outside the convex hull of the other limiting centers, their displacements from c span the plane (and hence lie in a common open halfplane), and the four outside physical labels may coalesce among themselves. Keep the bounded-ratio strict two-metric seven-site full-pair setting.

## 1. Only one angular type pattern up to cyclic relabeling

The preceding `c4-seven-exterior-vertex-quad.md` proved two larger general statements for every full-dimensional leading polygon:

* each external direction has exactly one strictly back-facing leading edge; the actual mixed orientations of its cyclic leading edges are negative except that edge positive, including every leading-parallel tie;
* if an external pair has nonuniform mixed orientation signs across the inner labels, every exterior limiting direction must be collinear.

Hence for the present planar-span case, all one-inner / two-exterior signs are uniform across the inner sites. Label the exterior sites 3,4,5,6 by increasing angular order around one inner site inside their common open halfplane; all these mixed signs are positive.

For a leading triangle, after a fixed orientation-preserving affine normalization to vertices (0,0),(1,0),(0,1), the weak direction sectors for the three possible unique back-facing edges (indexed by their respective opposite vertices) are

    S0: x<=0,y<=0,x+y<0;
    S1: x>0,y<=0,x+y>=0;
    S2: x<=0,y>0,x+y>=0.

These follow directly from the edge outward-normal signs. Between distinct sectors the cyclic cross signs det(S0,S1), det(S1,S2), det(S2,S0) are nonnegative, and equality requires antipodal directions (as seen directly from the explicit sector bounds). In the common open halfplane antipodal directions are impossible, so all three cyclic signs are strictly positive. Thus the external directions cannot occupy all three sectors, since that would violate their common open halfplane. Each occupied sector is a connected angular interval separated from the others, so in the sorted ray order the occupied sector indices form at most two contiguous blocks. The same facts hold if one or more labels have identical limiting directions, because the sectors themselves are disjoint and have angular gaps between them.

Use inner labels 0,1,2 in CCW order. Let H=(h3,h4,h5,h6) be the unique back-facing **cyclic edge** types, with h denoting edge h->h+1 modulo3 (rather than the opposite-vertex sector index above). For each external site, the preceding theorem fixes its three two-inner orientations by the cyclic angular order cut after h. Permit any H with at most two distinct types and at most one transition (a conservative relaxation of the possible sector order), all 16 four-exterior triple orientation words T, and the positive 012 triple. This is a complete overapproximation requiring no generic projection assumptions.

The integer crossing-graph replay `c4-seven-exterior-vertex-triangle-replay.py` checks all 336 words. It verifies 70 odd three-cycles and 263 odd five-cycles; only three words are bipartite:

    H=(0,0,1,1), T=0,
    H=(1,1,2,2), T=0,
    H=(2,2,0,0), T=0.

They are cyclic relabelings. Thus we may assume the first, where **all four outer triples are negative** in increasing angular order, and the first two exterior labels back-face edge 01 while the last two back-face edge 12. These are orientation-level survivors only, not proved geometrically feasible. The Python replay also reconstructs the full crossing graph color components. In the canonical word its unique large component has bipartition

    A: 03,04,05,15,23
    B: 06,14,24,25,26.

The exterior pair 35 crosses 46, making them a separate two-vertex component whose orientation can independently flip. All other listed components consist of isolated site-pair vertices. Owner names A,B are interchangeable by globally swapping the two metrics, but all pair assignments within the large component are forced.

## 2. General same-metric adjacent-label tangent necessity

Fix one limiting SPD metric Q and put c=0. For an exterior displacement d_r, the weak support vectors through c and r form the convex set

    K_r(Q) = { a : a dot d_r = Q(d_r),
                    a dot d_s <= Q(d_s) for all exterior centers s }.

Here Q(x)=x^TQx. For actual empty ellipses through an inner label and r, a is the negative outward quadratic gradient at that inner label, taken in the limit. If the actual gradients have a bounded subsequence, the limit a belongs to K_r(Q), has a dot d_r>0, and its direction belongs to the leading vertex's outward support cone (by other inner-site emptiness inequalities). If gradients diverge, normalize a to a unit vector v instead. Then v dot d_r=0 and v dot d_s<=0 for all s, hence v is a recession direction of K_r(Q) whenever the latter is nonempty. Its direction still belongs to the leading vertex normal cone.

Suppose two adjacent leading vertices i,j both have their pair to the same exterior label r owned by Q. Let e be their shared leading side's unit outward normal, and suppose e dot d_r>0, i.e. that side is strictly front-facing. Their two support-normal cones share exactly the ray of e, with all their other rays on opposite sides of the line spanned by e. If both limiting support vectors are finite, their convex segment crosses that line in a vector a still satisfying a dot d_r=Q(d_r)>0, so the intersection is on the **positive** e ray. It is still in K_r(Q). If exactly one is unbounded, its normalized recession ray can instead be added with a suitable nonnegative coefficient to the finite support vector, producing the same positive-e intersection at a finite coefficient. Both recession cases cannot occur simultaneously: the respective vertex cones meet only along e, not perpendicular to d_r, so they would require opposite recession rays perpendicular to d_r. Their joint inequalities v dot d_s<=0 and −v dot d_s<=0 would force all exterior vectors collinear, contrary to the present planar-span assumption.

Thus K_r(Q) contains a positive multiple of e. Geometrically there exists a weak empty Q-ellipse through c,r tangent at c to the inner edge direction, with outward support normal e in the original cluster sign convention. Algebraically the unique multiplier is the contact ratio

    tau = Q(d_r)/(e dot d_r)
        = min_{s: e dot d_s>0} Q(d_s)/(e dot d_s).

This is explicit, exact, and allows ties or coincident exterior labels. It is a necessary geometric restriction, not sufficient by itself to construct a finite strict cover.

## 3. Four tangent anchors of the unique surviving word

In the canonical surviving word H=(0,0,1,1), the forced large component gives the following same-owner adjacent inner pairs with strictly front-facing shared edges:

| Exterior label | Forced owner | Two inner vertices | Tangent leading edge |
|---|---|---|---|
| 3 | A | 0,2 | 20 |
| 4 | B | 1,2 | 12 |
| 5 | A | 0,1 | 01 |
| 6 | B | 0,2 | 20 |

Therefore at limiting c there must be four tangent empty ellipses: metric A's tangent to edge20 contacting r3 and tangent to edge01 contacting r5; metric B's tangent to edge12 contacting r4 and tangent to edge20 contacting r6. The same leading tangent edge20 is shared by the two metrics but their outer contacts differ as physical labels (the centers could still coincide if the corresponding directions allow it). At the other two tangent directions the chosen metric also differs. The remaining exterior crossings require opposite owners for exterior diagonals 35 and 46.

These four exact limiting contact-minimization inequalities plus the unique orientation graph are a compact candidate for further physical geometry or exact optimization. They do not close the global critical ratio, and this note has not yet ruled out the unique triangular cluster pattern. Clusters with nested duplicate labels, leading collinear shapes, all exterior rays collinear, and two-site collisions remain additional degeneration strata.

The replay summary `c4-seven-exterior-vertex-triangle-result.json` includes the three surviving word components and SHA-256 of all deterministic cycle witness records. A separate JavaScript scan found the identical three residual words and canonical major component.
