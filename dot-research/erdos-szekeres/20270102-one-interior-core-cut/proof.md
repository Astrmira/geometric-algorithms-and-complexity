# One-interior raw compatibility: a d-cut localizes all rank-code duplicate roots to the single cycle core

## Scope

For any stage-generic pair-consistent three-order stock let E0,E1,E2 be its unit ordinary critical banks. Use a,c,d and the ordinary role convention 0=(a,c),1=(c,d),2=(d,a). Assume g1,g2≥2, and the raw adjacent E1/E2 compatibility matrix has exactly one more pair than its mandatory extreme star, i.e. P12=g1+g2. This is the first nonseparated (one interior cell) case. Neither universals nor absence of coherent triangles is needed for the geometric localization below.

Let O be the smallest-output arc of E1, G the second-smallest-output arc. Let I be the largest-input arc of E2, T the second-largest-input arc. With outputs of E1 sorted increasingly in d and inputs of E2 sorted decreasingly, compatibility is a Ferrers downset, so the raw relation is the extreme star plus exactly the pair (G,T). Write
  D=out(G), E=in(T), D≤E,
  C*=min(in(O),in(G)), A*=max(out(I),out(T)).
The **cycle core** is the ordinary0 rectangle B={a≥A*, c≤C*}. Its ordinary0 rank β is the additional raw box contribution beyond P01+P20−g0 (section 1). We prove that a strict d cut into nonempty L,H can be chosen so that the following holds:

* g1(L)≤2 and g2(H)≤2;
* every start of an ordinary1 edge wholly in L, and every end of an ordinary2 edge wholly in H, lies in B.

In particular, the two natural pair-rank codes on L and H can be made injective by deleting only roots in B. This is a localization theorem, not a claim that the number of deletions is≤β, nor a general J≥n proof for the one-interior class.

## 1. Exact raw cycle contribution

For completeness, the compatible E1/E2 graph induced by the two raw neighbor sets G_f and H_f of any fixed role0 arc f is a Ferrers bipartite graph. Both parts are nonempty, and by the raw adjacent-pair extension lemma proved in the all-separated packet every vertex has a neighbor. A Ferrers graph with no isolates is connected, since its row neighborhoods are nested and the largest touches every column. Thus its number of edges is |G_f|+|H_f|−1 plus its nonnegative graph cycle rank. In the one-interior star the only possible cycle is the four-cycle using O,G,I,T; no edge outside that square is in a cycle. The cycle occurs at f exactly when all four outer arcs are compatible with f, which is equivalent to in(f)≥A*,out(f)≤C*. These are the arcs counted by ordinary0 rank β of B. Summing over f gives
  K=P01+P20−g0+β.
If the stock has no coherent ordinary-color rainbow, K=J by the earlier direct lower/upper-witness lemma. Without that hypothesis the equality is for K, not automatically J.

## 2. Candidate endpoint sets and strict d ordering of the bad ones

Write L_max={d≤E} and H_max={d≥D}. The first contains exactly the first two critical output thresholds of E1, O and G: any later E1 output at most E would add another nonstar overlap with T. Hence L_max has ordinary1 rank two. Likewise H_max has ordinary2 rank two, with eligible input arcs I,T. Let Z be the set of starts of all ordinary1 pairs wholly in L_max, and W the set of ends of all ordinary2 pairs wholly in H_max.

Every such ordinary1 pair spans a rectangle of rank at least two. Its eligible arcs are contained in the two arcs O,G of the complete output prefix through E, hence both O,G occur in that rectangle. Thus every z∈Z has c_z≤C*. Similarly any ordinary2 pair inside H_max spans both I,T, so every w∈W has a_w≥A*.

The only way z∈Z fails to belong to B is a_z<A*, while the only way w∈W fails is c_w>C*. Denote these sets by Z_bad and W_bad. For any z_bad,w_bad we have
  a_z<A*≤a_w,   c_z≤C*<c_w.
They are distinct roots. Pair consistency forces d_z>d_w, so **every bad W root strictly precedes every bad Z root in the d order**. If both sets are nonempty, all bad W roots also have d_w>D (the ordinary2 pair ending at w starts at a root with d≥D, and increases strictly), and all bad Z roots have d_z<E (their ordinary1 successor is still d≤E and strictly later). Hence the gap between the last bad W and first bad Z lies strictly within the middle d interval.

## 3. Choice of strict cut, including shared boundary and empty bad sets

If both bad sets are nonempty, choose a cut after all W_bad and before all Z_bad; by section 2 this is within the interval (D,E). The resulting low block is contained in L_max and the high block in H_max. Any ordinary1 edge in L starts in Z but not Z_bad; any ordinary2 edge in H ends in W but not W_bad. Hence both endpoint sets lie in B, with the two stated height bounds.

If Z_bad is empty, choose the cut immediately after the root at d=E. The high block then has ordinary2 height one, since only its maximum-input arc I remains; there are no offending high ordinary2 edges, regardless of any bad W roots further above. The low block is L_max and all Z lie in B. This cut is nonempty on both sides because E is the second, not largest, input d threshold and L_max already contains O,G. If W_bad is empty, use the dual cut immediately before D; the low block has ordinary1 height one and there are no offending low ordinary1 edges, while the high block is H_max and all W lie in B. This also works when both are empty. It covers the case D=E exactly: both bad sets could not then be nonempty by their strict d ordering. No equality at a cut is silently assumed; each cut separates two consecutive stage values.

## 4. Localization of duplicate rank-code roots

On L, associate to each root x its pair (ordinary2 ending rank, ordinary0 starting rank), both computed within L. This integer pair belongs to the raw P20(L) pair degree diagram by the shared a cut at x. Two distinct roots with the same pair code cannot be ordinary2 comparable, since ending rank strictly increases along ordinary2 comparisons; they cannot be ordinary0 comparable, since starting rank strictly decreases along ordinary0 comparisons. Thus any equal-code class is an ordinary1 chain. As g1(L)≤2, each such class has size≤2. In a duplicated class z→y choose to keep y, and delete z. Every deleted root is a start of an ordinary1 edge wholly in L and therefore, under the chosen cut, lies inside B.

On H use the analogous pair (ordinary0 ending rank, ordinary1 starting rank) in the raw P01(H) diagram. Equal-code classes are ordinary2 chains of size at most two. Keep the first and delete the latter of each duplicated class. Again every deleted root is inside B by section 3. Distinct code classes have distinct chosen cells, so this deletion indeed gives injective rank codes on both blocks. It does not say all the discarded roots form one ordinary0 chain; their possible comparisons across and within blocks remain a substantive obstacle. Nor does it bound the number discarded by the raw cycle rank β. The point is to localize the entire rank-code duplicate difficulty to exactly the geometric rectangle contributing the only extra cycles in K.

## 5. Replay

The code check.js builds exact rectangular rank tables and critical arcs, filters to raw star-plus-one, independently enumerates K, obtains β as actual role0 rank of B, tests the exact identity K=P01+P20−g0+β, constructs the strict cut using the bad endpoint sets (including the empty-set alternatives), and verifies all endpoint and duplicate-root claims. Controls include actual real integer GP stocks and pure strict orders; the no-coherent qualification is not a prerequisite and is counted separately. This is a localization theorem only.
