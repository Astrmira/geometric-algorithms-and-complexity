# Interior collinear collision clusters of three or four sites cannot occur in the seven-point two-metric cover

Together with `c4-interior-cluster-no-nested-split.md` and `c4-seven-interior-triangle-odd-cycle.md`, this yields the following clean degeneration theorem:

**For any bounded-ratio sequence of strict general-position seven-site two-metric full-pair ellipse covers, every collision cluster whose center lies strictly inside the convex hull of the other limiting centers contains at most two physical sites.**

The prior direction theorem and no-nested-split lemma exclude the noncollinear case. Here we prove the remaining collinear case for any three-site cluster with four surrounding external labels (including external coalescences), and for any four-site cluster with three external centers surrounding it. A cluster of five or more labels cannot have three other limiting centers surrounding it in seven total sites.

## 1. Radial shielding by an external pair

Use the established unit visibility proof and uniform gradient bound at every label tending to the enclosed cluster center c. In particular, for an empty ellipse through such an inner site p and a remote site b, write Q for its matrix and n_p,n_b for its outward quadratic gradients at p,b. Their norms are uniformly bounded, since n_p is bounded by the surrounding other centers and n_b=n_p+2Q(b−p). Equality at the two ellipse sites implies

    n_b dot (b−p) = (b−p)^T Q(b−p).

Suppose two external labels a,b lie on a line meeting the convex hull of the collapsing inner labels. As this hull shrinks to c, the line's normalized direction tends, up to sign, to the radial direction from c to either limiting external center. If those two external limiting directions are in the same open halfplane through c relative to the inner limiting line, they must lie on the same ray, not opposite rays.

Such a same-ray pair is impossible:

* If its two limiting centers are distinct, choose a as nearer and b as farther on the limiting ray. An empty ellipse through p,b has a subsequential limiting Q and bounded gradient n_p. The limiting location of a is strictly internal to segment c--b. Strict quadratic convexity (with uniform positive definiteness) forces it strictly inside the limiting ellipse: its power at fraction 0<q<1 of the radial segment is −q(1−q)(b−c)^TQ(b−c)<0. This contradicts the actual emptiness inequalities on a.
* If their remote limiting centers coincide, choose an intersection point of their line with the shrinking inner hull and order a,b by distance from that point, with b farther. For sufficiently small t they lie on the same ray from the intersection point. Write a−b=−delta u where delta>0 tends to zero and u tends to the unit outward radial direction d/||d|| (d=b_limit−c !=0). The displayed gradient equality and uniform upper bound on ||n_b|| show that n_b dot u is bounded below by a strictly positive constant: n_b dot (b−p) >= l||b−p||² and u−(b−p)/||b−p|| tends to zero. Therefore the ellipse power at a, expanded about b, is

      n_b dot (a−b)+(a−b)^T Q(a−b)
          <= −constant*delta + L delta² <0,

  again contradicting emptiness.

This argument proves that a line through two same-side external labels cannot split the inner cluster. It handles both distinct and coincident limiting centers and arbitrarily small external-pair separation. It is independent of the owners of the two pairs.

## 2. Mixed orientation chart for an interior leading collinear cluster

The no-nested-split lemma proves that every actual intra-cluster pair direction tends to the same line modulo sign, even at unresolved smaller scales. All external limiting directions are nonparallel to that line. Rotate the line to horizontal and label inner sites in increasing projection order 0,...,k−1. Along a subsequence this order is fixed; every corresponding directed pair i<j points asymptotically rightward. The external sites are all strictly above or below that line in the limit, and their side signs apply to actual mixed orientations for sufficiently small t.

For two internal labels i<j and one external R, orient(i,j,R) is therefore exactly positive for an upper R and negative for a lower R. Orientations involving only internal labels may be arbitrary nonzero signs (they are higher-order). Also every actual inner site lies strictly inside the convex hull of the outside sites for sufficiently small t, because that limiting outer hull contains a positive-radius disk about c.

For an external pair A,B and all the inner labels i, consider the signed heights h_i=orient(i,A,B). If the signs are not all equal, its line meets the shrinking inner hull, so the unit direction of B−A tends to a radial external direction, which is *nonparallel* to the limiting inner line. Then all successive signed-height differences h_(i+1)−h_i have the same strict sign for sufficiently small t: after division by ||B−A|| times ||p_(i+1)−p_i||, they tend to the same nonzero determinant of that radial direction and the rightward unit internal line (or its consistently opposite sign depending on the line's orientation). This remains true for arbitrary relative internal and external separation scales. In particular for k=3 the three bit sequence is monotone; bitmasks 010 and 101 are impossible. And by radial shielding, if A,B are on the same side of the inner line, all its orientation signs must be equal.

## 3. Four inside sites and three outside centers

In a seven-site configuration with four inner sites, the three external limiting centers must be distinct and c strictly inside their triangle. Choose the direction of the limiting inner line so two outside directions are above and one below. Label the upper pair 4,5 in increasing cyclic angle and the lower one 6. The three surrounding rays have cyclic gaps strictly less than pi. Their pair signs in sorted label order are (45+,46−,56+). All one-inner/two-outer triples have these same signs for small t because none of the three remote ray pairs is collinear. The outer triple 456 has positive orientation. The four purely internal triples have sixteen possible words.

Using the orientation crossing test, the complete graph of all 21 site pairs has a verified odd cycle for every one of these sixteen words, independent of the four-site higher-order shape. Three words have a generated 3-cycle and thirteen have a 5-cycle. This excludes the entire interior four-site collinear cluster stratum.

## 4. Three inside sites and four outside physical labels

Choose the positive direction of the inner line so either two or three of the four external sites are above it (call this number s=2 or 3). Put external labels 3,...,3+s−1 above, the rest below, and order each group by increasing cyclic angle around the middle internal site 1.

At each actual inner site, all four outside directions have cyclic gaps strictly less than pi (that site lies inside their convex hull). In a temporary true cyclic order of these directions, with upper labels first and lower labels last, the pair orientation bitword in lexicographic six-pair order has successive signs

    34+, 45+, 56+, 36−.

Only the two nonconsecutive pairs 35 and 46 may have either sign. If s=3, pair 35 is also definitely positive because both rays lie in the upper open halfplane in increasing angular order. This gives canonical pair words 41,43,57,59 for s=2 and 43,59 for s=3 (the bits are 34,35,36,45,46,56, respectively). These are the exhaustive overapproximations at the middle inner site 1. At sites 0 and 2, allow every permutation within each upper or lower group and every such canonical word: they yield sixteen possible per-site words when s=2 and twelve when s=3. This explicitly allows external directions to coalesce or exchange angular order around different inner sites and does not assume their limiting rays are pairwise independent.

For each triple of ray words W0,W1,W2, retain exactly those that meet both necessary restrictions in section 2, separately for all six external pairs:

* the three mixed orientation signs are monotone (not 010 or 101);
* if the pair lies on one side of the cluster line, its three-bit word equals 000 or 111.

There are exactly 36 retained profiles for s=2 and six for s=3. For each, allow all 16 four-external triangle sign words and both signs of the internal triangle. This includes potentially inconsistent orientation tables, a safe relaxation. The exact replay finds an odd proper-crossing cycle in all 1,344 resulting words:

| Outside side distribution | Retained ray profiles | Words | Generated 3-cycles | 5-cycles | 7-cycles |
|---|---:|---:|---:|---:|---:|
| 2+2 | 36 | 1152 | 615 | 532 | 5 |
| 3+1 | 6 | 192 | 108 | 76 | 8 |

Every figure comes from integer signs only. The code reconstructs each crossing graph of 21 pair-vertices, colors by BFS, finds an odd cycle, and verifies every edge of its displayed cycle is a proper crossing. A two-metric strict full-pair cover needs this graph bipartite, so all these words are impossible. The enclosure + radial shielding argument is essential: allowing mixed orientation changes for same-side external pairs would leave uncanceled formal bipartite words.

## 5. Replay and theorem scope

Run `python3 c4-seven-interior-collinear-replay.py`. The complete independent standard-library execution checked 1,360 words of the above two cluster sizes. It reports the generated certificate counts and SHA-256 of all deterministic cycle records; the full bank can be regenerated exactly from the script. The JSON summary is `c4-seven-interior-collinear-result.json`. A separately coded JavaScript exploratory scan obtained the same all-excluded outcome after imposing the same-side restriction.

Combining with the previous no-repeat and triangle results: all interior clusters of three or more physical labels in a bounded-ratio seven-point sequence are excluded, including arbitrary internal subscale rates and external coalescences. No global numerical ratio improvement is claimed. There may still be interior double collisions, exterior/boundary clusters, or degenerations where the limiting external hull does not strictly surround the cluster center. The theorem substantially reduces, but does not finish, the collision classification needed to reach the true global critical ratio.
