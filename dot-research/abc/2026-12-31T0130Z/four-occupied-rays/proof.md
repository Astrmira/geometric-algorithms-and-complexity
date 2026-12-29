# An antipodal ray pair sharply reduces the sixteen-site extremum to 9

Let a stock lie on at most three complete lines through a common origin, occupying at most four of their six half-rays (not counting the origin itself). Then for ordinary Euclidean threshold-three strong nets,
\[
\boxed{H_{\mathrm{line3,ray4}}(16,3)=9.}
\]
The upper and lower below are about actual physical balls. Without the antipodal arrangement restriction, four concurrent rays have exact sixteen-site extremum 10 (previous independent proof). This is another restricted subfamily, not a determination of unrestricted H(16,3).

## 1. Sufficient interval selection with complete-line group capacity

On each half-ray the earlier monic-power argument applies: at b>0 the single strictly included jth site requires b in its open adjacent-product interval I_j. When b<=0 the monochromatic trace can only include a first positive-distance label, provided no same-ray adjacent labels are selected. Closed finite traces can be strictified.

A ball excluding the common origin (b>0) cannot hit both antipodal half-rays of a complete line. Hence a sufficient selection condition is: (i) no two adjacent ray labels selected; (ii) at every positive b, selected active singleton intervals occupy at most TWO DISTINCT complete lines (not necessarily at most two rays); (iii) initially select at most two first ray labels, or at most one if including the common-origin site. Indeed any ball trace entirely in such a selection has at most one selected site per half-ray, and for b>0 at most one per full line, while for b<=0 it is bounded by the first-label condition. Thus this selection is safe for all ball traces of size at least three.

For at most two complete lines the previous explicit two-line alternating selection can be applied to all positive labels and attains at least seven (in fact at least eight) in a sixteen-stock. For three lines and at most three ray directions, the previous exact finite interval DP guarantees at least seven. The only remaining occupancy pattern is one full line and two separate single-sided lines, hence group labels (0,0,1,2) for the four nonempty rays, with an optional origin site.

## 2. Exact finite positive-breakpoint-order DP

Use active-mask DP as in the previous ray max-plus proof, but a mask is valid whenever its selected active rays belong to at most two distinct group IDs from (0,0,1,2). At a breakpoint of ray i remove its old active label; no new selection is possible if old i was selected (adjacency constraint), otherwise one may select the new label provided the group-cap state remains valid. The score increments by one exactly when the new label is selected. Initial masks have at most two selected rays; including the origin gives one extra score only if the initial mask has at most one selected ray. Tied breakpoints may be ordered arbitrarily since a strictly singleton transitioning ray is impossible at its tie.

Optimize over all possible breakpoint words using normalized profile dominance. States with a proper-subset active mask and at least the same score dominate supersets: every continuation of the latter remains feasible, since removing selections can only ease adjacency and group capacity. Normalize each resulting vector by subtracting its empty-mask score; two histories reaching the same normalized vector have identical future transitions and normalized terminal optimum, so keep only the minimum absolute empty score to evaluate the WORST possible event word. Every total ordering preserving each ray's internal order appears, whether physically realizable or not; this is a safe superfamily.

For 16 positive labels and four rays there are 12 events. The DP's final frontier contains 366 normalized profiles (380 profiles seen in all depths); the minimum across all profiles of (minimum accumulated absolute score + maximum terminal normalized value) is exactly seven. With origin and 15 positive labels there are 11 events; final frontier 286, 380 total profiles, same minimum seven. The standalone replay uses small exact integers and no geometric approximation. This proves safe >=7 and hitting size <=9 for the specified subfamily. We do not assert that a low-scoring abstract event order is a physical counterexample.

## 3. Exact genuine integer lower stock

Take the three orthogonal axes with positive and negative half-ray distances as follows, label by the displayed ray order then increasing t:
- +x: 118890177, 127691881, 147786725, 182026119;
- -x: 128339640, 151420417, 205630360, 267075178;
- +y: 105821127, 162446739, 251834012, 258093052;
- -y: empty;
- +z: 126646556, 146443573, 188304472, 206834754;
- -z: empty.

The exact orthogonal-axis catalogue proved in abc-c5-three-concurrent-lines-exact16 applies unchanged with empty rays: for b>0, a trace occupies at most one half per axis and each occupied consecutive block j..l needs b in (t_{j−1}t_l,t_jt_{l+1}); for b<0, each half-ray must hit a prefix and with u=−b the necessary and sufficient interval per axis is (a_p d_q,a_{p+1} d_{q+1}), where p,q are prefix lengths, absent endpoints mean zero/infinity. Intersect across axes, then independently choose center components within their rational threshold intervals. For b=0, strict finite traces persist under arbitrarily slight perturbation of b. These yield actual rational centers c and positive squared radius ||c||²−b.

Exact replay enumerates all 560 triples, finding 92 true triples (72 only b>0, 4 only b<0, 16 both). It realizes all 88 positive and 20 negative possibilities by actual strict rational balls, with 1,728 literal Euclidean power signs. The independent threshold-cell enumeration gives the same two inventories (25 positive cells/400 allocations, 17 negative cells/80 allocations). Then all C(16,7)=11,440 and C(16,8)=12,870 subsets are tested against the complete triple catalogue: exactly 84 safe sevens, no safe eight. Thus minimum threshold-three hitting size is 9 for the displayed actual stock. The equivalence to hitting all traces of size >=3 follows by strictifying, perturbing center to distinct distances, and shrinking to its three nearest selected labels. This attains the upper above.

Exact coordinates, split catalogue/coverage results, rational witnesses, and both standalone replays accompany this proof.
