# 328. EXT-010 addendum: hereditary weighted linear nets on both sides, genuine radius-two R⁴ ball-star counterexample

This is an add-only strengthening of packet 321's negative answer to the PRINTED Keller–Smorodinsky Problem 4.1 (arXiv:2507.07269v2, printed PDF p. 11, Definition 1.3 p. 3). It is not a new external ID, priority claim, or resolution of Problem 4.5. It emphasizes actual-stock strong transversals, and gives a genuine congruent 4D ordinary-ball version. Ordinary 3D balls are NOT claimed here.

## 1. The same star family has hereditary weighted linear nets in both orientations

For m labels 1,...,m take the abstract complete graph K_m. The point/vertex stock is its unordered edges {i,j}; the ranges are its vertex-stars S_i, containing all edges incident to i. As in 321, the true planar line arrangement realizes this incidence exactly, every point has incidence degree two, every pair of stars intersects on one actual label, and any strong transversal needs ceil(m/2) labels. Thus the packing number is one and the (2,2)-property holds. All finite induced incidence graphs satisfy the full lopsided Zarankiewicz condition with c=1 by the one-sided degree-two argument in 321.

We now strengthen the epsilon-net guarantees. Consider ANY restriction of the point stock to a subset of unordered pair labels, and ANY restriction of the star ranges (possibly removing range labels). The result is just edge labels of a simple graph G, with selected vertex-stars of G. Empty ranges are ignored at positive mass thresholds. Give the retained pair labels arbitrary nonnegative probability weights w_e (sum one). For epsilon∈(0,1], a heavy star is a selected vertex v with incident label mass Σ_{e∋v} w_e≥epsilon.

There is a strong weighted epsilon-net of size at most 4/(3 epsilon) on the retained pair-label stock. Here is a self-contained proof.

Let A be the set of heavy vertices. Select edges to cover all vertices of A. Drop each label edge meeting no vertex in A. A label can cover either one or two of these vertices, depending on its original endpoints. Consider the fractional edge covering LP of minimum Σ_e x_e subject to x_e≥0 and Σ_{e∋v} x_e≥1 for every v∈A. It has a feasible solution x_e=w_e/epsilon of total ≤1/epsilon, by the heavy condition. Coordinates can be capped at 1 without breaking any covering constraint. Choose an extreme optimal solution in the compact polytope with 0≤x_e≤1.

We verify half-integrality and the exact rounding factor in this particular LP. Let F be the labels whose coordinates lie strictly between 0 and 1, and T the heavy vertex constraint rows that are tight and touch at least one fractional label. At an extreme point the submatrix of the rows T on columns F has full column rank: otherwise a nonzero null vector in those coordinates permits sufficiently small positive and negative perturbations, preserving each tight constraint and all bounds, while previously slack finite constraints stay slack. The irrelevant tight rows with no fractional coordinates have no effect. Hence |T|≥|F|. Each row in T has at least two fractional incident labels, since an integral 1 and a positive fractional would make its coverage >1, and a single fractional alone cannot sum to 1. Each fractional edge touches at most two tight rows. Counting tight incidences therefore gives

    2|T| ≤ #tight incidences on F ≤ 2|F|.

All inequalities are equalities. In particular every fractional edge covers exactly two tight vertices and every tight vertex has exactly two such edges. The fractional support is a disjoint union of ordinary cycles on T. Even cycles are impossible at an extreme point (their columns admit a nonzero alternating null vector). On each odd cycle, the successive equations x_prev+x_next=1 force every x_e=1/2. Integral x_e=1 labels remain selected. On an odd cycle of length 2t+1≥3, choose t+1 edges covering all its vertices (matching t disjoint pairs and one extra incident to the remaining vertex). Its integral cost ratio relative to the half-integral cycle cost t+1/2 is (2t+2)/(2t+1)≤4/3. The integral 1 part has ratio one. This yields an integral cover of A with at most 4/3 times the LP optimum, hence at most 4/(3 epsilon) labels. This is exactly a strong weighted epsilon-net for the chosen star ranges. If A is empty the empty net suffices. No randomization, arbitrary nonnegative weights, or uniformity of underlying degree is required.

The constant 4/3 relative to 1/epsilon is attained in the three-vertex triangle with uniform edge weights 1/3 and epsilon=2/3: all three vertices are heavy, LP optimum is 3/2, and two actual edges are required.

For the transposed/dual incidence, the stock consists of the retained star labels and each range is the subset of star labels incident to a retained pair label. Such a range has at most two labels, even after ANY point/range restrictions (merging coincident traces does not increase its size). Under arbitrary nonnegative probability weights on this dual stock, any epsilon-heavy range of size≤2 has a label of individual weight≥epsilon/2. Select all such labels, at most 2/epsilon, hitting every heavy range. Thus the dual also has hereditary arbitrary-weight strong linear epsilon-nets. The leading factor two is asymptotically sharp on the full dual complete-pair family with uniform weights on m labels: at epsilon=2/m a strong net must have m−1 labels. Both orientations can have uniformly linear weighted nets even though the ORIGINAL star hypergraph has unbounded strong transversal for p=2. This is stronger than the mere uniform full-stock epsilon-net observation, and illustrates why linear nets alone do not imply a linear (p,2)-theorem without an additional dual structural assumption.

## 2. Explicit congruent actual ordinary R⁴ ball realization

Use the degree-two trigonometric curve on a constant-norm sphere in R⁴, with distinct parameters t_i:

    u(t)=(cos t, sin t, cos 2t, sin 2t),    ||u(t)||²=2.

Choose all t_i distinct modulo 2π. For a distinct pair i,j the polynomial in sinusoids

    F_ij(t)=(1−cos(t−t_i))(1−cos(t−t_j))

is nonnegative for all t and zero exactly at t_i,t_j modulo 2π. Its trigonometric expansion has degree at most two, so

    F_ij(t)=b−v·u(t),

where

    b = 1 + (cos(t_i−t_j))/2,
    v = (cos t_i+cos t_j, sin t_i+sin t_j,
         −cos(t_i+t_j)/2, −sin(t_i+t_j)/2).

The last two coordinates guarantee ||v||≥1/2. Thus this is an actual supporting affine form of the trigonometric data sphere, with exactly two contacts. The physical fixed-radius conversion is the one proved earlier in T14760, specialized here explicitly.

Set common ordinary-ball radius R=2, larger than ambient data norm sqrt(2). The positive scalar a satisfies

    ||v||² a² − 2 b a + 2−4 =0,

namely a=(b+sqrt(b²+2||v||²))/||v||²>0. For actual point u on the data sphere,

    ||u−a v||²−4
      = 2a(b−v·u) = 2a F_ij(t).

Hence the true closed ordinary radius-two ball centered at a v has exactly the two boundary contacts on the original trigonometric curve, all other curve points strictly outside. For a finite distinct stock u_i, decrease a by a sufficiently small positive amount η (keeping a−η>0). At each chosen label the physical power decreases strictly, since derivative at a of ||v||² a²−2ba−2 is 2 sqrt(b²+2||v||²)>0. All other finitely many stock signs preserve their positive gap for sufficiently small decrease. Thus the real open radius-two ball centered at x_ij=(a−η)v has EXACTLY the two actual data labels u_i,u_j inside, all strict.

Now use symmetry of Euclidean distance. Instead of treating u_i as the stock and x_ij as ball centers, take the actual witness point stock X={x_ij:i<j} in R⁴ and the m fixed open balls B_i of common radius two centered at u_i. Then

    x_ij∈B_t  iff  ||x_ij−u_t||<2  iff  t=i or t=j.

Distinct witness pairs cannot produce the same physical point because their membership signatures differ. This is EXACTLY the complete-graph star hypergraph of §1, on distinct actual points and genuine congruent ordinary balls with strict signs. All its induced bipartite restrictions therefore have the full hereditary lopsided condition c=1 and bounded VC dimension from 321, and both sides have the hereditary arbitrary weighted linear nets just established. Nonetheless every strong actual-stock transversal needs ceil(m/2) points while the (2,2)-property holds.

**Strong vs weak distinction:** the origin lies strictly in EVERY B_i because all centers have norm sqrt(2)<2. Thus for these particular actual congruent balls an unrestricted ambient weak piercing set can have size one, namely the origin. The negative (p,2) result is for the actual prescribed stock X, as in the hypergraph formulation of Keller–Smorodinsky. The planar line realization in 321, separately, also had unbounded unrestricted line piercing because no triple of those lines met.

## 3. Optional strict short-bit physical witnesses in the same R⁴ model

This congruent-ball realization does not require extremely tiny margins or large precision. For a finite bank of size m choose t_i=2 arctan(i/m), i=1,...,m. Then cos t_i and sin t_i are rational via the usual half-angle formulas and have O(log m) individual bit length, as do cos 2t_i and sin 2t_i. For distinct labels,

    1−cos(t_i−t_j)
      = 2((i−j)/m)² / [(1+(i/m)²)(1+(j/m)²)]
      ≥ 1/(2m²).

Thus F_ij(t_l)≥1/(4m⁴) for every l outside {i,j}. The rational b,v above have bounded magnitude, b∈[1/2,3/2], ||v||²∈[1/4,17/4], and the positive root a lies in a fixed compact subinterval of (0,infinity), uniformly in all labels and m. For example rational bounds 1/16<a<32 follow immediately from the equation and these coefficient bounds. At a, every outside physical power is ≥2a/(4m⁴)≥c/m⁴ for an absolute c>0. On a bounded neighborhood of this root the derivatives of all finitely relevant power polynomials are bounded by an absolute constant (uniform norms); the derivative at the two chosen contacts is at least sqrt(2), and remains bounded below on a sufficiently small uniform neighborhood. Choose η=c' m^(−4) with c' a sufficiently small positive absolute rational constant. Strict outside signs and strict inside signs all then have absolute margin ≥c'' m^(−4) for a fixed c''>0.

The root a need not be rational, but a rational approximation from below to a−η, or a sufficiently close rational approximation on a dyadic grid of mesh m^{-C}, can be chosen preserving all these strict power signs. The resulting x_ij coordinates have O(log m) bits, all B_i radius two and centers rational. If desired, a common sufficiently fine dyadic rounding of all u_i,x_ij preserves the strict membership matrix, and uniform scaling gives integer coordinates and a common integer radius with O(log m) bits. This final dyadic rounding does not need to preserve the original trigonometric curve or constant center norm; the strict pair incidences are what it preserves. It can be chosen fine enough that origin remains inside all the balls too.

## 4. Provenance and boundaries

The dimension-four degree-two trigonometric supporting forms are standard strictly neighborly curve geometry, and the earlier own T14760 recorded their fixed-radius ordinary-ball conversion more generally. The physical star-bank application uses symmetry of distance and the explicit finite pair support. No novel external priority claim is made for the curve or edge-cover LP. This addendum concerns the same literal Problem 4.1 counterexample and strengthens its geometric/weighted scope; it adds no new external problem ID. It does not give a counterexample to hereditary weighted epsilon-net duality Problem 4.5 (both orientations HERE are easy). It also does not dimension-reduce to ordinary R³ balls; the pair-witness norms vary in R⁴, so stereographic reduction does not follow from the center curve's constant norm.

Native replay uses rational half-angle coordinates, exact supporting polynomial identities, exact rational bisection for the positive scalar and strict radius-two ball powers, all pair-star actual incidences, plus exact finite weighted cover/net tests for induced pair graphs.
