# C4: interior common-neighbor bound and exclusion of the generic 3+1+1+1+1+1 collision

## Uncrossed-edge lemma
For any finite planar point stock in ordinary general position (no three collinear), an interior site p is incident with at most three complete-graph chords that are not properly crossed by any other chord. Proof: triangulate the stock with p removed, using every remaining site as a vertex. Since p is an interior site of the original stock, it lies strictly inside the convex hull of the remaining sites, and no three collinear means it lies in the interior of one triangulation triangle abc. This triangle contains no other master sites. For every remaining site q outside its three vertices, the segment pq leaves the open triangle across one boundary edge in its relative interior (it cannot hit a triangle vertex because that would make three sites collinear). That edge is another complete-graph chord crossing pq properly. Thus only pa,pb,pc can be uncrossed. The argument needs no metric.

If two planar straight-line pair families together cover the whole complete graph, a common edge cannot cross any complete-graph chord: the crossing chord belongs to at least one of the same layers, contradicting planarity. Therefore in such a complete two-metric master graph, any interior master has common-edge degree at most three. This is an actual geometric statement and does not depend on angle relaxations.

## Triple cluster plus five singletons
Under the generic fixed-linear collision-envelope equality and the previously proved normal-fan charge, suppose a complete eight-site collision family has one three-copy cluster at p and five singleton masters. The triple cluster must produce fifteen intercluster pairs with those five other masters. Its offset transition budget across two metrics is at most six (all three offsets are extreme, if complete coverage is possible).

If p is an interior master, at most three of its five old neighbor edges are common by the lemma. Thus the total old facet incidences available for p are at most \(5+3=8\). Even if there are no pair duplicates, at least \(15-8=7\) extra transitions at p are required; the singleton clusters have no transitions and cannot supply any. This contradicts budget six.

If p is on the master hull, each of its two neighboring hull-master edges has the same mandatory far winner pair in the two metrics. There are at most ten old facet incidences and at least two duplicates. Hence at least \(15-10+2=7\) transitions are required, again impossible.

This excludes the actual generic fixed-linear multiplicity \(3+1+1+1+1+1\) outright. The four remaining proper collision multiplicities not yet excluded by the accumulated results are \(3+2+1+1+1\), \(2+2+2+1+1\), \(2+2+1+1+1+1\), and \(2+1+1+1+1+1+1\). No assertion is made about higher-order/nongeneric collision patterns or the unrestricted global contrast threshold.

## Exact control
The standalone replay enumerates all proper segment crossings in 900 general-position integer banks with 4 through 12 sites. It identifies 2,447 interior masters, totals 2,797 incident uncrossed edges, and observes maximum incident uncrossed degree exactly three. This finite control is independent of the elementary triangulation proof and is not used to replace it.
