# A3: Euclidean planar navigation via compatible dense blocks and exchanged stars

For minimum-edge undirected strict navigation in the Euclidean plane,
the deterministic polynomial approximation improves from
[311/196](../a3-star-block-approximation/README.md) to **5076/3203
<1.584765**. For every fixed positive epsilon it achieves
`6282/3967+epsilon` (<1.583565+epsilon), with a polynomial exponent
depending on epsilon. The method adds two structural ingredients:
arbitrary compatible small dense odd blocks followed by matching, and
two local exchanges in the separate paid-star branch.

Use the earlier notation: M forced edges, R optimum residual edges,
r_v≤4 the minimum local residual completion, d_v the actual optimum
residual degree, sigma_v=d_v−r_v and Sigma their total nonnegative
slack. The cost of the simple union is at most M+2R−Sigma.
The graph T consists of all optimum residual edges between tight
vertices. Its degree is at most 4, it is K5-free by the strict
Voronoi witness argument from the earlier proof, and
`|E(T)|=R−5 Sigma+b`, where b≥0 is
5Sigma minus the number of optimum edges touching slack vertices.
There are ≥Sigma−2b good slack centers each with five tight neighbors
and an admitted 5-edge star saving four.

## Dense compatible odd blocks plus maximum matching

Fix a in (4,9/2]. Enumerate every odd h=2k+1≥5 with 4k+2>a k,
and all simple graphs on h sites having e>4k and degree ≤4.
Admit a graph of available residual edges iff, at every vertex,
all of its forced incident edges can be extended to a size-r_v
local residual cover. This is an exact finite test, since r_v≤4.
A chosen block saves at least e: the forced residual edges are
paid twice in the separate complete local covers, and once
in the undirected union.

Choose a maximal vertex-disjoint packing of admitted blocks and
follow with a maximum eligible-progress matching on all untouched
vertices. Complete each source locally under its own forced
choices. If N_B is the number of blocked vertices, at most N_B
edges of a maximum matching in T were destroyed. Each block
has e−h≥2k≥4h/5, so the realized saving is ≥nu(T)+4N_B/5.

Apply Tutte–Berge to a maximizing barrier X for T. Incident edges
cost at most 4|X|; an even component has ≤4k edges for 2k sites.
For an odd component of 2k+1 sites, maximum degree gives ≤4k+2.
Any odd component violating e≤ak has h≥5 and lies in the admitted
size list. Its own edges extend to minimum local covers because
all its vertices are tight in the optimum. Therefore each violating
component meets the maximal block packing, and their number b_bad
is at most N_B because the components are disjoint. Summing gives
`|E(T)|≤a nu(T)+2 b_bad≤a*block-plus-match-saving`.

## Paid stars with both exchanges

Start with feasible distinct vertex-disjoint 5-edge star configurations
of the earlier kind, and perform any cardinality-increasing insertion,
1→2, or 2→3 replacement, until none is available. Templates have
six vertices; finite enumeration of moves is polynomial and each move
strictly grows the packing. Let K be its cardinality and let G be the
number of the genuine optimum-derived good witness stars. A good center
is distinct and never a tight leaf, and a tight leaf belongs to at most
four witnesses. Thus each chosen star meets at most 24 witness stars,
and each witness conflicts with at most 15 *other* witnesses (five tight
leaves, up to three others per leaf). Intersections are vertex
intersections, including itself for a chosen witness's membership in
its unique private family. No witness is unblocked, by maximality.

For each chosen i let p_i be the number of witnesses that meet
only i (its private family). They form a clique in the conflict
graph by the 1→2 exchange, hence p_i≤16.
Call i low if p_i≤11 and high otherwise, with L low choices.
If a witness meets exactly two high chosen stars i,j, it must
meet every private witness of at least one of those two families:
otherwise consider the nonempty subfamilies A_i,A_j disjoint
from it, which must be completely cross-intersecting by 2→3.
A private witness from i has ≤16−p_i outside-family overlaps,
so |A_j|≤16−p_i and vice versa. The common witness would meet
at least 2(p_i+p_j−16)≥16 other witnesses, impossible.
Accordingly charge it to a fully intersected family. The family
can receive at most 16−p_i such charges, by its p_i(16−p_i)
total external-overlap budget. Every exact-two witness involving
a low choice can instead charge one of the low choices'
24−p_i nonprivate incidence slots.

Total chosen/witness incidence I≤24K. Write P=sum p_i and Q
for the number of exact-two witnesses. Then
`I≥2G−P` and `I≥3G−2P−Q`. The first bound gives
`G≤20K−5L/2`; the second and above charges give
`2P+Q≤32K+3L`, hence `G≤56K/3+L`. Combining at
L=8K/21 yields G≤(400/21)K. Therefore the star branch realizes
saving 4K≥(21/100)(Sigma−2b).
With just 1→2 the bound G≤20K still gives saving ≥(Sigma−2b)/5;
the simpler greedy bound uses denominator 6.

## Final bound and the bounded-size method barrier

Let H=100/21, x=Sigma/R, y=b/R and z=(Sigma+best saving)/R
for R>0. The block/match and star bounds give
`a z≥1−(5−a)x+y`, `H z≥(H+1)x−2y`.
Use y≥0 and a in (4,9/2] to eliminate x,y:
`(5H+a) z≥H+1`. The cost is ≤M+(2−z)R. Combining M≥n/2
with the <3n strict Voronoi candidate gives ratio
strictly below `6(2−z)/(7−z)` even for degeneracies.
For a=17/4 the block sizes are 5,7,9,11,13,15 and the
rational constant is 5076/3203. Taking a↓4 gives limiting
constant 6282/3967 with larger fixed templates. For the
original greedy-star and seven-site exponent, a=9/2
uses just sizes 5,7 and already gives 744/469.

One cannot replace a by 4 by this fixed-size counting
argument alone on abstract tight graphs: the square of the
odd cycle on 2k+1 vertices has edge/matching ratio
4+2/k. When the cycle length exceeds 2H0+1, any subset
of at most H0 vertices leaves two consecutive omissions;
cut there and its induced subgraph has at most 2h−3
edges by sorting along the residual linear order.
No bounded-size dense block pays this abstract example.
It is **not** a geometric realization or hardness result.
The exact optimum approximation ratio and PTAS status remain open.
