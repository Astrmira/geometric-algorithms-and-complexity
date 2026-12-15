# A3: paying for slack pairs and rewarding adjacent edges

**Candidate theorem.** On distinct Euclidean planar sites with arbitrary
distance ties, minimum-edge undirected strict navigation admits a
deterministic polynomial-time approximation of factor strictly less than

    408/263 = 1.55133079…

in the sense that the cost on each nontrivial finite instance is below
that multiple of optimum. The arithmetic version is for rational input.
This improves the [separate matching and star
bounds](../../../paper/geometric-transversals/chapters/19-exchanges.tex)
of 68/43 plus an arbitrarily small fixed positive constant. The search
radius is an absolute constant, not an efficiency claim. This is neither
a PTAS nor a result for unbounded residual degrees.

The main estimate is an algorithmic saving on the **nonmandatory**
part. For any comparator of residual size R and total local excess Σ,
the algorithm saves W beyond independent minimum rows, with

    R ≤ (39/10) (Σ + W).                                           (1)

We score a pair of adjacent jointly usable edges as **three**, but
credit only **two** when bounding output size. This makes many short
exchanges profitable even when the number of actual edges saved does
not grow at the exchange. The comparison with R also needs paid objects
with two centers. Counting only isolated slack vertices would miss
long cycles in the slack graph.

## 1. Setting and algorithm

Use the [planar reductions](../../../paper/geometric-transversals/chapters/19-hardness.tex)
and [residual row convention](../../../paper/geometric-transversals/chapters/19-extensions.tex).
From every source v toward every other target, a neighbor must be
strictly closer to that target. Let M count the edges from a target to
each of its nearest other sites, taken as an undirected union, including
ties. These are mandatory: for such a neighbor navigating to that target
only the target itself is closer. We have M≥n/2 for n≥2. After taking
all these edges, a row at v is a set of additional incident pairs
serving all remaining targets at v. A row may contain redundant pairs.

Let r_v be the minimum row size. Recall r_v≤4: greedily take uncovered
targets in order of distance from v, starting with no pairs. Directions
of selections are separated by at least 60 degrees by the cosine rule.
Six selections force equality throughout and equal radii (at an angle
of 60 degrees unequal radii would give strict progress for the farther
target). In that case all six are mandatory. Otherwise at least the
first selection was mandatory, so adding at most four suffices.

An object prescribes a small set of distinct nonmandatory edges.
Its support is the set of their endpoints. Paid objects mark their
specified centers. The following are the only types. Here w is the
actual guaranteed saving and q the search score.

| Type | Edges prescribed | w | q | Max support s | k=4s |
|---|---|---:|---:|---:|---:|
| U | one edge | 1 | 1 | 2 | 8 |
| C | two distinct edges sharing a site (cherry) | 2 | 3 | 3 | 12 |
| F | four-arm star, one paid center | 3 | 3 | 5 | 20 |
| G | five-arm star, one paid center | 4 | 4 | 6 | 24 |
| P | two paid centers joined by an edge, each with three further arms to noncenters | 5 | 5 | 8 | 32 |

Each star has distinct leaves; in P a leaf may serve both centers.
A collection is legal when:

* prescribed edges are pairwise distinct even across objects;
* each paid center occurs only in its own object, and the prescribed
  edges there extend to a row of size at most r_v+1;
* at every other site **all** the prescribed edges together extend to
  a single row of size r_v.

An extension here is a private row completion, not a new prescription
at the other endpoint. Legality is hereditary under deleting objects,
and legal collections on disjoint supports can be joined. A site is
in at most four objects: a paid center belongs to one; elsewhere use
the row bound and distinctness. If W is the sum of the w's, completing
the rows and taking the undirected union costs at most

    M + Σ_v r_v − W.                                               (2)

Indeed each prescribed edge is counted twice by rows and just once by
the union, and the extra row cost is at most one per paid center.

Start empty. Maximize lexicographically, by strict local improvements,

    (sum of q,  minus the number of paid objects,  sum of w).

Allow insertion of up to **198 objects** together, deleting all old
objects meeting the inserted supports. Require legality. One may also
permit arbitrary deletions of up to 32·198 objects before insertion
instead, which encompasses these moves. Each iteration and row test
takes polynomial time by enumeration; the bounded integer objective
has polynomially many possible triples. Use fixed orders for ties.
Output the cheaper of (2) and the planar Voronoi-side graph.

## 2. A comparison collection, including the slack cycles

Fix any feasible comparator with R nonmandatory edges. Write its
residual degrees as d_v=r_v+σ_v, let Σ be the sum of these nonnegative
excesses, and call v tight when σ_v=0 and slack otherwise. Use type U
for each comparator residual edge joining two tight vertices; let T
denote their number. For a slack vertex let h_v count its slack
neighbors in the residual graph. With ρ=39/10,

    R−ρΣ = T + Σ_{slack v} [r_v − (ρ−1)σ_v − h_v/2].               (3)

This counts each edge touching slack just once before the subtraction.
The only positive brackets are at σ_v=1:

| r_v | h_v | bracket | comparison rule |
|---:|---:|---:|---|
| 4 | 0 | 11/10 | G on all five arms |
| 4 | 1 | 6/10 | F on the four tight arms |
| 4 | 2 | 1/10 | match as below |
| 3 | 0 | 1/10 | F on the four tight arms |

In the third class take a maximal matching of residual edges induced by
that class. Put one P on each matched pair, prescribing the joining
edge and all six tight arms. An unmatched vertex in that class has no
unmatched neighbor of that class. Transfer its charge 1/10 to either
slack neighbor. Each matched pair receives at most two transfers since
each center has just one other slack neighbor. Each F of the second
class receives at most one, and neither h_v=0 class receives any.
Every slack vertex outside the table has bracket at most −h_v/10:
for σ_v≥2 this follows at once; for σ_v=1 check r_v=4,h_v≥3
or r_v≤3 with the positive cases excluded. Such vertices can absorb all
their transfers. In particular a long degree-two slack cycle causes
no unpaid term.

Write g for the number of comparison objects and g5 for the number
of comparison G's. Each selected F or P can now pay its assigned
charges with one unit; each G pays 11/10. Thus

    R−ρΣ ≤ g + g5/10.                                              (4)

The comparison objects are jointly legal, since every prescription
is in the comparator row and only slack centers pay extra. The paid
centers are never leaves. In this collection we may freely regroup
any disjoint pairs **of U objects** sharing a site into cherries.
That does not change the prescribed edges, centers or supports of
the union. This flexibility is important below.

## 3. Delete one layer of private contacts

Form the simple bipartite contact graph between the search output
(left) and the comparison objects (right), joining objects if their
supports intersect. A common object on the two sides still gives a
contact. A left object has degree at most its k in the table; a right
one has degree at most 32. Any short set of right objects, regrouped
as above if desired, can be inserted on deleting all its left
neighbors. Hence its lexicographic objective cannot beat theirs.

No right vertex is isolated. A right vertex whose sole neighbor is
a left U must itself be a U; otherwise it improves the score. Two such
vertices cannot have the same sole neighbor. Remove all these right
vertices and their respective left U's in pairs, say b pairs. Call the
result the reduced contact graph. In it the same no-improvement test
holds for **any set of at most six right objects**, including any
regrouping. Indeed restore to that set the deleted private right U for
each deleted left neighbor it originally touched. Each restored right
U brings just its own deleted left U into the neighborhood, with
identical objective. At most 6(1+32)=198 right objects are needed.
All restorations can be inserted jointly, and may themselves be paired
into cherries with the other U's when appropriate.

In particular there are again no isolated right vertices. Let p denote
the number of right vertices now having a left U as sole neighbor.
They are right U's, and

    p ≤ 4b.                                                        (5)

Each originally touched a deleted left U, as otherwise it would
already have been removed. For any such deleted left U, the new right
U cannot share a site with its deleted private right U: restore all
the required private U's, and combine these two right U's into a
cherry. The restored singletons and the new singleton had the same
score as their left neighbors, and the cherry gains one. Consequently
these new contacts with a given deleted left edge must all use its
endpoint not touched by its private witness, if any. That endpoint
lies in at most four comparison objects. This proves (5), also if
a private witness touches both endpoints.

## 4. Two restrictions on low-degree right vertices

All notation in this section refers to the reduced graph. Let u be
the remaining left U count; call all other left objects H, using
subscripts i for individual H's, with parameters k_i,q_i,w_i.
For each H let p_i count its private right neighbors (degree one).
Put a_i equal to its number of right degree-two neighbors whose other
neighbor is a left U. Write d_i for its number of right **G** neighbors
of degree two whose other neighbor is also an H. Thus

    p_i + a_i + d_i ≤ k_i.                                        (6)

First, p_i≤q_i−1. More than q_i private objects beat its score using
at most q_i+1≤6 insertions. Exactly q_i either beat its score or
are all U's. In the latter case, replacing a paid object reduces the
paid-object count; replacing C increases the actual saving from two
to three. Both contradict the search order.

**Two U neighbors.** At most 2u right vertices have degree two with
both neighbors left U's. Each is a U since a paid right object has
score at least three. Make an auxiliary multigraph with two vertices
per left U, one for each endpoint. Each such right U gives an edge:
at each of its two left neighbors choose an endpoint it touches and
use that vertex. There are no loops, but the chosen endpoints on
different left objects may be the same physical site. Consecutive
edges of a walk touch the same physical site at the join. A trail of
four distinct edges would therefore allow two cherries scoring six
against at most five left U's. A cycle of length two or three would
allow one cherry plus any remaining edge, also a strict improvement.
The graph is consequently a forest, proving the bound.

**Five-arm comparison stars.** Write D for the sum over right
vertices of max{degree−2,0}. If g5 denotes the original count, it
is unchanged by removal and satisfies

    2g5 ≤ 2D + Σ_i (q_i − p_i + 1_{q_i≥4} d_i).                     (7)

For a fixed H collect its private right neighbors and all adjacent
degree-two right G's whose other left neighbor has score ≤3.
Each private object contributes its score, and each of these G's
contributes four minus the score of that other neighbor. The sum is
at most q_i: otherwise at most q_i+1 positive integer contributions
already beat q_i, and shared other neighbors only cheapen deletion.
After subtracting p_i we can credit at least two units for a private
G or a G with second neighbor U, and one unit for a G with second
neighbor of score three.

Thus every right G of degree at most two is paid twice, using the
extra d_i on the right of (7) when needed. With two score-three
neighbors both pay one. With one score-three and one higher, the
higher pays once through the previous sum and once through d_i.
With two higher neighbors both pay through d_i. There is no G with
only U neighbors of total score below four. Higher-degree right G's
cost at most 2D, as asserted.

## 5. Accounting

Let L be 8u minus the total reduced degrees of the left U's, so
L≥0. Count incidences at left U's using Section 4, and then at all
left vertices. The respective bounds are

    4u ≤ L + p + Σ_i a_i + 3D,                                     (8)
    2(g−b) ≤ 8u − L + Σ_i k_i + p + Σ_i p_i − D.                  (9)

Indeed at most 4u incidences come from right vertices with two U
neighbors, and degree t≥3 contributes at most 3(t−2) incidences.
For (9), every right vertex contributes two except for a deficit of
one per private vertex or its excess over two.

Add (7) divided by ten to (9). Use (8) divided by twenty to replace
8u by (39/5)u plus the charge for u/5. The remaining coefficients of
L and D are nonpositive. This gives

    2(g−b + g5/10) ≤ (39/5)u + (21/20)p + Σ_i B_i,

    B_i = k_i + p_i + (q_i−p_i)/10 + a_i/20
          + 1_{q_i≥4} d_i/10.

For q_i=3 use a_i≤k_i−p_i. For q_i≥4 use a_i+d_i≤k_i−p_i.
These bounds increase with p_i, so substitute q_i−1. In order
C,F,G,P the upper bounds on B_i, compared to (39/5)w_i, are

    14.6 ≤ 15.6,    23 ≤ 23.4,    29.2 ≤ 31.2,    38.9 ≤ 39.

To undo the removal, use 2b+(21/20)p≤6.2b≤(39/5)b by (5).
Since W=b+u+Σ_i w_i, we get 2(g+g5/10)≤(39/5)W.
Together with (4) this proves (1).

Finally Σ_v r_v=2R−Σ. The output costs at most

    M + (2−10/39) R = M + (68/39)R,

and for n≥3 less than 3n by the planar alternative. That alternative
uses the adjacency graph of sites with a positive-length Voronoi
side; from any cell, a target outside the cell strictly violates
some facet inequality, so this graph navigates even with ties.
At OPT=M+R, use M≥n/2 and intersect the increasing ratio bound
(68/39)−(29/39)n/(2 OPT) with 3n/OPT. Their meeting ratio is
408/263; strictness follows from the planar saving at the meeting
point. For two sites the mandatory graph is exact; the singleton
has cost zero.

## Reproduction and scope

Run `python3 -B check.py | diff -u CHECK.txt -` and
`sha256sum -c SHA256SUMS`. These controls test the finite accounting
and small exact navigation instances, not the universal proof or a
practical implementation of the full exchange search.

The row accounting control covers all simple labelled slack graphs
on five vertices with each of three (minimum, excess) states per
vertex, and all maximal matchings required in that check. The site
control uses 103 integer point sets, including the 10-site
[star](../a3-star-block-approximation/check.py) and 19-site
[shared-leaf](../a3-shared-leaf-exchanges/check.py) fixtures.
It solves the residual optimum and the lexicographic object search by
exhaustive procedures; on these sizes a single improvement can replace
the full collection. All five object types occur in the candidate
pools, not necessarily in the selected maxima.
