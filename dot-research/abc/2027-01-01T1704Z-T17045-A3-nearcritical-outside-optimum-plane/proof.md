# A3 — near-critical ellipse localization of all actual optimum crossings to minor-axis tip neighborhoods

This supplement strengthens the geometric localization in `A3-near-critical-ellipse-admissibility-price`. The latter concerned **individually inadmissible chords** only. Here we characterize all source rows away from the shrinking tip bands, and deduce an actual global optimal-graph planarity statement on those vertices. We do not assert that crossings touching a tip band can all be cheaply repaired.

Let K=a²/b²=2+δ, 0<δ≤1/64, scale b=1, use unit-circle parameters (x,y) with actual ellipse coordinates (sqrt(K)x,y). Define the open tip bands

    B_δ = { (x,y) on unit circle : |y| >1−8δ }.

Call any actual stock vertex outside these bands ordinary, and any inside one a tip vertex.

For every finite distinct stock on this ellipse:
1. At every ordinary source s, the actual rim neighbors strictly navigate all ordered rows, and the helpers improving any particular target form one contiguous linear hull interval after deleting s.
2. Every compulsory nearest-neighbor edge that is not a rim side has both endpoints in the tip bands.
3. After compulsory edges have been paid, an ordinary source has either no residual rows or exactly one equivalent adjacent residual mark, just as in the previous full rim-navigation theorem; any helper paying that mark pays all its ordinary source rows.
4. In every unrestricted length-optimal graph G, the induced graph on the ordinary vertices is plane. More strongly, assign each unpaid residual row at a tip source to an actual bought edge that improves it, and one edge to the single residual mark at each ordinary active source. Any two optional edges to which only ordinary marks are assigned cannot cross. Thus every crossing pair in an optimum contains a compulsory nonrim tip-tip edge or an optional edge assigned to at least one genuine tip-source row.

These claims concern the original graph with all actual targets, not a separate subproblem after deleting tips.

## 1. A continuous valley detection lemma

From the preceding near-critical ellipse localization proof, if q≠t is any local minimum of the squared distance from t along the ellipse, then t is the other inward normal-chord endpoint of q, and κ(q)L(q)≤1. Its exact formulas and estimates in that lemma give, after possibly reflecting vertically,

    y_t<0,     |x_t|≤δ^(3/2),      |q−t|²≥4−7δ².

Moreover for **any** ellipse point z with |z−t|≥|q−t|, the same price localization algebra gives y_z>1−8δ: the proof there used only this inequality and the normal-minimum estimates, not whether z was a chord endpoint or witness. Thus every such z belongs to the tip band opposite t. In particular an ordinary target t cannot admit any nontrivial local minimum of its distance function along the ellipse (|x_t|≤δ^(3/2) would put it in the tiny tip), and its distance function has strict quasiconcavity along the cyclic interval after t. Indeed a violation by any three ordered points would furnish an interior local minimum on their closed subarc, as in the previous rim proof. This statement also holds for the continuous curve.

## 2. Every ordinary source has the full one-mark structure

Fix an ordinary source s and any other actual target t. Consider the open continuous improving set I={z on the ellipse : |z−t|<|s−t|}; it contains t and excludes s. If it were disconnected, select a component not containing t. Its boundary is on the equal-distance level (by continuity and openness), and an interior point has a strictly lower distance; the minimum on its closure is attained in the interior. This gives a nontrivial local minimum q with |q−t|<|s−t|. The detection lemma would force s into a tip band, contradiction. Hence I is connected, i.e. a single cyclic arc, and its discrete stock intersection is a contiguous linear interval in the order starting after the excluded s.

If neither rim neighbor of s strictly improves t, that target is not either rim neighbor (a direct neighbor always improves). On the closed arc between s's two rim neighbors containing s, not t, a minimum of distance to t occurs in its interior, because s has distance at most the two endpoints. This again gives a nontrivial q with |q−t|≤|s−t|, forcing s into a tip band. Contradiction. Thus every ordinary source has rim navigation, even if the whole stock does not.

Consider a compulsory edge uv that is not a rim side, forced because u is among nearest-other sites to v (ties allowed). Then the rim row u→v cannot be served: neither of u's two rim neighbors is v, and neither has distance strictly below u's nearest-other distance to v. Consequently u lies in a tip band by the preceding argument; the same local-minimum argument puts v in the opposite tiny tip. In particular every compulsory edge incident to an ordinary vertex is a rim side.

Now apply the exact one-mark proof from `A3-rim-navigation-exact-length-equality` at this source s only. It uses three premises, all proved here: forced incident edges are rim sides, every row can use at least one of the two rim neighbors, and the improving set excluding s is a linear interval. If both rim neighbors are forced there are no residual rows. If only v is forced and m is the other adjacent rim neighbor, then either v improves m (and by strict convex crossing-length inequalities all target rows), or the adjacent mark s→m is unpaid. In the latter case the improving sets of all unpaid rows contain m and exclude v, so are prefixes from the marked side. If helper h pays s→m, it pays every unpaid row whose target is no earlier than h by the prefix property. For earlier target t, the strict crossing of st and mh yields |st|+|mh|>|sm|+|th|, so |th|<|st|. Thus all unpaid rows are equivalent to the one adjacent mark. This is an exact active decomposition for ordinary sources.

## 3. Uncrossing the ordinary-assigned part of any optimum

In a true unrestricted length optimum, fix an assignment of one bought edge to each ordinary source's active mark, and assign every unpaid genuine row of each tip source to some actual bought edge serving it. Every positive-cost optional edge has at least one assigned item: otherwise remove it, leaving all compulsory edges and assigned rows/marks, a true strict navigator of smaller price.

Suppose two optional crossing edges have no assigned tip-source row. Their only assigned items are one or two ordinary endpoint marks, with the ordinary mark's helper-prefix property from Section 2. The exact local uncrossing case proof from `A3-rim-navigation-exact-length-equality` §3–4 now applies. Here is why no unverified global ordinary assumption is hidden in that reuse:

For crossing ac and bd with cyclic corners a,b,c,d (which themselves need not all be ordinary), write p=|ab|,q=|bc|,r=|cd|,s=|da|,x=|ac|,y=|bd|. Whenever a given endpoint is assigned, it is ordinary. Its orientation + or − has the same prefix acceptance, and the side-inequality table is purely strict convex geometry for its adjacent mark. E.g. a+ gives valid replacement ab and q<p; b− gives ab and s<p; all remaining entries hold symmetrically. The strict diagonal-pair inequalities x+y>p+r and x+y>q+s always hold.

The only uses of the target-centered circular quasiconcavity in the original local case proof are:
- if an assigned b has + and a+ forces q<p, we need y>min(q,p)=q to replace bd with bc;
- the reflected single/single case with assigned a−, b− giving s<p needs x>min(p,s)=s to replace ac with ad.

In each such use b or a, respectively, is an **assigned ordinary endpoint**, which by Section 1 is a target with full strict quasiconcavity on all other vertices, including any tip corners. Thus the same local strict cost improvement follows. The double/double orientation impossibilities and opposite-side pair replacement, and the double/single mixed-orientation replacement, need no other quasiconcavity. No assigned tip row is removed by the replacement. It keeps F and all other assigned items true, contradicting the unrestricted length optimum. Again the replacement need not be plane relative to the rest of the graph for this unrestricted-price contradiction.

Therefore the optional edges whose assignment is exclusively to ordinary marks are pairwise noncrossing. In particular any optional edge with two ordinary endpoints is in that class. A compulsory edge with an ordinary endpoint is a rim side, and no rim side crosses any chord. The full ordinary-vertex induced graph is thus plane. The stated general localization of crossings follows.

This proof does not restrict the true graph's allowed edges before optimization, nor claim that the induced ordinary graph navigates all its rows without its tip neighbors. It shows a mandatory geometric localization of the source of crossing economy near the exact ellipse threshold. The number of actual tip vertices can be arbitrarily large on a finite clustered stock, so this does not imply a uniform bound on crossing count or a plane residual ratio tending to one.

## 4. Native exact controls

The checker uses actual rational ellipse sample parameters, tests all ordinary target strict quasiconcavity triples and ordinary source improving intervals/rim rows, verifies every compulsory nonrim edge has two tip endpoints and all the ordinary one-mark helper equivalence. For each crossing pair with assignable ordinary endpoint marks, it independently searches all small side-subsets plus retained diagonals for a true cheaper noncrossing replacement of those marks, with exact outward rational square-root cost intervals. It does not restrict the unassigned corners to ordinary vertices.
