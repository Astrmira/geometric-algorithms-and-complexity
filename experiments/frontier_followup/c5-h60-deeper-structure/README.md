# C5: deeper restrictions at the 60-pair-trace equality frontier

Continue the inherited sixteen-site bounded-open-ball setting with
minimum three-point strong net 12. Write H for the complement of the
complete exact two-site trace graph and suppose |E(H)|=60. The
earlier equality packet leaves (u,z)=(5,0),(5,1),(6,0) outside each
H four-clique, where u counts at-most-single attachments and z counts
zeros. The first two profiles now fail the same exact label and
induced-prefix completion test: 2,413/2,290 good cores and
14,413,915/37,855,113 search nodes, zero completions. Therefore
**every K4 has exactly six doubly attached and six singly attached
exterior vertices**.

If H is K4-free, every diamond has a disjoint diamond by that packet.
For any two disjoint diamonds let e count their cross edges. Their
outside degree budgets give e∈[3,8], deficits dA,dB≤e−3 from
sixteen respective attachments into the remaining eight sites,
and required internal residual count 18−e+dA+dB. Enumerate all
4×4 join masks modulo internal automorphisms, all budget-compliant
eight-site type rosters, and all simultaneous compatible graph
completions where the individual edge count suffices. At the end,
every diamond must have another disjoint one, a necessary additional
filter. Cases e=3,7,8 are now excluded, with the exact counts in
CHECK-DD.txt. For e=7 the exhaustive search checks 26,887,234
complete rosters and 6,944,001 residual edge-search nodes.
Thus every actual diamond-pair join at equality lies in {4,5,6}.

This is only a restriction within H60: K4 six-single and K4-free
e∈{4,5,6} are not adjudicated by this packet. All masks are exact.
Replay C++17 -O3: run k60 for (5,0),(5,1) and dd60 with argument
3,7,8 respectively, concatenating each program's output.
