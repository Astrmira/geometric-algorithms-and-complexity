# Linear strong nets on a globally common one-sided ellipse chart

Let an arbitrary finite stock P of N points lie in the plane. Fix -3<λ<3 and c∈R. The actual translated axis-aligned ellipses under the affine law have axes
    a_s = exp((λ+1)s+c),     b_s = exp((λ−1)s+c),
and centers (h_i,v_i). Consider any family F of these actual ellipses, with ordinary open or closed membership. Suppose the entire stock, not merely each own trace, belongs to the common right-hand chart
    x≥h_i,    |y−v_i|<b_i                (1)
for every query i. Either of the following independent extra assumptions implies a strong ε-net consisting of O(N/k) original stock sites for all traces of size at least k. Constants are absolute; no restriction on number of scales, bit precision, or total scale span appears.
* (Separated curvature.) For some fixed 0≤χ<1, all the stock satisfies |y−v_i|≤χ b_i for every query. Any two distinct scales differ strictly by more than
              Lχ = 3/(2(3−λ)) log(1/(1−χ²)).
  Multiple arbitrary translates at any one scale are allowed.
* (Monotone quadrant.) All stock y satisfy y≥v_i for every query, and whenever s_i>s_j the centers obey v_i≤v_j. Here scales can be arbitrarily dense and there is no χ restriction. By reflection the same holds with all y≤v_i and the reversed vertical-center ordering.

The left-hand version follows by reflection in x, and a union of J such subfamilies can be pierced with O(J N/k) stock sites. These are exact zero-margin theorems for genuine original ellipses. Crucially (1) is a **global common chart** hypothesis. It cannot be replaced by the statement that every range has most of its own trace at its right tip: other sites may lie to its left or outside its graph domain. Thus this result does not settle the unrestricted affine-law C4 question.

## 1. Pairwise graph comparison

On the common y-domain each actual trace is exactly x≤f_i(y) (or strict), where
    f_i(y)=h_i+a_i sqrt(1−((y−v_i)/b_i)^2).
Each f_i is strictly concave. Write q_i=a_i/b_i²=exp((3−λ)s_i−c). Then
    −f_i''(y)=q_i (1−((y−v_i)/b_i)^2)^(−3/2).
Under separated curvature, for s_i>s_j the minimum q_i strictly exceeds the maximum q_j(1−χ²)^(−3/2) on the stock's common y interval. Consequently f_i−f_j is strictly concave there, even after independent constant shifts. At identical scales, the derivatives differ by translating one strictly decreasing derivative; the difference is strictly monotone unless v_i=v_j, in which case it is constant. In particular, four strictly alternating comparisons of heights in increasing y order cannot occur. For a finite stock and finite witness family the strict curvature/domain inequalities persist on a sufficiently small enlargement of the interval. Equal-height coincident graphs have no strict alternation either.

For the monotone quadrant case take s_i>s_j, v_i≤v_j and y>v_j. Set A_i=q_i^(−2), B_i=(b_i/a_i)². Then A_i<A_j, and
    G(y)=1/f_i'(y)^2−1/f_j'(y)^2
        = A_i/(y−v_i)^2−A_j/(y−v_j)^2 + B_j−B_i.
Within the chart interior f_i',f_j' are both strictly negative and
    G'(y)=2 A_j/(y−v_j)^3−2 A_i/(y−v_i)^3 >0 .
So equality of the two slopes occurs at most once. Their difference can change sign at most once, independent of any horizontal translations of the graphs. By Rolle, f_i−f_j cannot have three distinct zeros, and hence no four strict alternating height comparisons. The common endpoint y=v_j follows by continuity (or by Rolle in the open positive quadrant). The same-scale case is identical to above. This comparison applies throughout a whole common interval in y and remains valid after independent constant shifts.

## 2. Exact-two-trace graph is planar

We state the useful elementary geometric lemma: take globally defined concave graphs on a common interval, with each pair forbidding four strictly alternating height comparisons. Their subgraph ranges, restricted to a finite stock with distinct y and no three collinear and all incidence signs strict, have a crossing-free straight-line exact-two-trace graph on every subset of the stock.

Indeed draw the chord through the two points of each distinct exact-two trace. Consider two chords with four different endpoints. Disjoint y intervals cannot cross. If one y interval is nested inside the other, both endpoints of the inner chord are strictly outside the outer range, hence lie at x>f_outer(y). By concavity the outer chord is at x≤f_outer(y) at both endpoint heights. Linear interpolation of the two chords keeps the inner chord strictly to the right throughout the nested interval. Finally, interleaved endpoints in increasing y order, ABAB or BABA, force the forbidden four strict signs since A's endpoints belong to A not B, and conversely. This proves the lemma. Adjacent edges cannot overlap because no three sites are collinear.

For an arbitrary stock and finite signs, first choose a sufficiently small constant shift of each graph (+ for closed, − for open), making every included/excluded sign strict. The graph comparison proofs survive these independent horizontal shifts. We need only the graph representation of the finite sign table, not the moved physical ellipse to satisfy (1) for every perturbed row. Perturb row copies independently inside a tiny neighborhood so that y are distinct and no three are collinear, preserving signs. In the monotone case any y=v_i common endpoint can be moved slightly upward before generic perturbation (all domains have strict |y−v_i|<b_i). In the separated case the enlarged interval from the strict gap argument supplies the domain/comparison. This also handles arbitrary integer multiplicities and repeated physical points. Only the incidence graph on the labelled copies is used; final hits project to original stock sites. For the original query family it suffices to keep one physical query per original trace, a finite collection; this preserves all signs on all row copies.

## 3. Linear net from planar sampled exact-two traces

We use the monograph's integer reweighting principle (chapter 05-bucket, section “An integer reweighting principle”; the same criterion is restated in dot-research/abc/2026-12-30T1745Z/theorem.md §5). It states: at every multiset layer of n labelled rows with k≤|C_i|<2k, let each column have ≤Lguard guards from its own trace. A family is separated if for every pair at least one column's guards miss the other's full trace. If there is no separated subfamily S with
       A n≤|S|k≤2A n,    Σ_x d_x²≤160 A²n,
where d_x counts full incidences of S, then at most 8 A Lguard n/k selected rows hit all original traces at threshold k. The criterion is combinatorial and tolerates row multiplicities.

Here every trace system has constant primal VC dimension from the original ellipse tests (quadratic halfspace lift of (x,y)); multiplicity does not increase VC dimension. Fix A=1024 and δ=1/(10000 A). For a column C_i use a VC net within C_i at relative threshold δ/2 for the restrictions of all full ranges. This costs Lguard=O(δ^(−1) log(1/δ)) absolute guards. It hits C_i itself, and if either guard set misses the other's range, necessarily |C_i∩C_j|<δk (since |C_i|<2k).

Suppose the forbidden separated load S existed. For k≥2 sample each row independently with probability 1/k. Every trace of size m∈[k,2k) yields an exact-two occurrence with probability
    binom(m,2)k^(−2)(1−1/k)^(m−2) ≥ (1/4)(1−1/k)^(2k) ≥1/64.
The last inequality uses (1−1/k)^k≥1/4 for integers k≥2. Thus the expected number of occurrences is at least A n/(64k). For overlap t_ij=|C_i∩C_j|<δk, the probability that two distinct columns give the *same* edge is at most binom(t_ij,2)/k² ≤δ t_ij/(2k). Summing, since Σ_{i<j}t_ij=Σ_x binom(d_x,2)≤80 A² n, expected duplicate pairs are at most 40δ A² n/k. If one edge occurs m times, dismissing its duplicates costs m−1≤binom(m,2) occurrences; hence the expected number of distinct edges is at least
            (A/64−40δ A²)n/k = 11.904 n/k.
By Section 2 every sampled graph is planar and simple, so its edge count is at most three times its number of vertices. Its expected edge count is at most 3n/k, a contradiction. For k=1 use all stock and, in the recursive criterion, the separated load at this layer is impossible since overlap <δ implies disjointness and |S|≤n. Thus the criterion applies uniformly and yields O(N/k). Guard sizes and A are fixed absolute numbers (not constants scaling with graph count or with χ). A union of J families is handled by the union of their nets.

This proof isolates a different mechanism than the previous central-slab Minkowski bridges: it uses only the geometry of *private chords* in a common graph domain, then a planar sampled graph and guard reweighting. The exact controls exercise the original physical ellipse sign tests, not an arbitrary symbolic curve assignment. Their finiteness does not replace the combinatorial proof.

## 4. Open scope

For dense scales without monotone centers, two graph curvatures can exchange order; the planar-chord proof can fail. Both exclusions have exact actual negative controls in the replay: λ=5/2, two t=e^(s/2) values 1 and 101/100, genuine disjoint pair traces with crossing chords. One stock lies inside the common right-hand χ=0.9 band but scales are too close (equal vertical centers). The other lies in a common upper quadrant but the larger-scale vertical center is above the smaller. These show the strong sufficient hypotheses are not automatic, even on a physical one-sided chart; they do not prove superlinear nets. Likewise if (1) is dropped, a point at the left of a center can lie above the right graph's opposite branch exclusion, and graph membership no longer describes the full original range. None of the above arguments implies linear nets for the unrestricted affine ellipse law or for arbitrary extreme tips without a shared stock chart.
