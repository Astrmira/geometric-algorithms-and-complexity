# Three disjoint exact targets iff four-coloring in the actual simple cographic triangle chart

2026-12-28 C7. Exact equivalence connects actual target packings and graph four-coloring in the previously verified simple cographic/full cut-space marked-triangle scope. Strict actual N30 line graph L(K5) has an exact target but no pair of disjoint exact targets. C3 integer triple/list-color methods adjacent, different converse. No arbitrary coloring complexity claim, no general cographic single-target equivalence to four-coloring.

## 1. Actual packing equivalence

Keep actual proper square cubic inventory with N physical material edges of a connected simple graph G, distinct original row triples of edges, full homogeneous GF2 kernel exactly binary cut space of G. Thus rows marked triangles and every edge in3 marked rows, as earlier proof. All-one odd reference, every odd word corresponds to one vertex phase sigma:V(G)→GF2, physical selected bit

    x_e=1+sigma(u)+sigma(v) mod2 at actual edge e=uv,

equal1 iff endpoints on same shore. An odd word exact iff every marked triangle split. All actual exact targets lie in this chart.

If two original exact targets x^(1),x^(2) have disjoint selected material supports, third Boolean word x^(3)=1−x^(1)−x^(2) is exact: each original count-one row has one from each of first two, distinct physical positions, so exactly remaining third material selected. Thus existence of two disjoint exact targets iff existence of three exact words partitioning every original material exactly once. Each word weight N/3; no fractional/local copies.

Suppose such three exact targets, take corresponding vertex cut phases sigma_1,sigma_2,sigma_3 (existence by FULL cut kernel). Label each graph vertex by vector v(u)=(sigma_1(u),sigma_2(u),sigma_3(u))∈GF2^3. On every actual graph edge, exactly one selected x^(j)_e=1 and two=0, so endpoint vector difference has Hamming weight exactly2. In particular its parity even, hence endpoint vector parities equal on every edge; connected graph implies all vertex vectors lie in same parity coset of GF2^3, of size4. Endpoint vectors distinct throughout graph because difference nonzero. This gives proper 4-coloring using those four labels. If graph disconnected, argument componentwise yields proper4 too; native connected scope fine.

Conversely given proper4-coloring with labels 0,1,2,3, form three bipartitions into color pairs, {01|23},{02|13},{03|12}. Each actual edge connects different colors, which lie on same shore in exactly one of the three pairings. Thus the actual uncut selected edge words partition physical material IDs. Every marked triangle has three distinct vertex colors (simple graph proper coloring), so in EVERY pairing exactly two of its vertices grouped and third opposite; it is split and each actual row has exactly one uncut selected material. Thus all three actual words exact.

Conclusion: in this verified full simple cut-space chart, proper4-colorability iff two disjoint exact targets iff three exact targets partition all materials. This is NOT equivalent to existence of one exact target, as §3 strict example. No generic method to acquire proper4-color or restriction of odd chart implied.

## 2. Optional quantitative relation for actual near partition structure

Given arbitrary four labels on graph vertices, let b be actual graph edges whose endpoint labels are equal. Take same three color-pair cuts producing three actual odd chart words (not necessarily legal/exact). On each actual marked triangle:
* three distinct colors: split in all pairings, total count3-row indicators over three words 0;
* exactly two colors: monochromatic in one of three pairings, total Q3 indicator1;
* all one color: monochromatic in all three pairings, total indicator3.

In these cases total count3 indicator equals number of monochromatic graph edges of that triangle (0,1,3). Each actual graph edge belongs to exactly3 marked original triangles. Therefore SUM of true Q3 counts across three odd words=3b. Some actual odd word has Q3<=b; previous actual cubic odd weight identity/trim yields legal D<=2Q3<=2b. Verify actual word selected weight and final defects. This is a sufficient measured near bound from near proper4-labeling, not asserting single-target proximity to any 4-coloring.

Conversely suppose three supplied actual odd chart words (need not be legal) have per-material selected sum exactly1 except on at most B actual edges. Obtain three actual graph cut phases by solving chart representation. Label each vertex by its FIRST TWO phase bits, a four-color labeling. On any good edge with selected sum1, full 3-bit endpoint phase difference has weight2; its first two coordinates cannot both be zero, so edge properly colored by this label. At most B actual monochromatic edges. This does not require global parity consistency across bad edges. When B=0, exact partition equivalence follows also because each original row gets summed selected count3 across three odd words, all odd row counts >=1, so each word row count1. No conversion of arbitrary trimmed nonodd near words without actual cut representations.

## 3. Strict actual L(K5) inventory: one YES, no two disjoint exact targets

Let H=K5 on original labels 0,...,4. Construct G=L(H), simple line graph; its vertices are the ten distinct edges of H. Its ACTUAL material IDs are the 30 graph edges of G, i.e. unordered pairs of adjacent H edges. Each such pair shares a unique H center vertex. Each G vertex has degree6 (at its two endpoints in H, three other edges at each).

Mark all G triangles, specifically:
* star triples: choose any three of the four H edges incident at some center v; the three corresponding material pairs are an actual row. Count 5*binom(4,3)=20.
* cycle triples: for each original H triangle (three original vertices), its three H edges are three G vertices forming a triangle; the three material pairs constitute actual row. Count binom(5,3)=10.

These are all triangles of line graph (three mutually adjacent H edges either common center or a triangle); they are distinct actual triples, two types disjoint. For any material pair {uv,uw} of two different incident H edges at common u, possible common neighbors of these two G vertices are the other two H edges at u, and edge vw; exactly3. Thus each actual material lies in exactly3 marked triangles (two star triples and one cycle triple), all rows proper, square cubic N=30. Actual incidence connected: each center's six star material pairs form triangular incidence of K4 on four incident H edges, connected; each H triangle's cycle row connects its three center blocks, H complete so whole inventory connected.

### Full actual homogeneous kernel verification

Let g be any assignment of binary signs to the 30 G edges satisfying every marked row parity0. For each H center vertex v, its incident H edges form K4 clique in G; vanishing all star triangle parities implies

    g_{ef} = lambda_{v,e}+lambda_{v,f}

for any two incident H edges e,f at v. Proof choose one reference H edge r at v, set lambda_{v,r}=0 and lambda_{v,e}=g_{re}; each triangle r,e,f gives formula (reference case obvious).

For H edge e=uv, define h_e=lambda_{u,e}+lambda_{v,e}. For each H triangle on u,v,w, its actual marked cycle triple in G has parity equal to h_{uv}+h_{vw}+h_{wu}; grouping the six endpoint lambda terms gives this identity. Hence h has zero triangle parity on complete H=K5; again choosing a reference H vertex shows h is a cut gradient h_{uv}=alpha_u+alpha_v for binary vertex phases alpha. Gauge lambda'_{v,e}=lambda_{v,e}+alpha_v. This does not change any g sign inside center clique (alpha added twice). For H edge e=uv, lambda'_{u,e}+lambda'_{v,e}=h_e+alpha_u+alpha_v=0, so define single phase beta_e on each G vertex e. Every actual G edge sign g_{ef}=beta_e+beta_f, a graph cut. Conversely every graph cut has even parity on all triangles. Thus actual homogeneous kernel precisely CUT SPACE of G, not a claimed surrogate; dimension10−1=9. All structural equivalences §1 apply to this actual proper native stock.

### Actual single exact solution

Partition the ten H=K5 edges into the two disjoint Hamilton cycles

    0-1-2-3-4-0,
    0-2-4-1-3-0.

Use their two labels as G vertex phases. Every H center has exactly two incident edges of each color, so any marked star triple split. Every H-cycle triangle also split: no H triangle all edges in one Hamilton5-cycle. Thus all 30 actual marked triangles split. Cut in G has four crossing material pairs per H center (two-by-two), total20. Select uncut physical materials W=30−20=10=N/3, all original rows exact count1.

### No two disjoint exact targets

A proper 4-color of G is exactly an edge 4-color of H=K5: any two adjacent H edges must different. Each color class matching in H with at most2 edges (five vertices). Four colors cover at most8 edges, but H has10. Impossible. Hence G not 4-colorable, and by §1 actual N30 inventory has NO pair of disjoint exact targets (and no partition into three), despite explicit single exact YES above.

This is a fixed genuine actual structural method boundary for seeking a disjoint target partition as a sufficient solver certificate, not a lower bound on single-target algorithms. No new raw sampling or general cographic hardness.

## 4. Scope

Requires FULL actual cut-space equivalence (or separate verified guarantee all exact targets lie in such chart), simple graph marked triangles and exact material degree3; arbitrary aliases or signed virtual graph substitutions need independent checks. Previous degree6 finite-size theorem for this representation applies; L(K5) is one finite exact calibration. C3 integer triple-phase/list-color algorithm remains valid sufficient method where acquired, but cannot in general demand disjoint partition on all exact-YES stocks. No general 4-coloring complexity or arbitrary cographic exact solver claim.
