# A3: hyperbolic planar undirected navigation, ratio 48/(29−1/e)

On distinct rational Poincaré-disk points in the hyperbolic plane, strict
undirected minimum-edge navigation admits deterministic polynomial-time
approximation ratio **48/(29−1/e) < 1.677**, improving the previous
12/7. A simpler weighted-greedy algorithm gives 32/19 < 1.685.
The analysis rewards a center for helping a sink whose cheapest
individual completion can already use the chosen edge. It uses no
bounded-degree/kissing assumption. The routines are described as
algorithms, not exposed as new library APIs or claimed to be PTASes.

## Voronoi cap and exact weighted local oracle

The adjacency graph of full-dimensional Voronoi regions along
nontrivial sides is simple planar with ≤3n−6 edges for n≥3.
For a source site s and target t outside its cell, at least one
facet of the cell separates t strictly from s's halfside
(in the Klein disk the regions are intersections of affine
halfplanes and the open disk). The opposite site is then
strictly closer to t. At a vertex exit along the segment from
s to t, some incident actual side has a strictly violated
inequality; lower-dimensional contacts alone are not needed.
Consequently this graph itself navigates for all ordered sample
pairs, also in degeneracies. n≤2 is immediate.

For a rational Poincaré point p and Klein target k, comparisons
of hyperbolic cosh-distance are comparisons of the rational affine
expressions `(1+||p||²−2p·k)/(1−||p||²)`, since the factor
depending only on the target is positive and independent of p.
Thus each candidate neighbor covers a strict halfplane of targets.
Use the polynomial exact weighted planar halfplane cover oracle of
[Har-Peled–Lee, Theorem 3.1](https://jocg.org/index.php/jocg/article/download/2950/2644/7396).
For finite rational incidence, shift each boundary a little inwards
so each original zero becomes outside while all strict positives
retain their signs, then perturb to the theorem's general position
within the resulting strict margin. Rational generic coefficients
can be chosen from small finite grids avoiding finitely many
constant-degree equalities per object, preserving polynomial bit
length; this is only an incidence representation, not a perturbation
of the input navigation problem. Forcing a candidate in a minimum
local cover deletes its covered targets, plus its unit accounting
cost. This tests eligibility exactly.

## Charging common to both algorithms

Fix all M mandatory destination-nearest edges. Every vertex has
one such edge, so M≥n/2. Let r_v be the exact residual minimum
number of neighbors for v. Plain union costs at most M+sum_v r_v.
For analysis fix an optimal undirected graph with R extra edges,
let d_v* be its residual degrees, and define slack
`S=2R−sum r_v=sum(d_v*−r_v) ≥0`.
This graph is connected by strict progress. If M<n−1, at least
n−M mandatory components exist and each contains a residual-active
vertex. At most S active vertices are not tight (active tight means
d_v*=r_v>0). Thus their number T satisfies `T≥n−M−S`.
Assign each tight active vertex one fixed optimum residual neighbor;
it can use that edge in a local minimum by definition.

Assign all vertices either center or sink, enumerating the affine
pairwise-independent binary labelings of distinct bit vectors.
There are at most 4n labelings and each ordered crossing pair
has center→sink probability 1/4. Let C count assigned pairs in
that orientation and let S_C be the sum of slack at centers.
Whenever a center selects a residual edge to a sink eligible to
use it in a min cover, that sink can be claimed, awarded once.
It completes using at most r_v−1 additional edges (choose one
claiming edge and its forcing minimum), while other sinks use r_v.
For center covers A_u, the saving against plain union is at least
the number of distinct claims minus `sum(|A_u|−r_u)`.

## Weighted greedy (32/19)

Process centers in a fixed order. Give a candidate edge cost 1/2
if it can newly claim a sink, otherwise 1, and choose the exact
minimum weighted local cover. If G sinks are actually claimed,
E is total center excess, and B_u is the count of currently
unclaimed eligible sinks that u's optimal graph incident edges
could claim, the per-center cost comparison gives
`E−G/2 ≤ S_C−sum B_u/2`. The crossing assignments whose sinks
are never claimed contribute to sum B_u, hence
`sum B_u ≥ C−G` and `G−E≥C/2−S_C`.
Average over labelings: some graph costs at most
`2OPT−M−S/2−T/8 ≤ 2OPT−9n/16`.
If M≥n−1, the plain union gives the same bound for n≥3.
Take the cheaper of this graph and the ≤3n−6 Voronoi graph.
Maximizing min(3n−6,2 OPT−9n/16)/OPT in OPT gives a strict
32/19 guarantee for n≥3.

## Configuration LP and deterministic rounding

For each center use a probability distribution over its legal
local covers and a variable y_v for each sink, bounded by 1 and
the sum of claiming probabilities across centers. Put
`alpha=1−(1−1/n)^n > 1−1/e`; maximize
`alpha sum y_v − sum E(|A_u|−r_u)`.
Dual variables q_v and b_v are nonnegative, q_v+b_v≥alpha,
and z_u≥−(|A|−r_u)+sum_(v claimed by A) q_v for each center/cover.
Minimize sum z+sum b. Without loss q_v≤alpha. The center
constraints separate by the same exact weighted halfplane
oracle, with candidate weights 1−q_v for eligible sink edges,
otherwise 1. All coefficients are rational with polynomial bit
length. Standard rational separation/optimization and primal
column recovery (Grötschel–Lovász–Schrijver, *Geometric Algorithms
and Combinatorial Optimization*) return a polynomial support
optimal primal solution. Equivalently retain the violated columns
on a dual decision run at a rational threshold strictly less than
the optimal value by less than the determinant-based objective
gap; the retained-column dual proves the same optimum.

Round independently from these distributions. The probability a
sink is claimed is `1−prod(1−p_u)`, at least
`alpha min(1,sum p_u)` by AM–GM padding to n probabilities and
concavity in their sum. The expected realized saving is at least
the LP objective. Exact conditional expectations derandomize:
target distinct claims use products of remaining marginal no-claim
probabilities; center excess uses its finite-support expectation.
Optimum graph incident covers give one feasible integral comparator,
with value at least `alpha C−S_C`. Averaging the labelings yields
at most `2OPT−M−S/2−alpha T/4 ≤ 2OPT−n(1/2+alpha/8)`.
If M≥n−1 the plain union also meets the bound. Combining with
the Voronoi cap as above gives the stated strict ratio.
There is no restriction on exact optimum ties.

The exact eight-point control computes every small local weighted
choice with fractions. The previous mutual-r=1 compatibility
graph is empty; one rewarded center serves both sinks, and the
winning graph matches the independently checked edge optimum.
This is not a lower bound for any algorithm using different
unweighted tie-breaks.
