# C6: exact bound for a reducible projective-center conic

This sharpens the reducible case of the [rich Veronese projection
obstruction](../c6-projective-conic-facet-obstruction/). Keep its
definitions: each retained line has at least k≥5 labels and remains
supported by a hyperplane under the single projection. Count only
these retained line sets. **If the projection-center conic has a
real linear factor, the exact maximum of T/n is**

    k / (k²−k+1).

In dimension four the case k=5 is 5/21, attained by actual
nonsimplicial facets. This is a bound on those facets alone, not
on all facets of the constructed example.

## 1. The one labeled base point case

A reducible conic restricts the projected lines to at most two
pencils. If no pencil base is labeled, the shared-label graph is
bipartite and T≤n/k, as in the preceding packet. If both distinct
bases are labeled, T≤2. If T=2 there are at least two lines, whose
label sets have union size at least 2k−1; hence T/n≤2/(2k−1).
If there is only one pencil, using its base when labeled, or its
pairwise disjoint sets otherwise, gives at most 1/k.

Now suppose exactly one base A is labeled and we have two distinct
pencils. Call first lines those through A; assign the possible
line through both bases to the first family. The m remaining
second lines are pairwise disjoint on labels and none contains A.
So n≥km+1 and T≤m+1. If m≥k−1 this already proves the bound:
(m+1)/(km+1) decreases with m. If m=0, take only A.

It remains to consider 1≤m≤k−2. If T=m then T/n≤1/k.
If T=m+1, the incidence graph between first and second lines
cannot have a matching covering all first lines: with such a
matching, choose their shared label at each matched second line
and one arbitrary label on each remaining second line. Conversely
any cover by m labels uses exactly one per second line and cannot
use A, so it supplies such a matching. Use Hall's theorem to
choose u first lines whose union of neighbors among second lines
has size w<u. Each of these u first lines contains ≥k−1 labels
other than A. At most w of its labels are on second lines, since
each pair of distinct lines intersects in at most one point.
After removing A the first lines have disjoint labels. Thus

    n ≥ km+1 + u(k−1−w)
      ≥ km+1 + (w+1)(k−1−w)
      ≥ km+k.

The last inequality uses 0≤w≤m≤k−2 and follows from
(w+1)(k−1−w)−(k−1) = w(k−2−w)≥0. Now T/n≤1/k again.
For k≥5 both 1/k and 2/(2k−1) are below k/(k²−k+1).

## 2. Equality in a full-dimensional four-polytope

Take the planar base A=(1,0), the k lines y=a(x−1) for
a=1,...,k and the k−1 horizontal lines y=b for b=1,...,k−1.
Include every first/second intersection and A, giving
n=k(k−1)+1. All designated lines have exactly k labels.
A cover containing A needs one more label for each horizontal,
and a cover omitting A needs one per first line. Either way
T≥k, and A with one per horizontal shows T=k.

Put u=1/(100 k²), Y=y+u sqrt(x), take the Veronese lift
(x,x²,Y,xY,Y²) and project to

    (x²−2x, Y, xY, Y²−u² x).

The chosen line parameters (a,b) obey a(a+b)=0, precisely the
condition that f_(a,b) vanishes on the projection kernel. The
projected affine supporting functional has value

    (Y²−u²x) − 2a(xY) + a²(x²−2x) − 2bY + b².

Its value at a label is r²+2ur sqrt(x) for r=y−ax−b: zero on the
chosen line, strictly positive elsewhere because r≠0 has
|r|≥1/k and 2u sqrt(x)<1/k. As in the preceding packet the five
or more line points have affine rank five including the constant
coordinate, so the projected face spans affine dimension three.
An outside label gives full dimension four. Each grid label is
the unique intersection of two designated faces, and A is the
unique intersection of any two different first faces. Therefore
all specified labels are distinct extreme points, and the rich
faces are actual facets. This does not require a claim about the
other facets.

The accompanying `check.py` verifies the Hall inequality on
finite ranges and all exact projected supporting signs in the
equality examples for k=5,...,15, using rational residuals and
a squared rational bound. Run `python3 -B check.py | diff -u CHECK.txt -`
and `sha256sum -c SHA256SUMS`.
