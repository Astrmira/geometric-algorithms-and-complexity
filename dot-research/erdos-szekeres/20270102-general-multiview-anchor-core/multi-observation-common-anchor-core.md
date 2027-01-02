# Common anchor core for many observations, and a saturated perpendicular example

This extends the preceding canonical a-core theorem to finitely many actual geometric observations. It also shows that using both perpendicular observations does not make all signed-sector stocks peelable, even at full ordinary grid saturation.

## 1. Joint deletion and local witnesses

Fix m observations, each a nonsingular affine planar coordinate map, with distinct x projections in its observation. Suppose the actual stock in observation i has no (a_i+2)-point cup, where a_i>=2. In any retained stock allow deleting a label when it is an a_i-anchor in **at least one** observation. Here an a_i-anchor is an internal lower-hull vertex, or an endpoint that respectively starts/ends no a_i-edge cup, as in general-cup-budget-canonical-core.md.

Each individual anchor property is hereditary under restriction retaining the label, proved in that theorem. Thus their union (removable in any observation) is also hereditary. Call a substock jointly anchor-free if no label is removable in any observation. Any union of jointly anchor-free substocks is jointly anchor-free, because a removable union label in any observation would be removable in a member substock retaining it. Their union is the unique maximal common core. Every sequence of allowed deletions terminates at exactly that core: no deletion can remove a core label by heredity, and the terminal stock is jointly anchor-free.

A nonempty common core must simultaneously satisfy in each observation the exact single-observation characterization: a single lower-hull chord with all other labels strictly above it, and a genuine a_i-edge cup starting at its left extreme and another ending at its right extreme.

Choose both endpoint cup witnesses in each observation and take the union of all these actual labels. This substock has at most sum_i 2(a_i+1) labels. For each observation its own extremes and both prescribed cups are retained; every retained other label remains strictly above its lower chord in that observation. Thus it is jointly anchor-free. Adding any specified label of the original core preserves all these conditions. Conversely any jointly anchor-free substock belongs to the core. Hence core membership admits a real local certificate on at most

    1 + sum_i 2(a_i+1)

labels, and existence of a nonempty core a certificate without the extra one. These are upper bounds; the joint sharp constants are not asserted.

## 2. Opposite observations force the common core to be empty

If two of the observations differ by turning both coordinates through 180 degrees (up to translation and positive affine rescalings along the same observed axes), then the x-extreme labels are the same pair in reverse order, and their lower-hull chords are opposite sides of the same old line. In a nonempty joint core every non-extreme label would need to lie strictly on both sides of that line, impossible. Yet the endpoint cup witnesses of a_i>=2 require at least three labels. Therefore the common core of such a pair is empty. This contrasts with the perpendicular case below.

## 3. Necessary wedge geometry for perpendicular signed cores

Use the original (x,y) observation with cup budget a>=2 and the perpendicular (-y,x) one with budget b>=2, plus the original C-only cup length bound one. Let L,R be the original x-extremes and T,B the original y-maximum and y-minimum.

In a nonempty common core the point L is the minimum second coordinate in the rotated observation. Since that observation has only its endpoint lower chord, L must be one of its two extremes T or B (otherwise its height would be strictly below their chord). Similarly B, the original global minimum y, must be L or R.

If L=T, then B=R. Every original edge ending at R has negative slope, and an ordinary cup ending there would have all earlier slopes strictly below that final negative slope. Such an a-edge cup is impossible by the C-only cup bound and a>=2. This contradicts the original endpoint witness. Hence L=B is the common minimum x/y label. Further T cannot equal R, as then the same endpoint pair would bound oppositely traversed lower chords in both observations, putting all interior labels on opposite sides of one line. Thus T is strict interior in x. Geometrically every label other than these extremes lies in the open angular region at L above the original chord L,R and below the line L,T (with the two chords as hull boundaries), with T above the first boundary and R below the second. This is a necessary condition, not a sufficient rank criterion.

## 4. Fully saturated perpendicular core with a=b=2

Take x=0,1,2,3,4,5 and actual y

    (0, 1200, 10400, 610, 900, 1000).

All x/y projections are distinct. Subtracting 200x from y for orientation checks gives (0,1000,10000,10,100,0). The interior relative-height pattern is 3412, one of the four exactly classified saturated-six core patterns of saturated-ordinary-six-point-core.md. To see the actual strict signs directly, for interior indices 1,...,4 call a pair A if it gives a cup from label 0 and B if it gives a cup to label 5. Comparisons of radial slopes from the two extremes give

    A: 12,34,
    B: 13,14,23,24.

Each pair has exactly one of these labels; the other endpoint triple is cap. The four interior triple turns are

    123 cap, 124 cap, 134 cup, 234 cup.

All comparisons are strict. Thus no four-point cup and no four-point cap occur by the exact endpoint comparison argument: with both global endpoints the two turns are opposite by the pair labels, with one endpoint the interior triple is opposite to the relevant endpoint turn, and the all-interior quadruple has turns cap,cup. In particular all original triples are strict and ordinary cap/cup length maxima are both two edges. All convex subsets have at most four points because each upper cap and lower cup has at most three vertices and they share endpoints.

The actual signed comparisons are easy: label 0 has B edges to everyone; label 1 has a B edge only to label 2 and C edges to labels 3,4,5; label 2 has C edges to 3,4,5; those last three labels are wholly B increasing. Thus there is no consecutive C-edge pair at all. The only roots with C successors are labels 1 and 2, whose pure-Bcap heights are one and zero. The exact formula W=max(h+indicator(Cout)) gives rotated cup length at most two (and it is attained below). Consequently this is a true signed sector stock with a=b=2,K=4 and n=6=binomial(4,2), the full ordinary ideal grid at equality.

It is jointly anchor-free:

* In the original observation, the lower chord joins labels 0 and 5; the original intermediate heights after subtracting 200x are all positive. Its left endpoint cup is 0,1,2 (A pair 12). Its right endpoint cup is 2,4,5 (B pair 24).
* The rotated extreme labels are T=2 (maximum y) and L=0 (minimum y). All other original points lie strictly below line LT, since its slope is 10400/2=5200 and all other y/x ratios are smaller. Equivalently all other rotated points lie above the chord T,L. The rotated starting cup uses labels 2,1,3 in rotated x order: its first slope is -1/9200<0 and second slope is 2/590>0. The rotated terminal cup is 5,4,0: its slopes are -1/100 and -4/900, strictly increasing. Each is an actual two-edge cup at the required endpoint.

No common-anchor deletion is possible although both observations have their full two-edge cups and the signed cardinality bound is exactly saturated. This is a counterexample to universal peeling for perpendicular observations, not to the known sharp sector bound.

There is even a jointly anchor-free stock of five labels at a=b=2,K=4, namely (0,0),(10,20),(20,60),(30,16),(50,25) in original x order. Its original 4-point subsets have opposite consecutive turns (in the orders 0123,0124,0134,0234,1234 the turns are cup-cap, cup-cap, cap-cup, cap-cup, cap-cup). Only labels 1,2 have C successors and their Bheights are one and zero, with no C-only two-edge cup. The rotated endpoints again are T=2,L=0 and the other points below LT in original coordinates. Original cups 0,1,2 and 2,3,4 and rotated cups 2,1,3 and 4,1,0 give the four endpoint witnesses. All strict comparisons hold. A nonempty a=2 core cannot have four labels or fewer: with four labels the two endpoint three-point cups would have to be the consecutive triples of those same four labels, producing a forbidden four-point cup; three labels forming the one required cup would have their middle point on the lower hull. Thus five is the smallest possible nonempty common core in this perpendicular a=b=2 model.

## Scope

The common-core theorem applies to actual multiple coordinate observations at arbitrary indicated cup widths; local witness bounds are upper bounds and not claimed jointly sharp. The opposite-direction extinction and perpendicular saturated example are distinct exact statements. Neither turns the special a=2 one-observation convex/cap enumerator into a general multi-axis identity. No computational search or relaxation is used here.
