# A4: direction-sensitive three-cap pair count from the lower hull

## 1. Statement

Let P be n≥5 actual points in R³, with distinct horizontal projections, no three projected points collinear, and no four original points coplanar. A downward cap is a closed halfspace z≤a x+b y+d, with a fixed vertical direction. Let N_3^↓ be the number of unordered distinct pairs of P contained in some downward cap of at most THREE sites. Let b be the number of vertices of the convex hull of the horizontal projections, and H the set of vertices of the lower convex hull (equivalently the labels individually exposable as the strict minimum of z−a x−b y for some slopes). For i∈H let b_i be the horizontal convex hull size after deleting i.

Then

    N_3^↓ ≤ 6n−3b−9 + Σ_(i∈H)(b−b_i).              (1)

In particular for b=3 the right-hand side is at most 6n−18, and for b≥4 it is at most 6n−2b−9. Hence for b≥5 this is a strict sharpening of the main book's general all-orientation three-cap count bound 6n−18 (which is stated for n≥11). In the fully convex PROJECTION subclass b=n, it gives N_3^↓≤4n−9. This is a direction-sensitive finite count, not a new exact value for arbitrary weighted δ↓ or the global K=3 LP gap.

We adapt the minimal-deletion multiset argument in main paper/geometric-transversals/chapters/17-segment.tex to the lower hull. The key is that a hidden point has a witness strictly BELOW it using three projected enclosing vertices, not a tetrahedron; the two-clamant duplicate charge is then excluded in the horizontal plane.

## 2. Exposure, strict cap traces, and lower triangles

For a site p write f_p(a,b)=z_p−a x_p−b y_p. A cap trace of size≤3 containing a specified pair can be made strict by a small increase of the intercept (the finite outside gap is positive), then a sufficiently small slope perturbation avoiding ties. Its labels occupy the first positions in increasing f order; conversely the first k labels at a generic slope form a strict downward cap. Thus two-/three-cap incidences can be discussed using first-two/first-three labels, taking k=2 or3 exactly when desired. A vertical limiting cap, if allowed, has the same finite strict trace after a sufficiently small tilt giving positive vertical component, so it adds no new pairs.

The lower hull projects to a triangulation of the projection convex polygon, with h=|H| vertices and b boundary vertices. This includes all projection-extreme labels. The generic assumptions imply triangular lower facets and no other site on a lower face plane. Every lower-visible label is strict minimum for some slope; every hidden label p has its projection strictly inside a triangle of three lower-visible projections whose affine interpolated height at that projection is strictly smaller than z_p. This follows by evaluating the lower convex-envelope height at the projection of p: the projection is interior, and no three projected sites collinear ensure it is not on a triangulation edge. This triangle is a **blocking witness**: any cap slope puts at least one of its vertices strictly below p's score, by their convex interpolation. Consequently deleting sites to make p lower-visible must meet every available such blocking triangle. The same holds after deleting one site whenever p remains hidden. For n≥5 the relevant single-deletion stocks still have a two-dimensional projection hull and enough points.

A pair of lower-visible sites belongs to a two-point cap iff it is an edge of the lower triangulation. For one direction, every lower edge permits a slope tying exactly its two endpoints strictly below the others (interior of its supporting slope interval; for a boundary edge choose the outward direction), then perturb very slightly. Conversely in a first-two ordering where i precedes j, all other sites have larger scores than j. Connect this slope by a straight slope segment to one strictly exposing j. The inequalities of j against all labels except i remain strict along the segment, and at the crossing i,j tie for first; their segment is a lower hull edge. A hidden site p belongs to a two-point cap with x iff deleting x exposes p. Necessity follows by deleting the first of the first two; conversely strict exposure after deletion gives p second in the full stock because x must lie below p (otherwise p was visible). Every such x is lower-visible: removing a site whose plane is strictly above the lower envelope everywhere does not change that envelope.

The number of lower triangulation edges is B=3h−b−3 by Euler for a triangulated disk. In particular all two-cap pairs are counted exactly by B plus the hidden-site contributions below.

## 3. One- and two-deletion blockers of a hidden site

For each hidden p define A_p to be the set of sites whose one deletion exposes p, a_p=|A_p|. They all lie in H. On the remaining sites other than p and A_p put an edge xy in D_p if deleting both exposes p. Discard isolated vertices. The two deletions are minimal, since neither endpoint alone exposes p.

Every blocking lower witness triangle for p contains all of A_p and meets every edge of D_p. Thus a_p≤3. For every vertex v of D_p, deleting v alone does not expose p; take any blocking lower triangle in that surviving stock. Its vertices exclude v, contain all of A_p and meet all D_p edges. Removing A_p from it gives a vertex cover of D_p of size at most k=3−a_p avoiding v.

We recall and prove the needed elementary cover bound. In an isolate-free graph with a vertex cover of size≤k avoiding each specified vertex, choose a minimum cover C of size t≤k and complement I. For the omission set S=C\C' of any cover C' of size≤k, S is independent and N_I(S)⊂C'\C, so |N_I(S)|≤k−t+|S|. For any independent subset T⊂C, minimum-cover optimality gives |N_I(T)|≥|T| (replace T by N_I(T)). Choose at most t omission sets S covering C, adding at least one new C vertex at each step; possible because every vertex can be omitted. If U is the previous union, overlap S∩U is independent, hence adding S increases its number of I-neighbors by at most k−t+|S\U|. Summing gives |I|=|N_I(C)|≤t(k−t+1), where isolate-freeness and independence of I give the equality. It follows that |V(D)|≤t(k−t+2)≤floor((k+2)²/4), and its independence number equals |I| (complement of a minimum cover), bounded by max_t t(k−t+1).

Apply with k=3−a_p. For a_p=0,1,2,3 respectively, |V(D_p)|≤6,4,2,0 and its independence number ≤4,2,1,0. An empty graph has empty retained vertex set. This avoids any need for a four-site enclosing tetrahedron or a special surviving extra vertex.

## 4. Initial multiset and one-deletion hulls

Start a multiset M with all E2 two-cap pairs, once each. Their count is B+Σ_p a_p.

For each i∈H delete i. Exactly those hidden p with i∈A_p become lower-visible; let t_i count them. The new lower hull has h−1+t_i vertices and its projection boundary has b_i vertices. Its edge count is

    B_i=3(h−1+t_i)−b_i−3.

All B−deg(i) original lower edges not incident to i remain lower edges: their exposing slopes still witness them. Also, for each newly exposed p, its a_p−1 surviving E2 partners in A_p are lower-visible and give lower edges after deletion by §2. These pairs are distinct from surviving original lower edges and from one another (they each have one originally hidden endpoint). Thus add to M all edges of this deletion lower hull that were not already E2, once each. There are exactly B_i−(B−deg(i))−Σ_(p:new)(a_p−1) such additions: every E2 pair on the new lower hull is one of the surviving original edges or a newly exposed p with its surviving single-deletion partner. All entries of M are genuine three-cap pairs (delete one site, expose a two-cap, then restore it without changing the other labels’ strict ordering witness).

Sum over i∈H using Σ_i deg(i)=2B and Σ_i t_i=Σ_p a_p. The multiset size is

    |M|=3B−3h+Σ_(i∈H)(b−b_i)+Σ_p(5a_p−a_p²)
       =6h−3b−9+Σ_(i∈H)(b−b_i)+Σ_p(5a_p−a_p²).     (2)

The count is a multiset count; duplicates will be used to pay missing pairs below rather than silently treated as new pairs.

## 5. Missing pairs and unique duplicate charging

A genuine three-cap pair px not already in M is not E2. Choose a strict first-three cap witness containing exactly one additional label y (which can be added if needed; if E2 it would already be counted). Delete y. The endpoints are now first two. If both lower-visible after deletion, their edge is in the deletion lower hull. If y∈H it would have been added to M; if y was hidden originally, deleting it leaves the lower envelope and lower hull edge set unchanged, so it would be E2. Thus one endpoint p is hidden even after deleting y, and necessarily the second-ranked endpoint. The other x is first-ranked there. After additionally deleting x, p is exposed. Neither x nor y belongs to A_p: x∈A_p would make px E2, y∈A_p would make p visible after deleting y. Therefore xy is an edge of D_p. Charge the missing pair to this hidden p, picking a single witness if there is a choice.

For a hidden p with a_p=0, there are at most six possible missing partners x by §3, so total contribution 0+≤6. For a_p=3, D_p has no edges, hence contribution exactly 5·3−9=6.

We need a further descent observation. If i∈A_p and xy∈D_p, choose a generic slope strictly exposing p after deleting x,y (the true exposing property is open). Both x,y must have strictly lower scores than p at that slope in the full stock, otherwise deleting just one of them would already expose p. In the lower triangulation after deleting i, p is a visible vertex but not a minimizing vertex for this slope. It has a lower-score adjacent lower vertex. To see this without importing an upper-hull edge, view the lower surface projected to the plane as a convex piecewise-affine height function, and subtract the fixed affine slope function. Along the projection segment from p to a minimizer, convexity gives strictly smaller value immediately. A triangle incident to p contains an initial segment (or an incident edge contains it); barycentric interpolation then forces a neighboring vertex with smaller value. Since only x,y have lower score than p, at least one of px,py is a lower edge after deleting i. Neither is E2 as x,y∉A_p. That edge was added to M.

For a_p=1, this proves that missing partners charged to p form an independent set of D_p: each D_p edge has at least one endpoint already added as a partner. Independence number≤2, so contribution under (2) is at most 5−1+2=6.

For a_p=2, the contribution in (2) already equals six. D_p has at most one edge xy. If missing partner y is charged to p, partner x must have been added to M in BOTH deletion hulls corresponding to its two A_p labels i,j, by the descent observation. These are two copies of a non-E2 pair px. At most one missing partner can be charged here, and we spend one duplicate copy of px to pay it.

We must exclude spending that same duplicate twice. The other possible claimant is x (a pair has only two endpoints), hidden with a_x=2 and missing partner w such that pw∈D_x. Claiming the same duplicate must use the same deletion labels i,j: since x appears in both of those lower hulls and was originally hidden, i,j∈A_x and |A_x|=2. As deleting y alone leaves p hidden, choose a strict blocking lower triangle for p in the stock with y deleted. Its labels contain i,j and meet xy; avoiding y forces its third label to be x. Hence the projection of p is strictly inside triangle ijx. Similarly, a strict blocking lower triangle for x after deleting w has labels i,j,p, so projection of x is strictly inside triangle ijp. Each then has strictly smaller perpendicular distance to the projected line ij than the other (the coefficient of the third vertex in a strict convex combination lies in (0,1)). This is impossible. Therefore the duplicate is spent at most once. This is the essential directional replacement for the four-dimensional affine-barycentric step of the indiscriminate cap argument.

For each hidden p the multiset terms and newly charged partners thus cost at most six total, either directly or by spending its uniquely allocated duplicate. Formally, N_3^↓=|M|−duplicates+missing≤|M|+missing−spent, since each uniquely spent duplicated key consumes one of the available excess multiplicities. Group the missing and spent terms by their charged hidden labels; the contribution 5a_p−a_p²+missing_p−spent_p is at most six in each of the four cases above. Combining with (2) proves (1).

## 6. Projection boundary simplification and scope

Deleting a lower-visible label that is not projection-extreme leaves the horizontal convex hull unchanged, so b_i=b. Deleting a projection-extreme label leaves all other extreme projections extreme, thus b_i≥b−1; because n−1≥4 and projections are generic, also b_i≥3. There are exactly b original projection-extreme labels, all contained in H. Hence Σ_(i∈H)(b−b_i)≤0 when b=3, and ≤b otherwise. This yields the stated 6n−18 and 6n−2b−9 bounds. For all projection-convex stocks (b=n), the expression becomes 4n−9. No sharpness assertion in that subclass is required for this upper bound.

This is not a bound for arbitrary halfspace orientation: the lower triangle and planar double-spend argument use the fixed downward direction. It is also a finite combinatorial count, not directly a weighted depth lower constant without further sampling/weighted reasoning. In particular the remaining global δ↓ problem is not closed.

## 7. Independent exact controls

The companion replay constructs genuine integer points with generic projection and lifted coordinates. It independently decides each possible strict first-two and first-three label subset by exact two-variable strict affine feasibility (Fourier–Motzkin elimination), not by assuming the lower-hull deletion formula. Separately it enumerates lower triangulations of the actual stock and all one-/two-deletions by exact oriented height signs, then checks hidden A/D conditions, the actual multiset edge counts, all missing-pair charges and duplicate disjointness. Convex-projection stocks and stocks with hidden low/high lifted points are both included. The proof above supplies all asymptotic quantifiers; the replay is an independent physical control.

### Replay output

Run `node A4-directional-three-cap-pair-bound-replay.js` and compare its compact JSON. The verifier uses 36 deterministic generic integer-coordinate stocks (six sizes n=5,6,8,11,14,18; fully convex-projection, triangular-projection-hull with hidden points, and unrestricted random projection/lifting). It checks 372 sites, including 117 genuinely hidden lower labels; 781,830 candidate lower-facet checks over the full and all one-/two-deletion stocks, 10,698 independent exact two-/three-subset feasibility instances with 582,648 strict one-variable eliminations. It identifies 534 true two-cap pairs and 1,021 true three-cap pairs, 790 true three-cap traces, and a total initial/deletion multiset size 999 with 934 distinct counted pairs. All 87 missing pairs are paid exactly as in the proof, including two actual nontrivial duplicate spendings with a_p=2 (n=8 and n=18 triangular-projection-hull banks). It independently checks 107 single-deletion labels, 78 minimal double-deletion blockers, all avoidable-cover and independence limits, and 3,745 exact assertions. A fully convex-projection n=6 bank attains its 4n−9 upper, but no sharpness for larger n is asserted. The data retain counts per actual stock and hidden label; the deterministic replay constructs all coordinates itself.
