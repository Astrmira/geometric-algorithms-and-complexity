# The unpaired 17-edge chart loses one more contact

Under the sixteen-site C5 hypotheses, suppose H is four-clique-free. A complete bipartite K₄,₄ with a single extra edge in one part has **at most 22 contacts** to the other eight sites. This uses no global edge-count assumption.

Let S be the part with extra edge pq and T the other part. As in [the 17-edge chart classification](../c5-h58-r17-and-seven-join/README.md), for each exterior y let a,b count its neighbors in T,S respectively, and c count pairs among its S-neighbors other than pq. Every same-part pair has all four opposite sites as common neighbors, so at most one exterior site sees that pair. Thus Σc≤5 and Σ choose(a,2)≤6.

If a≥2 then b=0: a pair of T-neighbors has all of S and y as common neighbors, and a five-site common neighborhood induces at most one edge, already pq. If a=1 then y cannot see both p,q without forming a four-clique with its T-neighbor. Consequently

    a+b ≤ 2 + c + max(a−2,0).

More precisely, if c>0, equality requires **a=1,b=2**. Indeed for a=0 and b≥2 one has either b=2,c>0 or c≥choose(b,2)−1>b−2. For a=1 we have c=choose(b,2), and b−1=choose(b,2) with c>0 forces b=2. The cases c=0 also satisfy the inequality directly. Summing, Σ max(a−2,0)≤Σ choose(a,2)/3≤2, so contacts number at most 23.

Suppose 23. Then Σc=5 and all local inequalities are equalities. This requires five distinct sites y with a=1,b=2, each seeing a unique t in T. The H edge yt has both S-neighbors of y as common neighbors. **Every other site in T therefore completes yt**, by the [forced-completion rule](../c5-h12-strength/README.md): each sees these same two common neighbors. Thus T minus t is a saturated triple of completions for yt. The [uniqueness of saturated triples](../c5-completion-flips/README.md#saturation-and-injection) forbids two of the five edges sharing the same t, impossible since T has size four. This proves the 22 bound.

**Application to H57.** The eight-edge diamond join bound (at most 56 total edges, [proof](../c5-h58-four-diamond-packing/README.md)) rules out an eight-set with 18 edges by the densest-four argument. Thus all eight-sets have at most 17 edges. The previously classified unpaired 17-edge shape just analyzed would give at most 17+22+17=56 globally. Hence every 17-edge eight-set packs two disjoint diamonds. If four disjoint diamonds are separately excluded, every two disjoint diamonds leave at most 16 edges on the complementary eight sites.
