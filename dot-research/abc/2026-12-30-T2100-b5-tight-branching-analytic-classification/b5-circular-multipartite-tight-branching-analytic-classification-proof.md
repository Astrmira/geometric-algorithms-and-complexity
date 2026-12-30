# Tight chromatic budget classifies all compressed circular multipartite orders; analytic branching lower

## 1. Results

Consider a feasible complete k-partite graph with k>=3 colors on one simple prescribed circular disk boundary, in the actual signed-pole model, without any new direct old-old comparison. Every old root is distinct. Hidden comparisons are unrestricted. Recall that its circular color partition is noncrossing and each color has at most two maximal runs.

Assume first that every split color (two runs) has a singleton old root in each of its two runs; unsplit contiguous colors may have arbitrary run lengths. Draw the noncrossing chords of the split colors. For each of their regions F use d_F for the incident split-chord count and L_F for the number of long unsplit colors in that region, a long unsplit color having at least two old roots. Define

    B = sum_F max(0, d_F+L_F-2).

Then the unrestricted minimum paid price satisfies the following:

- t_min=k-1 if and only if B=0.
- If B=1, t_min=k.
- If B>=2, the present argument gives k<=t_min<=k-1+B; exactness of the last upper is not asserted.

For the upper use the previous actual regional trivalent-tree construction (b5-circular-multipartite-regional-tree-price-proof.md). The new result is the unrestricted analytic lower: a network attaining the universal chromatic budget t=k-1 cannot have B>0. It applies to arbitrarily many colors and old vertices. In particular the former finite three-leaf-star exact-six result is now purely analytic; its three full finite checks remain independent controls, not premises. For singleton-run compressed words, tight price is precisely that the split-chord dual tree is a path (or has no chord). In the broader model with long split runs the condition B=0 remains necessary for t=k-1, but need not be sufficient; we do not claim that case solved.

The proof in fact establishes a more general conditional lower: whenever each multi-root color has a distinct actual pole directly contacted by two chosen roots of that color, selected as described below, the full paid budget is at least k-1+B. Opposite poles of one paid pair are allowed as two different distinguished poles. This conditional statement is not a tree-network assumption and is useful beyond t=k-1.

## 2. Tight budget supplies one common actual pole for every multi-root color, including the last color

Apply the necessary physical pivot-elimination theorem b5-circular-tight-multipartite-physical-pivot-elimination-proof.md. Its proof uses the general independent force-sign group theorem and exact actual conditioned deletion: at every stage with r colors and r-1 pairs, an independent forced-sign group must be a whole color, and conditioning its opposite must fix exactly one pair, else the sharp circular coloring bound is contradicted. Therefore it gives an ordering c_1,...,c_k and bijectively labeled original matching pairs (h_i,q_i=bar(h_i)), i=1,...,k-1. Every old root of c_i contacts the original actual h_i; the deletion steps introduce no new contacts. The surviving graph is always the exact complete multipartite induced graph on its surviving old roots.

At the penultimate stage there are just two colors and one actual remaining pair (h_(k-1),q_(k-1)). The first of those colors c_(k-1) has all roots directly requiring h_(k-1). Every root of the final color c_k must conflict with those roots and must have a nonempty trace. With only one coordinate left and no direct old wire, its word must be exactly the q_(k-1) requirement: an empty word yields no conflict, the h sign is compatible with the penultimate color, and both signs give an empty trace. This q contact already existed in the original graph, as conditional deletion merely deletes physical contacts. Hence every old root of the last color directly contacts q_(k-1).

The distinguished common physical pole for each color is thus h_i for i<k and q_(k-1) for the last color. These k actual pole vertices are pairwise distinct, although two are opposite ends of the same actual paid matching edge. In particular every multi-root color has a common pole available, even if it is the last color. We make no assumption that its whole word is just that pole, or that any other parts of the pay-pair network are tree-like.

## 3. A general actual-disk crosscut localization lemma

This step does not assume tight budget or pivot order. Take any actual productive disk realization of a complete multipartite demand. For each multi-root color c choose two distinct old roots A_c,B_c and an actual pole p_c directly contacted by both. Assume the chosen poles p_c are distinct across colors. They can be opposing poles of one paid pair; the lemma permits that. For all other colors choose their singleton old root. Keep just these old roots and delete the rest along with their incident contacts. No demand path uses another old as internal transit, so the exact complete multipartite graph on the retained roots is unchanged, and all old word witnesses remain feasible. Keep the actual paid pairs (unused ones may be retained).

For each two-root color use its physical two-edge crosscut

                   C_c = A_c -- p_c -- B_c.

It is an embedded simple arc with distinct endpoints on the original disk boundary and interior otherwise. The arcs for different colors are mutually disjoint: their poles and old endpoints are all distinct, and physical edges in the given drawing cannot cross. Cutting the disk along these disjoint crosscuts produces a collection of disk regions; the region dual graph, with one edge per crosscut, is a tree. Inserting each new crosscut divides one current disk region into two, proving these facts inductively. Each crosscut is shared by exactly two regions; its two old endpoints belong to the boundaries of those two regions only, since no other crosscut shares either endpoint. Every singleton root belongs to just one region's boundary.

Assign every physical matching pair to the unique region containing the interior of its actual matching edge. This matching edge cannot cross a crosscut; it may touch one or both crosscuts at its hidden endpoints. The interiors of two distinct physical edges do not overlap. The matching edge is not a crosscut edge (crosscut edges are old-to-hidden contacts), hence all its interior lies within one region. If a hidden pole is not on a crosscut it lies wholly inside that region; any pole at a crosscut is an endpoint of the same paid pair and may occur on more than one region boundary, but its paid pair is assigned once only. Denote the number of assigned pairs in region R by t_R; their sum is the original paid count t.

For each region R select as local old roots its incident crosscut endpoints and all singleton old roots on its boundary. Both retained roots of a crosscut color are consecutive on this local boundary, as their boundary arc A_c--p_c--B_c contains no other old root. All other local colors are singleton. We claim that the pairs assigned to R, retaining original edges with both endpoints among its selected old roots and assigned poles and lying in its closure, realize the exact complete multipartite demand on these local roots.

### 3a. Signed routes and how to enter a gate from the proper side

In the productive signed bank, a conflict path between two old words is a simple actual alternating path between them. At every visited matching pair it traverses the matching edge exactly once. When oriented from one old endpoint, the literal of the pole at which it enters this matching edge is forced negative by that endpoint's word, by the implication prefix. The other endpoint forces the opposite sign, by the reversed complemented suffix. In particular if an endpoint directly requires p_c-negative and the path visits p_c's pair, its matching traversal starting from that endpoint must be **p_c to its mate**, never the reverse: the reverse would force the mate negative as well as p_c, contrary to that word's nonempty trace.

No path uses an old terminal internally. At a crosscut C_c it can therefore enter/leave the region through only the hidden vertex p_c, not via either old endpoint or the interior of a physical spoke. A path that visits p_c necessarily traverses its matching edge (except at old endpoints, which are not p_c). Thus a simple signed path cannot pass through a crosscut more than once, regardless of whether it touches the crosscut at its hidden vertex tangentially or changes side there. The case where the visited matching edge has endpoints on two different crosscuts is allowed; it lies in the unique adjacent region between those endpoint arcs.

### 3b. Localize an arbitrary demanded route

Fix distinct-color local old roots U,V on the boundary of region R. Choose any original signed conflict path P between them. If an endpoint is a singleton of R, its path starts/ends in R. If it is one of the two roots of a crosscut incident to R, it may start/end in R or in the complementary component on the other side of its own crosscut. Deleting region R from the dual region tree leaves one component for each incident crosscut, with that crosscut its sole connection to R. This is a statement about actual partition regions; a physical path cannot pass between those components without meeting R, since any intersection of the crosscuts is excluded and old endpoint transit is not allowed.

Every internal excursion of P from R into one such complementary component and back would have to meet the same crosscut's hidden vertex twice. That is impossible by simplicity. If P starts outside R at a crosscut endpoint U, it lies in exactly the component on the other side of U's own crosscut C_U. Its other endpoint V is either a singleton of R or on a different incident crosscut (different color). Therefore P must enter R at the unique hidden vertex p_U of C_U. Its prefix from U forces the direction p_U--mate(p_U) at the visited pair, by Section 3a. To enter R at this gate, the actual matching edge must lie in R, not outside: if the mate lay outside, the traversal p_U to that outside mate would remain on the wrong side, and there would be no subsequent entry without revisiting p_U. More explicitly the only way to arrive at p_U from that outside component is by an actual old-to-hidden or hidden comparator edge preceding the matching step, since the reverse orientation of its matching step is disallowed. The edge after the matching step starts at the mate. Hence it enters R if and only if that matching edge enters R. A purported entry into R by a comparator after the matching step in the opposite direction would require mate-to-p_U traversal, already contradicted by the U word. A matching edge whose mate lies on another crosscut still belongs to its unique region R and has the same conclusion.

Replace the original prefix up to p_U by the original **direct old contact U--p_U**. This is a valid signed prefix shortcut: U actually requires negative p_U, the next matching step is exactly p_U--mate(p_U), and the original remaining alternating suffix still gives the demanded conflict. It preserves distinct hidden coordinate traversal, and the contact lies on the boundary of R. The same argument with the path reversed/complemented applies if V's final excursion lies outside its own incident crosscut. Replace that suffix by the old direct contact p_V--V. If both endpoints are opposite distinguished poles of one matched pair, the two shortcuts can result in just U--p_U--p_V--V, the legitimate single-pair route; they do not overlap in a conflicting order because the original path is simple and the two poles, if both visited, are traversed in their matching order.

There is no other excursion: after the prefix first enters R it cannot leave and return without meeting the same incident hidden vertex twice, unless it ends in the complementary component of the final endpoint V, which was just shortened. Thus the resulting signed conflict path lies wholly in the closure of R, with every traversed matching edge assigned to R. A path originally lying on portion of a crosscut uses only the physical spoke from/to its own old endpoint and its matching edge, so this possibility is also covered. The selected local edges retain it.

The argument does not say arbitrary unsigned physical paths localize; its prefix/suffix contractions rely exactly on the original direct required sign at each chosen common pole and the opposite-sign requirement carried by a productive conflict path. It does not require a conflict path between same-color roots (there is none).

### 3c. Exact local network and boundary

Every demanded cross-color pair of local roots now has a surviving actual signed route. Removing all other old roots, paid pairs and comparisons creates no extra conflict: original individual and same-color joint witnesses restrict to the retained bank. The established exact Boolean/continuous projection bridge thus gives exactly the desired local multipartite graph. The hidden poles on the artificial crosscut boundary can be made strictly interior by a sufficiently small thickening of those boundary arcs near their hidden vertices and spokes: the region is a disk, its finite retained graph lies in its closure, and the other-side edges not retained impose no obstacle. Old sites remain on the boundary, including crosscut ends on the original rim, and preserve the cyclic order. One can choose thin disjoint collar bumps around the crosscut interior, leaving the original rim as boundary near every old endpoint. Hence this is an actual disk model with no direct old-old edges, not an abstract cofacial contraction. Different local disks are used independently for lower bounds; no simultaneous embedding of their collars is required.

This proves the localization lemma.

## 4. Sum of the exact contiguous-block lower bounds

Let m' be the number of chosen crosscuts (one per multi-root color). In a region R write d_R for its incident crosscut count and s_R for its singleton-color old count. Its d_R+s_R local colors occur in contiguous blocks, exactly d_R being double-old blocks. By the exact consecutive-block price theorem b5-circular-multipartite-consecutive-block-exact-price-proof.md,

                  t_R >= d_R+s_R-1+max(0,d_R-2).

When d_R+s_R=1 the inequality is zero and trivial; when it is two the ordinary chromatic bound gives one, which is the displayed value since d_R<=2. There is no empty region in this count: with a crosscut system every region is incident to at least one crosscut, and with none the unique region has all k colors.

Every incident crosscut is counted exactly twice across its two regions, every singleton color once, and there are m'+1 regions. Thus

              sum_R (d_R+s_R-1) = 2m'+(k-m')-(m'+1)=k-1.

Matching pairs are assigned uniquely as proved above. Summing the local bounds gives the general conditional inequality

                 t >= k-1 + sum_R max(0,d_R-2).

Consequently at sharp t=k-1 every d_R<=2. The dual region tree of the full chosen crosscut system is then a path, or a single vertex if m'=0. This conclusion required no finite enumeration, no geometric rigidity of the original hidden comparator core, and no tree-sign normal form.

## 5. Relate the full actual crosscut system to the prescribed regional parameters

For each split color choose one old root from each of its two different runs. For each long unsplit color choose any two consecutive old roots in that run. Every such pair of endpoints has the common distinguished pole supplied by the tight pivot argument. The actual crosscut system is noncrossing and induces the same dual graph as any topological disjoint chord system with these endpoint pairs, since the cyclic old order determines which arcs are nested or disjoint. This can also be checked by successively cutting from a leaf chord: each splits the subdisk according to its two old endpoint arcs, so the component/region incidence is forced. The choice of a representative within a maximal color run does not alter the cyclic order of the split chords relative to other selected colors.

Start with the split-color chords only. Adding a chord joining the two chosen consecutive roots of a long unsplit color cuts off an empty boundary cap in its original region F. The chosen roots have no other old root between them on that run arc (they are consecutive original old roots), and no other selected chord can meet this cap. Distinct long unsplit colors give disjoint empty cap chords. Thus each such chord adds one leaf to the original region F, increasing its incident degree from d_F to d_F+L_F. All newly-created regions have degree one. With no split chords the same statement holds for the single original region. Therefore

                 sum_R max(0,d_R-2) = sum_F max(0,d_F+L_F-2) = B.

The conditional lower of Section 4 proves t>=k-1+B whenever the chosen pairs have distinct common actual poles. Every tight t=k-1 network has precisely those distinguished poles by Section 2. Hence tightness forces B=0, even without any tree-form assumption.

For singleton split runs, the prior regional tree construction uses exactly k-1+B pairs. If B=0 the general chromatic lower is attained; if B=1 the strict tight exclusion proves t>=k and the upper attains k. If B>=2 only k<=t_min<=k-1+B follows (unless the separate common-pole condition is known for all optimum-budget candidates). In the long split-run case the necessary B=0 condition at t=k-1 remains valid, but the absence of extra long-run proxy costs is not guaranteed.

For the smallest star A B A C D C E F E, B=1 and k=6, therefore exact t_min=6 analytically. The earlier 4518-stock finite star exclusion and its two path-dual positive controls independently verify this conclusion but are no longer needed in its proof.
