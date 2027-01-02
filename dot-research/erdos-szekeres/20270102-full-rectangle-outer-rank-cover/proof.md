# Exact integer chain coloring by outer ranks for a full compatible-pair rectangle

Let A be any finite strict pair-consistent three-order stock, with no unanimous pair. Write G for its critical role1 bank (input c, output d) and H for its critical role2 bank (input d, output a). Suppose **every** G arc is compatible with every H arc, i.e. every G output D is <= every H input E. This is precisely the full rectangular compatible-pair body, not an assertion about all stocks.

Sort the G arcs by their input C decreasingly and the H arcs by their output A increasingly; all these endpoints are distinct in the unit critical banks. For each actual root x define
    s_x = longest ordinary1 (c,d) chain starting at x,
    t_x = longest ordinary2 (d,a) chain ending at x.
Every vertex of the first chain has c>=c_x; hence the ordinary1 rank on c>=c_x is >=s_x. By the critical mixed-rank cumulative identity it counts exactly the number of G arcs with C>=c_x. Thus the s_x-th G in the chosen ordering has C>=c_x. Similarly the t_x-th H has A<=a_x because the second chain lies in a<=a_x. Their pair is compatible by the full-rectangle hypothesis and actually eligible for x by the two inequalities. Neither conclusion relies on old fixed labels being preserved by subset insertion.

Assign each x to this actual pair color (s_x,t_x). An F0 comparison (a and c opposite order) between distinct roots is either their ordinary1 comparison or their ordinary2 comparison, because there is no unanimous pair. Along an ordinary1 directed edge, the longest starting rank strictly decreases; along an ordinary2 directed edge, the ending rank strictly increases. Thus no two F0-comparable roots can have equal (s,t). Each color class is therefore an ordinary0 chain, wholly eligible for its actual pair bucket. This is a literal disjoint integer chain cover, not merely a fractional or count bound.

Consequences:
- At most g1*g2 actual colors are used; more sharply, the number of distinct outer rank pairs on A is an exact upper bound on its integer palette usage.
- The canonical triple-count sum K=sum_b H0(R_b) is at least |A| for the full-rectangle subclass. This statement is pure ordinal; no physical transfer is claimed without additional conditions. For no-coherent physical realizations it gives V=J=K>=n.
- In the full-tile shifted Q-budget reduction, if *some optimizing marker join* has a full rectangular supplying pair body, this direct cover proves K(join)>=|join|. A's ordinary0 microchain clones and the marker's arbitrary positive ordinary0 multiplicity preserve both supplying critical macro-banks and the compatibility matrix (within each clone the two supplying orders are antichains with opposite ranks); this is the earlier exact microchain theorem. Hence the full-rectangle assumption persists over all clone weights and marker multiplicities. The tight marker identity gives C_m(A')+mQ>=|A'| for each expansion and all integer m, proving the entire fractional Q-budget at that gap by the existing weighted dual equivalence. No assumption on F0-height or supplying heights <=2 is needed.
- For the shift itself, all original A outer ranks (s_x,t_x) are unchanged upon inserting B, since B has all c below A so cannot extend any role1 starting chain from x in A, and all a above A so cannot precede any role2 ending chain at x. Every B root is F0-comparable to every A root, so their outer-rank codes are disjoint (regardless of palette shape). For the full marker B with m=1, its uv roots form an F0 chain and thus have uv distinct codes. Where the joined palette is rectangular, the rank coloring occupies at most uv+Q codes, so A itself uses at most Q distinct original codes. This last assertion about counts does not presume the unjoined palette's compatibility matrix is rectangular.

Important nonextensions: rank-sorted pairs need not be compatible for a non-full palette. Even arbitrary matching of whole outer-code groups to actual eligible buckets can fail. Also a full original rectangle alone does not force the outer-code occupied count <=Q for arbitrary gap: exact finite counterexamples exist for Q>=6 (see control). These do not refute the marked full-join implication or the no-coherent clipped inequality; they only invalidate substituting one fixed outer-code coloring for it in general.

## Exact negative control to direct occupied-code <=Q

Use the no-coherent rank stock in a-order:
 (0,6,10),(1,9,8),(2,8,9),(3,10,7),(4,7,6),(5,2,5),
 (6,3,4),(7,1,2),(8,0,3),(9,5,0),(10,4,1).
Its actual supplying palette is a full 4-by-2 rectangle. Gap h=9 places the nine smallest d ranks below the marker. The exact marker outside counts for u=1,2,3,4 and v=1,2 respectively are
  [[8,11],[7,9],[6,7],[6,6]],
and the general finite minimizer/tail formula proves Q=6. The outer start ranks are (1,1,1,1,2,3,3,4,4,3,3) and end ranks (1,1,2,1,1,1,1,1,2,1,2), giving seven occupied codes. The premise only says the **original** palette is full; no optimizing joined full rectangle is inferred. This fixture refutes direct occupied-code<=Q without any stronger shape premise. The native control separately verifies the exact ranks, no-coherent pattern, compatibility, and table.
