# An arbitrarily long genuine planar path with all connector penalties equal to three

Scope: ordinary Erdős–Szekeres path dual. We exhibit an all-size physical family in which an individual selected path cannot gain more than three by **any** re-partition of its selected vertices into two paths, even allowing omission. The path may be arbitrarily long. This falsifies strong per-path splitting and per-path entropy-cost conjectures, but does not refute the global F(2q)−F(q) increment, because the proof does not assert this isolated marked path is itself globally optimal or that the other stock vertices cannot be reassigned.

## 1. Setup and statement

Let U_ij,C_ij,u_i,v_i,H_ij and path score L be defined as in main's path_dual.md. Put r_i=u_i+v_i and w_ij=1+u_j−U_ij+v_i−C_ij. For each selected path J,

    L(J)=Σ_(i∈J) r_i − Σ_(i,j consecutive in J) w_ij.

**Theorem.** For every integer m≥6, there exists a genuine general-position plane stock of n=(m+1)^2 points and k=m−4 distinguished selected points, ordered increasingly, for which

    r_i=m+4 for every distinguished point,
    w_ij=3 for every ordered pair of distinct distinguished points.

Their complete selected path J has score k(m+1)+3. The best total score of at most two pairwise disjoint paths selecting only from J is exactly L(J)+3 (all original selected points covered); indeed the analogous maximum using at most h≤k paths is L(J)+3(h−1). Thus as k→∞ the best two-way split gain stays constant. In particular the hoped-for per-path property gain≥k−1 fails for every k≥5, even if one may optimize the partition rather than use alternating marks. The connector cost sum is precisely 3(k−1), which is smaller than k log₂k−k+1 for k≥16, falsifying the candidate per-path entropy lower bound. No unrestricted optimization theorem is contradicted.

## 2. Genuine physical stock and strict slope classes

Use m+1 marked points p_i with x=i, i=0,...,m, and y=δ i², where

    ε = 1/[1000(m+1)],
    η = ε/10,
    δ = ε/[100(m+1)^2].

In each gap (i,i+1), use A_i=i+1 lower points of the form

    x=i+t, y=−1−εt+ηt²,    2/5<t<9/20,

and B_i=m−i upper points

    x=i+t, y=+1−εt−ηt²,    7/10<t<3/4.

Choose equally spaced interior t values in each indicated interval. Thus every lower gap bank is a strict cup, every upper one a strict cap. All x coordinates are distinct. Each gap has A_i+B_i=m+1 points, so n=(m+1)+m(m+1)=(m+1)^2.

The following strict slope properties hold, with considerable margin:
* every same-gap same-band chord (lower/lower or upper/upper) has negative slope between −2ε and −ε/2;
* every cross-gap same-band chord slope is greater than −ε/2, and all same-band slopes greater than −2ε. Indeed a negative cross slope corresponds to increasing within-gap parameter t, which differs by less than 1/20 in the same band, and denominator at least 1; the numerator magnitude is at most 2ε times that parameter difference. A decreasing parameter gives positive slope instead.
* marks are a strict cup, with all mark-mark slopes positive and less than ε/2;
* all cross-band slopes (between heights near −1,0,+1) have sign equal to the height-level order and absolute value greater than 10ε, because the vertical band separation is >0.99 and the total horizontal span is m. (For a pair of different bands within one gap the same argument is stronger.)

These properties are preserved by sufficiently small y perturbations. To get literal general position even if some mixed base triples happened to be collinear, add the same sufficiently small positive parabola α x² to all y. Any previously collinear triple acquires a nonzero determinant proportional to α times the Vandermonde product of its distinct x coordinates. Existing nonzero determinants and all strict slope inequalities remain unchanged for sufficiently small α. Marks remain a strict cup. Nothing in the proof requires a degenerate configuration.

The explicit native construction uses integer representations: take L=lcm(A_i+1,B_i+1 over all gaps), X=20L, Y=100000(m+1)^3 X², so base rational coordinates scale to integer x,y separately. Add x_integer² to K times y_integer, where K=100(mX+Y+1)^4. This is the indicated tiny positive parabola in rescaled physical variables, preserves all previous nonzero triple orientations and strict slope classes (a nonzero integer determinant has magnitude≥1 before the scale, and the perturbation determinant is O((mX)^3)), and repairs all zeros. Its perturbation slope in physical coordinate units is at most 2m X²/(K Y), much smaller than the strict margins just given. Pair slope classes are independently verified in all native stocks.

## 3. Global cup upper bound

Consider any cup ending at mark p_j with j≥1.

If it contains one or more lower vertices, all upper vertices must precede all its lower vertices. Otherwise a rise from lower to upper would be followed eventually by a descent to the final mark, contrary to increasing slopes. There cannot be a mark between two lower vertices for the same reason. The prefix before the first lower vertex contains only upper/mark vertices, ends with a cross-band downward edge of slope less than −10ε, and hence every earlier prefix edge has still smaller slope. Two consecutive upper vertices would have slope greater than −2ε; two marks have positive slope; mark-to-upper is upward. Therefore the prefix has at most one upper and then at most one mark (at most two points total). After the last lower vertex, only marks can occur, and the first rising edge to a mark has slope >10ε while subsequent mark-mark slopes are <ε/2, so the suffix consists just of p_j.

Within its block of lower vertices, a crossing between different lower banks has slope greater than −ε/2, and a local chord between two distinct lower vertices in one bank has slope less than −ε/2. After a cross edge, no subsequent local lower edge can occur in an increasing cup. Thus only the **first visited lower bank** can contribute more than one vertex. If it is gap h<j, the total number of retained lower vertices is at most

    A_h + (j−1−h) = (h+1)+(j−1−h)=j=A_(j−1).

Even if the first bank has just one selected point this bound still holds. Consequently the cup's point count is at most A_(j−1)+3, i.e. u_(p_j)≤A_(j−1)+2 in step units.

If it contains no lower vertex, there are only marks and uppers. An upper before the final mark must eventually descend steeply to a mark, so it cannot be preceded by any other upper (same-band slope >−2ε) or by a mark (upward). Thus at most one upper at the beginning, followed by marks, giving at most j+2 points, which is also below the needed A_(j−1)+3 bound. This proves the global upper bound in all cases.

## 4. Mark-to-mark cup equality and exact global u

Restrict the start also to a mark p_i with i<j. If lower vertices occur, the prefix before the first lower can contain no upper (starting mark would first rise, then descend) and cannot contain a second mark (positive slope followed by steep negative). Hence the prefix consists exactly of p_i; suffix exactly of p_j by Section 3. The lower count bound gives U_(p_i,p_j)≤A_(j−1)+1. If there are no lowers, no upper is possible between the two marks in a cup; a mark-only chain is shorter. Equality is realized by p_i, every lower vertex of the last gap j−1, and p_j: the first edge is steep negative, all remaining local lower slopes are increasing in (−2ε,−ε/2), and the final edge steep positive. Thus

    U_(p_i,p_j)=A_(j−1)+1       for every i<j.

For global u at p_j with j≥2, prepend to the full lower gap j−1 one upper point of the preceding gap j−2 and the mark p_(j−1). The upper point lies at within-gap t>7/10, so its downward slope to the mark has magnitude >3.2, whereas the mark-to-first-lower slope of the next gap (t>2/5) has magnitude <2.6. These are strict negative slopes in increasing order; then the local lower edges and final positive edge continue the cup. Small δ,ε and the generic perturbation preserve the margin. This gives u_(p_j)≥A_(j−1)+2 and Section 3 proves equality. For j=1 the inequality and exact pair ranks suffice.

## 5. Symmetric cap bounds with asymmetric extra suffix

For any cap starting at mark p_i:
- if upper vertices occur, all lower vertices must follow them. Starting mark→a lower would descend, then later rising to an upper contradicts decreasing slopes. A mark between upper vertices similarly drops then rises.
- the prefix before the first upper is just p_i: another mark would make a tiny positive mark-mark slope followed by a steep positive rise, violating decreasing order.
- after the last upper, only lower/mark vertices can appear. The first transition from upper to one of those is steep negative (<−10ε). Every later edge must be smaller; two lower vertices have slope >−2ε and two marks positive, while lower-to-mark rises. Thus at most one mark and then one lower point can follow the upper bank.
- among the upper vertices, only the **last visited gap** can contain more than one: a local upper chord is <−ε/2 and cannot be followed by a cross-gap upper edge >−ε/2 in a decreasing cap. If the last gap is h≥i, the upper count is at most B_h+(h−i)=(m−h)+(h−i)=m−i=B_i.

This gives global v_(p_i)≤B_i+2. Without any upper vertex, a cap can have at most two marks (marks themselves strict cup) then a final lower point (cannot follow a steep mark→lower descent by any subsequent same-band edge >−2ε). It has at most two steps, also within the bound.

If the cap must end at mark p_j, the suffix after the last upper is only p_j: if a lower occurred there, returning to p_j rises, disallowed after the downward transition. The upper count bound gives C_(p_i,p_j)≤B_i+1, attained by p_i, all upper points of gap i, p_j (positive first slope, decreasing local negative slopes, steep negative final slope). Mark-only cap/no-upper cases do not exceed it. Hence

    C_(p_i,p_j)=B_i+1      for every i<j.

For i≤m−3, take the full upper gap i, but after it jump to p_(i+2), then to one lower point in gap i+2. The upper-to-mark slope has magnitude less than one (horizontal distance >1.25) whereas the following mark-to-lower slope has magnitude >2 (from t<9/20); both slopes negative and strictly decreasing. This extends the local cap by two suffix points and attains v_(p_i)=B_i+2.

## 6. All distinguished pair weights and strongest two-way split obstruction

Choose marked labels p_2,...,p_(m−3), so k=m−4 (at least two). For each such p_i,

    u_(p_i)=A_(i−1)+2=i+2,
    v_(p_i)=B_i+2=m−i+2,
    r_(p_i)=m+4.

For any pair p_i<p_j in the distinguished set, the two exact endpoint-rank identities give

    w_(p_i,p_j)=1 + [(A_(j−1)+2)−(A_(j−1)+1)]
                   + [(B_i+2)−(B_i+1)] = 3.

Any nonempty increasing path of a selected subset of t distinguished points has score t(m+4)−3(t−1). Thus if h' nonempty disjoint paths cover a total of t distinguished points their combined score is t(m+1)+3h'. This is strictly increasing in t for fixed h', and in h' for fixed t, so the best of at most h≤k paths uses all k selected points and exactly h paths. (Such partitions exist trivially, since increasing order is imposed only within each path.) Total score is k(m+1)+3h; one path gives h=1, two paths give h=2, gain3. This rules out any per-path split guarantee growing unboundedly with selected-path size, even though all underlying pair ranks are the true global ranks of the larger GP stock. It also refutes the candidate connector-sum entropy lower k log₂k−k+1: here sum w=3(k−1), and at k=16 the proposed lower is 49 while actual is45 (the gap grows thereafter).

It does **not** say the single marked path is optimal for F(1) on the *whole* stock (indeed F(1)=n−1); it explicitly restricts the new paths to those same marks. The missing bank vertices are abundant and can serve global reallocation. Therefore this theorem is a rigorous methodological obstruction to proving global dyadic increments by independently splitting each old path while preserving its selected-label ownership, not a negative answer to the original global inequality.

## 7. Exact native replay

The replay constructs the integer GP perturbation literally, checks every pair's relevant strict slope class, and computes all mark-to-mark endpoint ranks and global u,v marks by exact BigInt slope ordering. It independently computes direct previous-edge triple-orientation cup/cap DP for m=6,8 and confirms all relevant ranks. For m≤12 it checks every physical triple and preservation of all nonzero base signs, while larger sizes use the proved safe integer perturbation and checked pair margins. It independently computes best optional two-path partition on the distinguished set by endpoint-state dynamic programming allowing skipped points.

Default includes m=6,8,12,16,20,25 (stock sizes 49,81,169,289,441,676; distinguished k=2,4,8,12,16,21). Each has all distinguished-pair weights exactly3, and actual best optional split gain exactly3, matching the analytic theorem. At k=16 the connector-sum entropy violation is exact, not a probabilistic observation. Small mode replays m=6,8 with independent direct rank checks. No all-size conclusion about full path-cover optimization is derived from this negative construction.
