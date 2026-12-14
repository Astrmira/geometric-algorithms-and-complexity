# H55 four-cliques: excluding the six-double, six-single exterior

In C5 on sixteen distinct Euclidean 3-space sites with minimum strong net 12 at threshold three for bounded open balls, write H for the complement of exact two-site traces. Assume |H|=55. The [32-edge exterior packet](../c5-h55-k4-exterior32/README.md) leaves only a four-clique C with six exterior doubles, six singles and no empty sites. This packet excludes that remaining profile.

## Search and coverage

Use the same definitions and induced necessary tests as in the linked packet. The twelve exterior sites R span E=31 edges, and the four columns from C to R have total size 18. A densest eight-set F has at least 14 edges: deletion of a minimum-degree vertex leaves at least 26,22,18,14 successively. Its complementary four in R touch at least 14 exterior edges by the linking cap and the contact ceiling of two, so h=e(F)≤17. The seed stream therefore consists of 897+504+180+39=1620 eight-site representatives from the sibling packet.

Enumerate all mask rows for the four R vertices outside F and all pair statuses as before. Both mutual-edge statuses of a row pair are checked independently. One further symmetry reduction: the smallest binary mask among the maximum-cardinality rows may be chosen minimum under Aut(F). Indeed among all such rows and relabelings take an absolute least mask, apply that relabeling, then sort all rows. The automorphism recursion tries every degree-matched bijection preserving adjacency to each predecessor, so this cannot discard the only orbit witness. Precise twelve-site deduplication again requires an explicit bijection.

For scheduling the first 1,280 seeds use the low mode of extend.cpp; the other 340 use its high mode. The former uses exterior minimum degree at least E−29=2 and every exterior four-set touching at least 14 outside C. The latter checks a stronger necessary condition directly: among all 924 choices B of the singles, some B must satisfy

    |S intersect B| ≤ touch_R(S) − 14

for every four-site S in R. Indeed the same S touches exactly 8−|S intersect B| edges into C. Ignore S if its degree sum is at least 24, hence its exterior touch at least 18. At eleven sites, for any three F sites, the number of edges they already touch plus all edges still to add must be at least 14: this is the exterior touch of the triple together with the final site. These are only pruning shortcuts, not sufficiency tests.

## Completing C

The maximum column size m is at least five. The same exchange sum gives 11m≤62+24=86, so try m=5,6,7. Use all individual and pair column tests and the exact partition of the final two columns as in the sibling packet, adjusting E and the contact pattern. In particular the single-column tests subtract three touched clique edges and the two-column tests subtract five. The bitsets recheck exterior touches for every proposed single set, including on the first seed range.

A further cut in fast.cpp follows from the double labels. In each connected component of the H graph induced by the doubles, labels can only be L and its complement: every adjacent pair has equal or complementary labels. Thus membership in any particular column partitions that component into its two label classes (one possibly empty). Each has size at most three, independent at three; a pair in the same class shares two neighbors in C and so has at most three common neighbors in R. We impose these component cuts for components of order at least three. For any two columns, membership in their symmetric difference is constant throughout each component. No common alignment between different components is imposed by these cuts. Every complete chart is tested by the full induced guards, the five-site test and all four-site touches.

Run `sh replay.sh` beside c5-h55-k4-exterior32, using GNU C++17/libstdc++ and coreutils. Temporary streams are regenerated and SHA-256 compared. Extension and decoration counters follow the sibling packet; the second extension counter includes the full input stream size even though its DFS handles only the last 340 seeds.

The two streams emit 72,475 and 270,050 representatives respectively (no cross-stream uniqueness claim). For scheduling the second stream was decorated as two pieces split at 38,090. Across all pieces 381,433 exterior-pattern pairs pass exterior touches and 438,681 complete charts reach the full tests. **None passes.** Combined with the preceding four-clique reductions and the K4-free exclusion concluding in [the four-diamond packet](../c5-h55-p4/README.md), this excludes H55. With the previously excluded higher counts there are at least **66** exact two-site traces. This need not be sharp and is not a realization.
