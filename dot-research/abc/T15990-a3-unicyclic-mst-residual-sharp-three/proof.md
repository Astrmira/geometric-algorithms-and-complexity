# Sharp MST-subtracted residual factor three for all singly cyclic bridge blocks

## Theorem and scope

Let P be a finite set of distinct planar sites, no three collinear. Distances and nearest-neighbor choices may tie; cocircularities are allowed. Let G be an undirected strict navigating graph on P: for every ordered row (s,t), s!=t, some graph neighbor w of s has |wt|<|st|. Let T be any complete Euclidean MST. Write W for Euclidean sum of edge lengths. Suppose every component K after deleting the original bridges of G is a singleton or a simple cycle.

There is a genuine plane strict navigating graph J preserving every original bridge cut, with

    W(J)−W(T) ≤ Σ_K c_K [W(G[K])−W(T_K)]
                ≤ 3[W(G)−W(T)],

where T_K is the local complete MST (the restriction of T), c_K=2 if T_K⊂G[K], and c_K=3 otherwise. Singleton terms are zero. This does NOT assert J always contains every complete MST edge; in one of the two cases it is advantageous to omit the missing MST edge. The coefficient three is a sharp supremum even for all-distance-distinct, unique-nearest stocks having a unique unrestricted length optimum of cycle rank one. The actual lower family is independently proved in T15925. Consequently, for the ORIGINAL A3 unconstrained and plane Euclidean length optima U,C, if an unrestricted optimum has β=1, then

    C−W(T) ≤ 3(U−W(T)),

and the coefficient is exact. The earlier κ=(10+2√19)/3 general-unicyclic bound is superseded for this objective (its MST-containing output guarantee is still separate). The tied W0 baseline and multiple cycles sharing a nonbridge block are not addressed.

## 1. Prior exact geometry and block structure

Use the earlier bridge decomposition and first-contact angular visibility facts (A3-MST-subtracted-linear-cycle-tax; T11070 §§3–4; the contained-MST cycle theorem). Each original bridge belongs to every complete MST, and no other T edge crosses its original bridge cut. Distinct deleted-bridge blocks have strictly separated convex hulls; a nonincident bridge cannot meet a block hull. Hence T_K is the complete MST of the actual block sites. For a true target inside K, strict G paths cannot leave and return through a bridge. For an outside target, every strict path from K enters the unique outward branch through its true inward gate; that gate has strictly smallest target distance within K. It follows that for each directed original cycle edge s→t, the vertices improving on s toward any true target q paid by t are a nonempty terminal suffix of the complementary cycle path from s to t. Indeed this strict sublevel, excluding s and containing t, is connected on the cycle by the decreasing paths to the unique gate/target. Therefore if a collection of candidate vertices jointly pays every target in that directed edge's full target list, its LATEST vertex on the complementary path alone pays all. Ties in target distances are harmless because the sublevel is strict.

A global complete MST edge is strong Delaunay: its closed diameter disk contains no other actual point, since a third point there would have strictly smaller distances to both ends and its shorter two-edge path would exclude the MST edge. Strong Delaunay means a circle through the two endpoints with all other sites strictly outside; in particular its straight edges are plane under no-three-collinear.

We recall two precise ordinary geometric facts used below.

**Crossing endpoint transfer.** Suppose xy crosses ab at p in their interiors, with split positive lengths |xp|=l,|py|=m,|ap|=h,|pb|=k. If ab is strong Delaunay, then lm>hk by the strictly empty circle through a,b and quadratic power interpolation from x to y. More generally lm≥hk alone suffices for the local four-site crossing transfer: for every t such that Δ(x,y)=|xt|²−|yt|²>0, at least one of a,b strictly improves x. Indeed

    Δ(x,a)= [l/(l+m)]Δ(x,y) + [h/(h+k)]Δ(b,a) + lm−hk,

and the analogous expression for b uses k/(h+k) and Δ(a,b). The nearer of a,b has nonnegative second term, and the first is strictly positive even at product equality. The reverse direction y→x has the same property.

**Empty first-contact angular wedge.** Suppose a plane actual base B and a guide segment su. If unobstructed, keep su. Otherwise let p be its first proper contact with a base edge h, and choose an endpoint w of h that jointly improves all assigned true targets. The triangle conv(s,p,w), except s, is in each assigned open target disk by convexity. The actual vertex v in that triangle with least angle from ray sp toward sw gives a visible real spoke sv paying all those targets; |sv|≤max(|sp|,|sw|). The corresponding empty wedge is bounded by sp, a subsegment pq of h (q is ray sv meeting h, q between p and w), and sq. No base edge or other actual vertex lies in its interior. See prior T11070 §§3–4 for the rigorous GP corner argument.

For a PLANE guide stock and plane base, those same empty wedges imply:
(i) unblocked spokes do not cross any other spoke, and two opposite-direction spokes of the same guide do not properly cross;
(ii) if two spokes from distinct guide segments cross properly, both contacted a COMMON base edge, and each other's first contact belongs to the interior of its base subsegment pq. In particular they cannot cross if they chose the SAME contacted endpoint w: this would force both p' between p and w and p between p' and w, impossible. Nor can spokes on opposite halfplanes of the contacted edge's line cross. This last same-endpoint observation is new use of the old common-base lemma, not a new general wedge theorem. The facts follow because a visible crossing segment must cross the empty wedge's protected guide sp to exit, and a different noncrossing guide entering the wedge can end only on interior of its base side pq. No through-site, corner or nontrue endpoint traversal is allowed; the no-three-collinear and plane-base/guide hypotheses are as in the old proof.

For an original bridge contacted by an internal guide, the unique inward endpoint w∈K jointly improves every assigned actual target: for targets in its outward branch this follows from obligatory G paths through w, for other targets from strong-Delaunay crossing transfer and the inward endpoint strictly nearer than the outward endpoint. In particular for ANY internal actual guide xy (not necessarily original), taking actual targets y and x proves |xw|<|xy| and |yw|<|xy|. The wedge shortness applies even for a long incident bridge.

## 2. Exact missing-MST structure

The earlier all-MST Kruskal two-witness theorem implies |T_K\G[K]|≤1 since the cycle rank is one. If zero, the prior contained-MST singly-cyclic proof gives factor two (one surplus edge, each direction obtains one short visible spoke, opposite-direction spokes do not cross).

Otherwise let the missing f=ab have length r. At its Kruskal merge, the two original strict endpoint navigation rows supply distinct surplus edges e1=au and e2=bv with

    |bu|<r, |av|<r, R=W(G[K])−W(T_K)=L1+L2−r,

where L1=|au|, L2=|bv|. Because there are exactly two surplus edges, these are the two; all four endpoints distinct, and both cross the fundamental complete T cut of f. Denote the full T\{f} sides A,B containing a,b respectively, so u∈B, v∈A and every cross pair has length at least r. Hence L1,L2≥r and R≥max(L1,L2)≥r. On K, the forest F_K=T_K\{f}=G[K]\{e1,e2} consists precisely of two paths from a to v and from b to u. (Deleting two disjoint cycle edges leaves two paths; they are the two T_K\{f} components.) Thus T_K itself is the simple path

    v ... a — b ... u.

This structure holds for every arbitrary complete MST, including ties, since the strict witnesses at weight r are in the opposite Kruskal parts and hence opposite sides of the final tree cut. No minlength optimality of G is used.

## 3. Same-side crossing exclusion (new)

The original guide e1=au cannot cross ANY strong Delaunay edge h=xy whose two endpoints both lie on A, even if that edge lies outside K. The analogous statement for e2=bv and B holds.

Proof. Consider the circle of center b and radius r. Its power P(z)=|zb|²−r² is zero at a, strictly negative at u, and nonnegative at every vertex of A by the full T cut property. If the two guides meet properly at p, power interpolation yields

    P(p) < −|ap||pu|,        P(p) ≥ −|xp||py|,

using respectively the a,u and x,y segments. Thus |xp||py|>|ap||pu|. But the strictly empty circle through strong Delaunay edge xy gives the reverse strict product inequality from the two actual other endpoints a,u strictly outside. Contradiction. The proof is valid even if some cross distances equal r. In particular every T edge properly crossing au has its endpoints on B (f shares a, hence cannot cross); every T edge properly crossing bv has its endpoints on A. The two sets of possible T contacts are disjoint. If the contacted edge is internal to K it therefore separates the actual guide's endpoints in the T path; if it is a bridge, the previous inward gate argument applies.

For such an internal T contact on the opposite side, choose the later endpoint w in the original guide's complementary cycle path (orientation from its source s toward its original target t). It pays every original target of s→t by strong-Delaunay transfer and the suffix rule. For a contact on the T path of the guide it is also the endpoint on the t side of the corresponding T cut. Indeed au's contacts lie on the b-to-u path, and bv's lie on the a-to-v path, so the T path and original complementary path have the same order on the contacted edge in either direction. If h=xy with x on the s side, y=w on the t side, and intersection p, then

    |xp|+|py|=|h| ≤ |xt| < |xp|+|pt|

by the MST cut and proper crossing. Thus |py|<|pt| and |sy|≤|sp|+|py|<|st|. The visible wedge therefore gives one real spoke of length ≤|st| covering the entire original direction, with strict inequality when actually blocked. This proof handled all contact types without the earlier same-cut lens case distinction.

## 4. Noncrossing original surplus case

Assume au,bv do NOT cross properly. Use the entire complete T as visibility base and these two edges as plane guide stock, four original directions. For each use the full original target list (including targets that might also be supplied by T, especially by the missing f). The preceding section gives at most one visible spoke per direction of length ≤L_i. Within the same guide, opposite-direction spokes cannot cross. Spokes from different guides cannot cross because a crossing would require the same first contacted T edge by the old empty-wedge theorem, whereas Section 3 excludes any common contacted T edge. Unblocked spokes cannot cross either.

Keep F_K=G[K]∩T_K, plus the at most four actual spokes, and DO NOT buy f unless one of the spokes actually equals f. All original rows are covered, since the four full target lists were transferred and every other original edge retained. All spokes visible to the entire T, so removing a visibility-only absent edge cannot spoil planarity. The plane residual satisfies

    W(J_K)−W(T_K) ≤ 2(L1+L2)−r
                     =2R+r ≤3R.

This is the sharp case of the result; the lower rhombus family has noncrossing original surplus diagonals as segments with each crossing its opposite forced path.

## 5. Crossing original surplus case

If au and bv cross properly, choose names (swap a↔b and u↔v if required) so the product of split lengths of au is at least that of bv. By the local transfer identity Section 1 for e1=au, its a→u direction has a common improving endpoint b of bv, and u→a has common endpoint v of bv, since b and v are respectively the LATEST of the two endpoints on the appropriate original complementary path. This holds for all true lists, including exterior targets, and at equal products.

We can therefore keep f=ab as an already-paid part of the complete T to satisfy all original a→u rows. Replace the opposite u→a direction by the SINGLE directed guide u→v, assigned exactly the full original u→a list; it has length L'=|uv|. Keep the two directions of bv assigned their original full lists. The two new undirected guides bv,uv share v and are plane. Moreover a,b,u,v are the vertices of a convex quadrilateral whose crossed diagonals were au,bv; ab and uv are opposite boundary sides (no three collinear), hence they do not cross. Strict triangle inequality through the crossing point of the diagonals gives

    r+L' < L1+L2, hence L'<R.

Make the two e2=bv direction spokes against T by Section 3, each ≤L2. For the new direction u→v, if it contacts a bridge use the inward gate. If it contacts an internal T_K edge h, then h lies on the path from u to v and separates them; h cannot equal f because ab,uv are opposite quadrilateral sides. Choose the endpoint y of h toward v on that path. This y jointly improves all assigned original u→a targets:
- If h is on the b-to-u path in B, its order from u toward v is the same as the original complementary path u...b–v...a. Strong Delaunay crossing transfer and the suffix rule choose endpoint toward b (same as toward v).
- If h is on the a-to-v path in A, BOTH endpoints improve all assigned targets. Indeed v already improves all these targets, and the entire A path follows v in the original u-to-a complementary path. The strict suffix rule makes every vertex of that path improving for all these targets.

Since h separates u,v in the T_K path, the cut and triangle inequality from Section 3 (applied to guide uv) prove |uy|<|uv|. Thus the one visible spoke for u→v has length ≤L'.

It remains essential to show simultaneous noncrossing of the three real spokes. Two from the same bv guide cannot cross. An unblocked spoke from the other guide cannot cross either. If a pair of spokes from the distinct guides cross, the plane-guide common-base lemma says their first contacted T edge h is the same.
- For a bridge h both use its unique inward gate, hence the SAME endpoint. The empty-wedge same-endpoint consequence forbids the crossing.
- For an internal h, e2=bv can only contact edges on A by same-side exclusion. Consider b→v: its endpoint toward v along the original complementary path is also the endpoint toward v on the T path. This agrees with u→v's chosen endpoint. Again no crossing.
- For v→b: because the two guides vb and uv both cross h and share v, their respective sources v and u lie on OPPOSITE sides of h's line. Their wedge triangles are contained in these opposite closed halfplanes, so their real spokes cannot cross properly. (The common boundary on h cannot give a proper crossing.)

Thus all three visible spokes are simultaneously plane with the whole T. Purchase T_K and these spokes, preserving every original row: a→u paid by f, u→a by assigned uv spoke, bv directions by their spokes, all original F_K edges retained. Their actual residual cost is at most

    W(J_K)−W(T_K) ≤ 2L2+L' < 2R+R=3R.

This proof did not assume two independent short original replacements can be made compatible. Indeed that tempting assertion is false even on a true unrestricted length optimum; the archived actual crossing counterexamples supply an independent barrier. The new crossing-to-plane-guide transfer is required.

## 6. Whole graph and sharpness

All newly selected actual vertices lie in the original block hull: contained-MST and noncrossing cases use internal endpoints/contacts and inward bridge gates; crossing case uses u,v and all other real endpoints in the same K. Different block hulls strictly separated, so the per-block constructions are compatible. Each new segment is visible to all of T, in particular retained original bridges. Preserving every original row gives strict navigation. Keeping every original bridge and making only within-block substitutions preserves its original cut; because the final graph navigates it is connected and those bridge edges still alone cross their cuts. Therefore summing the local bounds yields the displayed theorem, including the case of multiple independent cycles. The exact lower family in T15925 has U−WT→2 and C−WT→6 with β=1. This confirms the sharp unrestricted constant three. For contained-MST cycle blocks, prior lower two and upper two still match exactly.

## 7. Controls and dependency scope

The new self-contained Python control audits actual rational intersection coordinates, each chosen true empty wedge and the entire original target list, the two opposite cut path structures, the same-side crossing exclusions for the full global cut, local split-product transfer including ties, genuinely shared contacts and same-endpoint/opposite-halfplane arguments, every final ordered row, all pair planarity and original bridge cut preservation, and the signed Euclidean length inequality using exact rational square-root interval controls. It includes the real sharp rhombus, the earlier >2 physical witness, and both original-short-repair crossing counterexamples, plus generic random and small-grid tied stocks. The analytical proof is independent of these finite checks. Dependencies are the earlier standard geometric lemmas cited in Section 1 and the lower-three theorem; the new contributions are Sections 3–5 and the resulting exact full β=1 constant, not the old first-contact machinery. No new claim for general A3 multicycle blocks.
