# C2. Robust common projections: precision-free peeling of arbitrarily deep height combs

## Scope and theorem

This is a complementary structural count to main note 102 (and the precision-limited consequence 103). It removes **all coordinate and height spread bounds** from a specific difficult case: height sequences which can be peeled by small batches from a much narrower core. It does not require the common color-position code of 102. It does require a common robust projection disk and a definite relative-gap condition. It neither proves 102 without precision for arbitrary heights nor the full precision-free C2 low-codegree question.

Let P be a finite stock of N distinct actual points in R³, with fixed coordinates (X,Z) in R² × R. Let B_i be actual open balls (more generally, rows of a stock whose exclusive parts are strictly separated by affine planes). Mark a set S_i of distinct real stock labels in each trace. Assume:

* For i ≠ j, |S_i ∩ B_j| ≤ s. All memberships in this overlap condition are in the **actual** traces, not just common marked-color sets.
* For every i, every deletion of at most 2h markers from S_i leaves a projected convex hull containing a fixed closed disk D(o,δ), δ>0. In particular S_i contains at least 2h+1 labels. Assume 2s ≤ 2h and h ≥ 2s.
* All marked projected points are within distance L of o, for some finite L.
 
Define a robust height T_i as any common height of the slices at X=o of convex hulls of S_i after every deletion of at most h marked labels. Such a height exists, and the heights of distinct rows are strictly ordered (proved below). Write G=1+L/δ.

For any currently retained subbank I, choose a nonempty core J⊂I and at most q outside rows I\J. A row i∈I\J is called far relative to J if either |J|≤2 (no gap condition needed) or

    dist(T_i,[min_J T,max_J T]) > 4 G (max_J T−min_J T).       (1)

Then at least

    h−(q+1)s+1                                             (2)

of its marked labels belong to i and to **no other** row of I. This statement is useful when (2) is positive. Multiple far rows in the same batch have disjoint such private labels.

Consequently, if the whole bank can be exhausted to at most b rows by repeatedly deleting batches of at most q far rows with (1) relative to the remaining core, or if some arbitrary subset of the outside batch is far and only those rows are deleted at each step, then

    M ≤ b + N/[h−(q+1)s+1].                                 (3)

Here each step may choose either end, both ends, different noncontiguous outside buffers, and an arbitrary actual scale. In particular, when every row marks all its ≥k hits, h≥c k, s≤c k/[2(q+1)], and the common-projection hypothesis holds, any such comb bank has O_c(N/k+b) rows. The number of scales, coordinate precision and ratio of deepest to shallowest gaps are completely irrelevant. There is no probabilistic qualification.

With q=1, one-sided lacunary suffixes T_1>T_2>... with the first-to-suffix gap exceeding 4G times the entire suffix width at every step satisfy the condition. With q=2, two-sided symmetric lacunary height pairs also satisfy it if the ratio is sufficiently small. The condition is on actual robust heights, not merely raw radii, stock diameters, or a combinatorial order.

## 1. Robust heights, strict order and triangle comparison

For any fixed i and any deletion D of ≤h marks, the vertical slice of conv(S_i\D) at X=o is a nonempty closed compact interval. Two such intervals intersect: delete the union of the two deletion sets, of size ≤2h, and use the common projected disk hypothesis. A finite family of pairwise intersecting real intervals has a common point. Choose T_i in their intersection.

For distinct actual balls, let f_i(p)=R_i²−||p−c_i||². On B_i\B_j, f_j−f_i<0, and on B_j\B_i it is strictly positive. This difference is affine, with the same quadratic term canceled. It therefore defines a strict separator of the exclusive stock labels. The general stated model only assumes such a strict separator.

No separator of the exclusive parts is vertical: the projected hull of the marked exclusive part of each row contains D(o,δ), since at most s≤h marked points need deleting. Opposite vertical strict separating signs on both projected hulls are impossible. Thus the separator is a graph Z=A_ij(X), and one row has all its exclusive labels below, the other above. The two robust heights belong to the vertical slices of their respective exclusive marked convex hulls and are strictly on the corresponding sides. Thus T_i≠T_j and, for T_i<T_j, fix a separator A_ij such that the i-only labels are below it, j-only labels above it, and

    T_i < A_ij(o) < T_j.                                   (4)

It is not necessary for a shared stock point to be on a separator.

For T_i<T_j<T_l, the affine difference A_jl−A_ij is strictly positive on the projections of every j marker not in i or l. At most 2s≤2h markers were excluded, so the projected hull includes D(o,δ). Positivity therefore holds throughout that disk. If all three heights are in an interval of width Δ, (4) gives the value of this difference at o between 0 and Δ. Its gradient has norm at most Δ/δ, by considering the two opposite endpoints in the gradient direction. For every marked projection X within distance L of o, we have

    |A_jl(X)−A_ij(X)| ≤ Δ(1+L/δ)=GΔ.                       (5)

The inequality also holds at any other projected point within that distance, whether or not the point is a marker in any of these three rows. The use of s in this proof is for actual row membership, so unmarked labels shared with other rows cause no exception.

## 2. Every narrow height cluster admits one nearly common affine slab

Let J be any subbank of ≥3 rows, its extremes a and b in height order, and Δ=T_b−T_a. Choose one interior row e (any) and put A=A_ae. Then every real stock point p of any interior row j∈J other than a,b, not in either B_a or B_b, and with ||X(p)−o||≤L satisfies

    |Z(p)−A(X(p))| ≤ 4GΔ.                                 (6)

In fact p is bracketed strictly between A_aj and A_jb, since it belongs to B_j but to neither extreme row. Each of these two graphs differs from A by at most 4GΔ on the specified projected disk of radius L.

To see the latter statement, if j=e use (5) once for A_eb−A_ae. If a<j<e<b, where the inequality means height order, compare the consecutive graph sequence

    A_aj, A_je, A_eb, A_ae

with (5) on triples (a,j,e), (j,e,b), (a,e,b). Each consecutive difference has absolute value at most GΔ. Then compare A_jb with A_aj by (5) on (a,j,b), totaling at most 4GΔ. If a<e<j<b, compare

    A_ae, A_ej, A_jb, A_aj

using (a,e,j), (e,j,b), (a,j,b), totaling at most 3GΔ. Thus (6) holds. This proof does not presume simultaneous or compatible slopes, and does not use a finite coordinate grid, bounded bit lengths, or a minimum separation between heights inside J.

## 3. A far row spends fresh real labels

Let i be outside J, |J|≥3 and satisfying (1). Suppose at most h−2s of its marked labels lie outside the union of J's actual traces. Delete these and all its markers in the two extremal rows a,b of J, at most 2s more. This deletes ≤h marked labels. Every surviving marker is in some interior row of J, not in either extreme row, so (6) holds for every survivor.

The closed slab between the two affine graphs A±4GΔ is convex. It therefore contains the convex hull of the surviving markers, and in particular its robust height point (o,T_i). But A(o) is in (T_a,T_b) by (4), contradicting (1). Hence at least h−2s+1 marks of i are outside the union of J.

For |J|≤2, directly at most 2s of i's markers belong to its union, so at least |S_i|−2s≥h−2s+1 are outside, without a gap hypothesis.

There are at most q−1 other outside rows in I. Each can cover at most s of the just obtained marks. Hence (2) actual private stock labels remain, proving the local statement.

In a peeling sequence charge the distinct private labels to each removed row in that step. No charge can occur again in a later retained row, by the definition of private relative to the **whole current** subbank I. The same holds for two simultaneously removed rows. Summing proves (3). In particular, there is no factor for the number of peeling rounds, and a layer scale may be exponentially, doubly exponentially, or more separated from its neighbors.

The lemma includes the case that a private witness appears as an unmarked hit in some other row: that point was expressly excluded by the actual overlap hypothesis and union/privacy test. If marks were repeated colors rather than distinct labels, the final charge must divide by their largest multiplicity; the theorem here uses distinct marks.

## 4. Rational free-ball controls

The accompanying replay uses exact integer coordinates with a common denominator per bank; all ball incidence checks are strict integer-power comparisons. None is a lifted arbitrary halfspace instead of a true ball.

Let u=(4,0,3)/5, v=(0,1,0), n=(-3,0,4)/5. These form an orthonormal basis. A row i has center c_i=t_i n+g_i u, and 100 private ring sites c_i+u cosθ+v sinθ with rational circle coordinates from tan(θ/2)=j/1000 (j=1..25), and quarter-turn copies. The squared radius is 1+min_{l≠i}(t_l−t_i)²/64. On the lacunary banks g_i=±t_i²/64 with alternating signs; on the dense bank g_i=±1/(64T²), for lattice spacing 1/T. The common actual site p=0 is hit by every row. The dense bank additionally has actual midpoint-height, slightly inwards tangent sites hit by precisely two adjacent rows. All hits are marked.

Each of the four groups of 25 projected private ring sites is within Euclidean distance 1/8 of the corresponding cardinal point (±4/5,0),(0,±1). After deleting any 24 marked labels, each group retains a real point. The support in any unit direction is then at least (4/5)/sqrt(2)−1/8>1/4, so the robust projected disk is D(0,1/4). All marked projections have norm ≤2. Therefore h=12, s=2, G=9 suffice. The private ring sites lie in n·p=t_i, giving the exact common robust T_i=5t_i/4 at X=o; deleting the few common/adjacent extra marks proves that this height is also forced by the robust intersection.

For both one-sided and two-sided lacunary banks the ratio between successive absolute levels is 2^-8. The double bank peels both extreme heights at once, with core width at most twice the next absolute level. Thus the required relative gap exceeds 4G=36, without any bound on the number of levels. The denominator and smallest nonzero gap may be made arbitrary. The dense bank is a separate nonparallel-separator and real nonendpoint-shared-label control for (5) and (6); **it is not asserted to satisfy the peeling hypothesis**.

The completed V8 exact replay records:

* 3 actual banks, 72 queries and 7,220 distinct stock labels in total.
* 181,778 strict ball signs, 7,200 projected-anchor tests and 871 low-overlap comparisons.
* 499 explicit narrow-cluster tests, 7,783 exact affine comparison gradients/intercepts, 232,631 actual point-to-slab controls, including 631 true multiply-hit interior labels outside both endpoint traces.
* 36 valid peeling rounds and 5,100 distinct private-label charges, with explicit no-reuse checks.

The analytic argument works for arbitrary real data and arbitrary precision independent of the chosen banks.

## Scope boundary

The common disk may be chosen separately for this bank; it is not a property of all 3D ball banks. The height condition cannot be replaced by mere coordinate spread or small radius variation. In general, a bank may have many comparable or intermediate height groups rather than an isolated narrow core with a bounded-size far exterior. This result controls unbounded-depth combs with the stated robust angular geometry, but does not solve 102's general arbitrary-height conditional entropy or unrestricted C2. Combining its private-label charges with balanced branching without losing the common disk or consuming all colors is a separate open step.
