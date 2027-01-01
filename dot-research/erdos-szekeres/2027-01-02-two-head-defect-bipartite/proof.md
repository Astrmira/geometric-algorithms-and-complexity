# Two-head defect graph: exact exterior certificate via bipartiteness

This generalizes the one-tag skew set-pair construction. It applies to arbitrary actual one-sided stocks with the two-phase rank words, including but not restricted to middle height two. It gives a polynomial and exactly testable sufficient condition for all heterogeneous composition coefficients. It is not a claim that every such geometric stock passes the condition.

## Construction and theorem

Let W1_i,W2_i be the actual two-phase words (H means one X increment, V one Y increment), with total counts alpha_i,beta_i. Every compatible ordered pair i<j has a shared directed bit conflict V_i,H_j in one of its streams, by the oriented incomparable prefix lemma. For a middle M pair the source has first V in W1, the sink first H in W2; the standard pole precedence proof remains valid even at greater middle height.

For each label delete the first bit of each nonempty word, retaining all suffix bit positions with common per-phase reindexing. Let A_i^s,B_i^s be the H/V position sets of these suffix words, and a_i^h,b_i^h be the counts of H/V among the at-most-two deleted heads.

For every original ordered pair i<j with B_i^s∩A_j^s empty call it a head-defect pair. For a compatible pair, absence of a suffix conflict implies an original directed conflict must have occurred at a first position: any original witness at position q>=2 remains at q−1 in both nonempty stripped words. Thus b_i^h>=1 and a_j^h>=1. For an M pair those inequalities hold by the mandatory head statement, regardless of whether a suffix conflict happens to exist.

Make an undirected graph D on old labels: add edge {i,j} for each head-defect pair i<j with
   b_i^h = a_j^h = 1.
If D is bipartite, then every heterogeneous nonnegative integer budget table A_i>=alpha_i,B_i>=beta_i satisfies the full skew-set-pair coefficient bound
   sum_i binom(a+b−A_i−B_i,a−A_i) <= binom(a+b,a)       (1)
for all a,b (invalid terms zero), hence admits ordinary literal prefix-free words with the exact composition budgets.

## Proof and exactness within this scheme

Use two new independent common tag symbols z_0,z_1, disjoint from every suffix position. Pick a proper 2-coloring c_i in {0,1} of D, arbitrary on isolated vertices. If a label has b_i^h=2 give both tag symbols to its B-set; if b_i^h=1 give z_(c_i) to B. If a_i^h=2 give both tags to A; if a_i^h=1 give z_(1−c_i) to A. No tags for zero counts. Since a_i^h+b_i^h<=2, any label with both positive counts has exactly one of each and receives distinct tags. Thus internal disjointness and exact alpha_i,beta_i totals are preserved.

Every ordered pair either has a retained suffix conflict, or has positive relevant head counts as proved above. If either count is two, its relevant set contains both tags and so intersects the other's nonempty relevant set. If both counts equal one, the pair is an edge of D, hence c_i≠c_j and its B tag z_(c_i) equals later A tag z_(1−c_j). Therefore every ordered pair has a directed set-pair conflict. The classical exterior dimension theorem, private dummy-bank padding, and Pascal free-slot prefix construction from g2-height-two-inner-skew-set-pairs prove (1) in full.

Conversely, within the strictly specified scheme of representing the deleted head counts exactly by subsets of these same two tag symbols, without changing suffix sets or adding spare budget tokens, every successful representation determines just such c_i: the B tag color when b_i^h=1; the opposite of the A tag color when a_i^h=1 (these agree for mixed heads). Labels with no singleton head count can choose arbitrary c_i. Every D-edge requires c_i≠c_j. Thus bipartiteness is necessary and sufficient for this precise two-tag repair, not merely sufficient. An odd cycle is an explicit obstruction to this representation only; it does not refute a composition bound or forbid alternate tags/physical words/unused-budget repairs.

## Geometric interpretation

Compatible defects by themselves are always bipartite: retaining the natural distinct phase-1 and phase-2 head symbols gives their original directed head conflicts, a legitimate two-tag representation. New graph edges responsible for an obstruction must therefore involve true M comparisons (though a cycle can also use compatible edges). In height two the M graph alone is bipartite source-to-sink; the combined defect graph can become nonbipartite because of interactions with isolated outer labels. The one-tag inner theorem and this exact two-head certificate are complementary: neither needs a physical edge coloring. No universal bipartiteness assertion is made.

## Explicit positive and negative controls
The genuine equality stock rs=(35,42),(12,13),(79,79),(45,37), all t=1, has one outer isolate with both directed conflicts lost under the earlier fixed one-tag strip, but this two-head graph is bipartite and repairs it without extra bits.
There are genuine nonbipartite height-two stocks, e.g. rs=(37,28),(27,20),(93,45),(95,41),(59,22) with M=(0,4),(2,3), and defect triangle on labels 1,2,3 (zero-based). Potentials can be increased to keep G2; the odd triangle blocks this exact two-tag method, not the prefix bound. Even all-tight G2 equality can have an odd defect triangle: rs=(11,32),(29,82),(30,48),(98,49), M=(1,2),(1,3), actual alpha=(0,1,1,2), beta=(2,1,1,0), all t=1, G2; suffix head-defect triangle 0,1,2. This stock admits the trivial exact-composition code 00,01,10,11 by count (not claimed from this graph). Thus odd-cycle elimination cannot be assumed from tight fees alone.

Native exact replay `python3 verify.py` exited 0: 2,197 genuine H_ab<=4 stocks through 10 labels (2,039 noncompatible;769 height2+I),4,585 actual constrained head-defect edges,1,481 bipartite certificates and716 rejected graphs. All certified families passed 13,349 directed set intersections and56,724 exact composition comparisons;123 height2+I stocks were certified by this method despite failure of the fixed one-tag no-spare certificate. Explicit double-loss equality repair, actual odd triangle, and the all-tight odd equality triangle were checked in the final replay. See results.json.
