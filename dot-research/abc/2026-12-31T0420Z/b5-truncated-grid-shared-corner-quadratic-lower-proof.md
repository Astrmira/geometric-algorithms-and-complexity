# Exact truncated-grid rim demand with shared corner ports: a larger quadratic lower family

## 1. Statement

Fix m>=2 and 1<=s,t<=floor(m/2). There is an explicit bipartite old demand on n=4m-s-t distinct terminals with prescribed cyclic disk-boundary order for which, in the actual matched-polar model even allowing arbitrary hidden comparisons and arbitrary direct old-wire permissions, the exact minimum paid count is

    p = m^2 - s(s+1)/2 - t(t+1)/2.

The old projection is the exact continuous pair-sum system. The actual construction requires no direct wires: truncate the northwest and southeast corners of a square grid and share old source/sink ports on the new diagonal sides. The lower bound uses distinct same-family signed paths and alternating row/column endpoints, without presupposing a grid-like optimal drawing.

In particular m=2r,s=t=r gives n=6r and p=3r^2-r=n^2/12-n/6, improving the usual four-side fixed-rim grid coefficient 1/16 to 1/12. The existing current-main R19FP free-placement quadratic order is prior work; Section 6 describes its existing subdivided-prism frame applied to the new truncated family, not an unqualified transfer of the rim bound.

## 2. Actual grid, domain, and count

Plane coordinates are (x,y)=(column,row), with y increasing downward. Begin with integer indices i,j=1,...,m, retaining hidden grid locations (j,i) precisely when

    s+2 <= i+j <= 2m-t.

Use one actual matched pair at each retained location, negative orientation pole (j-epsilon,i-epsilon), positive pole (j+epsilon,i+epsilon), with fixed 0<epsilon<1/4. Join them by the matching segment. Between adjacent retained locations add eastward and southward comparisons from the positive pole of the earlier location to the negative pole of the later location. They enforce z_earlier<=z_later.

The row source of row i is:
* ordinary L_i=(0,i) for i>s;
* shared source P_i=(s+1-i,i) for i<=s, on the northwest diagonal i+j=s+1.

The column source of column j is:
* ordinary T_j=(j,0) for j>s;
* shared source P_(s+1-j)=(j,s+1-j) for j<=s.

Thus first s rows and first s columns use s rather than 2s distinct source ports. Each shared source has outgoing old contacts to the negative poles of the first retained locations immediately east and south. Ordinary sources contact the first retained row or column location after their boundary port.

Similarly the row sink of row i is:
* ordinary R_i=(m+1,i) for i<=m-t;
* shared sink Q_i=(2m-t+1-i,i) for i>m-t.

The column sink of column j is:
* ordinary B_j=(j,m+1) for j<=m-t;
* shared sink Q_(2m-t+1-j)=(j,2m-t+1-j) for j>m-t.

Each shared sink contacts the positive poles of its immediately west and north retained predecessors; ordinary sinks contact the last retained row or column location. Thus there are 2m-s sources and 2m-t sinks, all distinct old labels except the stipulated within-source and within-sink identifications. Every row and column contains retained locations because s,t<=m/2.

The two removed triangular corner regions are disjoint and contain s(s+1)/2 and t(t+1)/2 of the original grid cells, including the diagonal cells replaced by shared old ports. Hence there are p paid pairs in the construction.

The actual domain is the convex clipped square 0<=x,y<=m+1, s+1<=x+y<=2m-t+1. All old ports lie precisely on its boundary and all actual hidden poles lie strictly inside, as the retained grid sums have a margin of at least one to either cut and epsilon<1/4.

The actual straight-segment drawing is plane. Each small grid-location box has its matching diagonal, incoming row/column contacts at its negative northwest pole, and outgoing ones at its positive southeast pole. Horizontal comparisons have x interval [j+epsilon,j+1-epsilon] and y interval [i-epsilon,i+epsilon]; vertical comparisons have the analogous exchanged strip intervals. Distinct row or column strips are separated. Horizontal and vertical strips only coincide at the appropriate endpoint box sectors, where the west/north stubs meet at the negative pole and east/south stubs at the positive pole. Their open segments do not cross the matching or a different sector. The shortened boundary contacts lie in the same strips, and a shared boundary source's east/south stubs or shared sink's west/north stubs meet only at that old point. No unrelated wires lie in the removed corner boxes. This can equivalently be drawn by local disjoint fans inside the small boxes and straight parallel strips between boxes. Convexity keeps all open contact wires inside the domain. Scaling by 10 with epsilon=1/10 gives integer coordinates. The clipped square is a disk and an order-preserving boundary homeomorphism transfers it to any designated circular positions.

## 3. Exact old graph and same-family disjointness demands

Define H as the source-to-sink reachable pairs in this monotone retained grid, and no same-color pairs. This is exactly its continuous polar projection. Every such route gives the demanded sum inequality. Conversely for any old vector obeying these inequalities, assign each retained grid scalar the maximum actual old source value among sources reaching that location. Each such source set is nonempty (its own row source reaches it). These maxima cannot decrease along east/south comparisons. Each source contact is satisfied, and for any sink every source reaching an incident last predecessor also reaches that sink, so the predecessor maximum is <= the negative sink value. Thus every allowed old vector extends, in the same common symmetric interval. No unintended same-side or self restriction occurs.

Every designated row-axis demand (its row source to its row sink) exists. For distinct rows i<k, the source of row k cannot reach the sink of row i because all routes are nondecreasing in row coordinate. Thus at least one of the two switched cross demands between the row-axis demands is absent. The same argument in column coordinate applies to distinct column-axis demands. Within each of the two families separately, all source endpoints are distinct and all sink endpoints distinct, even when a source or sink is shared with the transverse family.

## 4. Lower bound for every actual disk realization

In any actual signed planar realizer of H in the specified boundary order, choose a physical signed witness path for every designated row demand and every column demand, oriented from its source old positive to its sink old negative. These paths traverse both poles and the matching edge of each visited paid coordinate, and have no old intermediate vertices.

Two different row paths cannot share a paid coordinate. If their oriented literals there agree, switching prefixes and suffixes implies both cross row demands, one of which is absent by Section 3. If their orientations disagree, reverse-complement one path; at the common now-agreeing literal the switches instead demand a source-source edge and a sink-sink edge, both absent in H. Thus the row family is pairwise paid-coordinate disjoint. The same is true of the column family. This uses exact signed reachability and not abstract post-contraction drawing intersections.

For every retained grid location (j,i), the straight horizontal row-i boundary chord and straight vertical column-j boundary chord intersect properly at that location in the strict interior of the convex clipped square. Their four old endpoints are distinct and alternate around the boundary (the only shared endpoints of these two chord families occur on removed diagonal locations, which are not being counted). Therefore their chosen actual signed paths must meet. Neither can be a direct old wire in such a meeting, since it has no intermediate old or hidden vertex and physical wires cannot cross. Their meeting is through a common paid coordinate. Different retained locations require distinct paid coordinates, since otherwise some two distinct row paths or two distinct column paths would share a coordinate. This gives t_realizer>=p. Section 2 attains equality, with no reliance on direct-wire permission. An old endpoint shared between families on a removed corner is deliberately not counted as a paid meeting.

## 5. Distinct neighborhoods

For the assumed 1<=s,t<=floor(m/2), every old open neighborhood is distinct. Within row sources the distinct axial demands distinguish them, the later unable to reach the earlier sink. Likewise within column sources.

Compare a row source to a column-only source T_j, j>s. If the row is shared (i<=s), that row source is also the column source of index s+1-i<=s and reaches its designated column sink. A column-only T_j cannot reach the smaller column coordinate. If the row is ordinary i>s>=1, T_j reaches R_1 by going down from row 0 to row 1 and east along that retained row. This path exists because j>s clears its northwest cut and t<=m/2 leaves the first row's ordinary right sink. But the source of row i>1 cannot reach the earlier row-1 sink. Thus all source neighborhoods differ. Reverse the grid order and exchange s,t to obtain the analogous sink statement. Source and sink neighborhoods are nonempty subsets of opposite color classes, so cannot equal each other. In particular k=n distinct old neighborhoods holds for the optimal balanced truncation r=m/2.

## 6. Transfer to free placement by the existing main prism frame

The disk lower bound alone does not assert a free-placement lower bound. Current main R19FP, detailed in paper/geometric-transversals/chapters/19-prism.tex, already supplies a subdivided-prism frame forcing data terminals onto a known cyclic face. Its argument uses a bipartite data graph, private frame subdivisions excluding unintended switched data/private demands, shortest-path branch contractions preserving frame topology, and distinct same-family axis paths that must meet at alternating data endpoints on the forced face.

The truncated grid satisfies its data hypotheses: H is bipartite; the designated axis paths within each family cannot meet; and every charged transverse pair has alternating distinct data endpoints by Section 4. Every axis in a charged pair connects nonconsecutive data labels, since it alternates with the other charged axis. Attach the same prism frame to all n data labels in their clipped boundary order, with the other n-cycle vertices private sources; subdivide every frame edge into a private alternating-demand chain of length six for equal-colored endpoints, five for different colors. Its internal labels are old terminals, not hidden switches. The existing main frame disjointness and branch-contraction argument therefore applies to these charged pairs, confining them to the data cycle face and counting their distinct internal meetings there. The original proof machinery is credited to current main; only the truncated data arrangement and new count are the enhancement.

For m=2r,s=t=r the old data colors occur in one contiguous cyclic source block of n/2 and one sink block of n/2. The frame uses:
* n data labels and n private-cycle source labels;
* n private-cycle frame edges of length six: 5n private internal labels;
* n vertical frame links, half equal-colored and half opposite-colored: (9/2)n internal labels;
* n data-cycle frame edges, n-2 length six and two length five: 5n-2 internal labels.

The total framed old count is N=(33/2)n-2=99r-2. The clipped grid plus exterior direct frame wires attains p paid pairs when direct wires are allowed; avoiding direct wires costs only O(n) further pairs for the frame links. The lower p holds in either convention by the existing frame argument. Relative to total framed old count, the same frame method's coefficient improves from 1/4356 for the old full grid (m^2 demands of intersection, about 66m framed labels) to 1/3267 for the new clipped grid (3r^2-r paid, 99r-2 labels). Since the distinct-neighborhood count k is bounded by total framed labels and tends to infinity (the axial demands distinguish growing data sets), this yields p>=(1/3267-o(1)) k^2 in the framed free-placement family. The original quadratic order is already in main; the new finite rim exact bound and coefficient refinement are the contribution.

## 7. Independent integer geometry and frame controls

The standalone native Node replay verifies 489 triples (m,s,t) through m=18, with 23,574 distinct data neighborhoods, 302,337 monotone reachability checks against coordinate dominance, 207,375 demanded source-sink edges, 101,808 exact cyclic row/column axis-pair checks and precisely 90,126 alternating meetings equal to the retained paid-cell counts. A separate direct integer segment-pair replay checks 24 actual clipped-grid stocks and 421,518 physical segment pairs. The replay additionally constructs the exterior subdivided-prism frame for four increasingly large balanced truncations (m=2,4,6,8), using an outer radial copy of the convex data polygon and exact integer subdivisions of every prism link. It checks every grid pole strictly inside the convex data hull, 274,964 framed physical segment pairs, 161,540 independent frame-edge switched-demand exclusions, and 12,280 nonincident frame/axis switched-demand exclusions in the full framed demand graph. The resulting framed old counts match 99r-2 exactly in each stock. Native exit 0. These checks corroborate the new truncated data geometry and the hypotheses of main's existing frame lemma; they do not substitute for the all-parameter geometric proof.
