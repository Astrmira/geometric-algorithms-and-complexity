# C6: a sharp obstruction to projecting rich Veronese facets to dimension four

This concerns a specific dimension-reduction architecture, not general
four-dimensional polytopes. The repository already has [four-dimensional
inscribed examples with transversal ratios tending to one](../../../notes/104_pair_branch_tetrahedra.md).
The question here is whether the rich line facets of the
[Dobbins–Lee five-dimensional scaffold](https://arxiv.org/html/2603.16298v1#S2.SS2)
can retain high transversal ratio when carried to dimension four by **one
projective projection**, in particular towards its [Question 1.6](https://arxiv.org/html/2603.16298v1#S1.SS4)
without simplex facets. We rule out this mechanism even if the projection
center and all planar labels are freely chosen.

**Theorem.** Let P be n distinct planar labels with positive first
coordinate, and perform the square-root perturbation and Veronese lift
in §1 below. Consider any rank-five homogeneous linear projection
from projective five-space to projective four-space; an ordinary affine
projection R⁵→R⁴ is a special case. Assume the label images under
consideration are defined and distinct in an affine chart. Among
nonvertical planar lines, select any family each with at least k≥5
labels and whose image labels lie on an affine hyperplane. In particular
one may retain just those giving actual facets. Write T for the
transversal number of this family of label sets, **not** of all facets
of the projected hull. Let j be the least odd integer at least k+1.

* If the projection-center conic in §1 has no real line factor,
  then T/n ≤ (j+1)/(2 ceil(kj/2)). This is sharp even when every
  selected label set is required to give an actual facet.
* Otherwise T≤n/k+2 (n/k+1 in the affine case).
* In either case the selected family is weakly two-colorable.

The first bound is approximately 1/k, not near 1. The argument does not
rule out facets unrelated to the prescribed lines, lifts that do not
factor through this Veronese scaffold, or replacing a rich facet by a
selection of fewer than five of its surviving labels.

## 1. Incidence forces one dual conic for the whole projection

For (x,y)∈P put Y=y+u sqrt(x) with u>0 and use homogeneous coordinates
ordered as (1,x,x²,Y,xY,Y²). A line y=ax+b becomes the zero set of

    f_(a,b) = Y²−2a xY+a² x²−2b Y+(2ab−u²)x+b².

Five different labels on this line span its lift's projective
hyperplane: using r=sqrt(x), coordinates span the polynomials of
degrees 0,...,4, by successive elimination from 1,x,Y,xY,x²,
so Vandermonde gives rank five. Any projected projective hyperplane
containing all these labels therefore has inverse image exactly
the above hyperplane. In particular it contains the kernel point
κ of the homogeneous projection, where κ is any fixed nonzero
six-vector of its coordinates.

Write a projective planar line as the covector ℓ=(c₀,c₁,c₂).
Its slope chart has ℓ=(−b,−a,1). The condition f_(a,b)(κ)=0 is
the affine chart of the homogeneous quadratic

    Q(ℓ) = κ_0 c₀²+κ_2 c₁²+(κ_5−u²κ_1)c₂²
          +2κ_1 c₀c₁+2κ_3 c₀c₂+2κ_4 c₁c₂.

This quadratic is nonzero because its coefficient map from κ is
invertible. The planar lines through any fixed (projective) point
form a projective line in the dual plane, its pencil. A nonzero
quadratic restricted to a projective line has at most two roots,
unless that line divides the quadratic. Thus if Q has no real line
factor, each planar label lies on at most two retained lines.
If Q has real line factors, every retained line belongs to one
or two pencils, each at one projective base point. Include the
base points that are labels in the transversal immediately, then
discard the lines they hit. The remaining family still has ≥k
labels per line, and its shared-label graph from §2 is bipartite:
two lines of the same pencil do not meet except at their base point,
which is not a remaining label. A line through both base points
can go on either side; it has no shared label outside those points.
In the affine case κ_0=0, so Q(1,0,0)=0. Consequently at least
one linear factor passes through the dual point (1,0,0), when Q
factors. Its base point is at infinity and is not an affine label.

## 2. Sharp counting via a simple graph of shared labels

Assume first there is no real line factor. Form a simple graph J
whose m vertices are the retained lines. A label on exactly two
lines is the edge joining them, a label on just one line covers
that vertex alone, and other labels can be ignored. J is simple
because two lines have at most one intersection.

The minimum number of labels covering all lines is exactly
m−ν(J), where ν is maximum matching size. A maximum matching
and an arbitrary label on each unmatched line give the upper
bound. For the converse, take an inclusion-minimal cover. Its
selected shared edges make disjoint stars, because every selected
edge has an endpoint incident to no other selected label; any
single-line labels cover isolated vertices. One edge per star is
a matching, with number of stars equal to m minus the cover size.

Use the Tutte–Berge formula (Berge, *Sur le couplage maximum d’un
graphe*, C. R. Acad. Sci. Paris 247 (1958), 258–259). Choose S⊆V(J)
attaining m−2ν(J)=o(J−S)−|S|, with o counting odd components.
Hence

    2T = sum over components C of J−S of (|C| + 1{|C| odd}).

For a component with r lines, count all labels on those lines once
and denote their count by n_C. No label can be counted in two
components. There are ≥kr incidences; only internal shared edges
count twice. Therefore

    n_C ≥ max(ceil(kr/2), kr−r(r−1)/2).

If r is even the component's ratio (r/2)/n_C is ≤1/k.
For odd r≤k the ratio is also ≤1/k, since
k(r+1)≤r(2k+1−r), equivalent to (r−1)(k−r)≥0.
For odd r≥j, ratio ≤(r+1)/(2 ceil(kr/2)), decreasing with r among
odd integers (fix the parity of k). Its maximum is at r=j.
Sum over components and use Σ n_C≤n. The identical argument for
the bipartite remainder of §1 gives T_remaining≤n/k: for an
odd component each internal edge goes between its two parts, but
more directly the bipartite incidence matrix with singletons
adjoined is totally unimodular. Orient rows on the two sides with
opposite signs; shared columns then have opposite entries and
singleton columns have only one nonzero. It is a row restriction
of a directed incidence matrix (add a dummy row for the singleton
columns). Weight 1/k on each label is a fractional cover, so the
integral optimum is at most n/k.

For the two-color claim remove the at most two exceptional labels
from all sets, not just from hit lines. Each surviving set has ≥3
labels and all labels have degree at most two. Give singleton labels
dummy-end vertices, maintaining a graph of edge labels. To color its
edges, make each component Eulerian by adding a new hub with one
edge to each odd-degree vertex, if there are any. Take an Euler
tour and alternate colors, starting at the hub if present;
otherwise start at a vertex of degree ≥4 if the component has
any constrained vertex. At all other vertices consecutive arrivals
and departures give opposite colors. At a constrained start of odd
tour length there is at least one other visit; thus both colors
occur there too. Every constrained vertex has even augmented
degree ≥4, so after deleting at most one dummy hub edge per vertex
both colors persist. Give exceptional and unused labels any color.

## 3. Equality with actual four-dimensional facets

Use j distinct positive slopes a=1,...,j on tangents to the parabola
whose lines are y=a x−a². Their pairwise intersections have
x=a+a'>0 and y=aa'. No point lies on three tangents because at a
point the possible slope roots solve a quadratic. Keep all
intersection labels if k is even; if k is odd omit a matching of
(j−1)/2 pairs of tangent indices. Each line has ≥k remaining labels.
The number of labels is ceil(kj/2). A label hits only two lines, so
T≥(j+1)/2; the upper bound in §2 gives equality.

Take the affine projection

    (x,x²,Y,xY,Y²) ↦ (x,x²+2Y,xY,Y²).

The kernel point imposes Q=0 with chart b+a²=0. This is a
nondegenerate projective conic. At each tangent the functional
on the four new coordinates given by

    Y²−2a(xY)+a²(x²+2Y)+(−2a³−u²)x+a⁴

is zero on its labels and positive elsewhere for small u>0.
Indeed its value is r²+2ur sqrt(x) where
r=(a−i)(a−i') for the label from tangents i,i'; if nonzero it is a
nonzero integer and 2u sqrt(x)<1 suffices. In five dimensions the
line's affine span has dimension four, and the projection kernel
lies in its tangent space by the supporting equality. Thus the
image has dimension exactly three. The strict support margin and
a label off each line give actual facets of a full-dimensional
four-polytope. Two different labels have different tangent
memberships, so they remain distinct. Each label is the only point
on both its designated tangent supports, hence is a vertex.

Run `python3 -B check.py | diff -u CHECK.txt -` and
`sha256sum -c SHA256SUMS`. The finite check computes the matching
numbers of the equality examples, the rational coefficient identities
for their projected supports, and the monomial spanning certificate.
It does not interpolate unknown signs numerically.
