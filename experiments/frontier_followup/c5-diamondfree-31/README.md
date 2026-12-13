# Induced diamond-free twelve-chart cap 31

Under the C5 sixteen-distinct-site hypothesis τ₃=12, every induced
diamond-free 12-vertex subgraph of the complement of the full
bounded-open-ball two-site trace graph has at most **31 H-edges**.
This improves the previous 32 bound and does not use general
position. Here a diamond is a K4 minus an edge as a subgraph; in
the K4-free case there is no distinction with induced diamonds.

The existing cap of 32 reduces this to the exact 32-edge chart.
Take the first, second and third successively densest four-blocks.
A four-block preceding another receives at most two neighbors per
later vertex by the wheel-free greedy lemma; only impose the
reverse constraint when the two internal edge counts tie in the
relevant residual. There are nine allowable internal four-site
types: independent, one edge, two disjoint or incident edges,
path/star/triangle at three, paw/cycle at four. The verifier
includes the independent block, which can first arise at 32.
It quotients only the last two blocks' join by their two internal
automorphism groups, retaining both joins from the first block
with their labels. It checks the exact greedy maximum against
all four-subsets of the relevant eight- and twelve-site charts.

All inherited filters are necessary and remain valid on induced
subcharts: maximum common-neighbor degree one and size five;
at size five the matching has at most one edge; and the forced
triples/completion union and completing-triangle injectivity.
For the size-five filter, its every triple must occur as a full trace
by adjoining the witnessing H-pair. Two disjoint edges on these
five would give one edge three completions containing the other
H-edge, contradicting the completing-clique condition. The
forced-triple filters are as in the 59-edge floor proof.

All **667,484** assembled charts are rejected; no floating or
point-fitting test is used. As a consequence a 61-edge K4-free
16-vertex complement must have two vertex-disjoint diamonds:
an entirely diamond-free graph would leave ≥33 edges after
removing a greedily densest four-block (at most 4 internal +24
cross), and removing any diamond leaves ≥32 (at most 5+24).
This reduction alone does not exclude two disjoint diamonds or
settle 60 pair traces.

Replay `c++ -std=c++17 -O3 check.cpp -o /tmp/c5-df32-check &&
/tmp/c5-df32-check | diff - CHECK.txt`.
