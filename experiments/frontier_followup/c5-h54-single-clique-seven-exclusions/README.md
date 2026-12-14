# H54: further single-clique 17-edge exclusions

In the setting of the [one-clique bound](../c5-h54-eight-site-one-clique/README.md), eliminate anchors 11,17,22,25,21,5,14 as well. The remaining one-clique indices are 6,13,15,18,20,26,28. The nine clique-free indices are not considered here. No positive realization or global H54 conclusion follows.

We reuse that exhaustive search with the same two optimizations previously used for index 3 (equal-mask tie breaking and descending light buckets). This suffices to exclude 11,17,22,25,21.

The second pass (5,14) adds a necessary condition on every induced set of size 8 in a tested prefix of size 9 or 10. For a set spanning 17 edges, its invariant must occur on the still-possible shell list **after 11,17,22,25, conservatively still including 21**. The invariant of a vertex consists of its internal degree and a sum of powers of eight indexed by its neighbors' internal degrees. Sort the eight resulting vertex codes and fold by unsigned 64-bit polynomial hashing. Isomorphic induced graphs necessarily give equal outputs including any overflow; a collision can only retain an extra branch. Neither 5 nor 14 is removed from the allowed list during this pass.

Run sh replay.sh alongside c5-h54-eight-site-one-clique and c5-h55-k4-exterior32. The script generates the two variants from the earlier checked source, changing only the choices above. Output columns follow the one-clique proof. All completion counts are zero.
