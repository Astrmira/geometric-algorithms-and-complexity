# Two completions force all four triples; saturated pairs fix the full cells

Let G be the exact bounded open-ball pair graph of a finite set of
distinct sites in three dimensions and H its complement. No genericity
or net-size assumption is used in these local conclusions.

## Filling the other two triangles

If ab is in H and x,y are distinct completions (abx and aby exact),
**all four triples of abxy are exact**, and so is abxy itself.
The [reciprocal diagonal result](../c5-reciprocal-diagonal-completions/README.md)
handled the case xy in H. The missing case xy in G is particularly
useful: then axy and bxy are triangular faces of the unsplit Delaunay
subdivision.

Indeed, an exact pair admits a sphere through both members with every
other site strictly outside. Shrink to the farther site, then move the
center toward that site with internally tangent shrinking until the
other member first reaches the boundary; all outsiders stay strictly
outside. Apply this to ab with x deleted, then y deleted. On the
perpendicular bisector of ab define g_w as the squared distance to w
minus that to a. At the first center g_x ≤ 0 (ab is missing), g_y > 0;
the second center has the opposite inequalities. Other outsiders have
positive gaps at both centers. All gaps are affine. Hence the segment
has a point with g_x=g_y ≤ 0, all other outsider gaps strictly positive;
a positive common gap would expose ab. Increasing the tied ab radius
slightly gives the exact four-set. If the common gap is negative,
shifting the center a sufficiently small positive distance toward a
(resp. b) makes that member strictly closer than the other, keeping
x,y strictly closer still, and preserving all other outsider gaps
relative to both endpoints. Cut between the endpoint distances.
If the common gap is zero, all four sites lie on a common sphere with
strict outsiders. Shift the center a small distance directly away from
any one of the four; that site becomes uniquely farthest among the
four while all other sites stay farther, exposing the other three.

Here is the face argument without a general-position hypothesis.
A completion x has ax,bx in G: in the above deletion construction,
at g_x < 0 separate a from b by an arbitrarily small center shift,
keeping x closer; at equality use the three-site sphere and shift
away from the omitted endpoint. The same holds for y. More generally,
let U be an exact triple whose three pairs are exact. Take a strict
score s(p)=R²−||p−c||² positive on U and negative outside, shrinking
the witness a little to clear ties. For each i in U let h_i be a
sphere score vanishing precisely on U minus i and negative elsewhere,
as just proved for pairs. Then

    s + sum_{i in U} (s(i)/(-h_i(i))) h_i

vanishes on U and is strictly negative outside. Divide by one plus
the sum of the positive coefficients to restore coefficient −1 on
||p||². This is an ordinary sphere score, with positive squared
radius since it vanishes on distinct sites. The three sites on its
sphere are not collinear. They thus form an exposed lower triangle,
not merely three vertices in some possibly nonsimplicial cell.

## Exact local gluing at three completions

Suppose ab has three completions W. By the
[bisector saturation lemma](../c5-completion-flips/README.md),
the segment ab pierces the interior of W, the induced graph is K5
minus ab, and there are two cases. In the strict case W itself is
an exposed triangular face. By the result above each endpoint with
each pair in W is also an exposed triangle. By the
[endpoint-star lemma](../c5-h56-four-packing-star/README.md), a full
cell contains a and all of W. It has all four triangular facets of
the tetrahedron aW since the subdivision meets face to face. Its
four closed supporting halfspaces already cut out exactly aW, so it
equals that tetrahedron. Likewise bW is a full tetrahedron. These
are precisely the two cells along W. In the equality case the unsplit
cell is the entire bipyramid abW, with strict outsiders. W then cannot
be an exact triple: on the common sphere this would separate W from
ab by an affine cut, contradicting piercing. Thus knowledge that W
is exact forces the tetrahedral case, not just the existence of two
cells containing the respective endpoint stars.

## Finite separation from basic closure plus linking

Run sh replay.sh with sibling folders, GNU C++17 and Python 3.10+.
INPUT.txt is a fixed set of four 16-site, H52 controls from the Q36
E31 search, not a census. Append the ten and twenty original survivors
from [Q37 max43](../c5-h52-q37-max43/README.md) and
[Q37 E34](../c5-h52-q37-e34/README.md). Apply only mandatory closure
and baseline linking as in the first of those two packets; verify
all pass, then add both endpoint triangles from every pair of known
completions and rerun the simultaneous linking system.

COUNTS columns: zero-based index, original triple count, added triples,
saturated pairs, unsupported mandatory G triangles, unsupported
saturations, new GF(2) rejection. The two support checks require some
eligible cell containing each face and both prescribed tetrahedral
masks or an eligible bipyramid with nonmandatory W. They do not test
joint compatibility and by themselves reject none of these controls.
Rows **0 and 13** fail the enhanced GF(2) check after adding two and
eight triples. This is a strict strengthening over basic closure plus
linking; it is not a comparison with more expensive trial propagation
and not an exclusion of a new entire H52 stratum.
