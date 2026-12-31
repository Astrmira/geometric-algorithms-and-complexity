# All cactus line graphs: exact fixed-rim paid price from crossed block incidences and one capacitated matching

## 1. Theorem and price

Let G be a finite simple cactus, i.e. each nontrivial block is either a bridge or a simple cycle, of any length including triangles and squares. H=L(G) has old labels the original edges. Work in the original actual single-disk signed polar model with distinct old roots on one fixed marked rim, embedded matching and comparator edges, and no direct old-old comparison. Assume the marked order is realizable. All the following definitions depend only on that order and original incidence.

A square block is crossed if its two alternating diagonal chords are both line-graph demands on its four old labels. Otherwise it is ordinary. A triangle block T has three labels a,b,c. At an original triangle vertex v with incident legs a,b, and opposite edge c, consider all its exterior incident old labels (edges incident to v not in T). If this set is nonempty, each lies in one common gap of the three triangle labels. Call v a crossed apex of T if that common gap has c as an endpoint (rather than being the gap between a,b). In a realizable order this apex is unique if it exists. A triangle is crossed if it has such an apex, ordinary otherwise. These assertions, including the necessary gap restrictions at the other triangle vertices, are proved in Section 2.

Let M be the collection of all crossed triangle and square blocks. For each original vertex v define

  a_v = number of incident crossed triangles whose crossed apex is v;
  b_v = number of incident crossed squares plus incident crossed triangles whose apex is not v;
  d_v = original degree of v;
  Q_v = max(0,d_v-a_v-3);
  L_v = d_v-2a_v-b_v-1;
  u_v = a_v + max(Q_v,L_v);
  c_v = max(0,L_v-Q_v).

Write G_0=G minus the union of original edge sets of blocks in M (isolated vertices harmless). Let nu_c(G_0) be the maximum number of DISTINCT selected original edges F in G_0 obeying deg_F(v)<=c_v. Then the exact minimum paid pair budget at the stipulated marked order is

  t_min = |M| + sum_v u_v - nu_c(G_0).

For isolated vertices u_v=c_v=0 by the definitions. The theorem does not depend on a maximum degree, count of crossed blocks, or size of G. It unifies the high-girth and triangle-free cactus prices and the triangular windmill price. If no triangles are crossed then a_v=0 and this is exactly the earlier square-sensitive price with residual count b_v. In a crossed-triangle windmill it specializes to the independently proved windmill formula. This is a marked COMMON-RIM no-direct result; the earlier free-old-placement clique capacity 2t is a different model. Original diamond and K4 blocks (rather than cycle cactus blocks) are not covered.

The proof uses prior audited signed route/Jordan, forced-sign interval and nonshattering, active-clique rank, all-size sharp quartet rank, and arbitrary selected-port clique lemmas. Their exact needed statements are recalled below. We also give all new incidence charging and physical block/region construction in full.

## 2. Classify crossings in original cactus geometry

The standard actual four-point property says: two incompatible old pairs with four distinct alternating rim endpoints have actual conflicting signed routes meeting at a hidden matched coordinate. Their two endpoint words force opposite signs at that coordinate for each pair. Consequently at least one full switched matching of demands between the pairs also exists. The earlier actual pentagon obstruction forbids in a circular five-root order u,x,v,y,z the pattern uv,xy,xz demands and uy,vz nonedges.

### 2a. The two possible different-star cross matchings

Let two demanded pairs of distinct labels lie in different original stars v,w. A full switched matching between them is possible in a cactus only as follows.

If neither original pair contains the common edge vw (if present), the two cross demands require two distinct common original neighbors of v,w. This yields a square block, of which v,w are opposite vertices and the two demanded pairs consist of the incident square-edge labels at them. If one pair contains the edge vw, that label is incident to either star, so it can supply one cross match. For the other match a distinct old edge at v must meet an old edge at w outside vw; this is an original triangle v,w,u. The two pairs then consist of the two triangle legs at one original vertex, and an original exterior edge plus a triangle edge at another vertex. Equivalently one vertex A is the apex, with incident triangle legs a,b and opposite c, and there is an exterior leg X at A; the disjoint pairs are (a,c) and (b,X), or (b,c) and (a,X). Their required cross matching uses the remaining triangle demand and a-b demand; X and c are nonadjacent. These cases exhaust all full cross matchings. In a cactus the relevant square or triangle is a unique block; other needed edges cannot form a second cycle sharing some of that block's original edges.

Thus a proper crossing of demanded chords from different original stars is always associated either to a crossed square or to a crossed triangle apex as defined. There cannot be another kind of proper inter-star crossing.

### 2b. Crossed square constraints

For a crossed square, name its four labels in circular order a,b,c,d so its two boundary demands ab,cd and its diagonal demands ac,bd constitute the four C4 demands. The original stars of ac and bd have degree exactly two. Indeed if a further incident original label X lay in the star of ac, it has demands to a,c, and since a,c are on opposite sides of chord bd one of Xa,Xc properly crosses bd. By Section 2a this would require a square containing X and edges of the original square or a triangle involving its square edges, both impossible in a cactus. Same for the star of bd.

Any extra old root of the boundary-demand star ab must lie in the open gap a-b containing no other square label: in gaps b-c or c-d chord from a crosses bd; in gap d-a chord from b crosses ac. Section 2a again forbids all these crossings. Similarly the boundary-demand star cd has all its extra roots in gap c-d. The crossed square's two diagonal stars will have no local network besides the prepaid square demands. Its other stars have the associated consecutive pair on their local rim, and their hulls can sit outside its square interior along the pair's boundary chord.

### 2c. Crossed triangle constraints, including uniqueness

Fix a triangle at v with legs a,b and opposite c. Its exterior incident labels all lie in one gap of a,b,c: if X,Y were outside labels of v in distinct gaps, the demand XY crosses one of c-a or c-b (these two chords separate the three gaps). Both cross matchings would need either X-c or Y-c, impossible. Thus the common gap does exist whenever there are exterior labels.

If that gap is between a,b, the triangle at v is ordinary. Otherwise, by switching a,b and reversing circular orientation if necessary, for one outside leg X the circular order is a,X,c,b. Then b-X and a-c are alternating diagonal demands, so this is the crossed apex A=v. The associated other original vertices are B incident to a,c and C incident to b,c. We show B has degree exactly two and any extra label of C must lie in the gap c-b. This is a finite local necessity independent of any other attached branch.

For an exterior edge Y incident to B (it demands a,c, not b or X), its four possible insertions into the circular four-label order a,X,c,b are as follows, with a forbidden four-point quartet displayed in its inherited order:
- a,Y,X,c,b: (a,Y,X,c);
- a,X,Y,c,b: (a,X,Y,b);
- a,X,c,Y,b: (a,X,Y,b);
- a,X,c,b,Y: (X,c,b,Y).
In each case the two alternating pairs of the displayed quartet are demands but neither cross matching exists. In particular X and Y cannot meet in the original graph: an extra A-edge and B-edge meeting outside T would form a second triangle sharing the original edge AB, forbidden by the cactus hypothesis. Similarly b is not adjacent to Y, and c is not adjacent to X. This proves B has no outside edge.

For exterior edge Z at C (demands b,c, not a or X), the insertion a,Z,X,c,b has forbidden quartet (a,Z,X,c); a,X,Z,c,b has forbidden pentagon in reversed circular order (u,x,v,y,z)=(a,b,c,Z,X), where ac,bZ,bX are demands and aZ,cX nonedges; a,X,c,b,Z has forbidden quartet (X,c,b,Z). Only a,X,c,Z,b remains, in the normal gap c-b. These are all four possible insertions up to the chosen orientation. Thus at most one other original triangle vertex can have more incident original edges, and it is in its normal gap, not a crossed apex. This proves uniqueness of the crossed apex and all stated gap restrictions.

For each crossed triangle and EVERY exterior leg X of its apex, the same alternating demands arise, because all exterior roots lie in the same gap. This last universal coverage will be essential in the lower. No degree limit was used at the apex.

## 3. Classify all paid coordinates that are shared-active

An original star S_v is the old clique of its d_v incident labels. A paid coordinate is active there if it forces opposite signs on two old roots of that clique. Coordinates active in just one star are exclusive there. Any actual shared-active coordinate supplies a full switched cross matching from two disjoint opposite-forced pairs in two stars (if such pairs exist). By Section 2a there are only square and triangle possibilities.

**Full square:** its signs on the four original square edges separate the two nonincident-edge classes; each of its four stars is active. It can be active at no other star and cannot force any extra labels within those four stars: an opposite-forced additional pair at one of these stars involving an exterior original edge is disjoint from the opposite-star's fixed old pair and would require another square or triangle sharing original square edges. For a star outside the square, its active opposite pair would be disjoint from a fixed opposite pair within the square, giving the same forbidden additional cycle. Within each incident star a full-square coordinate acts only on the two square labels and separates them.

**Triple coordinate:** for some triangle and apex A, both legs a,b force one sign h, and opposite edge c plus at least one exterior leg X at A force bar(h). It is active at exactly the three original triangle vertices. No central label outside the apex legs can force h, since it is compatible with c. In fact globally the only possible labels forcing h are a,b: such a label must be incompatible with both of the originally disjoint edge labels c (edge BC) and X (edge AD with D outside T). It must be an original edge joining one of B,C to one of A,D, and the two possible edges to A are precisely a,b. An edge from B or C to D would create a second cycle sharing an original triangle edge, impossible. Thus any active star must contain a or b and lies among A,B,C. At the nonapex original stars B,C there can be no additional forced label of either sign. The sign h only occurs at their respective triangle leg. An exterior edge of B forcing bar(h) would have to be incident to b=AC, and one of C forcing bar(h) would have to be incident to a=AB, which is impossible for an extra B/C-edge without forming another cycle sharing a triangle edge. Thus within each nonapex star the coordinate acts just on its two triangle labels, separating them. At its apex, its first sign set is exactly the two legs and its other sign set is a nonempty subset of the exterior incident labels.

Each triple coordinate has a unique associated triangle and apex, determined by the above three stars and which triangle edge label is the sole opposite-sign one. Coordinates of different apex orientations are distinct. Full-square and triple coordinates can never coincide.

**Ordinary shared edge:** if there are no disjoint opposite-forced pairs in two active stars, every such pair between them must contain their common edge e. This forces e to be the only root of its sign within each of those stars. No third star can be active: choose the first two pairs {e,a} and {e,b}; a third active pair must meet both but cannot contain e, hence would have to be {a,b}, whose signs are equal. Therefore this is exactly a two-star coordinate isolating one common edge e in both stars, as in the earlier high-girth result.

The three categories are disjoint and exhaustive. Coordinates inactive in all original star cliques do not reduce any lower charge.

## 4. Ordinary orientations need equivalent duplicates; crossed orientations cover all exterior legs

Recall a general physical equivalence lemma already proved for square and windmill price. If two old roots forcing h and two forcing bar(h) occur in alternating circular order, then there is a distinct matching coordinate whose one sign is equivalent to h throughout the satisfiable hidden bank. This requires neither direct contact to h nor absence of auxiliary comparisons. Indeed every old word forcing feasible h has some direct unit implying it, by unit-pair consistency. Simple physical forcing routes to h from the two roots yield a connecting path P, every visited coordinate having a feasible sign implying h. The opposite roots similarly yield Q to bar(h). These paths cannot intersect at either pole of h, because the simple routes to h never visit its mate and do not traverse its own matching edge, and vice versa. Their alternating endpoints force another physical meeting, at a different coordinate d. Its signs on the two forcing paths must be opposite (equal would force both h and bar(h)). Thus s implies h and bar(s) implies bar(h), so h implies s by contraposition. This gives equivalence, and therefore exactly the same (up to sign orientation) force sets on ALL old roots.

Consequences:
- Every crossed square has at least one full-square coordinate from its actual crossing diagonal routes. An ordinary square that has any full-square coordinate needs at least two (its two color classes alternate on the rim).
- Every crossed triangle apex A and every one of its exterior incident old labels X has a triple coordinate signing its two legs opposite c and X, obtained from the two alternating diagonal conflicting paths in Section 2c. The associated triple-coordinate inventory of that crossed orientation is nonempty and its exterior sign sets cover all exterior legs of A.
- Every triple coordinate at an ORDINARY triangle apex, even if the same triangle is crossed at a different vertex, has its two legs of sign h alternating with c and some exterior X forcing bar(h). Its common exterior gap is the gap between its own legs. Hence it has a distinct equivalent triple coordinate of the same triangle and apex orientation by the lemma. An ordinary orientation with no exterior root cannot have a triple coordinate in the first place.

These are genuine physical lower conditions on full implication closure. The last equivalent duplicates will be accounted differently from the mandatory crossed triangle copies; they are not ignored.

## 5. Global lower accounting in an arbitrary actual network

The following charges are disjoint actual paid-coordinate counts. The numerical transformations performed later need not correspond to a physical edit of the particular network.

Let F contain every original edge associated to an ordinary shared-edge coordinate. For EVERY ordinary triangle apex orientation that has at least one triple coordinate, choose one equivalent pair within that orientation and designate one member as a duplicate, associated instead to the triangle's OPPOSITE edge c. Include this c in F. Every other triple coordinate of that orientation is allocated to the LOCAL-PRIVATE inventory of its own apex. The chosen designated duplicate is excluded from that local-private inventory, but its retained equivalent member gives all the same central force signs and witnesses, so this never loses any actual rank or quartet contribution at that apex. At both nonapex stars of this triangle, all those triple coordinates are inactive after deleting the associated opposite edge c; the signs there separate only their two triangle labels. In particular these allocated local-private coordinates need never count as local-private at either nonapex star. If F already includes c from another ordinary shared-edge coordinate, charge only one actual associated coordinate to c; the extra duplicates/ordinary copies need not be charged again. An ordinary orientation and its opposite edge are unique within the triangle. The ordinary edge charge is now at least |F|, and for each v its disjoint local-private inventory consists of actual exclusive coordinates at v plus the nondesignated triple coordinates of ordinary orientations having apex v.

Let S be the family of all square blocks with at least one full-square coordinate (it contains all crossed squares). Pay at least one distinct coordinate per crossed square and two per ordinary square in S, as proved. Pay at least one distinct triple coordinate per mandatory crossed triangle orientation. These counts are disjoint from F and local-private coordinates.

For each mandatory crossed triangle apex group i of two legs, call it good if the actual inventory of its crossed-orientation triple coordinates has exactly one; otherwise bad. For good i, Section 4's coverage implies that its sole coordinate h_i is a FULL split of the apex's old clique: its two legs versus all exterior legs. Thus any coordinate splitting the two own legs (must exist) cannot simultaneously be active on exterior legs of that clique, by no-two-coordinate-shattering. It also cannot split another good group's two legs at this apex. At different original apex vertices the private inventories are disjoint; we explain the possible shared exceptions next.

A coordinate splitting a good crossed apex pair is either local-private at that apex, or it is an ordinary shared-edge coordinate associated to one of the two legs, or it is a triple coordinate of the SAME triangle but an ordinary orientation at a different vertex. To verify the exhaustive statement: a full-square coordinate or a triple coordinate active nonapex in another block acts only on distinct block labels; another triangle having its apex here forces only its own two legs on its first sign, all other exterior forced labels on its other sign, so it cannot split this group; its own crossed h_i signs the pair equally. There is no other crossed apex of this same triangle by Section 2c. An ordinary isolating coordinate must isolate one of these two legs if it splits them. In the same triangle's ordinary orientation case, that orientation's opposite original edge is one of these two legs and lies in F; its designated equivalent duplicate also splits the pair, so can be chosen as the charged representative for that F edge. Therefore any non-local-private witness can be replaced, as a charge, by the selected representative charge of an F edge among the two crossed legs. If such a witness is used for this good group, reserve that one actual F charge; otherwise choose an actual local-private splitting witness. Different crossed groups use disjoint original edges, hence never reserve the same F charge twice. A local-private good splitting witness is central-active but cannot witness any opposite pair solely outside its own good group. Good witnesses for groups at one apex are distinct by nonshattering, as already observed.

For each bad group, charge one actual extra triple coordinate of its crossed orientation beyond the mandatory one: it is disjoint from all other charges and from the local-private inventories, since these do not include crossed triple coordinates. Thus among a_v groups at apex v, at least a_v-g_v additional paid coordinates can be charged outside its core local-private count, where g_v is the number of its good groups reserving an F edge charge for their split. Those reserved coordinates were already counted in |F|.

### 5a. Two simultaneous lower ranks for the remaining core inventory at each star

Form an old subclique of S_v by deleting the following labels:
(i) all incident original F labels;
(ii) for each incident S-square and each mandatory crossed triangle where v is not apex, delete one of its two incident labels if neither has been deleted by (i);
(iii) for each mandatory crossed triangle whose apex is v, delete BOTH its leg labels, ignoring duplicates with (i).
Let r_v count all deleted labels in this union. Cactus blocks have disjoint original edge sets. Its local contribution from a mandatory apex group is always two; from a prepaid group in (ii) it is max(1,k_{v,block}), where k_{v,block} counts that block's two incident F edges; from ordinary selected edges outside such groups it is just one each.

On the remaining clique, every ordinary shared-edge coordinate is inactive because its associated F edge was deleted; every designated normal triple duplicate at its nonapex is inactive because its opposite associated edge was removed (at its own apex use the equivalent retained private mate if needed). All relevant full squares and crossed nonapex triple coordinates are inactive because one label of their two-label groups is deleted; every crossed apex triple coordinate is inactive because both its own legs are deleted. Thus the active rank on this smaller clique of size d_v-r_v requires at least max(0,d_v-r_v-1) coordinates in the local-private inventory at v. Chosen local-private good internal split witnesses are inactive on this smaller clique, as it contains neither own leg. Bad extra crossed copies are also inactive. Therefore this rank counts only the remaining core.

Independently restrict S_v to retain one of the two legs of each mandatory crossed triangle apex group and all other old labels. This reduced clique has size d_v-a_v. Every ordinary shared coordinate isolates its associated edge (or in the case of normal triple at nonapex acts only on two roots), and so cannot witness two disjoint alternating diagonal pairs. Every full-square or crossed-nonapex triple coordinate is active only within its two incident block labels, so cannot witness such a quartet. Every crossed-apex triple coordinate isolates the one retained representative within its reduced clique, also impossible for two disjoint opposite pairs. A good internal splitting witness cannot witness a quartet here either, because any two disjoint pairs would include a whole pair of roots outside its group, where it is inactive. A designated ordinary triple duplicate at its own apex can be replaced by its retained equivalent local-private mate, with the same actual forced signs. Thus all alternating diagonal quartets on the reduced clique can be covered by coordinates in the remaining core local-private inventory at v. The sharp circular quartet rank yields at least max(0,d_v-a_v-3) such coordinates. This excludes all separately counted good and bad charges.

Combining these two requirements, at every star the remaining core costs at least

  max(0,d_v-r_v-1,d_v-a_v-3).

It is legitimate to take the max rather than their sum. The core private inventories are disjoint across original stars by their allocation, despite retained normal triple coordinates being active at two other vertices before deleting F.

Consequently for every actual paid budget t we have

  t >= |F| + |M| + 2|S minus crossed squares|
       + sum_v [a_v-g_v + max(0,d_v-r_v-1,d_v-a_v-3)].

Here |M| includes its mandatory crossed triangles and squares. All possible extra repeated or unproductive coordinates were allowed and can only increase t.

### 5b. Clear overlaps, replace ordinary square options and prune capacities

First for every S-square, delete ALL F edges belonging to that block. If f such edges were selected, |F| drops f. The only increase of a local max term occurs at vertices with two incident selected square edges, where its r_v contribution drops from two to one; there are at most f such vertices (sum of local incidences is 2f). No g charge changes for this square. Hence the lower expression cannot increase.

For a mandatory crossed triangle, likewise delete all f of its F edges and reset its possible single good reserved charge g_i to zero. At its apex r_v contribution remains two. At either nonapex vertex the local max may increase by one only if both triangle edges at that vertex were in F. The extra a_v-g_v term rises by at most one if there was a reserved good-apex charge, and such a reservation requires f>=1. The number of nonapex vertices with two F incidences plus that reserved-good indicator is at most f: for f=0 both zero; f=1 no doubled vertex; f=2 at most one doubled vertex; f=3 at most two doubled vertices. Thus clearing all F edges of this triangle and releasing the reservation cannot increase the expression. Different mandatory block edges are disjoint, so these operations do not conflict.

For every ordinary S-square replace its square option of paid cost two by two opposite original F edges of that block, now available after clearing. This preserves every r_v contribution from the block (previously one deletion from its prepaid group at each vertex; now one selected edge at each vertex), and trades square cost two for |F| cost two. Thus we can remove the extra ordinary square options and retain exactly M.

The transformed F lies outside all edges of M. All g_v=0, and r_v=k_v+b_v+2a_v where k_v=deg_F(v). The transformed lower expression is

  |M| + |F| + sum_v [a_v + max(0,L_v-k_v,d_v-a_v-3)].

By definitions this is |M|+|F|+sum_v[a_v+max(Q_v,L_v-k_v)]. If a vertex has k_v>c_v=max(0,L_v-Q_v), remove one incident selected edge. The |F| term drops one, that vertex's saturated local term is unchanged, and the other endpoint's term rises by at most one. Hence such pruning cannot increase the expression. For feasible residual F' with all k_v<=c_v, the local term is exactly u_v-k_v. Substituting gives

  |M| + sum_v u_v - |F'|
  >= |M| + sum_v u_v - nu_c(G_0).

This closes the claimed lower without assuming any realizability of the bookkeeping modifications.

