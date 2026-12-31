# Exact compact-center guard-ball union; ordinary and all-cap safe omissions

## 1. Exact reachability with one new site

Let C,H be disjoint finite nonempty selected/excluded point sets in R^3, with H full-dimensional. Assume conv(C) meets the strict interior of conv(H). All physical labels are distinct. Define

    V_C = {center c : ||c-p||^2 <= ||c-h||^2 for every p in C, h in H}.

This is a closed polyhedron of linear distance-comparison constraints. A strict ball selecting exactly C on C union H exists iff some center satisfies *all* comparisons strictly, because then max_{p in C}||c-p|| < min_{h in H}||c-h||. If none exists, selecting C and any new site while excluding H is impossible, by restriction. In this case the reachable region below is empty.

Otherwise V_C is full-dimensional and bounded. More precisely, conditional on its nonemptiness, V_C has a nontrivial recession direction d iff all d·h <= d·p, equivalent to max_H d·h <= min_C d·p. The assumed convex-interior intersection rules this out: any nonzero d has strictly larger projection on some hull vertex than on that intersection point, which lies in conv(C). Conversely if conv(C) misses int conv(H), a nonzero weak separating direction exists by convex separation of the compact convex set and the open full-dimensional convex interior. This proves the stated characterization of boundedness in the nonempty case. The compact condition is essential; a selected point outside the excluded hull may be co-selected with arbitrarily distant points in an outward direction by a suitable strict separating affine halfspace and then an ordinary ball approximating it.

For each vertex v of V_C define the open ball

    G_v = { y : ||y-v||^2 < max_{p in C}||p-v||^2 }.

**Theorem.** For every new site y distinct from all labels of C and H, there exists an ordinary strict ball containing C union {y} and excluding H iff y belongs to the union of the finitely many G_v. This is an equality of *strict* reachable regions, not only a sufficient condition, and it requires no general position. No part of the theorem assumes all pairs or triples in a chosen finite stock are true traces.

Proof of necessity. Start with an ordinary strictly feasible center c for C union {y} versus H. If ||c-y||^2<||c-p||^2 for any p in C, the desired gap is already strictly positive. If not, y is at least as far from c as every p in C. Move the center on the segment c to y. At both endpoints y is strictly nearer than every h in H; the squared distance difference is affine in the center, so this remains strict along the segment. The continuous scalar difference ||center-y||^2-max_{p in C}||center-p||^2 starts nonnegative and is strictly negative at the endpoint y (distinctness). At a crossing into the negative region, all selected p are at most as distant as y and thus strictly nearer than all H. By continuity a slightly subsequent center c' retains all these p-vs-H strict inequalities and satisfies ||c'-y||^2<||c'-p||^2 for some fixed p in C. (If a strict gap already holds at c, take c'=c.) The affine function ||u-p||^2-||u-y||^2 is therefore strictly positive somewhere in V_C. Its maximum over the compact polytope is attained at a vertex v, where it is still strictly positive. Thus y lies in G_v.

Proof of sufficiency. If y lies in G_v, fix p in C with distance to v strictly greater than y's distance. Interpolate v a sufficiently small positive amount toward any strict feasible center c_0 for C versus H. All comparison inequalities become strict by linearity, and the fixed strictly positive gap persists by continuity. At that new center c', y is nearer than p, while every p is nearer than every h. One can choose an ordinary positive radius between max_C distance and min_H distance, strictly containing C and y and excluding H. Done.

**Sharp radial cutoff.** About any fixed origin o, the smallest closed radial threshold excluding *all* distinct co-selectable y with norm about o at least the threshold is

    R_C^*(o)=max_{v vertex V_C} (||v-o|| + max_{p in C}||v-p||).

The union is open, so its points have radius strictly below this maximum. Conversely the supremum of radii of any nonempty open ball is exactly its center distance plus radius, approached by points in the outward radial direction (and one can avoid finitely many labels). Thus the cutoff is sharp, including the equality boundary. In the empty reachable case we use cutoff zero. For one selected p inside conv(H), V_p is its ordinary bounded Voronoi polytope relative to H. A full-dimensional 3-polytope with f facets has at most 2f-4 vertices by Euler's formula (3v<=2e); here f<=|C|*|H|, in particular the singleton's guard union has at most 2|H|-4 balls. All vertices can be computed by intersecting triples of independent active comparison planes and checking every closed inequality. If this bounded polyhedron has vertices but no strict center, their average violates at least one strict inequality; conversely if strict feasibility exists, every inequality is strict at the average of *all* vertices (it cannot be tight at every vertex). Degenerate weak-only center polytopes are therefore not mistaken for strict feasibility.

## 2. Consequences for exact C5 omissions

For a safe four-subset F of a fixed core P, apply the theorem to each two-subset C of F with excluded H=P\C for which the convex-interior hypothesis holds. If each of the six hypotheses is satisfied and y avoids all six guard unions, F union {y} is an ordinary-ball-safe five. A pair already strictly infeasible has empty guard region. This is a finite exact geometric cut rather than an asymptotic sufficient-distance inequality. No inference about a new point within a guard ball is made unless all relevant extra exclusion constraints are also respected.

For p strictly interior to a core hull with vertex set H, the singleton guard theorem applies. If y is outside its guard union, no ordinary strict ball can select p and y while excluding H. A generalized exterior-ball or halfspace cap also cannot select p while excluding H, since the nonselected side is convex. Thus if there are three core strict-interior labels D forming an ordinary-safe triple on the core and two new labels y,z, each outside the singleton guard union of every p in D, then D union {y,z} is generalized-cap-safe: the nine mixed triples fail by a selected inner/far pair, and the sole pure triple fails by restriction and the same convex hull argument for an exterior cap. Six such guarded inner labels suffice by the ordinary six-site lemma (previous packet). The condition is sufficient, not necessary; in particular a triple involving two new labels may be infeasible even though individual co-selections are feasible. A useful equivalent finite certificate under inversion is obtained by applying the tests in any inverted physical chart and transferring the *generalized*-cap-safe set back. No ordinary-only catalogue is assumed inversion invariant.

The preceding interior additivity theorem also yields simple sufficient cardinality regimes. In an arbitrarily directioned sufficiently remote union with j strict core interior labels and m remote labels, every ordinary threshold-three trace contained in the union of the chosen internal and remote omission sets lies in one layer. Using the established H(N,3)=N-3 for 6<=N<=10 and H(N,3)=N-4 for 11<=N<=15 from the monograph (larger stocks inherit fixed-subset omissions), a safe five is guaranteed whenever (j,m) is coordinatewise at least one of (11,1),(6,2),(2,6),(1,11). For generalized caps use (11,1),(6,2),(2,7),(1,12). The two replacements 6->7 and 11->12 on the remote side follow by choosing a remote point as an external stereographic chart pole of the full remote stock, regarding every generalized cap triple excluding that pole as an ordinary-ball triple on the remaining points. More explicitly inversion centered at that point swaps the constant and quadratic coefficient; the origin-excluded strict sign is exactly the negative quadratic sign after inversion. The labels besides it form an ordinary 6- or 11-site stock and admit a safe 3- or 4-subset by the proved finite H values. Pure selected core triples cannot be exterior or halfspace caps since they omit the hull. These are scope-limited cardinality criteria under sufficiently large separation, not a guarantee for every 16-point stock.

## 3. Literal exact controls

`guard.py` works on the earlier literal twelve-core (88 strict ordinary triples; no safe five). It independently builds exact center polytope vertices from three plane intersections using primitive integer constraint rows and rational Cramer's rule; all other inequalities are checked exactly. It finds the six singleton guard banks for strict interior points, and 42 compact pair banks using direct strict interior segment certificates of conv(C) in conv(P\C). Among these 42 pair banks, 23 have no strict center, and their reachable region is correctly empty. For every valid bank all rational ball radii are squared distances to a farthest selected point. It obtains nontrivial exact sharp radial bound intervals via integer square-root floors (resolution 10^-6 for each square root). The largest upper endpoints over relevant safe sets and smallest such setwise upper endpoints are:

| certified safe-set bank | uniform upper endpoint | best one-set upper endpoint |
|---|---:|---:|
|13 robust safe fours (six compact pair guards each)|8.550250|2.829269|
|16 internal safe triples (three singleton guards each)|3161.399587|9.908200|

Compare earlier coarse radial bounds 760.713315 and 55156.559297 (best inner triple 162.984110). The new controls are precise finite guard regions with sharp radial suprema (the reported decimals are conservative rational upper endpoints; they are not asserted exact algebraic values). The script checks 219 specific additional rational points, including guard centers and points on simple toward/beyond directions, against an independent full ordinary strict score sign-cell oracle, accepting the desired fixed C union {y} sign pattern only if all required strict signs are jointly reachable. All 219 predictions match, 105 true. The full rational evidence is generated as `replay.json`; its SHA-256 is pinned in the manifest rather than storing a duplicate large note.

`boundary.py` gives an exact equality control: C={0}, H={(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)}. The Voronoi polytope has four vertices of squared norm 27/4, and all guard balls have that squared radius. The radial cutoff is exactly sqrt(27). At any outward vertex direction y=2v the guard union excludes the point, and strict ordinary pair feasibility independently rejects it; y=(1999/1000)v is accepted, while y=(2001/1000)v is rejected. All four radial endpoints are excluded. This ensures strict inequality is not confused with weak tangency.

`scan.py` is an explicit negative method control on the best known 16-point literal main7 stock (input `main7.json`). Its full generalized cap three-trace catalogue also has 208 triples and seven safe five-sets (in this special stock ordinary and generalized three-trace masks agree; this is not assumed universally). For every pair of labels treated as the two new sites, the remaining fourteen labels supply a core. It checks the singleton guard condition in the original chart and after inversion about the midpoint, quarter, and three-quarter points of the pair segment, at exact rational coordinates. Each chart has 120 pairs. The maximum number of guarded inner labels is 1,4,4,4 respectively. The complete core ordinary triple tests on all cases with at least three guarded labels are 0,5,6,5 respectively, with no safe five found by this condition. Thus it does *not* explain any of the seven existing omissions on these chart/pair choices; its sufficiency must not be read as necessity. The exact enumerated guard vertices and plane tests are:

| chart | total guard vertices | independent plane intersections tested |
|---|---:|---:|
| direct |5810|9856|
| midpoint |6104|52162|
| quarter |6424|51454|
| three-quarter |5958|52351|

All catalogues use only exact integer/Fraction arithmetic; the check knows the true main7 safe five bank independently and would reject any false claimed omission. No statement of a free H16 upper bound or a classification of arbitrary inversion centers follows.

Replay entries in the packet directory:

    python guard.py > replay.json
    python boundary.py > boundary.replay.json
    for i in 0 1 2 3; do python scan.py "$i" > "scan$i.json"; done

The helper dependencies from earlier packets are unchanged. Generated large results are reproducible and identified by manifest hashes. The literal guard theorem stands without search assumptions.
