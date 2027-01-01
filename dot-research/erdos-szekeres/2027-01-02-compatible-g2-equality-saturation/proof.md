# Insertion saturation for compatible projective budget-two equality gaps

A new exact ordinary geometric pinned-gap theorem, building on B-worker compatible projective product Kraft (es-compatible-projective-kraft-mixed-budget-two-proof.md). The local budget between two extreme fixed anchors a,b is

    G(t)=max_{J inside(a,b)} [sum_(consecutive x,y in a,J,b)(H_xy-1) -1 - sum_{i in J} t_i],

including empty J; all interior old prices t_i>=1. The two projective views, anchored ranks alpha_i=H_ai−2, beta_i=H_ib−2, h_i=alpha_i+beta_i and compatible-order condition are as in that prior theorem. We prove:

**Theorem.** Suppose an actual compatible-order old stock Q has G=2 and total interior mass sum 2^-t_i=2. For every GP insertion p strictly between the anchors in x, the pinned maximum over written paths using only old paid interior labels, but evaluating rank terms on Q plus p, rises from 2 to 3 (in particular cannot remain 2).

Thus compatible budget-two equality gaps are completely insertion-saturated under arbitrary insertion, even if the new point would break compatibility. This is stronger than the prior compatible/mixed-side budget-two mass theorem: the inserted stock need not remain compatible. It does not settle the pinned mass inequality for arbitrary same-side nonnested budget-two stocks.

The one-point rank-increment bound from equality-insertion-saturation applies verbatim to pinned written paths: p is in just one open connector interval, and H on it rises by at most one, because a cup and cap between fixed endpoints use opposite sides of the chord. Hence a rise is at most one.

## 1. Equality, and the only difficult branch

Prior compatible product Kraft gives sum 2^-h_i<=1 and G=2 implies t_i>=h_i-1 (singleton bound). Equality mass two forces every t_i=h_i-1 and product Kraft equality sum 2^-h_i=1. In particular h_i>=2.

Suppose the unselectable insertion does not raise G. If the augmented stock is still compatible, or has points on both sides of the chord, the known all-compatible G2 or mixed-side G2 mass theorem already contradicts equality: give p a sufficiently large price to keep the ordinary augmented G at two; its positive weight would make total mass >2. The empty pinned path forces H_ab<=4 under nonsaturation, so mixed-side is indeed in the known compatible G2 scope.

It remains the one-sided old nested stock, with p on the same side introducing a nonnested anchored four. Normalize by affine transformation a=(0,0), b=(1,0), all finite points 0<x<1,y>0, reflecting y if needed. Use positive projective coordinates r=x/y,s=(1−x)/y. Old r,s increase together, but p is discordant with at least one old point: horizontal order of the two views reverses for these pairs. The old h_i cannot increase upon insertion, since old singleton paths now have score 1+h'_i-t_i<=2; all anchored ranks monotone, so h'_i=h_i and alpha,beta unchanged separately.

Recall the two positive-denominator views

    A:(u,v)=(y/x,(1−x)/x)=(1/r,s/r),
    B:(z,w)=(y/(1−x),x/(1−x))=(u/v,1/v).

For a single p and old jointly ordered r,s, every discordant q is on **the same original x side of p**: either r_q<r_p and s_q>s_p for all discordants, or r_q>r_p and s_q<s_p for all. Both types cannot occur simultaneously with the old componentwise chain (compare prospective q and q' to p). In the first case x_q<x_p, u_p<u_q, z_q<z_p; in the second mirror x↦1−x (exchange anchors and views and reverse written order, preserving H, score, prices). We may take the first case. Thus A pair p→q in A-horizontal order and B pair q→p in B-horizontal order both have **positive** slopes, since original x_q<x_p implies v_q>v_p and w_q<w_p. Each discordant q lies to the original left of p.

## 2. Two synchronized augmented scans despite one discordant point

For two incident edges at a finite vertex whose pairs are individually compatible (A and B horizontal sign agree for that pair), the comparison of their slopes reverses between A and B. Indeed the sign of slope difference is the orientation determinant of the three points divided by the product of the two nonzero horizontal differences (with a consistent ordering convention); projective A→B reverses orientation, while each horizontal difference keeps its sign. The comparison therefore reverses even if the pair of *other* vertices is discordant. This proves that, on the subgraph of compatible edges, ascending A and descending B agree on all local event comparisons needed by chain recurrences; likewise descending A and ascending B. Disjoint events commute for these recurrences. Compatible pairs have opposite slope signs because v,w=1/v vary oppositely, with compatible horizontal order. All discordant pairs here positive in both views.

For any edge at either endpoint with A slope M, elementary fraction subtraction gives the B slope

    m_B = -M/(v-uM).

Since u,v>0, compatible positive A slopes have M<v/u; discordant slopes have M>v/u and m_B>1/u. Compatible positive B slopes (A negative) have m_B<1/u. Thus at every incident vertex, each discordant event precedes **every compatible positive event** in each respective descending positive-slope scan. The inequality is strict; zero slopes and pole equalities are excluded by distinct original x and GP.

The four sign-restricted cup ranks from the prior theorem exist for the augmented stock without needing compatibility:

    alpha_i=A^-_i+A^+_i, beta_i=B^-_i+B^+_i,

where superscript minus is incoming negative cup, plus outgoing positive cup in that view. These are exactly anchored ranks as before. Construct two binary-word scans as follows, with H recording a unit X increment, V a unit Y increment.

* Phase 1: descend through **all positive B** events. Always update B+ outgoing cup coordinate Y on the B-source. For compatible pairs also update A− incoming cup coordinate X on the A-target, whose ascending negative A order is synchronized on all dependency comparisons. At discordant pair q→p in B order, only Y_q updates from Y_p+1; no A− update.
* Phase 2: descend through **all positive A** events. Always update A+ outgoing cup coordinate X on the A-source. For compatible pairs also update B− incoming cup coordinate Y on the B-target, whose ascending negative B order is synchronized. At discordant pair p→q in A order, only X_p updates from X_q+1; no B− update.

Thus the final word lengths are the exact A^-+B^+ and A^++B^- ranks. Starting coordinates zero; each update implemented by unit increments. At any compatible pair event, if written in **original** increasing x order i<j, the two post-update positions obey X_i<X_j and Y_i>Y_j in its own phase (negative A compatible event in phase 1 has common horizontal order same as original, positive A in phase 2 reversed). These positions strictly incomparable show their phase words cannot be prefixes of one another. This also provides the event-order and dominance rule for all pairs that separate in a given phase.

All discordant events at p precede its compatible events within each phase. In phase 1, p is a B-target in every discordant event, so Y_p=0 during these and X_p also not updated in them. Each old discordant q has its sole discordant event before any of its compatible events, hence obtains Y_q=1 from p while X_q remains0. Consequently every discordant old q's first word starts V. In phase 2, q is an A-target at its discordant event, so X_q=0 (no prior compatible event); p as source gets X_p at least one on its first discordant event, before any Y update. Hence the new p's second word starts H. These statements about word beginnings are the key gain from the shared-endpoint pole inequalities.

## 3. Old complete tiling and the four-corner tight-pair lemma

All old labels still have the same four component ranks individually: every component rank is monotone upon adding p, whereas alpha_i and beta_i stayed unchanged. Their augmented phase words may change but have exactly old lengths and area 2^-h_i. Any two distinct old labels are compatible and separated by an incomparable event in one phase, so their dyadic rectangles are disjoint. Total area one. Choose common virtual lengths K_1,K_2 at least all first/second word lengths incl p; every pair of virtual binary words extends exactly one old rectangle. Here a rectangle is a Cartesian product of half-open dyadic prefix cylinders. A label with an empty word spans the whole axis in that coordinate.

For each compatible pair including p, the augmented scans still give a separating event in a phase and hence disjoint rectangles. Thus every old rectangle meeting p's rectangle belongs to a discordant old label, whose first word starts V. This forces p's first word to be nonempty starting V: otherwise its cylinder contains an H-starting virtual word paired with any extension of its other word, necessarily covered by a nondiscordant old label. Choose any virtual pair (Vw_1,Hw_2) in p's rectangle (second starts H as proved). Let the four old labels be

    i = label(Vw_1,Vw_2),   k = label(Hw_1,Vw_2),
    l = label(Vw_1,Hw_2),   j = label(Hw_1,Hw_2).

Then l is discordant with p, so original x_l<x_p and A-horizontal p<l. Any old label in either right corner is compatible with p (its first word cannot start V, whereas every discordant old label has V prefix).

### Slice chain rule

Fix one virtual word in the other coordinate. For any two distinct **old** labels represented in this slice, their pair event must be in the varying phase, since their other words have a common extension and could not have the separating incomparable vertices there. The ordinary same-tail natural pairing argument applies in this phase:
For a pair of virtual words Vw,Hw with their actual labels, move the initial extra V through successive H positions and then flip it, obtaining consecutive word swaps whose prefix-grid difference intervals are strictly increasing. The other chain is obtained by flipping the last V and moving the extra H leftward through the preceding V's, with strictly decreasing intervals. For each two distinct projected labels, their true event-state step indices must lie in the relevant difference interval because all common vertices outside it are comparable to all vertices of both words. Prefix H dominance gives increasing **original** x order by the event comparison in section 2. Therefore the first virtual chain realizes full X-rank of the H-word target and the second realizes full Y-rank of the V-word source, with strict event-time orders. Repetitions at variable-depth endpoints remove only irrelevant steps after reaching the endpoint's actual prefix (or before leaving its prefix in the reverse chain); the proof is identical to the earlier complete-prefix-spectrum exact-tight-transport lemma. If the two virtual words belong to the same old label, its varying word must be empty and both ranks zero; use the zero-edge chain. All virtual words remain in the fixed slice and have actual old labels, so no missing-word issue exists.

Apply the slice rule in all four sides of the displayed block. In phase 1, increasing event time means increasing A slopes for A− incoming cups, and decreasing event time means increasing B slopes for B+ outgoing cups. In phase 2 increasing event time means decreasing A slopes, so reversing the original-order chain gives increasing A slopes for A+ outgoing cup from its right/original target toward its left/original source; likewise the decreasing-time virtual chain reversed gives B− incoming cup ending at its left/original source. Consequently the four sides give:

    l → j: A− incoming negative cup of length A^-_j (top first-coordinate pair);
    j → k: A+ outgoing positive cup of length A^+_j (right second-coordinate pair, reversed);
    l → i: B− incoming negative cup of length B^-_i (left second-coordinate pair, reversed);
    i → k: B+ outgoing positive cup of length B^+_i (bottom first-coordinate pair).

Arrows here mean increasing respective **view-horizontal** order, not necessarily original order. The two A chains concatenate at j into a lower cup of length alpha_j from l to k. The B chains concatenate at i into a lower cup of length beta_i also from l to k; since all vertices old and compatible, transform B back to A to get an upper cap with same vertex list/horizontal order. The two hull chains share l,k and otherwise lie on opposite sides of their chord, hence their union is an actual convex set of cardinality alpha_j+beta_i. It contains i,j with original x order i≤l<j (and i≤k≤j): all constituent slice chains stay in their original endpoint intervals by dominance. If one side collapses because a word empty, that leg has length zero and the same conclusions hold; l and k are distinct because l is a discordant first-V label while k covers first H. The diagonal i,j are distinct (one dyadic rectangle containing diagonal opposite corners would contain all four, contradict l and k distinct). Thus old H_ij>=alpha_j+beta_i. Prior compatible hull inequality gives reverse direction, so the paid pair (i,j) is tight at G=2 under prices t_i=h_i-1. All these true old chains use only old stock despite their words having been generated in augmented scans: every virtual word was projected onto the old tiling and every event slope belongs to its real old pair.

## 4. Replace just one lower-chain start and prepend p to the upper chain

Use phase-1 virtual natural cup transformation from **p itself** at virtual word Vw_1 to j at Hw_1, with second virtual word Hw_2 fixed. After the first operation every intermediate has first symbol H, so its old tiling label is compatible with p (all discordant labels start V). Every edge p to the next distinct projected label is therefore a compatible real pair; its phase event must be in phase 1 by shared second word, just as all later edges among old labels. The same step-interval/dominance argument gives an actual negative A incoming cup from p to j of exactly A^-_j edges. No intermediate equal p can occur after the first operation because p's own first word begins V. Endpoint prefix repeats handled as in the slice lemma. The pair p,j is distinct, so this initial leg is nonempty; original x_p<x_j and A-horizontal p<j.

Replace the old A lower leg l→j by this new p→j leg; append the unchanged j→k positive A cup to obtain a lower cup from p to k of length alpha_j. All its points have original x between i and j, including p since i≤l<p<j. For the old A upper cap l→i→k, prepend the actual edge p→l. Its A slope is discordant positive, strictly greater than the pole v_l/u_l, hence strictly larger than every compatible positive A slope incident to l (and than any negative one). Therefore it is greater than the first slope of the old upper cap, whether its first constituent leg is empty or not. Since l,k are distinct, that first edge exists. The new chain p→l→i→k is a strict A cap of length beta_i+1. It also stays within original x interval [i,j], and contains i.

The two new A hull chains share horizontal endpoints p,k and are internally disjoint, lying strictly on opposite chord sides. They contain i and j, so by positive-denominator projective invariance their original-coordinate union is convex with original x extremes i,j (all vertices in their interval, and i,j included). Its cardinality is alpha_j+beta_i+1. Thus

    H'_ij >= alpha_j+beta_i+1 = H_ij+1.

This contradicts nonsaturation: the previously tight paid pair (i,j) uses only old written labels, and its one affected connector term has strictly increased. Its endpoint anchored ranks are unchanged under the assumed nonsaturation. We obtain G^-=3 by the one-unit bound. This completes the difficult same-side branch and theorem.

## 5. Scope consequences and controls

The theorem transfers to equality tables with zero-anchor gaps as in equality-small-pinned-gap-saturation: any internal compatible G2 gap of exact mass2 is now fully saturated under any insertion. Thus if the total positive mass is two and there is one internal gap, the previously open branch with old H_ab=3 (nested) is closed; old mixed-side H_ab=4 was already covered, remaining interior same-side old H_ab=4 nonnested equality and one-sided boundary G2 are separate.

There do exist actual nested complete-product stocks with same-side discordant insertion leaving every old h_i unchanged. Example transformed (r,s) old ((3,36),(5,40),(29,44),(50,59)), new (49,64), original (x,y)=(r/(r+s),1/(r+s)) with a=(0,0),b=(1,0). Every old h_i=2 remains2, but the pinned old-paid G rises from2 to3. This is why the connector-pair construction is necessary; mere singleton rank saturation is false.

The independent exact replay builds both augmented phase scans, checks all four component ranks against actual anchor maxima, completes both virtual word axes, explicitly projects the four natural slice chains and p-to-j replacement, proves the old/new polygons convex with exact orientations, and independently verifies the old tight pair and one-unit actual H growth. It includes GP transformed stocks with complete product mass and variable h depths, both discordant orientations by mirror, including collapsed sides where an actual phase word is empty. No finite test replaces the above proof.

Final exact replay: 105 old compatible complete-product stocks n=4..10, 5,055 discordant insertion trials, 292 hard insertions preserving every old h (215 variable-depth), 156 mirrored cases, 681 discordant old-p pairs in the hard bank. All 1,041 explicit four-corner block witnesses projected genuine strict chains and lifted the actual old tight H by exactly one; 933 collapsed legs and 5,177 new convex witness vertex occurrences independently checked. The fixed small singleton-failure example is included. Preliminary discovery-only search also examined 13,330 discordants in stocks through n=11, finding many old h unchanged but no unchanged pinned G.
