# H54: every eight sites span at most seventeen missing pairs

For sixteen distinct sites in Euclidean three-space of minimum strong net twelve at threshold three for bounded open balls, let H consist of pairs absent from the exact pair traces. Suppose H has 54 edges. **Every induced eight-site subgraph of H has at most seventeen edges**, including when H has four-cliques. This improves the [eighteen-edge cap](../c5-h54-eight-set-cap/README.md). It does not yet exclude H54.

## Why two complementary searches suffice

Fix an eighteen-edge anchor A. Let O be its eight-site complement, with E internal edges and B=36−E edges to A. Each row x in O is heavy if its cross-degree d(x) is at least three, light otherwise. With U the sum of d−2 over heavy rows and D the sum of 2−d over light rows,

    U−D = 20−E.

Thus E≤18 requires U≥2. If E≤16 the heavy rows must already contribute U≥4, and D≤U−4. This splits the proof into a search without enumerating any sparse O shape, and a two-sided projection for E=17 or 18.

The shared code uses only the [universal no-K4,4 theorem](../c5-h54-no-biclique/README.md), the eighteen-edge cap and the same hereditary tests as in that theorem: ok, force and bad_five from [the exterior sources](../c5-h55-k4-exterior32/README.md). These enforce common-neighborhood size and matching, completion capacity, saturation, reciprocal obligations and [five-site feasibility](../c5-h55-five-site-guard/README.md). No H55-specific numeric cap is used. On adding a site we may forbid any triple of earlier sites having four common neighbors with the new site. On nine and ten sites we may also check the eight-site cap by deleting one or two sites.

## Shapes and heavy frontier

Generate eight-site shapes at 17 and 18 edges by splitting off a densest four-set and trying all eleven internal types on both sides. Into a four-clique or diamond any exterior site sees at most two vertices by five-site feasibility. If no diamond or clique exists, averaging gives a four-set with at least four edges. A triangle would allow at most one contact per exterior vertex into it, and the remaining five would have at most six edges by averaging, giving ≤14 in total. Thus a densest four-set in this case is a cycle; a site seeing three vertices on it would make a denser four-set. Apply the same cap in reverse on ties. Normalize joins under internal automorphisms, require the chosen density to be maximal, and identify duplicates only by actual graph bijections.

This gives 39 opposite shapes at 17 edges (before filtering out bicliques), and nine anchor shapes at 18. Shapes 8 and 9 have adjacency masks respectively

    206 205 59 55 204 204 51 51
    204 204 59 55 204 204 179 115

and contain all H edges between {0,1,4,5} and {2,3,6,7}. The other seven are listed by adjacency masks in COUNTS.txt. Their maximum U in the heavy prefix search is respectively

    0, 6, 0, 1, 2, 6, 8.

Indeed lower.cpp inserts heavy sites in nondecreasing anchor-mask order and tries all edges to previous heavy sites. Take the lexicographically least sorted mask sequence under anchor symmetries: an automorphism fixing previous masks cannot take the current one to a smaller mask, since sorting again would still improve the sequence. Tests apply to induced prefixes, which do not change later. We try stopping at **every** heavy prefix of sufficient gain. Consequently shapes 1,3,4 cannot occur, and 5 can occur only with E=18.

## E≤16: light completions

There are 7,740 heavy prefixes with U≥4, not necessarily mutually nonisomorphic. For k heavy sites and q=8−k light sites still needed, call the fixed anchor plus heavy prefix the core. Let R be the edges still needed to reach 54. Each light row has at most k+2 contacts to the core, so R≤q(k+2)+choose(q,2). Each must have at least R−choose(q,2)−(q−1)(k+2) such contacts, even granting every other row its maximum.

Try each individually feasible light row into the core with this bound and charge its deficit against U−4. Order rows by nonincreasing core contacts, then by mask, allowing repetitions. For r remaining rows, p previous light rows and next core degree c, at most r(c+p)+choose(r,2) further edges are possible. Include every adjacency to earlier light rows and require exactly 54 total edges at termination. Across 373,466 visits with one light row left, no completion survives.

## E=17,18: forward rows and reverse projections

For E=18 check all ten unordered pairs of shapes among 2,5,6,7. For E=17 test each of 2,6,7 against all 39 opposite shapes. In upper.cpp a forward variable is a full mask into A, assigned in O vertex order. Test every possible single and pair of masks on nine and ten sites, with adjacency between the pair set according to O. Intersect unassigned domains after each choice; require that their largest sizes cover all outstanding cross edges. For symmetry use a lex-minimal row sequence under both automorphism groups. Anchor maps fixing earlier masks cannot lower the current mask; any O automorphism first moving i to j requires mask i≤mask j by considering its inverse.

In reverse, each anchor vertex i has a partially known column into O. Precompute, for each pair i,j, the largest possible sum Mij of their two full column sizes among individually and jointly admissible masks extending both prefixes and respecting ij adjacency. Empty support rejects. If partial column i has p_i known ones, every completion satisfies

    sum_{i<j} Mij ≥ 7B,      sum_{j≠i} Mij ≥ B + 6 p_i.

Indeed summing actual column sizes pairwise counts each seven times; restricting to a star counts its center seven times and others once. The code stores each maximum plus one to distinguish impossibility. Actual prefixes also pass the hereditary tests. The 127 searches reach 24,861 depth-seven visits and zero depth-eight assignments.

Run sh replay.sh next to c5-h55-k4-exterior32 with C++17. The lower rows give shell, heavy count, prefix visits, prefixes of gain at least four, surviving completions, and light visits indexed by number remaining (0…8). The upper rows give anchor, E, opposite shape and visits by number assigned (0…8).
