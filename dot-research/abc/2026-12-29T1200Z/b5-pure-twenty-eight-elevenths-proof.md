# Further facial obstructions and pure-poset coefficient 28/11

## Results and notation

For arbitrary signed physical planar B5 networks, after the safe normalization and suppression of degree-two old sites, every simple face with no matching or auxiliary-bridge side and exactly two remaining old corners must be a pure-C quadrangle. Moreover such a face with exactly three remaining old corners cannot have just one or two S sides. These strengthen the small-face structure of b5-thirteen-fifths.

For the **pure poset subclass**, i.e. the hidden sign bank admits normalized all-zero and all-one assignments so every comparison wire joins opposite normalized sign types, this leads to the improved uniform bound

    c_pure(t) <= max{2t, floor((28t−15)/11)}.

For small budgets one should take the minimum with the general 13/5 line and the already exact c(t)=2t for t<=7. The new pure-poset leading coefficient 28/11 is strictly below 13/5; the conjectural full 2t bound remains open.

We use the previous reduced triangle-free physical graph Q: after safe physical deletions, suppress all degree-two old sites into S edges on actual physical contact poles, remove hidden comparisons, retain matching edges M and contacts C to remaining old sites. If disconnected join by auxiliary bridges **only between actual hidden poles of distinct components** (each joining region's corresponding component boundary contains a hidden pole, since no old-old edge or isolated old exists), so old degrees and their face corner counts are unchanged. Q admits no three consecutive S sides on a facial walk. Let m be the suppressed old count, r remaining old count, d' their summed degree, D=d'−3r, X=(1/2)sum_faces(ell−4), n=m+r. The previous full-degree pure-C corner lemma gives sum of pure-C face old corners at most r+D. We use the exact joint weight

    w_F = S_F + O_F − 2 M_F = ell − O_F − 3M_F − B_F,

where O_F counts all remaining old corners and B_F auxiliary-bridge sides. A bridge contributes two sides to the same face. The global identities/inequalities are

    sum_F w_F = 2m+d'−4t,
    n <= 3t−4−D−X.

All signed conflicts below use the exact implication path criterion from b5-general-faces, without unsigned rotation relaxation.

## 1. Exterior conflict relations for a no-M, no-bridge face

Use the exterior-path truncation fact from b5-thirteen-fifths: a signed conflict path from boundary pole a required negative to another required-negative pole x, if not wholly outside the face, has a first interior comparator. That comparator starts at some actual boundary-positive pole h. The preceding segment gives an exterior incompatibility route from a to h. If the original path ends at another boundary pole b, reversing and complementing the same path yields a similar exterior prefix from b. The path ignores all old nodes until its optional appended old contact edge. All boundary matching edges are exterior. A first interior comparator requires a *semantically incompatible* boundary pair (a,h), realized by a genuinely exterior path. A simple path stops upon reaching its desired literal target.

For an incompatibility route wholly in the exterior, write E(a,b), symmetrically. Two exterior paths between alternating boundary pairs must intersect physically. At a shared coordinate their signed paths either agree or oppose; equal-sign concatenation gives the two crossed incompatibilities, opposite-sign/reverse-complement concatenation gives the other pairing. The new paths in either case are also exterior (they only use subpaths of the original exterior routes). Thus for every alternating exterior pair, one of these two alternative exterior pairings must exist; if either contradicts a known feasible requirement pair or a ruled-out exterior conflict, that pairing is impossible. No crossing is silently allowed. Nonendpoint boundary touches cause no issue: if paths were disjoint one could take a small outward perturbation at those finitely many contacts to obtain the ordinary disjoint disk arcs.

An additional standard pattern is useful: for three consecutive boundary poles a,b,c connected by two S edges, their old words are disjoint, and majority closure forces a,c negative incompatible. If the endpoints of this S run are the neighboring old vertices A and B, disjointness of the first S word with A forces b incompatible with at least one contact of A. **The a--c conflict cannot have an exterior path** in the situations below where every other boundary pole lies outside the a,b,c interval and b is compatible with both a,c. Indeed any exterior conflict from b to an outside boundary pole h would alternate with an exterior a--c path; intersections force b,c or a,b incompatible, both feasible S words. This excludes all such exterior conflicts from b (with a,c it is already feasible, and itself likewise). Hence b's necessary conflict with a contact x of A cannot enter the face, by the first-interior truncation fact. But its exterior route appended to x--A then alternates with a--c and is disjoint by exactly the same feasible-pair argument. Contradiction. This pattern is valid without a degree assumption on A or B.

We use only simple small boundaries in the following analogues. A no-M/no-bridge face with exactly two or three old vertices has runs of S edges of length <=2 between consecutive old sites. A potential eight-cycle used below is also simple in the normalized graph: if a length-eight walk repeats a vertex, it splits into two closed subwalks, each of length >=4 since every S and C endpoint has degree>=2 and there are no triangles. Both subwalks then are genuine four-cycles. In the no-M, no-bridge situation, at their shared vertex the facial walk passes between the two cycles. Each closed four-subwalk with no immediate reversal and no M side must be either all S (forbidden by the no-three-S rule), a single old plus two consecutive S sides and two C sides (forbidden already by majority: feasibility of the old's endpoint pair and the two S pairs violates disjointness), or a pure-C rectangle with zero S. Thus if an eight-face has two or three old corners and any S side, at least one four-subwalk has an S side and is impossible. This proves simplicity for every new eight-face case with S used below. The earlier notes justify the <=7 cases. For a nonsimple walk in this argument, a four-subwalk with a repeated bridge would have immediate reversal at an S or C endpoint, impossible; thus its four-cycle classification is legitimate even though it is not a standalone face.

## 2. Two-old eight-face: two runs of length two are impossible

The previous 13/5 proof excludes the two-old cases with one, two or three S sides, so only four S sides remain. Its cyclic order must be

    A--p--q--r--B--s--u--v--A,

where p-q, q-r, s-u, u-v are S edges and all other edges C. This is simple by Section 1. The consecutive negative pairs along the hidden cycle p,q,r,s,u,v are feasible (four S words and the endpoint old words A and B).

The consecutive S runs force p,r and s,v incompatible, and the three-pole pattern of Section 1 proves that **neither conflict admits an exterior route**. Apply the first-interior truncation fact to an actual path for p,r and its reversed complement. The only possible starting boundary-positive poles at first entering are respectively s or u, and u or v, since all neighboring pairs are feasible and the path stops at its target. Similarly for s,v and its complement. Consequently the exterior relation must satisfy all four logical conditions

    E(p,s) or E(p,u);
    E(r,u) or E(r,v);
    E(s,p) or E(s,q);
    E(v,q) or E(v,r).

Assume E(p,s). If also E(r,v), the exterior endpoints alternate. Equal-sign intersection forces p,v or r,s incompatible (feasible A or B); opposite-sign intersection gives exterior p,r and s,v, both proved impossible. Thus E(r,v) is absent. If E(r,u), its endpoints also alternate with p,s; equal-sign intersection conflicts with feasible r,s, and opposite-sign intersection conflicts with feasible s,u (or creates exterior p,r). Hence E(r,u) is absent, contradicting the second condition. We conclude E(p,s) is absent, which forces E(p,u) and E(s,q).

The alternating E(p,u) and E(r,v) would after intersection conflict with feasible p,v or u,v, so E(r,v) is absent. Thus E(r,u) is forced, but E(r,u) and E(q,s) alternate and either intersection type conflicts with feasible pairs r,s or q,r/s,u. Contradiction. This excludes the last two-old S case, so in any such face exactly two old corners entails zero S and a pure-C quadrangle. There is no case with more than four S sides because each run has length at most two.

## 3. Three-old faces with one or two S sides

### 3a. One S side (seven-face)

Cyclically write A--p--q--B--r--C--s--A, with S(p,q). Every consecutive pair in the boundary hidden cycle p,q,r,s is feasible. Disjointness of the S word from A and B forces conflict of q with some A contact and p with some B contact. Any first interior comparator along the former must start at s positive (the only boundary pole possibly incompatible with q besides itself); thus truncate at s, an A contact. Similarly truncate at r if the latter path starts interior. This gives both exterior routes appended to A and B. Their endpoints alternate, and intersections would contradict feasible S(p,q) or feasible pairs in A or B, just as in the two-old divided (1,1) case. Contradiction.

### 3b. Two consecutive S sides (eight-face)

Cyclically write A--p--q--r--B--s--C--u--A, with S(p,q),S(q,r). The consecutive pairs in the boundary hidden cycle p,q,r,s,u are feasible. Forced incompatibility p,r has no exterior route, by the three-pole pattern above. First interior truncation from p and r ends then forces E(p,s) and E(r,u), respectively: p is compatible with q,u, r with q,s, and their paths stop at the targets. These exterior pairs alternate on the five-pole boundary. The same or opposite intersection would contradict feasible consecutive pairs (p,u),(r,s),(s,u), respectively (or create exterior p,r). Impossible.

### 3c. Two separate S sides (eight-face)

Cyclically write

    A--p--q--B--r--s--C--u--A,

with S(p,q),S(r,s). Again all consecutive pairs in p,q,r,s,u are feasible.

For the S(p,q) word, q must conflict with some contact of A, and p with some contact of B. These two routes cannot both be exterior since appending the old contacts yields alternating endpoints and the sign intersection would forbid p,q or a pair feasible in A/B. A nonexterior q→A route could be truncated at u if that is its first interior-comparator starting pole (u is an A contact); in that event we would have an exterior q→A route. Otherwise the only possible first interior starting pole is s, giving E(q,s). Likewise the analogous p→B route, if unable to be made exterior, must give E(p,s), since r is already a B contact. Thus at least one of E(q,s) and E(p,s) holds.

Applying the same reasoning to S(r,s) gives at least one of E(r,p) and E(s,p). If E(p,s) were absent, both E(q,s) and E(r,p) would hold. They alternate and any intersection contradicts feasible consecutive pairs on the pentagon, impossible. Thus E(p,s) holds.

But now an exterior q→A route is impossible: it alternates with the exterior p--s path, and a same-sign intersection conflicts with p and the chosen A contact (both in A), whereas an opposite-sign intersection conflicts with p,q (feasible S). Hence q→A cannot be made exterior, and the previous truncation forces E(q,s). Likewise an exterior r→C route alternates with p--s; same-sign intersection conflicts r,s (S), opposite-sign intersection conflicts s and the chosen C contact (both in C). Thus r→C cannot be made exterior, and truncation forces E(r,p). These two exterior pairs alternate on the five-pole boundary and again conflict with feasible consecutive pairs. This is a contradiction.

This excludes all three-old no-M/no-bridge face types with one or two S sides, of lengths seven and eight respectively. We do not claim exclusion of the cases with three or more S sides.

## 4. Sharper face weight apart from all-C hexagons

Let H be the number of faces of length six with three old vertices and only C edges (call them all-C hexagons). We claim for every long face

    w_F <= (6/5)(ell−4) + (3/5) 1_{all-C hexagon}.

At ell=5, previous classification gives w_F<=1. At ell=6, unless all-C hexagon, w_F<=2; at ell=7, w_F<=3 and at ell=8, w_F<=4. To verify these last statements use w_F=ell−O_F−3M_F−B_F. A violation would require O_F+3M_F+B_F<=3 (for ell 6,7,8). If M_F>=1, the only possibility is precisely one M and no old/bridge side, with at least five consecutive S sides, impossible. If M_F=0 and B_F=2, then O_F<=1. The two joining bridge darts split the boundary into nonempty closed subwalks and at least one subwalk has no old or matching side; it consists wholly of S sides. Such a closed subwalk is impossible (length two would immediately reverse at a matched S endpoint, length three a triangle, length>=4 contains three consecutive S). If M_F=B_F=0, the only cases with O_F<=3 not already violating the run bound are the all-C six-cycle (O_F=3), and two- or three-old faces with positive S sides. Those are excluded for ell 6,7,8 by Sections 2–3 and the preceding 13/5 note. The all-C hexagon itself has w_F=3, exactly (6/5)*2+3/5.

At ell>=9, w_F<=ell−3. Indeed a violation would require O_F+3M_F+B_F<=2, so M_F=0. If B_F=2,O_F=0 the same S-only-subwalk argument applies. If B_F=0, at most two old corners are present, so at most four S sides between them by the cyclic run bound, and the whole length is at most eight. This is impossible. Since ell−3<=(6/5)(ell−4) for ell>=9, the announced long-face inequality follows.

Sum over all faces, with the earlier all-degree pure-C corner bound for quadrangles:

    2m+3r+D−4t = sum_F w_F
               <= r+D + (12/5)X + (3/5)H,
    n <= 2t + (6/5)X + (3/10)H.

This intermediate inequality holds for arbitrary signed networks. It isolates all-C hexagons as the remaining costly local face type. Such hexagons are not forbidden in general; the next step uses pure poset signs.

## 5. Pure poset contact saturation and the hexagon-charge bound

Normalize the pure poset signs so every hidden comparator wire joins opposite normalized types of actual poles. A positive sign requirement is then one of the two normalized bit values, and the extreme feasible assignments imply any collection of same-value sign requirements is compatible. In particular any two same-type actual poles can both be negative in the hidden bank. Fixing forced coordinates in the safe normalization preserves this pure sign property.

On any all-C hexagon, let its three hidden actual poles be p,q,r and its old vertices A(p,q), B(q,r), C(r,p), where the listed contacts are their face-boundary contacts. Every pair of these three pole-negative requirements is feasible (indeed their joint requirement is feasible by majority closure).

First observe that at least one old vertex has a trace compatible with requiring its missing boundary pole negative. If all three were incompatible with their missing pole, there would be actual conflict paths r→some A contact, p→some B contact, and q→some C contact. They are exterior because no first interior comparator can start at an incompatible boundary pole: each source requirement is compatible with both others. Any two of these, with appended old-contact edges, connect alternating boundary pairs. They are coordinate-disjoint, since at a same-sign intersection a missing pole would conflict with a required contact of an old vertex containing that pole, and at an opposite-sign intersection two boundary pole negatives would conflict; all these are feasible. Jordan contradiction. In fact no two such incompatibilities can coexist.

We need a further nonduplication observation. If a degree-three old on this hexagon already contacted its missing boundary pole elsewhere, e.g. C had precisely contacts p,q,r, then disjointness of A and B from C would force respective conflicts between some extra A contact and r, and some extra B contact and p. This follows because A already requires p,q and B already requires q,r. The same exterior truncation and alternating path argument contradicts their coexistence. Thus a degree-three old cannot already have the missing boundary pole as a third contact. This argument is valid even if the other two old vertices have larger degree.

Now repeatedly add a new contact within an all-C hex face whenever one of the following applies. Add only a contact from a remaining old to its missing physical boundary pole whose negative requirement remains feasible in that old's trace. This preserves all old traces nonempty and mutually disjoint (only shrinking one trace), retains the actual signed clique, does not change the hidden bank or number of old sites/pairs, and is an actual plane graph addition since we describe an unobstructed arc below.

* If p,q,r are all the same normalized type and all three old vertices have degree three, there are no hidden comparator wires in the open hexagonal face: any such wire would have to join two of these boundary poles, and pure comparisons join opposite types. At least one missing-boundary-pole requirement is feasible by the preceding observation; it is not already a contact by the degree-three nonduplication observation. Draw its new contact directly inside the face.
* If two boundary poles p,r have the same normalized type and q has the opposite type, focus on C, the old vertex contacting p,r across their shared corner of this face. If C has degree three and is mixed (its contacts are not all the same normalized type), then its third contact has the type of q. The negative requirement of q is compatible with each contact of C: with p and r by the other two old sites; with its third contact by the all-zero/all-one pure bank. By the exact closure union criterion these pair compatibilities imply q's requirement is compatible with the whole C word (otherwise some single required pair would be incompatible). It is not already a contact by the nonduplication observation. The new C--q edge is unobstructed inside the actual drawing. The only interior comparison wires can join p-q or q-r; the potentially blocking p-r wire is forbidden by the same normalized type. The C boundary region incident to p,r is connected inside the hexagon to q (if both possible diagonals are drawn, use the region between them). Thus the contact can be drawn without crossing either comparison or old edges.

Every addition splits this hexagon into two quadrangles in Q, raising the old's degree and D by one and reducing X by one. It affects no other face, creates no degree-one/adjacent-double old block, and can be repeated only finitely because X decreases. Throughout this argument auxiliary bridges remain hidden-only. The pure sign bank itself does not change.

After saturation, each remaining all-C hexagon has at least one of the following charged old corners. In an all-same-type hexagon some old vertex has degree at least four, otherwise the first step applies; choose such a vertex. In a two-same-one-different hexagon, its unique old corner between the two same-type poles either has degree at least four or is homogeneous (otherwise the second step applies). Thus every hexagon charges to an old corner whose two bordering contacts have the same type, of an old vertex having degree>=4 or a homogeneous old vertex.

A mixed old vertex of degree d>=4 has at most d−2 same-type corners in any cyclic rotation of its d contacts (at least two transitions between the two nonempty types). This is at most 2(d−3). Homogeneous old vertices of either common required sign are at most two in a clique in total: two all-same-sign words of the same sign would both contain the corresponding feasible extreme assignment. Each homogeneous old of degree d can contribute at most d=(d−3)+3 corners. Summing all these charges gives

    H <= 2D+6.

All corners counted belong to the actual Q rotation, not a chosen unsigned embedding, and each face is charged once. This estimate is still valid if a homogeneous old has large degree.

Substitute this into Section 4's general face inequality for the saturated drawing:

    n <= 2t + (6/5)X + (3/5)D + 9/5
      <= 2t + (6/5)(D+X) + 9/5.

Combining with (6/5) times Euler n<=3t−4−D−X yields

    11n <= 28t−15.

Since normalization lowers t by at least one and removes at most two old sites, and preserves the pure bank, the same argument as in preceding bounds proves the piecewise ceiling for every positive budget. In detail max{2t,floor((28t−15)/11)}=2t+max{0,floor((6t−15)/11)} has discrete slope at least two, so a hypothetical counterexample survives every positive-budget normalization. t=1 and a direct reduction to zero are excluded by the sign-bank cardinality. Saturating contacts keeps n,t unchanged and is therefore a valid proof of the original bound. There is no assertion that all-C hexagons are individually impossible: their count is charged only after actual comparison-aware saturation in the pure poset subclass.

## 6. Replay and limitations

The companion standalone JavaScript independently enumerates all 512 possible exterior-diagonal subsets of the six-pole cycle for the new two-old eight-face. Fifty satisfy the necessary no-exterior p/r,s/v and truncation conditions; none satisfies the crossed-path exterior-closure rule. For the five-pole boundary, all 32 exterior subsets are checked; four pass the necessary two-consecutive-S conditions and eight the two-separated-S conditions; none is crossing-closed. It enumerates 355 four-coordinate majority-closed banks containing both extremes and tests 6,336 mixed old word/compatible missing-pole situations, plus 1,992 mandatory conflict pairs for an already-contacted missing pole. Integer face weight is independently checked for 11,332,493 tuples up to length 180, and the discrete normalization slope for 130,816 budget pairs. These are exact finite controls for the logical/arithmetic proof, not substitutes for the plane disk or augmentation arguments.

**Scope.** The universal arbitrary-sign bound remains 13/5 from b5-thirteen-fifths (and its exact normalized quadrangulation 2t class). The improved 28/11 line is specifically for pure poset signs with the comparison-aware contact saturation. It narrows the structural bottleneck to three-old long S-runs or all-C hexagons containing exceptional old corners, but does not settle either general or pure-poset c(t)=2t.
