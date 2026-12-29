# A4: exact planar fixed-K=3 LP-gap supremum is 3/2

## Result

For the ordinary planar Euclidean single-source strict model, V is a finite set of distinct nonzero site vectors, each both candidate and target, and
\[
                    u\to t\quad\Longleftrightarrow\quad
                    2u\cdot t>\|u\|^2 .
\]
Let K be the integer optimum and W the fractional cover optimum. Then
\[
                   K\ge3\ \Longrightarrow\ W\ge2.
\]
Consequently
\[
             \boxed{\sup_{V\subset\mathbb R^2,\ K=3} K/W=3/2.}
\]
The lower bound comes from the older rational K2 thin-annulus construction with one same-radius isolated point (see A4-planar-K3-three-halves-lower.md); it approaches 3/2 under arbitrarily thin positive-width annular restrictions. No claim about finite attainment of the upper endpoint is needed. Equal-radius K3 remains the stricter 9/7 maximum from main. The full planar integrality-gap supremum remains 2 because the already known K2 thin-annulus examples approach it.

This proof strengthens and supersedes the earlier planar K3 upper bounds 2, 9/5. It uses a simple **pair-overlap geometric lemma** and a weighted two-point net for a common excluded point outside the support hull. The new lemma itself does not assume fractional weights. All endpoint distance comparisons are strict, including ties. Do not extend to a smaller fixed progress factor τ<1, unrelated candidate and target sets, or higher dimension.

## 1. Pair-overlap lemma: if every two rows share a candidate, directions fit in an open semicircle

**Lemma.** Let P be any nonempty finite planar set of distinct nonzero vectors. If for every two distinct targets in P some candidate in P covers both, then all directions of P are contained in one **open** semicircle. Equivalently, if the origin is in \(\operatorname{conv}P\), there exist two distinct targets with disjoint candidate rows within P.

Choose \(p_0\in P\) of minimum radius. Scale by that radius and rotate so \(p_0=(1,0)\); every P-radius r≥1. Measure polar angles \(\theta\in[-180^\circ,180^\circ)\). For any candidate/target pair, smaller angular separation must be strictly less than 90° to permit coverage. If their separation is >60°, a covering candidate must have strictly smaller radius than its target.

Let
\[
 A=\{a\in P:a\to p_0\}.
\]
Since \(r_a<2\cos\theta_a\) by the strict row test and \(r_a\ge1\), all A angles satisfy \(|\theta_a|<60^\circ\). Define the two extreme parts
\[
 A_+=\{a\in A:\theta_a>30^\circ\},\quad
 A_-=\{a\in A:\theta_a<-30^\circ\}.
\]
Split P\A into near B (angles \(-120^\circ<\theta<120^\circ\)) and far C (\(|\theta|\ge120^\circ\)), with far positive/negative parts C_+,C_-.

Every far target c has some common coverer with p0 by the pair-overlap hypothesis; that common coverer belongs to A. It follows that every far angle lies strictly between absolute 120° inclusive and 150° exclusive. Indeed, a direction at distance ≥150° from p0 cannot be within a strict 90° of any A direction strictly within 60° of p0. (Back-wrap cases have separation≥90° as well; c∈C does not have angle within the front interval.) Moreover for c∈C_+, its A coverers all lie in A_+, since \(\theta_c\ge120^\circ\) and their separation from c must be <90°. Similarly C_- requires A_- coverers. Thus all P angles now lie in \((-150^\circ,150^\circ)\).

### Step A: a spanning support must have both far sides

Suppose P does not fit in an open semicircle. Let the minimum and maximum angles in the above unwrapped interval be \(\theta_-<\theta_+\) (both extremes realized) and put \(D=\theta_+-\theta_-\). Then \(D\ge180^\circ\), since otherwise that whole interval is an open-semicircle subset. In particular the extremes are distinct.
- If \(D=180^\circ\), their directions are opposite. No vector has strictly positive dot product with both, so their candidate rows are disjoint.
- If \(180^\circ<D\le270^\circ\), the back arc from \(\theta_+\) counterclockwise to \(\theta_-+360^\circ\) has length \(G=360^\circ-D\in[90^\circ,180^\circ)\). Its open interior has **no** P direction, by the definition of extremes. The directions within strict 90° of both extremes form an open interval centered at the midpoint of the shorter back arc, of length \(180^\circ-G\). This interval lies wholly inside the open back arc because \(180^\circ-G\le G\). In the equality case G=90° they have identical interiors, and the extreme endpoints are still excluded by the strict 90° test. Again their candidate rows are disjoint.

Thus the overlap hypothesis forces \(D>270^\circ\) if the support spans. Since both extremes are strictly within ±150°, this forces \(\theta_+>120^\circ\) and \(\theta_-<-120^\circ\); there are both C_+ and C_- points, and both A extreme groups are nonempty.

### Step B: two elementary strict exclusions

**B1: no far candidate covers any A point.** Suppose c has absolute angle ≥120° and covers a∈A. Reflect if needed to write \(\phi=\theta_c\in[120^\circ,180^\circ]\). Coverage would require a positive angle \(\alpha=\theta_a\in(30^\circ,60^\circ)\) and separation \(\phi-\alpha<90^\circ\); all other A angles have separation ≥90° even taking the shorter circular distance. Since \(a\to p_0\), \(r_a<2\cos\alpha\). The supposed cover of a requires
\[
 r_c<2r_a\cos(\phi-\alpha)
    <4\cos\alpha\cos(\phi-\alpha)
    =2\cos\phi+2\cos(2\alpha-\phi)\le1,
\]
contrary to every P-radius being at least 1. The last inequality uses \(\cos\phi\le-1/2\). If c is exactly at −180°, reflection sets \(\phi=180^\circ\), for which the required separation cannot hold.

**B2: a non-A near candidate on the opposite side beyond 30° cannot cover an A extreme.** Reflect to take an A extreme a at angle \(\alpha\in(30^\circ,60^\circ)\), and q∈B of angle \(-\phi\) with \(30^\circ<\phi<120^\circ\). Their ordinary angular difference is between 60° and 180° and is the shorter separation. If ≥90°, there is no cover. Otherwise \(\alpha+\phi<90^\circ\) implies \(\phi<60^\circ\). Because q is not A, \(r_q\ge2\cos\phi\). By the radius test for a∈A,
\[
 2r_a\cos(\alpha+\phi)
   <4\cos\alpha\cos(\alpha+\phi)
   =2\cos\phi+2\cos(2\alpha+\phi)
   <2\cos\phi\le r_q .
\]
Here \(90^\circ<2\alpha+\phi<150^\circ\). So q cannot cover a. This holds including the non-A equality \(r_q=2\cos\phi\).

### Step C: the final disjoint pair in the spanning case

Take \(a_*\) of minimum radius among \(A_+\cup A_-\), choosing either in case of a tie across the groups. By reflection assume \(a_*\in A_-\), and choose any far target \(c\in C_+\) (both sides exist by Step A). We show these two targets have disjoint rows on P by exhausting all candidate classes.

1. A candidate in A that covers c must belong to A_+. Its separation from \(a_*\) lies strictly between 60° and 120°. To cover \(a_*\) it would have to have strictly smaller radius than \(a_*\), impossible by the minimum-extreme choice.
2. A candidate in C cannot cover \(a_*\in A\) by B1.
3. A candidate q∈B that covers \(c\) must have positive angle strictly >30°. To see this, \(\theta_c\in[120^\circ,150^\circ)\) whereas \(-120^\circ<\theta_q<120^\circ\). If \(\theta_q\le30^\circ\), their signed difference \(\theta_c-\theta_q\) is at least 90° and strictly less than 270°; its shorter circular distance is at least 90°. Thus covering requires \(\theta_q>30^\circ\). But q is outside A, and by B2 reflected it cannot cover the opposite extreme \(a_*\in A_-\).

No candidate can cover both, contradicting the hypothesis. This completes the pair-overlap lemma. It also describes a finite pair-extraction certificate: test a disjoint base-row pair first; if none and the stock spans, either use the angle-extreme pair or use the minimum-extreme/opposite-far pair.

## 2. Weighted two-point net for halfplanes excluding a common point outside the support hull

For completeness here is the separate elementary projective lemma. Let Q be any finite positively weighted point set, total M, and the row family be open halfplanes each excluding a common point o strictly outside conv Q. Then all rows heavier than M/2 have a hitting set of at most two actual Q points.

Translate o to 0, choose linear coordinates (X,Y) with X>0 on all Q by strict separation. Each halfplane has equation \(n_X X+n_Y Y>b\), b≥0. If b=0 increase b to a tiny positive threshold preserving its trace on the finite Q. The invertible transformation on X>0,
\[
       (X,Y)\longmapsto(\xi,\eta)=(Y/X,1/X),
\]
turns every row into a strict below-line range \(\eta<(n_X+n_Y\xi)/b\), with unchanged point weights.

Take a weighted median abscissa \(\xi_0\), so weight strictly on either side is at most M/2. If a lower convex hull vertex is at \(\xi_0\), select it, choosing the lowest point at any repeated abscissa, and choose a finite-slope lower supporting line through it. Otherwise select the endpoints of the lower convex hull edge whose abscissa interval contains \(\xi_0\), and their supporting line. At an extreme median abscissa a finite supporting slope exists (finite set); if all abscissae coincide choose the lowest point directly.

For a below-line range avoiding the selected point or endpoints, subtract the support line from its defining line. This is affine in \(\xi\), nonpositive at the selected vertex or both endpoints. Thus wherever this difference is strictly positive is entirely on one exterior side of the selected vertex or endpoint interval. Every Q point lies at or above the support line, so any point in the below-line range must lie in that one exterior side, which has weight at most M/2. Such a row is not heavy. This proves the lemma. It requires no convex-position assumption on Q and applies to weighted sets and strict boundaries exactly.

## 3. Fractional consequence for the full true A4 instance

Take an optimal LP solution on the actual V, and restrict to its positive support P⊆V of total weight W. The same argument applies to any feasible solution with W<2. Because P comprises actual targets too, for each pair of distinct targets p,q∈P, their positive-support candidate rows both have weight at least 1. When W<2 the two rows' weight intersection is at least \(2-W>0\); thus they share a support candidate. The §1 lemma gives an **open** semicircle containing all support directions. Their polar-inverted points \(\tilde p=p/\|p\|^2\) lie in that same open halfplane through 0, so the origin is strictly outside their convex hull.

In inverted coordinates every row for **any actual target** \(t\in V\) (including those outside the positive support) reads
\[
                         \tilde p\cdot t>1/2.
\]
All rows strictly exclude the origin, and have weight at least 1, which is greater than W/2. The weighted two-point lemma of §2 applied to these rows produces at most two **actual support candidates** covering every actual target. Therefore if K≥3, W cannot be below 2. This proves the theorem. It is crucial that the pair-overlap step uses the real support points as targets; a disjoint candidate/target model does not justify it.

For the lower bound cite the preceding exact package A4-planar-K3-three-halves-lower.md: the main K2 hyperbola stock has W=1+1/m, and adding the negative of one existing core vector gives an isolated candidate/target of the same existing radius, so K=3 and W=2+1/m exactly. Its ratio tends to 3/2 as m grows while maintaining any prescribed annular width >0. Together these bounds prove the sharp supremum.

## 4. Independent exact control

Files A4-planar-K3-sharp-three-halves-replay.js and data index/parts. The new proof's pure geometric core has been checked with exact BigInt predicates, including every angular decision via integer dot/determinant comparisons. In each test bank, enumerate every true row and every pair's intersection. Detect open-semicircle containment separately by sorting the literal direction rays and testing whether some successive circular gap exceeds 180°. For every spanning bank construct a specific disjoint-pair witness via the three proof branches:
- a target row disjoint from the minimum-radius base target row;
- the two angle-extreme targets with back gap at least 90°, once every row intersects the base;
- the minimum-radius extreme candidate and an opposite far target in the remaining spanning case.

Results: 822 actual integer stocks, 7,298 site entries, 75,136 exact coverage comparisons and 33,919 exact row-pair checks. All 68 banks with every pair overlapping lie in an open semicircle. All 706 spanning banks obtain an explicit disjoint pair: 556 base-pair, 80 extreme-gap, and 70 opposite-far certificates. The latter construction directly checks all 490 candidate columns. Additional geometry controls include 300 actual far incoming A covers, 3,615 forbidden far outgoing A comparisons, 325 opposite-B forbidden comparisons and 179 forbidden opposite-extreme radius comparisons. Boundary cases include exact antipodes and repeated directions. Targeted stocks exercise all three branches rather than relying solely on random positions.

The weighted two-point projective lemma was already independently controlled by A4-planar-K3-five-thirds-replay.js (958 exact weighted median/lower-hull net controls, 3,416 heavy row hits, actual exact primal-dual controls), and the sharp lower construction by A4-planar-K3-three-halves-lower-replay.js (18 rational banks). These existing controls are separate files; the new pair-overlap theorem is proved analytically and does not infer a universal bound from this sample.