# General signed planar old-clique bound 13/5, and exact quadrangulation class

## Results

For the actual free-placement planar polar network, with t paid matched pole pairs, arbitrary signs of hidden comparison wires, and no direct old-old wires, the old clique capacity satisfies

    c(t) <= max{2t, floor((13t−12)/5)}  (t>=1).

More structurally, in the normalized physical graph Q defined in b5-general-faces, write X=(1/2) sum_faces (boundary_length−4). Then the number n of surviving old sites satisfies

    n <= 2t + (3/2) X.

In particular a connected normalized quadrangular graph Q has n<=2t, for arbitrary signed comparison banks. This is an exact upper bound for that class, not a claim that every physical realization admits such a quadrangulation. The new leading constant 13/5 strengthens the earlier general 8/3 bound from b5-eight-thirds; finite exact c(t)=2t for t<=7, depth-one cap eight, and product/ordinal-sum chain bounds remain separate.

We use the original signed physical normalization, not unsigned-pair rotation relaxation: remove one-contact old words and adjacent two-contact doubles by fixing the complementary shared sign fiber, deleting all forced coordinates and the indicated one/two old sites. Remove all comparator edges; suppress each remaining old of degree two into a topological S edge between its original actual poles, retain matching edges M and contacts C to the remaining old vertices; optionally join disconnected components by auxiliary bridges whose endpoints are actual hidden poles of different components. Each joining-face boundary contains a hidden pole, since no component is an isolated old and there are no old-old edges; these bridges add no old corner or degree. The resulting Q is simple triangle-free, has no three consecutive S sides in a facial walk, and its quadrangles are exactly pure-C (two old), one S/one M/two C (one old), or two S/two M (zero old). These facts and the exact signed conflict-path criterion are proved in b5-general-faces.

Let m be the suppressed old count, r the remaining old count, d' their contact degree sum, D=d'−3r>=0, and n=m+r. Euler gives

    n <= 3t−4−D−X

(the exact identity additionally subtracts the number of joining bridges). We strengthen the two geometric ingredients of b5-eight-thirds to all old degrees, then control small face types to prove the announced inequality.

## 1. Every old of degree d has at most d−2 pure-C quadrangle corners

This generalizes the earlier degree-three-neighbor version; the degree of the neighboring old no longer matters.

Let central old O have its d actual contact poles a1,...,ad in rotation order, all required negative in its nonempty trace. Suppose d−1 consecutive corners are pure-C quadrangles, the i-th face being

    O -- a_i -- U_i -- a_{i+1} -- O.

Consecutive neighboring old labels U_i=U_{i+1} are impossible: at their common hidden contact a_{i+1}, the two facial corners would use the edges to O and U_i consecutively in both cyclic directions, leaving degree two and no place for its required distinct matching edge. Thus any repeat of a U label is nonconsecutive.

For each U_i, disjointness from O forces at least one incompatible pair of negative contact requirements, one being a_j from O and the other x_i a contact of U_i. The contact x_i cannot be an O contact (those are simultaneously feasible), and j cannot equal i or i+1 because U_i's trace is nonempty. It follows from the exact signed conflict criterion that there is an actual hidden-only path from a_j to x_i. Appending its old contact edge gives a path from a_j to U_i. No degree-three assumption is needed: choose any such conflicting extra contact x_i.

**Useful exterior-path fact.** No such hidden conflict path from an O contact can traverse a comparator drawn in a pure-C face incident to O. The only two hidden vertices on such a face are its two actual O contact poles, and there are no physical vertices in its interior (Q includes all surviving physical poles). Any comparator drawn in the open face must therefore connect those two actual poles. Its signed arcs originate at one of these positive poles a_k. A directed path from bar(a_j) cannot reach any positive a_k, because O's trace simultaneously makes all the a_k negative, which would be incompatible with that implication. Thus these face-interior comparators cannot be used by any such path. In addition the extra contact x_i--U_i leaves exterior to its selected pure-C face, and all matching edges are exterior to the face interiors. Consequently a conflict path cannot cross an auxiliary diagonal inserted inside such a pure-C face joining its two old vertices O and U_i: the only original hidden wire that could cross that diagonal in the face is the just-excluded comparator between a_i and a_{i+1}; and appended original old contact edges cannot cross the diagonal.

Consider two cases.

**All U_i distinct.** The union of the d−1 pure-C faces is a disk with simple boundary

    a1,U1,a2,U2,...,U_{d−1},ad,O,a1.

By the exterior-path fact all conflict paths from an O contact to these U_i are outside its interior.

**There is a repeat.** Choose repeated U_i=U_j, i<j, with minimum positive gap j−i. Then j−i>=2 by the no-consecutive-repeat observation. The intermediate neighbors U_{i+1},...,U_{j−1} are distinct and different from the repeated U_i. Draw a diagonal O--U_i inside face i and another O--U_j inside face j. They meet only at the endpoints, forming a simple Jordan curve. At O choose its side that contains the intermediate rotation sector. All intermediate U_l lie strictly on that side: for example a diagonal inserted in their own pure-C face leaves O in the specified sector and cannot cross the two chosen diagonals. Exactly the O contact poles a_{i+1},...,a_j lie in this region among the O contact poles; each original incident C edge from O leaves on the corresponding side and cannot cross one of the artificial diagonals. By the exterior-path fact no conflict path from an O contact can cross the delimiting diagonals, and it cannot pass through either old endpoint O or U_i (it uses only hidden poles until reaching its distinct target U_l). Consequently every incompatible O contact source of an intermediate U_l lies among a_{i+1},...,a_j: if a source were outside, the signed conflict path would have to cross a forbidden diagonal. The union of just the intermediate pure-C faces is a disk with simple boundary

    a_{i+1},U_{i+1},a_{i+2},...,U_{j−1},a_j,O,a_{i+1}.

All relevant conflict paths lie outside its interior, again by the exterior-path fact.

Both cases therefore give the same finite polygon shape. There are k>=1 consecutive faces with **distinct** neighboring old vertices, k+1 distinct central contact poles, all possible incompatible source contacts for these neighbors restricted to those k+1 poles, and a disk exterior containing every corresponding conflict path. Relabel the linear boundary as a1,U1,a2,...,Uk,a_{k+1}. Every U_l has an incompatible source a_j not adjacent to it. Choose such a conflict with shortest linear boundary-position distance (a_j at position 2(j−1), U_l at 2(l−1)+1). Its distance is at least three. The first intermediate U_h after a_j toward U_l is present and incident to a_j. Any incompatible source a_s of U_h lies outside the linear interval between a_j and U_l: it cannot be a_j, which is a feasible contact in U_h, and an interior source would give a strictly shorter conflict distance. Thus the two source/old-target pairs alternate around the disk.

Their hidden-only routes are physically vertex-disjoint. If their signed paths from bar(a_j),bar(a_s) to x_l,x_h respectively share a literal, concatenation yields bar(a_j)→x_h, contradictory to the feasible U_h word. If they share opposite literals, reverse-complementing the second implication path and concatenating gives bar(a_j)→a_s, contrary to O's feasible simultaneous negative contacts. This includes all signed endpoint cases. The appended extra contact edges into U_l and U_h cannot cross or meet the other route, since their physical hidden endpoints are distinct and the original drawing is plane. If a route touches other polygon boundary hidden poles, it can be perturbed slightly into the exterior away from those finitely many nonendpoint touches while preserving disjointness. Hence these disjoint exterior paths connect alternating boundary pairs, impossible on the exterior disk by Jordan separation.

This contradiction proves the degree-minus-two pure-C corner bound for every neighboring old degree. Summing over all remaining old vertices gives

    pure-C old corners <= sum_old (degree−2) = d'−2r = r+D.

The repeated-neighbor-sector argument is essential; simply assuming all neighbors distinct from their degree would not justify this universal version.

## 2. Five-, six-, and seven-face obstructions with exactly two old vertices and no matching

We first give one more useful exterior-path observation for these small faces. In a simple face with no matching or auxiliary bridge boundary edge, all boundary hidden poles have their matching edges outside. No physical hidden vertex is in the open face. Thus any comparator traversing its interior must directly connect two of its actual boundary hidden poles. If a conflict path from required negative pole a to another pole x is not wholly exterior, take its first interior comparator. Its sign arc originates at the positive literal of a boundary pole h. The preceding part of the signed path proves the conflict between the negative requirements of a and h by an exterior physical route. In particular a can be incompatible with h only if their joint negative requirements do not occur in any feasible old trace. One may truncate at h, which gives an exterior conflict path starting and ending with matching edges. Reversing and complementing the original signed path gives the analogous truncation at its other end. This remains true when the target pole is outside the face rather than on its boundary. A signed path cannot use a positive source literal or continue beyond its chosen terminal literal if chosen simple.

For a cycle of four or five hidden boundary poles in which every consecutive pair of negative requirements is feasible, two incompatible diagonal pairs with alternating endpoints admit no intersecting exterior conflict routes: if they share a signed coordinate, either the same-sign or opposite-sign concatenation would give a forbidden incompatibility of a consecutive feasible pair. For four boundary points this is immediate. For five, any four selected boundary points have at least one feasible consecutive pair in each of the two alternative pairing patterns (only one boundary point was omitted). This verifies both possible sign intersections. Vertex-disjoint exterior routes between alternating boundary pairs are impossible by Jordan separation. We will also apply that sign-intersection argument where an exterior route is appended to an old contact edge, using feasibility of the corresponding old-word pairs. Boundary contact edges used in appending can be perturbed slightly to the exterior without creating intersections.

The small faces considered below are simple. More explicitly, for a connected simple triangle-free graph, a repeated vertex in a facial walk of length<=7 splits its walk into closed subwalks of lengths at least two. If the walk uses only S and C sides, a length-two subwalk would immediately reverse at its turning vertex, forcing degree one there. Every S endpoint has a distinct matching edge and every C endpoint has either a matching edge or old degree at least three, so such a reversal is impossible. The shortest nonbacktracking closed walk has length at least four in a simple triangle-free graph. Two such subwalks would give length>=8. Hence any length<=7 facial walk using just S and C sides is a simple cycle. Five-faces in general are simple since any repetition would split off a walk of length one or three, or two plus three, all impossible in a loopless triangle-free graph.

In a no-M face with precisely two old vertices A,B and no bridge boundary sides, the two arcs between A and B consist of a C edge at each end and a run of S edges in between. Each such run has length at most two by the no-three-consecutive-S rule. We exclude every case with a total of one, two or three S edges, detailed below. Old A and B may each have arbitrarily many original extra contacts. Whenever an S word shares a boundary contact with A or B, incompatibility of their positive traces must come from the other endpoint of that S word conflicting with some extra/contact requirement of that old. This follows because the shared sign and all the old's own required sign pairs are feasible.

### 2a. One S edge (five-face)

Cyclically write A--p--B--q--r--A, with S(q,r). A requires p,r, B requires p,q. Disjointness with the S word forces q incompatible with some contact a of A and r incompatible with some contact b of B. The two paths q→a, r→b cannot share a coordinate: same-sign concatenation makes q,b or r,a incompatible (both feasible in the corresponding old); opposite-sign concatenation makes q,r incompatible (feasible S). Neither path visits the coordinate p because it is feasible with both endpoints of each conflict. Neither can enter the face, since all its boundary hidden poles other than its own endpoint are either p or the endpoint of the other disjoint route; alternatively the first-interior-comparator observation excludes any possible source-positive boundary literal. Appending contact edges a--A and b--B gives two disjoint exterior paths connecting q to A and r to B, whose endpoints alternate. Contradiction. This is the full-degree version of the earlier five-face lemma.

### 2b. Two S edges divided (1,1) (six-face)

Cyclically write A--p--q--B--r--s--A, with S(p,q), S(r,s). A requires p,s and B requires q,r, so the consecutive negative pairs along the hidden-pole cycle p,q,r,s are feasible. The S(p,q) word forces a conflict q with some contact of A and p with some contact of B. These can be chosen as exterior routes. Indeed if the first path enters the face through a comparator, its first interior arc must start at s positive: q is compatible with p (S), r (B), and itself, leaving only s as a possible incompatible boundary pole. Truncate at s, an A contact. Similarly the second conflict path, if interior, can be truncated at r, a B contact. These exterior routes, with their appended A/B contacts, are disjoint: same-sign intersection forces q with the chosen B contact or p with the chosen A contact incompatible, and opposite-sign intersection forces p,q incompatible; all these pairs are feasible. Their endpoints alternate along the boundary A,p,q,B,..., contradiction.

### 2c. Two consecutive S edges (2,0) (six-face)

Cyclically write A--a--b--c--B--z--A, with S(a,b), S(b,c). The two disjoint consecutive S words force a,c incompatible by majority closure (a witness for a,c and witnesses for both S words would have a majority making a,b,c all negative). Their conflict path is exterior: a is compatible with b and z, and a simple path stops when it reaches target c, so no other boundary positive pole can start a first interior comparator. The S(a,b) word also forces b incompatible with some contact x of A. This too has an exterior route; if it starts an interior comparator, the only possible boundary-positive starting pole is z, since b is compatible with a and c. Truncate at z, an A contact.

The a→c and b→x paths are coordinate-disjoint. A same-sign intersection forces b incompatible with c; an opposite-sign intersection forces a incompatible with b; both pairs are feasible S words. Append the A contact edge to the second route. Exterior endpoints a,c and b,A alternate, contradiction.

### 2d. Three S edges (1,2) (seven-face)

Cyclically write

    A--p--q--B--r--s--u--A,

with S(p,q), S(r,s), S(s,u). All consecutive pairs in the boundary hidden-pole cycle p,q,r,s,u are feasible, via the S words or the two old words. The two consecutive S words force r,u incompatible.

We first show that a conflict route r→u is exterior. If it enters the face through a comparator, the first interior arc can only start at p positive: r is compatible with q (B) and s (S), and a simple path stops at its chosen u target. Truncating gives an exterior r→p conflict. Reverse-complement the same full path. It also has an interior comparator, and its first such arc from the u-required end can only start at q positive (u is compatible with p and s), giving an exterior u→q conflict. These two diagonal exterior routes p--r and q--u have alternating endpoints among the boundary poles, and are coordinate-disjoint by feasible consecutive pairs, contradiction. Thus r,u admit an exterior conflict route.

It follows that neither p,s nor q,s can have an exterior conflict route. Either would alternate with r,u around the boundary; for both possible signed intersections at least one cross pair is a feasible consecutive boundary pair, so the two routes would be disjoint, impossible in the exterior disk.

Finally, as for the shorter S(p,q), that word forces q incompatible with some contact of A and p with some contact of B. Both have exterior conflict routes. If the q path first starts an interior comparator, its boundary-positive starting pole cannot be p or r (compatible) or s (that would give a forbidden exterior q/s conflict just ruled out). The only remaining possibility u is an A contact: truncate there. Similarly for the p path, the only possible incompatible boundary pole reached on first starting an interior comparator is r, a B contact (p,q and p,u are feasible and exterior p/s is ruled out). The resulting exterior routes appended to A/B are disjoint by the same-sign/opposite-sign argument of 2b. Their endpoints q,A and p,B alternate on the boundary, contradiction.

This completes all no-M, no-bridge simple faces with exactly two old vertices and one through three S edges. The exclusion of cases with four S edges (two runs of length two) is not needed and is not claimed.

## 3. Improved joint face excess bound

Write O_F now for **all** remaining old corners of a face F, regardless of degree; count repeated boundary occurrences with multiplicity. Let S_F,M_F be its S and M sides. If B_F counts auxiliary joining bridge sides, the C side count equals exactly 2 O_F, since no C edge joins two old vertices. Hence

    ell = S_F + M_F + 2 O_F + B_F,
    w_F = S_F + O_F − 2 M_F = ell − O_F − 3 M_F − B_F.

A joining bridge contributes both sides to a single facial boundary, so B_F is even. The no-three-consecutive-S rule also yields S_F<=floor(2ell/3). Sum w_F over the entire sphere: edge sides count twice and old corners sum to d', giving

    sum_F w_F = 2m + d' − 4t.

For quadrangles, only pure-C can have positive weight, exactly O_F. The other types have weight 0 (one old, one M, one S) or −2 (two M, two S). By Section 1,

    sum_{ell=4} w_F <= r+D.

For longer faces we show the sharper bound

    w_F <= (3/2)(ell−4).

At ell=5, a simple five-cycle has no auxiliary bridge. If O_F=0, then S_F<=3 and M_F>=2, so w_F<=−1. If O_F=1, the three hidden sides cannot all be S, so M_F>=1 and w_F<=1. If O_F=2, the one hidden edge must be M by Section 2a, and w_F<=0. Thus w_F<=1.

At ell=6, any w_F>=4 would force O_F+3M_F+B_F<=2, hence M_F=0. If B_F=0, then O_F=0 or 1 gives too many consecutive S sides, while O_F=2 would mean two S sides, prohibited by Sections 2b–2c. If B_F=2, then O_F=0 and every other side is S. The two joining-bridge darts split the facial boundary into two closed nonempty subwalks of S sides: at each endpoint of an auxiliary bridge the original Q component has another edge, since every matching pole has its match and every old has degree>=3. Neither subwalk can be length two (immediate reversal at an S endpoint is impossible), or length three (no triangle), hence each has at least four sides. This contradicts ell=6, or directly violates the consecutive-S rule. Therefore w_F<=3.

At ell=7, w_F>=5 again forces M_F=0 and O_F+B_F<=2. If B_F=2,O_F=0 then there are five S sides, more than floor(2ell/3)=4. If B_F=0 and O_F<=1 there are likewise too many S sides; if O_F=2 there are three S sides, excluded by Section 2d. Hence w_F<=4.

For ell>=8, the integer count and the C-side equality give

    w_F <= S_F+O_F <= floor(5ell/6) <= (3/2)(ell−4).

The last inequality holds at ell=8 since floor(40/6)=6, and for all ell>=9 by the corresponding real-number inequality. These estimates include non-simple facial walks by multiplicity; no unverified simple-boundary assumption is used for large faces.

The total long-face weight is at most (3/2)sum(ell−4)=3X. Since d'=3r+D,

    2m + 3r + D − 4t <= r+D+3X,
    2n <= 4t+3X.

This proves the refined bound n<=2t+(3/2)X with degree excess D exactly canceled. Combining it with n<=3t−4−D−X, or simply n<=3t−4−X, gives

    5n <= 13t−12.

Finally f(t)=max(2t,floor((13t−12)/5))=2t+max(0,floor((3t−12)/5)) has f(t)−f(u)>=2(t−u) for t>u>=1, so physical normalization preserves a hypothetical counterexample. The t=1 bank has at most two disjoint nonempty traces, and a direct jump from t>=2 to zero by one reduction leaves at least three old words in a one-state bank, impossible. This proves the general theorem prior to normalization.

## 4. Independent finite controls

The JavaScript companion audits 1,155 canonical neighbor-label sequences with no consecutive identical labels for d=3,...,9; 1,148 contain repeats. It verifies the minimum repeated interval has all 1,515 interior labels distinct within their interval, and tests the exterior alternate-diagonal rule for every crossing pair on cycles of length four and five, with all possible noncrossing exterior subsets (three and eleven). The seven-face cases independently check all noncrossing choices when r/u is or is not exterior, forcing r/u or forbidding the competing crossed diagonals. It verifies the refined integer face-weight inequality for 11,332,507 allowed count tuples for lengths 5,...,180, and 130,816 normalization budget pairs up to 512. Previous companion replays b5-general-faces and b5-eight-thirds separately verify the majority, signed-intersection, shortest-chord and exact sphere controls. This replay is not an enumeration of physical graph embeddings; all new universal obstructions are proven by exterior-disk topology.

**Scope.** The normalized quadrangulation case now meets the conjectural 2t bound for *all* signed hidden banks, and an arbitrary realization must use nonquadrangular face excess to exceed it. We do not claim that enough long-face excess can always be eliminated. In particular the general 13/5 upper line does not settle c(8)=16 or c(t)=2t; further control of long faces or a concrete actual-plane larger clique is needed.
