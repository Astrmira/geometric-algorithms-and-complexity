# C5: fifteen sites on four coaxial circles force five safe omissions

Scope: this is a local exclusion for the unrestricted 16-site threshold-three problem, not a global solution. The geometry is ordinary Euclidean ball traces.

**Theorem.** Any fifteen sites distributed among at most four circles sharing a common axis admit five safe omissions. Consequently a sixteen-site witness requiring twelve hits cannot contain such a fifteen-site subset. For arbitrary noncoaxial circles, any sixteen sites distributed among at most three circles also admit five safe omissions.

The coaxial circles have positive but otherwise arbitrary radii, planes perpendicular to a shared line, and centers on that line. They may have different heights or lie in the same plane. Assign each site to one circle if it lies on multiple circles. Distinct assigned sites on each circle have distinct cyclic angles. Rotate and translate so the common axis is the z-axis.

## Single-circle and two-circle facts

A Euclidean ball intersects a circle in a cyclic interval, possibly empty or full. Indeed its distances squared from points of the circle depend on the horizontal center direction by a common constant minus a positive multiple of cosine of the angular difference, except when the center lies on the circle axis, in which case all are tied. Choose \(\lceil n/3\rceil\) hits cyclically to leave no gap with three omitted consecutive sites. This gives \(n-\lceil n/3\rceil\) safe omissions from an \(n\)-site circle. For a set of \(n\) cyclic labels, a subset of \(\lfloor n/2\rfloor\) with no two cyclically adjacent always exists. A ball avoiding the other sites of that circle intersects such an omitted subset in at most one site. Thus taking the sum of these independent omission sizes in two arbitrary circles guarantees that many omissions safe at threshold three.

These facts establish the noncoaxial claim: the two largest counts \(a,b\) in any distribution of sixteen sites among at most three circles have \(a+b\ge11\), so \(\lfloor a/2\rfloor+\lfloor b/2\rfloor\ge5\). Extra sites outside a safe subset do not create missed heavy traces.

## Third-circle supplementation (coaxial)

Suppose three assigned circles contain \(a,b,c\) sites, with \(a,b,c\ge2\). Put \(k_a=\lfloor a/2\rfloor\), \(k_b=\lfloor b/2\rfloor\), and suppose
\[
\left(1+\left\lfloor\frac{a+b}{c}\right\rfloor\right)k_a k_b<ab. \tag{1}
\]
Then \(k_a+k_b+1\) safe omissions exist on the union.

For any ball center off the common axis, only its common horizontal azimuth determines the nearest angular sites of all circles; their radial and height constants do not affect this order. The nearest-site regions of the \(a\)-site circle partition the azimuth circle into \(a\) open Voronoi arcs (and \(a\) boundary angles), and similarly for the other two. Their nearest-site ties are just between adjacent cyclic labels. This is the ordinary circular-distance Voronoi partition: the midpoint of each gap separates its adjacent sites. Count the \(a+b\) boundary occurrences of the first two partitions, including multiplicities when they coincide. Some open Voronoi cell \(I\) of the third partition contains at most \(\lfloor(a+b)/c\rfloor\) such occurrences in its interior, by averaging. This cell has at most \(1+\lfloor(a+b)/c\rfloor\) open subarcs on which the nearest labels \(i,j\) in the first two circles are constant.

Fix one cyclic independent set of size \(k_a\) in circle one, and one of size \(k_b\) in circle two. Shift their cyclic label indices uniformly and independently. For each particular label, membership probability is respectively \(k_a/a,k_b/b\). For any one of the preceding nearest-label pairs, the probability that both labels are selected for omission is \(k_a k_b/(ab)\). By the strict union bound (1), there exist shifts avoiding simultaneous omission of both nearest labels on every open subarc of \(I\). Omit the shifted independent sets in the first two circles and the unique label of the third circle whose nearest cell is \(I\); hit every other site.

If a missed ball contained three omitted sites, it would need one from each of the three circles, since the independent sets on circles one and two permit at most one missed site each. A missed site on the third circle forces the center azimuth inside \(I\) (no tie with any other site of that circle). Each missed site on either of the first two circles likewise must be the unique nearest site: if another site were closer it would also be included; and nearest ties would include an adjacent, nonomitted site. Consequently this missed ball's azimuth must lie in an open subarc on which both selected labels are nearest, contradicting the choice of shifts. The common-axis center case cannot include any omitted site without including the whole corresponding circle, which includes a hit. This proves (1)'s conclusion without requiring generic angular directions or distinct Voronoi boundaries.

## Counts

One-circle rule applies if \(a-\lceil a/3\rceil\ge5\), where \(a\) is the largest count. Two-circle rule applies if \(k_a+k_b\ge5\). Otherwise use (1) with the largest three counts and \(k_a+k_b\ge4\). The exact integer partition replay (parts positive, nonincreasing, at most four) gives:
- 15 sites: 54 partitions; 31 one-circle, 15 two-circle, 8 third-supplementation, no failures.
- 16 sites: 64 partitions; 41 one-circle, 17 two-circle, 6 third-supplementation, no failures.
- 14 sites: 47 partitions; this sufficient method leaves exactly one unresolved profile, namely (5,3,3,3). No claim is made that profile actually fails the five-omission conclusion.

The rule for 15 implies the rule for any larger coaxial array with at most four circles by choosing fifteen assigned sites, obtaining a safe five within that subsample, and retaining it upon insertion of the remaining sites.

## Scope and limitation

The union bound in (1) is not asserted to characterize the exact safe set; it is only a sufficient condition. Circular nearest-site restrictions alone cannot guarantee five if there are eight circles of two sites: with nonadjacent omissions at most one per circle, and each nearest-site Voronoi cell a semicircle, five selected cells have combined length \(5\pi\), which exceeds the \(4\pi\) possible with azimuthal depth at most two. This is an obstruction to the chosen sufficient method, not a ball-trace witness or an impossibility of different safe sets in that stock. The six-/seven-point and global H(16,3) bounds in the main branch are untouched.

`node replay.js` independently enumerates the exact integer partitions, checks inequality (1) with integer arithmetic, and produces every exceptional profile and its numerator/denominator. No floating-point sphere tests or angular sampling are needed for the theorem.
