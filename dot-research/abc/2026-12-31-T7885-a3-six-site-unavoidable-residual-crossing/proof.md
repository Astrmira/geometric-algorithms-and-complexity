# A3: six sites force a crossing between two paid residual edges in the unique unrestricted optimum

This rules out a natural strategy for extrapolating the self-noncrossing residual bound to all unrestricted optima. It is distinct from forced-edge crossings and from the single-residual golden theorem.

Take these six integer sites in cyclic order 0,…,5:

    (-74,-22), (21,-36), (62,-28), (78,4), (-10,41), (-68,26).

All twenty ordered cyclic triple orientations are strictly positive, and all fifteen unordered pair distances are distinct. Their squared distance order is

    23,12,05,45,13,14,04,34,01,24,15,02,25,35,03.

The complete forced set is F={05,12,23,45}: every forced edge is a polygon rim edge. The only unpaid ordered rows are

    0→1, 0→2, 1→0, 1→4, 1→5, 3→4, 4→1, 4→2, 4→3.

The **unique unrestricted optimum** buys residual edges 03 and 14, which properly cross each other (neither is forced). Its residual length is

    U−W₀ = sqrt(23780)+sqrt(6890) = 237.213676087398….

The unique self-noncrossing residual optimum purchases 04,13,14. Because F consists entirely of rim edges, it is also the unique completely plane optimum. Its residual length is

    C−W₀ = sqrt(8065)+sqrt(4849)+sqrt(6890)
           = 242.446130364511… > U−W₀.

The ratio is approximately 1.02205798. In particular there is no alternate tied optimum whose residual edges do not cross. This is a real two-residual-edge obstruction, whereas the earlier golden sharp family has just one residual edge crossing F. By main chapter 19-length-cases, every strictly convex stock of ≤5 sites has a plane unrestricted optimum, so six is the exact smallest site count for an unavoidable residual-residual crossing. The main chapter's separate six-site loss example did not have two crossing residual edges.

## Exact finite audit

The verifier enumerates all 2,048 subsets of the eleven nonforced edges and all thirty ordered rows on each. Of these 1,250 serve every row; exactly 24 are self-noncrossing and completely plane. Each Euclidean length is enclosed by consecutive integer multiples of 10^-12 using exact integer square roots. All candidate sums use these rigorous outward bounds, not floating comparison. The lower bound on the second-cheapest unrestricted residual set is 242.446130364509, strictly greater than the unique optimum's upper bound 237.213676087399. The lower bound on the second-cheapest plane residual set is 248.666823447499, strictly greater than the plane optimum's upper bound 242.446130364512. Every strict geometric comparison survives an open neighborhood of the integer tuple.

This example establishes the conceptual obstruction only. It neither raises the universal lower bound beyond the sharp single-residual γ nor proves a new upper constant for arbitrary crossing residual sets.
