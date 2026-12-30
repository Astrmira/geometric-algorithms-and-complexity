# C4: only five remaining generic proper eight-point linear collision multiplicities

The preceding generic fixed-linear collision-envelope equality applies when masters are noncollinear/noncocircular as required in both SPD metrics, offset hull edges have no extra collinear labels, endpoints and far directions have unique support winners, no simultaneous envelope switches, and all transverse offset projections for each master pair are distinct. This note consolidates structural exclusions and shows that only five multiplicity profiles remain possible for a complete actual K8 pair union at sufficiently small generic linear cluster scale. It does **not** claim that any remaining profile is realizable, or exclude nongeneric arbitrary collision limits.

## Every offset must be extreme, and no cluster of size at least five
In a proper collision there is another master. Every offset copy must pair with every copy of that other master. By generic actual envelope equality, such a pair must occur as a strict first-order facet winner. An interior or edge-interior offset cannot ever uniquely maximize a nonzero linear functional. Hence every offset label is an extreme vertex of its offset convex hull.

Moreover any actual strict ellipse pair between two copies in the same cluster, after translating its master and scaling lengths by \(1/\varepsilon\), is a strict ellipse pair of that two-dimensional offset stock in the same metric. This necessity does not require a first-order approximation of the center; it follows from literal affine scaling and the fact that a strict witness excludes all other copies of that cluster. On a convex \(k\)-site stock each strict quadratic pair graph is outerplanar in the common circular hull order, with at most \(2k-3\) edges for \(k\ge3\), and contains all k hull edges. Their two-metric union has at most \(2(2k-3)-k=3k-6\) edges. For \(k\ge5\), this is strictly less than \(k(k-1)/2\). Thus no generic proper complete K8 collision can contain a cluster of size at least five. This is stronger than the earlier separate five-two-one saturation exclusion.

## Common halfplane support, and interior masters cannot have four or more offsets
Fix a master p and another master q, \(d=q-p\). Every old-facet support direction \(w=Q(c-p)\) satisfies
\[
w\cdot d=d^TQd/2>0.
\]
The halfplane of possible directions is the same for all metrics. For a convex k-offset polygon, a support-direction semicircle \(w\cdot d>0\) can include at most one new unique exposed vertex per outward normal-fan ray it crosses, in addition to its initial vertex. There are no fan rays on the semicircle boundary, since generic distinct transverse projections exclude an offset edge parallel to d.

For all k labels of the p-cluster to pair to a copy at q, every offset must be exposed by some support direction in this common semicircle. Therefore it contains at least \(k-1\) of the k normal rays. It cannot contain all k, because outward edge normals positively span the plane (the unnormalized outward normals sum to zero). Hence **exactly one** outward normal has negative dot product with d, for every other master q.

If p is an interior master and k≥4, choose at most three of its offset polygon's outward normal vectors whose convex hull contains zero, by Carathéodory in the plane. There is some other normal n. Since the master neighbor directions \(d_j=q_j-p\) positively span the plane, there exists \(d_j\) with \(n\cdot d_j<0\). For this same d_j at least one of the chosen three normals has negative dot product: their convex combination is zero, and no dot product vanishes by the generic transverse condition. This gives two negative normals, contradiction. Thus an interior master cannot have four or more offsets in a complete generic linear collision family.

For k=4 in an eight-site collision, all other clusters must be singleton: other size≥3 is excluded by the two-chain width obstruction, 4+2+2 is excluded by the hull duplicate charge, and 4+2+1+1 by the saturated-list obstruction. This leaves only 4+1+1+1+1. Its four-copy master p cannot be interior by the preceding normal-fan argument. If p is on the master hull, it has two adjacent singleton hull neighbors. Covering all sixteen p-copy/singleton pairs across at most eight old facet incidences needs at least eight transitions, plus at least two mandatory far-pair duplicates on the two hull incidences. The local normal-fan budget across both metrics is at most eight, contradiction. Thus all size-four clusters are excluded as well.

## Remaining proper multiplicities
There are now only five generic fixed-linear proper cluster multiplicity profiles not eliminated by the collected arguments:
\[
3+2+1+1+1,\quad 3+1+1+1+1+1,\quad
2+2+2+1+1,\quad 2+2+1+1+1+1,\quad
2+1+1+1+1+1+1.
\]
Indeed any cluster size≥4 is excluded above; two size-three clusters violate the common transverse chain width; 3+2+2+1 violates saturated-list compatibility; and 2+2+2+2 violates the exact hull far-winner CSP. All other proper partitions of eight reduce to the five displayed. The all-singleton situation is the ordinary finite K8 threshold problem, not a collision. A single all-eight cluster is a global scaling rather than a proper master collision.

Using the sharper straight-line triangulation bound \(3m-3-h\) on m nondegenerate master sites of hull size h, the global transition charge gives the following additional necessary master-hull restrictions:
- 3+2+1+1+1, 3+1+1+1+1+1, and 2+2+2+1+1 require triangular master hull;
- 2+2+1+1+1+1 and 2+1+1+1+1+1+1 require master hull size at most four.
These follow directly from \(\sum k_i k_j-\sum m_{ij}+h\le2\sum_{k_i\ge2}k_i\), \(\sum m_{ij}\le2(3m-3-h)\).

## Exact controls
The independent integer/rational replay tests 1,334 interior-master/convex-offset normal-fan banks containing 27,837 dot-product signs, always finding a neighbor direction with at least two negative offset normals for k≥4. It also checks 720 actual two-metric convex offset stocks of sizes 5--10 against the \(3k-6\) union bound. Finally it enumerates all integer partitions of eight and verifies precisely the displayed five remaining cases after the proved exclusions. No finite control is used in place of Carathéodory, the outerplanar edge count, or the transition budget argument.
