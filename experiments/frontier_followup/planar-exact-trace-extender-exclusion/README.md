# The planar four-site core has no complete extender

For four sites \(B\) in the plane, there is no distinct fifth site \(x\) such that every triple consisting of \(x\) and any pair of \(B\) is an exact bounded open-ball trace. This fills the planar exception in the [even-dimensional result](../even-dimensional-exact-trace-extenders/README.md): the maximum is zero in dimension two, and one in each even dimension at least four.

## A sign-pencil obstruction

As usual, shrink the six witness balls slightly to clear excluded ties and perturb to general position while preserving all six traces. In particular no three core sites are collinear and no four core sites are cocircular. If the core is convex, its crossing diagonal pairs cannot both be exact traces on the core (subtract their two ball scores to obtain a strict affine separator). Every required triple would realize its pair upon restriction to the core. So the core must consist of an outer triangle and one interior point.

Write a ball score as \(f(p)=b+a\cdot p-d\|p\|^2\), with \(d>0\). Because the four lifted core rows \((b_i,\|b_i\|^2,1)\) are independent, the four values of \(f\) on \(B\) are unrestricted as \(a,b,d\) vary without the sign constraint on \(d\). Denote the column vector of those values by \(F\). Let \(u\cdot F=f(x)\) and \(v\cdot F=d\), where \(u,v\in\mathbb R^4\) are the unique coefficient vectors.

* The vector \(u\) is the barycentric list of the lift \((x,\|x\|^2,1)\) in those four rows. It sums to 1 and has at least two strictly positive entries. In fact, if \(u_i\) were the only positive entry, the distinct lifted core point \(i\) would be a convex combination of the lifted \(x\) and the other core points of negative coefficient, by moving all negative terms to the opposite side and dividing by \(u_i\). The coefficient of \(x\) is \(1/u_i>0\). Strict convexity of the squared norm forbids this.
* The vector \(v\) has one positive and three negative entries. In fact the unique planar affine relation expresses the interior point as a strictly positive convex combination of the three outer ones. Subtract the outer weighted scores from the interior score: the affine part cancels and the coefficient of \(d\) is the strictly positive squared-norm defect.

A required triple gives a vector \(F\) strictly positive on its chosen core pair, strictly negative on the complementary core pair, and with \(u\cdot F>0,\ v\cdot F>0\). Therefore for every \(t\ge0\), \((u+t v)\cdot F>0\). If \(u+t v\) has at most two strictly positive and at most two strictly negative entries, choose the required pair among its nonpositive positions and put the other two in its nonnegative positions, assigning zero positions as needed. Then the dot product is nonpositive, a contradiction.

Such a \(t\) always exists. If \(u\) has exactly two positive entries take \(t=0\). Otherwise the positive count starts at three or four and ends at one as \(t\to\infty\). At the first downward crossing to two or fewer positives, at least the lost positives are zero; the count of strictly negative entries there is at most two. This also works for simultaneous crossings. The contradiction proves the theorem.

This is a geometric statement for exact bounded open-ball traces; it does not assume that every trace is a cell of the first-order Delaunay subdivision.
