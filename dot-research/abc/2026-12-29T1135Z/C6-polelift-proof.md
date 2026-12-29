# A direct four-dimensional pole lift that realizes rich facets, but not large transversal ratio

This is a method-specific obstruction for C6's global four-dimensional non-simplex facet question. Unlike the earlier projection obstruction, the lift is constructed directly in four coordinates and has enough affine rank on every rich line. It is not an obstruction for arbitrary four-dimensional polytopes.

## 1. Rich lines give actual nonsimplicial facets

Take any finite planar labels with distinct x-coordinates, none equal to a fixed c, and a nonzero rational or real parameter t. Put
\[
                  Y=y+\frac{t}{x-c},\qquad
                  L(x,y)=(x,x^2,Y,xY)\in\mathbb R^4.
\]
For a nonvertical original line \(\ell:y=ax+b\) the affine functional
\[
 H_\ell=(x-c)(Y-ax-b)-t=xY-cY-a x^2+(ac-b)x+bc-t
\]
has value exactly \((x-c)(y-ax-b)\) at every lifted label. Hence if its off-line values all have the same strict sign, the line labels are exactly a supporting face of the lifted hull (reverse the functional if needed).

On the original line, the homogeneous lifted coordinates span the four functions \(1,x,x^2,1/(x-c)\). Their restrictions to any four distinct abscissas not equal to c are linearly independent: any linear relation, after multiplying by x-c, is a polynomial of degree at most three with four distinct roots, thus zero, forcing all four coefficients zero. Here t≠0 is needed for the reciprocal function to appear. Thus four distinct contacts already span a three-dimensional face. With any off-line label, the lifted hull is full four-dimensional. Every label is an extreme point: the affine-in-lift functional \((x-x_i)^2\) vanishes only at that label because all abscissas are distinct. Consequently a supported line containing at least five labels gives a genuine nonsimplicial three-dimensional facet of a four-polytope. Rational inputs give rational polytopes. This is a direct rank-four analogue of the higher-dimensional square-root lift.

## 2. A support obstruction for this rational-pole mechanism

Select any supported lines each containing at least k≥5 original labels, with both signs of H allowed. Let A be the labels with x<c and B those with x>c. The supporting sign says that the line supports the left and right convex hulls on **opposite** sides: e.g. all A lie below or on the line and all B lie above or on it, or the reverse.

**At most two selected lines can contain a label of each side.** If both A and B are nonempty, for the first orientation define
\[
 f(a)=\min_{p\in B}(y_p-a x_p)-\max_{p\in A}(y_p-a x_p).
\]
A line of slope a touching both sides with A below and B above requires f(a)=0 and its intercept is then uniquely determined. Since all x_B exceed all x_A, f is strictly decreasing: for a_2>a_1 the change in the first term is at most \(-(a_2-a_1)\min_Bx\), and the change in the second is at least \(-(a_2-a_1)\max_Ax\); their difference is strictly negative. Thus there is at most one such line in this orientation. For the reverse orientation use \(\min_A(y-ax)-\max_B(y-ax)\), which similarly is strictly increasing. It gives at most one more. If one side is empty no mixed lines exist.

Every unmixed selected line has all of its at least k contact labels in just one side. It is a supporting line of that side's planar convex hull. If that hull is two-dimensional, the line containing multiple distinct labels is the line of one of its polygon edges; distinct selected lines are distinct polygon edges. Each carries at least k labels, including original extreme vertices at the two endpoints and possibly collinear boundary labels between.

Consider any connected component of these selected edges along a polygon boundary cycle. For a path of s edges there are at least \(s(k-1)+1\) distinct incident labels, and all s edges can be hit by \(\lceil s/2\rceil\) labels: pair adjacent edges and choose their shared corner; choose any contact on an unpaired last edge. Since \(k\lceil s/2\rceil\le s(k-1)+1\), this costs at most the incident label count divided by k. For a complete cycle of s≥3 edges there are at least s(k−1) distinct incident labels, and the same alternating corner choice with \(\lceil s/2\rceil\) labels works, with \(k\lceil s/2\rceil\le s(k-1)\) for k≥3. Distinct path components share no incident labels, since otherwise their boundary edges would be consecutive and connected. If the side hull is collinear, at most one line there can contain k≥2 distinct labels; choose one of its at least k contacts. Smaller sides contribute none.

Thus all unmixed selected supporting lines can be hit with at most \((|A|+|B|)/k=n/k\) labels. Add at most one label on each of the at most two mixed lines. We conclude
\[
                  \boxed{|T|\le n/k+2.}
\]
Equivalently the designated rich facet family has independence fraction at least \(1-1/k-2/n\). This bound concerns those facets only; the lifted hull can have other undesignated facets, and the existence of a small transversal of the designated ones is not a claim about the full hull. In particular this simple direct four-dimensional pole perturbation cannot by itself carry a high-transversal hypergraph of rich original lines. A genuinely different support mechanism is needed rather than merely replacing the square-root perturbation with a rational pole.

## 3. Exact control

The independent replay enumerates every line through integer/rationally scaled planar instances, retains only those with at least five contacts and strict off-line support of the displayed sign, checks the rank of their lifted homogeneous coordinates and the full-dimensional hull where applicable, and computes exact minimum transversals of the small designated line families. Both orientations of mixed supports are included, along with collinear sides and convex polygons containing many collinear side labels. These finite tests check the new lift formula and the support-counting argument, not a general classification of four-polytopes.
The run verified eleven configurations, 9,286 candidate lines, 75,934 sign comparisons, 49 rich-facet rank checks, 7,930 exact cover states, and an example with both mixed tangents attained. No failures occurred.
