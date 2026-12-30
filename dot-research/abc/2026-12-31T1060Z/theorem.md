# C4: saturated normal-fan transition strata 3+2+2+1 and 4+2+1+1 are impossible

These are two further **generic fixed-linear actual collision** exclusions at eight points, using the earlier envelope equality, common transverse chains and unavoidable far-end duplicate charge. They are not general lower bounds for finite distinct arbitrary configurations.

## Exact saturation
For sizes \((3,2,2,1)\), the 23 intercluster pairs, at most 12 old pair incidences across two planar layers on four masters, and at least three master hull edges give required transition charge at least \(23-12+3=14\). The offset hull transition budget across both metrics is at most \(2(3+2+2)=14\). For \((4,2,1,1)\), the same calculation gives \(21-12+3=12=2(4+2)\). Equality is necessary in *every* inequality. In both cases:
- the four masters have triangular hull and a strictly interior fourth vertex; both old layers have K4;
- all offsets of each non-singleton cluster are convex-hull vertices;
- every offset normal-fan transition ray must be used in the relative interior of an old facet in **each** metric; none is lost at a facet endpoint or recession gap;
- each layer's old facet overlay creates exactly one baseline pair plus its transitions (generic switch parameters are disjoint), and the only duplicates across the two metrics are exactly the mandated one common far pair on each hull edge. No interior edge can have any duplicate.

These conclusions use the exact first-order versus actual set equality hypotheses. They would not be justified for arbitrary singular collision limits.

## Finite saturated vertex states
Use a representative triangular hull with an interior point as in the preceding four-double theorem. The three old facets at each vertex have cyclic order determined by the orientation type, independent of SPD metric. For a cluster of k extreme offsets, label them in convex-hull CCW order \(0,\ldots,k-1\); if k=2 there are the usual two opposing normal-fan transition rays.

Along an old facet in CCW cell-boundary direction, the support direction \(Q(c-p)\) rotates CCW. Indeed \(c(t)=mid+tJQd\); the determinant between its support direction and derivative has sign of \((c-p)^TQd=d^TQd/2>0\). Consequently the unique offset-winner list of that facet is a consecutive cyclic list of hull labels. It cannot repeat a label, since the maximizing set of each affine line is an interval along that facet. At a finite shared old Voronoi vertex, the winner is unique by the generic endpoint assumption, so consecutive facet lists share their end/start label. At a gap at infinity of an unbounded cell, saturation implies no offset normal-fan transition ray escapes through the missing arc; the limiting winner is therefore constant through that omitted arc. Hence the lists concatenate cyclically there as well.

For a non-singleton cluster, the three facet transition counts \(t_1,t_2,t_3\) in each metric satisfy \(0\le t_j\le k-1\) and \(t_1+t_2+t_3=k\). Starting from one label, each facet list consists of the next \(t_j+1\) labels modulo k, with the next facet starting at the preceding endpoint. The generic full transition usage is precisely this finite state representation. Rotate offset labels once so the first list of the first metric starts at 0; the second metric can start at any label. This normalization is permissible because physical coverage is unchanged under a common cyclic relabel. A singleton has the sole constant state. For any hull facet, enforce that the two layer lists share the actual far-end winner, determined by the orientation of that master edge.

## Pair compatibility and complete enumeration
For each pair of masters, use the local facet lists of i in its CCW parameter and reverse the corresponding lists of j to place both on the same bisector parameter. The earlier common transverse projection theorem makes each list nondecreasing in one total projection order, shared across the two metrics. In the generic distinct-projection regime it is therefore necessary that the two lists for each cluster impose no order cycle. The checker simply tests acyclicity of their consecutive-label digraph, a safe over-relaxation of the actual projection constraints.

Given two ordered winner lists in one metric, enumerate every interleaving of their transitions; each step changes exactly one label and creates the corresponding pair. This contains all possible generic distinct switch times, with no numerical assumption on them. For the two metrics, require the union of their candidate path pair sets to be the full \(k_i k_j\) product, and their intersection to have size one on a hull master edge and zero on an interior master edge, as forced by saturation. A pair of vertex states is compatible if there exist interleavings in both metrics satisfying these tests. Test all six master-pair compatibility relations simultaneously by a finite four-state join.

The three hull labels may be permuted by rotation/reflection and relabeling; hence for each multiplicity pattern it suffices to distinguish which size is at the interior master. The exact replay gives:

| ordered sizes, last = interior | vertex state counts | compatible four-state assignments |
|---|---|---:|
|2,2,1,3|9,9,1,147|0|
|3,2,1,2|49,9,1,18|0|
|3,2,2,1|49,9,9,1|0|
|2,1,1,4|9,1,1,576|0|
|4,1,1,2|144,1,1,18|0|
|4,2,1,1|144,9,1,1|0|

Every allowed list/interleaving/order condition is an exact combinatorial over-relaxation of the physical geometry, and the enumeration is exhaustive in the six necessary saturated cases. Thus neither 3+2+2+1 nor 4+2+1+1 can give a strict K8 union in a generic fixed-linear collision family for sufficiently small separation.

## Independent local physical encoding control
For the representative actual four-master cell geometry and two rational diagonal metrics, random 2-,3-,4-site integer offset banks were screened for all extreme vertices, unique facet endpoints/far ends, and maximal transition usage in both metrics. 1,960 actual saturated local vertex/offset banks across all four masters and three bank sizes were found. Their literal rational facet-envelope winner lists, normalized by a cyclic label shift, **all belonged to the enumerated local states**. This is an independent check that the state encoding does not inadvertently omit physically realized local saturated lists. The impossibility theorem itself follows from the analytic saturation and complete combinatorial join, not the finite physical sample.
