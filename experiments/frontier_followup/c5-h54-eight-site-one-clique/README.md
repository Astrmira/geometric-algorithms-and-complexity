# H54: no seventeen-edge eight-site set contains two four-cliques

Continue with the same 16-site missing-pair graph H as in the eight-site cap 17 and seven-site cap 14 results. Of the 39 eight-site shapes at 17 edges listed by the earlier shell generator, exactly 30 have a four-clique. The seven-site cap requires minimum degree three, eliminating 10,19,24,27. We further eliminate 2,7,9,12,29,30,23,8,16,4,1,3. Thus at most **14 four-clique-containing shapes** remain (5,6,11,13,14,15,17,18,20,21,22,25,26,28), each with just one four-clique. The nine four-clique-free shapes are not tested here. These are necessary lists, not positive witnesses.

Consequently any two disjoint four-cliques have at most four cross edges. In particular four disjoint four-cliques are impossible: 4·6+6·4=48<54. Moreover **any seven vertices with two distinct four-cliques span at most thirteen edges**. Indeed, if fourteen, every outside row adds at most two edges (adding three gives the just-excluded eight-site pattern), and the outside nine sites have at most floor(9·17/7)=21 edges by averaging. But 14+18+21=53. Thus two four-cliques sharing one vertex have at most one edge between their exclusive triples.

## Core and surplus

Write A for an indicated anchor. The opposite eight sites span E≤17 edges. Call a row heavy when its degree into A exceeds two. The sum U of heavy excesses over two minus the sum D of light deficits from two equals 54−17−16−E=21−E≥4. Order heavy rows by decreasing degree into A, ties by increasing mask. Retain only a lexicographically minimal sequence under automorphisms of A: if a map fixing every earlier mask lowers the current one, sorting equal-degree masks again yields a smaller sequence.

When r heavy rows precede a row of degree d into A, with p links to those r and L=7−r rows remaining, the edges still possible including the new row are at most

    (L+1)d + p + L(r+1) + choose(L,2).

This justifies minp even when some later rows will be light. For each prior heavy anchor mask we precompute both possible adjacency choices to each prospective mask on the ten-site induced graph. If neither is possible the prospective mask is dropped; if adjacency is impossible we exclude that prior row from its possible-neighbor bitset. We need not insist on adjacency even when the nonedge fails this preliminary test. Every subset of remaining neighbors is tried subject to minp and the edge budget.

## End the heavy sequence anywhere

At every heavy prefix with U≥4, try all remaining q=8−r rows as light. Their deficits must sum to at most U−4. Let R denote edges still needed and M the maximum possible individual light-row degree to the fixed core (A plus heavies), initially overestimated by the bitset just described. A feasible light row must have core degree at least R−choose(q,2)−(q−1)M. Order these rows by decreasing core degree and break ties by mask, allowing repeats. If b light rows have been inserted and h remain with next core degree c, at most h(c+b)+choose(h,2) further edges can be added. Enumerate every adjacency to previous light rows. The q=0 case checks the exact residual count directly.

Shape 3 uses two additional pruning rules. Among equal anchor masks minimize the successive integer neighbor masks into earlier heavy rows lexicographically. If consecutive equal anchor masks have decreasing neighbor masks on the rows before both, interchanging them would improve this order, hence that case may be skipped. Also scan light core degrees in decreasing buckets, testing individual feasibility before fixing M. Before the first successful bucket at c, an upper bound is qc+choose(q,2); afterwards the first successful degree supplies M in the preceding bound. This only changes the amount of work.

The hereditary tests are those from the eight-site proof: ok, force, bad_five, no K4,4 with newest site, and the eight-site cap on nine and ten sites. Some prefixes additionally test the seven- and eight-site caps on sets containing the new site; omitting such tests elsewhere only retains extras. All survivors would need precisely 54 edges. There are none for these twelve anchors.

Run sh replay.sh next to c5-h55-k4-exterior32. The profile columns are shape number, number of four-cliques and minimum degree. For each tested anchor the search output gives anchor index and number of single heavy masks, maximum surplus reached and anchor masks, then heavy depth, visits, calls to light completion, surviving completions and light-search visits indexed by number still needed. No claim is made for other anchors.
