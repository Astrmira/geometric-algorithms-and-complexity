# General signed B5 clique ceiling: max{2t, floor((8t−8)/3)}

## Main theorem

In the free-placement polar network with t paid matched physical pole pairs, no old-to-old direct wires, arbitrary hidden comparison signs, and actual planar placement of all physical poles, let c(t) be the largest old clique. Then for every positive integer t,

    c(t) <= max{2t, floor((8t−8)/3)}.

This is a uniform nonenumerative geometric bound, strictly strengthening the preceding 3t−4 general estimate for large budgets. For example c(8)<=18. The previously established exact c(t)=2t for t<=7 remains unchanged. The gap to the full 2t conjecture is not closed.

Use the safe physical normalization and reduced graph Q of the earlier companion note b5-general-faces. Briefly: delete globally forced coordinates, one-contact old words and adjacent two-contact doubles, fixing the complementary sign fiber and deleting all newly forced pairs; these are actual plane subgraph deletions. Remove all comparator edges from the normalized drawing, suppress every old of degree two into an actual-pole edge S, retain matching edges M and remaining old contact edges C. Q is simple, triangle-free and has no three consecutive S sides on a facial walk. Optional auxiliary bridges join its components, always with both endpoints actual hidden poles of distinct components (each incident component boundary contains a hidden pole, as justified in b5-general-faces). They therefore add no old corners and preserve every remaining old degree. A four-face is a genuine quadrangle, of exactly one of three types: two old vertices and four C edges (call it pure-C), one old with two C, one S, one M, or zero old with two S/two M alternating.

Let m be the suppressed degree-two old count, r3 the remaining old count of degree exactly three, rH the remaining old count of degree at least four, and r=r3+rH. Let d' be their total contact degree, D=d'−3r>=rH>=0, and X=(1/2) sum_faces (boundary_length−4)>=0. The earlier Euler identity, ignoring possible auxiliary bridge credit b>=0, gives

    n=m+r <= 3t−4−D−X.

We prove the new independent bound

    n <= 2t+2D+2X.

Combining the latter inequality with twice the former gives 3n<=8t−8.

All uses of the physical implication criterion and hidden paths below refer to the exact arbitrary-sign lemma: any two individually feasible required literals incompatible together in the hidden bank have a signed implication path from one to the complement of the other. In physical form, if the poles a and b cannot both be negative, the path from actual pole a to actual pole b starts and ends with matching edges, traverses only hidden comparison/matching edges, and visits at most one signed literal per coordinate. A path containing some coordinate literally intersects another physical path using that coordinate in the same or opposite signed orientation, allowing concatenation or reversed-complement concatenation. This criterion is proved independently in Section 3 of b5-general-faces and only uses binary implications plus deletion of forced coordinates. An old clique's nonempty traces are pairwise disjoint; incompatible distinct traces have at least one incompatible pair of individual required literals (by consistent closure union and extension).

## 1. Pure-C quadrangle corner bound: at most degree minus two

**Lemma.** A remaining old vertex O of degree d>=3 is incident to at most d−2 pure-C quadrangles whose other old vertex has degree exactly three.

Assume otherwise. Choose d−1 consecutive such corners around O (if exactly one corner is excluded, start immediately after it; if every corner qualifies, omit any one). Enumerate the d contact poles of O in this consecutive order as a1,...,ad. For i=1,...,d−1 the corresponding facial quadrangle is

    O -- a_i -- U_i -- a_{i+1} -- O,

where U_i has degree exactly three. Its third contact pole is x_i. The a_i are distinct physical poles of distinct coordinates, since the nonempty trace of O requires them all negative. U_i cannot have all three contacts from among the a_j: its trace would then contain O's nonempty trace. In particular the U_i are distinct, since a degree-three old sharing two different pairs of O's contacts would either use at least four contacts or three contacts all from O's set. Distinct facial quadrangles, each simple, occupy the specified consecutive sectors around O. Their union is a disk bounded by the simple cycle

    a1, U1, a2, U2, ..., U_{d−1}, ad, O, a1.

The third contact edge from each U_i to x_i points outside this disk, because its only inside sector is the pure-C face corner. Likewise every matching edge incident to any a_j lies outside the disk: the interior sectors at these boundary vertices consist exclusively of the chosen pure-C facial corners. Auxiliary bridges, if used to join reduced-graph components, cannot be on a simple quadrangle; the chosen faces have no additional vertices or retained edges in their interiors.

For every i, O and U_i have disjoint nonempty positive traces. The only requirement of U_i that is not one of the required signs of O is the sign making x_i negative. Therefore there must be some a_j simultaneously-negative-incompatible with x_i. Neither j=i nor j=i+1 is possible because U_i is feasible. Such an incompatible pair of required signs has an actual hidden-only physical path from a_j to x_i by the signed reach criterion. Append the original contact edge x_i--U_i, giving a path from a_j to U_i.

**These paths can all be taken outside the disk.** Each interior hidden comparator wire in the disk lies in one of the pure-C quadrangles and can only join its two boundary physical poles a_i and a_{i+1}. This follows because the entire interior contains no other physical-pole vertex; a comparison wire cannot cross an original contact edge or pass through an old vertex. Such an interior comparator cannot occur along any of the chosen signed conflict paths: its directed implications start at one of the positive literals a_k. A signed path starting at the literal bar(a_j) cannot reach any positive literal a_k, since O simultaneously requires all bar(a_1),...,bar(a_d), a nonempty feasible trace. Reaching a_k would conflict with O's feasible pair of required signs (also for k=j). Thus no chosen path traverses an interior comparator; matches and third contact edges are exterior as just noted. Paths may touch other a_j on the boundary, but two vertex-disjoint such paths can be perturbed slightly into the exterior away from nonendpoint boundary touches, preserving their disjointness. They use no boundary contact edges except the appended third contact, which is exterior.

Now take an incompatible pair a_j,x_i for which the linear boundary-position distance

    | 2(j−1) − (2(i−1)+1) |

is smallest among all such pairs for the d−1 vertices U_i. This distance is at least three, since a_i and a_{i+1} are both compatible with x_i. In the linear order a1,U1,a2,U2,...,ad, let U_l be the first sink vertex after a_j toward U_i. Thus l=j if j<i, and l=j−1 if j>i+1; in either case 1<=l<=d−1, l differs from i, and U_l is incident to a_j. It too has some incompatible source a_k. This source must lie strictly outside the linear interval from a_j to U_i, because it cannot be a_j (U_l is feasible), and any source inside that interval would have strictly smaller distance to U_l than our selected minimum. Consequently the two pairs (a_j,U_i) and (a_k,U_l) alternate around the disk boundary.

Take the corresponding hidden paths P:a_j→x_i and R:a_k→x_l, in their required-literal interpretation. The two hidden paths cannot share a coordinate. If they have the same sign at a common coordinate, concatenating the sign paths gives bar(a_j)→x_l, contradicting the feasible U_l word since U_l requires both a_j and x_l negative. If they have opposite signs, reverse-complement the second path before concatenating, obtaining bar(a_j)→a_k, which contradicts O's feasible simultaneous negative requirements. Both arguments cover endpoint coincidences and matching-only paths. Thus their hidden routes are physically vertex-disjoint. The appended third-contact edges also cannot meet the other hidden path or each other: they use distinct old endpoints and hidden endpoints, and the original drawing is plane.

These yield two disjoint exterior paths between alternating boundary pairs. By the disk version of the Jordan curve theorem, this is impossible. Hence the assumption of d−1 qualifying corners was false.

Note that the proof works with arbitrary comparison signs, all comparator paths regardless of length, and arbitrary degree of the central old vertex. The degree-three requirement is only for the neighboring U_i, which gives precisely one extra contact. The first useful case d=3 says every degree-three old vertex has at most one pure-C face with a degree-three neighboring old vertex.

## 2. Exact five-face exclusion

**Lemma.** A five-face cannot contain two degree-three old corners and one S edge.

The connected triangle-free simple reduced graph has at least four vertices. A length-five facial boundary must be simple: a repeated vertex would split it into closed walks of lengths two and three (or loop length one), impossible in a loopless triangle-free graph. In this alleged five-cycle, the two old vertices are nonadjacent, so its cyclic order is

    O_A -- p -- O_B -- q -- r -- O_A,

with the edge q--r of type S and the other four edges C. Let the third contact of O_A be a, and that of O_B be b. The three old words require {p,r,a}, {p,q,b} and {q,r} negative, respectively. They are nonempty and pairwise disjoint.

O_A is incompatible with the q--r S word. The only possible incompatible pair of individual requirements is a with q: p,q are feasible at O_B, r,q at the S word, and a,r at O_A; any common/self sign is feasible. Thus a,q cannot both be negative. Likewise b,r cannot both be negative. Choose their hidden-only physical conflict paths P:q→a and R:r→b. They cannot share a coordinate: equal-sign concatenation forces q,b incompatible or r,a incompatible (both are feasible pairs in an old word); opposite-sign concatenation forces q,r incompatible (feasible in the S word). Neither route can visit the coordinate of p, since p is compatible with both endpoints of each conflict: a directed path of required signs to the opposite of an endpoint that contains the requirement of p or its opposite would force p incompatible with one of the endpoints. These arguments also ensure the paths avoid the other's boundary endpoint.

At q,r the matching edges leave on the exterior side of this face, and at O_A,O_B the third contact edges also leave exterior. Each hidden route avoids all other boundary vertices and boundary contact/S edges, so it cannot enter the open face after starting exterior. Append the third contact edges a--O_A and b--O_B. The resulting paths connect q to O_A and r to O_B; they are disjoint by the preceding sign argument and original plane drawing. Their endpoints alternate around the five-cycle. The exterior disk Jordan obstruction contradicts this. This proves the exclusion.

## 3. A joint face count that improves the leading coefficient

For every face F, write S_F and M_F for counts of suppressed-old and matching edge sides on its boundary, and O3_F for degree-three old *corners* (with multiplicity if a boundary revisits an old vertex). Define the signed weight

    w_F = S_F + O3_F − 2 M_F.

Summing over all faces gives

    sum_F w_F = 2m + 3r3 − 4t,

because every edge has two darts and each degree-three old has three corners in the rotation. Auxiliary joining bridges do not affect these counts.

**Quadrangles.** The one-old quadrangle has S_F=M_F=1 and O3_F<=1, so w_F<=0. The zero-old quadrangle has S_F=M_F=2, so w_F=−2. Only the pure-C quadrangles contribute positive weight (their O3_F). If both old vertices have degree three, Section 1 allows each degree-three old at most one such corner; their combined contribution is at most r3. If just one old vertex has degree three, charge its corner to the other (degree>=4) old vertex. Section 1 allows a high vertex of degree d at most d−2 such charges. Their total is at most sum_{high}(d−2)=D+rH. Therefore

    sum_{length 4} w_F <= r3 + D + rH.

This argument counts corners, not only distinct face neighbors, and covers arbitrary valid embeddings.

**Longer faces.** We claim for every face of length ell>=5,

    w_F <= 2(ell−4).

For ell=5 the boundary is a simple cycle as in Section 2, so it contains no auxiliary bridge and admits at most two old vertices. If there are no old vertices, its edges are S or M; the earlier no-three-consecutive-S rule gives S_F<=3, hence M_F>=2 and w_F<=−1. If there is one old vertex, two edges are C; the remaining three consecutive edges are hidden, so at least one is M by the no-three-S rule. Then S_F<=2, O3_F<=1 and w_F<=1. If there are two old vertices, four edges are C and the remaining edge is hidden. If it is M, w_F<=0. If it is S, Section 2 excludes two degree-three old vertices, so O3_F<=1 and w_F<=2. This proves the five-face bound exactly.

For ell=6, we always have S_F<=4 by the cyclic no-three-S bound, and S_F+2O3_F<=6 because each counted old corner uses two distinct C edge sides. The only way S_F+O3_F could exceed four is S_F=4 and O3_F=1, in which case the other two sides are C edges consecutive at that old corner, so the four S sides are consecutive around the cyclic boundary. This too is forbidden. Hence w_F<=4.

For ell>=7, the same counting yields S_F<=floor(2ell/3) and S_F+2O3_F<=ell, so

    w_F <= S_F+O3_F <= floor(5ell/6) <= 2(ell−4).

All these counts also apply to non-simple facial walks, with corners and darts counted with multiplicity. The only use of a simple five-cycle was justified separately.

Summing the long-face inequality and using X=(1/2)sum(ell−4) gives sum_{length>4}w_F<=4X. Together with the quadrangle bound,

    2m + 3r3 − 4t <= r3 + D + rH + 4X,
    2m + 2r3 <= 4t + D + rH + 4X,
    2n <= 4t + D + 3rH + 4X <= 4t + 4D + 4X.

This proves n<=2t+2D+2X, as promised. The normalized Euler inequality n<=3t−4−D−X then gives 3n<=8t−8.

Finally f(t)=max{2t,floor((8t−8)/3)}=2t+max{0,floor((2t−8)/3)} has f(t)−f(u)>=2(t−u) for positive integers t>u. Consequently the normalization reductions (at most two old deletions per at least one eliminated paid pair) carry a hypothetical counterexample to a smaller-budget counterexample. The t=1 bank has at most two nonempty disjoint traces; a normalization reducing t>=2 directly to zero would leave at least three old sites in a one-corner bank, impossible. Thus the theorem holds before normalization as well.

## 4. Independent replay and scope

The JavaScript control tests all 296,675 choices of one nonadjacent conflict source for each sink in the linear polygon bank of degrees d=3,...,8, checking shortest-chord alternation and the neighboring forbidden source. It enumerates all 3,129 four-coordinate all-unforced majority banks, checking 266,592 feasible disjoint central/neighbor words and the forced nonadjacent conflict sought in Section 1; 160,704 feasible pairwise-disjoint five-face word triples, 321,408 forced conflict pairs, 376,704 same/opposite-literal intersection exclusions, and 642,816 middle-boundary-coordinate avoidance checks for Section 2. It independently verifies the long-face integer weight inequality over 5,885,482 allowed tuples for lengths 5,...,128 and the normalization slope over 130,816 budget pairs. These are finite exact checks of the logical and arithmetic ingredients, not an exhaustive search of graph embeddings. The proof of each topological obstruction is the exterior-disk Jordan argument.

This result applies to arbitrary signed physical planar networks and not just pure posets. It does not claim that the 8/3 asymptotic coefficient is optimal or that all square-root-style face defects can be eliminated. The remaining target is the full c(t)=2t theorem or a genuine signed physical counterexample; the earlier finite exact c(7)=14, depth-one cap eight, and product/ordinal-sum chain 2t results remain separate sharper scoped results.
