# A3 crossing-component repair: a local sharp factor two and size-dependent global separation

## 1. Model and statements

Take a feasible strictly convex navigation graph in the all-ordered Euclidean length model of R19CL. Assume every bought residual chord is individually admissible (in the exact main chapter 19-length.tex sense); keep the forced nearest-neighbor edges F. Form the *proper-crossing graph* whose vertices are bought residual edges and whose adjacency means their straight segments cross properly.

A crossing component of size k consists of its k residual edges; let P_c be their union of endpoints, r_c=|P_c|, and W_c their total length. The following independent repairs can all be carried out simultaneously:
* k=1: keep the edge as it stands.
* k=2: replace the two crossing chords by the four perimeter sides of their endpoint quadrilateral. This pays all rows formerly paid at the four endpoints and costs less than 2 W_c.
* any k>=2: the Delaunay triangulation of P_c pays every ordered row formerly paid by an edge of the component, even for targets outside P_c. It costs at most (r_c-1)W_c <= (2k-1)W_c.

Consequently, if an individually admissible optimum A has a proper-crossing graph which is a matching plus isolated vertices, then C-W0<=2(A-W0). More generally the sum of the above component-specific charges gives a plane solution with no interactions between distinct components. This conclusion is conditional on the crossing structure of the selected admissible graph; the separate A-W0<=sqrt(2)(U-W0) theorem does not guarantee that structure.

The factor 2 for the two-edge local replacement is **sharp as a supremum** in the model that a repair uses only the same four endpoints and must preserve every row paid by the original crossing pair. Section 4 gives an actual six-site strictly convex family with both original chords individually admissible. This is not a claim that the full A3 global residual price is at least two, since outside helpers and already paid rows can reduce the price in the global problem.

## 2. Why different crossing components can be repaired independently

Let e be any chord of the global strict convex stock, not itself in a connected proper-crossing component C, and assume e crosses none of C's original edges. The line supporting e meets the stock's convex hull exactly in the segment e: both endpoints are extreme and no three are collinear. Every C edge therefore lies in one of the two closed halfplanes of that line, since an edge with endpoints on opposite open halfplanes would cross e properly. No C edge is wholly on the line except a possible identical edge, ruled out by e not belonging to C. Two edges in opposite closed halfplanes cannot cross properly, so connectedness of the proper-crossing graph C implies all its original edges lie in one common closed halfplane. Its complete endpoint set and every chord within that endpoint set consequently avoid crossing e.

Apply this to every original edge of a different crossing component D, and to every forced edge (which crosses no individually admissible original residual chord). Any new chord f among C's endpoints crosses none of those original edges. Now reverse the roles: if f is not an original edge of D, all endpoints of D lie on one closed side of f, hence no new chord on D's endpoints crosses f. If f is identical with an original edge of D, then it crosses none of D's original edges, so D is a singleton and its only replacement is the same chord. Duplicate purchases merely reduce cost. This explicitly includes shared hull attachment vertices and does not assume the component endpoint sets are disjoint. Every replacement chosen plane within its own component is therefore simultaneously compatible with all the other replacements and with F.

## 3. The component-local repairs and their prices

### Pair component

Write its cyclic endpoint order a,c,b,d, with old crossing chords ab,cd. Since cd is individually admissible, each row at source a formerly paid by b is paid by at least one of c,d. If its target t lies on the opposite arc of cd from a, use admissibility at (a,t). If t lies on the same arc as a, then b is on the opposite arc and admissibility at (b,t) gives an endpoint of cd strictly closer than b, which was already strictly closer than a. If t=c or d it is a direct new side. The same holds at source b. Interchange the roles of the diagonals to pay the original rows at c,d. The four perimeter sides therefore pay all original rows (not merely some assigned subset).

At the proper intersection o of ab and cd, the four strict triangle inequalities give
       |ac|+|cb|+|bd|+|da| < 2(|ab|+|cd|).
The four sides are plane and by Section 2 compatible with all other components. They need not be assumed individually admissible in advance; the final graph is plane and navigable, which itself implies individual admissibility by the main theorem.

### Arbitrary component

The full Euclidean Delaunay triangulation of its endpoint stock P_c serves all originally paid rows. For a source s and target t, the original helper u is also in P_c and |ut|<|st|. Thus t lies strictly outside s's Voronoi cell for the restricted stock P_c. This cell is the intersection of its facet halfspaces, so some true Voronoi-facet neighbor of s improves the row. Every Delaunay triangulation contains these true facet-neighbor edges, including at cocircular degeneracies; a nonunique choice of diagonal inside a cocircular Delaunay face does not remove them. This is the same strict external-query argument as the main admissibility proof. It is valid even if t is not one of the component endpoints. The endpoint stock is also strictly convex, hence the triangulation contains its perimeter and exactly r_c-3 internal diagonals.

The union of the component's original segments is connected because its proper-crossing graph is connected. Splitting at intersections gives a connected network of total length at most W_c. Any two of its endpoints can be joined by a simple network path of length at most W_c, so diam(P_c)<=W_c. For any unit direction u the projection of that connected network is a connected interval spanning the projection of P_c. Its width is at most the sum of the projected lengths of all original segments. Integrating over angle theta in [0,pi] gives
                perimeter(conv P_c) <= 2 W_c.
Indeed for any convex polygon its projection width is half the sum of the absolute projections of its perimeter edges, so the integral is precisely its perimeter; each original segment contributes integral twice its length. Hence the total Delaunay length is at most 2 W_c+(r_c-3)W_c. This proves the stated component-specific charge.

## 4. Local factor two is genuinely sharp, with admissible original chords

For small epsilon>0 put the following six sites in cyclic order p,a,c,b,q,d:
 p=(-1,1/2-epsilon^2), q=(1,1/2-epsilon^2), d=(0,1),
 a=(-epsilon,epsilon^2), c=(0,-epsilon^2), b=(epsilon,0).
At epsilon=0 the three bottom sites collapse to (0,0). For small positive epsilon, every triple with at most one bottom site is strictly positively oriented by the limiting quadrilateral p,0,q,d. Every triple containing two bottom sites and a third external site has positive leading determinant of order epsilon because the bottom x coordinates are increasing while their y differences are of order epsilon^2 and the external y coordinate has a strictly positive limit. The triple a,c,b has determinant exactly 3 epsilon^3>0. Thus all six are in strict convex position.

The two crossing chords are short ab and long cd. The following squared distances are exact:
 |ad|^2=1-epsilon^2+epsilon^4; |bd|^2=1+epsilon^2;
 |cd|^2=1+2epsilon^2+epsilon^4;
 |cp|^2=|cq|^2=5/4; |dp|^2=|dq|^2=5/4+epsilon^2+epsilon^4;
 |ap|^2=5/4-2epsilon-epsilon^2+4epsilon^4;
 |bp|^2=5/4+2epsilon+epsilon^4;
 |aq|^2=5/4+2epsilon-epsilon^2+4epsilon^4;
 |bq|^2=5/4-2epsilon+epsilon^4.
All inequalities used below are strict for small epsilon.

Both original chords are individually admissible on the whole six-site stock. For ab the opposite arcs are the singleton c and the three sites p,q,d. Toward c the shorter spokes ac,bc beat each external site; toward p,q,d the endpoint a,b,a respectively is closer than c by the distance formulas. For cd the opposite arcs are {a,p} and {b,q}. Toward a or b the endpoint c beats the opposite arc's sites (ac^2=epsilon^2+4epsilon^4, bc^2=epsilon^2+epsilon^4, ab^2=4epsilon^2+epsilon^4); toward p or q the endpoint c beats both opposite sites by the listed formulas and |pq|=2. Thus both pass every ordered opposite-arc test.

Consider preserving all rows paid by the two original chords, using only pairs among their four endpoints a,b,c,d. The old short ab pays b->d because |ad|<|bd|, whereas c does not improve that row because |cd|>|bd|. If ab is removed, this row forces bd among the remaining local pairs. The old long cd pays both d->p and d->q because |cp|<|dp| and |cq|<|dq|. If cd is removed, the first of these forces da (b fails by |bp|>|dp|), and the second forces db (a fails by |aq|>|dq|).

Every plane local replacement must omit one of the two original crossing diagonals. If it keeps cd, it must omit ab and thus buy bd, at cost at least |cd|+|bd|. If it omits cd, it must buy both da and db, at cost at least |da|+|db|. Both lower bounds tend to 2, while the old cost |ab|+|cd| tends to 1. By the always feasible perimeter repair, the new/old ratio tends exactly to 2. In particular no universal factor strictly less than two can be proved by a four-endpoint local uncrossing operation that preserves every paid row of the pair, even under individual admissibility and strict convexity.

## 5. Independent exact geometric replay

The BigInt rational replay independently builds 160 integer convex hull banks and 1,267 actual crossing-edge sets. It checks all 3,389 crossing components (including 584 pair components), 23,463 closed-halfplane exterior tests and 57,438 mutual internal-chord crossing tests, allowing shared vertices. On generic endpoint stocks without four cocircular sites it independently reconstructs 1,142 actual Delaunay component triangulations by strict empty-circle triangle tests; their 55,437 original paid rows, including external targets, all have improving triangulation neighbors. It verifies 2,838 exact outward-square-root length inequalities and tests all 10,927 paid rows of 554 individually admissible crossing pairs against the four perimeter sides. There are 14,352 exact strict convex triple orientation controls.

The seven sharp six-site families have epsilon=1/q for q=10,20,50,100,1000,10000,100000, with scaled integer coordinates. Both original chords pass their actual admissibility tests and the full local repair enumerator tests all 336 noncrossing four-endpoint masks (48 per bank). It separately checks the necessary long-edge arguments, not just the minimum found. At q=100000 the certified local cost ratio lies between 1.9999600005 and 1.9999800003. The analytic proof shows the exact limiting factor 2. This local proof does not discard outside sites from the navigation demands, but it intentionally restricts the replacement edge endpoints, as stated.
