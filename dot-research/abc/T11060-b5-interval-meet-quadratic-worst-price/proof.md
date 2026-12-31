# B5 positive interval meet theorem and quadratic minimum-price lower bound for a single universal center

**Status: proved.** There are two results:
1. In ANY actual B5 rooted positive core, exact nonempty descendant intervals have a directed common-descendant meet property. This includes nested and equal intervals, not only crossing intervals.
2. For the fixed-circle universal-center model, worst minimum paid budget has order Θ(d²) for d ground roots. An explicit family requires at least d²/10−O(d) paid pairs (and exact d²/10+d/10−2 on its d=5m sizes). Together with the previous general constructive upper d²+4d−2, this closes the asymptotic order for this subclass. Neither constant is asserted optimal.

The lower bounds count unavoidable distinct actual positive-bank labels in ALL physical layouts, not cost of a chosen grid construction.

## 1. Setup: actual positive intervals

In an arbitrary actual B5 signed planar network choose any old root x with T=N(x) nonempty, ordered linearly by cutting the circular T order at x. Let P be the old x^+ reachability set of literals. It contains at most one state of every physical matched pair (otherwise contraposition yields forbidden x self), and is forward-closed. Each v∈P has exact ground descendant set

D(v)={t∈T : v→t^-}.

By the prior actual descendant-interval theorem, each nonempty D(v) is a contiguous interval of the T order. Call such states productive. A simple actual positive path projects to a simple topological path after contracting matched edges, since P has only one literal state per physical pair. All actual old roots are boundary sites; an old ground root cannot serve as transit.

For any productive positive states u,v, a common descendant w means a true literal state reached from BOTH u and v by actual P paths. It follows automatically that D(w)⊆D(u)∩D(v). We prove the converse existence with exact nonempty intersection.

## 2. Strictly crossing intervals: exact intersection bank

Suppose D(u)=[l,b] and D(v)=[a,r] with l<a<b<r in ground order. The endpoints are four distinct old roots.

Select an actual directed predecessor tree rooted at u, based for example on shortest directed literal paths, and its two branches to the extreme roots l^- and b^-. These branches have one common prefix and final diverging elements. Their union after dropping the common prefix gives a simple embedded arc from old l to old b via their actual directed branch point. All its states are reachable from u and each branch leads to its corresponding extreme. Similarly take a simple physical arc from old a to old r formed from actual v-descendant branches. Both projections are injective on P. Their four endpoints alternate l,a,b,r, so by Jordan separation the arcs must physically intersect at an interior vertex (shared-edge contacts include vertices, and old endpoints cannot be transited).

At any such physical meeting, the state of both branches is the identical P literal h because a physical pair has only one P state. It cannot lie on the u branch toward l (including that branch's common branch point): v would then reach h and hence l, contradicting l∉D(v). It cannot lie on the v branch toward r: u would then reach r, contradicting r∉D(u). Therefore the meeting lies on the u branch to b and v branch to a. The state h is actually reached from both u and v and reaches both a and b. Its descendant interval contains every index between a and b by the exact interval theorem, and is contained in the intersection of its two parents. Consequently

D(h) = [a,b] = D(u)∩D(v).

The meeting is at an actual internal hidden matched pair because all four endpoints are distinct and no old root can be transited. Thus every strict overlap of productive intervals with at least two roots in the overlap forces a genuine paid bank of the exact intersection interval.

This proof works for arbitrary curved physical networks, not just a grid or chord layout. In particular it is an unavoidable lower-bound mechanism, with the correct literal direction at the shared physical state.

## 3. General meet property, including nested/equal intervals

If the nonempty intersection contains exactly one old root a, the old negative terminal a^- is a common descendant with exactly that singleton. If the intervals partially overlap with distinct exterior endpoints and at least two overlap labels, Section 2 applies directly. The remaining case (up to exchanging u,v) is nested D(u)=I⊆D(v)=J, including equality, with at least two roots a<b the extremes of I.

For this topological argument contract each strongly connected component of the productive P directed graph (after geometric matching-edge contractions) to one plane vertex, using actual spanning-tree edges within the SCC and ignoring redundant loops for topology. The old root x and old terminal roots are not in nontrivial SCCs. The quotient is a plane directed acyclic graph. Every contracted vertex represents actual positive states of identical D, and every directed quotient path lifts to a true original path from an arbitrary positive state of its starting SCC to an arbitrary positive state of its ending SCC, by the original mutual reachability inside each component. Thus it suffices to find a quotient common descendant with exact label I. This does not equate opposite literal states.

Choose descendant trees from u and v in the quotient, each reaching a,b. Let u_0 and v_0 be the respective branch points of their selected final two branches. Then u reaches u_0, D(u_0)=I (contains a,b and is contained in I), and v reaches v_0 with D(v_0)⊇I. A directed path from x to u_0 in the acyclic quotient cannot meet either outgoing branch from u_0 except at u_0 (otherwise there would be a directed cycle). Thus it and the two outgoing branches form a simple topological tripod with boundary leaves x,a,b, its internal branch point u_0. If the branch point is x itself, the conclusions are immediate: a state reaching x has to be x (no old transit), so u=x and D(v)=I or u itself is reached from v as required. Otherwise the three legs are disjoint except at the internal branch point.

A simple embedded tripod in a disk splits its complement into three sectors, each incident to the boundary arc between one pair of the three leaves and bounded by their two tripod legs. We use the three actual legs, not an assumption that the entire positive network is this tree.

If v_0 lies on any of the u-tripod legs, there is already a common descendant of exact I:
- on the x-to-u_0 incoming leg, v reaches v_0 and continues to u_0, which u also reaches;
- on the a- or b-outgoing leg, u reaches v_0. Since v reaches v_0 and D(v_0) contains I, while u's reach forces D(v_0)⊆I, v_0 has exactly I. At u_0 or x the same reasoning applies.

Otherwise v_0 lies in one of the three open tripod sectors.

**Sector between x and a, not containing b.** An actual directed path v_0→b must meet the tripod on its x-leg or a-leg (or branch point) because b lies on the other side; no path can transit x or a. A meeting on the x-leg yields a true path v_0→h→u_0, so u_0 is the required common I descendant. A meeting on the a-leg yields a state h reached from u and v, with h→a along the first tripod and h→b along the actual v path. Interval property and containment give D(h)=I. Meetings at the branch point are immediate.

**Sector between x and b, not containing a.** The symmetric argument with v_0→a gives the same conclusion.

**Sector between a and b, not containing x.** Any actual x→v_0 path must meet the tripod on its a- or b-outgoing leg (or branch point), because x lies in the other sector. At such a state h, u reaches h; the suffix of the actual x→v_0 path gives h→v_0. Thus u reaches v_0, which also is reached by v and has D(v_0) exactly I as in the preceding on-leg case.

All plane meetings are at actual same positive SCC vertices and can be lifted to the original literal states using true mutual reach within SCCs. No old transit or physical mate switch is presumed. Therefore there exists a genuine actual productive P state common to u and v with D exactly I.

Combining all interval cases proves:

**Positive meet theorem.** For any productive positive literal states u,v of the rooted core with nonempty D(u)∩D(v), there is an actual positive state w reached from both such that

D(w)=D(u)∩D(v).

Thus the actual interval inventory (including singleton old terminals) is closed under nonempty intersections, with the stronger common-reach property rather than mere coincident graph support. In the strict overlap case with at least two labels the state necessarily is a paid hidden pair.

### Consequence for repeated interval labels

For any fixed nonempty interval I represented by actual P states, any two states of this label have a true common descendant of the SAME label by the meet theorem. Moreover every intermediate state on the two paths to that descendant has the same label: along a positive path descendant sets only shrink, and both endpoints have I. Iterating over the finite collection of same-label states gives one state of label I reachable from ALL of them along same-label paths. The induced subgraph on these states thus has connected underlying graph and a unique terminal SCC within the same-label region (if two different terminal SCCs existed, the same-label meet between them would be a common downstream SCC, contradiction).

This provides a precise geometric basis for an interval-labeled positive quotient with at most one useful label per nonempty interval. We do NOT yet claim that contracting all equal-label positive banks can always preserve the actual physical negative-pole port access at the resulting quotient vertex; handling neutral incidences and their cyclic blocks is a separate geometric matter. The meet property itself is exact without such a contraction.

## 4. Explicit fixed-order universal-center quadratic-price family

Use a positive integer m≥2, set s=2m, d=5m=2s+m. The ground order consists of s left roots L_1,...,L_s, then m middle roots, then s right roots R_1,...,R_s. Use 1-based positions 1,...,d. Thus L_i has position i and R_j has position s+m+j. Let old center x be universal to all d ground roots.

Define the following exact compatible rectangle cover with two families, and NO other ground demand beyond their union.

For each i=1,...,s set b_i=2s−i+1 and select the rectangle at gap i
{L_i} × [i+1,b_i].

For each j=1,...,s set a_j=s+m−j+1 and select the rectangle at gap s+m+j−1
[a_j,s+m+j−1] × {R_j}.

The two bands of selected gaps are disjoint. The left group and right group are cliques because every b_i lies beyond the L group and every a_j before the R group. Middle roots are mutually nonadjacent. Left-root prefixes and right-root suffixes may extend into the opposite outer group; this is deliberate and is why the coefficient below exceeds the construction using only middle endpoints.

### 4.1. Actual feasibility of the prescribed stock

The listed rectangle support is R4-compatible under the full single-universal-center iff theorem:
- Inside the left family, the left sides are singleton disjoint intervals, and the right intervals strictly nest with earlier interval containing later (since starts increase and b_i decrease). Forbidden (i),(ii),(iii) cannot occur.
- Inside the right family, the right sides are singleton disjoint intervals, and the left intervals strictly nest with later containing earlier (starts a_j decrease, endpoints increase). Again the three conditions hold.
- For a left gap i and a later right gap s+m+j−1, conditions (i),(ii) are impossible because the first left side and second right side are singletons. The possible condition (iii) would require simultaneously a_j<i and b_i>s+m+j. These translate to i+j>s+m+1 and i+j<s−m+1, incompatible for m≥1.

The exact R4 cover thus gives a genuine feasible physical network for the family at some budget, indeed with the constructive O(d²) upper. We will lower-bound every possible physical realization, not this specific construction.

It is helpful to record exact cross-group L_i−R_j status: this edge is demanded precisely if the left rectangle reaches R_j or the right rectangle includes L_i, equivalently

i+j ≤ s−m+1   OR   i+j ≥ s+m+1.

There are two demanded corner regions separated by a missing band. This exact condition follows directly from the support rectangles. No other family rectangles can connect that L_i,R_j pair. All L_i−middle edges come solely from the ith left rectangle and all middle−R_j edges solely from the jth right rectangle.

## 5. Forced exact positive interval labels in every physical witness

Consider any actual feasible physical network for this fixed ground support with universal x. By the previously proved actual productive hinge decomposition, every ground edge has a productive hinge whose two descendant intervals are adjacent and contain its two endpoints. We show that 2s particular ground edges force the following exact bank intervals, using only known demanded/nondemanded statuses.

### 5.1. Left-side demands force exact right descendant intervals B_i

The edge from L_i (position i) to root b_i is demanded. Any actual hinge containing this edge has left interval containing i and right interval containing b_i, with a cut between them.

For i<s, if the cut were after position i+1 or later (i.e. ≥i+1), the left side would contain L_(i+1) and the right side root b_i. But L_(i+1) is NOT adjacent to b_i:
- if b_i is in the middle, its prefix endpoint is b_(i+1)=b_i−1, and no right rectangle connects a left root to a middle root;
- if b_i is R_j, then i+j=s−m+1, so (i+1)+j=s−m+2. This sum lies between the two demanded corner regions above, strictly below s+m+1 since m≥1. Thus the R_j pair is also forbidden.

So any later cut is impossible. The only cut is exactly after i. For i=s, b_s=s+1 is the very next root, so this cut is forced directly.

The right interval consequently starts i+1 and contains all roots through b_i. It cannot extend beyond b_i: L_i is not adjacent to the next root b_i+1. If this next root is still in the middle, it lies outside its strict prefix. If the next root is a right root R_j, its sum i+j=s−m+2 (whether b_i was last middle or previous right) lies in the same missing band. Also b_i≤2s<d, so the next root always exists.

Hence EVERY actual network contains a positive state with exact descendant interval

B_i = [i+1, 2s−i+1],     i=1,...,s.

This is the right endpoint state of an actual productive neutral hinge for the chosen old edge; no fixed initial chord or selected R4 cover was assumed.

### 5.2. Right-side demands force exact left descendant intervals A_j

Reflect the preceding argument: the edge from root a_j to R_j (position s+m+j) is demanded. For j>1, any cut before R_(j−1) or at an earlier position than its index would put R_(j−1) on the right and a_j on the left. But R_(j−1) does not neighbor a_j:
- if a_j is in the middle, its own suffix start is a_(j−1)=a_j+1, missing this root;
- if a_j=L_i, then i+j=s+m+1 and i+(j−1)=s+m, again in the missing band between the two corner regions (strictly above s−m+1 for m≥1).

Thus the cut is exactly the gap immediately before R_j. For j=1, a_1=s+m is the immediately preceding old root, so the conclusion is automatic. The left interval ends at position s+m+j−1 and contains a_j. It cannot extend to a_j−1: that old root misses R_j by its middle suffix rule or, if a_j−1 lies in the left group, by the same missing-band sum s+m. This predecessor exists since a_j≥m+1≥3.

Therefore EVERY actual network contains a positive state with exact interval

A_j = [s+m−j+1, s+m+j−1],     j=1,...,s.

All forced labels B_i are distinct; all A_j distinct. The only singleton B is B_s and only singleton A is A_1; the other 2s−2 labels require actual hidden positive matched pairs, not old terminal states. No B_i equals any A_j for m≥2: equality of starts would give i+j=s+m; equality of ends would give i+j=s−m+2, simultaneously impossible.

Thus already 2s−2=4m−2 distinct paid banks are forced, independent of all forthcoming intersection banks.

## 6. Counting distinct forced overlap banks

Take B_i and A_j. Their ordered endpoints are

l=i+1, a=s+m−j+1, b=2s−i+1, r=s+m+j−1.

They are strict crossing-overlap intervals of the form l<a<b<r exactly when all three inequalities hold:
i+j < s+m,
i+j > s−m+2,
i−j < s−m.

Under these conditions the intersection [a_j,b_i] contains at least two ground roots, has both endpoints strictly inside the respective other interval, and by the actual Section 2 interval-intersection theorem requires one distinct real paid positive bank.

There are 2m choices for each i,j. Since s=2m, count the allowed pairs in [1,2m]² by subtracting:
- low sum i+j≤m+2, count (m+1)(m+2)/2;
- high sum i+j≥3m, its reflected triangle has the same count;
- high difference i−j≥m, count m(m+1)/2.

For m≥2 the two sum triangles are disjoint. The low sum triangle and difference triangle meet in exactly the point (m+1,1), since i−j≥m implies i+j≥m+2j. The high sum triangle and difference triangle meet in exactly (2m,m), since the difference condition gives i+j≤2i−m≤3m. There is no triple intersection. Hence the number of valid pairs is exactly

4m² − (m+1)(m+2) − m(m+1)/2 +2
= (5m²−7m)/2.

Each pair creates a distinct positive descendant label [a_j,b_i], because the starts a_j and ends b_i are both strictly ordered. None of these labels coincides with a forced B_h: equal right endpoint would imply h=i, but its left endpoint is strictly larger than B_i's left endpoint. Likewise none coincides with A_h: equal start implies h=j, while its end is strictly smaller. Every label has at least two old roots, so no old sink can supply it. A physical paid pair provides at most one state of the actual P region and hence at most one D label. Thus the paid pair count is at least the number of these distinct intersection labels plus the 4m−2 forced non-singleton parent labels:

t_min ≥ (5m²−7m)/2 + 4m−2
      = (5m²+m−4)/2
      = d²/10 + d/10 − 2,      d=5m.

This holds for EVERY exact physically feasible realization of this fixed-order stock. No cost assumption about the canonical R4 construction or particular placement of the banks was used.

For arbitrary sufficiently large d, take m=floor(d/5)≥2, form the above stock on 5m ground roots, and append the remaining at most four old roots with no ground demands (still adjacent to x). The compatible rectangle cover remains valid with empty new gaps, so the enlarged stock is feasible. Restricting any actual larger-stock network to the original roots preserves exact old statuses because no transit old root is used. Its paid count is therefore at least the original lower bound. This gives d²/10−O(d).

Combined with the previous uniform single-center physical R4 constructive upper d²+4d−2, we conclude that the maximum, over feasible prescribed circular single-universal-center stocks with d ground roots, of their minimum paid budget is Θ(d²). This closes the asymptotic order of worst price for this subclass. The leading coefficient 1/10 here is a LOWER coefficient and is not claimed sharp; nor is the general unrestricted B5 worst price constant addressed here.

## 7. Exact independent native controls

Run `node replay.js` to reproduce `native-summary.json`.

### 7.1. Arbitrary actual positive interval meet controls

Generate 1,000 distinct learned-support actual plane signed-chord networks with no triangle-free or universal-center constraint. Independently audit each actual physical rotation and its whole literal support. For every nonisolated old root x, compute P directly from the true comparison-pole literal graph, its exact productive descendant sets and reachability. For every pair of productive positive states with nonempty set intersection check there is an actual common reachable state of exactly that intersection label. For every same-interval class check that there is one actual same-label state reachable from all members.

Actual totals: 6,644 old labels, 4,423 paid pairs, 57,010 audited plane darts; 5,350 rooted nonisolated old instances. Across these rootings 31,845 productive states, 99,326 productive state pairs, 57,774 nonempty intersections (12,730 equal-interval pairs, 44,823 strict nested pairs, 221 strict crossing pairs; 44,427 intersections are singleton, an independent overlapping count). There are 21,238 distinct label classes including 8,607 duplicate-state classes; all 21,238 actual common-descendant representatives found, maximum class size six.

All meet checks succeed. Independently also run the prior explicitly physical productive-SCC cycle stock (actual nontrivial SCC and dead branch) through the same literal meet audit. This stresses the same-label/positive reach conclusion with a real directed cycle rather than only acyclic layouts.

### 7.2. Explicit quadratic lower-bound family controls

Generate the exact compatible rectangle cover of Sections 4-6 for m=2,3,4,6,10,16,24, construct a real feasible network by the general R4 positive-grid method, then independently reconstruct its actual literal graph and exact old support. For each of the 4m chosen demanded parent edges, find an actual old-to-old BFS witness, read its last P* and first P state, and verify the forced D interval exactly rather than trusting the initial cover. Construct actual positive predecessor branches for every strict crossing-intersection pair, verify physical shared state meetings in the correct endpoint branches and compute the exact intersection label. Every counted intersection is a distinct true hidden pair, distinct also from the forced parent banks.

Native summary:
| m | ground d | actual witness paid | audited darts | forced parent paid labels | strict overlap paid labels | proved lower |
|---:|---:|---:|---:|---:|---:|---:|
|2|10|88|550|6|3|9|
|3|15|155|960|10|12|22|
|4|20|235|1448|14|26|40|
|6|30|436|2670|22|69|91|
|10|50|996|6062|38|215|253|
|16|80|2229|13508|62|584|646|
|24|120|4609|27852|94|1356|1450|

All strict crossing positive arc pairs have the required actual meeting, exactly one in these particular constructed examples; the general proof needs only existence and does not assume one meeting. Full explicit physical data of the m=2 stock and representative interval intersection states in each larger stock are retained.

The construction budgets are not optimal prices, only feasibility witnesses. The actual lower applies independently to every possible physical layout by the forced-interval and intersection proofs, not by the observed node counts in these relatively large canonical grids. Sections 2-3 and 4-6 are general mathematical proofs, not finite extrapolation.

## 8. Scope

Positive meet theorem applies around any old root of an arbitrary actual B5 graph, with its ground neighbor set T and inherited order. The quadratic minimum-price family is for the exact fixed-order single-universal-center subclass established by the earlier general R4 theorem. It forces many exact interval descendant banks via actual hinge cuts and positive planar crossings, offering a distinct price lower mechanism. General unrestricted B5 minimum price and the precise optimal leading constant even for universal-center G remain open. No claim that a positive equal-label contraction automatically glues neutral ports physically is made.
